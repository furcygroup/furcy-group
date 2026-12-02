/*
 * Rubans décoratifs tirés du « S » du logo : ils se dessinent à l'ouverture,
 * puis ondulent lentement. Immobiles si le visiteur a demandé de réduire les animations.
 */
const COURBES = [
  { d: "M760 70C520 70 300 110 300 230S560 360 560 470 330 600 40 600", couleur: "var(--color-bleu-vif)", epaisseur: 34, opacite: 0.95 },
  { d: "M760 130C540 130 360 160 360 250S600 370 600 480 380 640 60 660", couleur: "var(--color-sarcelle)", epaisseur: 26, opacite: 0.9 },
  { d: "M760 20C500 20 250 70 250 210S520 350 520 460 290 560 0 550", couleur: "#ffffff", epaisseur: 3, opacite: 0.55 },
  { d: "M760 190C560 190 410 220 410 280S640 380 640 490 430 690 90 720", couleur: "#ffffff", epaisseur: 2, opacite: 0.35 },
  { d: "M760 -30C470 -30 200 30 200 190S480 340 480 450 250 520 -40 500", couleur: "var(--color-sarcelle)", epaisseur: 2, opacite: 0.5 },
];

export function Rubans({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 760 720" fill="none" preserveAspectRatio="xMaxYMid slice" className={`rubans ${className}`}>
      <g className="rubans-flottent">
        {COURBES.map((courbe, rang) => (
          <path
            key={rang}
            d={courbe.d}
            pathLength={1}
            stroke={courbe.couleur}
            strokeWidth={courbe.epaisseur}
            strokeOpacity={courbe.opacite}
            strokeLinecap="round"
            className="ruban"
            style={{ animationDelay: `${0.15 + rang * 0.12}s` }}
          />
        ))}
      </g>
    </svg>
  );
}
