import { Lien } from "@/components/Lien";
import { Bloc, BlocCaptures, Liste, OuvertureProduit } from "@/components/PageProduit";
import { BIZ_ALL } from "@/config/produits";
import { balises } from "@/lib/meta";
import { lienContact } from "@/lib/site";

export const metadata = balises({
  titre: BIZ_ALL.nom,
  description: `${BIZ_ALL.nom} : ${BIZ_ALL.phrase.toLowerCase()}.`,
  chemin: `/${BIZ_ALL.slug}/`,
});

const Demonstration = () => (
  <Lien href={lienContact(BIZ_ALL.slug)} className="bouton bouton-plein">
    Demander une démonstration
  </Lien>
);

export default function PageBizAll() {
  return (
    <>
      <OuvertureProduit produit={BIZ_ALL} action={<Demonstration />} />

      <div className="page pb-16 pt-4 sm:pb-20">
        <Bloc titre="Quatre espaces">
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

        <BlocCaptures produit={BIZ_ALL} />

        <div className="border-t border-filet pt-10">
          <Demonstration />
        </div>
      </div>
    </>
  );
}
