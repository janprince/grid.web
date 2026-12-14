import type { MetadataRoute } from "next";

import { site } from "@/lib/site";

/**
 * Everything may be crawled. Pages that shouldn't be in search results say
 * noindex themselves, which only works if crawlers are allowed to read them.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}
