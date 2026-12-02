import type { NextConfig } from "next";
import { SITE_URL } from "./config/site";

// Adresse du site : celle de config/site.ts, sinon l'adresse de production Vercel,
// sinon l'adresse locale. Elle est transmise à tout le site au moment de la construction.
const adresseVercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const adresseSite = (
  SITE_URL || (adresseVercel ? `https://${adresseVercel}` : "http://localhost:3000")
).replace(/\/+$/, "");

// Sous-dossier éventuel (par exemple "/site" dans https://exemple.org/site).
const basePath = new URL(adresseSite).pathname.replace(/\/+$/, "");

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  basePath,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_ADRESSE_SITE: adresseSite },
};

export default nextConfig;
