import { cacheLife } from "next/cache";

import { site } from "./site";

export type CataloguePackage = {
  id: string;
  slug: string;
  group: string;
  name: string;
  summary: string | null;
  price: number;
  durationMinutes: number;
  unitLabel: string | null;
};

export type CatalogueService = {
  id: string;
  slug: string;
  name: string;
  description: string | null;
  fromPrice: number;
  skills: string[];
  packages: CataloguePackage[];
};

export type Catalogue = {
  services: CatalogueService[];
  feePercent: number;
};

export const apiUrl = (
  process.env.GRID_API_URL ?? "https://grid-api.eigenroot.com"
).replace(/\/$/, "");

/**
 * GRID's live services and prices, read from the API and kept for an hour.
 * Null when the API can't be reached, so pages hide prices rather than show
 * stale or invented ones. A failure is only kept for a minute: otherwise one
 * missed request would hide every price for the hour.
 */
export async function getCatalogue(): Promise<Catalogue | null> {
  "use cache";
  const catalogue = await fetchCatalogue();
  if (catalogue) cacheLife("hours");
  else cacheLife("minutes");
  return catalogue;
}

async function fetchCatalogue(): Promise<Catalogue | null> {
  try {
    const res = await fetch(`${apiUrl}/api/v1/service-catalogue`, {
      headers: { Accept: "application/json" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const body = await res.json();
    const data = body?.data ?? body;
    const services: CatalogueService[] = (data.sections ?? []).flatMap(
      (s: { services: CatalogueService[] }) => s.services ?? [],
    );
    return {
      services,
      feePercent: Number(data.feePercent ?? site.fallbackFeePercent),
    };
  } catch {
    return null;
  }
}

/**
 * What a professional earns from a job at [price]: the price less GRID's
 * share, rounded to the pesewa the way the API rounds it (half away from
 * zero), so the site and the app always show the same figure.
 */
export function earningFor(price: number, feePercent: number) {
  const fee = Math.round((price * feePercent) / 100 * 100 + Number.EPSILON) / 100;
  return Math.round((price - fee) * 100) / 100;
}

/** GH₵ 1,145.00 */
export function cedis(amount: number) {
  return `GH₵ ${amount.toLocaleString("en-GH", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

/** GH₵ 180, or GH₵ 1.50 when it has pesewas. */
export function cedisShort(amount: number) {
  return Number.isInteger(amount)
    ? `GH₵ ${amount.toLocaleString("en-GH")}`
    : cedis(amount);
}
