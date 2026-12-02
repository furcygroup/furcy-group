import { notFound } from "next/navigation";
import { Bande } from "@/components/Bande";
import { Lien } from "@/components/Lien";
import { actualites, dateLisible } from "@/lib/actualites";
import { lireImage } from "@/lib/images";
import { balises } from "@/lib/meta";
import { fichier } from "@/lib/site";

// Aucune page n'est générée à la demande : seulement les articles présents.
export const dynamicParams = false;

// Sans article, une adresse témoin évite une erreur de construction ; elle renvoie « page introuvable ».
const TEMOIN = "aucune";

export function generateStaticParams() {
  const articles = actualites();
  return articles.length > 0 ? articles.map((article) => ({ slug: article.slug })) : [{ slug: TEMOIN }];
}

const trouver = async (params: Promise<{ slug: string }>) => {
  const { slug } = await params;
  return actualites().find((article) => article.slug === slug);
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const article = await trouver(params);
  if (!article) return { title: "Page introuvable", robots: { index: false } };
  return balises({ titre: article.titre, description: article.resume || article.titre, chemin: `/actualites/${article.slug}/` });
}

export default async function Article({ params }: { params: Promise<{ slug: string }> }) {
  const article = await trouver(params);
  if (!article) notFound();
  const image = article.image ? lireImage(article.image) : null;

  return (
    <article>
      <header className="relative border-b border-filet bg-white">
        <Bande />
        <div className="entree page max-w-4xl py-14 sm:py-20">
          <p className="text-sm font-bold uppercase tracking-wide">
            <Lien href="/actualites/" className="text-sarcelle-fonce underline-offset-4 hover:underline">
              Actualités
            </Lien>
          </p>
          <h1 className="mt-2 text-3xl font-bold leading-tight text-bleu sm:text-5xl">
            {article.titre}
            <span aria-hidden="true" className="mt-5 block h-1 w-20 rounded-full bg-bleu-vif" />
          </h1>
          <time dateTime={article.date} className="mt-5 block text-texte-secondaire">
            {dateLisible(article.date)}
          </time>
        </div>
      </header>

      <div className="page max-w-4xl py-12 sm:py-16">
        {image && (
          <img
            src={fichier(article.image)}
            alt=""
            width={image.largeur}
            height={image.hauteur}
            className="mb-10 h-auto w-full rounded-lg border border-filet"
          />
        )}
        <div
          className="max-w-3xl text-lg [&_a]:font-bold [&_a]:text-bleu [&_a]:underline [&_a]:underline-offset-4 [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-bleu [&_h3]:mt-8 [&_h3]:text-xl [&_h3]:font-bold [&_img]:my-8 [&_img]:rounded-lg [&_li]:mt-1 [&_ol]:mt-4 [&_ol]:list-decimal [&_ol]:pl-6 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6"
          dangerouslySetInnerHTML={{ __html: article.html }}
        />
        <Lien href="/actualites/" className="lien mt-12 inline-flex min-h-11 items-center">
          Toutes les actualités
        </Lien>
      </div>
    </article>
  );
}
