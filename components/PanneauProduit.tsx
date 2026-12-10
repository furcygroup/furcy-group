import type { Produit } from "@/config/produits";
import { IconeProduit } from "./IconeProduit";

/*
 * Panneau d'un produit qui n'a pas encore de beaux écrans à montrer : son icône, son nom,
 * sa phrase et ses fonctions principales, sur le même fond clair que les écrans mis en scène.
 * Aucun faux écran.
 */
export function PanneauProduit({ produit, titre = true, className = "" }: { produit: Produit; titre?: boolean; className?: string }) {
  return (
    <div
      className={`panneau-produit relative isolate flex aspect-[5/4] flex-col items-center justify-center overflow-hidden rounded-3xl bg-[linear-gradient(150deg,#ffffff_0%,#e9f5fb_55%,#d7ebf7_100%)] px-6 text-center ring-1 ring-filet sm:px-10 ${className}`}
    >
      <span aria-hidden="true" className="absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-sarcelle/20 blur-3xl" />
      <span aria-hidden="true" className="absolute -bottom-20 -left-10 -z-10 h-72 w-72 rounded-full bg-bleu-vif/15 blur-3xl" />
      <span aria-hidden="true" className="panneau-anneau absolute left-1/2 top-1/2 -z-10 h-[70%] w-auto aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-bleu-vif/10" />
      <span aria-hidden="true" className="panneau-anneau absolute left-1/2 top-1/2 -z-10 h-[95%] w-auto aspect-square -translate-x-1/2 -translate-y-1/2 rounded-full border border-bleu-vif/[0.07]" />

      <div className="composition-flotte">
        <IconeProduit slug={produit.slug} logo={produit.logo} taille="h-20 w-20 rounded-3xl shadow-[0_20px_40px_-15px_rgba(26,115,173,0.6)] sm:h-24 sm:w-24" />
      </div>
      {titre && (
        <>
          <p className="mt-5 text-2xl font-bold tracking-tight text-bleu sm:text-3xl">{produit.nom}</p>
          <p className="mt-2 max-w-sm text-sm text-texte/80 sm:text-base">{produit.phrase}.</p>
        </>
      )}
      {produit.points && produit.points.length > 0 && (
        <ul aria-label={`Fonctions de ${produit.nom}`} className={`${titre ? "mt-6" : "mt-8"} flex max-w-md flex-wrap justify-center gap-2`}>
          {produit.points.map((point, rang) => (
            <li
              key={point}
              style={{ animationDelay: `${rang * 0.4}s` }}
              className="panneau-point inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-bleu shadow-[0_8px_20px_-10px_rgba(23,53,93,0.35)] ring-1 ring-filet sm:text-sm"
            >
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sarcelle" />
              {point}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
