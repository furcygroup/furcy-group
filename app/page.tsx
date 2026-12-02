import { BandeauFinal } from "@/components/BandeauFinal";
import { Capture } from "@/components/Capture";
import { Lien } from "@/components/Lien";
import { MissionVision } from "@/components/MissionVision";
import { Titre } from "@/components/Titre";
import { PRODUITS } from "@/config/produits";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";

const PRESENTATION = `${BRAND_NAME} est une société technologique haïtienne. Nous concevons des logiciels de gestion, des plateformes numériques et des solutions d'intelligence artificielle, accessibles sur ordinateur comme sur téléphone.`;

const FACON_DE_TRAVAILLER = [
  ["Partir du terrain."],
  ["Faire simple", "un écran par personne, des mots de tous les jours."],
  ["Penser au téléphone", "application web, sans installation."],
  ["Intégrer l'intelligence artificielle là où elle fait gagner du temps."],
];

export const metadata = balises({ description: PRESENTATION, chemin: "/" });

export default function Accueil() {
  return (
    <>
      {/* Ouverture : la société d'abord */}
      <section className="bg-fond-doux">
        <div className="page py-16 sm:py-24">
          <p className="font-bold text-bleu-vif">{BRAND_NAME}</p>
          <h1 className="mt-3 max-w-5xl text-4xl font-bold leading-[1.1] text-bleu sm:text-5xl lg:text-6xl">
            Des logiciels pensés pour Haïti
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl">{PRESENTATION}</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#la-societe" className="bouton bouton-plein">
              Découvrir la société
            </a>
            <a href="#produits" className="bouton bouton-contour">
              Voir nos produits
            </a>
          </div>
        </div>
      </section>

      {/* La société */}
      <section aria-labelledby="la-societe">
        <div className="page py-16 sm:py-20">
          <Titre id="la-societe">La société</Titre>
          <p className="mt-6 max-w-3xl text-lg sm:text-xl">
            Ingénieurs, informaticiens, économistes et juristes, nous construisons des outils adaptés aux réalités du
            pays. Chaque produit part d'un problème réel, observé sur le terrain.
          </p>
        </div>
      </section>

      {/* Mission et vision */}
      <section>
        <div className="page border-t border-filet py-16 sm:py-20">
          <MissionVision />
        </div>
      </section>

      {/* Nos produits */}
      <section aria-labelledby="produits" className="bg-fond-doux">
        <div className="page py-16 sm:py-20">
          <Titre id="produits">Nos produits</Titre>
          <ul className="mt-10 grid gap-6 lg:grid-cols-3">
            {PRODUITS.map((produit) => (
              <li key={produit.slug} className="flex flex-col rounded-xl border border-filet bg-white p-6">
                {produit.captures[0] && (
                  <div className="mb-6 empty:hidden">
                    <Capture capture={produit.captures[0]} produit={produit.nom} vignette />
                  </div>
                )}
                <h3 className="text-xl font-bold text-bleu">{produit.nom}</h3>
                <p className="mb-6 mt-2">{produit.phrase}.</p>
                <Lien href={`/${produit.slug}/`} className="lien mt-auto inline-flex min-h-11 items-center self-start">
                  Découvrir<span className="sr-only"> {produit.nom}</span>
                </Lien>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Notre façon de travailler */}
      <section aria-labelledby="facon-de-travailler">
        <div className="page py-16 sm:py-20">
          <Titre id="facon-de-travailler">Notre façon de travailler</Titre>
          <ul className="mt-8 max-w-3xl">
            {FACON_DE_TRAVAILLER.map(([principe, precision]) => (
              <li key={principe} className="flex items-baseline gap-4 border-b border-filet py-4 text-lg">
                <span aria-hidden="true" className="h-2 w-2 shrink-0 -translate-y-0.5 rounded-sm bg-sarcelle" />
                <span>
                  {precision ? (
                    <>
                      <strong>{principe}</strong> : {precision}
                    </>
                  ) : (
                    principe
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <BandeauFinal />
    </>
  );
}
