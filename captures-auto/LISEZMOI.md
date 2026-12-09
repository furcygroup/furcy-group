# Captures automatiques des applications

Chaque semaine (lundi matin), GitHub ouvre les applications avec un compte de démonstration,
prend les captures listées ici et remplace les images du site. Vercel publie ensuite tout seul.
On peut aussi lancer la tâche à la main : GitHub → Actions → « Captures des applications » → Run workflow.

## Un fichier par application

`studynk.json` :

- `adresse` : l'adresse de l'application.
- `publier` : `false` tant que les captures n'ont pas été vérifiées. Elles sont alors seulement jointes
  à la tâche (Actions → la tâche → « captures-a-verifier »), sans aller sur le site. `true` = publiées.
- `identifiants` : les **noms** des secrets GitHub qui contiennent l'email et le mot de passe du compte
  de démonstration (jamais les valeurs elles-mêmes). Ils se créent dans
  GitHub → Settings → Secrets and variables → Actions → New repository secret.
- `ecrans` : une ligne par capture.
  - `chemin` : la fin de l'adresse de l'écran, par exemple `/feed` ou `/events/12`. Vide = capture ignorée.
  - `appareil` : `ordinateur` (1440 x 900) ou `telephone` (390 x 844).
  - `fichier` : l'image du site à remplacer.

## Sécurités

- Si un écran tombe sur la page de connexion ou sur une erreur, son ancienne image est gardée.
- Le compte de démonstration ne doit contenir aucune donnée réelle : ses écrans sont publics.

## Essayer en local

```
STUDYNK_DEMO_EMAIL=... STUDYNK_DEMO_MOT_DE_PASSE=... node scripts/captures.mjs studynk
```
