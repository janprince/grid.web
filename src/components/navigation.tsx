"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { trades } from "@/content/trades";
import { site } from "@/lib/site";

import { Wordmark } from "./brand";
import { PlayLink } from "./play-link";

/** Matches the width in website.css where the links leave the bar. */
const wide = "(min-width: 961px)";

function onScroll(notify: () => void) {
  window.addEventListener("scroll", notify, { passive: true });
  return () => window.removeEventListener("scroll", notify);
}

function Soon() {
  return <span className="soon">Soon</span>;
}

function Chevron() {
  return (
    <svg
      className="chevron"
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 9l7 7 7-7"
        stroke="currentColor"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The four trades with their photos, in the dropdown and the phone menu. */
function TradeLinks({ current }: { current: string }) {
  return (
    <ul className="trade-links">
      {trades.map((t) => (
        <li key={t.path}>
          <Link
            href={`/pro/${t.path}`}
            aria-current={current === `/pro/${t.path}` ? "page" : undefined}
          >
            <Image
              src={`/website/${t.service}.webp`}
              alt=""
              width={72}
              height={54}
              sizes="110px"
            />
            {t.people}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * One header, three jobs: households get the app, professionals get the
 * application, and people filling it in get nothing that leads them away.
 */
export function SiteHeader() {
  const path = usePathname();
  const pro = path === "/pro" || path.startsWith("/pro/");
  const applying = path === "/pro/apply" || path === "/pro/next";
  const trade = trades.find((t) => path === `/pro/${t.path}`);
  const applyHref = trade
    ? `/pro/apply?service=${trade.service}`
    : "/pro/apply";

  const [open, setOpen] = useState<"trades" | "menu" | null>(null);
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const tradesToggle = useRef<HTMLButtonElement>(null);

  const scrolled = useSyncExternalStore(
    onScroll,
    () => window.scrollY > 8,
    () => false,
  );
  // At the top of the homepage the bar is part of the navy opening.
  const clear = path === "/" && !scrolled && open !== "menu";

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setOpen(null);
    };
    const escape = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      (open === "menu" ? toggle : tradesToggle).current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  // The phone menu covers the page, so the page behind it holds still.
  useEffect(() => {
    if (open !== "menu") return;
    const behind = document.querySelectorAll<HTMLElement>("#main, body > footer");
    const root = document.documentElement;
    const screen = window.matchMedia(wide);
    const widened = () => screen.matches && setOpen(null);
    behind.forEach((el) => (el.inert = true));
    root.style.overflow = "hidden";
    screen.addEventListener("change", widened);
    return () => {
      behind.forEach((el) => (el.inert = false));
      root.style.overflow = "";
      screen.removeEventListener("change", widened);
    };
  }, [open]);

  const help = (
    <Link href="/support" aria-current={path === "/support" ? "page" : undefined}>
      Help
    </Link>
  );

  const current = (section: string) =>
    path === section || path.startsWith(`${section}/`) ? "page" : undefined;
  const household = (
    <>
      <Link href="/pay" aria-current={current("/pay")}>
        Pay bills
      </Link>
      <Link href="/services" aria-current={current("/services")}>
        Home services
        <Soon />
      </Link>
    </>
  );

  return (
    <header
      ref={header}
      className="mast"
      data-clear={clear || undefined}
      onClick={(e) => {
        if ((e.target as Element).closest("a")) setOpen(null);
      }}
      onBlur={(e) => {
        // Tabbing out of the dropdown closes it.
        if (
          open === "trades" &&
          e.relatedTarget &&
          !e.currentTarget.contains(e.relatedTarget)
        )
          setOpen(null);
      }}
    >
      <div className="wrap mast-bar">
        <Link
          href={pro ? "/pro" : "/"}
          aria-label={pro ? "GRID Pro home" : "GRID home"}
        >
          <Wordmark size={22} pro={pro} light={clear} />
        </Link>

        {!applying && (
          <nav className="mast-nav" aria-label="Main">
            {pro ? (
              <>
                <div className="dropdown">
                  <button
                    ref={tradesToggle}
                    type="button"
                    aria-expanded={open === "trades"}
                    aria-controls={open === "trades" ? "trades-menu" : undefined}
                    data-current={trade ? true : undefined}
                    onClick={() => setOpen(open === "trades" ? null : "trades")}
                  >
                    Trades
                    <Chevron />
                  </button>
                  {open === "trades" && (
                    <div id="trades-menu" className="dropdown-panel">
                      <TradeLinks current={path} />
                    </div>
                  )}
                </div>
                {/* Hidden by website.css when the page has no estimates. */}
                <Link className="to-earnings" href={`${path}#earnings`}>
                  Earnings
                </Link>
                <Link href={`${path}#verification`}>How it works</Link>
              </>
            ) : (
              <>
                {household}
              </>
            )}
            {help}
          </nav>
        )}

        <div className="mast-end">
          {applying ? (
            <Link className="mast-link" href="/support">
              Get help
            </Link>
          ) : pro ? (
            <>
              <Link className="mast-link wide-only" href="/">
                GRID for homes
              </Link>
              {/* The open menu has its own, within reach of a thumb. */}
              {open !== "menu" && (
                <Link className="action" href={applyHref}>
                  Apply now
                </Link>
              )}
            </>
          ) : (
            <>
              <Link className="action ghost" href="/pro">
                Become a Pro
              </Link>
              <a className="action wide-only" href={site.play}>
                Get the app
              </a>
            </>
          )}
          {!applying && (
            <button
              ref={toggle}
              type="button"
              className="menu-toggle"
              aria-expanded={open === "menu"}
              aria-controls={open === "menu" ? "site-menu" : undefined}
              aria-label={open === "menu" ? "Close menu" : "Open menu"}
              onClick={() => setOpen(open === "menu" ? null : "menu")}
            >
              <span />
              <span />
            </button>
          )}
        </div>
      </div>

      {open === "menu" && (
        <div id="site-menu" className="sheet">
          <nav className="wrap sheet-links" aria-label="Main">
            {pro ? (
              <>
                <TradeLinks current={path} />
                <Link className="to-earnings" href={`${path}#earnings`}>
                  Earnings
                </Link>
                <Link href={`${path}#verification`}>How it works</Link>
                {help}
                <Link href="/">GRID for homes</Link>
              </>
            ) : (
              <>
                {household}
                {help}
              </>
            )}
          </nav>
          <div className="wrap sheet-action">
            {pro ? (
              <Link className="action" href={applyHref}>
                Apply now
              </Link>
            ) : (
              <PlayLink navy />
            )}
          </div>
        </div>
      )}
    </header>
  );
}
