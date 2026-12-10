"use client";

import { useEffect, useRef, useState } from "react";

export type ImageCarrousel = { src: string; alt: string; largeur: number; hauteur: number };

const DUREE = 4000; // temps d'affichage de chaque image, en millisecondes

/*
 * Images de présentation d'un produit qui passent seules, en fondu et en boucle.
 * Des points dessous montrent l'image affichée ; un clic y va directement.
 * Pause au survol et hors de l'écran ; immobile si le visiteur réduit les animations.
 * Une image d'un autre format (carrée…) est centrée sur un fond fait d'elle-même, flou.
 */
export function Carrousel({ images, className = "" }: { images: ImageCarrousel[]; className?: string }) {
  const [actif, setActif] = useState(0);
  const [lecture, setLecture] = useState(false);
  const [survol, setSurvol] = useState(false);
  const cadre = useRef<HTMLDivElement>(null);
  const plusieurs = images.length > 1;

  useEffect(() => {
    if (!plusieurs || !cadre.current || !document.documentElement.classList.contains("anime")) return;
    const observateur = new IntersectionObserver(([entree]) => setLecture(entree.isIntersecting), { threshold: 0.3 });
    observateur.observe(cadre.current);
    return () => observateur.disconnect();
  }, [plusieurs]);

  useEffect(() => {
    if (!lecture || survol) return;
    const minuteur = window.setTimeout(() => setActif((rang) => (rang + 1) % images.length), DUREE);
    return () => window.clearTimeout(minuteur);
  }, [lecture, survol, actif, images.length]);

  if (images.length === 0) return null;

  return (
    <div ref={cadre} className={className} onMouseEnter={() => setSurvol(true)} onMouseLeave={() => setSurvol(false)}>
      <div className="carrousel relative isolate aspect-[16/9] overflow-hidden rounded-3xl bg-bleu ring-1 ring-filet">
        {images.map((image, rang) => {
          const large = image.largeur / image.hauteur >= 1.7;
          return (
            <div
              key={image.src}
              aria-hidden={rang !== actif || undefined}
              className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                rang === actif ? "opacity-100" : "pointer-events-none opacity-0"
              }`}
            >
              {!large && (
                <img src={image.src} alt="" aria-hidden="true" loading="lazy" decoding="async" className="absolute inset-0 h-full w-full scale-125 object-cover blur-2xl" />
              )}
              <img
                src={image.src}
                alt={image.alt}
                width={image.largeur}
                height={image.hauteur}
                loading={rang === 0 ? undefined : "lazy"}
                decoding="async"
                className={`absolute inset-0 h-full w-full ${large ? "object-cover" : "object-contain"}`}
              />
            </div>
          );
        })}
      </div>

      {plusieurs && (
        <div className="mt-4 flex justify-center gap-2" role="group" aria-label="Images affichées">
          {images.map((image, rang) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setActif(rang)}
              aria-label={`Image ${rang + 1} sur ${images.length}`}
              aria-current={rang === actif || undefined}
              className="relative z-10 flex h-6 items-center"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-500 ${rang === actif ? "w-8 bg-bleu-vif" : "w-1.5 bg-filet hover:bg-texte-secondaire"}`}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
