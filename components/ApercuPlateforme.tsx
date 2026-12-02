import type { Produit } from "@/config/produits";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

const Fleche = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M5 11 11 5M6 5h5v5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

/*
 * L'interface de la plateforme dans un cadre de navigateur. Toute l'image mène au site du
 * produit quand son adresse est connue. Rien n'est affiché tant que l'image n'existe pas.
 */
export function ApercuPlateforme({ produit }: { produit: Produit }) {
  if (!produit.apercu) return null;
  const chemin = `/captures/${produit.apercu}`;
  const image = lireImage(chemin);
  if (!image) return null;

  const domaine = produit.url ? new URL(produit.url).hostname.replace(/^www\./, "") : "";

  // Un visuel carré ou vertical (affiche, visuel de lancement) s'affiche sans barre de navigateur.
  const visuel = image.hauteur >= image.largeur * 0.8;

  const cadre = visuel ? (
    <div className="max-w-xl overflow-hidden rounded-3xl shadow-[0_40px_80px_-40px_rgba(31,63,191,0.6)] transition-transform duration-300 group-hover:-translate-y-1.5">
      <img
        src={fichier(chemin)}
        alt={`${produit.nom} : visuel de présentation`}
        width={image.largeur}
        height={image.hauteur}
        fetchPriority="high"
        className="block h-auto w-full"
      />
    </div>
  ) : (
    <div className="overflow-hidden rounded-2xl border border-filet bg-white shadow-[0_40px_80px_-40px_rgba(31,63,191,0.55)] transition-transform duration-300 group-hover:-translate-y-1.5">
      {/* Barre du navigateur */}
      <div className="flex items-center gap-3 border-b border-filet bg-fond-doux px-4 py-3">
        <span aria-hidden="true" className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-bleu-vif" />
          <span className="h-2.5 w-2.5 rounded-full bg-sarcelle" />
          <span className="h-2.5 w-2.5 rounded-full bg-filet" />
        </span>
        {domaine && (
          <span className="mx-auto truncate rounded-full bg-white px-4 py-1 text-xs text-texte-secondaire">{domaine}</span>
        )}
      </div>
      <img
        src={fichier(chemin)}
        alt={`Interface de ${produit.nom}`}
        width={image.largeur}
        height={image.hauteur}
        fetchPriority="high"
        className="block h-auto w-full"
      />
    </div>
  );

  if (!produit.url) return cadre;

  return (
    <a href={produit.url} rel="noopener" className={`group relative block rounded-3xl ${visuel ? "max-w-xl" : ""}`}>
      {cadre}
      <span className={`${visuel ? "mt-5" : "absolute bottom-5 right-5"} inline-flex items-center gap-2 rounded-full bg-bleu px-5 py-2.5 font-bold text-white shadow-lg transition-colors group-hover:bg-bleu-vif`}>
        Accéder à {produit.nom} <Fleche />
      </span>
    </a>
  );
}
