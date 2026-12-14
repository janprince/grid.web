import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { Closing } from "@/components/closing";
import { PlayLink } from "@/components/play-link";
import { Faq, Steps } from "@/components/ui";
import {
  bookingFaq,
  bookingSteps,
  homeServices,
  launchAreas,
  tradeFor,
} from "@/content/services";

export const metadata: Metadata = {
  title: "Home services in Accra: cleaning, laundry, AC and pest control",
  description:
    "Home cleaning, laundry, AC servicing and pest control in Accra from verified professionals, at fixed prices. Compare services and see how booking will work.",
  alternates: { canonical: "/services" },
};

const faq = [
  bookingFaq,
  {
    q: "How will prices work?",
    a: "Each service has a fixed price, set by GRID and shown before you book. If a job needs a diagnosis first, like an AC that won’t cool, you’ll get a written quote for the repair.",
  },
  {
    q: "How does GRID check its professionals?",
    a: "Everyone who joins GRID Pro gives us their Ghana Card, a selfie and a Mobile Money number in their own name. Pest control professionals must also have a valid EPA licence.",
  },
  {
    q: "When is the professional paid?",
    a: "After the job is done. GRID will hold your payment until then.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="wrap lede">
        <Breadcrumbs trail={[{ name: "Home services", path: "/services" }]} />
        <h1>Home services in Accra, at a price you know first.</h1>
        <p>
          Cleaning, laundry, AC servicing and pest control from professionals
          GRID has verified. Bookings open soon, starting in {launchAreas}.
        </p>
      </section>
      <section className="wrap service-rows" aria-label="Services">
        {homeServices.map((s) => {
          const trade = tradeFor(s.slug);
          return (
            <Link key={s.slug} href={`/services/${s.slug}`}>
              <Image
                src={`/website/${s.slug}.webp`}
                alt={trade.alt}
                width={720}
                height={480}
                sizes="(max-width: 760px) 100vw, 560px"
              />
              <div>
                <h2>{s.name}</h2>
                <p>{s.lead}</p>
                <ul>
                  {s.options.map((o) => (
                    <li key={o.name}>{o.name}</li>
                  ))}
                </ul>
                <b>See what’s included →</b>
              </div>
            </Link>
          );
        })}
      </section>
      <section className="paper">
        <div className="wrap block-space">
          <h2 className="mb-9">How booking will work</h2>
          <Steps steps={bookingSteps} />
        </div>
      </section>
      <section className="wrap spread from-top">
        <div className="aside">
          <h2>Before you book</h2>
          <p>
            Get the GRID app now to pay your bills. Home services will open in
            the same app.
          </p>
          <div className="mt-7">
            <PlayLink navy />
          </div>
        </div>
        <Faq items={faq} />
      </section>
      <Closing title="One app for everything home." />
    </>
  );
}
