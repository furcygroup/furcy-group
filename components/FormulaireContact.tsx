"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/config/site";
import { SUJETS } from "@/lib/site";

const etiquette = "block font-bold";
const champ =
  "mt-2 block w-full rounded-lg border border-texte-secondaire bg-white px-3.5 py-3 text-base font-normal text-texte transition-colors placeholder:text-texte-secondaire hover:border-texte focus:border-bleu-vif focus:outline-none focus:ring-2 focus:ring-bleu-vif/25";

/*
 * Le site n'a pas de serveur : à l'envoi, le message est préparé dans l'application
 * e-mail de la personne, qui n'a plus qu'à l'envoyer.
 */
export function FormulaireContact() {
  const [sujet, setSujet] = useState("");
  const [prepare, setPrepare] = useState(false);

  /* Sujet présélectionné par les boutons du site : /contact/?sujet=orvyntek */
  useEffect(() => {
    const demande = new URLSearchParams(window.location.search).get("sujet");
    if (demande && SUJETS.some((choix) => choix.valeur === demande)) setSujet(demande);
  }, []);

  const envoyer = (evenement: FormEvent<HTMLFormElement>) => {
    evenement.preventDefault();
    const donnees = new FormData(evenement.currentTarget);
    const lire = (nom: string) => String(donnees.get(nom) ?? "").trim();
    const libelleSujet = SUJETS.find((choix) => choix.valeur === lire("sujet"))?.libelle ?? "";

    const corps = [
      `Nom : ${lire("nom")}`,
      `E-mail : ${lire("email")}`,
      ...(lire("telephone") ? [`Téléphone : ${lire("telephone")}`] : []),
      `Sujet : ${libelleSujet}`,
      "",
      lire("message"),
    ].join("\r\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(libelleSujet)}&body=${encodeURIComponent(corps)}`;
    setPrepare(true);
  };

  return (
    <form onSubmit={envoyer} action={`mailto:${CONTACT_EMAIL}`} method="post" encType="text/plain" className="grid gap-5">
      <label className={etiquette}>
        Nom
        <input name="nom" type="text" autoComplete="name" required className={champ} />
      </label>

      <label className={etiquette}>
        E-mail
        <input name="email" type="email" autoComplete="email" required className={champ} />
      </label>

      <label className={etiquette}>
        Téléphone <span className="font-normal text-texte-secondaire">(facultatif)</span>
        <input name="telephone" type="tel" autoComplete="tel" className={champ} />
      </label>

      {/* Sujet : une rangée de boutons à choisir (boutons radio, utilisables au clavier). */}
      <fieldset>
        <legend className="font-bold">Sujet</legend>
        <div className="mt-3 flex flex-wrap gap-2">
          {SUJETS.map((choix, rang) => (
            <label key={choix.valeur} className="cursor-pointer">
              <input
                type="radio"
                name="sujet"
                value={choix.valeur}
                required={rang === 0}
                checked={sujet === choix.valeur}
                onChange={() => setSujet(choix.valeur)}
                className="peer sr-only"
              />
              <span className="inline-flex min-h-11 items-center rounded-full border border-filet bg-white px-4 font-medium text-texte transition-colors hover:border-bleu-vif hover:text-bleu peer-checked:border-bleu peer-checked:bg-bleu peer-checked:text-white peer-focus-visible:outline-3 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-bleu-vif">
                {choix.libelle}
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <label className={etiquette}>
        Message
        <textarea name="message" rows={6} required className={champ} />
      </label>

      <div>
        <button type="submit" className="bouton bouton-plein w-full sm:w-auto">
          Envoyer le message
        </button>
        <p role="status" className="mt-3 text-sm text-texte-secondaire">
          {prepare
            ? "Votre message est prêt dans votre application e\u2011mail. Il reste à l'envoyer."
            : "Le message s'ouvre dans votre application e\u2011mail, il reste à l'envoyer."}
        </p>
      </div>
    </form>
  );
}
