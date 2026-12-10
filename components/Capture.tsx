import type { Capture as DonneesCapture } from "@/config/produits";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

/* Captures d'un produit dont le fichier existe réellement dans public/captures/. */
export const capturesPresentes = (captures: DonneesCapture[]) =>
  captures.flatMap((capture) => {
    const dimensions = lireImage(`/captures/${capture.fichier}`);
    return dimensions ? [{ ...capture, ...dimensions }] : [];
  });

/* Capture d'écran dans une fenêtre de navigateur, avec une ombre douce. Rien n'est rendu si le fichier manque. */
export function Capture({
  capture,
  produit,
  avecLegende = false,
  vignette = false,
}: {
  capture: DonneesCapture;
  produit: string;
  avecLegende?: boolean;
  /* Vignette : même format pour toutes les cartes, quelle que soit la capture. */
  vignette?: boolean;
}) {
  const dimensions = lireImage(`/captures/${capture.fichier}`);
  if (!dimensions) return null;

  return (
    <figure className="fenetre">
      <div aria-hidden="true" className="flex h-7 items-center gap-1.5 border-b border-filet bg-[#f6f8fb] px-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      <img
        src={fichier(`/captures/${capture.fichier}`)}
        alt={`${produit} : ${capture.legende.toLowerCase()}`}
        width={dimensions.largeur}
        height={dimensions.hauteur}
        loading="lazy"
        decoding="async"
        style={vignette ? undefined : { maxWidth: dimensions.largeur }}
        className={`block w-full bg-white ${
          vignette ? "aspect-[16/10] object-cover object-top" : "h-auto"
        }`}
      />
      {avecLegende && <figcaption className="px-3 py-2 text-sm text-texte-secondaire">{capture.legende}</figcaption>}
    </figure>
  );
}
