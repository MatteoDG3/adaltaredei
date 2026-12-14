# Ad altare Dei — cérémonial de la messe tridentine, rôle par rôle

Site statique, utilisable hors ligne. Il enseigne à chaque rôle de la messe selon le Missel romain de 1962 (clergé et servants) quoi faire, à quel moment, où et comment. Il couvre :

- les messes basse, chantée, solennelle et pontificale au trône ;
- la présence de l’évêque diocésain ;
- l’aspersion du dimanche.

Sources : rubriques du Missel de 1962 ; Fortescue, O’Connell et Reid, *The Ceremonies of the Roman Rite Described* (source principale) ; Le Vavasseur, Haegy et Stercky (vocabulaire français) ; *Caeremoniale Episcoporum*. Le plan du chœur est indicatif : la disposition réelle dépend de chaque église.

## Ouvrir le site

- **Sur ordinateur** : double-cliquer sur `index.html` (accueil) ou directement sur `ceremonial.html` (le Cérémonial). Aucun serveur ni connexion n’est nécessaire.
- **Sur téléphone, en ligne** : ouvrir https://matteodg3.github.io/adaltaredei/
- **Sur téléphone, hors ligne** : copier le fichier `dist/messe-tridentine.html` sur le téléphone, puis l’ouvrir avec un navigateur.
  - Sur Android, utiliser Chrome ou Firefox.
  - Sur iPhone, l’aperçu de l’app Fichiers peut ne pas exécuter le JavaScript. Dans ce cas, utilisez le lien en ligne.

## Corriger une action

Le contenu se trouve dans les fichiers de données. Le moteur (`js/app.js`) ne contient aucun texte liturgique.

| Fichier | Contenu |
|---|---|
| `js/donnees/commun.js` | parties de la cérémonie, positions du plan du chœur (avec leurs coordonnées), noms des rôles, glossaire, réponses latines |
| `js/donnees/aspersion.js` | aspersion avant la messe (partie facultative) |
| `js/donnees/basse.js`, `chantee.js`, `solennelle.js`, `pontificale.js` | configurations (rôles, nombre de servants, cumuls) et fiches de chaque rôle |

Chaque action a la forme suivante :

```js
{ signal: 'Le célébrant a lu l’antienne d’offertoire et retire le voile du calice.',
  action: 'Il va à la crédence, prend les burettes de vin et d’eau…',
  position: 'coin-epitre-marches',   // identifiant d’une position de commun.js
  niveau: 'rubrique' }               // 'rubrique', 'usage' ou 'verifier'
```

Champs facultatifs :

- `voix`, `texte` et `livre` : pour le clergé ;
- `ref` : obligatoire si le niveau est `'verifier'` ; c’est le numéro du point dans `A_VERIFIER.md` ;
- `note` : une précision courte, écrite directement (pas de renvoi à une source, à un point Vnn ni à un choix) ;
- `si` : une condition, par exemple `{ eveque: true }`, `{ avec: ['aspersion'] }` ou `{ roleAbsent: 'naviculaire' }` ;
- `moment` (facultatif) : un mot commun aux actions de plusieurs rôles qui se font au même instant (par exemple `'gloria-patri'`) ; quand on choisit l'une d'elles, le plan place les autres rôles à la position de leur action correspondante. Sans `moment`, le plan les aligne sur les actions qui ont le même signal.
- `moments` (dans `DONNEES_TYPES.<type>`) : pour chaque partie, la liste ordonnée de ses moments. Quand elle existe, le plan suit le déroulement : un rôle sans action au moment choisi reste là où l’a laissé sa dernière action (ou la partie précédente).
- `positionApres` (facultatif) : l’endroit où l’action laisse le rôle ; `parcours` (facultatif) : liste `[{ moment, position }]` des endroits où il passe à des moments plus tardifs, pendant la même action ; `horsPlan: true` : action d’exception (par exemple quand personne ne communie), décrite dans la fiche mais ignorée par le plan.
- Le plan du chœur se replie avec le bouton « Replier » ; le bouton « Plan du chœur » le rouvre (le choix est mémorisé).

Options facultatives (`PARTIES_FACULTATIVES`) : chacune donne un `libelle` (la case à cocher), un `libelleCourt` (le résumé d’une ligne), `insererAvant` et la liste `parties` qu’elle ajoute (vide si l’option ne fait que changer des actions existantes, comme l’épître chantée par le cérémoniaire, définie en tête de `chantee.js`). Un champ `si` facultatif limite la case aux états où sa condition est remplie (par exemple `si: { rolePresent: 'ceremoniaire' }`). Pour qu’une configuration la propose, on ajoute son identifiant à la liste `facultatives` de la configuration ; les actions concernées portent `si: { avec: [...] }` ou `si: { sans: [...] }`.

Une action ne contient jamais de tournure conditionnelle (« en présence de l’évêque », « avec l’aspersion », « sans cérémoniaire », « à 4 servants ») : on écrit une action par cas, chacune avec sa condition `si` (`rolePresent`, `roleAbsent`, `unDesRoles`, `aucunDesRoles` pour les rôles). Pour une posture ou un champ d’en-tête (vêtements, objets, résumé) qui change selon le cas, on donne une liste de variantes ; la première dont la condition est remplie s’affiche :

```js
posture: [{ si: { sans: ['aspersion'] }, texte: 'Debout ; mains jointes.' },
          { si: { avec: ['aspersion'] }, texte: 'Debout ; il tient le bénitier.' }]
```

La vérification signale toute mention de l’évêque ou de l’aspersion dans une fiche où la case n’est pas cochée, et toute tournure conditionnelle, y compris celles qui dépendent du nombre de servants.

Pour corriger une action, cherchez son texte dans le fichier de la messe concernée, modifiez-le, puis lancez la vérification.

Quelques fiches sont produites par une petite fonction en fin de fichier, parce que plusieurs rôles ont le même déroulé : les porte-flambeaux, les diacres assistants et les acolytes de la messe pontificale. Une correction faite dans cette fonction vaut pour tous les rôles concernés.

## Outils (Node.js)

```
node outils/verifier.js
```

Le script vérifie que les rôles, les positions, les termes du glossaire et les renvois « à vérifier » cités existent. Il calcule chaque configuration possible (type × évêque × aspersion × nombre de servants) et contrôle chaque fiche. Il vérifie aussi que le code ne contient ni adresse Internet, ni `fetch()`, ni `import`.

```
node outils/assembler.js
```

Ce script produit `dist/messe-tridentine.html`, un fichier unique qui contient tout le Cérémonial (styles, scripts et police compris). Relancez-le après chaque correction.

```
node outils/contrastes.js
```

Ce script calcule les contrastes des couleurs des deux thèmes (norme WCAG AA). Relancez-le après tout changement de couleur.

## Présentation

La charte graphique est dans `DESIGN.md`.

| Fichier | Contenu |
|---|---|
| `css/commun.css` | variables des thèmes clair et sombre, typographie, en-tête, pied de page, composants communs |
| `css/accueil.css`, `css/ceremonial.css` | styles propres à chaque page (impression comprise) |
| `js/theme.js` | thème clair ou sombre, choix mémorisé |
| `fonts/` | police EB Garamond (licence SIL Open Font License, `fonts/OFL.txt`) |
| `maquettes/composants.html` | tous les composants communs, y compris ceux préparés pour le Missel et l’Ordo |

## Suivi du projet

| Fichier | Contenu |
|---|---|
| `RECAPITULATIF.md` | pour chaque configuration : clergé, servants, cumuls, aspersion, sources |
| `A_VERIFIER.md` | points douteux, avec la question à poser à un cérémoniaire, et réponses obtenues |
| `sources/` | réponses complètes du cérémoniaire, avec leurs références |
| `SUIVI.md` | état du projet d’une session à l’autre |

Exclus : messes de Requiem, Semaine sainte, ordinations, exposition du Saint-Sacrement, présence ou célébration d’un évêque autre que l’évêque diocésain.
