# Sources du Missel

Ce fichier dit d'où vient chaque texte du Missel (`missel.html`) et ce qui a été changé. Les tableaux servent aussi aux contrôles : `outils/collationner-missel.js` lit le tableau des corrections du latin, `outils/verifier-missel.js` lit celui des révisions et la liste des textes rédigés. Garder leur forme.

État : phase 0 (inventaire et conventions). Aucune page ni donnée n'existe encore.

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
| `nativite` | de la Nativité | Missel de 1962 | à rédiger |
| `epiphanie` | de l'Épiphanie | Missel de 1962 | à rédiger |
| `careme` | du Carême | Missel de 1962 | à rédiger |
| `croix` | de la Sainte Croix | Missel de 1962 | à rédiger |
| `chrismale`* | de la messe chrismale | Missel de 1962 | à rédiger |
| `paques` | de Pâques | Missel de 1962 | à rédiger |
| `ascension` | de l'Ascension | Missel de 1962 | à rédiger |
| `sacre-coeur` | du Sacré-Cœur | Missel de 1962 | à rédiger |
| `christ-roi` | du Christ-Roi | Missel de 1962 | à rédiger |
| `pentecote` | du Saint-Esprit (Pentecôte) | Missel de 1962 | à rédiger |
| `trinite` | de la Très Sainte Trinité | Missel de 1962 | à rédiger |
| `vierge` | de la Sainte Vierge | Missel de 1962 | à rédiger |
| `joseph` | de saint Joseph | Missel de 1962 | à rédiger |
| `apotres` | des Apôtres | Missel de 1962 | à rédiger |
| `defunts` | des Défunts | Missel de 1962 | à rédiger |
| `avent` | de l'Avent | propre à la France | à rédiger, M10 |
| `saint-sacrement`* | du Très Saint Sacrement | propre à la France | à rédiger, M11 |
| `dedicace`* | de la Dédicace | propre à la France | à rédiger, M12 |
| `saints` | de tous les Saints et des saints Patrons | propre à la France | à rédiger, M13 |

Soit 16 préfaces de 1962 (15 à rédiger) et 4 préfaces de France. Les préfaces ajoutées en 2020 par le décret *Quo magis* sont postérieures au Missel de 1962 : elles ne sont pas reprises comme telles. Trois d'entre elles portent sur les mêmes sujets que des préfaces de France (Saint-Sacrement, Dédicace, Saints) ; leur texte pourra servir de comparaison.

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

Cinq exemples soumis à l'utilisateur en phase 0. Les autres s'ajouteront à chaque phase, avec la même forme. Colonne « Passage » : identifiant de la partie.

| N° | Passage | Source | Révision | Raison |
|---|---|---|---|---|
| R01 | `ordinaire-sanctus` | Saint, Saint, Saint, le Seigneur, Dieu des Forces célestes. Le ciel et la terre sont remplis de votre gloire. | Saint, Saint, Saint est le Seigneur, Dieu des armées. Les cieux et la terre sont pleins de votre gloire. | *Sábaoth* : « des armées » ; *cæli* est un pluriel ; *pleni sunt* : « sont pleins » |
| R02 | `ordinaire-agnus-dei` | Agneau de Dieu, qui enlevez les péchés du monde : ayez pitié de nous. | Agneau de Dieu, qui effacez les péchés du monde : ayez pitié de nous. | formule des missels anciens ; même choix au Gloria et à l'*Ecce Agnus Dei* |
| R03 | `ordinaire-credo` | Il a pris chair de la Vierge Marie par l'Esprit Saint, et s'est fait homme. | Et il s'est incarné, par l'opération du Saint-Esprit, dans le sein de la Vierge Marie, et il s'est fait homme. | *incarnátus est* ; ordre du latin (l'Esprit, puis la Vierge) ; « Saint-Esprit » |
| R04 | `ordinaire-consecration-calice` | Car ceci est le calice de mon sang, celui de l'alliance nouvelle et éternelle - mystère de la foi - qui sera répandu pour vous et pour beaucoup en rémission des péchés. | Car ceci est le calice de mon sang, du Testament nouveau et éternel, mystère de la foi, lequel sera versé pour vous et pour beaucoup en rémission des péchés. | *novi et ætérni testaménti*, mot à mot ; tirets modernes supprimés |
| R05 | `ordinaire-te-igitur` | Père très clément, c'est donc vous que nous prions, suppliants, et à qui nous demandons, par Jésus-Christ votre Fils, notre Seigneur, d'accepter et de bénir ces + dons, ces + présents, ces + offrandes saintes et immaculées. | Nous vous prions donc avec une humble instance, Père très clément, et nous vous demandons, par Jésus-Christ, votre Fils, notre Seigneur, d'avoir pour agréables et de bénir ces + dons, ces + présents, ces + sacrifices saints et sans tache. | *accépta habére* : « avoir pour agréables » ; *sacrifícia* : « sacrifices », non « offrandes » |

Exemple de passage **gardé** : *Súscipe, sancte Pater* (« Recevez, Père saint, Dieu éternel et tout-puissant, cette hostie sans tache… »), déjà littéral et de style ancien.

## 10. Textes rédigés pour le site (`origine_texte : claude`)

Aucun pour l'instant. Chaque texte rédigé sera ajouté ici à sa phase, **à relire contre un missel imprimé de 1962**.

| Identifiant de l'élément | Passage | Point M |
|---|---|---|
