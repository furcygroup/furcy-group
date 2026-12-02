import fs from "node:fs";
import path from "node:path";
import { marked } from "marked";

/*
 * Actualités : un fichier Markdown par article dans content/actualites/.
 * L'en-tête (entre deux lignes « --- ») donne titre, date, résumé et image facultative.
 */

export type Actualite = {
  slug: string;
  titre: string;
  date: string; // AAAA-MM-JJ
  resume: string;
  image: string;
  html: string;
};

const DOSSIER = path.join(process.cwd(), "content", "actualites");

const lireEnTete = (texte: string) => {
  const correspondance = texte.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!correspondance) return { champs: {} as Record<string, string>, corps: texte };
  const champs: Record<string, string> = {};
  correspondance[1].split(/\r?\n/).forEach((ligne) => {
    const separateur = ligne.indexOf(":");
    if (separateur > 0) champs[ligne.slice(0, separateur).trim()] = ligne.slice(separateur + 1).trim();
  });
  return { champs, corps: correspondance[2] };
};

/* Tous les articles publiés, du plus récent au plus ancien. */
export const actualites = (): Actualite[] => {
  if (!fs.existsSync(DOSSIER)) return [];
  return fs
    .readdirSync(DOSSIER)
    .filter((nom) => nom.endsWith(".md") && nom !== "LISEZMOI.md")
    .map((nom) => {
      const { champs, corps } = lireEnTete(fs.readFileSync(path.join(DOSSIER, nom), "utf8"));
      return {
        slug: nom.replace(/\.md$/, ""),
        titre: champs.titre ?? "",
        date: champs.date ?? "",
        resume: champs.resume ?? "",
        image: champs.image ?? "",
        html: marked.parse(corps, { async: false }) as string,
      };
    })
    .filter((article) => article.titre && /^\d{4}-\d{2}-\d{2}$/.test(article.date))
    .sort((a, b) => b.date.localeCompare(a.date));
};

export const dateLisible = (date: string) =>
  new Date(`${date}T12:00:00Z`).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
