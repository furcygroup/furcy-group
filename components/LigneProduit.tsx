import type { Produit } from "@/config/produits";
import { Carrousel } from "./Carrousel";
import { Composition, aUneComposition, visuels } from "./Composition";
import { IconeProduit } from "./IconeProduit";
import { Lien } from "./Lien";
import { PanneauProduit } from "./PanneauProduit";

const Fleche = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/*
 * Un produit : nom, phrase et liens sur une ligne, puis ses images de présentation
 * sur toute la largeur de la page, pour qu'elles soient grandes et lisibles.
 * Toute la ligne mène à la page du produit.
 */
export function LigneProduit({ produit }: { produit: Produit }) {
  const images = visuels(produit.slug, produit.nom);
  return (
    <li className="ligne-produit group relative cursor-pointer border-t border-filet py-12 sm:py-16 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-bleu-vif">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between md:gap-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4">
            <IconeProduit slug={produit.slug} logo={produit.logo} />
            <h3 className="text-2xl font-bold text-bleu sm:text-3xl">
              <Lien href={`/${produit.slug}/`} className="after:absolute after:inset-0 focus-visible:outline-none transition-colors group-hover:text-bleu-vif">
                {produit.nom}
              </Lien>
            </h3>
          </div>
          <p className="mt-4 text-lg">{produit.phrase}.</p>
          {produit.statut && <p className="mt-2 text-sm font-medium text-sarcelle-fonce">{produit.statut}</p>}
        </div>
        <div className="flex shrink-0 flex-wrap items-center gap-x-6 gap-y-2">
          {produit.url && (
            <a href={produit.url} className="relative z-10 inline-flex min-h-11 items-center gap-1.5 font-bold text-bleu transition-colors hover:text-bleu-vif" rel="noopener">
              Ouvrir {produit.nom} <Fleche />
            </a>
          )}
          <span aria-hidden="true" className="inline-flex min-h-11 items-center gap-1.5 font-bold text-bleu-vif">
            Découvrir <span className="transition-transform group-hover:translate-x-1">→</span>
          </span>
        </div>
      </div>
      <div className="mt-8 sm:mt-10">
        {images.length > 0 ? (
          <Carrousel images={images} className="composition-ligne-carrousel" />
        ) : aUneComposition(produit.slug) ? (
          <Composition slug={produit.slug} nom={produit.nom} className="composition-ligne mx-auto max-w-3xl" />
        ) : (
          <PanneauProduit produit={produit} titre={false} className="mx-auto max-w-3xl" />
        )}
      </div>
    </li>
  );
}
