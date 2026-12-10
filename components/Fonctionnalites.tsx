import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

export type Fonctionnalite = {
  titre: string;
  accent: string;
  texte: string;
  image: string; // chemin sous public/, par exemple /visuels/fonctions/studynk-3.webp
  alt: string;
};

/* Les grandes fonctions d'un produit : la phrase en texte, les vrais écrans en image, en alternance. */
export function Fonctionnalites({ elements }: { elements: Fonctionnalite[] }) {
  return (
    <div className="divide-y divide-filet border-t border-filet">
      {elements.map((element, rang) => {
        const dimensions = lireImage(element.image);
        if (!dimensions) return null;
        return (
          <section key={element.image} className="grid items-center gap-8 py-12 sm:py-16 lg:grid-cols-2 lg:gap-16">
            <div className={rang % 2 ? "lg:order-2" : undefined}>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-tight text-bleu sm:text-5xl">
                {element.titre} <span className="block text-bleu-vif">{element.accent}</span>
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-texte-secondaire sm:text-xl">{element.texte}</p>
            </div>
            <img
              src={fichier(element.image)}
              alt={element.alt}
              width={dimensions.largeur}
              height={dimensions.hauteur}
              loading="lazy"
              className="w-full rounded-3xl ring-1 ring-filet"
            />
          </section>
        );
      })}
    </div>
  );
}
