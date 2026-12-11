import { estPlaceReservee, type Membre } from "@/config/equipe";
import { imageVersionnee, lireImage } from "@/lib/images";

const initiales = (nom: string) =>
  nom
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((partie) => partie[0].toUpperCase())
    .join("");

const cadre = "aspect-square w-full overflow-hidden rounded-2xl";

/* Silhouette neutre d'une place réservée (membre pas encore nommé). */
const Silhouette = () => (
  <span
    aria-hidden="true"
    className={`${cadre} flex items-end justify-center border-2 border-dashed border-filet bg-[linear-gradient(160deg,#f4f8fc,#e9f1f8)]`}
  >
    <svg viewBox="0 0 100 100" className="h-4/5 w-4/5 text-[#c9d6e3]" fill="currentColor">
      <circle cx="50" cy="38" r="18" />
      <path d="M14 100c0-22 16-36 36-36s36 14 36 36Z" />
    </svg>
  </span>
);

/* Initiales sur un fond aux couleurs du logo, quand le membre n'a pas encore de photo. */
const Initiales = ({ nom }: { nom: string }) => (
  <span
    aria-hidden="true"
    className={`${cadre} relative isolate flex items-center justify-center bg-[linear-gradient(140deg,var(--color-bleu)_0%,var(--color-bleu-vif)_60%,var(--color-sarcelle)_100%)] text-4xl font-bold tracking-wide text-white sm:text-5xl`}
  >
    <span className="absolute -right-6 -top-6 -z-10 h-24 w-24 rounded-full bg-white/10" />
    {initiales(nom)}
  </span>
);

/* Portrait (ou initiales, ou silhouette), puis nom et fonction centrés dessous. */
function CarteMembre({ membre }: { membre: Membre }) {
  const reservee = estPlaceReservee(membre);
  const photo = !reservee && membre.photo ? lireImage(membre.photo) : null;
  return (
    <li className="group text-center">
      {reservee ? (
        <Silhouette />
      ) : photo && membre.photo ? (
        <img
          src={imageVersionnee(membre.photo)}
          alt={`Portrait de ${membre.nom}`}
          width={photo.largeur}
          height={photo.hauteur}
          loading="lazy"
          decoding="async"
          className={`${cadre} bg-fond-doux object-cover transition-transform duration-500 group-hover:scale-[1.02]`}
        />
      ) : (
        <Initiales nom={membre.nom} />
      )}
      <p className={`mt-5 text-lg font-bold ${reservee ? "text-texte-secondaire" : "text-bleu"}`}>
        {reservee ? "Nom à venir" : membre.nom}
      </p>
      {(membre.fonction || reservee) && (
        <p className="mt-1 text-sm text-texte-secondaire">{membre.fonction || "Fonction à venir"}</p>
      )}
    </li>
  );
}

export function GrilleMembres({ membres }: { membres: Membre[] }) {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-10 sm:gap-x-8 md:grid-cols-3 lg:grid-cols-4">
      {membres.map((membre, rang) => (
        <CarteMembre key={membre.nom || `place-${rang}`} membre={membre} />
      ))}
    </ul>
  );
}
