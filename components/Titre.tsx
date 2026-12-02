import type { ReactNode } from "react";

/* Titre de section : gras, bleu principal, court filet bleu vif dessous. */
export function Titre({ children, id, niveau = 2 }: { children: ReactNode; id?: string; niveau?: 2 | 3 }) {
  const Balise = niveau === 2 ? "h2" : "h3";
  return (
    <Balise id={id} className="text-2xl font-bold leading-tight text-bleu sm:text-[1.75rem]">
      {children}
      <span aria-hidden="true" className="mt-3 block h-[3px] w-10 rounded-full bg-bleu-vif" />
    </Balise>
  );
}
