---
paths:
  - "js/gregorien.js"
  - "js/gregorien/**"
  - "js/exsurge/**"
  - "css/gregorien.css"
  - "outils/verifier-gregorien.js"
  - "sources/gregorien/**"
---

# Règles propres aux partitions grégoriennes

Des partitions en notation carrée, rendues par la bibliothèque exsurge (GABC vers SVG), sous les passages que l'utilisateur demande, dans n'importe quel onglet. Ces règles complètent `CLAUDE.md`, qui reste valable (exsurge y est la seule exception à « aucune bibliothèque »), et les règles de la section touchée.

## État

| Phase | Contenu | État |
|---|---|---|
| 0 | installation : bibliothèque, affichage, format des données, contrôles ; aucune partition | livrée le 22/12, à valider |
| intermédiaires | une phase par demande de l'utilisateur (tout sauf préfaces et oraisons) | à venir |
| dernière | préfaces chantées, transcrites des photos de l'utilisateur | quand l'utilisateur annonce qu'il a le livre |

Préfaces demandées avant la dernière phase : inscrites dans `SUIVI.md` sous « en attente de photo », rien d'autre. Liste en attente : aucune.

## Bibliothèque

- `js/exsurge/exsurge.min.js` : bbloomf/exsurge 2.8.7, `dist/exsurge.min.js` du commit `40a2f0188c3fcec956c5e74916899068df1b0f35`, objet git `faf7f2c7…`, **jamais modifié** ; à côté : `LICENSE` (MIT), `LICENSE-OFL.txt` (glyphes NABC, non embarqués), `PROVENANCE.txt`. `verifier-gregorien.js` contrôle l'empreinte (SHA-256 en LF) ; une nouvelle version se décide avec l'utilisateur.
- Essai du 22/12, dans le code et dans Chrome : aucune requête hors du site (ni `fetch`, ni XHR, ni police distante ; les neumes sont des tracés SVG intégrés) ; seule la ligne finale `sourceMappingURL` peut faire demander `exsurge.min.js.map` au site par les outils de développement. Rendu en `file://`, dans `dist/` et dans les deux thèmes ; impression A4 en encre noire.
- `verifier.js` retire du contrôle des adresses les trois espaces de noms XML du SVG que nomme le code d'exsurge (`www.w3.org`), qui ne sont pas contactés.
- Poids : 310 Ko (95 Ko compressé), plus `js/gregorien.js` (11 Ko) et `css/gregorien.css` (3 Ko), seulement sur les pages qui ont des partitions ; chaque partition ajoute 1 à 3 Ko de données.

## Fichiers

| Fichier | Rôle |
|---|---|
| `js/exsurge/` | la bibliothèque, ses licences, sa provenance |
| `js/gregorien.js` | affichage : place les blocs, bouton, rendu à la première ouverture, recalcul à la largeur |
| `css/gregorien.css` | bouton, légende, partition ; couleurs du thème ; impression |
| `js/gregorien/<section>.js` | données d'une section : `GREGORIEN_MISSEL` (`missel.js`), `GREGORIEN_PRIERES` (`prieres.js`) |
| `outils/verifier-gregorien.js` | contrôles, appelés par `outils/verifier.js` |
| `sources/gregorien/` | hors de git : fichiers GABC de GregoBase tels que téléchargés, photos, transcriptions ; jamais publiés |

## Chargement dans une page

Seulement sur une page qui a au moins une partition (contrôlé) :
- dans `<head>`, après la feuille de la page : `<link rel="stylesheet" href="css/gregorien.css">` ;
- à la fin de `<body>`, après le script de la page et en dernier : `js/exsurge/exsurge.min.js`, puis `js/gregorien/<section>.js`, puis `js/gregorien.js`.

`generer-sw.js` met alors ces fichiers dans le cache de l'application et `assembler.js` les intègre au fichier unique de `dist/` (essayé le 22/12 avec une partition temporaire, retirée). Ensuite : `generer-sw.js`, `assembler.js`, `verifier.js`.

## Format des données

```js
var GREGORIEN_MISSEL = [
  {
    ancre: 'ordinaire-kyrie',         // ancre existante du passage (voir « Place »)
    titre: 'Kyrie IX, Cum iubilo',    // légende sous le bouton ouvert, et nom pour les lecteurs d'écran
    origine: {                        // une des deux formes
      type: 'gregobase', numero: 1234, livre: 'Liber Usualis, 1961',
      fichier: 'gregobase-1234.gabc'  // dans sources/gregorien/
      // ou : type: 'photo', livre: 'Titre, année, éditeur', photo: 'nom.jpg' (ou liste),
      //      fichier: 'nom.gabc', validation: 'AAAA-MM-JJ'
    },
    ref: 'G01',                       // facultatif : point « à vérifier »
    note: '…',                        // facultatif : écart de mots signalé, non affiché
    gabc: String.raw`name: …;
%%
(c4) …`                               // fichier source entier, en-tête compris
  }
];
```

- `gabc` : contenu du fichier de `sources/gregorien/`, en-tête compris (mode, `initial-style`, lignes de portée, lus par exsurge). `String.raw` garde les barres obliques inverses telles quelles. Seule harmonisation permise, hors des parenthèses : *i* pour *j*. Les notes restent identiques (contrôlé groupe par groupe).
- Livre de 1962 au plus (année lue dans `livre`) ; refusés : Graduale de 1974, *Triplex*, *Novum*, *Gregorian Missal*, *Liber cantualis*, *Graduale simplex*.
- Préface : `origine.type` vaut `photo` (contrôlé). Oraison : refusée (contrôlé).

## Place du bouton dans chaque onglet

Le bloc se place **à la fin** de l'élément du contenu principal (`<main>`) qui porte l'ancre, donc sous le passage :
- **Missel, Ordinaire** : la partie (`ordinaire-<partie>` : Kyrie, Gloria, Credo, Sanctus, Agnus Dei, dialogues…) ; préface : `ordinaire-preface-<code>` (photo seulement).
- **Missel, Propre** : la pièce (`propre-<code>-<pièce>` : introït, graduel, alléluia, trait, séquence, offertoire, communion ; `propre-<code>-temps-pascal-<pièce>`). Rien dans la fenêtre des pièces du jour, ni dans la liste.
- **Prières** : la prière, dans sa vue seule (`<article data-priere="<ancre>">`) ; rien dans le sommaire ni dans la fenêtre d'une prière appelée.
- **Cérémonial** : non pris en charge (pas de texte chanté en entier) ; à ajouter à la première demande (recherche des ancres dans `verifier-gregorien.js`, entrée dans `SECTIONS`, variable dans `js/gregorien.js`).
- **Accueil (Ordo)** : jamais de partition ni de texte du Missel ; le lien de l'Ordo mène au passage dans sa page.

## Affichage

- Bouton `<button class="bouton-gregorien" aria-expanded aria-controls>` : « Grégorien » en petites capitales, signe + ou − à droite, filet fin au-dessus, 44 px de haut ; replié à l'ouverture de la page ; clavier natif (Entrée, Espace) ; le même bouton replie.
- Ouvert : légende (`titre`) en italique et en encre douce, puis la partition, un SVG par ligne de portée (`role="img"` et `aria-label` sur la zone, SVG masqués aux lecteurs d'écran : le texte est déjà sur la page).
- Calcul à la première ouverture ; recalcul quand la largeur de la colonne change (`ResizeObserver`, 150 ms) ; une seule mise en page à la fois. La page reconstruit son contenu (vue, réglage) : un `MutationObserver` remet le bloc, rouvert s'il l'était.
- Police : celle du texte qui entoure la partition (EB Garamond), au corps du texte (19 px, 18 px dès 768 px) ; portée de 2,85 corps (intervalle d'environ 9 px).
- Couleurs : exsurge reçoit des couleurs repères (`#010101` encre, `#030303` papier) que `css/gregorien.css` remplace par `--encre` et `--papier` ; texte en `var(--encre)` et rouge (astérisques, signes ℣ ℟, mentions) en `var(--rouge)` dans la feuille interne du SVG. La partition suit le thème sans recalcul et s'imprime en clair.
- Impression : une partition ouverte s'imprime sans son bouton, coupure possible entre deux lignes de portée ; une partition repliée ne s'imprime pas.
- Ni lecture audio, ni image, PDF ou SVG copiés : le GABC seul, rendu par exsurge.

## Déroulement d'une demande (phases intermédiaires)

1. Reformuler : onglet, ancre du passage, pièce.
2. Demander chaque fois la mélodie ou le ton voulu, en listant ceux qui existent (même si l'utilisateur a choisi pour une autre pièce) ; s'il n'y en a qu'un, l'annoncer.
3. Récupérer le GABC sur GregoBase (transcriptions CC0, version du *Graduale Romanum* ou du *Liber Usualis* de 1961, ou antérieure) ; noter son numéro et le livre ; enregistrer le fichier tel quel dans `sources/gregorien/gregobase-<numéro>.gabc`. Site inaccessible : donner le lien de la pièce et attendre que l'utilisateur dépose le fichier.
4. Comparer le texte chanté au texte du site, signaler tout écart de mots (champ `note`), harmoniser seulement *i* pour *j*.
5. Intégrer ; `generer-sw.js`, `assembler.js`, `verifier.js` ; captures à 375 et 1280 px, deux thèmes, repliée puis ouverte.
6. Montrer, proposer un commit, attendre la validation ; aucun push sans accord.

## Dernière phase : préfaces sur photo

Seulement quand l'utilisateur annonce qu'il a le livre ; rappeler la liste en attente. Titre, année et éditeur du livre (refusé s'il est postérieur à 1962) ; une préface à la fois, ton demandé ; photo lue portée par portée, en agrandissant (nouvelle photo d'une ligne floue, coupée ou illisible) ; transcription en GABC telle qu'imprimée (clé, notes, liquescences, barres, signes rythmiques), comparée à `sources/missel-1962.pdf` s'il donne la même préface notée ; rendu présenté ligne par ligne sous la ligne de la photo, signes incertains listés ; intégration seulement après validation explicite, avec livre, photo et date de validation dans `origine`.

## Interdits

- Une partition non demandée (une pièce voisine utile : la citer en une ligne et attendre).
- Une note composée, devinée, transposée, adaptée à un autre texte ou écrite de mémoire : la partition manque, on le dit.
- Une préface de GregoBase, du PDF seul ou reconstituée d'une autre ; une transcription de photo publiée sans validation.
- Une oraison chantée (hors du périmètre actuel) ; une version postérieure à 1962.
- Modifier `exsurge.min.js`, une ancre publiée ou un texte existant (signaler l'erreur repérée).
- Un chantier voisin (lot du propre, prières, onglet) : le noter dans `SUIVI.md`.

## Points « à vérifier »

Numérotés G01, G02… dans `A_VERIFIER.md` ; une partition qui en dépend porte `ref`.

## Contrôles (`node outils/verifier-gregorien.js`, appelé par `verifier.js`)

Bibliothèque intacte (empreinte, licences, provenance, aucun fichier en trop) ; une variable par fichier de données, connue de `js/gregorien.js`, chargée par sa page seule ; exsurge chargé si et seulement si la page a des partitions, balises dans l'ordre, feuille présente ; chaque partition : champs permis, ancre existante et unique (aucune orpheline), origine complète, livre de 1962 au plus, ni oraison ni préface hors photo, point G existant ; notes identiques au fichier de `sources/gregorien/` et texte modifié seulement de *j* en *i* (sans ce dossier, avertissement) ; GABC analysé par exsurge sous Node sans erreur.
