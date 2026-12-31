---
paths:
  - "manifest.webmanifest"
  - "sw.js"
  - "js/application.js"
  - "icones/**"
  - "installer.html"
  - "css/installer.css"
  - "js/envoi.js"
  - "proposer.html"
  - "css/proposer.css"
  - "js/proposer.js"
  - "signaler.html"
  - "a-propos.html"
  - "outils/tableur-google.gs"
  - "outils/generer-sw.js"
  - "outils/icones.js"
  - "outils/serveur.js"
  - "outils/verifier-application.js"
  - "maquettes/icone/**"
  - ".gitattributes"
---

# Règles propres à l'application (web progressive)

Le site est aussi une application web installable depuis le navigateur (sans magasin d'applications) et utilisable hors ligne après une première visite en ligne. C'est une **amélioration progressive** : sans service worker (navigateur ancien, ouverture par double-clic en `file://`, fichier unique `dist/messe-tridentine.html`), tout fonctionne à l'identique. Ces règles complètent `CLAUDE.md`, qui reste valable.

État : livrée et recettée sur ordinateur le 20/12 (phases 1 à 4). Reste la recette sur appareil, après publication : liste de contrôle ci-dessous et points P01–P09 d'`A_VERIFIER.md`.

## Fichiers

| Fichier | Rôle | Produit par |
|---|---|---|
| `manifest.webmanifest` | manifeste : nom, couleurs, icônes, `id` = `/adaltaredei/`, `start_url` et `scope` = `./` | à la main |
| `sw.js` | service worker : précache de la liste, réponse depuis le cache, mise à jour | code à la main ; **liste et version** par `node outils/generer-sw.js` |
| `js/application.js` | lien du manifeste (hors `file://`), couleur de la barre système, classe `mode-autonome`, bouton d'installation d'`installer.html`, enregistrement du service worker, avis de mise à jour, rechargement au changement de version, vérification au retour au premier plan | à la main |
| `icones/` | `icone-512.png`, `icone-192.png`, `icone-maskable-512.png`, `apple-touch-icon-180.png`, `icone-32.png` et `icone.svg` (onglet) | `node outils/icones.js` |
| `.gitattributes` | fichiers texte toujours enregistrés en LF : le contenu publié, sur lequel portent les empreintes | à la main |
| `installer.html`, `a-propos.html`, `css/installer.css` | page d'aide à l'installation et page « À propos » (sources, données recueillies) ; sa feuille ne contient que la mise en page (titres, bouton et notes viennent de `css/commun.css`) | à la main |
| `js/envoi.js` | **seul fichier du site qui contacte un autre hôte** : `ADRESSE_TABLEUR` (application Web du tableur Google, ou vide), `envoyerAuTableur(champs, rappel)` et compteur d'installations | à la main (adresse donnée par l'utilisateur) |
| `proposer.html`, `signaler.html`, `css/proposer.css`, `js/proposer.js` | pages « Proposer un chant » (titre, genre, source, remarque) et « Signaler un problème » (partie du site, endroit, problème) ; même feuille et même script | à la main |
| `outils/tableur-google.gs` | script Google Apps Script du tableur de l'auteur du site : réception, compteur, résumé par courriel ; jamais servi par le site (hors du cache) | à la main, collé par l'utilisateur dans son tableur |
| `outils/icones.js` | description unique du pictogramme ; écrit le SVG et trace les PNG | — |
| `outils/generer-sw.js` | écrit la liste du cache dans `sw.js` | — |
| `outils/serveur.js` | serveur local de test, `http://localhost:8080/adaltaredei/`, 127.0.0.1 seulement (configuration `application-locale` de `.claude/launch.json`) | — |
| `outils/verifier-application.js` | contrôles de l'application, appelés par `outils/verifier.js` | — |
| `maquettes/icone/` | rendus de mise au point du pictogramme (`node outils/icones.js --maquettes`) ; jamais en cache | `outils/icones.js` |
| `references/` | images de référence fournies par l'utilisateur ; **ignoré par git, jamais publié** | — |

## Principe

1. Le site reste un site : chaque page s'ouvre en ligne et par double-clic. Aucune fonction ne dépend du service worker.
2. Hors ligne complet : après une seule visite de n'importe quelle page publique, toutes les pages publiques et tous leurs fichiers sont sur l'appareil.
3. Jamais deux versions mêlées : une page utilise les fichiers d'une seule version, du premier au dernier.
4. Rien d'autre que le site : `sw.js` et `js/application.js` ne contactent que le site lui-même, pour ses propres fichiers. Seule exception, accordée par l'utilisateur le 22/12/2026 : `js/envoi.js` (section « Compteur, propositions et signalements »).
5. Adresse du site : `https://adaltaredei.fr/` depuis le 28/12/2026 (fichier `CNAME`, à ne jamais supprimer), à la racine du domaine ; l'ancienne, `matteodg3.github.io/adaltaredei/`, y renvoie. Adresses toujours relatives, portée `./`, caches nommés `adaltaredei-…`. L'`id` du manifeste reste `/adaltaredei/` : c'est l'identité des applications installées, à ne pas changer. Une copie hors ligne prise à l'ancienne adresse ne se met plus à jour (essai du 28/12) : réinstaller depuis la nouvelle.

6. **Adresses courtes** (demande de l'utilisateur, 31/12/2026) : en ligne, `/prieres` et non `/prieres.html` ; l'accueil est `/`. Dans les pages et les données, un lien s'écrit toujours avec le nom du fichier (`prieres.html#angelus`), sans quoi le double-clic ne marcherait plus ; `js/application.js` retire « .html » de l'adresse affichée et des liens, hors `file://`. GitHub Pages, `sw.js` (`adresseDansListe`) et `outils/serveur.js` servent `prieres.html` à l'adresse `prieres`. Les adresses longues restent valables. Jamais de dossier à la racine qui porte le nom d'une page (contrôlé). Un script qui lit le nom de la page dans l'adresse accepte les deux formes.

## Stratégie de cache

- **Empreintes et fins de ligne.** Git enregistre les fichiers texte en LF (`.gitattributes`) et GitHub Pages les sert ainsi, alors que la copie de travail peut être en CRLF sous Windows. `generer-sw.js` calcule donc l'empreinte d'un fichier texte après avoir ramené CRLF à LF, et `serveur.js` sert les fichiers de la même façon. Une simple différence de fins de ligne ne change pas l'empreinte.
- **Liste générée.** Entre les commentaires `// DEBUT LISTE GENEREE` et `// FIN LISTE GENEREE` de `sw.js`, `outils/generer-sw.js` écrit `VERSION` (empreinte de la liste) et `FICHIERS` (couples `[adresse, empreinte]`, SHA-256 abrégé à 12 caractères, triés). Il ne touche à rien d'autre, affiche le poids total et avertit au-delà de 20 Mo (seuil provisoire, à réexaminer avec le Missel).
- **Contenu de la liste** : les pages publiques (fichiers `.html` de la racine), tout ce qu'elles chargent (`href`, `src`, `url()` des feuilles, icônes du manifeste) et le manifeste. Jamais : `sw.js` lui-même, `maquettes/`, `references/`, `dist/`, `outils/`, `sources/`, `.claude/`, fichiers `.md`, `fonts/OFL.txt`.
- **Installation** : nouveau cache `adaltaredei-<VERSION>`. Un fichier dont l'empreinte n'a pas changé est recopié depuis un cache `adaltaredei-` précédent ; les autres sont demandés au site avec `cache: 'reload'`. L'empreinte de chaque fichier est recalculée dans le service worker (`crypto.subtle`) avant sa mise en cache : un fichier qui ne correspond pas (cache du CDN encore périmé après une publication) fait échouer l'installation, et l'ancienne version reste en service jusqu'à la vérification suivante.
- **Requêtes** : une requête GET du site dont l'adresse, sans paramètres, figure dans la liste (`./` et le sous-chemin seul valant `index.html`, `prieres` valant `prieres.html`) reçoit la réponse du cache ; si le fichier y manque, `fetch()` le redemande au site. Toute autre requête suit son cours, sans intervention.
- **Activation** : suppression des seuls caches `adaltaredei-` d'une autre version. Pas de `skipWaiting()` à l'installation.
- **Mise à jour** : quand une version attend, avis en haut du contenu principal ; « Recharger » demande au service worker en attente de s'activer ; au changement de contrôleur, **chaque page ouverte** se recharge. Au retour au premier plan, une vérification au plus par heure.
- **Enregistrement** : seulement si `'serviceWorker' in navigator` et en `https:` ou sur `localhost` ; `register('sw.js', { scope: './', updateViaCache: 'none' })`.

Après toute création, suppression ou modification d'un fichier du site : `node outils/generer-sw.js`, puis `node outils/verifier.js`.

## Pictogramme

- Sujet : l'élévation de l'hostie. Le prêtre de dos au centre, bras levés en courbe continue (coudes non marqués, à la demande de l'utilisateur), l'hostie au-dessus de la tête ; chasuble à la française vue de dos, en trapèze (épaules larges et marquées, côtés qui se resserrent vers le bas, coins du bas arrondis) portant une croix latine au trait simple ; aube évasée à deux plis ; deux servants agenouillés, vus de dos, symétriques, qui soulèvent d'une main le bas de la chasuble ; ligne de marche. Autel, chandeliers, fleurs, vitrail omis.
- Style : trait rouge des rubriques (`#c2361b`) sur fond papier du thème clair (`#fbfbfa`), une seule épaisseur, extrémités et jonctions arrondies, sans remplissage, sans texte, sans dégradé ni ombre, symétrique.
- Description unique dans `outils/icones.js` : repère 1000 × 1000, `SUR_AXE` + `MOITIE_GAUCHE` (la droite par symétrie). Le SVG et les PNG en sont produits ; ils ne se retouchent jamais à la main.
- Épaisseur : 30 unités sur 1000 pour la scène complète. Seuils contrôlés par l'outil : au moins 2 px à 144 px, au moins 1,5 px à 32 px.
- Version simplifiée (onglet, 32 px et SVG) : le prêtre seul (hostie, bras, tête, chasuble et croix), sans aube ni marche (formes `detail: true`), trait de 2 px à 32 px. Sans la tête, la silhouette se lisait comme une bouteille. À 32 px la scène complète a un trait de 1 px et devient illisible.
- Version maskable : la scène entière dans le cercle central de 80 % ; l'outil le vérifie.
- Les images de référence ne sont jamais dans le dépôt : `references/` est dans `.gitignore`. Le dessin est original ; il ne décalque ni ne vectorise aucune référence.

## Balises obligatoires d'une page publique

Dans le `<head>` de chaque page publique, après `js/theme.js` et les feuilles de style, le bloc de `ceremonial.html`, repris à l'identique, entre deux commentaires repères que `outils/assembler.js` retire du fichier unique :

    <!-- DEBUT APPLICATION (balises de l'application web ; outils/assembler.js les retire du fichier unique) -->
    <link rel="icon" href="icones/icone.svg" type="image/svg+xml">
    <link rel="icon" href="icones/icone-32.png" sizes="32x32" type="image/png">
    <link rel="apple-touch-icon" href="icones/apple-touch-icon-180.png">
    <meta name="theme-color" content="#fbfbfa" media="(prefers-color-scheme: light)">
    <meta name="theme-color" content="#1c1b1a" media="(prefers-color-scheme: dark)">
    <meta name="apple-mobile-web-app-title" content="Ad altare Dei">
    <script src="js/application.js" defer></script>
    <script src="js/envoi.js" defer></script>
    <!-- FIN APPLICATION -->

Le lien du manifeste n'est **pas** écrit dans la page : sous `file://`, Chrome refuse de lire le manifeste et écrit une erreur dans la console (essai du 20/12). `js/application.js` l'ajoute hors `file://` (point P04).

Balise viewport : `<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">`, sans blocage du zoom.

Trois dernières lignes du pied de page, entre les mêmes repères (retirées du fichier unique) :

    <!-- DEBUT APPLICATION (liens vers proposer.html, signaler.html, installer.html et a-propos.html ; outils/assembler.js les retire du fichier unique) -->
    <p class="lien-proposer"><a href="proposer.html">Proposer un chant</a> <a href="signaler.html">Signaler un problème</a></p>
    <p class="lien-installer"><a href="installer.html">Installer l’application</a></p>
    <p class="lien-a-propos"><a href="a-propos.html">À propos</a></p>
    <!-- FIN APPLICATION -->

« Proposer un chant » et « Signaler un problème », côte à côte, et « À propos », tout en bas (demande de l'utilisateur, 24/12), restent visibles partout. « Installer l'application » est masquée en mode autonome (classe `mode-autonome` posée par `js/application.js`, et requête `display-mode: standalone`).

## Avis de mise à jour et installation

- Avis : `js/application.js` pose dès le chargement une zone vide `<div class="zone-avis" role="status">` en tête de `<main>` ; quand une version attend (et que la page était déjà servie par le service worker), il y écrit « Une nouvelle version du site est disponible. » et un bouton `.bouton` « Recharger ». Aucun déplacement du focus, aucune fenêtre. Le bouton envoie « activer » au service worker en attente ; au `controllerchange`, chaque page ouverte se recharge une fois. Avis ignoré : la version s'applique quand plus aucune page ne l'utilise (prochain lancement).
- Première mise à jour après la publication de cette phase : la version installée auparavant n'a pas le code de l'avis ; la nouvelle version s'applique au prochain lancement, sans avis.
- Installation : sur `installer.html` seulement, `beforeinstallprompt` est intercepté et fait paraître le bouton « Installer l'application » (`#installation-directe`, `hidden` d'emblée) ; ailleurs, le navigateur garde son comportement. Page courte, sans marque ‡ ni mention de doute (demande de l'utilisateur, 22/12) ; la vérification des noms de menus sur appareil reste suivie dans `A_VERIFIER.md` (P07).
- Les commentaires de `css/commun.css` ne nomment pas les fichiers de l'application : la feuille est intégrée au fichier unique de `dist/`, que `verifier-application.js` contrôle par recherche de ces noms.

## Compteur, propositions et signalements (tableur Google)

Demande de l'utilisateur du 22/12/2026 : compter les installations, sans rien recueillir d'autre, et recevoir des propositions de chants ; un résumé par courriel tous les trois jours s'il y a du nouveau. Le site étant statique, un tableur Google de l'auteur du site reçoit les envois (`outils/tableur-google.gs`, mis en service par l'utilisateur dans son compte ; marche à suivre en tête du fichier).

- **Un seul fichier contacte un autre hôte** : `js/envoi.js`, chargé dans le bloc d'application du `<head>` (donc absent de `dist/`). Une seule adresse, `ADRESSE_TABLEUR`, vide ou `https://script.google.com/macros/s/…/exec` ; vide, rien n'est envoyé et `proposer.html` dit « La réception des propositions n'est pas encore ouverte. »
- **Requêtes** : `XMLHttpRequest` en POST, type `application/x-www-form-urlencoded` (pas de demande préalable CORS), `withCredentials = false` (jamais les cookies d'un compte Google du visiteur), réponse lue (`ok` = reçu). Ni `fetch()`, ni `sendBeacon`.
- **Compteur** : en mode autonome seulement, à la première ouverture, `type=installation`. La marque `adaltaredei-installation-comptee` (`localStorage`, dans un `try/catch`) n'est posée qu'après la réponse `ok` : hors ligne, l'envoi est retenté à l'ouverture suivante. Stockage inaccessible : rien n'est envoyé. Le tableur ne garde qu'un total (cellule B1 de la feuille « Compteur »), sans date ni adresse. Chiffre approché : une désinstallation n'est pas décomptée, une réinstallation après effacement des données compte deux fois.
- **Propositions** : `proposer.html`, page publique sans entrée dans la navigation, liée du pied de page. Champs : titre (obligatoire, 200 signes), genre (grégorien ou polyphonique, obligatoire), compositeur, livre ou partition (300), remarque (1000), champ piège invisible `site`. Ni nom ni adresse du visiteur. État de l'envoi dans une zone `role="status"` ; réponses gardées en cas d'échec.
- **Signalements** (demande de l'utilisateur, 23/12, « même fonctionnement que Proposer un chant ») : `signaler.html`, même page, mêmes règles (`js/proposer.js` sert les deux : `data-type` sur le formulaire, `data-manque` sur chaque champ obligatoire). Champs : partie du site (obligatoire ; Ordo du jour, Cérémonial, Missel, Prières, Chants, Application, Autre ; choisie d'avance d'après la page du site d'où l'on vient, sans rien envoyer), messe, prière, chant ou date (200), problème constaté (obligatoire, 1500), champ piège. Envoi `type=signalement`, feuille « Signalements ». Ni l'appareil ni le navigateur ne sont relevés : la page invite à les écrire pour un défaut d'affichage ou de son. La liste des parties est la même dans `signaler.html` et dans `SECTIONS` du script du tableur (contrôlé).
- **Script du tableur** : refuse un genre ou une partie du site inconnus, un titre ou un problème vides, ignore un envoi dont le champ piège est rempli, coupe aux longueurs maximales, neutralise un texte qui commencerait par `=`, `+`, `-` ou `@` (formule), limite à 30 propositions, 30 signalements et 300 installations par heure. Résumé (`resumer`, déclencheur tous les trois jours vers 8 heures, créé par `preparer`) envoyé à l'adresse du compte qui a installé le script, seulement s'il y a du nouveau. Aucune adresse électronique n'est écrite dans le dépôt. Une modification du script ne vaut qu'une fois recollée par l'utilisateur et redéployée (« Nouvelle version ») : la publier sur le site après, jamais avant.
- **Transparence** : « À propos » (`a-propos.html`, texte retiré de l'accueil le 24/12), `installer.html` et la note de `proposer.html` et de `signaler.html` disent ce qui est envoyé, sans nommer le tableur ni l'auteur du site (demande de l'utilisateur, 23/12 : aucun texte visible ne parle des coulisses du site).

## Cibles tactiles et zones sûres

- Toute commande : au moins 44 × 44 px à 375 px de large (`--cible-tactile`).
- Sous 768 px, liens du sommaire du Cérémonial : 44 px de haut et de large au moins (bloc « 8. Application » de `css/commun.css`).
- Exception validée par l'utilisateur (14/12) : termes du glossaire soulignés dans le texte courant (liens dans une phrase, exception « en ligne » du critère WCAG 2.5.8).
- Zones sûres : marges `env(safe-area-inset-*)` sur `body` et sur la fenêtre du glossaire, dans le seul bloc « 8. Application » de `css/commun.css` (P06).

## Procédure de test

1. `node outils/icones.js` (si le pictogramme change), `node outils/generer-sw.js`, `node outils/verifier.js` → « Aucune erreur ».
2. `node outils/serveur.js`, puis `http://localhost:8080/adaltaredei/` dans le volet navigateur : le service worker s'enregistre.
3. Hors ligne : après une visite de l'accueil, arrêter le serveur ; recharger `index.html`, `ceremonial.html`, `installer.html` ; dans le Cérémonial, changer le type de messe, l'évêque, le nombre de servants et le rôle.
4. Mise à jour : modifier un fichier, régénérer `sw.js`, relancer le serveur ; la page ouverte affiche l'avis ; « Recharger » charge la nouvelle version ; seuls les fichiers modifiés sont retéléchargés (onglet Réseau).
5. Sans régression : `index.html` et `ceremonial.html` par double-clic, `dist/messe-tridentine.html` (sans manifeste, service worker ni `js/application.js`), console sans erreur.
6. Captures à 375 et 1280 px, deux thèmes.
7. Sur appareil (après publication) : la liste de contrôle ci-dessous et les points P… d'`A_VERIFIER.md`.

## Liste de contrôle sur appareil

À faire après chaque publication qui touche l'application, sur https://adaltaredei.fr/. Cocher ici ou dans le compte rendu ; toute différence constatée devient une correction ou un point P….

Avant tout : attendre une dizaine de minutes après la publication (cache de GitHub Pages). Une installation lancée trop tôt peut échouer sur une empreinte, sans dommage : l'ancienne version reste en service et la vérification suivante réessaie.

iPhone et iPad (Safari) :
- [ ] Le site s'ouvre ; partage, « Sur l'écran d'accueil » : nom proposé « Ad altare Dei », icône nette (P02, P04, P07).
- [ ] Ouverte depuis l'icône : plein écran sans barre de Safari ; barre d'état lisible en thème clair et en thème sombre, avec et sans choix au bouton (P05).
- [ ] Pied de page sans « Installer l'application » ; `installer.html` dit « Vous consultez en ce moment l'application installée ».
- [ ] Le nom du site ramène à l'accueil depuis le Cérémonial et depuis `installer.html` (aucune impasse sans bouton retour).
- [ ] Mode avion, application fermée puis rouverte : accueil (Ordo), Cérémonial (type de messe, évêque, nombre de servants, fonction, glossaire), `installer.html`.
- [ ] Paysage puis portrait : texte, menu ouvert (croix, sections, bouton de thème) et « Fermer » du glossaire hors de l'encoche et de la barre d'accueil (P06).
- [ ] Le zoom par pincement fonctionne ; aucun défilement horizontal.
- [ ] Thème et sélection du Cérémonial distincts de ceux de Safari (P08).
- [ ] Désinstallation : « Supprimer l'app » (P07).

Android (Chrome) :
- [ ] Après une visite, `installer.html` montre le bouton « Installer l'application » ; il ouvre la fenêtre du navigateur, puis disparaît (P09).
- [ ] Nom sous l'icône entier ou tronqué (P01) ; icône adaptative entière dans la forme du lanceur (P02).
- [ ] Ouverte depuis l'icône : plein écran, barre système de la couleur du papier dans les deux thèmes (P05).
- [ ] Mode avion : mêmes essais que sur iPhone ; le geste « retour » du système ramène à la page précédente ; menu ouvert, il ferme d'abord le menu.
- [ ] Désinstallation par appui long (P07).

Ordinateur (Chrome ou Edge, puis Safari sur Mac) :
- [ ] Icône d'onglet lisible sur barre claire et sombre (P03).
- [ ] Installation (icône de la barre d'adresse ou menu) ; la fenêtre s'ouvre sans barre d'adresse (P07).
- [ ] Hors ligne (Wi-Fi coupé) : rechargement des trois pages.

Mise à jour (à la publication suivante) :
- [ ] La première mise à jour après la publication de l'application se fait sans avis (l'ancienne version n'en a pas le code) : la nouvelle version s'applique au lancement suivant.
- [ ] Les suivantes : application ouverte en ligne, l'avis paraît en haut de la page ; « Recharger » charge la nouvelle version ; avis ignoré, application fermée puis rouverte : nouvelle version, sans avis.

## Exemples et contre-exemples

Exemple — bloc généré dans `sw.js` :

    // DEBUT LISTE GENEREE — ne pas modifier à la main : node outils/generer-sw.js
    const VERSION = '3f9c2e1a7b04';
    const FICHIERS = [
      ['./ceremonial.html', '0be77f12c9a3'],
      ['./css/commun.css', 'c51d0a8e44f6']
    ];
    // FIN LISTE GENEREE

Contre-exemples (refusés) :

    importScripts('…/workbox-sw.js');                 // bibliothèque, autre hôte
    const CACHE = 'v1';                                // version écrite à la main
    self.addEventListener('install', e => self.skipWaiting());          // deux versions mêlées
    caches.keys().then(n => n.forEach(c => caches.delete(c)));          // efface les caches des autres projets de l'hôte
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));  // réseau d'abord, toutes requêtes

## Périmètre exclu

Application native ou emballage pour magasin (Capacitor, TWA, Cordova) ; bibliothèque (Workbox) ou dépendance npm ; mise en cache à la volée ou « réseau d'abord » ; notifications, localisation, fenêtre d'installation insistante ou modale ; blocage du zoom ; changement de la disposition de la navigation (prompt du design) ; mise en cache de `dist/`.

## Contrôles automatiques (`outils/verifier.js` → `outils/verifier-application.js`)

- `sw.js` à jour : liste recalculée en mémoire et comparée ; sinon erreur « Lancer « node outils/generer-sw.js » ».
- Liste : chaque page publique et le manifeste présents, chaque fichier existant, aucun fichier exclu.
- Manifeste : JSON valide, champs requis, `id` = `/adaltaredei/`, `start_url` et `scope` = `./`, `display` = `standalone`, couleurs = `--papier` du thème clair, icônes 192, 512 et 512 maskable existantes aux dimensions déclarées (en-tête PNG).
- `icones/icone.svg` identique à la description de `outils/icones.js`.
- Bloc d'application de chaque page publique identique à celui de `ceremonial.html`, sans lien du manifeste ; ajout du lien dans `js/application.js` ; balise viewport commune ; zoom non bloqué.
- Pied de page : bloc « Installer l'application » de chaque page publique identique à celui de `ceremonial.html` ; lien masqué en mode autonome dans `css/commun.css` ; marges des zones sûres présentes.
- `installer.html` présent, bouton caché d'emblée ; dans `js/application.js` : `beforeinstallprompt`, zone `role="status"`, texte de l'avis, message « activer », `controllerchange`, classe `mode-autonome`, aucun `.focus(`.
- Comportement de `sw.js`, joué hors du navigateur (bac à sable `vm`, avec la liste recalculée) : installation complète avec `cache: 'reload'` et sans `skipWaiting()` ; mise à jour qui ne retélécharge que le fichier modifié ; échec si une empreinte est fausse ; activation qui ne supprime que les caches `adaltaredei-` d'une autre version ; réponse pour les adresses de la liste seulement (portée seule, paramètres, ancre), jamais pour un autre hôte, un autre projet, un fichier hors liste ou une requête POST ; repli vers le site si un fichier manque ; message « activer ».
- Aucune référence d'application dans `dist/` ; `references/` dans `.gitignore`.
- Contrôles communs de `verifier.js`, qui parcourt aussi `sw.js` et le manifeste : adresses Internet, modules, citations ; `fetch(` interdit partout sauf dans `sw.js` (seule exception) ; adresse Internet et `XMLHttpRequest` interdits partout sauf dans `js/envoi.js`, dont l'unique adresse doit être vide ou celle d'une application Web Google et dont les requêtes partent sans cookies ; `sendBeacon`, `WebSocket`, `EventSource` interdits partout.
- `dist/` : ni `proposer.html`, ni `signaler.html`, ni `a-propos.html`, ni `js/envoi.js`, ni `ADRESSE_TABLEUR`.
