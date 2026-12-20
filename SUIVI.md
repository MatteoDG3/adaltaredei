# Suivi du projet (60 lignes au maximum)
## Historique du Cérémonial (terminé)
- Phases 0 à 6 (10–13/12/2026) : RECAPITULATIF.md ; moteur, interface, outils et messe basse ; chantée ; solennelle sans puis avec évêque ; pontificale au trône sans aspersion ; relecture, fichier unique, README. 119 points « à vérifier » posés et résolus.
- Après la phase 6 (13/12) : pontificale retirée du menu (commentée) ; notes sans renvoi aux sources ; aucune tournure conditionnelle ni renvoi « comme à la messe… » (contrôlé par verifier.js) ; sommaire à une seule partie ouverte.
- Refonte graphique (14/12) : accueil index.html, Cérémonial dans ceremonial.html, DESIGN.md, EB Garamond, thèmes clair/sombre. Site public sur GitHub Pages.
- 14/12 : instructions réorganisées (CLAUDE.md commun, .claude/rules/ceremonial.md). Ordo du jour sur l’accueil (demande de l’utilisateur) : js/ordo/, css/ordo.css, .claude/rules/ordo.md ; Communicantes et Hanc igitur propres ; V120–V132 résolus le 14/12 (sources/reponses-V120-V132.md).

## Tâche en cours
**Propre du Missel, lié à l’Ordo** (prompt du 20/12, décisions D1–D10). **Phase 1 livrée le 20/12** : calendrier corrigé (V133–V143), champ `messes` de Ordo.jour(), codes dans ordo.js et sanctoral.js, verifier-ordo.js, ordo.md ; 350 codes et 14 lots : sources/codes-et-lots.md. V144–V147 corrigés selon le Code (accord du 20/12). **Phase 2 livrée le 20/12** : Missel de 1962 contrôlé (sources/missel-1962.pdf ; repérage, méthode et outils : sources/pages-missel-1962.md) ; Divinum Officium et Fillion dans sources/ (SOURCES-MISSEL.md § 11 : Fillion revoit Sacy) ; M01–M09 et M15 appliqués à l’Ordinaire et aux préfaces (accord du 20/12 ; 109 corrections de la source, SOURCES-MISSEL.md § 4 et 5 ; relevé dans sources/reponses-M01-M09-M14.md). Ensuite : phase 3 (vue Propre, index, liens, pilote de 8 messes), puis un lot par phase, une session par lot. Phases 1 et 2 publiées le 20/12 (accord de l’utilisateur). **Phase 3 livrée le 20/12, non commitée** : pilote de 8 messes et du commun des docteurs (latin importé de Divinum Officium et relu sur le Missel, 116 corrections : SOURCES-MISSEL.md § 12 ; lectures de Fillion, 3 fautes de la version numérique de plus corrigées d’après l’imprimé ; oraisons et chants traduits pour le site) ; vue Propre (missel.js : messe du jour et liste, #propre-<code>, pièces, renvois, conclusions.js, propre.js) ; ligne « Messe » et lien de la préface dans l’Ordo (js/ordo/index-missel.js, outils/generer-index-missel.js) ; contrôles du propre (verifier-missel.js, collationner-missel.js) ; missel.md, ordo.md. Ensuite : un lot par phase (sources/codes-et-lots.md), LOTS_LIVRES de verifier-missel.js à compléter.
Application web (PWA) : phases 1 à 4 livrées le 20/12 (manifeste, icônes, sw.js généré, js/application.js, installer.html, verifier-application.js, CLAUDE.md, DESIGN.md § 10) ; recette sur ordinateur faite ; commit 9edd6b6 (application seule, sw.js sur 30 fichiers), publié le 20/12 : 30 empreintes conformes en ligne, service worker actif dans Chrome. À faire : liste de contrôle sur appareil (.claude/rules/application.md) et P01–P09. Ordo : propre de France ou diocésain à décider. **Missel** : phase 0 validée le 20/12 (traduction de l’utilisateur ; sources/ hors de git ; 5 révisions approuvées). **Phase 1 livrée le 20/12** : missel.html (non encore liée), css/missel.css, js/missel.js, données des prières au bas de l’autel au Credo (14 parties, 123 éléments), verifier-missel.js (branché dans verifier.js), collationner-missel.js (aucun écart), révisions R06–R22, 5 textes rédigés ; validée le 20/12. Phase 2 (offertoire, préface commune, Canon ; R23–R38) validée le 20/12. Phase 3 (Pater au dernier évangile ; R39–R47) validée le 20/12. Phase 4 (aspersion, prières léonines, 15 préfaces rédigées ; M11–M14 sans texte) validée le 20/12. **Phase 5 livrée le 20/12** : collation du français ajoutée (aucun écart, 47 révisions confirmées), impression A4 contrôlée, « Usage courant » affiché une fois par série, dist/missel.html (assembler.js), section activée (navigation des 4 pages, accueil, README) ; commit 65eaed4, publié le 20/12. Réponses M10–M13 (20/12, sources/reponses-M10-M13.md) : M10 résolu (‡ retiré), M11 résolu (préface du Saint-Sacrement ajoutée, traduction du site), soit 17 préfaces ; M12 : texte à transmettre ; M13, M14 ouverts.

## Décisions prises
- Composition : tableau « nombre → rôles » (RECAPITULATIF, section 3), repris tel quel. Paires (acolytes, porte-flambeaux) : quand une paire entre, le naviculaire disparaît (repris par le thuriféraire) puis revient au cran suivant.
- Niveaux : « rubrique » = Missel, CE ou norme de Fortescue ; « usage » = coutumier ; « à vérifier ».
- « Céroféraire » évité (sens opposés chez Le Vavasseur et dans le CE) ; cérémoniaires et serviteurs de l'évêque comptés comme servants, même si les textes les veulent clercs.
- Node.js v24, git (main). Moteur pur + Rendu + Interface ; cumul « au titre de » ; captures sur dist/.
- Missel (17/12) : source dans sources/ (ignoré par git) ; accents aussi sur les capitales ; `qui` et `voix` par forme de messe ; codes des préfaces = ceux de l’Ordo ; Communicantes propres rangés dans le futur propre. Phase 1 (20/12) : bloc d’application dans missel.html (exigé par verifier.js) ; mots latins des rubriques en romain. Phase 4 : une préface sans source sûre n’a pas d’entrée. Préfaces de France (20/12) : usage de 1962, jamais *Quo magis* (2020). Propre (20/12) : épîtres et évangiles d’après une Bible traduite sur la Vulgate (Fillion proposé ; Crampon et Osty écartés) ; citer la source n’est plus obligatoire (CLAUDE.md, aussi mis à jour sur l’état du site).
- Ordo (14/12) : préface de l’Avent au temps de l’Avent, préface des Saints aux fêtes de saints sans préface propre (usage de France) ; pas de commémoraisons affichées ; fête de Ire classe empêchée → 1er jour ni Ire ni IIe classe.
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
- 14/12 : nouvelle devise de l'accueil (le Cérémonial n'est plus le seul but) ; Ordo retiré de la navigation et du sommaire ; « fonction » au lieu de « rôle » dans les textes affichés du Cérémonial.
- 14/12, application, pictogramme : bras sans coudes marqués ; chasuble à la française, en trapèze pour marquer les épaules.
- 14/12, Ordo, réponses V120–V132 : préface commune (Fête-Dieu, Transfiguration, anges) ; Léon II retiré, Irénée au 3/7 ; vigile de l'Ascension IIe cl. avec Gloria ; Annonciation transférée avant saint Joseph ; Communicantes propre le 6/1 et à l'Ascension seulement.
- 11/12, réponses V01–V20 : pontificale sans aspersion, porte-croix sous-diacre, flambeaux 4–8,
  servants 13–21 ; chantée + évêque en mozette sans trône, un chapelain, servants 1–9 ; chantée :
  2 flambeaux au plus ; basse + évêque : prie-Dieu côté Épître ; porte-bénitier par type ;
  cas non décrit → geste retenu si messe basse et solennelle s’accordent. et après, main droite, vin repris de la gauche si seul ; *tibi, pater* ; *Per evangelica dicta*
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
- 13/12 (soir), chantée : cérémoniaire *in plano* côté Épître aux Kyrie, Gloria, Credo récités ; option « épître chantée par le cérémoniaire » ; évangile (imposition côte à côte, Munda cor au milieu) ; sermon : manipule, chasuble, barrette.
- 13-14/12 : plan repliable ; Credo (manipule, chasuble, « de … à ») ; fiches sans détails des autres rôles ; V118–V119 ;
  plan suivant l’ordre des moments (`moments`, `parcours`, `horsPlan`) en basse, chantée et solennelle (trône sans moments).
  14/12 : génuflexion après la pose du ciboire ; chape reprise par le thuriféraire ; *tibi, pater* tourné vers le célébrant ;
  signe de croix à *Cum Sancto Spiritu* ; encensement au milieu (missel ôté plus tard) ; sermon au pupitre.
  Chantée (et solennelle pour encens, communion, naviculaire) : plateau laissé au célébrant ; missel des ablutions par A1 ; encens de l’élévation par le naviculaire (sinon A1),
  thuriféraire sur le côté des marches ; communion des servants Th-N-A1-A2-Cér ; naviculaire porte-croix sans crucifère.

## Points ouverts
Cérémonial : aucun (119 résolus). Ordo : aucun. Application : P01–P09, à voir sur appareil. Missel : M12, M13 (texte de France à transmettre), M14 (latin trouvé, préface à rédiger), M16 (place de trois croix, à décider).
