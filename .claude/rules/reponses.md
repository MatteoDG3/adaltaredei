---
paths:
  - "reponses.html"
  - "css/reponses.css"
  - "js/reponses.js"
  - "js/reponses-exercice.js"
---

# Règles propres à « Apprendre les réponses »

La page `reponses.html` aide un servant à apprendre les réponses de la messe basse. Ces règles complètent `CLAUDE.md`, qui reste valable. Version courte, à compléter à l'étape 4.

## Étapes

Une session par étape, chacune validée par l'utilisateur avant la suivante.

| Étape | Contenu | État |
|---|---|---|
| 1 | liste des réponses tirée du Missel, comparaison avec le Cérémonial, page avec le mode « Lire » | validée le 24/12 |
| 2 | mode « S'exercer » : réponse cachée puis révélée, « Su » ou « À revoir » ; textes longs découpés par phrases ; progression gardée sur l'appareil, avec un bouton pour l'effacer | livrée le 24/12, à valider |
| 3 | mode « Dérouler la messe » ; liens depuis le Cérémonial et le Missel | à faire |
| 4 | contrôle automatique, règles définitives, accessibilité, hors ligne, relecture d'ensemble | à faire |

## Source unique

- Le Missel est la seule source : `MISSEL_ORDINAIRE` (`js/donnees-missel/ordinaire.js`) et `MISSEL_CONCLUSIONS` (`conclusions.js`, pour l'*Amen* des oraisons). Aucun texte liturgique dans `js/reponses.js`, `js/reponses-exercice.js` ni `reponses.html` : une correction se fait dans le Missel.
- Les réponses du Cérémonial (`js/donnees/commun.js`) sont une autre liste, que la page ne lit pas. Leurs écarts avec le Missel sont tranchés par l'utilisateur.

## Choix

- Messe basse seulement. Ni son, ni score, ni pourcentage, ni félicitation.
- Aucune entrée dans la navigation ni dans la liste des sections de l'accueil.
- Choix du mode sous le titre (`.choix-vue` du Missel), chaque mode dans sa `<section class="vue">` ; « Lire » s'ouvre par défaut. Tant qu'un mode n'existe pas, rien ne l'annonce sur la page.
- La phrase du prêtre est celle qui précède immédiatement la réponse, avec les rubriques placées juste avant elle. D'un texte long (`FINS_SEULES` : *Confíteor* du prêtre, *Pater*, *Deus, refúgium*), seuls les derniers mots sont donnés, après « … ».

## Cas particuliers (`js/reponses.js`)

| Cas | Traitement |
|---|---|
| *Kýrie* | quatre échanges ; la neuvième invocation, dite par le prêtre, achève le dernier (`SUITES`) |
| Collecte, postcommunion | le Missel n'a qu'une rubrique (« le servant répond *Amen* ») ; la phrase et l'*Amen* viennent de la conclusion `per-dominum`, dont les derniers mots sont ceux de toutes les conclusions |
| Épître, évangile | pas de phrase du prêtre : « À la fin de l'épître : », « À la fin de l'évangile : » (`FINS_DE_LECTURE`) |
| Prières léonines | `peuple` devient « Servant, avec le peuple » ; `tous`, « Tous ensemble » |
| *Confíteor* avant la communion des fidèles | sous la rubrique d'usage courant du Missel, reprise des trois réponses du bas de l'autel (`REPRISE`) |
| Psaume 42 omis, octave de Pâques, *Benedicámus Dómino*, messes des défunts | toutes les formes sont données à leur place, chacune sous la rubrique du Missel |

## Format

`Reponses.lister(MISSEL_ORDINAIRE, MISSEL_CONCLUSIONS)` renvoie, dans l'ordre de la messe, `[{ id, fr, la, section, echanges }]`. Le calcul ne touche pas à la page et se lance aussi sous Node.js.

Un échange : `{ id, avant, pretre, entre, reponse, qui, usage, apres }`, décrit en tête de `js/reponses.js`. `id` est celui de la réponse dans le Missel (suivi de `-communion` pour une reprise ; `amen-collecte`, `amen-postcommunion` pour les oraisons) : unique, il sert de clé à la progression et ne change plus une fois publié.

Ancres : `#lire`, `#reponses-<partie>` (partie du Missel sans `ordinaire-`) et `#reponse-<id>` ouvrent « Lire » ; `#exercer` (choix), `#exercer-messe` et `#exercer-<partie>` ouvrent « S'exercer ». Une partie inconnue ramène au choix.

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

**Accessibilité** : nouvel écran ou nouvelle question, focus sur le titre ; réponse révélée, focus sur le bloc « Réponse » (jamais sur « Su », qu'une touche maintenue déclencherait), dont le contenu est une zone `aria-live`. Boutons et liens d'au moins 44 px.

## Interface

- Composants de `css/missel.css` et `js/textes.js` réutilisés ; `css/reponses.css` n'ajoute que la distinction du prêtre et du servant, et la mise en page de l'exercice.
- Celui qui parle se reconnaît sans la couleur : son nom, le signe ℣ ou ℟, et le filet vertical avec retrait devant ce que dit le servant.
- Latin et français en regard dès 768 px, à la suite sur téléphone ; sommaire des parties, repliable sous 1024 px, masqué dans « S'exercer ».
- Les `note` du Missel ne sont pas affichées.
