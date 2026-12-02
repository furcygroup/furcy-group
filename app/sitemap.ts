import type { MetadataRoute } from "next";
import { BRANCHES } from "@/config/groupe";
import { PRODUITS } from "@/config/produits";
import { adresse } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const chemins = [
    "/",
    "/le-groupe/",
    ...BRANCHES.map((branche) => `/${branche.slug}/`),
    ...PRODUITS.map((produit) => `/${produit.slug}/`),
    "/equipe/",
    "/contact/",
    "/mentions-legales/",
    "/confidentialite/",
    "/cgu/",
    "/cookies/",
  ];
  return chemins.map((chemin) => ({ url: adresse(chemin) }));
}
