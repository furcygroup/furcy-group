/*
 * Contenu public du groupe. Les noms des branches sont construits à partir de BRAND_SHORT
 * (config/site.ts). Ne pas y mettre d'éléments internes : chiffres, organisation du capital,
 * clients ou partenaires non validés pour publication.
 * Une valeur vide ("") n'est pas affichée.
 */
import { BRAND_NAME, BRAND_SHORT } from "./site";

export const PRESENTATION = {
  // Slogan : la fin (« accent ») s'affiche en bleu clair sur l'accueil.
  accroche: "Imaginer. Construire. Connecter.",
  accrocheDebut: "Imaginer. Construire.",
  accrocheAccent: "Connecter.",
  metier: "Des logiciels de gestion, des réseaux sociaux, des plateformes numériques et des solutions d'intelligence artificielle.",
  // Mots de la bande qui défile sous l'ouverture de l'accueil.
  bande: ["Logiciels de gestion", "Réseaux sociaux", "Plateformes numériques", "Intelligence artificielle", "ORVYNTEK", "BIZ-ALL", "StudyNK", "Solutions sur mesure"],
};

export type Branche = {
  slug: string;
  nom: string;
  role: string;
  phrase: string;
  // true : la branche apparaît sur le site (accueil, Le groupe, pied de page, sa page).
  visible: boolean;
};

export const MERE: Branche = { slug: "le-groupe", nom: BRAND_NAME, role: "le groupe", phrase: "", visible: true };
export const DIGITAL: Branche = { slug: "digital", nom: `${BRAND_SHORT} Digital`, role: "logiciels et IA", phrase: "Nos produits : des applications web pour les entreprises, les écoles et les communautés.", visible: true };
export const SERVICES: Branche = { slug: "services", nom: `${BRAND_SHORT} Services`, role: "conseil et prestations", phrase: "Diagnostic, site vitrine, automatisation et suivi.", visible: false };
export const SCIENCE: Branche = { slug: "science", nom: `${BRAND_SHORT} Science`, role: "recherche et vulgarisation", phrase: "Laboratoire et chercheurs, vulgarisation scientifique.", visible: false };
export const VENTURES: Branche = { slug: "ventures", nom: `${BRAND_SHORT} Ventures`, role: "nouveaux projets", phrase: "Étudier les nouveaux projets du groupe.", visible: true };

// Les branches du groupe, dans l'ordre de la charte.
export const TOUTES_LES_BRANCHES: Branche[] = [DIGITAL, SERVICES, SCIENCE, VENTURES];

// Celles qui sont affichées sur le site (visible: true).
export const BRANCHES: Branche[] = TOUTES_LES_BRANCHES.filter((branche) => branche.visible);

export const SOCLE = "Trois applications web sur un même socle, avec un assistant d'intelligence artificielle intégré.";

export const PRESTATIONS = [
  { titre: "Diagnostic", texte: "Analyser les besoins numériques d'une structure." },
  { titre: "Site vitrine", texte: "Être trouvé et contacté en ligne." },
  { titre: "Automatisation", texte: "Arrêter de refaire le même travail." },
  { titre: "Suivi", texte: "Maintenance et assistance dans la durée." },
];
export const PRESTATIONS_PUBLIC = "Au service des personnes, des entreprises et des organisations.";

export const SCIENCE_TEXTE = "Laboratoire et chercheurs, vulgarisation scientifique.";

export const VENTURES_MISSION = "Étudier les nouveaux projets et les futures participations du groupe.";
export const AMBITION =
  "L'intelligence artificielle est au cœur de notre ambition. Après le BTP, l'école et le partage du savoir, notre socle s'étendra à d'autres secteurs.";
