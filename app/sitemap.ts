import type { MetadataRoute } from "next";
import { BRANCHES } from "@/config/groupe";
import { PRODUITS } from "@/config/produits";
import { actualites } from "@/lib/actualites";
import { documentsPresents } from "@/lib/documents";
import { adresse } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const chemins = [
    "/",
    "/le-groupe/",
    ...BRANCHES.map((branche) => `/${branche.slug}/`),
    ...PRODUITS.map((produit) => `/${produit.slug}/`),
    "/equipe/",
    ...(actualites().length > 0 ? ["/actualites/"] : []),
    ...actualites().map((article) => `/actualites/${article.slug}/`),
    ...(documentsPresents().length > 0 ? ["/documents/"] : []),
    "/contact/",
    "/mentions-legales/",
    "/confidentialite/",
    "/cgu/",
    "/cookies/",
  ];
  return chemins.map((chemin) => ({ url: adresse(chemin) }));
}
