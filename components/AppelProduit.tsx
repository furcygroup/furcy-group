import type { Produit } from "@/config/produits";
import { lienContact } from "@/lib/site";
import { Lien } from "./Lien";

/*
 * Fin de la page d'un produit : une invitation claire à passer à l'action,
 * sur le même bleu que l'accueil. Avec l'adresse de l'application, on peut l'ouvrir ;
 * sinon, on demande une démonstration (le sujet du formulaire est déjà choisi).
 */
export function AppelProduit({ produit }: { produit: Produit }) {
  return (
    <section className="relative isolate overflow-hidden bg-[linear-gradient(120deg,#0f2442_0%,var(--color-bleu)_55%,#1d5a92_100%)] text-white">
      <span aria-hidden="true" className="absolute -right-24 -top-24 -z-10 h-80 w-80 rounded-full bg-sarcelle/20 blur-3xl" />
      <div className="page flex flex-col gap-8 py-16 sm:py-20 md:flex-row md:items-center md:justify-between">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            {produit.url ? `Prêt à essayer ${produit.nom} ?` : `${produit.nom} vous intéresse ?`}
          </h2>
          <p className="mt-4 text-lg text-white/80">
            {produit.url
              ? "Créez votre compte en quelques minutes, ou parlez-nous de vos besoins."
              : "Parlez-nous de votre organisation : nous vous montrons comment il s'y adapte."}
          </p>
        </div>
        <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
          {produit.url ? (
            <>
              <a href={produit.url} rel="noopener" className="bouton bouton-clair">
                Ouvrir {produit.nom} <span aria-hidden="true">&nbsp;↗</span>
              </a>
              <Lien href={lienContact(produit.slug)} className="bouton border-white/60 text-white hover:border-white hover:bg-white/10">
                Nous contacter
              </Lien>
            </>
          ) : (
            <Lien href={lienContact(produit.slug)} className="bouton bouton-clair">
              Demander une démonstration
            </Lien>
          )}
        </div>
      </div>
    </section>
  );
}
