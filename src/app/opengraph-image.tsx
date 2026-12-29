import { ImageResponse } from "next/og";

import { OgCard } from "@/components/og-card";

export const alt = "GRID: One app for everything home.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard
      overline="Android early access"
      title="One app for everything home."
    />,
    size,
  );
}
