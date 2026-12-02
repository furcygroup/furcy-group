import type { Produit } from "@/config/produits";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";
import { Diaporama, type Diapo } from "./Diaporama";

/*
 * Les écrans de la plateforme dans un ordinateur portable : l'interface principale
 * (public/captures/), puis les autres écrans (public/ecrans/), qui s'enchaînent comme une vidéo.
 * Avec l'adresse du produit, l'ordinateur mène à son site. Rien n'est affiché sans image.
 */
export function ApercuPlateforme({ produit }: { produit: Produit }) {
  const sources = [
    ...(produit.apercu ? [{ chemin: `/captures/${produit.apercu}`, legende: "accueil" }] : []),
    ...(produit.ecrans ?? []).map((ecran) => ({ chemin: `/ecrans/${ecran.fichier}`, legende: ecran.legende.toLowerCase() })),
  ];

  const diapos: Diapo[] = sources.flatMap(({ chemin, legende }) => {
    const image = lireImage(chemin);
    return image
      ? [{ src: fichier(chemin), alt: `${produit.nom} : ${legende}`, largeur: image.largeur, hauteur: image.hauteur }]
      : [];
  });
  const telephones: Diapo[] = (produit.ecransMobile ?? []).flatMap((ecran) => {
    const chemin = `/ecrans-mobile/${ecran.fichier}`;
    const image = lireImage(chemin);
    return image
      ? [{ src: fichier(chemin), alt: `${produit.nom} sur téléphone : ${ecran.legende.toLowerCase()}`, largeur: image.largeur, hauteur: image.hauteur }]
      : [];
  });
  if (diapos.length === 0) return null;

  return <Diaporama diapos={diapos} telephones={telephones} nom={produit.nom} lien={produit.url || undefined} />;
}
