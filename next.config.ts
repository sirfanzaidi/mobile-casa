import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  output: "standalone",
  
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'core-retail.com',
        port: '',
        pathname: '/**', // Iska matlab hai core-retail.com ki saari images allow hain
      },
    ],
  },
};

export default nextConfig;