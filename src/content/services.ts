import { site } from "@/lib/site";

import { trades } from "./trades";

/**
 * One page per home service for households, at /services/[slug]. What each
 * option includes and how long it takes matches GRID's service catalogue.
 * Booking isn't open, so the pages speak of it in the future and show no
 * prices.
 */
export type HomeService = {
  /** Catalogue slug, also the URL segment. */
  slug: string;
  name: string;
  title: string;
  description: string;
  headline: string;
  lead: string;
  options: { name: string; when: string; includes: string[]; time?: string }[];
  notIncluded?: string;
  guide: { title: string; intro: string; items: [string, string][] };
  faq: { q: string; a: string }[];
};

export const launchAreas = `${site.launchAreas.slice(0, -1).join(", ")} and ${site.launchAreas.at(-1)}`;

export const homeServices: HomeService[] = [
  {
    slug: "cleaning",
    name: "Home cleaning",
    title: "Home cleaning services in Accra",
    description:
      "Standard, deep, move-out and sofa cleaning for homes in Accra. See what each clean includes, how long it takes and which one your home needs.",
    headline: "Home cleaning in Accra.",
    lead: "A regular clean, a top-to-bottom scrub or an empty home made ready for the next person. You’ll know what’s included and what it costs before you book.",
    options: [
      {
        name: "Standard clean",
        when: "Keeps a lived-in home in shape. Cleaning supplies are included.",
        includes: [
          "Surfaces dusted and wiped",
          "Floors swept and mopped",
          "Kitchen counters, sink and hob",
          "Bathrooms and toilets",
          "Bins emptied",
        ],
        time: "About 2 hours for one bedroom, 5 hours for four",
      },
      {
        name: "Deep clean",
        when: "For a home that needs more than its weekly clean.",
        includes: [
          "Everything in a standard clean",
          "Inside cupboards and appliances",
          "Tiles, grout and fittings scrubbed",
          "Doors, frames and switches",
          "Windows from the inside",
        ],
        time: "About 4 hours for one bedroom, 7 hours for four",
      },
      {
        name: "Move-in or move-out clean",
        when: "For an empty home, before you move in or after you leave.",
        includes: [
          "Everything in a deep clean",
          "Marks on walls spot-cleaned",
          "Inside wardrobes and drawers",
          "Balconies and storerooms",
        ],
        time: "About 5 hours for one bedroom, 8 hours for four",
      },
      {
        name: "Sofa cleaning",
        when: "For fabric sofas, booked by the seat.",
        includes: ["Vacuuming", "Stain treatment", "Shampoo and extraction"],
        time: "About 30 minutes a seat",
      },
    ],
    notIncluded:
      "Cleaning doesn’t include laundry and ironing, outside windows above the ground floor, moving heavy furniture or restoring leather.",
    guide: {
      title: "Which clean does your home need?",
      intro: "Go by the state of the home, not its size.",
      items: [
        [
          "It’s lived in and mostly tidy",
          "A standard clean is enough. Every week or two keeps dust from building up, especially through harmattan.",
        ],
        [
          "It’s been a while",
          "Choose a deep clean when there’s grease around the hob, dark grout in the bathroom or cupboards nobody has emptied this year. After that, standard cleans will hold it.",
        ],
        [
          "It’s empty",
          "A move-in or move-out clean reaches the places furniture usually hides. Book it before anything is carried in.",
        ],
        [
          "Before the cleaner arrives",
          "Check that water and power are on, put valuables away and clear the surfaces you want cleaned.",
        ],
      ],
    },
    faq: [
      {
        q: "Do I need to buy cleaning supplies?",
        a: "No. A standard clean comes with supplies, and a deep clean includes everything a standard clean does.",
      },
      {
        q: "What’s the difference between a standard and a deep clean?",
        a: "A standard clean covers the surfaces, floors, kitchen and bathrooms you use every day. A deep clean adds the insides of cupboards and appliances, grout, door frames and the inside of windows, so it takes about twice as long in a small home.",
      },
      {
        q: "Can I have my sofa cleaned too?",
        a: "Yes, if it’s fabric. Sofa cleaning is booked by the seat and covers vacuuming, stain treatment, shampoo and extraction.",
      },
    ],
  },
  {
    slug: "laundry",
    name: "Laundry",
    title: "Laundry pickup and delivery in Accra",
    description:
      "Wash and fold, wash and iron, duvets and dry cleaning in Accra, collected from your door and brought back. See what each service includes.",
    headline: "Laundry pickup and delivery in Accra.",
    lead: "Hand over the bag and get it back clean. Choose folded or ironed, and add the duvets and kaftans you’d rather not wash at home.",
    options: [
      {
        name: "Wash and fold",
        when: "For everyday clothes, towels and bedsheets, booked by the bag.",
        includes: ["Collection and return", "Washing and drying", "Folding"],
        time: "Back within 48 hours",
      },
      {
        name: "Wash and iron",
        when: "For work clothes and school uniforms, booked by the bag.",
        includes: [
          "Collection and return",
          "Washing and drying",
          "Ironing",
          "Shirts on hangers",
        ],
      },
      {
        name: "Duvets and bulky items",
        when: "For duvets, blankets and curtains, booked by the item.",
        includes: ["Collection and return", "Washing and drying"],
      },
      {
        name: "Dry cleaning",
        when: "For suits, kaftans, dresses and anything marked dry clean, booked by the garment.",
        includes: ["Collection and return", "Dry cleaning", "Pressing"],
      },
    ],
    notIncluded:
      "Wash and fold doesn’t include ironing. Dry-clean-only clothes can’t go in a wash bag.",
    guide: {
      title: "Get your bag ready",
      intro: "Five minutes of sorting protects your clothes.",
      items: [
        [
          "Read the labels",
          "Take out anything marked “dry clean only” and book it separately. One silk dress in a normal wash can’t be undone.",
        ],
        [
          "Empty the pockets",
          "Tissues, pens and coins do the most damage, to your clothes and to everything washed with them.",
        ],
        [
          "Point out stains",
          "Tell the person collecting where the stain is and what caused it. Palm oil and wine need different treatment.",
        ],
        [
          "Keep new colours apart",
          "Put new batik, tie-dye and dark denim in their own bag for the first few washes. The dye can run.",
        ],
      ],
    },
    faq: [
      {
        q: "How is laundry priced?",
        a: "Everyday laundry is priced by the bag, duvets and curtains by the item, and dry cleaning by the garment. You’ll see the total before you pay.",
      },
      {
        q: "Are pickup and delivery included?",
        a: "Yes. Collection and return are part of every laundry service.",
      },
      {
        q: "Should I choose wash and fold or wash and iron?",
        a: "Choose wash and fold for towels, bedsheets and casual clothes. Choose wash and iron for shirts, uniforms and anything you want to wear straight from the hanger.",
      },
    ],
  },
  {
    slug: "ac-servicing",
    name: "AC servicing",
    title: "AC servicing and repair in Accra",
    description:
      "AC servicing, foam cleaning, gas top-up and fault diagnosis in Accra. Learn what each service covers and what it means when your AC drips, smells or stops cooling.",
    headline: "AC servicing in Accra.",
    lead: "A clean AC cools faster and works less to do it. Book a routine service, or a technician to find out why the room is still hot.",
    options: [
      {
        name: "General service",
        when: "Routine care for a unit that’s working.",
        includes: [
          "Filters washed",
          "Indoor and outdoor coils cleaned",
          "Drain line flushed",
          "Gas pressure and leak check",
        ],
        time: "About 1 hour a unit",
      },
      {
        name: "Deep foam clean",
        when: "For a unit that smells, drips or hasn’t been cleaned in a year.",
        includes: [
          "Everything in a general service",
          "Foam-jet clean of the indoor unit",
          "Blower and fan cleaned",
        ],
        time: "About 1½ hours a unit",
      },
      {
        name: "Gas top-up",
        when: "For a unit that’s low on refrigerant.",
        includes: ["Leak check", "Refrigerant top-up", "Cooling test"],
        time: "About 1 hour a unit",
      },
      {
        name: "Not cooling",
        when: "When you don’t know what’s wrong.",
        includes: ["Fault diagnosis", "A written quote for the fix"],
        time: "About 45 minutes",
      },
    ],
    notIncluded:
      "Spare parts are separate. A general service and a foam clean check the gas but don’t include a top-up, and a top-up doesn’t include repairing a leak.",
    guide: {
      title: "What is your AC telling you?",
      intro: "Most faults give a warning first.",
      items: [
        [
          "It runs, but the room stays warm",
          "Wash the filters first. If that changes nothing, the coils may be dirty or the gas low, and a technician should look.",
        ],
        [
          "It drips inside",
          "The drain line is usually blocked. Flushing it is part of a general service. Switch the unit off if water is near a socket.",
        ],
        [
          "It smells when it starts",
          "Damp dust has built up on the coil and blower. That’s the job a deep foam clean is for.",
        ],
        [
          "There’s ice on the pipe or coil",
          "Turn it off and let it thaw. Ice points to poor airflow or low gas, and running it can damage the compressor.",
        ],
      ],
    },
    faq: [
      {
        q: "How often should I service my AC?",
        a: "Twice a year suits most homes that use the AC daily. Service it more often if you live by the sea or on a dusty road, and wash the filters yourself every few weeks.",
      },
      {
        q: "Does an AC need gas every year?",
        a: "No. The gas runs in a sealed system and isn’t used up. If it’s low, it has leaked, so ask for a leak check before paying for a top-up.",
      },
      {
        q: "Will the technician repair a fault on the same visit?",
        a: "You’ll get a diagnosis and a written quote first. Nothing is repaired until you’ve seen the price.",
      },
    ],
  },
  {
    slug: "pest-control",
    name: "Pest control",
    title: "Pest control and fumigation in Accra",
    description:
      "Fumigation for mosquitoes, cockroaches and ants, plus rodent control and termite inspection for homes in Accra. See what’s included and how to prepare.",
    headline: "Pest control in Accra.",
    lead: "Treatment by licensed operators for mosquitoes, cockroaches, ants, rodents and termites, with a return visit where the job needs one.",
    options: [
      {
        name: "General fumigation",
        when: "For mosquitoes, cockroaches, ants and flies.",
        includes: [
          "Indoor spraying",
          "Spray around the compound",
          "Gel bait in the kitchen",
          "Re-treatment if pests return within 30 days",
        ],
        time: "About 1½ hours for up to two bedrooms, 2½ hours for three or four",
      },
      {
        name: "Rodent control",
        when: "For rats and mice.",
        includes: [
          "Inspection",
          "Bait stations and traps",
          "One follow-up visit",
        ],
        time: "About 1½ hours for the first visit",
      },
      {
        name: "Termite inspection",
        when: "For mud trails, hollow-sounding wood or wings by the window.",
        includes: ["Inspection", "A written quote for treatment"],
        time: "About 1 hour",
      },
    ],
    notIncluded:
      "General fumigation doesn’t treat rodents or termites. Termite treatment is quoted after the inspection.",
    guide: {
      title: "Before and after fumigation",
      intro: "Good preparation makes the treatment last.",
      items: [
        [
          "The night before",
          "Seal food, plates and toothbrushes in bags or cupboards. Clear under the sink and pull furniture away from the walls.",
        ],
        [
          "On the day",
          "Take children and pets out of the home, and cover the fish tank with its pump off. Tell the operator if anyone has asthma or is pregnant.",
        ],
        [
          "When you return",
          "Wait for as long as the operator tells you. Then open the windows and wipe the surfaces where you prepare food.",
        ],
        [
          "In the weeks after",
          "Leave the skirting boards unmopped for a few days so the treatment can work. Empty standing water, where mosquitoes breed.",
        ],
      ],
    },
    faq: [
      {
        q: "What does general fumigation treat?",
        a: "Mosquitoes, cockroaches, ants and flies. Rodents and termites need a different treatment, so they’re separate services.",
      },
      {
        q: "What if the pests come back?",
        a: "General fumigation includes re-treatment if pests return within 30 days. Rodent control includes one follow-up visit.",
      },
      {
        q: "Who does the work?",
        a: "Licensed operators using approved products. Pest control professionals must have a valid EPA licence to join GRID Pro.",
      },
    ],
  },
];

export const serviceBySlug = (slug: string) =>
  homeServices.find((s) => s.slug === slug);

/** The photo and the GRID Pro page that go with a service. */
export const tradeFor = (slug: string) =>
  trades.find((t) => t.service === slug)!;

export const bookingSteps = [
  {
    title: "Choose the service",
    body: "Pick what you need and a time. You’ll see what’s included and a fixed price.",
  },
  {
    title: "Pay with Mobile Money",
    body: "GRID will hold your payment until the job is done.",
  },
  {
    title: "Meet your professional",
    body: "We’ll match you with a professional whose Ghana Card we’ve checked.",
  },
  {
    title: "Get the job done",
    body: "Follow the visit in the app, from on the way to finished.",
  },
];

export const bookingFaq = {
  q: "Can I book today?",
  a: `Not yet. We’re verifying professionals now, and bookings will open first in ${launchAreas}. The GRID app will show when your area is ready.`,
};
