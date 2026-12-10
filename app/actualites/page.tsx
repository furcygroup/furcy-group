import { CarteActualite } from "@/components/CarteActualite";
import { EnTetePage } from "@/components/EnTetePage";
import { BRAND_NAME } from "@/config/site";
import { actualites } from "@/lib/actualites";
import { balises } from "@/lib/meta";
import { fichier } from "@/lib/site";

export const metadata = balises({
  titre: "Actualités",
  description: `Les actualités de ${BRAND_NAME} et de ses produits.`,
  chemin: "/actualites/",
});

export default function Actualites() {
  const articles = actualites();
  // Pas encore d'article : la page n'est liée nulle part et renvoie vers l'accueil.
  // TODO : publier le premier article dans content/actualites/ (voir LISEZMOI.md).
  if (articles.length === 0) {
    return (
      <>
        <meta name="robots" content="noindex" />
        <meta httpEquiv="refresh" content={`0;url=${fichier("/")}`} />
      </>
    );
  }

  return (
    <>
      <EnTetePage titre="Actualités">
        <p>Les actualités du groupe et de ses produits.</p>
      </EnTetePage>

      <div className="page py-14 sm:py-20">
        <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {articles.map((article) => (
            <CarteActualite key={article.slug} article={article} />
          ))}
        </ul>
      </div>
    </>
  );
}
