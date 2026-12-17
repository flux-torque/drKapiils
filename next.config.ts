import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Lets a phone on the same Wi-Fi open the dev server by this computer's IP.
  allowedDevOrigins: ["192.168.0.8"],
};

export default nextConfig;
