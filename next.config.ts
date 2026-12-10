import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keystatic's GitHub mode redirects localhost → 127.0.0.1 in dev; Next 16
  // blocks that origin unless it is explicitly allowed.
  allowedDevOrigins: ["127.0.0.1"],
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
    formats: ["image/avif", "image/webp"],
  },
};

export default nextConfig;
