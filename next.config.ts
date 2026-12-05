import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: __dirname,
  },
  images: {
    // 90 is used by the hero photo, whose foliage background blurs at 75.
    qualities: [75, 90],
  },
};

export default nextConfig;
