---
paths:
  - "index.html"
  - "css/ordo.css"
  - "js/ordo/**"
  - "outils/verifier-ordo.js"
---

# Règles propres à l'Ordo

L'Ordo donne, pour un jour donné, la messe du jour selon le Missel romain de 1962. Il n'a pas de page propre : il figure sur la page d'accueil (bloc `#ordo`), à la demande de l'utilisateur (14/12/2026), sans entrée dans la navigation ni dans le sommaire des sections. Ces règles complètent `CLAUDE.md`, qui reste valable.

## Ce qui est affiché

Pour le jour choisi (aujourd'hui à l'ouverture ; veille, lendemain ou autre date au choix) :
- la date ;
- la fête ou la férie, avec la qualité du saint (évêque, martyr…) ;
- son rang (« Fête de IIIe classe », « Dimanche de Ire classe »…) et, le cas échéant, « transférée du … » ;
- la messe dans le Missel (ligne « Messe », avant la couleur) : le titre de chaque messe du jour en ligne, en lien vers `missel.html#propre-<code>` (trois liens à Noël et le 2 novembre) ; ligne masquée si aucune messe du jour n'est en ligne, sans mention « à venir » ;
- la couleur des ornements (pastille et nom en toutes lettres) ;
- ligne « Ordinaire » (intitulé choisi par l'utilisateur) : *Gloria*, *Credo*, ou les deux ; masquée s'ils sont omis tous deux ;
- la préface (en lien vers `missel.html#ordinaire-preface-<code>` si son texte est dans le Missel) ;
- *Communicantes*, seulement s'il est propre (Noël, Épiphanie, Jeudi saint, Pâques, Ascension, Pentecôte), avec mention du *Hanc igitur* propre (Jeudi saint, octaves de Pâques et de la Pentecôte) ;
- la pénitence, seulement s'il y en a une, même sans messe : « Jeûne et abstinence », « Jeûne » ou « Abstinence » ;
- « Suivre la messe », sous ces lignes (demande de l'utilisateur, 24/12/2026) : lien vers toute la messe du jour affiché, `missel.html#messe-<date>` ; masqué si aucune messe du jour n'est en ligne ;
- une remarque pour les jours particuliers (Noël, Rameaux, Jeudi, Vendredi et Samedi saints, dimanches après l'Épiphanie reportés) ;
- jamais de « à vérifier » : un point ouvert d'`A_VERIFIER.md` reste dans le champ `verifier`, contrôlé mais non affiché (CLAUDE.md, 22/12).

Seul ce qui a lieu ce jour-là est affiché, jamais « non », « commun » ou « ni jeûne ni abstinence » (demande de l'utilisateur, 21/12/2026). Les commémoraisons ne sont pas affichées. Les liens (soulignés, zone tactile de 44 px) suivent `js/ordo/index-missel.js` (`MISSEL_INDEX`, produit par `node outils/generer-index-missel.js`) : codes et titres seulement, aucun texte du Missel n'est chargé par l'accueil.

## Calendrier du mois

Demande de l'utilisateur (24/12/2026) : sous l'ordo du jour, dans le même bloc, toujours visible, sans bouton pour l'ouvrir.
- Sept colonnes, du dimanche au samedi (semaine liturgique). Chaque case porte **seulement** le quantième et la classe, sur la couleur liturgique du jour ; ni nom de couleur, ni légende, ni nom de fête. Le nom de la fête et celui de la couleur sont dans le libellé du lien (`aria-label`).
- Une case est un lien (`#ordo-2027-03-19`) : l'ordo de ce jour s'affiche au-dessus, l'écran et le focus y remontent, et « retour » ramène au jour précédent. Cette adresse ouvre aussi le jour directement ; une date impossible ouvre aujourd'hui. Veille, lendemain et autre date remplacent l'adresse sans ajouter d'étape à l'historique.
- Le calendrier suit le jour affiché. « Mois précédent », « Ce mois-ci » et « Mois suivant » ne changent que le calendrier.
- Jour affiché : cadre intérieur (`aria-current`) ; aujourd'hui : quantième demi-gras souligné.
- Calcul : `Ordo.mois(annee, mois)`, semaines de sept jours (`null` hors du mois), tirés d'`Ordo.jour()` ; contrôlé de 2024 à 2030 par `verifier-ordo.js`.

## Sources et règles liturgiques

- Calendrier général du Missel romain de 1962 et code des rubriques de 1960 (classes, préséance, transferts, vigiles, Quatre-Temps, Gloria, Credo, préfaces).
- Réponses aux points V120–V132, avec leurs sources : `sources/reponses-V120-V132.md`. Quand deux fêtes de Ire classe sont transférées ensemble, l'Annonciation passe la première (`transfertPrioritaire`).
- Corrections V133–V143 du 20/12/2026 (calendrier de 1960), avec leurs sources : `sources/reponses-V133-V143.md`.
  - Dimanche dans l'octave de Noël : celui du 26 au 31 décembre ; il passe avant saint Étienne, saint Jean et les saints Innocents. Noël un dimanche : il est omis, jamais reporté au 30.
  - Sainte Marie au samedi : tout samedi dont l'office est d'une férie de IVe classe, en tout temps.
  - Après le 23e dimanche après la Pentecôte : les dimanches de l'Épiphanie restants, dans l'ordre qui finit par le 6e, puis le dernier dimanche. S'il n'y a que 23 dimanches, le 23e formulaire est omis.
- Corrections V144–V147 du 20/12/2026 (Code des rubriques, accord de l'utilisateur) :
  - saint Marc et saint Luc : préface des Apôtres ;
  - dimanche de IIe classe occupé par une fête sans préface propre (hors des temps de Noël et de Pâques) : préface de la Trinité ;
  - vigile de IIe ou de IIIe classe : omise si sa fête est transférée ou réduite à une commémoraison ;
  - deux fêtes de Notre-Seigneur le même jour : la plus haute est célébrée, l'autre omise, jamais transférée.
- Le calendrier et le Code font autorité dans `sources/missel-1962.pdf` : les 223 entrées de `sanctoral.js` y ont été comparées (jour et classe) le 20/12/2026.
- Un ordo publié sert de comparaison, jamais d'autorité : en cas d'écart, le Code des rubriques tranche, et la correction attend l'accord de l'utilisateur.
- Préfaces, selon l'usage de France voulu par l'utilisateur :
  - préface de l'Avent aux messes du temps de l'Avent (dimanches, féries, Quatre-Temps, vigile de Noël) ;
  - préface des Saints aux fêtes des saints qui n'ont pas de préface propre (les Apôtres et les Évangélistes, saint Joseph et la Sainte Vierge gardent la leur ; dans l'octave de Noël, préface de la Nativité). Les fêtes des anges ont la préface commune : la rubrique de la préface des Saints les exclut (V124). La rubrique d'un missel de 1962 imprimé en France réserve cette préface à la Toussaint, aux patrons et au titulaire ; l'Ordo garde pourtant l'usage ci-dessus (décision de l'utilisateur, 22/12/2026) ;
  - préface du Saint-Sacrement à la Fête-Dieu seulement (V143, décision du 20/12/2026) ; la Transfiguration garde la préface commune (V120), sauf un dimanche (V145).
- *Communicantes* propre : il dépend de la période (octave de Noël du 25 décembre au 1er janvier, Épiphanie le 6 janvier seulement, Jeudi saint, octave de Pâques jusqu'au samedi *in albis*, Ascension le jour de la fête seulement, vigile et octave de la Pentecôte), quelle que soit la fête du jour.
- Jeûne et abstinence (`penitence()`, d'après la date seule, jamais d'après la messe) : droit commun de l'Église en 1962, soit le Code de 1917 (canon 1252) modifié en 1955 et en 1957 ; sources : `sources/jeune-abstinence-1962.md`.
  - Abstinence : tous les vendredis de l'année, sauf les fêtes ci-dessous.
  - Jeûne et abstinence : mercredi des Cendres, vendredis et samedis de Carême (Samedi saint jusqu'à minuit), Quatre-Temps, vigiles de la Pentecôte, de la Toussaint (gardée : V148), de l'Immaculée Conception (7 décembre ; elle remplace celle de l'Assomption depuis 1957) et de Noël (qui peut être anticipée au 23 décembre).
  - Jeûne seul : les autres jours de Carême, dimanches exceptés.
  - Ni l'un ni l'autre les dimanches (vigile omise, jamais anticipée au samedi) et aux fêtes de précepte du calendrier général hors du Carême, même un vendredi (décision de l'utilisateur, 21/12/2026) : Circoncision, Épiphanie, Ascension, Fête-Dieu, saints Pierre et Paul, Assomption, Toussaint, Immaculée Conception, Noël. Saint Joseph, toujours en Carême, ne lève rien. Le Sacré-Cœur n'est pas de précepte en 1962, mais l'abstinence y est levée aussi, par choix de l'utilisateur (21/12/2026).
  - Les dispenses des diocèses (décret de 1949, très large usage en France) ne sont pas reprises ; l'accueil le dit, et dit que cette discipline n'est plus en vigueur, mais vivement encouragée.
- Pas de propre de France ni de propre diocésain pour l'instant : seulement le calendrier général.

## Codes de messe

`Ordo.jour(annee, mois, jour).messes` est la liste ordonnée des codes des messes du jour, vide les Vendredi et Samedi saints. (`messe`, au singulier, reste un booléen.) Les mêmes codes servent au propre du Missel : `missel.html#propre-<code>`.

- Le code désigne la messe dite, pas le nom du jour : une férie sans messe propre porte le code de la messe qu'elle reprend.
- Minuscules sans accents ni ligatures, mots séparés par des tirets. Il est écrit dans les données, jamais déduit du nom affiché, et ne change plus une fois publié.
- Temps : propriété `code` (ou `messes`) de chaque branche d'`ordo.js`. Saints : champ `code` de `sanctoral.js`, « mois-jour-nom », avec la date du calendrier même si la fête est transférée ou décalée par l'année bissextile.
- Plusieurs messes : `noel-nuit`, `noel-aurore`, `noel-jour` ; `11-02-defunts-1`, `-2`, `-3`.
- Samedis : `sainte-marie-samedi-noel` (jusqu'au 2 février), `-septuagesime` (du 3 février au Carême), `-pascal`, `-pentecote`.
- Dimanches reportés : `dimanche-3-epiphanie-reporte` à `dimanche-6-epiphanie-reporte`.

| Férie | Messe reprise |
|---|---|
| Carême, Passion, Quatre-Temps, lundi au mercredi saints | la sienne |
| 2 au 5 janvier | `octave-noel` |
| 7 janvier jusqu'à la Sainte Famille | `epiphanie` |
| après la Sainte Famille | `dimanche-1-epiphanie` (ne se dit jamais le dimanche) |
| après la Trinité | `dimanche-1-pentecote` (même remarque) |
| entre l'Ascension et le dimanche suivant | `ascension` |
| après un dimanche empêché par une fête | celle du dimanche empêché |
| toute autre férie | celle du dimanche précédent |

## Fichiers

| Fichier | Contenu |
|---|---|
| `js/ordo/sanctoral.js` | fêtes fixes de Ire, IIe et IIIe classe et vigiles (`DONNEES_SANCTORAL`), champs décrits en tête du fichier |
| `js/ordo/ordo.js` | moteur (`Ordo.jour(annee, mois, jour)`) : temps liturgique, préséance, transferts, Gloria, Credo, préface, jeûne et abstinence ; puis l'affichage du bloc `#ordo` (jour et calendrier du mois, `Ordo.mois`) |
| `js/ordo/index-missel.js` | messes et préfaces en ligne dans le Missel (`MISSEL_INDEX`), produit par `node outils/generer-index-missel.js`, jamais modifié à la main ; chargé avant `ordo.js` |
| `css/ordo.css` | présentation du bloc, selon `DESIGN.md` |
| `outils/verifier-ordo.js` | contrôles appelés par `outils/verifier.js` : données, codes uniques, chaque jour de 1990 à 2100 (célébration, codes de messe, jeûne et abstinence), jours de référence |

## Règles de travail

- Pour corriger une fête fixe, on modifie `sanctoral.js` ; pour une règle du temps ou de préséance, `ordo.js`, puis on ajoute le jour corrigé aux jours de référence de `verifier-ordo.js`.
- Un point douteux reçoit un numéro Vnn dans `A_VERIFIER.md` et le champ `verifier` (données) ou la propriété `verifier` (moteur).
- Aucune donnée réseau : tout est calculé dans le navigateur.

## Impression (24/12)

Bouton « Imprimer » sous le calendrier : jour affiché, sa semaine, le mois jour par jour, le calendrier en couleurs (`js/ordo/ordo.js` ; règles : `.claude/rules/impression.md`). Sur le papier comme à l'écran, seulement ce qui a lieu.
