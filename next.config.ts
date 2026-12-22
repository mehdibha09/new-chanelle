import type { NextConfig } from "next";

const noStore = [{ key: "Cache-Control", value: "no-store" }];

const nextConfig: NextConfig = {
  // The dev preview is proxied under <port>-<sandbox>.e2b.app.
  allowedDevOrigins: ["*.e2b.app"],
  // Audio used by the episode soundtrack is imported as asset URLs.
  turbopack: {
    rules: {
      "*.mp3": { type: "asset" },
    },
  },
  async headers() {
    // The HTML shell must never be cached: a stale shell points at chunk URLs
    // from an older build, and the page then dies with "X is not defined" or
    // "module factory is not available". Dev additionally reuses chunk file
    // names between builds, so nothing it serves may be stored either.
    const rules = [
      { source: "/", headers: noStore },
      { source: "/ep002", headers: noStore },
      { source: "/episodes/:path*", headers: noStore },
    ];
    if (process.env.NODE_ENV !== "production")
      rules.push({ source: "/:path*", headers: noStore });
    return rules;
  },
};

export default nextConfig;
