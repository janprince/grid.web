import { site } from "@/lib/site";

export const proSteps = [
  {
    title: "Apply in two minutes",
    body: "Tell us your trade and where you live. We text you the GRID Pro app.",
  },
  {
    title: "Get verified",
    body: "Add your Ghana Card, a selfie and your Mobile Money number in the app. We check every professional.",
  },
  {
    title: "Get jobs near you",
    body: "Job offers come to your phone with the price and what you'll earn. Accept the ones that suit you.",
  },
  {
    title: "Get paid",
    body: "Your earnings are ready after every job and paid to your Mobile Money every Friday.",
  },
];

export const proFaq = (keepPercent: number) => [
  {
    q: "Does it cost anything to join?",
    a: `No. There's no fee to join GRID Pro. GRID keeps a share of each job, and you keep ${keepPercent}% of the price. You see exactly what you'll earn before you accept a job.`,
  },
  {
    q: "Who sets the price?",
    a: "GRID sets one price for every job, so customers book without haggling and you never have to quote.",
  },
  {
    q: "How do I get jobs?",
    a: "When a customer near you books, GRID sends the offer to your phone with the job, the place, the time and your earnings. You accept or decline.",
  },
  {
    q: "When and how am I paid?",
    a: "Customers pay GRID when they book. Your earnings are ready once the job is done and are paid to your Mobile Money every Friday.",
  },
  {
    q: "Where are the jobs?",
    a: `We're starting in Accra: ${site.launchAreas.join(", ")}, with more areas soon. You can live anywhere you can travel to the jobs from.`,
  },
  {
    q: "What happens to my ID?",
    a: "Your Ghana Card and selfie are only used to verify you. They are never shown to customers.",
  },
  {
    q: "Do I need a smartphone?",
    a: "Yes, an Android phone with data. GRID Pro is where you receive jobs, follow each step and see your earnings.",
  },
];
