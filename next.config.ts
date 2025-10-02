import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'aceternity.com',
        pathname: '/images/**',
      },
      // FIX: Add this new object to allow images from Unsplash
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
        pathname: '/**', // Allows all paths under images.unsplash.com
      },
    ],
  },
};

export default nextConfig;
