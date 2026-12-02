import { SERVICES } from "@/config/groupe";
import { PRODUITS } from "@/config/produits";
import { WHATSAPP } from "@/config/site";

/* Adresse du site, calculée dans next.config.ts à partir de SITE_URL (config/site.ts). */
const ADRESSE_SITE = process.env.NEXT_PUBLIC_ADRESSE_SITE ?? "http://localhost:3000";

/* Sous-dossier éventuel du site ("" à la racine d'un domaine). */
export const BASE_PATH = new URL(ADRESSE_SITE).pathname.replace(/\/+$/, "");

/* Chemin d'un fichier de public/, sous-dossier compris. */
export const fichier = (chemin: string) => `${BASE_PATH}${chemin}`;

/* Adresse complète d'une page ou d'un fichier, pour les balises SEO. */
export const adresse = (chemin = "/") => `${ADRESSE_SITE}${chemin}`;

export const lienWhatsApp = () => `https://wa.me/${WHATSAPP.replace(/\D/g, "")}`;

/* Sujets du formulaire de contact. La valeur sert aussi dans /contact/?sujet=… */
export const SUJETS = [
  ...PRODUITS.map((produit) => ({ valeur: produit.slug, libelle: produit.nom })),
  ...(SERVICES.visible ? [{ valeur: "services", libelle: "Prestation (diagnostic, site, automatisation, suivi)" }] : []),
  { valeur: "partenariat", libelle: "Partenariat" },
  { valeur: "rejoindre", libelle: "Rejoindre l'équipe" },
  { valeur: "autre", libelle: "Autre" },
];

export const lienContact = (sujet?: string) => (sujet ? `/contact/?sujet=${sujet}` : "/contact/");
