import { AppelProduit } from "@/components/AppelProduit";
import { Bloc, Liste, OuvertureProduit } from "@/components/PageProduit";
import { Fonctionnalites, type Fonctionnalite } from "@/components/Fonctionnalites";
import { Reseaux } from "@/components/Reseaux";
import { BIZ_ALL_RESEAUX } from "@/config/site";
import { BIZ_ALL } from "@/config/produits";
import { balises } from "@/lib/meta";

const FONCTIONS: Fonctionnalite[] = [
  {
    titre: "Votre emploi du temps.",
    accent: "Publié en un clic.",
    texte: "Cours, salles, enseignants.",
    image: "/visuels/fonctions/biz-all-1.webp",
    alt: "Écrans de BIZ-ALL : l'emploi du temps d'une classe sur ordinateur et sur téléphone",
  },
  {
    titre: "L'appel,",
    accent: "en un geste.",
    texte: "Présent, absent, en retard.",
    image: "/visuels/fonctions/biz-all-2.webp",
    alt: "Écrans de BIZ-ALL : l'appel d'une classe sur ordinateur et sur téléphone",
  },
  {
    titre: "Les notes,",
    accent: "publiées aux familles.",
    texte: "Chaque parent voit celles de son enfant.",
    image: "/visuels/fonctions/biz-all-3.webp",
    alt: "Écrans de BIZ-ALL : le carnet de notes sur ordinateur et sur téléphone",
  },
  {
    titre: "Messages et annonces.",
    accent: "Tout le monde informé.",
    texte: "Familles, enseignants, direction.",
    image: "/visuels/fonctions/biz-all-4.webp",
    alt: "Écrans de BIZ-ALL : une conversation avec un parent sur ordinateur et sur téléphone",
  },
  {
    titre: "Le bulletin,",
    accent: "prêt en un clic.",
    texte: "Notes et appréciations par matière, publiées aux familles.",
    image: "/visuels/fonctions/biz-all-6.webp",
    alt: "Écrans de BIZ-ALL : le bulletin d'une élève, matière par matière",
  },
  {
    titre: "Le studio des professeurs.",
    accent: "Vos examens, prêts à imprimer.",
    texte: "Sujet, barème, mise en page.",
    image: "/visuels/fonctions/biz-all-7.webp",
    alt: "Écrans de BIZ-ALL : un contrôle de mathématiques en cours d'écriture dans le studio",
  },
  {
    titre: "Salles et matériel.",
    accent: "Réservés sans conflit.",
    texte: "Le créneau est vérifié avant de réserver.",
    image: "/visuels/fonctions/biz-all-5.webp",
    alt: "Écrans de BIZ-ALL : la réservation d'une salle et de tablettes",
  },
  {
    titre: "Les frais de scolarité.",
    accent: "Suivis au centime.",
    texte: "Factures, paiements, retards.",
    image: "/visuels/fonctions/biz-all-8.webp",
    alt: "Écrans de BIZ-ALL : les finances de l'école sur ordinateur et sur téléphone",
  },
];

export const metadata = balises({
  titre: BIZ_ALL.nom,
  description: `${BIZ_ALL.nom} : ${BIZ_ALL.phrase.toLowerCase()}.`,
  chemin: `/${BIZ_ALL.slug}/`,
});

export default function PageBizAll() {
  return (
    <>
      <OuvertureProduit produit={BIZ_ALL} sansVisuel />

      <Fonctionnalites elements={FONCTIONS} couleurs={{ titre: "#0c1033", accent: "#315b74", texte: "#4b5570" }} />

      <div className="page pb-16 pt-4 sm:pb-20">
        <Bloc titre="Pour qui">
          <p>Les écoles, de la direction aux parents.</p>
        </Bloc>

        <Bloc titre="Quatre espaces dans une école">
          <Liste elements={["Direction", "Professeurs", "Élèves", "Parents"]} />
        </Bloc>

        <Bloc titre="Le problème">
          <p>Notes, présences et frais sont tenus sur papier.</p>
          <p className="mt-3">Les parents sont informés trop tard.</p>
        </Bloc>

        <Bloc titre="Fonctions">
          <Liste
            elements={[
              "Classe et devoirs",
              "Notes et bulletins",
              "Messages",
              "Documents officiels",
              "Frais et reçus numérotés",
            ]}
          />
        </Bloc>

        <Bloc titre="Modèle">
          <p>La base est gratuite. Les modules sont payants :</p>
          <div className="mt-3">
            <Liste elements={["Assistant IA", "Site de l'école", "Emploi du temps", "Comptabilité"]} />
          </div>
        </Bloc>

        {Object.values(BIZ_ALL_RESEAUX).some((adresse) => adresse.trim()) && (
          <Bloc titre={`Suivre ${BIZ_ALL.nom}`}>
            <Reseaux reseaux={BIZ_ALL_RESEAUX} avecContact={false} nom={BIZ_ALL.nom} />
          </Bloc>
        )}
      </div>

      <AppelProduit produit={BIZ_ALL} />
    </>
  );
}
