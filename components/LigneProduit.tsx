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

/* Un produit sur une ligne : nom, phrase, liens ; ses vrais écrans mis en scène à côté. */
export function LigneProduit({ produit }: { produit: Produit }) {
  return (
    <li className="ligne-produit group relative grid cursor-pointer items-center gap-6 rounded-lg border-t border-filet py-10 md:grid-cols-2 md:gap-12 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-bleu-vif">
      <div>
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
        {produit.url && (
          <a href={produit.url} className="relative z-10 mt-4 inline-flex min-h-11 items-center gap-1.5 font-bold text-bleu transition-colors hover:text-bleu-vif" rel="noopener">
            Ouvrir {produit.nom} <Fleche />
          </a>
        )}
      </div>
      {visuels(produit.slug, produit.nom).length > 0 ? (
        <Carrousel images={visuels(produit.slug, produit.nom)} className="composition-ligne-carrousel" />
      ) : aUneComposition(produit.slug) ? (
        <Composition slug={produit.slug} nom={produit.nom} className="composition-ligne" />
      ) : (
        <PanneauProduit produit={produit} titre={false} />
      )}
    </li>
  );
}
