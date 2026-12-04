import type { NextConfig } from "next";

// Decathlon "Caméléon" challenge (folder decathlon-cameleon/) is a separate Next.js app
// deployed on its own Vercel project and mounted here at /decathlon (multi-zone).
const DECATHLON_ZONE = process.env.DECATHLON_ZONE_URL ?? "https://decathlon-cameleon-beta.vercel.app";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      { source: "/decathlon", destination: `${DECATHLON_ZONE}/decathlon` },
      { source: "/decathlon/:path*", destination: `${DECATHLON_ZONE}/decathlon/:path*` },
      // CASSE-SITE challenge: a single static page in public/casse-site/
      { source: "/casse-site", destination: "/casse-site/index.html" },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "workerThreads",
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
