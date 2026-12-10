import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

/* Icône de chaque produit, dans une pastille aux couleurs du logo. */
const ICONES: Record<string, React.ReactNode> = {
  // Chantier : immeuble en construction et grue
  orvyntek: (
    <>
      <path d="M4 20h16M6 20V10h6v10M9 13v.01M9 16v.01" />
      <path d="M14 20V4l6 3M14 7h6M18 7v4" />
    </>
  ),
  // École
  "biz-all": (
    <>
      <path d="M3 9l9-5 9 5-9 5z" />
      <path d="M7 11.5V16c1.5 1.5 3 2 5 2s3.5-.5 5-2v-4.5M21 9v6" />
    </>
  ),
  // Étudiants
  studynk: (
    <>
      <circle cx="9" cy="8.5" r="3" />
      <circle cx="16.5" cy="9.5" r="2.4" />
      <path d="M3.5 19c.6-3 2.8-4.6 5.5-4.6s4.9 1.6 5.5 4.6M14.5 14.6c2.6-.4 4.9 1 5.5 3.9" />
    </>
  ),
};

export function IconeProduit({ slug, logo, taille = "h-14 w-14" }: { slug: string; logo?: string; taille?: string }) {
  // Logo officiel du produit quand il existe.
  if (logo && lireImage(logo)) {
    return (
      <img src={fichier(logo)} alt="" width={128} height={128} aria-hidden="true" className={`pastille shrink-0 rounded-2xl ${taille}`} />
    );
  }
  if (!ICONES[slug]) return null;
  return (
    <span
      aria-hidden="true"
      className={`pastille flex shrink-0 items-center justify-center rounded-2xl bg-[linear-gradient(135deg,var(--color-bleu-vif)_0%,var(--color-bleu-vif)_50%,var(--color-sarcelle)_50%)] text-white ${taille}`}
    >
      <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        {ICONES[slug]}
      </svg>
    </span>
  );
}
