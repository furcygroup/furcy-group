import type { ReactNode } from "react";
import { DIGITAL } from "@/config/groupe";
import type { Produit } from "@/config/produits";
import { ApercuPlateforme } from "./ApercuPlateforme";
import { Bande } from "./Bande";
import { Lien } from "./Lien";
import { Capture, capturesPresentes } from "./Capture";
import { Carrousel } from "./Carrousel";
import { visuel, visuels } from "./Composition";
import { fichier } from "@/lib/site";
import { Titre } from "./Titre";

/* Ouverture d'une page produit : nom, phrase, puis l'interface de la plateforme qui mène à son site. */
export function OuvertureProduit({
  produit,
  texte,
  sansVisuel = false,
}: {
  produit: Produit;
  texte?: string;
  sansVisuel?: boolean;
}) {
  return (
    <section className="relative overflow-hidden border-b border-filet bg-white">
      <Bande />
      <div className="entree page py-14 sm:py-20">
        <p className="text-sm font-bold uppercase tracking-wide">
          <Lien
            href={`/${DIGITAL.slug}/`}
            className="text-sarcelle-fonce underline-offset-4 hover:underline"
          >
            {DIGITAL.nom}
          </Lien>
        </p>
        <h1 className="mt-2 text-4xl font-bold leading-tight text-bleu sm:text-5xl">
          {produit.nom}
          <span
            aria-hidden="true"
            className="mt-5 block h-1 w-20 rounded-full bg-bleu-vif"
          />
        </h1>
        <p className="mt-4 max-w-2xl text-xl font-medium sm:text-2xl">
          {produit.phrase}
        </p>
        {texte && <p className="mt-5 max-w-2xl text-lg">{texte}</p>}
        {produit.statut && (
          <p className="mt-5 inline-flex items-center gap-2 font-medium text-sarcelle-fonce">
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-sarcelle"
            />
            {produit.statut}
          </p>
        )}
        {produit.url && (
          <p className="mt-8">
            <a
              href={produit.url}
              rel="noopener"
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-bleu px-6 font-bold text-white transition-colors hover:bg-bleu-vif"
            >
              Ouvrir {produit.nom} <span aria-hidden="true">↗</span>
            </a>
          </p>
        )}
        {!sansVisuel && (
          <div className="mt-12 empty:hidden sm:mt-16">
            {visuels(produit.slug, produit.nom).length > 0 ? (
              // Images de présentation du produit, qui passent seules ; sinon ses écrans dans un ordinateur.
              <Carrousel
                images={visuels(produit.slug, produit.nom)}
               
              />
            ) : (
              <ApercuPlateforme produit={produit} />
            )}
          </div>
        )}
      </div>
    </section>
  );
}

/* Bloc d'une page produit : titre à gauche, contenu à droite sur grand écran. */
export function Bloc({
  titre,
  children,
}: {
  titre: string;
  children: ReactNode;
}) {
  return (
    <section className="grid gap-6 border-t border-filet py-10 first:border-t-0 sm:py-12 lg:grid-cols-[1fr_2fr] lg:gap-12">
      <Titre>{titre}</Titre>
      <div className="text-lg">{children}</div>
    </section>
  );
}

/* Liste courte, sur deux colonnes dès la tablette. */
export function Liste({ elements }: { elements: string[] }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {elements.map((element) => (
        <li
          key={element}
          className="flex items-baseline gap-3 border-b border-filet py-3"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 shrink-0 -translate-y-0.5 rounded-sm bg-sarcelle"
          />
          {element}
        </li>
      ))}
    </ul>
  );
}

/* Captures du produit. Le bloc entier disparaît tant qu'aucun fichier n'est fourni. */
export function BlocCaptures({ produit }: { produit: Produit }) {
  // Avec une image de présentation en haut de page, les vrais écrans défilent ici.
  if (
    visuel(produit.slug) &&
    (produit.ecrans?.length || produit.ecransMobile?.length)
  ) {
    return (
      <section className="border-t border-filet py-10 sm:py-14">
        <Titre>En images</Titre>
        <div className="mt-10">
          <ApercuPlateforme produit={produit} />
        </div>
      </section>
    );
  }
  const captures = capturesPresentes(produit.captures);
  if (captures.length === 0) return null;

  return (
    <section className="border-t border-filet py-10 sm:py-12">
      <h2 className="sr-only">Captures</h2>
      <div className="grid gap-10">
        {captures.map((capture) => (
          <Capture
            key={capture.fichier}
            capture={capture}
            produit={produit.nom}
            avecLegende
          />
        ))}
      </div>
    </section>
  );
}
