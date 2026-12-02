# Site du groupe

Site statique en français (Next.js + Tailwind) : le groupe, ses quatre branches, ses trois produits, l'équipe et le contact.

- **Changer le nom** : modifier `config/site.ts`, et rien d'autre (les noms des branches en découlent). Une valeur vide n'est pas affichée.
- **Modifier les textes** : `config/groupe.ts` (branches, chiffres, prestations), `config/produits.ts`, `config/equipe.ts` (membres, photos dans `public/equipe/`).
- **Remplacer le logo** : `public/logo.png` (symbole carré, fond transparent), `app/icon.png`, `app/apple-icon.png` et `public/partage.png`.
- **Ajouter les captures** : fichiers WebP dans `public/captures/`, sous les noms de `config/produits.ts` (1200 px de large, 100 Ko au plus).
- **Essayer en local** : `npm install`, puis `npm run dev`.
- **Déployer** : `npm run build` produit `out/`. Sur GitHub Pages, régler Settings > Pages > Source sur « GitHub Actions » : chaque envoi sur `main` publie le site.
