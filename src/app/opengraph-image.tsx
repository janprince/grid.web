import { ImageResponse } from "next/og";

import { OgCard } from "@/components/og-card";

export const alt = "GRID: pay bills and book trusted home services in Accra.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard overline="Now starting in Accra" title="Pay bills and book trusted home services." />,
    size,
  );
}
