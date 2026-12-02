import { Lien } from "@/components/Lien";
import { BRAND_NAME } from "@/config/site";

export const metadata = { title: `Page introuvable | ${BRAND_NAME}`, robots: { index: false } };

export default function Introuvable() {
  return (
    <div className="page py-20 sm:py-28">
      <h1 className="text-4xl font-bold leading-tight text-bleu">Page introuvable</h1>
      <p className="mt-5 text-lg">Cette page n'existe pas ou a été déplacée.</p>
      <Lien href="/" className="bouton bouton-plein mt-8">
        Retour à l'accueil
      </Lien>
    </div>
  );
}
