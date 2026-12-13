import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { PlayLink } from "@/components/play-link";
import { trades } from "@/content/trades";

const bills = [
  ["ecg", "ECG"],
  ["gwcl", "Ghana Water"],
  ["mtn", "MTN"],
  ["telecel", "Telecel"],
  ["at", "AT"],
  ["dstv", "DStv"],
  ["gotv", "GOtv"],
  ["startimes", "StarTimes"],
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
              Mobile Money. Home services are coming soon.
            </p>
            <div className="actions">
              <PlayLink />
              <a href="#services" className="under">
                Explore services
              </a>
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
          {bills.map(([slug, name]) => (
            <figure key={slug}>
              <Image
                src={"/website/" + slug + ".webp"}
                width={56}
                height={56}
                alt=""
              />
              <figcaption>{name}</figcaption>
            </figure>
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
              Water, TV, airtime, data and broadband work the same way.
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
              <figure key={t.service}>
                <Image
                  src={"/website/" + t.service + ".webp"}
                  alt={t.alt}
                  width={620}
                  height={650}
                  sizes="(max-width: 760px) 78vw, (max-width: 960px) 52vw, 470px"
                />
                <figcaption>
                  <h3>{t.label}</h3>
                  <p>{t.preview}</p>
                </figcaption>
              </figure>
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
      <section className="closing">
        <div className="wrap section-top">
          <div>
            <h2>Ready for your next top-up?</h2>
            <PlayLink />
          </div>
          <a href={site.play} className="hidden md:block">
            <Image
              unoptimized
              src="/website/google-play.png"
              width={138}
              height={138}
              alt="Scan to get GRID on Google Play"
            />
          </a>
        </div>
      </section>
    </>
  );
}
