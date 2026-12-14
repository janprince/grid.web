import { ImageResponse } from "next/og";

import { OgCard } from "@/components/og-card";

export const alt = "GRID: Home services in Accra, coming soon.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <OgCard overline="Coming soon in Accra" title="Help around the house." />,
    size,
  );
}
