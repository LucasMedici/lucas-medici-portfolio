import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    // 100 is used by the hero photo, whose foliage background blurs at 75.
    qualities: [75, 100],
  },
};

export default nextConfig;
