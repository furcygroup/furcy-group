/*
 * Contenu public du groupe. Les noms des branches sont construits à partir de BRAND_SHORT
 * (config/site.ts). Ne pas y mettre d'éléments internes : chiffres, organisation du capital,
 * clients ou partenaires non validés pour publication.
 * Une valeur vide ("") n'est pas affichée.
 */
import { BRAND_NAME, BRAND_SHORT } from "./site";

export const PRESENTATION = {
  accroche: "Une société technologique portée depuis Haïti.",
  metier: "Des logiciels de gestion, des plateformes numériques et des solutions d'intelligence artificielle.",
};

export type Branche = {
  slug: string;
  nom: string;
  role: string;
  phrase: string;
};

export const MERE: Branche = { slug: "le-groupe", nom: BRAND_NAME, role: "la société mère", phrase: "" };
export const DIGITAL: Branche = { slug: "digital", nom: `${BRAND_SHORT} Digital`, role: "logiciels et IA", phrase: "Nos produits : des applications web pour les entreprises, les écoles et les étudiants." };
export const SERVICES: Branche = { slug: "services", nom: `${BRAND_SHORT} Services`, role: "conseil et prestations", phrase: "Diagnostic, site vitrine, automatisation et suivi." };
export const VENTURES: Branche = { slug: "ventures", nom: `${BRAND_SHORT} Ventures`, role: "nouveaux projets", phrase: "Étudier les nouveaux projets du groupe." };

// Les trois branches placées sous la société mère.
export const BRANCHES: Branche[] = [DIGITAL, SERVICES, VENTURES];

export const SOCLE = "Trois applications web sur un même socle, avec un assistant d'intelligence artificielle intégré.";

export const PRESTATIONS = [
  { titre: "Diagnostic", texte: "Analyser les besoins numériques d'une structure." },
  { titre: "Site vitrine", texte: "Être trouvé et contacté en ligne." },
  { titre: "Automatisation", texte: "Arrêter de refaire le même travail." },
  { titre: "Suivi", texte: "Maintenance et assistance dans la durée." },
];
export const PRESTATIONS_PUBLIC = "Au service des entreprises et des organisations.";

export const VENTURES_MISSION = "Étudier les nouveaux projets et les futures participations du groupe.";
export const AMBITION =
  "L'intelligence artificielle est au cœur de notre ambition. Après le BTP, l'école et les étudiants, notre socle s'étendra à d'autres secteurs.";
