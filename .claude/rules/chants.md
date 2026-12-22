---
paths:
  - "chants.html"
  - "css/chants.css"
  - "js/chants.js"
  - "js/favoris-recherche.js"
  - "js/chants/**"
  - "js/gregorien/chants.js"
  - "outils/verifier-chants.js"
---

# Règles propres aux Chants

La page des Chants (`chants.html`, demande de l'utilisateur, 22/12/2026) réunit les chants de la messe et des offices du peuple, en partition grégorienne avec le latin et le français. Ces règles complètent `CLAUDE.md` et `.claude/rules/gregorien.md` (partitions, lecture audio), qui restent valables.

## Contenu (choix de l'utilisateur, 22/12)

Une page, trois rubriques, dans cet ordre :
1. **Kyriale** : tout le Kyriale du *Liber Usualis* de 1961, aspersion comprise (*Asperges me* et ses deux chants *ad libitum*, *Vidi aquam*), puis les messes I à XVIII, les *Credo* I à VI et les chants *ad libitum*.
2. **Chants grégoriens** : antiennes et chants à la Sainte Vierge, chants au Saint-Sacrement et de la Fête-Dieu, chants de l'Avent, du Carême, du temps pascal, de l'office, prières chantées.
3. **Autres chants** : vide pour le moment ; l'accueil et la rubrique disent « Aucun chant pour le moment. ».

Affichage : latin et français, latin seul, français seul, grégorien, comme les Prières.

## Accueil, recherche et favoris (demande de l'utilisateur, 22/12)

- Accueil (`chants.html`, `#sommaire`) : « Vos favoris » s'il y en a, puis les trois rubriques comme la liste des sections de l'accueil du site : chiffre romain, nom (lien vers la rubrique), `description` de la rubrique (facultative, une phrase), nombre de chants ou « Aucun chant pour le moment. ».
- Rubrique (`#kyriale`, `#chants-gregoriens`, `#autres-chants`, ancres inchangées) : fil « Chants », titre, chants sous leurs intertitres, sur deux colonnes dès 768 px ; le retour depuis un chant ramène à sa place.
- Recherche : champ « Rechercher un chant » au-dessus de l'accueil et de chaque rubrique, dans tous les chants ; titre latin, titre français, usage et intertitre (`groupe`), sans tenir compte des accents, des majuscules ni de æ/ae, œ/oe, j/i ; résultats (titre, rubrique, latin, usage) à la place de la liste pendant la frappe, nombre ou « Aucun chant ne correspond à « … ». » annoncé (`role="status"`). Rien n'est envoyé.
- Parties repliables (demande de l'utilisateur, 22/12) : chaque intertitre d'un chant (Kyrie, Gloria…, Ton solennel, Ton simple) ouvre une partie repliable, ouverte au départ (celles des Prières sont repliées), comme dans les Prières (`Textes.enParties`, `js/textes.js` ; règles dans `prieres.md`) ; hors du grégorien, la partie « Ton solennel » perd son titre et reste ouverte (son texte se lit partout), la partie « Ton simple », toute grégorienne, est masquée ; contrôlé (une partie par intertitre).
- Favoris : bouton « Ajouter aux favoris » / « ★ Retirer des favoris » sous l'usage de chaque chant, au-dessus du lecteur des partitions ; liste dans l'ordre du sommaire ; sur l'appareil seulement (`ad-altare-dei-favoris-chants`, dans un `try/catch`). Code commun aux Prières : `js/favoris-recherche.js`, chargé avant `js/chants.js`.

## Avancement

| Phase | Contenu | État |
|---|---|---|
| 1 | page, moteur, sommaire, navigation, règles, contrôles ; aspersion (*Asperges me* mode VII, *ad libitum* I mode VII et II mode IV : les trois, choix de l'utilisateur ; *Vidi aquam*, seule mélodie) ; messe I (*Lux et órigo*) | livrée le 22/12 |
| 2 | messes II à IX (une seule mélodie par pièce dans le livre) ; *Ite* IIa et IIb aux messes II et III, *Benedicámus Dómino* là où le livre le note (II, III, IV, VIII, IX), fin de la messe III répétée de la II (choix de l'utilisateur, 22/12) | livrée le 22/12 |
| 3 | messes X à XVIII ; Kyrie XVII en deux mélodies (la seconde après « Ou : ») et *Benedicámus* de la messe XVIII en deux mélodies (celui de la messe II, puis l'*ad libitum* imprimé à la XVIII), choix de l'utilisateur (22/12) ; renvois du livre écrits en entier (X : fin de la IX ; XVI à XVIII : *Ite* de la XV) ; messes XVI et XVII sans nom dans le livre : titre latin « Missa XVI », « Missa XVII » ; « autre chant » *ad libitum* que le livre signale aux messes XI et XVII : rubrique et lien ajoutés en phase 5 | livrée le 22/12 |
| 4 | *Credo* I à VI (une seule mélodie chacun) : groupe « Credo » ; intonation, *Patrem*… *de cælis*, rubrique de la génuflexion, *Et incarnátus est*, fin ; seconde intonation des *Credo* V et VI (*vel*) après « Ou : » ; usage d'après le livre (I : « Ton authentique » ; II à VI : « Là où c'est la coutume ») | livrée le 22/12 |
| 5 | chants *ad libitum*, tous (choix de l'utilisateur, 22/12), une page par pièce, groupe « Chants ad libitum » : Kyrie I à XI, Gloria I à IV (IV : chant ambrosien), Sanctus I à III, Agnus Dei I et II (une seule mélodie chacun) ; en tête de chacun, l'avis du livre (chants d'une messe pris avec ceux d'une autre, sauf aux messes fériales ; *ad libitum* pour une plus grande solennité) ; renvois « Autre chant, au choix » sous le Kyrie des messes XI (Kyrie X) et XVII (Kyrie XI) | livrée le 22/12 |
| 5 bis | Messe royale de Henry Du Mont (demande de l'utilisateur, 22/12) : groupe « Messe royale » du Kyriale, après les chants *ad libitum* (choix de l'utilisateur), ancre `messe-royale` ; toutes les pièces : Kyrie, Gloria, Credo (rubrique de la génuflexion comme aux Credo I à VI), Sanctus et Benedictus, Agnus Dei, *Ite, missa est* ; absente du *Liber Usualis* de 1961 : GregoBase, série de Joanna M. Kaczor, sans livre vérifié (choix de l'utilisateur, exception `GREGOBASE_ACCORDES`, G06) ; une rubrique d'usage courant le dit en tête ; pièces lues séparément | livrée le 22/12 |
| 6 | antiennes à la Sainte Vierge (groupe « Antiennes à la Sainte Vierge » de la rubrique Chants grégoriens) : *Alma Redemptóris Mater*, *Ave Regína cælórum*, *Regína cæli*, *Salve Regína*, chacune en ses deux mélodies du *Liber Usualis* de 1961, ton solennel puis ton simple sous deux intertitres (choix de l'utilisateur, 22/12), lues séparément ; intertitres des tons et texte du second ton affichés seulement en grégorien (demande de l'utilisateur, 22/12 : ailleurs, le texte se lit une fois) ; une rubrique commune (antienne qui conclut l'office après Complies, d'après le livre) ; `usage` : le temps que le livre indique ; texte latin du livre en un élément de quatre lignes ; français des Prières pour *Salve* et *Regína cæli* (Beringer, 1905), rédigé pour le site pour *Alma* et *Ave Regína* ; ni verset ni oraison (aucune oraison chantée) | livrée le 22/12 |
| 7 | chants au Saint-Sacrement (choix de l'utilisateur, 22/12 : douze pièces, une mélodie chacune) : groupe « Chants au Saint-Sacrement » (*O salutáris* mode VIII, *Adóro te*, *Ave verum*, *O sacrum convívium* version romaine, *Panis angélicus* du *Liber Usualis*, *Ecce panis*, *Tantum ergo* ton de la Fête-Dieu, *Adorémus in ætérnum* avec le psaume 116) et groupe « Hymnes et séquence de la Fête-Dieu » (*Pange lingua* ton romain, *Sacris solémniis* mode IV, *Verbum supérnum*, *Lauda Sion*) ; *Liber Usualis* de 1961, sauf *O salutáris* et *Ecce panis* (*Chants of the Church*, 1956) ; une strophe par élément, *Amen* au dernier vers ; strophes communes écrites une fois (*O salutáris* dans le *Verbum supérnum*…) ; français des Prières pour *O salutáris*, *Tantum ergo* et *Adóro te*, rédigé pour le site pour les autres ; reprise de l'antienne *Adorémus* écrite en entier (`reprise: true`) ; *Amen. Allelúia.* du *Lauda Sion* : à la messe seulement (rubrique) | livrée le 22/12 |
| 8 | liste de l'utilisateur (22/12 : « ne limite pas tes sources » ; mélodie la plus répandue ; pièce de la seule messe retirée), une mélodie par chant, *Liber Usualis* de 1961 sauf mention : groupe « Chants à la Sainte Vierge » (*Ave, maris stella* mode I, *Invioláta*, *María, Mater grátiæ*, *Salve, Mater misericórdiæ* des *Cantus Mariales* de 1906, *Gaude, Dei Génitrix* des *Cantus selecti* de 1957, *Stabat Mater* séquence mode II), *O panis dulcíssime* (*Cantus selecti*, version entière) ajouté aux chants au Saint-Sacrement, groupes « Avent » (*Roráte* : refrain et quatre versets notés, éléments 1 à 5 du même chant GregoBase, trouvés grâce au PDF que l'utilisateur a donné, *Parish Book of Chant*, 2012, qui n'est pas la source ; *Veni, veni, Emmánuel*, GregoBase sans livre, G07), « Carême et Passion » (*Atténde*, *Ubi cáritas*, *Vexílla Regis*, *O vos omnes* répons des Ténèbres), « Temps pascal et Pentecôte » (*Víctimæ pascháli*, *Veni, Creátor*, *Confírma hoc* de la confirmation), « Office divin » (*Magníficat* ton VIII G : deux versets notés comme dans la source, les autres en texte ; *Lucis Creátor* ; *Iam sol recédit* ; *Iesu, decus angélicum* du *Liber antiphonarius* de 1960), « Prières chantées » (*Sancte Míchael* de Léon XIII, *Cantus varii* de 1902 ; *Da pacem*) ; refrains repris en entier après chaque strophe (`reprise: true`) ; retirés : *Puer natus est* (introït seul), *Quid mihi et tibi* (seule transcription d'une édition moderne, absente des livres romains de 1962) ; *Ecce panis* et *O sacrum convívium* déjà en ligne | à valider |

## Fichiers

| Fichier | Contenu |
|---|---|
| `chants.html` | page : en-tête commun, réglages, recherche, favoris, sommaire, vue d'un chant ; charge `js/donnees-missel/ordinaire.js` avant les données |
| `css/chants.css` | mise en page propre (celle des Prières, avec ses propres classes) ; à charger après `css/missel.css` |
| `js/chants.js` | moteur (modèle : `js/prieres.js`) : sommaire, vue d'un chant (`<article data-chant="<ancre>">`, éléments marqués `data-element`), réglages (`ad-altare-dei-chants`, dans un `try/catch`) |
| `js/chants/kyriale.js`, `gregoriens.js`, `autres.js` | une rubrique par fichier (`CHANTS_KYRIALE`, `CHANTS_GREGORIENS`, `CHANTS_AUTRES`) |
| `js/chants/chants.js` | `CHANTS`, liste des rubriques ; format décrit en tête ; reprend le latin et le français de l'Ordinaire du Missel |
| `js/gregorien/chants.js` | partitions (`GREGORIEN_CHANTS`), règles dans `gregorien.md` |
| `outils/verifier-chants.js` | contrôles, appelés par `outils/verifier.js` |
| `dist/chants.html` | fichier unique pour le téléphone, produit par `node outils/assembler.js` |

## Données

- Un chant : `id` (ancre, ne change plus), `groupe` (intertitre du sommaire : « Aspersion », « Messes »…), `la`, `fr`, `usage` (temps ou jours où il se chante, d'après le *Liber Usualis* de 1961, affiché sous le titre), `elements`.
- Ancres : `asperges-me`, `asperges-me-ad-libitum-1`, `-2`, `vidi-aquam`, `messe-1` à `messe-18`, `credo-1` à `credo-6`, `kyrie-ad-libitum-1` à `-11`, `gloria-ad-libitum-1` à `-4`, `sanctus-ad-libitum-1` à `-3`, `agnus-ad-libitum-1`, `-2`, `messe-royale` ; Chants grégoriens : `alma-redemptoris-mater`, `ave-regina-caelorum`, `regina-caeli`, `salve-regina`, `o-salutaris`, `adoro-te`, `ave-verum`, `o-sacrum-convivium`, `panis-angelicus`, `ecce-panis`, `tantum-ergo`, `adoremus-in-aeternum`, `pange-lingua`, `sacris-solemniis`, `verbum-supernum`, `lauda-sion`, `ave-maris-stella`, `inviolata`, `maria-mater-gratiae`, `salve-mater-misericordiae`, `gaude-dei-genitrix`, `stabat-mater`, `o-panis-dulcissime`, `rorate-caeli`, `veni-veni-emmanuel`, `attende-domine`, `ubi-caritas`, `vexilla-regis`, `o-vos-omnes`, `victimae-paschali`, `veni-creator`, `confirma-hoc`, `magnificat`, `lucis-creator`, `iam-sol-recedit`, `iesu-decus-angelicum`, `sancte-michael`, `da-pacem`. Une pièce sans nom dans le livre a pour titre latin son nom de pièce (« Glória ad líbitum I »).
- Textes chantés jamais recopiés : `missel: [id…]` nomme des éléments de l'Ordinaire du Missel (`js/donnees-missel/ordinaire.js`) ; `js/chants/chants.js` en reprend le latin et le français, un élément par ligne, sans les croix (+), qui marquent le signe de croix du prêtre et ne sont pas imprimées dans un livre de chant ; le signe ℣ ou ℟ d'un élément seul est repris. Un texte absent du Missel s'écrit dans l'élément (`la`, `fr`), selon les règles de traduction de `CLAUDE.md`.
- Messe : intertitres (Kyrie, Gloria, Sanctus et Benedictus, Agnus Dei, Ite, missa est), Kyrie en neuf invocations (le livre note les reprises « ij. », « iij. »), puis les autres pièces ; *Ite, missa est* et *Deo grátias* en deux éléments (℣ et ℟), chacun avec sa rubrique d'usage. Deux mélodies de l'*Ite* (messes II et III) : la seconde après la rubrique « Ou, plus habituellement : », comme dans le livre. *Benedicámus Dómino* (éléments de l'Ordinaire `benedicamus-domino`, `deo-gratias-benedicamus`) après la rubrique « Quand une procession suit la messe, on chante à la place : », seulement aux messes où le livre le note. Un renvoi du livre (« comme à la fin de la messe précédente ») est écrit en entier, partitions comprises. `usage` : la catégorie de fêtes du titre courant du livre (« Fêtes de Ire classe »), sans son numéro d'ordre.
- Rubriques rédigées pour le site, d'après les rubriques de 1962 et celles du *Liber Usualis* de 1961 ; un désaccord entre les deux est un point G. L'oraison de l'aspersion (*Exáudi nos*) et ses versets restent en texte (aucune oraison chantée).
- Reprise d'une antienne (`reprise: true`, texte ; contrôlé) : écrite en entier, comme tout texte ; la partition n'en note que le début, comme le livre (*Adorémus.*), et le contrôle l'accepte.
- Élément propre au grégorien : `gregorien: true` (texte ou intertitre ; contrôlé) ; `js/chants.js` lui ajoute `data-gregorien-seul`, que `css/chants.css` masque hors de l'affichage « Grégorien ». Sert aux deux tons d'une antienne : le premier texte reste visible partout, les intertitres et le texte du second ton n'apparaissent qu'avec les partitions.
- Partitions : une par fichier GregoBase ; les messes se lisent pièce par pièce (`lecture: 'separee'` : Kyrie, Gloria, Sanctus, Agnus sont des chants distincts), l'aspersion d'un seul tenant (antienne, psaume, *Glória Patri*).

## Contrôles (`node outils/verifier-chants.js`)

Fichiers de `js/chants/` tous chargés, après l'Ordinaire ; `gregorien` vaut `true` s'il est présent ; rubriques dans `CHANTS` ; ancres valables et uniques ; accueil (une entrée par rubrique) et liste de chaque rubrique conformes, phrase des rubriques vides ; recherche (chant connu trouvé, mot absent signalé) ; bouton des favoris sur chaque chant ; chaque ancre affiche son chant seul, éléments numérotés dans l'ordre ; champs et valeurs ; éléments du Missel existants et pourvus d'un texte ; latin et français de même nombre de lignes ; liens internes existants ; `a_verifier` avec un point G ouvert.
