/*
 * Les trois produits. Les captures sont des fichiers WebP placés dans public/captures/.
 * Une capture dont le fichier n'existe pas encore n'est pas affichée.
 * La première capture de chaque produit sert aussi à sa carte sur l'accueil et la page Digital.
 */

export type Capture = { fichier: string; legende: string };

export type Produit = {
  slug: string;
  nom: string;
  phrase: string;
  // Où en est le produit, si c'est publiable. Vide = non affiché. Ne pas nommer de client sans son accord.
  statut: string;
  captures: Capture[];
};

export const ORVYNTEK: Produit = {
  slug: "orvyntek",
  nom: "ORVYNTEK",
  phrase: "Le logiciel de gestion des entreprises du BTP",
  statut: "",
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
  statut: "",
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
  statut: "Déjà utilisée par des étudiants",
  // TODO : ajouter le fichier dans public/captures/ (carte de la page d'accueil).
  captures: [{ fichier: "studynk-accueil.webp", legende: "Accueil" }],
};

export const PRODUITS: Produit[] = [ORVYNTEK, BIZ_ALL, STUDYNK];
