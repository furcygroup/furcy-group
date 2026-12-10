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
          <Liste elements={["Profils", "Contenus", "Groupes", "Partage", "Appels privés et de groupe, en voix ou en vidéo", "Featured : un espace dédié aux professionnels"]} />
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
