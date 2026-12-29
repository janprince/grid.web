import { ImageResponse } from "next/og";

import { OgCard } from "@/components/og-card";

export const alt = "GRID Pro: Apply before bookings open.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard
      overline="GRID Pro · Accra"
      title="Get verified before bookings open."
    />,
    size,
  );
}
