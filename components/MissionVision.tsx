import { Titre } from "./Titre";

export const MISSION =
  "Donner aux entreprises, aux écoles et à chacun, partout, des outils simples et fiables pour s'organiser, se rencontrer et grandir.";
export const VISION =
  "Un même socle technique, étendu secteur après secteur, au service des personnes comme des organisations.";

/* Mission et vision, en deux colonnes à partir de la tablette. */
export function MissionVision() {
  return (
    <div className="grid gap-12 md:grid-cols-2 md:gap-16">
      <div>
        <Titre>Mission</Titre>
        <p className="mt-6 text-lg">{MISSION}</p>
      </div>
      <div>
        <Titre>Vision</Titre>
        <p className="mt-6 text-lg">{VISION}</p>
      </div>
    </div>
  );
}
