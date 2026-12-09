import { BRAND_NAME, BRAND_SHORT, LOGO } from "@/config/site";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

/*
 * Symbole du groupe suivi du nom, écrit en texte pour suivre config/site.ts.
 * Comme sur le logo : le nom court en bleu marine, la suite (« Group ») en bleu moyen.
 */
export function Marque({ chargementDiffere = false }: { chargementDiffere?: boolean }) {
  const logo = lireImage(LOGO);
  const suite = BRAND_SHORT && BRAND_NAME.startsWith(BRAND_SHORT) ? BRAND_NAME.slice(BRAND_SHORT.length) : "";
  return (
    <span className="flex items-center gap-2.5 text-lg font-bold leading-none text-bleu">
      {logo && (
        <img
          src={fichier(LOGO)}
          alt=""
          width={logo.largeur}
          height={logo.hauteur}
          loading={chargementDiffere ? "lazy" : undefined}
          className="h-9 w-9"
        />
      )}
      {suite ? (
        <span>
          {BRAND_SHORT}
          <span className="font-semibold text-bleu-vif">{suite}</span>
        </span>
      ) : (
        BRAND_NAME
      )}
    </span>
  );
}
