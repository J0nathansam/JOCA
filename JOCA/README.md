# Site JOCA : package prêt à héberger

## Contenu

```
JOCA-site/
├── index.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/main.js
    ├── js/translations.js
    └── images/
        ├── logo.png          logo complet (pied de page)
        ├── logo-mark.png     emblème JC (en-tête)
        ├── favicon.png       icône d'onglet
        ├── hero.jpg          à ajouter : photo de l'accueil
        └── team/             à ajouter : membre-1.jpg, membre-2.jpg, membre-3.jpg
```

## Mise en ligne

1. Envoyez le **contenu** du dossier (index.html et le dossier assets) à la racine de votre hébergement : `public_html` sur cPanel, ou glissez-déposez le dossier sur Netlify, Cloudflare Pages ou GitHub Pages.
2. Activez HTTPS sur votre nom de domaine.
3. Ouvrez le site et testez : menu, changement de langue, page Contact, bandeau de cookies.

Le site est statique : aucun serveur, aucune base de données, aucune ressource externe.

## Modifier les informations

- **E-mail et numéros WhatsApp** : tout en haut de `assets/js/main.js`, dans `CFG`.
- **Textes** : `assets/js/translations.js` (français, anglais, kirundi). Les textes ajoutés récemment n'ont pas de version kirundi, le français s'affiche à la place.
- **Couleurs et mise en page** : `assets/css/style.css`.
- **Pages légales** : dans `index.html`, sections `confidentialite`, `conditions`, `cookies` et `remboursement`.

## Logo (provisoire)

Remplacez `logo.png`, `logo-mark.png` et `favicon.png` dans `assets/images/` en gardant les mêmes noms. Le logo s'affiche sur une pastille blanche, car il a des lettres bleu marine.

## Emplacements d'images

Quatre emplacements sont prévus : `assets/images/hero.jpg` (accueil) et `assets/images/team/membre-1.jpg`, `membre-2.jpg`, `membre-3.jpg` (section Équipe). Déposez vos photos avec ces noms, au format JPG, de préférence de moins de 300 Ko chacune.

- Tant qu'une photo manque, un cadre en pointillés indique où la placer.
- Quand le site est prêt, mettez `slots:false` dans `CFG` (`assets/js/main.js`) : les emplacements vides disparaissent.
- Pour chaque photo, décrivez ce qu'elle montre dans l'attribut `alt` de `index.html`.
- Pour utiliser un autre nom de fichier, changez seulement l'attribut `src` de la ligne `<img>` correspondante dans `index.html` (4 lignes : une dans la section `hero`, trois dans `team-gallery`).

### Si une photo ne s'affiche pas

- Le nom doit être exactement `hero` ou `membre-1`, `membre-2`, `membre-3`, en minuscules, avec l'extension JPG, JPEG, PNG ou WEBP.
- Le dossier doit être exact : `assets/images/` pour `hero`, `assets/images/team/` pour les membres.
- Les photos HEIC (format des iPhone) ne s'affichent pas dans les navigateurs. Renommer le fichier ne suffit pas : il faut l'exporter en JPG.
- Après l'envoi sur l'hébergement, rechargez la page sans le cache (Ctrl+F5, ou rouvrez le site en navigation privée).

## Avant de communiquer le site

- Faire relire les pages légales par un juriste.
- Faire relire le kirundi par un locuteur natif.
- Ajouter de vraies photos, avec un texte alternatif pour chacune.
- Retirer les services que JOCA ne peut pas livrer.
