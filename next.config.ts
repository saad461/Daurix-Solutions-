import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "standalone",
  reactCompiler: true,
  cacheComponents: true,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
