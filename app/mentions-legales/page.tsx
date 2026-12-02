import { lignesLegales } from "@/components/PiedDePage";
import { PageLegale } from "@/components/PageLegale";
import { BRAND_NAME, CONTACT_EMAIL, HEBERGEUR } from "@/config/site";
import { balises } from "@/lib/meta";

export const metadata = balises({
  titre: "Mentions légales",
  description: `Mentions légales du site de ${BRAND_NAME}.`,
  chemin: "/mentions-legales/",
});

export default function MentionsLegales() {
  // TODO : compléter LEGAL dans config/site.ts pour afficher l'identité légale de l'éditeur.
  const legal = lignesLegales();

  return (
    <PageLegale titre="Mentions légales">
      <h2>Éditeur du site</h2>
      <p>
        <strong>{BRAND_NAME}</strong>
        {CONTACT_EMAIL && (
          <>
            <br />
            Contact : <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </>
        )}
        {legal.map(([libelle, valeur]) => (
          <span key={libelle}>
            <br />
            {libelle} : {valeur}
          </span>
        ))}
      </p>

      <h2>Directeur de la publication</h2>
      <p>{BRAND_NAME}, direction collective.</p>

      {HEBERGEUR && (
        <>
          <h2>Hébergement</h2>
          <p>Site hébergé par {HEBERGEUR}.</p>
        </>
      )}

      <h2>Propriété intellectuelle</h2>
      <p>
        L'ensemble du contenu du site (textes, images, logos, marques) est la propriété exclusive de {BRAND_NAME}, sauf
        mention contraire. Toute reproduction ou utilisation sans autorisation est interdite.
      </p>

      <h2>Responsabilité</h2>
      <p>
        {BRAND_NAME} s'efforce d'assurer l'exactitude des informations publiées, mais ne saurait être tenue responsable
        des erreurs, omissions ou des résultats d'une mauvaise interprétation des informations.
      </p>

      <h2>Protection des données</h2>
      <p>
        Le formulaire de contact prépare un e-mail dans votre application de messagerie. Ce site n'utilise aucune base
        de données. Conformément à la réglementation en vigueur, vous disposez d'un droit d'accès, de rectification et
        de suppression de vos données.
        {CONTACT_EMAIL && (
          <>
            {" "}
            Pour l'exercer, contactez-nous à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </>
        )}
      </p>
    </PageLegale>
  );
}
