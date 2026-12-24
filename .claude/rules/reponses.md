---
paths:
  - "reponses.html"
  - "css/reponses.css"
  - "js/reponses.js"
---

# Règles propres à « Apprendre les réponses »

La page `reponses.html` aide un servant à apprendre les réponses de la messe basse. Ces règles complètent `CLAUDE.md`, qui reste valable. Version courte, à compléter à l'étape 4.

## Étapes

Une session par étape, chacune validée par l'utilisateur avant la suivante.

| Étape | Contenu | État |
|---|---|---|
| 1 | liste des réponses tirée du Missel, comparaison avec le Cérémonial, page avec le mode « Lire » | livrée le 24/12, à valider |
| 2 | mode « S'exercer » : réponse cachée puis révélée, « Su » ou « À revoir » ; textes longs découpés par phrases ; progression gardée sur l'appareil, avec un bouton pour l'effacer | à faire |
| 3 | mode « Dérouler la messe » ; liens depuis le Cérémonial et le Missel | à faire |
| 4 | contrôle automatique, règles définitives, accessibilité, hors ligne, relecture d'ensemble | à faire |

## Source unique

- Le Missel est la seule source : `MISSEL_ORDINAIRE` (`js/donnees-missel/ordinaire.js`) et `MISSEL_CONCLUSIONS` (`conclusions.js`, pour l'*Amen* des oraisons). Aucun texte liturgique dans `js/reponses.js` ni dans `reponses.html` : une correction se fait dans le Missel.
- Les réponses du Cérémonial (`js/donnees/commun.js`) sont une autre liste, que la page ne lit pas. Leurs écarts avec le Missel sont tranchés par l'utilisateur.

## Choix

- Messe basse seulement. Ni son, ni score, ni récompense.
- Aucune entrée dans la navigation ni dans la liste des sections de l'accueil.
- Tant qu'un mode n'existe pas, rien ne l'annonce sur la page. Le choix du mode viendra sous le titre (`.choix-vue` du Missel), chaque mode dans sa `<section class="vue">`.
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

Un échange : `{ id, avant, pretre, entre, reponse, qui, usage, apres }`, décrit en tête de `js/reponses.js`. `id` est celui de la réponse dans le Missel (suivi de `-communion` pour une reprise ; `amen-collecte`, `amen-postcommunion` pour les oraisons) : unique, il servira de clé à la progression et ne change plus une fois publié.

Ancres : `#reponses-<partie>` (partie du Missel sans `ordinaire-`) et `#reponse-<id>`.

## Interface

- Composants de `css/missel.css` et `js/textes.js` réutilisés ; `css/reponses.css` n'ajoute que la distinction du prêtre et du servant.
- Celui qui parle se reconnaît sans la couleur : son nom, le signe ℣ ou ℟, et le filet vertical avec retrait devant ce que dit le servant.
- Latin et français en regard dès 768 px, à la suite sur téléphone ; sommaire des parties, repliable sous 1024 px.
- Les `note` du Missel ne sont pas affichées.
