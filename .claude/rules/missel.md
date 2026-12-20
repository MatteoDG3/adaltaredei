---
paths:
  - "missel.html"
  - "css/missel.css"
  - "js/missel.js"
  - "js/donnees-missel/**"
  - "outils/verifier-missel.js"
  - "outils/collationner-missel.js"
---

# Règles propres au Missel

Le Missel (`missel.html`) donne les textes de la messe en latin et en français, avec leurs rubriques, selon le Missel romain de 1962. Contrairement au Cérémonial, il publie les textes du prêtre en entier, Canon compris. Ces règles complètent `CLAUDE.md`, qui reste valable. Les sources, les corrections, les révisions et le plan des parties sont dans `SOURCES-MISSEL.md` : le lire avant de toucher aux textes.

Deux vues, partagées par un bouton :
- **Ordinaire** (`missel.html#ordinaire`) : tout l'Ordinaire, avec l'aspersion avant la messe et les prières léonines après la messe basse.
- **Propre** (`missel.html#propre`) : textes de la messe du jour. Vide pour l'instant, avec une phrase d'attente ; elle sera remplie par le prompt de l'Ordo.

## État

| Phase | Contenu | État |
|---|---|---|
| 0 | inventaire, règles, conventions, plan | validée le 20/12 |
| 1 | page, styles, script, outils ; des prières au bas de l'autel au Credo | validée le 20/12 |
| 2 | de l'offertoire à la fin du Canon, préface commune | validée le 20/12 |
| 3 | du Pater au dernier évangile, renvoi complet | validée le 20/12 |
| 4 | textes rédigés : aspersion, prières léonines, préfaces | validée le 20/12 ; 3 préfaces sans texte (M12–M14) |
| 5 | collationnement, unité du style, impression, `dist/missel.html`, activation dans la navigation et sur l'accueil | livrée, attend la validation |

Une phase par échange, validée par l'utilisateur. Section activée en phase 5 : liens dans la navigation de toutes les pages et dans la liste des sections de l'accueil.

## Fichiers

| Fichier | Contenu |
|---|---|
| `missel.html`, `css/missel.css`, `js/missel.js` | page, styles propres, affichage et réglages |
| `js/donnees-missel/ordinaire.js` | `MISSEL_ORDINAIRE` : les parties, dans l'ordre |
| `js/donnees-missel/prefaces.js` | `MISSEL_PREFACES` |
| `outils/verifier-missel.js` | contrôles, appelés aussi par `outils/verifier.js` |
| `outils/collationner-missel.js` | compare le latin et le français des données au fichier source |
| `SOURCES-MISSEL.md` | provenance, corrections, révisions, textes rédigés, plan |
| `dist/missel.html` | fichier unique hors ligne, produit par `node outils/assembler.js` (à relancer après toute modification du Missel) ; les liens vers les autres pages y deviennent du texte simple |

`css/commun.css`, le moteur et les données du Cérémonial ne se modifient pas pour le Missel.

## Latin

- Source : `sources/ordinaire-messe-source.txt` (non publiée). Corrections permises : accent manquant, graphie en i, *æ* pour *oe*, coquille évidente, et mots, ponctuation ou majuscules d'après le Missel de 1962 numérisé (`sources/missel-1962.pdf`, lu sur l'image). Chacune figure dans un tableau de `SOURCES-MISSEL.md`.
- Tout autre écart avec le texte de 1962 est marqué « à vérifier » (point M), jamais corrigé en silence.
- Accents toniques conservés partout, aussi sur les capitales (*Ómnia*).
- Texte absent de la source : c'est le texte réel du Missel de 1962 ou du propre de France, avec `origine_texte: 'claude'` et une ligne dans la liste de `SOURCES-MISSEL.md`. Un doute sur un mot : « à vérifier », jamais un complément au hasard.
- Pas de notation musicale : seulement « chanté » et, si utile, le nom du ton.

## Traduction française

Traduction de l'utilisateur, révisée dans le style des missels anciens ; ce qui manque est traduit pour le site. Mention sur la page : « Traduction française révisée pour le site. »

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

- `qui` et `voix` acceptent aussi un objet par forme : `{ basse: 'servant', chantee: 'choeur', solennelle: 'choeur' }`. Ainsi un texte n'est jamais écrit deux fois.
- `qui` accepte une liste quand deux personnes disent le texte : `['diacre', 'sous_diacre']`.
- Un élément sans objet pour la forme choisie est masqué, pas grisé.

Exemple :

```js
{ type: 'texte', qui: { basse: 'servant', chantee: 'servant', solennelle: ['diacre', 'sous_diacre'] },
  la: 'Ad Deum qui lætíficat iuventútem meam.', fr: 'Vers Dieu qui réjouit ma jeunesse.',
  formes: ['basse', 'chantee', 'solennelle'], voix: 'haute', niveau: 'rubrique', origine_texte: 'source' }
```

Préface : `{ id, la, fr, origine, origine_texte, niveau, ref, revise, note, texte_la, texte_fr }` ; « \n » sépare les paragraphes. La page affiche toutes les préfaces à la suite de la partie `ordinaire-preface`, chacune sous son ancre ; une liste de liens les précède dès qu'il y en a plus d'une. `id` est le code de l'Ordo (`avent`, `careme`…) ; `origine` vaut `missel_1962` ou `propre_france`. Une préface de France porte la mention « propre à la France » ; elle a le niveau `a_verifier` et un point M, puis, une fois le point résolu, le niveau `rubrique` et une note. Elle suit l'usage de France de 1962, jamais les textes de *Quo magis* (2020). Une préface dont le texte n'est pas établi par une source sûre n'a pas d'entrée : ni texte approximatif, ni titre seul (M12–M14). Les règles d'emploi des préfaces relèvent de l'Ordo, pas du Missel.

## Format prévu pour le propre

Décrit ici, à remplir par un prochain prompt. **Aucune donnée du propre n'est créée avant.**

- Un fichier par période, une variable globale par fichier :

| Fichier | Variable | Contenu |
|---|---|---|
| `js/donnees-missel/propre-temps.js` | `MISSEL_PROPRE_TEMPS` | temps liturgiques |
| `js/donnees-missel/propre-saints.js` | `MISSEL_PROPRE_SAINTS` | fêtes fixes |
| `js/donnees-missel/propre-communs.js` | `MISSEL_PROPRE_COMMUNS` | communs des saints |

- Si un fichier devient trop lourd, il se découpe par période plus courte (`propre-temps-avent.js`, `MISSEL_PROPRE_TEMPS_AVENT`).
- Une entrée par messe, sous un code stable, en minuscules sans accents : `dimanche-1-avent` (temps), `12-08-immaculee-conception` (saints : mois-jour-nom), `commun-martyr-pontife` (communs).
- Une entrée : `code`, `titre_la`, `titre_fr`, puis `introit`, `collecte`, `epitre`, `graduel`, `alleluia`, `trait`, `sequence`, `evangile`, `offertoire`, `secrete`, `communion`, `postcommunion`. Chacun a la forme `{ la, fr, reference, origine_texte, niveau, ref, note }`, ou `{ renvoi: 'code' }` quand la messe prend le texte d'une autre. Un champ sans objet est absent.
- `communicantes` et `hanc_igitur` propres (Noël, Épiphanie, Jeudi saint, Pâques, Ascension, Pentecôte) : mêmes champs, dans le propre. L'Ordinaire garde le texte commun avec une rubrique qui les signale.
- La préface est donnée par son code (`preface: 'avent'`).

## Adresses et liens

| Adresse | Ouvre |
|---|---|
| `missel.html#ordinaire`, `missel.html#propre` | la vue |
| `missel.html#ordinaire-<partie>` | une partie de l'Ordinaire |
| `missel.html#ordinaire-preface-<code>` | une préface |
| `missel.html#propre-<code>` | une messe du propre (à venir) |

Le début de l'ancre (`ordinaire` ou `propre`) choisit la vue ; une ancre inconnue ouvre l'Ordinaire.

**Liens depuis l'Ordo** : toujours `missel.html#propre-<code>` pour la messe et `missel.html#ordinaire-preface-<code>` pour la préface, avec les codes des données. L'Ordo ne recopie aucun texte du Missel. Un lien n'est affiché que si l'entrée existe.

## Interface

- Sous le titre, bouton à deux positions « Ordinaire | Propre » : texte et filet, sans pastille colorée ; clavier et toucher.
- Réglages mémorisés (`localStorage`, dans un `try/catch`) : affichage (latin et français, latin seul, français seul) et forme de messe (basse, chantée, solennelle).
- Téléphone : réglages dans un panneau repliable en haut, sommaire par un bouton, une colonne, latin puis français. Ordinateur : sommaire à gauche, texte en regard au centre.
- Composants de `commun.css` utilisés tels quels : `.bilingue`, `.rubrique`, `.rubrique-marque`, `.titre-partie-messe`, `.signe-versicule`, `.signe-repons`, `.signe-croix`. Le latin d'un texte suivi est en romain.
- Réponses distinguées du texte du prêtre par le signe ℟ et la typographie, jamais par la couleur seule.
- Croix : `+` dans les données ; la police n'a ni ✠ ni ✛.
- Une ligne en petites capitales (« Prêtre · à voix haute ») dit qui parle et de quelle voix, chaque fois que cela change.
- Dans une rubrique ou une note, `*mots*` marque des mots latins : en romain dans la rubrique en italique.
- Plusieurs éléments « usage courant » à la suite : la mention n'est affichée qu'une fois, après le dernier.
- `<head>` : bloc d'application repris de `ceremonial.html` (`DEBUT APPLICATION` … `FIN APPLICATION`), exigé par `verifier.js`.
- Paroles de la consécration en capitales, comme dans la source.
- Au rechargement, la page va elle-même à l'ancre de l'adresse (le contenu est construit par le script), puis y retourne une fois la police chargée.
- Impression A4 : textes en regard, rubriques en rouge avec un signe lisible en noir et blanc, sans réglages ni sommaire.

## Points « à vérifier »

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
- qu'aucun fichier de `sources/` n'est suivi par git.

`node outils/collationner-missel.js` compare le latin `source` au fichier source, en tenant compte du tableau des corrections, et liste les autres écarts. Pour le français, un élément `source` non révisé doit reprendre la traduction de la source telle quelle, et chaque révision du tableau doit avoir son « avant » dans la source et son « après » dans l'élément. Le fichier source n'étant pas publié, l'outil le dit et s'arrête sans erreur s'il est absent.

## Interdits

- Inventer ou compléter de mémoire un texte liturgique sans marque « à vérifier ».
- Corriger le latin au-delà des corrections permises, ou retirer un accent.
- Réviser sans raison écrite ; recopier une traduction protégée.
- Écrire un texte du propre ou une donnée d'exemple avant le prompt du propre.
- Fixer les règles d'emploi des préfaces.
- Recopier dans une rubrique le détail des gestes du Cérémonial.
