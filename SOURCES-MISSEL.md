# Sources du Missel

Ce fichier dit d'où vient chaque texte du Missel (`missel.html`) et ce qui a été changé. Les tableaux servent aussi aux contrôles : `outils/collationner-missel.js` lit le tableau des corrections du latin, `outils/verifier-missel.js` lit celui des révisions et la liste des textes rédigés. Garder leur forme.

État : phases 1 à 5 livrées (Ordinaire complet, aspersion, prières léonines, 17 préfaces ; collationnement complet du latin et du français ; section activée).

## 1. Fichier source

- Fichier : `sources/ordinaire-messe-source.txt` (536 lignes), reproduit au caractère près depuis le message de l'utilisateur du 17/12/2026. Il n'est pas publié (`sources/` est dans `.gitignore`). Les numéros de ligne ci-dessous renvoient à lui.
- Contenu : l'Ordinaire de la messe en latin, avec une traduction française.
- Origine indiquée par l'utilisateur (20/12/2026) : le latin est le texte de l'Ordinaire ; **la traduction française est de l'utilisateur**.
- Droits : le latin est libre ; la traduction, œuvre de l'utilisateur, est publiée sur le site avec sa permission, révisée selon les critères de `.claude/rules/missel.md`. Mention sur la page : « Traduction française révisée pour le site. »

## 2. Inventaire

### Présent dans la source

Prières au bas de l'autel (psaume 42, les deux Confiteor, versets, *Aufer a nobis*, *Orámus te*), Kyrie, Gloria, *Munda cor*, dialogue de l'évangile, Credo, tout l'offertoire (encensement compris), dialogue de la préface, préface commune, Sanctus, Canon entier, du Pater à la communion des fidèles, ablutions, *Ite, missa est*, *Pláceat*, bénédiction, dernier évangile.

Emplacements du propre : introït, collecte, épître, graduel, alléluia, trait, évangile, offertoire, secrète, communion, postcommunion.

### Absent de la source, à rédiger

| Texte | Prévu par le prompt | Phase |
|---|---|---|
| Aspersion : *Aspérges me* avec le *Miserére*, *Vidi aquam* avec le psaume 117, versets, oraison *Exáudi nos* | oui | 4 |
| Prières léonines | oui | 4 |
| Préfaces de 1962 autres que la commune ; préfaces propres à la France | oui | 4 |
| *Benedicámus Dómino*, *Requiéscant in pace* | oui | 3 |
| *Orémus* avant la postcommunion | non, constaté à l'inventaire | 3 |
| *Amen* dit en secret par le prêtre après *Sed líbera nos a malo* | non, constaté | 3 |
| Bénédiction de l'encens *Ab illo benedicáris* (introït et évangile) | non, constaté | 1 |
| Messe solennelle : *Iube, domne, benedícere* du diacre et bénédiction *Dóminus sit in corde tuo* | non, constaté | 1 |
| Messe solennelle : *Pax tecum* et sa réponse | non, constaté | 3 |
| Messe des défunts : *dona eis réquiem* à l'Agnus Dei | non, constaté | 3 |
| Octave de Pâques : *Ite, missa est* avec le double *allelúia* | non, constaté | 3 |

### Anomalies de la source

| Ligne | Anomalie | Traitement |
|---|---|---|
| 138, 147, 171 | ligne réduite à un point | séparateur, ignoré |
| 49-50 | *Misereátur tui* marqué ℣ et *Amen* marqué ℟ | le premier est dit par le servant, le second par le prêtre : champ `qui` corrigé, texte inchangé |
| 469 | *Dómine, non sum dignus* de la communion des fidèles marqué ℟ | dit par le prêtre : champ `qui`, texte inchangé ; la note dit l’usage courant (les fidèles avec le prêtre) |
| 126, 181 | Gloria et Credo en un seul bloc | découpés en versets, texte inchangé |
| 181, 183 | « (Ici on fléchit le genou) », « (Hic genuflectitur) » | deviennent une rubrique |
| 185, 195 | « Offertoire » écrit deux fois comme titre | une partie pour l'antienne, une pour chaque prière |
| 292, 330, 353 | mots absents du Canon : *sancta*, *item*, *tui* | ajoutés d’après le Missel de 1962, points M01 à M03 |
| 308 | français : « Barthélémy » | « Barthélemy » |
| 369 | français : « Ànous aussi » | « À nous aussi » |
| 486-494 | « POSTCOMMUNION » écrit deux fois | le second titre est le renvoi |
| tout le texte | intitulés éditoriaux (« Prière d'abord pour l'Église »…) | remplacés par les noms du § 6 |

## 3. Conventions de transcription

- Latin selon la source, avec quatre corrections permises : accent tonique manquant, graphie en i, *æ* au lieu de *oe*, coquille évidente (dont l'espace devant une virgule). Les mots, la ponctuation et les majuscules suivent le Missel de 1962 numérisé (partie 5).
- Accents toniques : tout mot de trois syllabes ou plus porte le sien, **même sur une capitale initiale** (*Ómnia*, *Ángeli*, *Ídeo*), que les missels imprimés laissent souvent sans accent. *Æ* et *æ* accentués s'écrivent *Ǽ* et *ǽ*.
- Les accents que la source met sur des mots de deux syllabes (*Páuli*, *Páulo*, *Thómæ*, *láudem*, *Láudans*, *póstquam*, *crédunt*) sont justes mais superflus : ils sont gardés.
- Graphie en i partout : *Iesu*, *huius*, *eius*, *maiestátis*.
- Signe de croix : `+` dans les données, comme dans la source ; la page l'affiche avec `.signe-croix`. La police du site n'a ni ✠ ni ✛.
- Croix à l'intérieur d'un mot : `bene+díctam`, `vobís+cum`, sans espace.
- Espaces ordinaires dans les données devant `; : ! ?` ; la page affiche des espaces fines insécables.
- Les rubriques françaises sont **rédigées pour le site**, d'après les rubriques du Missel de 1962 et le Code des rubriques de 1960. La source n'en contient pas.

## 4. Corrections typographiques du latin

Contrôlées une à une : chaque forme de la colonne « Source » se trouve bien à la ligne indiquée. Au total : 39 corrections, 44 occurrences, puis celles du Missel de 1962 (second tableau).

| N° | Ligne | Source | Correction | Raison |
|---|---|---|---|---|
| L01 | 43, 57 | Ideo | Ídeo | accent manquant (capitale) |
| L02 | 49 | omnipotens | omnípotens | accent manquant |
| L03 | 65 | Dominus | Dóminus | accent manquant |
| L04 | 126 | voluntatis | voluntátis | accent manquant |
| L05 | 157, 430, 435 | Domine | Dómine | accent manquant |
| L06 | 181 | Virgine | Vírgine | accent manquant |
| L07 | 181 | etiam | étiam | accent manquant |
| L08 | 181 | Pilato | Piláto | accent manquant |
| L09 | 181 | Scripturas | Scriptúras | accent manquant |
| L10 | 181 | coelum | cælum | æ au lieu de oe |
| L11 | 181 | Filio | Fílio | accent manquant |
| L12 | 181 | catholicam | cathólicam | accent manquant |
| L13 | 202 | hujus | huius | graphie en i |
| L14 | 202 | ejus | eius | graphie en i |
| L15 | 207 | majestátis | maiestátis | graphie en i |
| L16 | 230 | oratio | orátio | accent manquant |
| L17 | 230 | elevatio | elevátio | accent manquant |
| L18 | 230 | mearum | meárum | accent manquant |
| L19 | 230 | sacrificium | sacrifícium | accent manquant |
| L20 | 280, 353 | Angeli | Ángeli | accent manquant (capitale) |
| L21 | 280 | dicentes | dicéntes | accent manquant |
| L22 | 296 | N. , | N., | espace avant la virgule |
| L23 | 301 | tuarum | tuárum | accent manquant |
| L24 | 306 | Chrisógoni | Chrysógoni | coquille |
| L25 | 306 | auxilio | auxílio | accent manquant |
| L26 | 330 | Simili | Símili | accent manquant |
| L27 | 334 | FIDEI | FÍDEI | accent manquant |
| L28 | 348 | Abrahæ | Ábrahæ | accent manquant (capitale) |
| L29 | 353 | Supplices | Súpplices | accent manquant |
| L30 | 353 | quoquot | quotquot | coquille |
| L31 | 362 | indúlgeas , | indúlgeas, | espace avant la virgule |
| L32 | 367 | Agatha | Ágatha | accent manquant (capitale) |
| L33 | 380, 406 | omnia | ómnia | accent manquant |
| L34 | 392 | quotidianum | quotidiánum | accent manquant |
| L35 | 435 | Spiritu | Spíritu | accent manquant |
| L36 | 473 | æternam | ætérnam | accent manquant |
| L37 | 506 | Trinitas | Trínitas | accent manquant |
| L38 | 528 | Omnia | Ómnia | accent manquant (capitale) |
| L39 | 530 | propria | própria | accent manquant |

### Corrections d'après le Missel de 1962 (20 décembre 2026)

Accord de l'utilisateur du 20/12/2026 (points M01 à M05 et M07). Chaque passage a été lu sur l'image du Missel numérisé (`sources/missel-1962.pdf`). La colonne « Raison » donne le point d'`A_VERIFIER.md`. Au total : 109 corrections.

| N° | Ligne | Source | Correction | Raison |
|---|---|---|---|---|
| L40 | 12 | hómine iníquo et | hómine iníquo, et | M07 |
| L41 | 41 | et vobis fratres | et vobis, fratres | M07 |
| L42 | 42, 56 | Mea culpa, | mea culpa, | M07 |
| L43 | 63 | Deus, et dimíssis | Deus, et, dimíssis | M07 |
| L44 | 65 | absolutiónem et | absolutiónem, et | M07 |
| L45 | 153 | cor meum ac | cor meum, ac | M07 |
| L46 | 157 | corde meo et | corde meo, et | M07 |
| L47 | 175 | evangélica dicta, deleántur | evangélica dicta deleántur | M07 |
| L48 | 181 | visibílium ómnium et | visibílium ómnium, et | M07 |
| L49 | 181 | nos hómines et | nos hómines, et | M07 |
| L50 | 181 | et homo | Et homo | M07 |
| L51 | 181 | nobis ; sub | nobis : sub | M07 |
| L52 | 181 | iudicáre vivos et | iudicáre vivos, et | M07 |
| L53 | 181 | Sanctum, Dóminum et | Sanctum, Dóminum, et | M07 |
| L54 | 181 | ex Patre Filióque | ex Patre, Filióque | M07 |
| L55 | 181 | simul adorátur et | simul adorátur, et | M07 |
| L56 | 181 | Et unam, sanctam, cathólicam | Et unam sanctam cathólicam | M07 |
| L57 | 181 | et Apostólicam Ecclésiam. | et apostólicam Ecclésiam. | M07 |
| L58 | 292, 402 | Iesum Christum, Fílium | Iesum Christum Fílium | M07 |
| L59 | 197 | sancte Pater omnípotens | sancte Pater, omnípotens | M07 |
| L60 | 197 | meo vivo et | meo vivo, et | M07 |
| L61 | 197 | innumerabílibus peccátis et | innumerabílibus peccátis, et | M07 |
| L62 | 197 | et offensiónibus et | et offensiónibus, et | M07 |
| L63 | 197 | et negligéntiis meis, | et neglegéntiis meis, | M05, M07 |
| L64 | 197 | ut mihi et | ut mihi, et | M07 |
| L65 | 202 | Iesus Christus, Fílius | Iesus Christus Fílius | M07 |
| L66 | 202 | Fílius tuus, Dóminus | Fílius tuus Dóminus | M07 |
| L67 | 202 | Dóminus noster, qui tecum | Dóminus noster : Qui tecum | M07 |
| L68 | 207 | Offérimus tibi Dómine, | Offérimus tibi, Dómine, | M07 |
| L69 | 207 | pro nostra et | pro nostra, et | M07 |
| L70 | 217 | Veni sanctificátor | Veni, sanctificátor | M07 |
| L71 | 217 | hoc sacrifícium tuo | hoc sacrifícium, tuo | M07 |
| L72 | 226 | Incénsum istud, a | Incénsum istud a | M07 |
| L73 | 226 | te, Dómine, et | te, Dómine : et | M07 |
| L74 | 230 | sicut incénsum in | sicut incénsum, in | M07 |
| L75 | 239 | tuum, Dómine. Ut | tuum, Dómine : Ut | M07 |
| L76 | 239 | vocem laudis : et | vocem laudis, et | M07 |
| L77 | 239 | domus tuæ : et | domus tuæ, et | M07 |
| L78 | 239 | ánimam meam : et | ánimam meam, et | M07 |
| L79 | 239 | vitam meam. In | vitam meam : In | M07 |
| L80 | 246 | Iesu Christi, Dómini | Iesu Christi Dómini | M07 |
| L81 | 246 | Dómini nostri, et | Dómini nostri : et | M07 |
| L82 | 246 | ómnium sanctórum : | ómnium Sanctórum : | M07 |
| L83 | 251 | Oráte fratres, ut | Oráte, fratres : ut | M07 |
| L84 | 252 | ad láudem et | ad láudem, et | M07 |
| L85 | 279 | tibi semper et | tibi semper, et | M07 |
| L86 | 280 | Potestátes. Cæli cælorúmque | Potestátes. Cæli, cælorúmque | M07 |
| L87 | 280 | cælorúmque Virtútes ac | cælorúmque Virtútes, ac | M07 |
| L88 | 280 | beáta Séraphim sócia | beáta Séraphim, sócia | M07 |
| L89 | 280 | nostras voces ut | nostras voces, ut | M07 |
| L90 | 286 | Sanctus, Sanctus, Dóminus | Sanctus, Sanctus Dóminus | M07 |
| L91 | 292 | Fílium tuum, Dóminum | Fílium tuum Dóminum | M07 |
| L92 | 292 | súpplices rogámus ac | súpplices rogámus, ac | M07 |
| L93 | 292 | sacrifícia | sancta sacrifícia | M01 |
| L94 | 292 | sacrifícia illibáta. | sacrifícia illibáta, | M07 |
| L95 | 296 | In primis quæ | in primis, quæ | M07 |
| L96 | 296 | cathólica ; quam | cathólica : quam | M07 |
| L97 | 296 | nostro N., et | nostro N. et | M07 |
| L98 | 296 | atque cathólicæ et | atque cathólicæ, et | M07 |
| L99 | 301 | Dómine, famulórum famularúmque | Dómine, famulórum, famularúmque | M07 |
| L100 | 301 | cógnita est et | cógnita est, et | M07 |
| L101 | 301 | pro se suísque | pro se, suísque | M07 |
| L102 | 301 | spe salútis et | spe salútis, et | M07 |
| L103 | 306 | Maríæ, Genitrícis Dei | Maríæ, Genetrícis Dei | M04 |
| L104 | 306 | Sed et | sed et | M07 |
| L105 | 306 | beáti Ioseph, eiúsdem | beáti Ioseph eiúsdem | M07 |
| L106 | 306 | Matthǽi, Simónis, et | Matthǽi, Simónis et | M07 |
| L107 | 306 | quorum méritis precibúsque | quorum méritis, precibúsque | M07 |
| L108 | 311, 367 | Per Christum, Dóminum | Per Christum Dóminum | M07 |
| L109 | 321 | Qui prídie quam | Qui prídie, quam | M07 |
| L110 | 321 | in sanctas ac | in sanctas, ac | M07 |
| L111 | 325 | CORPUS MEUM | CORPUS MEUM. | M07 |
| L112 | 330 | præclárum cálicem in | præclárum Cálicem in | M07 |
| L113 | 330 | tibi | item tibi | M02 |
| L114 | 343 | Fílii tui, Dómini | Fílii tui Dómini | M07 |
| L115 | 343 | Dómini nostri, tam | Dómini nostri tam | M07 |
| L116 | 343 | tuis donis ac | tuis donis, ac | M07 |
| L117 | 343 | ac datis hóstiam | ac datis, hóstiam | M07 |
| L118 | 353 | omnípotens Deus, iube | omnípotens Deus : iube | M07 |
| L119 | 353 | Fílii Cor+pus, | Fílii tui Cor+pus, | M03 |
| L120 | 362 | ut indúlgeas, deprecámur. | ut indúlgeas deprecámur. | M07 |
| L121 | 367 | partem áliquam et | partem áliquam, et | M07 |
| L122 | 367 | Cæcília, Anastásia, et | Cæcília, Anastásia et | M07 |
| L123 | 372 | viví+ficas, bene+dícis et | viví+ficas, bene+dícis, et | M07 |
| L124 | 376 | omnipoténti in | omnipoténti, in | M07 |
| L125 | 376 | Sancti omnis | Sancti, omnis | M07 |
| L126 | 388 | Orémus. Præcéptis | Orémus : Præcéptis | M07 |
| L127 | 388 | audémus dícere. | audémus dícere : | M07 |
| L128 | 392 | sanctificétur nomen | Sanctificétur nomen | M07 |
| L129 | 392 | tuum ; advéniat regnum | tuum : Advéniat regnum | M07 |
| L130 | 392 | tuum ; fiat volúntas | tuum : Fiat volúntas | M07 |
| L131 | 392 | hódie ; et dimítte | hódie : Et dimítte | M07 |
| L132 | 392 | debitóribus nostris ; et ne | debitóribus nostris. Et ne | M07 |
| L133 | 398 | nos, quǽsumus Dómine, | nos, quǽsumus, Dómine, | M07 |
| L134 | 398 | prætéritis, præséntibus et | prætéritis, præséntibus, et | M07 |
| L135 | 398 | futúris : et | futúris ; et | M07 |
| L136 | 398 | intercedénte beáta et | intercedénte beáta, et | M07 |
| L137 | 398 | Dei Genitríce María, | Dei Genetríce María, | M04 |
| L138 | 398 | atque Andréa, et | atque Andréa et | M07 |
| L139 | 398 | ut, ope | ut ope | M07 |
| L140 | 398 | semper líberi et | semper líberi, et | M07 |
| L141 | 402 | Fílium tuum, qui tecum | Fílium tuum. Qui tecum | M07 |
| L142 | 416 | Hæc commíxtio et | Hæc commíxtio, et | M07 |
| L143 | 430 | tuæ ; eámque | tuæ : eámque | M07 |
| L144 | 435 | iniquitátibus meis et | iniquitátibus meis, et | M07 |
| L145 | 506 | et præsta ; ut | et præsta, ut | M07 |
| L146 | 506 | ut sacrifícium, quod | ut sacrifícium quod | M07 |
| L147 | 506 | sit acceptábile, mihíque | sit acceptábile ; mihíque | M07 |
| L148 | 506 | et ómnibus, pro | et ómnibus pro | M07 |

### Croix placées comme dans le Missel de 1962 (22 décembre 2026)

Décision de l'utilisateur du 22/12/2026 (M16) : les croix suivent le Missel. Dans *Ab illo bene+dicáris* (`ab-illo-introit`, `ab-illo-evangile`, textes rédigés pour le site), la croix passe au milieu du mot ; en français, avant « béni ».

| N° | Ligne | Source | Correction | Raison |
|---|---|---|---|---|
| L149 | 520 | Inítium + sancti | + Inítium sancti | M16 |

## 5. Accord avec le Missel de 1962

Le latin de l'Ordinaire et des préfaces a été relu le 20/12/2026 sur le Missel de 1962 numérisé : mots, ponctuation et majuscules suivent désormais ce Missel. Corrections de la source : partie 4. Les textes rédigés pour le site ont été corrigés de la même façon :

| Élément | Correction |
|---|---|
| `exaudi-nos` et début commun des préfaces | *Dómine, sancte Pater, omnípotens ætérne Deus* ; en français, « Seigneur, Père saint, Dieu tout-puissant et éternel » |
| `ite-missa-est-pascal` | *Ite, Missa est* |
| début et fins communes des préfaces | *semper, et ubíque* ; *Cæli, cælorúmque Virtútes, ac beáta Séraphim, sócia* ; *nostras voces, ut admítti* |
| `preface-nativite` | *Quia, per incarnáti Verbi mystérium, nova… ut dum visibíliter* |
| `preface-careme` | *largíris, et prǽmia* |
| `preface-sacre-coeur` | *in cruce* ; *voluísti, ut* ; *grátiæ, et quod* ; *réquies et* |
| `preface-christ-roi` | *Fílium tuum Dóminum* ; *ut, seípsum in ara crucis, hóstiam* ; *Maiestáti : regnum* |
| `preface-pentecote` | *profúsis gáudiis, totus* |
| `preface-trinite` | *Fílio tuo, et Spíritu Sancto, unus* |
| `preface-apotres` | *pastor ætérne* ; *Apóstolos tuos, contínua protectióne custódias : Ut* |
| `preface-defunts` | *condítio* (M15) ; *tóllitur, et dissolúta* |

Ce qui diffère encore du Missel, par choix :
- les accents : le site accentue les capitales (*Ángeli*) et garde ceux de la source sur quelques mots de deux syllabes (*Páulo*, *láudem*), que le Missel n'imprime pas (partie 3) ;
- les signes de croix : le Missel n'en imprime pas là où une rubrique dit seulement de se signer ; le site garde la place de la source (M06). Les croix que le Missel imprime suivent sa place (M16 : *Ab illo bene+dicáris*, *+ Inítium*) ;
- trois signes tenus pour des coquilles du Missel, non reproduites : pas de virgule après *resurrectiónis* (*Unde et mémores*) ni après *In mundo erat* (dernier évangile ; le même évangile l'a à la messe du jour de Noël), et deux-points après *Dominatiónibus* dans la seule préface de la Nativité ;
- la mise en paragraphes et les textes absents du Missel : préfaces propres à la France, prières léonines, communion des fidèles. Le début commun de la préface de l'Avent suit celui des autres préfaces ; celle du Saint-Sacrement garde le texte retenu par l'utilisateur.

Saint Joseph au Canon (ligne 306) : son nom a été ajouté par décret le 13 novembre 1962. Il figure dans le Missel numérisé.

## 6. Plan de l'Ordinaire

L'identifiant sert d'ancre (`missel.html#ordinaire-kyrie`) et ne change plus une fois publié. « S » : texte de la source ; « R » : rédigé ; « P » : emplacement du propre.

| Identifiant | Titre latin | Titre français | Contenu | Phase |
|---|---|---|---|---|
| **Avant la messe** | | | | |
| `ordinaire-aspersion` | Aspérsio aquæ benedíctæ | Aspersion | R : *Aspérges me*, *Vidi aquam*, versets, oraison | 4 |
| **Messe des catéchumènes** | Missa catechumenórum | | | |
| `ordinaire-prieres-bas-autel` | Preces ad gradus altáris | Prières au bas de l'autel | S : *In nómine Patris*, *Introíbo* | 1 |
| `ordinaire-iudica-me` | Iúdica me | Psaume 42 | S | 1 |
| `ordinaire-confiteor` | Confíteor | Confession | S : *Adiutórium*, deux Confiteor, *Misereátur*, *Indulgéntiam* | 1 |
| `ordinaire-deus-tu-conversus` | Deus, tu convérsus | Versets | S | 1 |
| `ordinaire-aufer-a-nobis` | Aufer a nobis | Montée à l'autel | S : *Aufer a nobis*, *Orámus te* ; R : bénédiction de l'encens | 1 |
| `ordinaire-introit` | Intróitus | Introït | P | 1 |
| `ordinaire-kyrie` | Kýrie | Kyrie | S | 1 |
| `ordinaire-gloria` | Glória in excélsis | Gloria | S | 1 |
| `ordinaire-collecte` | Collécta | Collecte | S : salut ; P | 1 |
| `ordinaire-epitre` | Epístola | Épître | P ; S : *Deo grátias* | 1 |
| `ordinaire-graduel` | Graduále, Allelúia, Tractus | Graduel, Alléluia ou Trait | P (trois emplacements) | 1 |
| `ordinaire-munda-cor` | Munda cor meum | Munda cor meum | S ; R : bénédictions de l'encens et du diacre | 1 |
| `ordinaire-evangile` | Evangélium | Évangile | S : dialogue ; P | 1 |
| `ordinaire-credo` | Credo | Credo | S | 1 |
| **Messe des fidèles** | Missa fidélium | | | |
| `ordinaire-offertoire` | Offertórium | Offertoire | S : salut ; P : antienne | 2 |
| `ordinaire-suscipe-sancte-pater` | Súscipe, sancte Pater | Offrande de l'hostie | S | 2 |
| `ordinaire-deus-qui-humanae` | Deus, qui humánæ substántiæ | Mélange de l'eau et du vin | S | 2 |
| `ordinaire-offerimus-tibi` | Offérimus tibi | Offrande du calice | S | 2 |
| `ordinaire-in-spiritu-humilitatis` | In spíritu humilitátis | In spiritu humilitatis | S | 2 |
| `ordinaire-veni-sanctificator` | Veni, sanctificátor | Veni, sanctificator | S | 2 |
| `ordinaire-encensement` | Incensátio | Encensement | S (chantée et solennelle) | 2 |
| `ordinaire-lavabo` | Lavábo | Lavabo | S | 2 |
| `ordinaire-suscipe-sancta-trinitas` | Súscipe, sancta Trínitas | Suscipe, sancta Trinitas | S | 2 |
| `ordinaire-orate-fratres` | Oráte, fratres | Orate, fratres | S | 2 |
| `ordinaire-secrete` | Secréta | Secrète | P | 2 |
| `ordinaire-preface` | Præfátio | Préface | S : dialogue, préface commune ; choix des autres préfaces | 2 et 4 |
| `ordinaire-sanctus` | Sanctus | Sanctus | S | 2 |
| **Canon** | Canon Missæ | | | |
| `ordinaire-te-igitur` | Te ígitur | Te igitur | S | 2 |
| `ordinaire-memento-vivants` | Meménto, Dómine | Mémento des vivants | S | 2 |
| `ordinaire-communicantes` | Communicántes | Communicantes | S | 2 |
| `ordinaire-hanc-igitur` | Hanc ígitur | Hanc igitur | S | 2 |
| `ordinaire-quam-oblationem` | Quam oblatiónem | Quam oblationem | S | 2 |
| `ordinaire-consecration-hostie` | Qui prídie | Consécration de l'hostie | S | 2 |
| `ordinaire-consecration-calice` | Símili modo | Consécration du calice | S | 2 |
| `ordinaire-unde-et-memores` | Unde et mémores | Unde et memores | S | 2 |
| `ordinaire-supra-quae` | Supra quæ | Supra quæ | S | 2 |
| `ordinaire-supplices` | Súpplices te rogámus | Supplices | S | 2 |
| `ordinaire-memento-defunts` | Meménto étiam | Mémento des défunts | S | 2 |
| `ordinaire-nobis-quoque` | Nobis quoque peccatóribus | Nobis quoque | S | 2 |
| `ordinaire-per-quem` | Per quem hæc ómnia | Per quem | S | 2 |
| `ordinaire-per-ipsum` | Per ipsum | Per ipsum | S | 2 |
| **Communion** | Commúnio | | | |
| `ordinaire-pater` | Pater noster | Pater | S ; R : *Amen* (M08) | 3 |
| `ordinaire-libera-nos` | Líbera nos | Libera nos | S : avec *Pax Dómini* | 3 |
| `ordinaire-haec-commixtio` | Hæc commíxtio | Hæc commixtio | S | 3 |
| `ordinaire-agnus-dei` | Agnus Dei | Agnus Dei | S ; R : formule des défunts | 3 |
| `ordinaire-prieres-communion` | Oratiónes ante Communiónem | Prières avant la communion | S : trois oraisons ; R : *Pax tecum* | 3 |
| `ordinaire-communion-pretre` | Commúnio sacerdótis | Communion du prêtre | S | 3 |
| `ordinaire-communion-fideles` | Commúnio fidélium | Communion des fidèles | S | 3 |
| `ordinaire-ablutions` | Ablutiónes | Ablutions | S | 3 |
| `ordinaire-communion` | Antíphona ad Communiónem | Antienne de communion | P | 3 |
| `ordinaire-postcommunion` | Postcommúnio | Postcommunion | S : salut ; R : *Orémus* (M09) ; P | 3 |
| **Fin de la messe** | Conclúsio Missæ | | | |
| `ordinaire-renvoi` | Ite, missa est | Renvoi | S ; R : *Benedicámus Dómino*, *Requiéscant in pace*, *Ite* pascal | 3 |
| `ordinaire-placeat` | Pláceat tibi | Placeat | S | 3 |
| `ordinaire-benediction` | Benedíctio | Bénédiction | S | 3 |
| `ordinaire-dernier-evangile` | Últimum Evangélium | Dernier Évangile | S | 3 |
| **Après la messe basse** | | | | |
| `ordinaire-prieres-leonines` | Preces post Missam | Prières léonines | R (basse seulement) | 4 |

## 7. Préfaces

Ancre : `ordinaire-preface-<code>`. Les codes sont ceux que l'Ordo emploie déjà (`PREFACES`, `js/ordo/ordo.js`) ; ceux marqués * sont nouveaux.

| Code | Préface | Origine | Texte |
|---|---|---|---|
| `commune` | commune | Missel de 1962 | source |
| `nativite` | de la Nativité | Missel de 1962 | rédigée (phase 4) |
| `epiphanie` | de l'Épiphanie | Missel de 1962 | rédigée (phase 4) |
| `careme` | du Carême | Missel de 1962 | rédigée (phase 4) |
| `croix` | de la Sainte Croix | Missel de 1962 | rédigée (phase 4) |
| `chrismale`* | de la messe chrismale | Missel de 1962 | rédigée le 22/12 (latin relu sur l'image), M14 résolu |
| `paques` | de Pâques | Missel de 1962 | rédigée (phase 4) |
| `ascension` | de l'Ascension | Missel de 1962 | rédigée (phase 4) |
| `sacre-coeur` | du Sacré-Cœur | Missel de 1962 | rédigée (phase 4) |
| `christ-roi` | du Christ-Roi | Missel de 1962 | rédigée (phase 4) |
| `pentecote` | du Saint-Esprit (Pentecôte) | Missel de 1962 | rédigée (phase 4) |
| `trinite` | de la Très Sainte Trinité | Missel de 1962 | rédigée (phase 4) |
| `vierge` | de la Sainte Vierge | Missel de 1962 | rédigée (phase 4) |
| `joseph` | de saint Joseph | Missel de 1962 | rédigée (phase 4) |
| `apotres` | des Apôtres | Missel de 1962 | rédigée (phase 4) |
| `defunts` | des Défunts | Missel de 1962 | rédigée (phase 4) |
| `avent` | de l'Avent | propre à la France | rédigée (phase 4), M10 résolu |
| `saint-sacrement`* | du Très Saint Sacrement | propre à la France | latin retenu par l'utilisateur, traduction du site, M11 résolu |
| `dedicace`* | de la Dédicace | propre à la France | latin et français transmis par l'utilisateur (texte continu de l'usage de France), M12 résolu le 22/12 |
| `saints` | des Saints | propre à la France | latin d'un missel de 1962 imprimé en France (transmis par l'utilisateur), traduction du site, M13 résolu |

Soit 16 préfaces de 1962 et 4 préfaces de France. En phase 4, 14 préfaces de 1962 et celle de l'Avent ont été rédigées ; celle du Saint-Sacrement a été ajoutée le 20/12 (M11), celles de la messe chrismale (M14), des Saints (M13) et de la Dédicace (M12) le 22/12. Les préfaces ajoutées en 2020 par le décret *Quo magis* sont postérieures au Missel de 1962 : elles ne sont pas reprises comme telles. Trois d'entre elles portent sur les mêmes sujets que des préfaces de France (Saint-Sacrement, Dédicace, Saints) ; leur texte est écarté (décision du 20/12 : usage de France de 1962).

## 8. Messe basse, chantée, solennelle

Le texte de l'Ordinaire est le même. Le sélecteur change qui le dit, de quelle voix, et quelques rubriques.

| Moment | Basse | Chantée | Solennelle |
|---|---|---|---|
| Aspersion | masquée | célébrant et chœur, le dimanche | de même, avec le diacre et le sous-diacre |
| Prières au bas de l'autel | réponses du servant | réponses des servants ; le chœur chante l'introït | réponses du diacre et du sous-diacre ; le chœur chante l'introït |
| Encens (introït, évangile, offertoire, élévation) | masqué | permis | prescrit |
| Kyrie | prêtre et servant, en alternance | chanté par le chœur ; le prêtre le dit | de même, avec ses ministres |
| Gloria, Credo | dits par le prêtre | entonnés par le prêtre, continués par le chœur | de même |
| Oraisons, préface, Pater | voix haute | chantés par le prêtre | chantés par le prêtre |
| Épître | lue par le prêtre | chantée par un lecteur, ou dite par le prêtre | chantée par le sous-diacre |
| *Munda cor* | dit par le prêtre | dit par le prêtre | dit par le diacre, qui demande la bénédiction |
| Évangile | lu par le prêtre | chanté par le prêtre | chanté par le diacre |
| Offertoire | prêtre seul, servant aux burettes | de même | diacre et sous-diacre présentent le pain, le vin et l'eau |
| *Suscípiat* | servant | servants | diacre et sous-diacre |
| Sanctus, Agnus Dei | dits par le prêtre | chantés par le chœur ; le prêtre les dit | de même |
| *Sed líbera nos a malo*, *Amen*, *Et cum spíritu tuo* | servant | chœur et peuple | chœur et peuple |
| Paix | non transmise d'ordinaire | non transmise d'ordinaire | donnée au diacre, qui la transmet (*Pax tecum*) |
| Renvoi | dit par le prêtre | chanté par le prêtre | chanté par le diacre |
| Prières léonines | dites à genoux | masquées | masquées |

Rubriques de 1962 qui diffèrent de l'usage antérieur, à signaler en note :
- **Confiteor avant la communion des fidèles** : supprimé en 1960, souvent conservé (« usage courant »).
- **Renvoi** : *Ite, missa est* à toutes les messes, sauf *Benedicámus Dómino* quand une procession suit et *Requiéscant in pace* aux messes des défunts. Avant 1960, *Benedicámus Dómino* remplaçait l'*Ite* aux messes sans Gloria.
- **Bénédiction** : omise après *Benedicámus Dómino* et *Requiéscant in pace*.
- **Dernier évangile** : omis dans certains cas depuis 1960, par exemple quand une procession ou l'absoute suit.
- **Lectures chantées par un ministre** : le célébrant les écoute et ne les lit plus à voix basse.

## 9. Révisions de la traduction

R01 à R05 : exemples validés par l'utilisateur le 20/12/2026. Les autres s'ajoutent à chaque phase, avec la même forme. Colonne « Élément » : identifiant de l'élément dans `js/donnees-missel/ordinaire.js`. Dans la colonne « Source », « [...] » marque une coupure dans la citation. Les apostrophes suivent la source.

| N° | Élément | Source | Révision | Raison |
|---|---|---|---|---|
| R01 | `sanctus` | Saint, Saint, Saint, le Seigneur, Dieu des Forces célestes. Le ciel et la terre sont remplis de votre gloire. | Saint, Saint, Saint est le Seigneur, Dieu des armées. Les cieux et la terre sont pleins de votre gloire. | *Sábaoth* : « des armées » ; *cæli* est un pluriel ; *pleni sunt* : « sont pleins » |
| R02 | `agnus-dei` | Agneau de Dieu, qui enlevez les péchés du monde : ayez pitié de nous. | Agneau de Dieu, qui effacez les péchés du monde : ayez pitié de nous. | formule des missels anciens ; même choix au Gloria et à l'*Ecce Agnus Dei* |
| R03 | `credo-5` | Il a pris chair de la Vierge Marie par l'Esprit Saint, et s'est fait homme. | Et il s'est incarné, par l'opération du Saint-Esprit, dans le sein de la Vierge Marie, et il s'est fait homme. | *incarnátus est* ; ordre du latin (l'Esprit, puis la Vierge) ; « Saint-Esprit » |
| R04 | `consecration-calice-paroles` | CAR CECI EST LE CALICE DE MON SANG, CELUI DE L'ALLIANCE NOUVELLE ET ÉTERNELLE - MYSTÈRE DE LA FOI - QUI SERA RÉPANDU POUR VOUS ET POUR BEAUCOUP EN RÉMISSION DES PÉCHÉS. | CAR CECI EST LE CALICE DE MON SANG, DU TESTAMENT NOUVEAU ET ÉTERNEL, MYSTÈRE DE LA FOI, LEQUEL SERA VERSÉ POUR VOUS ET POUR BEAUCOUP EN RÉMISSION DES PÉCHÉS. | *novi et ætérni testaménti*, mot à mot ; tirets modernes supprimés ; capitales gardées, comme dans la source |
| R05 | `te-igitur` | Père très clément, c'est donc vous que nous prions, suppliants, et à qui nous demandons, par Jésus-Christ votre Fils, notre Seigneur, d'accepter et de bénir ces + dons, ces + présents, ces + offrandes saintes et immaculées. | Nous vous prions donc avec une humble instance, Père très clément, et nous vous demandons, par Jésus-Christ, votre Fils, notre Seigneur, d'avoir pour agréables et de bénir ces + dons, ces + présents, ces + sacrifices saints et sans tache. | *accépta habére* : « avoir pour agréables » ; *sacrifícia* : « sacrifices », non « offrandes » |
| R06 | `iudica-1` | Jugez-moi, mon Dieu, séparez ma cause de celle d'une nation infidèle : de l'homme injuste et trompeur, délivrez-moi. | Jugez-moi, ô Dieu, et séparez ma cause de celle d'une nation impie : de l'homme injuste et trompeur délivrez-moi. | *Deus* vocatif : « ô Dieu » ; *et* du latin ; *non sancta* : « impie », plus juste que « infidèle » |
| R07 | `iudica-3` | Envoyez votre lumière et votre vérité : elles me guideront et me conduiront vers votre montagne sainte et vers vos tabernacles. | Envoyez votre lumière et votre vérité : ce sont elles qui m'ont guidé et conduit jusqu'à votre montagne sainte et jusqu'à vos tabernacles. | *deduxérunt, adduxérunt* sont au passé ; *ipsa* : « ce sont elles » |
| R08 | `confiteor-pretre` | à la bienheureuse Marie toujours vierge, à saint Michel Archange, [...] et à vous mes frères, que j'ai beaucoup péché, en pensée, en parole et par action. | à la bienheureuse Marie toujours Vierge, à saint Michel archange, [...] et à vous, mes frères, que j'ai beaucoup péché, par pensées, par paroles et par actions : | formule des missels anciens (« en pensée, en parole » est la forme de 1970) ; « Vierge » comme titre ; même révision dans la seconde phrase |
| R09 | `confiteor-servant` | à la bienheureuse Marie toujours vierge, à saint Michel Archange, [...] et à vous mon Père, que j'ai beaucoup péché, en pensée, en parole et par action. | à la bienheureuse Marie toujours Vierge, à saint Michel archange, [...] et à vous, mon Père, que j'ai beaucoup péché, par pensées, par paroles et par actions : | comme R08 |
| R10 | `deus-tu-conversus` | Dieu, tournez-vous vers nous et donnez-nous la vie. | Ô Dieu, vous vous tournerez vers nous et vous nous rendrez la vie. | *vivificábis* est un futur ; *convérsus* : le retour de Dieu vers nous |
| R11 | `aufer-a-nobis` | Enlevez nos fautes, Seigneur, nous vous en prions, afin que nous puissions pénétrer jusqu'au Saint des Saints avec une âme pure. | Ôtez de nous, Seigneur, nous vous en prions, nos iniquités, afin que nous méritions d'entrer avec des âmes pures dans le Saint des saints. | *a nobis* et *iniquitátes* traduits ; *mereámur* : « que nous méritions » ; *puris méntibus* au pluriel |
| R12 | `oramus-te` | par les mérites de vos saints dont nous conservons ici les reliques, | par les mérites de vos saints dont les reliques sont ici, | *quorum relíquiæ hic sunt*, mot à mot |
| R13 | `gloria-2` | Et paix sur la terre aux hommes de bonne volonté. | Et sur la terre paix aux hommes de bonne volonté. | ordre du latin (*in terra pax*) |
| R14 | `gloria-3` | Nous vous rendons grâces pour votre immense gloire. | Nous vous rendons grâces à cause de votre grande gloire. | *propter magnam glóriam*, mot à mot |
| R15 | `gloria-5` | Vous qui enlevez les péchés du monde, ayez pitié de nous. Vous qui enlevez les péchés du monde, accueillez notre prière. | Vous qui effacez les péchés du monde, ayez pitié de nous. Vous qui effacez les péchés du monde, recevez notre prière. | « qui effacez », comme R02 ; *súscipe* : « recevez » |
| R16 | `munda-cor` | daignez aussi me purifier par votre miséricordieuse bonté, afin que je puisse proclamer dignement votre saint Évangile. | daignez, par votre gracieuse miséricorde, me purifier de même, afin que je puisse annoncer dignement votre saint Évangile. | *grata miseratióne* ; *ita* : « de même » ; *nuntiáre* : « annoncer » |
| R17 | `credo-2` | Le Père tout-puissant, Créateur du ciel et de la terre, de l'univers visible et invisible. | Le Père tout-puissant, qui a fait le ciel et la terre, toutes les choses visibles et invisibles. | *factórem* ; *visibílium ómnium et invisibílium* (« l'univers » est la forme de 1970) |
| R18 | `credo-3` | Et en un seul Seigneur, Jésus-Christ, le Fils unique de Dieu, né du Père avant tous les siècles. Dieu de Dieu, Lumière de Lumière, vrai Dieu de vrai Dieu. Engendré, non pas créé, consubstantiel au Père, et par qui tout a été fait. | Et en un seul Seigneur, Jésus-Christ, Fils unique de Dieu, né du Père avant tous les siècles ; Dieu de Dieu, lumière de lumière, vrai Dieu du vrai Dieu ; engendré et non pas fait, consubstantiel au Père, par qui tout a été fait. | *non factum* : « non pas fait » (« créé » est la forme de 1970) ; « vrai Dieu du vrai Dieu » |
| R19 | `credo-4` | Pour nous, les hommes, et pour notre salut, il est descendu des cieux. | Qui, pour nous autres hommes et pour notre salut, est descendu des cieux. | relative du latin (*Qui*) ; « nous autres hommes », formule ancienne |
| R20 | `credo-6` | Crucifié aussi pour nous, il a souffert sous Ponce Pilate et a été enseveli. Il est ressuscité le troisième jour, conformément aux Écritures. Et il est monté au ciel : il siège à la droite du Père. Il reviendra dans la gloire pour juger les vivants et les morts ; et son règne n'aura pas de fin. | Il a été crucifié aussi pour nous, il a souffert sous Ponce Pilate et il a été mis au tombeau. Il est ressuscité le troisième jour, selon les Écritures. Il est monté au ciel, il est assis à la droite du Père. Il viendra de nouveau avec gloire juger les vivants et les morts, et son règne n'aura point de fin. | *secúndum* : « selon » ; *sedet* : « est assis » ; *íterum* : « de nouveau » ; *cum glória* : « avec gloire » |
| R21 | `credo-7` | Je crois en l'Esprit Saint, qui est Seigneur et qui donne la vie ; il procède du Père et du Fils. Avec le Père et le Fils, il reçoit même adoration et même gloire ; il a parlé par les prophètes. | Je crois au Saint-Esprit, qui est aussi Seigneur et qui donne la vie, qui procède du Père et du Fils ; qui est adoré et glorifié conjointement avec le Père et le Fils ; qui a parlé par les prophètes. | relatives du latin ; *simul adorátur et conglorificátur* ; « Saint-Esprit » |
| R22 | `credo-8` | Je crois en l'Église, qui est une, sainte, catholique et apostolique. Je reconnais un seul baptême pour la rémission des péchés. Et j'attends la résurrection des morts. + Et la vie du monde à venir. | Je crois l'Église, une, sainte, catholique et apostolique. Je confesse un seul baptême pour la rémission des péchés, et j'attends la résurrection des morts, + et la vie du siècle à venir. | « je crois l'Église », sans « en », comme le latin ; *Confíteor* : « je confesse » ; *sǽculi* : « siècle » |
| R23 | `deus-qui-humanae` | Dieu, qui avez admirablement fondé | Ô Dieu, + qui avez admirablement fondé | *Deus* vocatif : « Ô Dieu » ; croix placée comme dans le latin |
| R24 | `per-intercessionem` | et le recevoir comme un parfum agréable. | et le recevoir en odeur de suavité. | *in odórem suavitátis* : même formule qu'à l'*Offérimus* |
| R25 | `lavabo` | et je me tiendrai auprès de votre autel, Seigneur. Pour entendre | et j'entourerai votre autel, Seigneur, pour entendre | *circúmdabo* : « j'entourerai » ; une seule phrase, comme le latin |
| R26 | `lavabo-gloria-patri` | et pour les siècles des siècles. | et dans les siècles des siècles. | même formule qu'au psaume 42 |
| R27 | `suscipe-sancta-trinitas` | Marie toujours vierge | Marie toujours Vierge | « Vierge » comme titre, comme au *Confíteor* (R08) |
| R28 | `preface-commune` | Il est vraiment juste et nécessaire, c'est notre devoir et notre salut de vous rendre grâces [...] que les Puissances la révèrent, que les Cieux et les Vertus des cieux, ainsi que les bienheureux Séraphins, la célèbrent dans une même allégresse. À leurs chants nous vous supplions de laisser se joindre aussi nos voix, pour proclamer dans une humble louange... | Il est vraiment digne et juste, équitable et salutaire, de vous rendre grâces [...] que les Puissances tremblent devant elle ; que les Cieux, les Vertus des cieux et les bienheureux Séraphins la célèbrent dans une même allégresse. Avec eux, nous vous prions d'ordonner que nos voix aussi soient admises, tandis que nous disons dans une humble louange : | *dignum et iustum, æquum et salutáre*, mot à mot ; *tremunt* : « tremblent » ; *ut admítti iúbeas* : « d'ordonner que… soient admises » ; points de suspension remplacés par deux-points |
| R29 | `in-primis` | tous ceux qui enseignent la vraie doctrine, et ceux qui gardent la foi catholique et apostolique. | et tous les orthodoxes, ainsi que ceux qui professent la foi catholique et apostolique. | *orthodóxis atque… fídei cultóribus*, mot à mot |
| R30 | `memento-vivants` | et de tous ceux qui nous entourent : vous connaissez leur foi, vous avez éprouvé leur attachement. [...] dans l'espérance de leur salut et de leur intégrité ; et ils vous adressent leurs prières, à vous, Dieu éternel, vivant et vrai. | et de tous ceux qui nous entourent, dont vous connaissez la foi et la dévotion. [...] dans l'espérance de leur salut et de leur sauvegarde ; et ils vous rendent leurs vœux, à vous, Dieu éternel, vivant et vrai. | *quorum… fides cógnita est et nota devótio* : relative du latin ; *incolumitátis* : « sauvegarde » ; *reddunt vota* : « rendent leurs vœux » |
| R31 | `communicantes` | la glorieuse Marie toujours vierge, mère de notre Dieu et Seigneur Jésus-Christ, puis celle du bienheureux Joseph, l'époux de la Vierge, [...] Philippe, Barthélémy, | la glorieuse Marie toujours Vierge, Mère de notre Dieu et Seigneur Jésus-Christ, puis celle du bienheureux Joseph, époux de la même Vierge, [...] Philippe, Barthélemy, | « Vierge » et « Mère » comme titres ; *eiúsdem* : « de la même » ; « Barthélemy », coquille de la source |
| R32 | `qui-pridie` | en disant : « Prenez et mangez tous de ceci : | en disant : Prenez et mangez tous de ceci : | guillemets retirés : les paroles du Christ ne sont pas entre guillemets dans le latin, et le guillemet fermant tombait dans un autre élément |
| R33 | `consecration-hostie-paroles` | CAR CECI EST MON CORPS. » | CAR CECI EST MON CORPS. | comme R32 |
| R34 | `simili-modo` | en disant : « Prenez, et buvez-en tous : | en disant : Prenez, et buvez-en tous : | comme R32 |
| R35 | `haec-quotiescumque` | Chaque fois que vous ferez cela, vous le ferez en mémoire de moi. » | Toutes les fois que vous ferez ces choses, vous les ferez en mémoire de moi. | *hæc* est un pluriel ; guillemet retiré (R32) |
| R36 | `supra-quae` | et les accepter comme vous avez bien voulu accepter les présents | et les avoir pour agréables, comme vous avez daigné avoir pour agréables les présents | *accépta habére* : « avoir pour agréable » ; *dignátus es* : « vous avez daigné » |
| R37 | `supplices` | nous soyons comblés + de toute grâce et bénédiction céleste. | nous soyons comblés de toute bénédiction + céleste et de toute grâce. | ordre du latin (*omni benedictióne + cælésti et grátia*), la croix au même endroit |
| R38 | `nobis-quoque` | Ànous aussi, pécheurs, | À nous aussi, pécheurs, | coquille de la source |
| R39 | `praeceptis` | Prions. Éclairés par de salutaires prescriptions et formés par l'enseignement divin | Prions. Instruits par des préceptes salutaires et formés par l'enseignement divin | *præcéptis… móniti* : « instruits par des préceptes » |
| R40 | `libera-nos` | Marie toujours vierge, Mère de Dieu, [...] + soyez-nous favorable et donnez la paix à notre temps, afin qu'aidés par votre abondante miséricorde, nous soyons à jamais libérés du péché et préservés de toutes sortes de troubles. | Marie toujours Vierge, Mère de Dieu, [...] + donnez-nous, dans votre bonté, la paix en nos jours, afin qu'aidés par le secours de votre miséricorde, nous soyons toujours libres du péché et à l'abri de tout trouble. | « Vierge » comme titre ; *da propítius pacem in diébus nostris* ; *ope misericórdiæ* (« abondante » n'est pas dans le latin) ; *semper líberi… secúri* |
| R41 | `haec-commixtio` | Que ce mélange sacramentel du corps et du sang de notre Seigneur Jésus-Christ, que nous allons recevoir, nous serve pour la vie éternelle. | Que ce mélange et cette consécration du Corps et du Sang de notre Seigneur Jésus-Christ, que nous allons recevoir, nous servent pour la vie éternelle. | *commíxtio et consecrátio* : les deux mots traduits ; « Corps », « Sang » comme au Canon |
| R42 | `domine-qui-dixisti` | Je vous laisse la paix, Je vous donne ma paix, | Je vous laisse la paix, je vous donne ma paix, | majuscule fautive |
| R43 | `domine-fili-dei` | avec la coopération de l'Esprit Saint, avez donné la vie au monde par votre mort ; libérez-moi par votre corps et votre sang sacrés de tous mes péchés et de tous les maux : | avec la coopération du Saint-Esprit, avez donné la vie au monde par votre mort, délivrez-moi par ce Corps et ce Sang très saints de toutes mes iniquités et de tous les maux ; | « Saint-Esprit » ; *hoc sacrosánctum* : « ce… très saints » ; *iniquitátibus* : « iniquités » |
| R44 | `ecce-agnus-dei` | voici celui qui enlève les péchés du monde. | voici celui qui efface les péchés du monde. | « qui efface », comme R02 |
| R45 | `quod-ore` | que nous l'embrassions d'une âme pure, | que nous le recevions d'une âme pure, | *capiámus* : « que nous recevions » |
| R46 | `corpus-tuum` | Que votre corps que j'ai pris et votre sang que j'ai bu, Seigneur, adhèrent à mes entrailles ; et faites que le péché ne laisse aucune tache en moi, que de purs et saints mystères ont restauré. | Que votre Corps que j'ai pris et votre Sang que j'ai bu, Seigneur, adhèrent à mes entrailles ; et faites qu'il ne reste en moi aucune tache de péché, à moi que de purs et saints sacrements ont nourri. | *non remáneat scélerum mácula* ; *Sacraménta* : « sacrements » ; *refecérunt* : « ont nourri » |
| R47 | `in-principio` | il a donné le pouvoir de devenir enfants de Dieu, à ceux qui ne sont point nés du sang, | il a donné le pouvoir de devenir enfants de Dieu, à ceux qui croient en son nom, qui ne sont point nés du sang, | *his, qui crédunt in nómine eius* manquait dans la traduction de la source |
| R48 | `initium` | Commencement + du saint Évangile selon saint Jean. | + Commencement du saint Évangile selon saint Jean. | croix en tête, comme dans le latin du Missel (M16) |

Passages gardés (déjà conformes) : la plupart des versets du psaume 42 et des prières au bas de l'autel, *Misereátur*, *Indulgéntiam*, Kyrie, *Iube, Dómine*, dialogue de l'évangile, *Per evangélica dicta* ; phase 2 : *Súscipe, sancte Pater*, *Offérimus*, *In spíritu humilitátis*, *Veni, sanctificátor*, prières de l'encensement (sauf R24), *Oráte, fratres*, dialogue de la préface, *Hanc ígitur*, *Quam oblatiónem*, *Unde et mémores*, Mémento des défunts, *Per quem*, *Per ipsum* ; phase 3 : Pater, *Pax Dómini*, *Percéptio*, communion du prêtre, *Dómine, non sum dignus*, renvoi, *Pláceat*, bénédiction, dernier évangile (sauf R47).

## 10. Textes rédigés pour le site (`origine_texte : claude`)

Absents de la source. Latin selon l'édition typique de 1962, traduction du site. Relu le 20/12/2026 sur le Missel numérisé, sauf les textes qu'il ne contient pas (partie 5).

Les préfaces rédigées ont été relues le 20/12/2026 sur le Missel de 1962 numérisé (partie 5). Traductions du site, sans reprise d'un missel des fidèles.

| Élément | Passage | Point M |
|---|---|---|
| `benedicite-pater` | demande de bénédiction de l'encens par le diacre, *Benedícite, pater reverénde* (messe solennelle) | — |
| `ab-illo-introit` | bénédiction de l'encens avant l'encensement de l'autel, *Ab illo benedicáris* | — |
| `ab-illo-evangile` | bénédiction de l'encens avant l'évangile, même formule | — |
| `iube-domne` | demande de bénédiction du diacre, *Iube, domne, benedícere* (messe solennelle) | — |
| `dominus-sit-in-corde-tuo` | bénédiction du diacre par le célébrant, *Dóminus sit in corde tuo* (messe solennelle) | — |
| `benedicite-pater-eau` | demande de bénédiction de l'eau par le sous-diacre, *Benedícite, pater reverénde* (messe solennelle) | — |
| `benedicite-pater-offertoire` | demande de bénédiction de l'encens par le diacre à l'offertoire, même formule (messe solennelle) | — |
| `amen-pater` | *Amen* dit en secret par le prêtre après *Sed líbera nos a malo* | M08 |
| `agnus-dei-defunts` | Agnus Dei des messes des défunts (*dona eis réquiem*, *réquiem sempitérnam*) | — |
| `pax-tecum` | messe solennelle : *Pax tecum*, donné par le célébrant au diacre | — |
| `et-cum-spiritu-pax-tecum` | messe solennelle : réponse du diacre, *Et cum spíritu tuo* | — |
| `oremus-postcommunion` | *Orémus* avant la postcommunion | M09 |
| `ite-missa-est-pascal` | *Ite, missa est, allelúia, allelúia* (octave de Pâques) | — |
| `deo-gratias-pascal` | réponse *Deo grátias, allelúia, allelúia* | — |
| `benedicamus-domino` | *Benedicámus Dómino*, quand une procession suit | — |
| `deo-gratias-benedicamus` | réponse *Deo grátias* | — |
| `requiescant` | *Requiéscant in pace*, aux messes des défunts | — |
| `amen-requiescant` | réponse *Amen* | — |
| `asperges-me` | antienne *Aspérges me* (Ps 50, 9) | — |
| `miserere-asperges` | verset du psaume 50, *Miserére mei* | — |
| `gloria-patri-asperges` | *Glória Patri* de l'aspersion | — |
| `vidi-aquam` | antienne *Vidi aquam* (temps pascal) | — |
| `confitemini-vidi` | verset du psaume 117, *Confitémini Dómino* | — |
| `ostende-nobis-aspersion` | versets de l'aspersion : *Osténde nobis* | — |
| `et-salutare-aspersion` | réponse *Et salutáre tuum* | — |
| `domine-exaudi-aspersion` | verset *Dómine, exáudi* | — |
| `et-clamor-aspersion` | réponse *Et clamor meus* | — |
| `dominus-vobiscum-aspersion` | *Dóminus vobíscum* | — |
| `et-cum-spiritu-aspersion` | *Et cum spíritu tuo* | — |
| `exaudi-nos` | oraison *Exáudi nos* | — |
| `amen-aspersion` | réponse *Amen* | — |
| `ave-maria-1` | prières léonines : *Ave María*, première partie | — |
| `ave-maria-2` | *Ave María*, seconde partie (*Sancta María*) | — |
| `salve-regina` | *Salve, Regína* | — |
| `ora-pro-nobis` | verset *Ora pro nobis, sancta Dei Génitrix* | — |
| `ut-digni` | réponse *Ut digni efficiámur* | — |
| `deus-refugium` | oraison *Deus, refúgium nostrum* | — |
| `amen-deus-refugium` | réponse *Amen* | — |
| `sancte-michael` | prière à saint Michel | — |
| `cor-iesu` | invocation *Cor Iesu sacratíssimum* (usage courant) | — |
| `miserere-nobis-cor-iesu` | réponse *Miserére nobis* (usage courant) | — |
| `preface-nativite` | préface de la Nativité | — |
| `preface-epiphanie` | préface de l'Épiphanie | — |
| `preface-careme` | préface du Carême | — |
| `preface-croix` | préface de la Sainte Croix | — |
| `preface-paques` | préface de Pâques | — |
| `preface-ascension` | préface de l'Ascension | — |
| `preface-sacre-coeur` | préface du Sacré-Cœur | — |
| `preface-christ-roi` | préface du Christ-Roi | — |
| `preface-pentecote` | préface du Saint-Esprit | — |
| `preface-trinite` | préface de la Très Sainte Trinité | — |
| `preface-vierge` | préface de la Sainte Vierge | — |
| `preface-joseph` | préface de saint Joseph | — |
| `preface-apotres` | préface des Apôtres | — |
| `preface-defunts` | préface des Défunts | — |
| `preface-avent` | préface de l'Avent, propre à la France | M10 résolu |
| `preface-saint-sacrement` | préface du Très Saint Sacrement, propre à la France (latin retenu par l'utilisateur, traduction du site) | M11 résolu |
| `preface-chrismale` | préface de la messe chrismale (latin relu sur l'image du Missel de 1962) | M14 résolu |
| `preface-saints` | préface des Saints, propre à la France (latin d'un missel de 1962 imprimé en France, transmis par l'utilisateur ; ponctuation de l'imprimé, conclusion comprise) | M13 résolu |
| `preface-dedicace` | préface de la Dédicace, propre à la France (latin et français transmis par l'utilisateur le 22/12, texte continu ; retouches de la réponse : *misericórdiæ*, « triomphe éternellement ») | M12 résolu |

## 11. Sources du propre

Relevées et contrôlées le 20/12/2026. Tous ces fichiers restent dans `sources/`, hors de git : ni le Missel numérisé, ni une image de ses pages ne sont publiés.

- **Latin, autorité** : Missel romain de 1962 numérisé (`sources/missel-1962.pdf`), contrôlé comme édition typique de 1962 (décret du 26 juillet 1960, quatre classes, calendrier). Sans supplément pour la France. Sa couche de texte sert à comparer les mots par script ; les accents et la ponctuation se lisent sur l'image. Repérage et méthode : `sources/pages-missel-1962.md`.
- **Latin, base d'import** : fichiers latins de Divinum Officium (licence MIT), état du 20/12/2026 (`95f2f8a`), dans `sources/divinum-officium/depot/`.
- **Lectures en français** : *La Sainte Bible* de L.-Cl. Fillion (Letouzey et Ané, sixième édition, 1922-1925), domaine public.
  - Traducteur : sa préface dit que le français est « la traduction de Sacy, souvent retouchée et rendue plus conforme au texte ». C'est donc Sacy revu par Fillion, et non une traduction entièrement neuve.
  - Texte numérique : version de magnificat.ca, réunie dans `sources/fillion/fillion.json` par `sources/fillion/extraire.js`. Texte océrisé de l'imprimé : `sources/fillion/numerisation/`.
  - Dix passages comparés à l'imprimé (1 Corinthiens 4, 1-5 ; Galates 4, 1-7 ; Tite 2, 11-15 ; Hébreux 1, 1-12 ; Isaïe 40, 9-11 ; Ézéchiel 34, 11-16 ; Matthieu 25, 31-46 ; Luc 2, 1-14 ; Luc 3, 1-6 ; Jean 1, 1-14) : une seule différence de mot sûre, Matthieu 25, 34 (« ceux qui seront à sa droite » dans l'imprimé, « sont » dans la version numérique).
  - Défauts de la version numérique, à corriger d'après l'imprimé : majuscules de révérence ajoutées (« Il », « Son », « Mon »), absentes de l'imprimé ; quelques coquilles ; une trentaine de versets manquants ou mal numérotés (par exemple Romains 5, 5). Chaque lecture est donc comparée à l'imprimé avant publication (`sources/fillion/comparer.js`).

## 12. Propre de la messe

### Méthode

- **Latin** : importé par `outils/importer-propre.js` depuis les fichiers latins de Divinum Officium (rubriques de 1960), jamais retapé ; graphie du Missel (*i* pour *j*, *æ*), accents complétés d'après le Missel. Une pièce que cette base n'a pas ou donne autrement composée (messes votives surtout) est extraite de la couche de texte du Missel numérisé, puis relue mot à mot sur l'image ; elle entre dans la même base d'import, avec sa page, et subit les mêmes contrôles. Rien n'est écrit de mémoire. Chaque pièce est ensuite relue sur l'image du Missel de 1962 (`sources/missel-1962.pdf`, non publié). Tout écart entre la base et le Missel est corrigé d'après le Missel et figure dans le tableau ci-dessous ; `node outils/collationner-missel.js` vérifie que le latin des données est exactement la base corrigée par ce tableau.
- **Conclusions des oraisons** : écrites une fois dans `js/donnees-missel/conclusions.js`, d'après le Code des rubriques ; chaque oraison porte son code.
- **Épîtres, leçons et évangiles** : Fillion (voir partie 11), comparé à l'imprimé (`origine_fr: 'fillion'`). Ajustements permis sans marque : formule d'ouverture traduite du latin du Missel, mot de liaison qui la suit omis (« Or », « Alors »…) (« En ce temps-là », « Mes frères », « Mon bien-aimé », « En ces jours-là ») ; minuscules de l'imprimé rétablies ; fautes de la version numérique corrigées d'après l'imprimé (*Isaïe 45, 3* « enfouies » ; *Galates 4, 4* « venue » ; *Matthieu 25, 34* « seront » et *36* « venus » ; *2 Thessaloniciens 2, 2* « de nous » ; *Matthieu 10, 29* « tombe », *11, 29* « pour vos âmes », *16, 19* « lié », *19, 27* « aura-t-il », *20, 7* « dirent », *23, 38* « laissée » ; *Luc 2, 21* « jour » et *6, 22* « Bienheureux » ; *Jean 20, 29* « qui » ; *Actes 4, 11* « devenue » et *6, 8* « grâce » ; *Philippiens 3, 9* « naît » et *10* « mort, » ; *Colossiens 3, 17* « grâces » ; *1 Jean 3, 13* « hait » ; pour le lot 2, *Zacharie 12, 10* « prières » ; *2 Machabées 1, 2* « Abraham, Isaac et Jacob » ; *Matthieu 8, 5* « Capharnaüm », *18, 1* « Qui donc est » et *6* « suspendît » ; *Marc 11, 23* « Ôte-toi » et *26*, verset omis, rétabli ; *Jean 1, 41*, *6, 59*, *16, 3*, *17, 22* « donnée », *19, 30* « eut pris » et *35* « l'a vu » ; *1 Timothée 2, 6* « la rédemption » et *7* « établi prédicateur » ; pour le lot exceptionnel, *Sagesse 8, 11* « jugements » ; *Matthieu 24, 6* (espace) ; *Luc 9, 62* « arrière » ; *Jean 11, 27* « qui êtes venu », *14, 16* « Je prierai » et *15, 1* « Père » ; *1 Thessaloniciens 4, 16* « aurons été » ; *1 Pierre 1, 6* « diverses »). En *Éphésiens 3, 15*, l'imprimé porte « toute famille » et la version numérique « toute paternité » : cette dernière est gardée, conforme au latin *omnis patérnitas*. Tout autre ajustement au texte du Missel (mot omis ou ajouté par le Missel, vouvoiement de Dieu et de Notre-Seigneur, « Saint-Esprit ») : `revise: true`. Le collationnement vérifie qu'une lecture non révisée reprend Fillion tel quel.
- **Oraisons, chants, titres et rubriques** : traduction rédigée pour le site (`origine_fr: 'claude'`) : littérale, dans l'ordre du latin, vouvoiement de Dieu, « Ainsi soit-il », « Saint-Esprit », vocabulaire traditionnel. Quand le Père parle au Fils (Psaume 2, Psaume 109, Hébreux 1), le tutoiement du texte est gardé.

### Lots livrés

| Lot | Date | Messes | Remarques |
|---|---|---|---|
| pilote | 20/12/2026 | `quatre-temps-avent-samedi`, `dimanche-4-avent`, `noel-nuit`, `noel-aurore`, `noel-jour`, `dimanche-octave-noel`, `careme-1-lundi`, `01-14-saint-hilaire`, `commun-docteurs` | 118 corrections du latin (tableau ci-dessous). Lectures de Fillion révisées : *Isaïe 19, 35 et 40* ; *Daniel 3* ; *2 Thessaloniciens 2* ; *Tite 2 et 3* ; *Luc 2, 33-40* ; *Ézéchiel 34* ; *2 Timothée 4* ; *Ecclésiastique 39*. Coquille évidente du Missel non reproduite : à l'alléluia du dimanche dans l'octave de Noël, il imprime *præcíncti* ; le site donne *præcínxit*, comme à la messe de l'aurore, dont il reprend le texte (renvoi). |
| lot 1 | 21/12/2026 | `vigile-noel`, `12-26-saint-etienne`, `12-28-saints-innocents`, `jours-octave-noel`, `octave-noel`, `nom-de-jesus`, `epiphanie`, `sainte-famille`, `dimanche-1-epiphanie`, `bapteme-de-notre-seigneur`, `dimanche-2-epiphanie`, `septuagesime`, `12-21-saint-thomas`, `01-15-saint-paul-ermite`, `01-16-saint-marcel`, `01-20-saints-fabien-et-sebastien`, `01-21-sainte-agnes`, `01-22-saints-vincent-et-anastase`, `01-23-saint-raymond-de-penafort`, `01-25-conversion-saint-paul`, `01-26-saint-polycarpe`, `01-27-saint-jean-chrysostome`, `01-28-saint-pierre-nolasque`, `01-29-saint-francois-de-sales`, `sainte-marie-samedi-noel` ; communs `commun-souverains-pontifes`, `commun-plusieurs-martyrs-intret`, `commun-confesseur-non-pontife-os-iusti`, `commun-confesseur-non-pontife-iustus` | 345 corrections du latin. Lectures de Fillion révisées : *Romains 1* et *12* (deux épîtres) ; *Matthieu 1*, *2, 1-12*, *19* et *23* ; *Actes 6-7* et *9* ; *Colossiens 3* ; *Luc 2, 42-52* et *6* ; *Jean 1, 29-34* ; *Éphésiens 2* ; *Hébreux 11* ; *Ecclésiastique 31* et *51* ; *2 Timothée 4* ; *1 Pierre 5* ; *1 Corinthiens 4*. À la Conversion de saint Paul, la collecte, la secrète et la postcommunion de saint Pierre suivent celles de saint Paul dans la même pièce, sous une seule conclusion, comme le Missel les imprime. Coquilles évidentes du Missel non reproduites : collecte de la Sainte Famille, *ineffabílibus, virtútibus* (virgule en trop) ; épître du 2e dimanche après l'Épiphanie, *secúndum gratiam* (accent omis) ; offertoire de la Conversion, *honórati* pour *honoráti* ; collecte de la Sainte Vierge le samedi, *Jesum* pour *Iesum* ; offertoire du commun des souverains pontifes, *regna,ut* (espace omise). |
| lot 2 | 21/12/2026 | `sainte-marie-samedi-septuagesime`, `sainte-marie-samedi-pascal`, `sainte-marie-samedi-pentecote`, `votive-trinite`, `votive-anges`, `votive-saint-joseph`, `votive-saints-pierre-et-paul`, `votive-apotres`, `votive-saint-esprit`, `votive-saint-sacrement`, `votive-jesus-christ-pretre`, `votive-sainte-croix`, `votive-passion`, `votive-sacre-coeur`, `votive-epoux`, `votive-vocations`, `votive-propagation-de-la-foi`, `votive-unite-de-l-eglise`, `votive-paix`, `votive-remission-des-peches`, `votive-voyageurs`, `votive-malades`, `votive-toute-necessite`, `08-22-coeur-immacule-de-marie`, `09-29-saint-michel` ; aucun commun | 417 corrections du latin. Toutes ces messes sont complètes dans le Missel : aucun commun à ajouter. Lectures de Fillion révisées : *Luc 3*, *11, 27-28* et *22* ; *Matthieu 10*, *19* (deux passages) et *20* ; *Jean 6*, *14*, *17* et *20* ; *Actes 8* ; *2 Corinthiens 13* (verset 12 omis par le Missel) ; *Philippiens 2* ; *Zacharie 12-13* ; *1 Timothée 2* ; *Éphésiens 4, 1-21* ; *2 Machabées 1* ; *Genèse 28* ; *Jérémie 14* ; *Apocalypse 1*. En *Genèse 49, 22*, Fillion rend *fíliæ* par « ses rameaux » : gardé. Deux conclusions ajoutées : `per-dominum-eiusdem` (oraisons qui nomment le Saint-Esprit) et `passion` (collecte de la messe de la Passion). Reproduits tels que le Missel les imprime : *nequándo* (toute nécessité), *bracchiórum* (épître de saint Joseph), la collecte des Anges, ponctuée autrement que le 29 septembre. Coquilles évidentes non reproduites : *da nobis ; eórum* (collecte des Apôtres ; le Missel imprime *da nobis eórum* le 28 octobre) ; *Domine* sans accent ; *offeréntes,quǽsumus* (espace omise, secrète du 22 août). La bénédiction nuptiale est signalée par une rubrique, sans son texte ; les oraisons *Pro gratiárum actióne* ne sont pas jointes ; les saints Timothée et ses compagnons, commémorés le 22 août, sont omis. |
| lot exceptionnel, étape A | 23/12/2026 | `11-02-defunts-1`, `11-02-defunts-2`, `11-02-defunts-3`, `defunts-obseques`, `defunts-anniversaire`, `defunts-quotidienne`, `votive-election-du-pape`, `votive-couronnement-du-pape`, `votive-anniversaire-de-l-eveque`, `votive-profession-des-religieux`, `votive-profession-des-religieuses`, `votive-garder-les-vocations`, `votive-vocations-religieuses`, `votive-defense-de-l-eglise`, `votive-temps-de-guerre`, `votive-epidemie`, `votive-bonne-mort`, `france-sainte-jeanne-d-arc`, `france-saint-vincent-de-paul`, `france-saint-jean-marie-vianney` ; aucun commun | 379 corrections du latin. Lectures de Fillion révisées : *Jean 5*, *6* (deux passages) et *11* ; *2 Machabées 12* ; *1 Thessaloniciens 4* (versets 13-18 selon l'imprimé, 12-17 dans Fillion) ; *Hébreux 4-5* ; *1 Pierre 1* ; *Philippiens 3* ; *Marc 10* ; *1 Corinthiens 7* ; *Éphésiens 4* ; *Luc 9* et *21* ; *Esther 13* ; *Jérémie 42* ; *Matthieu 24* ; *2 Rois 24* ; *Sagesse 8* ; *Ézéchiel 33*. Le *Dies iræ* est écrit une fois, à la première messe du 2 novembre ; les cinq autres messes des défunts y renvoient. Sa traduction et celle des chants des défunts reprennent celles des Chants (`missa-pro-defunctis`), strophe et texte ajustés au Missel. Les *Oratiónes divérsæ pro defúnctis* nos 1 à 17 sont les textes `autres` de la messe quotidienne. À sainte Jeanne d'Arc, le Missel renvoie pour l'évangile au commun d'un martyr (deuxième messe) ; le texte de ce commun est donné en entier, sans commun à ajouter. Alléluia pascal de la profession des religieux : le Missel n'imprime pas le verset du Psaume 132 ; la référence porte le verset 1. Reproduits tels que le Missel les imprime : *pænis* (offertoire des défunts), *quǽcumque* (évangile des obsèques ; *quæcúmque* ailleurs), *Dómini mei* à l'alléluia de la profession des religieux et *Dómini nostri* au temps pascal, *confirmári dignéris* (postcommunion de la bonne mort ; *confirmáre* à la messe des malades). Coquilles évidentes non reproduites : *mereántus* pour *mereántur* (trait, messe d'anniversaire) ; *áratrum* pour *arátrum* (Luc 9, 62) ; *inven ámus* (épître de l'élection) ; virgule omise après *tuum N.* aux postcommunions du couronnement et de l'évêque. L'astérisque de reprise des répons des défunts est omis ; la reprise est écrite en entier. |

### Corrections du latin du propre (base → Missel de 1962)

Une ligne par pièce ; chemin de la pièce dans les données (`lectures.0.lecon` : première leçon).

| Messe | Pièce | Corrections |
|---|---|---|
| `quatre-temps-avent-samedi` | `lectures.0.lecon` | `salvatórem et propugnatórem` → `salvatórem, et propugnatórem` ; `hóstiis et in munéribus` → `hóstiis, et in munéribus` ; `revertántur` → `reverténtur` ; `Dóminus, Deus noster` → `Dóminus Deus noster` |
| `quatre-temps-avent-samedi` | `lectures.0.oraison` | `iugo et vetústa` → `iugo ex vetústa` |
| `quatre-temps-avent-samedi` | `lectures.1.lecon` | `ínvia, ei exsultábit` → `ínvia, et exsultábit` ; `Carméli et Saron` → `Carméli, et Saron` |
| `quatre-temps-avent-samedi` | `lectures.2.lecon` | `Ecce, Deus vester` → `Ecce Deus vester` ; `bráchium` → `brácchium` ; `bráchio` → `brácchio` ; `Dóminus, Deus noster` → `Dóminus Deus noster` |
| `quatre-temps-avent-samedi` | `lectures.2.graduel` | `Dómine, Deus virtútum` → `Dómine Deus virtútum` |
| `quatre-temps-avent-samedi` | `lectures.2.oraison` | `Prǽsta` → `Præsta` ; `sollémnitas et præséntis` → `solémnitas, et præséntis` |
| `quatre-temps-avent-samedi` | `lectures.3.lecon` | `subiíciam` → `subíciam` ; `abscónditos et arcána` → `abscónditos, et arcána` ; `ut scias, quia` → `ut scias quia` ; `lucem et creans` → `lucem, et creans` ; `pacem et creans` → `pacem, et creans` ; `gérminet Salvatórem` → `gérminet salvatórem` |
| `quatre-temps-avent-samedi` | `lectures.4.lecon` | `Azaría et sóciis` → `Azaría, et sóciis` ; `incéndit, quos répperit iuxta fornácem de Chaldǽis, minístros` → `incéndit quos réperit iuxta fornácem de Chaldǽis minístros` |
| `quatre-temps-avent-samedi` | `lectures.4.hymne` | `Dómine, Deus patrum` → `Dómine Deus patrum` ; `laudábilis et gloriósus` → `laudábilis, et gloriósus` ; `laudábile et gloriósum` → `laudábile, et gloriósum` ; `laudábili et glorióso` → `laudábili, et glorióso` ; `ventórum et super` → `ventórum, et super` ; `Ángeli et Sancti tui. Et laudent te et gloríficent` → `Ángeli, et Sancti tui. Et laudent te, et gloríficent` ; `Amen. Et laudábilis, et gloriósus` → `Amen. Et laudábili, et glorióso` |
| `quatre-temps-avent-samedi` | `epitre` | `supra omne, quod dícitur Deus aut quod` → `supra omne quod dícitur Deus, aut quod` ; `osténdens se, tamquam` → `osténdens se tamquam` ; `retinétis, quod, cum` → `retinétis, quod cum` ; `detíneat, scitis, ut` → `detíneat scitis, ut` ; `tantum ut, qui tenet` → `tantum ut qui tenet` |
| `quatre-temps-avent-samedi` | `evangile` | `Iturǽæ et Trachonítidis` → `Iturǽæ, et Trachonítidis` ; `Isaíæ Prophétæ` → `Isaíæ prophétæ` ; `mons et collis` → `mons, et collis` |
| `quatre-temps-avent-samedi` | `offertoire` | `sanctus et Salvátor` → `sanctus, et salvátor` |
| `quatre-temps-avent-samedi` | `secrete` | `profíciant et salúti` → `profíciant, et salúti` |
| `quatre-temps-avent-samedi` | `postcommunion` | `Dómine, Deus noster` → `Dómine Deus noster` ; `fácias et futúrum` → `fácias, et futúrum` |
| `dimanche-4-avent` | `epitre` | `iúdicer aut ab humáno` → `iúdicer, aut ab humáno` |
| `dimanche-4-avent` | `graduel` | `ómnibus, qui ínvocant` → `ómnibus qui ínvocant` |
| `dimanche-4-avent` | `evangile` | `Iturǽæ et Trachonítidis` → `Iturǽæ, et Trachonítidis` ; `Isaíæ Prophétæ` → `Isaíæ prophétæ` ; `mons et collis` → `mons, et collis` |
| `dimanche-4-avent` | `offertoire` | `plena ; Dóminus` → `plena : Dóminus` |
| `dimanche-4-avent` | `secrete` | `profíciant et salúti` → `profíciant, et salúti` |
| `dimanche-4-avent` | `postcommunion` | `ut, cum frequentatióne` → `ut cum frequentatióne` |
| `noel-nuit` | `epitre` | `ut, abnegántes impietátem et` → `ut abnegántes impietátem, et` ; `sóbrie et iuste et pie` → `sóbrie, et iuste, et pie` ; `spem et advéntum` → `spem, et advéntum` ; `lóquere et exhortáre` → `lóquere, et exhortáre` ; `Iesu, Dómino` → `Iesu Dómino` |
| `noel-nuit` | `graduel` | `splendóribus Sanctórum` → `splendóribus sanctórum` |
| `noel-nuit` | `evangile` | `dies, ut páreret` → `dies ut páreret` ; `Deum et dicéntium` → `Deum, et dicéntium` |
| `noel-nuit` | `offertoire` | `cæli et exsúltet` → `cæli, et exsúltet` |
| `noel-nuit` | `communicantes` | `diem sacratíssimum celebrántes, quo` → `noctem sacratíssimam celebrántes, qua` ; `Christi : sed` → `Christi :` |
| `noel-nuit` | `communion` | `splendóribus Sanctórum` → `splendóribus sanctórum` |
| `noel-nuit` | `postcommunion` | `Dómine, Deus noster` → `Dómine Deus noster` |
| `noel-aurore` | `epitre` | `nos fecit, per lavácrum` → `nos fecit per lavácrum` ; `Christum, Salvatórem` → `Christum Salvatórem` ; `ut, iustificáti` → `ut iustificáti` ; `Iesu, Dómino` → `Iesu Dómino` |
| `noel-aurore` | `graduel` | `Benedíctus, qui venit` → `Benedíctus qui venit` |
| `noel-aurore` | `evangile` | `festinántes, et invenérunt Maríam, et Ioseph, et Infántem` → `festinántes : et invenérunt Maríam et Ioseph, et infántem` ; `de Púero hoc` → `de púero hoc` ; `pastóres, glorificántes et laudántes` → `pastóres glorificántes, et laudántes` ; `audíerant et víderant` → `audíerant, et víderant` |
| `noel-aurore` | `communion` | `sanctus et Salvátor` → `sanctus, et salvátor` |
| `noel-aurore` | `postcommunion` | `réppulit` → `répulit` |
| `noel-jour` | `introit` | `nomen eius magni` → `nomen eius, magni` |
| `noel-jour` | `epitre` | `in Prophétis` → `in prophétis` ; `substántia ? eius` → `substántiæ eius` ; `Primogénitum` → `primogénitum` ; `iustítiam et odísti` → `iustítiam, et odísti` |
| `noel-jour` | `offertoire` | `cæli et tua` → `cæli, et tua` ; `terrárum et plenitúdinem` → `terrárum, et plenitúdinem` |
| `noel-jour` | `communicantes` | `Christi : sed` → `Christi :` |
| `dimanche-octave-noel` | `introit` | `Sermo tuus` → `sermo tuus` |
| `dimanche-octave-noel` | `epitre` | `et nos, cum essémus` → `et nos cum essémus` |
| `dimanche-octave-noel` | `evangile` | `María Mater` → `María mater` ; `Maríam Matrem` → `Maríam matrem` ; `ruínam et in` → `ruínam, et in` ; `signum, cui` → `signum cui` |
| `dimanche-octave-noel` | `communion` | `Púerum et Matrem` → `púerum, et matrem` ; `ánimam Púeri` → `ánimam púeri` |
| `careme-1-lundi` | `introit` | `Dóminum, Deum nostrum` → `Dóminum Deum nostrum` |
| `careme-1-lundi` | `collecte` | `nos, Deus, salutáris` → `nos, Deus salutáris` |
| `careme-1-lundi` | `graduel` | `Dómine, Deus virtútum` → `Dómine Deus virtútum` |
| `careme-1-lundi` | `trait` | `nos, Deus, salutáris` → `nos, Deus salutáris` |
| `careme-1-lundi` | `evangile` | `manducáre ; sitívi` → `manducáre : sitívi` ; `bíbere ; hospes` → `bíbere : hospes` ; `potum ; hospes` → `potum : hospes` ; `me ; nudus` → `me : nudus` ; `me ; infírmus` → `me : infírmus` ; `me ; in cárcere` → `me : in cárcere` ; `pávimus te ; sitiéntem` → `pávimus te : sitiéntem` ; `collégimus te ? aut nudum` → `collégimus te : aut nudum` ; `infírmus et in cárcere` → `infírmus, et in cárcere` ; `Amen, dico` → `Amen dico` ; `diábolo et ángelis` → `diábolo, et ángelis` |
| `careme-1-lundi` | `communion` | `Amen, dico` → `Amen dico` |
| `commun-docteurs` | `epitre` | `ipsíus et regnum` → `ipsíus, et regnum` ; `desidéria, coacervábunt` → `desidéria coacervábunt` |
| `commun-docteurs` | `epitre.autres.0` | `intelligéntiæ` → `intellegéntiæ` |
| `commun-docteurs` | `temps_pascal.alleluia` | `índuit eum.` → `índuit eum. Allelúia.` |
| `commun-docteurs` | `evangile` | `ómnibus, qui in domo` → `ómnibus qui in domo` ; `legem aut prophétas` → `legem, aut prophétas` ; `Amen, quippe` → `Amen quippe` ; `unum aut unus` → `unum, aut unus` ; `fécerit et docúerit` → `fécerit, et docúerit` |
| `commun-docteurs` | `communion` | `servus et prudens` → `servus, et prudens` ; `dóminus super` → `Dóminus super` |
| `12-21-saint-thomas` | `introit` | `probásti me et cognovísti` → `probásti me, et cognovísti` ; `sessiónem meam et resurrectiónem` → `sessiónem meam, et resurrectiónem` |
| `12-21-saint-thomas` | `collecte` | `sollemnitátibus` → `solemnitátibus` |
| `12-21-saint-thomas` | `epitre` | `hóspites et ádvenæ` → `hóspites, et ádvenæ` ; `sanctórum et doméstici` → `sanctórum, et doméstici` ; `Apostolórum et Prophetárum` → `Apostolórum, et Prophetárum` |
| `12-21-saint-thomas` | `evangile` | `ei alii` → `ei álii` ; `Nisi videro` → `Nisi vídero` ; `Deinde` → `Deínde` ; `Inter dígitum` → `Infer dígitum` ; `Respóndit Thomas et dixit ei : Dóminus meus et Deus` → `Respóndit Thomas, et dixit ei : Dóminus meus, et Deus` ; `Quia vidisti` → `Quia vidísti` ; `beáti, qui non` → `beáti qui non` |
| `12-21-saint-thomas` | `communion` | `clavórum, allelúia : et noli` → `clavórum : et noli` ; `fidélis, allelúia, allelúia.` → `fidélis.` |
| `vigile-noel` | `introit` | `véniet Dóminus et salvábit` → `véniet Dóminus, et salvábit` |
| `vigile-noel` | `collecte` | `Christum, Fílium tuum` → `Christum Fílium tuum` |
| `vigile-noel` | `epitre` | `per Prophétas suos` → `per prophétas suos` ; `Christi, Dómini nostri` → `Christi Dómini nostri` ; `obœdiéndum` → `obediéndum` |
| `vigile-noel` | `graduel` | `véniet Dóminus et salvábit` → `véniet Dóminus, et salvábit` |
| `vigile-noel` | `evangile` | `desponsáta Mater Iesu` → `desponsáta mater Iesu` ; `Ioseph autem, vir eius, cum esset iustus et nollet` → `Ioseph autem vir eius, cum esset iustus, et nollet` |
| `vigile-noel` | `offertoire` | `portas, principes, vestras` → `portas, príncipes, vestras` |
| `12-26-saint-etienne` | `introit` | `Dómine, Deus meus, quia` → `Dómine Deus meus, quia` ; `Ps. Beati` → `Ps. Beáti` |
| `12-26-saint-etienne` | `collecte` | `natalícia` → `natalítia` |
| `12-26-saint-etienne` | `epitre` | `eórum, qui erant a Cilícia` → `eórum qui erant a Cilícia` ; `fecerunt unanímiter` → `fecérunt unanímiter` ; `eiiciéntes eum extra civitatem` → `eiciéntes eum extra civitátem` ; `adolescéntis` → `adulescéntis` ; `génibus, clamávit` → `génibus clamávit` |
| `12-26-saint-etienne` | `graduel` | `Dómine, Deus meus : salvum` → `Dómine Deus meus : salvum` |
| `12-26-saint-etienne` | `evangile` | `filii Barachíæ` → `fílii Barachíæ` ; `Amen, dico` → `Amen dico` ; `quóies` → `quóties` |
| `12-26-saint-etienne` | `offertoire` | `Iudæi` → `Iudǽi` |
| `12-26-saint-etienne` | `communion` | `Iesu, accipe` → `Iesu, áccipe` |
| `12-28-saints-innocents` | `introit` | `inimicos` → `inimícos` |
| `12-28-saints-innocents` | `collecte` | `hodierna` → `hodiérna` |
| `12-28-saints-innocents` | `epitre` | `quadragínta quatuor mília` → `quadragínta quátuor mília` |
| `12-28-saints-innocents` | `evangile` | `áccipe Púerum et Matrem eius` → `áccipe púerum, et matrem eius` ; `esto ibi, usque` → `esto ibi usque` ; `quærat Púerum` → `quærat púerum` ; `accépit Púerum et Matrem eius` → `accépit púerum, et matrem eius` ; `videns, quóniam` → `videns quóniam` ; `Béthlehem et in ómnibus` → `Béthlehem, et in ómnibus` ; `tempus, quod exquisíerat` → `tempus quod exquisíerat` ; `adimplétum est, quod dictum` → `adimplétum est quod dictum` ; `Ieremíam Prophetam` → `Ieremíam prophétam` ; `plorátus et ululátus multus` → `plorátus, et ululátus multus` |
| `octave-noel` | `collecte` | `salútis ætérnæ, beátæ Maríæ virginitáte` → `salútis ætérnæ beátæ Maríæ Virginitáte` ; `humáno generi` → `humáno géneri` ; `Christum, Fílium tuum` → `Christum Fílium tuum` |
| `octave-noel` | `alleluia` | `in Prophétis` → `in prophétis` |
| `octave-noel` | `evangile` | `circumciderétur Puer` → `circumciderétur puer` ; `ab Ángelo, priúsquam` → `ab Ángelo priúsquam` |
| `nom-de-jesus` | `introit` | `terréstrium et infernórum` → `terréstrium, et infernórum` ; `Ps. Dómine, Dóminus noster` → `Ps. Dómine Dóminus noster` |
| `nom-de-jesus` | `epitre` | `Petrus, replétus` → `Petrus replétus` ; `in alio áliquo` → `in álio áliquo` ; `enim aliud nomen` → `enim áliud nomen` |
| `nom-de-jesus` | `graduel` | `Dómine, Deus noster, et cóngrega` → `Dómine Deus noster, et cóngrega` ; `Pater noster et Redémptor noster` → `pater noster, et redémptor noster` |
| `nom-de-jesus` | `offertoire` | `Dómine, Deus meus, in toto` → `Dómine Deus meus, in toto` |
| `nom-de-jesus` | `communion` | `vénient et adorábunt` → `vénient, et adorábunt` ; `solus, allelúia.` → `solus. Allelúia.` |
| `nom-de-jesus` | `postcommunion` | `titulo` → `título` |
| `epiphanie` | `introit` | `in manu eius et potéstas et impérium` → `in manu eius, et potéstas, et impérium` |
| `epiphanie` | `epitre` | `terram et calígo` → `terram, et calígo` ; `vidébis et áfflues` → `vidébis, et áfflues` |
| `epiphanie` | `graduel` | `Surge et illumináre` → `Surge, et illumináre` |
| `epiphanie` | `evangile` | `Oriénte venerunt` → `Oriénte venérunt` ; `Ubi est, qui natus` → `Ubi est qui natus` ; `Vidimus enim` → `Vídimus enim` ; `rex, turbatus est` → `rex, turbátus est` ; `omnes principes sacerdótum et scribas` → `omnes príncipes sacerdótum, et scribas` ; `nasceretur` → `nascerétur` ; `ubi erat Puer` → `ubi erat puer` ; `invenérunt Púerum cum María Matre eius, (hic genuflectitur)` → `invenérunt púerum cum María matre eius, ({hic genuflectitur})` ; `Et, apértis` → `Et apértis` ; `aurum, thus et myrrham` → `aurum, thus, et myrrham` ; `per aliam viam` → `per áliam viam` |
| `epiphanie` | `offertoire` | `reges Arabum` → `reges Árabum` |
| `epiphanie` | `secrete` | `propítius intuere` → `propítius intuére` ; `aurum, thus et myrrha profertur` → `aurum, thus, et myrrha profértur` ; `eisdem` → `eísdem` ; `Iesus Christus, fílius tuus, Dóminus noster` → `Iesus Christus Fílius tuus Dóminus noster` |
| `epiphanie` | `postcommunion` | `sollémni` → `solémni` |
| `epiphanie` | `communicantes` | `Unigénitus tuus, in tua` → `Unigénitus tuus in tua` ; `Christi : sed` → `Christi :` |
| `sainte-famille` | `introit` | `Exsúltet gáudio` → `Exsúltat gáudio` ; `virtútum ! Concupíscit` → `virtútum ! concupíscit` |
| `sainte-famille` | `collecte` | `qui, Maríæ et Ioseph` → `qui Maríæ et Ioseph` |
| `sainte-famille` | `epitre` | `vobismetípsis, si quis` → `vobismetípsis si quis` ; `docéntes et commonéntes vosmetípsos psalmis, hymnis et cánticis` → `docéntes, et commonéntes vosmetípsos, psalmis, hymnis, et cánticis` ; `per Iesum Christum, Dóminum nostrum.` → `per ipsum.` |
| `sainte-famille` | `graduel` | `requíram : ut inhábitem` → `requíram, ut inhábitem` |
| `sainte-famille` | `evangile` | `cognátos et notos` → `cognátos, et notos` ; `audiéntem illos et interrogántem` → `audiéntem illos, et interrogántem` ; `prudéntia et respónsis` → `prudéntia, et respónsis` ; `Mater eius` → `mater eius` ; `Ecce, pater tuus et ego` → `ecce, pater tuus, et ego` ; `Quid est, quod me` → `Quid est quod me` ; `Nesciebátis, quia in his` → `nesciebátis quia in his` ; `verbum, quod locútus` → `verbum quod locútus` ; `sapiéntia et ætáte et grátia apud Deum et hómines` → `sapiéntia, et ætáte, et grátia apud Deum, et hómines` |
| `sainte-famille` | `secrete` | `Placatiónis hostiam offérimus tibi, Dómine, supplíciter ut,` → `Placatiónis hóstiam offérimus tibi, Dómine, supplíciter deprecántes : ut,` |
| `sainte-famille` | `postcommunion` | `imitári : ut in hora` → `imitári : ut, in hora` |
| `dimanche-1-epiphanie` | `introit` | `ecce, cuius impérii` → `ecce cuius impérii` |
| `dimanche-1-epiphanie` | `collecte` | `ut et, quæ agénda sunt, vídeant, et ad implénda, quæ víderint,` → `ut et quæ agénda sunt, vídeant, et ad implénda quæ víderint,` |
| `dimanche-1-epiphanie` | `epitre` | `et unicuique` → `et unicuíque` ; `Iesu, Dómino nostro.` → `Iesu Dómino nostro.` |
| `dimanche-1-epiphanie` | `graduel` | `Dóminus, Deus Israël` → `Dóminus Deus Israël` |
| `dimanche-1-epiphanie` | `evangile` | `cognátos et notos` → `cognátos, et notos` ; `templo sedéntem` → `templo, sedéntem` ; `audiéntem illos et interrogántem` → `audiéntem illos, et interrogántem` ; `Ecce, pater tuus et ego` → `Ecce, pater tuus, et ego` ; `Quid est, quod me` → `Quid est quod me` ; `Nesciebátis, quia in his` → `nesciebátis quia in his` ; `sapiéntia et ætáte et grátia apud Deum et hómines` → `sapiéntia, et ætáte, et grátia apud Deum, et hómines` |
| `dimanche-1-epiphanie` | `secrete` | `semper et múniat` → `semper, et múniat` |
| `dimanche-1-epiphanie` | `communion` | `ego et pater tuus` → `ego, et pater tuus` |
| `dimanche-1-epiphanie` | `postcommunion` | `ut, quos tuis` → `ut quos tuis` |
| `bapteme-de-notre-seigneur` | `evangile` | `ecce, qui tollit` → `ecce qui tollit` |
| `bapteme-de-notre-seigneur` | `secrete` | `Iesus Christus, Dóminus noster` → `Iesus Christus Dóminus noster` |
| `bapteme-de-notre-seigneur` | `postcommunion` | `affectu` → `afféctu` |
| `dimanche-2-epiphanie` | `evangile` | `Mater` → `mater` ; `mulier ?` → `múlier ?` ; `Implete` → `Impléte` ; `vinum fáctam` → `vinum factam` |
| `dimanche-2-epiphanie` | `offertoire` | `veníte et audíte` → `veníte, et audíte` |
| `dimanche-2-epiphanie` | `secrete` | `Oblata` → `Obláta` |
| `dimanche-2-epiphanie` | `communion` | `Implete hýdrias aqua et ferte` → `Impléte hýdrias aqua, et ferte` |
| `dimanche-2-epiphanie` | `postcommunion` | `operatio` → `operátio` |
| `septuagesime` | `epitre` | `Nescítis, quod ii, qui in` → `Nescítis quod ii qui in` ; `Omnis autem, qui in` → `Omnis autem qui in` ; `quidem, ut corruptíbilem` → `quidem ut corruptíbilem` ; `ne forte, cum áliis` → `ne forte cum áliis` ; `in nube et in mari : et omnes eándem` → `in nube, et in mari : et omnes eámdem` ; `bibérunt bibébant autem de spiritáli, consequénte eos, petra : petra autem erat Christus : sed` → `bibérunt : (bibébant autem de spiritáli, consequénte eos, petra : petra autem erat Christus) : sed` |
| `septuagesime` | `trait` | `ad te. Dómine` → `ad te, Dómine` |
| `septuagesime` | `evangile` | `hanc : Simile` → `hanc : Símile` ; `Iterum autem` → `Íterum autem` ; `arbitráti sunt, quod plus` → `arbitráti sunt quod plus` ; `fecérunt et pares` → `fecérunt, et pares` ; `diéi et æstus` → `diéi, et æstus` ; `non facio tibi` → `non fácio tibi` |
| `septuagesime` | `postcommunion` | `ut eadem et` → `ut éadem et` |
| `01-15-saint-paul-ermite` | `introit` | `nostri. ({T. P.} Allelúia, allelúia.)` → `nostri.` |
| `01-15-saint-paul-ermite` | `collecte` | `ut cuius natalítia` → `ut, cuius natalícia` |
| `01-15-saint-paul-ermite` | `epitre` | `defriménta` → `detriménta` ; `detriméntum esse propter` → `detriméntum esse, propter` ; `Christi, Dómini mei` → `Christi Dómini mei` ; `detriméntum feci et árbitror` → `detriméntum feci, et árbitror` ; `lucrifáciam et invéniar` → `lucrifáciam, et invéniar` ; `accéperim aut iam` → `accéperim, aut iam` ; `ex mórtuis : non quod` → `ex mórtuis. Non quod` |
| `01-15-saint-paul-ermite` | `graduel` | `℣. Annuntiándum` → `℣. Ad annuntiándum` |
| `01-15-saint-paul-ermite` | `evangile` | `Ita, Pater :` → `Ita Pater :` ; `novit Fílium nisi Pater : neque Patrem quis novit nisi Fílius` → `novit Fílium, nisi Pater : neque Patrem quis novit, nisi Fílius` ; `laborátis et oneráti` → `laborátis, et oneráti` ; `mitis sum et húmilis` → `mitis sum, et húmilis` ; `suáve est et onus` → `suáve est, et onus` |
| `01-15-saint-paul-ermite` | `offertoire` | `ei. ({T. P.} Allelúia.)` → `ei.` |
| `01-15-saint-paul-ermite` | `secrete` | `confídimus et futúris` → `confídimus, et futúris` |
| `01-15-saint-paul-ermite` | `communion` | `corde, allelúia, allelúia.` → `corde.` |
| `01-20-saints-fabien-et-sebastien` | `introit` | `Sanctórum tuórum` → `sanctórum tuórum` |
| `01-20-saints-fabien-et-sebastien` | `epitre` | `alii vero ludíbria et vérbera` → `álii vero ludíbria, et vérbera` ; `ínsuper et víncula et cárceres` → `ínsuper et víncula, et cárceres` ; `afflicti` → `afflícti` ; `errantes, in móntibus et spelúncis et in cavérnis` → `errántes, in móntibus, et spelúncis, et in cavérnis` ; `Iesu, Dómino nostro.` → `Iesu Dómino nostro.` |
| `01-20-saints-fabien-et-sebastien` | `graduel` | `in Sanctis suis` → `in sanctis suis` |
| `01-20-saints-fabien-et-sebastien` | `trait` | `ibant et flébant` → `ibant et flebant` |
| `01-20-saints-fabien-et-sebastien` | `evangile` | `qui vénerant, ut audírent eum et sanaréntur` → `qui vénerant ut audírent eum, et sanaréntur` ; `Et, qui vexabántur` → `Et qui vexabántur` ; `Et ipse, elevátis oculis` → `Et ipse elevátis óculis` ; `Beáti, páuperes` → `Beáti páuperes` ; `Beáti éritis, cum vos` → `Beáti éritis cum vos` ; `separáverint vos et exprobréverint` → `separáverint vos, et exprobráverint` ; `tamquam malum, propter` → `tamquam malum propter` ; `in illa die et exsultáte` → `in illa die, et exsultáte` |
| `01-20-saints-fabien-et-sebastien` | `offertoire` | `in Dómino et exsultáte` → `in Dómino, et exsultáte` |
| `01-20-saints-fabien-et-sebastien` | `postcommunion` | `Dómine, Deus noster` → `Dómine Deus noster` |
| `01-21-sainte-agnes` | `introit` | `nimis. ({T. P.} Allelúia, allelúia.)` → `nimis.` |
| `01-21-sainte-agnes` | `collecte` | `sollémnia` → `solémnia` |
| `01-21-sainte-agnes` | `epitre` | `Dómine, Rex, et collaudábo te Deum, Salvatórem meum` → `Dómine rex, et collaudábo te Deum salvatórem meum` ; `adiútor et protéctor` → `adiútor, et protéctor` ; `línguæ iníquæ et a lábiis` → `linguæ iníquæ, et a lábiis` ; `géntium, Dómine, Deus noster.` → `géntium, Dómine Deus noster.` |
| `01-21-sainte-agnes` | `graduel` | `Propter veritátem et mansuetúdinem et iustítiam` → `Propter veritátem, et mansuetúdinem, et iustítiam` |
| `01-21-sainte-agnes` | `trait` | `Veni, Sponsa Christi, áccipe coronam` → `Veni, sponsa Christi, áccipe corónam` ; `in ætérnum.` → `in ætérnum : pro cuius amóre sánguinem tuum fudísti.` ; `Dilexísti iustítiam` → `℣. Dilexísti iustítiam` ; `oleo` → `óleo` ; `Spécie tua et pulchritúdine` → `Spécie tua, et pulchritúdine` ; `procéde et regna` → `procéde, et regna` |
| `01-21-sainte-agnes` | `evangile` | `quæ, accipiéntes` → `quæ accipiéntes` ; `dormitavérunt omnes et dormiérunt` → `dormitavérunt omnes, et dormiérunt` ; `vírgines íllæ` → `vírgines illæ` ; `nobis et vobis, ite` → `nobis, et vobis, ite` ; `Amen, dico vobis` → `Amen dico vobis` ; `diem neque horam` → `diem, neque horam` |
| `01-21-sainte-agnes` | `offertoire` | `Regi Vírgines` → `Regi vírgines` ; `in lætítia et exsultatióne` → `in lætítia, et exsultatióne` ; `Dómino. ({T. P.} Allelúia.)` → `Dómino.` |
| `01-21-sainte-agnes` | `secrete` | `et, intercedénte` → `et intercedénte` |
| `01-21-sainte-agnes` | `communion` | `Dómino. ({T. P.} Allelúia.)` → `Dómino.` |
| `01-22-saints-vincent-et-anastase` | `secrete` | `nostra devotiónis` → `nostræ devotiónis` ; `honóre Iustórum` → `honóre iustórum` |
| `commun-plusieurs-martyrs-intret` | `introit` | `Sanctórum tuórum` → `sanctórum tuórum` |
| `commun-plusieurs-martyrs-intret` | `epitre` | `Iustorum` → `Iustórum` ; `æstimála` → `æstimáta` |
| `commun-plusieurs-martyrs-intret` | `graduel` | `in Sanctis suis` → `in sanctis suis` |
| `commun-plusieurs-martyrs-intret` | `alleluia` | `Córpora Sanctórum` → `Córpora sanctórum` |
| `commun-plusieurs-martyrs-intret` | `evangile` | `iniícient` → `inícient` ; `persequéntur tradéntes` → `persequéntur, tradéntes` ; `præmeditári, quemádmodum` → `præmeditári quemádmodum` ; `os et sapiéntiam, cui non potérunt resístere et contradícere` → `os, et sapiéntiam, cui non póterunt resístere, et contradícere` |
| `commun-plusieurs-martyrs-intret` | `offertoire` | `in Sanctis suis` → `in sanctis suis` |
| `commun-plusieurs-martyrs-intret` | `secrete` | `eórum, qui tibi` → `eórum qui tibi` |
| `commun-plusieurs-martyrs-intret` | `postcommunion` | `sollémnia` → `solémnia` |
| `01-25-conversion-saint-paul` | `collecte` | `néxibus liberémur :` → `néxibus liberémur.` |
| `01-25-conversion-saint-paul` | `epitre` | `minárum et cædis` → `minárum, et cædis` ; `accés sit` → `accéssit` ; `ut, si quos invenísset huius viæ viros ac mulíeres, vinctos` → `ut si quos invenísset huius viæ viros, ac mulíeres, vinctos` ; `Et tremens ac stupens` → `Et tremens, ac stupens` ; `Surge et ingrédere civitátem, et ibi dicétur tibi, quid` → `Surge, et ingrédere civitátem, et ibi dicétur tibi quid` ; `manducávit neque bibit` → `manducávit, neque bibit` ; `Surge et vade in vicum, qui vocátur` → `Surge, et vade in vicum qui vocátur` ; `ecce enim orat. Et vidit virum, Ananíam nómine, intrœúntem et imponéntem sibi manus, ut visum recipiat.` → `ecce enim, orat. (Et vidit virum, Ananíam nómine, introëúntem, et imponéntem sibi manus, ut visum recípiat).` ; `coram géntibus et régibus et fíliis` → `coram géntibus, et régibus, et fíliis` ; `Ananías et introívit` → `Ananías, et introívit` ; `ut vídeas et impleáris` → `ut vídeas, et impleáris` ; `Ei conféstim` → `Et conféstim` ; `illos dúcere ad` → `illos dúceret ad` ; `Iudæos, qui habitábant Damásci, affírmans, quóniam` → `Iudǽos, qui habitábant Damásci, affírmans quóniam` |
| `01-25-conversion-saint-paul` | `graduel` | `operátus est ei mihi` → `operátus est et mihi` |
| `01-25-conversion-saint-paul` | `alleluia` | `possídere` → `possidére` |
| `01-25-conversion-saint-paul` | `trait` | `veritátis et doctor` → `veritátis, et doctor` |
| `01-25-conversion-saint-paul` | `evangile` | `Amen, dico vobis, quod` → `Amen dico vobis, quod` |
| `01-25-conversion-saint-paul` | `communion` | `Amen, dico vobis` → `Amen dico vobis` ; `ómnia et secúti` → `ómnia, et secúti` ; `possidébitis. ({T. P.} Allelúia.)` → `possidébitis.` |
| `01-26-saint-polycarpe` | `introit` | `sancti et húmiles` → `sancti, et húmiles` |
| `01-26-saint-polycarpe` | `collecte` | `natalítia` → `natalícia` |
| `01-26-saint-polycarpe` | `epitre` | `mirári fratres` → `mirári, fratres` |
| `01-26-saint-polycarpe` | `alleluia` | `Hic est Sacérdos` → `Hic est sacérdos` |
| `01-26-saint-polycarpe` | `offertoire` | `eum. ({T. P.} Allelúia.)` → `eum.` |
| `01-26-saint-polycarpe` | `communion` | `pretióso. ({T. P.} Allelúia.)` → `pretióso.` |
| `01-26-saint-polycarpe` | `postcommunion` | `Dómine, Deus noster` → `Dómine Deus noster` |
| `01-27-saint-jean-chrysostome` | `introit` | `eum. ({T. P.} Allelúia, allelúia.)` → `eum.` |
| `01-27-saint-jean-chrysostome` | `collecte` | `méritis et doctrínis` → `méritis, et doctrínis` |
| `01-27-saint-jean-chrysostome` | `epitre` | `ipsíus et regnum` → `ipsíus, et regnum` ; `desidéria, coacervábunt` → `desidéria coacervábunt` ; `delíbor, et tempus` → `delíbor et tempus` |
| `01-27-saint-jean-chrysostome` | `alleluia` | `quóniam, cum probátus` → `quóniam cum probátus` |
| `01-27-saint-jean-chrysostome` | `trait` | `cupit nimis,` → `cupit nimis.` |
| `01-27-saint-jean-chrysostome` | `evangile` | `ómnibus, qui in domo` → `ómnibus qui in domo` ; `legem aut prophétas` → `legem, aut prophétas` ; `Amen, quippe dico` → `Amen quippe dico` ; `ióta unum aut unus` → `iota unum, aut unus` ; `fécerit et docúerit` → `fécerit, et docúerit` |
| `01-27-saint-jean-chrysostome` | `offertoire` | `multiplicábitur. ({T. P.} Allelúia.)` → `multiplicábitur.` |
| `01-27-saint-jean-chrysostome` | `communion` | `mensúram. ({T. P.} Allelúia.)` → `mensúram.` |
| `01-28-saint-pierre-nolasque` | `collecte` | `exémplum ad fidélium` → `exémplum, ad fidélium` ; `fœcundáre` → `fecundáre` |
| `commun-confesseur-non-pontife-os-iusti` | `collecte` | `ut cuius natalítia` → `ut, cuius natalícia` |
| `commun-confesseur-non-pontife-os-iusti` | `epitre` | `sine mácula, et qui` → `sine mácula : et qui` ; `qui potuit` → `qui pótuit` |
| `commun-confesseur-non-pontife-os-iusti` | `alleluia` | `quóniam, cum probátus` → `quóniam cum probátus` |
| `commun-confesseur-non-pontife-os-iusti` | `temps_pascal.alleluia` | `quóniam, cum probátus` → `quóniam cum probátus` ; `Dóminus et ornávit` → `Dóminus, et ornávit` |
| `commun-confesseur-non-pontife-os-iusti` | `evangile` | `lucernæ` → `lucérnæ` ; `ut, cum vénerit et pulsáverit` → `ut, cum vénerit, et pulsáverit` ; `amen, dico vobis` → `amen dico vobis` ; `quóniam, si sciret` → `quóniam si sciret` ; `paráti, quia, qua hora` → `paráti : quia qua hora` |
| `commun-confesseur-non-pontife-os-iusti` | `offertoire` | `Véritas mea et misericórdia` → `Véritas mea, et misericórdia` |
| `commun-confesseur-non-pontife-os-iusti` | `secrete` | `confídimus et futúris` → `confídimus, et futúris` |
| `commun-confesseur-non-pontife-os-iusti` | `communion` | `vénerit dóminus` → `vénerit Dóminus` ; `amen, dico vobis` → `amen dico vobis` |
| `commun-confesseur-non-pontife-iustus` | `collecte` | `sollemnitáte` → `solemnitáte` |
| `commun-confesseur-non-pontife-iustus` | `epitre` | `mundo et Ángelis et homínibus` → `mundo, et Ángelis, et homínibus` ; `confúndant` → `confúndam` ; `Iesu, Dómino nostro` → `Iesu Dómino nostro` |
| `commun-confesseur-non-pontife-iustus` | `secrete` | `oblátio et pro` → `oblátio, et pro` |
| `commun-confesseur-non-pontife-iustus` | `communion` | `Amen, dico vobis : quod vos, qui reliquístis ómnia et secúti` → `Amen dico vobis, quod vos, qui reliquístis ómnia, et secúti` |
| `commun-confesseur-non-pontife-iustus` | `postcommunion` | `percépimus, intercedénte` → `percépimus ; intercedénte` |
| `commun-souverains-pontifes` | `collecte` | `et, per beátum N. Summum Pontíficem` → `et per beátum N. (Mártyrem tuum atque) Summum Pontíficem` |
| `commun-souverains-pontifes` | `epitre` | `obsécro` → `óbsecro` |
| `commun-souverains-pontifes` | `graduel` | `in ecclésia plebis` → `in Ecclésia plebis` ; `misericórdiæ eius, et mirabília` → `misericórdiæ eius ; et mirabília` |
| `commun-souverains-pontifes` | `evangile` | `Alii Ioánnem Baptístam, alii autem` → `Álii Ioánnem Baptístam, álii autem` |
| `commun-souverains-pontifes` | `postcommunion` | `accípiat et in` → `accípiat ; et in` |
| `sainte-marie-samedi-noel` | `introit` | `Regi Vírgines` → `Regi vírgines` ; `exsultatióne. ({T. P.} Allelúia, allelúia.)` → `exsultatióne.` |
| `sainte-marie-samedi-noel` | `collecte` | `humáno generi præmia` → `humáno géneri prǽmia` ; `Iesum Christum, Fílium tuum` → `Iesum Christum Fílium tuum` |
| `sainte-marie-samedi-noel` | `epitre` | `salvos nos fecit, per lavácrum` → `salvos nos fecit per lavácrum` ; `Christum, Salvatórem nostrum` → `Christum Salvatórem nostrum` ; `Iesu, Dómino nostro` → `Iesu Dómino nostro` |
| `sainte-marie-samedi-noel` | `evangile` | `festinántes, et invenérunt` → `festinántes : et invenérunt` ; `et Infántem` → `et infántem` ; `de Púero hoc` → `de púero hoc` ; `pastóres, glorificántes et laudántes` → `pastóres glorificántes, et laudántes` ; `audíerant et víderant` → `audíerant, et víderant` |
| `sainte-marie-samedi-noel` | `offertoire` | `Christus, Deus noster` → `Christus Deus noster` |
| `sainte-marie-samedi-noel` | `communion` | `Fílium. ({T. P.} Allelúia.)` → `Fílium.` |
| `12-21-saint-thomas` | `postcommunion` | `et, intercedénte` → `et intercedénte` |
| `vigile-noel` | `collecte` | `Iúdicem` → `iúdicem` |
| `vigile-noel` | `secrete` | `natalítia` → `natalícia` |
| `12-26-saint-etienne` | `epitre` | `Stéphanus plenus grátia` → `Stéphanus, plenus grátia` ; `Cilícia et` → `Cilícia, et` ; `invocántem et` → `invocántem, et` |
| `12-28-saints-innocents` | `introit` | `Dómine, Dóminus` → `Dómine Dóminus` |
| `epiphanie` | `evangile` | `Béthlehem terra` → `Béthlehem, terra` ; `Iuda ; ex` → `Iuda : ex` ; `véniens staret` → `véniens, staret` |
| `epiphanie` | `secrete` | `immolátur et` → `immolátur, et` |
| `epiphanie` | `postcommunion` | `ut, quæ` → `ut quæ` |
| `sainte-famille` | `epitre` | `sancti et` → `sancti, et` ; `hæc caritátem` → `hæc, caritátem` ; `verbo aut` → `verbo, aut` |
| `01-25-conversion-saint-paul` | `introit` | `Scio, cui` → `Scio cui` ; `me et cognovísti` → `me, et cognovísti` ; `meam et resurrectiónem` → `meam, et resurrectiónem` |
| `commun-souverains-pontifes` | `postcommunion` | `ut, poténti` → `ut poténti` |
| `commun-plusieurs-martyrs-intret` | `offertoire` | `virtútem et` → `virtútem, et` |
| `sainte-marie-samedi-noel` | `epitre` | `ut, iustificáti` → `ut iustificáti` |
| `01-27-saint-jean-chrysostome` | `communion` | `servus et prudens` → `servus, et prudens` |
| `nom-de-jesus` | `epitre` | `pópuli et senióres` → `pópuli, et senióres` ; `vobis et omni` → `vobis, et omni` |
| `nom-de-jesus` | `communion` | `tu et fáciens` → `tu, et fáciens` |
| `01-21-sainte-agnes` | `trait` | `iniquitátem : proptérea` → `iniquitátem, proptérea` |
| `commun-plusieurs-martyrs-intret` | `introit` | `tuam : polluérunt` → `tuam, polluérunt` |
| `01-26-saint-polycarpe` | `offertoire` | `bráchium` → `brácchium` |
| `dimanche-4-avent` | `epitre` | `unicúique` → `unicuíque` |
| `noel-nuit` | `evangile` | `hóminibus` → `homínibus` |
| `12-26-saint-etienne` | `epitre` | `Asia` → `Ásia` |
| `octave-noel` | `collecte` | `præmia` → `prǽmia` |
| `epiphanie` | `evangile` | `Audiens` → `Áudiens` |
| `epiphanie` | `postcommunion` | `officio` → `offício` |
| `dimanche-1-epiphanie` | `epitre` | `Obsecro` → `Óbsecro` |
| `bapteme-de-notre-seigneur` | `postcommunion` | `præveni` → `prǽveni` |
| `commun-plusieurs-martyrs-intret` | `evangile` | `præsides` → `prǽsides` |
| `sainte-marie-samedi-septuagesime` | `epitre` | `Ab inítio et` → `Ab inítio, et` |
| `sainte-marie-samedi-septuagesime` | `graduel` | `es Mater Salvatóris.` → `es mater Salvatóris.` ; `℣. Virgo, Dei` → `℣. Virgo Dei` |
| `sainte-marie-samedi-septuagesime` | `offertoire` | `iustítiæ, Christus, Deus` → `iustítiæ, Christus Deus` |
| `sainte-marie-samedi-septuagesime` | `communion` | `ætérni Pátris Fílium.` → `ætérni Patris Fílium.` |
| `sainte-marie-samedi-pascal` | `introit` | `qui cælum terrámque` → `qui cælum, terrámque` ; `sǽcula sæculórum.` → `sǽcula sæculórum, allelúia, allelúia.` |
| `sainte-marie-samedi-pascal` | `epitre` | `Ab inítio et` → `Ab inítio, et` |
| `sainte-marie-samedi-pascal` | `alleluia` | `plena ; Dóminus` → `plena : Dóminus` |
| `sainte-marie-samedi-pascal` | `evangile` | `iuxta Crucem Iesu Mater eius,` → `iuxta crucem Iesu mater eius,` ; `soror Matris eius, María` → `soror matris eius María` ; `Iesus Matrem, et` → `Iesus matrem, et` ; `dicit Matri suæ` → `dicit matri suæ` ; `tuus. Deinde dicit` → `tuus. Deínde dicit` ; `Ecce Mater tua.` → `Ecce mater tua.` |
| `sainte-marie-samedi-pascal` | `offertoire` | `pérmanes Virgo. ({T. P.} Allelúia.)` → `pérmanes Virgo, allelúia.` |
| `sainte-marie-samedi-pascal` | `communion` | `Patris Fílium. ({T. P.} Allelúia.)` → `Patris Fílium, allelúia.` |
| `sainte-marie-samedi-pentecote` | `introit` | `qui cælum terrámque` → `qui cælum, terrámque` |
| `sainte-marie-samedi-pentecote` | `epitre` | `Ab inítio et` → `Ab inítio, et` |
| `sainte-marie-samedi-pentecote` | `graduel` | `es Mater Salvatóris.` → `es mater Salvatóris.` ; `℣. Virgo, Dei` → `℣. Virgo Dei` |
| `sainte-marie-samedi-pentecote` | `offertoire` | `plena ; Dóminus` → `plena : Dóminus` |
| `sainte-marie-samedi-pentecote` | `communion` | `ætérni Pátris Fílium.` → `ætérni Patris Fílium.` |
| `votive-trinite` | `introit` | `sancta Trínitas atque` → `sancta Trínitas, atque` ; `indivísa Unitas :` → `indivísa únitas :` ; `suam.` → `suam. ({T. P.} Allelúia, allelúia.)` ; `Ps. Dómine, Dóminus` → `Ps. Dómine Dóminus` |
| `votive-trinite` | `collecte` | `adoráre Unitátem :` → `adoráre unitátem :` ; `; ut, eiúsdem` → `; ut eiúsdem` |
| `votive-trinite` | `graduel` | `super Chérubim,` → `super Chérubim.` ; `sǽcula. Allelúia, allelúia.` → `sǽcula.` |
| `votive-trinite` | `alleluia` | `es, Dómine, Deus` → `es, Dómine Deus` |
| `votive-trinite` | `trait` | `Deum * Patrem` → `Deum Patrem` ; `corde et ore confitémur,` → `corde confitémur,` ; `atque benedícimus : tibi glória in sǽcula.` → `atque benedícimus.` ; `es tu et` → `es tu, et` ; `℣. R. Tibi` → `℣. Tibi` ; `sempitérna,` → `sempitérna, o beáta Trínitas.` |
| `votive-trinite` | `temps_pascal.alleluia` | `es, Dómine, Deus` → `es, Dómine Deus` ; `Spíritu.` → `Spíritu. Allelúia.` |
| `votive-trinite` | `evangile` | `me : et` → `me et` ; `sum vobis : ut,` → `sum vobis, ut,` |
| `votive-trinite` | `offertoire` | `suam.` → `suam. ({T. P.} Allelúia.)` |
| `votive-trinite` | `secrete` | `quǽsumus, Dómine, Deus` → `quǽsumus, Dómine Deus` |
| `votive-trinite` | `communion` | `Deum cæli et` → `Deum cæli, et` ; `suam.` → `suam. ({T. P.} Allelúia.)` |
| `votive-trinite` | `postcommunion` | `ánimæ, Dómine, Deus` → `ánimæ, Dómine Deus` ; `sanctæ Trinitátis eiusdémque` → `sanctæ Trinitátis, eiusdémque` ; `indivíduæ Unitátis conféssio.` → `indivíduæ unitátis conféssio.` |
| `votive-anges` | `collecte` | `miro ordine, Angelórum` → `miro órdine, Angelórum` |
| `votive-anges` | `graduel` | `Laudáte Dóminum, omnes` → `Laudáte eum, omnes` |
| `votive-anges` | `trait` | `: ministri eius, qui` → `: minístri eius qui` |
| `votive-anges` | `offertoire` | `manu sua, et` → `manu sua : et` ; `fumus aromátum in` → `fumus arómatum in` |
| `votive-saint-joseph` | `introit` | `Adiútor et` → `Adiútor, et` ; `eius sperávimus, allelúia, allelúia` → `eius sperávimus. ({T. P.} Allelúia, allelúia.)` |
| `votive-saint-joseph` | `epitre` | `víncula brachiórum et` → `víncula bracchiórum, et` ; `veníret Desidérium cóllium` → `veníret desidérium cóllium` |
| `votive-saint-joseph` | `evangile` | `est autem, cum` → `est autem cum` ; `Iesu baptizáto et` → `Iesu baptizáto, et` |
| `votive-saint-joseph` | `offertoire` | `in te, allelúia, allelúia.` → `in te. ({T. P.} Allelúia.)` |
| `votive-saint-joseph` | `communion` | `autem * génuit Ioseph, virum` → `autem génuit Ioseph virum` ; `vocátur Christus, allelúia.` → `vocátur Christus. ({T. P.} Allelúia.)` |
| `votive-saint-joseph` | `postcommunion` | `quǽsumus, Dómine, Deus` → `quǽsumus, Dómine Deus` |
| `votive-saints-pierre-et-paul` | `introit` | `probásti me et` → `probásti me, et` ; `sessiónem meam et` → `sessiónem meam, et` |
| `votive-saints-pierre-et-paul` | `collecte` | `beátum Petrum, ambulántem` → `beátum Petrum ambulántem` |
| `votive-saints-pierre-et-paul` | `epitre` | `fiébant signa et` → `fiébant signa, et` ; `multitúdo virórum ac` → `multitúdo virórum, ac` ; `in plateas eiícerent infírmos,` → `in platéas eícerent infírmos,` ; `afferéntes ægros et` → `afferéntes ægros, et` |
| `votive-saints-pierre-et-paul` | `evangile` | `relíquimus ómnia, et` → `relíquimus ómnia et` ; `: Amen, dico` → `: Amen dico` |
| `votive-apotres` | `introit` | `probásti me et` → `probásti me, et` ; `sessiónem meam et` → `sessiónem meam, et` |
| `votive-apotres` | `collecte` | `tuos Simónem et Iudam ad` → `tuos ad` |
| `votive-apotres` | `epitre` | `in altum, captívam` → `in altum captívam` ; `autem pastóres et doctóres, ad` → `autem pastóres, et doctóres ad` |
| `votive-apotres` | `trait` | `Eúntes ibant et` → `Eúntes ibant, et` |
| `votive-apotres` | `evangile` | `: Amen, dico` → `: Amen dico` ; `aut agros, propter` → `aut agros propter` |
| `votive-apotres` | `secrete` | `tuórum Simónis et Iudæ perpétuam` → `tuórum perpétuam` ; `mystériis expiati, dígnius` → `mystériis expiáti, dígnius` |
| `votive-apotres` | `postcommunion` | `tuis Simóne et Iuda, quæ` → `tuis ; quæ` |
| `votive-apotres` | `temps_pascal.alleluia` | `vos elegi de` → `vos elégi de` |
| `votive-apotres` | `temps_pascal.offertoire` | `et generatióne.` → `et generatióne, allelúia, allelúia.` |
| `votive-apotres` | `temps_pascal.communion` | `verba eórum.` → `verba eórum, allelúia, allelúia.` |
| `votive-apotres` | `collecte.autres.0` | `beátus Andréas Apóstolus` → `beátus {N.} Apóstolus` |
| `votive-apotres` | `secrete.autres.0` | `Sacrificium nostrum` → `Sacrifícium nostrum` ; `beáti Andréæ Apóstoli` → `beáti {N.} Apóstoli` ; `honóre sollémniter exhibétur,` → `honóre solémniter exhibétur,` |
| `votive-apotres` | `postcommunion.autres.0` | `beáti Andréæ Apóstoli festivitáte lætántes` → `beáti {N.} Apóstoli memória lætántes` |
| `votive-saint-esprit` | `introit` | `orbem terrárum, allelúia :` → `orbem terrárum :` ; `et hoc quod` → `et hoc, quod` ; `habet vocis, allelúia, allelúia, allelúia.` → `habet vocis. ({T. P.} Allelúia, allelúia.)` |
| `votive-saint-esprit` | `epitre` | `eos Petrum et` → `eos Petrum, et` ; `pro ipsis, ut` → `pro ipsis ut` |
| `votive-saint-esprit` | `graduel` | `et spíritu oris` → `et Spíritu oris` |
| `votive-saint-esprit` | `alleluia` | `accénde.` → `accénde. Allelúia.` |
| `votive-saint-esprit` | `trait` | `et creabúntur, et` → `et creabúntur : et` ; `terræ. Allelúia. ({Hic genuflectitur})` → `terræ.` ; `! Allelúia. ({Hic genuflectitur})` → `!` |
| `votive-saint-esprit` | `temps_pascal.alleluia` | `et creabúntur, et` → `et creabúntur : et` ; `Allelúia. ({Hic genuflectitur})` → `Allelúia.` ; `accénde.` → `accénde. Allelúia.` |
| `votive-saint-esprit` | `evangile` | `eum veniémus et` → `eum veniémus, et` ; `eum faciémus : qui non` → `eum faciémus. Qui non` ; `docébit ómnia et` → `docébit ómnia, et` ; `cor vestrum neque` → `cor vestrum, neque` ; `formídet. Audístis, quia` → `formídet. Audístis quia` ; `: Vado et` → `: Vado, et` ; `dixi vobis, priúsquam` → `dixi vobis priúsquam` ; `: ut, cum` → `: ut cum` |
| `votive-saint-esprit` | `communion` | `erant sedéntes, allelúia :` → `erant sedéntes :` ; `Dei, allelúia, allelúia.` → `Dei, allelúia.` |
| `votive-saint-sacrement` | `introit` | `ádipe fruménti, allelúia :` → `ádipe fruménti :` ; `saturávit eos, allelúia, allelúia.` → `saturávit eos. ({T. P.} Allelúia, allelúia.)` ; `Exsultáte Deo, adiutóri` → `Exsultáte Deo adiutóri` |
| `votive-saint-sacrement` | `epitre` | `Dóminus Iesus, in` → `Dóminus Iesus in` ; `novum Testaméntum est` → `novum testaméntum est` ; `panem hunc et` → `panem hunc, et` ; `panem hunc vel` → `panem hunc, vel` ; `illo edat et` → `illo edat, et` ; `de calice bibat.` → `de cálice bibat.` ; `enim mandúcat et` → `enim mandúcat, et` ; `sibi mandúcat et` → `sibi mandúcat, et` |
| `votive-saint-sacrement` | `graduel` | `Oculi ómnium` → `Óculi ómnium` ; `témpore opportúno,` → `témpore opportúno.` ; `℣. Aperis tu` → `℣. Áperis tu` |
| `votive-saint-sacrement` | `alleluia` | `meam carnem et` → `meam carnem, et` ; `me manet et` → `me manet, et` ; `eo. Alleluia.` → `eo. Allelúia.` |
| `votive-saint-sacrement` | `trait` | `A solis ortu * usque` → `Ab ortu solis usque` ; `Veníte, * comédite` → `Veníte, comédite` ; `panem meum, et` → `panem meum : et` |
| `votive-saint-sacrement` | `temps_pascal.alleluia` | `panis. Allelúia` → `panis. Allelúia.` ; `meam carnem et` → `meam carnem, et` ; `me manet et` → `me manet, et` ; `eo. Alleluia.` → `eo. Allelúia.` |
| `votive-saint-sacrement` | `evangile` | `est cibus et` → `est cibus, et` ; `meam carnem et` → `meam carnem, et` ; `me manet et` → `me manet, et` |
| `votive-saint-sacrement` | `offertoire` | `et ideo sancti` → `et ídeo sancti` ; `nomen eius, allelúia.` → `nomen eius. ({T. P.} Allelúia.)` |
| `votive-saint-sacrement` | `communion` | `panem hunc et` → `panem hunc, et` ; `: itaque quicúmque` → `: ítaque quicúmque` ; `manducáverit panem vel` → `manducáverit panem, vel` ; `bíberit calicem Dómini` → `bíberit cálicem Dómini` ; `sánguinis Dómini, allelúia.` → `sánguinis Dómini. ({T. P.} Allelúia.)` |
| `votive-saint-sacrement` | `postcommunion` | `pretiósi Córporis et Sánguinis tui` → `pretiósi córporis et sánguinis tui` |
| `votive-jesus-christ-pretre` | `introit` | `Melchísedech. Allelúia.` → `Melchísedech. ({T. P.} Allelúia, allelúia.)` ; `Dómino meo, Sede` → `Dómino meo : Sede` |
| `votive-jesus-christ-pretre` | `trait` | `℣. Tibi, Dómine, derelíctus` → `℣. Tibi derelíctus` ; `: pupíllo tu` → `: órphano tu` |
| `votive-jesus-christ-pretre` | `temps_pascal.alleluia` | `me : propter` → `me ; propter` ; `unxit me : evangelizáre` → `unxit me, evangelizáre` ; `corde.` → `corde. Allelúia.` |
| `votive-jesus-christ-pretre` | `communion` | `novi Testaménti est` → `novi testaménti est` ; `commemoratiónem.` → `commemoratiónem. ({T. P.} Allelúia.)` |
| `votive-sainte-croix` | `introit` | `salus, vita et` → `salus, vita, et` ; `quem salváti et` → `quem salváti, et` ; `liberáti sumus, allelúia, allelúia.` → `liberáti sumus. ({T. P.} Allelúia, allelúia.)` |
| `votive-sainte-croix` | `collecte.autres.0` | `patíbulum subire voluísti,` → `patíbulum subíre voluísti,` ; `expélleres potestatem :` → `expélleres potestátem :` ; `concéde nobis fámulis` → `concéde nobis, fámulis` |
| `votive-sainte-croix` | `graduel` | `exaltávit illum : et` → `exaltávit illum, et` |
| `votive-sainte-croix` | `alleluia` | `Regem cælórum et` → `Regem cælórum, et` |
| `votive-sainte-croix` | `trait` | `Christe, * et` → `Christe, et` ; `benedícimus tibi, quia` → `benedícimus tibi : quia` ; `mundum. ; ;95` → `mundum.` ; `Crucem * adorámus,` → `Crucem adorámus,` ; `benedícta, * quæ` → `benedícta, quæ` ; `Regem cælórum et Dóminum, allelúia.` → `Regem cælórum, et Dóminum.` |
| `votive-sainte-croix` | `temps_pascal.alleluia` | `Regem cælórum et` → `Regem cælórum, et` |
| `votive-sainte-croix` | `offertoire` | `plebem tuam per` → `plebem tuam, per` ; `sacrifícium nostrum, allelúia.` → `sacrifícium nostrum. ({T. P.} Allelúia.)` |
| `votive-sainte-croix` | `communion` | `Deus noster, allelúia.` → `Deus noster. ({T. P.} Allelúia.)` |
| `votive-sainte-croix` | `postcommunion` | `nobis, Dómine, Deus noster : et, quos` → `nobis, Dómine Deus noster, et quos` |
| `votive-passion` | `introit` | `ad moretemm mortem` → `ad mortem, mortem` ; `autem crucis :` → `autem Crucis :` ; `est susper omne` → `est super omne` ; `Ps. Misericordias Dómini` → `Ps. Misericórdias Dómini` ; `in æternum cantabo in generationem et generationem.` → `in ætérnum cantábo : in generatiónem et generatiónem.` |
| `votive-passion` | `collecte` | `Patris descendisti, et` → `Patris descendísti, et` ; `nostrórum fudisti :` → `nostrórum fudísti :` ; `: Veníte benedícti` → `: Veníte, benedícti` |
| `votive-passion` | `epitre` | `domum David et` → `domum David, et` ; `ad me quem confixérunt, et` → `ad me, quem confixérunt : et` ; `die illa, magnus` → `die illa magnus` |
| `votive-passion` | `graduel` | `cor meum et` → `cor meum, et` |
| `votive-passion` | `alleluia` | `Patri obœdiens, ductus` → `Patri obédiens, ductus` ; `agnus mansúetus ad` → `agnus mansuétus ad` |
| `votive-passion` | `temps_pascal.alleluia` | `Patri obœdiens, ductus` → `Patri obédiens, ductus` ; `agnus mansúetus ad` → `agnus mansuétus ad` |
| `votive-passion` | `evangile` | `Sciens Iesus, quia` → `Sciens Iesus quia` ; `Parascéve erat), ut` → `Parascéve erat) ut` ; `ille sábbati), rogavérunt` → `ille sábbati) rogavérunt` ; `eórum crura et` → `eórum crura, et` ; `fregérunt crura et` → `fregérunt crura, et` ; `exívit sanguis et` → `exívit sanguis, et` |
| `votive-passion` | `secrete` | `Dómine, sacrifícium, intercedénte` → `Dómine, sacrifícium intercedénte` ; `nos semper et` → `nos semper, et` |
| `votive-passion` | `communion` | `manus meas et` → `manus meas, et` |
| `votive-passion` | `postcommunion` | `; ut, post` → `; ut post` |
| `votive-sacre-coeur` | `introit` | `fame. (Alleluia, alleluia.)` → `fame.` ; `in Dómino : rectos` → `in Dómino, rectos` |
| `votive-sacre-coeur` | `collecte` | `; ut, illi` → `; ut illi` |
| `votive-sacre-coeur` | `epitre` | `: Mihi, ómnium` → `: Mihi ómnium` ; `sanctórum mínimo, data` → `sanctórum mínimo data` ; `divítias Christi, et` → `divítias Christi : et` ; `in Deo, qui` → `in Deo qui` ; `sapiéntia Dei, secúndum` → `sapiéntia Dei : secúndum` ; `præfinitiónem sæculórum, quam` → `præfinitiónem sæculórum quam` ; `Christo Iesu, Dómino` → `Christo Iesu Dómino` ; `cælis ei in` → `cælis et in` ; `terra nominátur, ut` → `terra nominátur : ut` ; `det vobis, secúndum` → `det vobis secúndum` ; `interiórem hóminem, Christum` → `interiórem hóminem : Christum` ; `et fundáti, ut póssitis comprehéndere cum` → `et fundáti : ut possítis comprehéndere, cum` |
| `votive-sacre-coeur` | `graduel` | `rectus Dóminus : propter` → `rectus Dóminus, propter` ; `Díriget mansúetos in` → `Díriget mansuétos in` |
| `votive-sacre-coeur` | `alleluia` | `℣. Allelúia, allelúia. Tóllite` → `℣. Tóllite` ; `super vos, et` → `super vos et` |
| `votive-sacre-coeur` | `trait` | `Dóminus, longánimis, et` → `Dóminus, longánimis et` ; `multum miséricors,` → `multum miséricors.` |
| `votive-sacre-coeur` | `temps_pascal.alleluia` | `℣. Allelúia, allelúia. Tóllite` → `℣. Tóllite` ; `super vos, et` → `super vos et` ; `qui laborátis, et` → `qui laborátis et` |
| `votive-sacre-coeur` | `evangile` | `: Iudǽi - quóniam` → `: Iudǽi, quóniam` ; `erat, - ut` → `erat, ut` ; `córpora sábbato - erat` → `córpora sábbato, erat` ; `sábbati, - rogavérunt Pilátum, ut` → `sábbati, rogavérunt Pilátum ut` ; `eórum crura, et` → `eórum crura et` ; `ergo mílites : et` → `ergo mílites, et` ; `et alteríus, qui` → `et altérius qui` ; `eius crura, sed` → `eius crura : sed` ; `qui vidit, testimónium` → `qui vidit testimónium` ; `íterum alia Scriptúra` → `íterum ália Scriptúra` |
| `votive-sacre-coeur` | `offertoire` | `et misériam : et sustínui, qui` → `et misériam, et sustínui qui` ; `mecum contristarétur, et` → `mecum contristarétur et` ; `fuit : consolántem` → `fuit ; consolántem` ; `me quæsívi, et` → `me quæsívi et` |
| `votive-sacre-coeur` | `temps_pascal.offertoire` | `meus, volui, et` → `meus, vólui et` ; `Cordis mei, allelúia.` → `Cordis mei. Allelúia.` |
| `votive-sacre-coeur` | `temps_pascal.communion` | `et bibat, allelúia, allelúia.` → `et bibat. Allelúia, allelúia.` |
| `votive-sacre-coeur` | `postcommunion` | `fervórem : quo` → `fervórem ; quo` ; `suavitáte percépta ; discámus` → `suavitáte percépta, discámus` |
| `votive-epoux` | `offertoire` | `Dómine ; dixi` → `Dómine : dixi` ; `Deus meus, in` → `Deus meus : in` ; `mea.` → `mea. ({T. P.} Allelúia.)` |
| `votive-vocations` | `introit` | `hóminum.` → `hóminum. ({T. P.} Allelúia, allelúia.)` |
| `votive-vocations` | `alleluia` | `℣. Beáti, qui` → `℣. Beáti qui` |
| `votive-vocations` | `trait` | `! Concupíscit, et` → `! Concupíscit et` |
| `votive-vocations` | `temps_pascal.alleluia` | `℣. Beáti, qui` → `℣. Beáti qui` ; `℣. Floréte, flores, quasi` → `℣. Floréte flores quasi` ; `date odórem, et` → `date odórem et` ; `suis.` → `suis. Allelúia.` |
| `votive-vocations` | `evangile` | `Quid quæritis ?` → `Quid quǽritis ?` ; `Rabbi - quod dícitur` → `Rabbi (quod dícitur` ; `interpretátum Magíster -, ubi` → `interpretátum Magíster), ubi` ; `: Veníte et` → `: Veníte, et` ; `vidéte. Venérunt et vidérunt, ubi` → `vidéte. Venérunt, et vidérunt ubi` ; `illo : hora` → `illo ; hora` ; `autem Andréas, frater` → `autem Andréas frater` ; `Simónis Petri, unus` → `Simónis Petri unus` ; `a Ioánne et` → `a Ioánne, et` ; `Messíam - quod est` → `Messíam (quod est` ; `interpretátum Christus -. Et` → `interpretátum Christus). Et` ; `Iona : tu` → `Iona ; tu` ; `In crastínum vóluit` → `In crástinum vóluit` ; `in Galilæam, et` → `in Galilǽam, et` ; `scripsit Moyses in` → `scripsit Móyses in` ; `et Prophétæ, invénimus Iesum, fílium Ioseph, a` → `et prophétæ, invénimus Iesum fílium Ioseph a` ; `: Veni et` → `: Veni, et` ; `? Respóndit Iesus et dixit` → `? Respóndit Iesus, et dixit` ; `ei Nathánaël et` → `ei Nathánaël, et` ; `Respóndit Iesus et` → `Respóndit Iesus, et` ; `Amen, amen, dico` → `Amen, amen dico` ; `Dei ascendéntes et` → `Dei ascendéntes, et` |
| `votive-propagation-de-la-foi` | `collecte` | `Dóminum nostrum.` → `Dóminum nostrum :` |
| `votive-propagation-de-la-foi` | `epitre` | `Dómine. Innova signa,` → `Dómine. Ínnova signa,` ; `Glorífica manum et bráchium dextrum.` → `Glorífica manum, et brácchium dextrum.` |
| `votive-propagation-de-la-foi` | `evangile` | `omnes civitátes et` → `omnes civitátes, et` ; `omnem languórem et` → `omnem languórem, et` ; `erant vexáti et` → `erant vexáti, et` |
| `votive-propagation-de-la-foi` | `secrete` | `Protéctor noster, áspice,` → `Protéctor noster áspice,` ; `et fac, ut` → `et fac ; ut` ; `loco sacrificétur, et` → `loco sacrificétur et` |
| `votive-propagation-de-la-foi` | `postcommunion` | `; ut hoc` → `; ut, hoc` |
| `votive-unite-de-l-eglise` | `introit` | `Salvos fac nos, Dómine, Deus` → `Salvos nos fac, Dómine Deus` ; `in glória tua.` → `in laude tua. ({T. P.} Allelúia, allelúia.)` |
| `votive-unite-de-l-eglise` | `alleluia` | `: * lauda` → `: lauda` ; `Sion.` → `Sion. Allelúia.` |
| `votive-unite-de-l-eglise` | `temps_pascal.alleluia` | `: * lauda` → `: lauda` ; `Sion.` → `Sion. Allelúia.` ; `tuos pacem : * et` → `tuos pacem, et` ; `te.` → `te. Allelúia.` |
| `votive-paix` | `introit` | `servi tui et` → `servi tui, et` ; `tuæ Israël` → `tuæ Israël. ({T. P.} Allelúia, allelúia.)` |
| `votive-paix` | `graduel` | `virtúte tua : et` → `virtúte tua, et` |
| `votive-paix` | `alleluia` | `: * lauda` → `: lauda` ; `Sion.` → `Sion. Allelúia.` |
| `votive-paix` | `temps_pascal.alleluia` | `: * lauda` → `: lauda` ; `Sion.` → `Sion. Allelúia.` ; `tuos pacem : * et` → `tuos pacem, et` ; `te.` → `te. Allelúia.` |
| `votive-paix` | `offertoire` | `: ómnia, quæcúmque` → `: ómnia quæcúmque` ; `terra.` → `terra. ({T. P.} Allelúia.)` |
| `votive-paix` | `secrete` | `ut pax, a` → `ut pax a` |
| `votive-paix` | `communion` | `relínquo vobis, allelúia :` → `relínquo vobis :` ; `vobis, allelúia, allelúia.` → `vobis, dicit Dóminus. ({T. P.} Allelúia.)` |
| `votive-paix` | `postcommunion` | `confídimus, beáti Irenæi Mártyris tui atque Pontíficis intercessióne, nullius hostilitátis` → `confídimus, nullíus hostilitátis` |
| `votive-remission-des-peches` | `introit` | `odísti eórum quæ fecísti, dissímulans` → `odísti eórum, quæ fecísti : dissímulans` ; `propter pæniténtiam et` → `propter pæniténtiam, et` ; `es Dóminus, Deus noster` → `es Dóminus Deus noster. ({T. P.} Allelúia, allelúia.)` |
| `votive-remission-des-peches` | `graduel` | `peccátis nostris : ne` → `peccátis nostris, ne` ; `nos, Deus, salutáris` → `nos, Deus salutáris` |
| `votive-remission-des-peches` | `alleluia` | `et pátiens, numquid iráscitur per` → `et pátiens : numquid irascétur per` |
| `votive-remission-des-peches` | `trait` | `propitiátio est, et` → `propitiátio est : et` |
| `votive-remission-des-peches` | `temps_pascal.alleluia` | `et pátiens, numquid iráscitur per` → `et pátiens : numquid irascétur per` |
| `votive-remission-des-peches` | `offertoire` | `oratiónem meam, et` → `oratiónem meam : et` ; `pervéniat. Allelúia.` → `pervéniat. ({T. P.} Allelúia.)` |
| `votive-remission-des-peches` | `secrete` | `placatiónis offérimus` → `placatiónis et laudis offérimus` |
| `votive-remission-des-peches` | `communion` | `aperiétur vobis : omnis enim` → `aperiétur vobis. Omnis enim` ; `qui pétit, áccipit` → `qui petit, áccipit` ; `pulsánti aperiétur, allelúia.` → `pulsánti aperiétur. ({T. P.} Allelúia.)` |
| `votive-voyageurs` | `introit` | `Dóminum.` → `Dóminum. ({T. P.} Allelúia, allelúia.)` ; `Dómino sperans, non` → `Dómino sperans non` |
| `votive-voyageurs` | `graduel` | `timébo mala : quóniam` → `timébo mala, quóniam` ; `Virga tua et` → `Virga tua, et` ; `tuus : ipsa` → `tuus ipsa` |
| `votive-voyageurs` | `alleluia` | `omnis iniustítia, Dómine.` → `omnis iniustítia. Allelúia.` |
| `votive-voyageurs` | `temps_pascal.alleluia` | `omnis iniustítia, Dómine.` → `omnis iniustítia. Allelúia.` |
| `votive-voyageurs` | `offertoire` | `aurem tuam, et` → `aurem tuam mihi, et` ; `Dómine.` → `Dómine. ({T. P.} Allelúia.)` |
| `votive-voyageurs` | `communion` | `tuas.` → `tuas. ({T. P.} Allelúia.)` |
| `votive-malades` | `introit` | `me.` → `me. ({T. P.} Allelúia, allelúia.)` |
| `votive-malades` | `epitre` | `Fratres :` → `Caríssimi :` ; `? Oret. Æquo` → `? oret. Æquo` ; `? Psallat. Infirmátur` → `? psallat. Infirmátur` ; `? Indúcat presbýteros ecclésiæ, et` → `? indúcat presbýteros Ecclésiæ, et` ; `Dómini ; et` → `Dómini : et` ; `Dóminus ; et` → `Dóminus : et` ; `pro ínvicem ut salvémini ; multum enim valet deprecátio iusti assídua.` → `pro ínvicem, ut salvémini.` |
| `votive-malades` | `graduel` | `Miserére mei, Dómine,` → `Miserére mihi, Dómine,` ; `me, Dómine,` → `me, Dómine.` |
| `votive-malades` | `alleluia` | `oratiónem meam, et` → `oratiónem meam : et` |
| `votive-malades` | `trait` | `℣. Defécit in` → `℣. Quóniam defécit in` |
| `votive-malades` | `temps_pascal.alleluia` | `oratiónem meam, et` → `oratiónem meam : et` ; `adiútus sum. Et reflóruit` → `adiútus sum : et reflóruit` ; `caro mea : et` → `caro mea, et` ; `ei.` → `ei. Allelúia.` |
| `votive-malades` | `evangile` | `Ego véniam et` → `Ego véniam, et` ; `et alii :` → `et álii :` ; `facit. Audiens autem` → `facit. Áudiens autem` ; `: Amen, dico` → `: Amen dico` ; `cum Abraham et Isaac et` → `cum Abraham, et Isaac, et` ; `regni eiiciéntur in` → `regni eiciéntur in` ; `erit fletus et` → `erit fletus, et` ; `Vade, et, sicut` → `Vade, et sicut` |
| `votive-malades` | `offertoire` | `me.` → `me. ({T. P.} Allelúia.)` |
| `votive-malades` | `communion` | `te.` → `te. ({T. P.} Allelúia.)` |
| `votive-toute-necessite` | `introit` | `perpétuum.` → `perpétuum. ({T. P.} Allelúia, allelúia.)` |
| `votive-toute-necessite` | `graduel` | `tota die, et` → `tota die : et` ; `sǽcula. Allelúia, allelúia.` → `sǽcula.` |
| `votive-toute-necessite` | `alleluia` | `peccátis nostris : ne quando dicant` → `peccátis nostris, nequándo dicant` ; `?` → `? Allelúia.` |
| `votive-toute-necessite` | `trait` | `humilitátem meam et` → `humilitátem meam, et` ; `℣. Etenim univérsi,` → `℣. Étenim univérsi,` |
| `votive-toute-necessite` | `temps_pascal.alleluia` | `: ne quando dicant` → `: nequándo dicant` ; `?` → `? Allelúia.` |
| `votive-toute-necessite` | `offertoire` | `tua.` → `tua. ({T. P.} Allelúia.)` |
| `votive-toute-necessite` | `secrete` | `nos, quǽsumus. Dómine, múneris` → `nos, Dómine, quǽsumus, múneris` ; `participatióne effíciat.` → `participatióne perfíciat.` |
| `votive-toute-necessite` | `communion` | `mea.` → `mea. ({T. P.} Allelúia.)` |
| `08-22-coeur-immacule-de-marie` | `collecte` | `in Corde beátæ` → `in corde beátæ` ; `secúndum cor tuum` → `secúndum Cor tuum` |
| `08-22-coeur-immacule-de-marie` | `epitre` | `flores mei fructus` → `flores mei, fructus` |
| `08-22-coeur-immacule-de-marie` | `graduel` | `ætérnum. Allelúia, allelúia.` → `ætérnum.` |
| `08-22-coeur-immacule-de-marie` | `evangile` | `iuxta Crucem Iesu Mater eius,` → `iuxta crucem Iesu mater eius,` ; `soror Matris eius,` → `soror matris eius,` ; `Iesus Matrem, et` → `Iesus matrem, et` ; `dicit Matri suæ` → `dicit matri suæ` ; `tuus. Deinde dicit` → `tuus. Deínde dicit` ; `Ecce Mater tua.` → `Ecce mater tua.` |
| `08-22-coeur-immacule-de-marie` | `communion` | `: deinde dixit` → `: deínde dixit` |
| `08-22-coeur-immacule-de-marie` | `secrete` | `accéndat, cui Cor` → `accéndat, qui Cor` |
| `08-22-coeur-immacule-de-marie` | `postcommunion` | `Cordis sollémnia venerándo` → `Cordis solémnia venerándo` |
| `09-29-saint-michel` | `collecte` | `Deus, qui, miro ordine, Angelórum` → `Deus, qui miro órdine Angelórum` |
| `09-29-saint-michel` | `epitre` | `Significávit Deus, quæ` → `Significávit Deus quæ` ; `per Angelum suum` → `per Ángelum suum` ; `vidit. Beátus, qui legit et` → `vidit. Beátus qui legit, et` ; `in Asia. Grátia vobis et` → `in Ásia. Grátia vobis, et` ; `qui est et` → `qui est, et` ; `qui erat et` → `qui erat, et` ; `primogénitus mortuórum et` → `primogénitus mortuórum, et` ; `diléxit nos et` → `diléxit nos, et` |
| `09-29-saint-michel` | `graduel` | `interióra mea nomen` → `interióra mea, nomen` |
| `09-29-saint-michel` | `alleluia` | `in prœ́lio :` → `in prǽlio :` |
| `09-29-saint-michel` | `evangile` | `médio eórum et` → `médio eórum, et` ; `: Amen, dico` → `: Amen dico` ; `convérsi fuéritis et` → `convérsi fuéritis, et` ; `a scándalis ! Necésse` → `a scándalis. Necésse` ; `est enim, ut` → `est enim ut` ; `scándalum venit ! Si` → `scándalum venit. Si` ; `manus tua vel` → `manus tua, vel` ; `abscíde eum et proiíce abs` → `abscíde eum, et próice abs` ; `vitam ingrédi débilem vel` → `vitam íngredi débilem, vel` ; `duas manus vel` → `duas manus, vel` ; `habéntem niitti in` → `habéntem mitti in` ; `érue eum et proiice abs` → `érue eum, et próice abs` ; `ignis. Vidéte, ne` → `ignis. Vidéte ne` |
| `09-29-saint-michel` | `communion` | `hymnum dícite et` → `hymnum dícite, et` |
| `09-29-saint-michel` | `graduel.autres.0` | `Laudáte Dóminum, omnes` → `Laudáte eum, omnes` |
| `09-29-saint-michel` | `trait` | `: ministri eius, qui` → `: minístri eius qui` |
| `09-29-saint-michel` | `temps_pascal.alleluia` | `in prœ́lio :` → `in prǽlio :` ; `est mare et` → `est mare, et` |
| `11-02-defunts-1` | `collecte` | `ómnium Cónditor et Redémptor :` → `ómnium cónditor et redémptor :` ; `animábus famulórum famularúmque` → `animábus famulórum, famularúmque` |
| `11-02-defunts-1` | `epitre` | `quidem resurgámus, sed` → `quidem resurgémus, sed` ; `hoc induere incorruptiónem` → `hoc indúere incorruptiónem` ; `? Ubi est,` → `? ubi est,` |
| `11-02-defunts-1` | `trait` | `ómnium fidélium ab` → `ómnium Fidélium defunctórum ab` |
| `11-02-defunts-1` | `evangile` | `Amen, amen, dico` → `Amen, amen dico` |
| `11-02-defunts-1` | `offertoire` | `ómnium fidélium defunctórum` → `ómnium Fidélium defunctórum` ; `de pœnis inférni et` → `de pænis inférni, et` ; `sanctam :` → `sanctam : Quam olim Abrahæ promisísti, et sémini eius.` ; `* Quam` → `Quam` ; `Abrahæ promisísti et` → `Abrahæ promisísti, et` |
| `11-02-defunts-1` | `secrete` | `animábus famulórum famularúmque` → `animábus famulórum, famularúmque` |
| `11-02-defunts-1` | `communion` | `* Cum` → `Cum` |
| `11-02-defunts-1` | `postcommunion` | `Dómine, famulórum famularúmque` → `Dómine, famulórum, famularúmque` |
| `11-02-defunts-2` | `collecte` | `animábus famulórum famularúmque` → `animábus famulórum, famularúmque` ; `quiétis beatitúdinem et` → `quiétis beatitúdinem, et` |
| `11-02-defunts-2` | `epitre` | `resurrectióne cógitans, nisi enim` → `resurrectióne cógitans (nisi enim` ; `supérfluum viderétur et` → `supérfluum viderétur, et` ; `pro mórtuis :` → `pro mórtuis) :` ; `quia considerábat, quod` → `quia considerábat quod` ; `Sancta ergo et` → `Sancta ergo, et` ; `pro defunctis exoráre,` → `pro defúnctis exoráre,` |
| `11-02-defunts-2` | `trait` | `ómnium fidélium ab` → `ómnium Fidélium defunctórum ab` |
| `11-02-defunts-2` | `evangile` | `non eiíciam foras` → `non eíciam foras` ; `videt Fílium et` → `videt Fílium, et` |
| `11-02-defunts-2` | `offertoire` | `ómnium fidélium defunctórum` → `ómnium Fidélium defunctórum` ; `de pœnis inférni et` → `de pænis inférni, et` ; `sanctam :` → `sanctam : Quam olim Abrahæ promisísti, et sémini eius.` ; `* Quam` → `Quam` ; `Abrahæ promisísti et` → `Abrahæ promisísti, et` |
| `11-02-defunts-2` | `secrete` | `animábus famulórum famularúmque` → `animábus famulórum, famularúmque` ; `laudis ; ut` → `laudis : ut` |
| `11-02-defunts-2` | `communion` | `* Cum` → `Cum` |
| `11-02-defunts-2` | `postcommunion` | `ánimæ famulórum famularúmque` → `ánimæ famulórum, famularúmque` |
| `11-02-defunts-3` | `collecte` | `véniæ largítor et` → `véniæ largítor, et` ; `ut nostræ congregatiónis fratres, propínquos et benefactóres, qui ex` → `ut ánimas famulórum, famularúmque tuárum, quæ ex` |
| `11-02-defunts-3` | `epitre` | `moriúntur. Amodo iam` → `moriúntur. Ámodo iam` |
| `11-02-defunts-3` | `trait` | `ómnium fidélium ab` → `ómnium Fidélium defunctórum ab` |
| `11-02-defunts-3` | `evangile` | `Amen, amen, dico` → `Amen, amen dico` ; `Fílii hóminis et` → `Fílii hóminis, et` ; `Qui mánducat meam carnem et` → `Qui mandúcat meam carnem, et` |
| `11-02-defunts-3` | `offertoire` | `ómnium fidélium defunctórum` → `ómnium Fidélium defunctórum` ; `de pœnis inférni et` → `de pænis inférni, et` ; `sanctam :` → `sanctam : Quam olim Abrahæ promisísti, et sémini eius.` ; `* Quam` → `Quam` ; `Abrahæ promisísti et` → `Abrahæ promisísti, et` |
| `11-02-defunts-3` | `secrete` | `animábus fratrum, propinquórum et benefactórum nostrórum, quibus` → `animábus ómnium Fidélium defunctórum, quibus` |
| `11-02-defunts-3` | `communion` | `* Cum` → `Cum` |
| `11-02-defunts-3` | `postcommunion` | `ánimæ fratrum, propinquórum et benefactórum nostrórum, pro` → `ánimæ famulórum, famularúmque tuárum, pro` |
| `defunts-obseques` | `trait` | `ómnium fidélium ab` → `ómnium Fidélium defunctórum ab` |
| `defunts-obseques` | `offertoire` | `ómnium fidélium defunctórum` → `ómnium Fidélium defunctórum` ; `de pœnis inférni et` → `de pænis inférni, et` ; `sanctam :` → `sanctam : Quam olim Abrahæ promisísti, et sémini eius.` ; `* Quam` → `Quam` ; `Abrahæ promisísti et` → `Abrahæ promisísti, et` |
| `defunts-obseques` | `communion` | `* Cum` → `Cum` |
| `defunts-anniversaire` | `collecte.autres.0` | `Deus indulgentiárum` → `Deus, indulgentiárum` ; `animábus famulórum famularúmque` → `animábus famulórum, famularúmque` |
| `defunts-anniversaire` | `epitre` | `resurrectióne cógitans, nisi enim` → `resurrectióne cógitans (nisi enim` ; `supérfluum viderétur et` → `supérfluum viderétur, et` ; `pro mórtuis :` → `pro mórtuis) :` ; `quia considerábat, quod` → `quia considerábat quod` ; `Sancta ergo et` → `Sancta ergo, et` ; `pro defunctis exoráre,` → `pro defúnctis exoráre,` |
| `defunts-anniversaire` | `trait` | `ómnium fidélium ab` → `ómnium Fidélium defunctórum ab` |
| `defunts-anniversaire` | `evangile` | `non eiíciam foras` → `non eíciam foras` ; `videt Fílium et` → `videt Fílium, et` ; `vitam ætérnam, et` → `vitam ætérnam et` |
| `defunts-anniversaire` | `offertoire` | `ómnium fidélium defunctórum` → `ómnium Fidélium defunctórum` ; `de pœnis inférni et` → `de pænis inférni, et` ; `sanctam :` → `sanctam : Quam olim Abrahæ promisísti, et sémini eius.` ; `* Quam` → `Quam` ; `Abrahæ promisísti et` → `Abrahæ promisísti, et` |
| `defunts-anniversaire` | `secrete.autres.0` | `animábus famulórum famularúmque` → `animábus famulórum, famularúmque` ; `tuárum, pro` → `tuárum, quorum hódie ánnua dies ágitur : pro` |
| `defunts-anniversaire` | `communion` | `* Cum` → `Cum` |
| `defunts-anniversaire` | `postcommunion.autres.0` | `ánimæ famulórum famularúmque` → `ánimæ famulórum, famularúmque` ; `tuárum, his` → `tuárum, quorum anniversárium depositiónis diem commemorámus ; his` |
| `defunts-quotidienne` | `collecte` | `ómnium Cónditor et Redémptor :` → `ómnium cónditor et redémptor :` ; `animábus famulórum famularúmque` → `animábus famulórum, famularúmque` |
| `defunts-quotidienne` | `collecte.autres.19` | `véniæ largítor et` → `véniæ largítor, et` |
| `defunts-quotidienne` | `epitre` | `moriúntur. Amodo iam` → `moriúntur. Ámodo iam` |
| `defunts-quotidienne` | `trait` | `ómnium fidélium ab` → `ómnium Fidélium defunctórum ab` |
| `defunts-quotidienne` | `evangile` | `Amen, amen, dico` → `Amen, amen dico` ; `Fílii hóminis et` → `Fílii hóminis, et` ; `Qui mánducat meam carnem et` → `Qui mandúcat meam carnem, et` |
| `defunts-quotidienne` | `offertoire` | `ómnium fidélium defunctórum` → `ómnium Fidélium defunctórum` ; `de pœnis inférni et` → `de pænis inférni, et` ; `sanctam :` → `sanctam : Quam olim Abrahæ promisísti, et sémini eius.` ; `* Quam` → `Quam` ; `Abrahæ promisísti et` → `Abrahæ promisísti, et` |
| `defunts-quotidienne` | `secrete` | `animábus famulórum famularúmque` → `animábus famulórum, famularúmque` |
| `defunts-quotidienne` | `secrete.autres.1` | `tuórum Pontíficum seu Sacerdótum, quas offérimus, hóstias` → `tuórum Pontíficum, seu sacerdótum, quas offérimus hóstias` |
| `defunts-quotidienne` | `secrete.autres.5` | `tuórum Pontíficum seu Sacerdótum, quas offérimus, hóstias` → `tuórum N. et N. Pontíficum, quas offérimus hóstias` ; `pontificále seu sacerdotále donásti` → `pontificále donásti` |
| `defunts-quotidienne` | `secrete.autres.9` | `tuórum Pontíficum seu Sacerdótum,` → `tuórum N. et N. Sacerdótum,` ; `quas offérimus, hóstias` → `quas offérimus hóstias` ; `sǽculo pontificále seu sacerdotále` → `sǽculo sacerdotále` |
| `defunts-quotidienne` | `secrete.autres.19` | `fratrum, propinquórum et` → `fratrum, propinquórum, et` |
| `defunts-quotidienne` | `communion` | `* Cum` → `Cum` |
| `defunts-quotidienne` | `postcommunion` | `Dómine, famulórum famularúmque` → `Dómine, famulórum, famularúmque` |
| `defunts-quotidienne` | `postcommunion.autres.1` | `tuórum Pontíficum seu Sacerdótum misericórdiæ` → `tuórum Pontíficum, seu sacerdótum, misericórdiæ` |
| `defunts-quotidienne` | `postcommunion.autres.5` | `tuórum Pontíficum seu Sacerdótum misericórdiæ` → `tuórum N. et N. Pontíficum, misericórdiæ` |
| `defunts-quotidienne` | `postcommunion.autres.9` | `tuórum Pontíficum seu Sacerdótum misericórdiæ` → `tuórum N. et N. Sacerdótum, misericórdiæ` |
| `defunts-quotidienne` | `postcommunion.autres.19` | `fratrum, propinquórum et` → `fratrum, propinquórum, et` |
| `votive-election-du-pape` | `introit` | `35 Et suscitábo mihi` → `Suscitábo mihi` ; `cor meum et` → `cor meum, et` ; `coram christo meo` → `coram Christo meo` ; `diébus.` → `diébus. ({T. P.} Allelúia, allelúia.)` |
| `votive-election-du-pape` | `epitre` | `: Omnis póntifex` → `: Adeámus cum fidúcia ad thronum grátiæ, ut misericórdiam consequámur, et grátiam inveniámus in auxílio opportúno. Omnis namque póntifex` ; `qui ígnorant et` → `qui ignórant, et` ; `ut Póntifex fíeret : sed` → `ut póntifex fíeret, sed` ; `Melchísedech.` → `Melchísedech. Qui in diébus carnis suæ preces, supplicationésque ad eum, qui possit illum salvum fácere a morte, cum clamóre válido et lácrimis ófferens, exaudítus est pro sua reveréntia.` |
| `votive-election-du-pape` | `trait` | `et Sancti tui` → `et sancti tui` ; `Propter David, servum` → `Propter David servum` |
| `votive-election-du-pape` | `evangile` | `et alium Paráclitum` → `et álium Paráclitum` ; `videt eum nec` → `videt eum, nec` ; `eum : quia` → `eum ; quia` ; `vos manébit et` → `vos manébit, et` ; `Adhuc módicum : et` → `Adhuc módicum, et` ; `vos cognoscétis, quia` → `vos cognoscétis quia` ; `mandáta mea et` → `mandáta mea, et` ; `meo : et` → `meo ; et` |
| `votive-couronnement-du-pape` | `collecte` | `tuum N.p, quem` → `tuum N., quem` |
| `votive-couronnement-du-pape` | `epitre` | `Petrus, Apóstolus` → `Petrus Apóstolus` ; `Cappadóciæ, Asiæ et Bithýniæ secúndum` → `Cappadóciæ, Ásiæ, et Bithýniæ, secúndum` ; `in obœdiéntiam, et` → `in obediéntiam, et` ; `grátia vobis et` → `grátia vobis, et` ; `Benedíctus Deus et` → `Benedíctus Deus, et` ; `hereditátem incorruptíbilem et incontaminátam et` → `hereditátem incorruptíbilem, et incontaminátam, et` ; `auro [quod per` → `auro (quod per` ; `ignem probatur] inveniátur` → `ignem probátur) inveniátur` ; `in laudem et glóriam et` → `in laudem, et glóriam, et` ; `Iesu Christi, Dómini` → `Iesu Christi Dómini` |
| `votive-couronnement-du-pape` | `temps_pascal.alleluia` | `misericórdiæ eius. et` → `misericórdiæ eius, et` |
| `votive-couronnement-du-pape` | `evangile` | `: Alii Ioánnem` → `: Álii Ioánnem` ; `Baptístam, alii autem` → `Baptístam, álii autem` ; `es Christus, Fílius` → `es Christus Fílius` |
| `votive-couronnement-du-pape` | `offertoire` | `es Petrus, et` → `es Petrus et` |
| `votive-couronnement-du-pape` | `secrete` | `tuum N.p, quem` → `tuum N., quem` |
| `votive-couronnement-du-pape` | `postcommunion` | `tuum N.p, quem` → `tuum N., quem` ; `salvet semper et` → `salvet semper, et` |
| `votive-anniversaire-de-l-eveque` | `collecte` | `tuum N.p, quem` → `tuum N., quem` ; `Ecclésiæ tuæ præésse` → `Ecclésiæ N. præésse` |
| `votive-anniversaire-de-l-eveque` | `evangile` | `Vidéte, vigiláte et` → `Vidéte, vigiláte, et` ; `: nescítis enim, quando tempus` → `: nescítis enim quando tempus` ; `proféctus réliquit domum` → `proféctus relíquit domum` ; `ianitóri præcépit, ut` → `ianitóri præcépit ut` ; `Vigiláte ergo (nescítis enim, quando` → `Vigiláte ergo, (nescítis enim quando` ; `mane) ne, cum` → `mane) ne cum` ; `: Vigilate.` → `: Vigiláte.` |
| `votive-anniversaire-de-l-eveque` | `offertoire` | `Véritas mea et` → `Véritas mea, et` |
| `votive-anniversaire-de-l-eveque` | `secrete` | `tuum N.p, quem` → `tuum N., quem` ; `Ecclésiæ tuæ præésse` → `Ecclésiæ N. præésse` |
| `votive-anniversaire-de-l-eveque` | `communion` | `: amen, dico` → `: amen dico` |
| `votive-anniversaire-de-l-eveque` | `postcommunion` | `tuum N.p, quem` → `tuum N., quem` ; `Ecclésiæ tuæ præésse` → `Ecclésiæ N. præésse` ; `salvet semper et` → `salvet semper, et` |
| `votive-profession-des-religieux` | `introit` | `Holocáustum et pro peccáto non postulásti ; tunc dixi : Ecce, vénio. In` → `In` ; `voluntátem tuam : Deus` → `voluntátem tuam, Deus` ; `meus, volui, et` → `meus, vólui, et` ; `médio Cordis mei, allelúia.` → `médio cordis mei. ({T. P.} Allelúia, allelúia.)` |
| `votive-profession-des-religieux` | `epitre` | `Christum defriménta. Verúmtamen` → `Christum detriménta. Verúmtamen` ; `detriméntum esse propter` → `detriméntum esse, propter` ; `Iesu Christi, Dómini` → `Iesu Christi Dómini` ; `mei : propter` → `mei ; propter` ; `detriméntum feci et` → `detriméntum feci, et` ; `Christum lucrifáciam et` → `Christum lucrifáciam, et` ; `Iesu : quæ` → `Iesu ; quæ` ; `in fide, ad` → `in fide ; ad` ; `illíus : configurátus` → `illíus ; configurátus` ; `eius : si` → `eius ; si` ; `ex mórtuis : non quod` → `ex mórtuis. Non quod` ; `iam accéperim aut` → `iam accéperim, aut` ; `sim : sequor` → `sim ; sequor` ; `Iesu.` → `Iesu. Fratres, ego me non árbitror comprehendísse. Unum autem, quæ quidem retro sunt oblivíscens, ad ea vero quæ sunt prióra exténdens meípsum, ad destinátum pérsequor, ad bravíum supérnæ vocatiónis Dei in Christo Iesu Dómino nostro.` |
| `votive-profession-des-religieux` | `alleluia` | `Mihi autem absit` → `Mihi absit` ; `Dómini nostri Iesu Christi : per` → `Dómini mei Iesu Christi, per` ; `mundo.` → `mundo. Allelúia.` |
| `votive-profession-des-religieux` | `trait` | `mundum * crea` → `mundum crea` ; `in me Deus,` → `in me, Deus,` |
| `votive-profession-des-religieux` | `temps_pascal.alleluia` | `Mihi autem absit gloriári, nisi` → `Mihi absit gloriári nisi` ; `Iesu Christi : per` → `Iesu Christi, per` ; `mundo.` → `mundo. Allelúia.` ; `bonum * et` → `bonum et` ; `unum.` → `unum. Allelúia.` |
| `votive-profession-des-religieux` | `evangile` | `: Dixit Iesus discípulis suis : Quisquis non recéperit regnum Dei velut párvulus, non intrábit in illud. Et compléxans párvulos et impónens manus super illos, benedicébat eos. Et cum egréssus` → `: Cum egréssus` ; `esset in` → `esset Iesus in` ; `quid fáciam, ut` → `quid fáciam ut` ; `féceris, honora patrem` → `féceris, honóra patrem` ; `diléxit eum et` → `diléxit eum, et` ; `quæcúmque habes, vende et` → `quæcúmque habes vende, et` ; `in cælo : et` → `in cælo, et` |
| `votive-profession-des-religieux` | `communion` | `Dóminus : beátus vir, qui` → `Dóminus ; beátus vir qui` ; `eo.` → `eo. ({T. P.} Allelúia.)` |
| `votive-profession-des-religieuses` | `introit` | `R. Audi,` → `Audi,` ; `pópulum tuum, et` → `pópulum tuum et` ; `domum Patris tui :` → `domum patris tui ; et concupíscet Rex decórem tuum. ({T. P.} Allelúia, allelúia.)` |
| `votive-profession-des-religieuses` | `graduel` | `verbum bonum : dico` → `verbum bonum, dico` |
| `votive-profession-des-religieuses` | `alleluia` | `lília.` → `lília. Allelúia.` |
| `votive-profession-des-religieuses` | `temps_pascal.alleluia` | `lília.` → `lília. Allelúia.` ; `℣. Beáti, qui` → `℣. Beáti qui` ; `Dómine : in` → `Dómine ; in` |
| `votive-profession-des-religieuses` | `evangile` | `: quæ, accipiéntes` → `: quæ accipiéntes` ; `óbviam sponso et` → `óbviam sponso, et` ; `dormitavérunt omnes et` → `dormitavérunt omnes, et` ; `: Ecce, sponsus` → `: Ecce sponsus` ; `vírgines íllæ, et` → `vírgines illæ, et` ; `suffíciat nobis et` → `suffíciat nobis, et` ; `: Amen, dico` → `: Amen dico` ; `nescítis diem neque` → `nescítis diem, neque` |
| `votive-garder-les-vocations` | `introit` | `quǽrite Dóminum, et` → `quǽrite Dóminum et` ; `semper.` → `semper. ({T. P.} Allelúia, allelúia.)` |
| `votive-garder-les-vocations` | `epitre` | `dilígere mundum neque ea, quæ` → `dilígere mundum, neque ea quæ` |
| `votive-garder-les-vocations` | `graduel` | `déxteram meam : et` → `déxteram meam, et` ; `Israël Deus his, qui` → `Israël Deus, his qui` |
| `votive-garder-les-vocations` | `alleluia` | `℣. Sicut olíva` → `℣. Ego sicut olíva` ; `domo Dei, speravi in` → `domo Dei ; sperávi in` ; `ætérnum : et` → `ætérnum et` ; `sǽculi. Allelúia` → `sǽculi. Allelúia.` |
| `votive-garder-les-vocations` | `trait` | `? Innocens mánibus, et mundo corde.` → `?` ; `℣. Accepit benedictionem * a Domino, et misericordiam a` → `℣. Hic accípiet benedictiónem a Dómino, et misericórdiam a` ; `Deo salutari suo ; ;23` → `Deo salutári suo.` |
| `votive-garder-les-vocations` | `temps_pascal.alleluia` | `℣. Sicut olíva` → `℣. Ego sicut olíva` ; `domo Dei, speravi in` → `domo Dei ; sperávi in` ; `ætérnum : et` → `ætérnum et` ; `sǽculi. Allelúia` → `sǽculi. Allelúia.` |
| `votive-garder-les-vocations` | `evangile` | `feréntem fructum, tollet` → `feréntem fructum tollet` ; `multum : quia` → `multum ; quia` ; `quodcúmque voluéritis, petétis,` → `quodcúmque voluéritis petétis,` ; `fiet vobis.` → `fiet vobis. In hoc clarificátus est Pater meus, ut fructum plúrimum afferátis, et efficiámini mei discípuli. Sicut diléxit me Pater, et ego diléxi vos. Manéte in dilectióne mea.` |
| `votive-garder-les-vocations` | `offertoire` | `Altíssime.` → `Altíssime. ({T. P.} Allelúia.)` |
| `votive-vocations-religieuses` | `epitre` | `: Obsecro vos` → `: Óbsecro vos` ; `omni humilitáte et` → `omni humilitáte, et` ; `Unum corpus et` → `Unum corpus, et` ; `Unus Deus et` → `Unus Deus, et` ; `super omnes et` → `super omnes, et` ; `per ómnia et` → `per ómnia, et` ; `nobis. Qui est benedíctus in sǽcula sæculórum. Amen.` → `nobis. Renovámini autem spíritu mentis vestræ, et indúite novum hóminem, qui secúndum Deum creátus est in iustítia et sanctitáte veritátis.` |
| `votive-vocations-religieuses` | `graduel` | `est Deus : ipse` → `est Deus, ipse` ; `fecit nos, et` → `fecit nos et` ; `nos. Allelúia.` → `nos.` |
| `votive-vocations-religieuses` | `trait` | `domum * Dómini` → `domum Dómini` ; `tibi. ; ;121` → `tibi.` |
| `votive-vocations-religieuses` | `temps_pascal.alleluia` | `Dóminus Deus eórum : pópulus, quem` → `Dóminus Deus, pópulus quem` ; `elégit Dóminus in` → `elégit in` ; `sibi.` → `sibi. Allelúia.` |
| `votive-vocations-religieuses` | `offertoire` | `altáre Dei, ad Deum, qui` → `altáre Dei : ad Deum qui` ; `meam.` → `meam. ({T. P.} Allelúia.)` |
| `votive-vocations-religieuses` | `postcommunion` | `Da nobis,` → `Huius, Dómine, virtúte sacraménti, da nobis,` ; `quǽsumus, Dómine : perseverántem` → `quǽsumus, perseverántem` ; `número, pópulus tibi` → `número, família tibi` |
| `votive-defense-de-l-eglise` | `introit` | `tuam avértis, oblivísceris` → `tuam avértis ? oblivísceris` ; `? adhæsit in` → `? Adhǽsit in` ; `nos.` → `nos. ({T. P.} Allelúia, allelúia.)` |
| `votive-defense-de-l-eglise` | `epitre` | `Dómine, Dómine, Rex` → `Dómine, Dómine Rex` ; `in dicióne enim` → `in ditióne enim` ; `non est, qui` → `non est qui` ; `nec est, qui` → `nec est qui` ; `Dómine Rex, Deus` → `Dómine Rex Deus` ; `canéntium, Dómine, Deus` → `canéntium, Dómine Deus` |
| `votive-defense-de-l-eglise` | `graduel` | `omnem terram,` → `omnem terram.` |
| `votive-defense-de-l-eglise` | `alleluia` | `Dómine, potentiam tuam,` → `Dómine, poténtiam tuam,` ; `et veni, ut` → `et veni : ut` |
| `votive-defense-de-l-eglise` | `trait` | `nos, Deus, salutáris` → `nos, Deus salutáris` ; `propter glóriam nóminis` → `propter honórem nóminis` |
| `votive-defense-de-l-eglise` | `temps_pascal.alleluia` | `Dómine, potentiam tuam,` → `Dómine, poténtiam tuam,` ; `et veni, ut` → `et veni : ut` |
| `votive-defense-de-l-eglise` | `evangile` | `et íbit ad` → `et ibit ad` ; `non hábeo quod` → `non hábeo, quod` ; `possum súrgere et` → `possum súrgere, et` ; `vobis, etsi non` → `vobis, et si non` ; `illi surgens, eo` → `illi surgens eo` ; `eius surget et` → `eius surget, et` ; `dabit illi, quotquot` → `dabit illi quotquot` ; `Omnis enim, qui` → `Omnis enim qui` ; `quærit, invénit :` → `quærit, ínvenit :` ; `pulsánti aperietur, Quis` → `pulsánti aperiétur. Quis` ; `patrem pétii panem, numquid` → `patrem petit panem : numquid` ; `ergo vos, cum` → `ergo vos cum` |
| `votive-defense-de-l-eglise` | `offertoire` | `salvum fácies, Dómine, et` → `salvum fácies : et` ; `?` → `? ({T. P.} Allelúia.)` |
| `votive-defense-de-l-eglise` | `communion` | `? iníqui persecúti` → `? Iníqui persecúti` ; `me, Dómine, Deus` → `me, Dómine Deus` ; `meus.` → `meus. ({T. P.} Allelúia.)` |
| `votive-temps-de-guerre` | `introit` | `nostris.` → `nostris. ({T. P.} Allelúia, allelúia.)` |
| `votive-temps-de-guerre` | `graduel` | `es Deus qui` → `es Deus, qui` ; `in bráchio tuo` → `in brácchio tuo` |
| `votive-temps-de-guerre` | `alleluia` | `℣. Eripe me` → `℣. Éripe me` |
| `votive-temps-de-guerre` | `trait` | `nimis. ({Hic genuflectitur})` → `nimis.` ; `nos, Deus, salutáris` → `nos, Deus salutáris` |
| `votive-temps-de-guerre` | `temps_pascal.alleluia` | `℣. Eripe me` → `℣. Éripe me` |
| `votive-temps-de-guerre` | `offertoire` | `?` → `? ({T. P.} Allelúia.)` |
| `votive-temps-de-guerre` | `communion` | `aurem tuam, accélera,` → `aurem tuam : accélera,` ; `erípias me.` → `erípias nos. ({T. P.} Allelúia.)` |
| `votive-epidemie` | `graduel` | `de intéritu eórum.` → `de morte eórum.` |
| `votive-epidemie` | `alleluia` | `fac, Deus : quóniam` → `fac, Deus, quóniam` ; `meam. ({T. P.} Allelúia.)` → `meam. Allelúia.` |
| `votive-epidemie` | `trait` | `nimis. ({Hic genuflectitur})` → `nimis.` ; `nos, Deus, salutáris` → `nos, Deus salutáris` ; `líbera nos : et` → `líbera nos, et` |
| `votive-epidemie` | `temps_pascal.alleluia` | `fac, Deus : quóniam` → `fac, Deus, quóniam` ; `meam. ({T. P.} Allelúia.)` → `meam. Allelúia.` |
| `votive-epidemie` | `evangile` | `a multis clamántia et` → `a multis, clamántia, et` ; `detinébant illum, ne` → `detinébant illum ne` |
| `votive-epidemie` | `communion` | `omnes.` → `omnes. ({T. P.} Allelúia.)` |
| `votive-bonne-mort` | `introit` | `in morte : ne` → `in morte, ne` ; `eum.` → `eum. ({T. P.} Allelúia, allelúia.)` ; `Ps. Usquequo, Dómine, oblivísceris me` → `Ps. Úsquequo, Dómine, obliviscéris me` ; `? usquequo avértis` → `? úsquequo avértis` |
| `votive-bonne-mort` | `graduel` | `Virga tua et` → `Virga tua, et` |
| `votive-bonne-mort` | `alleluia` | `líbera me et` → `líbera me, et` |
| `votive-bonne-mort` | `trait` | `humilitátem meam et` → `humilitátem meam, et` ; `℣. Etenim univérsi,` → `℣. Étenim univérsi,` |
| `votive-bonne-mort` | `offertoire` | `mea.` → `mea. ({T. P.} Allelúia.)` |
| `votive-bonne-mort` | `communion` | `me.` → `me. ({T. P.} Allelúia.)` |
| `france-sainte-jeanne-d-arc` | `introit` | `Fortitúdo` → `Cantémus Dómino : glorióse enim magnificátus est. Fortitúdo` ; `mea Dóminus : et` → `mea Dóminus, et` ; `salútem. Allelúia, allelúia.` → `salútem. ({T. P.} Allelúia, allelúia.)` |
| `france-sainte-jeanne-d-arc` | `trait` | `de te, et de sua` → `de te : et præsuméntes de se, et de sua` ; `virtúte gloriántes humílias.` → `virtúte gloriántes, humílias.` ; `℣. Quia fecísti viríliter et` → `℣. Fecísti viríliter, et` ; `cor tuum, ídeo et manus` → `cor tuum : manus` ; `confortávit te et eris` → `confortávit te, et ídeo eris` ; `ætérnum. ({T. P.} Allelúia.)` → `ætérnum.` |
| `france-sainte-jeanne-d-arc` | `temps_pascal.alleluia` | `℣. Quia fecísti viríliter et` → `℣. Fecísti viríliter, et` ; `cor tuum, ídeo et manus` → `cor tuum : manus` ; `confortávit te et eris` → `confortávit te, et ídeo eris` ; `ætérnum. ({T. P.} Allelúia.)` → `ætérnum. Allelúia.` |
| `france-sainte-jeanne-d-arc` | `evangile` | `enim voluerit ánimam` → `enim volúerit ánimam` |
| `france-sainte-jeanne-d-arc` | `offertoire` | `10 Quæ cum exísset ad illum, benedixérunt eam` → `Benedixérunt eam` ; `nostri.` → `nostri. ({T. P.} Allelúia.)` |
| `france-sainte-jeanne-d-arc` | `communion` | `Si ámbulem in` → `Si ambulávero in` ; `timébo mala : quóniam` → `timébo mala, quóniam` ; `es, Dómine.` → `es, Dómine Iesu. ({T. P.} Allelúia.)` |
| `france-saint-vincent-de-paul` | `introit` | `Sacerdótes eius` → `Páuperes Sion saturábo pánibus : sacerdótes eius` |
| `france-saint-vincent-de-paul` | `epitre` | `Fratres : Vidéte vocatiónem vestram : quia` → `Vidéte enim vocatiónem vestram, fratres ; quia` ; `multi nóbiles : sed quæ` → `multi nóbiles. Sed quæ` ; `sapiéntes : et` → `sapiéntes ; et` ; `confúndat fórtia : et` → `confúndat fórtia, et` ; `elégit Deus, et` → `elégit Deus et` ; `sunt destrúeret : ut` → `sunt destrúeret, ut` ; `a Deo, et iustítia, et sanctificátio, et` → `a Deo et iustítia et sanctificátio et` ; `redémptio : ut,` → `redémptio ; ut,` ; `scriptum est : Qui` → `scriptum est, Qui` ; `gloriétur.` → `gloriétur. Et ego, cum veníssem ad vos, fratres, veni non in sublimitáte sermónis aut sapiéntiæ annúntians vobis testimónium Christi. Non enim iudicávi me scire áliquid inter vos, nisi Iesum Christum et hunc crucifíxum.` |
| `france-saint-vincent-de-paul` | `alleluia` | `prædicántis pacem : annuntiántis` → `prædicántis pacem, annuntiántis` ; `prædicántis salútem, dicéntis Sion : Regnábit Deus tuus.` → `prædicántis salútem ! Allelúia.` |
| `france-saint-vincent-de-paul` | `trait` | `20 Manum` → `Manum` ; `℣. Beátus, qui` → `℣. Beátus qui` ; `Iucúndus homo, qui` → `Iucúndus homo qui` ; `commovébitur. Allelúia, allelúia.` → `commovébitur.` |
| `france-saint-vincent-de-paul` | `temps_pascal.alleluia` | `prædicántis pacem : annuntiántis` → `prædicántis pacem, annuntiántis` ; `prædicántis salútem, dicéntis Sion : Regnábit Deus tuus.` → `prædicántis salútem ! Allelúia.` |
| `france-saint-vincent-de-paul` | `evangile` | `omnes civitátes et` → `omnes civitátes, et` ; `omnem languórem et` → `omnem languórem, et` ; `erant vexáti et` → `erant vexáti, et` |
| `france-saint-jean-marie-vianney` | `introit` | `in Cruce Dómini` → `in cruce Dómini` ; `Iesu Christi : per` → `Iesu Christi, per` |
| `france-saint-jean-marie-vianney` | `collecte` | `da, quǽsumus ; ut, eius` → `da, quǽsumus, ut eius` |
| `france-saint-jean-marie-vianney` | `graduel` | `verbum bonum : dico` → `verbum bonum, dico` ; `intra me : et` → `intra me, et` ; `ignis. Allelúia.` → `ignis.` |
| `france-saint-jean-marie-vianney` | `temps_pascal.alleluia` | `℣. Omnibus ómnia` → `℣. Ómnibus ómnia` ; `salvos.` → `salvos. Allelúia.` |
| `france-saint-jean-marie-vianney` | `evangile` | `et castélla, docens` → `et castélla docens` ; `synagógis eórum, et` → `synagógis eórum et` ; `prǽdicans Evangélium regni, et` → `prǽdicans evangélium regni et` ; `est eis : quia` → `est eis, quia` ; `autem pauci. Rogáte ergo` → `autem pauci ; rogáte ergo` ; `suam.` → `suam. Et, convocátis duódecim discípulis suis, dedit illis potestátem spirítuum immundórum, ut eícerent eos et curárent omnem languórem et omnem infirmitátem.` |
| `france-saint-jean-marie-vianney` | `offertoire` | `Gaudeo in passionibus et adimpleo ea` → `Gáudeo in passiónibus, et adímpleo ea` ; `desunt passionum Christi` → `desunt passiónum Christi` ; `pro corpore eius` → `pro córpore eius` ; `est Ecclesia, cuius` → `est Ecclésia, cuius` ; `ego minister. (T. P. Alleluia.)` → `ego miníster.` |
| `france-saint-jean-marie-vianney` | `communion` | `spirítibus immúndis, veniébant` → `spirítibus immúndis veniébant` ; `ad eum : quia` → `ad Iesum ; quia` |
