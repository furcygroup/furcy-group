import { PRODUITS } from "@/config/produits";
import { BRAND_NAME, BRAND_SIGNATURE, CONTACT_EMAIL, LEGAL, LOGO } from "@/config/site";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";
import { Lien } from "./Lien";

const lien = "inline-flex min-h-11 items-center text-texte underline-offset-4 hover:text-bleu hover:underline";

/* Identité légale : seules les lignes renseignées dans config/site.ts existent. */
export const lignesLegales = () =>
  [
    ["Dénomination", LEGAL.denomination],
    ["Forme", LEGAL.forme],
    ["Pays", LEGAL.pays],
    ["Numéro d'immatriculation", LEGAL.numero],
    ["Année de constitution", LEGAL.annee],
  ].filter(([, valeur]) => valeur.trim());

export function PiedDePage() {
  const logo = lireImage(LOGO);
  const legal = lignesLegales();

  return (
    <footer className="border-t border-filet bg-white">
      <div className="page grid gap-10 py-12 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          {logo ? (
            <img
              src={fichier(LOGO)}
              alt={BRAND_NAME}
              width={logo.largeur}
              height={logo.hauteur}
              loading="lazy"
              className="h-9 w-auto"
            />
          ) : (
            <p className="text-lg font-bold text-bleu">{BRAND_NAME}</p>
          )}
          {BRAND_SIGNATURE && <p className="mt-4 font-medium">{BRAND_SIGNATURE}</p>}
          {CONTACT_EMAIL && (
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${lien} mt-1 break-all`}>
              {CONTACT_EMAIL}
            </a>
          )}
        </div>

        <nav aria-label="Pages du site">
          <ul>
            <li>
              <Lien href="/la-societe/" className={lien}>
                La société
              </Lien>
            </li>
            {PRODUITS.map((produit) => (
              <li key={produit.slug}>
                <Lien href={`/${produit.slug}/`} className={lien}>
                  {produit.nom}
                </Lien>
              </li>
            ))}
            <li>
              <Lien href="/nous-rejoindre/" className={lien}>
                Nous rejoindre
              </Lien>
            </li>
            <li>
              <Lien href="/contact/" className={lien}>
                Contact
              </Lien>
            </li>
          </ul>
        </nav>

        <nav aria-label="Informations légales">
          <ul>
            <li>
              <Lien href="/mentions-legales/" className={lien}>
                Mentions légales
              </Lien>
            </li>
            <li>
              <Lien href="/confidentialite/" className={lien}>
                Confidentialité
              </Lien>
            </li>
            <li>
              <Lien href="/cgu/" className={lien}>
                CGU
              </Lien>
            </li>
            <li>
              <Lien href="/cookies/" className={lien}>
                Cookies
              </Lien>
            </li>
          </ul>
        </nav>
      </div>

      <div className="page border-t border-filet py-6 text-sm text-texte-secondaire">
        {legal.length > 0 && (
          <dl className="mb-4 flex flex-wrap gap-x-8 gap-y-1">
            {legal.map(([libelle, valeur]) => (
              <div key={libelle} className="flex gap-1.5">
                <dt>{libelle} :</dt>
                <dd className="text-texte">{valeur}</dd>
              </div>
            ))}
          </dl>
        )}
        <p>
          © {new Date().getFullYear()} {BRAND_NAME}
        </p>
      </div>
    </footer>
  );
}
