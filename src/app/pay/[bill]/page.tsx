import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { Closing } from "@/components/closing";
import { PlayLink } from "@/components/play-link";
import { CheckList, Faq } from "@/components/ui";
import { billBySlug, billFaq, bills } from "@/content/bills";

export function generateStaticParams() {
  return bills.map((b) => ({ bill: b.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/pay/[bill]">): Promise<Metadata> {
  const bill = billBySlug((await params).bill);
  if (!bill) return {};
  return {
    title: bill.title,
    description: bill.description,
    alternates: { canonical: `/pay/${bill.slug}` },
  };
}

export default async function BillPage({ params }: PageProps<"/pay/[bill]">) {
  const bill = billBySlug((await params).bill);
  if (!bill) notFound();
  return (
    <>
      <section className="wrap pair pro-intro">
        <div>
          <Breadcrumbs
            trail={[
              { name: "Pay bills", path: "/pay" },
              { name: bill.name, path: `/pay/${bill.slug}` },
            ]}
          />
          <h1>{bill.headline}</h1>
          <p>{bill.lead}</p>
          <div className="actions">
            <PlayLink navy />
            <span className="marks">
              {bill.logos.map((l) => (
                <Image
                  key={l}
                  src={`/website/${l}.webp`}
                  width={44}
                  height={44}
                  alt=""
                />
              ))}
            </span>
          </div>
        </div>
        <div className="ecg-visual">
          <div
            className={`device upright ${bill.slug === "ecg-prepaid" ? "" : "from-above"}`}
          >
            <Image
              src={bill.screen.src}
              width={850}
              height={1897}
              sizes="300px"
              preload
              alt={bill.screen.alt}
            />
          </div>
        </div>
      </section>
      <section className="paper">
        <div className="wrap spread ecg from-top">
          <div>
            <h2>How to pay</h2>
            <ol>
              {bill.steps.map(([title, body], i) => (
                <li key={title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="ready on-paper">
            <h3 className="mb-5">What you’ll need</h3>
            <CheckList items={bill.need} />
          </div>
        </div>
      </section>
      <section className="wrap spread from-top">
        <div>
          <h2>Good to know</h2>
          <nav className="related" aria-label="Other bills">
            {bills
              .filter((b) => b !== bill)
              .map((b) => (
                <Link key={b.slug} href={`/pay/${b.slug}`}>
                  {b.name}
                </Link>
              ))}
            <Link href="/services">Home services in Accra</Link>
          </nav>
        </div>
        <Faq items={[...bill.faq, ...billFaq]} />
      </section>
      <Closing title="Ready when the bill comes." />
    </>
  );
}
