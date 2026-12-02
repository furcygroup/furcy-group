import type { ReactNode } from "react";
import { Bande } from "./Bande";
import { SurTitre } from "./Titre";

/* Ouverture d'une page intérieure : sur-titre, titre, texte, bouton. */
export function EnTetePage({
  surTitre,
  titre,
  children,
  action,
}: {
  surTitre?: string;
  titre: string;
  children?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section className="relative border-b border-filet bg-white">
      <Bande />
      <div className="entree page py-14 sm:py-20">
        {surTitre && <SurTitre>{surTitre}</SurTitre>}
        <h1 className="mt-2 text-4xl font-bold leading-tight text-bleu sm:text-5xl">
          {titre}
          <span aria-hidden="true" className="mt-5 block h-1 w-20 rounded-full bg-bleu-vif" />
        </h1>
        {children && <div className="mt-5 max-w-3xl text-lg sm:text-xl [&>p+p]:mt-3">{children}</div>}
        {action && <div className="mt-8">{action}</div>}
      </div>
    </section>
  );
}
