import { Lien } from "@/components/Lien";
import { PageLegale } from "@/components/PageLegale";
import { BRAND_NAME, CONTACT_EMAIL } from "@/config/site";
import { balises } from "@/lib/meta";

export const metadata = balises({
  titre: "Politique de confidentialité",
  description: `Politique de confidentialité du site de ${BRAND_NAME}.`,
  chemin: "/confidentialite/",
});

export default function Confidentialite() {
  return (
    <PageLegale titre="Politique de confidentialité">
      <h2>Collecte des données</h2>
      <p>
        {BRAND_NAME} traite les données personnelles que vous fournissez volontairement via le formulaire de contact :
        nom, adresse e-mail, numéro de téléphone facultatif, sujet et message.
      </p>

      <h2>Utilisation des données</h2>
      <p>
        Vos données sont utilisées uniquement pour répondre à vos demandes. Nous ne revendons ni ne partageons vos
        données avec des tiers.
      </p>

      <h2>Fonctionnement du formulaire</h2>
      <p>
        Le site fonctionne sans serveur de formulaire. Lors d'un envoi, il prépare un e-mail vers {BRAND_NAME} dans
        votre application de messagerie. Rien n'est conservé par le site.
      </p>

      <h2>Durée de conservation</h2>
      <p>
        Les e-mails reçus sont conservés pendant une durée maximale de 3 ans après le dernier contact, sauf obligation
        légale différente.
      </p>

      <h2>Vos droits</h2>
      <p>
        Conformément à la réglementation en vigueur, vous disposez d'un droit d'accès, de rectification et de
        suppression de vos données.
        {CONTACT_EMAIL && (
          <>
            {" "}
            Pour les exercer, contactez-nous à <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </>
        )}
      </p>

      <h2>Cookies et mesure d'audience</h2>
      <p>
        Ce site ne dépose aucun cookie. Les visites sont comptées de façon anonyme, sans cookie, avec Vercel Web
        Analytics. Voir notre{" "}
        <Lien href="/cookies/">politique des cookies</Lien>.
      </p>
    </PageLegale>
  );
}
