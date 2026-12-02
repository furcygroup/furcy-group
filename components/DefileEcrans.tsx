import type { Produit } from "@/config/produits";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";
import { Titre } from "./Titre";

/*
 * Écrans de l'application, dans des cadres de téléphone, qui défilent lentement à l'horizontale.
 * La rangée est doublée pour boucler sans à-coup ; la copie est cachée aux lecteurs d'écran.
 * Le défilement s'arrête au survol, et n'a pas lieu si le visiteur réduit les animations :
 * la rangée se fait alors glisser au doigt.
 */
export function DefileEcrans({ produit }: { produit: Produit }) {
  const ecrans = (produit.ecrans ?? []).flatMap((ecran) => {
    const dimensions = lireImage(`/ecrans/${ecran.fichier}`);
    return dimensions ? [{ ...ecran, ...dimensions }] : [];
  });
  if (ecrans.length === 0) return null;

  const serie = (copie: boolean) =>
    ecrans.map((ecran) => (
      <li key={`${copie ? "c-" : ""}${ecran.fichier}`} aria-hidden={copie || undefined} className="w-56 shrink-0 sm:w-64">
        <div className="rounded-[2.25rem] border-[7px] border-texte bg-texte shadow-[0_30px_60px_-30px_rgba(31,63,191,0.55)]">
          <img
            src={fichier(`/ecrans/${ecran.fichier}`)}
            alt={copie ? "" : `${produit.nom} : ${ecran.legende.toLowerCase()}`}
            width={ecran.largeur}
            height={ecran.hauteur}
            decoding="async"
            className="block h-auto w-full rounded-[1.75rem] bg-white"
          />
        </div>
        <p className="mt-4 text-center font-medium">{ecran.legende}</p>
      </li>
    ));

  return (
    <section aria-labelledby="ecrans" className="overflow-hidden bg-fond-doux py-16 sm:py-20">
      <div className="page">
        <Titre id="ecrans">L'application</Titre>
      </div>
      <div className="defile-cadre mt-12 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        <ul className="defile flex w-max gap-8 px-5 sm:gap-10 sm:px-8">
          {serie(false)}
          {serie(true)}
        </ul>
      </div>
    </section>
  );
}
