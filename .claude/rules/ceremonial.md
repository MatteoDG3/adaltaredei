---
paths:
  - "ceremonial.html"
  - "css/ceremonial.css"
  - "js/app.js"
  - "js/plan-choeur.js"
  - "js/donnees/**"
  - "outils/verifier.js"
  - "outils/assembler.js"
  - "dist/**"
  - "RECAPITULATIF.md"
  - "sources/**"
---

# Règles propres au Cérémonial

Le Cérémonial (`ceremonial.html`) enseigne, pour chaque rôle de la messe tridentine (clergé et servants), quoi faire, à quel moment, où et comment. Il est terminé ; tout travail ultérieur est une correction ou un ajout. Ces règles complètent `CLAUDE.md`, qui reste valable.

Compétence attendue en plus de celles de `CLAUDE.md` : cérémoniaire chevronné, capable de former servants, prêtres, diacres et sous-diacres, qui connaît en détail la messe basse, chantée, solennelle et pontificale, la présence de l'évêque diocésain et l'aspersion dominicale.

## Fichiers

| Fichier | Contenu |
|---|---|
| `ceremonial.html`, `css/ceremonial.css` | page et styles propres (dont l'impression A4 des fiches et le plan du chœur) |
| `js/app.js` | moteur : lit les paramètres, calcule les rôles et les cumuls, affiche fiches et vue d'ensemble ; aucun texte liturgique |
| `js/plan-choeur.js` | dessin du plan du chœur en SVG |
| `js/donnees/commun.js` | parties de la cérémonie, positions du plan et leurs coordonnées, noms des rôles, glossaire |
| `js/donnees/aspersion.js` | aspersion (partie facultative) |
| `js/donnees/basse.js`, `chantee.js`, `solennelle.js`, `pontificale.js` | configurations et fiches de chaque type de messe |
| `outils/verifier.js`, `outils/assembler.js` | vérification ; fichier unique `dist/messe-tridentine.html` |
| `RECAPITULATIF.md` | pour chaque configuration : clergé, place de l'évêque, servants, ordre d'apparition, cumuls, aspersion, source |
| `sources/` | réponses détaillées du cérémoniaire aux points Vnn |

La forme des actions et des champs facultatifs (`si`, `moment`, `moments`, `positionApres`, `parcours`, `horsPlan`, `PARTIES_FACULTATIVES`, variantes `{ si, texte }`) est décrite dans `README.md`.

## Paramètres choisis par le visiteur

1. Type de messe : basse, chantée, solennelle, pontificale. La pontificale est retirée du menu (ligne commentée dans `Interface.construireTypes`, `js/app.js`) ; ses données restent dans `pontificale.js` et sont toujours contrôlées par `verifier.js`. Ne la remettre au menu qu'à la demande de l'utilisateur.
2. Évêque diocésain :
   - basse, chantée, solennelle : case « Évêque diocésain présent » ; sa place (trône, prie-Dieu…) et les rôles qu'il ajoute suivent le cérémonial de chaque type ;
   - pontificale : l'évêque diocésain célèbre au trône ; la case est affichée cochée et grisée, avec cette explication.
   - Hors périmètre : autre évêque (faldistoire, évêque hors de son diocèse).
3. Aspersion : case « Aspersion avant la messe (*Asperges me*, ou *Vidi aquam* au temps pascal) », affichée seulement là où les rubriques la prévoient (pas à la pontificale).
4. Nombre de servants (laïcs en surplis, cérémoniaire compris ; clergé non compté) : curseur borné par un minimum et un maximum propres à chaque configuration ; quand les autres paramètres changent, les bornes se recalculent et la valeur se réajuste.
5. Fonction : les fonctions de la configuration, en deux groupes, « Clergé » et « Servants », plus « Vue d'ensemble (toutes les fonctions) ». Dans les textes affichés, on dit « fonction », jamais « rôle » (demande de l'utilisateur, 14/12) ; les identifiants du code gardent `role`.

La dernière sélection est mémorisée (`localStorage`, dans un `try/catch`).

## Ce que la page affiche

- La fiche du rôle choisi (voir ci-dessous).
- La vue d'ensemble : pour chaque moment, ce que fait chaque rôle au même instant (tableau sur ordinateur, liste par moment sur téléphone), construite à partir des mêmes données que les fiches.
- Le plan du chœur pour l'étape choisie.
- Le glossaire : tout mot qui y a une entrée est un lien, partout dans les fiches, la vue d'ensemble et les définitions ; un clic ouvre sa définition dans une fenêtre (demande de l'utilisateur, 28/12). Liens posés par `lierGlossaire` (`js/app.js`), au singulier comme au pluriel, sans balise à écrire ; `[[cle|texte]]` ne sert plus qu'à une tournure inhabituelle. Dans `commun.js`, `mots` donne les tournures d'un terme (« aspersoir » pour le goupillon, « incline la tête »), `sauf` celles qui le contiennent sans le désigner (« canon pontifical ») ; contrôlé. Le texte latin dit par le célébrant et les noms de fonction ne sont pas liés.
- Un bouton « Imprimer » (`js/fiche-messe.js`, règles : `.claude/rules/impression.md`) : la fiche pour la messe, une feuille A4 recto verso par fonction ; la fiche détaillée, parties au choix ; la vue d'ensemble.

## Contenu d'une fiche, dans cet ordre

1. En-tête : nom français et latin, résumé en 2 ou 3 phrases, vêtements, objets portés, place au début. À la messe basse, pour les servants, un lien « Apprendre les réponses » vers `reponses.html` la termine ; absent du fichier unique et de l'impression (`.claude/rules/reponses.md`). Les réponses latines ne sont pas données dans la fiche (section retirée à la demande de l'utilisateur, 24/12) : elles se lisent sur cette page et dans le Missel.
2. Fonctions cumulées dans la configuration choisie.
3. Déroulé, partie par partie, de la sacristie (habillement, prières) au retour à la sacristie, aspersion en tête si elle est cochée. Pour chaque partie, la posture d'abord (debout, à genoux, assis ; tête couverte ou découverte pour le clergé), même si le rôle n'a rien d'autre à faire. Puis, pour chaque action :
   - `signal` : ce que le rôle voit ou entend ;
   - `action` : le geste précis (type d'inclination, génuflexion simple ou double, mains, baisers, signes de croix, nombre et type de coups d'encensoir, aspersions) ;
   - `position` : nommée comme sur le plan du chœur ;
   - pour le clergé : premiers mots du texte latin, `voix` (chanté, voix haute, voix basse, en secret) et livre où se trouve le texte ;
     « En secret » : ce que le célébrant dit seul sans être entendu (offertoire, Canon, prières de l'encensement, *Per evangelica dicta*…). « À voix basse », à la messe chantée et à la messe solennelle : Kyrie, Gloria, Credo, Sanctus, Agnus Dei et textes du propre lus pendant que le chœur les chante, ce qui se dit avec les ministres, et l'*Amen* après le *Suscipiat*. À la messe basse, ces textes se disent à voix haute, sauf cet *Amen*. À l'aspersion, le psaume est chanté par le chœur, jamais récité à part par le célébrant et les servants. Décisions de l'utilisateur, 21/12/2026 ;
   - `niveau` : `rubrique`, `usage` (« usage courant ») ou `verifier` (« à vérifier », avec `ref` = numéro Vnn d'`A_VERIFIER.md`).
   - `fiche` (facultatif) : le geste sur la fiche pour la messe, `false` s'il n'y paraît pas, ou son texte abrégé, en style bref (`**mots dits**`, `*mots entendus*`) ; à corriger avec l'action (`.claude/rules/impression.md`). Signaux abrégés : `signauxCourts`, dans `commun.js`.
4. Points d'attention : erreurs fréquentes, moments délicats, coordination avec les autres rôles.

Règles d'écriture :
- Textes du prêtre (Canon, préfaces, oraisons, Ordo Missae) : jamais recopiés dans une fiche ; premiers mots, voix et livre seulement. Les réponses des servants non plus.
- Aucune consigne floue (« au moment opportun », « se placer convenablement ») : toujours un signal observable et une position nommée.
- Aucune tournure conditionnelle (« en présence de l'évêque », « avec l'aspersion », « sans cérémoniaire », « à 4 servants ») : une action, ou une variante `{ si, texte }`, par cas.
- Aucun renvoi à une autre messe (« comme à la messe basse ») ; une fiche ne détaille pas les gestes des autres rôles.
- Les `note` sont écrites directement : pas de renvoi à une source, à un point Vnn ni à un choix.
- Latin en italique. Le terme « céroféraire » est évité (sens opposés selon les ouvrages) : dire « porte-flambeau » ou « acolyte ».
- Cas non décrit par les sources : le geste est retenu si la messe basse et la messe solennelle s'accordent ; sinon, « à vérifier ».

## Données, configurations et cumuls

- Pour corriger une action, on modifie un fichier de données, jamais le moteur.
- Chaque configuration (type × évêque présent ou non) indique : le clergé et la place de l'évêque ; si l'aspersion est possible et les rôles qu'elle ajoute ou modifie ; le minimum et le maximum de servants ; l'ordre d'apparition des rôles de servants ; qui reprend quelles fonctions quand il y a moins de servants que de rôles prévus. `RECAPITULATIF.md` en est le tableau de référence.
- Une action peut dépendre d'une condition (`si` : évêque, aspersion ou autre option, rôle présent ou absent, seuil de servants) ; le moteur la vérifie avant d'afficher l'action.
- Changer le nombre de servants change vraiment le résultat : des rôles apparaissent ou disparaissent, et les fonctions cumulées sont indiquées dans la fiche du titulaire.
- Cocher l'aspersion ajoute la partie correspondante dans toutes les fiches concernées, y compris les changements de vêtements du célébrant.
- L'aspersion est une partie facultative ajoutée par le moteur (`PARTIES_FACULTATIVES`) ; une autre partie facultative s'ajoute de la même façon, sans toucher au moteur.
- Une partie non rédigée affiche « Contenu en préparation », jamais une page vide.

Exemple de règle de cumul :
- Configuration : messe chantée avec encens.
- Condition : moins de servants que le nombre prévu pour avoir un naviculaire.
- Effet : le rôle « naviculaire » disparaît de la liste ; ses actions passent au thuriféraire et figurent dans « Fonctions cumulées » de sa fiche.

## Exemples d'actions

Servant (messe basse, un servant) :
- Partie : Offertoire. Signal : le célébrant a lu l'antienne d'offertoire et retire le voile du calice.
- Action : le servant se lève, va à la crédence, prend les burettes de vin et d'eau, puis attend au coin de l'Épître que le célébrant y vienne avec le calice.
- Position : coin de l'Épître. Niveau : rubrique.

Clergé (messe solennelle, diacre) :
- Partie : Gloria. Signal : le célébrant, au milieu de l'autel, entonne *Gloria in excelsis Deo*.
- Action : le diacre monte à la droite du célébrant et continue le Gloria avec lui, en inclinant la tête aux endroits prévus (*Deo*, *Adoramus te*…).
- Position : marchepied, à droite du célébrant. Voix : voix basse. Niveau : rubrique.

Contre-exemple : « Le thuriféraire encense au moment opportun. » (ni quand, ni où, ni qui).

## Plan du chœur

- Vue de dessus, autel en haut, côté Évangile à gauche et côté Épître à droite (vu depuis la nef).
- Schéma indicatif : la disposition réelle dépend de chaque église, et la page le dit.
- Il montre, pour l'étape choisie, le rôle choisi (mis en évidence) et les autres rôles ; les positions et leurs coordonnées sont dans `commun.js`.

## Interface

- Téléphone (moins de 768 px) : paramètres dans un panneau repliable en haut ; replié, il affiche un résumé d'une ligne (ex. « Solennelle · évêque présent · aspersion · 6 servants · Thuriféraire ») ; déroulé en sections dépliables ; plan sous l'étape ouverte.
- Ordinateur (768 px et plus) : paramètres dans une colonne fixe à gauche, fiche au centre avec un sommaire des parties, plan à droite qui suit l'étape survolée ou choisie.
- Un clic sur un intertitre ouvre ou referme la partie et place l’intertitre en haut de l’écran ; sur téléphone, le plan est déplacé avant le défilement.
- Le plan se replie (bouton « Replier ») et se rouvre (bouton « Plan du chœur ») ; le choix est mémorisé.
- Même contenu sur les deux appareils.
- Niveau lisible sans la couleur : « rubrique » en petites capitales rouges, « usage courant » en italique (`DESIGN.md` § 5). Le niveau `verifier` ne s'affiche pas (CLAUDE.md, 22/12) : le point est suivi dans `A_VERIFIER.md`.

## Périmètre exclu

Messes de Requiem, Semaine sainte, ordinations, exposition du Saint-Sacrement, présence ou célébration d'un évêque autre que l'évêque diocésain. Les données restent organisées pour qu'on puisse ajouter ces cérémonies plus tard sans toucher au moteur.

## Vérification et fichier unique

`node outils/verifier.js` doit finir sur « Aucune erreur ». Pour le Cérémonial, il contrôle :
- que chaque rôle, partie, position, terme du glossaire, niveau, voix et point Vnn cité existe ;
- toutes les configurations (type × évêque × parties facultatives × chaque nombre de servants entre le minimum et le maximum) : au moins un rôle, aucune erreur, chaque fiche avec du contenu ou « Contenu en préparation » ;
- qu'une fiche ne mentionne ni l'évêque ni l'aspersion quand la case n'est pas cochée, et ne contient aucune tournure conditionnelle ;
- (contrôles communs) aucune adresse Internet, aucun `fetch()`, aucun module, aucune citation de page ou de chapitre, chemins existants.

`node outils/assembler.js` produit `dist/messe-tridentine.html` : tout le Cérémonial (styles, scripts, police) dans un seul fichier, pour un usage hors ligne sur téléphone. Le relancer après chaque correction du Cérémonial, avant le commit.
