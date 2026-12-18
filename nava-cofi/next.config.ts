import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  basePath: '/navacofi',
  images: {
    unoptimized: true, 
  },
};

module.exports = {
  allowedDevOrigins: ['192.168.68.55'],
}



export default nextConfig;

