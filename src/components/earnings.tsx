import {
  cedis,
  cedisShort,
  earningFor,
  getCatalogue,
  type CataloguePackage,
} from "@/lib/catalogue";
/** "Deep clean · 2 bedrooms", "Wash & iron, per bag". */
function packageLabel(p: CataloguePackage) {
  const name =
    p.group && p.group !== p.name ? `${p.group} · ${p.name}` : p.name;
  return p.unitLabel ? `${name}, per ${p.unitLabel}` : name;
}

export function EarningsExample({
  job,
  fee,
}: {
  job: CataloguePackage;
  fee: number;
}) {
  return (
    <div className="border-t border-line-strong pt-4 text-sm text-muted">
      <div>{packageLabel(job)}</div>
      <strong className="mt-1 block text-lg text-success">
        {cedis(earningFor(job.price, fee))}
      </strong>
    </div>
  );
}

/** One job's pay, large, for the opening of a trade page. */
export function LeadPay({ job, fee }: { job: CataloguePackage; fee: number }) {
  return (
    <div className="lead-pay">
      <strong>{cedisShort(earningFor(job.price, fee))}</strong>
      <span>
        <b>{packageLabel(job)}</b>
        Estimated pay after GRID’s {fee}% fee
      </span>
    </div>
  );
}

/**
 * What a professional earns per job for one service, straight from GRID's
 * prices. Renders nothing if the prices can't be read.
 */
export async function EarningsTable({ service }: { service: string }) {
  const catalogue = await getCatalogue();
  const found = catalogue?.services.find((s) => s.slug === service);
  if (!catalogue || !found || found.packages.length === 0) return null;

  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-raised)]">
      <div className="flex flex-wrap justify-between border-b border-line px-5 py-3 text-[12px] font-bold uppercase tracking-[0.08em] text-muted sm:px-6">
        <span>Job</span>
        <span>Estimated pay</span>
      </div>
      <ul className="divide-y divide-line">
        {found.packages.map((p) => (
          <li
            key={p.id}
            className="flex items-center justify-between gap-3 px-5 py-3.5 sm:px-6"
          >
            <span>
              <span className="block text-[15px] font-semibold leading-snug">
                {packageLabel(p)}
              </span>
              <span className="tabular mt-0.5 block text-[13.5px] text-muted">
                Estimated price {cedis(p.price)}
              </span>
            </span>
            <span className="tabular shrink-0 text-right text-[17px] font-extrabold text-success">
              {cedis(earningFor(p.price, catalogue.feePercent))}
            </span>
          </li>
        ))}
      </ul>
      <div className="border-t border-line bg-subtle px-5 py-3 text-[13px] text-muted sm:px-6">
        You’ll keep {100 - catalogue.feePercent}% of each job, paid to your
        Mobile Money.
      </div>
    </div>
  );
}

/** The kinds of work in a service, from the catalogue, else [fallback]. */
export async function SkillList({
  service,
  fallback,
}: {
  service: string;
  fallback: string[];
}) {
  const catalogue = await getCatalogue();
  const skills =
    catalogue?.services.find((s) => s.slug === service)?.skills ?? [];
  const items = skills.length > 0 ? skills : fallback;
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((s) => (
        <li
          key={s}
          className="rounded-full bg-white px-4 py-2 text-[14px] font-semibold text-ink"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}
