import { CarteActualite } from "@/components/CarteActualite";
import { EnTetePage } from "@/components/EnTetePage";
import { Lien } from "@/components/Lien";
import { BRAND_NAME, WHATSAPP } from "@/config/site";
import { actualites } from "@/lib/actualites";
import { balises } from "@/lib/meta";
import { lienContact, lienWhatsApp } from "@/lib/site";

export const metadata = balises({
  titre: "Actualités",
  description: `Les actualités de ${BRAND_NAME} et de ses produits.`,
  chemin: "/actualites/",
});

export default function Actualites() {
  const articles = actualites();

  return (
    <>
      <EnTetePage titre="Actualités">
        <p>Les actualités du groupe et de ses produits.</p>
      </EnTetePage>

      <div className="page py-14 sm:py-20">
        {articles.length > 0 ? (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <CarteActualite key={article.slug} article={article} />
            ))}
          </ul>
        ) : (
          // TODO : publier le premier article dans content/actualites/ (voir LISEZMOI.md).
          <div className="max-w-2xl">
            <p className="text-lg">Les premières actualités seront publiées ici.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {WHATSAPP && (
                <a href={lienWhatsApp()} className="bouton bouton-plein" rel="noopener">
                  Nous écrire sur WhatsApp
                </a>
              )}
              <Lien href={lienContact()} className="bouton bouton-contour">
                Nous contacter
              </Lien>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
