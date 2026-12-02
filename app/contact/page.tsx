import { FormulaireContact } from "@/components/FormulaireContact";
import { Titre } from "@/components/Titre";
import { CONTACT_EMAIL, WHATSAPP } from "@/config/site";
import { balises } from "@/lib/meta";
import { lienWhatsApp } from "@/lib/site";

export const metadata = balises({
  titre: "Contact",
  description: "Parlons de votre entreprise ou de votre école. Nous répondons sous 48 heures.",
  chemin: "/contact/",
});

export default function Contact() {
  return (
    <>
      <section className="bg-fond-doux">
        <div className="page py-14 sm:py-20">
          <h1 className="text-4xl font-bold leading-tight text-bleu sm:text-5xl">Contact</h1>
          <p className="mt-5 text-lg sm:text-xl">Nous répondons sous 48 heures.</p>
        </div>
      </section>

      <div className="page grid gap-14 py-14 sm:py-20 lg:grid-cols-[3fr_2fr] lg:gap-20">
        {CONTACT_EMAIL && (
          <section aria-labelledby="ecrire">
            <Titre id="ecrire">Nous écrire</Titre>
            <div className="mt-8">
              <FormulaireContact />
            </div>
          </section>
        )}

        <div className="grid content-start gap-10">
          {WHATSAPP && (
            <section aria-labelledby="whatsapp">
              <Titre id="whatsapp">WhatsApp</Titre>
              <p className="mt-6 text-lg">{WHATSAPP}</p>
              <a href={lienWhatsApp()} className="bouton bouton-contour mt-4" rel="noopener">
                Écrire sur WhatsApp
              </a>
            </section>
          )}

          {CONTACT_EMAIL && (
            <section aria-labelledby="email">
              <Titre id="email">E-mail</Titre>
              <a href={`mailto:${CONTACT_EMAIL}`} className="lien mt-6 inline-flex min-h-11 items-center break-all text-lg">
                {CONTACT_EMAIL}
              </a>
            </section>
          )}
        </div>
      </div>
    </>
  );
}
