import type { Membre } from "@/config/equipe";
import { lireImage } from "@/lib/images";
import { fichier } from "@/lib/site";

const initiales = (nom: string) =>
  nom
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((partie) => partie[0].toUpperCase())
    .join("");

/* Portrait carré (ou initiales), nom et fonction centrés dessous. */
function CarteMembre({ membre }: { membre: Membre }) {
  const photo = membre.photo ? lireImage(membre.photo) : null;
  return (
    <li className="text-center">
      {photo && membre.photo ? (
        <img
          src={fichier(membre.photo)}
          alt={`Portrait de ${membre.nom}`}
          width={photo.largeur}
          height={photo.hauteur}
          loading="lazy"
          decoding="async"
          className="aspect-square w-full bg-fond-doux object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex aspect-square w-full items-center justify-center bg-fond-doux text-4xl font-bold text-bleu"
        >
          {initiales(membre.nom)}
        </span>
      )}
      <p className="mt-5 text-lg font-bold">{membre.nom}</p>
      {membre.fonction && <p className="mt-1 text-sm">{membre.fonction}</p>}
    </li>
  );
}

export function GrilleMembres({ membres }: { membres: Membre[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-4">
      {membres.map((membre) => (
        <CarteMembre key={membre.nom} membre={membre} />
      ))}
    </ul>
  );
}
