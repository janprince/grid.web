import type { Metadata } from "next";

import { DocPage } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/legal/terms" },
  title: "Terms of use",
  description: "The terms for using GRID to pay bills and book home services.",
};

export default function TermsPage() {
  return (
    <DocPage overline="Legal" title="Terms of use" updated="22 November 2026" draft>
      <p>
        These terms apply when you use the GRID app or this website to pay
        bills or book home services. By using GRID you agree to them.
      </p>

      <h2>Your account</h2>
      <p>
        You sign in with your phone number and a one-time code. Keep your phone
        secure: anyone who can read your texts can sign in as you. You must be
        18 or older to use GRID.
      </p>

      <h2>Paying bills</h2>
      <ul>
        <li>
          You are responsible for the account numbers you enter. Check the name
          GRID shows before you pay.
        </li>
        <li>
          Payments are made with Mobile Money through Hubtel. Your network may
          add a charge, which is shown on the payment prompt.
        </li>
        <li>
          If a biller does not accept a payment, GRID refunds it to the wallet
          that paid.
        </li>
      </ul>

      <h2>Booking home services</h2>
      <ul>
        <li>GRID sets the price of every job. You see it before you book.</li>
        <li>
          You pay when you book. GRID holds the payment until you confirm the
          job is done, or until it is confirmed automatically after 24 hours.
        </li>
        <li>
          If no professional takes your booking, or you cancel before the
          professional sets off, you get your money back.
        </li>
        <li>
          Jobs are carried out by independent professionals verified by GRID.
          Please give them safe access and accurate details about the job.
        </li>
        <li>
          If something goes wrong, contact us as soon as you can and we will
          help put it right.
        </li>
      </ul>

      <h2>Acceptable use</h2>
      <p>
        Don&apos;t misuse GRID: no fraud, no false bookings, no abuse of
        professionals or staff, and no attempts to break or reverse-engineer
        the service. We may suspend accounts that do.
      </p>

      <h2>Liability</h2>
      <p>
        We work hard to keep GRID available and accurate, but we can&apos;t
        promise it will always be uninterrupted. To the extent the law allows,
        GRID is not liable for indirect losses.
      </p>

      <h2>Changes and contact</h2>
      <p>
        We may update these terms and will tell you about important changes in
        the app. Questions: {site.support.email} or {site.support.phone}.
      </p>
    </DocPage>
  );
}
