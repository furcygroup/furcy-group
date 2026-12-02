import { BRAND_NAME, LOGO } from "@/config/site";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

/* Symbole du groupe suivi du nom, écrit en texte pour suivre config/site.ts. */
export function Marque({ chargementDiffere = false }: { chargementDiffere?: boolean }) {
  const logo = lireImage(LOGO);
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
      {BRAND_NAME}
    </span>
  );
}
