import path from "node:path";
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // A stray lockfile in the home directory confuses root detection, so pin it.
  turbopack: { root: path.join(__dirname) },
  // AVIF hung the local image optimizer on an earlier build; WebP only.
  images: { formats: ["image/webp"] },
};

export default nextConfig;
