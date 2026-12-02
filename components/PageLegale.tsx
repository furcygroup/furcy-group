import type { ReactNode } from "react";

/* Gabarit commun aux quatre pages légales. */
export function PageLegale({ titre, children }: { titre: string; children: ReactNode }) {
  return (
    <div className="page py-14 sm:py-20">
      <div className="max-w-3xl [&_a]:font-bold [&_a]:text-bleu [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-bleu [&_p]:mt-3 [&_ul]:mt-3 [&_ul]:list-disc [&_ul]:pl-5">
        <h1 className="text-4xl font-bold leading-tight text-bleu">{titre}</h1>
        {children}
      </div>
    </div>
  );
}
