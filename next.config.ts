import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@electric-sql/pglite"],
  // Keep SQL migrations available to the quote API on hosts that trace server files.
  outputFileTracingIncludes: {
    "/api/quotes": ["./migrations/**/*"],
  },
};

export default nextConfig;
