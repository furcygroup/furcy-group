/*
 * Identité du groupe. C'est le seul fichier à modifier quand le nom change.
 * Règle : une valeur laissée vide ("") n'est pas affichée sur le site.
 */

export const BRAND_NAME = "FurCy Group";
export const BRAND_SHORT = "FurCy";
export const BRAND_SIGNATURE = "Imaginer. Construire. Connecter.";

// Symbole du groupe, fichier carré placé dans public/. Le nom s'affiche à côté, en texte.
export const LOGO = "/logo.png";
// Image d'aperçu quand un lien du site est partagé (WhatsApp, Facebook…), 1200 x 630, dans public/.
// Une page peut avoir la sienne : public/partage/<page>.jpg (ex. orvyntek.jpg) ; sinon celle-ci.
export const IMAGE_PARTAGE = "/partage/accueil.jpg";

export const CONTACT_EMAIL = "contact@furcygroup.com";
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

// Comptes officiels d'ORVYNTEK, affichés sur sa page. Vide = icône non affichée.
// TODO : renseigner les comptes d'ORVYNTEK.
export const ORVYNTEK_RESEAUX = {
  linkedin: "",
  facebook: "",
  instagram: "",
  youtube: "",
  x: "",
  tiktok: "",
};

// TODO : adresse de l'application ORVYNTEK. Vide = bouton « Ouvrir ORVYNTEK » non affiché.
export const ORVYNTEK_URL = "";

// Comptes officiels de BIZ-ALL, affichés sur sa page. Vide = icône non affichée.
// TODO : renseigner les comptes de BIZ-ALL.
export const BIZ_ALL_RESEAUX = {
  linkedin: "",
  facebook: "",
  instagram: "",
  youtube: "",
  x: "",
  tiktok: "",
};

// TODO : adresse de l'application BIZ-ALL. Vide = bouton « Ouvrir BIZ-ALL » non affiché.
export const BIZ_ALL_URL = "";

// Adresse de StudyNK.
export const STUDYNK_URL = "https://studynk.app";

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
// Vide : sur Vercel, l'adresse de production du projet (xxx.vercel.app) est prise automatiquement.
// Avec un domaine à soi, l'écrire ici, par exemple "https://www.furcygroup.com".
export const SITE_URL = "";

// Hébergeur cité dans les mentions légales. À modifier si le site change d'hébergement.
export const HEBERGEUR = "Vercel Inc., 440 N Barranca Avenue #4133, Covina, CA 91723, États-Unis";
