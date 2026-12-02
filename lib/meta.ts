import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { BRAND_NAME, IMAGE_PARTAGE } from "@/config/site";
import { adresse } from "./site";

/*
 * Image d'aperçu d'une page quand son lien est partagé : public/partage/<page>.jpg si elle
 * existe (accueil.jpg pour la page d'accueil), sinon l'image générale de config/site.ts.
 */
const imagePartage = (chemin: string) => {
  const nom = chemin.replace(/^\/|\/$/g, "").replace(/\//g, "-") || "accueil";
  const propre = `/partage/${nom}.jpg`;
  return fs.existsSync(path.join(process.cwd(), "public", propre)) ? propre : IMAGE_PARTAGE;
};

/* Balises d'une page : titre d'onglet, description, adresse de référence et aperçu de partage. */
export const balises = ({
  titre,
  description,
  chemin,
}: {
  titre?: string;
  description: string;
  chemin: string;
}): Metadata => {
  const complet = titre ? `${titre} | ${BRAND_NAME}` : `${BRAND_NAME} | Groupe technologique haïtien`;
  const image = { url: adresse(imagePartage(chemin)), width: 1200, height: 630, alt: complet };
  return {
    title: complet,
    description,
    alternates: { canonical: adresse(chemin) },
    openGraph: {
      title: complet,
      description,
      url: adresse(chemin),
      siteName: BRAND_NAME,
      locale: "fr_FR",
      type: "website",
      images: [image],
    },
    twitter: { card: "summary_large_image", title: complet, description, images: [image.url] },
  };
};
