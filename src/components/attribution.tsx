"use client";

import { useEffect } from "react";

const KEY = "grid_first_touch";

export type Touch = { source?: string; medium?: string; campaign?: string };

/**
 * Remembers where a visitor first came from (`?src=flyer-madina`, or UTM
 * tags), so an application made later in the visit — or on a later visit —
 * is credited to the ad or flyer that brought them.
 */
export function Attribution() {
  useEffect(() => {
    try {
      if (localStorage.getItem(KEY)) return;
      const q = new URLSearchParams(window.location.search);
      const touch: Touch = {
        source: q.get("src") ?? q.get("utm_source") ?? undefined,
        medium: q.get("utm_medium") ?? undefined,
        campaign: q.get("utm_campaign") ?? undefined,
      };
      if (!touch.source && document.referrer) {
        const host = new URL(document.referrer).hostname;
        if (host && host !== window.location.hostname) touch.source = host;
      }
      if (touch.source) localStorage.setItem(KEY, JSON.stringify(touch));
    } catch {
      // Storage can be blocked; the application then has no source.
    }
  }, []);
  return null;
}

export function readFirstTouch(): Touch {
  try {
    const q = new URLSearchParams(window.location.search);
    const fromUrl = q.get("src") ?? q.get("utm_source");
    const stored = JSON.parse(localStorage.getItem(KEY) ?? "{}") as Touch;
    return stored.source ? stored : { source: fromUrl ?? undefined };
  } catch {
    return {};
  }
}
