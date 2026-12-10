import { Bloc, BlocCaptures, Liste, OuvertureProduit } from "@/components/PageProduit";
import { STUDYNK } from "@/config/produits";
import { STUDYNK_RESEAUX } from "@/config/site";
import { Reseaux } from "@/components/Reseaux";
import { balises } from "@/lib/meta";

const PRESENTATION = `${STUDYNK.nom} est une plateforme sociale qui met en relation des personnes réunies par des centres d'intérêt communs.`;

export const metadata = balises({
  titre: STUDYNK.nom,
  description: PRESENTATION,
  chemin: `/${STUDYNK.slug}/`,
});

export default function PageStudynk() {
  return (
    <>
      <OuvertureProduit produit={STUDYNK} texte={PRESENTATION} />

      <div className="page pb-16 pt-4 sm:pb-20">
        <Bloc titre="Pour qui">
          <p>Pour tout le monde, partout : étudiants, professionnels, passionnés.</p>
          <p className="mt-3">Chacun y trouve les personnes et les contenus qui l'intéressent.</p>
        </Bloc>

        <Bloc titre="Fonctions">
          <Liste elements={["Profils", "Contenus", "Groupes", "Partage", "Directs en vidéo ou en voix", "Appels privés et de groupe", "Opportunités : bourses, stages, emplois", "Featured : cours, projets et réussites"]} />
        </Bloc>

        <Bloc titre="Featured : vendre son talent, collaborer">
          <p>Chacun y présente ce qu'il sait faire : ses événements, ses cours, ses projets, ses réussites, ses publications.</p>
          <p className="mt-3">On y vend son talent, on y trouve des personnes pour rejoindre un projet, et on collabore, d'où que l'on soit.</p>
        </Bloc>

        {Object.values(STUDYNK_RESEAUX).some((adresse) => adresse.trim()) && (
          <Bloc titre={`Suivre ${STUDYNK.nom}`}>
            <Reseaux reseaux={STUDYNK_RESEAUX} avecContact={false} nom={STUDYNK.nom} />
          </Bloc>
        )}

        <BlocCaptures produit={STUDYNK} />
      </div>
    </>
  );
}
