import { BandeauFinal } from "@/components/BandeauFinal";
import { MissionVision } from "@/components/MissionVision";
import { Titre } from "@/components/Titre";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";

const SOCIETE = `${BRAND_NAME} est une société technologique haïtienne. Ingénieurs, informaticiens, économistes et juristes, nous construisons des outils adaptés aux réalités du pays.`;

export const metadata = balises({ titre: "La société", description: SOCIETE, chemin: "/la-societe/" });

export default function LaSociete() {
  return (
    <>
      <section className="bg-fond-doux">
        <div className="page py-14 sm:py-20">
          <h1 className="text-4xl font-bold leading-tight text-bleu sm:text-5xl">La société</h1>
          <p className="mt-6 max-w-3xl text-lg sm:text-xl">{SOCIETE}</p>
          <p className="mt-4 max-w-3xl text-lg sm:text-xl">
            Chaque produit part d'un problème réel, observé sur le terrain.
          </p>
        </div>
      </section>

      <section>
        <div className="page py-16 sm:py-20">
          <MissionVision />
        </div>
      </section>

      <section aria-labelledby="ambition">
        <div className="page border-t border-filet py-16 sm:py-20">
          <Titre id="ambition">Notre ambition</Titre>
          <p className="mt-6 max-w-3xl text-lg sm:text-xl">
            L'intelligence artificielle est au cœur de notre ambition. Après le BTP, l'école et les étudiants, notre
            socle s'étendra à d'autres secteurs.
          </p>
        </div>
      </section>

      <BandeauFinal />
    </>
  );
}
