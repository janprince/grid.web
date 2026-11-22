import {
  cedis,
  earningFor,
  getCatalogue,
  type CataloguePackage,
} from "@/lib/catalogue";
import { site } from "@/lib/site";

/** "You keep 85% of every job", from the live fee. */
export async function KeepShare() {
  const catalogue = await getCatalogue();
  const fee = catalogue?.feePercent ?? site.fallbackFeePercent;
  return <>{100 - fee}%</>;
}

/** "Deep clean · 2 bedrooms", "Wash & iron, per bag". */
function packageLabel(p: CataloguePackage) {
  const name = p.group && p.group !== p.name ? `${p.group} · ${p.name}` : p.name;
  return p.unitLabel ? `${name}, per ${p.unitLabel}` : name;
}

/** One package per group (the smallest), for a short overview. */
function onePerGroup(packages: CataloguePackage[]) {
  const seen = new Set<string>();
  return packages.filter((p) => {
    if (seen.has(p.group)) return false;
    seen.add(p.group);
    return true;
  });
}

/**
 * What a professional earns per job for one service, straight from GRID's
 * prices. Renders nothing if the prices can't be read.
 */
export async function EarningsTable({
  service,
  limit,
}: {
  service: string;
  limit?: number;
}) {
  const catalogue = await getCatalogue();
  const found = catalogue?.services.find((s) => s.slug === service);
  if (!catalogue || !found || found.packages.length === 0) return null;

  const packages =
    limit === undefined
      ? found.packages
      : onePerGroup(found.packages).slice(0, limit);

  return (
    <div className="overflow-hidden rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-raised)]">
      <div className="flex justify-between border-b border-line px-5 py-3 text-[12px] font-bold uppercase tracking-[0.08em] text-muted sm:px-6">
        <span>Job</span>
        <span>You earn</span>
      </div>
      <ul className="divide-y divide-line">
        {packages.map((p) => (
          <li
            key={p.id}
            className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-6"
          >
            <span>
              <span className="block text-[15px] font-semibold leading-snug">
                {packageLabel(p)}
              </span>
              <span className="tabular mt-0.5 block text-[13.5px] text-muted">
                Customer pays {cedis(p.price)}
              </span>
            </span>
            <span className="tabular shrink-0 text-right text-[17px] font-extrabold text-success">
              {cedis(earningFor(p.price, catalogue.feePercent))}
            </span>
          </li>
        ))}
      </ul>
      <p className="border-t border-line bg-subtle px-5 py-3 text-[13px] text-muted sm:px-6">
        GRID sets every price. You keep {100 - catalogue.feePercent}% of each
        job, paid to your Mobile Money.
      </p>
    </div>
  );
}

/** "From GH₵ 180" for a service, or nothing. */
export async function FromPrice({ service }: { service: string }) {
  const catalogue = await getCatalogue();
  const found = catalogue?.services.find((s) => s.slug === service);
  if (!found) return null;
  return <>From {cedis(found.fromPrice).replace(".00", "")}</>;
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
          className="rounded-full bg-chip px-4 py-2 text-[14px] font-semibold text-ink"
        >
          {s}
        </li>
      ))}
    </ul>
  );
}
