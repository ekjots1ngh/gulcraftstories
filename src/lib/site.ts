/** Site-wide config: her name and every contact detail, in one place. */

/** How the maker is named on the home page and About. */
export const MAKER_NAME = "Guljeet Kaur";

export const SITE = {
  email: "gulcraftstories@gmail.com",
  city: "London",
  instagram: "https://instagram.com/gulcraftstories",
  // The one place the phone number lives. Calls and ordinary text messages
  // only: this number is not on WhatsApp. Written the UK way, as shown on the
  // site; the call and text links are worked out from it.
  phone: "07466 397162",
};

const internationalPhone = `+44${SITE.phone.replace(/\D/g, "").replace(/^0/, "")}`;

/** Opens the phone's own messaging app with the text ready to send. */
export const smsLink = (message = "Hello, I have a question about a GulCraftStories piece.") =>
  `sms:${internationalPhone}?&body=${encodeURIComponent(message)}`;

export const telLink = `tel:${internationalPhone}`;

/** Opens an Instagram direct message to the studio (app or web). */
export const instagramDmLink = () => "https://ig.me/m/gulcraftstories";

/** Gift voucher amounts offered (GBP). Server validates against this list. */
export const GIFT_DENOMINATIONS = [25, 50, 75, 100] as const;

/** UK orders at or above this (GBP) ship free. Keep in sync with /api/checkout. */
export const FREE_UK_SHIPPING_OVER = 75;
