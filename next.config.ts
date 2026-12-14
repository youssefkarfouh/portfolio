import type { NextConfig } from "next";

// PREVIEW=1 builds a static copy (out/) used only for the shareable preview link.
const preview = process.env.PREVIEW === "1";

const nextConfig: NextConfig = {
  cacheComponents: !preview,
  partialPrefetching: !preview,
  ...(preview && { output: "export", images: { unoptimized: true } }),
  env: { NEXT_PUBLIC_PREVIEW: preview ? "1" : "" },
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
