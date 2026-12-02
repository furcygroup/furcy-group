import type { MetadataRoute } from "next";
import { PRODUITS } from "@/config/produits";
import { adresse } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const chemins = [
    "/",
    "/la-societe/",
    ...PRODUITS.map((produit) => `/${produit.slug}/`),
    "/nous-rejoindre/",
    "/contact/",
    "/mentions-legales/",
    "/confidentialite/",
    "/cgu/",
    "/cookies/",
  ];
  return chemins.map((chemin) => ({ url: adresse(chemin) }));
}
