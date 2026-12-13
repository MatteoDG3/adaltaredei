# Récapitulatif des configurations (état à la fin de la phase 6)

Ce document fixe, pour chaque configuration (type de messe × évêque diocésain présent ou non), le clergé, la place de l'évêque, les rôles de servants, le nombre de servants, l'ordre d'apparition des rôles, les fonctions cumulées et l'aspersion. Il sert de cahier des charges aux fichiers de données (`js/donnees/*.js`).

Révisions du 11 décembre 2026 : intégration des réponses du cérémoniaire aux points V01 à V19, puis V03, V04, V14 et V20 ; révisions suivantes jusqu’aux réponses V111 à V116, puis V117 (13 décembre 2026). Textes complets dans `sources/`.

**Références** : rubriques du Missel romain de 1962 (avec le Code des rubriques de 1960) ; Fortescue, O'Connell et Reid, *The Ceremonies of the Roman Rite Described* (source principale) ; Le Vavasseur, Haegy et Stercky (vocabulaire français) ; *Caeremoniale Episcoporum* (CE) pour l'évêque. Ouvrages cités en complément par les réponses : Stehle, *Manual of Episcopal Ceremonies* ; décrets de la S.R.C. En cas de désaccord, 1962 l'emporte sur les ouvrages antérieurs.

**Conventions**
- *Servants* : laïcs en surplis, cérémoniaire compris. Le clergé n'est jamais compté dans le nombre de servants.
- Un point marqué **[Vnn]** renvoie à `A_VERIFIER.md` : « tranché » quand la question a reçu une réponse (section « Points résolus ») ; sinon il reste ouvert.
- Niveaux des actions : « rubrique » = prescrit par le Missel ou le CE, ou décrit comme norme par Fortescue (à défaut, par Le Vavasseur ou Stehle quand ils ne se contredisent pas) ; « usage courant » = présenté comme facultatif ou coutumier (naviculaire, crucifère à l'entrée, flambeaux à la messe chantée, clochette…) ; « à vérifier » = aucun texte trouvé, ou textes en désaccord (la fiche donne alors les deux versions).
- Cas non décrits par les textes (messe chantée en présence de l'évêque) : un geste est retenu quand la messe basse et la messe solennelle s'accordent sur lui ; sinon il est « à vérifier ».
- Vocabulaire : le site n'emploie pas le mot « céroféraire », qui désigne les acolytes dans le CE et les porte-flambeaux chez Le Vavasseur. Il dit « acolytes » et « porte-flambeaux » ; le glossaire explique les deux sens.
- Le site ne gère pas le calendrier : cocher l'aspersion suppose qu'il s'agit de la messe principale d'un dimanche.
- Exclus : Requiem, Semaine sainte, ordinations, exposition du Saint-Sacrement, évêque autre que l'évêque diocésain.

---

## 1. Tableau de synthèse

| Configuration | Clergé | Place de l'évêque | Rôles de servants possibles | Servants min–max | Aspersion | Source suivie |
|---|---|---|---|---|---|---|
| **Basse** | Célébrant | — | Servant seul ; ou 1er et 2e servant | 1–2 | Oui | Rubriques 1962 ; Fortescue ; Le Vavasseur |
| **Basse + évêque** | Célébrant ; évêque diocésain assistant | Prie-Dieu devant l'autel, légèrement du côté de l'Épître ; rochet et mozette | Servant(s) ; chapelain | 1–3 | Oui ; part de l'évêque **[V03, tranché]** | Rubriques 1962 ; CE ; Fortescue |
| **Chantée** | Célébrant | — | Servant seul ; 1er et 2e acolyte ; cérémoniaire ; thuriféraire ; naviculaire ; 2 porte-flambeaux ; crucifère | 1–8 | Oui | Rubriques 1962 ; Fortescue |
| **Chantée + évêque** | Célébrant ; évêque diocésain assistant | Première place au chœur (siège préparé), rochet et mozette, sans trône **[V04, tranché]** | Ceux de la chantée + chapelain | 1–9 | Oui ; part de l'évêque **[V03, tranché]** | Rubriques 1962 ; CE ; Fortescue |
| **Solennelle** | Célébrant ; diacre ; sous-diacre | — | Cérémoniaire ; thuriféraire ; naviculaire ; 1er et 2e acolyte ; porte-flambeaux (2, 4 ou 6) ; crucifère | 4–12 | Oui | Rubriques 1962 ; Fortescue |
| **Solennelle + évêque** | Célébrant ; diacre ; sous-diacre ; évêque diocésain assistant ; prêtre assistant ; 1er et 2e diacre assistant (habit de chœur) | Trône côté Évangile, en cappa magna | Ceux de la solennelle + second cérémoniaire, porte-livre, porte-bougeoir, caudataire | 7–16 | Oui, avec le rite propre au trône | Rubriques 1962 ; CE ; Fortescue |
| **Pontificale au trône** | Évêque diocésain célébrant ; prêtre assistant (chape) ; 1er et 2e diacre assistant (dalmatique) ; diacre ; sous-diacre ; sous-diacre porte-croix (tunique) | Trône côté Évangile (il célèbre) | 1er et 2e cérémoniaire ; thuriféraire ; naviculaire ; 1er et 2e acolyte ; porte-mitre ; porte-crosse ; porte-livre ; porte-bougeoir ; caudataire ; porte-grémial ; servant du lavabo ; porte-flambeaux (4, 6 ou 8) | 13–21 | Non : omise quand l'évêque célèbre solennellement (CE). L'évêque reçoit l'aspersoir à son arrivée, présenté par le prêtre assistant | CE ; Fortescue ; rubriques 1962 |

Pour la messe pontificale, la case « Évêque diocésain présent » est affichée cochée et grisée (« À la messe pontificale au trône, c'est l'évêque diocésain qui célèbre »), et la case « Aspersion » n'est pas affichée.

---

## 2. Liste des rôles

### Clergé

| Identifiant prévu | Nom français | Nom latin | Configurations |
|---|---|---|---|
| `celebrant` | Célébrant | Sacerdos celebrans | toutes sauf pontificale |
| `diacre` | Diacre | Diaconus | solennelle, pontificale |
| `sous-diacre` | Sous-diacre | Subdiaconus | solennelle, pontificale |
| `eveque` | Évêque diocésain | Episcopus | assistant : basse, chantée, solennelle avec évêque ; célébrant : pontificale |
| `pretre-assistant` | Prêtre assistant | Presbyter assistens | solennelle avec évêque (habit de chœur), pontificale (chape) |
| `diacre-assistant-1`, `diacre-assistant-2` | 1er et 2e diacre assistant | Diaconi assistentes | solennelle avec évêque (habit de chœur), pontificale (dalmatique) |
| `sous-diacre-porte-croix` | Sous-diacre porte-croix | Subdiaconus crucifer | pontificale : amict, aube, cordon, tunique ; ce n'est pas le sous-diacre de la messe |

### Servants

| Identifiant prévu | Nom français | Nom latin | Remarque |
|---|---|---|---|
| `servant` | Servant (seul) | Minister | messe basse ; messe chantée à un servant |
| `servant-1`, `servant-2` | 1er et 2e servant | Ministri | messe basse à deux servants |
| `chapelain` | Chapelain de l'évêque | Capellanus | basse et chantée avec évêque ; en cotta selon le CE |
| `ceremoniaire` | Cérémoniaire (1er cérémoniaire en présence de l'évêque) | Caeremoniarius | à la pontificale, Fortescue le veut dans les ordres sacrés |
| `ceremoniaire-2` | Second cérémoniaire | Caeremoniarius secundus | solennelle avec évêque, pontificale ; mêmes exigences |
| `thuriferaire` | Thuriféraire | Thuriferarius | |
| `naviculaire` | Naviculaire | Navicularius | usage courant |
| `acolyte-1`, `acolyte-2` | 1er et 2e acolyte | Acolythi (ceroferarii dans le CE) | |
| `porte-flambeau-1` à `-8` | Porte-flambeaux | — (nom latin des porteurs non vérifié ; flambeaux : intorticia) | |
| `crucifere` | Crucifère | Crucifer | chantée et solennelle : usage courant |
| `porte-livre` | Porte-livre | Minister de libro | |
| `porte-bougeoir` | Porte-bougeoir | Minister de candela | |
| `caudataire` | Caudataire | Caudatarius | soutane violette et manteau noir, sans surplis, quand l'évêque est en cappa ; en surplis à la pontificale |
| `porte-mitre` | Porte-mitre (avec vimpe) | Minister de mitra | pontificale |
| `porte-crosse` | Porte-crosse (avec vimpe) | Minister de baculo | pontificale |
| `porte-gremial` | Porte-grémial | Minister de gremiali | pontificale ; cumulé par le caudataire aux petits effectifs |
| `lavabo` | Servant du lavabo (aiguière et bassin) | — | pontificale ; la serviette est présentée par le prêtre assistant ; à défaut, les acolytes |
| `porte-benitier` | Porte-bénitier | — | jamais un rôle séparé : fonction cumulée pendant l'aspersion |

---

## 3. Détail par configuration

Les tableaux « nombre de servants → rôles » donnent la composition exacte pour chaque valeur du curseur. Les rôles qui vont par paires (acolytes, porte-flambeaux) apparaissent ensemble. Pour que chaque cran change le résultat, le naviculaire, rôle de plus faible priorité, disparaît au cran où une paire entre, puis réapparaît au cran suivant ; ses fonctions passent alors au thuriféraire.

### 3.1 Messe basse, sans évêque

- **Clergé** : le célébrant.
- **Servants** : 1 à 2. Un seul servant est ce que suppose la rubrique ; deux servants sont décrits par Fortescue.

| Servants | Rôles | Fonctions cumulées |
|---|---|---|
| 1 | servant | toutes : réponses, transport du missel, burettes, lavabo, clochette (usage courant), plateau de communion |
| 2 | servant-1, servant-2 | 1er servant (côté Épître) : barrette, burette de vin, manuterge, clochette, plateau de communion, vin des ablutions, missel après les ablutions ; 2e servant (côté Évangile) : burette d’eau, eau du lavabo et des ablutions, missel avant l’évangile, voile et bourse ; réponses ensemble |

- **Aspersion** (rubrique pour le vêtement, auteurs pour la messe basse) : admise avant la messe principale du dimanche même basse, une seule fois par dimanche dans la même église. Le célébrant prend la chape ; à défaut, il reste en aube et étole, sans chasuble ni manipule. Il lit ce qui serait chanté. Le bénitier est posé sur les marches avant la messe ; le servant à la droite du célébrant le porte et soulève le bord droit de la chape, le second servant le bord gauche ; le calice est posé d’avance sur l’autel (réponses V34, V42, V43, 12/12).

### 3.2 Messe basse, évêque diocésain présent

- **Clergé** : le célébrant ; l'évêque, en rochet et mozette, au prie-Dieu placé devant l'autel, légèrement du côté de l'Épître (le CE permet le milieu, le côté de l'Épître, ou un autre endroit si les lieux l'exigent ; le plan retient la position de Stehle).
- **Ce que la présence de l'évêque ajoute** (rubrique) : révérences du célébrant à l'évêque ; après l'Évangile, livre porté à l'évêque pour qu'il le baise ; après l'Agnus Dei, instrument de paix présenté à l'évêque (en certains lieux la paix est omise : usage) ; la bénédiction de l'eau à l'offertoire et la bénédiction finale restent au célébrant, qui fait d'abord une inclination profonde à l'évêque puis bénit le peuple du côté où l'évêque n'est pas.
- **Servants** : 1 à 3. Le CE confie le livre et la paix à un chapelain en cotta ; Fortescue les confie au servant.

| Servants | Rôles | Fonctions cumulées |
|---|---|---|
| 1 | servant | + fonctions du chapelain (livre à baiser, instrument de paix), selon Fortescue |
| 2 | servant, chapelain | — |
| 3 | servant-1, servant-2, chapelain | — |

- **Aspersion** : comme 3.1. Aucun texte ne décrit l'aspersion en présence de l'évêque au prie-Dieu ; choix de l'utilisateur (11/12) : rite de Stehle, comme dans les autres cas. Le célébrant va d'abord devant l'évêque, lui fait la révérence et lui présente l'aspersoir avec les baisers ; l'évêque se signe, puis asperge le célébrant et ceux qui l'accompagnent ; le célébrant asperge ensuite les fidèles **[V03, tranché]**.

### 3.3 Messe chantée, sans évêque

- **Clergé** : le célébrant. L'encens est permis à toute messe chantée depuis le Code des rubriques de 1960 (rubrique) ; dans le site, il est employé dès qu'il y a un thuriféraire.
- **Flambeaux** : facultatifs à la messe chantée, « normalement deux » (Fortescue) ; pas de flambeaux à la consécration avec moins de 6 servants (réponse V39, 12/12).
- **Servants** : 1 à 8.

| Servants | Rôles | Encens | Fonctions cumulées |
|---|---|---|---|
| 1 | servant | non | servant : cérémoniaire et acolytes ; pas de flambeaux |
| 2 | acolyte-1, acolyte-2 | non | acolyte-1 : cérémoniaire |
| 3 | thuriferaire, acolyte-1, acolyte-2 | oui | thuriféraire : cérémoniaire et naviculaire (Fortescue : possible, « mais il vaut mieux avoir deux personnes ») |
| 4 | ceremoniaire, thuriferaire, acolyte-1, acolyte-2 | oui | thuriféraire : naviculaire ; un acolyte porte la croix de procession |
| 5 | + naviculaire | oui | acolytes avec leurs cierges en procession (à partir de 5) |
| 6 | ceremoniaire, thuriferaire, acolytes, 2 porte-flambeaux | oui | thuriféraire : naviculaire |
| 7 | + naviculaire | oui | — |
| 8 | + crucifere | oui | — |

- **Ordre de priorité** : acolytes → thuriféraire → cérémoniaire → naviculaire → 2 porte-flambeaux → crucifère.
- **Aspersion** : célébrant en chape. Le thuriféraire porte le bénitier dans la procession d’entrée et le tient pendant l’aspersion, à droite du célébrant, en soulevant le bord droit de la chape ; le cérémoniaire soulève le bord gauche ; les acolytes attendent à leur place. Sans thuriféraire, le bénitier est posé d’avance sur les marches ; le premier acolyte (ou le servant) le porte, le second acolyte soulève le bord gauche (réponses V41, V42, V47, 12/12).

### 3.4 Messe chantée, évêque diocésain présent

- **Clergé** : le célébrant ; l'évêque assiste de façon non solennelle, en rochet et mozette, à la première place du chœur, au siège préparé pour lui. Pas de trône : le CE lie le trône à la messe solennelle, l'assistance en cappa exige le prêtre assistant et les deux diacres assistants, et un décret de la S.R.C. interdit le trône en rochet et mozette **[V04, tranché]**.
- **Ce que la présence de l'évêque ajoute**. Aucun texte ne traite ce cas ; on retient ce que disent les textes voisins (messe basse : CE ; messe solennelle en mozette : Stehle ; Le Vavasseur) :
  - paix : donnée à l'évêque avec l'instrument de paix, que porte le chapelain (Le Vavasseur le prévoit à la messe chantée sans ministres sacrés) ;
  - bénédiction de l'eau à l'offertoire : par le célébrant (règle commune à la messe basse et à la solennelle) ;
  - bénédiction finale : par le célébrant, après une inclination profonde à l'évêque (règle commune) ;
  - encensement (quand il y a de l'encens), après l'oblation : le célébrant reçoit deux coups (Stehle ; Gromier : trois), puis le cérémoniaire encense l'évêque de trois coups, une seule fois. Qui encense : aucun texte, choix de l'utilisateur (11/12) **[V04, tranché]** ;
  - livre à baiser après l'Évangile : porté à l'évêque ; le célébrant ne le baise pas et ne dit pas *Per evangelica dicta* (Missel ; Stehle diffère pour la messe solennelle) **[V04, tranché]**.
- **Servants** : 1 à 9.

| Servants | Rôles | Encens | Fonctions cumulées |
|---|---|---|---|
| 1 | servant | non | servant : cérémoniaire, acolytes, chapelain |
| 2 | acolyte-1, acolyte-2 | non | acolyte-1 : cérémoniaire et chapelain |
| 3 | acolyte-1, acolyte-2, chapelain | non | acolyte-1 : cérémoniaire |
| 4 | thuriferaire, acolyte-1, acolyte-2, chapelain | oui | thuriféraire : cérémoniaire et naviculaire |
| 5 | ceremoniaire, thuriferaire, acolytes, chapelain | oui | thuriféraire : naviculaire |
| 6 | + naviculaire | oui | — |
| 7 | ceremoniaire, thuriferaire, acolytes, chapelain, 2 porte-flambeaux | oui | thuriféraire : naviculaire |
| 8 | + naviculaire | oui | — |
| 9 | + crucifere | oui | — |

- Flambeaux : porte-flambeaux à partir de 7 servants seulement (V39) ; cierges des acolytes en procession dès 6 servants (naviculaire ou porte-flambeaux présents) ; à 5 servants, un acolyte porte la croix de procession (V36, décalés d’un cran par le chapelain).
- Rédigé en phase 2b (12/12) : évêque à son siège (côté Évangile sur le plan), livre porté par le chapelain, encensement unique de l’évêque par le cérémoniaire (célébrant : deux coups), paix avec l’instrument, inclination avant la bénédiction donnée côté Épître ; points V48 à V50 tranchés.
- **Aspersion** : comme 3.3. Le célébrant va d'abord devant l'évêque, lui fait la révérence et lui présente l'aspersoir avec les baisers ; l'évêque se signe, puis asperge le célébrant et ses ministres (Stehle, retenu par choix de l'utilisateur ; Le Vavasseur ne prévoit qu'un contact de l'aspersoir, sans aspersion) ; le célébrant asperge ensuite le chœur et les fidèles **[V03, tranché]**.

### 3.5 Messe solennelle, sans évêque

- **Clergé** : célébrant, diacre, sous-diacre.
- **Flambeaux** : au moins deux à l'élévation (rubrique, citée par Fortescue) ; 2, 4 ou 6 selon la solennité. Sans porte-flambeaux, les acolytes les tiennent ; le cérémoniaire et le thuriféraire font alors leur service entre la consécration et la communion.
- **Servants** : 4 à 12.

| Servants | Rôles | Fonctions cumulées |
|---|---|---|
| 4 | ceremoniaire, thuriferaire, acolyte-1, acolyte-2 | thuriféraire : naviculaire ; acolytes : flambeaux ; cérémoniaire et thuriféraire : service des acolytes de la consécration à la communion |
| 5 | + naviculaire | acolytes : flambeaux (même remplacement) |
| 6 | ceremoniaire, thuriferaire, acolytes, 2 porte-flambeaux | thuriféraire : naviculaire |
| 7 | + naviculaire | — |
| 8 | + crucifere | — |
| 9 | 4 porte-flambeaux, crucifère, sans naviculaire | thuriféraire : naviculaire |
| 10 | + naviculaire | — |
| 11 | 6 porte-flambeaux, crucifère, sans naviculaire | thuriféraire : naviculaire |
| 12 | + naviculaire | — |

- **Ordre de priorité** : cérémoniaire, thuriféraire, acolytes → naviculaire → 2 porte-flambeaux → crucifère → 2 porte-flambeaux → 2 porte-flambeaux.
- **Aspersion** : célébrant en chape ; diacre et sous-diacre à ses côtés, sans manipule ; le thuriféraire marche en tête avec le bénitier et l'aspersoir ; le diacre prend l'aspersoir et le présente au célébrant.
- **Rédigé en phase 3a** : fiches du célébrant, du diacre et du sous-diacre, avec l’aspersion (ministres sans manipule aux bords de la chape) ; Code de 1960 suivi (le célébrant ne lit ni l’épître ni l’évangile chantés par les ministres). Réponses V51–V59 appliquées (célébrant assis pendant l’épître, puis bénédiction du sous-diacre au coin de l’Épître ; diacre à la patène à la communion ; paix selon Fortescue, sans les porte-flambeaux). **Phase 3b** : fiches des servants (cérémoniaire, thuriféraire, naviculaire, acolytes, porte-flambeaux 1 à 6, crucifère) et leur part de l’aspersion ; à 4 et 5 servants, navette écrite dans la fiche du thuriféraire et flambeaux dans celles des acolytes (« integres »), le cérémoniaire et le thuriféraire faisant alors le service des acolytes (V07). Réponses V60–V65 appliquées (missel ôté par le cérémoniaire ; encensoir de l’évangile passé par le cérémoniaire ; pas de paix aux acolytes qui tiennent les flambeaux ; tous les flambeaux à genoux jusqu’après la communion ; cérémoniaire et bénitier dans la nef à l’aspersion).

### 3.6 Messe solennelle, évêque diocésain présent

- **Clergé** : célébrant, diacre, sous-diacre ; l'évêque assiste au trône, côté Évangile, en cappa magna, avec le prêtre assistant et les deux diacres assistants en habit canonial ou de chœur. Le CE et un décret de la S.R.C. ne permettent pas de remplacer ces assistants par de simples clercs en surplis.
- **Ce que la présence de l'évêque ajoute** (détail en phase 4) : prières au bas de l'autel dites par l'évêque avec le célébrant ; imposition et bénédiction de l'encens par l'évêque ; encensement de l'évêque ; Évangile porté à baiser ; paix ; bénédiction finale par l'évêque ; saluts au trône.
- **Cérémoniaires** : Fortescue prévoit un premier cérémoniaire, qui dirige, et un second qui l'aide ; le CE les veut dans les ordres sacrés, ce que Fortescue demande de suivre « dans la mesure du possible ».
- **Servants** : 7 à 16.

| Servants | Rôles | Fonctions cumulées |
|---|---|---|
| 7 | ceremoniaire, thuriferaire, acolyte-1, acolyte-2, porte-livre, porte-bougeoir, caudataire | cérémoniaire : second cérémoniaire ; thuriféraire : naviculaire ; acolytes : flambeaux |
| 8 | + ceremoniaire-2 | thuriféraire : naviculaire ; acolytes : flambeaux |
| 9 | + naviculaire | acolytes : flambeaux |
| 10 | 8 rôles (sans naviculaire) + 2 porte-flambeaux | thuriféraire : naviculaire |
| 11 | + naviculaire | — |
| 12 | + crucifere | — |
| 13 | 4 porte-flambeaux, crucifère, sans naviculaire | thuriféraire : naviculaire |
| 14 | + naviculaire | — |
| 15 | 6 porte-flambeaux, crucifère, sans naviculaire | thuriféraire : naviculaire |
| 16 | + naviculaire | — |

- Rédigé en phase 4a (12/12), corrigé selon les réponses V66 à V76 : évêque en cappa, prêtre assistant, diacres assistants, variantes du célébrant, du diacre et du sous-diacre, aspersion au trône. Le clergé de la messe arrive le premier et attend l’évêque à la banquette ; l’évêque bénit le célébrant et ses ministres, prie au prie-Dieu, dit au bas de l’autel les prières avec le célébrant (seul à lui répondre), lit au missel l’introït, l’épître, le graduel, l’évangile, l’offertoire et la communion, bénit l’encens, le sous-diacre et le diacre, baise l’évangile, n’est encensé qu’à l’offertoire (par le prêtre assistant), reçoit la paix du prêtre assistant et la donne aux diacres assistants, et chante la bénédiction, couvert. Célébrant encensé de deux coups doubles aux trois encensements ; baisers de politesse omis (barrette, encensoir, main), sauf patène et main après le *Pater*. Précisions V77 à V80 : l’évêque bénit l’encens assis et couvert, est encensé après le célébrant (le diacre apporte l’encensoir au prêtre assistant) ; paix donnée au sous-diacre devant le trône ; assistants à genoux derrière l’évêque au prie-Dieu. Servants avec l’évêque : phase 4b (ci-dessous).
- Rédigé en phase 4b (12/12), corrigé selon les réponses V81 à V91 : le premier cérémoniaire dirige le trône (attente de l’évêque au trône, prières du côté de l’Épître, lectures, encens et paix au trône) ; le second fait à l’autel le service du cérémoniaire (prières du côté de l’Évangile, sous-diacre au trône, cortège avant l’évangile, paix) ; porte-livre (à la gauche de l’évêque) et porte-bougeoir (à sa droite), à genoux quand l’évêque est assis, génuflexion avant et après leur service ; caudataire à l’écart, près de l’évêque ; servants laïcs : génuflexion simple à l’évêque ; thuriféraire à genoux au trône pendant l’imposition de l’encens ; cortège : thuriféraire, acolytes, sous-diacre, diacre, tous à genoux pendant la bénédiction. Le diacre va au trône baiser la main de l’évêque avant la bénédiction de l’encens et encense le chœur à l’offertoire ; le sous-diacre s’agenouille pendant la bénédiction du diacre (V89, V90). Aucun point ouvert.
- Le porte-livre, le porte-bougeoir et le caudataire ne se cumulent jamais : les textes en font des offices distincts, et le livre et le bougeoir sont tenus en même temps.
- **Aspersion** (rubrique) : le célébrant asperge l'autel ; il va au trône avec le second cérémoniaire et le porte-bénitier, tandis que le diacre et le sous-diacre restent à genoux au bas de l'autel ; l'évêque, debout et sans mitre, reçoit l'aspersoir avec les baisers d'usage, s'asperge, asperge le célébrant puis ses assistants et les servants du trône, et rend l'aspersoir ; le célébrant lui baise la main, s'incline profondément, retourne à l'autel et asperge le diacre, le sous-diacre, le chœur et le peuple.

### 3.7 Messe pontificale au trône (l'évêque diocésain célèbre)

- **Clergé** : évêque célébrant ; prêtre assistant (chape) ; deux diacres assistants (dalmatique) ; diacre et sous-diacre de la messe ; sous-diacre porte-croix (amict, aube, cordon, tunique). L'évêque arrive en cappa magna, se revêt au trône, y dit la messe des catéchumènes jusqu'à l'offertoire, puis va à l'autel.
- **Cérémoniaires** : comptés parmi les servants pour le curseur, mais Fortescue les veut tous deux dans les ordres sacrés, non laïcs ; la fiche le signale. Le second cérémoniaire est celui de la messe, le premier se tient au trône.
- **Flambeaux** : 4 au moins, 8 au plus (CE). Les servants qui apportent les ornements pour l'habillement de l'évêque peuvent ensuite être porte-flambeaux (Fortescue).
- **Lavabo** : quatre lavements (avant l'habillement ; après la lecture de l'offertoire au trône ; au Lavabo, après que le diacre a encensé l'évêque ; après l'ablution, au coin de l'Épître) ; aucun après la messe. Un servant, à genoux, tient le bassin et verse l'eau (Fortescue) ; le prêtre assistant présente la serviette. Sans servant du lavabo, les acolytes s'en chargent (Stehle) : le premier acolyte tient l'aiguière et le bassin, le second porte la serviette, que le prêtre assistant présente (usage attesté par un guide récent ; aucun texte classique ; choix de l'utilisateur, 11/12) **[V21, tranché]**.
- **Grémial** : un servant le garde près du trône (le caudataire peut s'en charger) ; le second diacre assistant le lui remet, le premier le reprend et l'étend sur les genoux de l'évêque.
- **Servants** : 13 à 21.
- Rédigé en phase 5a (12/12) : clergé (évêque célébrant, prêtre assistant en chape, diacres assistants en dalmatique, diacre, sous-diacre, sous-diacre porte-croix), avec une partie propre « Habillement de l’évêque au trône » ; corrigé le 13/12 selon les réponses V92 à V102 (Tierce non décrite, bas et sandales, mitres précieuse et orfrayée, places, paix, dévêtement au trône). Servants du trône rédigés en phase 5b1 (13/12) ; le tout corrigé selon V103 à V110 (cappa ôtée par un serviteur de l’évêque, diacres assistants vêtus avant le premier lavement et prêtre assistant après, insignes derrière les diacres assistants, porte-livre à genoux, bougeoir à *Qui pridie*, grémial) ; à 13 et 14 servants, le lavabo est cumulé par le seul premier acolyte, le second apportant la serviette (V21). Autres servants rédigés en phase 5b2 (13/12) : premier cérémoniaire (porte, trône, puis autel), second cérémoniaire (ministres, manipule de l’évêque, paix), thuriféraire, naviculaire, acolytes (sept cierges, chandeliers à la croix ; sans servant du lavabo, aiguière et bassin au 1er, serviette au 2e) et 4, 6 ou 8 porte-flambeaux (qui portent aussi les ornements au trône) ; corrigé selon V111 à V116 (thuriféraire et naviculaire en tête de la procession d’entrée, paix, encensement) ; point ouvert V117.

| Servants | Rôles | Fonctions cumulées |
|---|---|---|
| 13 | ceremoniaire, thuriferaire, acolyte-1, acolyte-2, porte-mitre, porte-crosse, porte-livre, porte-bougeoir, caudataire, 4 porte-flambeaux | cérémoniaire : second cérémoniaire ; thuriféraire : naviculaire ; caudataire : grémial ; 1er acolyte : lavabo (2e : serviette) **[V21, tranché]** |
| 14 | + ceremoniaire-2 | thuriféraire : naviculaire ; caudataire : grémial ; 1er acolyte : lavabo (2e : serviette) **[V21, tranché]** |
| 15 | + lavabo | thuriféraire : naviculaire ; caudataire : grémial |
| 16 | + naviculaire | caudataire : grémial |
| 17 | + porte-gremial | — |
| 18 | 6 porte-flambeaux, sans naviculaire | thuriféraire : naviculaire |
| 19 | + naviculaire | — |
| 20 | 8 porte-flambeaux, sans naviculaire | thuriféraire : naviculaire |
| 21 | + naviculaire | — |

- **Aspersion** : omise quand l'évêque célèbre solennellement (rubrique du CE). À son arrivée à l'église, le premier cérémoniaire donne l'aspersoir au plus digne du clergé, c'est-à-dire au prêtre assistant (Stehle ; avec un chapitre, le plus digne du chapitre selon le CE), puis reste à genoux. Le prêtre assistant présente l'aspersoir à l'évêque en baisant l'aspersoir et la main ; l'évêque s'asperge, puis asperge le clergé et les fidèles proches, sans dire l'*Asperges me*. Cette réception fait partie de l'entrée de la messe pontificale ; ce n'est pas la partie facultative « aspersion ».

---

## 4. Aspersion (partie facultative)

- **Configurations** : basse, chantée, solennelle, avec ou sans évêque. Jamais à la pontificale.
- **Quand** : le dimanche, avant la messe principale, une seule fois dans la même église. *Asperges me* hors du temps pascal ; *Vidi aquam* de Pâques à la Pentecôte inclusivement ; *Gloria Patri* omis au temps de la Passion (rubrique).
- **Vêtements du célébrant** : amict, aube, cordon, étole croisée, chape de la couleur du jour ; jamais de manipule avec la chape ; si l'on ne peut avoir de chape, aube et étole, sans chasuble ni manipule (rubrique). Après l'oraison *Exaudi nos*, à la banquette, il quitte la chape, prend le manipule et la chasuble.
- **Déroulé** (détail en phase 2, repris dans les fiches de tous les rôles concernés) : entrée ; à genoux au bas de l'autel, intonation de l'antienne ; aspersion de l'autel, du célébrant, des ministres ; aspersion du clergé et des fidèles ; retour à l'autel ; versets et oraison ; changement de vêtements ; début de la messe.
- **Porte-bénitier** : messe basse : le servant à droite du célébrant (bénitier posé d’avance sur les marches) ; messe chantée : le thuriféraire (dans la procession et pendant l’aspersion) ; sans thuriféraire, le premier acolyte ou le servant ; messe solennelle : le thuriféraire.
- **Évêque présent** : rite de Stehle dans tous les cas (au trône, 3.6 ; à la première place du chœur, 3.4 ; au prie-Dieu, 3.2) **[V03, tranché]**.
- **Mécanisme dans le moteur** : partie facultative placée avant la première partie de la messe ; d'autres parties facultatives pourront s'ajouter de la même façon. La configuration indique si la case est proposée.
