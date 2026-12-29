import type { Metadata } from "next";

import { ButtonLink, Container, Faq, Overline } from "@/components/ui";
import { site, telLink, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/support" },
  title: "Support",
  description: "Get support for the GRID and GRID Pro apps: call, WhatsApp or email us, and find answers about bill payments, bookings and your account.",
};

const paymentQuestions = [
  {
    q: "I paid but my ECG top-up or bill hasn't come through.",
    a: "Most payments finish in under a minute. Open Activity in the app to see where it stands. If it says failed, you have not been charged, or a refund is on the way. If you're unsure, WhatsApp us with the reference.",
  },
  {
    q: "I didn't get the Mobile Money prompt.",
    a: "Make sure your phone is on and unlocked. You can also approve it from your wallet's menu under pending approvals. GRID will never ask for your PIN.",
  },
];
const serviceQuestions = [
  {
    q: "When can I book a home service?",
    a: "Bookings will open in Accra first. The app will show when cleaning, laundry, AC servicing and pest control are available.",
  },
  {
    q: "How do I join GRID Pro?",
    a: "Apply online and download GRID Pro on the confirmation page. Use the same number to sign in and complete verification before bookings open.",
  },
];

export default function SupportPage() {
  return (
    <section className="py-12 sm:py-16">
      <Container width="max-w-3xl">
        <Overline>GRID support</Overline>
        <h1 className="mt-2 text-[34px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[42px]">
          We&apos;re here to help
        </h1>
        <p className="mt-3 text-[17px] text-muted">{site.support.hours}.</p>

        <div className="mt-8 grid gap-3 sm:grid-cols-3">
          <ButtonLink href={whatsappLink("Hi GRID, I need help.")}>
            WhatsApp us
          </ButtonLink>
          <ButtonLink href={telLink()} variant="secondary">
            Call {site.support.phone}
          </ButtonLink>
          <ButtonLink href={`mailto:${site.support.email}`} variant="secondary">
            {site.support.email}
          </ButtonLink>
        </div>

        <h2 className="mt-14 text-[22px] font-bold">Utility payments</h2>
        <div className="mt-5">
          <Faq items={paymentQuestions} />
          <h2 className="mt-10 mb-5 text-[22px] font-bold">
            Home services and GRID Pro
          </h2>
          <Faq items={serviceQuestions} />
          <div className="flex flex-wrap gap-5 mt-8">
            <ButtonLink href="/pro/apply">Join GRID Pro</ButtonLink>
            <ButtonLink variant="secondary" href="/account/delete">
              Delete your account
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
