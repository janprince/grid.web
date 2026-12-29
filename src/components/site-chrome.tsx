import Link from "next/link";

import { bills } from "@/content/bills";
import { homeServices } from "@/content/services";
import { trades } from "@/content/trades";
import { site, telLink, whatsappLink } from "@/lib/site";

import { Wordmark } from "./brand";
import { Container } from "./ui";

const columns = [
  {
    title: "Home services",
    links: homeServices.map((s) => ({
      href: `/services/${s.slug}`,
      label: s.name,
    })),
  },
  {
    title: "Pay bills",
    links: bills.map((b) => ({ href: `/pay/${b.slug}`, label: b.name })),
  },
  {
    title: "GRID Pro",
    links: [
      { href: "/pro", label: "Join GRID Pro" },
      ...trades.map((t) => ({ href: `/pro/${t.path}`, label: t.jobs })),
    ],
  },
];

const legal = [
  { href: "/support", label: "Help" },
  { href: "/legal/terms", label: "Terms of use" },
  { href: "/legal/privacy", label: "Privacy policy" },
  { href: "/legal/pro-terms", label: "GRID Pro terms" },
  { href: "/account/delete", label: "Delete your account" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-subtle">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Wordmark size={20} />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
            {site.tagline}
          </p>
          <div className="mt-5 space-y-1 text-[15px]">
            <a href={telLink()} className="block font-semibold text-ink">
              {site.support.phone}
            </a>
            <a
              href={whatsappLink()}
              className="block font-semibold text-navy underline-offset-2 hover:underline"
            >
              WhatsApp us
            </a>
            <p className="text-muted">{site.support.hours}</p>
          </div>
        </div>
        {columns.map((col) => (
          <div key={col.title}>
            <p className="text-[13px] font-bold uppercase tracking-[0.08em] text-muted">
              {col.title}
            </p>
            <ul className="mt-4 space-y-2.5 text-[15px]">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-ink hover:text-navy">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <Container className="flex flex-wrap justify-between gap-x-10 gap-y-4 border-t border-line py-6 text-[13px] text-muted">
        <p>© GRID. Payments by Mobile Money through Hubtel.</p>
        <ul className="flex flex-wrap gap-x-6 gap-y-3">
          {legal.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-navy">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </footer>
  );
}
