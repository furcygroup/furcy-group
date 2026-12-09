# Site du groupe

Site statique en français (Next.js + Tailwind) : le groupe, ses quatre branches, ses trois produits, l'équipe et le contact.

- **Changer le nom** : modifier `config/site.ts`, et rien d'autre (les noms des branches en découlent). Une valeur vide n'est pas affichée.
- **Modifier le contenu** : `config/groupe.ts` (activités, prestations), `config/produits.ts` (et l'adresse de chaque application), `config/equipe.ts` (rubriques et membres, photos carrées dans `public/equipe/`), `config/documents.ts` (PDF dans `public/documents/`). Actualités : un fichier par article dans `content/actualites/` (mode d'emploi dans `LISEZMOI.md`).
- **Remplacer le logo** : `public/logo.png` (symbole carré, fond transparent), `app/icon.png`, `app/apple-icon.png` et les aperçus de partage `public/partage/*.jpg`.
- **Ajouter les captures** : fichiers WebP dans `public/captures/`, sous les noms de `config/produits.ts` (1200 px de large, 100 Ko au plus).
- **Essayer en local** : `npm install`, puis `npm run dev`.
- **Déployer** : le site est publié par Vercel à chaque envoi sur `main` (`vercel.json` force le réglage Next.js). Pour un domaine à soi, renseigner `SITE_URL` dans `config/site.ts`.
