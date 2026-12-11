/*
 * Équipe du groupe, page Équipe. Les membres sont rangés en rubriques, dans l'ordre ci-dessous.
 * La première rubrique remplie est aussi montrée sur l'accueil.
 *
 * Membre : {
 *   nom: "Prénom Nom",
 *   fonction: "Coordinateur général",
 *   photo: "/equipe/prenom-nom.webp",   // facultatif : photo carrée (600 x 600), dans public/equipe/
 * }
 * Sans photo, les initiales du nom s'affichent sur un fond aux couleurs du groupe.
 *
 * Place réservée : un membre dont le nom est vide ("") est une place à compléter.
 * Elle s'affiche (silhouette, « Nom à venir ») en local et sur les aperçus Vercel, pour voir
 * la mise en page, mais JAMAIS sur le site en ligne. Dès que le nom est écrit, le membre
 * apparaît partout. Une rubrique sans membre nommé n'apparaît pas en ligne.
 *
 * Ne publier que les personnes qui ont donné leur accord.
 */

export type Membre = {
  nom: string;
  fonction: string;
  photo?: string;
};

export type Rubrique = { titre: string; membres: Membre[] };

// TODO : compléter les noms, fonctions et photos de chaque membre.
export const EQUIPE: Rubrique[] = [
  {
    titre: "Coordination",
    membres: [
      { nom: "", fonction: "" },
      { nom: "", fonction: "" },
    ],
  },
  {
    titre: "Équipe technique",
    membres: [
      { nom: "", fonction: "" },
      { nom: "", fonction: "" },
      { nom: "", fonction: "" },
      { nom: "", fonction: "" },
    ],
  },
];

/*
 * Les places réservées ne sont montrées qu'en local (npm run dev) et sur les aperçus Vercel
 * des demandes de fusion (VERCEL_ENV = "preview"). Dans le doute, elles restent cachées :
 * le site en ligne ne les montre jamais.
 */
export const AVEC_PLACES_RESERVEES =
  process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";

export const estPlaceReservee = (membre: Membre) => !membre.nom.trim();

/* Rubriques à afficher : membres nommés, et places réservées hors du site en ligne. */
export const rubriquesRemplies = () =>
  EQUIPE.map((rubrique) => ({
    ...rubrique,
    membres: rubrique.membres.filter((membre) => !estPlaceReservee(membre) || AVEC_PLACES_RESERVEES),
  })).filter((rubrique) => rubrique.membres.length > 0);
