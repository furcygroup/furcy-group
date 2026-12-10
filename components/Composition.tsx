import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

/*
 * Mise en scène des vrais écrans d'un produit (ses écrans de téléphone, public/ecrans-mobile/),
 * en grand, sur un fond clair. Aucune image retouchée ni inventée. Rien si les fichiers manquent.
 */

type Piece = { chemin: string; legende: string; place: string; telephone?: boolean; fenetre?: boolean; flotte?: boolean };

const SCENES: Record<string, Piece[]> = {
  "biz-all": [
    { chemin: "/captures/biz-all-interface.webp", legende: "accueil d'un professeur", place: "left-[6%] top-[15%] w-[88%]", fenetre: true, flotte: true },
  ],
  studynk: [
    { chemin: "/ecrans-mobile/studynk-fil.webp", legende: "le fil", place: "left-[14%] top-[7%] w-[34%]", telephone: true },
    { chemin: "/ecrans-mobile/studynk-evenement.webp", legende: "page d'un événement", place: "right-[14%] top-[15%] w-[34%]", telephone: true, flotte: true },
  ],
};

export const aUneComposition = (slug: string) =>
  (SCENES[slug] ?? []).length > 0 && SCENES[slug].every((piece) => lireImage(piece.chemin));

export function Composition({ slug, nom, className = "" }: { slug: string; nom: string; className?: string }) {
  if (!aUneComposition(slug)) return null;
  return (
    <div
      className={`composition relative isolate aspect-[5/4] overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#ffffff_0%,#e9f5fb_55%,#d7ebf7_100%)] ring-1 ring-filet ${className}`}
    >
      <span aria-hidden="true" className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-sarcelle/15 blur-3xl" />
      <span aria-hidden="true" className="absolute -bottom-20 -left-10 -z-10 h-72 w-72 rounded-full bg-bleu-vif/10 blur-3xl" />
      {SCENES[slug].map((piece, rang) => {
        const dimensions = lireImage(piece.chemin)!;
        const image = (
          <img
            src={fichier(piece.chemin)}
            alt={`${nom} : ${piece.legende}`}
            width={dimensions.largeur}
            height={dimensions.hauteur}
            loading="lazy"
            decoding="async"
            className={
              piece.fenetre
                ? "block w-full"
                : piece.telephone
                ? "block w-full rounded-[1.6rem] border-[6px] border-[#0d1424] bg-white shadow-[0_30px_50px_-20px_rgba(13,20,36,0.55)]"
                : "block w-full rounded-2xl bg-white shadow-[0_24px_50px_-18px_rgba(23,53,93,0.35)] ring-1 ring-[#e3e9f1]"
            }
          />
        );
        return (
          <div key={piece.chemin} className={`absolute ${piece.place}`} style={{ zIndex: rang + 1 }}>
            <div className={piece.flotte ? "composition-flotte" : undefined}>
              {piece.fenetre ? (
                <div className="overflow-hidden rounded-xl bg-white shadow-[0_30px_60px_-20px_rgba(23,53,93,0.45)] ring-1 ring-[#e3e9f1]">
                  <div aria-hidden="true" className="flex h-6 items-center gap-1.5 border-b border-filet bg-[#f6f8fb] px-3">
                    <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                    <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                    <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                  </div>
                  {image}
                </div>
              ) : (
                image
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
