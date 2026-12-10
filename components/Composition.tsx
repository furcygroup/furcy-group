import fs from "node:fs";
import path from "node:path";
import { imageVersionnee, lireImage } from "@/lib/images";

/*
 * Visuel d'un produit, en grand sur un fond clair :
 * - son image de présentation, public/visuels/<produit>.webp (ordinateur et téléphone avec des
 *   données de démonstration, sans photo ni vrai nom), montrée telle quelle ;
 * - sinon ses vrais écrans de téléphone (public/ecrans-mobile/), mis en scène.
 * Rien si les fichiers manquent.
 */

// Variante « telephone » : public/visuels/<produit>-telephone.webp (image carrée, sur téléphone).
export const visuel = (slug: string, variante?: "telephone") => {
  const chemin = `/visuels/${slug}${variante ? `-${variante}` : ""}.webp`;
  const dimensions = lireImage(chemin);
  return dimensions ? { chemin, ...dimensions } : undefined;
};

/*
 * Toutes les images de présentation d'un produit, pour son carrousel : public/visuels/<produit>.webp
 * d'abord, puis public/visuels/<produit>-<n'importe quoi>.webp par ordre alphabétique
 * (ex. orvyntek-2.webp, orvyntek-telephone.webp). Format conseillé : 2000 x 1125 (16:9).
 */
export const visuels = (slug: string, nom: string) => {
  const dossier = path.join(process.cwd(), "public", "visuels");
  if (!fs.existsSync(dossier)) return [];
  return fs
    .readdirSync(dossier)
    .filter((f) => f === `${slug}.webp` || (f.startsWith(`${slug}-`) && f.endsWith(".webp")))
    .sort((a, b) => (a === `${slug}.webp` ? -1 : b === `${slug}.webp` ? 1 : a.localeCompare(b)))
    .flatMap((f, rang) => {
      const chemin = `/visuels/${f}`;
      const dimensions = lireImage(chemin);
      return dimensions ? [{ src: imageVersionnee(chemin), alt: `Présentation de ${nom} (${rang + 1})`, ...dimensions }] : [];
    });
};

type Piece = { chemin: string; legende: string; place: string; telephone?: boolean; flotte?: boolean };

const SCENES: Record<string, Piece[]> = {
  studynk: [
    { chemin: "/ecrans-mobile/studynk-fil.webp", legende: "le fil", place: "left-[14%] top-[7%] w-[34%]", telephone: true },
    { chemin: "/ecrans-mobile/studynk-evenement.webp", legende: "page d'un événement", place: "right-[14%] top-[15%] w-[34%]", telephone: true, flotte: true },
  ],
};

export const aUneComposition = (slug: string) =>
  Boolean(visuel(slug)) || ((SCENES[slug] ?? []).length > 0 && SCENES[slug].every((piece) => lireImage(piece.chemin)));

export function Composition({
  slug,
  nom,
  remplir = false,
  className = "",
}: {
  slug: string;
  nom: string;
  /* Remplir un cadre de format fixe (vitrine de l'accueil) ; sinon l'image garde son format. */
  remplir?: boolean;
  className?: string;
}) {
  if (!aUneComposition(slug)) return null;
  const presentation = visuel(slug);
  if (presentation && !remplir) {
    return (
      <img
        src={imageVersionnee(presentation.chemin)}
        alt={`Présentation de ${nom}`}
        width={presentation.largeur}
        height={presentation.hauteur}
        loading="lazy"
        decoding="async"
        className={`composition block h-auto w-full rounded-3xl ring-1 ring-filet ${className}`}
      />
    );
  }
  if (presentation) {
    // Dans le cadre de la vitrine, l'image carrée (sur téléphone) passe avant l'image large.
    const image = visuel(slug, "telephone") ?? presentation;
    const large = image.largeur / image.hauteur >= 1.25;
    return (
      <div
        className={`composition relative isolate aspect-[5/4] overflow-hidden rounded-3xl bg-[linear-gradient(160deg,#e6eeff_0%,#f4f8fc_45%,#f6fafd_70%,#eaf1fe_100%)] ring-1 ring-filet ${className}`}
      >
        {/* Fond : la même image, floue, pour que le cadre prenne ses couleurs (claire ou sombre). */}
        <img
          src={imageVersionnee(image.chemin)}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full scale-125 object-cover blur-2xl"
        />
        <img
          src={imageVersionnee(image.chemin)}
          alt={`Présentation de ${nom}`}
          width={image.largeur}
          height={image.hauteur}
          loading="lazy"
          decoding="async"
          className={
            large
              ? "visuel-produit absolute left-[-1%] top-1/2 block w-[102%] max-w-none -translate-y-1/2"
              : "visuel-produit-haut absolute left-1/2 top-0 block h-full w-auto max-w-none -translate-x-1/2"
          }
        />
      </div>
    );
  }
  return (
    <div
      className={`composition relative isolate aspect-[5/4] overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#ffffff_0%,#e9f5fb_55%,#d7ebf7_100%)] ring-1 ring-filet ${className}`}
    >
      <span aria-hidden="true" className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-sarcelle/15 blur-3xl" />
      <span aria-hidden="true" className="absolute -bottom-20 -left-10 -z-10 h-72 w-72 rounded-full bg-bleu-vif/10 blur-3xl" />
      {SCENES[slug].map((piece, rang) => {
        const image = lireImage(piece.chemin)!;
        return (
          <div key={piece.chemin} className={`absolute ${piece.place}`} style={{ zIndex: rang + 1 }}>
            <div className={piece.flotte ? "composition-flotte" : undefined}>
              <img
                src={imageVersionnee(piece.chemin)}
                alt={`${nom} : ${piece.legende}`}
                width={image.largeur}
                height={image.hauteur}
                loading="lazy"
                decoding="async"
                className={
                  piece.telephone
                    ? "block w-full rounded-[1.6rem] border-[6px] border-[#0d1424] bg-white shadow-[0_30px_50px_-20px_rgba(13,20,36,0.55)]"
                    : "block w-full rounded-2xl bg-white shadow-[0_24px_50px_-18px_rgba(23,53,93,0.35)] ring-1 ring-[#e3e9f1]"
                }
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
