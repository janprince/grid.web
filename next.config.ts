import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      { source: "/help", destination: "/support", permanent: true },
      {
        // Where "Download GRID Pro" goes: the hosted APK until GRID Pro is on
        // Google Play, then set GRID_PRO_DOWNLOAD_URL to the store link.
        source: "/download/pro",
        destination:
          process.env.GRID_PRO_DOWNLOAD_URL ?? "/downloads/grid-pro.apk",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        // Only www.grid.com.gh belongs in search results, not Vercel's copies.
        source: "/:path*",
        has: [{ type: "host", value: ".*\\.vercel\\.app" }],
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/downloads/:file*.apk",
        headers: [
          {
            key: "Content-Type",
            value: "application/vnd.android.package-archive",
          },
          {
            key: "Content-Disposition",
            value: 'attachment; filename="GRID-Pro.apk"',
          },
        ],
      },
    ];
  },
};

export default nextConfig;
