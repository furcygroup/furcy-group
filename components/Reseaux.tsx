import type { ReactNode } from "react";
import { CONTACT_EMAIL, RESEAUX, WHATSAPP } from "@/config/site";
import { lienWhatsApp } from "@/lib/site";

/* Icônes au trait, d'une seule couleur. */
const ICONES: Record<string, ReactNode> = {
  whatsapp: (
    <>
      <path d="M4 20l1.3-4A8 8 0 1 1 8.4 19z" />
      <path d="M9 9.5c.3 2.4 2.2 4.4 4.6 4.9l1-1.2 1.9.9" />
    </>
  ),
  email: <path d="M3 6h18v12H3zM3 7l9 6 9-6" />,
  facebook: <path d="M14 21v-7h2.5l.5-3H14V9.5c0-.9.4-1.5 1.6-1.5H17V5.3A18 18 0 0 0 14.9 5C12.7 5 11 6.4 11 8.9V11H8.5v3H11v7" />,
  instagram: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="4.5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="16.8" cy="7.2" r=".6" fill="currentColor" />
    </>
  ),
  linkedin: (
    <>
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M8 10.5V16M8 8v.01M11.5 16v-5.5M11.5 13c0-1.6 1-2.6 2.3-2.6S16 11.3 16 13v3" />
    </>
  ),
  tiktok: <path d="M13 4v10.5a3.5 3.5 0 1 1-3.5-3.5M13 4c.3 2.4 2 4.1 4.5 4.3" />,
  x: <path d="M5 5l14 14M19 5l-5.6 6.4M10.6 13.6 5 20" />,
  youtube: (
    <>
      <rect x="3" y="6" width="18" height="12" rx="3.5" />
      <path d="M10.5 9.5v5l4-2.5z" fill="currentColor" />
    </>
  ),
};

const LIBELLES: Record<string, string> = {
  whatsapp: "WhatsApp",
  email: "E-mail",
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
  tiktok: "TikTok",
  x: "X",
  youtube: "YouTube",
};

/*
 * Icônes des réseaux : seuls ceux qui ont une adresse dans config/site.ts sont affichés.
 * Par défaut, les réseaux du groupe avec WhatsApp et l'e-mail.
 */
export function Reseaux({
  reseaux = RESEAUX,
  avecContact = true,
  nom = "",
}: {
  reseaux?: Record<string, string>;
  avecContact?: boolean;
  nom?: string;
}) {
  const liens = [
    ...(avecContact && WHATSAPP ? [["whatsapp", lienWhatsApp()]] : []),
    ...(avecContact && CONTACT_EMAIL ? [["email", `mailto:${CONTACT_EMAIL}`]] : []),
    ...Object.entries(reseaux).filter(([, adresse]) => adresse.trim()),
  ];
  if (liens.length === 0) return null;

  return (
    <ul className="-ml-2.5 mt-4 flex flex-wrap gap-1">
      {liens.map(([cle, adresse]) => (
        <li key={cle}>
          <a
            href={adresse}
            aria-label={nom ? `${nom} sur ${LIBELLES[cle]}` : LIBELLES[cle]}
            rel="noopener"
            className="flex h-11 w-11 items-center justify-center rounded-full text-texte-secondaire hover:bg-fond-doux hover:text-bleu"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {ICONES[cle]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
