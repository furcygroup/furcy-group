# Site de la société

Site statique en français (Next.js + Tailwind) : la société, ses trois produits, « Nous rejoindre » et le contact.

- **Changer le nom** : modifier `config/site.ts`, et rien d'autre. Ce fichier contient aussi l'e-mail, WhatsApp, l'adresse de StudyNK, l'identité légale et l'adresse du site. Une valeur vide n'est pas affichée.
- **Remplacer le logo** : remplacer `public/logo.png` (fond transparent, sans marge) et l'icône d'onglet `app/icon.svg`.
- **Ajouter les captures** : déposer les fichiers WebP dans `public/captures/`, sous les noms listés dans `config/produits.ts` (1200 px de large, 100 Ko au plus). Une capture absente n'est pas affichée.
- **Essayer en local** : `npm install`, puis `npm run dev`.
- **Déployer** : `npm run build` produit le dossier `out/`, à publier tel quel. Sur GitHub Pages, choisir « GitHub Actions » comme source dans Settings > Pages : chaque envoi sur `main` publie alors le site.
- Ce qui reste à compléter est marqué `TODO` dans le code, jamais sur les pages.
