import { EnTetePage } from "@/components/EnTetePage";
import { Lien } from "@/components/Lien";
import { BRAND_NAME } from "@/config/site";
import { documentsPresents } from "@/lib/documents";
import { balises } from "@/lib/meta";
import { fichier, lienContact } from "@/lib/site";

export const metadata = balises({
  titre: "Documents",
  description: `Documents publics de ${BRAND_NAME}, à télécharger au format PDF.`,
  chemin: "/documents/",
});

const Telecharger = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.6">
    <circle cx="12" cy="12" r="10" />
    <path d="m8 11 4 4 4-4M12 7v8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function Documents() {
  const documents = documentsPresents();

  return (
    <>
      <EnTetePage titre="Documents">
        <p>Les documents fondamentaux du groupe, à télécharger.</p>
      </EnTetePage>

      <div className="page py-14 sm:py-20">
        {documents.length === 0 && (
          // TODO : déposer les versions publiques adoptées (config/documents.ts et public/documents/).
          <div className="max-w-2xl">
            <p className="text-lg">Les documents fondamentaux du groupe seront publiés ici après leur adoption.</p>
            <Lien href={lienContact()} className="bouton bouton-contour mt-8">
              Nous contacter
            </Lien>
          </div>
        )}
        <ul className="grid gap-6 empty:hidden md:grid-cols-2">
          {documents.map((document) => (
            <li key={document.fichier} className="flex flex-col rounded-lg bg-fond-doux p-8">
              <h2 className="text-2xl font-bold text-bleu">{document.titre}</h2>
              {document.description && <p className="mt-4 text-lg">{document.description}</p>}
              <a
                href={fichier(`/documents/${document.fichier}`)}
                download
                className="mt-8 inline-flex min-h-11 items-center gap-3 self-start font-bold text-bleu underline-offset-4 hover:underline"
              >
                <Telecharger />
                Télécharger au format PDF
                <span className="font-normal text-texte-secondaire">({document.poids})</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
