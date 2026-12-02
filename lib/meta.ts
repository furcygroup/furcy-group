import type { Metadata } from "next";
import { BRAND_NAME, IMAGE_PARTAGE } from "@/config/site";
import { adresse } from "./site";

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
  const complet = titre ? `${titre} | ${BRAND_NAME}` : `${BRAND_NAME} | Société technologique haïtienne`;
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
      images: [adresse(IMAGE_PARTAGE)],
    },
  };
};
