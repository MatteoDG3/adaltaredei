# Charte graphique — Ad altare Dei

Modèle : **la page d'un missel d'autel imprimé**. Papier, encre noire, un seul rouge, celui des rubriques. La hiérarchie passe par la typographie (corps, petites capitales, italique), les filets fins et l'espace blanc, jamais par des aplats, des pastilles ou des effets.

Cette charte s'applique à toutes les sections : accueil (avec l'Ordo du jour), Cérémonial, et plus tard Missel. Les composants sont visibles sur `maquettes/composants.html`.

---

## 1. Fichiers

| Fichier | Rôle | Qui le modifie |
|---|---|---|
| `css/commun.css` | variables des deux thèmes, typographie, en-tête, navigation, pied de page, composants communs, impression de base | une évolution de la charte seulement |
| `css/accueil.css`, `css/ceremonial.css` | ce qui est propre à chaque page | la page concernée |
| `css/missel.css`, `css/ordo.css` (à créer) | les futurs modules | leur propre prompt |
| `js/theme.js` | thème clair ou sombre | — |
| `js/menu.js` | menu plein écran du téléphone | — |
| `fonts/` | EB Garamond (woff2) et `OFL.txt` | — |
| `outils/contrastes.js` | calcul des contrastes des deux thèmes | à relancer après tout changement de couleur |

Chaque page charge, dans cet ordre : `js/theme.js` et `js/menu.js` (dans `<head>`, **avant** les styles), `css/commun.css`, puis sa propre feuille.

## 2. Couleurs

Une seule couleur d'accent : le **rouge des rubriques**. Tout le reste est papier et encre.

| Variable | Clair | Sombre | Emploi | Contraste (clair / sombre) |
|---|---|---|---|---|
| `--papier` | `#fbfbfa` | `#1c1b1a` | fond de page (blanc neutre, gris très foncé ; jamais de crème ni de noir pur) | — |
| `--papier-retrait` | `#f3f3f1` | `#252422` | survol, zones en retrait | — |
| `--encre` | `#161514` | `#ecebe7` | texte principal | 17,6 / 14,4 |
| `--encre-douce` | `#4a4845` | `#b4b1ab` | signaux, notes, légendes, intitulés, traits du plan | 8,8 / 8,0 |
| `--rouge` | `#c2361b` | `#f0735a` | rubriques, niveau « rubrique », filets sous les titres de section, page courante | 5,3 / 6,0 |
| `--sur-rouge` | `#ffffff` | `#1c1b1a` | texte posé sur un disque rouge (plan du chœur) | 5,5 / 6,0 |
| `--filet` | `#d4d2cd` | `#3d3b38` | filets décoratifs (aucune information) | décor |
| `--filet-fort` | `#8a8782` | `#8a8782` | bords des champs et boutons, pourtour des pastilles liturgiques | 3,5 / 4,8 |
| `--or-plan` (ceremonial.css) | `#9a7b2c` | `#c9a94d` | **plan du chœur uniquement**, en filet (tabernacle) | 3,9 / 7,6 |

Seuils WCAG AA : 4,5:1 pour le texte, 3:1 pour le gros texte et les éléments graphiques. Vérification : `node outils/contrastes.js`.

**Couleurs liturgiques** (réservées à l'Ordo) : blanc `#ffffff`, rouge `#b3241b`, vert `#2f6b3a`, violet `#5b2a6e`, rose `#d98aa6`, noir `#111111`. Elles servent au bandeau `.bandeau-liturgique` : une pastille carrée cerclée de `--filet-fort`, **et le nom de la couleur écrit en toutes lettres**. Seule exception, demandée par l'utilisateur (24/12) : les cases du calendrier du mois (`.calendrier`), colorées tout entières et sans nom de couleur ni légende ; le nom est dans le libellé du lien, pour les lecteurs d'écran, et dans l'ordo du jour qu'il ouvre. Texte de la case : encre `#161514` sur le blanc et le rose, blanc sur les autres (4,5:1 au moins, `node outils/contrastes.js`). Elles ne colorent jamais du texte.

**Interdits** : crème jaunâtre, bordeaux, couleurs d'interface « tech » (violet, indigo, bleu électrique, turquoise), or en aplat ou en dégradé, dégradés, verre dépoli, ombres portées diffuses, coins arrondis au-delà de 2 px, émojis, icônes décoratives.

## 3. Typographie

- **Police** : EB Garamond (licence SIL OFL), en trois fichiers seulement : romain 400, italique 400, demi-gras 600. Pile de secours : Garamond, Iowan Old Style, Palatino, Georgia. `font-synthesis: none` : jamais de faux gras ni de fausses petites capitales.
- **Corps** : 19 px sur téléphone, 18 px à partir de 768 px ; interligne 1,5 ; impression en 10,5 pt.
- **Chiffres** : elzéviriens (`oldstyle-nums`) dans le texte.
- **Petites capitales** (`font-variant-caps: all-small-caps`, interlettrage 0,08 em) : nom du site, navigation, intitulés de champs (*Signal*, *Position*, *Voix*…), titres de parties dépliables, niveau « rubrique ».
- **Capitales espacées** (interlettrage 0,12 em) avec un **filet rouge fin dessous** : titres de grandes sections (`.section-fiche h3`, `.titre-partie-messe`).
- **Italique** : il a toujours un sens.
  - Latin : en italique dans le Cérémonial (règle de CLAUDE.md). Dans un texte suivi du Missel (`.bilingue`), le latin est en romain, comme au missel.
  - Rubriques dans le texte (`.rubrique`, rouge et italique), postures, niveau « usage courant », mentions « à venir ».
- **Demi-gras** : exceptionnel (fonction choisie dans la légende du plan, termes d'une liste).
- **Espaces** : espace fine insécable (U+202F) avant `; : ! ?` et à l'intérieur des guillemets. Dans le Cérémonial, `formater()` (`js/app.js`) l'ajoute à l'affichage ; les données gardent des espaces ordinaires.
- **Latin et police** : la fonction OpenType `locl` a été retirée des fichiers de police, car pour `lang="la"` elle remplaçait *u* par *v*. Pour régénérer les fichiers, utilisez `fontTools` (instanciation des graisses 400 et 600, sous-ensemble latin, toutes les fonctions sauf `locl`, sortie woff2).

## 4. Hiérarchie d'une page

1. En-tête du site : nom en petites capitales espacées, navigation, bouton de thème ; sur téléphone, le nom et le bouton à trois traits, qui ouvre le menu. Un filet fin dessous.
2. Titre de page ou de fiche : grand corps (2 rem), romain, sans gras ; nom latin en italique et en encre douce dessous.
3. Ligne de rappel de configuration : petites capitales, encre douce.
4. Titres de section : capitales espacées et filet rouge.
5. Parties dépliables : titre en petites capitales et signe « + » ou « − » à droite, séparées par des filets fins. Aucune carte, aucun cadre. Même présentation pour les parties des Prières et des Chants (`details.partie-texte`, un par intertitre ; demande de l'utilisateur, 22/12) : repliées au départ dans les Prières, ouvertes dans les Chants.
6. Texte courant, puis texte secondaire en encre douce et petit corps.

## 5. Composants communs (commun.css)

| Classe | Description |
|---|---|
| `.entete-site`, `.nom-site`, `.nav-site`, `.bouton-theme` | En-tête. Page courante : `aria-current="page"` et filet rouge sous le mot. Section à venir : `<span class="a-venir" aria-disabled="true">Nom<small>à venir</small></span>`, en italique, sans lien. Le nom du site mène à l'accueil (pas d'entrée « Accueil »). |
| `.bouton-menu`, `.menu-site` | Menu du téléphone, sous 768 px (demande de l'utilisateur, 21/12). Le bouton à trois traits, à droite du nom, ouvre l'en-tête sur **tout l'écran**, sur le papier du thème, sans voile, ombre ni animation : les traits deviennent une croix, les sections s'affichent en grandes petites capitales (1,7 rem) entre des filets fins, le bouton de thème est en bas. Page courante : filet rouge vertical dans la marge. Fermeture : croix, touche Échap, geste « retour » d'Android. Sans JavaScript, la navigation reste sur une ligne sous le nom. |
| `.pied-site` | Pied de page : filet fin, petit corps, centré. |
| `.rubrique` | Consigne en rouge et en italique, dans le texte. |
| `.rubrique-marque` | Mot « Rubrique » en petites capitales rouges devant une consigne. |
| `.titre-partie-messe` (+ `.reference`) | Titre de partie de la messe : capitales espacées, filet rouge, référence en italique. |
| `.bilingue` | Un enfant `lang="la"` puis un enfant `lang="fr"` : en regard dès 768 px, à la suite sur téléphone. |
| `.signe-versicule`, `.signe-repons`, `.signe-croix` | ℣, ℟ et croix en rouge. |
| `.bandeau-liturgique` + `.liturgie-blanc` (`-rouge`, `-vert`, `-violet`, `-rose`, `-noir`) | Bandeau de couleur liturgique de l'Ordo. Dans la liste de l'Ordo du jour (`css/ordo.css`), il perd ses filets et devient une simple ligne : pastille puis nom de la couleur. |
| `.calendrier` (`css/ordo.css`) | Calendrier du mois de l'Ordo : sept colonnes, du dimanche au samedi ; case entière à la couleur liturgique, cernée de `--filet-fort`, avec le quantième et la classe seulement. Jour affiché : cadre intérieur ; aujourd'hui : quantième demi-gras souligné. Case hors du mois : vide, sans cadre. |
| `select`, `.bouton`, cases, curseurs | Filet `--filet-fort`, coins de 2 px, hauteur d'au moins 44 px ; cases et curseurs en rouge (`accent-color`). Menu aux choix longs (`.menu-lisible`, 24/12) : le choix s'écrit en entier, sur plusieurs lignes s'il le faut, sous le vrai menu rendu transparent ; jamais un choix plus long que sa case, qui élargit la page sur iPhone. |
| `.petites-capitales`, `.discret`, `.note-commune`, `.visuellement-cache` | Utilitaires. |

**Propres au Cérémonial (ceremonial.css)** : niveaux d'action (`.niveau-rubrique` en petites capitales rouges, `.niveau-usage` en italique ; le niveau « à vérifier » ne s'affiche pas), actions avec numéro et niveau dans une marge à gauche quand la colonne dépasse 32 rem (requête de conteneur), étape choisie marquée d'un filet rouge vertical, plan du chœur dessiné en traits fins (fonction choisie : disque rouge plus grand et cerclé d'encre, et « — fonction choisie » dans la légende).

**Propre au Missel (missel.css)** : `.fenetre-piece`, fenêtre d'une pièce du jour (demande de l'utilisateur, 21/12) : papier du thème, filet `--filet-fort`, coins de 2 px, sans ombre ; titre de la pièce en capitales espacées sur filet rouge, croix `.croix-fermer` en deux traits d'encre, texte qui défile, bouton `.bouton` « Voir tout le propre » en bas. Largeur 46 rem au plus, hauteur 85 % de l'écran au plus.

**Recherche et favoris (prieres.css, chants.css ; demande de l'utilisateur, 22/12)** : champ « Rechercher une prière » ou « Rechercher un chant » en tête du sommaire, intitulé en petites capitales, champ au filet `--filet-fort`, coins de 2 px, 44 px de haut, sur le papier du thème ; nombre de résultats ou « Aucun… ne correspond à “…” » en italique, résultats à la place du sommaire, en liste à filets fins comme lui. Sous le titre d'une prière ou d'un chant, bouton « Ajouter aux favoris » : des mots en petites capitales, sans cadre, comme le bouton du thème ; une fois ajouté, « Retirer des favoris » précédé d'une étoile pleine rouge (★), l'état étant dit par les mots. « Vos favoris » en tête du sommaire, titre sur filet rouge comme une rubrique, avec « Retirer » au bout de chaque ligne ; absent s'il n'y a aucun favori. Rien de tout cela à l'impression. **Accueil des Chants** : les trois rubriques comme la liste des sections de l'accueil du site (chiffre romain rouge, nom en petites capitales suivi d'une flèche rouge, description, nombre de chants en italique) ; la liste d'une rubrique sur deux colonnes dès 768 px, son titre au-dessus des deux.

**Partition grégorienne (gregorien.css)** : affichage « Partition », choisi dans les réglages de la page comme le latin seul ou le français seul (classe `.affichage-gregorien` sur `<body>`). Chaque pièce chantée prend la place du texte de son élément, à sa place, entre les rubriques, qui restent en rouge ; un élément sans mélodie reste en latin ; une prière sans partition n'a pas cette case, et chaque chant n'a que les cases qui ont un sens ; dans une litanie dont le livre ne note que quelques invocations, leur partition se place en tête de la série sous une légende de même style, et le texte de la série reste visible. Partition rendue par exsurge (seule bibliothèque du site), sans grande initiale : police du texte au corps du texte, portée de 2,85 corps sur toute la largeur de la colonne, neumes, portée et paroles en `--encre`, astérisques et signes ℣ ℟ en `--rouge`, trous des notes en `--papier`. Elle suit le thème sans être recalculée. Règles : `.claude/rules/gregorien.md`.

## 6. Accessibilité

- Contraste AA dans les deux thèmes, contrôlé par `outils/contrastes.js`.
- **Jamais d'information par la couleur seule** : le rouge s'accompagne toujours de petites capitales, d'italique, d'un signe ou d'un mot ; les couleurs liturgiques sont nommées (exception du calendrier du mois : § 2).
- Zones cliquables d'au moins 44 px ; focus clavier visible (trait d'encre de 2 px) ; boutons libellés par des mots (« Replier », « Fermer », « Thème sombre ») ; exceptions, nommées pour les lecteurs d'écran : les trois traits du menu (« Menu ») et la croix de la fenêtre du Missel (« Fermer »).
- Aucun défilement horizontal sur téléphone.

## 7. Thèmes

- Par défaut, le site suit le réglage de l'appareil (`prefers-color-scheme`).
- Le bouton `.bouton-theme` enregistre un choix explicite (`localStorage`, clé `ad-altare-dei-theme`, dans un try/catch) et pose `data-theme="clair"` ou `"sombre"` sur `<html>`.
- `js/theme.js` est chargé dans `<head>` avant les feuilles de style : aucun clignotement.
- Les valeurs sombres sont écrites deux fois dans `commun.css` (choix explicite et réglage de l'appareil), seulement pour l'écran ; l'impression est toujours en thème clair.
- Une page qui dessine elle-même peut écouter l'événement `changement-theme` ; le plan du chœur n'en a pas besoin, car il utilise les variables CSS.

## 8. Impression

A4, marges de 15 à 16 mm, 10,5 pt, papier blanc pur. Sont masqués : l'en-tête et le pied du site, le panneau des paramètres, le plan, le sommaire. Toutes les parties sont dépliées et une ligne d'en-tête rappelle la configuration. Le niveau des actions reste dans la marge.

**Outil « Imprimer »** (`js/imprimer.js`, `css/imprimer.css`, `.claude/rules/impression.md`) :
- Bouton `.bouton` « Imprimer », en tête de page ou sous l'Ordo ; fenêtre `.fenetre-impression`, au dessin de `.fenetre-piece` : papier du thème, filet `--filet-fort`, sans ombre ; groupes repliables en petites capitales avec leur compte, cases et choix d'au moins 44 px, bouton « Imprimer » toujours visible en bas.
- Papier : trois tailles de texte (normale, grande, très grande) ; couleurs du thème clair ; couleurs liturgiques imprimées pour le seul calendrier de l'Ordo et le filet du jour.
- Fiche pour la messe : A4 recto verso, marges de 10 mm, deux colonnes par face, de 13 à 11 points ; titres de partie en capitales, soulignés de rouge. Deux voix : les autres en gris (`--gris-fiche` #6b6b6b, 5,3 pour 1 sur papier blanc, pour cette seule feuille), avant une flèche ; soi en noir, ses paroles en gras droit.

## 9. Ajouter une section (Missel)

L'Ordo n'a pas de page propre : il est sur l'accueil (bloc `#ordo`, `css/ordo.css`, `js/ordo/`), sans entrée dans la navigation ni dans le sommaire des sections (demande de l'utilisateur, 14/12).

1. Créer `missel.html` en copiant l'en-tête et le pied de page de `ceremonial.html`, avec `aria-current="page"` sur la nouvelle entrée.
2. Créer `css/missel.css` pour ce qui est propre à la section. **Ne pas modifier `css/commun.css`** : les composants prévus (`.bilingue`, `.rubrique`, `.titre-partie-messe`, `.bandeau-liturgique`, signes ℣ ℟) y sont déjà.
3. Dans la navigation de toutes les pages (`index.html`, `ceremonial.html`, `maquettes/composants.html`), remplacer le `<span class="a-venir">` par un lien. Sur l'accueil, ajouter le lien dans la liste des sections et retirer « à venir ».
4. Relancer `node outils/verifier.js` (chemins, absence de ressource Internet) et `node outils/contrastes.js` si une couleur a été ajoutée.

## 10. Application

Le site s'installe comme application web et fonctionne hors ligne (règles : `.claude/rules/application.md`). Ce qui suit ne modifie aucune règle précédente.

- **Pictogramme et icônes** : l'élévation de l'hostie, prêtre de dos en chasuble à la française et deux servants agenouillés, au trait du rouge des rubriques (`#c2361b`) sur le papier du thème clair (`#fbfbfa`) ; une seule épaisseur, sans remplissage, sans texte, symétrique. Onglet et 32 px : le prêtre seul. Fichiers produits par `node outils/icones.js` dans `icones/`, jamais retouchés à la main.
- **Barre système** : deux balises `theme-color`, `--papier` de chaque thème (`#fbfbfa`, `#1c1b1a`) ; quand le visiteur choisit un thème avec le bouton, la barre prend le papier de ce thème.
- **Avis de mise à jour** : une ligne en tête du contenu principal, entre deux filets fins, en petit corps : « Une nouvelle version du site est disponible. » et un bouton `.bouton` « Recharger ». Ni aplat, ni fenêtre, ni déplacement du focus ; zone `role="status"`. Masqué à l'impression.
- **Page « Proposer un chant »** (`proposer.html`, 22/12) : colonne de lecture comme `installer.html` ; intitulés des champs en petites capitales ; champs de saisie au filet `--filet-fort`, coins de 2 px, 44 px de haut au moins, sur le papier du thème ; choix du genre par boutons radio rouges (`accent-color`), une ligne de 44 px chacun ; champ à compléter marqué d'un filet d'encre de 2 px et nommé dans l'état de l'envoi, en italique sous le bouton. Page « Signaler un problème » (`signaler.html`, 23/12) : même présentation, avec un menu déroulant pour la partie du site. Liens « Proposer un chant » et « Signaler un problème » côte à côte au pied de page, au-dessus d'« Installer l'application », visibles aussi dans l'application installée.
- **Lien « À propos »** : dernière ligne du pied de page, lien ordinaire, vers `a-propos.html` (colonne de lecture de `installer.html`).
- **Lien « Installer l'application »** : juste au-dessus, lien ordinaire ; masqué quand le site tourne comme application installée. Pas de bandeau ni de fenêtre d'installation : le bouton d'installation directe n'apparaît que sur `installer.html`, et seulement si le navigateur le propose.
- **Zones sûres** : balise viewport `width=device-width, initial-scale=1, viewport-fit=cover` (zoom jamais bloqué) ; marges `env(safe-area-inset-*)` sur `body` et sur la fenêtre du glossaire.
- **Cibles tactiles** : au moins 44 px (`--cible-tactile`) ; sous 768 px, les liens du sommaire du Cérémonial prennent cette hauteur. Exception admise : les termes du glossaire soulignés dans le texte courant.
- **CSS** : tout ce qui précède est dans le seul bloc « 8. Application » de `css/commun.css` ; `css/installer.css` ne contient que la mise en page de `installer.html`.

