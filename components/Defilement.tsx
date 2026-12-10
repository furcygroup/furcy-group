/*
 * Bande qui défile sans fin sous l'ouverture : les métiers et les produits du groupe.
 * Le contenu est doublé pour boucler ; la copie est cachée aux lecteurs d'écran.
 * Immobile si le visiteur a demandé de réduire les animations.
 */
const Etoile = () => (
  <svg aria-hidden="true" viewBox="0 0 16 16" className="h-3.5 w-3.5 shrink-0 text-sarcelle" fill="currentColor">
    <path d="M8 0l1.8 6.2L16 8l-6.2 1.8L8 16l-1.8-6.2L0 8l6.2-1.8z" />
  </svg>
);

export function Defilement({ mots }: { mots: string[] }) {
  const ligne = (cache: boolean) => (
    <ul aria-hidden={cache || undefined} className="flex shrink-0 items-center gap-10 pr-10">
      {mots.map((mot) => (
        <li key={mot} className="flex items-center gap-10 whitespace-nowrap">
          <span>{mot}</span>
          <Etoile />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="defilement overflow-hidden border-y border-white/10 bg-[#0f2442] py-5 text-lg font-semibold tracking-tight text-white/85 sm:text-xl">
      <div className="defilement-masque">
        <div className="defilement-piste flex w-max">
          {ligne(false)}
          {ligne(true)}
        </div>
      </div>
    </div>
  );
}
