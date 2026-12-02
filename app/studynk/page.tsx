import { Bloc, BlocCaptures, Liste, OuvertureProduit } from "@/components/PageProduit";
import { STUDYNK } from "@/config/produits";
import { STUDYNK_RESEAUX, STUDYNK_URL } from "@/config/site";
import { Reseaux } from "@/components/Reseaux";
import { balises } from "@/lib/meta";

const PRESENTATION = `${STUDYNK.nom} est une plateforme sociale d'apprentissage et de partage, qui met en relation des personnes réunies par des centres d'intérêt communs.`;

export const metadata = balises({
  titre: STUDYNK.nom,
  description: PRESENTATION,
  chemin: `/${STUDYNK.slug}/`,
});

/* Le bouton n'existe que lorsque STUDYNK_URL est renseignée dans config/site.ts. */
const Rejoindre = () =>
  STUDYNK_URL ? (
    <a href={STUDYNK_URL} className="bouton bouton-plein">
      Rejoindre {STUDYNK.nom}
    </a>
  ) : null;

export default function PageStudynk() {
  return (
    <>
      <OuvertureProduit produit={STUDYNK} texte={PRESENTATION} action={STUDYNK_URL ? <Rejoindre /> : null} />

      <div className="page pb-16 pt-4 sm:pb-20">
        <Bloc titre="Fonctions">
          <Liste elements={["Profils", "Contenus", "Groupes", "Partage"]} />
        </Bloc>

        {Object.values(STUDYNK_RESEAUX).some((adresse) => adresse.trim()) && (
          <Bloc titre={`Suivre ${STUDYNK.nom}`}>
            <Reseaux reseaux={STUDYNK_RESEAUX} avecContact={false} nom={STUDYNK.nom} />
          </Bloc>
        )}

        <BlocCaptures produit={STUDYNK} />

        {STUDYNK_URL && (
          <div className="border-t border-filet pt-10">
            <Rejoindre />
          </div>
        )}
      </div>
    </>
  );
}
