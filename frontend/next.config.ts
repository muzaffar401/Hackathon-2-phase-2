import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  /* config options here */
  // Use webpack for now to fix module resolution issue
  // Can migrate to Turbopack later once module resolution is fixed
  webpack: (config) => {
    if (config.resolve) {
      // Ensure modules are resolved from the frontend directory first
      config.resolve.modules = [
        path.resolve(__dirname, "node_modules"),
        ...(config.resolve.modules || []),
      ];
    }
    return config;
  },
};

export default nextConfig;
