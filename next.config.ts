import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "www.adamhartwig.co.uk",
        pathname: "/images/**",
      },
    ],
  },
};

export default nextConfig;
