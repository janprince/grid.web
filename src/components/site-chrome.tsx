import Link from "next/link";

import { site, telLink, whatsappLink } from "@/lib/site";

import { Wordmark } from "./brand";
import { Container } from "./ui";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <Container className="flex h-16 items-center justify-between">
        <Link href="/" aria-label="GRID home" className="rounded-lg">
          <Wordmark size={20} />
        </Link>
        <nav className="flex items-center gap-1 text-[15px] font-semibold sm:gap-2">
          <Link
            href="/pro"
            className="hidden rounded-xl px-3 py-2 text-ink hover:bg-chip sm:inline-block"
          >
            Earn with GRID
          </Link>
          <Link
            href="/help"
            className="rounded-xl px-3 py-2 text-ink hover:bg-chip"
          >
            Help
          </Link>
          <Link
            href="/pro/apply"
            className="ml-1 inline-flex h-10 items-center rounded-xl bg-navy px-4 text-white hover:bg-navy-light"
          >
            Apply
          </Link>
        </nav>
      </Container>
    </header>
  );
}

const columns = [
  {
    title: "GRID",
    links: [
      { href: "/", label: "Home" },
      { href: "/#services", label: "Services" },
      { href: "/#bills", label: "Pay bills" },
      { href: "/help", label: "Help" },
    ],
  },
  {
    title: "GRID Pro",
    links: [
      { href: "/pro", label: "Earn with GRID" },
      { href: "/pro/cleaners", label: "Cleaners" },
      { href: "/pro/ac-technicians", label: "AC technicians" },
      { href: "/pro/pest-control", label: "Pest control" },
      { href: "/pro/laundry", label: "Laundry" },
    ],
  },
  {
    title: "Legal",
    links: [
      { href: "/legal/terms", label: "Terms of use" },
      { href: "/legal/privacy", label: "Privacy policy" },
      { href: "/legal/pro-terms", label: "GRID Pro terms" },
      { href: "/account/delete", label: "Delete your account" },
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-subtle">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Wordmark size={20} />
          <p className="mt-4 max-w-xs text-[15px] leading-relaxed text-muted">
            {site.tagline} Starting in Accra.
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
      <Container className="border-t border-line py-6 text-[13px] text-muted">
        © GRID. Payments by Mobile Money through Hubtel.
      </Container>
    </footer>
  );
}
