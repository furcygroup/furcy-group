import type { ReactNode } from "react";

/* Titre de section : gras, bleu principal, court filet bleu vif dessous. */
export function Titre({ children, id, niveau = 2 }: { children: ReactNode; id?: string; niveau?: 2 | 3 }) {
  const Balise = niveau === 2 ? "h2" : "h3";
  return (
    <Balise id={id} className="text-2xl font-bold leading-tight tracking-tight text-balance text-bleu sm:text-[2rem]">
      {children}
      <span aria-hidden="true" className="mt-3 block h-1 w-12 rounded-full bg-bleu-vif" />
    </Balise>
  );
}

/* Sur-titre : sarcelle, en majuscules, comme dans les documents du groupe. */
export function SurTitre({ children }: { children: ReactNode }) {
  return <p className="mb-2 text-sm font-bold uppercase tracking-wide text-sarcelle-fonce">{children}</p>;
}
