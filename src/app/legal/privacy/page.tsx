import type { Metadata } from "next";

import { DocPage } from "@/components/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/legal/privacy" },
  title: "Privacy policy",
  description: "What GRID collects, why, who we share it with and your rights.",
};

export default function PrivacyPage() {
  return (
    <DocPage overline="Legal" title="Privacy policy" updated="22 November 2026" draft>
      <p>
        This policy explains what personal information GRID collects through
        this website and the GRID and GRID Pro apps, why we use it, who we
        share it with and the choices you have. We handle personal data in line
        with Ghana&apos;s Data Protection Act, 2012 (Act 843).
      </p>

      <h2>What we collect</h2>
      <h3>Everyone</h3>
      <ul>
        <li>Your phone number and name, and an email address if you give one.</li>
        <li>
          Records of what you do with GRID: payments, bookings, messages to
          support and ratings.
        </li>
        <li>
          Basic technical information such as your device type and app version,
          used to keep the service working.
        </li>
      </ul>
      <h3>Customers</h3>
      <ul>
        <li>
          Your homes&apos; addresses and map locations, so professionals can find
          you and we can tell which areas we serve.
        </li>
        <li>
          Utility account numbers you save, such as meter, water account and
          smartcard numbers, and the names billers return for them.
        </li>
        <li>
          Payment records from Mobile Money. We never see or store your Mobile
          Money PIN.
        </li>
      </ul>
      <h3>Professionals (GRID Pro)</h3>
      <ul>
        <li>
          What you tell us when you apply: services, the area you live in and
          your experience.
        </li>
        <li>
          Photos of your Ghana Card, a selfie, any licences you add (such as an
          EPA licence) and your payout details.
        </li>
        <li>Your jobs, earnings, ratings and, while on a job, its progress.</li>
      </ul>
      <h3>This website</h3>
      <ul>
        <li>What you enter in the application form.</li>
        <li>
          Where your visit came from (for example an ad or a flyer), kept in
          your browser so we know which channels work.
        </li>
        <li>
          If enabled, the Meta pixel, which tells Meta that an application was
          completed so our ads reach the right people.
        </li>
      </ul>

      <h2>How we use it</h2>
      <ul>
        <li>To provide GRID: pay bills, book and complete jobs, and pay professionals.</li>
        <li>To verify professionals and keep customers and professionals safe.</li>
        <li>To send you codes, receipts, job updates and, for applicants, the GRID Pro app link and follow-ups.</li>
        <li>To prevent fraud, resolve disputes and meet our legal obligations.</li>
        <li>To understand and improve GRID.</li>
      </ul>

      <h2>Who we share it with</h2>
      <ul>
        <li>
          <strong>Payment and billing partners</strong>, such as Hubtel and the
          billers you pay, to take payments and deliver what you bought.
        </li>
        <li>
          <strong>SMS providers</strong>, to send codes and messages.
        </li>
        <li>
          <strong>Hosting and storage providers</strong> that run our servers
          and keep files such as verification photos.
        </li>
        <li>
          <strong>The other side of a job.</strong> A professional sees the
          customer&apos;s name, address and job details. A customer sees the
          professional&apos;s name, photo and rating. Your Ghana Card is never
          shown to customers.
        </li>
        <li>Authorities, when the law requires it.</li>
      </ul>
      <p>We do not sell your personal information.</p>

      <h2>How long we keep it</h2>
      <p>
        We keep your information while you use GRID. Payment and tax records
        are kept for as long as the law requires, even after you delete your
        account. Applications that never become accounts are deleted after 12
        months.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see the information we hold about you, correct it, or
        delete your account. See{" "}
        <a href="/account/delete">how to delete your account</a>.
      </p>

      <h2>Contact</h2>
      <p>
        Questions about privacy: email {site.support.email} or call{" "}
        {site.support.phone}.
      </p>
    </DocPage>
  );
}
