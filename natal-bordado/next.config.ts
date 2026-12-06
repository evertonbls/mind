import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // As imagens já saem otimizadas em WebP do script de extração.
  images: { unoptimized: true },
  poweredByHeader: false,
};

export default nextConfig;
