import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    return [
      {
        source: '/api/python/:path*',
        destination: 'http://backend:8000/:path*',
      },
    ];
  },
  serverExternalPackages: [], 
  experimental: {
     proxyTimeout: 300000,
  }
};

export default nextConfig;