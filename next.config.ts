import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: "dist",
  reactCompiler: true,
  typescript: {
    ignoreBuildErrors: true,
  },

  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.brandszoneglobal.com",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
        port: "",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "brandzone.hsblco.com",
        port: "",
        pathname: "/**",
      },
    ],
    // unoptimized: true,
  },
};

export default nextConfig;
