"use client";

import { useEffect, useRef, useState } from "react";

export type Diapo = { src: string; alt: string; largeur: number; hauteur: number };

const DUREE = 4000; // temps d'affichage de chaque écran, en millisecondes

const Fleche = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/*
 * Ordinateur portable dont l'écran enchaîne les captures comme une vidéo : un écran,
 * puis le suivant en fondu. Des barres de progression montrent l'écran en cours ;
 * un clic sur une barre y va directement. L'enchaînement s'arrête au survol et hors de
 * l'écran, et n'a pas lieu si le visiteur réduit les animations.
 * Avec une adresse, l'ordinateur entier mène au site du produit.
 */
export function Diaporama({
  diapos,
  telephones = [],
  nom,
  lien,
}: {
  diapos: Diapo[];
  telephones?: Diapo[];
  nom: string;
  lien?: string;
}) {
  const [actif, setActif] = useState(0);
  const [visible, setVisible] = useState(false);
  const [survol, setSurvol] = useState(false);
  const [permis, setPermis] = useState(false);
  const cadre = useRef<HTMLDivElement>(null);
  // Nombre d'étapes : le plus grand des deux jeux d'écrans (ordinateur et téléphone).
  const etapes = Math.max(diapos.length, telephones.length);
  const plusieurs = etapes > 1;
  const enLecture = plusieurs && permis && visible && !survol;

  useEffect(() => {
    if (!plusieurs || !cadre.current) return;
    setPermis(document.documentElement.classList.contains("anime"));
    const observateur = new IntersectionObserver(([entree]) => setVisible(entree.isIntersecting), { threshold: 0.3 });
    observateur.observe(cadre.current);
    return () => observateur.disconnect();
  }, [plusieurs]);

  useEffect(() => {
    if (!enLecture) return;
    const minuteur = window.setTimeout(() => setActif((rang) => (rang + 1) % etapes), DUREE);
    return () => window.clearTimeout(minuteur);
  }, [enLecture, actif, etapes]);

  const ordinateur = (
    <>
      {/* Écran */}
      <div className="rounded-t-[1.1rem] bg-[#151b27] p-2 pb-3 sm:rounded-t-[1.6rem] sm:p-3 sm:pb-4">
        <span aria-hidden="true" className="mx-auto mb-1.5 block h-1.5 w-1.5 rounded-full bg-[#2c3445] sm:mb-2" />
        <div className="relative aspect-[16/10] overflow-hidden rounded-md bg-white">
          {diapos.map((diapo, rang) => (
            <img
              key={diapo.src}
              src={diapo.src}
              alt={rang === actif % diapos.length ? diapo.alt : ""}
              aria-hidden={rang !== actif % diapos.length || undefined}
              width={diapo.largeur}
              height={diapo.hauteur}
              fetchPriority={rang === 0 ? "high" : undefined}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-1000 ease-out ${
                rang === actif % diapos.length ? "scale-100 opacity-100" : "scale-[1.03] opacity-0"
              }`}
            />
          ))}
        </div>
      </div>
      {/* Socle */}
      <div className="relative -mx-[6%] h-3 rounded-b-2xl bg-[linear-gradient(to_bottom,#e3e7ef,#c3cad6)] sm:h-4">
        <span aria-hidden="true" className="absolute left-1/2 top-0 h-1.5 w-1/6 -translate-x-1/2 rounded-b-lg bg-[#aeb6c4]" />
      </div>
    </>
  );

  const telephone = telephones.length > 0 && (
    <div
      aria-hidden={lien ? true : undefined}
      className="w-[22%] shrink-0 rounded-[1.1rem] bg-[#151b27] p-1 shadow-[0_30px_50px_-20px_rgba(21,27,39,0.6)] sm:w-[19%] sm:rounded-[2rem] sm:p-2"
    >
      <div className="relative aspect-[780/1688] overflow-hidden rounded-[0.85rem] bg-white sm:rounded-[1.55rem]">
        {telephones.map((ecran, rang) => (
          <img
            key={ecran.src}
            src={ecran.src}
            alt={rang === actif % telephones.length ? ecran.alt : ""}
            aria-hidden={rang !== actif % telephones.length || undefined}
            width={ecran.largeur}
            height={ecran.hauteur}
            decoding="async"
            className={`absolute inset-0 h-full w-full object-cover object-top transition-opacity duration-1000 ease-out ${
              rang === actif % telephones.length ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>
    </div>
  );

  const barres = plusieurs && (
    <div className="flex gap-2" role="group" aria-label={`Écrans de ${nom}`}>
      {Array.from({ length: etapes }, (_, rang) => (
        <button
          key={rang}
          type="button"
          onClick={() => setActif(rang)}
          aria-label={`Écran ${rang + 1} sur ${etapes}`}
          aria-current={rang === actif || undefined}
          className="flex h-8 w-10 items-center sm:w-12"
        >
          <span className="block h-1 w-full overflow-hidden rounded-full bg-filet">
            <span
              key={`${actif}-${enLecture}`}
              style={rang === actif && enLecture ? { animationDuration: `${DUREE}ms` } : undefined}
              className={`block h-full rounded-full bg-bleu-vif ${
                rang < actif ? "w-full" : rang === actif ? (enLecture ? "barre-progression" : "w-full") : "w-0"
              }`}
            />
          </span>
        </button>
      ))}
    </div>
  );

  return (
    <div ref={cadre} onMouseEnter={() => setSurvol(true)} onMouseLeave={() => setSurvol(false)}>
      {/* Appareils : l'ordinateur et, à côté, le téléphone */}
      <div className={telephones.length > 0 ? "flex items-end gap-[4%]" : "mx-auto w-[88%]"}>
        <div className={`drop-shadow-[0_40px_45px_rgba(31,63,191,0.28)] ${telephones.length > 0 ? "min-w-0 flex-1 px-[3%]" : ""}`}>
          {lien ? (
            <a href={lien} rel="noopener" aria-label={`Accéder à ${nom}`} className="block">
              {ordinateur}
            </a>
          ) : (
            ordinateur
          )}
        </div>
        {telephone}
      </div>

      {/* Sous les appareils : accès au site et barres de progression */}
      {(lien || barres) && (
        <div className="mt-6 flex flex-col-reverse items-center gap-3 sm:mt-10 sm:flex-row sm:justify-between sm:gap-4">
          {lien ? (
            <a
              href={lien}
              rel="noopener"
              className="inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap font-bold text-bleu transition-colors hover:text-bleu-vif sm:rounded-full sm:bg-bleu sm:px-6 sm:py-2.5 sm:text-white sm:hover:bg-bleu-vif sm:hover:text-white"
            >
              Accéder à {nom} <Fleche />
            </a>
          ) : (
            <span />
          )}
          {barres}
        </div>
      )}
    </div>
  );
}
