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
| 126, 181 | Gloria et Credo en un seul bloc | découpés en versets, texte inchangé |
| 181, 183 | « (Ici on fléchit le genou) », « (Hic genuflectitur) » | deviennent une rubrique |
| 185, 195 | « Offertoire » écrit deux fois comme titre | une partie pour l'antienne, une pour chaque prière |
| 292, 330, 353 | mots absents du Canon : *sancta*, *item*, *tui* | non corrigés, points M01 à M03 |
| 308 | français : « Barthélémy » | « Barthélemy » |
| 369 | français : « Ànous aussi » | « À nous aussi » |
| 486-494 | « POSTCOMMUNION » écrit deux fois | le second titre est le renvoi |
| tout le texte | intitulés éditoriaux (« Prière d'abord pour l'Église »…) | remplacés par les noms du § 6 |

## 3. Conventions de transcription

- Latin selon la source, avec quatre corrections permises : accent tonique manquant, graphie en i, *æ* au lieu de *oe*, coquille évidente (dont l'espace devant une virgule).
- Accents toniques : tout mot de trois syllabes ou plus porte le sien, **même sur une capitale initiale** (*Ómnia*, *Ángeli*, *Ídeo*), que les missels imprimés laissent souvent sans accent. *Æ* et *æ* accentués s'écrivent *Ǽ* et *ǽ*.
- Les accents que la source met sur des mots de deux syllabes (*Páuli*, *Páulo*, *Thómæ*, *láudem*, *Láudans*, *póstquam*, *crédunt*) sont justes mais superflus : ils sont gardés.
- Graphie en i partout : *Iesu*, *huius*, *eius*, *maiestátis*. Les majuscules et la ponctuation de la source sont gardées (M07).
- Signe de croix : `+` dans les données, comme dans la source ; la page l'affiche avec `.signe-croix`. La police du site n'a ni ✠ ni ✛.
- Croix à l'intérieur d'un mot : `bene+díctam`, `vobís+cum`, sans espace.
- Espaces ordinaires dans les données devant `; : ! ?` ; la page affiche des espaces fines insécables.
- Les rubriques françaises sont **rédigées pour le site**, d'après les rubriques du Missel de 1962 et le Code des rubriques de 1960. La source n'en contient pas.

## 4. Corrections typographiques du latin

Contrôlées une à une : chaque forme de la colonne « Source » se trouve bien à la ligne indiquée. Au total : 39 corrections, 44 occurrences.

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

## 5. Écarts de fond avec le Missel de 1962

Non corrigés dans le texte ; chacun a son entrée dans `A_VERIFIER.md`.

| Point | Ligne | Source | Texte connu de 1962 |
|---|---|---|---|
| M01 | 292 | *hæc + sacrifícia illibáta* | *hæc + sancta sacrifícia illibáta* |
| M02 | 330 | *manus suas : tibi grátias agens* | *manus suas : item tibi grátias agens* |
| M03 | 353 | *sacrosánctum Fílii Cor+pus* | *sacrosánctum Fílii tui Cor+pus* |
| M04 | 306, 398 | *Genitrícis*, *Genitríce* | *Genetrícis*, *Genetríce* |
| M05 | 197 | *negligéntiis* | *neglegéntiis* |
| M06 | 3, 35, 181 | croix avant *et Spíritus Sancti* (signe de croix initial), avant *nostrum*, avant *Et vitam* | place de ces croix à contrôler ; à la fin du Credo, on attend *Et vitam + ventúri sǽculi* |
| M07 | 41, 197, 207, 217, 251, 279, 398, 497 | ponctuation et majuscules (*et vobis fratres*, *Veni sanctificátor*, *Oráte fratres*, *Dómine, sancte Pater, omnípotens ætérne Deus*, *Ite, Missa est*) | virgules, coupe du début des préfaces et majuscules à contrôler |
| M08 | 393 | pas d'*Amen* après *Sed líbera nos a malo* | *Amen* dit en secret par le prêtre |
| M09 | 489 | pas d'*Orémus* avant la postcommunion | *Orémus* |

M01 à M03 : d'autres éditions en ligne du Canon portent bien ces trois mots, et la traduction de la source les traduit aussi (« saintes », « encore », « votre Fils »). Ce sont très probablement des oublis de copie. Elles ont été consultées le 17/12/2026 : Wikipédia en anglais, *Text and rubrics of the Roman Canon* (*sancta*), et Fordham University, *Tridentine Mass* (les trois mots).

Saint Joseph au Canon (ligne 306) n'est pas une erreur : son nom a été ajouté par décret le 13 novembre 1962. Il manque dans les exemplaires imprimés avant cette date.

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
| `chrismale`* | de la messe chrismale | Missel de 1962 | non rédigée, M14 |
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
| `dedicace`* | de la Dédicace | propre à la France | texte à transmettre, M12 |
| `saints` | de tous les Saints et des saints Patrons | propre à la France | non rédigée, M13 |

Soit 16 préfaces de 1962 et 4 préfaces de France. En phase 4, 14 préfaces de 1962 et celle de l'Avent ont été rédigées ; celle du Saint-Sacrement a été ajoutée le 20/12 (M11) ; trois restent sans texte faute de source sûre (M12 à M14) : la page n'affiche rien plutôt qu'un texte incertain, et l'Ordo n'affichera pas de lien vers elles tant qu'elles manquent. Les préfaces ajoutées en 2020 par le décret *Quo magis* sont postérieures au Missel de 1962 : elles ne sont pas reprises comme telles. Trois d'entre elles portent sur les mêmes sujets que des préfaces de France (Saint-Sacrement, Dédicace, Saints) ; leur texte est écarté (décision du 20/12 : usage de France de 1962).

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

Passages gardés (déjà conformes) : la plupart des versets du psaume 42 et des prières au bas de l'autel, *Misereátur*, *Indulgéntiam*, Kyrie, *Iube, Dómine*, dialogue de l'évangile, *Per evangélica dicta* ; phase 2 : *Súscipe, sancte Pater*, *Offérimus*, *In spíritu humilitátis*, *Veni, sanctificátor*, prières de l'encensement (sauf R24), *Oráte, fratres*, dialogue de la préface, *Hanc ígitur*, *Quam oblatiónem*, *Unde et mémores*, Mémento des défunts, *Per quem*, *Per ipsum* ; phase 3 : Pater, *Pax Dómini*, *Percéptio*, communion du prêtre, *Dómine, non sum dignus*, renvoi, *Pláceat*, bénédiction, dernier évangile (sauf R47).

## 10. Textes rédigés pour le site (`origine_texte : claude`)

Absents de la source. Latin selon l'édition typique de 1962, traduction du site. **À relire contre un missel imprimé de 1962.**

Les préfaces rédigées suivent la coupe de l'édition typique (*Dómine sancte, Pater omnípotens, ætérne Deus*), qui diffère de celle de la préface commune de la source (M07). Traductions du site, sans reprise d'un missel des fidèles.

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
