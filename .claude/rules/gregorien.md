---
paths:
  - "js/gregorien.js"
  - "js/chant-player.js"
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
| 1 | Prières, bénédiction de la table (`benediction-de-la-table`) : pièces du texte du site, d'après le document de Nursie (2008), transcription validée le 22/12 ; G01 ; affichage « Partition » dans les réglages (demande de l'utilisateur, 22/12) ; repas du soir ajouté (demande de l'utilisateur, transcription validée le 22/12 : *Memóriam* coupé à l'astérisque entre ℣ et ℟, *Glória Patri* en intonation seule comme imprimé, *Retribúere* à *Fidélium* repris de la forme de midi, à quoi le document renvoie) | livrée le 22/12 |
| 2 | Prières, prières souvent chantées (demande de l'utilisateur, 22/12), découpée par groupes : **2a litanies** (Lorette, mélodie principale ; Saints, mélodie des Rogations ; Sacré-Cœur et saint Joseph, mélodie unique ; Liber Usualis 1961, GregoBase) : seulement les parties que GregoBase note (choix de l'utilisateur, 22/12) ; **2b antiennes mariales** (Liber Usualis 1961) : *Salve Regína* et *Regína cæli* au ton simple, *Ave María* (*Salutátio angélica*, seule mélodie de la prière entière) ; *Sub tuum* non intégré : le chant (Liber Usualis comme Antiphonaire monastique) dit *in necessitátibus* sans *nostris*, que le texte du site porte ; **2c Saint-Sacrement** : *Adóro te* (Liber Usualis 1961, seule mélodie complète), *O salutáris* I, mode VIII (Chants of the Church 1956), *Tantum ergo* « moderne », mode V (Liber Usualis 1961) ; versets et oraisons en latin ; **2d hymnes** (Liber Usualis 1961) : *Veni, Creátor* (seule mélodie au texte du site), *Te Deum* au ton simple ; **2e autres** : *Ánima Christi* (Chants of the Church 1956, seule mélodie) ; *De profúndis* : premier verset seul, ton IV A* (GregoBase n'a aucun psaume noté en entier ; les autres versets restent en texte, choix de l'utilisateur ; G02 : transcription faite d'après l'édition de 1963) | phase 2 livrée (2a, 2b le 22/12 ; 2c à 2e le 23/12) |
| 2f | Prières, litanies complètes (demande de l'utilisateur, 22/12 : chercher hors de GregoBase ; à défaut, adapter la mélodie des litanies des Saints). Recherche : GregoBase et les livres en ligne n'ont que des débuts ; le *Liber Usualis* de 1961 note Lorette, Sacré-Cœur et saint Joseph en entier, en tableaux (formule et colonnes) ; aucune mélodie de 1962 au plus pour le saint Nom de Jésus, le Précieux Sang et saint Michel. **a** : Lorette, Sacré-Cœur, saint Joseph relevés sur le livre (origine `document`), remplacent les pièces modèles ; **b** : Saints en entier (Trinité à *Christe exáudi* final ; formules de chaque série appliquées selon l’accent, comme les italiques et le gras du livre l’indiquent ; respirations ’ gardées ; *intercédite* d’après les italiques), remplace les neuf pièces modèles ; **c** : saint Nom, Précieux Sang, saint Michel, adaptation de la mélodie des Saints (origine `adaptation`, G03 ; cadence de *Iesu* : celle de *Dómine* sans la note de la syllabe de plus ; *salva nos* sur la cadence de *audi nos*) | a, b et c validées le 22/12 |
| Chants | page des Chants (`.claude/rules/chants.md`) : Kyriale du *Liber Usualis* de 1961 par phases, puis antiennes mariales et chants au Saint-Sacrement | phase 1 (aspersion, messe I) livrée le 22/12 ; phase 2 (messes II à IX) livrée le 22/12 ; phase 3 (messes X à XVIII) livrée le 22/12 ; phase 4 (*Credo* I à VI, lus d'un seul tenant) livrée le 22/12 ; phase 5 (chants *ad libitum*) et Messe royale de Du Mont (G06) livrées le 22/12 ; phase 6 (antiennes à la Sainte Vierge, deux tons chacune) livrée le 22/12 ; phase 7 (douze chants au Saint-Sacrement) livrée le 22/12 ; phase 8 (22 chants de la liste de l'utilisateur, G07) à valider ; lot 2 (*Média vita*, GregoBase 3973 ; *O Redémptor*, GregoBase 8754 ; G08) le 23/12, à valider ; lot 6, étape a (22 chants grégoriens proposés par Claude et acceptés par l'utilisateur, 23/12 : 43 partitions, *Graduale Romanum* et *Liber Usualis* de 1961, *Chants of the Church* de 1956 ; découpe par repères ; G09 à G15) à valider ; réponses G06–G17 (23/12) : impropères complets, dix strophes du *Pange, lingua, gloriósi láuream* (GregoBase 638), acclamation de l’évêque |
| Prières, *Pater noster* | ton solennel du Missel de 1962 (GregoBase 18383, demande de l'utilisateur, 22/12 : Prières seules, pas les Chants) ; *Per ómnia sǽcula*… *audémus dícere* omis (demande de l'utilisateur, 22/12 : champ `omis`) : la partition commence à *Pater noster* et finit à *Sed líbera nos a malo* sans *Amen* ; elle ne remplace pas le texte de la prière, elle suit sous l'intertitre « À la messe chantée, ton solennel », avec ses éléments (textes et français de l'Ordinaire du Missel), tous `gregorien: true` (affichés dans l'affichage « Partition » seul, jamais dans une prière appelée) | à valider |
| Missel, propre | demande de l'utilisateur, 23/12 : propre grégorien des dimanches et fêtes de Ire et IIe classe en ligne (Avent, Noël, Épiphanie, Septuagésime ; saint Thomas, saint Étienne, saints Innocents, saint Nom de Jésus, Sainte Famille, Baptême, Cœur immaculé, saint Michel) et de la messe votive *pro sponso et sponsa* ; puis (même demande, 23/12) les six messes des défunts mises en ligne (trois du 2 novembre, obsèques, anniversaire, quotidienne : introït, graduel, trait, séquence, offertoire, communion) ; *Graduale Romanum* de 1961 (*Graduale Romanum* de 1908 pour les alléluias absents de la transcription de 1961) ; 134 partitions, une par pièce ; pièce reprise d'une autre messe : même partition sous chaque messe ; texte chanté différent du Missel : partition publiée avec les mots du *Graduale*, écart dit dans `note` (choix de l’utilisateur, 23/12, G16 et G17) ; comparaison des paroles : sans *Ps.*, ℣, ℟ ni rubriques, *ij.* après le premier *Allelúia*, *Allelúia* final de l'alléluia non noté, *Allelúia* du temps pascal (« T. P. ») du livre accepté ; à l'introït, reprise de l'antienne notée par son début (« Réquiem. ») acceptée ; de même, une reprise que le Missel écrit en entier sur sa dernière ligne, redite d'un passage précédent (*Quam olim* de l'offertoire des défunts) ; graphies œ et æ égales (*pœnis*/*pænis*, *proélio*/*prǽlio* : accord de l'utilisateur, 23/12, G18) | à valider |
| lecture audio | toucher une note lance la lecture depuis elle (demande de l'utilisateur, 22/12) ; voir « Lecture audio » | livrée le 22/12 |
| intermédiaires | une phase par demande de l'utilisateur (tout sauf préfaces et oraisons) | à venir |
| dernière | préfaces chantées, transcrites des photos de l'utilisateur | quand l'utilisateur annonce qu'il a le livre |

Préfaces demandées avant la dernière phase : inscrites dans `SUIVI.md` sous « en attente de photo », rien d'autre. Liste en attente : aucune.

## Bibliothèque

- `js/exsurge/exsurge.min.js` : bbloomf/exsurge 2.8.7, `dist/exsurge.min.js` du commit `40a2f0188c3fcec956c5e74916899068df1b0f35`, objet git `faf7f2c7…`, **jamais modifié** ; à côté : `LICENSE` (MIT), `LICENSE-OFL.txt` (glyphes NABC, non embarqués), `PROVENANCE.txt`. `verifier-gregorien.js` contrôle l'empreinte (SHA-256 en LF) ; une nouvelle version se décide avec l'utilisateur.
- Essai du 22/12, dans le code et dans Chrome : aucune requête hors du site (ni `fetch`, ni XHR, ni police distante ; les neumes sont des tracés SVG intégrés) ; seule la ligne finale `sourceMappingURL` peut faire demander `exsurge.min.js.map` au site par les outils de développement. Rendu en `file://`, dans `dist/` et dans les deux thèmes ; impression A4 en encre noire.
- `verifier.js` retire du contrôle des adresses les trois espaces de noms XML du SVG que nomme le code d'exsurge (`www.w3.org`), qui ne sont pas contactés. Il ôte aussi les groupes de notes des fichiers `js/gregorien/` avant de chercher une adresse sans protocole (un neume comme `kj//mvLKJ.ixij/` y ressemblerait).
- Poids : 310 Ko (95 Ko compressé), plus `js/gregorien.js` (11 Ko) et `css/gregorien.css` (3 Ko), seulement sur les pages qui ont des partitions ; chaque partition ajoute 1 à 3 Ko de données.

## Fichiers

| Fichier | Rôle |
|---|---|
| `js/exsurge/` | la bibliothèque, ses licences, sa provenance |
| `js/gregorien.js` | affichage « Partition » : place les zones des pièces dans les éléments marqués, dessin quand elles deviennent visibles, recalcul à la largeur ; après chaque dessin, `ChantPlayer.brancher(zone, score)` |
| `js/chant-player.js` | lecture audio (variable `ChantPlayer`) : notes lues dans le score d'exsurge, son par la Web Audio API, toucher, surlignage, défilement |
| `css/gregorien.css` | zones des pièces, texte masqué à l'œil ; couleurs du thème ; impression |
| `js/gregorien/<section>.js` | données d'une section : `GREGORIEN_MISSEL` (`missel.js`), `GREGORIEN_PRIERES` (`prieres.js`), `GREGORIEN_CHANTS` (`chants.js`) |
| `outils/verifier-gregorien.js` | contrôles, appelés par `outils/verifier.js` |
| `sources/gregorien/` | hors de git : fichiers GABC de GregoBase tels que téléchargés, photos, documents accordés, transcriptions ; jamais publiés |

## Chargement dans une page

Seulement sur une page qui a au moins une partition (contrôlé) :
- dans `<head>`, après la feuille de la page : `<link rel="stylesheet" href="css/gregorien.css">` ;
- à la fin de `<body>`, `js/gregorien/<section>.js` avant le script de la page, qui y cherche les partitions pour proposer la case « Partition » (23/12) ; puis, après lui et en dernier : `js/exsurge/exsurge.min.js`, `js/chant-player.js`, `js/gregorien.js` (contrôlé).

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
    lecture: 'separee',               // facultatif : lecture audio zone par zone
    hauteurDo: 'la',                  // facultatif : note du do à la lecture audio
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

- `pieces` : le corps du fichier de `sources/gregorien/`, découpé en pièces, une par élément du texte du site qui se chante. `element` : numéro de l'élément dans la liste `elements` de la prière (ou de la partie du Missel), compté à partir de 0 ; ni rubrique, ni intertitre ; chaque élément une fois, dans l'ordre. En-tête, clé et pièces mises bout à bout redonnent le fichier source : notes identiques groupe par groupe, texte modifié seulement de *j* en *i* (et blancs), contrôlé. L'en-tête recopié omet les lignes de commentaire (`% https://…` de GregoBase : aucune adresse Internet sur le site) et les numéros de page du livre (`, p. 1857` : aucune citation de page), et retire de la ligne `book` les livres postérieurs à 1962 (*Graduale Romanum* de 1974, *Gregorian Missal*… : le site n'en nomme aucun ; contrôlé, sauf document accordé) ; la comparaison les ignore, rien d'autre. Dans le corps, seul retrait permis : un texte au-dessus de la portée écrit en anglais par le Liber Usualis (`<alt>All kneel while this verse is sung.</alt>` du *Te Deum*), que dit déjà une rubrique française du site, et les indications « Schola », « Choir » (« Schola and Choir », « Choir repeats ») de *Christus vincit* (*Chants of the Church*, 1956), remplacées par une rubrique française (lot 6, 23/12, G12) ; un texte latin (`[alt:Hic genuflectitur.]` du *Veni, Creátor*) reste. Autre retrait permis : le code LaTeX `<v>…</v>` (consigne de mise en page de Gregorio, sans texte du livre, qu'exsurge afficherait : `\kern 6mm` de l'*Ite* XII). Une seconde ligne de paroles entre crochets (`I-[De-](gh)te,[o]` : *Deo grátias* écrit sous les notes de l'*Ite*, comme dans le livre) reste, et n'est pas une parole de la pièce : le répons garde son élément en texte (champ `note`). Le code `<v>…</v>` est ôté du fichier source avant la découpe en groupes de notes (il peut contenir une parenthèse : `<v>(</v>Al(f)` du *Lauda Sion*). Autre retrait permis : la mention anglaise `<i>at Mass only.</i>` du *Lauda Sion*, que dit une rubrique française ; de même `<i>Repeat the Ant.</i>` du *Confírma hoc*, dont la reprise est écrite en entier. Autre retrait permis : le renvoi sans note à un refrain, à la fin d’une strophe ou d’un reproche du Vendredi saint (`(h+) * Dulce.()`, `Crux fidélis.()`, `Pópule meus.()`), le site écrivant la reprise en entier. Une voyelle spéciale du GABC (`<sp>'ae</sp>`, ǽ, qu'exsurge affiche) compte comme ses lettres dans les paroles ; un signe ℟ écrit en clair (`R/.`, *Pater* du Missel) n'est pas une parole. La terminaison du ton psalmodique `<eu>E u o u a e</eu>` (*O sacrum convívium*) reste, notée comme dans le livre, et n'est pas une parole. Reprise d'une antienne (Chants, `reprise: true`) : les paroles sont le début du latin de l'élément.
- Tableau de litanies du *Liber Usualis* (formule notée une fois, invocations en colonnes sous ses notes) : origine `document` (`document: 'livres/liberusualis-1961.pdf'`, pages du livre), fichier `lu1961-litanies-<nom>.gabc` écrit par nous : chaque invocation reçoit la note de la colonne où le livre place chaque syllabe (note de récitation pour les syllabes d'avant les colonnes ; note creuse `r` pour la syllabe de plus que le livre prévoit), barre double après chacune ; répons noté à la première invocation seulement, comme dans le livre (le contrôle accepte l'invocation seule). Validation ligne par ligne comme une photo ; tant qu'elle manque, `validation: 'en attente'` (avertissement du contrôle : ni commit ni push).
- Adaptation (exception accordée par l'utilisateur le 22/12, litanies seules) : une litanie sans mélodie de 1962 au plus reçoit la formule des litanies des Saints appliquée à son texte ; origine `{ type: 'adaptation', livre: 'Liber Usualis, 1961', melodie: 'lu1961-litanies-saints.gabc', fichier, validation }`, `ref` obligatoire (G03) ; fichier écrit par nous dans `sources/gregorien/` (`adaptation-litanies-<nom>.gabc`) ; la page le dit sous le titre, dans l'affichage « Partition » seul (« Mélodie des litanies des Saints, adaptée à ce texte. », `js/gregorien.js`) ; validation par l'utilisateur comme une transcription. Contrôlé : mélodie des Saints seule, ancre `litanies-…` seule. Rien d'autre ne s'adapte.
- Plusieurs partitions sous une ancre : une par fichier source (GregoBase donne souvent une prière en plusieurs fichiers), sur des éléments distincts, dans l'ordre du texte. Un chant GregoBase en plusieurs éléments (`download.php?…&elem=2`, versets du *Roráte*) : un fichier par élément, `gregobase-<numéro>-<élément>.gabc`, le premier gardant `gregobase-<numéro>.gabc`.
- Début du fichier source omis (`omis: String.raw\`…\``, recopié pour la comparaison, jamais affiché) : accordé ancre par ancre par l'utilisateur (liste `OMISSIONS_ACCORDEES` de `verifier-gregorien.js`, avec la date) ; accordé : `pater-noster` (*Per ómnia*… *audémus dícere*), le 22/12.
- Litanies (élément `invocations`) : paroles = invocations de la série, chacune suivie de son répons (le sien, sinon celui de la série ou l'un de ceux que d'autres lignes écrivent, comme *oráte pro nobis*). Une pièce qui ne note que quelques invocations porte `modele: true` : sa zone se place en tête de la série sous la légende « Seules ces invocations sont notées ; la série suit en texte. », et le texte reste visible ; plusieurs pièces modèles (de fichiers différents) peuvent se suivre sur une série, chaque invocation une fois. Italique : une syllabe en italique qui porte une note (*o<i>ra</i> <i>pro</i>*, formule des litanies) est une parole ; seule une mention suivie d'un groupe sans note (*ij.*, *secreto*), ou isolée devant le texte (*Ps. 50.*), est retirée des paroles. Reprises du Kyriale : une phrase terminée par *ij.* ou *iij.* compte deux ou trois fois quand les paroles se comparent au texte de la page, qui écrit chaque invocation (Kyrie en neuf invocations). `String.raw` garde les barres obliques inverses ; un accent grave du GABC (virgule de respiration `` (`) ``) s'écrit par concaténation : ``String.raw`…(` + '`' + String.raw`)…` ``.
- Paroles d'une pièce = latin de son élément, aux accents, à la ponctuation, à la casse et aux graphies *i/j*, *ji/i* (*súbjicit*, *súbicit*), *æ/ae* près (contrôlé) ; un texte au-dessus de la portée (`<alt>…</alt>`, `[alt:…]`) n'est pas une parole ; pour un renvoi (*Glória Patri*, *Pater noster*), elles commencent par son texte et suivent la prière appelée. Un écart de mots se signale à l'utilisateur et s'écrit dans `note` (non affichée) ; la pièce n'est intégrée qu'avec son accord : elle garde alors les mots de son livre, et le texte du site ne change pas. Fichiers accordés : liste `ECARTS_ACCORDES` de `verifier-gregorien.js`, avec la date ; le contrôle exige la `note`, un écart réel, et au moins 85 % des lettres du texte du site dans le même ordre.
- Un élément du texte sans mélodie dans la source (réponse non notée, prière dite en secret) n'a pas de pièce : il reste en latin dans l'affichage « Partition ».
- ℣ et ℟ s'écrivent `<sp>V/</sp>` et `<sp>R/</sp>` (exsurge les rend « V. » et « R. » en rouge) ; une mention imprimée en italique (*secreto*) : `<i>…</i>()`.
- Livre de 1962 au plus (année lue dans `livre`), sauf transcription GregoBase accordée sans livre par l'utilisateur, numéro par numéro (liste `GREGOBASE_ACCORDES` de `verifier-gregorien.js`, avec la date ; `livre` dit alors « … sans livre vérifié », sans année ; point G obligatoire à la page qui l'utilise) : Messe royale de Du Mont, série de Joanna M. Kaczor (7921, 7936, 7917, 7945, 7937, 7916), le 22/12 (G06) ; *Veni, veni, Emmánuel* (7426), le 22/12 (« ne limite pas tes sources », G07) ; refusés : Graduale de 1974, *Triplex*, *Novum*, *Gregorian Missal*, *Liber cantualis*, *Graduale simplex*.
- Préface : `origine.type` vaut `photo` (contrôlé). Oraison : refusée (contrôlé).
- Origine `document` : partition imprimée dans un document que l'utilisateur fournit (PDF), transcrite en GABC telle qu'imprimée et validée ligne par ligne comme une photo (rendu présenté sous chaque ligne du document). Accordée document par document par l'utilisateur, même postérieur à 1962, quand aucune édition de 1962 au plus ne donne la pièce : liste `DOCUMENTS_ACCORDES` de `verifier-gregorien.js`, avec la date de l'accord ; le document est copié dans `sources/gregorien/`. Accordé : `benedictiones-mensae.pdf` (*Benedictiones mensæ*, monastère Saint-Benoît de Nursie, 2008, composé avec Gregorio ; même fichier que `sources/prieres/benedictiones-mensae.pdf`), le 22/12, pour la bénédiction de la table, absente de GregoBase.

## Affichage « Partition » (demande de l'utilisateur, 22/12)

- Un réglage de la page, comme le latin seul ou le français seul : **Prières** et **Chants** (`ad-altare-dei-chants`, `js/chants.js`), Affichage : « Latin et français », « Latin seul », « Français seul » (Prières), « Partition » (nommé « Grégorien » jusqu'au 23/12 ; valeur `gregorien` et classe inchangées) ; case absente quand il n'y a pas de partition (`prieres.md`, `chants.md`) ; mémorisé avec les autres réglages (`ad-altare-dei-prieres`). La page met la classe `affichage-gregorien` sur `<body>` (avec `affichage-la`) et marque chaque élément de la prière de sa vue seule `data-element="<numéro>"` (`js/prieres.js`).
- Chaque pièce prend la place du texte de son élément, à sa place : les rubriques restent entre les pièces, en rouge ; un élément sans pièce reste en latin ; une prière sans partition n'a pas la case « Partition » (demande de l'utilisateur, 23/12). Rien dans le sommaire ni dans la fenêtre d'une prière appelée (latin seul).
- Accessibilité : le texte d'un élément qui a sa pièce est masqué à l'œil seulement (lu par les lecteurs d'écran) ; zone `role="img"` « Partition grégorienne », SVG masqués aux lecteurs d'écran.
- Dessin d'une pièce quand sa zone devient visible (choix du réglage), puis quand la largeur de la colonne change (`ResizeObserver`, 150 ms) ; une seule mise en page à la fois. La page reconstruit son contenu (autre prière) : un `MutationObserver` remet les zones.
- Sans grande initiale (une pièce se lit comme le texte qu'elle remplace) ; portée sur toute la largeur de la colonne.
- Police : celle du texte qui entoure la partition (EB Garamond), au corps du texte ; portée de 2,85 corps (intervalle d'environ 9 px).
- Couleurs : exsurge reçoit des couleurs repères (`#010101` encre, `#030303` papier) que `css/gregorien.css` remplace par `--encre` et `--papier` ; texte en `var(--encre)` et rouge (astérisques, signes ℣ ℟, mentions) en `var(--rouge)` dans la feuille interne du SVG. La partition suit le thème sans recalcul et s'imprime en clair.
- Impression : l'affichage « Partition » s'imprime tel quel, coupure possible entre deux lignes de portée.
- Ni image, PDF ou SVG copiés : le GABC seul, rendu par exsurge.
- Choix gardés de la phase 0 : portée de 2,85 corps ; encre pour portée, neumes et paroles, rouge pour astérisques, ℣ et ℟. Le bouton « Grégorien » replié sous le passage (phase 0) est remplacé par ce réglage (22/12).
- **Missel** (23/12) : même réglage, quatrième choix de l'affichage, proposé dans la vue Propre pour une messe qui a des partitions (`aPartition`, `js/missel.js`) ; ailleurs la case est masquée et le choix gardé, le texte s'affichant en latin et français. Le texte d'une pièce chantée du propre est l'élément 0 (`data-element="0"`) ; `elementsDe` de `verifier-gregorien.js` trouve les éléments d'une partie de l'Ordinaire et le latin d'une pièce du propre (renvoi résolu). Mode d'emploi de la lecture une fois sous le titre de la messe (« …jusqu’à la fin de la pièce… ») ; chaque pièce garde son bouton « Réglages de lecture », placé sous son titre (`h3`, `js/chant-player.js`).

## Lecture audio (demande de l'utilisateur, 22/12)

Remplace l'interdit « aucune lecture audio » de la demande initiale. `js/chant-player.js`, sans bibliothèque ni requête ; le rendu d'exsurge n'est pas modifié (`js/gregorien.js` ne fait que passer le score dessiné).
- Toucher ou clic sur une note (à 28 px près, sur la ligne de portée touchée, paroles comprises) : lecture à partir d'elle. Pendant la lecture, un toucher sur n'importe quelle partition arrête tout : son coupé, surlignage effacé, retour au début ; de même à la fin, au changement de prière ou d'affichage, et quand la page est cachée. Une lecture à la fois sur la page. Un glissement qui sélectionne du texte ne lance rien.
- Lecture continue (demande de l'utilisateur, 22/12) : les zones d'une même ancre sont des découpes du site (strophes, séries, versets, fichiers GregoBase) et se lisent d'un seul tenant jusqu'à la fin de la prière, dans l'ordre de la page, avec au moins une double barre de silence d'une zone à l'autre. Exception : partition marquée `lecture: 'separee'` (pièces réellement distinctes ; à ce jour la bénédiction de la table), lue zone par zone.
- Clavier : la zone se focalise ; Entrée ou Espace lit depuis le début de la zone (et jusqu'à la fin) ou arrête.
- Notes : lues dans le score d'exsurge (`score.notations`, `note.pitch`), qui applique la clé, ses changements, le bémol de la clé et les altérations ; reliées au dessin par l'attribut `source-index` des `<use class="note">` (porrectus : la seconde note reprend le dessin de la première). Hauteurs relatives seules (le GABC n'est pas touché).
- Rythme (approximation) : notes égales de 0,42 s (constante `DUREE_NOTE`) ; point : durée doublée ; épisème horizontal : une fois et demie ; silences après les barres : virgule et quart de barre ½ note, demi-barre ¾, barre 1¼, double barre 1½.
- Hauteur de lecture (demande de l'utilisateur, 22/12) : transposition en demi-tons, une par ancre, appliquée à la synthèse ; 0 = do de la clé d'ut au do du milieu du piano (MIDI 60). Défaut : ambitus de toute la prière (note la plus grave, la plus aiguë) centré dans la plage des voix mixtes, la 2 à mi 4 (MIDI 45 à 64), au plus près si elle est plus large. Champ `hauteurDo` d'une partition (`'do'`, `'ré♭'`, `'ré'`, `'mi♭'`, `'mi'`, `'fa'`, `'fa♯'`, `'sol'`, `'la♭'`, `'la'`, `'si♭'`, `'si'` ; nom français, la règle des noms de champs du projet remplaçant le « doPitch: 'A' » proposé) : note du do imposée, à l'octave la plus proche du centrage ; posé : *Adóro te*, do = la (usage). Menu « Hauteur » (do = do … si, la valeur par défaut marquée « proposée » ; il garde l'octave choisie) et boutons d'octave « Plus grave », « Plus aiguë » (± 12 demi-tons, deux octaves au plus de part et d'autre du défaut, bouton grisé à la limite, état écrit : « octave proposée », « une octave plus bas »…) (demande de l'utilisateur, 22/12) ; le choix vaut dès la note suivante, sans arrêter ni relancer la lecture (notes déjà préparées réaccordées), et se garde par ancre dans `localStorage` (`ad-altare-dei-gregorien-hauteurs`, oublié quand il revient au défaut). API : `play(fromIndex)`, `stop()`, `isPlaying()`, `setTransposition(demiTons)`, `getTransposition()` sur le lecteur d'une prière (`ChantPlayer.lecteurDe(zone)`). `hauteurDo` et `lecture` contrôlés : valeurs permises, mêmes pour toutes les partitions d'une ancre.
- Vitesse (demande de l'utilisateur, 22/12) : lente, normale, allante, rapide (durée des notes × 1,35, 1, 0,8, 0,65) ; la même pour toute la page, gardée dans `localStorage` (`ad-altare-dei-gregorien-vitesse`) ; vaut dès la note suivante, sans arrêter la lecture.
- Réglages de lecture (demande de l'utilisateur, 22/12) : hauteur, octave et vitesse repliés sous un bouton « Réglages de lecture », au motif du bouton « Réglages » de la page (intitulé en petites capitales, résumé d'une ligne en italique, « Ouvrir » / « Replier »), sous le mode d'emploi.
- Son : Web Audio, timbre d'orgue doux (forme d'onde à cinq harmoniques), attaque et extinction de quelques centièmes ; volume 0,66 (triplé le 23/12, demande de l'utilisateur), à garder au-dessous de 1 pour ne pas saturer ; contexte audio créé ou repris au premier toucher, la lecture attend qu'il reparte. Boucle de préparation à 60 ms, 0,25 s d'avance, identifiant de lecture invalidé par l'arrêt.
- Note jouée en rouge (`.note-jouee`, `--rouge`), encre à l'impression ; la ligne revient au centre de l'écran quand elle en sort (sans animation si l'appareil demande moins de mouvement). Suivi (demande de l'utilisateur, 23/12) : dès que le visiteur défile lui-même (molette, doigt, clavier, barre de défilement), la page ne suit plus la lecture et le bouton « Revenir au passage joué » paraît en bas de l'écran ; il ramène au passage joué et rétablit le suivi. Une nouvelle lecture le rétablit aussi ; le bouton disparaît à l'arrêt. Un défilement sans geste du visiteur (celui de la lecture, une mise en page) ne compte pas. Même code, recopié, dans le lecteur polyphonique.
- Mode d'emploi sous le titre de la prière, dans l'affichage « Partition » seul : « Pour écouter la partition, touchez une note ou cliquez dessus : la lecture part de cette note et va jusqu’à la fin. Un second toucher l’arrête. », puis le bouton « Réglages de lecture ».

## Place des partitions dans chaque onglet

La partition se rattache à l'élément du contenu principal (`<main>`) qui porte l'ancre ; ses pièces, aux éléments de ce passage :
- **Missel, Ordinaire** : la partie (`ordinaire-<partie>` : Kyrie, Gloria, Credo, Sanctus, Agnus Dei, dialogues…) ; préface : `ordinaire-preface-<code>` (photo seulement).
- **Missel, Propre** : la pièce (`propre-<code>-<pièce>` : introït, graduel, alléluia, trait, séquence, offertoire, communion ; `propre-<code>-temps-pascal-<pièce>`). Rien dans la fenêtre des pièces du jour, ni dans la liste.
- **Prières** : la prière, dans sa vue seule (`<article data-priere="<ancre>">`).
- **Chants** : le chant, dans sa vue seule (`<article data-chant="<ancre>">`) ; les textes chantés viennent de l'Ordinaire du Missel (`.claude/rules/chants.md`).
- **Cérémonial** : non pris en charge (pas de texte chanté en entier) ; à ajouter à la première demande (recherche des ancres dans `verifier-gregorien.js`, entrée dans `SECTIONS`, variable dans `js/gregorien.js`).
- **Accueil (Ordo)** : jamais de partition ni de texte du Missel ; le lien de l'Ordo mène au passage dans sa page.

## Déroulement d'une demande (phases intermédiaires)

1. Reformuler : onglet, ancre du passage, pièce.
2. Demander chaque fois la mélodie ou le ton voulu, en listant ceux qui existent (même si l'utilisateur a choisi pour une autre pièce) ; s'il n'y en a qu'un, l'annoncer.
3. Récupérer le GABC sur GregoBase (transcriptions CC0, version du *Graduale Romanum* ou du *Liber Usualis* de 1961, ou antérieure) ; noter son numéro et le livre ; enregistrer le fichier tel quel dans `sources/gregorien/gregobase-<numéro>.gabc`. Site inaccessible : donner le lien de la pièce et attendre que l'utilisateur dépose le fichier.
4. Comparer le texte chanté au texte du site, signaler tout écart de mots (champ `note`), harmoniser seulement *i* pour *j*.
5. Intégrer (une pièce par élément du texte) ; `generer-sw.js`, `assembler.js`, `verifier.js` ; captures à 375 et 1280 px, deux thèmes, affichage « Partition » et un autre affichage.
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
