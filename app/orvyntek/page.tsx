import { Lien } from "@/components/Lien";
import { Bloc, BlocCaptures, Liste, OuvertureProduit } from "@/components/PageProduit";
import { ORVYNTEK } from "@/config/produits";
import { balises } from "@/lib/meta";
import { lienContact } from "@/lib/site";

export const metadata = balises({
  titre: ORVYNTEK.nom,
  description: `${ORVYNTEK.nom} : ${ORVYNTEK.phrase.toLowerCase()}.`,
  chemin: `/${ORVYNTEK.slug}/`,
});

const Demonstration = () => (
  <div className="flex flex-col gap-3 sm:flex-row">
    <Lien href={lienContact(ORVYNTEK.slug)} className="bouton bouton-plein">
      Demander une démonstration
    </Lien>
    {ORVYNTEK.url && (
      <a href={ORVYNTEK.url} className="bouton bouton-contour" rel="noopener">
        Ouvrir {ORVYNTEK.nom}
      </a>
    )}
  </div>
);

export default function PageOrvyntek() {
  return (
    <>
      <OuvertureProduit produit={ORVYNTEK} action={<Demonstration />} />

      <div className="page pb-16 pt-4 sm:pb-20">
        <Bloc titre="Pour qui">
          <p>Entreprises de construction et bureaux d'études.</p>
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

        <BlocCaptures produit={ORVYNTEK} />

        <div className="border-t border-filet pt-10">
          <Demonstration />
        </div>
      </div>
    </>
  );
}
