"use client";

import { trackLead } from "@/components/meta-pixel";
import { useRouter, useSearchParams } from "next/navigation";
import {
  startTransition,
  useActionState,
  useEffect,
  useRef,
  type FormEvent,
} from "react";

import { readFirstTouch } from "@/components/attribution";
import { buttonClass } from "@/components/ui";
import { applyServices } from "@/content/trades";
import { site } from "@/lib/site";

import { apply, type ApplyState } from "./actions";

const experiences = [
  ["lt1", "Less than a year"],
  ["1to3", "1 to 3 years"],
  ["3to5", "3 to 5 years"],
  ["5plus", "More than 5 years"],
] as const;

const inputClass =
  "h-14 w-full rounded-[var(--radius-btn)] border border-line-strong bg-white px-4 text-[17px] text-ink placeholder:text-faint focus:border-navy focus:outline-none focus:ring-2 focus:ring-navy/20 aria-invalid:border-danger";

function FieldError({ id, message }: { id: string; message?: string }) {
  if (!message) return null;
  return (
    <p id={id} className="mt-2 text-[14px] font-medium text-danger">
      {message}
    </p>
  );
}

export function ApplyForm() {
  const params = useSearchParams();
  const [state, action, pending] = useActionState<ApplyState, FormData>(
    apply,
    {},
  );

  const router = useRouter();
  useEffect(() => {
    if (!state.completed) return;
    const { reference, alreadyRegistered } = state.completed;
    const query = new URLSearchParams({ ref: reference });
    if (alreadyRegistered) query.set("registered", "1");
    else if (reference) {
      try {
        trackLead(reference);
      } catch {
        /* Analytics must never block verification. */
      }
    }
    router.replace("/pro/next?" + query);
  }, [state.completed, router]);

  const sending = useRef(false);
  useEffect(() => {
    sending.current = false;
  }, [state]);

  const send = (event: FormEvent<HTMLFormElement>) => {
    // React empties a form it submits itself, and can't refill the select.
    // Sending it here keeps every answer in place when a send fails.
    event.preventDefault();
    // The button only looks disabled after a render; this catches a double tap.
    if (sending.current || state.completed) return;
    sending.current = true;
    const form = new FormData(event.currentTarget);
    // Credit the application to the ad or flyer that first brought them.
    const touch = readFirstTouch();
    for (const name of ["source", "medium", "campaign"] as const)
      form.set(name, touch[name] ?? "");
    startTransition(() => action(form));
  };

  // After a failed send, take the person to the first thing to fix.
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    const first = formRef.current?.querySelector<HTMLElement>(
      '[aria-invalid="true"], [role="alert"]',
    );
    first?.focus({ preventScroll: true });
    first?.scrollIntoView({ block: "center" });
  }, [state]);

  const preset = params.get("service");
  const chosen = (slug: string) =>
    state.values?.services
      ? (state.values.services as string[]).includes(slug)
      : preset === slug;
  const value = (name: "fullName" | "phoneNumber" | "area" | "experience") =>
    (state.values?.[name] as string | undefined) ?? "";
  const e = state.errors ?? {};

  return (
    <form
      ref={formRef}
      action={action}
      onSubmit={send}
      noValidate
      className="space-y-6"
    >
      {state.message && (
        <div
          role="alert"
          tabIndex={-1}
          className="rounded-[var(--radius-panel)] border border-warning-line bg-warning-bg p-4 text-[15px] font-medium text-warning-text"
        >
          {state.message}
        </div>
      )}

      <div>
        <label
          htmlFor="phoneNumber"
          className="block text-[15px] font-semibold"
        >
          Phone number (WhatsApp)
        </label>
        <p className="mt-0.5 text-[14px] text-muted">
          Use this same number to sign in to GRID Pro.
        </p>
        <input
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          placeholder="024 123 4567"
          defaultValue={value("phoneNumber")}
          aria-invalid={Boolean(e.phoneNumber)}
          aria-describedby={e.phoneNumber ? "phoneNumber-error" : undefined}
          className={`${inputClass} mt-2 tabular`}
          required
        />
        <FieldError id="phoneNumber-error" message={e.phoneNumber} />
      </div>

      <div>
        <label htmlFor="fullName" className="block text-[15px] font-semibold">
          Full name
        </label>
        <input
          id="fullName"
          name="fullName"
          autoComplete="name"
          placeholder="As on your Ghana Card"
          defaultValue={value("fullName")}
          aria-invalid={Boolean(e.fullName)}
          aria-describedby={e.fullName ? "fullName-error" : undefined}
          className={`${inputClass} mt-2`}
          required
        />
        <FieldError id="fullName-error" message={e.fullName} />
      </div>

      <fieldset aria-describedby={e.services ? "services-error" : undefined}>
        <legend className="text-[15px] font-semibold">What do you do?</legend>
        <p className="mt-0.5 text-[14px] text-muted">Choose all that apply.</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          {applyServices.map((s) => (
            <label
              key={s.slug}
              className="flex min-h-14 cursor-pointer items-center gap-3 rounded-[var(--radius-btn)] border border-line-strong bg-white px-4 text-[16px] font-semibold has-checked:border-navy has-checked:bg-navy-soft has-checked:ring-1 has-checked:ring-navy"
            >
              <input
                type="checkbox"
                name="services"
                aria-invalid={Boolean(e.services)}
                value={s.slug}
                defaultChecked={chosen(s.slug)}
                className="h-5 w-5 shrink-0 accent-navy"
              />
              {s.label}
            </label>
          ))}
        </div>
        <FieldError id="services-error" message={e.services} />
      </fieldset>

      <div>
        <label htmlFor="area" className="block text-[15px] font-semibold">
          Where do you live?
        </label>
        <input
          id="area"
          name="area"
          list="areas"
          autoComplete="address-level2"
          placeholder="e.g. Madina"
          defaultValue={value("area")}
          aria-invalid={Boolean(e.area)}
          aria-describedby={e.area ? "area-error" : undefined}
          className={`${inputClass} mt-2`}
          required
        />
        <datalist id="areas">
          {site.accraAreas.map((a) => (
            <option key={a} value={a} />
          ))}
        </datalist>
        <FieldError id="area-error" message={e.area} />
      </div>

      <div>
        <label htmlFor="experience" className="block text-[15px] font-semibold">
          How long have you done this work?
        </label>
        <select
          id="experience"
          name="experience"
          defaultValue={value("experience")}
          aria-invalid={Boolean(e.experience)}
          aria-describedby={e.experience ? "experience-error" : undefined}
          className={`${inputClass} mt-2 appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2220%22 height=%2220%22 viewBox=%220 0 24 24%22><path d=%22M6 9l6 6 6-6%22 fill=%22none%22 stroke=%22%235A6A82%22 stroke-width=%222.5%22 stroke-linecap=%22round%22/></svg>')] bg-[right_1rem_center] bg-no-repeat pr-12`}
          required
        >
          <option value="" disabled>
            Choose one
          </option>
          {experiences.map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
        <FieldError id="experience-error" message={e.experience} />
      </div>

      <div>
        <label className="flex cursor-pointer gap-3 text-[15px] leading-snug">
          <input
            type="checkbox"
            name="consent"
            aria-invalid={Boolean(e.consent)}
            aria-describedby={e.consent ? "consent-error" : undefined}
            defaultChecked={state.values?.consent === "on"}
            className="mt-0.5 h-5 w-5 shrink-0 accent-navy"
          />
          <span className="text-muted">
            GRID can text and WhatsApp me about my application. See our{" "}
            <a
              href="/legal/privacy"
              className="font-semibold text-navy underline"
            >
              privacy policy
            </a>
            .
          </span>
        </label>
        <FieldError id="consent-error" message={e.consent} />
      </div>

      {/* Hidden from people; bots fill it in. */}
      <div
        aria-hidden="true"
        className="absolute left-[-9999px] h-0 overflow-hidden"
      >
        <label>
          Company
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="source" defaultValue="" />
      <input type="hidden" name="medium" defaultValue="" />
      <input type="hidden" name="campaign" defaultValue="" />

      <button
        type="submit"
        disabled={pending || Boolean(state.completed)}
        className={buttonClass("primary", "w-full disabled:opacity-70")}
      >
        {state.completed
          ? "Opening next steps…"
          : pending
            ? "Sending…"
            : "Send my application"}
      </button>
      <p className="text-center text-[13px] text-muted">
        GRID will never ask for your Mobile Money PIN.
      </p>
    </form>
  );
}
