import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* @ts-ignore */
  allowedDevOrigins: ["*.trycloudflare.com", "*.loca.lt", "localhost:3000"]
};

export default nextConfig;
