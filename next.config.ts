import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'firebasestorage.googleapis.com',
      },
      {
        protocol: 'https',
        hostname: 'i.ibb.co.com',
      },
      {
        protocol: 'https',
        hostname: 'www.pulsecarshalton.co.uk',
      },
      {
        protocol: 'https',
        hostname: 'monstar-lab.com',
      },
      {
        protocol: 'https',
        hostname: 'images.hukumonline.com',
      },
      {
        protocol: 'https',
        hostname: 'img.alinea.id',
      },
    ],
  },
};

export default nextConfig;
