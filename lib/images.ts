import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import { fichier } from "@/lib/site";

/*
 * Lecture des images de public/ au moment de la construction du site :
 * savoir si le fichier existe, et connaître ses dimensions pour réserver
 * sa place à l'écran avant qu'il soit chargé.
 */

export type Dimensions = { largeur: number; hauteur: number };

const dimensionsPng = (octets: Buffer): Dimensions | null =>
  octets.toString("latin1", 1, 4) === "PNG"
    ? { largeur: octets.readUInt32BE(16), hauteur: octets.readUInt32BE(20) }
    : null;

const dimensionsWebp = (octets: Buffer): Dimensions | null => {
  if (octets.toString("latin1", 0, 4) !== "RIFF" || octets.toString("latin1", 8, 12) !== "WEBP") return null;
  const format = octets.toString("latin1", 12, 16);
  if (format === "VP8X") {
    return { largeur: octets.readUIntLE(24, 3) + 1, hauteur: octets.readUIntLE(27, 3) + 1 };
  }
  if (format === "VP8 ") {
    return { largeur: octets.readUInt16LE(26) & 0x3fff, hauteur: octets.readUInt16LE(28) & 0x3fff };
  }
  if (format === "VP8L") {
    const bits = octets.readUInt32LE(21);
    return { largeur: (bits & 0x3fff) + 1, hauteur: ((bits >> 14) & 0x3fff) + 1 };
  }
  return null;
};

/* Renvoie les dimensions d'une image de public/, ou null si le fichier manque. */
export const lireImage = (chemin: string): Dimensions | null => {
  const complet = path.join(process.cwd(), "public", chemin);
  if (!fs.existsSync(complet)) return null;
  const octets = fs.readFileSync(complet);
  return dimensionsPng(octets) ?? dimensionsWebp(octets) ?? { largeur: 1200, hauteur: 750 };
};

/*
 * Adresse d'une image de public/ suivie d'une empreinte de son contenu :
 * quand l'image change, l'adresse change, et le navigateur ne garde pas l'ancienne.
 */
export const imageVersionnee = (chemin: string) => {
  const complet = path.join(process.cwd(), "public", chemin);
  if (!fs.existsSync(complet)) return fichier(chemin);
  const empreinte = createHash("md5").update(fs.readFileSync(complet)).digest("hex").slice(0, 8);
  return `${fichier(chemin)}?v=${empreinte}`;
};
