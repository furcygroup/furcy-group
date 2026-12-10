import { BRANCHES } from "@/config/groupe";
import type { Produit } from "@/config/produits";
import { Capture } from "./Capture";
import { IconeProduit } from "./IconeProduit";
import { Lien } from "./Lien";

/* Grille de petites cartes : un titre, une ou deux lignes. */
export function Cartes({
  elements,
  colonnes = 3,
}: {
  elements: { titre: string; texte: string }[];
  colonnes?: 2 | 3 | 4;
}) {
  const grille = { 2: "md:grid-cols-2", 3: "md:grid-cols-3", 4: "sm:grid-cols-2 lg:grid-cols-4" }[colonnes];
  return (
    <ul className={`grid gap-4 ${grille}`}>
      {elements
        .filter((element) => element.texte)
        .map((element) => (
          <li key={element.titre} className="carte rounded-2xl border border-transparent bg-fond-doux p-6">
            <h3 className="text-lg font-bold text-bleu">{element.titre}</h3>
            <p className="mt-2">{element.texte}</p>
          </li>
        ))}
    </ul>
  );
}

/* Cartes des branches affichées : toute la carte est cliquable. */
export function CartesBranches() {
  return (
    <ul className={`grid gap-4 ${BRANCHES.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"}`}>
      {BRANCHES.map((branche) => (
        <li key={branche.slug} className="carte group relative flex cursor-pointer flex-col rounded-lg border border-transparent bg-fond-doux p-6 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-bleu-vif">
          <h3 className="text-lg font-bold text-bleu">
            <Lien href={`/${branche.slug}/`} className="after:absolute after:inset-0 focus-visible:outline-none transition-colors group-hover:text-bleu-vif">
              {branche.nom}
            </Lien>
          </h3>
          <p className="text-sm font-medium text-sarcelle-fonce">{branche.role}</p>
          <p className="mt-3">{branche.phrase}</p>
        </li>
      ))}
    </ul>
  );
}

/* Carte d'un produit : capture si elle existe, nom, phrase, statut. Toute la carte est cliquable. */
export function CarteProduit({ produit }: { produit: Produit }) {
  return (
    <li className="carte ligne-produit group relative flex cursor-pointer flex-col rounded-2xl border border-filet bg-white p-6 has-[a:focus-visible]:outline-3 has-[a:focus-visible]:outline-offset-4 has-[a:focus-visible]:outline-bleu-vif">
      {produit.captures[0] && (
        <div className="mb-6 empty:hidden">
          <Capture capture={produit.captures[0]} produit={produit.nom} vignette />
        </div>
      )}
      <div className="flex items-center gap-3">
        <IconeProduit slug={produit.slug} logo={produit.logo} taille="h-12 w-12" />
        <h3 className="text-xl font-bold text-bleu">
          <Lien href={`/${produit.slug}/`} className="after:absolute after:inset-0 focus-visible:outline-none transition-colors group-hover:text-bleu-vif">
            {produit.nom}
          </Lien>
        </h3>
      </div>
      <p className="mt-3">{produit.phrase}.</p>
      {produit.statut && <p className="mt-3 text-sm font-medium text-texte-secondaire">{produit.statut}</p>}
    </li>
  );
}
