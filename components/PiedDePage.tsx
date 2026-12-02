import { BRANCHES } from "@/config/groupe";
import { PRODUITS } from "@/config/produits";
import { BRAND_NAME, BRAND_SIGNATURE, CONTACT_EMAIL, LEGAL, WHATSAPP } from "@/config/site";
import { lienWhatsApp } from "@/lib/site";
import { documentsPresents } from "@/lib/documents";
import { Lien } from "./Lien";
import { Marque } from "./Marque";
import { Reseaux } from "./Reseaux";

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
  const legal = lignesLegales();

  return (
    <footer className="border-t border-filet bg-white">
      <div className="page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <Marque chargementDiffere />
          {BRAND_SIGNATURE && <p className="mt-4 font-medium">{BRAND_SIGNATURE}</p>}
          {CONTACT_EMAIL && (
            <a href={`mailto:${CONTACT_EMAIL}`} className={`${lien} mt-1 block break-all`}>
              {CONTACT_EMAIL}
            </a>
          )}
          {WHATSAPP && (
            <a href={lienWhatsApp()} className={`${lien} block`}>
              WhatsApp : {WHATSAPP}
            </a>
          )}
          <Reseaux />
        </div>

        <nav aria-label="Le groupe">
          <ul>
            <li>
              <Lien href="/le-groupe/" className={lien}>
                Le groupe
              </Lien>
            </li>
            {BRANCHES.map((branche) => (
              <li key={branche.slug}>
                <Lien href={`/${branche.slug}/`} className={lien}>
                  {branche.nom}
                </Lien>
              </li>
            ))}
            <li>
              <Lien href="/equipe/" className={lien}>
                Équipe
              </Lien>
            </li>
            <li>
              <Lien href="/actualites/" className={lien}>
                Actualités
              </Lien>
            </li>
            {documentsPresents().length > 0 && (
              <li>
                <Lien href="/documents/" className={lien}>
                  Documents
                </Lien>
              </li>
            )}
            <li>
              <Lien href="/contact/" className={lien}>
                Contact
              </Lien>
            </li>
          </ul>
        </nav>

        <nav aria-label="Produits">
          <ul>
            {PRODUITS.map((produit) => (
              <li key={produit.slug}>
                <Lien href={`/${produit.slug}/`} className={lien}>
                  {produit.nom}
                </Lien>
              </li>
            ))}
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
