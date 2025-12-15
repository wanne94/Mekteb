import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Output configuration
  reactStrictMode: true,

  // Performance optimizations
  poweredByHeader: false,

  // Compiler options
  compiler: {
    removeConsole: process.env.NODE_ENV === "production" ? { exclude: ["error", "warn"] } : false,
  },

  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'mekteb.vercel.app',
      },
    ],
  },
};

export default nextConfig;
