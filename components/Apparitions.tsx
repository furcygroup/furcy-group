"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* Blocs animés au défilement : enfants directs des conteneurs de page et éléments des grilles. */
const CIBLES = "main .page > *, main ul > li";

/*
 * Marque les blocs encore sous l'écran, puis les révèle quand ils y entrent.
 * Les blocs déjà visibles au chargement ne sont pas touchés (pas de clignement),
 * et sans ce script tout reste affiché normalement.
 */
export function Apparitions() {
  const chemin = usePathname();

  useEffect(() => {
    if (!document.documentElement.classList.contains("anime") || !("IntersectionObserver" in window)) return;

    const observateur = new IntersectionObserver(
      (entrees) => {
        entrees.forEach((entree) => {
          if (!entree.isIntersecting) return;
          entree.target.classList.add("visible");
          observateur.unobserve(entree.target);
        });
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const hauteur = window.innerHeight;
    document.querySelectorAll<HTMLElement>(CIBLES).forEach((element) => {
      if (element.closest(".entree") || element.querySelector("[data-apparition]")) return;
      if (element.getBoundingClientRect().top < hauteur) return;
      // Les éléments voisins d'une même grille arrivent en léger décalé.
      const rang = element.parentElement ? Array.from(element.parentElement.children).indexOf(element) : 0;
      element.style.setProperty("--delai", `${Math.min(rang, 4) * 0.08}s`);
      element.dataset.apparition = "";
      observateur.observe(element);
    });

    return () => {
      observateur.disconnect();
      // Les blocs pas encore révélés redeviennent normaux : sinon, si l'effet est relancé
      // (en développement, React le lance deux fois), un bloc dont un enfant est déjà marqué
      // serait ignoré au second passage et resterait invisible pour toujours.
      document.querySelectorAll<HTMLElement>("[data-apparition]:not(.visible)").forEach((element) => {
        delete element.dataset.apparition;
      });
    };
  }, [chemin]);

  return null;
}
