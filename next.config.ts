import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  trailingSlash: true,
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85],
    // Optimised images are cached on disk (volume in /opt/moh-si/compose.yml)
    // and in the browser for 30 days. A changed photo gets a new file name.
    minimumCacheTTL: 2592000,
  },
  async headers() {
    const week = "public, max-age=604800, stale-while-revalidate=2592000";
    return [
      { source: "/img/:path*", headers: [{ key: "Cache-Control", value: week }] },
      { source: "/video/:path*", headers: [{ key: "Cache-Control", value: week }] },
    ];
  },
};

export default nextConfig;
