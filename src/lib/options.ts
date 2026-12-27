/**
 * Listings whose one photograph shows several items, each sold separately.
 * Every item here was made once, so the buyer ticks exactly which ones they
 * want, and each is sold, and tracked as sold, on its own.
 *
 * To mark one sold by hand, change its `sold: false` to `sold: true`, or run
 *   npm run sold posy-page-clips/rose-and-leaf
 * A listing shows as sold once everything in it has gone.
 */
export type Option = {
  /** Lowercase letters, numbers and hyphens. Never reuse or rename one that has sold. */
  key: string;
  /** What the buyer sees, on the page and on Stripe's receipt. */
  label: string;
  sold: boolean;
};

export const options: Record<string, Option[]> = {
  // Top to bottom in the photograph.
  "posy-page-clips": [
    { key: "rose-and-leaf", label: "Red rose and green leaf, yellow clip", sold: false },
    { key: "blush-and-dove", label: "Pink bloom and grey leaf, green clip", sold: false },
    { key: "berry-and-emerald", label: "Deep berry and emerald, green clip", sold: false },
    { key: "marigold-and-navy", label: "Marigold and navy, white clip", sold: false },
    { key: "lilac-and-lagoon", label: "Lilac and turquoise, pink clip", sold: false },
  ],
  // Left to right in the photograph.
  "mela-clay-charms": [
    { key: "star-and-gourd", label: "Star and Gourd, on the left", sold: false },
    { key: "toadstool-and-blossom", label: "Toadstool and Blossom, on the right", sold: false },
  ],
  // Clockwise from the top left of the photograph, then the one in the middle.
  "seed-bead-rings": [
    { key: "white-black-bead", label: "White with one black bead", sold: false },
    { key: "blue-and-green", label: "Sky blue and green with one pink bead", sold: false },
    { key: "blue-and-white", label: "Sky blue and white", sold: false },
    { key: "orange", label: "Orange", sold: false },
    { key: "green", label: "Green", sold: false },
    { key: "white", label: "White", sold: false },
    { key: "green-and-white", label: "Green and white", sold: false },
    { key: "orange-green-bead", label: "Orange with one green bead", sold: false },
    { key: "cobalt", label: "Cobalt blue with three patterned beads, in the middle", sold: false },
  ],
};

/**
 * How one thing for sale is written down on a Stripe order: the piece's slug,
 * or "slug/option" for an item in one of the listings above.
 */
export const saleKey = (slug: string, option?: string) => (option ? `${slug}/${option}` : slug);

/** Orders from before the clips and charms were grouped used these names. */
export const FORMER_KEYS: Record<string, string> = {
  "rose-and-leaf-clip": "posy-page-clips/rose-and-leaf",
  "blush-and-dove-clip": "posy-page-clips/blush-and-dove",
  "berry-and-emerald-clip": "posy-page-clips/berry-and-emerald",
  "marigold-and-navy-clip": "posy-page-clips/marigold-and-navy",
  "lilac-and-lagoon-clip": "posy-page-clips/lilac-and-lagoon",
  "the-star-and-gourd-charm": "mela-clay-charms/star-and-gourd",
  "the-toadstool-and-blossom-charm": "mela-clay-charms/toadstool-and-blossom",
};
