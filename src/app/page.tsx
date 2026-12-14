import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { Closing } from "@/components/closing";
import { JsonLd } from "@/components/json-ld";
import { PlayLink } from "@/components/play-link";
import { trades } from "@/content/trades";

export const metadata: Metadata = { alternates: { canonical: "/" } };

/** Who GRID is, for search engines: the brand, this site and the app. */
const organization = { "@id": `${site.url}/#org` };
const about = {
  "@graph": [
    {
      "@type": "Organization",
      ...organization,
      name: "GRID",
      alternateName: "GRID Ghana",
      url: `${site.url}/`,
      logo: `${site.url}/logo.png`,
      description: "Home services and bill payments in one app, made in Accra.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Accra",
        addressCountry: "GH",
      },
      areaServed: { "@type": "Country", name: "Ghana" },
      sameAs: [site.play, site.playPro],
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#site`,
      name: "GRID",
      alternateName: ["GRID Ghana", "grid.com.gh"],
      url: `${site.url}/`,
      inLanguage: "en-GH",
      publisher: organization,
    },
    {
      "@type": "MobileApplication",
      name: "GRID",
      operatingSystem: "Android",
      applicationCategory: "LifestyleApplication",
      url: site.play,
      description: site.description,
      offers: { "@type": "Offer", price: 0, priceCurrency: "GHS" },
      publisher: organization,
    },
  ],
};

const bills = [
  ["ecg", "ECG", "ecg-prepaid"],
  ["gwcl", "Ghana Water", "ghana-water"],
  ["mtn", "MTN", "airtime-and-data"],
  ["telecel", "Telecel", "airtime-and-data"],
  ["at", "AT", "airtime-and-data"],
  ["dstv", "DStv", "tv-subscriptions"],
  ["gotv", "GOtv", "tv-subscriptions"],
  ["startimes", "StarTimes", "tv-subscriptions"],
];

const ecgSteps = [
  [
    "Pick your meter",
    "Save it once and it’s ready the next time the lights go out.",
  ],
  [
    "Enter an amount",
    "GRID adds no fee. Any network charge shows on the MoMo prompt.",
  ],
  [
    "Approve with your MoMo PIN",
    "We’ll text you when the payment is complete. Your receipt stays in Activity.",
  ],
];

export default function HomePage() {
  return (
    <>
      <JsonLd data={about} />
      <section className="home-hero">
        <div className="wrap opening">
          <div className="intro">
            <h1>
              One app for <br />
              everything <br />
              home<span>.</span>
            </h1>
            <p>
              Buy ECG prepaid, pay your water and TV bills, and top up data with
              Mobile Money. Cleaning, laundry, AC servicing and pest control are
              coming soon in Accra.
            </p>
            <div className="actions">
              <PlayLink />
              <Link href="/services" className="under">
                Explore services
              </Link>
            </div>
            <small>Early access on Android</small>
          </div>
          <div className="product">
            <div className="device">
              <Image
                src="/website/pay.webp"
                width={850}
                height={1896}
                preload
                sizes="(max-width: 600px) 230px, 320px"
                alt="The GRID Pay bills screen with saved accounts and six payment options"
              />
            </div>
            <div className="receipt" aria-hidden="true">
              <Image src="/website/ecg.webp" width={43} height={43} alt="" />
              <div>
                <b>ECG prepaid</b>
                <span>Payment complete</span>
              </div>
              <i>✓</i>
            </div>
          </div>
        </div>
      </section>
      <section id="bills" className="wrap bills">
        <div className="bill-logos">
          {bills.map(([logo, name, slug]) => (
            <Link key={logo} href={`/pay/${slug}`}>
              <Image
                src={"/website/" + logo + ".webp"}
                width={56}
                height={56}
                alt=""
              />
              {name}
            </Link>
          ))}
        </div>
        <div className="spread ecg">
          <div>
            <h2>From your meter to your mobile.</h2>
            <ol>
              {ecgSteps.map(([title, body], i) => (
                <li key={title}>
                  <span aria-hidden="true">{i + 1}</span>
                  <div>
                    <h3>{title}</h3>
                    <p>{body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p>
              Water, TV, airtime, data and broadband work the same way.{" "}
              <Link href="/pay">See every bill</Link>
            </p>
          </div>
          <div className="ecg-visual">
            <div className="device upright">
              <Image
                src="/website/ecg-confirm.webp"
                width={850}
                height={1897}
                sizes="300px"
                alt="Confirming a GH₵ 100 ECG top-up in GRID, with no GRID fee"
              />
            </div>
            {/* The text GRID sends once ECG confirms the payment. */}
            <div className="text-message" aria-hidden="true">
              <b>GRID</b>
              Your GHS 100.00 ECG prepaid payment for 0123456789012 is complete.
            </div>
          </div>
        </div>
      </section>
      <section id="services" className="paper">
        <div className="wrap block-space">
          <div className="section-top">
            <h2>Help around the house.</h2>
            <strong>Coming soon in Accra</strong>
          </div>
          <div className="gallery">
            {trades.map((t) => (
              <Link
                key={t.service}
                className="trade-link"
                href={`/services/${t.service}`}
              >
                <Image
                  src={"/website/" + t.service + ".webp"}
                  alt={t.alt}
                  width={620}
                  height={650}
                  sizes="(max-width: 760px) 78vw, (max-width: 960px) 52vw, 470px"
                />
                <h3>{t.label} →</h3>
                <p>{t.preview}</p>
              </Link>
            ))}
          </div>
          <div className="spread promise">
            <h2>Know the price before you book.</h2>
            <p>
              Choose a service, see what’s included and pay a fixed price with
              Mobile Money. GRID will match you with a verified professional and
              hold your payment until the job is done.
            </p>
          </div>
        </div>
      </section>
      <section className="wrap pair block-space">
        <Image
          className="portrait"
          src="/website/portrait.webp"
          alt="Technician working on an outdoor AC unit"
          width={678}
          height={452}
        />
        <div>
          <h2>The future still needs your hands.</h2>
          <p>
            Homes across Accra depend on skilled people like you. Apply now and
            complete verification in GRID Pro before bookings open.
          </p>
          <Link href="/pro" className="action">
            Become a GRID Pro
          </Link>
        </div>
      </section>
      <Closing title="Ready for your next top-up?" />
    </>
  );
}
