import { BandeauFinal } from "@/components/BandeauFinal";
import { Bande } from "@/components/Bande";
import { CarteProduit, CartesBranches, Cartes } from "@/components/Cartes";
import { Lien } from "@/components/Lien";
import { SurTitre, Titre } from "@/components/Titre";
import { DIGITAL, PRESENTATION, PRESTATIONS, SERVICES, SOCLE } from "@/config/groupe";
import { PRODUITS } from "@/config/produits";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";

export const metadata = balises({ description: `${PRESENTATION.accroche} ${PRESENTATION.metier}`, chemin: "/" });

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
      <section className="relative border-b border-filet bg-white">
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
            <a href="#produits" className="bouton bouton-contour">
              Voir nos produits
            </a>
          </div>
        </div>
      </section>

      <section aria-labelledby="branches">
        <div className="page py-16 sm:py-20">
          <Titre id="branches">Nos activités</Titre>
          <div className="mt-10">
            <CartesBranches />
          </div>
        </div>
      </section>

      <section aria-labelledby="produits" className="bg-fond-doux">
        <div className="page py-16 sm:py-20">
          <TeteBranche id="produits" nom={DIGITAL.nom} titre="Nos produits" lien={`/${DIGITAL.slug}/`} />
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {PRODUITS.map((produit) => (
              <CarteProduit key={produit.slug} produit={produit} />
            ))}
          </ul>
          <p className="mt-8 text-texte-secondaire">{SOCLE}</p>
        </div>
      </section>

      <section aria-labelledby="prestations">
        <div className="page py-16 sm:py-20">
          <TeteBranche id="prestations" nom={SERVICES.nom} titre="Nos prestations" lien={`/${SERVICES.slug}/`} />
          <div className="mt-10">
            <Cartes elements={PRESTATIONS} colonnes={4} />
          </div>
        </div>
      </section>

      <BandeauFinal />
    </>
  );
}
