import fs from "node:fs";
import path from "node:path";
import { DOCUMENTS } from "@/config/documents";

/* Documents dont le fichier existe, avec leur poids pour l'afficher à côté du lien. */
export const documentsPresents = () =>
  DOCUMENTS.flatMap((document) => {
    const complet = path.join(process.cwd(), "public", "documents", document.fichier);
    if (!fs.existsSync(complet)) return [];
    const ko = fs.statSync(complet).size / 1024;
    const poids = ko < 1024 ? `${Math.max(1, Math.round(ko))} Ko` : `${(ko / 1024).toFixed(1).replace(".", ",")} Mo`;
    return [{ ...document, poids }];
  });
