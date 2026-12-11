"use client";

import { useEffect, useRef, type PointerEvent } from "react";

/*
 * Bande qui défile sans fin sous l'ouverture : les métiers et les produits du groupe.
 * Le contenu est doublé pour boucler ; la copie est cachée aux lecteurs d'écran.
 * Au survol de la souris, elle ralentit en douceur (sans à-coup) pour qu'on puisse lire,
 * puis reprend sa vitesse en douceur. Immobile si le visiteur a demandé de réduire les animations.
 */
const VITESSE_SURVOL = 0.2; // part de la vitesse normale pendant le survol
const DUREE_RAMPE = 700; // durée du ralenti et de la reprise, en millisecondes

const Etoile = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 text-sarcelle" fill="currentColor">
    <path d="M8 0l1.8 6.2L16 8l-6.2 1.8L8 16l-1.8-6.2L0 8l6.2-1.8z" />
  </svg>
);

export function Defilement({ mots }: { mots: string[] }) {
  const piste = useRef<HTMLDivElement>(null);
  const rampe = useRef(0);

  useEffect(() => () => cancelAnimationFrame(rampe.current), []);

  /*
   * Change la vitesse progressivement. On ne touche qu'à la vitesse de lecture de l'animation :
   * la position est conservée, donc la bande ne saute jamais (changer sa durée en CSS la faisait sauter).
   */
  const allerVers = (cible: number) => {
    const animation = piste.current?.getAnimations()[0];
    if (!animation) return;
    cancelAnimationFrame(rampe.current);
    const depart = animation.playbackRate;
    const debut = performance.now();
    const pas = (maintenant: number) => {
      const t = Math.min(1, (maintenant - debut) / DUREE_RAMPE);
      const adouci = 1 - (1 - t) ** 3;
      animation.playbackRate = depart + (cible - depart) * adouci;
      if (t < 1) rampe.current = requestAnimationFrame(pas);
    };
    rampe.current = requestAnimationFrame(pas);
  };

  // Souris seulement : sur un écran tactile, un toucher ne doit pas laisser la bande ralentie.
  const entrer = (evenement: PointerEvent) => evenement.pointerType === "mouse" && allerVers(VITESSE_SURVOL);
  const sortir = (evenement: PointerEvent) => evenement.pointerType === "mouse" && allerVers(1);

  const ligne = (cache: boolean) => (
    <ul aria-hidden={cache || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {mots.map((mot) => (
        <li key={mot} className="flex items-center gap-10 whitespace-nowrap">
          <span className="transition-colors duration-300 hover:text-white">{mot}</span>
          <Etoile />
        </li>
      ))}
    </ul>
  );
  return (
    <div
      onPointerEnter={entrer}
      onPointerLeave={sortir}
      className="defilement overflow-hidden border-y border-white/10 bg-[#0f2442] py-5 text-lg font-semibold tracking-tight text-white/85 sm:text-xl"
    >
      <div className="defilement-masque">
        <div ref={piste} className="defilement-piste flex w-max">
          {ligne(false)}
          {ligne(true)}
        </div>
      </div>
    </div>
  );
}
