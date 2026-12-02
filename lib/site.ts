import { PRODUITS } from "@/config/produits";
import { SITE_URL, WHATSAPP } from "@/config/site";

/* Sous-dossier éventuel du site, déduit de SITE_URL ("" à la racine d'un domaine). */
export const BASE_PATH = new URL(SITE_URL).pathname.replace(/\/+$/, "");

/* Chemin d'un fichier de public/, sous-dossier compris. */
export const fichier = (chemin: string) => `${BASE_PATH}${chemin}`;

/* Adresse complète d'une page ou d'un fichier, pour les balises SEO. */
export const adresse = (chemin = "/") => `${SITE_URL.replace(/\/+$/, "")}${chemin}`;

export const lienWhatsApp = () => `https://wa.me/${WHATSAPP.replace(/\D/g, "")}`;

/* Sujets du formulaire de contact. La valeur sert aussi dans /contact/?sujet=… */
export const SUJETS = [
  ...PRODUITS.map((produit) => ({ valeur: produit.slug, libelle: produit.nom })),
  { valeur: "services", libelle: "Prestation (diagnostic, site, automatisation, suivi)" },
  { valeur: "partenariat", libelle: "Partenariat" },
  { valeur: "rejoindre", libelle: "Rejoindre l'équipe" },
  { valeur: "autre", libelle: "Autre" },
];

export const lienContact = (sujet?: string) => (sujet ? `/contact/?sujet=${sujet}` : "/contact/");
