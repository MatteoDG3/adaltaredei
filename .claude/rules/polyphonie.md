---
paths:
  - "js/polyphonie.js"
  - "js/lecteur-polyphonique.js"
  - "js/polyphonie/**"
  - "js/abcjs/**"
  - "css/polyphonie.css"
  - "maquettes/polyphonie.html"
  - "outils/verifier-polyphonie.js"
---

# Règles propres aux partitions polyphoniques

Des partitions à plusieurs voix en notation moderne (messes, motets, hymnes), écrites en ABC et dessinées par la bibliothèque abcjs, avec une lecture audio qui se comporte comme celle du grégorien. Demande de l'utilisateur du 22/12/2026. Ces règles complètent `CLAUDE.md` (abcjs y est la seconde exception à « aucune bibliothèque », § 4) et les règles de la section touchée. Le grégorien (GABC, exsurge, `js/chant-player.js`, `js/gregorien.js`) n'est pas touché : aucun code commun aux deux systèmes.

## État

| Étape | Contenu | État |
|---|---|---|
| a | abcjs examiné, exception écrite dans `CLAUDE.md` | validée le 22/12 |
| b | bibliothèque, lecteur, dessin, choix de la voix, réglages, contrôles ; page d'essai `maquettes/polyphonie.html` avec deux exercices (2 et 4 voix, paroles) | à valider |
| c | essai sur deux éditions réelles de CPDL (*Ave Maria* d'Arcadelt-Dietsch, 4 voix ; *Beatus vir* de Lassus, 2 voix), converties par `outils/musicxml-vers-abc.js`, page locale `references/polyphonie/essai.html` jamais publiée ; ces pièces ne seront pas sur le site (utilisateur, 22/12) | fait le 22/12 |
| d | pièces du répertoire dans la rubrique « Autres chants » : lot 1 de la liste de l'utilisateur, partitions de ses dossiers Google Drive (accord des ayants droit, `CLAUDE.md` § 6), par sous-étapes d1, d2… ; d1 : *Vous êtes dans mon âme*, *Dieu seul suffit* ; d2 : *Venez, divin Messie*, *Je mets ma confiance* (*Entre le bœuf* de Roussel en attente : scan illisible) ; d3 : *Anima Christi* (Frisina), *Chez nous soyez Reine* (Huet-Floret, refrain écrit avant les couplets, demande de l’utilisateur) ; d4 : *Hymne des chérubins* (soprano divisée et basse en bourdon), *Dieu, nous te louons* (Fallaix et Marthouret, mélodie seule) ; d5, fin du lot 1 en une seule phase (demande de l’utilisateur) : *Iesu, Salvator mundi* (Menegali, trois voix égales), *Iesu, Rex admirabilis* (Palestrina), *Je n’ai d’autre désir* (Aspe, quatre voix d’hommes), *Aujourd’hui est jour de fête* (mélodie), *Venez tous, accourez* (Collet), *La marche des rois* (Noyon, ténors divisés en accords, anacrouse) ; les autres chants du lot attendent une source lisible (`A_VERIFIER.md`, C15) ; lot 3 (23/12), étape a : *Gaudete* (Suarez, CPDL ; couplets au soprano, autres voix en silence), *Minuit, chrétiens* (Looyestijn, CPDL, sans la harpe ; paroles corrigées d'après l'édition Tallet), *À toi la gloire* (*Hymns Ancient & Modern*, CPDL, texte français de Budry placé sous les notes, syllabes des voix graves alignées sur le soprano) ; C16 à C18 ; étape b : *Joseph est bien marié* (Philip, quatre voix égales I à IV, six couplets, mesure 2 à 2/4), *Ô Mère bien-aimée* (mélodie seule, sans l’accompagnement), *O clemens Maria* (Binachon, SATB, ténor en clef de sol octaviée, changements de mesure, mouvements écrits mais non joués) ; C19 à C21 | d1 livrée le 22/12, d2 à d5 le 23/12, à valider ; lot 3a validé le 23/12, 3b à valider |

## Choix de l'utilisateur (22/12)

- abcjs en local (`js/abcjs/abcjs-basic-min.js`, 6.7.3, MIT), fichier repris sans modification, avec `LICENSE` et `PROVENANCE.txt` (empreinte contrôlée).
- Son synthétisé par le site en Web Audio, timbre d'orgue (celui du lecteur grégorien) : la banque de sons d'abcjs (fichiers mp3 sur un autre hôte) n'est jamais appelée ; une banque pourra s'ajouter plus tard (`TIMBRES` dans `js/lecteur-polyphonique.js`). La ligne `%%MIDI program` n'a donc pas d'effet ; elle n'est pas écrite.
- Pièces de CPDL (éditions libres de diffusion), montrées à l'utilisateur avant d'être publiées. Une édition sous licence non commerciale (« freely copied for non-commercial use ») peut être publiée : le site est gratuit (accord de l'utilisateur, 23/12).
- Place : rubrique « Autres chants » des Chants.
- Sur la page d'une pièce, choix « Voir tout », puis chaque voix (« Soprano », « Alto », « Ténor », « Basse ») : une voix choisie montre sa seule portée et fait entendre sa seule partie.

## Fichiers

| Fichier | Contenu |
|---|---|
| `js/abcjs/` | bibliothèque, licence, provenance ; ne se modifie jamais |
| `js/polyphonie/<section>.js` | données : `POLYPHONIE_<SECTION>`, liste de pièces ; `essais.js` : exercices de la page d'essai, jamais sur une page publique |
| `js/lecteur-polyphonique.js` | `LecteurPolyphonique` : son, surlignage, toucher, clavier |
| `js/polyphonie.js` | dessin (abcjs), choix de la voix, réglages, mémoire ; liste `DONNEES` des variables connues |
| `css/polyphonie.css` | partition aux couleurs du thème, note jouée en rouge, réglages |
| `maquettes/polyphonie.html` | page d'essai, hors cache et hors navigation |
| `outils/verifier-polyphonie.js` | contrôles, appelés par `outils/verifier.js` |
| `outils/musicxml-vers-abc.js` | préparation : convertit le MusicXML d'une édition (décompressé du `.mxl`, gardé dans `references/`) en ABC conforme, avec un fichier de réglages (voix, portée partagée en deux voix, paroles reprises d'une voix de la même portée, corrections d'erreurs de saisie constatées sur l'imprimé) et un rapport des cas douteux ; l'ABC produit se relit contre l'édition avant d'être recopié dans les données |

Ordre de chargement : `css/polyphonie.css` dans `<head>` ; à la fin de `<body>`, `js/abcjs/abcjs-basic-min.js`, les données, `js/lecteur-polyphonique.js`, `js/polyphonie.js`. La page marque la place d'une pièce par `<div data-polyphonie="<id>"></div>` ; `js/polyphonie.js` la construit, y compris dans un contenu reconstruit par la page (MutationObserver).

## Données

- Une pièce : `id` (minuscules, chiffres, tirets ; unique), `titre`, `compositeur` (chaîne vide quand l'édition ne nomme personne : l'ABC n'a alors pas de ligne `C:` et la page n'affiche rien), `source` (édition d'où vient la musique, ou « rédigé pour le site »), `abc`.
- ABC : en-tête `X:1`, `T:` (= `titre`), `C:` (= `compositeur`), `M:`, `L:`, `Q:` (« 1/4=80 », valeur de départ du tempo), `%%score` qui nomme toutes les voix s'il y en a plusieurs (`[S A T B]` : une portée par voix), `K:`. Puis chaque voix en blocs ouverts par une ligne `V:<id>` ; la première ligne d'une voix porte `clef=` et, s'il y a plusieurs voix, `name="…"` (nom affiché devant la portée et sur le bouton de la voix ; une pièce à une voix n'a ni nom ni bouton). Une ligne de notes par mesure, chacune suivie de ses lignes `w:` (un couplet par ligne) : le site réunit les mesures en lignes de partition (voir « Affichage »). Ténor en `clef=treble-8` : notes écrites comme sur la portée, abcjs les fait sonner une octave plus bas. Paroles dans des lignes `w:` sous les notes de chaque voix. Ni voix en ligne (`[V:…]`), ni ligne `V:` dans l'en-tête. Titre et compositeur ne sont pas dessinés : la page les donne.
- Notes, paroles, nuances : celles de l'édition source, sans ajout ; un doute est un point « à vérifier ». Croches groupées comme dans l'édition : une liaison suivie d'une croche de la même poutre s'écrit sans espace (`(cB)c`). Partie d'orgue ou de piano d'une édition : non reprise (voix chantées seules). Une source trop floue pour être lue note à note n'est pas transcrite : on en demande une meilleure copie. Une liaison de prolongation qui ne vaut que pour certains couplets n'est pas écrite (le son ne pourrait la suivre couplet par couplet) : les couplets qui tiennent la note ont `_` dans leurs paroles. Couplets chantés par une voix, les autres bouche fermée : les autres voix reprennent leurs notes sans paroles, avec l'avis de l'édition en annotation (`"^Bouches fermées"`). Couplets à l'unisson de deux voix sur une portée de l'édition : notes et paroles écrites dans chacune des deux voix. Voix divisée sur une portée (deux notes sur une même hampe) : accord (`[GB]`). Une seule des deux notes tenue pendant que l’autre bouge : liaison dans l’accord (`[Ad-][=Bd]`). Une note prolongée par une liaison prend une place dans les paroles, comme pour abcjs : `_` à sa place (essai du 23/12). Voix que l'édition laisse sans paroles (bourdon, ison) : commentaire `% sans paroles : …` dans son bloc (contrôlé). Accords chiffrés pour la guitare (« Gm ») : non repris, comme l'orgue. Couplet qui ne commence pas à la première note d'une mesure ouverte par des silences : abcjs compte les silences pour `*` (essai du 23/12) ; il faut un `*` par silence, puis un par note sautée.

## Affichage

- Au-dessus de la partition : mode d'emploi (même phrase que le grégorien), boutons des voix (`aria-pressed`), réglages de lecture repliés sous un bouton qui en donne le résumé (même motif que le grégorien).
- Transposition : menu de 6 demi-tons plus bas à 6 demi-tons plus haut ; la partition est redessinée transposée (`visualTranspose`) et le son suit (`midiTranspose` : abcjs 6.7.3 ne transpose pas toutes les voix du son avec la seule `visualTranspose`, essai du 22/12).
- Octave (demande de l'utilisateur, 23/12) : boutons « Plus grave » et « Plus aiguë », comme pour le grégorien : ± une octave, deux au plus de part et d'autre, bouton grisé à la limite, état écrit (« octave écrite », « une octave plus bas »…), rappelé dans le résumé des réglages quand elle change. Le son seul change, dès la note suivante, sans arrêter la lecture ; la partition n'est pas redessinée. S'ajoute à la transposition ; vaut pour la voix choisie comme pour toutes.
- La ligne `Q:` règle la lecture mais n'est pas dessinée (`%%printtempo false` ajouté au dessin) ; seules les indications écrites de l'édition (« Andante ») le sont.
- Tempo : curseur de la moitié au double de `Q:`, en battements de l'unité de `Q:` (« 72 à la noire »), bouton « Tempo de la partition » ; changer le tempo vaut dès la note suivante, sans arrêter.
- Voix, transposition, octave et tempo gardés pour chaque pièce sur l'appareil (`ad-altare-dei-polyphonie`, dans un `try/catch`) ; une valeur par défaut n'est pas gardée.
- Dessin à la largeur de la colonne (abcjs `responsive`, `staffwidth`), redessiné quand la largeur change. Lignes faites par `js/polyphonie.js` (`regrouper`), pas par l'option `wrap` d'abcjs, qui coupe mal quand il y a des paroles (essai du 22/12 : une mesure seule, puis trois) : les lignes de notes de l'ABC se suivent sur une même ligne de partition jusqu'à 2 mesures sous 480 px, 3 sous 760 px, 4 au-delà (une mesure de plus de 4 noires en compte d'autant moins : 12/8, 2 au plus), et jusqu'à environ une note ou un silence par 38 px ; coupures communes à toutes les voix (pour chaque mesure, la voix la plus chargée décide), sans quoi les portées d'une ligne ne porteraient pas les mêmes mesures ; après une double barre (`||`, `|]`) dans une voix, la mesure suivante commence une ligne (refrain, puis couplets) ; notes réunies avec notes, couplet avec couplet, un couplet absent ou court complété par des `*`. Sous 480 px, nom de la voix devant la portée réduit à son initiale (« S. ») ; une ligne qui déborde encore élargit le cadre du dessin (`viewBox`), qui se réduit au lieu d'être coupé. Sélection d'abcjs désactivée (`selectTypes: false` : sans elle, la note touchée restait rouge) ; un redessin arrête la lecture. Police des paroles : EB Garamond. Couleur : `currentColor`, l'encre du thème.
- Impression : réglages masqués, partition en noir.

## Lecture audio

- Même comportement que le grégorien pour le visiteur : toucher une note lance la lecture depuis elle ; pendant la lecture, tout toucher sur une partition arrête tout (son coupé en 30 ms, minuteries annulées, rouge effacé, retour au début) ; de même à la fin de la pièce. Clavier : la zone se focalise, Entrée ou Espace lit depuis le début ou arrête. Une seule lecture à la fois sur la page ; lancer une pièce arrête une lecture grégorienne en cours.
- Notes : événements d'abcjs (`setUpAudio`, puis `setTiming`) : instant, notes qui commencent (hauteur MIDI, durée), éléments SVG à surligner (notes et syllabes de toutes les voix de l'instant), ligne. Reprises déroulées par abcjs ; une note touchée dans une reprise part de sa première occurrence.
- Note touchée : l'événement dont les notes sont les plus proches du doigt (30 px en largeur, 44 px en hauteur, paroles comprises).
- Surlignage en rouge ; la page défile quand la ligne jouée sort de l'écran (sans animation si le visiteur l'a demandé). Suivi (demande de l'utilisateur, 23/12) : dès que le visiteur défile lui-même (molette, doigt, clavier, barre de défilement), la page ne suit plus la lecture et le bouton « Revenir au passage joué » paraît en bas de l'écran ; il ramène au passage joué et rétablit le suivi. Une nouvelle lecture le rétablit aussi ; le bouton disparaît à l'arrêt. Un défilement sans geste du visiteur (celui de la lecture, une mise en page) ne compte pas.
- Son : contexte audio créé ou repris au premier toucher ; volume 0,9 (triplé le 23/12, demande de l'utilisateur), partagé entre les notes qui sonnent ensemble au plus, tenues comprises : la somme reste au-dessous de 1, sans saturation.
- Interface du lecteur (la même que le grégorien) : `play(depuis)`, `stop()`, `isPlaying()`, `setTransposition(n)`, `getTransposition()`, et `setTempo(n)`, `getTempo()`, `setOctave(n)`, `getOctave()` ; pour la page : `LecteurPolyphonique.stop()`, `.isPlaying()`, `.lecteurDe(zone)`.

## Contrôles (`node outils/verifier-polyphonie.js`)

Empreinte d'abcjs, licence et provenance, aucun autre fichier dans `js/abcjs/` ; aucun fichier du site n'appelle le son d'abcjs (`ABCJS.synth`, `CreateSynth`, `SynthController`, `soundFontUrl`…) ; interface du lecteur ; données (variable connue de `js/polyphonie.js`, champs, id unique) ; écriture ABC ci-dessus ; analyse par abcjs sous Node sans avertissement, pièce entière et chaque voix seule ; pages (ordre des scripts, feuille, chaque `data-polyphonie` connu des données chargées). `outils/verifier.js` admet dans `js/abcjs/abcjs-basic-min.js` seul `XMLHttpRequest` et les adresses de son site et de ses banques de sons.
