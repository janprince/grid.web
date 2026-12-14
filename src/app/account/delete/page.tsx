import type { Metadata } from "next";

import { DocPage } from "@/components/legal";
import { ButtonLink } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/account/delete" },
  title: "Delete your account",
  description:
    "How to delete your GRID or GRID Pro account and what happens to your data.",
};

export default function DeleteAccountPage() {
  return (
    <DocPage overline="Account" title="Delete your GRID account">
      <p>
        You can delete your GRID account at any time. GRID and GRID Pro share
        one account per phone number, so deleting it removes both.
      </p>

      <h2>In the app</h2>
      <ul>
        <li>
          <strong>GRID:</strong> open Profile, then Delete account.
        </li>
        <li>
          <strong>GRID Pro:</strong> open Account, then Delete account.
        </li>
        <li>
          Confirm, and the account is deleted straight away. If a booking,
          job, payment or refund is still under way, or GRID still owes you
          money, the app tells you what to finish first.
        </li>
      </ul>

      <h2>Without the app</h2>
      <p>
        Message us on WhatsApp, or email {site.support.email}, from the phone
        number on your account. We confirm it&apos;s you with a code sent to
        that number, delete the account within 30 days, and tell you when
        it&apos;s done.
      </p>
      <div className="not-prose my-6">
        <ButtonLink
          href={whatsappLink("Hi GRID, please delete my account. My number is: ")}
        >
          Ask on WhatsApp
        </ButtonLink>
      </div>

      <h2>What we delete</h2>
      <ul>
        <li>Your profile: name, phone number and email.</li>
        <li>Saved homes, addresses and utility accounts.</li>
        <li>The address and notes on your past bookings.</li>
        <li>Your support messages.</li>
        <li>
          For professionals: your profile, Ghana Card photos, selfie, licences,
          portfolio and payout details.
        </li>
      </ul>

      <h2>What we keep, and for how long</h2>
      <p>
        Records of payments, refunds and payouts are kept for as long as the
        law requires (usually six years) for tax and fraud prevention, with
        your name removed. These records keep the Mobile Money number that
        paid or was paid. You can sign up again later with the same phone
        number; it starts as a new account.
      </p>
    </DocPage>
  );
}
