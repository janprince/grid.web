import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { Breadcrumbs } from "@/components/breadcrumbs";
import { Closing } from "@/components/closing";
import { PlayLink } from "@/components/play-link";
import { Faq } from "@/components/ui";
import { billFaq, bills } from "@/content/bills";

export const metadata: Metadata = {
  title: "Pay bills in Ghana with Mobile Money",
  description:
    "Pay ECG, Ghana Water, DStv, GOtv, StarTimes, airtime, data and Telecel Broadband with MTN MoMo, Telecel Cash or AT Money. One app, and no GRID fee.",
  alternates: { canonical: "/pay" },
};

const faq = [
  {
    q: "Which Mobile Money wallets can I use?",
    a: "MTN MoMo, Telecel Cash and AT Money. You pay from the wallet on the phone number you sign in with.",
  },
  ...billFaq,
  {
    q: "Can I pay for Telecel Broadband?",
    a: "Yes. Choose Broadband, then enter the number on your broadband line and the amount.",
  },
  {
    q: "Do I have to live in Accra?",
    a: "No. You can pay bills with GRID from anywhere in Ghana. Home services are starting in Accra.",
  },
];

export default function PayPage() {
  return (
    <>
      <section className="wrap pair pro-intro">
        <div>
          <Breadcrumbs trail={[{ name: "Pay bills", path: "/pay" }]} />
          <h1>Pay every home bill with MoMo.</h1>
          <p>
            Electricity, water, TV, airtime, data and broadband in one app. Save
            each account once, then pay in a few taps. GRID adds no fee.
          </p>
          <div className="actions">
            <PlayLink navy />
          </div>
        </div>
        <div className="ecg-visual">
          <div className="device upright from-above">
            <Image
              src="/website/pay.webp"
              width={850}
              height={1896}
              sizes="300px"
              preload
              alt="The GRID Pay bills screen with electricity, water, TV, airtime, data and broadband"
            />
          </div>
        </div>
      </section>
      <section className="paper">
        <div className="wrap block-space">
          <h2>What are you paying for?</h2>
          <div className="bill-rows">
            {bills.map((b) => (
              <Link key={b.slug} href={`/pay/${b.slug}`}>
                <span className="marks">
                  {b.logos.map((l) => (
                    <Image
                      key={l}
                      src={`/website/${l}.webp`}
                      width={52}
                      height={52}
                      alt=""
                    />
                  ))}
                </span>
                <div>
                  <h3>{b.name}</h3>
                  <p>{b.preview}</p>
                </div>
                <i aria-hidden="true">→</i>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <section className="wrap spread from-top">
        <div>
          <h2>Good to know</h2>
        </div>
        <Faq items={faq} />
      </section>
      <Closing title="Ready for your next top-up?" />
    </>
  );
}
