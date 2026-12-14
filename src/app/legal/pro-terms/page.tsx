import type { Metadata } from "next";

import { DocPage } from "@/components/legal";
import { getCatalogue } from "@/lib/catalogue";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/legal/pro-terms" },
  title: "GRID Pro terms",
  description: "The terms for professionals who take jobs through GRID Pro.",
};

export default async function ProTermsPage() {
  const fee = (await getCatalogue())?.feePercent ?? site.fallbackFeePercent;
  return (
    <DocPage overline="Legal" title="GRID Pro terms" updated="22 November 2026" draft>
      <p>
        These terms apply to professionals who take jobs through the GRID Pro
        app. By joining GRID Pro you agree to them and to our{" "}
        <a href="/legal/terms">terms of use</a>.
      </p>

      <h2>Joining and verification</h2>
      <ul>
        <li>There is no fee to join.</li>
        <li>
          You must be 18 or older, have a valid Ghana Card and a Mobile Money
          number or bank account in your own name.
        </li>
        <li>
          GRID verifies every professional before they get jobs. Some services
          need a licence; pest control needs a valid EPA licence.
        </li>
        <li>Everything you tell us must be true and kept up to date.</li>
      </ul>

      <h2>Jobs and prices</h2>
      <ul>
        <li>
          GRID sets the price of every job. Each offer shows the job, place,
          time and what you will earn. You choose which offers to accept.
        </li>
        <li>
          GRID keeps {fee}% of the job price. The rest is yours, as shown on the
          offer.
        </li>
        <li>
          Once you accept a job, turn up on time, follow each step in the app
          and do the work to a good standard.
        </li>
        <li>
          Don&apos;t ask customers for extra payment or take GRID customers
          off the app.
        </li>
      </ul>

      <h2>Getting paid</h2>
      <p>
        Your earnings become available once the customer confirms the job, or
        automatically 24 hours after you finish if they don&apos;t respond.
        Available earnings are paid to your Mobile Money or bank account every
        Friday.
      </p>

      <h2>Conduct and safety</h2>
      <p>
        Treat customers and their homes with respect. GRID may pause or end
        your access for poor conduct, repeated no-shows, low ratings or fraud.
      </p>

      <h2>Your status</h2>
      <p>
        You work as an independent professional, not an employee of GRID. You
        are responsible for your own tools, taxes and licences.
      </p>

      <h2>Contact</h2>
      <p>
        Questions: {site.support.email} or {site.support.phone}.
      </p>
    </DocPage>
  );
}
