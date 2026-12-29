import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import { Attribution } from "@/components/attribution";
import { MetaPixel } from "@/components/meta-pixel";
import { SiteHeader } from "@/components/navigation";
import { SiteFooter } from "@/components/site-chrome";
import { site } from "@/lib/site";

import "./globals.css";
import "./website.css";

const jakarta = localFont({
  src: "./fonts/PlusJakartaSans-Variable.woff2",
  variable: "--font-jakarta",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "GRID · Home services and bill payments in Accra, Ghana",
    template: "%s · GRID",
  },
  description: site.description,
  openGraph: {
    siteName: "GRID",
    type: "website",
    locale: "en_GH",
  },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  themeColor: "#13294B",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      data-scroll-behavior="smooth"
      lang="en-GH"
      className={jakarta.variable}
    >
      <body className="flex min-h-dvh flex-col">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:font-semibold"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <Attribution />
        <MetaPixel />
      </body>
    </html>
  );
}
