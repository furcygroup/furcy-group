import { Cartes } from "@/components/Cartes";
import { EnTetePage } from "@/components/EnTetePage";
import { Lien } from "@/components/Lien";
import { Titre } from "@/components/Titre";
import { PRESTATIONS, PRESTATIONS_PUBLIC, SERVICES } from "@/config/groupe";
import { notFound } from "next/navigation";
import { balises } from "@/lib/meta";
import { lienContact } from "@/lib/site";

export const metadata = balises({
  titre: SERVICES.nom,
  description: `${SERVICES.nom} : diagnostic, site vitrine, automatisation et suivi. ${PRESTATIONS_PUBLIC}`,
  chemin: `/${SERVICES.slug}/`,
});

const Demande = () => (
  <Lien href={lienContact(SERVICES.slug)} className="bouton bouton-plein">
    Demander une prestation
  </Lien>
);

export default function Services() {
  // Branche masquée dans config/groupe.ts : la page renvoie « page introuvable ».
  if (!SERVICES.visible) notFound();
  return (
    <>
      <EnTetePage titre={`${SERVICES.nom}, le conseil et les prestations`} action={<Demande />}>
        <p>{PRESTATIONS_PUBLIC}</p>
      </EnTetePage>

      <section aria-labelledby="prestations">
        <div className="page py-16 sm:py-20">
          <Titre id="prestations">Nos prestations</Titre>
          <div className="mt-10">
            <Cartes elements={PRESTATIONS} colonnes={4} />
          </div>
          <div className="mt-10">
            <Demande />
          </div>
        </div>
      </section>
    </>
  );
}
