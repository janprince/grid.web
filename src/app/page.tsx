import Link from "next/link";
import { Suspense } from "react";

import { FromPrice } from "@/components/earnings";
import {
  ButtonLink,
  CheckList,
  Container,
  NavyPanel,
  Overline,
  SectionHeading,
  ServiceArt,
  Steps,
} from "@/components/ui";
import { trades } from "@/content/trades";
import { site } from "@/lib/site";

const services = [
  {
    slug: "cleaning",
    name: "Home cleaning",
    body: "Regular, deep and move-out cleans for homes and apartments.",
  },
  {
    slug: "laundry",
    name: "Laundry",
    body: "Wash and fold, wash and iron, duvets and dry cleaning.",
  },
  {
    slug: "ac-servicing",
    name: "AC servicing",
    body: "Servicing, deep foam cleans, gas top-ups and fault finding.",
  },
  {
    slug: "pest-control",
    name: "Pest control",
    body: "Fumigation, rodent control and termite inspection.",
  },
];

const bills = [
  "ECG prepaid",
  "Ghana Water",
  "DStv, GOtv and StarTimes",
  "Airtime and data",
  "Broadband",
];

export default function HomePage() {
  return (
    <>
      <NavyPanel id="home-hero">
        <Container className="grid items-center gap-10 py-16 sm:py-24 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <Overline light>Now starting in Accra</Overline>
            <h1 className="mt-4 text-[40px] font-extrabold leading-[1.05] tracking-[-0.03em] sm:text-[56px]">
              Pay bills and book trusted home services.
            </h1>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-on-navy-muted sm:text-[19px]">
              Top up ECG, pay water and TV, and book cleaning, laundry, AC
              servicing or pest control at fixed prices. All paid with Mobile
              Money.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <ButtonLink href="#services" variant="onNavy">
                See our services
              </ButtonLink>
              <ButtonLink href="/pro" variant="onNavyGhost">
                Earn with GRID Pro
              </ButtonLink>
            </div>
            <p className="mt-5 text-[14px] text-on-navy-muted">
              The GRID app is coming to Android and iPhone.
            </p>
          </div>
          <div className="hidden grid-cols-2 gap-4 lg:grid">
            {services.map((s, i) => (
              <div
                key={s.slug}
                className={`rounded-[var(--radius-card)] bg-white p-4 text-ink shadow-[var(--shadow-lifted)] ${
                  i % 2 === 1 ? "translate-y-6" : ""
                }`}
              >
                <ServiceArt slug={s.slug} size={240} fluid priority />
                <p className="mt-3 text-[15px] font-bold">{s.name}</p>
              </div>
            ))}
          </div>
        </Container>
      </NavyPanel>

      <section id="services" className="scroll-mt-20 py-16 sm:py-24">
        <Container>
          <SectionHeading
            overline="Home services"
            title="Fixed prices. Vetted professionals."
            lead="Choose the job, see the price before you book, and pay with Mobile Money. GRID holds your payment until the job is done."
          />
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((s) => (
              <li
                key={s.slug}
                className="flex flex-col rounded-[var(--radius-card)] bg-white p-5 shadow-[var(--shadow-raised)]"
              >
                <ServiceArt slug={s.slug} size={88} />
                <h3 className="mt-4 text-[18px] font-bold">{s.name}</h3>
                <p className="mt-1 flex-1 text-[15px] leading-relaxed text-muted">
                  {s.body}
                </p>
                <p className="tabular mt-4 text-[15px] font-bold text-navy">
                  <Suspense fallback={null}>
                    <FromPrice service={s.slug} />
                  </Suspense>
                </p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section className="bg-subtle py-16 sm:py-24">
        <Container>
          <SectionHeading
            overline="How booking works"
            title="Book in minutes. Pay once it's done."
          />
          <div className="mt-10">
            <Steps
              steps={[
                {
                  title: "Choose a job",
                  body: "Pick the service and size. The price is set by GRID, so there's no haggling.",
                },
                {
                  title: "Pay with MoMo",
                  body: "Approve the payment on your phone. GRID holds it, not the professional.",
                },
                {
                  title: "A vetted pro arrives",
                  body: "We send the nearest verified professional and you can follow every step.",
                },
                {
                  title: "Confirm and rate",
                  body: "The professional is paid once you confirm. No one available? You get your money back.",
                },
              ]}
            />
          </div>
        </Container>
      </section>

      <section id="bills" className="scroll-mt-20 py-16 sm:py-24">
        <Container className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <SectionHeading
            overline="Bills and top-ups"
            title="Pay your bills without the queue."
            lead="Buy ECG power, pay Ghana Water and renew your TV in seconds, and keep every receipt in one place. There's no GRID fee on bills."
          />
          <div className="rounded-[var(--radius-card)] bg-white p-6 shadow-[var(--shadow-raised)] sm:p-8">
            <CheckList items={bills} />
          </div>
        </Container>
      </section>

      <section className="pb-16 sm:pb-24">
        <Container>
          <div className="rounded-[var(--radius-card)] bg-navy-soft p-6 sm:p-10">
            <Overline>Where we are</Overline>
            <h2 className="mt-2 text-[24px] font-extrabold tracking-[-0.02em] sm:text-[28px]">
              Starting in Accra
            </h2>
            <ul className="mt-5 flex flex-wrap gap-2">
              {site.launchAreas.map((area) => (
                <li
                  key={area}
                  className="rounded-full bg-white px-4 py-2 text-[15px] font-semibold text-navy"
                >
                  {area}
                </li>
              ))}
              <li className="rounded-full px-4 py-2 text-[15px] text-muted">
                More areas soon
              </li>
            </ul>
          </div>
        </Container>
      </section>

      <NavyPanel id="home-pro">
        <Container className="py-16 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
            <div>
              <Overline light>GRID Pro</Overline>
              <h2 className="mt-3 text-[30px] font-extrabold leading-[1.1] tracking-[-0.02em] sm:text-[40px]">
                Are you a cleaner, AC technician or pest control expert?
              </h2>
              <p className="mt-4 text-[17px] leading-relaxed text-on-navy-muted">
                Get booked for jobs near you. GRID finds the customers and
                sets the price, and you&apos;re paid to Mobile Money after
                every job.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href="/pro/apply" variant="onNavy">
                  Apply to join
                </ButtonLink>
                <ButtonLink href="/pro" variant="onNavyGhost">
                  How GRID Pro works
                </ButtonLink>
              </div>
            </div>
            <ul className="grid grid-cols-2 gap-3">
              {trades.map((t) => (
                <li key={t.path}>
                  <Link
                    href={`/pro/${t.path}`}
                    className="flex items-center gap-3 rounded-[var(--radius-panel)] bg-navy-light/70 p-3 ring-1 ring-inset ring-on-navy-line hover:bg-navy-light"
                  >
                    <ServiceArt slug={t.service} size={52} />
                    <span className="text-[15px] font-bold leading-tight">
                      {t.people}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </NavyPanel>
    </>
  );
}
