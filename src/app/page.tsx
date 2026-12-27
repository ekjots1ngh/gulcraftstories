import Image from "next/image";
import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { PieceImage } from "@/components/PieceImage";
import { Bead, Pendant, Run, type BeadKind } from "@/components/Beads";
import { products, isOneOfOne, formatMoney, sortProducts, type Product } from "@/lib/catalogue";
import { getSoldSlugs } from "@/lib/sold";
import { upcomingMarkets, formatMarketDate } from "@/lib/markets";
import { SITE, MAKER_NAME } from "@/lib/site";

// Reflect pieces sold through Stripe, re-checked at least once a minute.
export const revalidate = 60;

/** Loose on the market counter: where each bead lies, in % of the strand column. */
const LOOSE: { kind: BeadKind; left: string; top: string; turn: number; wide?: boolean }[] = [
  { kind: "coral", left: "8%", top: "4%", turn: -20 },
  { kind: "cobalt", left: "58%", top: "17%", turn: 24 },
  { kind: "leaf", left: "-6%", top: "31%", turn: 0 },
  { kind: "eye", left: "52%", top: "45%", turn: 0 },
  { kind: "mint", left: "4%", top: "60%", turn: -35 },
  { kind: "brass", left: "60%", top: "74%", turn: 15 },
  { kind: "ring", left: "10%", top: "88%", turn: 12 },
];

/**
 * Home: the story of one strand. It opens with her name, follows the beads
 * from the market to the thread to the finished piece, shows the pieces that
 * are here now, and ends with where to meet her.
 */
export default async function Home() {
  const soldSlugs = await getSoldSlugs();
  const withSold = (list: Product[]) =>
    list.map((p) => (isOneOfOne(p) && soldSlugs.includes(p.slug) ? { ...p, status: "sold" as const } : p));
  const all = withSold([...products]);
  const live = sortProducts(all, "featured").filter((p) => p.status === "available");

  // The opening photograph is part of the story, so it stays even once sold.
  const hero = all.find((p) => p.slug === "bazaar-song") ?? live[0];
  const pieces = live.filter((p) => p.slug !== hero?.slug).slice(0, 6);
  const markets = upcomingMarkets().slice(0, 3);

  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://gulcraftstories.com";
  const orgLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "GulCraftStories",
    url: base,
    logo: `${base}/logo.png`,
    sameAs: [SITE.instagram],
  };

  return (
    <main className="flex-1">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />

      {/* her name, and one real photograph */}
      <section className="mx-auto grid w-full max-w-[1280px] gap-10 px-5 pt-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-12 lg:px-10 lg:pt-8">
        <div className="lg:pb-10">
          <h1 className="t-hero">Gul means flower.</h1>
          <p className="t-body mt-6 max-w-[30rem] lg:mt-10">
            {MAKER_NAME} makes jewellery and small things by hand in {SITE.city}, from
            beads, thread, crochet and painted clay. Each one is made once.
          </p>
          <p className="mt-4 flex flex-wrap gap-x-8">
            <Link href="/shop" className="action-link t-body">
              See the pieces
            </Link>
            <Link href="/about" className="action-link t-body">
              Read about her
            </Link>
          </p>
        </div>
        {hero && (
          <Link href={`/shop/${hero.slug}`} className="group block">
            <PieceImage
              src={hero.images[0]?.src}
              label={hero.images[0]?.alt ?? hero.name}
              fit="contain"
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
            />
            <p className="t-small mt-3 text-ink-soft transition-colors group-hover:text-clay">
              {hero.name}, {hero.status === "sold" ? "sold" : formatMoney(hero.price)}
            </p>
          </Link>
        )}
      </section>

      {/* the strand: market, thread, finished piece */}
      <div className="mx-auto w-full max-w-[1280px] px-5 pt-16 lg:px-10 lg:pt-28">
        <section className="story-row" aria-labelledby="found">
          <div className="story-photo-a">
            <StoryPhoto src="/about/sourcing-1.jpg" alt="Guljeet in a bead shop, strands hanging from the ceiling and sacks of beads behind her" />
          </div>
          <div className="strand strand-start story-strand" aria-hidden>
            {LOOSE.map((b) => (
              <Bead key={b.kind} kind={b.kind} style={{ position: "absolute", left: b.left, top: b.top, rotate: `${b.turn}deg` }} />
            ))}
          </div>
          <div className="story-words">
            <h2 id="found" className="t-display">
              It starts with loose beads
            </h2>
            <p className="t-body mt-4 max-w-[28rem]">
              Strands, stones and charms are chosen by hand at bead markets and
              fabric stalls, turned over in the light until the colour is right.
            </p>
            <div className="mt-8 lg:mt-12">
              <StoryPhoto src="/about/sourcing-3.jpg" alt="Guljeet leaning over a stall of embroidered textiles in red, blue and magenta" crop />
            </div>
          </div>
        </section>

        <section className="story-row" aria-labelledby="made">
          <div className="story-words lg:self-center lg:pt-24">
            <h2 id="made" className="t-display">
              Then, one at a time, onto the thread
            </h2>
            <p className="t-body mt-4 max-w-[28rem]">
              Strung, stitched, crocheted or painted by hand. The little things take
              as much care as the necklaces.
            </p>
          </div>
          <div className="strand story-strand" aria-hidden>
            <Run className="strand-slide" beads={["coral", "brass", "cobalt", "coral", "leaf"]} />
          </div>
          <div className="story-photo-b lg:pt-24">
            <Image
              src="/about/bag-charms.jpg"
              alt="Three bag charms on a dark table: a green parrot, a strawberry and a clay pot, each strung with painted beads"
              width={1200}
              height={1600}
              sizes="(min-width: 1024px) 40vw, 85vw"
              className="h-auto w-full"
            />
          </div>
        </section>

        <section className="story-row" aria-labelledby="one">
          <div className="story-photo-a lg:pt-24">
            <PieceImage
              src="/images/guljeet"
              label={`${MAKER_NAME} laughing in the sun on a stone wall, in a red headscarf and red sunglasses`}
              fit="contain"
              sizes="(min-width: 1024px) 45vw, 85vw"
            />
          </div>
          <div className="strand strand-end story-strand" aria-hidden>
            <div className="flex flex-col items-center pt-16 lg:pt-28">
              <Run beads={["coral", "brass", "mint", "coral", "leaf", "eye", "brass", "cobalt", "coral", "leaf", "ring", "brass", "eye", "coral"]} />
              <Pendant className="-mt-1 w-[3.250rem] max-w-none lg:w-28" />
            </div>
          </div>
          <div className="story-words flex flex-col justify-end lg:pb-10">
            <h2 id="one" className="t-display">
              And there is only one
            </h2>
            <p className="t-body mt-4 max-w-[28rem]">
              She never makes the same piece twice, so whatever you take home is the
              only one of its kind. When it is sold, it is gone.
            </p>
          </div>
        </section>
      </div>

      {/* the pieces that are here now */}
      <section className="mx-auto w-full max-w-[1280px] px-5 pt-16 lg:px-10 lg:pt-28" aria-labelledby="pieces-heading">
        <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
          <h2 id="pieces-heading" className="t-display">
            Here now
          </h2>
          <Link href="/shop" className="action-link t-body">
            All {live.length} pieces
          </Link>
        </div>
        <ul className="mt-8 grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 md:gap-x-8 md:gap-y-16 lg:mt-12">
          {pieces.map((p) => (
            <li key={p.slug}>
              <ProductCard product={p} />
            </li>
          ))}
        </ul>
      </section>

      {/* meet her */}
      <section className="mx-auto w-full max-w-[1280px] px-5 pt-20 lg:px-10 lg:pt-32" aria-labelledby="next-heading">
        <div className="grid gap-x-16 lg:grid-cols-2">
          <h2 id="next-heading" className="t-display">
            Come and try things on
          </h2>
          <div>
          <p className="t-body mt-4 max-w-[30rem] lg:mt-2">
            She sells in person at markets around {SITE.city}, where every piece comes
            with its story.
          </p>
          {markets.length > 0 ? (
            <ul className="t-body mt-6 flex max-w-[30rem] flex-col gap-4">
              {markets.map((m) => (
                <li key={`${m.name}-${m.date}`}>
                  <span className="font-display text-xl">{m.name}</span>
                  <br />
                  {m.area}. {formatMarketDate(m.date)}, {m.time}.
                </li>
              ))}
            </ul>
          ) : (
            <p className="t-body mt-4 max-w-[30rem]">New dates go on Instagram first.</p>
          )}
          <p className="mt-6 flex flex-wrap gap-x-8">
            {markets.length > 0 && (
              <Link href="/markets" className="action-link t-body">
                All market dates
              </Link>
            )}
            <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className="action-link t-body">
              Follow on Instagram
            </a>
          </p>
          </div>
        </div>
      </section>
    </main>
  );
}

/** A tall phone photograph, shown whole unless `crop` trims it to 4:5. */
function StoryPhoto({ src, alt, crop = false }: { src: string; alt: string; crop?: boolean }) {
  return (
    <Image
      src={src}
      alt={alt}
      width={647}
      height={1400}
      sizes="(min-width: 1024px) 40vw, 85vw"
      className={crop ? "aspect-[4/5] h-auto w-full object-cover" : "aspect-[4/5] h-auto w-full object-cover object-[50%_45%] lg:aspect-auto"}
    />
  );
}
