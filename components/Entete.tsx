import { PRODUITS } from "@/config/produits";
import { actualites } from "@/lib/actualites";
import { documentsPresents } from "@/lib/documents";
import { IconeProduit } from "./IconeProduit";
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
// « Actualités » n'apparaît qu'une fois le premier article publié.
const AVEC_ACTUALITES = actualites().length > 0;
// De même, « Documents » n'apparaît qu'une fois un premier document déposé.
const AVEC_DOCUMENTS = documentsPresents().length > 0;
const LIENS_MOBILE = [
  ...(AVEC_ACTUALITES ? [{ href: "/actualites/", libelle: "Actualités" }] : []),
  { href: "/le-groupe/", libelle: "Le groupe" },
  { href: "/equipe/", libelle: "Équipe" },
  ...(AVEC_DOCUMENTS ? [{ href: "/documents/", libelle: "Documents" }] : []),
];

const Flechette = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-5 w-5 text-texte-secondaire" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="m6 3.5 4.5 4.5L6 12.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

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

export function Entete() {
  return (
    <header className="sticky top-0 z-40 border-b border-filet/70 bg-white/90 before:absolute before:inset-0 before:-z-10 before:backdrop-blur-md before:content-['']">
      <div className="page relative flex min-h-16 items-center justify-between gap-4 lg:min-h-20">
        <Lien href="/" className="flex min-h-11 items-center rounded">
          <Marque />
        </Lien>

        {/* Ordinateur */}
        <nav aria-label="Menu principal" className="hidden items-center gap-0.5 lg:flex">
          {AVEC_ACTUALITES && (
            <LienMenu href="/actualites/" className={lienBureau}>
              Actualités
            </LienMenu>
          )}
          <SousMenu libelle="Produits" liens={PRODUITS_MENU} />
          <LienMenu href="/le-groupe/" className={lienBureau}>
            Le groupe
          </LienMenu>
          <LienMenu href="/equipe/" className={lienBureau}>
            Équipe
          </LienMenu>
          {AVEC_DOCUMENTS && (
            <LienMenu href="/documents/" className={lienBureau}>
              Documents
            </LienMenu>
          )}
          {/* Seul accès au contact en haut de page ; le reste est dans le pied de page. */}
          <Lien href="/contact/" className="bouton bouton-plein ml-3">
            Nous contacter
          </Lien>
        </nav>

        {/* Téléphone et tablette : icône à trois traits, menu en plein écran. */}
        <Deroulant
          libelle={
            <>
              <span className="sr-only">Menu</span>
              <span aria-hidden="true" className="relative block h-4 w-6">
                <span className="absolute left-0 top-0 h-0.5 w-6 rounded-full bg-texte transition-transform duration-300 group-open:top-[7px] group-open:rotate-45" />
                <span className="absolute left-0 top-[7px] h-0.5 w-6 rounded-full bg-texte transition-opacity duration-200 group-open:opacity-0" />
                <span className="absolute left-0 top-[14px] h-0.5 w-6 rounded-full bg-texte transition-transform duration-300 group-open:top-[7px] group-open:-rotate-45" />
              </span>
            </>
          }
          className="group lg:hidden"
          classeLibelle="-mr-2 flex h-11 w-11 items-center justify-center rounded-full hover:bg-fond-doux"
        >
          <nav
            aria-label="Menu principal"
            className="fixed inset-x-0 bottom-0 top-16 z-30 flex flex-col overflow-y-auto bg-white px-6 pb-8 pt-4 sm:px-8"
          >
            <ul className="divide-y divide-filet">
              {LIENS_MOBILE.map((lien) => (
                <li key={lien.href}>
                  <LienMenu
                    href={lien.href}
                    className="flex min-h-16 items-center justify-between text-2xl font-bold text-texte aria-[current=page]:text-bleu"
                  >
                    {lien.libelle}
                    <Flechette />
                  </LienMenu>
                </li>
              ))}
            </ul>

            <p className="mt-8 text-sm font-bold uppercase tracking-wide text-sarcelle-fonce">Produits</p>
            <ul className="mt-3 grid gap-2">
              {PRODUITS.map((produit) => (
                <li key={produit.slug}>
                  <LienMenu
                    href={`/${produit.slug}/`}
                    className="flex min-h-14 items-center gap-4 rounded-2xl bg-fond-doux px-4 font-bold text-texte aria-[current=page]:text-bleu"
                  >
                    <IconeProduit slug={produit.slug} logo={produit.logo} taille="h-10 w-10" />
                    {produit.nom}
                  </LienMenu>
                </li>
              ))}
            </ul>

            <Lien href="/contact/" className="bouton bouton-plein mt-10 w-full">
              Nous contacter
            </Lien>
          </nav>
        </Deroulant>
      </div>
    </header>
  );
}
