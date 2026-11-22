import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

import { GridTexture } from "./brand";

type Variant = "primary" | "secondary" | "onNavy" | "onNavyGhost";

const variants: Record<Variant, string> = {
  primary: "bg-navy text-white hover:bg-navy-light",
  secondary: "bg-chip text-ink hover:bg-line",
  onNavy: "bg-white text-navy hover:bg-navy-soft",
  onNavyGhost:
    "bg-transparent text-white ring-1 ring-inset ring-on-navy-line hover:bg-navy-light",
};

export const buttonClass = (variant: Variant = "primary", extra = "") =>
  `inline-flex h-14 items-center justify-center gap-2 rounded-[var(--radius-btn)] px-6 text-base font-bold tracking-[-0.01em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber ${variants[variant]} ${extra}`;

export function ButtonLink({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

/** Page-width container with the 20px phone gutter. */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>
      {children}
    </div>
  );
}

export function Overline({
  children,
  light = false,
}: {
  children: ReactNode;
  light?: boolean;
}) {
  return (
    <p
      className={`text-[11px] font-bold uppercase tracking-[0.09em] ${
        light ? "text-amber" : "text-muted"
      }`}
    >
      {children}
    </p>
  );
}

export function SectionHeading({
  overline,
  title,
  lead,
  center = false,
}: {
  overline?: string;
  title: string;
  lead?: string;
  center?: boolean;
}) {
  return (
    <div className={center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {overline && <Overline>{overline}</Overline>}
      <h2 className="mt-2 text-[28px] font-extrabold leading-[1.15] tracking-[-0.02em] sm:text-[34px]">
        {title}
      </h2>
      {lead && (
        <p className="mt-3 text-[16px] leading-relaxed text-muted sm:text-[17px]">
          {lead}
        </p>
      )}
    </div>
  );
}

/** A navy band with the grid texture: heroes and calls to action. */
export function NavyPanel({
  children,
  className = "",
  id = "navy",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-navy text-white ${className}`}
    >
      <GridTexture id={id} />
      <div className="relative">{children}</div>
    </div>
  );
}

/** A service's 3D render on its warm tile. */
export function ServiceArt({
  slug,
  size = 96,
  className = "",
  priority = false,
  fluid = false,
}: {
  slug: string;
  size?: number;
  className?: string;
  priority?: boolean;
  /** Fill the width of its box instead of a fixed size. */
  fluid?: boolean;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[22%] bg-tile ${
        fluid ? "aspect-square w-full rounded-[18px]" : ""
      } ${className}`}
      style={fluid ? undefined : { width: size, height: size }}
    >
      <Image
        src={`/services/${slug}.webp`}
        alt=""
        width={size}
        height={size}
        priority={priority}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

/** Numbered steps, side by side on wide screens. */
export function Steps({
  steps,
  light = false,
}: {
  steps: { title: string; body: string }[];
  light?: boolean;
}) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li
          key={step.title}
          className={`rounded-[var(--radius-card)] p-6 ${
            light
              ? "bg-navy-light/60 ring-1 ring-inset ring-on-navy-line"
              : "bg-white shadow-[var(--shadow-raised)]"
          }`}
        >
          <span
            className={`tabular inline-flex h-9 w-9 items-center justify-center rounded-full text-sm font-extrabold ${
              light ? "bg-amber text-navy" : "bg-navy text-white"
            }`}
          >
            {i + 1}
          </span>
          <h3 className="mt-4 text-[17px] font-bold">{step.title}</h3>
          <p
            className={`mt-1.5 text-[15px] leading-relaxed ${
              light ? "text-on-navy-muted" : "text-muted"
            }`}
          >
            {step.body}
          </p>
        </li>
      ))}
    </ol>
  );
}

/** Questions as native disclosure rows: no script needed. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="divide-y divide-line rounded-[var(--radius-card)] bg-white shadow-[var(--shadow-raised)]">
      {items.map((item) => (
        <details key={item.q} className="group px-5 sm:px-6">
          <summary className="flex cursor-pointer items-center justify-between gap-4 py-5 text-[16px] font-semibold">
            {item.q}
            <span
              aria-hidden="true"
              className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-chip text-lg leading-none text-navy transition-transform group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="-mt-1 pb-5 text-[15px] leading-relaxed text-muted">
            {item.a}
          </p>
        </details>
      ))}
    </div>
  );
}

/** A tick list, e.g. requirements. */
export function CheckList({
  items,
  light = false,
}: {
  items: string[];
  light?: boolean;
}) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-[16px] leading-snug">
          <span
            aria-hidden="true"
            className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg ${
              light ? "bg-amber text-navy" : "bg-navy text-white"
            }`}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12.5l4.5 4.5L19 7.5"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
          <span className={light ? "text-white" : "text-ink"}>{item}</span>
        </li>
      ))}
    </ul>
  );
}
