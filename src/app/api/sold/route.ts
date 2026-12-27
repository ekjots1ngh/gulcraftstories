import { NextResponse, type NextRequest } from "next/server";
import { getStripe } from "@/lib/stripe";
import { refreshSoldPages } from "@/lib/refresh-sold";

/**
 * POST /api/sold  { session_id }
 *
 * Called by the thank-you page, so a piece shows as sold everywhere the moment
 * its buyer has paid. Only a real, paid Stripe session has any effect.
 */
export async function POST(req: NextRequest) {
  const stripe = getStripe();
  const body = await req.json().catch(() => null);
  const id = typeof body?.session_id === "string" ? body.session_id : "";
  if (!stripe || !id) return NextResponse.json({ refreshed: false }, { status: 400 });
  try {
    const session = await stripe.checkout.sessions.retrieve(id);
    if (session.payment_status !== "paid") return NextResponse.json({ refreshed: false });
  } catch {
    return NextResponse.json({ refreshed: false }, { status: 400 });
  }
  refreshSoldPages();
  return NextResponse.json({ refreshed: true });
}
