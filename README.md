# Ad altare Dei — cérémonial de la messe tridentine, rôle par rôle

Site statique, utilisable hors ligne. Il enseigne à chaque rôle de la messe selon le Missel romain de 1962 (clergé et servants) quoi faire, à quel moment, où et comment. Il couvre :

- les messes basse, chantée, solennelle et pontificale au trône ;
- la présence de l’évêque diocésain ;
- l’aspersion du dimanche.

Sources : rubriques du Missel de 1962 ; Fortescue, O’Connell et Reid, *The Ceremonies of the Roman Rite Described* (source principale) ; Le Vavasseur, Haegy et Stercky (vocabulaire français) ; *Caeremoniale Episcoporum*. Le plan du chœur est indicatif : la disposition réelle dépend de chaque église.

## Ouvrir le site

- **Sur ordinateur** : double-cliquer sur `index.html`. Aucun serveur ni connexion n’est nécessaire.
- **Sur téléphone, en ligne** : ouvrir l’adresse GitHub Pages (voir « Mise en ligne » ci-dessous).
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
- `si` : une condition, par exemple `{ eveque: true }`, `{ avec: ['aspersion'] }` ou `{ roleAbsent: 'naviculaire' }`.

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

Ce script produit `dist/messe-tridentine.html`, un fichier unique qui contient tout le site. Relancez-le après chaque correction.

## Mise en ligne (GitHub Pages)

Le dépôt contient `index.html` à la racine ; GitHub Pages le sert sans réglage particulier.

1. Sur GitHub, ouvrir le dépôt, puis **Settings → Pages**.
2. Sous **Build and deployment**, choisir **Source : Deploy from a branch**, **Branch : `main`**, dossier **`/ (root)`**, puis **Save**.
3. Après une ou deux minutes, le site est publié à l’adresse `https://<compte>.github.io/<dépôt>/`, par exemple `https://matteodg3.github.io/adaltaredei/`.
4. Le fichier unique est aussi en ligne, à la même adresse suivie de `dist/messe-tridentine.html` : on peut l’enregistrer depuis le téléphone pour l’emporter hors ligne.
5. Chaque `git push` sur `main` met le site à jour, une à deux minutes plus tard. Lancez d’abord `node outils/verifier.js` et `node outils/assembler.js`.

Le dépôt doit être public pour utiliser GitHub Pages avec un compte gratuit.

## Suivi du projet

| Fichier | Contenu |
|---|---|
| `RECAPITULATIF.md` | pour chaque configuration : clergé, servants, cumuls, aspersion, sources |
| `A_VERIFIER.md` | points douteux, avec la question à poser à un cérémoniaire, et réponses obtenues |
| `sources/` | réponses complètes du cérémoniaire, avec leurs références |
| `SUIVI.md` | état du projet d’une session à l’autre |

Exclus : messes de Requiem, Semaine sainte, ordinations, exposition du Saint-Sacrement, présence ou célébration d’un évêque autre que l’évêque diocésain.
