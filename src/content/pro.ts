import { site } from "@/lib/site";

export const proSteps = [
  {
    title: "Apply online",
    body: "Tell us your trade and where you live. Download GRID Pro after you apply.",
  },
  {
    title: "Get verified",
    body: "Add your Ghana Card, a selfie and your Mobile Money number in the app. We check every professional.",
  },
  {
    title: "Choose your jobs",
    body: "Once bookings open, you’ll see the work, location and earnings before you accept.",
  },
  {
    title: "Get paid",
    body: "You’ll receive your earnings by Mobile Money on Fridays.",
  },
];

export const proFaq = (keepPercent?: number) => [
  {
    q: "Can I start working today?",
    a: "We’re verifying professionals ahead of launch in Accra. Job offers will begin when customers can book services in your area.",
  },
  {
    q: "Does it cost anything to join?",
    a: `No. There's no fee to join GRID Pro. ${keepPercent === undefined ? "GRID takes a share of each job." : `You’ll keep ${keepPercent}% of the price.`} You see exactly what you'll earn before you accept a job.`,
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
    a: "Customers will pay GRID at booking. GRID will send earnings from completed jobs to your Mobile Money account on Fridays.",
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
