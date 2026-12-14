import Image from "next/image";
import Link from "next/link";
import { ApplyBand } from "./apply-band";
import {
  EarningsExample,
  EarningsTable,
  LeadPay,
  SkillList,
} from "./earnings";
import { CheckList, Faq, Steps } from "./ui";
import { proFaq, proSteps } from "@/content/pro";
import {
  baseRequirements,
  proCraft,
  trades,
  type Craft,
  type Trade,
} from "@/content/trades";
import { getCatalogue } from "@/lib/catalogue";

/** The case for skilled hands, said plainly and large. */
function CraftBand({ craft }: { craft: Craft }) {
  return (
    <section className="craft">
      <div className="wrap">
        <h2>
          {craft.claim} <span>{craft.limit}</span>
        </h2>
        <p>{craft.body}</p>
      </div>
    </section>
  );
}

export async function Recruitment({ trade }: { trade?: Trade }) {
  const catalogue = await getCatalogue();
  const example = (service: string) =>
    catalogue?.services.find((s) => s.slug === service)?.packages[0];
  const applyHref = trade
    ? "/pro/apply?service=" + trade.service
    : "/pro/apply";
  const hasEstimates = trades.some((t) => example(t.service));
  const leadJob = trade && example(trade.service);
  const hero = trade ?? trades.find((t) => t.service === "laundry")!;
  return (
    <>
      <section className="wrap pair pro-intro">
        <div>
          <h1>{trade?.headline ?? "The future still needs your hands."}</h1>
          <p>
            {trade?.lead ??
              "A phone can book a laundry pickup. It takes a skilled pair of hands to get a shirt pressed just right."}
          </p>
          <p>
            {trade?.jobs ?? "Home service jobs"} in Accra will open with
            customer bookings. Join GRID Pro and get verified first.
          </p>
          {catalogue && leadJob && (
            <LeadPay job={leadJob} fee={catalogue.feePercent} />
          )}
          <div className="actions">
            <Link className="action" href={applyHref}>
              Apply now
            </Link>
            {(trade ? leadJob : hasEstimates) && (
              <a className="under" href="#earnings">
                {trade ? "See pay for every job" : "See estimated earnings"}
              </a>
            )}
          </div>
        </div>
        <Image
          src={"/website/" + hero.service + ".webp"}
          alt={hero.alt}
          width={800}
          height={660}
          sizes="(max-width:760px) 100vw, 820px"
          preload
        />
      </section>
      {!trade && <CraftBand craft={proCraft} />}
      <section className="paper" id="trades">
        {trade ? (
          <div className="wrap spread from-top">
            <div>
              <h2>Work you can take on</h2>
              <div className="mt-6">
                <SkillList service={trade.service} fallback={trade.work} />
              </div>
              {example(trade.service) && (
                <p className="mt-6">
                  When bookings open, each offer will show the job, the place,
                  the time and your earnings. You choose whether to take it.
                </p>
              )}
            </div>
            {example(trade.service) ? (
              <div id="earnings">
                <h3 className="mb-5">Estimated earnings per job</h3>
                <EarningsTable service={trade.service} />
              </div>
            ) : (
              <p>
                When bookings open, you’ll see your earnings before you decide
                whether to take a job.
              </p>
            )}
          </div>
        ) : (
          <div
            className="wrap block-space"
            id={hasEstimates ? "earnings" : undefined}
          >
            <h2>Find your trade</h2>
            {catalogue && hasEstimates && (
              <p className="mt-4">
                Estimated pay per job after GRID’s {catalogue.feePercent}% fee.
                Choose your trade for the full breakdown.
              </p>
            )}
            <div className="gallery campaigns">
              {trades.map((t) => {
                const job = example(t.service);
                return (
                  <div key={t.path}>
                    <Link className="trade-link" href={"/pro/" + t.path}>
                      <Image
                        src={t.detail?.src ?? `/website/${t.service}.webp`}
                        alt={t.detail?.alt ?? t.alt}
                        width={520}
                        height={330}
                        sizes="(max-width:760px) 92vw, (max-width:960px) 46vw, 300px"
                      />
                      <h3>{t.label} →</h3>
                    </Link>
                    {catalogue && job && (
                      <EarningsExample job={job} fee={catalogue.feePercent} />
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>
      {trade && <CraftBand craft={trade.craft} />}
      <section id="verification" className="wrap block-space">
        <h2 className="mb-9">From application to first payout</h2>
        <Steps steps={proSteps} />
        <div className="spread requirements">
          <div className="ready">
            <h3 className="mb-5">What you’ll need</h3>
            <CheckList
              items={[
                ...baseRequirements,
                ...(trade?.extraRequirements ?? [
                  "An EPA licence for pest control work",
                ]),
              ]}
            />
            <Link className="action" href={applyHref}>
              Apply now
            </Link>
          </div>
          <div>
            <h3 className="mb-5">Questions about joining</h3>
            <Faq
              items={proFaq(catalogue ? 100 - catalogue.feePercent : undefined)}
            />
          </div>
        </div>
      </section>
      <ApplyBand service={trade?.service} />
    </>
  );
}
