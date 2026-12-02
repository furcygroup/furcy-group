import { BandeauFinal } from "@/components/BandeauFinal";
import { CartesBranches } from "@/components/Cartes";
import { EnTetePage } from "@/components/EnTetePage";
import { MissionVision } from "@/components/MissionVision";
import { Titre } from "@/components/Titre";
import { AMBITION, PRESENTATION } from "@/config/groupe";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";

const SOCIETE =
  "Ingénieurs, informaticiens, économistes et juristes, nous construisons des outils adaptés aux réalités du pays. Chaque produit part d'un problème réel, observé sur le terrain.";

export const metadata = balises({
  titre: "Le groupe",
  description: `${BRAND_NAME}. ${PRESENTATION.accroche}`,
  chemin: "/le-groupe/",
});

export default function LeGroupe() {
  return (
    <>
      <EnTetePage surTitre={BRAND_NAME} titre="Le groupe">
        <p>{PRESENTATION.accroche}</p>
        <p>{SOCIETE}</p>
      </EnTetePage>

      <section>
        <div className="page py-16 sm:py-20">
          <MissionVision />
        </div>
      </section>

      <section aria-labelledby="activites">
        <div className="page border-t border-filet py-16 sm:py-20">
          <Titre id="activites">Notre organisation</Titre>
          <div className="mt-10">
            <CartesBranches />
          </div>
        </div>
      </section>

      <section aria-labelledby="ambition">
        <div className="page border-t border-filet py-16 sm:py-20">
          <Titre id="ambition">Notre ambition</Titre>
          <p className="mt-6 max-w-3xl text-lg">{AMBITION}</p>
        </div>
      </section>

      <BandeauFinal />
    </>
  );
}
