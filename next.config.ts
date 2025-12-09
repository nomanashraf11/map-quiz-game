import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Configure webpack for Leaflet compatibility
  webpack: (config, { isServer }) => {
    if (!isServer) {
      // Fix for Leaflet and other modules that use Node.js modules
      config.resolve.fallback = {
        ...config.resolve.fallback,
        fs: false,
        net: false,
        tls: false,
      };
    }
    return config;
  },
};

export default nextConfig;
