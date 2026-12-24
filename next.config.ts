import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [65, 75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**/heuristicstudio/products/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/**/heuristicstudio/designs/**",
      },
    ],
    localPatterns: [
      {
        pathname: "/icons/**",
        search: "",
      },
      {
        pathname: "/images/**",
        search: "",
      },
    ],
  },
  experimental: {
    agentUpgrade: "security",
    agentFeedback: true,
  },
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
