import { PRODUITS } from "@/config/produits";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

/*
 * Vitrine de l'accueil : les interfaces des produits posées les unes sur les autres,
 * dans des fenêtres de navigateur qui flottent doucement, et le téléphone devant.
 * Immobile si le visiteur a demandé de réduire les animations. Rien sans image.
 */
const PLACES = [
  "left-0 top-0 w-[70%] [--delai:0s] [--inclinaison:-3deg]",
  "right-0 top-[16%] w-[64%] [--delai:-2.5s] [--inclinaison:3deg]",
  "bottom-[2%] left-[10%] w-[72%] [--delai:-5s] [--inclinaison:-1.5deg]",
];

function Fenetre({ src, alt, largeur, hauteur }: { src: string; alt: string; largeur: number; hauteur: number }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/30 bg-white shadow-[0_30px_60px_-20px_rgba(6,16,34,0.65)]">
      <div aria-hidden="true" className="flex h-5 items-center gap-1 border-b border-filet bg-[#f6f8fb] px-2.5 sm:h-6">
        <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
        <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
        <span className="h-2 w-2 rounded-full bg-[#28c840]" />
      </div>
      <img src={src} alt={alt} width={largeur} height={hauteur} decoding="async" className="block aspect-[16/10] w-full object-cover object-top" />
    </div>
  );
}

export function Vitrine({ className = "" }: { className?: string }) {
  const fenetres = PRODUITS.flatMap((produit) => {
    if (!produit.apercu) return [];
    const chemin = `/captures/${produit.apercu}`;
    const image = lireImage(chemin);
    return image ? [{ src: fichier(chemin), alt: `${produit.nom} : interface`, ...image }] : [];
  }).slice(0, PLACES.length);

  const ecran = PRODUITS.flatMap((produit) => (produit.ecransMobile ?? []).map((e) => ({ produit, e })))[0];
  const cheminEcran = ecran && `/ecrans-mobile/${ecran.e.fichier}`;
  const imageEcran = cheminEcran ? lireImage(cheminEcran) : null;

  if (fenetres.length === 0) return null;

  return (
    <div className={`vitrine relative aspect-[6/5] ${className}`}>
      {fenetres.map((fenetre, rang) => (
        <div key={fenetre.src} className={`vitrine-element absolute ${PLACES[rang]}`} style={{ zIndex: rang + 1 }}>
          <div className="flottant">
            <Fenetre {...fenetre} />
          </div>
        </div>
      ))}
      {ecran && imageEcran && (
        <div className="vitrine-element absolute bottom-0 right-[2%] z-10 w-[23%] [--delai:-1.5s] [--inclinaison:4deg]">
          <div className="flottant rounded-[1.4rem] bg-[#0d1424] p-1.5 shadow-[0_30px_60px_-15px_rgba(6,16,34,0.75)]">
            <img
              src={fichier(cheminEcran)}
              alt={`${ecran.produit.nom} sur téléphone : ${ecran.e.legende.toLowerCase()}`}
              width={imageEcran.largeur}
              height={imageEcran.hauteur}
              decoding="async"
              className="block aspect-[780/1688] w-full rounded-[1.1rem] object-cover object-top"
            />
          </div>
        </div>
      )}
    </div>
  );
}
