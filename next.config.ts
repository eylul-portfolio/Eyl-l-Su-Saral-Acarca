import type { NextConfig } from "next";

const config: NextConfig = {
  poweredByHeader: false,
  images: { qualities: [75, 95] },
  turbopack: { root: __dirname },
};

export default config;
