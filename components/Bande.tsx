/* Bande verticale aux deux couleurs du logo, bleu moyen en haut et cyan en bas. */
export function Bande() {
  return (
    <span
      aria-hidden="true"
      className="bande absolute inset-y-0 left-0 w-2 bg-[linear-gradient(to_bottom,var(--color-bleu-vif)_50%,var(--color-sarcelle)_50%)] sm:w-4 lg:w-6"
    />
  );
}
