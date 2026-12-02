/*
 * Équipe du groupe, page Équipe. Les membres sont rangés en rubriques, dans l'ordre ci-dessous
 * (sur le modèle « Fondateurs », « Direction », puis une rubrique par activité).
 * La première rubrique remplie est aussi montrée sur l'accueil.
 *
 * Membre : {
 *   nom: "Prénom Nom",
 *   fonction: "Cofondateur, directeur général",
 *   photo: "/equipe/prenom-nom.webp",   // facultatif : photo carrée (600 x 600), dans public/equipe/
 * }
 *
 * Une rubrique sans membre n'apparaît pas. Ne publier que les personnes qui ont donné leur accord.
 */
import { BRAND_SHORT } from "./site";

export type Membre = {
  nom: string;
  fonction: string;
  photo?: string;
};

export type Rubrique = { titre: string; membres: Membre[] };

// TODO : ajouter les membres de l'équipe.
export const EQUIPE: Rubrique[] = [
  { titre: "Fondateurs", membres: [] },
  { titre: "Direction", membres: [] },
  { titre: `${BRAND_SHORT} Digital`, membres: [] },
  { titre: `${BRAND_SHORT} Services`, membres: [] },
  { titre: `${BRAND_SHORT} Ventures`, membres: [] },
];

/* Rubriques qui ont au moins un membre nommé. */
export const rubriquesRemplies = () =>
  EQUIPE.map((rubrique) => ({ ...rubrique, membres: rubrique.membres.filter((membre) => membre.nom.trim()) })).filter(
    (rubrique) => rubrique.membres.length > 0,
  );
