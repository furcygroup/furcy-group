import { notFound } from "next/navigation";
import { BandeauFinal } from "@/components/BandeauFinal";
import { EnTetePage } from "@/components/EnTetePage";
import { SCIENCE, SCIENCE_TEXTE } from "@/config/groupe";
import { balises } from "@/lib/meta";

export const metadata = balises({ titre: SCIENCE.nom, description: SCIENCE_TEXTE, chemin: `/${SCIENCE.slug}/` });

// TODO : compléter le contenu de la page avant de rendre la branche visible (config/groupe.ts).
export default function Science() {
  // Branche masquée dans config/groupe.ts : la page renvoie « page introuvable ».
  if (!SCIENCE.visible) notFound();
  return (
    <>
      <EnTetePage titre={`${SCIENCE.nom}, ${SCIENCE.role}`}>
        <p>{SCIENCE_TEXTE}</p>
      </EnTetePage>
      <BandeauFinal />
    </>
  );
}
