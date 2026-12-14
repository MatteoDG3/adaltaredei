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
- la couleur des ornements (pastille et nom en toutes lettres) ;
- Gloria (oui ou non), Credo (oui ou non), préface ;
- *Communicantes* : « Commun » ou propre (Noël, Épiphanie, Jeudi saint, Pâques, Ascension, Pentecôte), avec mention du *Hanc igitur* propre (Jeudi saint, octaves de Pâques et de la Pentecôte) ;
- une remarque pour les jours particuliers (Noël, Rameaux, Jeudi, Vendredi et Samedi saints) ;
- « ‡ à vérifier » quand le jour dépend d'un point ouvert d'`A_VERIFIER.md`.

Les commémoraisons ne sont pas affichées.

## Sources et règles liturgiques

- Calendrier général du Missel romain de 1962 et code des rubriques de 1960 (classes, préséance, transferts, vigiles, Quatre-Temps, Gloria, Credo, préfaces).
- Réponses aux points V120–V132, avec leurs sources : `sources/reponses-V120-V132.md`. Quand deux fêtes de Ire classe sont transférées ensemble, l'Annonciation passe la première (`transfertPrioritaire`).
- Préfaces, selon l'usage de France voulu par l'utilisateur :
  - préface de l'Avent aux messes du temps de l'Avent (dimanches, féries, Quatre-Temps, vigile de Noël) ;
  - préface des Saints aux fêtes des saints qui n'ont pas de préface propre (les Apôtres, saint Joseph et la Sainte Vierge gardent la leur ; dans l'octave de Noël, préface de la Nativité). Les fêtes des anges ont la préface commune : la rubrique de la préface des Saints les exclut (V124).
- *Communicantes* propre : il dépend de la période (octave de Noël du 25 décembre au 1er janvier, Épiphanie le 6 janvier seulement, Jeudi saint, octave de Pâques jusqu'au samedi *in albis*, Ascension le jour de la fête seulement, vigile et octave de la Pentecôte), quelle que soit la fête du jour.
- Pas de propre de France ni de propre diocésain pour l'instant : seulement le calendrier général.

## Fichiers

| Fichier | Contenu |
|---|---|
| `js/ordo/sanctoral.js` | fêtes fixes de Ire, IIe et IIIe classe et vigiles (`DONNEES_SANCTORAL`), champs décrits en tête du fichier |
| `js/ordo/ordo.js` | moteur (`Ordo.jour(annee, mois, jour)`) : temps liturgique, préséance, transferts, Gloria, Credo, préface ; puis l'affichage du bloc `#ordo` |
| `css/ordo.css` | présentation du bloc, selon `DESIGN.md` |
| `outils/verifier-ordo.js` | contrôles appelés par `outils/verifier.js` : données, chaque jour de 1990 à 2100, jours de référence |

## Règles de travail

- Pour corriger une fête fixe, on modifie `sanctoral.js` ; pour une règle du temps ou de préséance, `ordo.js`, puis on ajoute le jour corrigé aux jours de référence de `verifier-ordo.js`.
- Un point douteux reçoit un numéro Vnn dans `A_VERIFIER.md` et le champ `verifier` (données) ou la propriété `verifier` (moteur).
- Aucune donnée réseau : tout est calculé dans le navigateur.
