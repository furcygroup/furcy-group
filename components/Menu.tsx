"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
import { Lien } from "./Lien";

const sansBarre = (chemin: string) => (chemin.length > 1 ? chemin.replace(/\/+$/, "") : chemin);

/* Lien de menu : signale la page en cours. */
export function LienMenu({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const actif = sansBarre(usePathname()) === sansBarre(href);
  return (
    <Lien href={href} aria-current={actif ? "page" : undefined} className={className}>
      {children}
    </Lien>
  );
}

/*
 * Menu dépliable bâti sur <details> : il s'ouvre au clavier comme au doigt, même avant
 * le chargement des scripts. Les scripts ajoutent la fermeture par Échap, par un clic
 * ailleurs et au changement de page.
 */
export function Deroulant({
  libelle,
  children,
  className = "",
  classeLibelle = "",
}: {
  libelle: ReactNode;
  children: ReactNode;
  className?: string;
  classeLibelle?: string;
}) {
  const details = useRef<HTMLDetailsElement>(null);
  const chemin = usePathname();

  useEffect(() => {
    if (details.current) details.current.open = false;
  }, [chemin]);

  useEffect(() => {
    const fermer = (rendreFocus: boolean) => {
      const element = details.current;
      if (!element || !element.open) return;
      element.open = false;
      if (rendreFocus) element.querySelector("summary")?.focus();
    };
    const surTouche = (evenement: KeyboardEvent) => {
      if (evenement.key === "Escape") fermer(true);
    };
    const surClic = (evenement: MouseEvent) => {
      if (!details.current?.contains(evenement.target as Node)) fermer(false);
    };
    document.addEventListener("keydown", surTouche);
    document.addEventListener("click", surClic);
    return () => {
      document.removeEventListener("keydown", surTouche);
      document.removeEventListener("click", surClic);
    };
  }, []);

  return (
    <details ref={details} className={className}>
      <summary className={classeLibelle}>{libelle}</summary>
      {children}
    </details>
  );
}
