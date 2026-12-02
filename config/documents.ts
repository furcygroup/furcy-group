/*
 * Documents publics du groupe, page Documents. Les fichiers PDF sont placés dans public/documents/.
 * Un document dont le fichier n'existe pas n'est pas affiché ; sans aucun document,
 * la page affiche un court message d'attente.
 *
 * Document : {
 *   titre: "Code de conduite",
 *   description: "Une ou deux lignes sur le contenu du document.",
 *   fichier: "code-de-conduite.pdf",
 * }
 *
 * Ne publier ici que des documents destinés au public (pas de document interne).
 */

export type Document = { titre: string; description: string; fichier: string };

// TODO : ajouter les documents publics du groupe.
export const DOCUMENTS: Document[] = [];
