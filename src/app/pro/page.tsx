import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";

import { ApplyBand } from "@/components/apply-band";
import { EarningsTable } from "@/components/earnings";
import {
  ButtonLink,
  CheckList,
  Container,
  Faq,
  NavyPanel,
  Overline,
  SectionHeading,
  ServiceArt,
  Steps,
} from "@/components/ui";
import { proFaq, proSteps } from "@/content/pro";
import { baseRequirements, trades } from "@/content/trades";
import { getCatalogue } from "@/lib/catalogue";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Earn with GRID Pro",
  description:
    "Cleaning, laundry, AC servicing and pest control jobs in Accra. GRID sets the price, finds the customer and pays you to Mobile Money after every job.",
};

export default async function ProPage() {
  const catalogue = await getCatalogue();
  const keep = 100 - (catalogue?.feePercent ?? site.fallbackFeePercent);

  return (
    <>
      <NavyPanel id="pro-hero">
        <Container className="py-16 sm:py-24">
          <div className="max-w-3xl">
            <Overline light>GRID Pro · For professionals</Overline>
            <h1 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[58px]">
              Get booked for home services near you.
            </h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-on-navy-muted sm:text-[19px]">
              Cleaning, laundry, AC servicing and pest control jobs in Accra.
              GRID sets the price, finds the customer and pays you to Mobile
              Money.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="/pro/apply" variant="onNavy">
                Apply now
              </ButtonLink>
              <ButtonLink href="#earnings" variant="onNavyGhost">
                See what you earn
              </ButtonLink>
            </div>
          </div>
          <dl className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              ["No fee", "to join"],
              [`${keep}%`, "of every job is yours"],
              ["MoMo", "paid every Friday"],
              ["Near you", "jobs in your area"],
            ].map(([big, small]) => (
              <div
                key={small}
                className="rounded-[var(--radius-panel)] bg-navy-light/60 p-4 ring-1 ring-inset ring-on-navy-line"
              >
                <dt className="text-[22px] font-extrabold text-amber">{big}</dt>
                <dd className="mt-0.5 text-[14px] text-on-navy-muted">{small}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </NavyPanel>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            overline="Your trade"
            title="Choose your trade"
            lead="See the jobs, the prices and what you'll earn for your kind of work."
          />
          <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
            {trades.map((t) => (
              <li key={t.path}>
                <Link
                  href={`/pro/${t.path}`}
                  className="flex h-full flex-col items-start rounded-[var(--radius-card)] bg-white p-4 shadow-[var(--shadow-raised)] transition-shadow hover:shadow-[var(--shadow-lifted)] sm:p-5"
                >
                  <ServiceArt slug={t.service} size={64} />
                  <span className="mt-3 text-[16px] font-bold leading-tight">
                    {t.people}
                  </span>
                  <span className="mt-1 text-[14px] font-semibold text-navy">
                    See jobs →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-subtle py-16 sm:py-20">
        <Container>
          <SectionHeading overline="How it works" title="From applying to getting paid" />
          <div className="mt-10">
            <Steps steps={proSteps} />
          </div>
        </Container>
      </section>

      <section id="earnings" className="scroll-mt-20 py-16 sm:py-20">
        <Container>
          <SectionHeading
            overline="What you earn"
            title="You see your earnings before you accept"
            lead="These are GRID's prices today. Every job offer shows the same breakdown."
          />
          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            {trades.map((t) => (
              <div key={t.path}>
                <div className="mb-3 flex items-center gap-3">
                  <ServiceArt slug={t.service} size={40} />
                  <h3 className="text-[18px] font-bold">{t.label}</h3>
                </div>
                <Suspense fallback={null}>
                  <EarningsTable service={t.service} limit={3} />
                </Suspense>
                <Link
                  href={`/pro/${t.path}`}
                  className="mt-3 inline-block text-[15px] font-semibold text-navy hover:underline"
                >
                  All {t.label.toLowerCase()} jobs
                </Link>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-subtle py-16 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-2">
          <div>
            <SectionHeading
              overline="What you need"
              title="Ready to start?"
              lead="Have these with you when you sign up in the app."
            />
            <div className="mt-8">
              <CheckList
                items={[
                  ...baseRequirements,
                  "For pest control: a valid EPA licence",
                ]}
              />
            </div>
          </div>
          <div>
            <SectionHeading overline="Questions" title="Good to know" />
            <div className="mt-8">
              <Faq items={proFaq(keep)} />
            </div>
          </div>
        </Container>
      </section>

      <ApplyBand />
    </>
  );
}
