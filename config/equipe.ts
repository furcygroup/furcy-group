/*
 * Membres du groupe, affichés sur la page Équipe, rangés par branche.
 *
 * Membre : {
 *   nom: "Prénom Nom",
 *   fonction: "Responsable produit",
 *   branche: "groupe" | "digital" | "services" | "ventures",
 *   photo: "/equipe/prenom-nom.webp",   // facultatif, carré, dans public/equipe/ ; sinon les initiales
 * }
 *
 * Une branche sans membre n'apparaît pas sur la page.
 */

export type CleBranche = "groupe" | "digital" | "services" | "ventures";

export type Membre = {
  nom: string;
  fonction: string;
  branche: CleBranche;
  photo?: string;
};

// TODO : ajouter les membres de l'équipe.
export const MEMBRES: Membre[] = [];
