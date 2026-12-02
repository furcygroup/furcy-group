import { BandeauFinal } from "@/components/BandeauFinal";
import { CarteProduit, Cartes, Chiffres } from "@/components/Cartes";
import { Lien } from "@/components/Lien";
import { Organigramme } from "@/components/Organigramme";
import { Bande } from "@/components/Bande";
import { SurTitre, Titre } from "@/components/Titre";
import {
  CHIFFRES,
  DIGITAL,
  PRESENTATION,
  PRESTATIONS,
  PRESTATIONS_PUBLIC,
  SERVICES,
  SOCLE,
  VENTURES,
  VENTURES_MISSION,
} from "@/config/groupe";
import { PRODUITS } from "@/config/produits";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";

export const metadata = balises({ description: `${PRESENTATION.accroche} ${PRESENTATION.metier}`, chemin: "/" });

/* Titre de section avec le nom de la branche en sur-titre et un lien vers sa page. */
function TeteBranche({ id, nom, titre, lien }: { id: string; nom: string; titre: string; lien: string }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <SurTitre>{nom}</SurTitre>
        <Titre id={id}>{titre}</Titre>
      </div>
      <Lien href={lien} className="lien inline-flex min-h-11 items-center">
        Voir {nom}
      </Lien>
    </div>
  );
}

export default function Accueil() {
  return (
    <>
      {/* Ouverture : le groupe */}
      <section className="relative bg-white">
        <Bande />
        <div className="page py-16 sm:py-24">
          <SurTitre>{BRAND_NAME}</SurTitre>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[1.1] text-bleu sm:text-5xl lg:text-6xl">
            {PRESENTATION.accroche}
            <span aria-hidden="true" className="mt-6 block h-1 w-24 rounded-full bg-bleu-vif" />
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl">{PRESENTATION.metier}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Lien href="/le-groupe/" className="bouton bouton-plein">
              Découvrir le groupe
            </Lien>
            <a href="#branches" className="bouton bouton-contour">
              Nos quatre branches
            </a>
          </div>
        </div>
      </section>

      {/* Chiffres */}
      <section aria-label="Le groupe en chiffres" className="border-y border-filet bg-fond-doux">
        <div className="page py-10 sm:py-12">
          <Chiffres chiffres={CHIFFRES} />
        </div>
      </section>

      {/* Les quatre branches */}
      <section aria-labelledby="branches">
        <div className="page py-16 sm:py-20">
          <SurTitre>L'organisation</SurTitre>
          <Titre id="branches">Les quatre branches</Titre>
          <div className="mt-10">
            <Organigramme />
          </div>
        </div>
      </section>

      {/* Digital */}
      <section aria-labelledby="digital" className="bg-fond-doux">
        <div className="page py-16 sm:py-20">
          <TeteBranche id="digital" nom={DIGITAL.nom} titre="Les logiciels et l'IA" lien={`/${DIGITAL.slug}/`} />
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {PRODUITS.map((produit) => (
              <CarteProduit key={produit.slug} produit={produit} />
            ))}
          </ul>
          <p className="mt-8 text-texte-secondaire">{SOCLE}</p>
        </div>
      </section>

      {/* Services */}
      <section aria-labelledby="services">
        <div className="page py-16 sm:py-20">
          <TeteBranche
            id="services"
            nom={SERVICES.nom}
            titre="Le conseil et les prestations"
            lien={`/${SERVICES.slug}/`}
          />
          <div className="mt-10">
            <Cartes elements={PRESTATIONS} colonnes={4} />
          </div>
          <p className="mt-8 text-texte-secondaire">{PRESTATIONS_PUBLIC}</p>
        </div>
      </section>

      {/* Ventures */}
      <section aria-labelledby="ventures" className="border-t border-filet">
        <div className="page py-16 sm:py-20">
          <TeteBranche id="ventures" nom={VENTURES.nom} titre="Les nouveaux projets" lien={`/${VENTURES.slug}/`} />
          <p className="mt-8 max-w-3xl text-lg">{VENTURES_MISSION}</p>
        </div>
      </section>

      <BandeauFinal />
    </>
  );
}
