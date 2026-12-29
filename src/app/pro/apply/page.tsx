import type { Metadata } from "next";
import { Suspense } from "react";

import { CheckList, Container, Overline } from "@/components/ui";
import { baseRequirements } from "@/content/trades";

import { ApplyForm } from "./apply-form";

export const metadata: Metadata = {
  alternates: { canonical: "/pro/apply" },
  title: "Apply to GRID Pro",
  description:
    "Apply online and finish verification in GRID Pro before bookings open.",
};

export default function ApplyPage() {
  return (
    <section className="bg-subtle py-10 sm:py-16">
      <Container className="grid gap-10 lg:grid-cols-[1fr_0.8fr] lg:items-start">
        <div className="rounded-[var(--radius-hero)] bg-white p-5 shadow-[var(--shadow-raised)] sm:p-8">
          <Overline>GRID Pro</Overline>
          <h1 className="mt-2 text-[30px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[36px]">
            Join GRID Pro
          </h1>
          <p className="mt-2 text-[16px] leading-relaxed text-muted">
            Tell us about your work, then complete verification in the Android
            app. We’re accepting applications ahead of launch in Accra.
          </p>
          <div className="mt-8">
            <Suspense fallback={<div className="h-[640px]" />}>
              <ApplyForm />
            </Suspense>
          </div>
        </div>
        <aside className="space-y-6 lg:sticky lg:top-24">
          <div>
            <h2 className="text-[18px] font-bold">What happens next</h2>
            <ol className="mt-4 space-y-4 text-[15px] leading-relaxed text-muted">
              <li>
                <span className="font-bold text-ink">1. Get the app.</span>{" "}
                Download GRID Pro on the next page.
              </li>
              <li>
                <span className="font-bold text-ink">
                  2. Sign in and verify.
                </span>{" "}
                Use the same number, then add your Ghana Card, a selfie and your
                Mobile Money number.
              </li>
              <li>
                <span className="font-bold text-ink">3. Get approved.</span> We
                review your details. Offers can begin once bookings open in your
                area.
              </li>
            </ol>
          </div>
          <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-raised)]">
            <h2 className="text-[16px] font-bold">Have these ready</h2>
            <div className="mt-4">
              <CheckList
                items={[...baseRequirements, "Pest control: your EPA licence"]}
              />
            </div>
          </div>
        </aside>
      </Container>
    </section>
  );
}
