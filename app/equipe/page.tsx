import { EnTetePage } from "@/components/EnTetePage";
import { Lien } from "@/components/Lien";
import { Titre } from "@/components/Titre";
import { CHIFFRES, MERE, BRANCHES } from "@/config/groupe";
import { MEMBRES, type CleBranche, type Membre } from "@/config/equipe";
import { BRAND_NAME } from "@/config/site";
import { lireImage } from "@/lib/images";
import { balises } from "@/lib/meta";
import { fichier, lienContact } from "@/lib/site";

const INVITATION = `${BRAND_NAME} est ouverte aux talents et aux partenaires qui veulent construire avec nous.`;

export const metadata = balises({ titre: "Équipe", description: INVITATION, chemin: "/equipe/" });

const ORDRE: { cle: CleBranche; nom: string }[] = [
  { cle: "groupe", nom: MERE.nom },
  ...BRANCHES.map((branche) => ({ cle: branche.slug as CleBranche, nom: branche.nom })),
];

const initiales = (nom: string) =>
  nom
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((partie) => partie[0].toUpperCase())
    .join("");

function CarteMembre({ membre }: { membre: Membre }) {
  const photo = membre.photo ? lireImage(membre.photo) : null;
  return (
    <li className="flex flex-col items-center text-center">
      {photo && membre.photo ? (
        <img
          src={fichier(membre.photo)}
          alt=""
          width={photo.largeur}
          height={photo.hauteur}
          loading="lazy"
          decoding="async"
          className="h-28 w-28 rounded-full border border-filet object-cover"
        />
      ) : (
        <span
          aria-hidden="true"
          className="flex h-28 w-28 items-center justify-center rounded-full bg-fond-doux text-2xl font-bold text-bleu"
        >
          {initiales(membre.nom)}
        </span>
      )}
      <p className="mt-4 font-bold">{membre.nom}</p>
      {membre.fonction && <p className="text-sm text-texte-secondaire">{membre.fonction}</p>}
    </li>
  );
}

export default function Equipe() {
  const effectif = CHIFFRES.find((chiffre) => chiffre.libelle.startsWith("membres"));
  const groupes = ORDRE.map((groupe) => ({
    ...groupe,
    membres: MEMBRES.filter((membre) => membre.branche === groupe.cle && membre.nom.trim()),
  })).filter((groupe) => groupe.membres.length > 0);

  return (
    <>
      <EnTetePage titre="Équipe">
        {effectif?.valeur && (
          <p>
            <strong className="text-bleu">{effectif.valeur}</strong> {effectif.libelle}, répartis dans les quatre
            branches du groupe.
          </p>
        )}
      </EnTetePage>

      {groupes.map((groupe, index) => (
        <section key={groupe.cle} aria-labelledby={`equipe-${groupe.cle}`}>
          <div className={`page py-14 sm:py-16 ${index > 0 ? "border-t border-filet" : ""}`}>
            <Titre id={`equipe-${groupe.cle}`}>{groupe.nom}</Titre>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
              {groupe.membres.map((membre) => (
                <CarteMembre key={membre.nom} membre={membre} />
              ))}
            </ul>
          </div>
        </section>
      ))}

      {/* Nous rejoindre */}
      <section aria-labelledby="rejoindre" className="bg-fond-doux">
        <div className="page py-16 sm:py-20">
          <Titre id="rejoindre">Nous rejoindre</Titre>
          <p className="mt-6 max-w-2xl text-lg">{INVITATION}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Lien href={lienContact("rejoindre")} className="bouton bouton-plein">
              Rejoindre l'équipe
            </Lien>
            <Lien href={lienContact("partenariat")} className="bouton bouton-contour">
              Proposer une collaboration
            </Lien>
          </div>
        </div>
      </section>
    </>
  );
}
