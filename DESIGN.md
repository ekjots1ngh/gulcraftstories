# GulCraftStories design system

## Brief

GulCraftStories is a handmade jewellery and craft brand. People mostly meet it
in person, at Chiswick Flower Market, the Piccadilly and Kensington markets and
at exhibitions, and the site is for that same affluent, design-literate
audience. It should feel tasteful and gallery-like, with the pieces as the
focus. Register: brand, not shop. Anti-references: busy Etsy-style listing
grids, generic Shopify templates, anything that feels like a discount shop.
Every screen, including the small support pages, is held to this.

The one memorable thing is **the strand** on the home page (December 2026): a
red thread carries the reader from loose beads at the market, to the thread, to
the finished pendant. The beads are drawn from Bazaar Song, one of her own
necklaces (`src/components/Beads.tsx`). Everything around it stays quiet, and it
is not repeated on other pages.

Gallery, not shop. The piece is the first thing on every screen; the site gets
out of its way. Whitespace separates things, boxes do not. One voice, hers.

## 1. Type

| Role | Face | Size mobile / desktop | Weight | Line height | Use |
|---|---|---|---|---|---|
| Hero | Eczar | 60 to 88 / 88 to 152 px | 500 | 0.92 | The home page's opening words, nowhere else |
| Display | Eczar | 32 / 44 px | 400 | 1.1 | Page title, product name, home line |
| Story | Eczar | 20 / 23 px | 400 | 1.5 | A piece's story on its own page |
| Heading | Eczar | 22 / 26 px | 400 | 1.2 | Section headings, About subheads |
| Body | Hanken Grotesk | 17 / 18 px | 400 | 1.6 | Stories, About, Markets |
| Small | Hanken Grotesk | 14 / 15 px | 400 | 1.5 | Prices in the grid, materials, captions, footer |
| Label | Hanken Grotesk | 13 px | 500 | 1 | Uppercase, tracking 0.08em. At most one per page, only if it is doing real work |

Eczar was drawn in India for Latin and Devanagari together, sturdy enough to sit
beside strong colour.

Fallbacks: Eczar falls to Georgia, "Times New Roman", serif. Hanken Grotesk
falls to system-ui, -apple-system, "Helvetica Neue", Arial, sans-serif. Both
self-hosted through next/font with `display: swap`.

Prices are Small size, regular weight, ink-soft. Never bold, never larger than
the name. Grid names are Eczar 20 px.

## 2. Colour

| Token | Hex | Use |
|---|---|---|
| `ivory` | `#FCFBF8` | Page background, a white gallery wall so her colours carry |
| `ivory-deep` | `#F0EDE4` | Form fields, selection, the mount behind grid photos |
| `ink` | `#241F1C` | Text, rules, the single filled element (focus ring uses green) |
| `ink-soft` | `#5C554E` | Prices, materials, captions, secondary text (7.2:1 on ivory) |
| `clay` | `#B03A2A` | The red thread: the strand, link hover, the Sold word |
| `brass` | `#B08D3C` | Hairline rules and link underlines only, never fills, never text |
| `green` | `#3F5230` | The roundel's green. Nav current-page mark, focus ring, footer background |
| `teal` | `#23409A` | The cobalt bead (the token keeps its old name). Rare. Inline links inside body text, nothing else |

Retired: marigold, rani pink, gold-soft, aubergine, peacock-deep. No gradients,
no shadows, no tints of these anywhere.

## 3. Spacing

4 px base, Tailwind steps: 4, 8, 12, 16, 24, 32, 48, 64, 96.

- Page gutter: 20 px mobile, 40 px desktop. Content max width 1280 px; reading
  measure for stories and About 620 px.
- Between sections: 64 px mobile, 96 px desktop. No section backgrounds, no
  dividers between sections.
- Grid gap: 16 px mobile, 24 px desktop. Image to name: 12 px. Name to price: 4 px.
- Product page: image, then 32 px, then name, price, materials, story, actions,
  each separated by 16 px; actions 32 px below the story.

## 4. Images

- Product photos are **4:5 portrait, uncropped, no overlays, no badges, no
  rounded corners, no shadow.** The frame is 4:5; a photo of another shape sits
  inside it at its natural proportions (contain), never cropped. In
  grids the frame is a pale mount (`ivory-deep`) with a 5% margin, so photos of
  different shapes still line up; on the product page the photo floats.
  New photos shot at 4:5 fill the frame exactly.
- Grid: 2 columns on mobile, 3 on desktop, every frame 4:5 so rows stay level.
- Product page: one image, full column width on mobile, 55% of the row on
  desktop. If a second photo exists it sits directly beneath, same frame.
- Home hero: Bazaar Song, 4:5, uncropped, kept even once it is sold. The story
  uses her real, unstaged photographs. About: one portrait of her, 4:5.
- Sold: the image at 55% opacity; the word "Sold" in clay after
  the name; nothing else changes.
- Delivery: next/image with `fill`, a `sizes` hint on every use, `priority` on
  the first image of a page only, lazy for the rest. Alt text is "Name, the
  materials line" for pieces and a plain description for everything else.

## 5. Buttons and links

There are no buttons. Actions are text links.

- **Action link** (buy, enquire): Body size, ink, 1 px brass underline offset
  4 px, hover to clay. One action per line, left aligned, 16 px between them.
  Product page: "Buy this piece, £49" then "Ask about it on Instagram".
- **Nav link**: Small size, ink, no underline; the current page carries a 1 px
  green underline.
- **Inline link** in body text: teal, underlined. Hover to clay.
- **Footer link**: Small size, ivory on green, no underline, hover underline.
- Focus: 2 px green outline, 2 px offset, on everything focusable.
- Tap targets at least 44 px tall on touch screens, achieved with padding, not
  with boxes.
- Form fields (Markets has none; contact keeps its email form): 1 px ink-soft
  border, square corners, ivory-deep background, Body size. The submit is an
  action link.

## 6. Screens

- **Header**: roundel 36 px and wordmark left; Necklaces, Earrings, Bracelets,
  Crochet, Clay, Gifts, About, Markets, Instagram right (a drawer on mobile,
  plain list). No announcement bar, no cart, no currency, no icons. Gifts is
  the pieces at £15 and under.
- **Home**: "Gul means flower." and one photograph; the strand in three chapters
  (loose beads, onto the thread, only one); six pieces ("Here now"); the next
  markets ("Come and try things on").
- **Collection** (`/shop`, one tab per category plus Little gifts): tabs,
  title, count in Small, the grid. Tabs filter in memory and keep the address
  bar in step (`/shop?type=earrings`). Sold pieces stay in place, faded. No
  filters, no sort, no quick view.
- **Product**: image (tap for a full-screen close-up; swipe or arrow between
  photos), name (Display), price (Small, ink-soft), materials (Small), story
  (Story size, her words), then "Buy this piece, £49" (straight to Stripe's page, no
  basket), "Ask about it on Instagram" and a quiet "Or text" line with the number. Where one
  photo shows several items (clips, charms, rings) there is a plain tick list,
  each item sold once, and the link adds them up: "Buy these 2, £12". Sold
  pieces show "Sold" after the name and no actions.
- **About**: her name (Display), her own words (Body, placeholder until she
  writes them), one portrait, the market photos below at 4:5.
- **Markets**: driven by `src/lib/markets.ts` (name, area, date, time, optional
  note). Upcoming first, past greyed below. Adding a date is one line.
- **Footer** (green): Instagram, email, delivery and returns, the retired pages
  (edits, journal, archive, care, size guide, gift vouchers) as a quiet list,
  one line of copyright. No badges.

## 7. Copy

Sentence case. Her name on the home page and About. No em dashes, no
exclamation marks, no emoji, no "handmade with love", no "Shop now". Stories
stay as written. Prices as "£49", never "from £5" unless designs differ, then
"£5 to £8". The only recurring line is on the product page: "Made once. When it
is sold it is not made again."

## 8. Motion

Two gentle things, both switched off under `prefers-reduced-motion`: a
600 ms fade and 12 px rise as a block first scrolls into view (`FadeIn`), and
a 4 px lift on a card under a mouse (`.card-lift`). Links change colour over
150 ms. No autoplay, no hover zoom, no parallax.
