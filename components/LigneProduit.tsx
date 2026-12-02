import type { Produit } from "@/config/produits";
import { Capture } from "./Capture";
import { IconeProduit } from "./IconeProduit";
import { Lien } from "./Lien";

const Fleche = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/* Un produit sur une ligne : nom, phrase, liens ; capture à droite si elle existe. */
export function LigneProduit({ produit }: { produit: Produit }) {
  return (
    <li className="ligne-produit grid items-center gap-6 border-t border-filet py-10 md:grid-cols-2 md:gap-12">
      <div>
        <div className="flex items-center gap-4">
          <IconeProduit slug={produit.slug} />
          <h3 className="text-2xl font-bold text-bleu sm:text-3xl">{produit.nom}</h3>
        </div>
        <p className="mt-4 text-lg">{produit.phrase}.</p>
        {produit.statut && <p className="mt-2 text-sm font-medium text-sarcelle-fonce">{produit.statut}</p>}
        <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2">
          <Lien href={`/${produit.slug}/`} className="lien inline-flex min-h-11 items-center">
            Découvrir<span className="sr-only"> {produit.nom}</span>
          </Lien>
          {produit.url && (
            <a href={produit.url} className="lien inline-flex min-h-11 items-center gap-1.5" rel="noopener">
              Ouvrir {produit.nom} <Fleche />
            </a>
          )}
        </div>
      </div>
      {produit.captures[0] && (
        <div className="empty:hidden">
          <Capture capture={produit.captures[0]} produit={produit.nom} vignette />
        </div>
      )}
    </li>
  );
}
