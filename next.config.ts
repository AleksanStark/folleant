import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com", // Разрешаем Unsplash
      },
      {
        protocol: "https",
        hostname: "lexica.art", // Если берешь отсюда
      },
      {
        protocol: "https",
        hostname: "firebasestorage.googleapis.com", // Для картинок из твоего Firebase Storage
      },
    ],
  },
};

export default nextConfig;
