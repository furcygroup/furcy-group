import { BandeauFinal } from "@/components/BandeauFinal";
import { Cartes } from "@/components/Cartes";
import { EnTetePage } from "@/components/EnTetePage";
import { MissionVision } from "@/components/MissionVision";
import { Organigramme } from "@/components/Organigramme";
import { Titre } from "@/components/Titre";
import { MERE, PRESENTATION, SOCIETE_MERE } from "@/config/groupe";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";

export const metadata = balises({
  titre: "Le groupe",
  description: `${BRAND_NAME}, ${MERE.role}. ${PRESENTATION.accroche}`,
  chemin: "/le-groupe/",
});

export default function LeGroupe() {
  return (
    <>
      <EnTetePage surTitre="Branche 1" titre={`${BRAND_NAME}, ${MERE.role}`}>
        <p>{PRESENTATION.accroche}</p>
        <p>{PRESENTATION.metier}</p>
      </EnTetePage>

      <section aria-labelledby="role">
        <div className="page py-16 sm:py-20">
          <Titre id="role">Son rôle</Titre>
          <div className="mt-10">
            <Cartes elements={SOCIETE_MERE} />
          </div>
        </div>
      </section>

      <section aria-labelledby="organisation">
        <div className="page border-t border-filet py-16 sm:py-20">
          <Titre id="organisation">L'organisation</Titre>
          <div className="mt-10">
            <Organigramme />
          </div>
        </div>
      </section>

      <section>
        <div className="page border-t border-filet py-16 sm:py-20">
          <MissionVision />
        </div>
      </section>

      <BandeauFinal />
    </>
  );
}
