import type { NextConfig } from "next";

/**
 * 主题 CSS 由 apply-overlay 内联进 globals.css，不要再 @import theme/_active.css。
 * 不要设置 turbopack.root = apps/web（vercel/next.js#90307）。
 * 不要在仓库根目录保留 package-lock.json。
 */
const nextConfig: NextConfig = {
  serverExternalPackages: ["eventstore-tools"],
  transpilePackages: ["fumadocs-ui", "fumadocs-core"],
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "127.0.0.1",
        port: "8081",
        pathname: "/uploads/**",
      },
      {
        protocol: "http",
        hostname: "localhost",
        port: "8081",
        pathname: "/uploads/**",
      },
    ],
    unoptimized: process.env.NODE_ENV === "development",
  },
};

export default nextConfig;
