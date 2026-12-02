import { PRODUITS } from "@/config/produits";
import { BRAND_NAME, LOGO } from "@/config/site";
import { lireImage } from "@/lib/images";
import { fichier, lienContact } from "@/lib/site";
import { Lien } from "./Lien";
import { Deroulant, LienMenu } from "./Menu";

const Chevron = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m3.5 6 4.5 4.5L12.5 6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const lienBureau =
  "flex min-h-11 items-center rounded px-3 font-medium text-texte hover:text-bleu aria-[current=page]:font-bold aria-[current=page]:text-bleu";
const lienMobile =
  "flex min-h-12 items-center border-t border-filet font-medium text-texte aria-[current=page]:font-bold aria-[current=page]:text-bleu";

export function Entete() {
  const logo = lireImage(LOGO);

  return (
    <header className="border-b border-filet bg-white">
      <div className="page relative flex min-h-16 items-center justify-between gap-4 lg:min-h-20">
        <Lien href="/" className="flex min-h-11 items-center rounded text-lg font-bold text-bleu">
          {logo ? (
            <img
              src={fichier(LOGO)}
              alt={BRAND_NAME}
              width={logo.largeur}
              height={logo.hauteur}
              className="h-9 w-auto lg:h-10"
            />
          ) : (
            BRAND_NAME
          )}
        </Lien>

        {/* Ordinateur */}
        <nav aria-label="Menu principal" className="hidden items-center gap-1 lg:flex">
          <LienMenu href="/la-societe/" className={lienBureau}>
            La société
          </LienMenu>
          <Deroulant
            libelle={
              <>
                Produits <Chevron />
              </>
            }
            className="group relative"
            classeLibelle={`${lienBureau} gap-1.5 group-open:text-bleu`}
          >
            <ul className="absolute left-0 top-full z-20 mt-1 w-56 rounded-lg border border-filet bg-white p-2">
              {PRODUITS.map((produit) => (
                <li key={produit.slug}>
                  <LienMenu href={`/${produit.slug}/`} className={`${lienBureau} hover:bg-fond-doux`}>
                    {produit.nom}
                  </LienMenu>
                </li>
              ))}
            </ul>
          </Deroulant>
          <LienMenu href="/nous-rejoindre/" className={lienBureau}>
            Nous rejoindre
          </LienMenu>
          <LienMenu href="/contact/" className={lienBureau}>
            Contact
          </LienMenu>
          <Lien href={lienContact()} className="bouton bouton-plein ml-3">
            Nous contacter
          </Lien>
        </nav>

        {/* Téléphone : les trois produits sont listés directement, sans sous-menu. */}
        <Deroulant
          libelle="Menu"
          className="group lg:hidden"
          classeLibelle="flex min-h-11 items-center rounded-lg border-2 border-bleu px-4 font-bold text-bleu group-open:bg-bleu group-open:text-white"
        >
          <nav
            aria-label="Menu principal"
            className="absolute inset-x-0 top-full z-20 border-b border-filet bg-white px-5 pb-6 sm:px-8"
          >
            <LienMenu href="/la-societe/" className={lienMobile}>
              La société
            </LienMenu>
            <p className="border-t border-filet pt-3 text-sm text-texte-secondaire">Produits</p>
            <ul className="pb-1">
              {PRODUITS.map((produit) => (
                <li key={produit.slug}>
                  <LienMenu
                    href={`/${produit.slug}/`}
                    className="flex min-h-11 items-center pl-4 font-medium text-texte aria-[current=page]:font-bold aria-[current=page]:text-bleu"
                  >
                    {produit.nom}
                  </LienMenu>
                </li>
              ))}
            </ul>
            <LienMenu href="/nous-rejoindre/" className={lienMobile}>
              Nous rejoindre
            </LienMenu>
            <LienMenu href="/contact/" className={lienMobile}>
              Contact
            </LienMenu>
            <Lien href={lienContact()} className="bouton bouton-plein mt-4 w-full">
              Nous contacter
            </Lien>
          </nav>
        </Deroulant>
      </div>
    </header>
  );
}
