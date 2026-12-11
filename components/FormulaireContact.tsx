"use client";

import { useEffect, useState, type FormEvent } from "react";
import { track } from "@vercel/analytics";
import { CONTACT_EMAIL, WHATSAPP } from "@/config/site";
import { SUJETS, lienWhatsApp } from "@/lib/site";

const etiquette = "block font-bold";
const champ =
  "mt-2 block w-full rounded-lg border border-texte-secondaire bg-white px-3.5 py-3 text-base font-normal text-texte transition-colors placeholder:text-texte-secondaire hover:border-texte focus:border-bleu-vif focus:outline-none focus:ring-2 focus:ring-bleu-vif/25";

/*
 * Le site n'a pas de serveur : à l'envoi, le message est préparé tout rempli, au choix
 * dans WhatsApp ou dans l'application e-mail de la personne, qui n'a plus qu'à l'envoyer.
 * Un canal vide dans config/site.ts n'a pas de bouton.
 */
export function FormulaireContact() {
  const [sujet, setSujet] = useState("");
  const [prepare, setPrepare] = useState<"" | "whatsapp" | "email">("");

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

    // Le bouton cliqué choisit le canal ; avec la touche Entrée, le premier proposé.
    const bouton = (evenement.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const canal = bouton?.value === "email" || !WHATSAPP ? "email" : "whatsapp";
    if (canal === "whatsapp") {
      window.open(`${lienWhatsApp()}?text=${encodeURIComponent(corps)}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(libelleSujet)}&body=${encodeURIComponent(corps)}`;
    }
    // Statistique anonyme : combien de messages sont préparés, et par quel canal (aucun contenu envoyé).
    track("Message préparé", { canal, sujet: lire("sujet") });
    setPrepare(canal);
  };

  return (
    <form onSubmit={envoyer} className="grid gap-5">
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
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          {WHATSAPP && (
            <button type="submit" value="whatsapp" className="bouton bouton-plein w-full gap-2 sm:w-auto">
              <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.4.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.1-1.2l-.4-.2Z" />
              </svg>
              Envoyer sur WhatsApp
            </button>
          )}
          {CONTACT_EMAIL && (
            <button type="submit" value="email" className={`bouton ${WHATSAPP ? "bouton-contour" : "bouton-plein"} w-full sm:w-auto`}>
              Envoyer par e&#8209;mail
            </button>
          )}
        </div>
        <p role="status" className="mt-3 text-sm text-texte-secondaire">
          {prepare === "whatsapp"
            ? "Votre message est prêt dans WhatsApp. Il reste à l'envoyer."
            : prepare === "email"
              ? "Votre message est prêt dans votre application e\u2011mail. Il reste à l'envoyer."
              : "Votre message s'ouvre tout rempli, il reste à l'envoyer."}
        </p>
      </div>
    </form>
  );
}
