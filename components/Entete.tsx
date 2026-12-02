import { PRODUITS } from "@/config/produits";
import { documentsPresents } from "@/lib/documents";
import { lienContact } from "@/lib/site";
import { Lien } from "./Lien";
import { Marque } from "./Marque";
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
const sousLienMobile =
  "flex min-h-11 items-center pl-4 font-medium text-texte aria-[current=page]:font-bold aria-[current=page]:text-bleu";

const PRODUITS_MENU = PRODUITS.map((produit) => ({ href: `/${produit.slug}/`, libelle: produit.nom }));

function SousMenu({ libelle, liens }: { libelle: string; liens: { href: string; libelle: string }[] }) {
  return (
    <Deroulant
      libelle={
        <>
          {libelle} <Chevron />
        </>
      }
      className="group relative"
      classeLibelle={`${lienBureau} gap-1.5 group-open:text-bleu`}
    >
      <ul className="absolute left-0 top-full z-20 mt-1 w-60 rounded-lg border border-filet bg-white p-2">
        {liens.map((lien) => (
          <li key={lien.href}>
            <LienMenu href={lien.href} className={`${lienBureau} hover:bg-fond-doux`}>
              {lien.libelle}
            </LienMenu>
          </li>
        ))}
      </ul>
    </Deroulant>
  );
}

function GroupeMobile({ libelle, liens }: { libelle: string; liens: { href: string; libelle: string }[] }) {
  return (
    <>
      <p className="pt-3 text-sm text-texte-secondaire">{libelle}</p>
      <ul className="pb-1">
        {liens.map((lien) => (
          <li key={lien.href}>
            <LienMenu href={lien.href} className={sousLienMobile}>
              {lien.libelle}
            </LienMenu>
          </li>
        ))}
      </ul>
    </>
  );
}

export function Entete() {
  const avecDocuments = documentsPresents().length > 0;
  return (
    <header className="border-b border-filet bg-white">
      <div className="page relative flex min-h-16 items-center justify-between gap-4 lg:min-h-20">
        <Lien href="/" className="flex min-h-11 items-center rounded">
          <Marque />
        </Lien>

        {/* Ordinateur */}
        <nav aria-label="Menu principal" className="hidden items-center gap-0.5 lg:flex">
          <LienMenu href="/actualites/" className={lienBureau}>
            Actualités
          </LienMenu>
          <SousMenu libelle="Produits" liens={PRODUITS_MENU} />
          <LienMenu href="/le-groupe/" className={lienBureau}>
            Le groupe
          </LienMenu>
          <LienMenu href="/equipe/" className={lienBureau}>
            Équipe
          </LienMenu>
          {avecDocuments && (
            <LienMenu href="/documents/" className={lienBureau}>
              Documents
            </LienMenu>
          )}
          <LienMenu href="/contact/" className={lienBureau}>
            Contact
          </LienMenu>
          <Lien href={lienContact()} className="bouton bouton-plein ml-3">
            Nous contacter
          </Lien>
        </nav>

        {/* Téléphone et tablette : tout est listé directement, sans sous-menu. */}
        <Deroulant
          libelle="Menu"
          className="group lg:hidden"
          classeLibelle="flex min-h-11 items-center rounded-lg border-2 border-bleu px-4 font-bold text-bleu group-open:bg-bleu group-open:text-white"
        >
          <nav
            aria-label="Menu principal"
            className="absolute inset-x-0 top-full z-20 max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-filet bg-white px-5 pb-6 sm:px-8"
          >
            <LienMenu href="/actualites/" className={lienMobile}>
              Actualités
            </LienMenu>
            <GroupeMobile libelle="Produits" liens={PRODUITS_MENU} />
            <LienMenu href="/le-groupe/" className={lienMobile}>
              Le groupe
            </LienMenu>
            <LienMenu href="/equipe/" className={lienMobile}>
              Équipe
            </LienMenu>
            {avecDocuments && (
              <LienMenu href="/documents/" className={lienMobile}>
                Documents
              </LienMenu>
            )}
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
