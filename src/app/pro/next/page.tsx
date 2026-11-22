import type { Metadata } from "next";
import { Suspense } from "react";

import { TrackLead } from "@/components/meta-pixel";
import { CheckList, Container } from "@/components/ui";
import { baseRequirements } from "@/content/trades";

import { NextHeader } from "./next-header";

export const metadata: Metadata = {
  title: "Get GRID Pro",
  robots: { index: false },
};

export default function NextStepsPage() {
  return (
    <section className="bg-subtle py-10 sm:py-16">
      <Container className="max-w-2xl">
        <div className="rounded-[var(--radius-hero)] bg-white p-6 shadow-[var(--shadow-raised)] sm:p-10">
          <Suspense fallback={<div className="h-64" />}>
            <NextHeader />
          </Suspense>

          <div className="mt-10 border-t border-line pt-8">
            <h2 className="text-[18px] font-bold">Then, in the app</h2>
            <ol className="mt-4 space-y-3 text-[15px] leading-relaxed text-muted">
              <li>
                <span className="font-bold text-ink">1.</span> Sign in with the
                number you applied with. We text you a code.
              </li>
              <li>
                <span className="font-bold text-ink">2.</span> Add your
                services, your area and your Mobile Money number.
              </li>
              <li>
                <span className="font-bold text-ink">3.</span> Photograph your
                Ghana Card and take a selfie. We use them only to verify you.
              </li>
              <li>
                <span className="font-bold text-ink">4.</span> Submit. We
                review every application and let you know.
              </li>
            </ol>
          </div>

          <div className="mt-8 rounded-[var(--radius-card)] bg-navy-soft p-6">
            <h2 className="text-[16px] font-bold">Have these ready</h2>
            <div className="mt-4">
              <CheckList
                items={[...baseRequirements, "Pest control: your EPA licence"]}
              />
            </div>
          </div>

          <p className="mt-8 text-center text-[13px] text-muted">
            GRID will never ask for your Mobile Money PIN.
          </p>
        </div>
      </Container>
      <TrackLead />
    </section>
  );
}
