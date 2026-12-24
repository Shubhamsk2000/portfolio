import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  headers: async () => [
    {
      // files in public/ are otherwise re-checked on every visit; keep them a day, then refresh in the background
      source: "/:dir(images|books)/:path+",
      headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=2592000" }],
    },
  ],
};

export default nextConfig;
