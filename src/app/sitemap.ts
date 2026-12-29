import type { MetadataRoute } from "next";

import { bills } from "@/content/bills";
import { homeServices } from "@/content/services";
import { trades } from "@/content/trades";
import { site } from "@/lib/site";

/** The pages worth finding in a search. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/services",
    ...homeServices.map((s) => `/services/${s.slug}`),
    "/pay",
    ...bills.map((b) => `/pay/${b.slug}`),
    "/pro",
    ...trades.map((t) => `/pro/${t.path}`),
    "/pro/apply",
    "/support",
    "/legal/terms",
    "/legal/privacy",
    "/legal/pro-terms",
  ];
  return paths.map((p) => ({ url: new URL(p, site.url).href }));
}
