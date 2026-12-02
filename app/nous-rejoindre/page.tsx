import { Lien } from "@/components/Lien";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";
import { lienContact } from "@/lib/site";

const INVITATION = `${BRAND_NAME} est ouverte aux talents et aux partenaires qui veulent construire avec nous.`;

export const metadata = balises({ titre: "Nous rejoindre", description: INVITATION, chemin: "/nous-rejoindre/" });

export default function NousRejoindre() {
  return (
    <section className="bg-fond-doux">
      <div className="page py-16 sm:py-24">
        <h1 className="text-4xl font-bold leading-tight text-bleu sm:text-5xl">Nous rejoindre</h1>
        <p className="mt-6 max-w-2xl text-lg sm:text-xl">{INVITATION}</p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Lien href={lienContact("partenariat")} className="bouton bouton-plein">
            Proposer une collaboration
          </Lien>
          <Lien href={lienContact("rejoindre")} className="bouton bouton-contour">
            Rejoindre l'équipe
          </Lien>
        </div>
      </div>
    </section>
  );
}
