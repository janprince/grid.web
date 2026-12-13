"use client";

import Script from "next/script";

const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;

declare global {
  interface Window {
    fbq?: (...args: unknown[]) => void;
  }
}

/** Loads the Meta pixel only when NEXT_PUBLIC_META_PIXEL_ID is set. */
export function MetaPixel() {
  if (!pixelId) return null;
  return (
    <Script id="meta-pixel" strategy="afterInteractive">
      {`!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,
document,'script','https://connect.facebook.net/en_US/fbevents.js');
fbq('init','${pixelId}');fbq('track','PageView');`}
    </Script>
  );
}

/** A repeat application can return the same lead reference. */
export function trackLead(reference: string) {
  if (!window.fbq) return;
  const key = "grid-lead-" + reference;
  try {
    if (localStorage.getItem(key)) return;
    localStorage.setItem(key, "sent");
  } catch {
    // Private browsers can block storage. Meta can also deduplicate by event ID.
  }
  window.fbq("track", "Lead", {}, { eventID: reference });
}
