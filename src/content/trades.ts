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
  /** Background colour of the artwork tile. */
  tint: string;
};

export const trades: Trade[] = [
  {
    path: "cleaners",
    service: "cleaning",
    people: "Cleaners",
    label: "Cleaning",
    headline: "Cleaning jobs in Accra, paid after every job.",
    lead: "Regular, deep and move-out cleans in homes and apartments. GRID finds the customers and sets the price. You do the work and get paid to Mobile Money.",
    work: [
      "Standard home cleaning",
      "Deep cleaning",
      "Move-in and move-out cleaning",
      "Sofa and upholstery cleaning",
    ],
    extraRequirements: [],
    tint: "#EAF6F0",
  },
  {
    path: "laundry",
    service: "laundry",
    people: "Laundry professionals",
    label: "Laundry",
    headline: "Laundry jobs from homes near you.",
    lead: "Wash and fold, wash and iron, duvets and dry cleaning. Customers book and pay through GRID, so you spend your time on the work, not chasing payment.",
    work: ["Wash and fold", "Wash and iron", "Duvets and bedding", "Dry cleaning"],
    extraRequirements: [],
    tint: "#EAF1FB",
  },
  {
    path: "ac-technicians",
    service: "ac-servicing",
    people: "AC technicians",
    label: "AC servicing",
    headline: "AC servicing jobs, booked and paid for you.",
    lead: "General servicing, deep foam cleans, gas top-ups and fault finding for split units. GRID sets one price per unit, so you never have to quote or haggle.",
    work: [
      "General servicing",
      "Deep foam cleaning",
      "Gas top-up",
      "Not cooling: diagnosis",
    ],
    extraRequirements: ["Experience servicing split AC units"],
    tint: "#F0EEFB",
  },
  {
    path: "pest-control",
    service: "pest-control",
    people: "Pest control professionals",
    label: "Pest control",
    headline: "Fumigation and pest control jobs in Accra.",
    lead: "General fumigation, rodent control and termite inspections for homes. Customers pay GRID's fixed price up front, and you are paid after every job.",
    work: [
      "General fumigation",
      "Rodent control",
      "Termite inspection",
    ],
    extraRequirements: ["A valid EPA pest control licence (required by law)"],
    tint: "#F4F6E6",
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
