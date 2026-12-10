"use client";

import { useEffect, useRef, useState } from "react";

export type EcranVitrine = { nom: string; logo?: string; src: string; largeur: number; hauteur: number };

const DUREE = 4500; // temps d'affichage de chaque produit, en millisecondes

/*
 * Vitrine de l'accueil : une grande fenêtre de navigateur qui passe d'un produit à l'autre
 * en fondu, et les noms des produits en onglets dessous (le produit affiché est en surbrillance,
 * un clic y va directement). Pause au survol et hors de l'écran ; immobile si le visiteur
 * a demandé de réduire les animations.
 */
export function Vitrine({ ecrans, className = "" }: { ecrans: EcranVitrine[]; className?: string }) {
  const [actif, setActif] = useState(0);
  const [lecture, setLecture] = useState(false);
  const [survol, setSurvol] = useState(false);
  const cadre = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ecrans.length < 2 || !cadre.current || !document.documentElement.classList.contains("anime")) return;
    const observateur = new IntersectionObserver(([entree]) => setLecture(entree.isIntersecting), { threshold: 0.3 });
    observateur.observe(cadre.current);
    return () => observateur.disconnect();
  }, [ecrans.length]);

  useEffect(() => {
    if (!lecture || survol) return;
    const minuteur = window.setTimeout(() => setActif((rang) => (rang + 1) % ecrans.length), DUREE);
    return () => window.clearTimeout(minuteur);
  }, [lecture, survol, actif, ecrans.length]);

  if (ecrans.length === 0) return null;

  return (
    <div ref={cadre} className={`vitrine ${className}`} onMouseEnter={() => setSurvol(true)} onMouseLeave={() => setSurvol(false)}>
      <div className="vitrine-fenetre overflow-hidden rounded-2xl border border-white/25 bg-white shadow-[0_40px_80px_-24px_rgba(4,12,28,0.7)]">
        <div aria-hidden="true" className="flex h-8 items-center gap-1.5 border-b border-filet bg-[#f6f8fb] px-3.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
          <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
          <span className="mx-auto rounded-md bg-white px-10 py-0.5 text-[11px] font-medium text-texte-secondaire ring-1 ring-filet">
            {ecrans[actif].nom}
          </span>
        </div>
        <div className="relative aspect-[16/10]">
          {ecrans.map((ecran, rang) => (
            <img
              key={ecran.src}
              src={ecran.src}
              alt={rang === actif ? `${ecran.nom} : interface` : ""}
              aria-hidden={rang !== actif || undefined}
              width={ecran.largeur}
              height={ecran.hauteur}
              fetchPriority={rang === 0 ? "high" : undefined}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-1000 ease-out ${
                rang === actif ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
              }`}
            />
          ))}
        </div>
      </div>

      {ecrans.length > 1 && (
        <div className="mt-6 flex flex-wrap justify-center gap-2" role="group" aria-label="Produits affichés">
          {ecrans.map((ecran, rang) => (
            <button
              key={ecran.nom}
              type="button"
              onClick={() => setActif(rang)}
              aria-current={rang === actif || undefined}
              className={`relative inline-flex min-h-10 items-center gap-2 overflow-hidden rounded-full border px-4 text-sm font-bold transition-colors ${
                rang === actif ? "border-white bg-white text-bleu" : "border-white/25 bg-white/5 text-white/80 hover:bg-white/15"
              }`}
            >
              {ecran.logo && <img src={ecran.logo} alt="" width={20} height={20} className="h-5 w-5 rounded-md" />}
              {ecran.nom}
              {rang === actif && lecture && !survol && (
                <span
                  key={actif}
                  aria-hidden="true"
                  style={{ animationDuration: `${DUREE}ms` }}
                  className="barre-progression absolute inset-x-0 bottom-0 h-0.5 bg-sarcelle"
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
