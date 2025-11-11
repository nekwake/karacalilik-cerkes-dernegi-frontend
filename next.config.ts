import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.karacalilik.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "karacalilik.com",
        pathname: "/**",
      },
      // Base64 data URLs için (fallback durumunda)
      
    ],
  },
};

export default nextConfig;
