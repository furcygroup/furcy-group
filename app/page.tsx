import { BandeauFinal } from "@/components/BandeauFinal";
import { CarteActualite } from "@/components/CarteActualite";
import { actualites } from "@/lib/actualites";
import { Rubans } from "@/components/Rubans";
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
import { lienContact } from "@/lib/site";

export const metadata = balises({ description: `${PRESENTATION.accroche} ${PRESENTATION.metier}`, chemin: "/" });

const NOMBRES = ["", "une", "deux", "trois", "quatre", "cinq", "six"];

export default function Accueil() {
  const premiere = rubriquesRemplies()[0];
  const dernieres = actualites().slice(0, 3);

  return (
    <>
      {/* Ouverture : bandeau bleu et rubans du logo */}
      <section className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#152c8c_0%,var(--color-bleu)_55%,#2647d6_100%)] text-white">
        <Rubans className="absolute inset-y-0 right-0 -z-10 h-full w-full opacity-30 md:w-3/5 md:opacity-100" />
        <div className="entree page py-20 sm:py-28 lg:py-32">
          <p className="text-sm font-bold uppercase tracking-wide text-fond-doux">{BRAND_NAME}</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold leading-[1.1] sm:text-5xl lg:text-6xl">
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
      </section>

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
            Ingénieurs, informaticiens, économistes et juristes, nous construisons des outils adaptés aux réalités du
            pays.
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
            <Lien href={lienContact("rejoindre")} className="bouton bouton-contour">
              Nous rejoindre
            </Lien>
          </div>
        </div>
      </section>

      <BandeauFinal />
    </>
  );
}
