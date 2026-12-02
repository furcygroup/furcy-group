"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CONTACT_EMAIL } from "@/config/site";
import { SUJETS } from "@/lib/site";

const etiquette = "block font-bold";
const champ =
  "mt-2 block w-full rounded-lg border border-texte-secondaire bg-white px-3.5 py-3 text-base text-texte placeholder:text-texte-secondaire";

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

      <label className={etiquette}>
        Sujet
        <select
          name="sujet"
          required
          value={sujet}
          onChange={(evenement) => setSujet(evenement.target.value)}
          className={champ}
        >
          <option value="" disabled>
            Choisir un sujet
          </option>
          {SUJETS.map((choix) => (
            <option key={choix.valeur} value={choix.valeur}>
              {choix.libelle}
            </option>
          ))}
        </select>
      </label>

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
