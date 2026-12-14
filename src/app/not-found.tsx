import type { Metadata } from "next";

import { ButtonLink, Container } from "@/components/ui";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="py-20 sm:py-28">
      <Container width="max-w-2xl">
        <h1 className="text-[34px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[42px]">
          We can’t find that page
        </h1>
        <p className="mt-3 text-[17px] text-muted">
          The link may be old or mistyped. Try one of these instead.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <ButtonLink href="/pay">Pay bills</ButtonLink>
          <ButtonLink href="/services" variant="secondary">
            Home services
          </ButtonLink>
          <ButtonLink href="/pro" variant="secondary">
            Join GRID Pro
          </ButtonLink>
        </div>
      </Container>
    </section>
  );
}
