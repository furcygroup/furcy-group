import { BandeauFinal } from "@/components/BandeauFinal";
import { CarteProduit } from "@/components/Cartes";
import { EnTetePage } from "@/components/EnTetePage";
import { Titre } from "@/components/Titre";
import { DIGITAL, SOCLE } from "@/config/groupe";
import { PRODUITS } from "@/config/produits";
import { balises } from "@/lib/meta";

export const metadata = balises({ titre: DIGITAL.nom, description: SOCLE, chemin: `/${DIGITAL.slug}/` });

const FACON_DE_TRAVAILLER = [
  "Partir du terrain : chaque produit répond à un problème réel, observé sur place.",
  "Faire simple : un écran par personne, des mots de tous les jours.",
  "Penser au téléphone : application web, sans installation.",
  "Intégrer l'intelligence artificielle là où elle fait gagner du temps.",
];

export default function Digital() {
  return (
    <>
      <EnTetePage surTitre="Branche 2" titre={`${DIGITAL.nom}, les logiciels et l'IA`}>
        <p>{SOCLE}</p>
      </EnTetePage>

      <section aria-labelledby="produits">
        <div className="page py-16 sm:py-20">
          <Titre id="produits">Les trois produits</Titre>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {PRODUITS.map((produit) => (
              <CarteProduit key={produit.slug} produit={produit} />
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="methode">
        <div className="page border-t border-filet py-16 sm:py-20">
          <Titre id="methode">Notre façon de travailler</Titre>
          <ul className="mt-8 max-w-3xl">
            {FACON_DE_TRAVAILLER.map((principe) => (
              <li key={principe} className="flex items-baseline gap-4 border-b border-filet py-4 text-lg">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 -translate-y-0.5 rounded-sm bg-sarcelle" />
                {principe}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BandeauFinal />
    </>
  );
}
