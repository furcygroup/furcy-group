import { CarteActualite } from "@/components/CarteActualite";
import { actualites } from "@/lib/actualites";
import { Rubans } from "@/components/Rubans";
import { Defilement } from "@/components/Defilement";
import { Vitrine } from "@/components/Vitrine";
import { Composition, aUneComposition } from "@/components/Composition";
import { PanneauProduit } from "@/components/PanneauProduit";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";
import { CartesBranches } from "@/components/Cartes";
import { GrilleMembres } from "@/components/Equipe";
import { Lien } from "@/components/Lien";
import { LigneProduit } from "@/components/LigneProduit";
import { Titre } from "@/components/Titre";
import { rubriquesRemplies } from "@/config/equipe";
import { BRANCHES, PRESENTATION } from "@/config/groupe";
import { PRODUITS } from "@/config/produits";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";

export const metadata = balises({ description: `${PRESENTATION.accroche} ${PRESENTATION.metier}`, chemin: "/" });

const NOMBRES = ["", "une", "deux", "trois", "quatre", "cinq", "six"];

export default function Accueil() {
  const premiere = rubriquesRemplies()[0];
  const dernieres = actualites().slice(0, 3);
  // Vitrine de l'ouverture : les vrais écrans mis en scène d'abord, puis le panneau des autres produits.
  const ombre = "h-full w-full shadow-[0_40px_80px_-30px_rgba(4,12,28,0.8)]";
  const ecrans = [...PRODUITS].reverse()
    .sort((a, b) => Number(aUneComposition(b.slug)) - Number(aUneComposition(a.slug)))
    .map((produit) => ({
      nom: produit.nom,
      logo: produit.logo && lireImage(produit.logo) ? fichier(produit.logo) : undefined,
      contenu: aUneComposition(produit.slug) ? (
        <Composition slug={produit.slug} nom={produit.nom} remplir className={ombre} />
      ) : (
        <PanneauProduit produit={produit} className={ombre} />
      ),
    }));

  return (
    <>
      {/* Ouverture : bandeau bleu et rubans du logo */}
      <section className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#0f2442_0%,var(--color-bleu)_55%,#1d5a92_100%)] text-white">
        <span aria-hidden="true" className="absolute -left-40 -top-40 -z-10 h-[32rem] w-[32rem] rounded-full bg-sarcelle/20 blur-3xl" />
        <Rubans className="absolute inset-y-0 right-0 -z-10 h-full w-full opacity-30 md:w-3/5 md:opacity-60" />
        <div className="page grid items-center gap-14 py-20 sm:py-24 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:py-28">
          <div className="entree">
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.14em] text-fond-doux"><span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sarcelle" />{BRAND_NAME}</p>
            <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-[3.5rem]">
              {PRESENTATION.accroche}
              <span aria-hidden="true" className="mt-6 block h-1 w-24 rounded-full bg-sarcelle" />
            </h1>
            <p className="mt-6 max-w-xl text-lg text-white/90 sm:text-xl">{PRESENTATION.metier}</p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <a href="#produits" className="bouton bouton-clair">
                Nos produits
              </a>
              <a href="#equipe" className="bouton border-white text-white hover:bg-white hover:text-bleu">
                Notre équipe
              </a>
            </div>
          </div>
          <Vitrine ecrans={ecrans} className="mx-auto w-full max-w-xl lg:max-w-none" />
        </div>
      </section>
      <Defilement mots={PRESENTATION.bande} />

      {/* Actualités : les trois dernières, s'il y en a */}
      {dernieres.length > 0 && (
        <section aria-labelledby="actualites" className="border-b border-filet bg-fond-doux">
          <div className="page py-16 sm:py-20">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <Titre id="actualites">Actualités</Titre>
              <Lien href="/actualites/" className="lien inline-flex min-h-11 items-center">
                Toutes les actualités
              </Lien>
            </div>
            <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {dernieres.map((article) => (
                <CarteActualite key={article.slug} article={article} />
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Nos produits */}
      <section aria-labelledby="produits">
        <div className="page py-16 sm:py-20">
          <Titre id="produits">Nos produits</Titre>
          <ul className="mt-10 border-b border-filet">
            {PRODUITS.map((produit) => (
              <LigneProduit key={produit.slug} produit={produit} />
            ))}
          </ul>
        </div>
      </section>

      {/* Notre organisation */}
      <section aria-labelledby="organisation" className="bg-fond-doux">
        <div className="page py-16 sm:py-20">
          <Titre id="organisation">Notre organisation</Titre>
          <p className="mt-6 max-w-2xl text-lg">{BRAND_NAME} réunit {NOMBRES[BRANCHES.length] ?? BRANCHES.length} activités.</p>
          <div className="mt-10 [&_li]:bg-white">
            <CartesBranches />
          </div>
        </div>
      </section>

      {/* Notre équipe */}
      <section aria-labelledby="equipe">
        <div className="page py-16 sm:py-20">
          <Titre id="equipe">Notre équipe</Titre>
          <p className="mt-6 max-w-2xl text-lg">
            Nous construisons des outils simples, fiables et pensés pour chacun : les personnes comme les organisations.
          </p>
          {premiere && (
            <div className="mt-12">
              <h3 className="mb-8 text-xl font-bold">{premiere.titre}</h3>
              <GrilleMembres membres={premiere.membres} />
            </div>
          )}
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Lien href="/equipe/" className="bouton bouton-contour">
              Toute l'équipe
            </Lien>
          </div>
        </div>
      </section>
    </>
  );
}
