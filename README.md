# Ad altare Dei

Site public pour apprendre et enseigner la messe tridentine selon le Missel romain de 1962. Il s’adresse aux fidèles, aux servants, aux cérémoniaires, aux séminaristes et aux prêtres.

En ligne : https://adaltaredei.fr/

Le site est statique et fonctionne hors ligne : aucun serveur, aucune connexion, aucune ressource venue d’Internet (la police EB Garamond est intégrée).

## Sections

| Section | Page | État | Contenu |
|---|---|---|---|
| Accueil | `index.html` | en ligne | présentation du site et des sections, ordo du jour |
| Cérémonial | `ceremonial.html` | en ligne | pour chaque fonction de la messe, du servant au célébrant : quoi faire, à quel moment, où et comment |
| Missel | `missel.html` | en ligne | l’Ordinaire de la messe en latin et en français, avec ses rubriques et les préfaces ; le propre de la messe, mis en ligne par lots et lié à l’Ordo |
| Prières | `prieres.html` | en ligne | les prières du chrétien et du prêtre en latin et en français : prières usuelles, Angélus, Regina cæli, Veni Creator, Te Deum, rosaire, litanies, sacrement de pénitence (avec un examen de conscience), sainte communion, prières du prêtre, bénédictions |
| Chants | `chants.html` | en cours | le Kyriale (aspersion et messes), les chants grégoriens et d’autres chants : partitions grégoriennes du *Liber Usualis* de 1961, avec le latin et le français et une lecture audio des notes |
| Ordo | `index.html` (bloc « Ordo du jour ») | en ligne | pour chaque jour : fête, classe, couleur, Gloria, Credo, préface, jeûne et abstinence ; calendrier du mois ; calculés dans le navigateur |

### Le Cérémonial

Il couvre :

- les messes basse, chantée et solennelle ;
- la présence de l’évêque diocésain ;
- l’aspersion du dimanche (*Asperges me*, ou *Vidi aquam* au temps pascal).

La messe pontificale au trône est rédigée (`js/donnees/pontificale.js`) mais retirée du menu. Pour la remettre, suivre le commentaire de la fonction `construireTypes` dans `js/app.js`.

Le plan du chœur est indicatif : la disposition réelle dépend de chaque église.

Hors périmètre : messes de Requiem, Semaine sainte, ordinations, exposition du Saint-Sacrement, présence ou célébration d’un évêque autre que l’évêque diocésain.

### Le Missel

Vue « Ordinaire » : tout l’Ordinaire de 1962, de l’aspersion aux prières léonines, selon la forme choisie (messe basse, chantée ou solennelle), en latin et en français, latin seul ou français seul, et les préfaces. Le latin vient du Missel romain de 1962 ; la traduction française est révisée ou rédigée pour le site. Vue « Propre » : la messe du jour, d’après l’Ordo, et la liste des messes en ligne (temps, saints, communs, messes votives), complétée par lots ; épîtres et évangiles d’après l’abbé Fillion, oraisons et chants traduits pour le site. Sources, corrections et révisions : `SOURCES-MISSEL.md`.

Vue « Messe du jour » : toute la messe du jour choisi, du début à la fin, l’Ordinaire et le propre à leur place, avec la préface du jour, et le Gloria et le Credo seulement quand ils se disent. Quand le propre d’une messe n’est pas encore en ligne, ses textes sont seulement nommés. L’Ordo de l’accueil y mène par « Suivre la messe ».

### L’Ordo

Il figure sur la page d’accueil. Pour le jour choisi (aujourd’hui par défaut, avec veille, lendemain ou toute autre date), il donne la fête ou la férie, sa classe, la couleur des ornements, la préface et, seulement quand ils ont lieu, le Gloria, le Credo, le *Communicantes* propre (avec le *Hanc igitur* propre le cas échéant), le jeûne et l’abstinence selon le droit commun de l’Église en 1962 (sans les dispenses des diocèses). Le calendrier du mois donne, en sept colonnes, la couleur et la classe de chaque jour ; un jour touché ouvre son ordo. Il suit le calendrier général du Missel romain de 1962 et le code des rubriques de 1960 ; les préfaces de l’Avent, des Saints et du Saint-Sacrement (Fête-Dieu) suivent l’usage de France. Chaque jour porte aussi le code de sa messe (`Ordo.jour(…).messes`), le même que dans le propre du Missel ; quand cette messe est en ligne, l’Ordo y mène par un lien. Tout est calculé dans le navigateur (`js/ordo/ordo.js`), à partir des fêtes fixes de `js/ordo/sanctoral.js`.

### Imprimer

Chaque page de contenu a un bouton « Imprimer » : on coche ce qu’on veut (parties de la messe, propre d’une messe, prières, chants avec leurs partitions, réponses, ordo du jour, de la semaine ou du mois), on choisit l’affichage et la taille du texte. Au Cérémonial, il propose d’abord la « fiche pour la messe » : l’essentiel d’une fonction en style bref, sur une feuille A4 recto verso, les autres en gris et soi en noir. Règles : `.claude/rules/impression.md`.

## Sources et droits

- Rubriques du Missel romain de 1962, qui priment sur toute autre source.
- Fortescue, O’Connell et Reid, *The Ceremonies of the Roman Rite Described* (source principale) ; Le Vavasseur, Haegy et Stercky, *Manuel de liturgie et cérémonial selon le rit romain* (vocabulaire français) ; *Caeremoniale Episcoporum* (fonctions de l’évêque).
- Chaque action porte un niveau : « rubrique », « usage courant » ou « à vérifier » ; ce dernier n'est jamais affiché sur le site, le point est suivi dans `A_VERIFIER.md`.
- Le texte latin des livres liturgiques est libre. Une traduction française n’est publiée que si elle est dans le domaine public ou rédigée pour le site, et sa source est notée.
- Police : EB Garamond, sous licence SIL Open Font License (`fonts/OFL.txt`).

## Ouvrir le site

- **En ligne** : https://adaltaredei.fr/
- **Sur ordinateur, depuis le dépôt** : double-cliquer sur `index.html` (accueil), `ceremonial.html` (le Cérémonial), `missel.html` (le Missel), `prieres.html` (les Prières) ou `chants.html` (les Chants).
- **Sur téléphone, hors ligne** : copier `dist/messe-tridentine.html` (tout le Cérémonial), `dist/missel.html` (tout le Missel), `dist/prieres.html` (les Prières) ou `dist/chants.html` (les Chants) sur le téléphone et l’ouvrir avec un navigateur.
  - Sur Android, utiliser Chrome ou Firefox.
  - Sur iPhone, l’aperçu de l’app Fichiers peut ne pas exécuter le JavaScript. Dans ce cas, utiliser le lien en ligne.

## Cérémonial : corriger une action

Le contenu se trouve dans les fichiers de données. Le moteur (`js/app.js`) ne contient aucun texte liturgique.

| Fichier | Contenu |
|---|---|
| `js/donnees/commun.js` | parties de la cérémonie, positions du plan du chœur (avec leurs coordonnées), noms des rôles, glossaire |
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
- `fiche` : le geste sur la fiche à imprimer pour la messe, `false` s’il n’y paraît pas, ou son texte abrégé, `**mots dits**` et `*mots entendus*` (sans ce champ, il y est en entier) ;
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

Le script vérifie que les rôles, les positions, les termes du glossaire et les renvois « à vérifier » cités existent. Il calcule chaque configuration possible (type × évêque × aspersion × nombre de servants) et contrôle chaque fiche. Dans toutes les pages, les feuilles de style et les scripts du site, il vérifie aussi qu’il n’y a ni adresse Internet, ni `fetch()`, ni module, ni citation de page ou de chapitre, et que chaque fichier appelé existe.

```
node outils/assembler.js
```

Ce script produit quatre fichiers uniques (styles, scripts, données et police compris) : `dist/messe-tridentine.html` pour le Cérémonial, `dist/missel.html` pour le Missel `dist/prieres.html` pour les Prières et `dist/chants.html` pour les Chants. Relancez-le après chaque correction.

```
node outils/contrastes.js
```

Ce script calcule les contrastes des couleurs des deux thèmes (norme WCAG AA). Relancez-le après tout changement de couleur.

## Présentation

La charte graphique est dans `DESIGN.md`.

| Fichier | Contenu |
|---|---|
| `css/commun.css` | variables des thèmes clair et sombre, typographie, en-tête, pied de page, composants communs |
| `css/accueil.css`, `css/ordo.css`, `css/ceremonial.css` | styles propres à chaque page ou bloc (impression comprise) |
| `js/theme.js` | thème clair ou sombre, choix mémorisé |
| `js/menu.js` | menu plein écran du téléphone (bouton à trois traits) |
| `fonts/` | police EB Garamond (licence SIL Open Font License, `fonts/OFL.txt`) |
| `maquettes/composants.html` | tous les composants communs, y compris ceux préparés pour le Missel et l’Ordo |

## Ajouter une section (Missel, Ordo)

La marche à suivre est dans `DESIGN.md` (section « Ajouter une section ») : une page, une feuille de style propre, et un lien dans la navigation de toutes les pages. `css/commun.css` ne se modifie pas pour ajouter une section.

## Publication

Le site est publié par GitHub Pages à partir de la branche `main` de ce dépôt : tout ce qui est poussé sur `main` est mis en ligne. Le fichier `CNAME` contient le nom de domaine du site : ne pas le supprimer. Avant de pousser, lancer `node outils/verifier.js` et, après une correction du Cérémonial, `node outils/assembler.js`.

Compteur d’installations, propositions de chants (`proposer.html`) et signalements de problèmes (`signaler.html`) : le site envoie ces trois seules choses à un tableur Google de l’auteur du site, par `js/envoi.js`, seul fichier qui contacte un autre hôte. Le script du tableur est `outils/tableur-google.gs` (mise en service décrite en tête du fichier) ; son adresse `/exec` se renseigne dans `ADRESSE_TABLEUR` de `js/envoi.js`. Vide, rien n’est envoyé.

## Suivi du projet

| Fichier | Contenu |
|---|---|
| `CLAUDE.md` | instructions communes à tout le site, pour Claude Code |
| `.claude/rules/ceremonial.md`, `.claude/rules/ordo.md` | instructions propres au Cérémonial et à l’Ordo |
| `RECAPITULATIF.md` | Cérémonial, pour chaque configuration : clergé, servants, cumuls, aspersion, sources |
| `A_VERIFIER.md` | points douteux, avec la question à poser à un cérémoniaire, et réponses obtenues |
| `sources/` | réponses complètes du cérémoniaire et texte source du Missel ; dossier de travail, non publié |
| `SUIVI.md` | état du projet d’une session à l’autre |
