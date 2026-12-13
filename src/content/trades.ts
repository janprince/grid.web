/**
 * One recruiting page per trade, at /pro/[trade]. Each matches the ads that
 * send people to it: the headline repeats the ad's promise.
 */
export type Trade = {
  /** URL segment, e.g. /pro/cleaners */
  path: string;
  /** Catalogue slug the earnings come from. */
  service: string;
  /** "Cleaners" — who the page is for. */
  people: string;
  /** "Cleaning" */
  label: string;
  headline: string;
  lead: string;
  /** What the work involves, shown when the live catalogue has no skills. */
  work: string[];
  /** Requirements on top of the ones every professional needs. */
  extraRequirements: string[];
  alt: string;
  preview: string;
};

export const trades: Trade[] = [
  {
    path: "cleaners",
    service: "cleaning",
    people: "Cleaners",
    label: "Cleaning",
    headline: "Bring your cleaning skills to GRID.",
    lead: "From regular visits to a move-out clean, you’ll see the size of the home and the pay before you accept.",
    work: [
      "Standard home cleaning",
      "Deep cleaning",
      "Move-in and move-out cleaning",
      "Sofa and upholstery cleaning",
    ],
    extraRequirements: [],
    alt: "Cleaner mopping a sunlit corridor",
    preview: "A regular clean or a fresh start before you move in.",
  },
  {
    path: "laundry",
    service: "laundry",
    people: "Laundry professionals",
    label: "Laundry",
    headline: "Grow your laundry business with GRID.",
    lead: "Offer pickup, washing and delivery to households near you. You’ll see the order and your earnings together.",
    work: [
      "Wash and fold",
      "Wash and iron",
      "Duvets and bedding",
      "Dry cleaning",
    ],
    extraRequirements: [],
    alt: "Laundry professional folding white linen",
    preview: "Laundry picked up, washed and returned to your door.",
  },
  {
    path: "ac-technicians",
    service: "ac-servicing",
    people: "AC technicians",
    label: "AC servicing",
    headline: "Get verified for AC work in Accra.",
    lead: "Service split units near you. Each offer will show the number of units, the work involved and your earnings.",
    work: [
      "General servicing",
      "Deep foam cleaning",
      "Gas top-up",
      "Not cooling: diagnosis",
    ],
    extraRequirements: ["Experience servicing split AC units"],
    alt: "Technician removing an AC filter",
    preview: "Routine servicing for each AC unit in your home.",
  },
  {
    path: "pest-control",
    service: "pest-control",
    people: "Pest control professionals",
    label: "Pest control",
    headline: "Help protect homes across Accra.",
    lead: "Bring your pest control experience to GRID. Review the treatment and property size before accepting a visit.",
    work: ["General fumigation", "Rodent control", "Termite inspection"],
    extraRequirements: ["A valid EPA pest control licence (required by law)"],
    alt: "Pest control professional treating a skirting board",
    preview: "Home treatments for ants, mosquitoes and cockroaches.",
  },
];

export function tradeByPath(path: string) {
  return trades.find((t) => t.path === path);
}

/** What every GRID professional needs, whatever the trade. */
export const baseRequirements = [
  "A Ghana Card",
  "An Android phone with data",
  "A Mobile Money number in your name",
  "Experience in your trade",
];

/** Service slugs a person can apply for, in form order. */
export const applyServices = trades.map((t) => ({
  slug: t.service,
  label: t.label,
}));
