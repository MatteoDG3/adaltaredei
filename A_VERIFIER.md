# Points à vérifier auprès d'un cérémoniaire

Chaque point porte un numéro (V : Cérémonial et Ordo ; M : Missel ; P : application ; Q : Prières ; G : partitions grégoriennes) repris dans les fichiers. « Fichier » indique où la réponse sera appliquée. Les réponses détaillées déjà obtenues, avec leurs sources, sont dans `sources/reponses-V01-V19.md`.

## Points ouverts

Cérémonial : aucun point ouvert après les réponses V118 et V119 (13/12).

### Ordo (V…)

Aucun point ouvert après la réponse V148 (21/12).

### Missel : textes de l'Ordinaire (M…)

Aucun point ouvert après la réponse M12 (22/12). M01–M09 et M15 ont été résolus d’après le Missel de 1962 numérisé ; M10 à M14 et M16 par l’utilisateur (voir plus bas).

### Application : à vérifier sur appareil (P…)

Points de l'application web (`.claude/rules/application.md`), à confirmer sur un vrai téléphone après publication.

| N° | Fichier | Question précise | Appareil |
|---|---|---|---|
| P01 | `manifest.webmanifest` (`short_name`) | Sous l'icône de l'écran d'accueil, « Ad altare Dei » (13 signes) s'affiche-t-il en entier, ou tronqué (« Ad altare D… ») ? Si tronqué : retenir « Ad altare ». | Android, Chrome, lanceur par défaut |
| P02 | `outils/icones.js` (scène complète) | À la taille réelle de l'écran d'accueil, reconnaît-on d'un coup d'œil le prêtre élevant l'hostie et les deux servants agenouillés ? La version maskable rognée par le lanceur et l'icône 180 px aux coins arrondis par iOS restent-elles entières ? | iPhone (Safari) et Android (Chrome) |
| P04 | `js/application.js` (lien du manifeste ajouté par script) | Le lien vers le manifeste est ajouté par script, hors `file://`. Sur iPhone, « Ajouter à l'écran d'accueil » reprend-il bien le nom « Ad altare Dei », l'icône et l'ouverture en plein écran sans barre de Safari ? | iPhone et iPad, Safari |
| P05 | balises `theme-color`, `js/application.js` | La barre d'état (heure, batterie) reste-t-elle lisible dans l'application installée, en thème clair comme en thème sombre, avec ou sans thème choisi par le bouton ? | iPhone (Safari) et Android (Chrome) |
| P06 | `css/commun.css` (bloc Application, zones sûres) | Dans l'application installée, iPhone tenu en paysage (encoche à gauche ou à droite) puis en portrait : le texte, le bouton de thème et le bouton « Fermer » du glossaire restent-ils hors de l'encoche et de la barre d'accueil, sans bande vide excessive ? | iPhone à encoche ou à îlot (Safari) |
| P07 | `installer.html` (noms de menus marqués ‡) | Les commandes citées existent-elles sous ces noms : partage puis « Sur l'écran d'accueil » et « Ajouter » (iPhone, iPad) ; menu ⋮ puis « Installer l'application » ou « Ajouter à l'écran d'accueil » (Android) ; icône d'installation de la barre d'adresse (Chrome, Edge) ; Fichier, « Ajouter au Dock » (Safari sur Mac) ; « Supprimer l'app », « Désinstaller » ? Corriger chaque nom vu, puis retirer son ‡. | iPhone, iPad, Android, Windows, Mac |
| P08 | `installer.html` (iPhone : données séparées, copie effacée) | Sur iPhone, l'application installée garde-t-elle un thème et une sélection du Cérémonial distincts de Safari, et effacer les données de Safari laisse-t-il intacte sa copie hors ligne ? Dans Safari seul, la copie hors ligne disparaît-elle après quelques semaines sans visite ? | iPhone, Safari et application installée |
| P09 | `installer.html`, `js/application.js` (bouton d'installation) | Sur Android avec Chrome, le bouton « Installer l'application » d'`installer.html` apparaît-il après une visite, ouvre-t-il la fenêtre d'installation du navigateur, et disparaît-il une fois l'application installée ? | Android (Chrome), ordinateur (Chrome, Edge) |
| P03 | `outils/icones.js` (version simplifiée) | Dans la barre d'onglets, l'icône de 32 px et le SVG (prêtre seul, hostie, chasuble à croix) se lisent-ils, sur barre claire et sur barre sombre ? | Chrome et Safari, ordinateur et téléphone |

### Partitions grégoriennes (G…)

| N° | Fichier | Question |
|---|---|---|
| G06 | `js/gregorien/chants.js`, `js/chants/kyriale.js` (`messe-royale`) | La Messe royale de Henry Du Mont (Kyrie, Gloria, Credo, Sanctus, Agnus Dei, *Ite*) est transcrite d'après GregoBase (série de Joanna M. Kaczor, n° 7921, 7936, 7917, 7945, 7937, 7916), sans livre imprimé vérifié : les notes concordent-elles avec une édition de 1962 au plus (*Paroissien romain* de Solesmes, *Kyriale* de Desclée, recueil des messes de Du Mont) ? Les quatre transcriptions de GregoBase diffèrent par quelques notes (Kyrie, Gloria, *Ite*). |
| G07 | `js/gregorien/chants.js`, `js/chants/gregoriens.js` (`veni-veni-emmanuel`) | *Veni, veni, Emmánuel* est transcrit d'après GregoBase (n° 7426), sans livre nommé : les notes et le texte latin (sept strophes, refrain *Gaude, gaude*) concordent-ils avec un recueil imprimé de 1962 au plus (par exemple un *Paroissien* ou un recueil de cantiques latins) ? |

Points antérieurs (G01–G05) résolus le 22/12 ; voir « Points résolus des partitions grégoriennes ».

### Autres chants (C…)

| N° | Fichier | Question |
|---|---|---|
| C01 | `js/polyphonie/chants.js` (`vous-etes-dans-mon-ame`) | Au refrain, la partition (Barbey) met « l'hum- » sur si-si-la et « hos- » sur le sol : la syllabe « -ble » de « l'humble hostie » manque. Elle est placée avec « hos- » sur le sol (élision « ble hos- »). Est-ce bien ainsi qu'on chante ce refrain ? Fautes du texte corrigées : « Cieu » → « Cieux », « Vos donne » → « Vous donne », « sen-flamme » → « s'en-flamme ». |
| C02 | `js/polyphonie/chants.js` (`dieu-seul-suffit`) | La partition ne nomme pas le compositeur ; la page indique seulement « texte de sainte Thérèse d'Avila » (*Nada te turbe*). Qui a composé cette harmonisation ? Les paroles imprimées sous la soprano et le ténor sont reprises sous l'alto et la basse, qui chantent sur le même rythme. |
| C03 | `js/polyphonie/chants.js` (`venez-divin-messie`) | Paroles : refrain et trois couplets (« Ô Fils de Dieu », « À Bethléem », « Vous êtes né ») donnés par l’utilisateur le 23/12, à la place du texte de l’abbé Pellegrin imprimé sur la partition (réglé). Reste : basse, mesures 5 et 21 (« sau- » de « sauver », « ai- » de « aimez ») : croche lue *ut* (l’accord appelle *ut*), à confirmer sur l’imprimé. |
| C04 | `js/chants/autres.js` (`je-mets-ma-confiance`) | Corrections faites sur l'imprimé : « intercèdez » → « intercédez », « Soyez moi » → « Soyez-moi », « En tout lieux » → « En tous lieux », « O Reine » → « ô Reine », « A dessein » → « À dessein ». Le vers « Je promets de rien faire » (pour « de ne rien faire ») est laissé tel quel : faut-il le corriger ? La partie d'orgue n'est pas reprise. |
| C05 | `references/chants/entre-le-boeuf-roussel.pdf` | *Entre le bœuf et l'âne gris*, harmonisations de l'abbé G. Roussel (I à 4 voix égales, II et III à 4 voix mixtes, un couplet chacune) : le scan est trop flou pour lire les notes avec certitude (têtes de notes empâtées, lignes de portée confondues, page 3 de travers). Une copie plus nette (scan à 300 dpi, ou l'édition de la Musique Sacrée) est demandée avant transcription. |
| C06 | `js/polyphonie/chants.js` (`anima-christi`) | *Anima Christi* de Marco Frisina : couplets chantés par les sopranos, les trois autres voix reprenant l’harmonie du refrain bouches fermées (avis de la partition, écrit « Couplets (sopranos) » et « Bouches fermées » sur la partition). Coupure corrigée : « in-fi-nit-a » → « in-fi-ni-ta » (couplet 3). Les liaisons qui ne valent que pour certains couplets (mesure 9, « per- » du couplet 2 ; mesure 10, « me » et « te » des couplets 1 et 3) ne sont pas dessinées : la note tenue est marquée dans les paroles. Le texte imprimé « Intra vulnera tua » (pour *Intra tua vulnera*) est gardé : le garder ? La partition ne dit pas si le refrain se reprend après chaque couplet. |
| C07 | `js/polyphonie/chants.js` (`chez-nous-soyez-reine`) | *Chez nous soyez Reine* (abbé Huet, harmonisation de Michel Floret) : refrain écrit avant les couplets (demande de l’utilisateur), couplets à l’unisson des sopranos et des altos (une seule portée dans l’édition). Corrections faites sur l’imprimé : « qui sourie » → « qui sourit » (refrain), « êt-es » → « ê-tes », « Ga-rdez » → « Gar-dez », « o cœur doux » → « ô cœur doux », « vail-lant » → « vaillants », « sois digne » → « soit digne », « cha-ste » → « chas-te », « coeur » → « cœur ». « So- » (mesure 16) : une seule note, *la* grave, à l’unisson du ténor et de la basse (hampes en haut et en bas) ; « Chez » (anacrouse du refrain) : basse seule (hampe en bas), ténor en silence. À confirmer sur l’imprimé. |

## Points résolus du Missel (réponses du 20 décembre 2026)

### Relevé dans le Missel de 1962

Corrections appliquées avec l'accord de l'utilisateur. Détail : `sources/reponses-M01-M09-M14.md` et `SOURCES-MISSEL.md` (parties 4 et 5).

| N° | Réponse retenue | Appliqué dans |
|---|---|---|
| M01 | *hæc + sancta sacrifícia illibáta* | `ordinaire.js`, `te-igitur` |
| M02 | *manus suas : item tibi grátias agens* | `ordinaire.js`, `simili-modo` |
| M03 | *sacrosánctum Fílii tui Corpus* | `ordinaire.js`, `supplices` |
| M04 | *Genetrícis*, *Genetríce* | `ordinaire.js`, `communicantes`, `libera-nos` |
| M05 | *neglegéntiis* | `ordinaire.js`, `suscipe-sancte-pater` |
| M06 | Aucune croix imprimée dans *In nómine Patris*, *Adiutórium nostrum* ni *Et vitam ventúri sǽculi* : une rubrique dit de se signer. Place de la croix gardée. | ‡ retiré, texte inchangé |
| M07 | Ponctuation et majuscules du Missel dans tout l'Ordinaire et dans les préfaces, dont *Dómine, sancte Pater, omnípotens ætérne Deus* et *Ite, Missa est*. | `ordinaire.js`, `prefaces.js` |
| M08 | *Amen* dit en secret par le prêtre après *Sed líbera nos a malo*. | ‡ retiré, texte inchangé |
| M09 | *Orémus* avant la postcommunion, comme à la collecte. | ‡ retiré, texte inchangé |
| M15 | Préface des défunts : *condítio*. | `prefaces.js`, `defunts` |

### Préfaces propres à la France

Détail et sources : `sources/reponses-M10-M13.md`. Règle : usage de France de 1962 ; les textes du décret *Quo magis* (2020) ne sont pas repris.

| N° | Réponse retenue | Appliqué dans |
|---|---|---|
| M10 | Préface de l'Avent : *Quem pérdito hóminum géneri Salvatórem…*, sans changement. Mêmes mots que le Missel de Paris de 1738. | `prefaces.js`, `preface-avent` |
| M11 | Préface du Très Saint Sacrement : version française (*verum æternúmque Pontíficem…*), *primus óbtulit, et primus dócuit*, sans virgule après *pro nobis*. D'après un missel Mame de 1963, supposé représentatif de l'usage de 1962. Traduction du site. | `prefaces.js`, `preface-saint-sacrement` |
| M13 | Préface des Saints (*Præfátio de Sanctis*) : *Qui glorificáris in concílio Sanctórum…*, d'après la photographie d'un missel de 1962 imprimé en France (imprimatur de Tours, 2 octobre 1962), transmise par l'utilisateur le 22/12 ; ponctuation de l'imprimé, conclusion comprise. Traduction du site. | `prefaces.js`, `preface-saints` |
| M12 | Préface de la Dédicace (réponse du 22/12, détail : `sources/reponses-M12-G01-G05.md`) : texte continu de l'usage de France (choix de l'utilisateur, 20/12), *Hæc est arca…* et *Hæc fidelíter in terris…* sans parenthèses ; latin et français transmis par l'utilisateur, avec *misericórdiæ* et « triomphe éternellement ». | `prefaces.js`, `preface-dedicace` |

## Point résolu du Missel et du Cérémonial (réponse du 21 décembre 2026)

| N° | Réponse | Appliquée dans |
|---|---|---|
| M17 | Aspersion : le psaume (*Miserere*, ou *Confitemini* au temps pascal) est chanté avec le reste ; le célébrant et les servants ne le récitent pas de leur côté. Conforme au Missel de 1962, qui ne mentionne pas cette récitation. | `ordinaire.js`, `aspersion.js`, `commun.js` |

## Points résolus de l'Ordo (calendrier de 1960, 20 décembre 2026)

Écarts corrigés d'après le calendrier général et le Code des rubriques de 1960. Détail et sources : `sources/reponses-V133-V143.md`.

| N° | Réponse retenue | Appliqué dans |
|---|---|---|
| V133 | Dimanche dans l'octave de Noël : celui qui tombe du 26 au 31 décembre ; il l'emporte sur saint Étienne, saint Jean et les saints Innocents. Noël un dimanche : il est omis, et le 30 est le VIe jour dans l'octave. | `js/ordo/ordo.js` |
| V134 | Sainte Marie au samedi : tout samedi dont l'office est d'une férie de IVe classe, en tout temps. | `js/ordo/ordo.js` |
| V135 | Dimanches après l'Épiphanie reportés après le 23e dimanche après la Pentecôte : signalés par une remarque. | `js/ordo/ordo.js` |
| V136 | 23 avril, saint Georges : simple commémoraison, retirée. | `js/ordo/sanctoral.js` |
| V137 | Vigiles de saint Jean-Baptiste (23 juin) et des saints Pierre et Paul (28 juin) : IIe classe. | `js/ordo/sanctoral.js` |
| V138 | 25 juin : saint Guillaume, abbé, IIIe classe, ajouté. | `js/ordo/sanctoral.js` |
| V139 | 16 juillet, Notre-Dame du Mont-Carmel : simple commémoraison, retirée. | `js/ordo/sanctoral.js` |
| V140 | 28 juillet : saints Nazaire et Celse, Victor Ier et Innocent Ier, IIIe classe, ajoutés. | `js/ordo/sanctoral.js` |
| V141 | 8 août : saint Jean-Marie Vianney, IIIe classe ; 9 août : vigile de saint Laurent, IIIe classe. | `js/ordo/sanctoral.js` |
| V142 | 23 octobre : saint Antoine-Marie Claret, évêque et confesseur, IIIe classe, ajouté. | `js/ordo/sanctoral.js` |
| V143 | Fête-Dieu : préface du Saint-Sacrement, propre à la France (décision de l'utilisateur ; remplace V120 pour ce jour). Le Missel de 1962 pour l'Église universelle a la préface commune. | `js/ordo/ordo.js` |

## Points résolus de l'Ordo (suite : accord du 20 décembre 2026)

L'utilisateur a choisi de suivre le Code des rubriques de 1960, relu en latin dans le Missel numérisé. Détail : `sources/reponses-V133-V143.md`.

| N° | Réponse retenue | Appliqué dans |
|---|---|---|
| V144 | Saint Marc et saint Luc : préface des Apôtres, qui se dit aux fêtes des Apôtres et des Évangélistes. | `js/ordo/ordo.js` |
| V145 | Fête sans préface propre tombant un dimanche de IIe classe, hors des temps de Noël et de Pâques : préface de la Trinité. | `js/ordo/ordo.js` |
| V146 | Vigile de IIe ou de IIIe classe : omise si sa fête est transférée ou réduite à une commémoraison. | `js/ordo/ordo.js` |
| V147 | Deux fêtes de la même Personne divine le même jour : la plus haute est célébrée, l'autre omise (Précieux Sang en 2011 et 2095). | `js/ordo/ordo.js` |

## Point résolu de l'Ordo (réponse du 21 décembre 2026)

| N° | Réponse retenue | Appliqué dans |
|---|---|---|
| V148 | Vigile de la Toussaint (31 octobre), supprimée au calendrier en 1955 : jeûne et abstinence gardés (choix de l'utilisateur). | `js/ordo/ordo.js` |

## Points résolus de l'Ordo (réponses du 14 décembre 2026)

Détail et sources : `sources/reponses-V120-V132.md`.

| N° | Réponse retenue | Appliqué dans |
|---|---|---|
| V120 | Transfiguration : préface commune. Fête-Dieu : réponse remplacée par V143. | `js/ordo/sanctoral.js` |
| V121 | Chaire de saint Pierre (22 février) : Credo dit. | `js/ordo/sanctoral.js` |
| V122 | Saint Barnabé (11 juin) : Credo dit ; Commémoraison de saint Paul (30 juin) : Credo omis, préface des Apôtres. | `js/ordo/sanctoral.js` |
| V123 | Saint Léon II retiré du calendrier de 1960 ; saint Irénée, évêque et martyr, IIIe classe, le 3 juillet (le 28 juin reste la vigile des saints Pierre et Paul). | `js/ordo/sanctoral.js` |
| V124 | Fêtes des anges en France : préface commune (la préface des Saints exclut les anges). | `js/ordo/ordo.js` |
| V125 | Féries du temps de Noël (2–5 janvier), de l'Épiphanie (7–12 janvier), du temps pascal et de l'Ascension : IVe classe, Gloria, sans Credo, préface du temps, sans Communicantes propre. | `js/ordo/ordo.js` |
| V126 | Fête de Ire classe empêchée : premier jour libre ; l'Annonciation, si elle est aussi transférée, passe la première (2035 : Annonciation le 2 avril, saint Joseph le 3). | `js/ordo/ordo.js`, `js/ordo/sanctoral.js` |
| V127 | Vigile de l'Ascension : IIe classe, blanc, Gloria, sans Credo, préface de Pâques. | `js/ordo/ordo.js` |
| V128 | Dédicace des basiliques Saint-Pierre et Saint-Paul (18 novembre) : préface commune. | `js/ordo/sanctoral.js` |
| V129 | 13 janvier un dimanche : Sainte Famille célébrée, Baptême de Notre-Seigneur omis. | `js/ordo/ordo.js` |
| V130 | Communicantes propre de l'Épiphanie : le 6 janvier seulement. | `js/ordo/ordo.js` |
| V131 | Communicantes propre de l'Ascension : le jour de la fête seulement ; la préface de l'Ascension reste dite jusqu'au vendredi avant la vigile de la Pentecôte. | `js/ordo/ordo.js` |
| V132 | Vigile de la Pentecôte : Gloria, sans Credo, préface de la Pentecôte, Communicantes et *Hanc igitur* propres. | `js/ordo/ordo.js` |

## Points résolus (réponses du 11 décembre 2026)

Détail : `sources/reponses-V01-V19.md`, `sources/reponses-V03-V04-V14-V20.md`, `sources/reponses-V22-V29-V32.md` et `sources/decisions-V03-V04-V21-V25-V26-V28-V33.md` , `sources/reponses-V34-V35-V37.md` , `sources/reponses-V36-V43.md` `sources/decisions-V48-V49-V50.md`, `sources/reponses-V51-V57.md` et `sources/reponses-V58-V59.md`, `sources/reponses-V60-V65.md`, `sources/reponses-V66-V76.md`, `sources/reponses-V77-V80.md`, `sources/reponses-V81-V88.md`, `sources/reponses-V89-V91.md`, `sources/reponses-V92-V102.md`, `sources/reponses-V103-V110.md`, `sources/reponses-V111-V116.md`, `sources/reponses-V117.md`, `sources/reponses-V118-V119.md`.

| N° | Réponse retenue | Appliqué dans |
|---|---|---|
| V01 | Aspersion admise avant une messe basse principale du dimanche (Le Vavasseur, Wapelhorst, Fortescue). Célébrant en chape ; à défaut, aube et étole sans chasuble ni manipule (Code des rubriques). Il lit ce qui serait chanté. | RECAPITULATIF § 3.1 et § 4 |
| V02 | Aspersion omise quand l'évêque célèbre solennellement (CE). L'évêque reçoit l'aspersoir à son arrivée, se signe, asperge le clergé puis l'assistance. Case « Aspersion » non affichée à la pontificale. | RECAPITULATIF § 1, 3.7, 4 ; question dérivée V20 |
| V05 | Prie-Dieu devant le milieu de l'autel ou du côté de l'Épître (CE) ; position retenue pour le plan : devant l'autel, légèrement du côté de l'Épître (Stehle). | RECAPITULATIF § 3.2 |
| V06 | Évêque en cappa : prêtre assistant et diacres assistants en habit canonial ou de chœur. Chape et dalmatiques : à la messe pontificale seulement. | RECAPITULATIF § 2, 3.6 |
| V07 | Solennelle : deux flambeaux au moins, les acolytes peuvent les tenir ; le cérémoniaire et le thuriféraire font alors leur service. Chantée : facultatifs, acolytes possibles. Pontificale : les servants qui apportent les ornements peuvent être porte-flambeaux. | RECAPITULATIF § 3.3 à 3.7 |
| V08 | Solennelle : le thuriféraire porte le bénitier, le diacre présente l'aspersoir. Chantée : le cérémoniaire (ou le thuriféraire). | RECAPITULATIF § 3.3, 3.5, 4 |
| V09 | Chantée : normalement deux flambeaux (maximum ramené de 4 à 2). Solennelle : 2, 4 ou 6. Pontificale : 4 au moins, 8 au plus (CE). | RECAPITULATIF § 3.3, 3.4, 3.7 |
| V10 | Croix à l'entrée d'une messe de prêtre : usage (non prescrit, non interdit). Classée « usage courant ». | RECAPITULATIF § 2 |
| V11 | Livre à baiser et paix : un chapelain en cotta (CE) ; le servant selon Fortescue et Stehle. Un seul chapelain (et non deux). | RECAPITULATIF § 3.2 |
| V12 | Aucun texte n'autorise le cumul porte-livre / porte-bougeoir / caudataire : aucun cumul retenu entre eux. | RECAPITULATIF § 3.6 |
| V13 | Pontificale : le porte-croix est un sous-diacre en amict, aube, cordon et tunique → rôle du clergé. | RECAPITULATIF § 1, 2 |
| V14 | Quatre lavements (avant l'habillement, après la lecture de l'offertoire au trône, au Lavabo, après l'ablution) ; aucun après la messe. Sans servant du lavabo, les acolytes aident (Stehle) ; le prêtre assistant présente la serviette. Question dérivée : V21. | RECAPITULATIF § 2, 3.7 |
| V15 | Grémial apporté par un servant (le caudataire peut s'en charger), étendu par le premier diacre assistant. | RECAPITULATIF § 3.7 |
| V16 | Premier et second cérémoniaire en présence de l'évêque au trône ; dans les ordres sacrés « dans la mesure du possible » (solennelle) et non laïcs (pontificale), selon Fortescue. | RECAPITULATIF § 3.6, 3.7 |
| V17 | « Céroféraires » = porte-flambeaux chez Le Vavasseur, acolytes dans le CE : terme évité. Latin du CE : minister de libro, de candela, de mitra, de baculo, de gremiali ; nom latin des porte-flambeaux non vérifié, donc non affiché. | RECAPITULATIF, conventions et § 2 |
| V18 | Le célébrant donne la bénédiction finale après une inclination profonde à l'évêque, du côté où l'évêque n'est pas. La bénédiction de l'eau à l'offertoire reste aussi au célébrant. | RECAPITULATIF § 3.2 |
| V19 | Messe chantée à un seul servant prévue par Fortescue (édition révisée) : minimum maintenu à 1. Le thuriféraire peut aussi faire l'office de cérémoniaire. | RECAPITULATIF § 3.3 |
| V20 | À l'arrivée de l'évêque, le premier cérémoniaire donne l'aspersoir au plus digne du clergé, c'est-à-dire au prêtre assistant (Stehle, renvoyant au CE ; avec un chapitre, le plus digne du chapitre), qui le présente avec les baisers. | RECAPITULATIF § 1, 3.7 |
| V31 | Pas de demande de bénédiction pour la bénédiction des fidèles. *Jube, domne, benedicere* : demande du servant le plus digne à la sacristie, après la messe ; le célébrant répond *Benedictio Dei omnipotentis, Patris et Filii et Spiritus Sancti, descendat super vos et maneat semper* (usage courant). Réponse de l'utilisateur, 11/12. | js/donnees/basse.js, commun.js |
| V30 | Le servant prend le plateau de communion quand le célébrant communie à l'hostie (en posant la clochette sur la crédence si nécessaire) ; pour communier, il tient le plateau bien droit sous son menton. Réponse de l'utilisateur, 11/12. | js/donnees/basse.js |
| V35 | Messe chantée : aux prières au bas de l’autel, le cérémoniaire est à droite du célébrant (place du premier servant de la messe basse) ; les acolytes se tiennent sur le côté, autour de la banquette. Pendant le Canon, le cérémoniaire est à la gauche du célébrant pour tourner les pages ; à la consécration, après avoir tourné la page des paroles de la consécration, il s’agenouille sur le marchepied à gauche du célébrant. Les acolytes restent près de la banquette, sauf pendant le Canon, où ils s’agenouillent à la place du servant de messe basse, face aux canons d’autel (réponse de l’utilisateur, 12/12). | js/donnees/chantee.js, js/donnees/aspersion.js |
| V37 | Offertoire de la messe chantée : le cérémoniaire encense le célébrant, rend l’encensoir au thuriféraire ; ils vont au milieu, génuflexion *in plano* ; le cérémoniaire monte côté Épître et reçoit un coup simple (salut avant et après). Le thuriféraire encense ensuite le clergé du chœur, puis les acolytes quand ils ont posé le bassin, le manuterge et la burette (un coup simple chacun) ; enfin, au milieu, génuflexion, salut, trois coups simples au peuple (en face, à gauche, à droite), salut, génuflexion (réponse de l’utilisateur, 12/12). | js/donnees/chantee.js |
| V44 | Messe chantée : c’est toujours le cérémoniaire qui encense le célébrant (introït, évangile, offertoire) ; à l’offertoire, après son propre encensement, il monte du côté de l’Évangile, qu’il ne quitte plus. Calice porté de la main gauche avec gants blancs ou linge, main droite sur la bourse, croix vers l’avant ; le cérémoniaire étend le corporal et pose la bourse (réponse de l’utilisateur, 12/12). | js/donnees/chantee.js |
| V34 | Calice. Messe basse : apporté par le prêtre ; posé d’avance sur l’autel s’il y a l’aspersion. Messe chantée : apporté par le cérémoniaire pendant le Credo (sans Credo, au début du sermon), de la main gauche avec gants blancs ou linge, main droite sur la bourse ; il étend le corporal et pose la bourse. Sans Credo ni sermon, ou sans cérémoniaire, posé sur l’autel avant la messe. Après la messe, il reste sur l’autel jusqu’au retour du prêtre ; le servant le plus digne rapporte les vases sacrés et, s’il y a lieu, les reliques (réponses de l’utilisateur, 12/12). | js/donnees/chantee.js, js/donnees/basse.js |
| V45 | Communion des servants à la messe chantée : *Ecce Agnus Dei* ; *Domine, non sum dignus* dit par l’assemblée et les servants ; le thuriféraire, qui a pris le plateau pendant la communion du célébrant au précieux Sang, est à l’extrémité côté Épître, communie le premier et passe le plateau au suivant, jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place (réponse de l’utilisateur, 12/12). | js/donnees/chantee.js |
| V46 | Messe chantée : le dernier servant à communier (le cérémoniaire ; sans cérémoniaire, le premier acolyte) garde le plateau et accompagne le célébrant au rail de communion (réponse de l’utilisateur, 12/12). | js/donnees/chantee.js |
| V36 | Messe chantée : les acolytes portent leurs cierges en procession à partir de 5 servants ; à 4 servants, un acolyte porte la croix de procession. À l’évangile, ils tiennent leurs cierges du côté de l’Évangile, tournés à angle droit par rapport à l’autel, face au célébrant (réponse de l’utilisateur, 12/12). | js/donnees/chantee.js |
| V38 | Encensement de l’autel : le cérémoniaire accompagne le célébrant et pose la main sous son coude aux génuflexions ; chasuble « violon » : il n’y touche pas ; chasuble ample : il la soulève légèrement ; le thuriféraire fait de même à gauche. Le premier acolyte ôte le missel s’il est côté Épître, le second s’il est côté Évangile. Rien ne reste sur l’autel pour l’encensement et la consécration (papillons d’une messe de dévotion glissés sous le missel). Baisers d’usage faits (réponse de l’utilisateur, 12/12). | js/donnees/chantee.js |
| V39 | Pas de flambeaux à la consécration avec moins de 6 servants (réponse de l’utilisateur, 12/12). | js/donnees/chantee.js |
| V40 | Communion des fidèles : les porte-flambeaux se tiennent debout aux deux extrémités du rail de communion et se retirent une fois le tabernacle refermé ; les autres servants restent à genoux (réponse de l’utilisateur, 12/12). | js/donnees/chantee.js |
| V41 | Pas d’encensoir à l’entrée : le thuriféraire entre mains vides, ou porte le bénitier s’il y a l’aspersion ; l’encensoir allumé, l’encens imposé, n’est porté à l’entrée qu’en présence de l’évêque. Il va chercher l’encensoir une fois les prières au bas de l’autel terminées (réponse de l’utilisateur, 12/12). | js/donnees/chantee.js, js/donnees/aspersion.js |
| V42 | Aspersion : le premier acolyte (ou servant) porte le bénitier de la main droite et soulève le bord droit de la chape ; le second soulève l’autre bord (réponse de l’utilisateur, 12/12). | js/donnees/aspersion.js, js/donnees/basse.js, js/donnees/chantee.js |
| V43 | Aspersion lue : bénitier posé sur les marches avant la messe ; le célébrant remet la barrette au servant à sa droite, qui la pose sur la banquette ; on lit l’antienne et son verset, on reprend l’antienne au retour ; le second servant peut tenir le carton des versets (réponse de l’utilisateur, 12/12). | js/donnees/aspersion.js, js/donnees/basse.js |
| V47 | Aspersion à la messe chantée : le thuriféraire, qui a porté le bénitier dans la procession, le tient pour l’aspersion, à droite du célébrant ; le cérémoniaire soulève l’autre bord de la chape ; les acolytes attendent à leur place. Chasuble « ample » confirmée pour V38 (réponse de l’utilisateur, 12/12). | js/donnees/aspersion.js, js/donnees/chantee.js |
| V48 | Messe chantée, évêque en rochet et mozette : siège à la première place du chœur, côté Évangile ; postures du chœur ; debout pour recevoir l’aspersoir ; chapelain près du siège, un peu en arrière. Stehle place l’évêque à la première place du chœur, sans trône (S.R.C.), sans préciser le reste : choix de l’utilisateur (12/12). | js/donnees/chantee.js, js/donnees/aspersion.js |
| V49 | Fin de la messe chantée en présence de l’évêque : le cortège (célébrant et servants) part d’abord. Aucun texte ; à la messe basse, Le Vavasseur et Fortescue font au contraire attendre le départ du prélat. Choix de l’utilisateur (12/12). | js/donnees/chantee.js |
| V50 | Le célébrant impose et bénit l’encens, à l’autel comme à la sacristie ; l’évêque en mozette ne bénit pas l’encens (Stehle, citant Schober et la S.R.C., pour la messe solennelle). Sacristie : extension de la même règle, choix de l’utilisateur (12/12). | js/donnees/chantee.js |
| V51 | Le cérémoniaire remet le livre (ou le carton) des versets et de l’oraison ; le diacre et le sous-diacre le tiennent devant le célébrant (Fortescue). | js/donnees/aspersion.js |
| V52 | Pendant l’épître, le célébrant va s’asseoir à la banquette pour l’écouter ; le diacre l’y accompagne (Fortescue). Après l’épître, le sous-diacre transporte le missel à gauche du milieu de l’autel. Question dérivée : V58. | js/donnees/solennelle.js |
| V53 | Le célébrant lit le graduel jusqu’au *Munda cor* exclusivement : il ne dit pas *Munda cor meum* ; le diacre le dit, puis demande la bénédiction (Fortescue). | js/donnees/solennelle.js |
| V54 | Le célébrant reste tourné vers le peuple pendant que le diacre chante *Ite, missa est* ; pour *Benedicamus Domino*, il est tourné vers l’autel (Fortescue). | js/donnees/solennelle.js |
| V55 | Le diacre ouvre le tabernacle. Au rail, le diacre tient la patène sous le menton de chaque communiant ; le sous-diacre se tient à la gauche du célébrant, mains jointes (Fortescue). | js/donnees/solennelle.js |
| V56 | Dernier évangile : le sous-diacre se tient à la gauche du célébrant et fait les réponses ; le diacre reste où il est, mains jointes (Fortescue). | js/donnees/solennelle.js |
| V57 | Après le chœur, le sous-diacre revient au cérémoniaire et lui donne la paix ; le cérémoniaire la donne au thuriféraire, ou au premier acolyte s’il n’y a pas de thuriféraire (Fortescue). Au chœur : le plus digne d’abord ; sinon rang par rang, en commençant par la personne la plus proche de l’autel au rang le plus éloigné côté Évangile (correction de l’utilisateur, 12/12). Cas sans clergé : V59. | js/donnees/solennelle.js ; servants en phase 3b |
| V58 | Le célébrant revient de la banquette au coin de l’Épître par le chemin le plus court et y bénit le sous-diacre, sans rien dire. Le sous-diacre, à genoux au bord du marchepied au coin de l’Épître, tient le livre fermé, baise la main du célébrant, puis rend le livre au cérémoniaire ou à un acolyte. Le célébrant lit ensuite le graduel au coin de l’Épître, jusqu’au *Munda cor* exclusivement ; le sous-diacre transporte ensuite le missel (Fortescue). | js/donnees/solennelle.js |
| V59 | Sans clergé au chœur, le sous-diacre donne aussitôt la paix au cérémoniaire (Le Vavasseur). Le cérémoniaire la donne au thuriféraire à la crédence, ou au premier acolyte en l’absence du thuriféraire ; le premier acolyte la transmet au second (Fortescue). Ordre de Fortescue retenu (choix de l’utilisateur) ; Le Vavasseur : cérémoniaire, premier acolyte, second acolyte, thuriféraire (ou directement au thuriféraire si les acolytes tiennent les flambeaux). Les porte-flambeaux ne reçoivent pas la paix (choix de l’utilisateur). | js/donnees/solennelle.js ; servants en phase 3b |
| V60 | Le cérémoniaire ôte le missel pendant l’encensement de la croix, le tient pendant que le côté de l’Épître est encensé, puis le remet (Le Vavasseur ; Fortescue, qui note que les rubriques ne tranchent pas). Il peut en charger le thuriféraire. Les acolytes ne sont pas nommés : la règle de la messe chantée (V38) ne s’applique pas. Choix de l’utilisateur : cérémoniaire, thuriféraire en variante. | js/donnees/solennelle.js (cérémoniaire) |
| V61 | Au lieu de l’évangile : cérémoniaire à la droite du diacre, thuriféraire à sa gauche un peu en retrait, acolytes en face, sous-diacre entre eux. Le thuriféraire ferme l’encensoir et le donne au cérémoniaire, qui le présente au diacre puis le reprend (Le Vavasseur ; Fortescue). | js/donnees/solennelle.js (diacre, cérémoniaire, thuriféraire) |
| V62 | Quand les acolytes tiennent les flambeaux, le cérémoniaire donne la paix directement au thuriféraire à la crédence (Le Vavasseur) ; elle n’est pas portée aux acolytes à leur place (choix de l’utilisateur ; Fortescue muet). | js/donnees/solennelle.js (sous-diacre, cérémoniaire, thuriféraire, acolytes) |
| V63 | Avec communion des fidèles, tous les porte-flambeaux restent à genoux dans le sanctuaire jusqu’après la communion ; ils ne se retirent après l’élévation que sans communion et si le clergé ne reste pas à genoux ce jour-là (Fortescue ; Le Vavasseur). Remplace, à la messe solennelle, la place au rail retenue à la messe chantée (V40). | js/donnees/solennelle.js (porte-flambeaux, acolytes) |
| V64 | Pendant l’aspersion de la nef, le thuriféraire porte le bénitier à la droite du diacre (ou devant lui) (Fortescue). | js/donnees/aspersion.js (thuriféraire) |
| V65 | Le cérémoniaire conduit les ministres sacrés à travers l’église pendant l’aspersion du peuple et leur passe le livre des versets au moment voulu (Fortescue). | js/donnees/aspersion.js (cérémoniaire) |

| V22 | Messe basse à deux servants : le premier fait presque tout (barrette, manuterge au lavabo, plateau) ; le second répond avec lui, transporte le missel et, au lavabo, verse l'eau en tenant le bassin ; burettes : vin au premier, eau au second, à l'offertoire et aux ablutions (usage de l'utilisateur, 11/12) ; tous deux soulèvent la chasuble ; clochette au premier (Fortescue ; Le Vavasseur pour la clochette). | js/donnees/basse.js (servant-1, servant-2) |
| V23 | Prescrit par le Missel : le célébrant dit « *tibi, pater* » et « *te, pater* », tourné et profondément incliné vers l'évêque ; rien ne change pour le servant, qui se tourne vers le célébrant. | js/donnees/basse.js (célébrant, servant) |
| V24 | Le célébrant ne baise pas le livre et ne dit pas *Per evangelica dicta* (Missel) ; l'évêque baise le livre et dit la formule (Le Vavasseur, Fortescue, Stehle) ; à genoux selon le CE, debout selon Le Vavasseur. | js/donnees/basse.js (célébrant, évêque, chapelain) |
| V27 | Servant seul : réponses de l'évangile sur la marche supérieure près du missel, puis passage côté Épître, au bas des marches, pour toute la lecture (Fortescue ; Missel pour *Laus tibi, Christe*) ; de même au dernier évangile. | js/donnees/basse.js (servant) |
| V29 | Cas d'omission des prières léonines selon Fortescue (décrets jusqu'au 9 mars 1960) : messe tenant lieu de messe solennelle, messe célébrée avec solennité, messe suivie d'une fonction ou d'un exercice pieux, messe avec homélie, messe dialoguée les dimanches et grandes fêtes. | js/donnees/commun.js (note de la partie) |
| V32 | Usage de l'utilisateur (11/12) : le servant reçoit le voile, le plie en trois et le pose sur l'autel côté Épître ; après les ablutions, il porte le missel au coin de l'Épître, puis porte le voile à la gauche du célébrant, ouvre la bourse, la pose, donne le voile puis la bourse. Classé « usage courant » (le Missel fait couvrir le calice par le célébrant). | js/donnees/basse.js (célébrant, servant, servant-1) |
| V03 | Aspersion selon Stehle dans tous les cas : le célébrant présente l'aspersoir avec les baisers ; l'évêque se signe, puis asperge le célébrant et ceux qui l'accompagnent. Textes : Stehle pour l'évêque au chœur à la messe solennelle ; Le Vavasseur diffère (contact, sans aspersion). Messe chantée et prie-Dieu : aucun texte, choix de l'utilisateur (11/12). | RECAPITULATIF § 3.2, 3.4, 4 ; à appliquer dans js/donnees/aspersion.js (phases 2 à 4) |
| V04 | Messe chantée, évêque en mozette : livre de l'évangile porté à baiser à l'évêque ; le célébrant ne le baise pas et ne dit pas *Per evangelica dicta* (Missel ; Stehle diffère pour la messe solennelle). Encensement après l'oblation : le célébrant 2 coups (Stehle ; Gromier : 3), puis l'évêque 3 coups, une seule fois, par le cérémoniaire. Qui encense : aucun texte, choix de l'utilisateur (11/12). | RECAPITULATIF § 3.4 ; à appliquer dans js/donnees/chantee.js (phase 2) |
| V21 | Pontificale sans servant du lavabo : le 1er acolyte tient l'aiguière et le bassin, le 2e porte la serviette ; le prêtre assistant la présente. Usage attesté dans un guide récent ; aucun texte classique ne répartit ces objets. Choix de l'utilisateur (11/12). | RECAPITULATIF § 3.7 ; à appliquer dans js/donnees/pontificale.js (phase 5) |
| V25 | En arrivant : inclination profonde à l'évêque, puis révérence à l'autel (Missel). En partant : révérence au prélat, puis révérence à l'autel au bas des degrés (Missel, ordre vérifié dans l'édition de 1962) ; le célébrant attend que l'évêque se soit retiré (Fortescue, Le Vavasseur). Aucune rubrique ne dit que l'évêque rend le salut : geste retiré des fiches. | js/donnees/basse.js (célébrant, évêque) |
| V26 | Chapelain à genoux près du prie-Dieu, un peu en arrière. Aucun texte ne fixe sa place ; le CE dit seulement qu'il assiste en cotta. Choix de l'utilisateur (11/12). | js/donnees/basse.js (chapelain) |
| V28 | Calotte de l'évêque assistant : ôtée à la préface, reprise après la communion. Aucun texte propre ; analogie avec la règle du chœur (Fortescue). Choix de l'utilisateur (11/12). | js/donnees/basse.js (évêque) |
| V33 | Messe basse à deux servants, après la communion (usage de l'utilisateur, 11/12) : côte à côte au coin de l'Épître, vin (premier) puis eau (second) ; burettes posées ; génuflexion ensemble au milieu ; le premier monte côté Évangile en passant devant le second et prend le missel, le second prend le voile côté Épître par les coins supérieurs, bras croisés, croix vers le peuple ; ils descendent ensemble, se retournent, le second décroise les bras ; ils remontent en se croisant au milieu, avec génuflexion *in plano*, le premier passant en premier ; missel ouvert au temporal ou au sanctoral, voile posé à plat, bourse ouverte, voile puis bourse donnés ; chacun salue le célébrant avant de redescendre. | js/donnees/basse.js (servant-1, servant-2) |
| V66 | Prières au bas de l’autel : évêque au milieu, célébrant à sa gauche un peu en arrière, prêtre assistant à sa droite, diacres assistants derrière l’évêque, diacre et sous-diacre derrière le célébrant. Seul le célébrant répond à l’évêque ; les autres disent les prières entre eux. Après *Indulgentiam*, le célébrant recule entre ses ministres ; les diacres assistants achèvent les versets avec l’évêque jusqu’à *Oremus* exclu (Stehle, choix de l’utilisateur, 12/12). L’évêque bénit le célébrant et les ministres et retourne au trône en bénissant le chœur (Fortescue). | js/donnees/solennelle.js (célébrant, diacre, sous-diacre, évêque, prêtre assistant, diacres assistants) |
| V67 | L’évêque lit au missel tenu par le porte-livre : introït, épître, graduel, évangile, offertoire, communion (Stehle, choix de l’utilisateur, 12/12). Kyrie, Gloria, Credo, Sanctus, Agnus Dei de mémoire, avec ses assistants. Le prêtre assistant ne lit pas. | js/donnees/solennelle.js (évêque, prêtre assistant, diacres assistants) |
| V68 | Bénédiction chantée, *Sit nomen Domini* compris, l’évêque couvert de la barrette. Le célébrant ne s’agenouille pas : il se retire vers le côté de l’Épître et s’incline profondément. Diacre et sous-diacre à genoux au bord du marchepied (lieu : choix de l’utilisateur). Prêtre assistant et diacres assistants debout, inclinés (choix de l’utilisateur, 12/12). | js/donnees/solennelle.js (célébrant, diacre, sous-diacre, évêque, prêtre assistant, diacres assistants) |
| V69 | Offertoire : le prêtre assistant encense l’évêque (trois coups doubles), puis le diacre encense le prêtre assistant et les deux diacres assistants (deux coups doubles chacun) (Fortescue ; Stehle). Question dérivée : V77. | js/donnees/solennelle.js (diacre, prêtre assistant, diacres assistants) |
| V70 | Le prêtre assistant monte à la droite du célébrant, fait la génuflexion, baise l’autel avec lui et reçoit la paix (Stehle, choix de l’utilisateur, 12/12) ; il la porte à l’évêque sans révérence préalable ; l’évêque la donne aux deux diacres assistants ; le prêtre assistant la donne au sous-diacre, qui la porte au chœur, puis au diacre et au cérémoniaire. Question dérivée : V78. | js/donnees/solennelle.js (célébrant, diacre, sous-diacre, évêque, prêtre assistant, diacres assistants) |
| V71 | L’évêque ôte et remet lui-même sa barrette, la confie au premier diacre assistant et la reprend de lui (Fortescue). Barrette portée assis et pour bénir ; ôtée debout ou à genoux. | js/donnees/solennelle.js, js/donnees/aspersion.js (évêque, premier diacre assistant) |
| V72 | Omis : les baisers de politesse envers le célébrant (barrette, chaînes de l’encensoir, main). Gardés : patène et calice à l’offertoire ; patène et main du célébrant après le *Pater* (Fortescue ; Stehle). | js/donnees/solennelle.js, js/donnees/aspersion.js (célébrant, diacre, sous-diacre) |
| V73 | Le célébrant reste au coin de l’Épître, tourné vers le missel, jusqu’au *Dominus vobiscum* du diacre ; le diacre s’incline vers lui sans s’agenouiller et va au trône (Fortescue ; Stehle). | js/donnees/solennelle.js (célébrant, diacre) |
| V74 | Pas d’eau bénite à la porte quand l’aspersion suit ; l’évêque la reçoit au trône (choix de l’utilisateur, 12/12, schéma de Stehle). | js/donnees/solennelle.js (évêque) |
| V75 | Évêque en cappa encensé une seule fois, à l’offertoire, debout et découvert, par le prêtre assistant, de trois coups doubles (CE ; Fortescue ; Stehle). Célébrant encensé aux trois encensements, de deux coups doubles. | js/donnees/solennelle.js (célébrant, diacre, évêque, prêtre assistant) |
| V76 | Le clergé de la messe arrive d’abord et attend l’évêque à la banquette ; l’évêque, avec ses assistants, reçoit l’eau bénite à la porte (sauf aspersion), bénit le célébrant et les ministres, prie au prie-Dieu ; les ministres vont au bas de l’autel quand il se relève, ou, avec l’aspersion, quand il va au trône (Fortescue ; Stehle). Question dérivée : V80. | js/donnees/solennelle.js (célébrant, diacre, sous-diacre, évêque, prêtre assistant, diacres assistants) |
| V77 | Offertoire : le diacre encense le célébrant, porte l’encensoir au trône, fait la génuflexion devant l’évêque et le remet au prêtre assistant ; l’évêque se lève et le prêtre assistant l’encense (trois coups doubles) ; l’évêque le bénit ; le prêtre assistant rend l’encensoir au diacre, qui l’encense ainsi que les deux diacres assistants (Fortescue ; Stehle). | js/donnees/solennelle.js (célébrant, diacre, évêque, prêtre assistant) |
| V78 | Le prêtre assistant donne la paix au sous-diacre *in plano* devant le trône, où celui-ci l’attend (Stehle, prêtre assistant non chanoine ; choix de l’utilisateur, 12/12). Chanoine : à sa stalle. | js/donnees/solennelle.js (sous-diacre, prêtre assistant) |
| V79 | L’évêque bénit l’encens assis et couvert de la barrette, aux trois encensements, d’une seule bénédiction ; le thuriféraire remet la navette au prêtre assistant, qui sert la cuiller. À l’offertoire, il se lève pour lire l’antienne, puis se rassied (Fortescue ; Stehle). | js/donnees/solennelle.js (évêque, prêtre assistant) |
| V80 | Au prie-Dieu, les assistants s’agenouillent derrière l’évêque (Fortescue ; choix de l’utilisateur, 12/12). | js/donnees/solennelle.js (prêtre assistant, diacres assistants) |
| V81 | Servants laïcs : génuflexion simple à l’évêque dans son diocèse (chanoines, prélats et célébrant : inclination profonde), en arrivant au trône, en le quittant et en passant devant lui ; porte-livre et porte-bougeoir la font avant et après leur service, jamais en tenant le livre ou le bougeoir (Fortescue ; Stehle). | js/donnees/solennelle.js (tous les servants) |
| V82 | Le premier cérémoniaire dirige le trône (lectures, encens, paix), le second les ministres et l’autel (Stehle). Thuriféraire à genoux pendant l’imposition, navette au prêtre assistant ; à l’introït il part de sa place près de la crédence (choix de l’utilisateur, cohérent avec V41) ; à l’offertoire il accompagne le diacre au trône (Stehle). Question dérivée : V89. | js/donnees/solennelle.js (cérémoniaires, thuriféraire, naviculaire), js/donnees/aspersion.js |
| V83 | Porte-livre et porte-bougeoir à genoux quand l’évêque est assis ou à genoux, debout quand il est debout ; bougeoir de la main droite, à la droite du porte-livre ; hors des lectures, porte-livre à la gauche et porte-bougeoir à la droite de l’évêque (Fortescue ; Stehle). | js/donnees/solennelle.js (porte-livre, porte-bougeoir), js/donnees/commun.js |
| V84 | Les servants du trône attendent l’évêque au trône ; le caudataire arrive avec lui (Fortescue). | js/donnees/solennelle.js, js/donnees/aspersion.js |
| V85 | Caudataire : traîne des deux mains en marche ; à l’arrêt, debout ou à genoux à l’écart, près de l’évêque (au trône du côté de l’autel ; aux prières, du côté de l’Évangile) ; jamais assis sur la marche du trône ; traîne étendue quand l’évêque s’assied ou s’agenouille (choix de l’utilisateur). | js/donnees/solennelle.js (caudataire), js/donnees/aspersion.js, js/donnees/commun.js |
| V86 | Prières au bas de l’autel : premier cérémoniaire du côté de l’Épître, second du côté de l’Évangile ; coussin placé par un servant sous la direction du premier cérémoniaire ; le second accompagne le sous-diacre qui porte la paix (Fortescue ; Stehle). | js/donnees/solennelle.js (cérémoniaires), js/donnees/aspersion.js |
| V87 | Servants du trône : paix reçue des cérémoniaires ; à la communion, juste avant les cérémoniaires (second, puis premier en fin de ligne) (choix de l’utilisateur). Question dérivée : V91. | js/donnees/solennelle.js (servants du trône, cérémoniaires, prêtre assistant) |
| V88 | Le thuriféraire fait bénir l’encens au trône, puis revient attendre devant l’autel ; cortège au trône : thuriféraire, acolytes, sous-diacre, diacre ; tous à genoux pendant la bénédiction du diacre, les acolytes en ligne derrière les ministres (Fortescue ; Stehle ; choix de l’utilisateur). Question dérivée : V90. | js/donnees/solennelle.js (cérémoniaires, thuriféraire, naviculaire, acolytes) |
| V89 | À l’offertoire, après le prêtre assistant et les diacres assistants, le diacre encense le chœur, le thuriféraire à sa gauche ; le thuriféraire encense ensuite le diacre, puis le reste comme à l’ordinaire (Stehle ; Fortescue). | js/donnees/solennelle.js (diacre, thuriféraire, cérémoniaires) |
| V90 | Vers la fin du graduel, le diacre pose le livre sur l’autel, va au trône baiser la main de l’évêque, à genoux ; le thuriféraire l’y suit pour la bénédiction de l’encens ; le diacre revient dire *Munda cor meum* à genoux sur le degré inférieur, au milieu. Pendant la bénédiction du diacre, tous à genoux, sous-diacre compris (sauf chanoine) ; les assistants du trône debout (Fortescue ; Stehle). | js/donnees/solennelle.js (diacre, sous-diacre, thuriféraire, évêque, prêtre assistant, cérémoniaires) |
| V91 | Le prêtre assistant donne la paix au premier cérémoniaire, qui la porte au porte-livre ; celui-ci la transmet au porte-bougeoir, puis au caudataire. Le second cérémoniaire la reçoit du sous-diacre (extension de la messe pontificale, Fortescue ; Stehle ; choix de l’utilisateur). | js/donnees/solennelle.js (prêtre assistant, cérémoniaires, servants du trône) |
| V92 | Tierce non décrite (choix de l’utilisateur) : l’évêque se revêt directement (Stehle). Un serviteur ôte ses chaussures ; le sous-diacre, à genoux, met les bas puis les sandales, pied droit d’abord, aidé du second cérémoniaire, et les ôte à la fin (Fortescue ; Stehle). | js/donnees/pontificale.js |
| V93 | Le diacre revêt l’évêque, aidé au besoin du sous-diacre (croix pectorale après le cordon) ; gant droit au diacre, gauche au sous-diacre ; anneau par le prêtre assistant ; mitre précieuse par le diacre. Manipule : le sous-diacre le baise, le fait baiser, le met et baise la main. Offertoire : les diacres assistants ôtent l’anneau et les gants, le prêtre assistant remet l’anneau (Fortescue ; Stehle). | js/donnees/pontificale.js |
| V94 | Le prêtre assistant (amict, chape) et les diacres assistants (amict, dalmatique) se revêtent au premier lavement des mains (corrigé par V103 : diacres assistants avant le lavement, prêtre assistant après) ; diacre et sous-diacre prennent le manipule à la banquette après l’habillement de l’évêque (Fortescue ; Stehle). Question dérivée : V103. | js/donnees/pontificale.js |
| V95 | Marche : l’évêque entre le prêtre assistant et le diacre, un peu en arrière, puis les diacres assistants, le porte-mitre et le porte-crosse. Prières : prêtre assistant à gauche, diacre à droite, diacres assistants derrière (Fortescue ; choix de l’utilisateur). L’évêque monté, les diacres assistants restent au pied des degrés, un de chaque côté (Stehle) ; le prêtre assistant va à son siège. Question dérivée : V104. | js/donnees/pontificale.js |
| V96 | Diacre et sous-diacre à la banquette, côté Épître, debout ou assis comme l’évêque ; Kyrie, Gloria et Credo dits entre eux ; *Munda cor meum* à genoux sur le degré inférieur (Fortescue ; Stehle). | js/donnees/pontificale.js |
| V97 | Mitre précieuse jusqu’à l’introït et après le Credo, orfrayée de l’introït au Credo. Au trône, le premier diacre assistant met mitre et grémial, le second les ôte ; à l’autel, le diacre ; le porte-mitre présente la mitre, le porte-crosse la crosse. Calotte ôtée par le premier cérémoniaire juste avant la préface, rendue après les ablutions (Fortescue ; Stehle). | js/donnees/pontificale.js |
| V98 | Marche à l’offertoire en bénissant le chœur ; calice apporté à l’arrivée de l’évêque ; prêtre assistant au missel jusqu’à l’*Agnus Dei* ; diacres assistants au pied des degrés, à genoux sur le degré à l’élévation ; missel ôté par le prêtre assistant avec le porte-bougeoir ; encensement : évêque, prêtre assistant, diacres assistants, clergé, sous-diacre, puis le diacre par le thuriféraire (Fortescue ; Stehle). Question dérivée : V105. | js/donnees/pontificale.js |
| V99 | Paix de l’évêque au prêtre assistant, aux diacres assistants, au diacre et au sous-diacre ; le prêtre assistant la porte au chœur avec le second cérémoniaire, qui la transmet au reste. Communion sans mitre : le diacre tient le ciboire, le sous-diacre la patène ; mitre reprise après les ablutions (Fortescue ; Stehle). | js/donnees/pontificale.js |
| V100 | Indulgence publiée par le prêtre assistant au coin de l’Épître après la bénédiction, s’il n’y a eu ni sermon ni bénédiction papale ; il est à genoux au coin de l’Épître pendant la bénédiction. Dernier évangile commencé au milieu, poursuivi vers le trône, génuflexion au trône (Fortescue, choix de l’utilisateur) ; le prêtre assistant porte le missel (Stehle). | js/donnees/pontificale.js |
| V101 | Procession : porte-croix entre les acolytes, clergé, sous-diacre, diacre et prêtre assistant, évêque entre les diacres assistants ; croix posée dans son support, côté Évangile (Fortescue). | js/donnees/pontificale.js |
| V102 | Dévêtement au trône (Stehle ; choix de l’utilisateur), puis visite au Saint-Sacrement ; prêtre assistant et diacres assistants vont quitter leurs ornements ; sortie dans l’ordre d’entrée, la croix en tête (choix de l’utilisateur). | js/donnees/pontificale.js |
| V103 | Un serviteur de l’évêque ôte la cappa ; le premier diacre assistant ôte la croix pectorale (si elle est sur la cappa) et l’anneau ; les diacres assistants vont prendre la dalmatique et reviennent avant le lavement ; l’évêque se lave les mains couvert de la barrette ; le prêtre assistant étend une serviette sur ses genoux et présente la seconde, puis va prendre la chape (Fortescue). | js/donnees/pontificale.js |
| V104 | Arrivée : diacre et sous-diacre à genoux derrière l’évêque au prie-Dieu (choix de l’utilisateur, analogie V80). Prières au bas : sous-diacre côté Évangile, à la gauche du prêtre assistant ; après *Indulgentiam*, il reçoit le manipule du second cérémoniaire et le met à l’évêque (Fortescue). | js/donnees/pontificale.js |
| V105 | Prêtre assistant au livre de l’offertoire à l’*Agnus Dei*, sauf au Lavabo et à l’élévation ; à genoux au bord du marchepied à partir de *Qui pridie* (moment : choix de l’utilisateur), puis retour au livre avec le porte-bougeoir (Fortescue). | js/donnees/pontificale.js |
| V106 | Mitres sur l’autel ou la crédence, fanons vers l’extérieur ; porte-mitre et porte-crosse près de la crédence avant la procession, en vimpe ; au trône derrière le premier diacre assistant (choix de l’utilisateur) ; à l’autel derrière les diacres assistants, côté Épître ; ils suivent l’évêque en procession ; la crosse prise de la main gauche pour la bénédiction (Fortescue). Tenant l’insigne, ils ne se signent pas (choix de l’utilisateur). | js/donnees/pontificale.js |
| V107 | Porte-livre à genoux devant l’évêque ; canon pontifical reçu du prêtre assistant pour l’intonation du Gloria, livre tenu pour celle du Credo (Fortescue) ; prières des ornements (choix de l’utilisateur). Porte-bougeoir au livre à la gauche du prêtre assistant dès l’offertoire ; à *Qui pridie*, bougeoir posé sur l’autel et génuflexion sur le degré inférieur côté Évangile, puis retour au livre (Fortescue). | js/donnees/pontificale.js |
| V108 | Un serviteur de l’évêque ôte et rend la cappa (Fortescue) ; le caudataire la garde pliée à la crédence (choix de l’utilisateur). | js/donnees/pontificale.js |
| V109 | Le second diacre assistant remet le grémial à un servant, de qui le premier le reprend (Fortescue) ; entre deux usages, le porte-grémial le garde en main près du trône, derrière les diacres assistants (choix de l’utilisateur). | js/donnees/pontificale.js |
| V110 | Le prêtre assistant présente la serviette, les servants à genoux (Fortescue) ; la serviette est apportée sur le bassin par le servant du lavabo, à genoux au bord du marchepied, au coin de l’Épître (choix de l’utilisateur). Sans servant du lavabo : V21. | js/donnees/pontificale.js |
| V111 | Le second cérémoniaire, à l’autel, remet chaque ornement à un servant ; les servants (ce peuvent être les porte-flambeaux, V07) les portent un à un au trône, dans l’ordre où on les met ; le diacre les met à l’évêque (Fortescue). | js/donnees/pontificale.js |
| V112 | Le diacre encense l’évêque, le prêtre assistant, les diacres assistants, les prélats et chanoines, puis le sous-diacre ; placé derrière l’évêque, il est encensé par le thuriféraire, qui encense ensuite le reste du clergé, les cérémoniaires, les servants et le peuple (Fortescue). Servants : cérémoniaires, porteurs d’insignes, caudataire, acolytes, un coup simple ; peuple, trois coups simples (choix de l’utilisateur, comme V37). | js/donnees/pontificale.js |
| V113 | Les acolytes déposent leurs chandeliers à la crédence ; la croix va dans son support, côté Évangile (Fortescue). | js/donnees/pontificale.js |
| V114 | Au trône, le premier cérémoniaire est à la gauche de l’évêque ; à l’arrivée au sanctuaire, côté Épître (Fortescue) ; de l’offertoire à la fin, *in plano* côté Épître (choix de l’utilisateur). | js/donnees/pontificale.js |
| V115 | Le prêtre assistant donne la paix au second cérémoniaire, qui la donne au clergé non chanoine, au premier cérémoniaire et aux servants (Fortescue) : au thuriféraire, qui la transmet aux acolytes (comme V59) ; le premier cérémoniaire la porte aux servants du trône (comme V91), aux porteurs d’insignes et au servant du lavabo (choix de l’utilisateur). Porte-flambeaux exclus (V59). Question dérivée : V117. | js/donnees/pontificale.js |
| V116 | Le thuriféraire et le naviculaire vont à la porte et marchent en tête de la procession d’entrée (choix de l’utilisateur ; Fortescue met le thuriféraire en tête de la procession). | js/donnees/pontificale.js |
| V117 | Le porte-grémial reçoit la paix du premier cérémoniaire juste après le caudataire, avant les porteurs d’insignes et le servant du lavabo (choix de l’utilisateur ; Fortescue fait donner la paix « aux servants » sans les nommer). | js/donnees/pontificale.js |
| V118 | Le célébrant n’écoute que l’épître chantée par le cérémoniaire : il va s’asseoir, revient par le plus court chemin quand elle est chantée et lit le graduel au coin de l’Épître (lecture du graduel : choix de l’utilisateur). | js/donnees/chantee.js |
| V119 | Épistolier, à défaut second missel ou missel des fidèles ; génuflexion au milieu, place de l’épître *in plano* côté Épître, attente du célébrant assis ; retour, génuflexion, livre à la crédence ; pas de bénédiction ni de *Deo gratias* ; inclination au célébrant après chaque génuflexion (choix de l’utilisateur). | js/donnees/chantee.js |

## Points résolus du Missel (réponse du 22 décembre 2026)

| N° | Réponse | Appliquée dans |
|---|---|---|
| M14 | Préface de la messe chrismale : latin du Missel de 1962, relu sur l'image ; traduction rédigée pour le site, à la demande de l'utilisateur. | `prefaces.js`, `preface-chrismale` |
| M16 | Croix placées comme dans le Missel : *Ab illo bene+dicáris* (deux fois) et *+ Inítium sancti Evangélii* ; en français, « Soyez + béni » et « + Commencement ». | `ordinaire.js`, `ab-illo-introit`, `ab-illo-evangile`, `initium` |

## Points résolus des partitions grégoriennes (réponses du 22 décembre 2026)

Détail et sources : `sources/reponses-M12-G01-G05.md`.

| N° | Réponse retenue | Appliqué dans |
|---|---|---|
| G01 | Aucun texte du Bréviaire ou du Rituel romain consulté ne tranche l'intonation du *Pater* de la bénédiction de la table (une version dominicaine imprime seulement *Pater noster, etc., secreto*). Choix de l'utilisateur maintenu : intonation chantée comme dans le document de Nursie ; rubrique du site inchangée. | `js/gregorien/prieres.js`, `js/prieres/usuelles.js` (inchangés) |
| G02 | Choix de l'utilisateur maintenu : premier verset du *De profúndis* intégré. Comparaison avec une édition de 1961 ou antérieure à faire sur une image de la page du *Liber Usualis*. | `js/gregorien/prieres.js` (inchangé) |
| G03 | Saint Nom de Jésus : mélodie sur un ton des litanies de Lorette, d'après un *Cantuale* de Solesmes de 1906 (choix de l'utilisateur), à transcrire d'après une image du livre. Précieux Sang : aucune mélodie antérieure à 1962, adaptation des litanies des Saints maintenue. Saint Michel : adaptation maintenue. | `js/gregorien/prieres.js` (en attente de l'image) |
| G04 | Dimanche des Rameaux : pas d'aspersion (Missel de 1962, *omissa aspersione aquæ*) ; le *Glória Patri* est omis au temps de la Passion. La rubrique de l'Ordinaire reprenait la mention antérieure à 1955. | `ordinaire.js` (rubrique de l'aspersion), `js/chants/kyriale.js` |
| G05 | Confirmé : en grégorien, le Sanctus et le Benedictus se chantent à la suite ; sinon, le Benedictus après la consécration (instruction *De musica sacra*, 1958, n. 27 d). | `js/chants/kyriale.js` (« à vérifier » retiré) |

## Point résolu des Prières (réponse du 22 décembre 2026)

| N° | Fichier | Question | Réponse |
|---|---|---|---|
| Q01 | `js/prieres/penitence.js` (manière de se confesser) | Forme latine de « Bénissez-moi, mon Père, parce que j’ai péché », introuvable dans les livres consultés. | Forme donnée par l’utilisateur : *Bénedic, mihi pater, quia peccávi* (accents posés pour le site). |
