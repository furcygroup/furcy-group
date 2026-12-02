import type { NextConfig } from "next";
import { SITE_URL } from "./config/site";

// Le sous-dossier éventuel est déduit de SITE_URL (voir config/site.ts).
const basePath = new URL(SITE_URL).pathname.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
};

export default nextConfig;
