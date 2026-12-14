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
  /** "Cleaning jobs", as people search for the work. */
  jobs: string;
  headline: string;
  lead: string;
  /** What the work involves, shown when the live catalogue has no skills. */
  work: string[];
  /** Requirements on top of the ones every professional needs. */
  extraRequirements: string[];
  alt: string;
  preview: string;
  /** What software can do, what it can't, and why the skill matters. */
  craft: Craft;
  /** A closer photo for the GRID Pro page, where [service]'s leads the page. */
  detail?: { src: string; alt: string };
};

export type Craft = { claim: string; limit: string; body: string };

export const proCraft: Craft = {
  claim: "AI can write an email.",
  limit: "It can’t service an AC.",
  body: "Software can draft letters and answer calls. It can’t take out a filter, press a collar or clean behind a cooker. Those jobs need a skilled person in the room, and GRID Pro will bring them to you.",
};

export const trades: Trade[] = [
  {
    path: "cleaners",
    service: "cleaning",
    people: "Cleaners",
    label: "Cleaning",
    jobs: "Cleaning jobs",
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
    craft: {
      claim: "AI can write a cleaning checklist.",
      limit: "It can’t scrub a bathroom.",
      body: "A clean home takes an eye for detail and someone who notices the corners others miss. GRID Pro will bring you households that need that work done.",
    },
  },
  {
    path: "laundry",
    service: "laundry",
    people: "Laundry professionals",
    label: "Laundry",
    jobs: "Laundry jobs",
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
    craft: {
      claim: "AI can pick the outfit.",
      limit: "It can’t iron the shirt.",
      body: "Every fabric needs different handling, and you learn that by doing it. GRID Pro will bring you orders from households that want it done right.",
    },
    detail: {
      src: "/website/laundry-hands.webp",
      alt: "Hands smoothing white linen on a folding table",
    },
  },
  {
    path: "ac-technicians",
    service: "ac-servicing",
    people: "AC technicians",
    label: "AC servicing",
    jobs: "AC technician jobs",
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
    craft: {
      claim: "AI can write an email.",
      limit: "It can’t service an AC.",
      body: "Someone has to climb the ladder, open the unit and find out why it isn’t cooling. GRID Pro will bring that work to technicians who can.",
    },
  },
  {
    path: "pest-control",
    service: "pest-control",
    people: "Pest control professionals",
    label: "Pest control",
    jobs: "Pest control jobs",
    headline: "Help protect homes across Accra.",
    lead: "Bring your pest control experience to GRID. Review the treatment and property size before accepting a visit.",
    work: ["General fumigation", "Rodent control", "Termite inspection"],
    extraRequirements: ["A valid EPA pest control licence (required by law)"],
    alt: "Pest control professional treating a skirting board",
    preview: "Home treatments for ants, mosquitoes and cockroaches.",
    craft: {
      claim: "AI can name the insect.",
      limit: "It can’t clear the kitchen.",
      body: "Safe treatment takes training, the right equipment and a licence. GRID Pro will bring jobs to professionals who have all three.",
    },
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
