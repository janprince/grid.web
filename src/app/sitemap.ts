import type { MetadataRoute } from "next";

import { trades } from "@/content/trades";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "",
    "/pro",
    ...trades.map((t) => `/pro/${t.path}`),
    "/pro/apply",
    "/help",
    "/legal/terms",
    "/legal/privacy",
    "/legal/pro-terms",
    "/account/delete",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
