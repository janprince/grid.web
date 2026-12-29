import Link from "next/link";
import { Fragment } from "react";

import { site } from "@/lib/site";

import { JsonLd } from "./json-ld";

type Crumb = { name: string; path: string };

/** Where this page sits, for people and for search results. */
export function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  const crumbs = [{ name: "Home", path: "/" }, ...trail];
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      {crumbs.map((c, i) =>
        i === crumbs.length - 1 ? (
          <span key={c.path} aria-current="page">
            {c.name}
          </span>
        ) : (
          <Fragment key={c.path}>
            <Link href={c.path}>{c.name}</Link>
            <i aria-hidden="true">/</i>
          </Fragment>
        ),
      )}
      <JsonLd
        data={{
          "@type": "BreadcrumbList",
          itemListElement: crumbs.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: new URL(c.path, site.url).href,
          })),
        }}
      />
    </nav>
  );
}
