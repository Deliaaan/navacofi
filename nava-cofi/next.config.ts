import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/navacofi",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
