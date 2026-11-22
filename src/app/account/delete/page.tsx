import type { Metadata } from "next";

import { DocPage } from "@/components/legal";
import { ButtonLink } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your account",
  description:
    "How to delete your GRID or GRID Pro account and what happens to your data.",
};

export default function DeleteAccountPage() {
  return (
    <DocPage overline="Account" title="Delete your GRID account">
      <p>
        You can ask us to delete your GRID or GRID Pro account and the personal
        information linked to it at any time.
      </p>

      <h2>How to ask</h2>
      <ul>
        <li>
          Message us on WhatsApp, or email {site.support.email}, from or with
          the phone number on your account.
        </li>
        <li>Say which app you use: GRID or GRID Pro.</li>
        <li>
          We confirm it&apos;s you with a code sent to that number, then delete
          the account within 30 days and tell you when it&apos;s done.
        </li>
      </ul>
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
        <li>
          For professionals: your Ghana Card photos, selfie, licences and payout
          details.
        </li>
      </ul>

      <h2>What we keep, and for how long</h2>
      <p>
        Records of payments, refunds and payouts are kept for as long as the
        law requires (usually six years) for tax and fraud prevention, with
        your name and number removed where possible. Anything still in
        progress, such as a booking, refund or unpaid earnings, is settled
        before the account is deleted.
      </p>
    </DocPage>
  );
}
