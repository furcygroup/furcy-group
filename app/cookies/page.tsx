import { PageLegale } from "@/components/PageLegale";
import { BRAND_NAME, CONTACT_EMAIL } from "@/config/site";
import { balises } from "@/lib/meta";

export const metadata = balises({
  titre: "Politique des cookies",
  description: `Politique des cookies du site de ${BRAND_NAME}.`,
  chemin: "/cookies/",
});

export default function Cookies() {
  return (
    <PageLegale titre="Politique des cookies">
      <h2>Que sont les cookies ?</h2>
      <p>
        Les cookies sont de petits fichiers texte déposés sur votre appareil lors de la visite d'un site. Ils permettent
        de stocker des informations temporaires.
      </p>

      <h2>Cookies utilisés</h2>
      <p>
        Ce site ne dépose aucun cookie. Aucun cookie publicitaire, de traçage ou de réseau social n'est utilisé.
      </p>

      <h2>Mesure d'audience</h2>
      <p>
        Pour savoir quelles pages sont consultées, le site utilise Vercel Web Analytics, un outil de mesure d'audience
        sans cookie. Il ne conserve aucune donnée permettant de vous identifier : les visites sont comptées de façon
        anonyme et agrégée, et rien n'est enregistré sur votre appareil.
      </p>

      {CONTACT_EMAIL && (
        <>
          <h2>Contact</h2>
          <p>
            Pour toute question concernant les cookies, écrivez-nous à{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </>
      )}
    </PageLegale>
  );
}
