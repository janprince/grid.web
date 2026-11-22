import type { ReactNode } from "react";

import { Container, Overline } from "./ui";

/** A long-form page: help, terms, privacy. */
export function DocPage({
  overline,
  title,
  updated,
  draft = false,
  children,
}: {
  overline: string;
  title: string;
  updated?: string;
  /** Shows that the text still needs a lawyer's review. */
  draft?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="py-12 sm:py-16">
      <Container className="max-w-3xl">
        <Overline>{overline}</Overline>
        <h1 className="mt-2 text-[34px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[42px]">
          {title}
        </h1>
        {updated && (
          <p className="mt-2 text-[14px] text-muted">Last updated {updated}</p>
        )}
        {draft && (
          <p className="mt-6 rounded-[var(--radius-panel)] border border-warning-line bg-warning-bg p-4 text-[14px] font-medium text-warning-text">
            Draft: this text is being reviewed and may change before GRID
            launches.
          </p>
        )}
        <div className="prose-grid mt-8">{children}</div>
      </Container>
    </section>
  );
}
