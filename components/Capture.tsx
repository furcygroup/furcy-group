import type { Capture as DonneesCapture } from "@/config/produits";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

/* Captures d'un produit dont le fichier existe réellement dans public/captures/. */
export const capturesPresentes = (captures: DonneesCapture[]) =>
  captures.flatMap((capture) => {
    const dimensions = lireImage(`/captures/${capture.fichier}`);
    return dimensions ? [{ ...capture, ...dimensions }] : [];
  });

/* Capture d'écran dans un cadre fin à coins arrondis. Rien n'est rendu si le fichier manque. */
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
    <figure>
      <img
        src={fichier(`/captures/${capture.fichier}`)}
        alt={`${produit} : ${capture.legende.toLowerCase()}`}
        width={dimensions.largeur}
        height={dimensions.hauteur}
        loading="lazy"
        decoding="async"
        style={vignette ? undefined : { maxWidth: dimensions.largeur }}
        className={`w-full rounded-lg border border-filet bg-white ${
          vignette ? "aspect-[16/10] object-cover object-top" : "h-auto"
        }`}
      />
      {avecLegende && <figcaption className="mt-2 text-sm text-texte-secondaire">{capture.legende}</figcaption>}
    </figure>
  );
}
