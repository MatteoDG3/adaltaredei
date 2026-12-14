# Suivi du projet (60 lignes au maximum)

## Phases
- [x] Phase 0 — dépôt git, RECAPITULATIF.md (10/12/2026), révisé et validé le 11/12
- [x] Phase 1 — moteur, interface, outils, messe basse (11/12) ; validée par le passage en phase 2
- [x] Phase 2a/2b — chantée sans puis avec évêque (V04) ; aspersion basse et chantée, avec évêque (V03) (12/12)
- [x] Phase 3a/3b — solennelle sans évêque : clergé et aspersion, puis servants (12/12)
- [x] Phase 4a — solennelle avec évêque : clergé (évêque, PA, DA1-2, variantes) + aspersion (12/12)
- [x] Phase 4b — solennelle avec évêque : servants (2e cérémoniaire, porte-livre, bougeoir, caudataire, variantes) (12/12)
- [x] Phase 5 — pontificale au trône (sans aspersion) : 5a clergé (12/12, corrigée V92–V102 le 13/12) ; 5b1 servants du trône (13/12, corrigée V103–V110) ; 5b2 autres servants (13/12)
- [x] Phase 6 — relecture, fichier unique, README (mode d’emploi, GitHub Pages) (13/12)
- [x] Refonte graphique A–C (14/12) : accueil index.html, Cérémonial dans ceremonial.html, charte DESIGN.md, EB Garamond intégrée, thèmes clair/sombre ; CLAUDE.md mis à jour à la demande de l’utilisateur

## Phase en cours
Après la phase 6 (13/12) : pontificale retirée du menu (commentée) ; notes sans renvois aux sources ; plus aucune tournure conditionnelle dans les fiches (évêque, aspersion, nombre de servants, rôle présent) : une action ou une variante { si, texte } par cas, contrôlé par verifier.js. 13/12 (soir) : aucun renvoi « comme à la messe… » ; sommaire = une seule partie ouverte ; chantée : cérémoniaire *in plano* côté Épître aux Kyrie, Gloria, Credo récités ; option « épître chantée par le cérémoniaire » (facultative sans partie, avec `si`) ; évangile refait (imposition côte à côte, Munda cor au milieu, acolytes à l’extrémité côté Évangile) ; sermon : manipule sur le missel, chasuble pliée sur l’autel, barrette pour la chaire.

## Décisions prises
- Composition : tableau « nombre → rôles » (RECAPITULATIF, section 3), repris tel quel. Paires (acolytes, porte-flambeaux) : quand une paire entre, le naviculaire disparaît (repris par le thuriféraire) puis revient au cran suivant.
- Niveaux : « rubrique » = Missel, CE ou norme de Fortescue ; « usage » = coutumier ; « à vérifier ».
- « Céroféraire » évité (sens opposés chez Le Vavasseur et dans le CE) ; cérémoniaires et serviteurs de l'évêque comptés comme servants, même si les textes les veulent clercs.
- Node.js v24, git (main). Moteur pur + Rendu + Interface ; cumul « au titre de » ; captures sur dist/.
- Présentation (14/12) : EB Garamond 19 px, vermillon #c2361b / #f0735a, niveau en marge ; pas d’entrée « Accueil » ; police sans « locl » (u→v) ; contrastes : outils/contrastes.js.
- Phase 2 : « redige » accepte { sansEveque, avecEveque } ; conditions unDesRoles/aucunDesRoles ;
  siège de l’évêque sur le plan (elementsPlan siege-eveque) ; compositions.integres = fonction
  reprise décrite dans la fiche du titulaire (conditions roleAbsent), sans « au titre de ».
- Solennelle : integres (navette, flambeaux) à 4-5 servants ; porte-flambeaux par une fonction ; ministres « en ligne ».
  Phase 4a : posture/position/en-tête { sansEveque, avecEveque } ; attention { si, texte } ; rolesEnPreparation par config.
  Phase 4b : avec l’évêque, 1er cérémoniaire au trône, 2e à l’autel (fiche copiée de « ceremoniaire » par une fonction en fin de solennelle.js) ; positions pres-trone(-gauche, -droite, -est), bas-ecart-evangile.
  Phase 5a : partie « habillement-trone » ; diacres assistants par une fonction (fin de pontificale.js, {P}/{SIDE} = place au pied des degrés) ; V21 appliqué en 5b2.
- Chantée : encens ⇔ thuriféraire ; chandeliers des acolytes ⇔ cérémoniaire ; sans cérémoniaire, 1er acolyte : barrette, banquette, missel, clochette, plateau ; à 3 servants, bénitier au thuriféraire ; voile plié côté Épître comme en basse.

## Corrections demandées par l'utilisateur
- 11/12, réponses V01–V20 : pontificale sans aspersion, porte-croix sous-diacre, flambeaux 4–8,
  servants 13–21 ; chantée + évêque en mozette sans trône, un chapelain, servants 1–9 ; chantée :
  2 flambeaux au plus ; basse + évêque : prie-Dieu côté Épître ; porte-bénitier par type ;
  cas non décrit → geste retenu si messe basse et solennelle s’accordent.
  et après, main droite, vin repris de la gauche si seul ; *tibi, pater* ; *Per evangelica dicta*
  dit par l’évêque ; prières léonines (cas d’omission) ; voile plié en trois côté Épître, puis
  voile et bourse présentés après les ablutions (usage de l’utilisateur).
- 11/12, décisions V03, V04, V21, V25, V26, V28, V33 : départ = évêque salué puis autel ; chapelain
  près du prie-Dieu ; calotte préface → communion ; succession de l’utilisateur après la communion
  à deux servants ; second *Misereatur* en quart de tour vers l’Épître ; « rail de communion ».
- 12/12, réponses V34–V46 (sources/) : calice (prêtre en basse, posé d’avance avec aspersion ;
  cérémoniaire au Credo en chantée, rapporté par le servant le plus digne) ; cérémoniaire à droite
  aux prières, encense toujours le célébrant, côté Évangile après l’offertoire ; acolytes près de la
  banquette, face aux canons jusqu’à leur communion ; communion des servants du thuriféraire au
  cérémoniaire ; cierges dès 5, croix par un acolyte à 4, flambeaux dès 6 (au rail à la communion) ;
  thuriféraire entre mains vides (bénitier si aspersion) ; coude, chasuble, missel par les acolytes,
  baisers ; asperges : thuriféraire au bénitier, cérémoniaire à l’autre bord de la chape (V47).
- 12/12, réponses V51–V57 (Fortescue 2009) : livre de l’aspersion tenu par les ministres ; célébrant assis pendant l’épître, sans Munda cor ; tourné vers le peuple à l’Ite ; diacre : tabernacle et patène.
  V58–V59 : bénédiction au coin de l’Épître, puis graduel ; paix sans clergé au chœur → cérémoniaire. V60–V65 : missel (MC), encensoir à l’évangile par le MC, flambeaux à genoux jusqu’après la communion, MC dans la nef. V66–V76 (12/12) : évêque en cappa ; clergé arrivé d’abord, banquette ; seul le célébrant répond ; encensé seulement à l’offertoire (PA) ; célébrant 2 coups doubles ×3 ; paix PA → évêque → DA, PA → SD → diacre ; bénédiction chantée, couvert. V77–V80 : encens béni assis, couvert ; évêque encensé après le célébrant ; paix au SD devant le trône ; assistants à genoux derrière lui au prie-Dieu. V92–V102 (13/12) : pas de Tierce ; bas et sandales par le SD ; PA et DA revêtus au 1er lavabo ; mitre : DA1 met, DA2 ôte au trône, diacre à l’autel ; PA à gauche aux prières ; paix de l’évêque à tous ; dévêtement au trône, croix en tête.
- 13-14/12 : plan repliable ; Credo (manipule, chasuble, « de … à ») ; fiches sans détails des autres rôles ; V118–V119 ;
  plan suivant l’ordre des moments (`moments`, `parcours`, `horsPlan`) en basse, chantée et solennelle (trône sans moments).
  14/12 : génuflexion après la pose du ciboire ; chape reprise par le thuriféraire ; *tibi, pater* tourné vers le célébrant ;
  signe de croix à *Cum Sancto Spiritu* ; encensement au milieu (missel ôté plus tard) ; sermon au pupitre.
  Chantée (et solennelle pour encens, communion, naviculaire) : plateau laissé au célébrant ; missel des ablutions par A1 ; encens de l’élévation par le naviculaire (sinon A1),
  thuriféraire sur le côté des marches ; communion des servants Th-N-A1-A2-Cér ; naviculaire porte-croix sans crucifère.

## Points ouverts
Aucun ; 119 résolus.
