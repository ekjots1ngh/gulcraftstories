/**
 * Which pieces are no longer for sale, decided by Stripe (the source of truth).
 *
 * Every piece is one of one, so the moment one is paid for it must become
 * unbuyable for everyone else. We don't keep a separate database: instead we
 * read it back from Stripe Checkout Sessions, which permanently record every
 * completed order. A piece is unavailable if:
 *   - it has a COMPLETED, paid session (sold, permanent), or
 *   - it is held inside someone else's OPEN, unexpired checkout session (a
 *     short reservation, so two people can't pay for it at the same moment).
 *
 * Each checkout session is stamped with what it sells in `metadata.slugs`
 * (see /api/checkout): a slug, or "slug/option" for one item in a listing that
 * shows several (see options.ts). With no Stripe key configured everything reads as
 * "available", exactly as before.
 */
import "server-only";
import { unstable_cache } from "next/cache";
import type Stripe from "stripe";
import { getStripe } from "./stripe";
import { FORMER_KEYS } from "./options";

function slugsFromSession(s: { metadata?: { [k: string]: string } | null }): string[] {
  return (s.metadata?.slugs ?? "")
    .split(",")
    .map((x) => x.trim())
    .filter(Boolean)
    .map((x) => FORMER_KEYS[x] ?? x);
}

/** Everything with a completed, paid order. Permanent: once here, sold forever. */
async function readSold(stripe: Stripe): Promise<string[]> {
  const sold = new Set<string>();
  let count = 0;
  for await (const session of stripe.checkout.sessions.list({ status: "complete", limit: 100 })) {
    if (session.payment_status === "paid") slugsFromSession(session).forEach((s) => sold.add(s));
    if (++count >= 1000) break; // safety cap, far above any real volume
  }
  return [...sold];
}

async function fetchSoldSlugs(): Promise<string[]> {
  const stripe = getStripe();
  if (!stripe) return [];
  try {
    return await readSold(stripe);
  } catch (err) {
    // Pages still load if Stripe has a hiccup; the checkout guard below is
    // the one that protects the payment.
    console.error("fetchSoldSlugs failed:", err);
    return [];
  }
}

/** Marks the cached list below, so a sale can clear it (see refresh-sold.ts). */
export const SOLD_TAG = "sold";

/**
 * Cached view of sold slugs for display surfaces (shop grid, product page).
 * Refreshes at most once a minute so pages stay fast.
 */
export const getSoldSlugs = unstable_cache(fetchSoldSlugs, ["gcs-sold-slugs"], {
  revalidate: 60,
  tags: [SOLD_TAG],
});

type Held = { id: string; created: number; keys: string[] };

/** Checkouts that are open right now, each holding its pieces for 30 minutes. */
async function readHeld(stripe: Stripe): Promise<Held[]> {
  const held: Held[] = [];
  for await (const s of stripe.checkout.sessions.list({ status: "open", limit: 100 })) {
    if ((s.expires_at ?? 0) * 1000 > Date.now()) held.push({ id: s.id, created: s.created, keys: slugsFromSession(s) });
  }
  return held;
}

/**
 * The hard guard used by /api/checkout: everything sold, plus everything held
 * in another shopper's open checkout. Never cached, and it throws if Stripe
 * cannot be read: better to ask a buyer to try again than to sell twice.
 */
export async function getUnavailable(stripe: Stripe): Promise<Set<string>> {
  const [sold, held] = await Promise.all([readSold(stripe), readHeld(stripe)]);
  return new Set([...sold, ...held.flatMap((h) => h.keys)]);
}

/**
 * Two people can press Buy in the same second, before either checkout exists
 * for the other to see. So once ours is open, look again: if an earlier one
 * holds any of the same pieces, or one has just been paid for, ours gives way.
 */
export async function lostTheRace(stripe: Stripe, ours: { id: string; created: number }, keys: string[]): Promise<boolean> {
  const [sold, held] = await Promise.all([readSold(stripe), readHeld(stripe)]);
  if (keys.some((k) => sold.includes(k))) return true;
  return held.some(
    (h) =>
      h.id !== ours.id &&
      (h.created < ours.created || (h.created === ours.created && h.id < ours.id)) &&
      h.keys.some((k) => keys.includes(k)),
  );
}
