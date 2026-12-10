/*
 * Les trois produits. Les captures sont des fichiers WebP placés dans public/captures/.
 * Une capture dont le fichier n'existe pas encore n'est pas affichée.
 * La première capture de chaque produit sert aussi à sa carte sur l'accueil et la page Digital.
 */

import { STUDYNK_URL } from "./site";

export type Capture = { fichier: string; legende: string };

export type Produit = {
  slug: string;
  nom: string;
  phrase: string;
  // Où en est le produit, si c'est publiable. Vide = non affiché. Ne pas nommer de client sans son accord.
  statut: string;
  // Adresse de l'application en ligne. Vide = pas de lien « Ouvrir ».
  url: string;
  // Interface de la plateforme, montrée en grand sur sa page dans un cadre de navigateur
  // et cliquable vers son site (fichier WebP dans public/captures/, environ 1600 x 1000).
  apercu: string;
  // Logo du produit (carré, dans public/logos/). Vide = icône dessinée aux couleurs du groupe.
  logo?: string;
  // Fonctions principales, montrées dans le panneau du produit tant qu'il n'a pas de beaux écrans.
  points?: string[];
  // Autres écrans d'ordinateur (captures 16:10 dans public/ecrans/). Avec l'interface ci-dessus,
  // ils s'enchaînent comme une vidéo dans l'ordinateur portable de la page du produit.
  ecrans?: Capture[];
  // Écrans de l'application sur téléphone (public/ecrans-mobile/), montrés dans un téléphone
  // posé devant l'ordinateur et qui change d'écran en même temps.
  ecransMobile?: Capture[];
  captures: Capture[];
};

export const ORVYNTEK: Produit = {
  slug: "orvyntek",
  nom: "ORVYNTEK",
  phrase: "Le logiciel de gestion des entreprises, à commencer par le BTP",
  statut: "",
  // TODO : adresse de l'application ORVYNTEK.
  url: "",
  // Écrans d'un compte de démonstration (aucun vrai nom, aucune photo).
  apercu: "orvyntek-interface.webp",
  ecrans: [
    { fichier: "orvyntek-projet.webp", legende: "Projet" },
    { fichier: "orvyntek-chantier.webp", legende: "Chantier" },
    { fichier: "orvyntek-equipements.webp", legende: "Équipements" },
    { fichier: "orvyntek-finances.webp", legende: "Finances" },
    { fichier: "orvyntek-budgets.webp", legende: "Budgets" },
    { fichier: "orvyntek-documents.webp", legende: "Documents" },
  ],
  ecransMobile: [
    { fichier: "orvyntek-accueil.webp", legende: "Accueil" },
    { fichier: "orvyntek-chantier.webp", legende: "Chantier" },
    { fichier: "orvyntek-equipements.webp", legende: "Équipements" },
    { fichier: "orvyntek-fournisseur.webp", legende: "Fournisseur" },
    { fichier: "orvyntek-budgets.webp", legende: "Budgets" },
    { fichier: "orvyntek-modules.webp", legende: "Modules" },
  ],
  points: ["Chantiers", "Devis par lots", "Factures et paiements", "Dépenses", "Documents", "Équipe"],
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
  phrase: "La plateforme de gestion des organisations, à commencer par les écoles",
  statut: "",
  // TODO : adresse de l'application BIZ-ALL.
  url: "",
  // Écrans d'un compte de démonstration (aucun vrai nom, aucune photo).
  apercu: "biz-all-interface.webp",
  ecrans: [
    { fichier: "biz-all-notes.webp", legende: "Carnet de notes" },
    { fichier: "biz-all-appel.webp", legende: "Appel du jour" },
    { fichier: "biz-all-evaluations.webp", legende: "Évaluations" },
    { fichier: "biz-all-parent.webp", legende: "Fiche d'un élève" },
    { fichier: "biz-all-messagerie.webp", legende: "Messagerie" },
    { fichier: "biz-all-annonces.webp", legende: "Annonces" },
  ],
  ecransMobile: [
    { fichier: "biz-all-accueil.webp", legende: "Accueil" },
    { fichier: "biz-all-parent.webp", legende: "Fiche d'un élève" },
    { fichier: "biz-all-appel.webp", legende: "Appel" },
  ],
  points: ["Classe et devoirs", "Notes et bulletins", "Messages", "Documents officiels", "Frais et reçus"],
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
  // Slogan de StudyNK (« Learn, share and meet people around what you love. »), en français.
  phrase: "Apprendre, partager et rencontrer des gens autour de ce qu'on aime",
  statut: "Déjà en ligne",
  url: STUDYNK_URL,
  apercu: "studynk-interface.webp",
  logo: "/logos/studynk.png",
  // TODO : ajouter 2 ou 3 captures d'ordinateur de StudyNK (compte de démonstration).
  ecrans: [],
  ecransMobile: [
    { fichier: "studynk-fil.webp", legende: "Le fil" },
    { fichier: "studynk-photos.webp", legende: "Publication avec photos" },
    { fichier: "studynk-evenement.webp", legende: "Page d'un événement" },
    { fichier: "studynk-decouvrir.webp", legende: "Découvrir" },
  ],
  // TODO : ajouter le fichier dans public/captures/ (carte de la page d'accueil).
  captures: [{ fichier: "studynk-accueil.webp", legende: "Accueil" }],
};

export const PRODUITS: Produit[] = [ORVYNTEK, BIZ_ALL, STUDYNK];
