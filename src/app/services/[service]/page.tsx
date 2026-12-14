import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { Closing } from "@/components/closing";
import { PlayLink } from "@/components/play-link";
import { Faq, Steps } from "@/components/ui";
import {
  bookingFaq,
  bookingSteps,
  homeServices,
  launchAreas,
  serviceBySlug,
  tradeFor,
} from "@/content/services";

export function generateStaticParams() {
  return homeServices.map((s) => ({ service: s.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/services/[service]">): Promise<Metadata> {
  const service = serviceBySlug((await params).service);
  if (!service) return {};
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({
  params,
}: PageProps<"/services/[service]">) {
  const service = serviceBySlug((await params).service);
  if (!service) notFound();
  const trade = tradeFor(service.slug);
  return (
    <>
      <section className="wrap pair pro-intro">
        <div>
          <Breadcrumbs
            trail={[
              { name: "Home services", path: "/services" },
              { name: service.name, path: `/services/${service.slug}` },
            ]}
          />
          <h1>{service.headline}</h1>
          <p>{service.lead}</p>
          <p className="opens">
            <b>Coming soon.</b> Bookings open first in {launchAreas}.
          </p>
          <div className="actions">
            <PlayLink navy />
            <a className="under" href="#included">
              See what’s included
            </a>
          </div>
        </div>
        <Image
          src={`/website/${service.slug}.webp`}
          alt={trade.alt}
          width={800}
          height={660}
          sizes="(max-width:760px) 100vw, 820px"
          preload
        />
      </section>
      <section id="included" className="paper">
        <div className="wrap block-space">
          <h2>What’s included</h2>
          <div className="options">
            {service.options.map((o) => (
              <article key={o.name}>
                <div>
                  <h3>{o.name}</h3>
                  <p>{o.when}</p>
                  {o.time && <small>{o.time}</small>}
                </div>
                <ul>
                  {o.includes.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          {service.notIncluded && (
            <p className="fine-print">{service.notIncluded}</p>
          )}
        </div>
      </section>
      <section className="wrap spread from-top">
        <div className="aside">
          <h2>{service.guide.title}</h2>
          <p>{service.guide.intro}</p>
        </div>
        <dl className="guide">
          {service.guide.items.map(([title, body]) => (
            <div key={title}>
              <dt>{title}</dt>
              <dd>{body}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="paper">
        <div className="wrap block-space">
          <h2 className="mb-9">How booking will work</h2>
          <Steps steps={bookingSteps} />
        </div>
      </section>
      <section className="wrap spread from-top">
        <div>
          <h2>Good to know</h2>
          <nav className="related" aria-label="Other home services">
            {homeServices
              .filter((s) => s !== service)
              .map((s) => (
                <Link key={s.slug} href={`/services/${s.slug}`}>
                  {s.name} in Accra
                </Link>
              ))}
            <Link href={`/pro/${trade.path}`}>{trade.jobs} with GRID Pro</Link>
          </nav>
        </div>
        <Faq items={[...service.faq, bookingFaq]} />
      </section>
      <Closing title="Get the app before bookings open." />
    </>
  );
}
