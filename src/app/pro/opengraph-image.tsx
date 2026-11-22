import { ImageResponse } from "next/og";

import { OgCard } from "@/components/og-card";

export const alt = "GRID Pro: get booked for home services near you.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard overline="GRID Pro · Jobs in Accra" title="Get booked for home services near you." />,
    size,
  );
}
