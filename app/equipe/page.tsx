import { EnTetePage } from "@/components/EnTetePage";
import { GrilleMembres } from "@/components/Equipe";
import { Lien } from "@/components/Lien";
import { Titre } from "@/components/Titre";
import { rubriquesRemplies } from "@/config/equipe";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";
import { lienContact } from "@/lib/site";

const INVITATION = `${BRAND_NAME} est ouverte aux talents et aux partenaires qui veulent construire avec nous.`;

export const metadata = balises({ titre: "Équipe", description: INVITATION, chemin: "/equipe/" });

export default function Equipe() {
  return (
    <>
      <EnTetePage titre="Équipe">
        <p>Les personnes qui imaginent, construisent et font grandir nos produits.</p>
      </EnTetePage>

      {rubriquesRemplies().map((rubrique, index) => (
        <section key={rubrique.titre} aria-labelledby={`rubrique-${index}`}>
          <div className={`page py-14 sm:py-16 ${index > 0 ? "border-t border-filet" : ""}`}>
            <Titre id={`rubrique-${index}`}>{rubrique.titre}</Titre>
            <div className="mt-10">
              <GrilleMembres membres={rubrique.membres} />
            </div>
          </div>
        </section>
      ))}

      <section aria-labelledby="rejoindre" className="bg-fond-doux">
        <div className="page py-16 sm:py-20">
          <Titre id="rejoindre">Nous rejoindre</Titre>
          <p className="mt-6 max-w-2xl text-lg">{INVITATION}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Lien href={lienContact("rejoindre")} className="bouton bouton-plein">
              Rejoindre l'équipe
            </Lien>
            <Lien href={lienContact("partenariat")} className="bouton bouton-contour">
              Proposer une collaboration
            </Lien>
          </div>
        </div>
      </section>
    </>
  );
}
