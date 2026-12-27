# Atlas & Mémoire

Application web pour réviser et mémoriser :

- **Géographie** : capitales, drapeaux et cartes de 197 pays, 50 États américains et 18 régions françaises
- **Langues** : les mots du quotidien en français, anglais, espagnol, allemand, roumain et arabe, d’une langue vers n’importe quelle autre (une langue s’ajoute dans `langues-data.js`)
- **Maths** : les formules de dérivées, d’intégrales et de trigonométrie, en quiz ou en liste (une formule s’ajoute dans `maths-data.js`)
- **Ouvertures d’échecs** : 12 ouvertures classiques, expliquées coup par coup puis à rejouer sur l’échiquier (une ouverture s’ajoute dans `echecs-data.js`)
- **PAO** : votre système Personne-Action-Objet pour les 52 cartes, avec entraînement et mémorisation d'un paquet
- **Pi** : les 100 premières décimales, avec images associées et récitation chronométrée

Site statique sans compilation : ouvrez `index.html` ou publiez le dossier avec GitHub Pages.
Sans compte, les données personnelles restent dans le navigateur (`localStorage`). « Sauvegarder » les exporte.

## Navigation

Le menu est dans `index.html`, en deux groupes : « Apprendre » et « Mémoriser ». Pour ajouter un module, ajoutez son lien dans le groupe voulu et son objet dans `PAGES` (`main.js`). Le menu reste affiché à gauche sur ordinateur et s’ouvre avec un bouton sur petit écran (`menu.js`).

## Langue du site

Le site existe en français et en anglais. Il suit la langue du navigateur, et le bouton du groupe « Réglages » permet d’en changer ; le choix est gardé sur l’appareil.

- `i18n.js` : choix de la langue (`LANG`) et fonction `t`, qui traduit un texte français : `` t`Quitter le quiz` ``
- `en.js` : les textes de l’interface en anglais. Un texte absent reste affiché en français.
- `en-data.js` : les pays, capitales, précisions et titres de formules en anglais

## Couleurs

Les couleurs des modes clair et sombre sont les variables en haut de `style.css`. Le site suit le réglage de l’appareil, sauf si on choisit un mode avec le bouton du menu (`theme.js`). Ce choix reste sur l’appareil.

## Comptes

Avec un compte (e-mail et mot de passe, ou Google si `SERVER.google` est activé), les données sont aussi enregistrées sur [Supabase](https://supabase.com) et suivies sur tous les appareils. Les modifications faites hors connexion sont fusionnées au retour du réseau.

- `compte.js` : connexion, et adresse du serveur (`SERVER`). Si elle est vide, l'application marche sans comptes.
- `sync.js` : fusion et envoi des données
- `supabase/atlas_saves.sql` : la table à créer
- `vendor/` : la bibliothèque `@supabase/supabase-js`, copiée depuis npm

Les formules sont affichées par [KaTeX](https://katex.org), copié depuis npm dans `vendor/katex/`.

Les pièces d’échecs de `vendor/echecs/` viennent de Wikimedia Commons (CC BY-SA 3.0, auteurs dans `vendor/echecs/LICENSE`).

Une connexion est nécessaire pour les drapeaux et les cartes.

Sources : [flagcdn.com](https://flagcdn.com), [world-atlas](https://github.com/topojson/world-atlas) et [us-atlas](https://github.com/topojson/us-atlas), [france-geojson](https://github.com/gregoiredavid/france-geojson), [D3](https://d3js.org).
