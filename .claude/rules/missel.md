---
paths:
  - "missel.html"
  - "css/missel.css"
  - "js/missel.js"
  - "js/messe-du-jour.js"
  - "js/donnees-missel/**"
  - "outils/verifier-missel.js"
  - "outils/collationner-missel.js"
  - "outils/generer-index-missel.js"
  - "outils/importer-propre.js"
---

# Règles propres au Missel

Le Missel (`missel.html`) donne les textes de la messe en latin et en français, avec leurs rubriques, selon le Missel romain de 1962. Contrairement au Cérémonial, il publie les textes du prêtre en entier, Canon compris. Ces règles complètent `CLAUDE.md`, qui reste valable. Les sources, les corrections, les révisions et le plan des parties sont dans `SOURCES-MISSEL.md` : le lire avant de toucher aux textes.

Trois vues, partagées par un bouton :
- **Ordinaire** (`missel.html#ordinaire`) : tout l'Ordinaire, avec l'aspersion avant la messe et les prières léonines après la messe basse.
- **Propre** (`missel.html#propre`) : la messe du jour (d'après l'Ordo) et la liste des messes en ligne ; `missel.html#propre-<code>` ouvre une messe.
- **Messe du jour** (`missel.html#messe`) : la messe d'un jour du début à la fin, Ordinaire et propre réunis (voir « Messe du jour »).

## État

| Phase | Contenu | État |
|---|---|---|
| 0 | inventaire, règles, conventions, plan | validée le 20/12 |
| 1 | page, styles, script, outils ; des prières au bas de l'autel au Credo | validée le 20/12 |
| 2 | de l'offertoire à la fin du Canon, préface commune | validée le 20/12 |
| 3 | du Pater au dernier évangile, renvoi complet | validée le 20/12 |
| 4 | textes rédigés : aspersion, prières léonines, préfaces | validée le 20/12 ; préfaces chrismale, des Saints et de la Dédicace ajoutées le 22/12 (M12 à M14) |
| 5 | collationnement, unité du style, impression, `dist/missel.html`, activation dans la navigation et sur l'accueil | validée et publiée le 20/12 |

Propre de la messe (prompt du 20/12) : phase 1, codes de l'Ordo ; phase 2, Ordinaire et préfaces relus sur le Missel de 1962 (publiées le 20/12) ; phase 3, vue Propre, index et liens de l'Ordo, pilote de huit messes et du commun des docteurs (publiée le 20/12) ; phase 4, lot 1, 25 messes et quatre communs (publiée le 21/12) ; phase 5, lot 2, 25 messes dont les vingt votives (publiée le 21/12) ; lot exceptionnel, étape A, 20 messes (publiée le 23/12) ; ensuite un lot par phase.

Une phase par échange, validée par l'utilisateur. Section activée en phase 5 : liens dans la navigation de toutes les pages et dans la liste des sections de l'accueil.

## Fichiers

| Fichier | Contenu |
|---|---|
| `missel.html`, `css/missel.css`, `js/missel.js` | page, styles propres, affichage et réglages |
| `js/textes.js` | mise en forme des textes, partagée avec les Prières (`.claude/rules/prieres.md`) |
| `js/messe-du-jour.js` | `MesseDuJour` : ce qui se dit à la messe d'un jour, dans l'ordre ; ni affichage ni texte liturgique ; chargé avant `js/missel.js` |
| `js/donnees-missel/ordinaire.js` | `MISSEL_ORDINAIRE` : les parties, dans l'ordre |
| `js/donnees-missel/prefaces.js` | `MISSEL_PREFACES` |
| `js/donnees-missel/propre*.js`, `conclusions.js` | propre de la messe (voir « Propre de la messe ») |
| `js/ordo/sanctoral.js`, `js/ordo/ordo.js` | chargés aussi par `missel.html`, pour la messe du jour (l'affichage de l'Ordo ne s'y lance pas) |
| `outils/verifier-missel.js` | contrôles, appelés aussi par `outils/verifier.js` |
| `outils/collationner-missel.js` | compare le latin et le français des données au fichier source ; pour le propre, à la base d'import corrigée et à Fillion |
| `outils/generer-index-missel.js` | écrit `js/ordo/index-missel.js` (à relancer après tout ajout au propre ou aux préfaces) |
| `SOURCES-MISSEL.md` | provenance, corrections, révisions, textes rédigés, plan |
| `dist/missel.html` | fichier unique hors ligne, produit par `node outils/assembler.js` (à relancer après toute modification du Missel) ; les liens vers les autres pages y deviennent du texte simple |

`css/commun.css`, le moteur et les données du Cérémonial ne se modifient pas pour le Missel.

## Latin

- Source : `sources/ordinaire-messe-source.txt` (non publiée). Corrections permises : accent manquant, graphie en i, *æ* pour *oe*, coquille évidente, et mots, ponctuation ou majuscules d'après le Missel de 1962 numérisé (`sources/missel-1962.pdf`, lu sur l'image). Chacune figure dans un tableau de `SOURCES-MISSEL.md`.
- Tout autre écart avec le texte de 1962 est marqué « à vérifier » (point M), jamais corrigé en silence.
- Accents toniques conservés partout, aussi sur les capitales (*Ómnia*).
- Texte absent de la source : c'est le texte réel du Missel de 1962 ou du propre de France, avec `origine_texte: 'claude'` et une ligne dans la liste de `SOURCES-MISSEL.md`. Un doute sur un mot : « à vérifier », jamais un complément au hasard.
- Pas de notation musicale dans les données du Missel : seulement « chanté » et, si utile, le nom du ton. Exception (demande de l'utilisateur, 23/12) : partitions grégoriennes des pièces chantées du propre (introït, graduel, alléluia, trait, séquence, offertoire, communion), dans `js/gregorien/missel.js`, montrées par l'affichage « Partition » de la vue Propre, seulement pour une messe qui en a ; ailleurs (vue Ordinaire, messe sans partition), le choix est gardé et le texte s'affiche en latin et français ; règles dans `gregorien.md`. Le texte d'une pièce chantée est marqué `data-element="0"` (`js/missel.js`) ; un avis unique de lecture suit le titre de la messe.

## Traduction française

Traduction de l'utilisateur, révisée dans le style des missels anciens ; ce qui manque est traduit pour le site. Aucune mention sur la page : une traduction propre au site ne porte pas de source ; seule une traduction reprise (Fillion) est nommée (demande de l’utilisateur, 23/12).

Critères de révision :
1. Plus littérale, et dans l'ordre du latin quand le français le permet.
2. Vouvoiement de Dieu ; « Ainsi soit-il » ; « Saint-Esprit ».
3. Vocabulaire traditionnel : « Dieu des armées » (*Sábaoth*), « qui effacez les péchés du monde » (*qui tollis*), « avoir pour agréable » (*accéptum habére*), « Testament » (*testaméntum*).
4. Un passage déjà conforme ne change pas. Toute révision a une raison écrite dans le tableau de `SOURCES-MISSEL.md`, et l'élément porte `revise: true`.
5. Jamais de phrase recopiée d'une traduction protégée (Lefebvre, Feder…) ni de la traduction liturgique en usage depuis 1970.
6. Aucun intitulé éditorial : nom usuel ou incipit latin.

La traduction de départ est de l'utilisateur (réponse du 20/12/2026) : elle peut être publiée et révisée.

## Rubriques

- Brèves, en français, rédigées pour le site d'après les rubriques du Missel de 1962 et le Code des rubriques de 1960.
- Le détail des gestes reste dans le Cérémonial : une rubrique peut y renvoyer par un lien vers `ceremonial.html`.
- Usage antérieur à 1962 encore répandu (Confiteor avant la communion des fidèles) : le texte suit 1962, une `note` signale la différence, niveau `usage_courant`.

## Données

Partie : `{ id, la, fr, section, elements }`. `id` est l'ancre (`ordinaire-…`) ; il ne change plus une fois publié. `section` sert au sommaire (« Canon », « Communion »…).

| Champ d'un élément | Valeurs |
|---|---|
| `id` | obligatoire pour un texte, unique ; repère dans `SOURCES-MISSEL.md` (révisions, textes rédigés) |
| `type` | `texte`, `rubrique`, `propre`, `renvoi` |
| `qui` | `pretre`, `diacre`, `sous_diacre`, `servant`, `peuple`, `choeur`, `tous` |
| `signe` | `versicule` (℣) ou `repons` (℟), dans un dialogue ; une réponse est aussi mise en retrait |
| `la`, `fr` | texte ; une rubrique n'a que `fr` ; un élément `propre` n'a que son étiquette (« Introït du jour ») |
| `formes` | liste parmi `basse`, `chantee`, `solennelle` |
| `voix` | `haute`, `basse`, `secret`, `chante` |
| `niveau` | `rubrique`, `usage_courant`, `a_verifier` |
| `ref` | numéro M, obligatoire si `niveau` vaut `a_verifier` |
| `origine_texte` | `source`, `claude` |
| `revise` | `true` si la traduction de la source a été révisée |
| `note` | facultative |
| `lien` | rubrique seulement : `{ href: 'ceremonial.html', texte: '…' }` |
| `jour` | condition, ou liste de conditions toutes requises, de la vue « Messe du jour » ; aussi sur une partie ; absent : se dit toujours |
| `fr_jour`, `fr_defunts` | rubrique seulement : son texte dans cette vue, le choix étant fait ; et à une messe des défunts |

La vue Ordinaire ignore `jour`, `fr_jour` et `fr_defunts` : elle garde tous les cas et leurs rubriques.

- `voix` (décision de l'utilisateur, 21/12/2026) : `secret` pour ce que le prêtre dit seul sans être entendu (offertoire, Canon, prières de l'encensement, *Per evangélica dicta*…) ; `basse`, à la messe chantée et à la messe solennelle, pour le Kyrie, le Gloria, le Credo, le Sanctus, l'Agnus Dei et les textes du propre que le prêtre lit pendant que le chœur les chante, pour ce qui se dit avec les ministres ou les servants, et pour l'*Amen* après le *Suscípiat* ; tous ces textes sont à voix haute à la messe basse, sauf cet *Amen*. La formule de communion des fidèles se dit à voix haute. À l'aspersion, le psaume est chanté par le chœur, jamais récité à part par le célébrant et les servants.
- `qui` et `voix` acceptent aussi un objet par forme : `{ basse: 'servant', chantee: 'choeur', solennelle: 'choeur' }`. Ainsi un texte n'est jamais écrit deux fois.
- `qui` accepte une liste quand deux personnes disent le texte : `['diacre', 'sous_diacre']`.
- Un élément sans objet pour la forme choisie est masqué, pas grisé.

Exemple :

```js
{ type: 'texte', qui: { basse: 'servant', chantee: 'servant', solennelle: ['diacre', 'sous_diacre'] },
  la: 'Ad Deum qui lætíficat iuventútem meam.', fr: 'Vers Dieu qui réjouit ma jeunesse.',
  formes: ['basse', 'chantee', 'solennelle'], voix: 'haute', niveau: 'rubrique', origine_texte: 'source' }
```

Préface : `{ id, la, fr, origine, origine_texte, niveau, ref, revise, note, texte_la, texte_fr }` ; « \n » sépare les paragraphes. La page affiche toutes les préfaces à la suite de la partie `ordinaire-preface`, chacune sous son ancre ; une liste de liens les précède dès qu'il y en a plus d'une. `id` est le code de l'Ordo (`avent`, `careme`…) ; `origine` vaut `missel_1962` ou `propre_france`. Une préface de France porte la mention « propre à la France » ; elle a le niveau `a_verifier` et un point M, puis, une fois le point résolu, le niveau `rubrique` et une note. Elle suit l'usage de France de 1962, jamais les textes de *Quo magis* (2020). Une préface dont le texte n'est pas établi par une source sûre n'a pas d'entrée : ni texte approximatif, ni titre seul. Préface de la Dédicace : latin et français transmis par l'utilisateur (M12, 22/12), texte continu de l'usage de France. Une préface de France transmise par l'utilisateur (photographie d'un missel imprimé) garde le texte et la ponctuation de l'imprimé, début et conclusion compris (M11, M13). Les règles d'emploi des préfaces relèvent de l'Ordo, pas du Missel.

## Propre de la messe

Prompt du 20/12/2026 (décisions D1–D10 dans `SUIVI.md`) : environ 390 messes (calendrier général, messes votives, messes des défunts, propre de France), par lots de 25 messes au plus (`sources/codes-et-lots.md`), une session par lot. Sources, méthode, lots livrés et corrections du latin : `SOURCES-MISSEL.md`, partie 12.

**Exclus** (une rubrique d'une phrase signale le rite omis) : bénédictions et processions, messe chrismale, Vendredi saint, vigile pascale, absoute, oraisons votives sans messe propre (action de grâces, ordinations, oraisons diverses…), commémoraisons (ni affichées, ni rédigées). Inclus : Rameaux (messe), lundi au mercredi saints, Jeudi saint (messe du soir) ; trente et une messes votives : les onze que le Missel attribue aux jours de la semaine et vingt pour diverses circonstances, époux, malades, paix… (demandes de l'utilisateur, 21 et 23/12/2026, qui modifient D5) ; messes des défunts et propre de France (lot exceptionnel).

**Lot exceptionnel** (demande de l'utilisateur, 23/12/2026, qui modifie D5 ; avant le lot 3) : toutes les messes des défunts (les trois du 2 novembre et trois `defunts-…`), les onze messes votives restantes qui ont leurs textes propres (`votive-…`) et le propre de France de 1962 (`france-…`). Étape A, écrite le 23/12 : 20 messes, dont trois de France, toutes dans le Missel de 1962. Étape B : six messes de France (saintes Geneviève, Bernadette et Clotilde ; saints Jean-Baptiste de la Salle, Louis et Remi), hors ligne tant que l'utilisateur n'a pas transmis leur texte latin. Les codes `defunts-…` et `france-…` ne sont pas donnés par l'Ordo, qui suit toujours le calendrier général.

**Messes des défunts** : celles du 2 novembre dans `propre-saints-novembre.js` (groupe `saints`, données par l'Ordo), les trois autres dans `propre-defunts.js` (groupe `defunts`). Préface `defunts`, trait et séquence, ni alléluia ni temps pascal (contrôlé). Le *Dies iræ* n'est écrit qu'à `11-02-defunts-1` ; les autres y renvoient. Les *Oratiónes divérsæ pro defúnctis* sont les textes `autres` de `defunts-quotidienne`, sous leur numéro du Missel, dans le même ordre à la collecte, à la secrète et à la postcommunion ; les autres messes y renvoient par une rubrique. L'absoute reste exclue : la rubrique de `defunts-obseques` le dit.

**Propre de France** : `propre-france.js`, groupe `france`, dernier de la liste. Une messe `france-…` ne remplace pas celle du même saint au calendrier général (`07-19-…`, `08-08-…`), qui garde son code ; sa rubrique le dit. Préface des Saints (`saints`), comme l'Ordo aux fêtes de saints sans préface propre.

**Messes votives** : fichier `propre-votives.js` (`MISSEL_PROPRE_VOTIVES`), groupe `votives` (« Messes votives ») de `propre.js`, après les communs. Code `votive-…`, que l'Ordo ne donne pas : elles s'ouvrent depuis la liste de la vue Propre, jamais depuis l'Ordo. `preface` obligatoire ; celle du Saint-Sacrement a la préface de France (`saint-sacrement`, décision de l'utilisateur, 21/12/2026). Leurs titres latins sont ceux du Missel (« Missa de Ángelis », « Pro sponsis »). Le samedi, la messe votive est celle de la Sainte Vierge (`sainte-marie-samedi-…`).

### Fichiers

| Fichier | Variable | Contenu |
|---|---|---|
| `js/donnees-missel/propre-temps-<période>.js` | `MISSEL_PROPRE_TEMPS_<PÉRIODE>` | temps : `avent`, `noel`, `apres-epiphanie`, `septuagesime`, `careme`… |
| `js/donnees-missel/propre-saints-<mois>.js` | `MISSEL_PROPRE_SAINTS_<MOIS>` | fêtes fixes, un fichier par mois |
| `js/donnees-missel/propre-communs.js` | `MISSEL_PROPRE_COMMUNS` | communs des saints, puis la messe de la Sainte Vierge le samedi (quatre messes `sainte-marie-samedi-…`, codes de l'Ordo) |
| `js/donnees-missel/propre-votives.js` | `MISSEL_PROPRE_VOTIVES` | les trente et une messes votives |
| `js/donnees-missel/propre-defunts.js` | `MISSEL_PROPRE_DEFUNTS` | messes des défunts, hors du 2 novembre |
| `js/donnees-missel/propre-france.js` | `MISSEL_PROPRE_FRANCE` | propre de France |
| `js/donnees-missel/propre.js` | `MISSEL_PROPRE` | liste unique des groupes `{ groupe, titre, titre_la, messes }` (`temps`, `saints`, `communs`, `votives`, `defunts`, `france`), qui réunit les fichiers ci-dessus dans l'ordre du missel |
| `js/donnees-missel/conclusions.js` | `MISSEL_CONCLUSIONS` | conclusions des oraisons, écrites une fois |
| `js/ordo/index-missel.js` | `MISSEL_INDEX` | produit par `node outils/generer-index-missel.js` : `{ propres: { code: titre_fr }, prefaces: [codes] }`, titres seulement ; chargé par `index.html` avant `ordo.js` |
| `outils/importer-propre.js` | — | importe le latin de Divinum Officium dans `sources/propre/base.json` (sans la base, s'arrête sans erreur) |

Ajouter un fichier : le charger dans `missel.html` avant `propre.js`, l'ajouter à `propre.js`, puis lancer `node outils/generer-index-missel.js`. Chaque fichier est une liste de messes, dans l'ordre du missel.

Les données d'un lot s'écrivent dans `sources/propre/` (hors de git), jamais directement dans `js/donnees-missel/` : latin absent de Divinum Officium, extrait de la couche de texte du Missel, relu sur l'image et versé dans `base.json` par `outils/importer-propre.js` ; corrections du latin (`corrections-<lot>.md`, puis `corriger.js`), français (`fr-<lot>.js`, avec `ordre` par fichier : codes des messes dans l'ordre du missel), puis `assembler-lot.js <lot>`, qui refuse un latin et un français au nombre de lignes différent, puis `accents.js`, qui liste les mots de trois syllabes sans accent et les graphies divergentes, à trancher sur l'image du Missel.

### Une messe

`{ code, titre_la, titre_fr, station, preface, rubrique, temps_pascal, <pièces> }`
- `code` : celui de l'Ordo (`.claude/rules/ordo.md`), écrit dans les données, jamais déduit du nom ; il ne change plus une fois publié. L'Ordo ne donne pas les codes `commun-…`, `votive-…`, `defunts-…` et `france-…`.
- `station` : « à Saint-Pierre » (affiché « Station à Saint-Pierre »). `rubrique` : remarque d'une phrase sur toute la messe.
- `preface` : code de la préface (`avent`), absent pour un commun (code `commun-…`), obligatoire pour toute autre messe, y compris celle de la Sainte Vierge le samedi. Une préface absente de `MISSEL_PREFACES` n'est permise que nommée sous un point M ouvert (`PREFACES_SANS_TEXTE` de `verifier-missel.js`, vide depuis M12).
- Pièces, dans l'ordre du missel : `introit`, `collecte`, `lectures`, `epitre`, `graduel`, `alleluia`, `trait`, `sequence`, `evangile`, `offertoire`, `secrete`, `communicantes`, `hanc_igitur`, `communion`, `postcommunion`, `oraison_sur_peuple`. Obligatoires : introït, collecte, épître, évangile, offertoire, secrète, communion, postcommunion. Une pièce sans objet est absente. Une séquence a une ligne par strophe ; « | », entre deux espaces, y sépare les vers (à la ligne à l'affichage), en même nombre en latin et en français (contrôlé).
- `lectures` (Quatre-Temps…) : liste, avant l'épître, de `{ lecon, graduel, hymne, oraison }` ; les samedis des Quatre-Temps en ont cinq, avec `hymne` à la cinquième.
- `temps_pascal` : `{ <pièce>: … }`, texte qui remplace la pièce au temps pascal (l'alléluia qui remplace graduel et trait est affiché après le trait).

### Une pièce

`{ rubrique, reference, titre_la, titre_fr, la, fr, conclusion, origine_texte, origine_fr, revise, niveau, ref, note, autres }`, ou `{ renvoi: 'code' }` quand la messe reprend la pièce d'une autre (même clé ; la page affiche le texte et le nom de la messe d'où il vient).
- `la`, `fr` : « \n » sépare les lignes, affichées en regard une à une (même nombre de lignes dans les deux langues). En tête de ligne, `Ps.`, `℣.`, `℟.` sont en rouge ; `{…}` entoure une rubrique dans le texte (`{T. P.}`, `{Hic genuflectitur}`).
- `reference` : nom complet du livre, « 1 Pierre 5, 6-11 », jamais « 1 P. 5 » (refusé par `verifier-missel.js`).
- `titre_la`, `titre_fr` : titre de la lecture (« Léctio Isaíæ Prophétæ. »), obligatoires avec la référence pour `epitre`, `evangile`, `lecon`.
- `conclusion` : obligatoire pour une oraison (`collecte`, `secrete`, `postcommunion`, `oraison_sur_peuple`, `oraison` des leçons) : `per-dominum`, `per-dominum-eiusdem` (l'oraison a nommé le Saint-Esprit), `per-eundem`, `qui-tecum`, `qui-vivis`, `passion` (collecte de la messe votive de la Passion). Le latin de l'oraison finit par « : » ou « . », le français par un point ; la conclusion suit sur la même ligne.
- `origine_texte` : `source` (latin importé puis relu sur le Missel) ; `origine_fr` : `fillion` (lectures), `claude` (traduction du site), `utilisateur`.
- `revise: true` : lecture de Fillion ajustée au-delà de la formule d'ouverture (voir `SOURCES-MISSEL.md`, partie 12).
- `autres` : autres textes permis (autre épître, oraison « pour un docteur non pontife »…), même forme, chacun avec sa rubrique ; non affichés quand la pièce est reprise par renvoi.

`communicantes` et `hanc_igitur` propres se rangent dans le propre ; l'Ordinaire garde le texte commun et ses onze emplacements « … du jour », sans texte.

## Messe du jour

Demande de l'utilisateur, 24/12/2026. Une seule page suit toute la messe du jour choisi, sans choix laissé au lecteur : ce qui ne se dit pas ce jour-là est absent, sans mention.

- **Source** : `MISSEL_ORDINAIRE`, le propre et les préfaces ; aucun texte recopié. Le jour, le *Glória*, le *Credo*, la préface, le *Communicántes* et le *Hanc ígitur* viennent de l'Ordo (jamais du champ `preface` de la messe, qui diffère en semaine).
- **Conditions** du champ `jour` : `CONDITIONS` de `js/messe-du-jour.js` (`gloria`, `credo`, `defunts`, `hors-defunts`, `psaume-42`, `hors-passion`, `asperges-me`, `vidi-aquam`, `octave-paques`…). `jamais` : rubrique qui n'annonce qu'un choix, ou *Benedicámus Dómino*.
- **Chants** : au temps pascal, ceux de `temps_pascal` ; une messe qui a l'alléluia et le trait donne le trait de la Septuagésime à Pâques, l'alléluia sinon ; ni alléluia aux féries de l'Avent et à la vigile de Noël en semaine, ni trait aux féries qui reprennent la Septuagésime, la Sexagésime ou la Quinquagésime.
- ***Communicántes* propre** : continué par le texte commun à partir de « sed et beáti Ioseph » (« puis celle du bienheureux Joseph ») ; ces mots ne changent pas dans l'Ordinaire sans `suiteDuCommunicantes`.
- **Messes des défunts** : Ritus servandus XIII (ni psaume 42, ni bénédiction, eau non bénite, *Requiéscant in pace*…).
- **Rubrique d'omission** (prières au bas de l'autel) : Cendres, Rameaux, Purification, quand le rite précède la messe (`RITE_AVANT`).
- **Pas encore suivies** (`PARTICULIERES`) : Jeudi saint, mercredi et samedi des Quatre-Temps de Pentecôte ; une phrase et un lien vers l'Ordinaire. À traiter avec le lot de leur propre.
- **Propre pas en ligne** : l'Ordinaire du jour avec, à leur place, le nom des pièces ; un seul avis, en tête.
- **Hors de cette vue** : messe suivie d'une procession ou de l'absoute, messes votives, partitions (affichage « Partition » : latin et français).

Interface : champ de date et « Aujourd'hui » à côté du titre ; nom du jour ; choix de la messe s'il y en a plusieurs (Noël, 2 novembre) ; réglages communs, forme de la messe comprise ; sommaire des parties du jour, qui défile sans changer l'adresse, pour que celle-ci garde le jour. Identifiants `messe-partie-…`, distincts de ceux de l'Ordinaire. Sur téléphone, le bouton dit « Du jour ».

Contrôle (`verifierMesseDuJour`, `outils/verifier-missel.js`) : conditions connues ; pour chaque jour de 2024 à 2035 et chaque forme, un seul renvoi, une seule préface en ligne, *Glória* et *Credo* selon l'Ordo, pièces obligatoires une seule fois, leçons, séquence et oraison sur le peuple présentes, ni alléluia de la Septuagésime à Pâques, ni trait au temps pascal.

## Adresses et liens

| Adresse | Ouvre |
|---|---|
| `missel.html#ordinaire`, `missel.html#propre` | la vue |
| `missel.html#ordinaire-<partie>` | une partie de l'Ordinaire |
| `missel.html#ordinaire-preface-<code>` | une préface |
| `missel.html#propre-<code>` | une messe du propre ; un code absent ouvre la liste, avec une phrase |
| `missel.html#propre-<code>-<pièce>` | une pièce (`-introit`, `-lectures`, `-oraison-sur-peuple`…) |
| `missel.html#propre-liste` | la liste des messes en ligne |
| `missel.html#messe` | la messe d'aujourd'hui, du début à la fin |
| `missel.html#messe-2027-01-17` | celle d'un autre jour ; suivie de `-<code>` quand il y en a plusieurs (`#messe-2026-12-25-noel-aurore`) ; date impossible : aujourd'hui |

Le début de l'ancre (`ordinaire`, `propre` ou `messe`) choisit la vue ; une ancre inconnue ouvre l'Ordinaire.

**Liens depuis l'Ordo** : toujours `missel.html#propre-<code>` pour la messe et `missel.html#ordinaire-preface-<code>` pour la préface, avec les codes des données, d'après `MISSEL_INDEX`. « Suivre la messe » mène à `missel.html#messe-<date>`. L'Ordo ne recopie aucun texte du Missel. Un lien n'est affiché que si l'entrée existe.

**Depuis l'Ordinaire** : un emplacement « … du jour » ouvre dans une fenêtre la seule pièce demandée (demande de l'utilisateur, 21/12/2026), prise dans la dernière messe consultée le jour même, sinon dans la première messe du jour en ligne ; la mention qui suit le lien nomme la messe. La fenêtre (`<dialog id="fenetre-piece">`) a une croix en haut et, en bas, « Voir tout le propre », qui ouvre `#propre-<code>` ; le retour du navigateur ramène à la partie de l'Ordinaire quittée. Elle se ferme aussi avec Échap ou d'un clic à côté. Pièce absente : une phrase le dit ; aucune messe en ligne : « Voir les messes en ligne » ; leçons, séquence ou oraison sur le peuple, sans emplacement à l'Ordinaire, sont signalées par une phrase. Le lien garde son adresse vers le propre (nouvel onglet, navigateur sans `<dialog>`).

## Interface

- Sous le titre, bouton à trois positions « Ordinaire | Propre | Messe du jour » : texte et filet, sans pastille colorée ; clavier et toucher.
- Réglages mémorisés (`localStorage`, dans un `try/catch`) : affichage (latin et français, latin seul, français seul) et forme de messe (basse, chantée, solennelle).
- Téléphone : réglages dans un panneau repliable en haut, sommaire par un bouton, une colonne, latin puis français. Ordinateur : sommaire à gauche, texte en regard au centre.
- Composants de `commun.css` utilisés tels quels : `.bilingue`, `.rubrique`, `.rubrique-marque`, `.titre-partie-messe`, `.signe-versicule`, `.signe-repons`, `.signe-croix`. Le latin d'un texte suivi est en romain.
- En tête de l'Ordinaire, en messe basse seulement, un lien « Apprendre les réponses du servant » vers `reponses.html` ; absent du fichier unique et de l'impression (`.claude/rules/reponses.md`).
- Réponses distinguées du texte du prêtre par le signe ℟ et la typographie, jamais par la couleur seule.
- Croix : `+` dans les données ; la police n'a ni ✠ ni ✛. Une croix que le Missel imprime suit sa place, même au milieu d'un mot (*bene+dicáris*) ou en tête (*+ Inítium*) ; en français, elle précède le mot qui porte la bénédiction (décision de l'utilisateur, 22/12/2026, M16).
- Une ligne en petites capitales (« Prêtre · à voix haute ») dit qui parle et de quelle voix, chaque fois que cela change.
- Dans une rubrique ou une note, `*mots*` marque des mots latins : en romain dans la rubrique en italique.
- Plusieurs éléments « usage courant » à la suite : la mention n'est affichée qu'une fois, après le dernier.
- `<head>` : bloc d'application repris de `ceremonial.html` (`DEBUT APPLICATION` … `FIN APPLICATION`), exigé par `verifier.js`.
- Paroles de la consécration en capitales, comme dans la source.
- Au rechargement, la page va elle-même à l'ancre de l'adresse (le contenu est construit par le script), puis y retourne une fois la police chargée.
- Impression A4 : textes en regard, rubriques en rouge avec un signe lisible en noir et blanc, sans réglages ni sommaire.
- Vue Propre : réglages dans la même colonne, sans la forme de messe (sans effet sur le propre) ; sommaire des pièces de la messe, ou des groupes de la liste. Titre de la messe (français, latin en dessous), station, avis sur les traductions, rubrique générale, puis les pièces sous leur titre (français et latin), référence en italique, titre de la lecture, texte en regard ; préface : lien vers son texte à l'Ordinaire ; *Communicantes* : lien « Suite à l'Ordinaire » ; liens vers l'Ordinaire et la liste en fin de messe. Liste : messe du jour (date, nom, liens ; « pas encore en ligne » sinon), avec un champ de date à côté du titre (demande de l'utilisateur, 23/12/2026) : aujourd'hui à l'ouverture, bouton « Aujourd'hui » dès qu'un autre jour est choisi, date gardée jusqu'au rechargement et sans effet sur les emplacements « … du jour » de l'Ordinaire ; puis les six groupes.

## Points « à vérifier »

Jamais affichés sur la page (CLAUDE.md, 22/12) : `Textes` (`js/textes.js`, commun au Missel, aux Prières et aux Chants) ne rend rien pour un élément `a_verifier`, ni sa note.

Numérotés M01, M02… dans `A_VERIFIER.md` (V : Cérémonial et Ordo ; P : application).

## Contrôles

`node outils/verifier-missel.js` contrôle :
- pour chaque partie, un identifiant unique et deux titres ; pour chaque texte, un latin et un français ;
- les valeurs de `type`, `qui`, `formes`, `voix`, `niveau`, `origine`, `origine_texte` ;
- que chaque forme de messe donne une messe complète, du début à la fin ;
- la correspondance, dans les deux sens, entre les éléments `a_verifier` et les points M ouverts ; un point d'une phase à venir donne un simple avertissement ;
- que chaque texte `claude` figure dans la liste, et chaque texte `revise` dans le tableau, de `SOURCES-MISSEL.md` ;
- que chaque préface de France a son point M, ouvert ou résolu ;
- qu'aucun élément `propre` ne contient de texte ;
- qu'aucun fichier de `sources/` n'est suivi par git ;
- pour le propre : chaque fichier chargé par `missel.html` et réuni dans `propre.js` ; codes uniques, et donnés par l'Ordo (sauf les communs, les messes votives, celles des défunts hors du 2 novembre et celles de France, que l'Ordo ne doit jamais proposer) ; codes `votive-…`, `defunts-…` et `france-…` chacun dans son groupe, et eux seuls ; champs et valeurs permis ; latin et français, même nombre de lignes, rubriques `{ }` équilibrées ; renvois vers une messe et une pièce existantes, sans boucle ; conclusion connue pour chaque oraison ; référence au nom complet ; préface en ligne ou nommée sous un point M ouvert ; pièces obligatoires ; messes des lots livrés (`LOTS_LIVRES`) toutes présentes (erreur), codes de l'Ordo pas encore en ligne (avertissement, avec leur nombre) ; `index-missel.js` à jour et chargé avant `ordo.js` ; aucun texte du Missel chargé par `index.html`.

`node outils/collationner-missel.js` compare le latin `source` au fichier source, en tenant compte du tableau des corrections, et liste les autres écarts. Pour le français, un élément `source` non révisé doit reprendre la traduction de la source telle quelle, et chaque révision du tableau doit avoir son « avant » dans la source et son « après » dans l'élément. Le fichier source n'étant pas publié, l'outil le dit et s'arrête sans erreur s'il est absent.

Pour le propre, il applique le tableau de `SOURCES-MISSEL.md` (partie 12) à `sources/propre/base.json` : le résultat doit être exactement le latin des données, et chaque correction doit trouver son « avant ». Une lecture de Fillion non révisée, formule d'ouverture ôtée, doit se lire telle quelle dans la suite de ses versets (`sources/fillion/fillion.json` ; seules différences admises : majuscules de révérence, apostrophes, *œ*, espaces, accent des capitales). Sans ces fichiers, il le dit.

## Interdits

- Inventer ou compléter de mémoire un texte liturgique sans marque « à vérifier ».
- Corriger le latin au-delà des corrections permises, ou retirer un accent.
- Réviser sans raison écrite ; recopier une traduction protégée.
- Réciter de mémoire un texte du propre, latin ou biblique : il est extrait de `sources/` ; s'il y manque, la messe reste hors ligne.
- Employer les traductions françaises de Divinum Officium, de Lefebvre, Feder, Crampon, Osty ou de l'AELF.
- Étendre un lot au-delà de 25 messes, ou abréger la relecture du latin sur le Missel.
- Charger un texte du Missel dans `index.html` : seulement `js/ordo/index-missel.js`.
- Fixer les règles d'emploi des préfaces.
- Recopier dans une rubrique le détail des gestes du Cérémonial.

## Impression (24/12)

Bouton « Imprimer » à côté du choix de la vue : Ordinaire (parties et préfaces au choix, forme de la messe), propre d'une ou de plusieurs messes, ou messe du jour (`js/missel.js` ; règles : `.claude/rules/impression.md`).
