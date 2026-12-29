/**
 * Everything about GRID the site states as fact, in one place.
 *
 * The support email is still a PLACEHOLDER: grid.com.gh can't receive mail yet.
 * The apps keep their own copy of the phone number.
 */
export const site = {
  name: "GRID",
  /** The one address search engines should index. grid.com.gh redirects here. */
  url: "https://www.grid.com.gh",
  tagline: "One app for everything home.",
  play: "https://play.google.com/store/apps/details?id=com.grid.home",
  playPro: "https://play.google.com/store/apps/details?id=com.grid.pro",
  description:
    "Pay ECG, Ghana Water, TV, airtime and data with Mobile Money, with no GRID fee. Home cleaning, laundry, AC servicing and pest control are coming soon in Accra.",

  support: {
    phone: "+233 55 815 1870",
    /** Digits only, for wa.me links. */
    whatsapp: "233558151870",
    /** PLACEHOLDER */
    email: "hello@grid.com.gh",
    hours: "Every day, 7am to 9pm",
  },

  /** Where GRID takes bookings first. */
  launchAreas: ["East Legon", "Spintex", "Kwabenya", "Central Accra"],

  /** Suggestions for "Where do you live?" on the application form. */
  accraAreas: [
    "Adenta",
    "Achimota",
    "Airport Residential",
    "Ashaiman",
    "Cantonments",
    "Central Accra",
    "Dansoman",
    "Dome",
    "East Legon",
    "Haatso",
    "Kasoa",
    "Kwabenya",
    "Labadi",
    "Lapaz",
    "Madina",
    "Nungua",
    "Osu",
    "Spintex",
    "Taifa",
    "Teshie",
    "Tema",
  ],

  /** GRID's share of each job when the live catalogue can't be read. */
  fallbackFeePercent: 15,
} as const;

export function whatsappLink(text?: string) {
  const base = `https://wa.me/${site.support.whatsapp}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function telLink() {
  return `tel:${site.support.phone.replace(/\s/g, "")}`;
}
