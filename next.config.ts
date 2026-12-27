import type { NextConfig } from "next";

const repo = process.env.REPO_NAME || "portfolio";
const basePath = process.env.NODE_ENV === "production" ? `/${repo}` : "";
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  images: { unoptimized: true },
};

export default nextConfig;
