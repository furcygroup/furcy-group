import { BandeauFinal } from "@/components/BandeauFinal";
import { Bande } from "@/components/Bande";
import { CartesBranches } from "@/components/Cartes";
import { GrilleMembres } from "@/components/Equipe";
import { Lien } from "@/components/Lien";
import { LigneProduit } from "@/components/LigneProduit";
import { SurTitre, Titre } from "@/components/Titre";
import { rubriquesRemplies } from "@/config/equipe";
import { PRESENTATION } from "@/config/groupe";
import { PRODUITS } from "@/config/produits";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";
import { lienContact } from "@/lib/site";

export const metadata = balises({ description: `${PRESENTATION.accroche} ${PRESENTATION.metier}`, chemin: "/" });

export default function Accueil() {
  const premiere = rubriquesRemplies()[0];

  return (
    <>
      {/* Ouverture */}
      <section className="relative border-b border-filet bg-white">
        <Bande />
        <div className="entree page py-16 sm:py-24">
          <SurTitre>{BRAND_NAME}</SurTitre>
          <h1 className="mt-3 max-w-4xl text-4xl font-bold leading-[1.1] text-bleu sm:text-5xl lg:text-6xl">
            {PRESENTATION.accroche}
            <span aria-hidden="true" className="mt-6 block h-1 w-24 rounded-full bg-bleu-vif" />
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl">{PRESENTATION.metier}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#produits" className="bouton bouton-plein">
              Nos produits
            </a>
            <a href="#equipe" className="bouton bouton-contour">
              Notre équipe
            </a>
          </div>
        </div>
      </section>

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
          <p className="mt-6 max-w-2xl text-lg">{BRAND_NAME} réunit trois activités.</p>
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
