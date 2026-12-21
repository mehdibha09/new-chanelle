import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // The dev preview is proxied under <port>-<sandbox>.e2b.app.
  allowedDevOrigins: ["*.e2b.app"],
};

export default nextConfig;
