---
paths:
  - "prieres.html"
  - "css/prieres.css"
  - "js/prieres.js"
  - "js/favoris-recherche.js"
  - "js/textes.js"
  - "js/prieres/**"
  - "outils/verifier-prieres.js"
---

# Règles propres aux Prières

La page `prieres.html` donne les prières du chrétien et du prêtre en latin et en français, en usage en 1962. Ces règles complètent `CLAUDE.md`, qui reste valable. Latin (graphie en i, accents toniques) et français (vouvoiement, « Ainsi soit-il ») : conventions de `.claude/rules/missel.md`.

## État

| Phase | Contenu | État |
|---|---|---|
| 0 | sources et architecture | validée le 21/12 |
| 1 | page, sommaire, contrôles ; Angélus, Regina cæli, Ave Maria | validée le 21/12 |
| 2 | prières usuelles, Veni Creator, Te Deum | validée le 21/12 |
| 3 | litanies, dont celle de saint Michel | publiée le 21/12 |
| 4 | pénitence, communion (4a, publiée le 22/12) ; prières du prêtre : préparation et vêture (4b1, publiée le 22/12), action de grâces (4b2, publiée le 22/12) | publiée |
| 5 | bénédictions : toute chose, eau, cierges, nourriture, maisons, véhicule (5a, publiée le 22/12) ; croix, image, chapelets, scapulaires (5b, publiée le 22/12) | publiée |
| 6 | rosaire (6a, publiée le 22/12) ; examen de conscience (6b, publiée le 22/12) ; relecture d'ensemble (6c, publiée le 22/12 : typographie, renvois, double-clic, hors ligne) | publiée |

Une phase par échange, validée par l'utilisateur. Une prière dont le document ou la relecture manque est sautée, sans entrée vide ni « à venir » sur la page, et notée dans `SUIVI.md`.

## Rubriques du sommaire, dans cet ordre

1. Prières usuelles : signe de croix, Pater, Ave, Gloria Patri, Symbole des Apôtres, actes de foi, d'espérance, de charité et de contrition, Confíteor (celui du pénitent, ouvert en fenêtre depuis la manière de se confesser ; demande de l'utilisateur, 22/12), Angele Dei, Sub tuum, Memorare, Salve Regina, *Crux sacra* (prière de la médaille de saint Benoît, lot 2 de la liste de chants de l'utilisateur, 23/12 : latin et français de Beringer, 1905), prière pour les défunts (De profundis), prière pour le pape (`priere-pour-le-pape`, demande de l'utilisateur, 24/12 : verset, répons, Pater et Ave, oraison *Deus, ómnium fidélium pastor*, de l'Enchiridion de 1952), avant et après le repas, bénédiction de la table.
2. Au fil du jour et de l'année : Angélus, Regina cæli, Veni Creator, Te Deum.
3. Rosaire, en une seule page (demande de l'utilisateur, 22/12 : prière `saint-rosaire`, « Le rosaire », trois parties repliables ; les anciennes adresses `#rosaire-debut`, `#rosaire-mysteres`, `#rosaire-fin` ouvrent leur partie) : début (versets de l'office, Credo, Pater et trois Ave aux intentions), mystères (élément `mysteres` : deux menus, série du jour par défaut d'après l'horloge de l'appareil ; annonce, Pater, dix Ave, Gloria, O Iesu), fin (O María trois fois, Salve Regina, oraison du 7 octobre, saint Michel, Cor Iesu, Fidélium). Énoncés et fruits corrigés d'après le document transmis ; Fatima et fruits classés « usage courant ».
4. Litanies : Saint Nom de Jésus, Sacré-Cœur, Précieux Sang, Sainte Vierge, saint Michel, saint Joseph, tous les Saints.
5. Sacrement de pénitence : examen de conscience (français seul, éléments `intertitre` et `questions`), avant la confession, manière de se confesser, absolution (paroles du prêtre seul), après la confession.
6. Sainte communion : avant la communion et action de grâces de saint Thomas, Ánima Christi, En ego, Adoro te, O salutaris, Tantum ergo (verset et oraison du Saint-Sacrement), dépose du Saint-Sacrement (`depose-du-saint-sacrement`, demande de l'utilisateur, 24/12 ; brouillon D approuvé, `sources/prieres/brouillon-D-depose-pape.md`) : trois parties repliables, « Avant la bénédiction » (renvoi à la prière pour le pape, usage courant en France ; *Tantum ergo*, verset et oraison, communs avec la prière *Tantum ergo* dans `communion.js`), « Bénédiction » (en silence, rubrique), « Après la bénédiction » (louanges en réparation des blasphèmes, usage courant : latin usuel, l'Enchiridion de 1952 ne les donnant qu'en italien, avec le Précieux Sang de 1960 et l'Assomption, décisions de l'utilisateur ; *Adorémus in ætérnum* et psaume 116, texte des Chants). Prières du prêtre : renvoi à ces prières plutôt que copie.
7. Prières du prêtre et du servant : d'abord, pour le servant, « Avant et après le service de la messe » (`priere-du-servant`, demande de l'utilisateur, 22/12 ; brouillon C approuvé, `sources/prieres/brouillon-C-servant.md`) : aucun livre ne donne de prière propre au servant, versets de l'Ordinaire, oraisons latines et françaises rédigées pour le site, avec le pluriel entre parenthèses, *(vel …)* et « (ou …) », pour plusieurs servants (22/12), « dévotion privée », deux parties repliables (« Avant la messe », « Après la messe »), invocation à saint Jean Berchmans. Puis les prières du prêtre (Missel de 1962, sans les prières propres à l'évêque) : préparation à la messe (psaumes de Pie XII, comme dans le Missel), prière selon le jour, saint Ambroise, Vierge, saint Joseph, anges et saints, saint du jour, formule d'intention, vêture ; action de grâces (cantique, psaume 150, oraisons et prières du Missel, avec renvoi aux prières de la communion déjà en ligne ; les indulgences imprimées dans le Missel ne sont pas reproduites). Le latin se relève sur l'image des pages du Missel, qui porte les accents (la couche de texte les a perdus).
8. Bénédictions : toute chose (*ad omnia*), eau (bénédiction seule ; l'aspersion renvoie au Missel), cierges hors de la Purification, toute nourriture, maisons hors du temps pascal, lieu ou maison, véhicule ; puis crucifix, image, chapelet, scapulaires du Mont-Carmel et de saint Michel. Latin du Missel de 1962 (appendice) quand il les donne, sinon du Rituel de 1925, relevé sur l'image. Chacune commence par une rubrique qui dit qui peut la donner (un prêtre ; faculté particulière le cas échéant). Croix et image : forme solennelle du Rituel, que tout prêtre donne en privé. Chapelets (forme complète et forme brève) et scapulaire du Mont-Carmel (forme brève) : bénédictions propres aux Prêcheurs et au Carmel, réservées par le Rituel aux prêtres munis de l’indult apostolique. Scapulaire de saint Michel : document transmis, sans rubrique ajoutée.

Aucune prière hors de cette liste sans l'accord de l'utilisateur. Le Missel n'est pas recopié : on y renvoie par un lien, sauf le Pater, l'Ave, le Salve Regina et le Confíteor, donnés en entier.

## Fichiers

| Fichier | Contenu |
|---|---|
| `prieres.html`, `css/prieres.css`, `js/prieres.js` | page, styles propres, affichage ; `css/missel.css` fournit les composants partagés |
| `js/textes.js` | `Textes` : mise en forme commune au Missel et aux Prières |
| `js/prieres/<rubrique>.js` | une rubrique, dans une variable `PRIERES_…` |
| `js/prieres/prieres.js` | `PRIERES`, la liste des rubriques, et la description du format |
| `outils/verifier-prieres.js` | contrôles, appelés par `outils/verifier.js` |
| `dist/prieres.html` | fichier unique, produit par `node outils/assembler.js` |
| `js/gregorien/prieres.js`, `css/gregorien.css`, `js/exsurge/`, `js/gregorien.js` | partitions grégoriennes des prières demandées, montrées par l'affichage « Partition » ; règles : `.claude/rules/gregorien.md` |

Une nouvelle rubrique : son fichier, sa balise `<script>` dans `prieres.html`, sa ligne dans `prieres.js`.

## Textes

- Chaque prière porte `origine: { la, fr }` : le livre d'où vient chaque texte, ou « rédigé pour le site ». L'origine n'est pas affichée. Les livres et leurs emplacements sont dans `sources/prieres/inventaire.md` (non publié).
- Jamais de latin écrit de mémoire ou retraduit du français, sauf la litanie de saint Michel. Doute : niveau `a_verifier`, point Q01 et suivants dans `A_VERIFIER.md`.
- Français : version traditionnelle du domaine public pour les prières sues par cœur ; sinon traduction rédigée pour le site.
- Le signe de croix, le Pater, le Gloria Patri et le Confíteor (forme des ministres, « et à vous, mon Père ») ont le même latin et le même français que l’Ordinaire de la messe (Missel) ; une correction se fait des deux côtés.
- Manière de se confesser : « Bénissez-moi, mon Père, parce que j’ai péché » est un texte du pénitent, non une rubrique (demande de l’utilisateur, 22/12) ; son latin, sans source imprimée trouvée, est celui donné par l’utilisateur (*Bénedic, mihi pater, quia peccávi*, point Q01 résolu).
- Actes de foi, d’espérance, de charité, de contrition : le français est l’acte récité, non la traduction du latin ; une rubrique le dit. La traduction du latin, rédigée pour le site, est dans le champ `traduction` du texte ; un lien en rubrique « Traduction du latin », comme « Introït du jour » dans l’Ordinaire du Missel, ouvre la fenêtre, qui donne la traduction seule, quel que soit l’affichage (demande de l’utilisateur, 22/12).
- Une ligne latine a sa ligne française (`\n` dans les deux, en même nombre). Jamais de « etc. ».
- Une prière qui en appelle une autre emploie `type: 'renvoi'` : la prière appelée s'ouvre dans une fenêtre.
- Litanies : une série est un élément `type: 'invocations'` (`lignes`, `repons` ; format dans `js/prieres/prieres.js`). La page n'écrit le répons qu'à la première ligne. Le nombre d'invocations de chaque série est fixé dans `verifier-prieres.js`.
- Litanies de la sainte Vierge : verset et oraison selon le temps, comme dans le Rituel. Litanies des Saints : forme complète du Rituel, avec le psaume 69, les versets et les oraisons, sans les demandes ajoutées pour les bénédictions et les calamités.
- Une prière dont le titre latin et le titre français ne diffèrent que par les accents n'affiche que le latin.

## Décisions de l'utilisateur (21/12)

- **Litanies** : le répons (*ora pro nobis*, « priez pour nous ») n'est pas répété après chaque invocation. Il est écrit en entier à la première invocation de chaque série, et une rubrique dit qu'on le répète après chacune.
- **Litanie de saint Michel** : latin rédigé d'après les titres de la litanie française transmise et appuyé sur la liturgie de ses fêtes ; français traduit de ce latin pour le site. Le français transmis n'est pas publié. Brouillon approuvé, sans changement (`sources/prieres/brouillon-A-litanie-saint-michel.md`) ; en ligne avec les autres litanies, sous la mention « dévotion privée ».
- **Scapulaire de saint Michel** : ouverture et fin du document transmis, gardées telles quelles ; pas de mention supplémentaire sur le ministre. Pluriels du document gardés.
- **Rosaire** : le document transmis se modifie librement. Latin et français corrigés. Le Pater, l'Ave et les autres prières s'ouvrent dans une fenêtre. Mystères choisis par des menus déroulants, au nom court (« L’Annonciation » ; cinquième texte d’un mystère), l’annonce gardant l’énoncé entier (demande de l’utilisateur, 24/12) ; choix écrit en entier, sur deux lignes s’il le faut (`.menu-lisible`, `DESIGN.md`). Jours d'avant 2002 : joyeux lundi et jeudi, douloureux mardi et vendredi, glorieux mercredi, samedi et dimanche. Mystères lumineux proposés en option, signalés comme ajoutés en 2002. Ni « temps ordinaire », ni invocations à la Vierge et aux saints, sauf *O María concépta sine peccáto* et son répons, dits trois fois à la conclusion.
- **Examen de conscience** : brouillon approuvé dans son contenu, péchés capitaux à part, accord au masculin, intitulés simples des commandements (« Adorer Dieu seul et l'aimer »), jeûne et abstinence « aux jours prescrits ».
- **Bénédiction de la table** : forme du Rituel romain, sous deux intertitres. « Repas de midi » : versets, *Bénedic*, *Mensæ cæléstis* ; après le repas, *Confiteántur*, *Ágimus*, *Retribúere*, *Benedicámus*, *Fidélium ánimæ*, *Deus det nobis*. « Repas du soir » (demande de l'utilisateur, 22/12 ; Weller, recoupé avec Divinum Officium et le document de Nursie) : *Edent páuperes*, *Ad cœnam vitæ ætérnæ* ; après le repas, *Memóriam fecit* (℣ et ℟ comme dans le Rituel), *Benedíctus Deus in donis suis*, psaume 116 omis, puis la même fin ; rubrique : forme dite quand on ne prend qu'un repas. Les deux formes sont ce qui est propre aux communautés (*Iube, domne*, *Tu autem*, psaumes et versets ajoutés). Les prières courtes « Avant le repas » et « Après le repas » restent. Partition grégorienne (22/12, demande de l'utilisateur) : les pièces de ce texte, d'après le document de Nursie, une par élément, dans l'affichage « Partition » ; texte du site inchangé. Variantes selon les temps (demande de l'utilisateur, 25/12), en sept parties repliables à la fin, pour ne pas décaler les numéros des partitions : Temps de Noël, Épiphanie, Jeudi saint et Vendredi saint, Samedi saint, Octave de Pâques (et psaume 117 jusqu'à l'Ascension), Ascension, Pentecôte ; versets avant et après le repas, psaume du Rituel nommé en rubrique ; Weller, sauf le Samedi saint (forme de la Semaine sainte de 1955 : *Príncipes sacerdótum*, oraison *Concéde*) et *Omnes de Saba* à l'Épiphanie, d'après le document de Nursie ; français rédigé pour le site ; texte seul, sans partition (Q04 à Q06).
- **De profundis** : intitulé « Prière pour les défunts », suivi des versets et de l'oraison *Fidélium, Deus* de l'Enchiridion de 1952. Ancre `de-profundis` inchangée.
- **Psaumes (22/12)** : l'astérisque de la médiante est gardé, en latin comme en français (psaumes du prêtre d'après le Missel, De profundis d'après le bréviaire).
- **Vêture (22/12)** : les gestes du *Ritus servandus* (baisers, manière de revêtir chaque ornement) sont donnés en rubriques avant ou après chaque prière.
- États de 1962 : Lorette sans *Mater Ecclésiæ*, *Regína famíliæ*, *Mater misericórdiæ*, *Mater spei*, *Solácium migrántium* ; saint Joseph sans les invocations de 2021. `verifier-prieres.js` les refuse.

## Interface

- Réglage : latin et français, latin seul, français seul, partition (demande de l'utilisateur, 22/12 ; « Grégorien » jusqu'au 23/12) ; mémorisé (`ad-altare-dei-prieres`), distinct de celui du Missel ; au départ, latin et français. « Partition » : les pièces chantées à la place de leur texte, entre les rubriques, le reste en latin ; une prière sans partition n'a pas cette case (demande de l'utilisateur, 23/12 ; contrôlé) : si c'est le choix gardé, elle s'affiche en latin et français, et le choix reste gardé pour les autres (`.claude/rules/gregorien.md`). Dans la vue d'une prière, chaque élément porte `data-element="<numéro>"`. Élément propre au grégorien (`gregorien: true`, texte ou intertitre ; contrôlé) : `data-gregorien-seul` en plus, masqué hors de l'affichage « Partition » (`css/prieres.css`) et jamais rendu dans une prière appelée ; sert au *Pater noster* de la messe chantée, ajouté sous la prière (22/12).
- Deux vues dans `prieres.html`, choisies par l'ancre de l'adresse (demande de l'utilisateur, 22/12) : sans ancre (ou `#sommaire`, ou l'ancre d'une rubrique), le sommaire, page d'accueil des Prières, rubriques sur deux colonnes dès 768 px, chaque prière avec son titre latin ; avec l'ancre d'une prière, cette prière seule : fil d'Ariane, grand titre, texte, prière précédente et suivante, et sur ordinateur la colonne de gauche (réglages, prières de la rubrique). Le bouton « retour » ramène au sommaire, à sa place. Une prière à une touche depuis le sommaire.
- Recherche et favoris (demande de l'utilisateur, 22/12 ; `js/favoris-recherche.js`, partagé avec les Chants, chargé avant `js/prieres.js`) : champ « Rechercher une prière » en tête du sommaire ; la recherche porte sur le titre latin, le titre français et le nom de la rubrique, sans tenir compte des accents, des majuscules ni de æ/ae, œ/oe, j/i ; résultats (titre, latin, rubrique) à la place du sommaire pendant la frappe, nombre ou « Aucune prière ne correspond à « … ». » annoncé (`role="status"`). Bouton « Ajouter aux favoris » / « ★ Retirer des favoris » sous le titre de chaque prière ; « Vos favoris » en tête du sommaire, dans l'ordre du sommaire, avec « Retirer » ; absent sans favori ; favoris gardés sur l'appareil seulement (`ad-altare-dei-favoris-prieres`, dans un `try/catch`). Contrôlé : une prière connue est trouvée, un mot absent ne trouve rien, chaque prière a son bouton.
- Parties repliables (demande de l'utilisateur, 22/12 : toutes les prières à intertitres ; `Textes.enParties` de `js/textes.js`, partagé avec les Chants) : chaque intertitre ouvre une partie `<details class="partie-texte">`, repliée au départ (demande de l'utilisateur, 22/12 ; les Chants gardent leurs parties ouvertes), jusqu'à l'intertitre suivant, comme les parties du Cérémonial (titre en petites capitales, signe + ou − à droite, filets fins) ; éléments numérotés comme avant (`data-element`, l'intertitre sur la partie) ; une partition repliée se dessine à l'ouverture, le lecteur saute une partie repliée ; tout s'ouvre à l'impression ; l'état n'est pas mémorisé. Intertitre propre au grégorien : partie masquée hors du grégorien si tout son contenu l'est (*Pater noster* chanté), sinon titre masqué et partie ouverte (`partie-gregorienne`). Ancre d'un intertitre (`ancre`, contrôlée, unique) : ancienne adresse d'une page réunie à une autre ; elle ouvre la prière à cette partie, sans refaire la page si elle est déjà affichée.
- Manière de se confesser : après « Bénedic, mihi pater, quia peccávi », réponse du confesseur (demande de l'utilisateur, 22/12) : « Dóminus sit in corde tuo et in lábiis tuis, ut rite confiteáris ómnia peccáta tua. In nómine Patris… Amen. », forme des livrets de confession français choisie par l'utilisateur parmi celles des sources (*digne et competénter*, *rite et competénter*, *vere et humíliter*) ; « usage courant », non prescrite par le Rituel ; français rédigé pour le site.
- Les ancres publiées ne changent plus ; une page réunie à une autre garde ses anciennes adresses (`ancre` d'intertitre).

## Impression (24/12)

Bouton « Imprimer » : prières au choix (`brancherImpression`, `js/prieres.js` ; règles : `.claude/rules/impression.md`). `imprime`, champ facultatif d'une rubrique : son texte sur le papier, quand elle parle des menus de l'écran (rosaire). Prière appelée : en entier la première fois, puis par son début.
