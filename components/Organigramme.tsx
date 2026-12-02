import { BRANCHES, DIGITAL, MERE } from "@/config/groupe";
import { PRODUITS } from "@/config/produits";
import { Lien } from "./Lien";

/* La société mère, ses trois branches et les produits de la branche Digital. */
export function Organigramme() {
  return (
    <div className="flex flex-col items-center">
      <Lien
        href={`/${MERE.slug}/`}
        className="w-full max-w-sm rounded-lg bg-bleu px-6 py-5 text-center text-white hover:bg-bleu-vif"
      >
        <span className="block text-xl font-bold">{MERE.nom}</span>
        <span className="block">{MERE.role}</span>
      </Lien>
      <span aria-hidden="true" className="h-6 w-px bg-texte-secondaire" />

      <ul className="relative grid w-full gap-4 md:grid-cols-3 md:gap-0 md:pt-6 md:after:absolute md:after:left-[16.667%] md:after:right-[16.667%] md:after:top-0 md:after:h-px md:after:bg-texte-secondaire">
        {BRANCHES.map((branche) => (
          <li
            key={branche.slug}
            className="relative md:px-3 md:before:absolute md:before:-top-6 md:before:left-1/2 md:before:h-6 md:before:w-px md:before:bg-texte-secondaire"
          >
            <div className="rounded-lg border border-sarcelle bg-fond-doux p-5 text-center">
              <Lien href={`/${branche.slug}/`} className="text-lg font-bold text-bleu underline-offset-4 hover:underline">
                {branche.nom}
              </Lien>
              <p>{branche.role}</p>
            </div>
            {branche.slug === DIGITAL.slug && (
              <ul className="mx-auto mt-3 grid max-w-[15rem] gap-2 border-l border-texte-secondaire pl-4">
                {PRODUITS.map((produit) => (
                  <li key={produit.slug}>
                    <Lien
                      href={`/${produit.slug}/`}
                      className="flex min-h-11 items-center justify-center rounded-lg border border-bleu-vif bg-white font-bold text-bleu hover:bg-fond-doux"
                    >
                      {produit.nom}
                    </Lien>
                  </li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
