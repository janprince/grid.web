import { ImageResponse } from "next/og";

import { OgCard } from "@/components/og-card";

export const alt = "GRID: Pay bills with Mobile Money, with no GRID fee.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard
      overline="No GRID fee"
      title="Pay ECG, water, TV, airtime and data with MoMo."
    />,
    size,
  );
}
