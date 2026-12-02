/*
 * Contenu du groupe, repris de la présentation « Synkora Group, le groupe et ses quatre branches »
 * (décembre 2026). Les noms des branches sont construits à partir de BRAND_SHORT (config/site.ts).
 * Une valeur vide ("") n'est pas affichée.
 */
import { BRAND_NAME, BRAND_SHORT } from "./site";

export const PRESENTATION = {
  accroche: "Une société technologique portée depuis Haïti.",
  metier: "Des logiciels de gestion, des plateformes numériques et des solutions d'intelligence artificielle.",
};

// Chiffres du groupe. Mettre "" dans valeur pour retirer un chiffre.
export const CHIFFRES = [
  { valeur: "17", libelle: "membres, objectif de 20" },
  { valeur: "4", libelle: "branches" },
  { valeur: "3", libelle: "produits" },
];

export type Branche = {
  slug: string;
  nom: string;
  role: string;
};

export const MERE: Branche = { slug: "le-groupe", nom: BRAND_NAME, role: "la société mère" };
export const DIGITAL: Branche = { slug: "digital", nom: `${BRAND_SHORT} Digital`, role: "logiciels et IA" };
export const SERVICES: Branche = { slug: "services", nom: `${BRAND_SHORT} Services`, role: "conseil et prestations" };
export const VENTURES: Branche = { slug: "ventures", nom: `${BRAND_SHORT} Ventures`, role: "nouveaux projets" };

// Les trois branches placées sous la société mère.
export const BRANCHES: Branche[] = [DIGITAL, SERVICES, VENTURES];

export const SOCIETE_MERE = [
  { titre: "Elle porte", texte: "La stratégie, la réputation, les ressources et les grands partenariats." },
  { titre: "Elle détient", texte: "Les marques, les logiciels et toute la propriété intellectuelle du groupe." },
  {
    titre: "Elle contrôle",
    texte: "Chaque branche ou produit pourra devenir une filiale, détenue en majorité par la société mère.",
  },
];

export const SOCLE = "Trois applications web sur un même socle, avec un assistant d'intelligence artificielle intégré.";

export const PRESTATIONS = [
  { titre: "Diagnostic", texte: "Analyser les besoins numériques d'une structure." },
  { titre: "Site vitrine", texte: "Être trouvé et contacté en ligne." },
  { titre: "Automatisation", texte: "Arrêter de refaire le même travail." },
  { titre: "Suivi", texte: "Maintenance et assistance dans la durée." },
];
export const PRESTATIONS_PUBLIC = "Au service des entreprises et des organisations.";

export const VENTURES_MISSION = "Étudier les nouveaux projets et les futures participations du groupe.";
// Vide = non affiché. À valider avant publication : le projet nomme une institution publique.
export const VENTURES_AMBITION =
  "Un projet d'intelligence artificielle au service de l'État, que nous souhaitons développer avec la Police nationale d'Haïti.";
