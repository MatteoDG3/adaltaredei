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
| 0 | installation : bibliothèque, affichage, format des données, contrôles ; aucune partition | validée le 22/12 (choix de présentation gardés, voir « Affichage ») |
| 1 | Prières, bénédiction de la table (`benediction-de-la-table`) : pièces du texte du site, d'après le document de Nursie (2008), transcription validée le 22/12 ; G01 ; affichage « Grégorien » dans les réglages (demande de l'utilisateur, 22/12) ; repas du soir ajouté (demande de l'utilisateur, transcription validée le 22/12 : *Memóriam* coupé à l'astérisque entre ℣ et ℟, *Glória Patri* en intonation seule comme imprimé, *Retribúere* à *Fidélium* repris de la forme de midi, à quoi le document renvoie) | livrée le 22/12 |
| 2 | Prières, prières souvent chantées (demande de l'utilisateur, 22/12), découpée par groupes : **2a litanies** (Lorette, mélodie principale ; Saints, mélodie des Rogations ; Sacré-Cœur et saint Joseph, mélodie unique ; Liber Usualis 1961, GregoBase) : seulement les parties que GregoBase note (choix de l'utilisateur, 22/12) ; **2b antiennes mariales** (Liber Usualis 1961) : *Salve Regína* et *Regína cæli* au ton simple, *Ave María* (*Salutátio angélica*, seule mélodie de la prière entière) ; *Sub tuum* non intégré : le chant (Liber Usualis comme Antiphonaire monastique) dit *in necessitátibus* sans *nostris*, que le texte du site porte ; **2c Saint-Sacrement** : *Adóro te* (Liber Usualis 1961, seule mélodie complète), *O salutáris* I, mode VIII (Chants of the Church 1956), *Tantum ergo* « moderne », mode V (Liber Usualis 1961) ; versets et oraisons en latin ; **2d hymnes** (Liber Usualis 1961) : *Veni, Creátor* (seule mélodie au texte du site), *Te Deum* au ton simple ; **2e autres** : *Ánima Christi* (Chants of the Church 1956, seule mélodie) ; *De profúndis* : premier verset seul, ton IV A* (GregoBase n'a aucun psaume noté en entier ; les autres versets restent en texte, choix de l'utilisateur ; G02 : transcription faite d'après l'édition de 1963) | phase 2 livrée (2a, 2b le 22/12 ; 2c à 2e le 23/12) |
| 2f | Prières, litanies complètes (demande de l'utilisateur, 22/12 : chercher hors de GregoBase ; à défaut, adapter la mélodie des litanies des Saints). Recherche : GregoBase et les livres en ligne n'ont que des débuts ; le *Liber Usualis* de 1961 note Lorette, Sacré-Cœur et saint Joseph en entier, en tableaux (formule et colonnes) ; aucune mélodie de 1962 au plus pour le saint Nom de Jésus, le Précieux Sang et saint Michel. **a** : Lorette, Sacré-Cœur, saint Joseph relevés sur le livre (origine `document`), remplacent les pièces modèles ; **b** : Saints en entier (Trinité à *Christe exáudi* final ; formules de chaque série appliquées selon l’accent, comme les italiques et le gras du livre l’indiquent ; respirations ’ gardées ; *intercédite* d’après les italiques), remplace les neuf pièces modèles ; **c** : saint Nom, Précieux Sang, saint Michel, adaptation de la mélodie des Saints (origine `adaptation`, G03 ; cadence de *Iesu* : celle de *Dómine* sans la note de la syllabe de plus ; *salva nos* sur la cadence de *audi nos*) | a, b et c validées le 22/12 |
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
| `js/gregorien.js` | affichage « Grégorien » : place les zones des pièces dans les éléments marqués, dessin quand elles deviennent visibles, recalcul à la largeur |
| `css/gregorien.css` | zones des pièces, texte masqué à l'œil ; couleurs du thème ; impression |
| `js/gregorien/<section>.js` | données d'une section : `GREGORIEN_MISSEL` (`missel.js`), `GREGORIEN_PRIERES` (`prieres.js`) |
| `outils/verifier-gregorien.js` | contrôles, appelés par `outils/verifier.js` |
| `sources/gregorien/` | hors de git : fichiers GABC de GregoBase tels que téléchargés, photos, documents accordés, transcriptions ; jamais publiés |

## Chargement dans une page

Seulement sur une page qui a au moins une partition (contrôlé) :
- dans `<head>`, après la feuille de la page : `<link rel="stylesheet" href="css/gregorien.css">` ;
- à la fin de `<body>`, après le script de la page et en dernier : `js/exsurge/exsurge.min.js`, puis `js/gregorien/<section>.js`, puis `js/gregorien.js`.

`generer-sw.js` met alors ces fichiers dans le cache de l'application et `assembler.js` les intègre au fichier unique de `dist/` (essayé le 22/12 avec une partition temporaire, retirée). Ensuite : `generer-sw.js`, `assembler.js`, `verifier.js`.

## Format des données

```js
var GREGORIEN_PRIERES = [
  {
    ancre: 'benediction-de-la-table', // ancre existante du passage (voir « Place »)
    titre: 'Benedíctio mensæ',        // nom de la partition (documentation)
    origine: {                        // une des trois formes
      type: 'gregobase', numero: 1234, livre: 'Liber Usualis, 1961',
      fichier: 'gregobase-1234.gabc'  // dans sources/gregorien/
      // ou : type: 'photo', livre: 'Titre, année, éditeur', photo: 'nom.jpg' (ou liste),
      //      fichier: 'nom.gabc', validation: 'AAAA-MM-JJ'
      // ou : type: 'document', livre: 'Titre, éditeur, année', document: 'nom.pdf',
      //      pages: '3 à 10', fichier: 'nom.gabc', validation: 'AAAA-MM-JJ'
    },
    ref: 'G01',                       // facultatif : point « à vérifier »
    note: '…',                        // facultatif : écart de mots signalé, non affiché
    entete: String.raw`name: …;
initial-style: 1;`,                   // en-tête du fichier source, jusqu'avant « %% »
    cle: 'c3',                        // clé du fichier source, sans parenthèses
    pieces: [                         // dans l'ordre du texte
      { element: 3, gabc: String.raw`Be(h)ne(h)dí(h')ci(f)te.(f.) (::)` },
      …
    ]
  }
];
```

- `pieces` : le corps du fichier de `sources/gregorien/`, découpé en pièces, une par élément du texte du site qui se chante. `element` : numéro de l'élément dans la liste `elements` de la prière (ou de la partie du Missel), compté à partir de 0 ; ni rubrique, ni intertitre ; chaque élément une fois, dans l'ordre. En-tête, clé et pièces mises bout à bout redonnent le fichier source : notes identiques groupe par groupe, texte modifié seulement de *j* en *i* (et blancs), contrôlé. L'en-tête recopié omet les lignes de commentaire (`% https://…` de GregoBase : aucune adresse Internet sur le site) et les numéros de page du livre (`, p. 1857` : aucune citation de page) ; la comparaison les ignore, rien d'autre. Dans le corps, seul retrait permis : un texte au-dessus de la portée écrit en anglais par le Liber Usualis (`<alt>All kneel while this verse is sung.</alt>` du *Te Deum*), que dit déjà une rubrique française du site ; un texte latin (`[alt:Hic genuflectitur.]` du *Veni, Creátor*) reste.
- Tableau de litanies du *Liber Usualis* (formule notée une fois, invocations en colonnes sous ses notes) : origine `document` (`document: 'livres/liberusualis-1961.pdf'`, pages du livre), fichier `lu1961-litanies-<nom>.gabc` écrit par nous : chaque invocation reçoit la note de la colonne où le livre place chaque syllabe (note de récitation pour les syllabes d'avant les colonnes ; note creuse `r` pour la syllabe de plus que le livre prévoit), barre double après chacune ; répons noté à la première invocation seulement, comme dans le livre (le contrôle accepte l'invocation seule). Validation ligne par ligne comme une photo ; tant qu'elle manque, `validation: 'en attente'` (avertissement du contrôle : ni commit ni push).
- Adaptation (exception accordée par l'utilisateur le 22/12, litanies seules) : une litanie sans mélodie de 1962 au plus reçoit la formule des litanies des Saints appliquée à son texte ; origine `{ type: 'adaptation', livre: 'Liber Usualis, 1961', melodie: 'lu1961-litanies-saints.gabc', fichier, validation }`, `ref` obligatoire (G03) ; fichier écrit par nous dans `sources/gregorien/` (`adaptation-litanies-<nom>.gabc`) ; la page le dit sous le titre, dans l'affichage « Grégorien » seul (« Mélodie des litanies des Saints, adaptée à ce texte… », `js/gregorien.js`) ; validation par l'utilisateur comme une transcription. Contrôlé : mélodie des Saints seule, ancre `litanies-…` seule. Rien d'autre ne s'adapte.
- Plusieurs partitions sous une ancre : une par fichier source (GregoBase donne souvent une prière en plusieurs fichiers), sur des éléments distincts, dans l'ordre du texte.
- Litanies (élément `invocations`) : paroles = invocations de la série, chacune suivie de son répons (le sien, sinon celui de la série ou l'un de ceux que d'autres lignes écrivent, comme *oráte pro nobis*). Une pièce qui ne note que quelques invocations porte `modele: true` : sa zone se place en tête de la série sous la légende « Seules ces invocations sont notées ; la série suit en texte. », et le texte reste visible ; plusieurs pièces modèles (de fichiers différents) peuvent se suivre sur une série, chaque invocation une fois. Italique : une syllabe en italique qui porte une note (*o<i>ra</i> <i>pro</i>*, formule des litanies) est une parole ; seule une mention suivie d'un groupe sans note (*ij.*, *secreto*) est retirée des paroles. `String.raw` garde les barres obliques inverses ; un accent grave du GABC (virgule de respiration `` (`) ``) s'écrit par concaténation : ``String.raw`…(` + '`' + String.raw`)…` ``.
- Paroles d'une pièce = latin de son élément, aux accents, à la ponctuation, à la casse et aux graphies *i/j*, *ji/i* (*súbjicit*, *súbicit*), *æ/ae* près (contrôlé) ; un texte au-dessus de la portée (`<alt>…</alt>`, `[alt:…]`) n'est pas une parole ; pour un renvoi (*Glória Patri*, *Pater noster*), elles commencent par son texte et suivent la prière appelée. Un écart de mots se signale à l'utilisateur et s'écrit dans `note` ; la pièce n'est pas intégrée sur un élément dont le texte diffère.
- Un élément du texte sans mélodie dans la source (réponse non notée, prière dite en secret) n'a pas de pièce : il reste en latin dans l'affichage « Grégorien ».
- ℣ et ℟ s'écrivent `<sp>V/</sp>` et `<sp>R/</sp>` (exsurge les rend « V. » et « R. » en rouge) ; une mention imprimée en italique (*secreto*) : `<i>…</i>()`.
- Livre de 1962 au plus (année lue dans `livre`) ; refusés : Graduale de 1974, *Triplex*, *Novum*, *Gregorian Missal*, *Liber cantualis*, *Graduale simplex*.
- Préface : `origine.type` vaut `photo` (contrôlé). Oraison : refusée (contrôlé).
- Origine `document` : partition imprimée dans un document que l'utilisateur fournit (PDF), transcrite en GABC telle qu'imprimée et validée ligne par ligne comme une photo (rendu présenté sous chaque ligne du document). Accordée document par document par l'utilisateur, même postérieur à 1962, quand aucune édition de 1962 au plus ne donne la pièce : liste `DOCUMENTS_ACCORDES` de `verifier-gregorien.js`, avec la date de l'accord ; le document est copié dans `sources/gregorien/`. Accordé : `benedictiones-mensae.pdf` (*Benedictiones mensæ*, monastère Saint-Benoît de Nursie, 2008, composé avec Gregorio ; même fichier que `sources/prieres/benedictiones-mensae.pdf`), le 22/12, pour la bénédiction de la table, absente de GregoBase.

## Affichage « Grégorien » (demande de l'utilisateur, 22/12)

- Un réglage de la page, comme le latin seul ou le français seul : **Prières**, Affichage : « Latin et français », « Latin seul », « Français seul », « Grégorien » ; mémorisé avec les autres réglages (`ad-altare-dei-prieres`). La page met la classe `affichage-gregorien` sur `<body>` (avec `affichage-la`) et marque chaque élément de la prière de sa vue seule `data-element="<numéro>"` (`js/prieres.js`).
- Chaque pièce prend la place du texte de son élément, à sa place : les rubriques restent entre les pièces, en rouge ; un élément sans pièce reste en latin ; une prière sans partition affiche en tête « Pas de partition grégorienne pour cette prière : texte latin. » (italique, encre douce). Rien dans le sommaire ni dans la fenêtre d'une prière appelée (latin seul).
- Accessibilité : le texte d'un élément qui a sa pièce est masqué à l'œil seulement (lu par les lecteurs d'écran) ; zone `role="img"` « Partition grégorienne », SVG masqués aux lecteurs d'écran.
- Dessin d'une pièce quand sa zone devient visible (choix du réglage), puis quand la largeur de la colonne change (`ResizeObserver`, 150 ms) ; une seule mise en page à la fois. La page reconstruit son contenu (autre prière) : un `MutationObserver` remet les zones.
- Sans grande initiale (une pièce se lit comme le texte qu'elle remplace) ; portée sur toute la largeur de la colonne.
- Police : celle du texte qui entoure la partition (EB Garamond), au corps du texte ; portée de 2,85 corps (intervalle d'environ 9 px).
- Couleurs : exsurge reçoit des couleurs repères (`#010101` encre, `#030303` papier) que `css/gregorien.css` remplace par `--encre` et `--papier` ; texte en `var(--encre)` et rouge (astérisques, signes ℣ ℟, mentions) en `var(--rouge)` dans la feuille interne du SVG. La partition suit le thème sans recalcul et s'imprime en clair.
- Impression : l'affichage « Grégorien » s'imprime tel quel, coupure possible entre deux lignes de portée.
- Ni lecture audio, ni image, PDF ou SVG copiés : le GABC seul, rendu par exsurge.
- Choix gardés de la phase 0 : portée de 2,85 corps ; encre pour portée, neumes et paroles, rouge pour astérisques, ℣ et ℟. Le bouton « Grégorien » replié sous le passage (phase 0) est remplacé par ce réglage (22/12).
- **Missel** : à la première partition demandée, même réglage (quatrième choix de l'affichage) et éléments marqués `data-element` dans `js/missel.js` ; `elementsDe` de `verifier-gregorien.js` trouve déjà les éléments d'une partie de l'Ordinaire (pièces du propre : à ajouter).

## Place des partitions dans chaque onglet

La partition se rattache à l'élément du contenu principal (`<main>`) qui porte l'ancre ; ses pièces, aux éléments de ce passage :
- **Missel, Ordinaire** : la partie (`ordinaire-<partie>` : Kyrie, Gloria, Credo, Sanctus, Agnus Dei, dialogues…) ; préface : `ordinaire-preface-<code>` (photo seulement).
- **Missel, Propre** : la pièce (`propre-<code>-<pièce>` : introït, graduel, alléluia, trait, séquence, offertoire, communion ; `propre-<code>-temps-pascal-<pièce>`). Rien dans la fenêtre des pièces du jour, ni dans la liste.
- **Prières** : la prière, dans sa vue seule (`<article data-priere="<ancre>">`).
- **Cérémonial** : non pris en charge (pas de texte chanté en entier) ; à ajouter à la première demande (recherche des ancres dans `verifier-gregorien.js`, entrée dans `SECTIONS`, variable dans `js/gregorien.js`).
- **Accueil (Ordo)** : jamais de partition ni de texte du Missel ; le lien de l'Ordo mène au passage dans sa page.

## Déroulement d'une demande (phases intermédiaires)

1. Reformuler : onglet, ancre du passage, pièce.
2. Demander chaque fois la mélodie ou le ton voulu, en listant ceux qui existent (même si l'utilisateur a choisi pour une autre pièce) ; s'il n'y en a qu'un, l'annoncer.
3. Récupérer le GABC sur GregoBase (transcriptions CC0, version du *Graduale Romanum* ou du *Liber Usualis* de 1961, ou antérieure) ; noter son numéro et le livre ; enregistrer le fichier tel quel dans `sources/gregorien/gregobase-<numéro>.gabc`. Site inaccessible : donner le lien de la pièce et attendre que l'utilisateur dépose le fichier.
4. Comparer le texte chanté au texte du site, signaler tout écart de mots (champ `note`), harmoniser seulement *i* pour *j*.
5. Intégrer (une pièce par élément du texte) ; `generer-sw.js`, `assembler.js`, `verifier.js` ; captures à 375 et 1280 px, deux thèmes, affichage « Grégorien » et un autre affichage.
6. Montrer, proposer un commit, attendre la validation ; aucun push sans accord.

## Dernière phase : préfaces sur photo

Seulement quand l'utilisateur annonce qu'il a le livre ; rappeler la liste en attente. Titre, année et éditeur du livre (refusé s'il est postérieur à 1962) ; une préface à la fois, ton demandé ; photo lue portée par portée, en agrandissant (nouvelle photo d'une ligne floue, coupée ou illisible) ; transcription en GABC telle qu'imprimée (clé, notes, liquescences, barres, signes rythmiques), comparée à `sources/missel-1962.pdf` s'il donne la même préface notée ; rendu présenté ligne par ligne sous la ligne de la photo, signes incertains listés ; intégration seulement après validation explicite, avec livre, photo et date de validation dans `origine`.

## Interdits

- Une partition non demandée (une pièce voisine utile : la citer en une ligne et attendre).
- Une note composée, devinée, transposée, adaptée à un autre texte ou écrite de mémoire : la partition manque, on le dit. Seule exception : l'adaptation de la mélodie des litanies des Saints à une litanie qui n'a pas la sienne (22/12, voir « Format des données »).
- Une préface de GregoBase, du PDF seul ou reconstituée d'une autre ; une transcription de photo publiée sans validation.
- Une oraison chantée (hors du périmètre actuel) ; une version postérieure à 1962.
- Modifier `exsurge.min.js`, une ancre publiée ou un texte existant (signaler l'erreur repérée).
- Un chantier voisin (lot du propre, prières, onglet) : le noter dans `SUIVI.md`.

## Points « à vérifier »

Numérotés G01, G02… dans `A_VERIFIER.md` ; une partition qui en dépend porte `ref`.

## Contrôles (`node outils/verifier-gregorien.js`, appelé par `verifier.js`)

Bibliothèque intacte (empreinte, licences, provenance, aucun fichier en trop) ; une variable par fichier de données, connue de `js/gregorien.js`, chargée par sa page seule ; exsurge chargé si et seulement si la page a des partitions, balises dans l'ordre, feuille présente ; chaque partition : champs permis, ancre existante (aucune orpheline ; plusieurs partitions seulement de fichiers différents, sur des éléments distincts), origine complète (document présent dans `sources/gregorien/`), livre de 1962 au plus sauf document accordé, validation datée (ou « en attente » : avertissement), ni oraison ni préface hors photo, point G existant ; pièces sur des éléments existants qui ont un latin, dans l'ordre, une fois chacun, paroles égales au latin de l'élément (renvoi : son début, puis la prière appelée ; litanies : les invocations et leurs répons ; `modele` : une suite d'invocations de la série, chacune notée une fois) ; en-tête, clé et pièces bout à bout : notes identiques au fichier de `sources/gregorien/` et texte modifié seulement de *j* en *i* (sans ce dossier, avertissement) ; chaque pièce analysée par exsurge sous Node sans erreur.
