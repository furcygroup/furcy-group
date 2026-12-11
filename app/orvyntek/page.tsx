import { AppelProduit } from "@/components/AppelProduit";
import { Bloc, Liste, OuvertureProduit } from "@/components/PageProduit";
import { Fonctionnalites, type Fonctionnalite } from "@/components/Fonctionnalites";
import { ORVYNTEK } from "@/config/produits";
import { ORVYNTEK_RESEAUX } from "@/config/site";
import { Reseaux } from "@/components/Reseaux";
import { balises } from "@/lib/meta";

const FONCTIONS: Fonctionnalite[] = [
  {
    titre: "Tous vos projets.",
    accent: "Un seul tableau de bord.",
    texte: "Projets, équipes, documents au même endroit.",
    image: "/visuels/fonctions/orvyntek-1.webp",
    alt: "Écrans d'ORVYNTEK : le tableau de bord sur ordinateur et sur téléphone",
  },
  {
    titre: "Chaque projet,",
    accent: "en un coup d’œil.",
    texte: "Budget, avancement, marge.",
    image: "/visuels/fonctions/orvyntek-2.webp",
    alt: "Écrans d'ORVYNTEK : la fiche d'un projet sur ordinateur et sur téléphone",
  },
  {
    titre: "Devis, budgets, factures.",
    accent: "Chaque chiffre à jour.",
    texte: "Du devis au paiement.",
    image: "/visuels/fonctions/orvyntek-3.webp",
    alt: "Écrans d'ORVYNTEK : les budgets sur ordinateur et sur téléphone",
  },
  {
    titre: "Votre matériel.",
    accent: "Toujours sous contrôle.",
    texte: "Engins, véhicules, visites à prévoir.",
    image: "/visuels/fonctions/orvyntek-4.webp",
    alt: "Écrans d'ORVYNTEK : la liste des équipements et les projets sur téléphone",
  },
];

export const metadata = balises({
  titre: ORVYNTEK.nom,
  description: `${ORVYNTEK.nom} : ${ORVYNTEK.phrase.toLowerCase()}.`,
  chemin: `/${ORVYNTEK.slug}/`,
});

export default function PageOrvyntek() {
  return (
    <>
      <OuvertureProduit produit={ORVYNTEK} sansVisuel />

      <Fonctionnalites elements={FONCTIONS} couleurs={{ titre: "#0c1033", accent: "#1d62fe", texte: "#4b5570" }} />

      <div className="page pb-16 pt-4 sm:pb-20">
        <Bloc titre="Pour qui">
          <p>Les entreprises de construction et les bureaux d'études.</p>
        </Bloc>

        <Bloc titre="Le problème">
          <p>Les chantiers sont suivis sur Word, Excel et WhatsApp.</p>
          <p className="mt-3">Personne ne sait ce qu'un chantier a coûté, facturé et encaissé.</p>
        </Bloc>

        <Bloc titre="Fonctions">
          <Liste
            elements={[
              "Chantiers",
              "Clients et fournisseurs",
              "Devis par lots",
              "Factures et paiements",
              "Dépenses",
              "Documents",
              "Équipe",
            ]}
          />
        </Bloc>

        <Bloc titre="Point fort">
          <p className="border-l-4 border-bleu-vif pl-5 text-xl font-medium">
            Le devis accepté devient la facture, suivie jusqu'à l'encaissement.
          </p>
        </Bloc>

        {Object.values(ORVYNTEK_RESEAUX).some((adresse) => adresse.trim()) && (
          <Bloc titre={`Suivre ${ORVYNTEK.nom}`}>
            <Reseaux reseaux={ORVYNTEK_RESEAUX} avecContact={false} nom={ORVYNTEK.nom} />
          </Bloc>
        )}
      </div>

      <AppelProduit produit={ORVYNTEK} />
    </>
  );
}
