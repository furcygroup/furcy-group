import { BandeauFinal } from "@/components/BandeauFinal";
import { Cartes } from "@/components/Cartes";
import { EnTetePage } from "@/components/EnTetePage";
import { VENTURES, AMBITION, VENTURES_MISSION } from "@/config/groupe";
import { balises } from "@/lib/meta";

export const metadata = balises({ titre: VENTURES.nom, description: VENTURES_MISSION, chemin: `/${VENTURES.slug}/` });

export default function Ventures() {
  return (
    <>
      <EnTetePage titre={`${VENTURES.nom}, les nouveaux projets`} />

      <section aria-label={VENTURES.nom}>
        <div className="page py-16 sm:py-20">
          <Cartes
            colonnes={2}
            elements={[
              { titre: "Sa mission", texte: VENTURES_MISSION },
              { titre: "Notre ambition", texte: AMBITION },
            ]}
          />
        </div>
      </section>

      <BandeauFinal />
    </>
  );
}
