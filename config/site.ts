/*
 * Identité de la société. C'est le seul fichier à modifier quand le nom change.
 * Règle : une valeur laissée vide ("") n'est pas affichée sur le site.
 */

export const BRAND_NAME = "Synkora Group";
export const BRAND_SHORT = "Synkora";
export const BRAND_SIGNATURE = "Créer. Connecter. Évoluer.";

// Symbole du groupe, fichier carré placé dans public/. Le nom s'affiche à côté, en texte.
export const LOGO = "/logo.png";
// Image d'aperçu quand un lien du site est partagé (1200 x 630), dans public/.
export const IMAGE_PARTAGE = "/partage.png";

export const CONTACT_EMAIL = "contact@synkora-group.com";
export const WHATSAPP = "+50934876325";

// Pages officielles sur les réseaux sociaux (adresse complète). Vide = icône non affichée.
// TODO : renseigner les comptes officiels quand ils existent.
export const RESEAUX = {
  facebook: "",
  tiktok: "",
  instagram: "",
  linkedin: "",
  x: "",
  youtube: "",
};

// Comptes officiels de StudyNK, affichés sur sa page. Vide = icône non affichée.
// TODO : renseigner les comptes de StudyNK.
export const STUDYNK_RESEAUX = {
  instagram: "",
  facebook: "",
  tiktok: "",
  x: "",
  youtube: "",
};

// TODO : adresse de StudyNK. Tant qu'elle est vide, le bouton « Rejoindre StudyNK » n'est pas affiché.
export const STUDYNK_URL = "";

// TODO : identité légale. Seuls les champs remplis apparaissent dans le pied de page
// et dans les mentions légales.
export const LEGAL = {
  denomination: "",
  forme: "",
  pays: "",
  numero: "",
  annee: "",
};

// Adresse publique du site, sans barre finale. Elle sert aux balises SEO et au sitemap.
// Si elle contient un sous-dossier (cas de GitHub Pages), le site est construit pour ce sous-dossier.
export const SITE_URL = "https://theodorisrollens2000-ux.github.io/synkora-group";

// Hébergeur cité dans les mentions légales. À modifier si le site change d'hébergement.
export const HEBERGEUR =
  "GitHub Pages, service opéré par GitHub, Inc., 88 Colin P. Kelly Jr Street, San Francisco, CA 94107, États-Unis";
