import { Bloc, BlocCaptures, Liste, OuvertureProduit } from "@/components/PageProduit";
import { ORVYNTEK } from "@/config/produits";
import { balises } from "@/lib/meta";
import { imageVersionnee } from "@/lib/images";

export const metadata = balises({
  titre: ORVYNTEK.nom,
  description: `${ORVYNTEK.nom} : ${ORVYNTEK.phrase.toLowerCase()}.`,
  chemin: `/${ORVYNTEK.slug}/`,
});

export default function PageOrvyntek() {
  return (
    <>
      <OuvertureProduit produit={ORVYNTEK} />

      <div className="page pb-16 pt-4 sm:pb-20">
        <Bloc titre="Pour qui">
          <p>Aujourd'hui : les entreprises de construction et les bureaux d'études.</p>
          <p className="mt-3">Demain : les entreprises d'autres secteurs, sur le même socle.</p>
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

        <Bloc titre="Sur le terrain">
          <p>Sur le chantier, l'équipe suit les projets, l'avancement et les échéances depuis son téléphone.</p>
          <img
            src={imageVersionnee("/visuels/orvyntek-telephone.webp")}
            alt="ORVYNTEK sur téléphone : tous vos chantiers dans la poche"
            width={1400}
            height={1400}
            loading="lazy"
            decoding="async"
            className="mt-8 block h-auto w-full max-w-xl rounded-3xl shadow-[0_40px_80px_-40px_rgba(23,53,93,0.5)] ring-1 ring-filet"
          />
        </Bloc>

        <BlocCaptures produit={ORVYNTEK} />
      </div>
    </>
  );
}
