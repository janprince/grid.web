import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";

import { ApplyBand } from "@/components/apply-band";
import { EarningsTable, KeepShare, SkillList } from "@/components/earnings";
import {
  ButtonLink,
  CheckList,
  Container,
  Faq,
  Overline,
  SectionHeading,
  ServiceArt,
  Steps,
} from "@/components/ui";
import { proFaq, proSteps } from "@/content/pro";
import { baseRequirements, tradeByPath, trades } from "@/content/trades";
import { getCatalogue } from "@/lib/catalogue";
import { site } from "@/lib/site";

export function generateStaticParams() {
  return trades.map((t) => ({ trade: t.path }));
}

export async function generateMetadata({
  params,
}: PageProps<"/pro/[trade]">): Promise<Metadata> {
  const trade = tradeByPath((await params).trade);
  if (!trade) return {};
  return {
    title: `${trade.label} jobs with GRID Pro`,
    description: trade.lead,
  };
}

export default async function TradePage({ params }: PageProps<"/pro/[trade]">) {
  const trade = tradeByPath((await params).trade);
  if (!trade) notFound();

  const catalogue = await getCatalogue();
  const keep = 100 - (catalogue?.feePercent ?? site.fallbackFeePercent);
  const applyHref = `/pro/apply?service=${trade.service}`;

  return (
    <>
      <section style={{ background: trade.tint }}>
        <Container className="grid items-center gap-8 py-12 sm:py-20 lg:grid-cols-[1.3fr_0.7fr]">
          <div>
            <Overline>GRID Pro · {trade.people}</Overline>
            <h1 className="mt-3 text-[36px] font-extrabold leading-[1.08] tracking-[-0.03em] sm:text-[52px]">
              {trade.headline}
            </h1>
            <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-muted sm:text-[18px]">
              {trade.lead}
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href={applyHref}>Apply now</ButtonLink>
              <ButtonLink href="#earnings" variant="secondary" className="bg-white/70">
                See what you earn
              </ButtonLink>
            </div>
            <p className="mt-4 text-[14px] font-semibold text-muted">
              No fee to join · You keep {keep}% of every job · Paid to MoMo
            </p>
          </div>
          <div className="mx-auto w-48 sm:w-64 lg:w-full lg:max-w-xs">
            <ServiceArt slug={trade.service} fluid priority />
          </div>
        </Container>
      </section>

      <section id="earnings" className="scroll-mt-20 py-14 sm:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHeading
              overline="What you earn"
              title={`${trade.label} jobs and your earnings`}
              lead="GRID's prices today. Every job offer shows you the same breakdown before you accept."
            />
            <div className="mt-8">
              <Suspense fallback={null}>
                <EarningsTable service={trade.service} />
              </Suspense>
            </div>
          </div>
          <div className="space-y-10">
            <div>
              <h2 className="text-[20px] font-bold">The work</h2>
              <div className="mt-4">
                <Suspense fallback={null}>
                  <SkillList service={trade.service} fallback={trade.work} />
                </Suspense>
              </div>
            </div>
            <div>
              <h2 className="text-[20px] font-bold">What you need</h2>
              <div className="mt-4">
                <CheckList items={[...baseRequirements, ...trade.extraRequirements]} />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-subtle py-14 sm:py-20">
        <Container>
          <SectionHeading overline="How it works" title="From applying to getting paid" />
          <div className="mt-10">
            <Steps steps={proSteps} />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-20">
        <Container className="max-w-3xl">
          <SectionHeading overline="Questions" title="Good to know" />
          <div className="mt-8">
            <Faq items={proFaq(keep)} />
          </div>
        </Container>
      </section>

      <ApplyBand
        title={`Start getting ${trade.label.toLowerCase()} jobs`}
        service={trade.service}
      />

      {/* On phones the next step is always one tap away. */}
      <div className="sticky bottom-0 z-30 border-t border-line bg-white/95 p-3 backdrop-blur sm:hidden">
        <ButtonLink href={applyHref} className="w-full">
          Apply now · keep <KeepShare />
        </ButtonLink>
      </div>
    </>
  );
}
