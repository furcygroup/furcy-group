import { lienContact } from "@/lib/site";
import { Lien } from "./Lien";

export function BandeauFinal() {
  return (
    <section className="bg-bleu text-white">
      <div className="page flex flex-col items-start gap-6 py-14 sm:py-16 md:flex-row md:items-center md:justify-between">
        <h2 className="max-w-xl text-2xl font-bold leading-tight sm:text-3xl">
          Parlons de votre entreprise ou de votre école
        </h2>
        <Lien href={lienContact()} className="bouton bouton-clair shrink-0">
          Nous contacter
        </Lien>
      </div>
    </section>
  );
}
