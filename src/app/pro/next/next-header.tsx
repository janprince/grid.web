"use client";

import { useSearchParams } from "next/navigation";

import { buttonClass } from "@/components/ui";
import { whatsappLink } from "@/lib/site";

/**
 * The thank-you: download GRID Pro, or — when this number already has a
 * GRID Pro account — open it and sign in.
 */
export function NextHeader() {
  const params = useSearchParams();
  const registered = params.get("registered") === "1";
  const ref = params.get("ref");

  return (
    <div className="text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-success-bg text-success">
        <svg
          width="30"
          height="30"
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M5 12.5l4.5 4.5L19 7.5"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      <h1 className="mt-5 text-[28px] font-extrabold leading-tight tracking-[-0.02em] sm:text-[34px]">
        {registered ? "You already have GRID Pro" : "Application received"}
      </h1>
      <p className="mx-auto mt-3 max-w-md text-[16px] leading-relaxed text-muted">
        {registered
          ? "This number already has a GRID Pro account. Open the app and sign in to carry on where you left off."
          : "Download GRID Pro and sign in with the same number to finish verification before bookings open."}
      </p>
      {ref && (
        <p className="tabular mt-2 text-[13px] text-faint">Reference {ref}</p>
      )}
      <div className="mt-7 flex flex-col gap-3">
        <a href="/download/pro" className={buttonClass("primary", "w-full")}>
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M12 4v11m0 0l-4.5-4.5M12 15l4.5-4.5M5 19h14"
              stroke="currentColor"
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          {registered ? "Get GRID Pro again" : "Download GRID Pro"}
        </a>
        <a
          href={whatsappLink(
            ref
              ? `Hi GRID, I applied to GRID Pro (${ref}) and need help.`
              : "Hi GRID, I need help with GRID Pro.",
          )}
          className={buttonClass("secondary", "w-full")}
        >
          Need help? WhatsApp us
        </a>
      </div>
      <p className="mt-4 text-[13px] leading-relaxed text-muted">
        For Android phones. If your phone asks, allow installs from your
        browser.
      </p>
    </div>
  );
}
