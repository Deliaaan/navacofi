import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true,
    basePath: "/navacofi",
  },
};

module.exports = {
  allowedDevOrigins: ['192.168.68.55'],
}



export default nextConfig;

