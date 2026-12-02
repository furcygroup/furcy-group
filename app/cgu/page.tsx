import { PageLegale } from "@/components/PageLegale";
import { BRAND_NAME } from "@/config/site";
import { balises } from "@/lib/meta";

export const metadata = balises({
  titre: "Conditions générales d'utilisation",
  description: `Conditions générales d'utilisation du site de ${BRAND_NAME}.`,
  chemin: "/cgu/",
});

export default function Cgu() {
  return (
    <PageLegale titre="Conditions générales d'utilisation">
      <h2>Objet</h2>
      <p>
        Les présentes conditions générales d'utilisation (CGU) régissent l'accès et l'utilisation du site web de{" "}
        {BRAND_NAME}.
      </p>

      <h2>Acceptation</h2>
      <p>En accédant au site, vous acceptez les présentes CGU. Si vous ne les acceptez pas, veuillez ne pas utiliser le site.</p>

      <h2>Contenu</h2>
      <p>
        Le contenu du site est fourni à titre informatif. {BRAND_NAME} s'efforce de maintenir des informations exactes
        et à jour, sans garantie d'exhaustivité.
      </p>

      <h2>Propriété intellectuelle</h2>
      <p>
        Tous les éléments du site (textes, logos, images, marques) sont la propriété exclusive de {BRAND_NAME}. Toute
        reproduction ou utilisation sans autorisation est interdite.
      </p>

      <h2>Limitation de responsabilité</h2>
      <p>
        {BRAND_NAME} ne saurait être tenue responsable des dommages directs ou indirects liés à l'utilisation du site.
      </p>

      <h2>Modifications</h2>
      <p>
        Les présentes CGU peuvent être modifiées à tout moment. Les utilisateurs sont invités à les consulter
        régulièrement.
      </p>
    </PageLegale>
  );
}
