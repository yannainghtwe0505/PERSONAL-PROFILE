import type { NextConfig } from "next";

import { BASE_PATH } from "./src/lib/base-path";

/**
 * Served at mangbyte.com/portfolio. In production Nginx sends /portfolio/* here (port 3004);
 * in local dev the MangByte home app on :3000 forwards /portfolio/* here.
 */
const nextConfig: NextConfig = {
  basePath: BASE_PATH,
  reactStrictMode: true,
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
