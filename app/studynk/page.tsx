import { Bloc, BlocCaptures, Liste, OuvertureProduit } from "@/components/PageProduit";
import { STUDYNK } from "@/config/produits";
import { STUDYNK_RESEAUX } from "@/config/site";
import { Reseaux } from "@/components/Reseaux";
import { Fonctionnalites, type Fonctionnalite } from "@/components/Fonctionnalites";
import { balises } from "@/lib/meta";

const PRESENTATION = `${STUDYNK.nom} est une plateforme sociale qui met en relation des personnes réunies par des centres d'intérêt communs.`;

const FONCTIONS: Fonctionnalite[] = [
  {
    titre: "Vendez votre talent.",
    accent: "Collaborez sur vos projets.",
    texte: "Avec Featured, chacun présente ses cours, ses projets et ses missions, et trouve avec qui les réaliser.",
    image: "/visuels/fonctions/studynk-3.webp",
    alt: "Écrans de StudyNK : une page projet et un profil avec l'onglet Featured",
  },
  {
    titre: "Tout ce qui vous intéresse.",
    accent: "Dans un seul fil.",
    texte: "Posts, ressources, événements et directs des personnes et des sujets que vous suivez.",
    image: "/visuels/fonctions/studynk-4.webp",
    alt: "Écrans de StudyNK : le fil d'accueil",
  },
  {
    titre: "Passez en direct.",
    accent: "En vidéo ou en voix.",
    texte: "Cours, débats, révisions : chacun peut regarder, commenter et prendre la parole.",
    image: "/visuels/fonctions/studynk-5.webp",
    alt: "Écrans de StudyNK : un direct en vidéo et un direct en voix",
  },
  {
    titre: "Bourses, stages, emplois.",
    accent: "Saisissez les opportunités.",
    texte: "Des offres publiées par des comptes reconnus, avec un rappel avant la date limite.",
    image: "/visuels/fonctions/studynk-6.webp",
    alt: "Écrans de StudyNK : la liste des opportunités et le détail d'une bourse",
  },
];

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

        <Fonctionnalites elements={FONCTIONS} />

        <Bloc titre="Fonctions">
          <Liste elements={["Profils", "Contenus", "Groupes", "Partage", "Directs en vidéo ou en voix", "Appels privés et de groupe", "Opportunités : bourses, stages, emplois", "Featured : cours, projets et réussites"]} />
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
