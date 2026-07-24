import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  compress: true,
  reactStrictMode: true,
  images: {
    formats: ["image/avif", "image/webp"],
    minimumCacheTTL: 60,
  },
  experimental: {
    optimizePackageImports: [
      "react-icons",
      "framer-motion",
      "gsap",
      "lucide-react",
    ],
  },
};

export default nextConfig;
