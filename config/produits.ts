/*
 * Les trois produits. Les captures sont des fichiers WebP placés dans public/captures/.
 * Une capture dont le fichier n'existe pas encore n'est pas affichée.
 * La première capture de chaque produit sert aussi à la carte de la page d'accueil.
 */

export type Capture = { fichier: string; legende: string };

export type Produit = {
  slug: string;
  nom: string;
  phrase: string;
  captures: Capture[];
};

export const ORVYNTEK: Produit = {
  slug: "orvyntek",
  nom: "ORVYNTEK",
  phrase: "Le logiciel de gestion des entreprises du BTP",
  // TODO : ajouter les trois fichiers dans public/captures/.
  captures: [
    { fichier: "orvyntek-accueil.webp", legende: "Accueil" },
    { fichier: "orvyntek-devis.webp", legende: "Devis par lots" },
    { fichier: "orvyntek-facture.webp", legende: "Facture payée" },
  ],
};

export const BIZ_ALL: Produit = {
  slug: "biz-all",
  nom: "BIZ-ALL",
  phrase: "La plateforme de gestion des écoles",
  // TODO : ajouter les trois fichiers dans public/captures/.
  captures: [
    { fichier: "biz-all-professeur.webp", legende: "Accueil professeur" },
    { fichier: "biz-all-classe.webp", legende: "Salle de classe" },
    { fichier: "biz-all-parent.webp", legende: "Espace parent" },
  ],
};

export const STUDYNK: Produit = {
  slug: "studynk",
  nom: "StudyNK",
  phrase: "La plateforme sociale des étudiants",
  // TODO : ajouter le fichier dans public/captures/ (carte de la page d'accueil).
  captures: [{ fichier: "studynk-accueil.webp", legende: "Accueil" }],
};

export const PRODUITS: Produit[] = [ORVYNTEK, BIZ_ALL, STUDYNK];
