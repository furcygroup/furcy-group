import { imageVersionnee, lireImage } from "@/lib/images";

export type Fonctionnalite = {
  titre: string;
  accent: string;
  texte: string;
  image: string; // téléphones sur fond transparent, sous public/
  alt: string;
  sombre?: boolean;
};

const FOND_SOMBRE = "#13285a";
const FOND_CLAIR = "#ffffff";

/* Les grandes fonctions d'un produit, en bandes pleine largeur : le texte à gauche, les vrais écrans à droite. */
export function Fonctionnalites({
  elements,
  couleurs = { titre: "#1d2b44", accent: "#315da8", texte: "#4b5b75" },
}: {
  elements: Fonctionnalite[];
  couleurs?: { titre: string; accent: string; texte: string };
}) {
  return (
    <div>
      {elements.map((element) => {
        const dimensions = lireImage(element.image);
        if (!dimensions) return null;
        return (
          <section key={element.image} style={{ background: element.sombre ? FOND_SOMBRE : FOND_CLAIR }} className="overflow-hidden border-t border-filet first:border-t-0">
            <div className="page grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[5fr_6fr] lg:gap-6 lg:py-24">
              <div>
                <h2
                  className="text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl"
                  style={{ color: element.sombre ? "#ffffff" : couleurs.titre }}
                >
                  {element.titre}{" "}
                  <span className="block" style={{ color: element.sombre ? "#8fb4ff" : couleurs.accent }}>{element.accent}</span>
                </h2>
                <p className="mt-6 max-w-lg text-lg sm:text-xl" style={{ color: element.sombre ? "rgba(255,255,255,.8)" : couleurs.texte }}>
                  {element.texte}
                </p>
              </div>
              <img
                src={imageVersionnee(element.image)}
                alt={element.alt}
                width={dimensions.largeur}
                height={dimensions.hauteur}
                loading="lazy"
                className="mx-auto w-full max-w-2xl"
              />
            </div>
          </section>
        );
      })}
    </div>
  );
}
