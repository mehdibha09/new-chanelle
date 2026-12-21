import type { NextConfig } from "next";

const devHeaders =
  process.env.NODE_ENV === "production"
    ? []
    : [
        {
          // The studio loads this classic script as a bare <script src>, so a copy
          // cached from an earlier run shadows the current build and the page dies
          // with "EP001_NARRATION is not defined". Never let dev reuse it.
          source: "/film.js",
          headers: [{ key: "Cache-Control", value: "no-store, must-revalidate" }],
        },
      ];

const nextConfig: NextConfig = {
  // The dev preview is proxied under <port>-<sandbox>.e2b.app.
  allowedDevOrigins: ["*.e2b.app"],
  async headers() {
    return devHeaders;
  },
};

export default nextConfig;
