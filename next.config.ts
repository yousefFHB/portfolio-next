import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: true,
  compress: true,
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  experimental: {
    optimizePackageImports: [
      "react-icons",
      "framer-motion",
      "gsap",
      "lucide-react",
      "three",
      "@react-three/drei",
    ],
  },
};

export default nextConfig;
