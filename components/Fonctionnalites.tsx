import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

export type Fonctionnalite = {
  titre: string;
  accent: string;
  texte: string;
  image: string; // téléphones sur fond transparent, sous public/
  alt: string;
  sombre?: boolean;
};

const FOND_SOMBRE =
  "radial-gradient(900px 700px at 80% 30%, rgba(79,134,224,.45) 0%, rgba(79,134,224,0) 65%), linear-gradient(155deg, #0e1a33 0%, #142a55 55%, #1b3b78 100%)";
const FOND_CLAIR =
  "radial-gradient(1000px 800px at 20% 10%, #ffffff 0%, rgba(255,255,255,0) 60%), linear-gradient(160deg, #edf2f9 0%, #dfe8f6 60%, #cfdcf2 100%)";

/* Les grandes fonctions d'un produit, en bandes pleine largeur : le texte à gauche, les vrais écrans à droite. */
export function Fonctionnalites({ elements }: { elements: Fonctionnalite[] }) {
  return (
    <div>
      {elements.map((element) => {
        const dimensions = lireImage(element.image);
        if (!dimensions) return null;
        return (
          <section key={element.image} style={{ background: element.sombre ? FOND_SOMBRE : FOND_CLAIR }} className="overflow-hidden">
            <div className="page grid items-center gap-10 py-16 sm:py-20 lg:grid-cols-[5fr_6fr] lg:gap-6 lg:py-24">
              <div>
                <h2
                  className={`text-4xl font-extrabold leading-[1.03] tracking-tight sm:text-5xl lg:text-6xl ${element.sombre ? "text-white" : "text-[#1d2b44]"}`}
                >
                  {element.titre}{" "}
                  <span className={`block ${element.sombre ? "text-[#8fb4ff]" : "text-[#315da8]"}`}>{element.accent}</span>
                </h2>
                <p className={`mt-6 max-w-lg text-lg sm:text-xl ${element.sombre ? "text-white/80" : "text-[#4b5b75]"}`}>
                  {element.texte}
                </p>
              </div>
              <img
                src={fichier(element.image)}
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
