import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  ...(process.env.NEXT_PUBLIC_NEWSLETTER_STATIC === "1" ? {output: "export"} : {}),
  basePath: process.env.PAGES_BASE_PATH || "",
  images: {unoptimized: true},
};
export default nextConfig;
