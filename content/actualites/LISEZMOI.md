# Publier une actualité

Créer un fichier `.md` dans ce dossier. Son nom devient l'adresse de l'article :
`2026-12-lancement-orvyntek.md` donne `/actualites/2026-12-lancement-orvyntek/`.

Modèle :

```
---
titre: Le titre de l'actualité
date: 2026-12-15
resume: Une ou deux phrases affichées dans la liste des actualités.
image: /actualites/mon-image.webp
---

Le texte de l'article. Une ligne vide sépare deux paragraphes.

## Un intertitre

- une liste
- à puces

Un [lien](https://exemple.org) et du **gras**.
```

`image` est facultative (fichier WebP dans `public/actualites/`, 1200 px de large).
Les articles sont classés du plus récent au plus ancien. Ce fichier LISEZMOI n'est pas publié.
