---
paths:
  - "reponses.html"
  - "css/reponses.css"
  - "js/reponses.js"
  - "js/reponses-exercice.js"
  - "js/reponses-derouler.js"
  - "outils/verifier-reponses.js"
---

# Règles propres à « Apprendre les réponses »

La page `reponses.html` aide un servant à apprendre les réponses de la messe basse. Ces règles complètent `CLAUDE.md`, qui reste valable.

Réalisée le 24/12/2026 en quatre étapes : mode « Lire » ; mode « S'exercer » ; mode « Dérouler la messe » et liens vers la page ; contrôle automatique, accessibilité, hors ligne et relecture. Tout travail ultérieur est une correction ou un ajout demandé par l'utilisateur.

## Fichiers

| Fichier | Rôle |
|---|---|
| `reponses.html`, `css/reponses.css` | page et styles propres ; le reste vient de `css/missel.css` et de `js/textes.js` |
| `js/reponses.js` | liste des réponses tirée du Missel, mode « Lire », choix du mode |
| `js/reponses-exercice.js` | mode « S'exercer », progression, présentation partagée des écrans |
| `js/reponses-derouler.js` | mode « Dérouler la messe » |
| `outils/verifier-reponses.js` | contrôles, appelés par `outils/verifier.js` |

## Source unique

- Le Missel est la seule source : `MISSEL_ORDINAIRE` (`js/donnees-missel/ordinaire.js`) et `MISSEL_CONCLUSIONS` (`conclusions.js`, pour l'*Amen* des oraisons). Aucun texte liturgique dans `js/reponses.js`, `js/reponses-exercice.js`, `js/reponses-derouler.js` ni `reponses.html` : une correction se fait dans le Missel.
- Les réponses du Cérémonial (`js/donnees/commun.js`) sont une autre liste, que la page ne lit pas. Leurs écarts avec le Missel sont tranchés par l'utilisateur.

## Choix

- Messe basse seulement. Ni son, ni score, ni pourcentage, ni félicitation.
- Aucune entrée dans la navigation ni dans la liste des sections de l'accueil.
- Choix du mode sous le titre (`.choix-vue` du Missel), chaque mode dans sa `<section class="vue">` ; « Lire » s'ouvre par défaut.
- La phrase du prêtre est celle qui précède immédiatement la réponse, avec les rubriques placées juste avant elle. D'un texte long (`FINS_SEULES` : *Confíteor* du prêtre, *Pater*, *Deus, refúgium*), seuls les derniers mots sont donnés, après « … ».

## Cas particuliers (`js/reponses.js`)

| Cas | Traitement |
|---|---|
| *Kýrie* | quatre échanges ; la neuvième invocation, dite par le prêtre, achève le dernier (`SUITES`) |
| Collecte, postcommunion | le Missel n'a qu'une rubrique (« le servant répond *Amen* ») ; la phrase et l'*Amen* viennent de la conclusion `per-dominum`, dont les derniers mots sont ceux de toutes les conclusions |
| Épître, évangile | pas de phrase du prêtre : « À la fin de l'épître : », « À la fin de l'évangile : » (`FINS_DE_LECTURE`) |
| Prières léonines | `peuple` devient « Servant, avec le peuple » ; `tous`, « Tous ensemble » |
| *Confíteor* avant la communion des fidèles | sous la rubrique d'usage courant du Missel, reprise des trois réponses du bas de l'autel (`REPRISE`) |
| Psaume 42 omis, octave de Pâques, *Benedicámus Dómino*, messes des défunts | « Lire » et « S'exercer » : toutes les formes à leur place, chacune sous la rubrique du Missel ; « Dérouler la messe » : la seule forme de la messe choisie |

## Format

`Reponses.lister(MISSEL_ORDINAIRE, MISSEL_CONCLUSIONS)` renvoie, dans l'ordre de la messe, `[{ id, fr, la, section, echanges }]`. Le calcul ne touche pas à la page et se lance aussi sous Node.js.

Un échange : `{ id, avant, pretre, entre, reponse, qui, usage, apres }`, décrit en tête de `js/reponses.js`. `id` est celui de la réponse dans le Missel (suivi de `-communion` pour une reprise ; `amen-collecte`, `amen-postcommunion` pour les oraisons) : unique, il sert de clé à la progression et ne change plus une fois publié.

Ancres : `#lire`, `#reponses-<partie>` (partie du Missel sans `ordinaire-`) et `#reponse-<id>` ouvrent « Lire » ; `#exercer` (choix), `#exercer-messe` et `#exercer-<partie>` ouvrent « S'exercer » ; `#derouler` (choix de la messe) et `#derouler-messe` (messe en cours, reprise là où elle s'est arrêtée) ouvrent « Dérouler la messe ». Une partie inconnue ramène au choix.

## Mode « S'exercer » (`js/reponses-exercice.js`)

Chargé avant `js/reponses.js`, qui choisit le mode d'après l'adresse et appelle `ExerciceReponses.installer(parties)` puis `ouvrir(ancre)`. `ExerciceReponses.unites(parties)` ne touche pas à la page et se lance sous Node.js : 55 échanges, 40 réponses à apprendre, 65 questions au 24/12.

**Réponses identiques** (`unites`)
- Ce que le servant apprend est le lien entre les mots du prêtre et la réponse. Les échanges où les mêmes mots appellent la même réponse n'en font qu'un (*Dóminus vobíscum* : huit moments) ; la même réponse après d'autres mots reste à part (*Pax Dómini*). La comparaison ignore accents, ponctuation, capitales et croix.
- La question se place à l'un de ses moments (titre de la partie, rubriques) ; revenue « à revoir », elle passe au moment suivant. Les autres moments sont nommés avec la réponse. « Su » ou « À revoir » vaut pour tous.
- Exception calculée : dans une partie où les mêmes mots appellent des réponses différentes (*Kýrie*), rien n'est réuni et chaque question rappelle ce qui la précède. Une réponse que rien n'appelle (*Salve Regína*, *Sancte Míchaël*) rappelle l'échange précédent.
- Une rubrique qui donne la réponse (« le servant répond *Amen* ») n'est montrée qu'avec elle.

**Textes longs** (`PASSAGES`)
- Plus de quinze mots latins : *Quia tu es*, *Confíteor*, *Suscípiat*, *Salve Regína*, *Sancte Míchaël*. Chacun est décrit par le nombre de mots de ses passages, en latin et en français ; les passages de même rang se traduisent. Si le Missel change et que le total ne correspond plus, le texte est appris en entier : recompter alors les mots.
- Chaque passage est appelé par le précédent, puis le texte est demandé en entier. Deux raccourcis : « Passer au texte entier », « Reprendre par passages ». Le texte est su quand il est su en entier.

**Séries**
- Une partie : une seule série. Toute la messe : séries d'une douzaine de questions (`TAILLE_SERIE`), un texte long n'étant jamais coupé.
- « Su » : la question quitte la série. « À revoir » : elle revient après trois autres (`ECART`), ou moins s'il en reste moins, et passe en tête la fois suivante. Une réponse sue n'est plus demandée, sauf par « Reprendre ces réponses », proposé quand tout est su.

**Progression** : `localStorage`, clé `ad-altare-dei-reponses`, relue avant chaque écriture (deux onglets) :

    { "version": 1,
      "reponses": { "<id>": "su" | "a-revoir" },
      "passages": { "<premier id du texte>": { "sur": 9, "sus": [1, 2] } } }

- Un échange absent n'est pas commencé. Un `id` inconnu, une autre valeur, un JSON illisible ou un nombre de passages (`sur`) périmé sont ignorés. Stockage refusé : la progression vaut jusqu'à la fermeture de la page, et la page le dit.
- État d'une partie, en mots : « non commencée », « commencée », « à revoir » (dès qu'une réponse l'est), « sue ».
- « Effacer la progression » : absent s'il n'y a rien à effacer ; confirmation sur place, focus sur « Annuler ».

## Mode « Dérouler la messe » (`js/reponses-derouler.js`)

Chargé après `js/reponses-exercice.js`, dont il emploie la présentation (`ExerciceReponses.ecran`), et avant `js/reponses.js`. `DeroulerReponses.composer(parties, choix)` ne touche pas à la page et se lance sous Node.js.

**Déroulement**
- Tous les échanges de la messe choisie, dans l'ordre : une réponse identique revient à chacun de ses moments, un texte long est demandé en entier. « Trois fois » (*Ave María*, *Cor Iesu*) reste un seul échange, sous la rubrique qui le dit.
- Avant la réponse : la phrase du prêtre seule ; à défaut, la dernière rubrique (« À la fin de l'épître : ») ; à défaut, l'échange précédent (*Salve Regína*, *Sancte Míchaël*). La réponse révélée, l'échange paraît entier, avec ses rubriques, comme dans « Lire ».
- En tête : division de la messe, rang de la réponse (« réponse 27 sur 49 » : une place, jamais un score), titre de la partie. « Réponse précédente » à chaque écran, réponse de nouveau cachée ; aussi à la fin de la messe.

**Messes** (`MESSES`) : une seule liste, plutôt que des cases à combiner, pour n'offrir que des messes dont les rubriques fixent tout.

| Messe | Sans | Renvoi | Échanges |
|---|---|---|---|
| courante (par défaut) | — | *Ite, Missa est* | 49 |
| du temps, du dimanche de la Passion au Jeudi saint | psaume 42 | *Ite, Missa est* | 44 |
| de l'octave de Pâques | — | deux *allelúia* | 49 |
| suivie d'une procession | bénédiction, dernier évangile, prières léonines | *Benedicámus Dómino* | 39 |
| des défunts | psaume 42, bénédiction | *Requiéscant in pace* | 43 |
| des défunts, suivie de l'absoute | de même, dernier évangile, prières léonines | *Requiéscant in pace* | 34 |

- Source : rubriques de l'Ordinaire du Missel, contrôlées sur la couche de texte du Missel de 1962 (psaume 42, renvoi, bénédiction, dernier évangile). Le psaume 42 omis, l'antienne et *Ad Deum qui lætíficat* restent.
- Deux cases : *Confíteor* avant la communion des fidèles (décoché : supprimé en 1962, usage courant ; trois échanges de plus) ; prières léonines (cochées ; case masquée quand une procession ou l'absoute suit).
- Hors du réglage : points R01 et R02 de `A_VERIFIER.md` ; troisième messe de Noël, sans dernier évangile, pas proposée.

**Lien avec la progression** : après la réponse, « À revoir » marque la réponse et passe à la suivante ; elle vient alors en tête de « S'exercer » (`ExerciceReponses.marquerARevoir`, comme « À revoir » de l'exercice : tous les moments de la réponse, texte long entier). « Réponse suivante » n'écrit rien dans la progression : dérouler ne rend jamais une réponse « sue ». Format de `ad-altare-dei-reponses` inchangé.

**Messe en cours** : `localStorage`, clé `ad-altare-dei-derouler` :

    { "version": 1, "messe": "courante", "confiteor": false, "leonines": true, "ici": "<id de l'échange>" }

- `ici` : `''` sans messe commencée, `fin` quand elle est achevée. Un `id` ou un code de messe inconnu est ignoré. Écrite par « Commencer » et à chaque passage : changer les réglages sans commencer garde la messe en cours, proposée par « Reprendre : <partie> ». Stockage refusé : la place vaut jusqu'à la fermeture de la page, et la page le dit.

## Liens vers la page

- Cérémonial : « Apprendre les réponses », à la fin de l'en-tête des fiches des servants, à la messe basse seulement (`lienReponses`, `js/app.js`).
- Missel : « Apprendre les réponses du servant », une fois, en tête de l'Ordinaire, en messe basse seulement (`rendreOrdinaire`, `js/missel.js`).
- Les deux mènent à `reponses.html` (« Lire »). Produits par script, ils sont absents des fichiers uniques de `dist/` (attribut `data-fichier-unique`), où la page n'existe pas, et de l'impression (`.lien-reponses`).

## Interface

- Composants de `css/missel.css` et `js/textes.js` réutilisés ; `css/reponses.css` n'ajoute que la distinction du prêtre et du servant, et la mise en page de l'exercice.
- Celui qui parle se reconnaît sans la couleur : son nom, le signe ℣ ou ℟, et le filet vertical avec retrait devant ce que dit le servant.
- Latin et français en regard dès 768 px, à la suite sur téléphone ; sommaire des parties, repliable sous 1024 px, masqué dans les deux autres modes. Sur téléphone, le bouton du troisième mode dit « Dérouler ».
- Les `note` du Missel ne sont pas affichées.
- Impression : l'écran du mode ouvert, sans boutons ni formulaire ; un échange n'est pas coupé, un titre ne reste pas seul en bas de page, le cadre du focus ne s'imprime pas.

## Accessibilité

- Changement de mode : focus sur le titre du nouveau mode ; dans « Lire », sur le choix du mode. À l'ouverture de la page, le focus reste en tête.
- Nouvel écran ou nouvelle question : focus sur le titre, décrit dans « Dérouler la messe » par la phrase du prêtre (`aria-describedby`). Réponse révélée : focus sur le bloc « Réponse » (jamais sur « Su », qu'une touche maintenue déclencherait), dont le contenu est une zone `aria-live`.
- L'ancre d'un mode montre le haut de la page (`scroll-margin-top` sur `.vue`).
- Boutons et liens d'au moins 44 px ; ceux du sommaire, sur ordinateur, seulement avec un écran tactile. Texte à 200 % et écran de 320 px : rien ne sort de l'écran. Aucune animation.
- Essayé le 24/12 avec Edge sur ordinateur (clavier, arbre d'accessibilité), non avec un lecteur d'écran ni sur un téléphone.

## Contrôle automatique (`outils/verifier-reponses.js`)

Appelé par `outils/verifier.js` ; se lance aussi seul. Il relit l'Ordinaire de son côté et le compare aux trois calculs :

- la liste : chaque texte du servant à la messe basse, dans l'ordre, latin et français identiques à ceux du Missel, avec la phrase du prêtre qui le précède ;
- les identifiants : ceux de `PUBLIES`, uniques ; les clés de `localStorage`. Une réponse ajoutée au Missel s'ajoute à `PUBLIES`. Un identifiant publié ne se retire ni ne change sans l'accord de l'utilisateur ;
- `PASSAGES` : nombre de mots du Missel, et tout texte de plus de quinze mots latins découpé ;
- « S'exercer » : chaque échange dans une seule réponse à apprendre, de même texte et appelée par les mêmes mots ;
- `MESSES` : un seul renvoi, omissions et nombre d'échanges du tableau ci-dessus (`MESSES_ATTENDUES`, à changer avec lui) ;
- aucun texte du Missel dans la page ni ses scripts (suites de trois mots latins ou de six mots français, réponse courte entière) ;
- liens vers la page : un seul à la messe basse dans le Cérémonial et dans le Missel, aucun aux autres messes, dans `dist/` ni dans une autre page.

## Impression par la fenêtre « Imprimer » (24/12)

Parties au choix du mode « Lire », latin et français ou latin seul (`js/reponses.js` ; règles : `.claude/rules/impression.md`).
