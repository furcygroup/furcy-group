import type { Actualite } from "@/lib/actualites";
import { dateLisible } from "@/lib/actualites";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";
import { Lien } from "./Lien";

/* Carte d'un article : image si elle existe, date, titre, résumé. Toute la carte est cliquable. */
export function CarteActualite({ article }: { article: Actualite }) {
  const image = article.image ? lireImage(article.image) : null;
  return (
    <li className="carte relative flex flex-col overflow-hidden rounded-xl border border-filet bg-white">
      {image && (
        <img
          src={fichier(article.image)}
          alt=""
          width={image.largeur}
          height={image.hauteur}
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full bg-fond-doux object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <time dateTime={article.date} className="text-sm font-medium text-sarcelle-fonce">
          {dateLisible(article.date)}
        </time>
        <h3 className="mt-2 text-xl font-bold leading-snug text-bleu">
          <Lien href={`/actualites/${article.slug}/`} className="after:absolute after:inset-0 transition-colors hover:text-bleu-vif">
            {article.titre}
          </Lien>
        </h3>
        {article.resume && <p className="mt-3">{article.resume}</p>}
      </div>
    </li>
  );
}
