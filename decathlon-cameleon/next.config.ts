import type { NextConfig } from "next";
import { BASE_PATH } from "./src/lib/base";

const nextConfig: NextConfig = {
  // Served as a zone of the museum site: https://humanity-2046-beta.vercel.app/decathlon
  basePath: BASE_PATH,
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
};

export default nextConfig;
