/* =========================================================================
   solennelle.js — Messe solennelle (Missa solemnis), avec ou sans l'évêque
   -------------------------------------------------------------------------
   Sources : rubriques du Missel romain de 1962 (Ritus servandus, Code des
   rubriques de 1960) ; Fortescue, O'Connell et Reid pour la description
   des cérémonies ; Le Vavasseur pour le vocabulaire français.
   Structure : voir l'en-tête de basse.js.

   Phase 3a : clergé (célébrant, diacre, sous-diacre) sans évêque, avec
   l'aspersion. Phase 3b : servants (fiches après celle du sous-diacre ;
   porte-flambeaux produits par une fonction en fin de fichier).
   Phase 4a : évêque présent au trône (évêque, prêtre assistant, diacres
   assistants, variantes du clergé : conditions si: { eveque: true/false },
   postures { sansEveque, avecEveque }). Phase 4b : servants avec l’évêque (variantes
   si: { eveque: true } des fiches de servants ; cérémoniaires en fin de
   fichier ; porte-livre, porte-bougeoir et caudataire après le crucifère).
   Les rôles listés dans « rolesEnPreparation » n'ont pas encore de fiche :
   le moteur affiche « Contenu en préparation » et le vérificateur
   l'accepte. Retirer un rôle de cette liste dès que sa fiche est écrite.

   CONVENTIONS PROPRES À LA MESSE SOLENNELLE
   - Les ministres sacrés (diacre et sous-diacre) font la génuflexion là
     où le célébrant s'incline profondément devant la croix (Saint-Sacrement
     absent du tabernacle) ; tous font la génuflexion s'il est présent.
   - « En ligne » : le célébrant à l'autel, le diacre sur la marche sous
     le marchepied derrière lui (positions derriere-…-marche), le
     sous-diacre *in plano* derrière le diacre (positions derriere-…-plano).
   - Code des rubriques de 1960 : le célébrant ne lit plus lui-même ce que
     le diacre et le sous-diacre chantent en vertu de leur office (épître,
     évangile) ; il lit ce que chante le chœur (introït, graduel, etc.).
   ========================================================================= */

var DONNEES_TYPES = DONNEES_TYPES || {};

DONNEES_TYPES.solennelle = {
  nom: 'Messe solennelle',
  nomCourt: 'Solennelle',
  redige: { sansEveque: true, avecEveque: true },

  // Rôles d'un type rédigé qui n'ont pas encore de fiche, par configuration.
  // Phases 4a et 4b : clergé et servants avec l’évêque rédigés.
  rolesEnPreparation: {
    sansEveque: [],
    avecEveque: []
  },

  parties: [
    'sacristie-avant', 'entree', 'prieres-bas', 'introit-kyrie', 'gloria',
    'collecte', 'epitre', 'evangile', 'credo', 'offertoire', 'lavabo',
    'preface-sanctus', 'canon-avant', 'consecration', 'canon-fin',
    'pater-agnus', 'communion-pretre', 'communion-fideles', 'ablutions',
    'postcommunion', 'renvoi-benediction', 'dernier-evangile',
    'retour-sacristie'
  ],

  /* Ordre chronologique des moments de chaque partie : le plan du chœur
     s’en sert pour placer tous les rôles au même instant. */
  moments: {
    'entree': ['depart', 'arrivee', 'reverence', 'places'],
    'prieres-bas': ['debut', 'montee', 'baiser'],
    'introit-kyrie': ['imposition', 'encensement-autel', 'encensement-celebrant', 'introit', 'assis', 'retour'],
    'gloria': ['intonation', 'montee', 'assis', 'inclinations', 'retour'],
    'collecte': ['dominus-vobiscum', 'oraisons', 'derniere-oraison'],
    'epitre': ['epitre', 'fin-epitre', 'benediction', 'graduel', 'missel'],
    'evangile': ['livre', 'imposition', 'munda-cor', 'benediction', 'procession', 'annonce', 'encensement-livre', 'chant', 'baiser-livre', 'encensement-celebrant', 'retour', 'sermon'],
    'credo': ['intonation', 'montee', 'assis', 'incarnatus', 'corporal', 'retour-corporal', 'retour'],
    'offertoire': ['oremus', 'calice', 'hostie', 'burettes', 'offrande-calice', 'patene', 'imposition', 'encensement-oblats', 'encensement-celebrant', 'encensement-diacre', 'encensement-sous-diacre', 'encensement-ceremoniaire'],
    'lavabo': ['lavabo', 'retour-milieu', 'encensement-acolytes', 'encensement-peuple', 'orate'],
    'preface-sanctus': ['secretes', 'preface', 'sanctus', 'fin-sanctus'],
    'canon-avant': ['te-igitur', 'hanc-igitur', 'quam-oblationem'],
    'consecration': ['elevation-hostie', 'calice', 'elevation-calice', 'fin'],
    'canon-fin': ['unde', 'per-quem', 'fin'],
    'pater-agnus': ['pater', 'dimitte', 'libera', 'pax-domini', 'agnus', 'oraisons', 'paix-sous-diacre', 'paix-choeur', 'paix-donnee'],
    'communion-pretre': ['communion-hostie', 'communion-calice', 'confiteor'],
    'communion-fideles': ['tabernacle', 'confiteor', 'indulgentiam', 'communion-servants', 'communion', 'retour', 'fin'],
    'ablutions': ['purification', 'ablutions', 'calice', 'fin'],
    'postcommunion': ['communion', 'postcommunions', 'retour'],
    'renvoi-benediction': ['ite', 'placeat', 'benediction'],
    'dernier-evangile': ['initium', 'verbum-caro', 'fin'],
    'retour-sacristie': ['reverence', 'depart', 'sacristie', 'fin']
  },

  configurations: {
    sansEveque: {
      clerge: ['celebrant', 'diacre', 'sous-diacre'],
      placeEveque: null,
      facultatives: ['aspersion'],
      servantsMin: 4,
      servantsMax: 12,
      // integres : la fonction absente est écrite dans la fiche du titulaire
      // (navette chez le thuriféraire, flambeaux chez les acolytes).
      compositions: [
        { n: 4, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2'], cumuls: {}, integres: { 'thuriferaire': ['naviculaire'], 'acolyte-1': ['porte-flambeau-1'], 'acolyte-2': ['porte-flambeau-2'] } },
        { n: 5, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2'], cumuls: {}, integres: { 'naviculaire': ['crucifere'], 'acolyte-1': ['porte-flambeau-1'], 'acolyte-2': ['porte-flambeau-2'] } },
        { n: 6, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-flambeau-1', 'porte-flambeau-2'], cumuls: {}, integres: { 'thuriferaire': ['naviculaire'] } },
        { n: 7, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-flambeau-1', 'porte-flambeau-2'], cumuls: {}, integres: { 'naviculaire': ['crucifere'] } },
        { n: 8, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-flambeau-1', 'porte-flambeau-2', 'crucifere'], cumuls: {} },
        { n: 9, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'crucifere'], cumuls: {}, integres: { 'thuriferaire': ['naviculaire'] } },
        { n: 10, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'crucifere'], cumuls: {} },
        { n: 11, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6', 'crucifere'], cumuls: {}, integres: { 'thuriferaire': ['naviculaire'] } },
        { n: 12, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6', 'crucifere'], cumuls: {} }
      ],
      elementsPlan: []
    },
    avecEveque: {
      clerge: ['celebrant', 'diacre', 'sous-diacre', 'eveque', 'pretre-assistant', 'diacre-assistant-1', 'diacre-assistant-2'],
      placeEveque: 'L’évêque diocésain assiste au trône, du côté de l’Évangile, en cappa magna, avec le prêtre assistant et les deux diacres assistants en habit de chœur.',
      facultatives: ['aspersion'],
      servantsMin: 7,
      servantsMax: 16,
      compositions: [
        { n: 7, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-livre', 'porte-bougeoir', 'caudataire'], cumuls: { 'ceremoniaire': ['ceremoniaire-2'], 'thuriferaire': ['naviculaire'], 'acolyte-1': ['porte-flambeau-1'], 'acolyte-2': ['porte-flambeau-2'] } },
        { n: 8, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-livre', 'porte-bougeoir', 'caudataire'], cumuls: { 'thuriferaire': ['naviculaire'], 'acolyte-1': ['porte-flambeau-1'], 'acolyte-2': ['porte-flambeau-2'] } },
        { n: 9, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-livre', 'porte-bougeoir', 'caudataire'], cumuls: { 'acolyte-1': ['porte-flambeau-1'], 'acolyte-2': ['porte-flambeau-2'] }, integres: { 'naviculaire': ['crucifere'] } },
        { n: 10, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2'], cumuls: { 'thuriferaire': ['naviculaire'] } },
        { n: 11, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2'], cumuls: {}, integres: { 'naviculaire': ['crucifere'] } },
        { n: 12, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2', 'crucifere'], cumuls: {} },
        { n: 13, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'crucifere'], cumuls: { 'thuriferaire': ['naviculaire'] } },
        { n: 14, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'crucifere'], cumuls: {} },
        { n: 15, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6', 'crucifere'], cumuls: { 'thuriferaire': ['naviculaire'] } },
        { n: 16, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6', 'crucifere'], cumuls: {} }
      ],
      elementsPlan: ['trone']
    }
  },

  remplacements: {
    'naviculaire': 'thuriferaire',
    'porte-flambeau-1': 'acolyte-1', 'porte-flambeau-2': 'acolyte-2'
  },

  roles: {

    /* =====================================================================
       CÉLÉBRANT
       ===================================================================== */
    'celebrant': {
      resume: 'Le prêtre qui célèbre la messe solennelle, assisté du diacre et du sous-diacre. Il chante ce que les rubriques lui réservent (intonations du Gloria et du Credo, oraisons, préface, Pater) et lit à voix basse ce que chante le chœur ; il n’accomplit pas lui-même ce qui revient aux ministres : le diacre lui présente la navette, l’encensoir, la patène et le calice, chante l’évangile et l’*Ite, missa est* ; le sous-diacre chante l’épître et transporte le missel.',
      vetements: [{ si: { sans: ['aspersion'] }, texte: 'Soutane ; [[amict]], [[aube]], [[cordon]], [[manipule]], [[etole|étole]] croisée sur la poitrine, [[chasuble]] de la couleur du jour ; [[barrette]] pour aller à l’autel, en revenir et à la banquette.' }, { si: { avec: ['aspersion'] }, texte: 'Soutane ; [[amict]], [[aube]], [[cordon]], [[etole|étole]] croisée sur la poitrine et, pour l’aspersion, [[chape]], sans manipule ; puis [[manipule]] et [[chasuble]] de la couleur du jour, préparés à la banquette ; [[barrette]] pour aller à l’autel, en revenir et à la banquette.' }],
      objets: 'Aucun : le calice reste à la crédence jusqu’à l’offertoire ; le sous-diacre l’apporte.',
      placeDebut: 'Sacristie.',
      attention: [
        { si: { eveque: false }, texte: 'Il ne prend lui-même ni la navette, ni l’encensoir, ni les burettes : le diacre lui présente la cuiller et l’encensoir (baisers d’usage), la patène et le calice ; le sous-diacre présente la burette d’eau.' },
        'Il ne lit pas l’épître ni l’évangile que chantent le sous-diacre et le diacre ; il lit en revanche à voix basse tout ce que chante le chœur (introït, Kyrie, Gloria, graduel, Credo, offertoire, Sanctus, Agnus Dei, communion).',
        { si: { eveque: false }, texte: 'Il est encensé par le diacre, de trois coups doubles : après l’encensement de l’autel à l’introït, après l’évangile, après l’encensement de l’offertoire.' },
        { si: { eveque: true }, texte: 'Il est encensé de deux coups doubles, aux trois encensements (introït, après l’évangile, offertoire) ; l’évêque bénit l’encens, le sous-diacre et le diacre, baise le livre de l’évangile et donne la bénédiction finale. Les ministres omettent les baisers de politesse (barrette, encensoir, main), mais gardent ceux de la patène et du calice à l’offertoire et, après le *Pater*, ceux de la patène et de la main.' },
        { si: { eveque: true }, texte: 'Il salue l’évêque d’une inclination profonde, avec ses ministres, en arrivant à l’autel et en le quittant, en allant à la banquette et en en revenant, et chaque fois qu’il passe devant le trône.' },
        'À la banquette, il est assis au milieu, le diacre à sa droite, le sous-diacre à sa gauche ; il y va par le chemin le plus court et revient par le plus long (au bas des marches, révérence au milieu).',
        'Il attend que le chœur ait achevé une pièce avant de chanter la suivante, et que le diacre ait achevé l’évangile avant d’entonner le Credo.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, tête découverte pendant la préparation et l’habillement.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant de s’habiller.', action: 'Il prévoit la messe du jour (oraisons, préface, tons de ce qu’il chante) et vérifie avec le cérémoniaire que le [[missel]] est posé, marqué, au coin de l’Épître, et que le calice préparé est à la crédence, avec l’[[epistolier|épistolier]] et l’[[evangeliaire|évangéliaire]].', fiche: 'Missel au coin de l’Épître ; calice, épistolier, évangéliaire à la crédence', position: 'sacristie', niveau: 'usage' },
            { signal: 'Préparatifs vérifiés.', action: 'Il se lave les mains.', fiche: false, position: 'sacristie', texte: 'Da, Domine, virtutem manibus meis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { signal: 'Mains lavées ; les ministres sont habillés et l’aident.', action: 'Il prend l’[[amict]] (en baisant la croix), l’[[aube]] et le [[cordon]], que le diacre et le sous-diacre l’aident à ajuster, en disant les prières de chaque vêtement.', fiche: false, position: 'sacristie', texte: 'Impone, Domine… — Dealba me, Domine… — Praecinge me, Domine…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique', note: 'L’aide des ministres pour habiller le célébrant relève de l’usage.' },
            { si: { sans: ['aspersion'] }, signal: 'Cordon noué.', action: 'Il prend le [[manipule]] (en baisant la croix), puis l’[[etole|étole]], qu’il croise sur la poitrine, et revêt la [[chasuble]].', fiche: false, position: 'sacristie', texte: 'Merear, Domine… — Redde mihi, Domine… — Domine, qui dixisti…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { si: { avec: ['aspersion'] }, signal: 'Cordon noué.', action: 'Sans manipule, il prend l’étole, la croise sur la poitrine, puis revêt la [[chape]] de la couleur du jour, agrafée sur la poitrine.', fiche: 'Étole croisée et chape, sans manipule', position: 'sacristie', texte: 'Redde mihi, Domine, stolam immortalitatis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique', note: 'Jamais de manipule avec la chape. Chasuble et manipule sont préparés à la banquette.' },
            { signal: 'Il est habillé.', action: 'Il se couvre de la [[barrette]] et attend, mains jointes, entre ses ministres.', fiche: false, position: 'sacristie', niveau: 'usage' },
            { signal: 'Le cérémoniaire donne le signal du départ.', action: 'Découvert, il fait une [[inclination-tete|inclination de tête]] à la croix de la sacristie avec tous, puis se couvre et suit ses ministres.', fiche: 'Salut de la croix ; barrette', position: 'sacristie', niveau: 'rubrique' }
          ]
        },

        'entree': {
          posture: 'Debout ; tête couverte en marchant, découverte au bas de l’autel.',
          position: 'bas-milieu',
          actions: [
            { si: { sans: ['aspersion'] }, moment: 'depart', signal: 'Les servants sortent de la sacristie.', action: 'Il marche le dernier, mains jointes, derrière le diacre et le sous-diacre, qui le précèdent l’un derrière l’autre (ou à ses côtés, si l’allée est assez large).', fiche: 'En dernier, derrière ses ministres ou entre eux', position: 'bas-milieu', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, moment: 'depart', signal: 'Les servants sortent de la sacristie.', action: 'Il marche le dernier, mains jointes, entre le diacre à sa droite et le sous-diacre à sa gauche, qui soulèvent les bords de la chape.', fiche: 'En dernier, entre ses ministres, qui tiennent la chape', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'arrivee', signal: 'Arrivé au bas des marches, au milieu, le diacre à sa droite et le sous-diacre à sa gauche.', action: 'Il se découvre et remet la barrette au diacre (baisers d’usage : la barrette, puis la main).', fiche: 'Barrette au diacre', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'arrivee', signal: 'Arrivé au bas des marches, au milieu, le diacre à sa droite et le sous-diacre à sa gauche.', action: 'Il se découvre et remet la barrette au diacre (sans les baisers d’usage).', fiche: 'Barrette au diacre', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: false, sans: ['aspersion'] }, moment: 'reverence', signal: 'Barrette remise.', action: 'Il fait la révérence à l’autel : [[genuflexion]] [[in-plano|*in plano*]] si le Saint-Sacrement est au tabernacle ; sinon [[inclination-profonde|inclination profonde]] à la croix (les ministres font la génuflexion).', fiche: 'Révérence à l’autel', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: false, avec: ['aspersion'] }, moment: 'reverence', signal: 'Barrette remise.', action: 'Il fait la révérence à l’autel comme ci-dessus, puis s’agenouille sur la marche inférieure avec ses ministres pour l’aspersion.', fiche: 'Révérence ; à genoux sur la marche inférieure : aspersion', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Barrette remise.', action: 'Il fait la révérence à l’autel ([[genuflexion]] [[in-plano|*in plano*]] si le Saint-Sacrement est au tabernacle, sinon [[inclination-profonde|inclination profonde]] à la croix ; les ministres font la génuflexion), puis va avec eux à la [[banquette]] et y attend l’évêque, debout, découvert, le diacre à sa droite et le sous-diacre à sa gauche.', fiche: 'Révérence ; debout à la banquette, entre ses ministres', position: 'banquette', niveau: 'rubrique', note: 'Le clergé de la messe arrive le premier.' },
            { si: { eveque: true }, signal: 'L’évêque entre au chœur et arrive devant la banquette.', action: 'Il s’incline profondément avec ses ministres et reçoit sa bénédiction ; l’évêque va prier au [[prie-dieu]].', fiche: 'Inclination profonde ; bénédiction', position: 'banquette', niveau: 'rubrique' },
            { si: { eveque: true, sans: ['aspersion'] }, signal: 'L’évêque se relève du prie-Dieu et va au bas de l’autel.', action: 'Il va avec ses ministres au bas de l’autel, salue l’évêque d’une inclination profonde et se place à sa gauche, un peu en arrière ; le diacre et le sous-diacre se placent derrière lui.', fiche: 'Inclination profonde à l’évêque ; à sa gauche, un peu en arrière', position: 'bas-gauche-eveque', niveau: 'rubrique' },
            { si: { eveque: true, avec: ['aspersion'] }, signal: 'L’évêque se relève du prie-Dieu et va au trône.', action: 'Il va avec ses ministres au bas de l’autel, fait la révérence, se tourne vers le trône et salue l’évêque d’une inclination profonde, puis s’agenouille sur la marche inférieure pour l’aspersion.', fiche: 'Révérence ; inclination profonde à l’évêque ; à genoux : aspersion', position: 'bas-milieu', niveau: 'rubrique' }
          ]
        },

        'prieres-bas': {
          posture: {
            sansEveque: 'Debout au bas des marches, au milieu, mains jointes ; le diacre à droite, le sous-diacre à gauche.',
            avecEveque: 'Debout au bas des marches, à la gauche de l’évêque, mains jointes ; profondément incliné pour son Confiteor.'
          },
          position: { sansEveque: 'bas-milieu', avecEveque: 'bas-gauche-eveque' },
          actions: [
            { si: { eveque: false, sans: ['aspersion'] }, moment: 'debut', signal: 'Révérence faite.', action: 'Il commence les prières au bas de l’autel, en se signant ; le diacre et le sous-diacre répondent.', fiche: false, position: 'bas-milieu', texte: 'In nomine Patris… Introibo ad altare Dei. — Judica me, Deus…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Le psaume *Judica me* est omis aux messes du Temps de la Passion.' },
            { si: { eveque: false, avec: ['aspersion'] }, moment: 'debut', signal: 'Revenu au bas des marches en chasuble, après l’aspersion.', action: 'Il commence les prières au bas de l’autel, en se signant ; le diacre et le sous-diacre répondent.', fiche: false, position: 'bas-milieu', texte: 'In nomine Patris… Introibo ad altare Dei. — Judica me, Deus…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Le psaume *Judica me* est omis aux messes du Temps de la Passion.' },
            { si: { eveque: false }, signal: '*Adjutorium nostrum* dit.', action: 'Profondément incliné, il dit le Confiteor ; les ministres répondent *Misereatur tui* ; il se redresse, dit *Amen*, et écoute leur Confiteor, puis dit *Misereatur vestri* et *Indulgentiam* en se signant.', fiche: '**Confiteor**, profondément incliné ; **Amen** ; **Misereatur vestri** ; **Indulgentiam**, signe de croix', position: 'bas-milieu', texte: 'Confiteor Deo omnipotenti… — Misereatur vestri… — Indulgentiam, absolutionem…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'montee', signal: '*Indulgentiam* achevé.', action: 'Légèrement incliné, il dit les versets ; puis, mains étendues et jointes, *Oremus* ; il monte à l’autel avec ses ministres en disant *Aufer a nobis*.', fiche: 'Versets, un peu incliné ; **Oremus** ; monter à l’autel', position: 'milieu-marchepied', texte: 'Deus, tu conversus… — Aufer a nobis…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Aufer a nobis* se dit en secret, en montant.' },
            { si: { eveque: true }, moment: 'debut', signal: 'L’évêque, arrivé au milieu du bas de l’autel, commence *In nomine Patris*.', action: 'À la gauche de l’évêque, un peu en arrière, il se signe avec lui et lui répond seul ; le diacre et le sous-diacre, derrière lui, disent les prières entre eux.', fiche: 'À sa gauche, un peu en arrière ; signe de croix ; répondre seul', position: 'bas-gauche-eveque', texte: 'Ad Deum qui laetificat juventutem meam… (réponses du servant)', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'L’évêque a dit son Confiteor.', action: 'Incliné, il répond *Misereatur tui* ; puis, profondément incliné, le Confiteor, en se tournant vers l’évêque à *tibi, pater* et *te, pater* et en se frappant la poitrine trois fois ; il se redresse et se signe à *Indulgentiam*.', fiche: '**Misereatur tui** ; **Confiteor**, profondément incliné, vers l’évêque à **tibi, pater** et **te, pater** ; signe de croix à *Indulgentiam*', position: 'bas-gauche-eveque', texte: 'Misereatur tui… — Confiteor Deo omnipotenti…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'montee', signal: '*Indulgentiam* achevé.', action: 'Il s’incline vers l’évêque, recule *in plano* entre le diacre et le sous-diacre et dit avec eux les versets ; les diacres assistants viennent aux côtés de l’évêque et les achèvent avec lui.', fiche: 'Inclination de tête à l’évêque ; reculer entre ses ministres ; versets', position: 'arriere-celebrant-milieu', texte: 'Deus, tu conversus vivificabis nos…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Les versets achevés, l’évêque bénit le célébrant et ses ministres.', action: 'Profondément incliné avec ses ministres, il reçoit la bénédiction ; l’évêque retourne au trône en bénissant le chœur.', fiche: 'Inclination profonde', position: 'arriere-celebrant-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'L’évêque se dirige vers le trône.', action: 'Il monte à l’autel avec ses ministres en disant *Aufer a nobis*.', fiche: 'Monter à l’autel', position: 'milieu-marchepied', texte: 'Aufer a nobis…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'baiser', signal: 'Arrivé au milieu du marchepied.', action: 'Mains jointes posées sur l’autel, incliné, il dit *Oramus te* et baise l’autel au milieu.', fiche: '**Oramus te**, incliné ; baiser de l’autel', position: 'milieu-marchepied', texte: 'Oramus te, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'introit-kyrie': {
          posture: 'Debout à l’autel ; assis, tête couverte, à la banquette si le Kyrie chanté se prolonge.',
          position: 'milieu-marchepied',
          actions: [
            { si: { eveque: false }, moment: 'imposition', signal: 'Il a baisé l’autel ; le diacre lui présente la cuiller en disant *Benedicite, pater reverende*.', action: 'Tourné un peu vers le diacre, il impose l’encens trois fois et le bénit d’un signe de croix.', fiche: 'Encens, trois fois ; bénédiction', position: 'milieu-marchepied', texte: 'Ab illo benedicaris, in cujus honore cremaberis. Amen.', voix: 'basse', livre: 'Missel, Ritus servandus (encensement)', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Il a baisé l’autel ; le thuriféraire revient du trône, où l’évêque a béni l’encens.', action: 'Il ne bénit pas l’encens. Le diacre lui remet l’encensoir, sans les baisers d’usage ; il fait la révérence à la croix, l’encense de trois coups doubles, refait la révérence et encense l’autel dans l’ordre prescrit, le diacre et le sous-diacre soulevant la chasuble.', fiche: 'Pas de bénédiction ; croix : trois coups doubles ; autel ; révérence avant et après la croix', position: 'milieu-marchepied', niveau: 'rubrique', note: 'Baisers de politesse (chaînes, main) omis.' },
            { si: { eveque: false }, moment: 'encensement-autel', signal: 'Le diacre lui remet l’encensoir (baisers d’usage : le haut des chaînes, puis la main).', action: 'Il fait la révérence à la croix, l’encense de trois coups doubles, refait la révérence, puis encense l’autel dans l’ordre prescrit (côté Épître, côté Évangile, devant), le diacre et le sous-diacre soulevant la chasuble à ses épaules.', fiche: 'Croix : trois coups doubles ; autel : côté Épître, côté Évangile, devant ; révérence avant et après la croix', position: 'milieu-marchepied', niveau: 'rubrique', note: 'S’il y a des reliques ou des images sur l’autel, elles sont encensées après la croix.' },
            { si: { eveque: false }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître, encensement achevé.', action: 'Il rend l’encensoir au diacre et, tourné vers lui, reçoit trois coups doubles, en inclinant la tête avant et après.', fiche: 'Encensoir au diacre ; encensé : trois coups doubles', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître, encensement achevé.', action: 'Il rend l’encensoir au diacre et, tourné vers lui, reçoit deux coups doubles seulement, en inclinant la tête avant et après.', fiche: 'Encensoir au diacre ; encensé : deux coups doubles', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { moment: 'introit', signal: 'Il a été encensé.', action: 'Au coin de l’Épître, il lit l’introït en se signant au premier mot, puis dit le Kyrie en alternance avec les ministres, qui se tiennent en ligne derrière lui.', fiche: 'Introït, signe de croix ; **Kyrie**, en alternance', position: 'coin-epitre-marchepied', texte: 'Introït du jour ; Kyrie, eleison…', voix: 'basse', livre: 'Missel, propre du jour et Ordinaire', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'assis', signal: 'Le Kyrie chanté par le chœur se prolonge.', action: 'Il peut aller s’asseoir à la [[banquette]] par le chemin le plus court ; le diacre lui remet la barrette (baisers d’usage) ; il s’assied, puis se couvre.', fiche: 'S’il s’assied : par le plus court, barrette', position: 'banquette', niveau: 'usage' },
            { si: { eveque: true }, moment: 'assis', signal: 'Le Kyrie chanté par le chœur se prolonge.', action: 'Il peut aller s’asseoir à la [[banquette]] par le chemin le plus court ; le diacre lui remet la barrette (sans les baisers d’usage) ; il s’assied, puis se couvre.', fiche: 'S’il s’assied : par le plus court, barrette', position: 'banquette', niveau: 'usage' },
            { moment: 'retour', signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il se découvre, remet la barrette au diacre, se lève et retourne à l’autel par le chemin le plus long : révérence au bas des marches, au milieu, puis il monte au milieu du marchepied.', fiche: 'Barrette ôtée ; retour par le plus long, révérence', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'gloria': {
          posture: 'Debout au milieu de l’autel pour l’intonation et la récitation ; assis, tête couverte, à la banquette pendant le chant.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'intonation', signal: 'Le chœur a achevé le Kyrie ; les ministres sont en ligne derrière lui.', action: 'Il étend les mains, les élève et les rejoint en entonnant le Gloria, en inclinant la tête à *Deo*.', fiche: '**Gloria in excelsis Deo**, inclination de tête', position: 'milieu-marchepied', texte: 'Gloria in excelsis Deo', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'montee', signal: 'Les ministres sont montés à ses côtés.', action: 'Mains jointes, il poursuit le Gloria à voix basse avec eux, en inclinant la tête aux endroits prévus, et se signe à *Cum Sancto Spiritu*.', fiche: 'Suite à voix basse ; inclinations ; signe de croix à la fin', position: 'milieu-marchepied', texte: 'Et in terra pax hominibus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Gloria achevé.', action: 'Il fait la révérence à la croix et va à la banquette par le chemin le plus court ; il s’assied, puis se couvre.', fiche: 'Révérence ; s’asseoir, par le plus court', position: 'banquette', niveau: 'rubrique' },
            { moment: 'inclinations', signal: 'Le chœur chante *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram*.', action: 'Assis, il se découvre et incline la tête.', fiche: 'Barrette ôtée, inclination de tête', position: 'banquette', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Le chœur chante *Cum Sancto Spiritu*.', action: 'Il se découvre, se lève et retourne à l’autel par le chemin le plus long.', fiche: 'Barrette ôtée ; retour par le plus long', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'collecte': {
          posture: 'Debout, au milieu puis au coin de l’Épître, mains étendues pour l’oraison.',
          position: 'coin-epitre-marchepied',
          actions: [
            { moment: 'dominus-vobiscum', signal: 'Revenu au milieu de l’autel (ou, sans Gloria, le chœur ayant achevé le Kyrie).', action: 'Il baise l’autel, se tourne vers le peuple et chante *Dominus vobiscum*.', fiche: 'Baiser de l’autel ; **Dominus vobiscum**, vers le peuple', position: 'milieu-marchepied', texte: 'Dominus vobiscum.', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'oraisons', signal: 'Le chœur a répondu.', action: 'Il va au coin de l’Épître, ses ministres en ligne derrière lui, chante *Oremus* en inclinant la tête vers la croix, puis la collecte, mains étendues, et la conclusion, mains jointes.', fiche: '**Oremus**, inclination de tête ; collecte, mains étendues', position: 'coin-epitre-marchepied', texte: 'Oremus. — collecte du jour', voix: 'chante', livre: 'Missel, propre du jour', niveau: 'rubrique' }
          ]
        },

        'epitre': {
          posture: 'Assis à la banquette, tête couverte, pendant le chant de l’épître ; puis debout au coin de l’Épître.',
          position: 'coin-epitre-marchepied',
          actions: [
            { si: { eveque: false }, moment: 'epitre', signal: 'La dernière oraison achevée, le sous-diacre commence l’épître.', action: 'Il va à la [[banquette]] par le chemin le plus court avec le diacre, reçoit de lui la barrette (baisers d’usage), s’assied, se couvre et écoute l’épître sans la lire lui-même.', fiche: 'S’asseoir, par le plus court ; écouter', position: 'banquette', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'epitre', signal: 'La dernière oraison achevée, le sous-diacre commence l’épître.', action: 'Il va à la [[banquette]] par le chemin le plus court avec le diacre, reçoit de lui la barrette (sans les baisers d’usage), s’assied, se couvre et écoute l’épître sans la lire lui-même.', fiche: 'S’asseoir, par le plus court ; écouter', position: 'banquette', niveau: 'rubrique' },
            { moment: 'fin-epitre', signal: 'Le sous-diacre achève l’épître.', action: 'Il se découvre, remet la barrette au diacre, se lève et revient à l’autel par le chemin le plus court, au coin de l’Épître.', fiche: 'Retour au coin de l’Épître, par le plus court', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'benediction', signal: 'Le sous-diacre s’agenouille sur le bord du marchepied, au coin de l’Épître, le livre fermé.', action: 'Il pose la main droite sur le livre, la laisse baiser par le sous-diacre et le bénit d’un signe de croix, sans rien dire.', fiche: 'Main sur le livre, à baiser ; bénédiction en silence', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'L’épître achevée, le sous-diacre va au trône.', action: 'Il ne bénit pas le sous-diacre : celui-ci reçoit la bénédiction de l’évêque, au trône. Il attend au coin de l’Épître pour lire le graduel.', fiche: 'Attendre au coin de l’Épître, sans bénir le sous-diacre', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { moment: 'graduel', signal: 'Le sous-diacre a reçu la bénédiction.', action: 'Au coin de l’Épître, il lit à voix basse le graduel, l’alléluia (ou le trait) et la séquence du jour, jusqu’au *Munda cor meum* exclusivement ; le sous-diacre transporte ensuite le missel.', fiche: 'Graduel, à voix basse, sans **Munda cor meum**', texte: 'Graduel, alléluia ou trait du jour', voix: 'basse', livre: 'Missel, propre du jour', position: 'coin-epitre-marchepied', niveau: 'rubrique' }
          ]
        },

        'evangile': {
          posture: {
            sansEveque: 'Debout ; au milieu pour l’encens et la bénédiction du diacre, puis au coin de l’Épître, tourné vers le diacre pendant le chant.',
            avecEveque: 'Debout au coin de l’Épître, tourné vers le missel jusqu’au *Dominus vobiscum* du diacre, puis tourné vers le diacre pendant le chant.'
          },
          position: 'coin-epitre-marchepied',
          actions: [
            { si: { eveque: false }, moment: 'imposition', signal: 'Le diacre a posé l’évangéliaire au milieu de l’autel ; le sous-diacre a transporté le missel du côté de l’Évangile.', action: 'Il va au milieu, impose et bénit l’encens que lui présente le diacre (*Benedicite, pater reverende*).', fiche: 'Au milieu : encens, bénédiction', position: 'milieu-marchepied', texte: 'Ab illo benedicaris… Amen.', voix: 'basse', livre: 'Missel, Ritus servandus (encensement)', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'munda-cor', signal: 'L’encens est bénit ; le diacre dit *Munda cor meum* à genoux sur le bord du marchepied.', action: 'Il ne dit pas lui-même *Munda cor meum* (il a lu le graduel jusqu’à cette prière exclusivement) ; il attend au milieu, mains jointes, tourné vers l’autel.', fiche: 'Attendre au milieu, mains jointes', position: 'milieu-marchepied', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'benediction', signal: 'Le diacre, agenouillé devant lui avec le livre, dit *Jube, domne, benedicere*.', action: 'Tourné vers le diacre, il le bénit d’un signe de croix et lui présente la main droite, posée sur le livre, à baiser.', fiche: 'Bénédiction du diacre ; main à baiser, sur le livre', position: 'milieu-marchepied', texte: 'Dominus sit in corde tuo et in labiis tuis : ut digne et competenter annunties Evangelium suum. In nomine Patris, et Filii, ✠ et Spiritus Sancti. Amen.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'procession', signal: 'Le diacre et les servants descendent pour se rendre au lieu de l’évangile.', action: 'Il va au coin de l’Épître et s’y tient, mains jointes, tourné vers l’autel.', fiche: 'Au coin de l’Épître, mains jointes', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'imposition', signal: 'Le diacre a posé l’évangéliaire au milieu de l’autel ; le thuriféraire va au trône faire bénir l’encens par l’évêque.', action: 'Il ne bénit ni l’encens ni le diacre. Il reste au coin de l’Épître, tourné vers le missel, mains jointes ; le diacre, après le *Munda cor meum*, s’incline vers lui sans s’agenouiller et va recevoir au trône la bénédiction de l’évêque.', fiche: 'Ni encens ni diacre à bénir ; au coin de l’Épître, mains jointes', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { moment: 'annonce', signal: 'Le diacre chante *Dominus vobiscum*.', action: 'Il se tourne vers le diacre ; à *Sequentia sancti Evangelii*, il se signe au front, aux lèvres et à la poitrine ; il incline la tête vers le livre au saint Nom et fait la génuflexion, vers le livre, si le texte le demande.', fiche: 'Se tourner vers le diacre ; trois petits signes de croix', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'baiser-livre', signal: 'L’évangile achevé, le sous-diacre lui apporte l’évangéliaire ouvert et lui montre le début du texte.', action: 'Il baise le texte en disant *Per evangelica dicta*, puis reçoit du diacre trois coups doubles d’encensoir.', fiche: 'Baiser du livre, **Per evangelica dicta** ; encensé : trois coups doubles', position: 'coin-epitre-marchepied', texte: 'Per evangelica dicta deleantur nostra delicta.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'baiser-livre', signal: 'L’évangile achevé.', action: 'Il ne baise pas le livre et ne dit pas *Per evangelica dicta* : le sous-diacre porte le livre à l’évêque. Il reste au coin de l’Épître, tourné vers l’autel.', fiche: 'Ni baiser du livre, ni **Per evangelica dicta** ; rester au coin de l’Épître', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Le diacre vient devant lui avec l’encensoir.', action: 'Il reçoit deux coups doubles, en inclinant la tête avant et après ; puis il va au milieu pour le Credo (ou l’offertoire).', fiche: 'Encensé : deux coups doubles ; au milieu', position: 'coin-epitre-marchepied', niveau: 'rubrique', note: 'Le célébrant est encensé aux trois encensements ; l’évêque en cappa n’est pas encensé après l’évangile.' },
            { moment: 'sermon', signal: 'S’il y a un sermon.', action: 'Il va à la banquette avec ses ministres et s’y assied, couvert ; s’il prêche lui-même, il quitte d’ordinaire le manipule (et la chasuble là où c’est l’usage).', fiche: 'S’asseoir ; s’il prêche, ôter le manipule', position: 'banquette', niveau: 'usage' }
          ]
        },

        'credo': {
          posture: 'Debout au milieu pour l’intonation et la récitation ; assis, tête couverte, à la banquette pendant le chant.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'intonation', signal: 'Revenu au milieu de l’autel, les ministres en ligne derrière lui.', action: 'Il étend les mains, les élève et les rejoint en entonnant le Credo, en inclinant la tête à *Deum*.', fiche: '**Credo in unum Deum**, inclination de tête', position: 'milieu-marchepied', texte: 'Credo in unum Deum', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'montee', signal: 'Les ministres sont montés à ses côtés.', action: 'Il poursuit le Credo à voix basse avec eux, incline la tête à *Jesum Christum* et *simul adoratur*, fait la génuflexion pendant *Et incarnatus est… homo factus est* et se signe à *Et vitam venturi saeculi*.', fiche: 'Suite à voix basse ; inclination de tête : **Jesum Christum**, **simul adoratur** ; génuflexion : **Et incarnatus est** ; signe de croix à la fin', position: 'milieu-marchepied', texte: 'Patrem omnipotentem…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Credo achevé.', action: 'Il fait la révérence à la croix et va s’asseoir à la banquette par le chemin le plus court, puis se couvre.', fiche: 'Révérence ; s’asseoir, par le plus court', position: 'banquette', niveau: 'rubrique' },
            { moment: 'incarnatus', signal: 'Le chœur chante *Et incarnatus est*.', action: 'Assis, il se découvre et s’incline profondément (à Noël et à l’Annonciation, il s’agenouille avec tous) ; le diacre va ensuite étendre le corporal.', fiche: 'Barrette ôtée, profondément incliné (à genoux à Noël et à l’Annonciation)', position: 'banquette', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Le chœur chante *Et vitam venturi saeculi*.', action: 'Il se découvre, se lève et retourne à l’autel par le chemin le plus long.', fiche: 'Barrette ôtée ; retour par le plus long', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'offertoire': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'oremus', signal: 'Revenu au milieu (ou, sans Credo, après l’évangile).', action: 'Il baise l’autel, chante *Dominus vobiscum* tourné vers le peuple, puis *Oremus* tourné vers l’autel, et lit l’antienne d’offertoire.', fiche: 'Baiser de l’autel ; **Dominus vobiscum** ; **Oremus** ; antienne', position: 'milieu-marchepied', texte: 'Dominus vobiscum. — Oremus. — antienne d’offertoire', voix: 'chante', livre: 'Missel, Ordinaire et propre du jour', niveau: 'rubrique', note: 'L’antienne se lit à voix basse.' },
            { si: { eveque: false }, moment: 'hostie', signal: 'Le diacre lui présente la patène avec l’hostie (baisers d’usage : la patène, puis la main).', action: 'Il offre l’hostie.', fiche: 'Offrande de l’hostie', position: 'milieu-marchepied', texte: 'Suscipe, sancte Pater…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'hostie', signal: 'Le diacre lui présente la patène avec l’hostie (il baise la patène, non la main).', action: 'Il offre l’hostie.', fiche: 'Offrande de l’hostie', position: 'milieu-marchepied', texte: 'Suscipe, sancte Pater…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'burettes', signal: 'Le sous-diacre, tenant la burette d’eau, dit *Benedicite, pater reverende*.', action: 'Il bénit l’eau d’un signe de croix, en disant l’oraison prévue.', fiche: 'Bénédiction de l’eau', position: 'milieu-marchepied', texte: 'Deus, qui humanae substantiae…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'offrande-calice', signal: 'Le diacre lui présente le calice (baisers d’usage : le pied du calice, puis la main).', action: 'Il offre le calice avec le diacre, qui soutient le pied du calice ou son bras et dit la prière avec lui.', fiche: 'Offrande du calice, avec le diacre', position: 'milieu-marchepied', texte: 'Offerimus tibi, Domine, calicem salutaris…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'offrande-calice', signal: 'Le diacre lui présente le calice (il baise le pied du calice, non la main).', action: 'Il offre le calice avec le diacre, qui soutient le pied du calice ou son bras et dit la prière avec lui.', fiche: 'Offrande du calice, avec le diacre', position: 'milieu-marchepied', texte: 'Offerimus tibi, Domine, calicem salutaris…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'patene', signal: 'Calice offert et couvert de la pale par le diacre.', action: 'Il dit *In spiritu humilitatis* incliné, puis *Veni, sanctificator* en bénissant les oblats.', fiche: '**In spiritu humilitatis**, incliné ; **Veni, sanctificator**, bénédiction', position: 'milieu-marchepied', texte: 'In spiritu humilitatis… — Veni, sanctificator…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'imposition', signal: 'Le diacre lui présente la cuiller (*Benedicite, pater reverende*).', action: 'Il impose et bénit l’encens, puis, l’encensoir reçu du diacre, encense les oblats (trois signes de croix, trois cercles), la croix et l’autel, le diacre soulevant la chasuble à sa droite.', fiche: 'Encens, bénédiction ; oblats : trois croix, trois cercles ; croix ; autel', position: 'milieu-marchepied', texte: 'Per intercessionem beati Michaelis… — Incensum istud… — Dirigatur, Domine… — Accendat in nobis…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Per intercessionem* à voix basse, en réponse au diacre ; le reste en secret.' },
            { si: { eveque: true }, signal: 'Le thuriféraire revient du trône, où l’évêque a béni l’encens ; le diacre lui remet l’encensoir sans les baisers d’usage.', action: 'Il ne bénit pas l’encens ; il encense les oblats (trois signes de croix, trois cercles), la croix et l’autel, le diacre soulevant la chasuble à sa droite.', fiche: 'Pas de bénédiction ; oblats : trois croix, trois cercles ; croix ; autel', position: 'milieu-marchepied', texte: 'Incensum istud… — Dirigatur, Domine… — Accendat in nobis…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'L’évêque dit *Per intercessionem* en bénissant l’encens au trône.' },
            { si: { eveque: false }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître, encensement achevé.', action: 'Il rend l’encensoir au diacre en disant *Accendat in nobis* et reçoit trois coups doubles, en inclinant la tête avant et après.', fiche: 'Encensoir au diacre ; encensé : trois coups doubles', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître, encensement achevé.', action: 'Il rend l’encensoir au diacre en disant *Accendat in nobis* et reçoit deux coups doubles, en inclinant la tête avant et après.', fiche: 'Encensoir au diacre ; encensé : deux coups doubles', position: 'coin-epitre-marchepied', niveau: 'rubrique' }
          ]
        },

        'lavabo': {
          posture: 'Debout au coin de l’Épître, puis au milieu.',
          position: 'coin-epitre-marchepied',
          actions: [
            { moment: 'lavabo', signal: 'Encensé ; les acolytes se présentent avec l’eau, le bassin et le manuterge.', action: 'Tourné vers eux, il se lave l’extrémité des doigts et les essuie, en disant le psaume *Lavabo*, et incline la tête vers la croix au *Gloria Patri*.', fiche: 'Lavabo ; inclination de tête au **Gloria Patri**', position: 'coin-epitre-marchepied', texte: 'Lavabo inter innocentes manus meas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'retour-milieu', signal: 'Revenu au milieu.', action: 'Incliné, mains jointes sur l’autel, il dit *Suscipe, sancta Trinitas*, baise l’autel, se tourne vers le peuple et dit *Orate, fratres* ; les ministres répondent *Suscipiat*.', fiche: '**Suscipe, sancta Trinitas**, incliné ; baiser de l’autel ; **Orate, fratres**', position: 'milieu-marchepied', texte: 'Suscipe, sancta Trinitas… — Orate, fratres…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Orate, fratres* à voix légèrement élevée.' }
          ]
        },

        'preface-sanctus': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'secretes', signal: 'Après *Suscipiat*.', action: 'Il dit la ou les secrètes, mains étendues, puis chante la conclusion et la préface.', fiche: 'Secrètes, mains étendues ; conclusion chantée ; préface', position: 'milieu-marchepied', texte: 'Secrète du jour… Per omnia saecula saeculorum. — Dominus vobiscum. — Sursum corda. — Gratias agamus… — préface', voix: 'chante', livre: 'Missel, propre du jour et préfaces', niveau: 'rubrique', note: 'Les secrètes se disent en secret ; la conclusion et la préface se chantent.' },
            { moment: 'sanctus', signal: 'Préface achevée ; les ministres sont montés à ses côtés.', action: 'Incliné, il dit le Sanctus avec eux, se redresse et se signe au *Benedictus*.', fiche: '**Sanctus**, incliné ; signe de croix à **Benedictus**', position: 'milieu-marchepied', texte: 'Sanctus, Sanctus, Sanctus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'canon-avant': {
          posture: 'Debout au milieu de l’autel ; le diacre à sa gauche, au missel.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'te-igitur', signal: 'Sanctus achevé.', action: 'Il commence le Canon, le diacre tournant les pages à sa gauche.', fiche: 'Début du Canon', position: 'milieu-marchepied', texte: 'Te igitur, clementissime Pater…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'quam-oblationem', signal: '*Quam oblationem* : le diacre passe à sa droite.', action: 'Il poursuit le Canon sans attendre.', fiche: false, position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'consecration': {
          posture: 'Debout au milieu de l’autel, le diacre à genoux à sa droite, le sous-diacre à genoux *in plano* au milieu.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'elevation-hostie', signal: 'Paroles de la consécration de l’hostie dites.', action: 'Il fait la génuflexion, élève l’hostie, la repose et fait la génuflexion ; le diacre soulève l’extrémité de la chasuble.', fiche: 'Génuflexion, élévation, génuflexion', position: 'milieu-marchepied', texte: 'Hoc est enim Corpus meum.', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'calice', signal: 'Le diacre a découvert le calice.', action: 'Il consacre le vin, fait la génuflexion, élève le calice, le repose ; le diacre le couvre de la pale ; il fait la génuflexion.', fiche: 'Consécration ; génuflexion, élévation, génuflexion', position: 'milieu-marchepied', texte: 'Simili modo… Hic est enim Calix Sanguinis mei…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },

        'canon-fin': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'unde', signal: 'Après l’élévation du calice.', action: 'Il poursuit le Canon ; le diacre est revenu à sa gauche, au missel.', fiche: false, position: 'milieu-marchepied', texte: 'Unde et memores…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'per-quem', signal: '*Per quem haec omnia* : le diacre passe à sa droite et découvre le calice.', action: 'Il fait la génuflexion, fait la petite élévation à *Omnis honor et gloria*, repose le calice que le diacre couvre, et fait la génuflexion.', fiche: '**Per quem haec omnia** ; génuflexion ; petite élévation ; génuflexion', position: 'milieu-marchepied', texte: 'Per ipsum, et cum ipso, et in ipso…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },

        'pater-agnus': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'pater', signal: 'Fin du Canon.', action: 'Il chante *Per omnia saecula saeculorum*, *Oremus. Praeceptis salutaribus* et le Pater ; les ministres sont en ligne derrière lui.', fiche: false, position: 'milieu-marchepied', texte: 'Per omnia saecula saeculorum. — Oremus. Praeceptis salutaribus moniti… Pater noster…', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'libera', signal: 'Le chœur a répondu *Sed libera nos a malo* ; le diacre lui présente la patène (baisers d’usage).', action: 'Il dit *Amen* en secret et la prière *Libera nos*, se signe avec la patène à *Da propitius pacem*, puis fait la fraction, le diacre ayant découvert le calice.', fiche: '**Libera nos** ; signe de croix avec la patène ; fraction', position: 'milieu-marchepied', texte: 'Libera nos, quaesumus, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'pax-domini', signal: 'Fraction faite.', action: 'Il chante *Per omnia saecula saeculorum* et *Pax Domini sit semper vobiscum*, en traçant trois croix avec la parcelle au-dessus du calice, la met dans le calice et dit *Haec commixtio*.', fiche: '**Pax Domini**, trois signes de croix ; parcelle dans le calice', position: 'milieu-marchepied', texte: 'Pax Domini sit semper vobiscum. — Haec commixtio…', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'agnus', signal: 'Le calice est couvert ; les ministres sont à ses côtés.', action: 'Incliné, il dit l’Agnus Dei avec eux, en se frappant la poitrine aux deux premiers *miserere nobis* et au *dona nobis pacem*.', fiche: '**Agnus Dei**, incliné, en se frappant la poitrine', position: 'milieu-marchepied', texte: 'Agnus Dei, qui tollis peccata mundi…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'oraisons', signal: 'Agnus Dei achevé.', action: 'Il dit la première oraison avant la communion, baise l’autel (le diacre à sa droite le baise en même temps, hors du corporal) et donne la paix au diacre : mains posées sur ses épaules, joue gauche approchée de la sienne.', fiche: 'Première oraison ; baiser de l’autel ; paix au diacre : **Pax tecum**', position: 'milieu-marchepied', texte: 'Domine Jesu Christe, qui dixisti… — Pax tecum.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Pax tecum* à voix intelligible pour le diacre, qui répond *Et cum spiritu tuo*.' },
            { si: { eveque: true }, moment: 'oraisons', signal: 'Agnus Dei achevé ; le prêtre assistant est monté à sa droite et a fait la génuflexion.', action: 'Il dit la première oraison avant la communion et baise l’autel, le prêtre assistant le baisant en même temps ; il donne la paix au prêtre assistant (*Pax tecum* ; mains sur ses épaules, joue gauche approchée de la sienne), qui la porte à l’évêque. Il ne la donne pas au diacre, qui la recevra du sous-diacre.', fiche: 'Première oraison ; baiser de l’autel ; paix au prêtre assistant seul : **Pax tecum**', position: 'milieu-marchepied', texte: 'Domine Jesu Christe, qui dixisti… — Pax tecum.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'communion-pretre': {
          posture: 'Debout au milieu de l’autel, incliné pendant les oraisons ; les ministres inclinés à ses côtés.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'communion-hostie', signal: 'Paix donnée.', action: 'Il dit les deux autres oraisons, fait la génuflexion, communie à l’hostie (*Domine, non sum dignus* trois fois, en se frappant la poitrine).', fiche: 'Deux oraisons ; génuflexion ; communion à l’hostie', position: 'milieu-marchepied', texte: 'Domine Jesu Christe, Fili Dei vivi… — Perceptio Corporis tui… — Panem caelestem accipiam… — Domine, non sum dignus…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Domine, non sum dignus* à voix légèrement élevée.' },
            { moment: 'communion-calice', signal: 'Le diacre a découvert le calice.', action: 'Il recueille les fragments, fait la génuflexion et communie au précieux Sang.', fiche: 'Parcelles ; génuflexion ; communion au calice', position: 'milieu-marchepied', texte: 'Quid retribuam Domino… — Sanguis Domini nostri Jesu Christi…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'communion-fideles': {
          posture: 'Debout ; au milieu de l’autel, puis au rail de communion.',
          position: 'rail-communion',
          actions: [
            { moment: 'indulgentiam', signal: 'Le diacre a ouvert le tabernacle et sorti le ciboire.', action: 'Il fait la génuflexion, se tourne vers le peuple, dit *Misereatur* et *Indulgentiam*, puis montre une hostie : *Ecce Agnus Dei* et trois fois *Domine, non sum dignus*.', fiche: 'Génuflexion ; **Misereatur** ; **Indulgentiam** ; **Ecce Agnus Dei** ; **Domine, non sum dignus**, trois fois', position: 'milieu-marchepied', texte: 'Misereatur vestri… — Indulgentiam… — Ecce Agnus Dei… — Domine, non sum dignus…', voix: 'haute', livre: 'Missel, Ordinaire de la messe (Ritus servandus)', niveau: 'usage', note: 'Le Confiteor et l’absolution qui précèdent la communion des fidèles, supprimés en 1960, restent d’usage courant.' },
            { moment: 'communion', signal: '*Domine, non sum dignus* dit.', action: 'Il descend au rail de communion avec ses ministres, le diacre à sa droite tenant la patène sous le menton de chaque communiant, le sous-diacre à sa gauche, mains jointes ; il distribue la communion : *Corpus Domini nostri Jesu Christi custodiat animam tuam in vitam aeternam. Amen.*', fiche: 'Communion des fidèles, entre ses ministres', position: 'rail-communion', texte: 'Corpus Domini nostri Jesu Christi…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Communion distribuée, revenu à l’autel.', action: 'Il pose le ciboire sur le corporal et fait la génuflexion ; le diacre le replace au tabernacle ; il fait la génuflexion avec lui avant que le diacre ne referme le tabernacle.', fiche: 'Ciboire posé, génuflexion ; tabernacle, génuflexion', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'ablutions': {
          posture: 'Debout, au milieu puis au coin de l’Épître.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'purification', signal: 'Le sous-diacre, passé à sa droite, verse le vin.', action: 'Il prend la purification dans le calice.', fiche: 'Purification', position: 'milieu-marchepied', texte: 'Quod ore sumpsimus, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'ablutions', signal: 'Purification prise.', action: 'Au coin de l’Épître, il reçoit sur les doigts, au-dessus du calice, le vin et l’eau versés par le sous-diacre, dit *Corpus tuum, Domine*, s’essuie les doigts, revient au milieu, prend l’ablution et laisse le calice au sous-diacre.', fiche: 'Coin de l’Épître : vin et eau sur les doigts ; au milieu : ablution ; calice au sous-diacre', position: 'coin-epitre-marchepied', texte: 'Corpus tuum, Domine, quod sumpsi…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'postcommunion': {
          posture: 'Debout au coin de l’Épître et au milieu.',
          position: 'coin-epitre-marchepied',
          actions: [
            { moment: 'communion', signal: 'Le diacre a porté le missel au coin de l’Épître.', action: 'Il y lit l’antienne de communion, mains jointes.', fiche: 'Antienne de communion, au coin de l’Épître', position: 'coin-epitre-marchepied', texte: 'Antienne de communion du jour', voix: 'basse', livre: 'Missel, propre du jour', niveau: 'rubrique' },
            { moment: 'postcommunions', signal: 'Le chœur a achevé l’antienne de communion.', action: 'Au milieu, il baise l’autel et chante *Dominus vobiscum* ; au coin de l’Épître, *Oremus* et la ou les postcommunions, les ministres en ligne derrière lui.', fiche: 'Baiser de l’autel ; **Dominus vobiscum** ; postcommunions', position: 'coin-epitre-marchepied', texte: 'Dominus vobiscum. — Oremus. — postcommunion du jour', voix: 'chante', livre: 'Missel, propre du jour', niveau: 'rubrique' }
          ]
        },

        'renvoi-benediction': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'ite', signal: 'Postcommunion achevée, revenu au milieu.', action: 'Il baise l’autel, se tourne vers le peuple et chante *Dominus vobiscum* ; il reste tourné vers le peuple pendant que le diacre chante *Ite, missa est*, puis se retourne vers l’autel. Si le diacre chante *Benedicamus Domino*, le célébrant se retourne vers l’autel aussitôt après *Dominus vobiscum*.', fiche: 'Baiser de l’autel ; **Dominus vobiscum** ; rester tourné pendant *Ite, missa est* (vers l’autel à *Benedicamus Domino*)', position: 'milieu-marchepied', texte: 'Dominus vobiscum.', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'placeat', signal: 'Le chœur a répondu *Deo gratias*.', action: 'Incliné, mains jointes sur l’autel, il dit *Placeat*, baise l’autel et donne la bénédiction aux ministres agenouillés et au peuple.', fiche: '**Placeat**, incliné ; baiser de l’autel ; bénédiction', position: 'milieu-marchepied', texte: 'Placeat tibi, sancta Trinitas… — Benedicat vos omnipotens Deus…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Placeat* en secret ; la bénédiction à voix haute, sans la chanter.' },
            { si: { eveque: true }, moment: 'placeat', signal: 'Le chœur a répondu *Deo gratias*.', action: 'Incliné, mains jointes sur l’autel, il dit *Placeat* et baise l’autel ; il ne bénit pas. Il se retire vers le côté de l’Épître et s’incline profondément pendant la bénédiction de l’évêque ; il ne s’agenouille pas.', fiche: '**Placeat**, incliné ; baiser de l’autel ; côté Épître, inclination profonde pendant la bénédiction de l’évêque', position: 'coin-epitre-marchepied', texte: 'Placeat tibi, sancta Trinitas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'dernier-evangile': {
          posture: 'Debout au coin de l’Évangile.',
          position: 'coin-evangile-marchepied',
          actions: [
            { moment: 'initium', signal: 'Bénédiction donnée.', action: 'Au coin de l’Évangile, il dit le dernier évangile sur le [[canons-autel|canon d’autel]], en signant l’autel puis son front, ses lèvres et sa poitrine, et fait la génuflexion à *Et Verbum caro factum est* ; les ministres répondent.', fiche: 'Dernier évangile ; signe de croix sur le canon d’autel, puis front, bouche, poitrine ; génuflexion à **Et Verbum caro factum est**', position: 'coin-evangile-marchepied', texte: 'Dominus vobiscum. — Initium sancti Evangelii secundum Joannem…', voix: 'haute', livre: 'Canon d’autel du côté de l’Évangile (Missel, Ordinaire)', niveau: 'rubrique' }
          ]
        },

        'retour-sacristie': {
          posture: 'Debout ; tête découverte au bas de l’autel, couverte en marchant.',
          position: 'sacristie',
          actions: [
            { si: { eveque: false }, moment: 'reverence', signal: 'Dernier évangile achevé.', action: 'Il va au milieu, fait la révérence à la croix et descend au bas des marches entre ses ministres ; il fait la révérence (génuflexion si le Saint-Sacrement est au tabernacle, sinon inclination profonde), reçoit la barrette du diacre (baisers d’usage : la main, puis la barrette) et se couvre.', fiche: 'Inclination de tête à la croix ; descente ; révérence ; barrette', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Dernier évangile achevé.', action: 'Il va au milieu, fait la révérence à la croix et descend au bas des marches entre ses ministres ; il fait la révérence à l’autel, puis se tourne vers le trône et salue l’évêque d’une inclination profonde ; il reçoit la barrette du diacre, sans les baisers d’usage, et se couvre.', fiche: 'Inclination de tête à la croix ; descente ; révérence ; inclination profonde à l’évêque ; barrette', position: 'bas-milieu', niveau: 'rubrique' },
            { moment: 'depart', signal: 'Les servants partent.', action: 'Il suit ses ministres jusqu’à la sacristie.', fiche: false, position: 'sacristie', niveau: 'rubrique' },
            { moment: 'sacristie', signal: 'Arrivé à la sacristie.', action: 'Découvert, il fait une inclination de tête à la croix, puis rend le salut aux ministres et aux servants ; il quitte les ornements avec l’aide des ministres.', fiche: 'Salut de la croix, puis des ministres', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       DIACRE
       ===================================================================== */
    'diacre': {
      resume: 'Premier ministre sacré : il se tient à la droite du célébrant et le sert à l’autel. Il présente la navette, l’encensoir, la patène et le calice, encense le célébrant, chante l’évangile et l’*Ite, missa est*, étend le corporal, donne la paix au sous-diacre et tourne les pages du missel pendant le Canon.',
      vetements: [{ si: { sans: ['aspersion'] }, texte: 'Soutane ; [[amict]], [[aube]], [[cordon]], [[manipule]], [[etole|étole]] portée sur l’épaule gauche et nouée sous le bras droit, [[dalmatique]] de la couleur du jour ; [[barrette]].' }, { si: { avec: ['aspersion'] }, texte: 'Soutane ; [[amict]], [[aube]], [[cordon]], [[etole|étole]] portée sur l’épaule gauche et nouée sous le bras droit, [[dalmatique]] de la couleur du jour ; [[barrette]]. Pas de [[manipule]] avant la messe : il le prend à la banquette.' }],
      objets: 'Aucun en entrant ; pendant la messe : l’[[evangeliaire|évangéliaire]], la bourse du corporal, la navette et l’encensoir.',
      placeDebut: 'Sacristie, à la droite du célébrant.',
      attention: [
        'Baisers d’usage : en présentant un objet au célébrant, il baise l’objet puis la main ; en le recevant, la main puis l’objet. On ne baise ni la main ni l’objet en présence du Saint-Sacrement exposé (cas hors du site).',
        'Il fait la génuflexion à la croix là où le célébrant s’incline, et chaque fois qu’il passe d’un côté à l’autre derrière le célébrant au milieu.',
        'À la banquette, il est assis à la droite du célébrant ; il lui remet et reprend la barrette (baisers d’usage), s’assied après lui et se couvre avec lui.',
        'L’évangile se chante tourné vers le nord liturgique (côté Évangile), le sous-diacre tenant le livre entre les acolytes ; le célébrant se tourne vers le diacre au coin de l’Épître.',
        { si: { eveque: true }, texte: 'Il omet les baisers de politesse envers le célébrant (barrette, encensoir, main), mais garde ceux de la patène et du calice à l’offertoire, et ceux de la patène et de la main après le *Pater*. L’encens est bénit par l’évêque ; il encense le célébrant de deux coups doubles aux trois encensements ; il demande la bénédiction de l’évangile à l’évêque ; à l’offertoire, c’est le prêtre assistant qui encense l’évêque, le diacre encensant ensuite le prêtre assistant et les diacres assistants ; il reçoit la paix du sous-diacre ; il salue l’évêque d’une inclination profonde chaque fois qu’il passe devant le trône ou va à la banquette.' },
        'Pendant l’épître, il est assis à la banquette avec le célébrant. Pendant le Canon, il est au missel à la gauche du célébrant ; à *Quam oblationem*, il passe à sa droite pour la consécration, puis revient au missel ; à *Per quem haec omnia*, il repasse à droite.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, tête découverte.',
          position: 'sacristie',
          actions: [
            { si: { sans: ['aspersion'] }, signal: 'Le célébrant se prépare.', action: 'Il revêt l’[[amict]], l’[[aube]] et le [[cordon]] en disant les prières du Missel ; puis le [[manipule]] ; il pose l’[[etole|étole]] sur l’épaule gauche, en nouant les extrémités sous le bras droit, et revêt la [[dalmatique]].', fiche: false, position: 'sacristie', texte: 'Impone, Domine… — Dealba me… — Praecinge me… — Merear, Domine… — Redde mihi, Domine…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'usage', note: 'Étole du diacre : rubrique ; prières dites par les ministres en s’habillant : usage.' },
            { si: { avec: ['aspersion'] }, signal: 'Le célébrant se prépare.', action: 'Il revêt l’[[amict]], l’[[aube]] et le [[cordon]] en disant les prières du Missel ; il pose l’[[etole|étole]] sur l’épaule gauche, en nouant les extrémités sous le bras droit, et revêt la [[dalmatique]] ; il ne prend pas le [[manipule]].', fiche: false, position: 'sacristie', texte: 'Impone, Domine… — Dealba me… — Praecinge me… — Merear, Domine… — Redde mihi, Domine…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'usage', note: 'Étole du diacre : rubrique ; prières dites par les ministres en s’habillant : usage.' },
            { si: { avec: ['aspersion'] }, signal: 'Avant l’aspersion.', action: 'Il ne prend pas le manipule : il le trouvera à la banquette.', fiche: 'Sans manipule : il est à la banquette', position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Il est habillé.', action: 'Il aide le célébrant à revêtir les ornements, à sa droite (arrangement de l’aube, de l’étole, de la chasuble ou de la chape), puis se couvre de la barrette.', fiche: 'Aide à l’habillement, à sa droite ; barrette', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le cérémoniaire donne le signal.', action: 'Découvert, il fait l’inclination à la croix avec tous, se couvre et prend sa place dans la procession.', fiche: 'Salut de la croix ; barrette', position: 'sacristie', niveau: 'rubrique' }
          ]
        },

        'entree': {
          posture: 'Debout ; tête couverte en marchant, découverte au bas de l’autel.',
          position: 'bas-epitre',
          actions: [
            { si: { sans: ['aspersion'] }, moment: 'depart', signal: 'La procession se met en marche.', action: 'Il marche mains jointes devant le célébrant, derrière le sous-diacre (ou à la droite du célébrant, si l’allée est assez large).', fiche: 'Devant lui, derrière le sous-diacre (ou à sa droite)', position: 'bas-epitre', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, moment: 'depart', signal: 'La procession se met en marche.', action: 'Il marche à la droite du célébrant, soulevant de la main gauche le bord droit de la chape.', fiche: 'À sa droite, chape soulevée', position: 'bas-epitre', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il se place à la droite du célébrant, se découvre, reçoit la barrette du célébrant (baisers d’usage : la barrette, puis la main) et la remet, avec la sienne, au cérémoniaire.', fiche: 'À sa droite : sa barrette, puis la mienne, au cérémoniaire', position: 'bas-epitre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il se place à la droite du célébrant, se découvre, reçoit la barrette du célébrant (sans les baisers d’usage) et la remet, avec la sienne, au cérémoniaire.', fiche: 'À sa droite : sa barrette, puis la mienne, au cérémoniaire', position: 'bas-epitre', niveau: 'rubrique' },
            { moment: 'reverence', signal: 'Le célébrant fait la révérence.', action: 'Il fait la génuflexion *in plano* (même si le célébrant s’incline seulement).', fiche: 'Génuflexion *in plano*', position: 'bas-epitre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'places', signal: 'Révérence faite à l’autel.', action: 'Il va avec le célébrant à la banquette et y attend l’évêque, debout, découvert, à sa droite.', fiche: 'Debout à la banquette, à sa droite', position: 'banquette-droite', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'L’évêque arrive devant la banquette.', action: 'Il s’incline profondément et reçoit sa bénédiction.', fiche: 'Inclination profonde ; bénédiction', position: 'banquette-droite', niveau: 'rubrique' },
            { si: { eveque: true, sans: ['aspersion'] }, signal: 'L’évêque se relève du prie-Dieu.', action: 'Il va avec le célébrant au bas de l’autel, salue l’évêque et se place *in plano* derrière le célébrant.', fiche: 'Avec le célébrant au bas de l’autel ; salut de l’évêque ; *in plano*, derrière lui', position: 'arriere-celebrant-diacre', niveau: 'rubrique' },
            { si: { eveque: true, avec: ['aspersion'] }, signal: 'L’évêque se relève du prie-Dieu et va au trône.', action: 'Il va avec le célébrant au bas de l’autel, fait la génuflexion, salue l’évêque et s’agenouille sur la marche inférieure, à la droite du célébrant, pour l’aspersion.', fiche: 'Génuflexion ; salut de l’évêque ; à genoux à sa droite', position: 'bas-epitre', niveau: 'rubrique' },
            { si: { eveque: false, avec: ['aspersion'] }, moment: 'places', signal: 'Révérence faite.', action: 'Il s’agenouille sur la marche inférieure, à la droite du célébrant, pour l’aspersion.', fiche: 'À genoux sur la marche inférieure, à sa droite', position: 'bas-epitre', niveau: 'rubrique' }
          ]
        },

        'prieres-bas': {
          posture: {
            sansEveque: 'Debout au bas des marches, à la droite du célébrant, mains jointes.',
            avecEveque: 'Debout *in plano*, derrière le célébrant, pendant les prières dites par l’évêque ; profondément incliné pour le Confiteor.'
          },
          position: { sansEveque: 'bas-epitre', avecEveque: 'arriere-celebrant-diacre' },
          actions: [
            { si: { eveque: false }, moment: 'debut', signal: 'Le célébrant commence *In nomine Patris*.', action: 'Il se signe avec lui et répond avec le sous-diacre, à voix haute.', fiche: 'Signe de croix ; réponses', position: 'bas-epitre', niveau: 'rubrique' },
            { si: { eveque: false }, signal: 'Le célébrant a dit son Confiteor.', action: 'Incliné, tourné un peu vers lui, il dit avec le sous-diacre *Misereatur tui* ; puis, profondément incliné, le Confiteor, en se tournant vers le célébrant à *tibi, pater* et *te, pater*, et en se frappant la poitrine trois fois.', fiche: '**Misereatur tui**, incliné ; **Confiteor**, profondément incliné, vers lui à **tibi, pater** et **te, pater**', position: 'bas-epitre', voix: 'haute', niveau: 'rubrique' },
            { si: { eveque: false }, signal: '*Indulgentiam*.', action: 'Il se redresse et se signe ; il s’incline légèrement pendant les versets.', fiche: 'Se redresser, signe de croix ; versets, un peu incliné', position: 'bas-epitre', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'montee', signal: 'Le célébrant dit *Oremus* et monte à l’autel.', action: 'Il monte avec lui, à sa droite, en soulevant légèrement de la main gauche le devant de son aube, et se tient sur le marchepied à sa droite pendant qu’il baise l’autel.', fiche: 'Monter à sa droite, aube soulevée', position: 'marchepied-droite', niveau: 'usage' },
            { si: { eveque: true }, moment: 'debut', signal: 'L’évêque commence *In nomine Patris* ; le célébrant lui répond.', action: 'Derrière le célébrant, il se signe et dit les prières avec le sous-diacre, sans répondre à l’évêque : seul le célébrant lui répond.', fiche: 'Signe de croix ; prières avec le sous-diacre, sans répondre à l’évêque', position: 'arriere-celebrant-diacre', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Le célébrant dit son Confiteor.', action: 'Avec le sous-diacre, il dit le Confiteor, profondément incliné, et le *Misereatur*, l’un pour l’autre ; il se redresse et se signe à *Indulgentiam*.', fiche: '**Confiteor** et **Misereatur**, avec le sous-diacre, profondément inclinés', position: 'arriere-celebrant-diacre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'montee', signal: '*Indulgentiam* achevé ; le célébrant recule entre le diacre et le sous-diacre.', action: 'Légèrement incliné, il dit avec lui les versets.', fiche: false, position: 'arriere-celebrant-diacre', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'L’évêque bénit le célébrant et ses ministres.', action: 'Il s’incline profondément et reçoit la bénédiction.', fiche: 'Inclination profonde', position: 'arriere-celebrant-diacre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'montee', signal: 'L’évêque se dirige vers le trône ; le célébrant monte à l’autel.', action: 'Il monte avec lui, à sa droite, et se tient sur le marchepied pendant qu’il baise l’autel.', fiche: 'Monter à sa droite', position: 'marchepied-droite', niveau: 'usage' }
          ]
        },

        'introit-kyrie': {
          posture: 'Debout sur le marchepied à la droite du célébrant pour l’encensement ; puis en ligne derrière lui ; assis à la banquette si l’on s’y rend.',
          position: 'marchepied-droite',
          actions: [
            { si: { eveque: false }, moment: 'imposition', signal: 'Le célébrant a baisé l’autel ; le thuriféraire s’approche.', action: 'Il reçoit la navette (ou la cuiller), présente la cuiller au célébrant en la baisant puis en baisant sa main, et dit *Benedicite, pater reverende* ; il reprend la cuiller après l’imposition (la main, puis la cuiller).', fiche: 'Cuiller : **Benedicite, pater reverende**', position: 'marchepied-droite', texte: 'Benedicite, pater reverende.', voix: 'basse', livre: 'Missel, Ritus servandus (encensement)', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'encensement-autel', signal: 'Encens bénit.', action: 'Il prend l’encensoir des mains du thuriféraire et le présente au célébrant : il baise le haut des chaînes, les met dans la main gauche du célébrant, puis baise sa main droite en y mettant le bas des chaînes.', fiche: 'Encensoir remis : haut des chaînes dans sa main gauche, bas dans la droite', position: 'marchepied-droite', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'imposition', signal: 'Le célébrant a baisé l’autel ; le thuriféraire revient du trône, où l’évêque a béni l’encens.', action: 'Il prend l’encensoir des mains du thuriféraire et le présente au célébrant, le haut des chaînes dans sa main gauche, le bas dans sa main droite, sans les baisers d’usage.', fiche: 'Encensoir remis, sans baisers', position: 'marchepied-droite', niveau: 'rubrique', note: 'Baisers de politesse (chaînes, main) omis.' },
            { moment: 'encensement-autel', signal: 'Le célébrant encense la croix et l’autel.', action: 'Il l’accompagne à sa droite, soulevant de la main gauche le bord de la chasuble ; il fait la génuflexion avec le sous-diacre chaque fois que le célébrant fait la révérence au milieu.', fiche: 'À sa droite, chasuble soulevée ; génuflexion à chaque passage au milieu', position: 'marchepied-droite', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'encensement-celebrant', signal: 'Au coin de l’Épître, le célébrant lui rend l’encensoir.', action: 'Il le reçoit (la main, puis le haut des chaînes), descend *in plano* du côté de l’Épître, le sous-diacre à sa gauche, et encense le célébrant de trois coups doubles, en s’inclinant avec le sous-diacre avant et après ; il rend l’encensoir au thuriféraire.', fiche: '*In plano*, côté Épître : l’encenser, trois coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'encensement-celebrant', signal: 'Au coin de l’Épître, le célébrant lui rend l’encensoir.', action: 'Il le reçoit sans les baisers d’usage, descend *in plano* du côté de l’Épître, le sous-diacre à sa gauche, et encense le célébrant de deux coups doubles, en s’inclinant avec le sous-diacre avant et après ; il rend l’encensoir au thuriféraire.', fiche: '*In plano*, côté Épître : l’encenser, deux coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { moment: 'introit', signal: 'Encensement achevé.', action: 'Il monte sur la marche sous le marchepied, derrière le célébrant, se signe avec lui au début de l’introït et dit avec le sous-diacre les réponses du Kyrie en alternance avec lui.', fiche: 'Derrière lui, sur la marche : introït, signe de croix ; **Kyrie**', position: 'derriere-epitre-marche', voix: 'haute', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'assis', signal: 'Le célébrant va s’asseoir pendant le Kyrie chanté.', action: 'Il le suit à la banquette par le chemin le plus court, reçoit du cérémoniaire la barrette du célébrant et la lui remet (la barrette, puis la main) ; il s’assied à sa droite quand il est assis, puis se couvre avec lui.', fiche: 'Le suivre, par le plus court ; barrette remise ; s’asseoir après lui, à sa droite', position: 'banquette-droite', niveau: 'usage' },
            { si: { eveque: true }, moment: 'assis', signal: 'Le célébrant va s’asseoir pendant le Kyrie chanté.', action: 'Il le suit à la banquette par le chemin le plus court, reçoit du cérémoniaire la barrette du célébrant et la lui remet (sans les baisers d’usage) ; il s’assied à sa droite quand il est assis, puis se couvre avec lui.', fiche: 'Le suivre, par le plus court ; barrette remise ; s’asseoir après lui, à sa droite', position: 'banquette-droite', niveau: 'usage' },
            { si: { eveque: false }, moment: 'retour', signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il se découvre, reçoit la barrette du célébrant (la main, puis la barrette), se lève avec lui et retourne à l’autel par le chemin le plus long ; il fait la génuflexion au bas des marches et se place derrière le célébrant, sur la marche.', fiche: 'Barrette ôtée ; retour par le plus long ; génuflexion ; derrière lui', position: 'derriere-milieu-marche', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'retour', signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il se découvre, reçoit la barrette du célébrant (sans les baisers d’usage), se lève avec lui et retourne à l’autel par le chemin le plus long ; il fait la génuflexion au bas des marches et se place derrière le célébrant, sur la marche.', fiche: 'Barrette ôtée ; retour par le plus long ; génuflexion ; derrière lui', position: 'derriere-milieu-marche', niveau: 'rubrique' }
          ]
        },

        'gloria': {
          posture: 'Debout derrière le célébrant pour l’intonation, puis à sa droite ; assis, tête couverte, à la banquette pendant le chant.',
          position: 'derriere-milieu-marche',
          actions: [
            { moment: 'montee', signal: 'Le célébrant entonne *Gloria in excelsis Deo*.', action: 'Il incline la tête à *Deo* ; puis il monte à la droite du célébrant (sans génuflexion) et poursuit le Gloria avec lui, à voix basse, en inclinant la tête aux mêmes endroits et en se signant à la fin.', fiche: 'Inclination de tête ; monter à sa droite ; suite à voix basse', position: 'marchepied-droite', texte: 'Et in terra pax hominibus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Gloria achevé ; le célébrant fait la révérence à la croix.', action: 'Il fait la génuflexion sur le marchepied et accompagne le célébrant à la banquette par le chemin le plus court ; il lui remet la barrette et s’assied à sa droite, puis se couvre.', fiche: 'Génuflexion ; barrette remise ; s’asseoir à sa droite', position: 'banquette-droite', niveau: 'rubrique' },
            { moment: 'inclinations', signal: 'Le chœur chante les mots qui demandent une inclination.', action: 'Il se découvre et incline la tête avec le célébrant.', fiche: 'Barrette ôtée, inclination de tête', position: 'banquette-droite', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Le chœur chante *Cum Sancto Spiritu*.', action: 'Il se découvre, reçoit la barrette du célébrant, se lève et retourne à l’autel avec lui par le chemin le plus long ; il fait la génuflexion au bas des marches et se place derrière le célébrant, sur la marche.', fiche: 'Barrette ôtée ; retour par le plus long ; génuflexion ; derrière lui', position: 'derriere-milieu-marche', niveau: 'rubrique' }
          ]
        },

        'collecte': {
          posture: 'Debout en ligne derrière le célébrant, sur la marche sous le marchepied.',
          position: 'derriere-epitre-marche',
          actions: [
            { moment: 'dominus-vobiscum', signal: 'Le célébrant chante *Dominus vobiscum* au milieu.', action: 'Il reste derrière lui sans répondre, puis le suit au coin de l’Épître, en restant sur la marche, derrière lui.', fiche: false, position: 'derriere-milieu-marche', niveau: 'rubrique', parcours: [{ moment: 'oraisons', position: 'derriere-epitre-marche' }] },
            { moment: 'oraisons', signal: '*Oremus*.', action: 'Il incline la tête vers la croix avec le célébrant, et la réincline au nom de Jésus s’il revient dans l’oraison.', fiche: false, position: 'derriere-epitre-marche', niveau: 'rubrique' }
          ]
        },

        'epitre': {
          posture: 'Assis à la banquette, à la droite du célébrant, tête couverte, pendant l’épître.',
          position: 'banquette-droite',
          actions: [
            { si: { eveque: false }, moment: 'epitre', signal: 'La dernière oraison achevée, le sous-diacre commence l’épître.', action: 'Il accompagne le célébrant à la banquette par le chemin le plus court, lui remet la barrette (la barrette, puis la main), s’assied à sa droite et se couvre avec lui.', fiche: 'Suivre le célébrant, par le plus court ; barrette remise ; s’asseoir', position: 'banquette-droite', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'epitre', signal: 'La dernière oraison achevée, le sous-diacre commence l’épître.', action: 'Il accompagne le célébrant à la banquette par le chemin le plus court, lui remet la barrette (sans les baisers d’usage), s’assied à sa droite et se couvre avec lui.', fiche: 'Suivre le célébrant, par le plus court ; barrette remise ; s’asseoir', position: 'banquette-droite', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'fin-epitre', signal: 'Le sous-diacre achève l’épître ; le célébrant se lève pour retourner à l’autel.', action: 'Il se découvre, reçoit la barrette du célébrant (la main, puis la barrette), se lève, va à la crédence et y reçoit du cérémoniaire l’[[evangeliaire|évangéliaire]] fermé.', fiche: 'Barrette ôtée ; évangéliaire, à la crédence', position: 'credence', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'fin-epitre', signal: 'Le sous-diacre achève l’épître ; le célébrant se lève pour retourner à l’autel.', action: 'Il se découvre, reçoit la barrette du célébrant (sans les baisers d’usage), se lève, va à la crédence et y reçoit du cérémoniaire l’[[evangeliaire|évangéliaire]] fermé.', fiche: 'Barrette ôtée ; évangéliaire, à la crédence', position: 'credence', niveau: 'rubrique' }
          ]
        },

        'evangile': {
          posture: {
            sansEveque: 'Debout ; à genoux sur le bord du marchepied pour *Munda cor meum* et la bénédiction ; debout au lieu de l’évangile, tourné vers le nord liturgique.',
            avecEveque: 'Debout ; à genoux sur les degrés du trône pour baiser la main de l’évêque ; à genoux sur le degré inférieur, au milieu, pour *Munda cor meum* ; à genoux devant le trône pour la bénédiction de l’évêque ; debout au lieu de l’évangile, tourné vers le nord liturgique.'
          },
          position: 'lieu-evangile',
          actions: [
            { moment: 'livre', signal: 'Il tient l’évangéliaire fermé.', action: 'Il le porte des deux mains, droit devant lui, à hauteur des yeux ; il salue le chœur s’il y a du clergé, fait la génuflexion *in plano* au milieu, monte et pose le livre fermé au milieu de l’autel.', fiche: 'Évangéliaire à hauteur des yeux ; génuflexion *in plano* ; posé fermé au milieu de l’autel', position: 'milieu-marchepied', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'imposition', signal: 'Le célébrant vient au milieu ; le thuriféraire s’approche.', action: 'Il présente la cuiller au célébrant (baisers d’usage) en disant *Benedicite, pater reverende*.', fiche: 'Cuiller : **Benedicite, pater reverende**', position: 'marchepied-droite', texte: 'Benedicite, pater reverende.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Livre posé sur l’autel, vers la fin du graduel.', action: 'Il descend *in plano* au milieu, fait la génuflexion et se rend au trône, suivi du thuriféraire ; il salue l’évêque d’une inclination profonde, monte les degrés du trône et, à genoux, baise la main de l’évêque ; il reste à côté pendant que le prêtre assistant présente la navette et que l’évêque bénit l’encens. Il ne présente pas la cuiller.', fiche: 'Génuflexion au milieu ; au trône : salut, main de l’évêque baisée à genoux ; rester pendant l’encens', position: 'devant-trone', niveau: 'rubrique', note: 'Chanoine : incliné au lieu d’à genoux.' },
            { si: { eveque: false }, moment: 'munda-cor', signal: 'Encens bénit.', action: 'Il s’agenouille sur le bord du marchepied, au milieu, incliné, mains jointes, et dit *Munda cor meum*.', fiche: '**Munda cor meum**, à genoux au bord du marchepied', position: 'milieu-marchepied', texte: 'Munda cor meum ac labia mea, omnipotens Deus…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'munda-cor', signal: 'Encens bénit.', action: 'Il salue l’évêque d’une inclination profonde, revient au milieu de l’autel (génuflexion *in plano*) et s’agenouille sur le degré inférieur, au milieu, incliné, mains jointes, pour dire *Munda cor meum*.', fiche: 'Salut de l’évêque ; génuflexion au milieu ; **Munda cor meum**, à genoux au bas des marches', position: 'bas-milieu', texte: 'Munda cor meum ac labia mea, omnipotens Deus…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'benediction', signal: '*Munda cor meum* dit.', action: 'Il se lève, prend le livre sur l’autel, s’agenouille devant le célébrant tourné vers lui et dit *Jube, domne, benedicere* ; il baise la main du célébrant posée sur le livre.', fiche: 'Livre pris ; à genoux devant lui : **Jube, domne, benedicere** ; baiser de sa main', position: 'milieu-marchepied', texte: 'Jube, domne, benedicere.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'procession', signal: 'Il a reçu la bénédiction (*Dominus sit in corde tuo*).', action: 'Il se lève, s’incline vers le célébrant et descend *in plano* au milieu, le sous-diacre à sa gauche ; il fait la génuflexion avec tous et se rend au lieu de l’évangile derrière le sous-diacre.', fiche: 'Au milieu, sous-diacre à gauche ; génuflexion ; au lieu de l’évangile', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'benediction', signal: '*Munda cor meum* dit.', action: 'Il se lève, monte prendre le livre sur l’autel, s’incline vers le célébrant sans s’agenouiller et redescend *in plano* au milieu, le sous-diacre à sa gauche ; il fait la génuflexion avec tous et se rend au trône avec les servants ; il salue l’évêque d’une inclination profonde, s’agenouille devant lui et dit *Jube, domne, benedicere* ; il baise la main de l’évêque et reçoit sa bénédiction.', fiche: 'Livre pris ; génuflexion avec tous ; au trône, à genoux : **Jube, domne, benedicere** ; baiser de la main', position: 'devant-trone', texte: 'Jube, domne, benedicere.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Ordre du cortège : thuriféraire, acolytes, sous-diacre, diacre ; tous à genoux pendant la bénédiction.' },
            { si: { eveque: true }, moment: 'procession', signal: 'Il a reçu la bénédiction (*Dominus sit in corde tuo*).', action: 'Il se lève, salue l’évêque d’une inclination profonde et se rend au lieu de l’évangile derrière le sous-diacre.', fiche: 'Salut de l’évêque ; au lieu de l’évangile', position: 'lieu-evangile', niveau: 'rubrique' },
            { moment: 'annonce', signal: 'Le sous-diacre tient le livre ouvert devant lui, entre les acolytes.', action: 'Mains jointes, il chante *Dominus vobiscum* ; puis, à *Sequentia sancti Evangelii secundum N.*, il trace du pouce droit une croix sur le début du texte, puis sur son front, ses lèvres et sa poitrine.', fiche: '**Dominus vobiscum**, mains jointes ; **Sequentia**, signe de croix sur le livre, puis front, bouche, poitrine', position: 'lieu-evangile', texte: 'Dominus vobiscum. — Sequentia sancti Evangelii secundum N.', voix: 'chante', livre: 'Évangéliaire', niveau: 'rubrique' },
            { moment: 'encensement-livre', signal: 'Le chœur a répondu *Gloria tibi, Domine* ; le cérémoniaire lui présente l’encensoir, qu’il a reçu du thuriféraire.', action: 'Il encense le livre de trois coups doubles (au milieu, à sa gauche, à sa droite), en s’inclinant avant et après, et rend l’encensoir.', fiche: 'Livre encensé : trois coups doubles, milieu, gauche, droite', position: 'lieu-evangile', niveau: 'rubrique' },
            { moment: 'chant', signal: 'Encensement du livre achevé.', action: 'Mains jointes, il chante l’évangile ; il incline la tête vers le livre au saint Nom et fait la génuflexion vers le livre aux mots qui le demandent.', fiche: false, position: 'lieu-evangile', texte: 'Évangile du jour', voix: 'chante', livre: 'Évangéliaire', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'baiser-livre', signal: 'Évangile achevé ; le sous-diacre porte le livre au célébrant.', action: 'Il reçoit l’encensoir du thuriféraire, va *in plano* du côté de l’Épître et, après que le célébrant a baisé le livre, l’encense de trois coups doubles, en s’inclinant avant et après.', fiche: '*In plano*, côté Épître : l’encenser, trois coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'retour', signal: 'Célébrant encensé.', action: 'Il rend l’encensoir et se place derrière le célébrant, sur la marche ; s’il y a sermon, il accompagne le célébrant à la banquette et s’y assied à sa droite.', fiche: 'Encensoir rendu ; derrière lui', position: 'derriere-epitre-marche', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'baiser-livre', signal: 'Évangile achevé ; le sous-diacre porte le livre à l’évêque.', action: 'Il reçoit l’encensoir du thuriféraire, va *in plano* du côté de l’Épître et encense le célébrant de deux coups doubles, en s’inclinant avant et après. Il n’encense pas l’évêque, qui en cappa n’est encensé qu’à l’offertoire.', fiche: '*In plano*, côté Épître : l’encenser, deux coups doubles ; l’évêque n’est pas encensé', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'retour', signal: 'Célébrant encensé.', action: 'Il rend l’encensoir et se place derrière le célébrant, sur la marche ; s’il y a sermon, il accompagne le célébrant à la banquette en saluant l’évêque.', fiche: 'Encensoir rendu ; derrière lui', position: 'derriere-epitre-marche', niveau: 'rubrique' }
          ]
        },

        'credo': {
          posture: 'Debout derrière le célébrant pour l’intonation, puis à sa droite ; assis, tête couverte, à la banquette pendant le chant.',
          position: 'derriere-milieu-marche',
          actions: [
            { moment: 'montee', signal: 'Le célébrant entonne *Credo in unum Deum*.', action: 'Il incline la tête à *Deum*, monte à sa droite et poursuit le Credo avec lui à voix basse ; il fait la génuflexion avec lui de *Et incarnatus est* à *homo factus est* et se signe à la fin.', fiche: 'Inclination de tête ; monter à sa droite ; génuflexion à **Et incarnatus est**', position: 'marchepied-droite', texte: 'Patrem omnipotentem…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Credo achevé.', action: 'Il fait la génuflexion et accompagne le célébrant à la banquette ; il s’assied à sa droite et se couvre.', fiche: 'Génuflexion ; s’asseoir à sa droite', position: 'banquette-droite', niveau: 'rubrique' },
            { moment: 'incarnatus', signal: 'Le chœur chante *Et incarnatus est*.', action: 'Il se découvre et s’incline profondément avec le célébrant.', fiche: 'Barrette ôtée, profondément incliné', position: 'banquette-droite', niveau: 'rubrique' },
            { moment: 'corporal', signal: 'Le chœur a chanté *Et homo factus est*.', action: 'Il se lève, laisse sa barrette sur le siège, s’incline vers le célébrant et va à la crédence ; il prend la [[bourse]] des deux mains, la porte à hauteur des yeux, fait la génuflexion *in plano* au milieu, monte, étend le [[corporal]] au milieu de l’autel et pose la bourse contre le gradin, du côté de l’Évangile.', fiche: 'Salut ; bourse, à la crédence ; génuflexion au milieu ; corporal étendu, bourse côté Évangile', position: 'milieu-marchepied', niveau: 'rubrique' },
            { moment: 'retour-corporal', signal: 'Corporal étendu.', action: 'Il fait la génuflexion sur le marchepied, revient à la banquette par le chemin le plus court, s’incline vers le célébrant, s’assied et se couvre.', fiche: 'Génuflexion ; retour par le plus court ; s’asseoir', position: 'banquette-droite', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Le chœur chante *Et vitam venturi saeculi*.', action: 'Il se découvre, reçoit la barrette du célébrant, se lève et retourne à l’autel avec lui par le chemin le plus long ; il se place derrière le célébrant, sur la marche.', fiche: 'Barrette ôtée ; retour par le plus long, derrière lui', position: 'derriere-milieu-marche', niveau: 'rubrique' }
          ]
        },

        'offertoire': {
          posture: 'Debout à la droite du célébrant, sur le marchepied.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'oremus', signal: 'Le célébrant chante *Oremus*.', action: 'Il monte à la droite du célébrant.', fiche: 'Monter à sa droite', position: 'marchepied-droite', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'calice', signal: 'Le sous-diacre apporte le calice, voilé, sous le voile huméral.', note: 'Sans Credo, le calice arrive avec la bourse : le diacre étend d’abord le corporal au milieu de l’autel.', action: 'Il ôte le voile du calice et le remet au second acolyte ; il présente au célébrant la patène avec l’hostie, en baisant la patène puis la main du célébrant.', fiche: 'Calice dévoilé ; patène présentée', position: 'marchepied-droite', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'calice', signal: 'Le sous-diacre apporte le calice, voilé, sous le voile huméral.', note: 'Sans Credo, le calice arrive avec la bourse : le diacre étend d’abord le corporal au milieu de l’autel.', action: 'Il ôte le voile du calice et le remet au second acolyte ; il présente au célébrant la patène avec l’hostie, en baisant la patène, sans baiser la main du célébrant.', fiche: 'Calice dévoilé ; patène présentée', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'hostie', signal: 'Le célébrant offre l’hostie.', action: 'Il essuie le calice avec le purificatoire, reçoit du sous-diacre la burette de vin et verse le vin dans le calice ; le sous-diacre verse l’eau.', fiche: 'Calice essuyé ; vin', position: 'marchepied-droite', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'offrande-calice', signal: 'L’eau est versée.', action: 'Il présente le calice au célébrant (le pied du calice, puis la main), soutient de la main droite le pied du calice ou le bras du célébrant, et dit avec lui *Offerimus tibi, Domine*, les yeux levés vers la croix ; puis il couvre le calice de la pale.', fiche: 'Calice présenté : **Offerimus tibi, Domine**, avec lui ; pale', position: 'marchepied-droite', texte: 'Offerimus tibi, Domine, calicem salutaris…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'offrande-calice', signal: 'L’eau est versée.', action: 'Il présente le calice au célébrant (en baisant le pied du calice, non la main), soutient de la main droite le pied du calice ou le bras du célébrant, et dit avec lui *Offerimus tibi, Domine*, les yeux levés vers la croix ; puis il couvre le calice de la pale.', fiche: 'Calice présenté : **Offerimus tibi, Domine**, avec lui ; pale', position: 'marchepied-droite', texte: 'Offerimus tibi, Domine, calicem salutaris…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'patene', signal: 'Calice couvert.', action: 'Il met la patène dans la main droite du sous-diacre et la couvre de l’extrémité du voile huméral.', fiche: 'Patène dans la main droite du sous-diacre, couverte du voile', position: 'marchepied-droite', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'imposition', signal: 'Le thuriféraire s’approche.', action: 'Il présente la cuiller au célébrant (*Benedicite, pater reverende*), puis l’encensoir (baisers d’usage) ; pendant l’encensement des oblats, de la croix et de l’autel, il soulève la chasuble à la droite du célébrant et fait la génuflexion avec lui au milieu.', fiche: 'Cuiller, puis encensoir ; à sa droite, chasuble soulevée (génuflexion au milieu)', position: 'marchepied-droite', texte: 'Benedicite, pater reverende.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Le thuriféraire revient du trône, où l’évêque a béni l’encens.', action: 'Il prend l’encensoir et le présente au célébrant sans les baisers d’usage ; pendant l’encensement des oblats, de la croix et de l’autel, il soulève la chasuble à sa droite et fait la génuflexion avec lui au milieu.', fiche: 'Encensoir remis ; à sa droite, chasuble soulevée (génuflexion au milieu)', position: 'marchepied-droite', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'encensement-celebrant', signal: 'Au coin de l’Épître, le célébrant lui rend l’encensoir.', action: 'Il descend *in plano* du côté de l’Épître et encense le célébrant de trois coups doubles, en s’inclinant avant et après.', fiche: '*In plano*, côté Épître : l’encenser, trois coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'encensement-diacre', signal: 'Célébrant encensé.', action: 'Il rend l’encensoir au thuriféraire, monte sur la marche derrière le célébrant, se tourne vers le thuriféraire et reçoit deux coups doubles, en s’inclinant avant et après.', fiche: 'Encensoir rendu ; derrière lui ; encensé : deux coups doubles', position: 'derriere-epitre-marche', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'encensement-celebrant', signal: 'Au coin de l’Épître, le célébrant lui rend l’encensoir.', action: 'Il descend *in plano* du côté de l’Épître et encense le célébrant de deux coups doubles, en s’inclinant avant et après.', fiche: '*In plano*, côté Épître : l’encenser, deux coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'encensement-diacre', signal: 'Célébrant encensé.', action: 'Accompagné du thuriféraire, il porte l’encensoir au trône (génuflexion au milieu en passant), fait la génuflexion devant l’évêque et remet l’encensoir au prêtre assistant, qui l’y attend.', fiche: 'Encensoir au trône (génuflexion au milieu, puis génuflexion à l’évêque), au prêtre assistant', position: 'devant-trone', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'encensement-celebrant', signal: 'Le prêtre assistant a encensé l’évêque et lui rend l’encensoir.', action: 'Il encense le prêtre assistant, revenu à sa place, puis le premier et le second diacre assistant, de deux coups doubles chacun, en saluant avant et après.', fiche: 'Encenser le prêtre assistant, puis les diacres assistants : deux coups doubles chacun', position: 'devant-trone', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Assistants du trône encensés.', action: 'Il fait la génuflexion à l’évêque en passant devant lui et, s’il y a du clergé au chœur, l’encense, le thuriféraire à sa gauche, en saluant avant et après ; puis il revient à l’autel, fait la génuflexion au milieu, rend l’encensoir au thuriféraire, monte sur la marche derrière le célébrant, se tourne vers le thuriféraire et reçoit deux coups doubles, en s’inclinant avant et après.', fiche: 'Génuflexion à l’évêque ; chœur encensé ; génuflexion à l’autel ; encensoir rendu ; encensé : deux coups doubles', position: 'derriere-epitre-marche', niveau: 'rubrique' }
          ]
        },

        'lavabo': {
          posture: 'Debout derrière le célébrant, sur la marche sous le marchepied.',
          position: 'derriere-epitre-marche',
          actions: [
            { moment: 'lavabo', signal: 'Le célébrant se lave les doigts au coin de l’Épître.', action: 'Il reste derrière lui, tourné vers l’autel, et incline la tête vers la croix au *Gloria Patri*.', fiche: false, position: 'derriere-epitre-marche', niveau: 'rubrique' },
            { moment: 'retour-milieu', signal: 'Le célébrant revient au milieu.', action: 'Il le suit et se place derrière lui, sur la marche ; à *Orate, fratres*, il répond *Suscipiat* avec le sous-diacre.', fiche: 'Derrière lui ; **Suscipiat**, à *Orate, fratres*', position: 'derriere-milieu-marche', texte: 'Suscipiat Dominus sacrificium…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'preface-sanctus': {
          posture: 'Debout derrière le célébrant ; à sa droite pour le Sanctus.',
          position: 'derriere-milieu-marche',
          actions: [
            { moment: 'preface', signal: 'Le célébrant chante la préface.', action: 'Il reste derrière lui ; il incline la tête à *Gratias agamus Domino Deo nostro*.', fiche: false, position: 'derriere-milieu-marche', niveau: 'rubrique' },
            { moment: 'sanctus', signal: 'Fin de la préface.', action: 'Il monte à la droite du célébrant, dit avec lui le Sanctus, incliné, et se signe au *Benedictus*.', fiche: 'À sa droite : **Sanctus**, incliné ; signe de croix à **Benedictus**', position: 'marchepied-droite', texte: 'Sanctus, Sanctus, Sanctus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'fin-sanctus', signal: 'Sanctus achevé.', action: 'Il fait la génuflexion, passe derrière le célébrant à sa gauche, refait la génuflexion et se tient au missel.', fiche: 'Au missel, à sa gauche (génuflexion avant et après)', position: 'marchepied-gauche', niveau: 'rubrique' }
          ]
        },

        'canon-avant': {
          posture: 'Debout à la gauche du célébrant, au missel ; puis à genoux à sa droite.',
          position: 'marchepied-gauche',
          actions: [
            { moment: 'te-igitur', signal: 'Le célébrant commence le Canon.', action: 'Il tourne les pages et montre le texte ; il se recule un peu pendant le *Memento* des vivants.', fiche: 'Pages ; se reculer au *Memento*', position: 'marchepied-gauche', niveau: 'rubrique' },
            { moment: 'quam-oblationem', signal: '*Quam oblationem*.', action: 'Il fait la génuflexion, passe à la droite du célébrant, refait la génuflexion et s’agenouille sur le bord du marchepied.', fiche: 'À sa droite (génuflexion avant et après) ; à genoux au bord du marchepied', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },

        'consecration': {
          posture: 'À genoux sur le bord du marchepied, à la droite du célébrant.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'elevation-hostie', signal: 'Le célébrant élève l’hostie.', action: 'Il soulève de la main gauche l’extrémité de la chasuble et s’incline avant et après l’élévation.', fiche: 'Chasuble soulevée ; inclination avant et après', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'calice', signal: 'L’hostie reposée, le célébrant fait la génuflexion.', action: 'Il se lève, découvre le calice (ôte la pale), fait la génuflexion avec le célébrant et se remet à genoux.', fiche: 'Calice découvert ; génuflexion ; à genoux', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'elevation-calice', signal: 'Le célébrant élève le calice.', action: 'Il soulève l’extrémité de la chasuble ; quand le calice est reposé, il se lève, le couvre de la pale et fait la génuflexion avec le célébrant.', fiche: 'Chasuble soulevée ; puis pale, génuflexion', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Calice couvert.', action: 'Il passe à la gauche du célébrant, au missel, en faisant la génuflexion avant de quitter sa place et en arrivant.', fiche: 'Au missel, à sa gauche (génuflexion avant et après)', position: 'marchepied-gauche', niveau: 'rubrique' }
          ]
        },

        'canon-fin': {
          posture: 'Debout à la gauche du célébrant, au missel ; puis à sa droite.',
          position: 'marchepied-gauche',
          actions: [
            { moment: 'unde', signal: 'Le célébrant poursuit le Canon.', action: 'Il tourne les pages ; il se recule un peu pendant le *Memento* des morts.', fiche: false, position: 'marchepied-gauche', niveau: 'rubrique' },
            { moment: 'per-quem', signal: '*Per quem haec omnia*.', action: 'Il fait la génuflexion, passe à la droite du célébrant, refait la génuflexion ; à *praestas nobis*, il découvre le calice et fait la génuflexion avec le célébrant.', fiche: 'À sa droite (génuflexion avant et après) ; calice découvert à *praestas nobis* ; génuflexion', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Petite élévation achevée, calice reposé.', action: 'Il couvre le calice de la pale et fait la génuflexion avec le célébrant.', fiche: 'Pale ; génuflexion', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },

        'pater-agnus': {
          posture: 'Debout derrière le célébrant pendant le Pater ; à sa droite ensuite.',
          position: 'derriere-milieu-marche',
          actions: [
            { moment: 'pater', signal: '*Oremus. Praeceptis salutaribus*.', action: 'Il fait la génuflexion et descend sur la marche derrière le célébrant, où il refait la génuflexion.', fiche: 'Derrière lui (génuflexion avant et après)', position: 'derriere-milieu-marche', niveau: 'rubrique' },
            { moment: 'dimitte', signal: 'Le célébrant chante *Et dimitte nobis debita nostra*.', action: 'Il fait la génuflexion, monte à la droite du célébrant avec le sous-diacre, reçoit de lui la patène, l’essuie avec le purificatoire et, à la fin du Pater, la présente au célébrant (la patène, puis la main).', fiche: 'Génuflexion ; à sa droite ; patène essuyée, présentée à la fin du Pater', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'libera', signal: 'Le célébrant va faire la fraction.', action: 'Il découvre le calice et fait la génuflexion avec le célébrant ; après la commixtion, il le couvre et refait la génuflexion avec lui.', fiche: 'Calice découvert, génuflexion ; après la commixtion, pale, génuflexion', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'agnus', signal: 'Le célébrant commence l’Agnus Dei.', action: 'Incliné, il le dit avec lui et le sous-diacre, en se frappant la poitrine aux mêmes endroits.', fiche: '**Agnus Dei**, incliné, en se frappant la poitrine', position: 'marchepied-droite', texte: 'Agnus Dei, qui tollis peccata mundi…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'oraisons', signal: 'Le célébrant baise l’autel après la première oraison.', action: 'Il baise l’autel en même temps, hors du corporal, puis reçoit la paix : *Pax tecum* — il répond *Et cum spiritu tuo*, mains sous les coudes du célébrant ; il s’incline vers lui, mains jointes.', fiche: 'Baiser de l’autel avec lui ; paix reçue : **Et cum spiritu tuo**', position: 'marchepied-droite', texte: 'Et cum spiritu tuo.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Le prêtre assistant monte à la droite du célébrant pour recevoir la paix.', action: 'Il se retire un peu pour lui laisser la place et ne baise pas l’autel ; quand le prêtre assistant est descendu, il reprend sa place à la droite du célébrant. Il ne reçoit pas la paix du célébrant.', fiche: 'Lui laisser la place ; ni baiser de l’autel, ni paix ; reprendre la droite', position: 'marchepied-droite', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Le sous-diacre, revenu du chœur, monte lui donner la paix.', action: 'Il la reçoit (*Pax tecum* — *Et cum spiritu tuo*) et s’incline vers lui.', fiche: 'Paix reçue : **Et cum spiritu tuo**', position: 'marchepied-droite', texte: 'Et cum spiritu tuo.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'paix-sous-diacre', signal: 'Paix reçue.', action: 'Il fait la génuflexion, descend vers le sous-diacre et lui donne la paix (*Pax tecum*) ; il revient à la droite du célébrant et fait la génuflexion en arrivant.', fiche: 'Paix au sous-diacre : **Pax tecum** ; retour à sa droite (génuflexion avant et après)', position: 'marchepied-droite', texte: 'Pax tecum.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' }
          ]
        },

        'communion-pretre': {
          posture: 'Debout à la droite du célébrant, incliné pendant sa communion.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'communion-hostie', signal: 'Le célébrant communie à l’hostie.', action: 'Il s’incline profondément vers le Saint-Sacrement.', fiche: false, position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'communion-calice', signal: '*Quid retribuam*.', action: 'Il découvre le calice, fait la génuflexion avec le célébrant et s’incline pendant sa communion au précieux Sang.', fiche: 'Incliné ; calice découvert, génuflexion ; incliné', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },

        'communion-fideles': {
          posture: 'Debout à côté du célébrant ; au rail de communion pendant la distribution.',
          position: 'rail-communion',
          actions: [
            { moment: 'tabernacle', signal: 'Le célébrant a communié au précieux Sang et il y a des communiants.', action: 'Il ouvre le tabernacle, en retire le ciboire, le pose sur le corporal, le découvre et fait la génuflexion avec le célébrant.', fiche: 'Tabernacle ouvert ; ciboire découvert ; génuflexion', position: 'milieu-marchepied', niveau: 'rubrique' },
            { moment: 'confiteor', signal: 'Le ciboire est sur le corporal ; le célébrant attend, tourné vers l’autel.', action: 'Il chante (ou dit) le Confiteor, profondément incliné, du côté de l’Épître, tourné vers l’autel.', fiche: '**Confiteor**, profondément incliné, côté Épître', position: 'marchepied-droite', texte: 'Confiteor Deo omnipotenti…', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'usage', note: 'Supprimé en 1960, maintenu en usage courant.' },
            { moment: 'communion', signal: '*Domine, non sum dignus* dit par le célébrant.', action: 'Il accompagne le célébrant au rail de communion, à sa droite, et tient la patène sous le menton de chaque communiant.', fiche: 'À sa droite, patène sous le menton des communiants', position: 'rail-communion', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Communion distribuée, revenus à l’autel.', action: 'Il fait la génuflexion avec le célébrant quand celui-ci a posé le ciboire sur le corporal ; puis il remet le ciboire au tabernacle, fait la génuflexion avec le célébrant et ferme le tabernacle.', fiche: 'Génuflexion ; ciboire au tabernacle, génuflexion', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'ablutions': {
          posture: 'Debout ; à la gauche du célébrant, puis au coin de l’Épître.',
          position: 'marchepied-gauche',
          actions: [
            { moment: 'purification', signal: 'Le célébrant a communié (et, s’il y a lieu, le tabernacle est refermé).', action: 'Il passe à la gauche du célébrant, le sous-diacre passant à sa droite pour les ablutions (génuflexion au milieu en se croisant).', fiche: 'À sa gauche (génuflexion au milieu)', position: 'marchepied-gauche', niveau: 'rubrique' },
            { moment: 'calice', signal: 'Le célébrant a pris l’ablution ; le sous-diacre vient du côté de l’Évangile pour le calice.', action: 'Il fait la génuflexion au milieu, prend le missel avec son pupitre et le porte au coin de l’Épître ; puis il se place derrière le célébrant, sur la marche.', fiche: 'Missel au coin de l’Épître (génuflexion au milieu) ; derrière lui', position: 'derriere-epitre-marche', niveau: 'rubrique' }
          ]
        },

        'postcommunion': {
          posture: 'Debout derrière le célébrant, sur la marche sous le marchepied.',
          position: 'derriere-epitre-marche',
          actions: [
            { moment: 'postcommunions', signal: 'Le célébrant chante *Dominus vobiscum* au milieu, puis la postcommunion.', action: 'Il suit ses déplacements en restant derrière lui, sur la marche, et incline la tête à *Oremus*.', fiche: false, position: 'derriere-epitre-marche', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Le célébrant revient au milieu après la dernière postcommunion.', action: 'Il se place derrière lui, sur la marche.', fiche: false, position: 'derriere-milieu-marche', niveau: 'rubrique' }
          ]
        },

        'renvoi-benediction': {
          posture: 'Debout derrière le célébrant ; à genoux sur le bord du marchepied pour la bénédiction.',
          position: 'derriere-milieu-marche',
          actions: [
            { moment: 'ite', signal: 'Le célébrant s’est tourné vers le peuple et a chanté *Dominus vobiscum*.', action: 'Il se tourne vers le peuple et chante *Ite, missa est* (au temps de l’Avent et de la Septuagésime, sans Gloria : *Benedicamus Domino*, tourné vers l’autel).', fiche: '**Ite, missa est**, vers le peuple (ou **Benedicamus Domino**, vers l’autel)', position: 'derriere-milieu-marche', texte: 'Ite, missa est.', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'placeat', signal: 'Le célébrant dit *Placeat*.', action: 'Il s’agenouille sur le bord du marchepied, du côté de l’Épître, et reçoit la bénédiction en se signant.', fiche: 'À genoux au bord du marchepied, côté Épître ; signe de croix', position: 'marchepied-droite', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'placeat', signal: 'Le célébrant a dit *Placeat* et s’est retiré vers le côté de l’Épître.', action: 'Il s’agenouille sur le bord du marchepied et reçoit la bénédiction de l’évêque en se signant.', fiche: 'À genoux au bord du marchepied ; signe de croix à la bénédiction de l’évêque', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },

        'dernier-evangile': {
          posture: 'Debout, à la droite du célébrant, au coin de l’Évangile.',
          position: 'coin-evangile-marches',
          actions: [
            { moment: 'initium', signal: 'Bénédiction donnée ; le célébrant va au coin de l’Évangile.', action: 'Il se lève et reste à sa place, sur le marchepied du côté de l’Épître, mains jointes, sans faire les réponses ; il fait la génuflexion avec tous à *Et Verbum caro factum est*.', fiche: 'Côté Épître, sans répondre ; génuflexion à *Et Verbum caro factum est*', position: 'marchepied-droite', niveau: 'rubrique', note: 'Seul le sous-diacre fait les réponses.' }
          ]
        },

        'retour-sacristie': {
          posture: 'Debout ; tête découverte au bas de l’autel, couverte en marchant.',
          position: 'sacristie',
          actions: [
            { si: { eveque: false }, moment: 'reverence', signal: 'Dernier évangile achevé.', action: 'Il va au milieu avec le célébrant et descend à sa droite au bas des marches ; il fait la génuflexion *in plano*, reçoit les barrettes du cérémoniaire, remet la sienne au célébrant (la barrette, puis la main) et se couvre après lui.', fiche: 'À sa droite : génuflexion *in plano* ; sa barrette, puis la mienne', position: 'bas-epitre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Dernier évangile achevé.', action: 'Il va au milieu avec le célébrant et descend à sa droite au bas des marches ; il fait la génuflexion *in plano*, reçoit les barrettes du cérémoniaire, remet la sienne au célébrant (sans les baisers d’usage) et se couvre après lui.', fiche: 'À sa droite : génuflexion *in plano* ; sa barrette, puis la mienne', position: 'bas-epitre', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Révérence faite à l’autel.', action: 'Avec le célébrant, il se tourne vers le trône et salue l’évêque d’une inclination profonde avant de se couvrir.', fiche: 'Inclination profonde à l’évêque, avant la barrette', position: 'bas-epitre', niveau: 'rubrique' },
            { moment: 'depart', signal: 'La procession repart.', action: 'Il marche devant le célébrant comme à l’entrée.', fiche: false, position: 'sacristie', niveau: 'usage' },
            { moment: 'sacristie', signal: 'Arrivés à la sacristie.', action: 'Découvert, il fait l’inclination à la croix, puis s’incline vers le célébrant ; il l’aide à quitter les ornements avant de quitter les siens.', fiche: 'Salut de la croix, puis du célébrant ; aide à ôter les ornements', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       SOUS-DIACRE
       ===================================================================== */
    'sous-diacre': {
      resume: 'Second ministre sacré : il se tient à la gauche du célébrant, ou *in plano* derrière le diacre. Il chante l’épître, transporte le missel, tient le livre pendant l’évangile, apporte le calice sous le voile huméral, verse l’eau à l’offertoire, tient la patène de l’offertoire au Pater, porte la paix au chœur et purifie le calice après les ablutions.',
      vetements: [{ si: { sans: ['aspersion'] }, texte: 'Soutane ; [[amict]], [[aube]], [[cordon]], [[manipule]], [[tunique]] de la couleur du jour, sans étole ; [[barrette]]. [[voile-humeral|Voile huméral]] de l’offertoire au Pater.' }, { si: { avec: ['aspersion'] }, texte: 'Soutane ; [[amict]], [[aube]], [[cordon]], [[tunique]] de la couleur du jour, sans étole ; [[barrette]]. Pas de [[manipule]] avant la messe. [[voile-humeral|Voile huméral]] de l’offertoire au Pater.' }],
      objets: 'Pendant la messe : l’[[epistolier|épistolier]], le missel, l’évangéliaire, le calice, la burette d’eau, la patène.',
      placeDebut: 'Sacristie, à la gauche du célébrant.',
      attention: [
        'Il fait la génuflexion à la croix là où le célébrant s’incline, et chaque fois qu’il passe devant le milieu de l’autel.',
        'De l’offertoire au Pater, il tient la patène, élevée à hauteur des yeux, couverte de l’extrémité droite du voile huméral, *in plano* au milieu ; il ne fait pas de génuflexion pendant ce temps et s’agenouille à la consécration.',
        'Pendant l’évangile, il tient le livre ouvert, appuyé contre son front ou sa poitrine, face au diacre ; il ne fait ni signe de croix, ni inclination, ni génuflexion.',
        { si: { eveque: true }, texte: 'Après l’épître, il va recevoir la bénédiction de l’évêque au trône ; après l’évangile, il porte le livre à baiser à l’évêque, non au célébrant ; à la paix, il la reçoit du prêtre assistant, la porte au chœur, puis la donne au diacre et au cérémoniaire ; il salue l’évêque d’une inclination profonde chaque fois qu’il passe devant le trône ou va à la banquette.' },
        'Il porte le missel du coin de l’Épître à gauche du milieu de l’autel après l’épître, en faisant la génuflexion *in plano* au milieu.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, tête découverte.',
          position: 'sacristie',
          actions: [
            { si: { sans: ['aspersion'] }, signal: 'Le célébrant se prépare.', action: 'Il revêt l’[[amict]], l’[[aube]], le [[cordon]] et le [[manipule]], en disant les prières du Missel ; puis la [[tunique]].', fiche: false, position: 'sacristie', texte: 'Impone, Domine… — Dealba me… — Praecinge me… — Merear, Domine…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, signal: 'Le célébrant se prépare.', action: 'Il revêt l’[[amict]], l’[[aube]] et le [[cordon]], en disant les prières du Missel ; puis la [[tunique]] ; il ne prend pas le [[manipule]].', fiche: false, position: 'sacristie', texte: 'Impone, Domine… — Dealba me… — Praecinge me… — Merear, Domine…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, signal: 'Avant l’aspersion.', action: 'Il ne prend pas le manipule : il le trouvera à la banquette.', fiche: 'Sans manipule : il est à la banquette', position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Il est habillé.', action: 'Il aide le célébrant à revêtir les ornements, à sa gauche, puis se couvre de la barrette.', fiche: 'Aide à l’habillement, à sa gauche ; barrette', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le cérémoniaire donne le signal.', action: 'Découvert, il fait l’inclination à la croix avec tous, se couvre et prend sa place dans la procession.', fiche: 'Salut de la croix ; barrette', position: 'sacristie', niveau: 'rubrique' }
          ]
        },

        'entree': {
          posture: 'Debout ; tête couverte en marchant, découverte au bas de l’autel.',
          position: 'bas-evangile',
          actions: [
            { si: { sans: ['aspersion'] }, moment: 'depart', signal: 'La procession se met en marche.', action: 'Il marche mains jointes devant le diacre (ou à la gauche du célébrant, si l’allée est assez large).', fiche: 'Devant le diacre (ou à la gauche du célébrant)', position: 'bas-evangile', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, moment: 'depart', signal: 'La procession se met en marche.', action: 'Il marche à la gauche du célébrant, soulevant de la main droite le bord gauche de la chape.', fiche: 'À sa gauche, chape soulevée', position: 'bas-evangile', niveau: 'rubrique' },
            { moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il se place à la gauche du célébrant, se découvre et remet sa barrette au diacre (ou au cérémoniaire).', fiche: 'À sa gauche : barrette ôtée et remise', position: 'bas-evangile', niveau: 'rubrique' },
            { moment: 'reverence', signal: 'Le célébrant fait la révérence.', action: 'Il fait la génuflexion *in plano*.', fiche: 'Génuflexion *in plano*', position: 'bas-evangile', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'places', signal: 'Révérence faite à l’autel.', action: 'Il va avec le célébrant à la banquette et y attend l’évêque, debout, découvert, à sa gauche.', fiche: 'Debout à la banquette, à sa gauche', position: 'banquette-gauche', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'L’évêque arrive devant la banquette.', action: 'Il s’incline profondément et reçoit sa bénédiction.', fiche: 'Inclination profonde ; bénédiction', position: 'banquette-gauche', niveau: 'rubrique' },
            { si: { eveque: true, sans: ['aspersion'] }, signal: 'L’évêque se relève du prie-Dieu.', action: 'Il va avec le célébrant au bas de l’autel, salue l’évêque et se place *in plano* derrière le diacre.', fiche: 'Avec le célébrant au bas de l’autel ; salut de l’évêque ; *in plano*, derrière le diacre', position: 'arriere-celebrant-sous-diacre', niveau: 'rubrique' },
            { si: { eveque: true, avec: ['aspersion'] }, signal: 'L’évêque se relève du prie-Dieu et va au trône.', action: 'Il va avec le célébrant au bas de l’autel, fait la génuflexion, salue l’évêque et s’agenouille sur la marche inférieure, à la gauche du célébrant, pour l’aspersion.', fiche: 'Génuflexion ; salut de l’évêque ; à genoux à sa gauche', position: 'bas-evangile', niveau: 'rubrique' },
            { si: { eveque: false, avec: ['aspersion'] }, moment: 'places', signal: 'Révérence faite.', action: 'Il s’agenouille sur la marche inférieure, à la gauche du célébrant, pour l’aspersion.', fiche: 'À genoux sur la marche inférieure, à sa gauche', position: 'bas-evangile', niveau: 'rubrique' }
          ]
        },

        'prieres-bas': {
          posture: {
            sansEveque: 'Debout au bas des marches, à la gauche du célébrant, mains jointes.',
            avecEveque: 'Debout *in plano*, derrière le diacre, pendant les prières dites par l’évêque ; profondément incliné pour le Confiteor.'
          },
          position: { sansEveque: 'bas-evangile', avecEveque: 'arriere-celebrant-sous-diacre' },
          actions: [
            { si: { eveque: false }, moment: 'debut', signal: 'Le célébrant commence *In nomine Patris*.', action: 'Il se signe avec lui et répond avec le diacre, à voix haute.', fiche: 'Signe de croix ; réponses', position: 'bas-evangile', niveau: 'rubrique' },
            { si: { eveque: false }, signal: 'Le célébrant a dit son Confiteor.', action: 'Il dit avec le diacre *Misereatur tui*, puis, profondément incliné, le Confiteor, en se tournant vers le célébrant à *tibi, pater* et *te, pater*.', fiche: '**Misereatur tui** ; **Confiteor**, profondément incliné, vers lui à **tibi, pater** et **te, pater**', position: 'bas-evangile', voix: 'haute', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'montee', signal: 'Le célébrant dit *Oremus* et monte à l’autel.', action: 'Il monte avec lui, à sa gauche, en soulevant légèrement de la main droite le devant de son aube, et se tient sur le marchepied à sa gauche pendant qu’il baise l’autel.', fiche: 'Monter à sa gauche, aube soulevée', position: 'marchepied-gauche', niveau: 'usage' },
            { si: { eveque: true }, moment: 'debut', signal: 'L’évêque commence *In nomine Patris* ; le célébrant lui répond.', action: 'Derrière le diacre, il se signe et dit les prières avec lui, sans répondre à l’évêque ; ils disent le Confiteor, profondément inclinés, et le *Misereatur*, l’un pour l’autre ; il se signe à *Indulgentiam*.', fiche: 'Signe de croix ; prières et **Confiteor** avec le diacre, sans répondre à l’évêque', position: 'arriere-celebrant-sous-diacre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'montee', signal: '*Indulgentiam* achevé ; le célébrant recule entre le diacre et le sous-diacre.', action: 'Légèrement incliné, il dit avec lui les versets ; puis il s’incline profondément pour recevoir la bénédiction de l’évêque.', fiche: 'Versets avec lui, un peu incliné ; inclination profonde à la bénédiction', position: 'arriere-celebrant-sous-diacre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'montee', signal: 'L’évêque se dirige vers le trône ; le célébrant monte à l’autel.', action: 'Il monte avec lui, à sa gauche, et se tient sur le marchepied pendant qu’il baise l’autel.', fiche: 'Monter à sa gauche', position: 'marchepied-gauche', niveau: 'usage' }
          ]
        },

        'introit-kyrie': {
          posture: 'Debout à la gauche du célébrant pour l’encensement ; puis *in plano* derrière le diacre ; assis à la banquette si l’on s’y rend.',
          position: 'marchepied-gauche',
          actions: [
            { moment: 'imposition', signal: 'Le célébrant met l’encens.', action: 'Il reste à sa gauche, mains jointes.', fiche: false, position: 'marchepied-gauche', niveau: 'rubrique' },
            { moment: 'encensement-autel', signal: 'Le célébrant encense la croix et l’autel.', action: 'Il l’accompagne à sa gauche, soulevant de la main droite le bord de la chasuble, et fait la génuflexion chaque fois que le célébrant fait la révérence au milieu.', fiche: 'À sa gauche, chasuble soulevée ; génuflexion à chaque passage au milieu', position: 'marchepied-gauche', niveau: 'rubrique' },
            { moment: 'encensement-celebrant', signal: 'Au coin de l’Épître, le diacre descend pour encenser le célébrant.', action: 'Il descend *in plano* à la gauche du diacre et s’incline avec lui avant et après l’encensement.', fiche: '*In plano*, à gauche du diacre ; inclination de tête avant et après', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { moment: 'introit', signal: 'Encensement achevé.', action: 'Il se place *in plano* derrière le diacre, se signe avec le célébrant au début de l’introït et dit les réponses du Kyrie avec le diacre.', fiche: '*In plano*, derrière le diacre : introït, signe de croix ; **Kyrie**', position: 'derriere-epitre-plano', voix: 'haute', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Le célébrant va s’asseoir pendant le Kyrie chanté.', action: 'Il va à la banquette avec lui par le chemin le plus court, reçoit sa barrette du cérémoniaire, s’assied à la gauche du célébrant quand il est assis et se couvre avec lui.', fiche: 'Par le plus court ; s’asseoir après lui, à sa gauche', position: 'banquette-gauche', niveau: 'usage' },
            { moment: 'retour', signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il se découvre, se lève, remet sa barrette et retourne à l’autel avec le célébrant par le chemin le plus long ; il fait la génuflexion au bas des marches et se place *in plano* derrière le diacre.', fiche: 'Barrette ôtée ; retour par le plus long ; génuflexion ; *in plano*, derrière le diacre', position: 'derriere-milieu-plano', niveau: 'rubrique' }
          ]
        },

        'gloria': {
          posture: 'Debout derrière le diacre pour l’intonation, puis à la gauche du célébrant ; assis, tête couverte, à la banquette pendant le chant.',
          position: 'derriere-milieu-plano',
          actions: [
            { moment: 'montee', signal: 'Le célébrant entonne *Gloria in excelsis Deo*.', action: 'Il incline la tête à *Deo*, monte à la gauche du célébrant et poursuit le Gloria avec lui à voix basse, en inclinant la tête aux mêmes endroits et en se signant à la fin.', fiche: 'Inclination de tête ; monter à sa gauche ; suite à voix basse', position: 'marchepied-gauche', texte: 'Et in terra pax hominibus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Gloria achevé.', action: 'Il fait la génuflexion et va à la banquette avec le célébrant ; il s’assied à sa gauche et se couvre.', fiche: 'Génuflexion ; s’asseoir à sa gauche', position: 'banquette-gauche', niveau: 'rubrique' },
            { moment: 'inclinations', signal: 'Le chœur chante les mots qui demandent une inclination.', action: 'Il se découvre et incline la tête avec le célébrant.', fiche: 'Barrette ôtée, inclination de tête', position: 'banquette-gauche', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Le chœur chante *Cum Sancto Spiritu*.', action: 'Il se découvre, se lève et retourne à l’autel avec le célébrant ; il fait la génuflexion au bas des marches et se place *in plano* derrière le diacre.', fiche: 'Barrette ôtée ; retour ; génuflexion ; *in plano*, derrière le diacre', position: 'derriere-milieu-plano', niveau: 'rubrique' }
          ]
        },

        'collecte': {
          posture: 'Debout *in plano*, derrière le diacre.',
          position: 'derriere-epitre-plano',
          actions: [
            { moment: 'oraisons', signal: 'Le célébrant va au coin de l’Épître.', action: 'Il se place *in plano* derrière le diacre, du côté de l’Épître, et incline la tête à *Oremus* avec lui.', fiche: '*In plano*, derrière le diacre, côté Épître ; inclination de tête à *Oremus*', position: 'derriere-epitre-plano', niveau: 'rubrique' },
            { moment: 'derniere-oraison', signal: 'Le célébrant chante la dernière oraison.', action: 'Il reçoit l’[[epistolier|épistolier]] du cérémoniaire, le tient fermé contre sa poitrine et va au milieu faire la génuflexion *in plano*, puis revient à sa place derrière le diacre.', fiche: 'Épistolier fermé contre la poitrine ; génuflexion au milieu ; retour à sa place', position: 'derriere-epitre-plano', niveau: 'rubrique' }
          ]
        },

        'epitre': {
          posture: {
            sansEveque: 'Debout *in plano*, du côté de l’Épître, face à l’autel ; à genoux sur le bord du marchepied, au coin de l’Épître, pour la bénédiction.',
            avecEveque: 'Debout *in plano*, du côté de l’Épître, face à l’autel ; à genoux devant le trône pour la bénédiction de l’évêque.'
          },
          position: 'derriere-epitre-plano',
          actions: [
            { moment: 'epitre', signal: 'Le chœur a répondu *Amen* à la dernière oraison.', action: 'Tenant lui-même le livre ouvert, il chante l’épître, face à l’autel ; il incline la tête ou fait la génuflexion vers l’autel aux mots qui le demandent.', fiche: 'Épître chantée, face à l’autel', position: 'derriere-epitre-plano', texte: 'Lectio Epistolae beati Pauli Apostoli… (épître du jour)', voix: 'chante', livre: 'Épistolier', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'benediction', signal: 'Épître achevée ; le célébrant est revenu au coin de l’Épître.', action: 'Il ferme le livre, va au milieu faire la génuflexion *in plano*, monte au coin de l’Épître et s’agenouille sur le bord du marchepied, tenant le livre fermé ; il baise la main que le célébrant pose sur le livre et reçoit sa bénédiction.', fiche: 'Génuflexion au milieu ; à genoux au coin de l’Épître, livre fermé ; baiser de sa main ; bénédiction', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'graduel', signal: 'Bénédiction reçue.', action: 'Il se lève et rend le livre au cérémoniaire (ou à un acolyte).', fiche: 'Livre au cérémoniaire', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'fin-epitre', signal: 'Épître achevée.', action: 'Il ferme le livre, va au milieu faire la génuflexion *in plano* et se rend au trône, accompagné du cérémoniaire ; il salue l’évêque d’une inclination profonde, s’agenouille devant lui, baise sa main posée sur le livre et reçoit sa bénédiction ; il se relève, salue de nouveau et revient faire la génuflexion au milieu.', fiche: 'Génuflexion au milieu ; au trône : salut, à genoux, main de l’évêque baisée ; bénédiction ; salut, génuflexion au milieu', position: 'devant-trone', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'graduel', signal: 'Bénédiction reçue, revenu au milieu.', action: 'Il rend le livre au cérémoniaire (ou à un acolyte).', fiche: 'Livre au cérémoniaire', position: 'bas-milieu', niveau: 'rubrique' },
            { moment: 'missel', signal: 'Le célébrant a lu le graduel.', action: 'Il prend le missel avec son pupitre et le porte à gauche du milieu de l’autel, en faisant la génuflexion *in plano* au milieu ; il le pose obliquement, tourné vers le milieu.', fiche: 'Missel côté Évangile (génuflexion au milieu), de biais', position: 'milieu-marchepied', niveau: 'rubrique' },
          ]
        },

        'evangile': {
          posture: 'Debout ; au lieu de l’évangile, tourné vers le sud, face au diacre, le livre ouvert devant lui.',
          position: 'lieu-evangile',
          actions: [
            { si: { eveque: false }, moment: 'procession', signal: 'Le diacre a reçu la bénédiction du célébrant.', action: 'Il descend *in plano* au milieu, à la gauche du diacre, fait la génuflexion avec lui et se rend au lieu de l’évangile entre les acolytes.', fiche: 'Au milieu, à gauche du diacre ; génuflexion ; au lieu de l’évangile, entre les acolytes', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'benediction', signal: '*Munda cor meum* dit ; le diacre descend avec le livre.', action: 'Il descend *in plano* au milieu, à la gauche du diacre, fait la génuflexion avec lui et l’accompagne au trône, derrière le thuriféraire et les acolytes ; il salue l’évêque d’une inclination profonde et s’agenouille *in plano* devant le trône, à la gauche du diacre, pendant la bénédiction ; puis il se relève, salue l’évêque avec le diacre et se rend au lieu de l’évangile entre les acolytes.', fiche: 'Génuflexion avec tous ; au trône : salut, à genoux ; salut ; au lieu de l’évangile, entre les acolytes', position: 'devant-trone', niveau: 'rubrique', note: 'Chanoine : debout.' },
            { moment: 'annonce', signal: 'Arrivé au lieu de l’évangile.', action: 'Il reçoit le livre du diacre, l’ouvre et le tient des deux mains, appuyé contre son front ou sa poitrine, face au diacre ; il reste immobile pendant tout le chant.', fiche: 'Livre ouvert, tenu face au diacre, sans bouger', position: 'lieu-evangile-sous-diacre', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'baiser-livre', signal: 'Évangile achevé.', action: 'Il porte le livre ouvert au célébrant, au coin de l’Épître, par le chemin le plus direct, sans génuflexion, et lui montre du doigt le début du texte.', fiche: 'Livre ouvert au célébrant, sans génuflexion ; début du texte montré', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'encensement-celebrant', signal: 'Le célébrant a baisé le livre.', action: 'Il ferme le livre, descend, s’incline vers le célébrant et remet le livre au cérémoniaire ; il se tient *in plano* à la gauche du diacre pendant l’encensement du célébrant, puis derrière lui.', fiche: 'Livre fermé ; salut ; livre au cérémoniaire ; à gauche du diacre, puis derrière lui', position: 'derriere-epitre-plano', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'baiser-livre', signal: 'Évangile achevé.', action: 'Il porte le livre ouvert à l’évêque, au trône, par le chemin le plus direct, et lui montre du doigt le début du texte, que l’évêque baise.', fiche: 'Livre ouvert à l’évêque ; début du texte montré', position: 'devant-trone', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'encensement-celebrant', signal: 'L’évêque a baisé le livre.', action: 'Il ferme le livre, salue l’évêque d’une inclination profonde, revient au milieu faire la génuflexion *in plano* et remet le livre au cérémoniaire ; il se place *in plano* derrière le diacre.', fiche: 'Livre fermé ; salut ; génuflexion au milieu ; livre au cérémoniaire ; derrière le diacre', position: 'derriere-epitre-plano', niveau: 'rubrique' }
          ]
        },

        'credo': {
          posture: 'Debout derrière le diacre pour l’intonation, puis à la gauche du célébrant ; assis, tête couverte, à la banquette pendant le chant.',
          position: 'derriere-milieu-plano',
          actions: [
            { moment: 'montee', signal: 'Le célébrant entonne *Credo in unum Deum*.', action: 'Il incline la tête à *Deum*, monte à sa gauche et poursuit le Credo avec lui à voix basse ; il fait la génuflexion avec lui de *Et incarnatus est* à *homo factus est*.', fiche: 'Inclination de tête ; monter à sa gauche ; génuflexion à **Et incarnatus est**', position: 'marchepied-gauche', texte: 'Patrem omnipotentem…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Credo achevé.', action: 'Il fait la génuflexion et va à la banquette ; il s’assied à la gauche du célébrant et se couvre.', fiche: 'Génuflexion ; s’asseoir à sa gauche', position: 'banquette-gauche', niveau: 'rubrique' },
            { moment: 'incarnatus', signal: 'Le chœur chante *Et incarnatus est*.', action: 'Il se découvre et s’incline profondément ; il reste assis quand le diacre va étendre le corporal.', fiche: 'Barrette ôtée, profondément incliné ; rester assis pendant le corporal', position: 'banquette-gauche', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Le chœur chante *Et vitam venturi saeculi*.', action: 'Il se découvre, se lève et retourne à l’autel avec le célébrant ; il se place *in plano* derrière le diacre.', fiche: 'Barrette ôtée ; retour ; *in plano*, derrière le diacre', position: 'derriere-milieu-plano', niveau: 'rubrique' }
          ]
        },

        'offertoire': {
          posture: 'Debout ; à la crédence, puis au coin de l’Épître sur le marchepied, puis *in plano* au milieu avec la patène.',
          position: 'derriere-milieu-plano',
          actions: [
            { moment: 'oremus', signal: 'Le célébrant chante *Oremus*.', action: 'Il fait la génuflexion *in plano* et va à la crédence ; il y reçoit le [[voile-humeral|voile huméral]] qu’un acolyte lui pose sur les épaules.', fiche: 'Génuflexion *in plano* ; voile huméral, à la crédence', position: 'credence', niveau: 'rubrique' },
            { moment: 'calice', signal: 'Voile huméral reçu.', action: 'Il prend de la main gauche, par le nœud, le calice voilé (avec la bourse s’il n’y a pas eu de Credo), le couvre de l’extrémité droite du voile et pose la main droite dessus ; il le porte au coin de l’Épître, monte et se place à la droite du diacre.', fiche: 'Calice sous le voile, main droite dessus ; à droite du diacre', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { moment: 'burettes', signal: 'Le diacre a ôté le voile du calice et versé le vin.', action: 'Il présente au célébrant la burette d’eau, la tenant élevée, en disant *Benedicite, pater reverende* ; après la bénédiction, il verse quelques gouttes d’eau dans le calice et rend la burette à l’acolyte.', fiche: 'Burette d’eau : **Benedicite, pater reverende** ; quelques gouttes', position: 'coin-epitre-marchepied', texte: 'Benedicite, pater reverende.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { moment: 'patene', signal: 'Le diacre lui met la patène dans la main droite et la couvre du voile.', action: 'Il descend *in plano* au milieu, fait la génuflexion et tient la patène élevée à hauteur des yeux, la main gauche sous le coude droit.', fiche: '*In plano*, au milieu : génuflexion ; patène à hauteur des yeux', position: 'derriere-milieu-plano', niveau: 'rubrique' },
            { moment: 'encensement-sous-diacre', signal: 'Le thuriféraire vient l’encenser.', action: 'Il reçoit deux coups doubles, en s’inclinant avant et après, sans quitter sa place.', fiche: 'À sa place ; encensé : deux coups doubles', position: 'derriere-milieu-plano', niveau: 'rubrique' }
          ]
        },

        'lavabo': {
          posture: 'Debout *in plano* au milieu, tenant la patène.',
          position: 'derriere-milieu-plano',
          actions: [
            { moment: 'orate', signal: '*Orate, fratres*.', action: 'Il répond *Suscipiat* avec le diacre.', fiche: '**Suscipiat**, avec le diacre', position: 'derriere-milieu-plano', texte: 'Suscipiat Dominus sacrificium…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'preface-sanctus': {
          posture: 'Debout *in plano* au milieu, tenant la patène ; à la gauche du célébrant pour le Sanctus.',
          position: 'derriere-milieu-plano',
          actions: [
            { moment: 'sanctus', signal: 'Fin de la préface.', action: 'Il monte, avec la patène, à la gauche du célébrant et dit le Sanctus avec lui, incliné.', fiche: 'Monter à sa gauche, avec la patène : **Sanctus**, incliné', position: 'marchepied-gauche', texte: 'Sanctus, Sanctus, Sanctus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'fin-sanctus', signal: 'Sanctus achevé.', action: 'Il redescend *in plano* au milieu et y reprend sa place avec la patène.', fiche: '*In plano*, au milieu, avec la patène', position: 'derriere-milieu-plano', niveau: 'rubrique' }
          ]
        },

        'canon-avant': {
          posture: 'Debout *in plano* au milieu, tenant la patène.',
          position: 'derriere-milieu-plano',
          actions: [
            { moment: 'quam-oblationem', signal: '*Quam oblationem*.', action: 'Il s’agenouille sur la marche inférieure, au milieu, en gardant la patène élevée.', fiche: 'À genoux sur la marche inférieure, patène élevée', position: 'derriere-milieu-plano', niveau: 'rubrique' }
          ]
        },

        'consecration': {
          posture: 'À genoux sur la marche inférieure, au milieu, tenant la patène.',
          position: 'derriere-milieu-plano',
          actions: [
            { moment: 'elevation-hostie', signal: 'Élévation de l’hostie, puis du calice.', action: 'Il s’incline avant et après chaque élévation, sans quitter la patène.', fiche: 'Inclination avant et après chacune', position: 'derriere-milieu-plano', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Après l’élévation du calice.', action: 'Il se lève et reste debout à sa place, la patène élevée.', fiche: 'Debout, patène élevée', position: 'derriere-milieu-plano', niveau: 'rubrique' }
          ]
        },

        'canon-fin': {
          posture: 'Debout *in plano* au milieu, tenant la patène.',
          position: 'derriere-milieu-plano',
          actions: []
        },

        'pater-agnus': {
          posture: 'Debout *in plano* au milieu ; puis sur le marchepied.',
          position: 'derriere-milieu-plano',
          actions: [
            { moment: 'dimitte', signal: 'Le célébrant chante *Et dimitte nobis debita nostra*.', action: 'Il fait la génuflexion, monte à la droite du diacre et lui remet la patène ; le cérémoniaire lui ôte le voile huméral ; il fait la génuflexion et redescend *in plano* au milieu, où il refait la génuflexion.', fiche: 'Génuflexion ; à droite du diacre : patène remise, voile huméral ôté ; génuflexion ; au milieu, génuflexion', position: 'derriere-milieu-plano', niveau: 'rubrique' },
            { moment: 'pax-domini', signal: '*Pax Domini sit semper vobiscum*.', action: 'Il fait la génuflexion, monte à la gauche du célébrant, refait la génuflexion et dit l’Agnus Dei avec lui, incliné, en se frappant la poitrine.', fiche: 'Génuflexion ; monter à sa gauche ; génuflexion ; **Agnus Dei**, incliné', position: 'marchepied-gauche', texte: 'Agnus Dei, qui tollis peccata mundi…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'oraisons', signal: 'Agnus Dei achevé.', action: 'Il fait la génuflexion et redescend *in plano* au milieu, où il attend le diacre.', fiche: 'Génuflexion ; *in plano*, au milieu : attendre le diacre', position: 'derriere-milieu-plano', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'paix-sous-diacre', signal: 'Le diacre vient lui donner la paix.', action: 'Il reçoit la paix (*Pax tecum* — *Et cum spiritu tuo*), s’incline vers le diacre et fait la génuflexion. S’il y a du clergé au chœur, il va, accompagné du cérémoniaire, lui porter la paix : d’abord au plus digne ; sinon, au premier du rang le plus éloigné côté Évangile, le plus proche de l’autel, puis au premier du même rang côté Épître, et ainsi de suite, rang par rang.', fiche: '**Et cum spiritu tuo** ; génuflexion ; paix au chœur, avec le cérémoniaire, en commençant côté Évangile', position: 'derriere-milieu-plano', texte: 'Et cum spiritu tuo. — Pax tecum.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'paix-choeur', signal: 'Paix portée au chœur ; ou, sans clergé au chœur, aussitôt reçue du diacre.', action: 'Il donne la paix au cérémoniaire. Celui-ci la porte au thuriféraire, à la crédence ; le thuriféraire la donne au premier acolyte, qui la transmet au second (sauf si les acolytes tiennent les flambeaux). Les porte-flambeaux ne la reçoivent pas.', fiche: 'Paix au cérémoniaire : **Pax tecum**', position: 'derriere-milieu-plano', texte: 'Pax tecum.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'oraisons', signal: 'Agnus Dei achevé.', action: 'Il fait la génuflexion, redescend *in plano* au milieu, refait la génuflexion et va attendre le prêtre assistant *in plano* devant le trône.', fiche: 'Génuflexion ; au milieu, génuflexion ; attendre le prêtre assistant devant le trône', position: 'devant-trone', niveau: 'rubrique', note: 'S’il est chanoine, la paix lui est donnée à sa stalle, au chœur.' },
            { si: { eveque: true }, signal: 'Le prêtre assistant, après avoir donné la paix à l’évêque, vient la lui donner.', action: 'Il reçoit la paix (*Pax tecum* — *Et cum spiritu tuo*) et s’incline vers lui. S’il y a du clergé au chœur, il va, accompagné du cérémoniaire, lui porter la paix, dans le même ordre qu’à l’ordinaire.', fiche: '**Et cum spiritu tuo** ; paix au chœur, avec le cérémoniaire', position: 'devant-trone', texte: 'Et cum spiritu tuo. — Pax tecum.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'paix-choeur', signal: 'Paix portée au chœur ; ou, sans clergé au chœur, aussitôt reçue.', action: 'Il revient au milieu, fait la génuflexion, monte donner la paix au diacre, à la droite du célébrant (*Pax tecum*), puis la donne au cérémoniaire, qui la transmet aux servants comme à l’ordinaire.', fiche: 'Génuflexion au milieu ; paix au diacre, puis au cérémoniaire : **Pax tecum**', position: 'marchepied-droite', texte: 'Pax tecum.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { moment: 'paix-donnee', signal: 'Paix donnée.', action: 'Il revient au milieu, fait la génuflexion, monte à la gauche du célébrant et refait la génuflexion.', fiche: 'Génuflexion au milieu ; monter à sa gauche ; génuflexion', position: 'marchepied-gauche', niveau: 'rubrique' }
          ]
        },

        'communion-pretre': {
          posture: 'Debout à la gauche du célébrant, incliné pendant sa communion.',
          position: 'marchepied-gauche',
          actions: [
            { moment: 'communion-hostie', signal: 'Le célébrant communie à l’hostie, puis au précieux Sang.', action: 'Il s’incline profondément ; il fait la génuflexion avec le célébrant quand le calice est découvert.', fiche: 'Inclination profonde ; génuflexion avec lui, calice découvert', position: 'marchepied-gauche', niveau: 'rubrique' }
          ]
        },

        'communion-fideles': {
          posture: 'Debout à côté du célébrant ; au rail de communion pendant la distribution.',
          position: 'rail-communion',
          actions: [
            { moment: 'tabernacle', signal: 'Le diacre ouvre le tabernacle et découvre le ciboire.', action: 'Il reste à la gauche du célébrant et fait la génuflexion avec lui.', fiche: 'À sa gauche ; génuflexion avec lui', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'communion', signal: '*Domine, non sum dignus* dit par le célébrant.', action: 'Il accompagne le célébrant au rail de communion et se tient à sa gauche, mains jointes, en le suivant d’un communiant à l’autre.', fiche: 'À sa gauche, mains jointes', position: 'rail-communion', niveau: 'rubrique', parcours: [{ moment: 'retour', position: 'marchepied-gauche' }] }
          ]
        },

        'ablutions': {
          posture: 'Debout ; à la droite du célébrant pour les ablutions, puis au côté de l’Évangile pour le calice.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'purification', signal: 'Le célébrant a communié (et, s’il y a lieu, le tabernacle est refermé).', action: 'Il passe à la droite du célébrant (génuflexion au milieu en se croisant avec le diacre), reçoit les burettes de l’acolyte et verse le vin de la purification quand le célébrant présente le calice.', fiche: 'À sa droite (génuflexion au milieu) ; burettes : vin', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'ablutions', signal: 'Le célébrant vient au coin de l’Épître.', action: 'Il verse sur ses doigts, au-dessus du calice, le vin puis l’eau, et rend les burettes à l’acolyte.', fiche: 'Sur les doigts : vin, puis eau ; burettes rendues', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { moment: 'calice', signal: 'Le célébrant a pris l’ablution et lui laisse le calice.', action: 'Il passe au côté de l’Évangile (génuflexion au milieu), essuie le calice avec le purificatoire, y dispose le purificatoire, la patène et la pale, plie le corporal et le met dans la bourse, voile le calice et pose la bourse dessus.', fiche: 'Côté Évangile (génuflexion au milieu) : calice essuyé et recouvert', position: 'coin-evangile-marchepied', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Calice préparé.', action: 'Il le porte à la crédence (main gauche au nœud, main droite sur la bourse), en faisant la génuflexion au milieu ; puis il revient se placer *in plano* derrière le diacre.', fiche: 'Calice à la crédence (génuflexion au milieu) ; *in plano*, derrière le diacre', position: 'derriere-epitre-plano', niveau: 'rubrique' }
          ]
        },

        'postcommunion': {
          posture: 'Debout *in plano*, derrière le diacre.',
          position: 'derriere-epitre-plano',
          actions: [
            { moment: 'postcommunions', signal: 'Le célébrant chante *Dominus vobiscum*, puis la postcommunion.', action: 'Il suit ses déplacements en restant derrière le diacre et incline la tête à *Oremus*.', fiche: 'Derrière le diacre', position: 'derriere-epitre-plano', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Le célébrant revient au milieu.', action: 'Il se place *in plano* derrière le diacre, au milieu.', fiche: false, position: 'derriere-milieu-plano', niveau: 'rubrique' }
          ]
        },

        'renvoi-benediction': {
          posture: 'Debout derrière le diacre ; à genoux sur le bord du marchepied pour la bénédiction.',
          position: 'derriere-milieu-plano',
          actions: [
            { moment: 'ite', signal: 'Le diacre chante *Ite, missa est*.', action: 'Il reste tourné vers l’autel.', fiche: false, position: 'derriere-milieu-plano', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'placeat', signal: 'Le célébrant dit *Placeat*.', action: 'Il monte s’agenouiller sur le bord du marchepied, du côté de l’Évangile, et reçoit la bénédiction en se signant.', fiche: 'À genoux au bord du marchepied, côté Évangile ; signe de croix', position: 'marchepied-gauche', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'placeat', signal: 'Le célébrant a dit *Placeat* et s’est retiré vers le côté de l’Épître.', action: 'Il s’agenouille sur le bord du marchepied et reçoit la bénédiction de l’évêque en se signant.', fiche: 'À genoux au bord du marchepied ; signe de croix à la bénédiction de l’évêque', position: 'marchepied-gauche', niveau: 'rubrique' }
          ]
        },

        'dernier-evangile': {
          posture: 'Debout, à la gauche du célébrant, au coin de l’Évangile.',
          position: 'coin-evangile-marches',
          actions: [
            { moment: 'initium', signal: 'Bénédiction donnée ; le célébrant va au coin de l’Évangile.', action: 'Il se lève, se place à la gauche du célébrant, au coin de l’Évangile, et fait les réponses ; il se signe au début et fait la génuflexion à *Et Verbum caro factum est*.', fiche: 'À sa gauche : réponses ; génuflexion à *Et Verbum caro factum est*', position: 'coin-evangile-marches', niveau: 'rubrique' }
          ]
        },

        'retour-sacristie': {
          posture: 'Debout ; tête découverte au bas de l’autel, couverte en marchant.',
          position: 'sacristie',
          actions: [
            { moment: 'reverence', signal: 'Dernier évangile achevé.', action: 'Il descend à la gauche du célébrant au bas des marches, fait la génuflexion *in plano*, reçoit sa barrette et se couvre après le célébrant.', fiche: 'À sa gauche : génuflexion *in plano* ; barrette, après lui', position: 'bas-evangile', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Révérence faite à l’autel.', action: 'Avec le célébrant, il se tourne vers le trône et salue l’évêque d’une inclination profonde avant de se couvrir.', fiche: 'Inclination profonde à l’évêque, avant la barrette', position: 'bas-evangile', niveau: 'rubrique' },
            { moment: 'depart', signal: 'La procession repart.', action: 'Il marche devant le diacre comme à l’entrée.', fiche: false, position: 'sacristie', niveau: 'usage' },
            { moment: 'sacristie', signal: 'Arrivés à la sacristie.', action: 'Découvert, il fait l’inclination à la croix, puis s’incline vers le célébrant ; il l’aide à quitter les ornements.', fiche: 'Salut de la croix, puis du célébrant ; aide à ôter les ornements', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       ÉVÊQUE DIOCÉSAIN ASSISTANT AU TRÔNE, EN CAPPA (phase 4a)
       Sources : Cérémonial des évêques ; rubriques du Missel (Ritus
       servandus) ; Fortescue, O'Connell et Reid ; Stehle (réponses V66 à
       V80, sources/reponses-V66-V76.md et sources/reponses-V77-V80.md).
       ===================================================================== */
    'eveque': {
      resume: 'L’évêque diocésain assiste à la messe solennelle au trône, du côté de l’Évangile, en cappa magna, entouré du prêtre assistant et des deux diacres assistants en habit de chœur. Il arrive quand le clergé de la messe l’attend déjà à la banquette, dit au bas de l’autel les prières avec le célébrant, bénit l’encens, le sous-diacre après l’épître et le diacre avant l’évangile, baise le livre de l’évangile, n’est encensé qu’à l’offertoire, reçoit la paix du prêtre assistant et donne la bénédiction finale.',
      vetements: 'Soutane violette, [[rochet]], [[cappa-magna|cappa magna]] (traîne portée par le caudataire), croix pectorale, [[calotte]] et [[barrette]] violettes.',
      objets: 'Aucun : le porte-livre et le porte-bougeoir tiennent devant lui le missel et le bougeoir quand il lit.',
      placeDebut: 'Porte de l’église, avec le prêtre assistant et les diacres assistants, une fois le clergé de la messe arrivé au sanctuaire ; puis le [[prie-dieu]] et le [[trone|trône]].',
      attention: [
        'Le célébrant et ses ministres le saluent d’une inclination profonde en arrivant à l’autel et en le quittant, chaque fois qu’ils passent devant le trône, et en allant à la banquette ou en la quittant.',
        'Il ôte et remet lui-même sa barrette, qu’il confie au premier diacre assistant et reprend de lui. Il la porte assis et pour bénir ; il est découvert debout ou à genoux.',
        'C’est lui qui bénit l’encens, assis et couvert de la barrette (le prêtre assistant tient la navette et lui présente la cuiller), le sous-diacre après l’épître et le diacre avant l’évangile ; le célébrant ne bénit ni l’un ni l’autre.',
        'En cappa, il n’est encensé qu’une fois, à l’offertoire, par le prêtre assistant, debout et découvert ; ni à l’introït, ni après l’évangile. Le célébrant, lui, est encensé aux trois encensements, de deux coups doubles.',
        'Il lit au missel, que tient le porte-livre avec le porte-bougeoir à côté, l’introït, l’épître, le graduel, l’évangile, l’offertoire et la communion ; il dit de mémoire, avec ses assistants, le Kyrie, le Gloria, le Credo, le Sanctus et l’Agnus Dei.',
        'Le livre de l’évangile lui est porté à baiser, et non au célébrant.',
        'La bénédiction finale est donnée par lui seul, du trône, couvert de la barrette ; un archevêque, devant qui l’on tient la croix, la donne tête nue. Le célébrant ne bénit pas.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, couvert de la barrette.',
          position: 'nef',
          actions: [
            { signal: 'Le célébrant, ses ministres et les servants sont partis vers le sanctuaire.', action: 'En rochet, cappa, calotte et barrette, il se rend à la porte de l’église avec le prêtre assistant et les deux diacres assistants.', fiche: 'En cappa et barrette, à la porte de l’église, avec ses assistants', position: 'nef', niveau: 'rubrique', note: 'Le clergé de la messe arrive le premier et l’attend à la banquette.' }
          ]
        },
        'entree': {
          posture: 'Debout ; couvert en marchant, découvert pour l’eau bénite ; à genoux au prie-Dieu.',
          position: 'prie-dieu',
          actions: [
            { si: { sans: ['aspersion'] }, signal: 'À la porte, le prêtre assistant lui présente l’[[goupillon|aspersoir]] en baisant l’aspersoir puis sa main.', action: 'Découvert, il prend l’aspersoir, se signe en se touchant le front, asperge ceux qui l’entourent et rend l’aspersoir ; il se couvre.', fiche: 'Découvert ; signe de croix au front ; asperger l’entourage ; aspersoir rendu ; barrette', position: 'nef', niveau: 'rubrique', note: 'Le plus digne du clergé présente l’aspersoir.' },
            { si: { avec: ['aspersion'] }, signal: 'Aspersion prévue avant la messe.', action: 'L’eau bénite ne lui est pas présentée à la porte : il la recevra au trône, des mains du célébrant, pendant l’aspersion.', fiche: 'Pas d’eau bénite à la porte : elle est reçue au trône', position: 'nef', niveau: 'usage' },
            { signal: 'Eau bénite reçue (ou omise).', action: 'Il s’avance vers le chœur avec le prêtre assistant et les diacres assistants, le caudataire portant la traîne de la cappa.', fiche: 'Vers le chœur, avec ses assistants', position: 'nef', niveau: 'usage' },
            { moment: 'arrivee', signal: 'Arrivé au chœur ; le célébrant et ses ministres, debout à la banquette, s’inclinent profondément.', action: 'Il les bénit d’un signe de croix et va au [[prie-dieu]] préparé devant l’autel.', fiche: 'Bénédiction ; au prie-Dieu', position: 'prie-dieu', niveau: 'rubrique' },
            { moment: 'arrivee', signal: 'Arrivé au prie-Dieu.', action: 'Il ôte sa barrette, la confie au premier diacre assistant et prie un moment à genoux.', fiche: 'Barrette au premier diacre assistant ; prière à genoux', position: 'prie-dieu', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, signal: 'Sa prière achevée.', action: 'Il se relève et va au bas de l’autel, au milieu ; le célébrant et ses ministres quittent alors la banquette et viennent s’y placer.', fiche: 'Se relever ; au bas de l’autel, au milieu', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { avec: ['aspersion'] }, signal: 'Sa prière achevée.', action: 'Il se relève et va au trône, où il s’assied et remet sa barrette ; le célébrant et ses ministres vont alors au bas de l’autel pour l’aspersion.', fiche: 'Se relever ; au trône ; s’asseoir, barrette', position: 'trone', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': {
          posture: 'Debout au bas des marches, au milieu, découvert ; profondément incliné pour son Confiteor.',
          position: 'bas-milieu',
          actions: [
            { si: { avec: ['aspersion'] }, signal: 'Le célébrant, revêtu de la chasuble, est revenu au bas de l’autel.', action: 'Il se lève, ôte sa barrette, qu’il confie au premier diacre assistant, et descend du trône au bas de l’autel, au milieu, avec ses assistants.', fiche: 'Barrette au premier diacre assistant ; au bas de l’autel, avec ses assistants', position: 'bas-milieu', niveau: 'usage' },
            { signal: 'Arrivé au milieu, le célébrant à sa gauche, un peu en arrière.', action: 'Il fait la révérence à l’autel, se signe et commence les prières ; le célébrant seul lui répond. Le prêtre assistant et les diacres assistants, d’une part, le diacre et le sous-diacre, d’autre part, disent les prières entre eux.', fiche: 'Révérence ; **In nomine Patris**, signe de croix ; le célébrant seul répond', position: 'bas-milieu', texte: 'In nomine Patris… Introibo ad altare Dei. — Judica me, Deus…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: '*Adjutorium nostrum* dit.', action: 'Profondément incliné, il dit le Confiteor ; le célébrant répond *Misereatur tui* ; il se redresse et dit *Amen* ; après le Confiteor du célébrant (qui dit *tibi, pater* et *te, pater* en se tournant vers lui), il dit *Misereatur vestri* et *Indulgentiam*, en se signant.', fiche: '**Confiteor**, profondément incliné ; **Amen** ; **Misereatur vestri** ; **Indulgentiam**, signe de croix', position: 'bas-milieu', texte: 'Confiteor Deo omnipotenti… — Misereatur vestri… — Indulgentiam, absolutionem…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'montee', signal: '*Indulgentiam* achevé ; le célébrant s’incline vers lui et recule entre ses ministres.', action: 'Les diacres assistants viennent à ses côtés ; légèrement incliné, il achève avec eux les versets, jusqu’à *Oremus* exclusivement.', fiche: 'Versets, un peu incliné, avec les diacres assistants, jusqu’à **Oremus** exclu', position: 'bas-milieu', texte: 'Deus, tu conversus vivificabis nos…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Versets achevés.', action: 'Il bénit d’un signe de croix le célébrant et ses ministres, puis retourne au trône entre les diacres assistants, en bénissant le chœur au passage.', fiche: 'Bénédiction du clergé ; au trône, en bénissant le chœur', position: 'trone', niveau: 'rubrique' }
          ]
        },
        'introit-kyrie': {
          posture: 'Au trône ; assis et couvert pour bénir l’encens ; découvert pour lire et pour dire le Kyrie ; assis et couvert quand le célébrant s’assied.',
          position: 'trone',
          actions: [
            { moment: 'imposition', signal: 'Le célébrant a baisé l’autel ; le thuriféraire vient au trône et remet la navette au prêtre assistant, qui lui présente la cuiller en disant *Benedicite, pater reverendissime*.', action: 'Assis, couvert de la barrette, il impose l’encens trois fois et le bénit d’un seul signe de croix.', fiche: 'Assis, barrette : encens, trois fois ; bénédiction', position: 'trone', texte: 'Ab illo benedicaris, in cujus honore cremaberis. Amen.', voix: 'basse', livre: 'Missel, Ritus servandus (encensement)', niveau: 'rubrique' },
            { signal: 'Le célébrant, encensé, lit l’introït au coin de l’Épître.', action: 'Découvert, il lit l’introït au missel que tient le porte-livre, le porte-bougeoir à côté ; le prêtre assistant se tient debout près de lui.', fiche: 'Debout, découvert : introït lu', position: 'trone', texte: 'Introït du jour', voix: 'basse', livre: 'Missel, propre du jour', niveau: 'rubrique' },
            { signal: 'Introït lu.', action: 'Il dit de mémoire le Kyrie avec le prêtre assistant et les diacres assistants.', fiche: '**Kyrie**, avec ses assistants', position: 'trone', texte: 'Kyrie, eleison…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Le célébrant et ses ministres vont s’asseoir à la banquette et le saluent.', action: 'Il s’assied et met sa barrette ; il l’ôte et se lève quand le célébrant se lève pour retourner à l’autel.', fiche: 'S’asseoir, barrette ; se lever avec le célébrant', position: 'trone', niveau: 'usage' }
          ]
        },
        'gloria': {
          posture: 'Debout, découvert, pendant l’intonation et la récitation ; assis et couvert pendant le chant ; découvert et incliné aux mots prévus.',
          position: 'trone',
          actions: [
            { moment: 'montee', signal: 'Le célébrant entonne *Gloria in excelsis Deo*.', action: 'Il dit de mémoire le Gloria avec ses assistants, à voix basse, en inclinant la tête aux endroits prévus et en se signant à la fin.', fiche: '**Gloria**, à voix basse ; inclination de tête ; signe de croix à la fin', position: 'trone', texte: 'Gloria in excelsis Deo…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le célébrant s’assied à la banquette.', action: 'Il s’assied et met sa barrette ; il l’ôte aux mots *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram*, et se lève quand le célébrant retourne à l’autel.', fiche: 'S’asseoir, barrette ; l’ôter aux mots inclinés ; se lever avec le célébrant', position: 'trone', niveau: 'usage' }
          ]
        },
        'collecte': {
          posture: 'Debout au trône, découvert.',
          position: 'trone',
          actions: []
        },
        'epitre': {
          posture: 'Assis au trône, couvert, pendant l’épître ; couvert pour bénir le sous-diacre.',
          position: 'trone',
          actions: [
            { moment: 'epitre', signal: 'Le sous-diacre commence l’épître.', action: 'Il s’assied, met sa barrette et lit l’épître au missel que le porte-livre tient devant lui, le porte-bougeoir à côté.', fiche: 'S’asseoir, barrette ; épître lue', position: 'trone', texte: 'Épître du jour', voix: 'basse', livre: 'Missel, propre du jour', niveau: 'usage' },
            { signal: 'L’épître achevée, le sous-diacre vient au trône, s’incline profondément et s’agenouille devant lui, le livre fermé.', action: 'Couvert, il pose la main droite sur le livre, la laisse baiser par le sous-diacre et le bénit d’un signe de croix, sans rien dire.', fiche: 'Couvert : main sur le livre, à baiser ; bénédiction en silence', position: 'trone', niveau: 'rubrique' },
            { signal: 'Le sous-diacre est retourné à l’autel.', action: 'Il lit le graduel, l’alléluia (ou le trait) au missel que tient le porte-livre.', fiche: 'Graduel lu', position: 'trone', texte: 'Graduel, alléluia ou trait du jour', voix: 'basse', livre: 'Missel, propre du jour', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: 'Au trône ; assis et couvert pour bénir l’encens et le diacre ; debout, découvert, tourné vers le diacre, pendant le chant de l’évangile.',
          position: 'trone',
          actions: [
            { signal: 'Graduel lu ; le diacre porte l’évangéliaire à l’autel.', action: 'Il lit l’évangile au missel que tient le porte-livre, le porte-bougeoir à côté.', fiche: 'Évangile lu', position: 'trone', texte: 'Évangile du jour', voix: 'basse', livre: 'Missel, propre du jour', niveau: 'rubrique' },
            { signal: 'Le diacre vient au trône, suivi du thuriféraire, et s’agenouille.', action: 'Il lui donne la main à baiser ; puis, le prêtre assistant lui présentant la cuiller (*Benedicite, pater reverendissime*), il impose et bénit l’encens, assis et couvert de la barrette.', fiche: 'Main à baiser ; assis, couvert : encens, bénédiction', position: 'trone', texte: 'Ab illo benedicaris, in cujus honore cremaberis. Amen.', voix: 'basse', livre: 'Missel, Ritus servandus (encensement)', niveau: 'rubrique' },
            { moment: 'benediction', signal: 'Le diacre, venu de l’autel avec le livre, s’agenouille devant lui et dit *Jube, domne, benedicere*.', action: 'Couvert, il le bénit d’un signe de croix et lui donne la main à baiser.', fiche: 'Couvert : bénédiction ; main à baiser', position: 'trone', texte: 'Dominus sit in corde tuo et in labiis tuis : ut digne et competenter annunties Evangelium suum. In nomine Patris, et Filii, ✠ et Spiritus Sancti. Amen.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'annonce', signal: 'Le diacre chante *Dominus vobiscum*.', action: 'Il ôte sa barrette et, debout, tourné vers le diacre, se signe à *Sequentia sancti Evangelii* au front, aux lèvres et à la poitrine ; il incline la tête au saint Nom et fait la génuflexion si le texte le demande.', fiche: 'Debout, découvert ; trois petits signes de croix ; inclination de tête au saint Nom', position: 'trone', niveau: 'rubrique' },
            { moment: 'baiser-livre', signal: 'L’évangile achevé, le sous-diacre lui apporte le livre ouvert et lui montre le début du texte.', action: 'Il baise le texte en disant la formule.', fiche: 'Baiser du livre, **Per evangelica dicta**', position: 'trone', texte: 'Per evangelica dicta deleantur nostra delicta.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Le livre est porté à l’évêque, non au célébrant.' },
            { signal: 'Le livre baisé ; le diacre encense le célébrant.', action: 'Il n’est pas encensé : en cappa, il ne l’est qu’à l’offertoire. Il reste debout au trône.', fiche: 'Pas encensé ; debout au trône', position: 'trone', niveau: 'rubrique' },
            { moment: 'sermon', signal: 'S’il y a un sermon.', action: 'Il l’écoute assis au trône, couvert.', fiche: 'Assis, couvert', position: 'trone', niveau: 'usage' }
          ]
        },
        'credo': {
          posture: 'Debout, découvert, pendant l’intonation et la récitation ; assis et couvert pendant le chant.',
          position: 'trone',
          actions: [
            { moment: 'montee', signal: 'Le célébrant entonne *Credo in unum Deum*.', action: 'Il dit de mémoire le Credo avec ses assistants, à voix basse ; il fait la génuflexion de *Et incarnatus est* à *homo factus est* et se signe à la fin.', fiche: '**Credo**, à voix basse ; génuflexion : **Et incarnatus est** ; signe de croix à la fin', position: 'trone', texte: 'Credo in unum Deum…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'incarnatus', signal: 'Le célébrant s’assied ; le chœur chante *Et incarnatus est*.', action: 'Assis, il ôte sa barrette et s’incline (à Noël et à l’Annonciation, il s’agenouille).', fiche: 'Assis : barrette ôtée, incliné (à genoux à Noël et à l’Annonciation)', position: 'trone', niveau: 'rubrique' }
          ]
        },
        'offertoire': {
          posture: 'Debout, découvert, pour lire l’offertoire ; assis et couvert pour bénir l’encens ; debout, découvert, pour être encensé.',
          position: 'trone',
          actions: [
            { moment: 'oremus', signal: 'Le célébrant chante *Oremus* ; le chœur chante l’offertoire.', action: 'Il se lève, ôte sa barrette et lit l’antienne d’offertoire au missel que tient le porte-livre, le porte-bougeoir à côté ; puis il se rassied et la remet.', fiche: 'Debout, découvert : offertoire lu ; se rasseoir, barrette', position: 'trone', texte: 'Offertoire du jour', voix: 'basse', livre: 'Missel, propre du jour', niveau: 'rubrique' },
            { moment: 'imposition', signal: 'Le célébrant a offert le calice ; le thuriféraire vient au trône et remet la navette au prêtre assistant, qui lui présente la cuiller (*Benedicite, pater reverendissime*).', action: 'Assis, couvert de la barrette, il impose et bénit l’encens.', fiche: 'Assis, couvert : encens, bénédiction', position: 'trone', texte: 'Per intercessionem beati Michaelis Archangeli… et omnium electorum suorum, incensum istud dignetur Dominus benedicere… Amen.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le célébrant a été encensé ; le diacre apporte l’encensoir au trône, fait la génuflexion devant lui et le remet au prêtre assistant.', action: 'Il se lève et ôte sa barrette ; debout, découvert, il reçoit du prêtre assistant trois coups doubles, puis le bénit ; il se rassied et remet sa barrette.', fiche: 'Debout, découvert ; encensé : trois coups doubles ; bénédiction ; se rasseoir, barrette', position: 'trone', niveau: 'rubrique' }
          ]
        },
        'lavabo': {
          posture: 'Assis au trône ; debout à *Orate, fratres*.',
          position: 'trone',
          actions: []
        },
        'preface-sanctus': {
          posture: 'Debout au trône, découvert ; à genoux au Sanctus.',
          position: 'trone',
          actions: [
            { signal: 'Le célébrant chante *Per omnia saecula saeculorum* avant la préface.', action: 'Il ôte la [[calotte]].', fiche: 'Calotte ôtée', position: 'trone', niveau: 'usage' },
            { moment: 'sanctus', signal: 'Préface achevée.', action: 'Il dit de mémoire le Sanctus avec ses assistants ; puis il s’agenouille sur le coussin préparé devant le trône (ou au prie-Dieu), jusqu’après l’élévation du calice.', fiche: '**Sanctus** ; à genoux devant le trône', position: 'devant-trone', texte: 'Sanctus, Sanctus, Sanctus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'usage', note: 'Le lieu exact (coussin, prie-Dieu) varie.' }
          ]
        },
        'canon-avant': {
          posture: 'À genoux devant le trône, découvert.',
          position: 'devant-trone',
          actions: []
        },
        'consecration': {
          posture: 'À genoux devant le trône, découvert ; il s’incline profondément aux élévations.',
          position: 'devant-trone',
          actions: [
            { signal: 'Le calice est reposé après l’élévation.', action: 'Il se relève et retourne debout au trône.', fiche: 'Debout au trône', position: 'trone', niveau: 'usage' }
          ]
        },
        'canon-fin': {
          posture: 'Debout au trône, découvert.',
          position: 'trone',
          actions: []
        },
        'pater-agnus': {
          posture: 'Debout au trône, découvert.',
          position: 'trone',
          actions: [
            { moment: 'agnus', signal: 'Le célébrant dit l’Agnus Dei.', action: 'Il le dit de mémoire avec ses assistants.', fiche: '**Agnus Dei**', position: 'trone', texte: 'Agnus Dei, qui tollis peccata mundi…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'paix-choeur', signal: 'Le prêtre assistant, revenu de l’autel, lui donne la paix (*Pax tecum*), sans révérence préalable.', action: 'Il la reçoit en répondant *Et cum spiritu tuo* ; le prêtre assistant le salue ensuite d’une inclination profonde.', fiche: '**Et cum spiritu tuo**', position: 'trone', texte: 'Et cum spiritu tuo.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { signal: 'Il a reçu la paix.', action: 'Il la donne au premier, puis au second diacre assistant.', fiche: 'Paix à chaque diacre assistant : **Pax tecum**', position: 'trone', texte: 'Pax tecum.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux, découvert, pendant la communion du célébrant.',
          position: 'trone',
          actions: []
        },
        'communion-fideles': {
          posture: 'À genoux, découvert ; il se relève une fois le tabernacle refermé.',
          position: 'trone',
          actions: []
        },
        'ablutions': {
          posture: 'Assis au trône.',
          position: 'trone',
          actions: [
            { signal: 'Le célébrant prend la purification.', action: 'Il reprend la calotte.', fiche: 'Calotte remise', position: 'trone', niveau: 'usage' }
          ]
        },
        'postcommunion': {
          posture: 'Debout au trône, découvert.',
          position: 'trone',
          actions: [
            { signal: 'Le célébrant lit l’antienne de communion au coin de l’Épître.', action: 'Il la lit au missel que tient le porte-livre, le porte-bougeoir à côté.', fiche: 'Antienne lue', position: 'trone', texte: 'Communion du jour', voix: 'basse', livre: 'Missel, propre du jour', niveau: 'rubrique' }
          ]
        },
        'renvoi-benediction': {
          posture: 'Au trône ; couvert de la barrette pour la bénédiction.',
          position: 'trone',
          actions: [
            { moment: 'placeat', signal: 'Le célébrant a dit *Placeat*, baisé l’autel et s’est retiré vers le côté de l’Épître, profondément incliné ; le diacre et le sous-diacre se sont agenouillés.', action: 'Il met sa barrette et, couvert, chante la bénédiction, en traçant trois signes de croix sur le peuple.', fiche: 'Couvert de la barrette : bénédiction chantée, trois signes de croix', position: 'trone', texte: 'Sit nomen Domini benedictum. — Adjutorium nostrum in nomine Domini. — Benedicat vos omnipotens Deus, Pater, ✠ et Filius, ✠ et Spiritus ✠ Sanctus.', voix: 'chante', livre: 'Cérémonial des évêques ; Pontifical romain', niveau: 'rubrique', note: 'Le chant comprend *Sit nomen Domini*. Le célébrant ne bénit pas.' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout au trône, découvert ; génuflexion à *Et Verbum caro factum est*.',
          position: 'trone',
          actions: [
            { signal: 'Le célébrant annonce le dernier évangile.', action: 'Il ôte sa barrette, fait les trois petits signes de croix et la génuflexion à *Et Verbum caro factum est*.', fiche: 'Barrette ôtée ; trois petits signes de croix ; génuflexion à *Et Verbum caro factum est*', position: 'trone', niveau: 'rubrique' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout au trône pendant le départ du clergé.',
          position: 'trone',
          actions: [
            { moment: 'reverence', signal: 'Le célébrant et ses ministres, au bas de l’autel, ont fait la révérence à l’autel puis le saluent d’une inclination profonde.', action: 'Il reçoit leur salut et reste au trône pendant leur départ.', fiche: 'Rester au trône', position: 'trone', niveau: 'usage' },
            { signal: 'Le clergé de la messe est sorti.', action: 'Il descend du trône, fait la révérence à l’autel et se retire entre les diacres assistants, le caudataire portant la traîne ; il peut s’arrêter prier devant le Saint-Sacrement.', fiche: 'Révérence ; départ entre les diacres assistants', position: 'nef', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       PRÊTRE ASSISTANT (phase 4a ; réponses V66 à V76)
       ===================================================================== */
    'pretre-assistant': {
      resume: 'Prêtre (de préférence le premier dignitaire du chapitre) qui assiste l’évêque au trône, en habit de chœur, à sa droite. Il lui présente l’eau bénite à son arrivée et la cuiller pour bénir l’encens, l’encense à l’offertoire, reçoit la paix du célébrant à l’autel, la lui porte, puis la donne au sous-diacre.',
      vetements: 'Habit de chœur : soutane, [[rochet]] ou [[surplis]], et la mozette ou la cappa de son rang s’il est chanoine ; [[barrette]]. Il ne porte pas la chape : celle-ci est propre à la messe pontificale.',
      objets: 'La cuiller de la navette, quand il la présente à l’évêque ; l’encensoir, quand il encense l’évêque.',
      placeDebut: 'Avec l’évêque, qu’il accompagne à la porte de l’église ; puis au trône, sur un tabouret à la droite de l’évêque.',
      attention: [
        'Il baise la cuiller puis la main de l’évêque en la présentant, la main puis la cuiller en la reprenant ; de même pour l’aspersoir.',
        'On ne peut pas remplacer le prêtre assistant et les diacres assistants par de simples clercs en surplis.',
        'Il s’assied et se couvre quand l’évêque est assis et couvert ; il se lève et se découvre avec lui.',
        'Il ne lit pas avec l’évêque : il se tient debout près de lui pendant les lectures.',
        'À l’offertoire, c’est lui qui encense l’évêque, de trois coups doubles ; le diacre l’encense ensuite, lui et les diacres assistants.',
        'Il quitte le trône après l’Agnus Dei pour aller recevoir la paix à l’autel ; il salue l’évêque en partant et en revenant. Il donne la paix à l’évêque sans révérence préalable, et le salue ensuite.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, couvert en marchant.',
          position: 'nef',
          actions: [
            { signal: 'Le clergé de la messe est parti vers le sanctuaire.', action: 'Il se rend à la porte de l’église avec l’évêque et les deux diacres assistants.', fiche: 'À la porte de l’église, avec l’évêque', position: 'nef', niveau: 'rubrique' }
          ]
        },
        'entree': {
          posture: 'Debout ; découvert pour l’eau bénite ; à genoux derrière l’évêque au prie-Dieu.',
          position: 'prie-dieu',
          actions: [
            { si: { sans: ['aspersion'] }, signal: 'À la porte ; le cérémoniaire lui donne l’aspersoir.', action: 'Il le présente à l’évêque en baisant l’aspersoir puis sa main ; il le reprend (la main, puis l’aspersoir) quand l’évêque s’est aspergé et a aspergé ceux qui l’entourent, et se signe en recevant l’eau bénite.', fiche: 'Aspersoir présenté, avec baisers ; signe de croix ; aspersoir repris, avec baisers', position: 'nef', niveau: 'rubrique' },
            { signal: 'L’évêque s’avance vers le chœur.', action: 'Il l’accompagne jusqu’au prie-Dieu ; au passage, l’évêque bénit le célébrant et ses ministres.', fiche: 'L’accompagner au prie-Dieu', position: 'prie-dieu', niveau: 'usage' },
            { signal: 'L’évêque prie à genoux au prie-Dieu.', action: 'Il s’agenouille derrière lui et prie.', fiche: 'À genoux derrière lui', position: 'prie-dieu', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, signal: 'L’évêque se relève et va au bas de l’autel.', action: 'Il l’accompagne et se place à sa droite, près des diacres assistants.', fiche: 'À sa droite, près des diacres assistants', position: 'bas-droite-eveque', niveau: 'rubrique' },
            { si: { avec: ['aspersion'] }, signal: 'L’évêque se relève et va au trône.', action: 'Il l’accompagne et prend place sur son tabouret, à la droite de l’évêque.', fiche: 'Au tabouret, à sa droite', position: 'trone-pretre-assistant', niveau: 'usage' }
          ]
        },
        'prieres-bas': {
          posture: 'Debout au bas des marches, à la droite de l’évêque, découvert ; profondément incliné pour le Confiteor.',
          position: 'bas-droite-eveque',
          actions: [
            { si: { avec: ['aspersion'] }, signal: 'Le célébrant, revêtu de la chasuble, est revenu au bas de l’autel ; l’évêque descend du trône.', action: 'Il l’accompagne et se place à sa droite, près des diacres assistants.', fiche: 'À sa droite, près des diacres assistants', position: 'bas-droite-eveque', niveau: 'usage' },
            { moment: 'debut', signal: 'L’évêque commence *In nomine Patris* ; le célébrant lui répond.', action: 'Il se signe ; il ne répond pas à l’évêque : il dit les prières, Confiteor compris, avec les diacres assistants, profondément incliné pour le Confiteor.', fiche: 'Signe de croix ; prières et **Confiteor** avec les diacres assistants, sans répondre à l’évêque', position: 'bas-droite-eveque', niveau: 'rubrique' },
            { signal: 'L’évêque a béni le célébrant et ses ministres et retourne au trône.', action: 'Il l’accompagne et reprend sa place.', fiche: 'Accompagner l’évêque ; reprendre sa place', position: 'trone-pretre-assistant', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout près du trône ; assis et couvert quand l’évêque s’assied.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'Le thuriféraire, venu de l’autel, arrive au trône.', action: 'Il reçoit de lui la navette et la tient ; il présente la cuiller à l’évêque en baisant la cuiller puis sa main, et dit *Benedicite, pater reverendissime* ; il la reprend (la main, puis la cuiller) quand l’encens est bénit et rend la navette au thuriféraire.', fiche: 'Navette ; cuiller, avec baisers : **Benedicite, pater reverendissime** ; navette rendue', position: 'trone-pretre-assistant', texte: 'Benedicite, pater reverendissime.', voix: 'basse', livre: 'Cérémonial des évêques', niveau: 'rubrique' },
            { signal: 'L’évêque lit l’introït au missel que tient le porte-livre.', action: 'Il ne lit pas avec lui : il se tient debout près de lui, à sa droite.', fiche: 'Debout à sa droite, sans lire', position: 'trone-pretre-assistant', niveau: 'rubrique' },
            { signal: 'L’évêque dit le Kyrie.', action: 'Il le dit de mémoire avec lui et les diacres assistants.', fiche: '**Kyrie**, avec lui', position: 'trone-pretre-assistant', texte: 'Kyrie, eleison…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'assis', signal: 'L’évêque s’assied.', action: 'Il s’assied sur son tabouret et se couvre ; il se découvre et se lève avec l’évêque.', fiche: 'S’asseoir, barrette ; se lever avec lui', position: 'trone-pretre-assistant', niveau: 'usage' }
          ]
        },
        'gloria': {
          posture: 'Debout près du trône pendant la récitation ; assis et couvert pendant le chant.',
          position: 'trone-pretre-assistant',
          actions: [
            { moment: 'montee', signal: 'Le célébrant entonne le Gloria.', action: 'Il le dit avec l’évêque, à voix basse, en se signant à *Cum Sancto Spiritu*, et s’assied, couvert, quand l’évêque s’assied.', fiche: '**Gloria**, à voix basse ; signe de croix à la fin ; s’asseoir avec lui', position: 'trone-pretre-assistant', texte: 'Gloria in excelsis Deo…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'collecte': {
          posture: 'Debout près du trône, découvert.',
          position: 'trone-pretre-assistant',
          actions: []
        },
        'epitre': {
          posture: 'Assis et couvert pendant l’épître ; debout quand le sous-diacre vient au trône et pendant que l’évêque lit le graduel, sans lire avec lui.',
          position: 'trone-pretre-assistant',
          actions: []
        },
        'evangile': {
          posture: 'Debout près du trône, découvert, tourné vers le diacre pendant l’évangile.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'Le thuriféraire arrive au trône.', action: 'Il reçoit la navette et présente la cuiller à l’évêque (*Benedicite, pater reverendissime*), avec les mêmes baisers qu’à l’introït.', fiche: 'Navette ; cuiller, avec baisers : **Benedicite, pater reverendissime**', position: 'trone-pretre-assistant', texte: 'Benedicite, pater reverendissime.', voix: 'basse', livre: 'Cérémonial des évêques', niveau: 'rubrique' },
            { moment: 'chant', signal: 'Le diacre chante l’évangile.', action: 'Il se signe à *Sequentia*, incline la tête au saint Nom et fait la génuflexion avec l’évêque si le texte le demande.', fiche: 'Trois petits signes de croix ; inclination de tête au saint Nom', position: 'trone-pretre-assistant', niveau: 'rubrique' }
          ]
        },
        'credo': {
          posture: 'Debout près du trône pendant la récitation ; assis et couvert pendant le chant.',
          position: 'trone-pretre-assistant',
          actions: [
            { moment: 'montee', signal: 'Le célébrant entonne le Credo.', action: 'Il le dit avec l’évêque et fait la génuflexion avec lui de *Et incarnatus est* à *homo factus est* ; assis, il se découvre et s’incline quand le chœur chante ces mots.', fiche: '**Credo**, avec lui ; génuflexion : **Et incarnatus est** ; assis au chant : découvert, incliné', position: 'trone-pretre-assistant', texte: 'Credo in unum Deum…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'offertoire': {
          posture: 'Assis près du trône ; debout pour la bénédiction de l’encens, pour encenser l’évêque et pour être encensé.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'Le diacre a baisé la main de l’évêque ; le thuriféraire, qui l’a suivi, est devant le trône.', action: 'Il reçoit la navette et présente la cuiller à l’évêque (*Benedicite, pater reverendissime*), avec les baisers d’usage.', fiche: 'Navette ; cuiller, avec baisers : **Benedicite, pater reverendissime**', position: 'trone-pretre-assistant', texte: 'Benedicite, pater reverendissime.', voix: 'basse', livre: 'Cérémonial des évêques', niveau: 'rubrique' },
            { signal: 'Le célébrant a été encensé ; le diacre apporte l’encensoir au trône et fait la génuflexion devant l’évêque.', action: 'Il l’attend devant le trône et reçoit de lui l’encensoir ; l’évêque s’étant levé, il le salue d’une inclination profonde, l’encense de trois coups doubles et le salue de nouveau ; l’évêque le bénit. Il rend l’encensoir au diacre et regagne sa place.', fiche: 'Encensoir reçu ; évêque encensé : trois coups doubles, inclination profonde avant et après ; encensoir rendu', position: 'devant-trone', niveau: 'rubrique' },
            { signal: 'Revenu à sa place ; le diacre se tourne vers lui avec l’encensoir.', action: 'Debout, il reçoit deux coups doubles, en s’inclinant avant et après.', fiche: 'Debout ; encensé : deux coups doubles, inclination de tête avant et après', position: 'trone-pretre-assistant', niveau: 'rubrique' }
          ]
        },
        'lavabo': {
          posture: 'Assis près du trône.',
          position: 'trone-pretre-assistant',
          actions: []
        },
        'preface-sanctus': {
          posture: 'Debout près du trône, découvert ; à genoux après le Sanctus.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'L’évêque s’agenouille après le Sanctus.', action: 'Il s’agenouille à sa place.', fiche: 'À genoux', position: 'trone-pretre-assistant', niveau: 'usage' }
          ]
        },
        'canon-avant': {
          posture: 'À genoux à sa place.',
          position: 'trone-pretre-assistant',
          actions: []
        },
        'consecration': {
          posture: 'À genoux à sa place ; incliné aux élévations.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'L’évêque se relève après l’élévation du calice.', action: 'Il se relève avec lui.', fiche: 'Debout', position: 'trone-pretre-assistant', niveau: 'usage' }
          ]
        },
        'canon-fin': {
          posture: 'Debout près du trône.',
          position: 'trone-pretre-assistant',
          actions: []
        },
        'pater-agnus': {
          posture: 'Debout ; à l’autel, à la droite du célébrant, pour recevoir la paix ; puis au trône, où il la donne à l’évêque, puis au sous-diacre, *in plano* devant le trône.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'oraisons', signal: 'L’Agnus Dei achevé.', action: 'Il salue l’évêque d’une inclination profonde, va à l’autel et monte à la droite du célébrant, le diacre se retirant un peu ; il fait la génuflexion.', fiche: 'Inclination profonde à l’évêque ; à l’autel, à droite du célébrant ; génuflexion', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Le célébrant a dit la première oraison avant la communion.', action: 'Il baise l’autel avec lui, hors du corporal, et reçoit de lui la paix (*Pax tecum* — *Et cum spiritu tuo*), les mains sous les coudes du célébrant ; il s’incline vers lui, fait la génuflexion et descend.', fiche: 'Baiser de l’autel avec lui ; paix reçue : **Et cum spiritu tuo** ; génuflexion', position: 'marchepied-droite', texte: 'Et cum spiritu tuo.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { signal: 'Arrivé devant le trône.', action: 'Sans révérence préalable, il donne la paix à l’évêque (*Pax tecum*), puis le salue d’une inclination profonde. L’évêque la donne lui-même aux deux diacres assistants.', fiche: 'Paix à l’évêque, sans révérence avant : **Pax tecum** ; inclination profonde', position: 'devant-trone', texte: 'Pax tecum.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { signal: 'L’évêque a donné la paix aux diacres assistants.', action: 'Il donne la paix (*Pax tecum*) au sous-diacre, qui l’attend *in plano* devant le trône et la portera au chœur.', fiche: 'Paix au sous-diacre : **Pax tecum**', position: 'devant-trone', texte: 'Pax tecum.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique', note: 'S’il est chanoine, la paix lui est donnée à sa stalle, au chœur.' },
            { moment: 'paix-donnee', signal: 'Paix donnée au sous-diacre.', action: 'Il la donne au premier cérémoniaire (*Pax tecum*), qui la porte aux servants du trône, puis regagne sa place.', fiche: 'Paix au premier cérémoniaire : **Pax tecum**', position: 'devant-trone', texte: 'Pax tecum.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'usage' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux à sa place.',
          position: 'trone-pretre-assistant',
          actions: []
        },
        'communion-fideles': {
          posture: 'À genoux à sa place jusqu’à la fermeture du tabernacle.',
          position: 'trone-pretre-assistant',
          actions: []
        },
        'ablutions': {
          posture: 'Assis près du trône.',
          position: 'trone-pretre-assistant',
          actions: []
        },
        'postcommunion': {
          posture: 'Debout près du trône.',
          position: 'trone-pretre-assistant',
          actions: []
        },
        'renvoi-benediction': {
          posture: 'Debout près du trône, découvert, profondément incliné pour la bénédiction.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'L’évêque donne la bénédiction.', action: 'Debout à sa place, profondément incliné, il la reçoit.', fiche: 'Debout, inclination profonde', position: 'trone-pretre-assistant', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout près du trône ; génuflexion à *Et Verbum caro factum est*.',
          position: 'trone-pretre-assistant',
          actions: []
        },
        'retour-sacristie': {
          posture: 'Debout ; il accompagne l’évêque.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'L’évêque quitte le trône après le départ du clergé de la messe.', action: 'Il l’accompagne jusqu’à la sortie, un peu en arrière.', fiche: 'L’accompagner, un peu en arrière', position: 'nef', niveau: 'usage' }
          ]
        }
      }
    }
,

    /* =====================================================================
       CÉRÉMONIAIRE (messe solennelle)
       ===================================================================== */
    'ceremoniaire': {
      resume: 'Le cérémoniaire dirige la cérémonie : il prévient chaque mouvement des ministres et des servants par un signe discret. À la messe solennelle, c’est le diacre qui présente la navette et l’encensoir et qui encense le célébrant ; le cérémoniaire remet les livres aux ministres, reçoit les barrettes, se tient près du missel quand le diacre n’y est pas, accompagne le sous-diacre et le diacre à l’épître et à l’évangile, ôte le voile huméral, accompagne la paix et donne la paix aux servants.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Aucun en entrant. Il prépare le missel, l’[[epistolier|épistolier]], l’[[evangeliaire|évangéliaire]] et la crédence avant la messe.',
      placeDebut: 'Sacristie, devant le sous-diacre.',
      attention: [
        'Il connaît toute la cérémonie et prévient chaque mouvement par un signe discret (inclination, geste de la main), sans parler.',
        'Il laisse au diacre ce qui lui revient : navette, encensoir, encensement du célébrant, patène, calice. Il ne touche pas le calice.',
        'Il veille au chemin le plus court pour aller à la banquette et au plus long pour en revenir ; il avertit les ministres de se lever à *Cum Sancto Spiritu* et à *Et vitam venturi*, et de se découvrir aux inclinations.',
        'Génuflexion toujours *in plano* quand il passe devant le milieu, sauf quand il accompagne les ministres sur le marchepied.',
        'Paix : il la reçoit du sous-diacre (après le chœur, ou aussitôt s’il n’y a pas de clergé au chœur) et la porte au thuriféraire, à la crédence ; les porte-flambeaux ne la reçoivent pas, ni les acolytes quand ils tiennent les flambeaux.',
        { si: { roleAbsent: 'porte-flambeau-1' }, texte: 'Les acolytes tiennent les flambeaux de la consécration à la communion : le cérémoniaire et le thuriféraire font alors leur service (clochette, voile huméral, burettes).' },
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée du clergé.', action: 'Il revêt la soutane et le surplis ; il marque le missel (introït, oraisons, préface, communion, postcommunion) et le pose fermé au coin de l’Épître ; il marque l’épistolier et l’évangéliaire et les pose sur la crédence, avec le calice préparé, le voile huméral, les burettes, le bassin et le manuterge ; il fait ôter de l’autel tout ce qui ne sert pas à la messe.', fiche: 'Missel marqué, fermé au coin de l’Épître ; crédence : épistolier, évangéliaire, calice, voile huméral, burettes, bassin', position: 'sacristie', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, signal: 'Missel préparé.', action: 'Il fait préparer le bénitier et l’aspersoir, que le thuriféraire portera ; il dépose à la banquette la chasuble et le manipule du célébrant et les manipules des ministres, et prépare le livre (ou le carton) des versets et de l’oraison.', fiche: 'Bénitier ; chasuble et manipules à la banquette ; livre des versets', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le clergé s’habille.', action: 'Il aide les ministres à s’habiller si besoin, puis leur présente les barrettes.', fiche: false, position: 'sacristie', niveau: 'usage' },
            { signal: 'Tous sont prêts, chacun à sa place dans la procession.', action: 'Il donne le signal par une inclination à la croix de la sacristie, que tous font avec lui ; puis il fait signe au thuriféraire de partir.', fiche: 'Salut de la croix ; faire partir le thuriféraire', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-cote-epitre',
          actions: [
            { si: { sans: ['aspersion'] }, moment: 'depart', signal: 'La procession part.', action: 'Il marche devant le sous-diacre, mains jointes.', fiche: false, position: 'bas-milieu', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, moment: 'depart', signal: 'La procession part.', action: 'Il marche devant le célébrant et ses ministres, mains jointes.', fiche: false, position: 'bas-milieu', niveau: 'usage' },
            { moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se range du côté de l’Épître, reçoit du diacre les barrettes et fait la génuflexion *in plano* avec les ministres ; il porte les barrettes à la banquette.', fiche: 'Côté Épître : barrettes reçues du diacre ; génuflexion *in plano* ; barrettes à la banquette', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: false, sans: ['aspersion'] }, moment: 'places', signal: 'Barrettes posées.', action: 'Il revient s’agenouiller *in plano*, du côté de l’Épître, un peu en arrière du diacre.', fiche: 'À genoux *in plano*, côté Épître, derrière le diacre', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { eveque: false, avec: ['aspersion'] }, moment: 'places', signal: 'Barrettes posées.', action: 'Après l’aspersion, il revient s’agenouiller *in plano*, du côté de l’Épître, un peu en arrière du diacre.', fiche: 'Après l’aspersion, à genoux *in plano*, côté Épître, derrière le diacre', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { eveque: true }, moment: 'places', signal: 'Barrettes posées ; le clergé attend l’évêque, debout à la banquette.', action: 'Il se tient debout près de la banquette ; quand l’évêque arrive devant la banquette et bénit le clergé, il fait la génuflexion simple à l’évêque.', fiche: 'Près de la banquette ; génuflexion à l’évêque à la bénédiction', position: 'pres-banquette', niveau: 'usage', note: 'Le clergé de la messe arrive le premier et attend l’évêque à la banquette. Génuflexion des servants à l’évêque.' },
            { si: { eveque: true, sans: ['aspersion'] }, signal: 'L’évêque se relève du prie-Dieu et va au bas de l’autel.', action: 'Il précède le célébrant et ses ministres au bas de l’autel, fait la génuflexion *in plano* avec eux et s’agenouille du côté de l’Évangile.', fiche: 'Précéder le célébrant ; génuflexion *in plano* ; à genoux, côté Évangile', position: 'bas-cote-evangile', niveau: 'rubrique', note: 'Le second cérémoniaire est du côté de l’Évangile, le premier du côté de l’Épître.' },
            { si: { eveque: true, avec: ['aspersion'] }, signal: 'L’évêque se relève du prie-Dieu et va au trône.', action: 'Il précède le clergé au bas de l’autel, fait la génuflexion *in plano* avec lui et s’agenouille du côté de l’Évangile pour l’aspersion.', fiche: 'Précéder le clergé ; génuflexion *in plano* ; à genoux, côté Évangile', position: 'bas-cote-evangile', niveau: 'usage' }
          ]
        },
        'prieres-bas': {
          posture: { sansEveque: 'À genoux *in plano*, du côté de l’Épître.', avecEveque: 'À genoux *in plano*, du côté de l’Évangile (le premier cérémoniaire est du côté de l’Épître).' },
          position: { sansEveque: 'bas-cote-epitre', avecEveque: 'bas-cote-evangile' },
          actions: [
            { si: { eveque: false }, moment: 'debut', signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'Il se signe avec lui ; il s’incline profondément pendant les deux Confiteor et se signe à *Indulgentiam*.', fiche: 'Signe de croix ; inclination profonde aux deux Confiteor', position: 'bas-cote-epitre', niveau: 'usage', note: 'Ce sont les ministres qui répondent.' },
            { si: { eveque: true }, moment: 'debut', signal: 'L’évêque se signe : *In nomine Patris…*', action: 'Il se signe avec lui ; il s’incline profondément pendant les deux Confiteor et se signe à *Indulgentiam*.', fiche: 'Signe de croix ; inclination profonde aux deux Confiteor', position: 'bas-cote-evangile', niveau: 'rubrique', note: 'Le célébrant seul répond à l’évêque ; second cérémoniaire du côté de l’Évangile.' },
            { si: { eveque: false }, moment: 'montee', signal: 'Le célébrant dit *Oremus* et monte à l’autel.', action: 'Il se lève et fait signe au thuriféraire (et au naviculaire) de monter ; il se place sur les marches, au coin de l’Épître.', fiche: 'Signe au thuriféraire ; au coin de l’Épître, sur les marches', position: 'coin-epitre-marches', niveau: 'usage' },
            { si: { eveque: true }, moment: 'montee', signal: 'L’évêque a béni le célébrant et ses ministres ; le célébrant monte à l’autel.', action: 'Il se lève et fait signe au thuriféraire (et au naviculaire) d’aller au trône ; il se place sur les marches, au coin de l’Épître.', fiche: 'Thuriféraire au trône ; au coin de l’Épître, sur les marches', position: 'coin-epitre-marches', niveau: 'usage', note: 'L’évêque bénit l’encens au trône.' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout au coin de l’Épître ; près de la banquette pendant que le clergé est assis.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'encensement-autel', signal: 'Le célébrant encense l’autel.', action: 'Pendant l’encensement de la croix, il ôte le missel avec son pupitre et le tient, debout sur les marches, pendant que le célébrant encense le côté de l’Épître ; puis il le remet en place.', fiche: 'Missel ôté pendant la croix, replacé après le côté Épître', position: 'coin-epitre-marches', niveau: 'rubrique', note: 'Il peut en charger le thuriféraire.' },
            { moment: 'introit', signal: 'Le diacre a encensé le célébrant.', action: 'Au coin de l’Épître, il indique l’introït au célébrant et se tient près du missel pendant l’introït et le Kyrie.', fiche: 'Introït indiqué ; près du missel', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'assis', signal: 'Le clergé va s’asseoir pendant le Kyrie chanté.', action: 'Il le précède à la banquette, présente au diacre la barrette du célébrant, puis celles des ministres ; il se tient debout près de la banquette, mains jointes.', fiche: 'Le précéder ; barrettes présentées au diacre, le célébrant d’abord', position: 'pres-banquette', niveau: 'usage' },
            { si: { eveque: true }, signal: 'Le clergé va à la banquette ou en revient.', action: 'Il l’avertit de saluer l’évêque d’une inclination profonde en passant devant le trône ou en s’en éloignant, et fait lui-même la génuflexion simple à l’évêque.', fiche: 'Avertir de saluer l’évêque ; génuflexion à l’évêque', position: 'pres-banquette', niveau: 'rubrique', note: 'Le cérémoniaire laïc fait la génuflexion à l’évêque.' },
            { moment: 'retour', signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il avertit les ministres d’une inclination, reçoit les barrettes et les pose sur la banquette ; il précède le clergé par le chemin le plus long et fait la génuflexion *in plano* avec lui au bas des marches.', fiche: 'Avertir ; barrettes ; précéder le clergé par le plus long, génuflexion', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'gloria': {
          posture: 'Debout *in plano*, du côté de l’Épître ; près de la banquette pendant que le clergé est assis.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'montee', signal: 'Le célébrant entonne le Gloria.', action: 'Il fait signe aux ministres de monter à ses côtés à *Deo* ; il s’incline aux mêmes mots que le clergé.', fiche: 'Signe aux ministres de monter', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'assis', signal: 'Gloria achevé à voix basse.', action: 'Il précède le clergé à la banquette par le chemin le plus court et présente les barrettes comme au Kyrie.', fiche: 'Précéder le clergé, par le plus court ; barrettes', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'inclinations', signal: 'Le chœur chante *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram*.', action: 'Il incline la tête vers l’autel et avertit au besoin le clergé de se découvrir.', fiche: 'Inclination de tête ; avertir le clergé de se découvrir', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'retour', signal: 'Le chœur commence *Cum Sancto Spiritu*.', action: 'Il se signe ; il avertit le clergé, reçoit les barrettes et le précède par le chemin le plus long.', fiche: 'Signe de croix ; avertir ; barrettes ; précéder le clergé par le plus long', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'collecte': {
          posture: 'Debout au coin de l’Épître, sur les marches.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'oraisons', signal: 'Le célébrant chante les oraisons.', action: 'Il lui indique les oraisons au missel et tourne les pages ; il incline la tête à *Oremus* et au nom de Jésus.', fiche: 'Oraisons indiquées ; pages', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'derniere-oraison', signal: 'Le célébrant chante la dernière oraison.', action: 'Il prend l’épistolier à la crédence et le remet au sous-diacre ; il l’accompagne au milieu, fait la génuflexion avec lui *in plano* et revient avec lui au lieu de l’épître.', fiche: 'Épistolier au sous-diacre ; l’accompagner (génuflexion au milieu) au lieu de l’épître', position: 'derriere-epitre-plano', niveau: 'rubrique' }
          ]
        },
        'epitre': {
          posture: 'Debout *in plano*, à la gauche du sous-diacre, un peu en arrière.',
          position: 'derriere-epitre-plano',
          actions: [
            { moment: 'epitre', signal: 'Le sous-diacre chante l’épître ; le célébrant et le diacre vont à la banquette.', action: 'Il reste à la gauche du sous-diacre pendant le chant et s’incline ou fait la génuflexion avec lui aux mots qui le demandent.', fiche: 'À gauche du sous-diacre', position: 'derriere-epitre-plano', niveau: 'usage' },
            { si: { eveque: false }, moment: 'fin-epitre', signal: 'Épître achevée.', action: 'Il avertit le clergé de revenir à l’autel, puis accompagne le sous-diacre au milieu (génuflexion *in plano*) et au coin de l’Épître pour la bénédiction.', fiche: 'Avertir le clergé ; avec le sous-diacre au milieu (génuflexion), puis au coin de l’Épître', position: 'coin-epitre-marches', niveau: 'usage' },
            { si: { eveque: true }, moment: 'fin-epitre', signal: 'Épître achevée ; le sous-diacre ferme le livre.', action: 'Il avertit le clergé de revenir à l’autel ; il accompagne le sous-diacre au milieu (génuflexion *in plano*), puis au trône ; il fait la génuflexion à l’évêque quand le sous-diacre le salue, se tient à côté pendant la bénédiction et revient avec lui au milieu (génuflexion *in plano*).', fiche: 'Avertir le clergé ; avec le sous-diacre : génuflexion au milieu, trône (génuflexion à l’évêque), génuflexion au milieu', position: 'devant-trone', niveau: 'usage', note: 'Le sous-diacre est béni par l’évêque, au trône.' },
            { moment: 'graduel', signal: 'Le sous-diacre a reçu la bénédiction.', action: 'Il reçoit de lui l’épistolier et le rapporte à la crédence ; il y présente au diacre l’évangéliaire fermé.', fiche: 'Épistolier à la crédence ; évangéliaire au diacre', position: 'credence', niveau: 'rubrique', note: 'Le sous-diacre rend le livre au cérémoniaire ou à un acolyte.' }
          ]
        },
        'evangile': {
          posture: 'Debout ; au lieu de l’évangile pendant le chant.',
          position: 'lieu-evangile',
          actions: [
            { si: { eveque: false }, moment: 'imposition', signal: 'Le diacre a posé l’évangéliaire sur l’autel ; le célébrant vient au milieu.', action: 'Il fait monter le thuriféraire (et le naviculaire) pour l’imposition de l’encens, puis fait prendre leurs chandeliers aux acolytes.', fiche: 'Faire monter le thuriféraire ; chandeliers aux acolytes', position: 'coin-epitre-marches', niveau: 'usage' },
            { si: { eveque: true }, moment: 'imposition', signal: 'Vers la fin du graduel, le diacre a posé l’évangéliaire sur l’autel.', action: 'Il avertit le diacre d’aller au trône baiser la main de l’évêque et y envoie à sa suite le thuriféraire (et le naviculaire) pour l’imposition de l’encens ; puis il fait prendre leurs chandeliers aux acolytes.', fiche: 'Diacre, puis thuriféraire, au trône ; chandeliers aux acolytes', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'procession', signal: 'Le diacre a reçu la bénédiction du célébrant.', action: 'Il range au bas des marches, au milieu, le thuriféraire, les acolytes, le sous-diacre et le diacre ; tous font la génuflexion ensemble ; il les conduit au lieu de l’évangile.', fiche: 'Ranger le cortège : thuriféraire, acolytes, sous-diacre, diacre ; génuflexion ; le conduire', position: 'bas-milieu', niveau: 'usage' },
            { si: { eveque: true }, moment: 'benediction', signal: '*Munda cor meum* dit ; le diacre prend le livre et descend avec le sous-diacre.', action: 'Il range au bas des marches, au milieu, le thuriféraire (revenu du trône), les acolytes, le sous-diacre et le diacre ; tous font la génuflexion ; il les conduit au trône dans cet ordre : thuriféraire, acolytes, sous-diacre, diacre en dernier. Il fait la génuflexion à l’évêque et s’agenouille avec les servants pendant que le diacre demande et reçoit la bénédiction ; puis il les conduit au lieu de l’évangile.', fiche: 'Ranger le cortège : thuriféraire, acolytes, sous-diacre, diacre ; génuflexion ; au trône : génuflexion, à genoux ; au lieu de l’évangile', position: 'devant-trone', niveau: 'rubrique' },
            { moment: 'annonce', signal: 'Arrivés au lieu de l’évangile.', action: 'Il se place à la droite du diacre (le thuriféraire à la gauche du diacre, un peu en retrait ; les acolytes en face, le sous-diacre entre eux).', fiche: 'À droite du diacre', position: 'lieu-evangile-ceremoniaire', niveau: 'rubrique' },
            { moment: 'encensement-livre', signal: 'Le chœur a répondu *Gloria tibi, Domine*.', action: 'Il reçoit du thuriféraire l’encensoir fermé et le présente au diacre (le haut des chaînes dans la main gauche du diacre, le bas dans sa main droite) ; après l’encensement du livre, il le reprend et le rend au thuriféraire.', fiche: 'Encensoir au diacre ; puis rendu au thuriféraire', position: 'lieu-evangile-ceremoniaire', niveau: 'rubrique' },
            { moment: 'chant', signal: 'Le diacre chante l’évangile.', action: 'Il se tient mains jointes, tourné vers le livre ; il incline la tête au nom de Jésus et tourne la page au besoin.', fiche: 'Tourné vers le livre ; page', position: 'lieu-evangile-ceremoniaire', niveau: 'usage' },
            { si: { eveque: false }, moment: 'baiser-livre', signal: 'Fin de l’évangile.', action: 'Il revient avec les servants au milieu (génuflexion *in plano*) ; il reçoit l’évangéliaire du sous-diacre après le baiser du célébrant et le rapporte à la crédence.', fiche: 'Au milieu, génuflexion ; évangéliaire à la crédence', position: 'credence', niveau: 'usage' },
            { si: { eveque: true }, moment: 'baiser-livre', signal: 'Fin de l’évangile ; le sous-diacre porte le livre à l’évêque.', action: 'Il revient avec les servants au milieu (génuflexion *in plano*) ; quand le sous-diacre, ayant fait baiser le livre à l’évêque, revient au milieu, il reçoit de lui l’évangéliaire et le rapporte à la crédence.', fiche: 'Au milieu, génuflexion ; évangéliaire à la crédence', position: 'credence', niveau: 'rubrique', note: 'Le livre est porté à l’évêque, non au célébrant.' }
          ]
        },
        'credo': {
          posture: 'Debout *in plano*, du côté de l’Épître ; près de la banquette pendant que le clergé est assis.',
          position: 'pres-banquette',
          actions: [
            { moment: 'montee', signal: 'Le célébrant entonne le Credo.', action: 'Il fait signe aux ministres de monter ; il fait la génuflexion *in plano* de *Et incarnatus est* à *homo factus est* avec le clergé qui récite.', fiche: 'Signe aux ministres de monter ; génuflexion *in plano* à *Et incarnatus est*', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'assis', signal: 'Credo achevé à voix basse.', action: 'Il précède le clergé à la banquette et présente les barrettes.', fiche: 'Précéder le clergé ; barrettes', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'incarnatus', signal: 'Le chœur chante *Et incarnatus est… et homo factus est*.', action: 'Il s’agenouille sur place (ou s’incline profondément) et avertit le clergé de se découvrir.', fiche: 'À genoux, ou inclination profonde ; avertir le clergé de se découvrir', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'corporal', signal: 'Le diacre se lève pour aller étendre le corporal.', action: 'Il l’accompagne à la crédence et lui présente la bourse.', fiche: 'Bourse au diacre, à la crédence', position: 'credence', niveau: 'usage' },
            { moment: 'retour', signal: 'Le chœur commence *Et vitam venturi saeculi*.', action: 'Il avertit le clergé, reçoit les barrettes et le précède par le chemin le plus long.', fiche: 'Avertir ; barrettes ; précéder le clergé par le plus long', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'Debout, du côté de l’Épître.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'oremus', signal: 'Le célébrant chante *Oremus*.', action: 'Il fait signe au sous-diacre d’aller à la crédence et au premier acolyte de lui poser le voile huméral.', fiche: 'Sous-diacre à la crédence : voile huméral', position: 'credence', niveau: 'usage' },
            { si: { eveque: false }, moment: 'imposition', signal: 'Le célébrant a dit *Veni, sanctificator*.', action: 'Il fait monter le thuriféraire (et le naviculaire) à la droite du diacre.', fiche: 'Faire monter le thuriféraire', position: 'coin-epitre-marches', niveau: 'usage' },
            { si: { eveque: true }, signal: 'Le célébrant a offert le calice.', action: 'Il envoie le thuriféraire (et le naviculaire) au trône pour l’imposition de l’encens.', fiche: 'Thuriféraire au trône', position: 'coin-epitre-marches', niveau: 'usage', note: 'L’évêque bénit l’encens au trône.' },
            { moment: 'encensement-oblats', signal: 'Le célébrant encense l’autel.', action: 'Pendant l’encensement de la croix, il ôte le missel avec son pupitre et le tient, debout sur les marches, pendant que le célébrant encense le côté de l’Épître ; puis il le remet en place.', fiche: 'Missel ôté pendant la croix, replacé après le côté Épître', position: 'coin-epitre-marches', niveau: 'rubrique', note: 'Il peut en charger le thuriféraire.' },
            { moment: 'encensement-ceremoniaire', signal: 'Le thuriféraire, ayant encensé le diacre et le sous-diacre, se tourne vers lui.', action: 'Il le salue d’une inclination de tête, reçoit un coup simple d’encensoir et le salue de nouveau.', fiche: 'Salut ; encensé : un coup simple', position: 'bas-cote-epitre', niveau: 'usage', note: 'Un coup simple.' }
          ]
        },
        'lavabo': {
          posture: 'Debout *in plano*, du côté de l’Épître.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'lavabo', signal: 'Les acolytes font le lavabo.', action: 'Il veille à ce qu’ils se présentent au coin de l’Épître dès que le célébrant y arrive.', fiche: false, position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'retour-milieu', signal: 'Le célébrant revient au milieu.', action: 'Il monte près du missel, à la gauche du célébrant, pour lui indiquer la secrète et la préface jusqu’à ce que le diacre y vienne.', fiche: 'Au missel, à sa gauche : secrète, préface', position: 'marchepied-gauche', niveau: 'usage' }
          ]
        },
        'preface-sanctus': {
          posture: 'Debout près du missel, puis *in plano* du côté de l’Épître ; à genoux au Sanctus.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'preface', signal: 'Le célébrant chante la préface.', action: 'Il tourne les pages au besoin, puis, à la fin de la préface, laisse la place au diacre, fait la génuflexion et descend du côté de l’Épître.', fiche: 'Place au diacre ; génuflexion ; descendre côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { rolePresent: 'porte-flambeau-1' }, moment: 'preface', signal: 'Le célébrant commence la préface.', action: 'Il fait signe aux porte-flambeaux d’aller chercher les flambeaux, et au thuriféraire de préparer l’encensoir.', fiche: 'Envoyer les porte-flambeaux et le thuriféraire', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'preface', signal: 'Le célébrant commence la préface.', action: 'Il fait signe aux acolytes d’aller chercher les flambeaux, et au thuriféraire de préparer l’encensoir.', fiche: 'Envoyer les acolytes et le thuriféraire', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'sanctus', signal: 'Le chœur commence le Sanctus.', action: 'Il s’agenouille du côté de l’Épître.', fiche: 'À genoux, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'sanctus', signal: 'Le célébrant dit le Sanctus (les acolytes tiennent les flambeaux).', action: 'Il agite la [[clochette]], le plus souvent trois fois.', fiche: 'Trois coups de clochette', position: 'bas-cote-epitre', niveau: 'rubrique', note: 'Sonnerie au Sanctus : rubrique ; le cérémoniaire sonne parce que les acolytes tiennent les flambeaux.' }
          ]
        },
        'canon-avant': {
          posture: 'À genoux *in plano*, du côté de l’Épître.',
          position: 'bas-cote-epitre',
          actions: [
            { si: { unDesRoles: ['naviculaire'] }, moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur*.', action: 'Il s’agenouille *in plano*, du côté de l’Épître ; c’est le naviculaire qui met l’encens dans l’encensoir pour l’élévation.', fiche: 'À genoux *in plano*, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { aucunDesRoles: ['naviculaire'], rolePresent: 'porte-flambeau-1' }, moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur*.', action: 'Il s’agenouille *in plano*, du côté de l’Épître ; c’est le premier acolyte qui met l’encens dans l’encensoir pour l’élévation.', fiche: 'À genoux *in plano*, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur*.', action: 'Il met de l’encens dans l’encensoir que lui présente le thuriféraire, sans bénédiction (le thuriféraire lui tient la navette), et s’agenouille *in plano*, du côté de l’Épître ; faute de naviculaire, et le premier acolyte tenant un flambeau, c’est lui qui met l’encens.', fiche: 'Encens dans l’encensoir ; à genoux *in plano*, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'consecration': {
          posture: 'À genoux *in plano*, du côté de l’Épître, à la gauche du thuriféraire.',
          position: 'bas-cote-epitre',
          actions: [
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'elevation-hostie', signal: 'Le célébrant fait la génuflexion, élève l’hostie, puis refait la génuflexion ; de même pour le calice.', action: 'Il donne un coup de clochette à chacun de ces moments.', fiche: 'Un coup de clochette à chacune', position: 'bas-cote-epitre', niveau: 'rubrique', note: 'Les acolytes tiennent les flambeaux.' },
            { moment: 'elevation-hostie', signal: 'Élévations de l’hostie et du calice.', action: 'Il s’incline profondément pendant les génuflexions du célébrant et regarde l’hostie, puis le calice, élevés.', fiche: false, position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'fin', signal: 'Après l’élévation du calice.', action: 'Il se lève et se tient debout du côté de l’Épître.', fiche: false, position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'canon-fin': {
          posture: 'Debout *in plano*, du côté de l’Épître.',
          position: 'bas-cote-epitre',
          actions: []
        },
        'pater-agnus': {
          posture: 'Debout *in plano*, du côté de l’Épître.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'dimitte', signal: 'Le célébrant chante *Et dimitte nobis debita nostra* ; le sous-diacre monte avec la patène.', action: 'Il monte derrière lui, lui ôte le voile huméral quand il a remis la patène au diacre, le plie et le porte à la crédence.', fiche: 'Voile huméral ôté au sous-diacre ; à la crédence', position: 'credence', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'paix-sous-diacre', signal: 'Le diacre a donné la paix au sous-diacre.', action: 'S’il y a du clergé au chœur, il accompagne le sous-diacre qui porte la paix, à sa gauche, et lui indique l’ordre (le plus digne d’abord ; sinon rang par rang).', fiche: 'Accompagner le sous-diacre au chœur, à sa gauche', position: 'bas-cote-evangile', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'paix-sous-diacre', signal: 'Le prêtre assistant a donné la paix au sous-diacre, devant le trône.', action: 'S’il y a du clergé au chœur, il accompagne le sous-diacre qui porte la paix, à sa gauche, et lui indique l’ordre (le plus digne d’abord ; sinon rang par rang).', fiche: 'Accompagner le sous-diacre au chœur, à sa gauche', position: 'bas-cote-evangile', niveau: 'rubrique', note: 'Le second cérémoniaire accompagne le sous-diacre.' },
            { si: { eveque: false }, moment: 'paix-choeur', signal: 'Paix portée au chœur (ou, sans clergé au chœur, aussitôt reçue par le sous-diacre).', action: 'Il reçoit la paix du sous-diacre (*Pax tecum* — *Et cum spiritu tuo*) ; il la porte directement au thuriféraire, à la crédence : il pose les mains sur ses épaules et dit *Pax tecum*.', fiche: '**Et cum spiritu tuo** ; paix au thuriféraire : **Pax tecum**', position: 'credence', texte: 'Et cum spiritu tuo. — Pax tecum.', voix: 'basse', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Le sous-diacre a donné la paix au diacre, à la droite du célébrant.', action: 'Il reçoit la paix du sous-diacre (*Pax tecum* — *Et cum spiritu tuo*) ; il la porte directement au thuriféraire, à la crédence : il pose les mains sur ses épaules et dit *Pax tecum*.', fiche: '**Et cum spiritu tuo** ; paix au thuriféraire : **Pax tecum**', position: 'credence', texte: 'Et cum spiritu tuo. — Pax tecum.', voix: 'basse', niveau: 'rubrique', note: 'Le sous-diacre donne la paix au diacre, puis au cérémoniaire, qui la transmet aux servants comme à l’ordinaire.' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux *in plano*, du côté de l’Épître.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'confiteor', signal: 'Le célébrant communie au précieux Sang, et des fidèles vont communier.', action: 'Profondément incliné, il s’unit au Confiteor que chante le diacre.', fiche: false, position: 'bas-cote-epitre', niveau: 'usage', note: 'Supprimé à cet endroit en 1960, mais maintenu par l’usage.' }
          ]
        },
        'communion-fideles': {
          posture: 'À genoux sur le bord du marchepied pour communier ; puis à genoux à sa place.',
          position: 'marchepied-gauche',
          actions: [
            { si: { eveque: false }, moment: 'indulgentiam', signal: '*Indulgentiam*.', action: 'Il se signe et répond *Amen* ; il monte avec les servants qui communient et s’agenouille sur le bord du marchepied, à l’extrémité du côté de l’Évangile.', fiche: 'Signe de croix ; s’il communie : à genoux sur le bord du marchepied, au bout, côté Évangile', position: 'communion-servant-6', niveau: 'usage', note: 'Du thuriféraire (côté Épître) au cérémoniaire (côté Évangile) ; à la messe solennelle, c’est le diacre qui tient la patène.' },
            { si: { eveque: false }, moment: 'communion-servants', signal: 'Le célébrant vient à lui avec l’hostie.', action: 'Il communie le dernier ; puis il se lève : à ce signal, tous les servants se lèvent, font la génuflexion et regagnent leur place.', fiche: 'Communier le dernier ; se lever, tous suivent, génuflexion', position: 'communion-servant-6', niveau: 'usage', parcours: [{ moment: 'communion', position: 'bas-cote-epitre' }] },
            { si: { eveque: true, rolePresent: 'ceremoniaire-2' }, moment: 'indulgentiam', signal: '*Indulgentiam*.', action: 'Il se signe et répond *Amen* ; il monte avec les servants qui communient et s’agenouille sur le bord du marchepied, du côté de l’Évangile, à la droite du premier cérémoniaire, qui occupe l’extrémité ; les servants du trône sont juste à sa droite.', fiche: 'Signe de croix ; s’il communie : à genoux sur le bord du marchepied, à droite du premier cérémoniaire', position: 'marchepied-gauche', niveau: 'usage', note: 'Second puis premier cérémoniaire en fin de ligne.' },
            { si: { eveque: true, rolePresent: 'ceremoniaire-2' }, moment: 'communion-servants', signal: 'Le célébrant vient à lui avec l’hostie.', action: 'Il communie avant le premier cérémoniaire ; il se lève avec tous quand celui-ci se lève, fait la génuflexion et regagne sa place.', fiche: 'Communier avant le premier cérémoniaire ; se lever avec tous, génuflexion', position: 'marchepied-gauche', niveau: 'usage', parcours: [{ moment: 'communion', position: 'bas-cote-epitre' }] },
            { moment: 'fin', signal: 'Le tabernacle est refermé.', action: 'Il se relève à sa place.', fiche: false, position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'ablutions': {
          posture: 'Debout, du côté de l’Épître.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'ablutions', signal: 'Le diacre porte le missel au coin de l’Épître.', action: 'Il se place près du missel, sur les marches, et indique au célébrant l’antienne de communion.', fiche: false, position: 'coin-epitre-marches', niveau: 'usage' }
          ]
        },
        'postcommunion': {
          posture: 'Debout au coin de l’Épître, sur les marches.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'postcommunions', signal: 'Le célébrant chante les postcommunions.', action: 'Il les lui indique et incline la tête à *Oremus* ; puis, si le dernier évangile est propre, il porte le missel ouvert au coin de l’Évangile après la bénédiction ; sinon, il le ferme.', fiche: 'Postcommunions indiquées ; missel fermé (au coin de l’Évangile si le dernier évangile est propre)', position: 'coin-epitre-marches', niveau: 'usage' }
          ]
        },
        'renvoi-benediction': {
          posture: 'À genoux *in plano*, du côté de l’Épître, pour la bénédiction.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'ite', signal: 'Le diacre chante *Ite, missa est*.', action: 'Il descend *in plano*, du côté de l’Épître.', fiche: '*In plano*, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { eveque: false }, moment: 'benediction', signal: 'Le célébrant bénit le peuple.', action: 'Il s’agenouille, se signe et répond *Amen*.', fiche: 'À genoux ; signe de croix, **Amen**', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'benediction', signal: 'L’évêque, du trône, bénit le peuple.', action: 'Il s’agenouille, se signe et répond *Amen*.', fiche: 'À genoux ; signe de croix, **Amen**', position: 'bas-cote-epitre', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'verbum-caro', signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il la fait en même temps.', fiche: 'Génuflexion', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il fait aligner les servants au bas des marches, prend les barrettes à la banquette et les remet au diacre au bas des marches.', fiche: 'Servants alignés ; barrettes au diacre', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-milieu',
          actions: [
            { si: { eveque: false }, moment: 'reverence', signal: 'Le clergé fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* avec tous, donne le signal du départ et marche devant le sous-diacre.', fiche: 'Génuflexion ; signal du départ ; devant le sous-diacre', position: 'bas-milieu', niveau: 'usage' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Le clergé, au bas des marches, fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* avec tous ; puis, quand le clergé s’est tourné vers le trône et a salué l’évêque, il fait la génuflexion simple à l’évêque, donne le signal du départ et marche devant le sous-diacre.', fiche: 'Génuflexion *in plano* ; après le salut du clergé, génuflexion à l’évêque ; signal du départ', position: 'bas-milieu', niveau: 'rubrique' },
            { moment: 'sacristie', signal: 'Arrivés à la sacristie.', action: 'Il fait incliner tous les servants vers la croix avec le clergé, puis vers le célébrant.', fiche: 'Salut de la croix, puis du célébrant', position: 'sacristie', niveau: 'usage' },
            { moment: 'fin', signal: 'Le clergé a quitté les ornements.', action: 'Servant le plus digne, il retourne à la crédence (génuflexion *in plano* au milieu) et rapporte le calice à la sacristie, tenu de la main gauche par le nœud, avec des gants blancs ou un linge, la main droite sur la bourse ; s’il y a lieu, il rapporte aussi les reliques.', fiche: 'Calice rapporté', position: 'sacristie', niveau: 'usage', note: 'Le servant le plus digne rapporte les vases sacrés.' }
          ]
        }
      }
    },

    /* =====================================================================
       THURIFÉRAIRE (messe solennelle) ; il reprend la navette sans
       naviculaire (actions si: { roleAbsent: 'naviculaire' }).
       ===================================================================== */
    'thuriferaire': {
      resume: {
        sansEveque: [{ si: { sans: ['aspersion'] }, texte: 'Le thuriféraire porte l’encensoir. Il le présente au diacre pour l’imposition de l’encens à l’introït, à l’évangile et à l’offertoire ; il encense lui-même le diacre, le chœur, le sous-diacre, le cérémoniaire, les acolytes et le peuple à l’offertoire, et le Saint-Sacrement aux élévations.' }, { si: { avec: ['aspersion'] }, texte: 'Le thuriféraire porte l’encensoir. Il le présente au diacre pour l’imposition de l’encens à l’introït, à l’évangile et à l’offertoire ; il encense lui-même le diacre, le chœur, le sous-diacre, le cérémoniaire, les acolytes et le peuple à l’offertoire, et le Saint-Sacrement aux élévations. Il porte le bénitier pour l’aspersion.' }],
        avecEveque: [{ si: { sans: ['aspersion'] }, texte: 'Le thuriféraire porte l’encensoir. Il le présente au diacre pour l’imposition de l’encens à l’introït, à l’évangile et à l’offertoire ; il encense lui-même le diacre, le chœur, le sous-diacre, le cérémoniaire, les acolytes et le peuple à l’offertoire, et le Saint-Sacrement aux élévations. Il va au trône pour chaque imposition de l’encens (introït, évangile, offertoire), que l’évêque bénit, puis porte l’encensoir au diacre ; à l’offertoire, il accompagne le diacre qui porte l’encensoir au trône.' }, { si: { avec: ['aspersion'] }, texte: 'Le thuriféraire porte l’encensoir. Il le présente au diacre pour l’imposition de l’encens à l’introït, à l’évangile et à l’offertoire ; il encense lui-même le diacre, le chœur, le sous-diacre, le cérémoniaire, les acolytes et le peuple à l’offertoire, et le Saint-Sacrement aux élévations. Il porte le bénitier pour l’aspersion et accompagne le célébrant au trône avec le bénitier. Il va au trône pour chaque imposition de l’encens (introït, évangile, offertoire), que l’évêque bénit, puis porte l’encensoir au diacre ; à l’offertoire, il accompagne le diacre qui porte l’encensoir au trône.' }]
      },
      vetements: 'Soutane et [[surplis]].',
      objets: [{ si: { sans: ['aspersion'], unDesRoles: ['naviculaire'] }, texte: '[[encensoir]] (pris à la sacristie après les prières au bas de l’autel).' }, { si: { sans: ['aspersion'], aucunDesRoles: ['naviculaire'] }, texte: '[[encensoir]] (pris à la sacristie après les prières au bas de l’autel) et la [[navette]].' }, { si: { avec: ['aspersion'], unDesRoles: ['naviculaire'] }, texte: '[[encensoir]] (pris à la sacristie après les prières au bas de l’autel) ; le [[benitier|bénitier]] et l’aspersoir dans la procession d’entrée.' }, { si: { avec: ['aspersion'], aucunDesRoles: ['naviculaire'] }, texte: '[[encensoir]] (pris à la sacristie après les prières au bas de l’autel) et la [[navette]] ; le [[benitier|bénitier]] et l’aspersoir dans la procession d’entrée.' }],
      placeDebut: 'Sacristie, en tête de la procession.',
      attention: [
        { si: { sans: ['aspersion'] }, texte: 'Il entre mains vides et va chercher l’encensoir une fois les prières au bas de l’autel terminées.' },
        { si: { avec: ['aspersion'] }, texte: 'Il entre en portant le bénitier et va chercher l’encensoir une fois les prières au bas de l’autel terminées.' },
        { si: { unDesRoles: ['naviculaire'] }, texte: 'Il présente l’encensoir ouvert au diacre, qui le reçoit de lui et le remet au célébrant ; il reçoit du diacre la navette.' },
        { si: { aucunDesRoles: ['naviculaire'] }, texte: 'Il présente l’encensoir ouvert au diacre, qui le reçoit de lui et le remet au célébrant ; il remet la navette au diacre.' },
        'Coups d’encensoir ([[ductus]]) à l’offertoire : deux coups doubles au diacre, puis au clergé du chœur, deux coups doubles au sous-diacre, un coup simple au cérémoniaire et à chaque acolyte, trois coups simples au peuple (en face, à gauche, à droite). Il s’incline avant et après chaque encensement d’une personne.',
        'Aux élévations, à genoux *in plano* du côté de l’Épître, il encense l’hostie, puis le calice, de trois coups doubles chacun.',
        'Paix : il la reçoit du cérémoniaire, à la crédence, et la transmet au premier acolyte.',
        { si: { roleAbsent: 'porte-flambeau-1' }, texte: 'Il aide le cérémoniaire à faire le service des acolytes pendant qu’ils tiennent les flambeaux.' },
        { si: { eveque: true }, texte: 'Pour chaque imposition de l’encens, il va au trône, où le prêtre assistant prend la navette et présente la cuiller à l’évêque, qui bénit l’encens assis et couvert ; il s’agenouille devant l’évêque pendant l’imposition, puis porte l’encensoir au diacre, à l’autel. Il fait la génuflexion simple à l’évêque en arrivant au trône et en le quittant. Le premier cérémoniaire dirige les cérémonies du trône.' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis, allume les charbons assez tôt pour qu’ils soient bien ardents et vérifie que la navette contient de l’encens.', fiche: 'Charbons allumés ; navette garnie', position: 'sacristie', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, signal: 'Charbons allumés.', action: 'Il prend le bénitier rempli d’eau bénite et l’aspersoir pour la procession d’entrée ; l’encensoir reste prêt à la sacristie.', fiche: 'Bénitier et aspersoir en main ; encensoir prêt à la sacristie', position: 'sacristie', niveau: 'rubrique', note: 'À la messe solennelle, le thuriféraire porte le bénitier.' },
            { signal: 'Le cérémoniaire donne le signal.', action: 'Il s’incline vers la croix de la sacristie avec tous.', fiche: false, position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: [{ si: { sans: ['aspersion'] }, texte: 'Debout ; mains jointes.' }, { si: { avec: ['aspersion'] }, texte: 'Debout ; il tient le bénitier.' }],
          position: 'credence',
          actions: [
            { si: { sans: ['aspersion'], unDesRoles: ['crucifere'] }, moment: 'depart', signal: 'Signal du départ.', action: 'Il marche en tête de la procession, mains jointes (le naviculaire à sa gauche).', fiche: 'En tête, mains jointes, naviculaire à gauche', position: 'bas-milieu', niveau: 'usage' },
            { si: { sans: ['aspersion'], aucunDesRoles: ['crucifere'] }, moment: 'depart', signal: 'Signal du départ.', action: 'Il marche en tête de la procession, mains jointes.', fiche: 'En tête, mains jointes', position: 'bas-milieu', niveau: 'usage' },
            { si: { sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il se range du côté de l’Épître, fait la génuflexion *in plano* avec le clergé, puis va s’agenouiller près de la crédence.', fiche: 'Côté Épître : génuflexion *in plano* ; à genoux près de la crédence', position: 'bas-cote-epitre', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { avec: ['aspersion'] }, moment: 'depart', signal: 'Signal du départ.', action: 'Il marche en tête de la procession en portant le bénitier et l’aspersoir ; au bas des marches, il fait la génuflexion *in plano* et s’agenouille à la droite du diacre pour l’aspersion.', fiche: 'En tête, bénitier et aspersoir ; génuflexion *in plano* ; à genoux à droite du diacre', position: 'bas-cote-epitre', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux *in plano*, près de la crédence.',
          position: 'credence',
          actions: [
            { si: { eveque: false, unDesRoles: ['naviculaire'] }, moment: 'montee', signal: 'Les prières au bas de l’autel sont terminées ; le célébrant monte à l’autel.', action: 'Il se lève, va à la sacristie prendre l’encensoir, revient et monte au coin de l’Épître, puis à la droite du diacre.', fiche: 'Encensoir pris à la sacristie ; à droite du diacre', position: 'sacristie', niveau: 'usage', parcours: [{ moment: 'baiser', position: 'thuriferaire-droite-diacre' }] },
            { si: { eveque: false, aucunDesRoles: ['naviculaire'] }, moment: 'montee', signal: 'Les prières au bas de l’autel sont terminées ; le célébrant monte à l’autel.', action: 'Il se lève, va à la sacristie prendre l’encensoir et la navette, revient et monte au coin de l’Épître, puis à la droite du diacre.', fiche: 'Encensoir et navette pris à la sacristie ; à droite du diacre', position: 'sacristie', niveau: 'usage', parcours: [{ moment: 'baiser', position: 'thuriferaire-droite-diacre' }] },
            { si: { eveque: true, unDesRoles: ['naviculaire'] }, moment: 'montee', signal: 'L’évêque a béni le célébrant et ses ministres ; le célébrant monte à l’autel.', action: 'Il se lève, va à la sacristie prendre l’encensoir, revient, fait la génuflexion *in plano* au milieu et se rend au trône.', fiche: 'Encensoir pris à la sacristie ; génuflexion au milieu ; au trône', position: 'devant-trone', niveau: 'usage' },
            { si: { eveque: true, aucunDesRoles: ['naviculaire'] }, moment: 'montee', signal: 'L’évêque a béni le célébrant et ses ministres ; le célébrant monte à l’autel.', action: 'Il se lève, va à la sacristie prendre l’encensoir et la navette, revient, fait la génuflexion *in plano* au milieu et se rend au trône.', fiche: 'Encensoir et navette pris à la sacristie ; génuflexion au milieu ; au trône', position: 'devant-trone', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout ; près de la crédence pendant le Kyrie.',
          position: 'marchepied-droite',
          actions: [
            { si: { eveque: false, roleAbsent: 'naviculaire' }, moment: 'imposition', signal: 'Le célébrant a baisé l’autel.', action: 'Il remet la navette au diacre, puis tient l’encensoir ouvert à la hauteur des mains du célébrant.', fiche: 'Navette au diacre ; encensoir ouvert, à la hauteur de ses mains', position: 'thuriferaire-droite-diacre', niveau: 'rubrique' },
            { si: { eveque: false, rolePresent: 'naviculaire' }, moment: 'imposition', signal: 'Le célébrant a baisé l’autel.', action: 'Il tient l’encensoir ouvert à la hauteur des mains du célébrant, le naviculaire ayant remis la navette au diacre.', fiche: 'Encensoir ouvert, à la hauteur de ses mains', position: 'thuriferaire-droite-diacre', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'encensement-autel', signal: 'Encens bénit.', action: 'Il ferme l’encensoir, reprend la navette et remet l’encensoir au diacre ; puis il descend *in plano* du côté de l’Épître et y attend la fin de l’encensement de l’autel.', fiche: 'Encensoir fermé, au diacre ; *in plano*, côté Épître', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: true, roleAbsent: 'naviculaire' }, moment: 'imposition', signal: 'Le célébrant a baisé l’autel ; il est devant le trône.', action: 'Il fait la génuflexion à l’évêque, remet la navette au prêtre assistant et s’agenouille devant l’évêque en tenant l’encensoir ouvert à la hauteur de ses mains pendant l’imposition de l’encens.', fiche: 'Génuflexion à l’évêque ; navette au prêtre assistant ; à genoux, encensoir ouvert', position: 'devant-trone', niveau: 'rubrique', note: 'Navette au prêtre assistant, thuriféraire à genoux.' },
            { si: { eveque: true, rolePresent: 'naviculaire' }, moment: 'imposition', signal: 'Le célébrant a baisé l’autel ; il est devant le trône.', action: 'Il fait la génuflexion à l’évêque et s’agenouille devant lui en tenant l’encensoir ouvert à la hauteur de ses mains pendant l’imposition de l’encens, le naviculaire ayant remis la navette au prêtre assistant.', fiche: 'Génuflexion à l’évêque ; à genoux, encensoir ouvert', position: 'devant-trone', niveau: 'rubrique' },
            { si: { eveque: true, unDesRoles: ['naviculaire'] }, moment: 'encensement-autel', signal: 'Encens bénit (l’évêque a tracé le signe de croix).', action: 'Il se relève, ferme l’encensoir, fait la génuflexion à l’évêque, revient au milieu (génuflexion *in plano* à l’autel), monte à la droite du diacre et lui remet l’encensoir ; puis il descend *in plano* du côté de l’Épître et y attend la fin de l’encensement de l’autel.', fiche: 'Génuflexion à l’évêque ; génuflexion au milieu ; encensoir au diacre ; *in plano*, côté Épître', position: 'bas-cote-epitre', niveau: 'rubrique', note: 'Le diacre prend l’encensoir des mains du thuriféraire.' },
            { si: { eveque: true, aucunDesRoles: ['naviculaire'] }, moment: 'encensement-autel', signal: 'Encens bénit (l’évêque a tracé le signe de croix).', action: 'Il se relève, ferme l’encensoir, reprend la navette, fait la génuflexion à l’évêque, revient au milieu (génuflexion *in plano* à l’autel), monte à la droite du diacre et lui remet l’encensoir ; puis il descend *in plano* du côté de l’Épître et y attend la fin de l’encensement de l’autel.', fiche: 'Navette reprise ; génuflexion à l’évêque ; génuflexion au milieu ; encensoir au diacre ; *in plano*, côté Épître', position: 'bas-cote-epitre', niveau: 'rubrique', note: 'Le diacre prend l’encensoir des mains du thuriféraire.' },
            { moment: 'introit', signal: 'Le diacre a encensé le célébrant.', action: 'Il reçoit de lui l’encensoir, le reporte à la sacristie et revient à sa place près de la crédence.', fiche: 'Encensoir reçu ; à la sacristie ; près de la crédence', position: 'credence', niveau: 'usage' },
            { moment: 'assis', signal: 'Le clergé s’assied.', action: 'Il s’assied au banc des servants et se lève quand le clergé se lève.', fiche: 'Assis au banc des servants ; se lever avec le clergé', position: 'banc-servants', niveau: 'usage' }
          ]
        },
        'gloria': { posture: 'Debout près de la crédence ; assis au banc des servants pendant que le clergé est assis ; inclinations avec le clergé ; signe de croix à *Cum Sancto Spiritu*.', position: 'banc-servants', actions: [] },
        'collecte': { posture: 'Debout près de la crédence, tourné vers l’autel ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
        'epitre': {
          posture: 'Debout près de la crédence (ou assis au banc des servants là où c’est l’usage).',
          position: 'credence',
          actions: [
            { moment: 'epitre', signal: 'Le sous-diacre chante l’épître.', action: 'Il va à la sacristie prendre l’encensoir (génuflexion au milieu s’il passe devant) et revient près de la crédence.', fiche: 'Encensoir pris à la sacristie ; près de la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'evangile': {
          posture: 'Debout ; au lieu de l’évangile pendant le chant.',
          position: 'lieu-evangile',
          actions: [
            { si: { eveque: false, unDesRoles: ['naviculaire'] }, moment: 'imposition', signal: 'Le célébrant vient au milieu de l’autel ; le cérémoniaire fait signe.', action: 'Il monte à la droite du diacre et présente l’encensoir ouvert pour l’imposition de l’encens.', fiche: 'À droite du diacre, encensoir ouvert', position: 'thuriferaire-droite-diacre', niveau: 'rubrique' },
            { si: { eveque: false, aucunDesRoles: ['naviculaire'] }, moment: 'imposition', signal: 'Le célébrant vient au milieu de l’autel ; le cérémoniaire fait signe.', action: 'Il monte à la droite du diacre, lui remet la navette et présente l’encensoir ouvert pour l’imposition de l’encens.', fiche: 'À droite du diacre : navette, encensoir ouvert', position: 'thuriferaire-droite-diacre', niveau: 'rubrique' },
            { si: { eveque: true, unDesRoles: ['naviculaire'] }, moment: 'imposition', signal: 'Le diacre a posé l’évangéliaire sur l’autel et se rend au trône ; le cérémoniaire fait signe.', action: 'Il le suit au trône (génuflexion *in plano* au milieu en passant), fait la génuflexion à l’évêque et, quand le diacre a baisé la main de l’évêque, s’agenouille en tenant l’encensoir ouvert pendant l’imposition de l’encens.', fiche: 'Suivre le diacre au trône (génuflexion au milieu) ; génuflexion à l’évêque ; à genoux, encensoir ouvert', position: 'devant-trone', niveau: 'rubrique' },
            { si: { eveque: true, aucunDesRoles: ['naviculaire'] }, moment: 'imposition', signal: 'Le diacre a posé l’évangéliaire sur l’autel et se rend au trône ; le cérémoniaire fait signe.', action: 'Il le suit au trône (génuflexion *in plano* au milieu en passant), fait la génuflexion à l’évêque, remet la navette au prêtre assistant et, quand le diacre a baisé la main de l’évêque, s’agenouille en tenant l’encensoir ouvert pendant l’imposition de l’encens.', fiche: 'Suivre le diacre au trône (génuflexion au milieu) ; génuflexion à l’évêque ; navette au prêtre assistant ; à genoux, encensoir ouvert', position: 'devant-trone', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'munda-cor', signal: 'Encens bénit.', action: 'Il descend au bas des marches, au milieu ; quand le diacre a reçu la bénédiction, il fait la génuflexion avec tous et marche en tête vers le lieu de l’évangile, à côté du cérémoniaire.', fiche: 'Au milieu, génuflexion avec tous ; ouvrir la marche vers l’évangile', position: 'bas-milieu', niveau: 'usage' },
            { si: { eveque: true }, moment: 'munda-cor', signal: 'Encens bénit.', action: 'Il se relève, ferme l’encensoir, fait la génuflexion à l’évêque et revient attendre devant l’autel, au bas des marches, au milieu ; quand le diacre y est descendu avec le livre, il fait la génuflexion avec tous et marche en tête vers le trône, devant les acolytes, le sous-diacre et le diacre ; il fait la génuflexion à l’évêque et s’agenouille pendant que le diacre demande et reçoit la bénédiction ; puis il marche en tête vers le lieu de l’évangile, à côté du cérémoniaire.', fiche: 'Génuflexion à l’évêque ; au bas des marches, génuflexion avec tous ; en tête vers le trône : génuflexion, à genoux ; puis vers l’évangile', position: 'bas-milieu', niveau: 'rubrique' },
            { moment: 'annonce', signal: 'Arrivé au lieu de l’évangile.', action: 'Il se place à la gauche du diacre, un peu en retrait.', fiche: 'À gauche du diacre, un peu en retrait', position: 'lieu-evangile-thuriferaire', niveau: 'rubrique' },
            { moment: 'encensement-livre', signal: 'Le chœur a répondu *Gloria tibi, Domine*.', action: 'Il ferme l’encensoir et le donne au cérémoniaire, qui le présente au diacre ; après l’encensement du livre, il le reprend des mains du cérémoniaire.', fiche: 'Encensoir fermé au cérémoniaire ; le reprendre', position: 'lieu-evangile-thuriferaire', niveau: 'rubrique' },
            { moment: 'chant', signal: 'Le diacre chante l’évangile.', action: 'Il se tient debout, tourné vers le livre, en balançant doucement l’encensoir ; il incline la tête au nom de Jésus.', fiche: 'Encensoir balancé doucement, tourné vers le livre', position: 'lieu-evangile-thuriferaire', niveau: 'usage' },
            { moment: 'baiser-livre', signal: 'Fin de l’évangile.', action: 'Il va *in plano* du côté de l’Épître, remet l’encensoir au diacre, qui encense le célébrant, puis le reprend.', fiche: '*In plano*, côté Épître : encensoir au diacre ; le reprendre', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Célébrant encensé.', action: 'Il reporte l’encensoir à la sacristie et revient à sa place ; il ne fait la génuflexion au milieu, *in plano*, que s’il passe devant la croix.', fiche: 'Encensoir à la sacristie ; retour à sa place', position: 'credence', niveau: 'usage' }
          ]
        },
        'credo': {
          posture: 'Debout ; assis au banc des servants pendant que le clergé est assis ; inclination profonde de *Et incarnatus est* à *homo factus est* (génuflexion s’il est debout).',
          position: 'banc-servants',
          actions: [
            { moment: 'retour', signal: 'Le chœur chante les derniers articles du Credo.', action: 'Il va à la sacristie préparer l’encensoir pour l’offertoire, puis revient près de la crédence.', fiche: 'Encensoir préparé à la sacristie ; près de la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'Debout.',
          position: 'marchepied-droite',
          actions: [
            { si: { eveque: false, unDesRoles: ['naviculaire'] }, moment: 'offrande-calice', signal: 'Le célébrant offre le calice ; le cérémoniaire fait signe.', action: 'Il monte au coin de l’Épître, puis à la droite du diacre.', fiche: 'Au coin de l’Épître, puis à droite du diacre', position: 'marchepied-droite', niveau: 'usage' },
            { si: { eveque: false, aucunDesRoles: ['naviculaire'] }, moment: 'offrande-calice', signal: 'Le célébrant offre le calice ; le cérémoniaire fait signe.', action: 'Il monte au coin de l’Épître, puis à la droite du diacre, avec la navette.', fiche: 'Au coin de l’Épître, puis à droite du diacre, avec la navette', position: 'marchepied-droite', niveau: 'usage' },
            { si: { eveque: false }, moment: 'imposition', signal: 'Le célébrant a dit *Veni, sanctificator*.', action: 'Il présente l’encensoir ouvert pour l’imposition de l’encens, le ferme et le remet au diacre ; puis il descend *in plano* du côté de l’Épître.', fiche: 'Encensoir ouvert, puis fermé, au diacre ; *in plano*, côté Épître', position: 'thuriferaire-droite-diacre', niveau: 'rubrique', parcours: [{ moment: 'encensement-oblats', position: 'bas-cote-epitre' }] },
            { si: { eveque: true, unDesRoles: ['naviculaire'] }, signal: 'Le célébrant a offert le calice ; le cérémoniaire fait signe.', action: 'Il se rend au trône (génuflexion *in plano* au milieu en passant), fait la génuflexion à l’évêque et s’agenouille en tenant l’encensoir ouvert pendant l’imposition de l’encens ; encens bénit, il se relève, ferme l’encensoir, fait la génuflexion, revient à l’autel et remet l’encensoir au diacre, à la droite du célébrant ; puis il descend *in plano* du côté de l’Épître.', fiche: 'Au trône (génuflexion au milieu) : génuflexion, à genoux, encensoir ouvert ; génuflexion ; à l’autel : encensoir au diacre ; *in plano*, côté Épître', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: true, aucunDesRoles: ['naviculaire'] }, signal: 'Le célébrant a offert le calice ; le cérémoniaire fait signe.', action: 'Il se rend au trône avec la navette (génuflexion *in plano* au milieu en passant), fait la génuflexion à l’évêque et s’agenouille en tenant l’encensoir ouvert pendant l’imposition de l’encens ; encens bénit, il se relève, ferme l’encensoir, fait la génuflexion, revient à l’autel et remet l’encensoir au diacre, à la droite du célébrant ; puis il descend *in plano* du côté de l’Épître.', fiche: 'Au trône (génuflexion au milieu), avec la navette : génuflexion, à genoux, encensoir ouvert ; génuflexion ; à l’autel : encensoir au diacre ; *in plano*, côté Épître', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'encensement-celebrant', signal: 'Le diacre a encensé le célébrant et lui rend l’encensoir.', action: 'Il s’incline vers le diacre, monté sur la marche derrière le célébrant, l’encense de deux coups doubles et s’incline de nouveau.', fiche: 'Diacre encensé : deux coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'encensement-diacre', signal: 'Le diacre a encensé le célébrant et se dirige vers le trône avec l’encensoir.', action: 'Il l’accompagne au trône (génuflexion au milieu en passant), fait la génuflexion à l’évêque et se tient à la gauche du diacre pendant que le prêtre assistant encense l’évêque et que le diacre encense les assistants du trône ; s’il y a du clergé au chœur, il accompagne le diacre, à sa gauche, pendant qu’il l’encense (génuflexion à l’évêque en passant devant lui) ; il revient avec lui à l’autel.', fiche: 'L’accompagner au trône (génuflexion au milieu) ; génuflexion à l’évêque ; à sa gauche ; revenir avec lui', position: 'devant-trone', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'encensement-celebrant', signal: 'Revenu au milieu, le diacre lui rend l’encensoir et monte sur la marche derrière le célébrant.', action: 'Il s’incline vers le diacre, l’encense de deux coups doubles et s’incline de nouveau ; puis il va au milieu (génuflexion *in plano*) et encense le sous-diacre de deux coups doubles, en s’inclinant avant et après.', fiche: 'Diacre encensé : deux coups doubles ; génuflexion au milieu ; sous-diacre : deux coups doubles', position: 'derriere-milieu-plano', niveau: 'rubrique', note: 'Le chœur a été encensé par le diacre.' },
            { si: { eveque: false }, moment: 'encensement-sous-diacre', signal: 'Diacre encensé.', action: 'S’il y a du clergé au chœur, il encense chaque clerc (ou chaque côté) en le saluant avant et après ; puis il va au milieu (génuflexion *in plano*) et encense le sous-diacre de deux coups doubles, en s’inclinant avant et après.', fiche: 'Chœur encensé ; génuflexion au milieu ; sous-diacre : deux coups doubles', position: 'derriere-milieu-plano', niveau: 'rubrique' },
            { moment: 'encensement-ceremoniaire', signal: 'Sous-diacre encensé.', action: 'Il encense le cérémoniaire d’un coup simple, en le saluant avant et après.', fiche: 'Cérémoniaire encensé : un coup simple', position: 'bas-cote-epitre', niveau: 'usage', note: 'Un coup simple.' }
          ]
        },
        'lavabo': {
          posture: 'Debout ; encensement des acolytes et du peuple, puis à la sacristie.',
          position: 'credence',
          actions: [
            { moment: 'encensement-acolytes', signal: 'Les acolytes ont reposé à la crédence le bassin, le manuterge et la burette.', action: 'Il encense chaque acolyte d’un coup simple, en le saluant avant et après.', fiche: 'Acolytes encensés : un coup simple à chacun', position: 'credence', niveau: 'usage' },
            { moment: 'encensement-peuple', signal: 'Acolytes encensés.', action: 'Il va au milieu et fait la génuflexion *in plano* ; il se retourne vers le peuple, le salue, l’encense de trois coups simples (en face, à sa gauche, à sa droite), le salue de nouveau, se retourne vers l’autel et refait la génuflexion.', fiche: 'Génuflexion au milieu ; peuple encensé : trois coups simples, face, gauche, droite ; génuflexion', position: 'bas-milieu', niveau: 'usage' },
            { moment: 'orate', signal: 'Peuple encensé.', action: 'Il reporte l’encensoir à la sacristie et y ravive les charbons pour l’élévation.', fiche: 'Encensoir à la sacristie, charbons ravivés', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'preface-sanctus': {
          posture: 'Debout près de la crédence ; à genoux au Sanctus.',
          position: 'credence',
          actions: [
            { si: { rolePresent: 'porte-flambeau-1' }, moment: 'sanctus', signal: 'Le chœur commence le Sanctus.', action: 'Il revient de la sacristie avec l’encensoir (avec les porte-flambeaux), et se tient près de la crédence ; il ne fait la génuflexion au milieu, *in plano*, que s’il passe devant la croix.', fiche: 'Retour avec l’encensoir ; près de la crédence', position: 'credence', niveau: 'usage' },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'sanctus', signal: 'Le chœur commence le Sanctus.', action: 'Il revient de la sacristie avec l’encensoir, et se tient près de la crédence ; il ne fait la génuflexion au milieu, *in plano*, que s’il passe devant la croix.', fiche: 'Retour avec l’encensoir ; près de la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'canon-avant': {
          posture: 'À genoux sur la première marche, sur le côté des marches de l’autel, côté Épître.',
          position: 'elevation-thuriferaire',
          actions: [
            { si: { unDesRoles: ['naviculaire'] }, moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur*.', action: 'Il va sur le côté des marches de l’autel, côté Épître, et s’agenouille sur la première marche, tourné vers l’autel ; le naviculaire, à sa gauche, met de l’encens dans l’encensoir, sans bénédiction.', fiche: 'À genoux sur la première marche, côté Épître ; encens mis par le naviculaire', position: 'elevation-thuriferaire', niveau: 'rubrique', note: 'Encens imposé sans bénédiction pour l’élévation.' },
            { si: { aucunDesRoles: ['naviculaire'], rolePresent: 'porte-flambeau-1' }, moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur*.', action: 'Il va sur le côté des marches de l’autel, côté Épître, et s’agenouille sur la première marche, tourné vers l’autel ; le premier acolyte vient mettre de l’encens dans l’encensoir, sans bénédiction.', fiche: 'À genoux sur la première marche, côté Épître ; encens mis par le premier acolyte', position: 'elevation-thuriferaire', niveau: 'rubrique', note: 'Encens imposé sans bénédiction pour l’élévation.' },
            { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur*.', action: 'Il va sur le côté des marches de l’autel, côté Épître, et s’agenouille sur la première marche, tourné vers l’autel ; le cérémoniaire met de l’encens dans l’encensoir, sans bénédiction (il lui tient la navette).', fiche: 'À genoux sur la première marche, côté Épître ; encens mis par le cérémoniaire', position: 'elevation-thuriferaire', niveau: 'rubrique', note: 'Encens imposé sans bénédiction pour l’élévation.' }
          ]
        },
        'consecration': {
          posture: 'À genoux sur la première marche, sur le côté des marches de l’autel, côté Épître.',
          position: 'elevation-thuriferaire',
          actions: [
            { moment: 'elevation-hostie', signal: 'Le célébrant élève l’hostie.', action: 'Il encense l’hostie de trois coups doubles, en s’inclinant profondément avant et après.', fiche: 'Hostie encensée : trois coups doubles, inclination profonde avant et après', position: 'elevation-thuriferaire', niveau: 'rubrique' },
            { moment: 'elevation-calice', signal: 'Le célébrant élève le calice.', action: 'Il encense le calice de trois coups doubles, en s’inclinant profondément avant et après.', fiche: 'Calice encensé : trois coups doubles, inclination profonde avant et après', position: 'elevation-thuriferaire', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Calice reposé, génuflexion du célébrant faite.', action: 'Il se lève, reporte l’encensoir à la sacristie et revient à sa place, près de la crédence ; il ne fait la génuflexion au milieu, *in plano*, que s’il passe devant la croix.', fiche: 'Encensoir à la sacristie ; retour à sa place', position: 'credence', niveau: 'usage' }
          ]
        },
        'canon-fin': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
        'pater-agnus': {
          posture: 'Debout près de la crédence pendant le Pater là où c’est l’usage ; à genoux à l’Agnus Dei.',
          position: 'credence',
          actions: [
            { si: { rolePresent: 'porte-flambeau-1' }, moment: 'paix-choeur', signal: 'Le cérémoniaire vient à lui, à la crédence, et lui dit *Pax tecum*.', action: 'Il reçoit la paix (*Et cum spiritu tuo*), les mains sous les coudes du cérémoniaire, et s’incline ; puis il la donne au premier acolyte (*Pax tecum*).', fiche: '**Et cum spiritu tuo** ; paix au premier acolyte : **Pax tecum**', position: 'credence', texte: 'Et cum spiritu tuo. — Pax tecum.', voix: 'basse', niveau: 'rubrique' },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'paix-choeur', signal: 'Le cérémoniaire vient à lui, à la crédence, et lui dit *Pax tecum*.', action: 'Il reçoit la paix (*Et cum spiritu tuo*), les mains sous les coudes du cérémoniaire, et s’incline ; puis il la donne au premier acolyte (*Pax tecum*), sauf s’il y a communion des fidèles : les acolytes tiennent alors encore les flambeaux, et la paix ne leur est pas portée.', fiche: '**Et cum spiritu tuo** ; paix au premier acolyte, sauf s’il y a des communiants : **Pax tecum**', position: 'credence', texte: 'Et cum spiritu tuo. — Pax tecum.', voix: 'basse', niveau: 'rubrique', note: 'Les acolytes aux flambeaux ne reçoivent pas la paix à leur place.' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux près de la crédence.',
          position: 'credence',
          actions: [
            { moment: 'confiteor', signal: 'Le célébrant communie au précieux Sang, et des fidèles vont communier.', action: 'Profondément incliné, il s’unit au Confiteor que chante le diacre.', fiche: false, position: 'credence', niveau: 'usage', note: 'Supprimé à cet endroit en 1960, mais maintenu par l’usage.' }
          ]
        },
        'communion-fideles': {
          posture: 'À genoux sur le bord du marchepied, à l’extrémité côté Épître, pour communier ; puis à genoux à sa place.',
          position: 'communion-servant-1',
          actions: [
            { moment: 'indulgentiam', signal: '*Indulgentiam*.', action: 'Il se signe et répond *Amen* ; il monte (génuflexion *in plano* au milieu) et s’agenouille sur le bord du marchepied, à l’extrémité du côté de l’Épître ; les autres servants qui communient se rangent à sa gauche jusqu’au cérémoniaire.', fiche: 'Signe de croix ; génuflexion au milieu ; à genoux sur le bord du marchepied, au bout, côté Épître', position: 'communion-servant-1', niveau: 'usage', note: 'À la messe solennelle, le diacre tient la patène.' },
            { moment: 'communion-servants', signal: 'Le célébrant vient à lui avec l’hostie.', action: 'Il communie le premier.', fiche: 'Communier le premier', position: 'communion-servant-1', niveau: 'usage' },
            { moment: 'communion', signal: 'Le cérémoniaire, ayant communié le dernier, se lève.', action: 'Il se lève avec tous et retourne s’agenouiller à sa place, près de la crédence ; il se relèvera une fois le tabernacle refermé.', fiche: 'Se lever ; à genoux près de la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'ablutions': {
          posture: 'À genoux près de la crédence ; il se relève une fois le tabernacle refermé.',
          position: 'credence',
          actions: [
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'purification', signal: 'Le célébrant a communié et des fidèles ont communié : les acolytes rapportent les flambeaux.', action: 'Il prend les burettes à la crédence et les remet au sous-diacre, à la droite du célébrant, pour la purification et les ablutions ; il les reprend ensuite.', fiche: 'Burettes au sous-diacre ; les reprendre', position: 'marchepied-droite', niveau: 'usage', note: 'Le cérémoniaire et le thuriféraire font le service des acolytes quand ceux-ci tiennent les flambeaux.' }
          ]
        },
        'postcommunion': { posture: 'Debout près de la crédence pendant les oraisons là où c’est l’usage.', position: 'credence', actions: [] },
        'renvoi-benediction': {
          posture: 'À genoux près de la crédence pour la bénédiction.',
          position: 'credence',
          actions: [
            { si: { eveque: false }, moment: 'benediction', signal: 'Le célébrant bénit le peuple.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'credence', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'benediction', signal: 'L’évêque, du trône, bénit le peuple.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'credence', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'credence',
          actions: [
            { moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il prend place en tête de la procession, au bas des marches.', fiche: 'En tête, au bas des marches', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-milieu',
          actions: [
            { moment: 'reverence', signal: 'Le clergé fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* avec tous et marche en tête jusqu’à la sacristie, mains jointes.', fiche: 'Génuflexion *in plano* ; ouvrir la marche, mains jointes', position: 'bas-milieu', niveau: 'usage' },
            { moment: 'sacristie', signal: 'Arrivés à la sacristie.', action: 'Il s’incline vers la croix avec tous ; puis il vide et range l’encensoir.', fiche: 'Salut de la croix ; encensoir vidé et rangé', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       NAVICULAIRE (messe solennelle, 5, 7, 8, 10 et 12 servants)
       ===================================================================== */
    'naviculaire': {
      resume: {
        sansEveque: 'Le naviculaire porte la navette d’encens. Il remet la navette au diacre pour l’imposition de l’encens, retourne à la crédence pendant les encensements et met l’encens dans l’encensoir à *Hanc igitur*. Sa fonction est d’usage courant ; sans lui, le thuriféraire porte la navette.',
        avecEveque: 'Le naviculaire porte la navette d’encens. Il remet la navette au diacre pour l’imposition de l’encens, retourne à la crédence pendant les encensements et met l’encens dans l’encensoir à *Hanc igitur*. Sa fonction est d’usage courant ; sans lui, le thuriféraire porte la navette. Il accompagne le thuriféraire au trône et remet la navette au prêtre assistant.'
      },
      vetements: 'Soutane et [[surplis]].',
      objets: [{ si: { roleAbsent: 'crucifere' }, texte: 'La [[croix-procession|croix de procession]] (entrée et sortie) ; la [[navette]] contenant l’encens, avec sa cuiller.' }, { si: { rolePresent: 'crucifere' }, texte: '[[navette]] contenant l’encens, avec sa cuiller.' }],
      placeDebut: [{ si: { roleAbsent: 'crucifere' }, texte: 'Sacristie, avec la croix, derrière le thuriféraire, entre les deux acolytes.' }, { si: { rolePresent: 'crucifere' }, texte: 'Sacristie, à gauche du thuriféraire.' }],
      attention: [
        { si: { roleAbsent: 'crucifere' }, texte: 'Faute de crucifère, c’est lui qui porte la croix de procession à l’entrée et à la sortie.' },
        'Il ne suit pas le thuriféraire pendant les encensements : après avoir remis la navette, il retourne à sa place près de la crédence.',
        'À *Hanc igitur*, il accompagne le thuriféraire sur le côté des marches, côté Épître, met l’encens dans l’encensoir sans bénédiction et s’agenouille à sa gauche, sur la première marche.',
        'Il tient la navette fermée de la main droite, la main gauche sur la poitrine ; il la remet au diacre fermée, ou ouverte si le diacre le demande.',
        'Quand il n’accompagne pas le thuriféraire, il se tient près de la crédence.',
        { si: { eveque: true }, texte: 'Il accompagne le thuriféraire au trône pour chaque imposition de l’encens, remet la navette au prêtre assistant, qui présente la cuiller à l’évêque, et s’agenouille avec le thuriféraire pendant l’imposition. Il fait la génuflexion simple à l’évêque en arrivant au trône et en le quittant.' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis et vérifie que la navette contient assez d’encens.', fiche: 'Navette garnie', position: 'sacristie', niveau: 'usage' },
            { si: { roleAbsent: 'crucifere' }, signal: 'Habillé.', action: 'Il prend la croix de procession et se place derrière le thuriféraire, entre les deux acolytes.', fiche: 'Croix de procession, entre les acolytes', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout, mains jointes.',
          position: 'credence',
          actions: [
            { si: { rolePresent: 'crucifere' }, moment: 'depart', signal: 'Signal du départ.', action: 'Il marche à la gauche du thuriféraire, mains jointes ; la navette reste à la sacristie avec l’encensoir.', fiche: 'À gauche du thuriféraire, mains jointes', position: 'bas-milieu', niveau: 'usage' },
            { si: { roleAbsent: 'crucifere' }, moment: 'depart', signal: 'Signal du départ.', action: 'Il porte la croix de procession, le crucifix tourné vers l’avant, derrière le thuriféraire, entre les acolytes.', fiche: 'Croix de procession, entre les acolytes', position: 'bas-milieu', niveau: 'usage' },
            { si: { roleAbsent: 'crucifere' }, moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il s’arrête au milieu, sans révérence, pendant que les autres font la génuflexion ; puis il va placer la croix dans son support, près de la crédence, et s’y agenouille.', fiche: 'Au milieu, sans révérence ; croix dans son support ; à genoux', position: 'bas-milieu', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { sans: ['aspersion'], rolePresent: 'crucifere' }, moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il fait la génuflexion *in plano* avec le thuriféraire, puis s’agenouille près de la crédence.', fiche: 'Génuflexion *in plano* ; à genoux près de la crédence', position: 'bas-cote-epitre', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { avec: ['aspersion'], rolePresent: 'crucifere' }, moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il fait la génuflexion *in plano* avec le thuriféraire, puis s’agenouille près de la crédence, où il attend le retour du thuriféraire.', fiche: 'Génuflexion *in plano* ; à genoux près de la crédence', position: 'bas-cote-epitre', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux *in plano*, près de la crédence.',
          position: 'credence',
          actions: [
            { si: { eveque: false }, moment: 'montee', signal: 'Les prières au bas de l’autel sont terminées.', action: 'Il va avec le thuriféraire à la sacristie, prend la navette et monte avec lui, à sa gauche, jusqu’à la droite du diacre.', fiche: 'Navette prise à la sacristie ; monter à gauche du thuriféraire', position: 'sacristie', niveau: 'usage', parcours: [{ moment: 'baiser', position: 'naviculaire-droite-diacre' }] },
            { si: { eveque: true }, signal: 'L’évêque a béni le célébrant ; le thuriféraire va à la sacristie.', action: 'Il l’accompagne, prend la navette et se rend avec lui au trône, à sa gauche (génuflexion *in plano* au milieu en passant).', fiche: 'Navette prise à la sacristie ; au trône, à gauche du thuriféraire (génuflexion au milieu)', position: 'devant-trone', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout ; assis au banc des servants si le clergé s’assied.',
          position: 'marchepied-droite',
          actions: [
            { si: { eveque: false }, moment: 'imposition', signal: 'Le célébrant a baisé l’autel.', action: 'Il remet la navette au diacre et la reprend après l’imposition de l’encens.', fiche: 'Navette au diacre ; la reprendre', position: 'naviculaire-droite-diacre', niveau: 'usage' },
            { si: { eveque: false }, moment: 'encensement-autel', signal: 'Encens bénit.', action: 'Il ne suit pas le thuriféraire pendant l’encensement : il descend et retourne à sa place près de la crédence.', fiche: 'Descendre à sa place, près de la crédence', position: 'credence', niveau: 'usage', parcours: [{ moment: 'introit', position: 'credence' }] },
            { si: { eveque: true }, moment: 'imposition', signal: 'Le célébrant a baisé l’autel ; il est devant le trône avec le thuriféraire.', action: 'Il fait la génuflexion à l’évêque avec le thuriféraire, remet la navette au prêtre assistant et s’agenouille près du thuriféraire ; il reprend la navette après la bénédiction de l’encens.', fiche: 'Génuflexion à l’évêque ; navette au prêtre assistant ; à genoux ; la reprendre', position: 'devant-trone', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'encensement-autel', signal: 'Encens bénit.', action: 'Il se relève, fait la génuflexion à l’évêque et retourne à sa place près de la crédence (génuflexion *in plano* au milieu en passant) ; il ne suit pas le thuriféraire pendant l’encensement.', fiche: 'Génuflexion à l’évêque ; génuflexion au milieu ; retour près de la crédence', position: 'devant-trone', niveau: 'usage', parcours: [{ moment: 'introit', position: 'credence' }] }
          ]
        },
        'gloria': { posture: 'Debout près de la crédence ; assis pendant que le clergé est assis ; inclinations avec le clergé ; signe de croix à *Cum Sancto Spiritu*.', position: 'banc-servants', actions: [] },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
        'epitre': {
          posture: 'Debout près de la crédence.',
          position: 'credence',
          actions: [
            { moment: 'epitre', signal: 'Le thuriféraire va prendre l’encensoir.', action: 'Il l’accompagne et prend la navette.', fiche: 'Navette prise, avec le thuriféraire', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'evangile': {
          posture: 'Debout.',
          position: 'credence',
          actions: [
            { si: { eveque: false }, moment: 'imposition', signal: 'Le célébrant vient au milieu pour l’imposition de l’encens.', action: 'Il monte avec le thuriféraire et remet la navette au diacre ; il la reprend ensuite.', fiche: 'Monter avec le thuriféraire ; navette au diacre ; la reprendre', position: 'naviculaire-droite-diacre', niveau: 'usage' },
            { si: { eveque: false }, moment: 'munda-cor', signal: 'Encens bénit.', action: 'Il descend et se tient près de la crédence, tourné vers le livre, pendant l’évangile ; il fait les trois petits signes de croix à l’annonce et incline la tête au nom de Jésus.', fiche: 'Descendre près de la crédence, tourné vers le livre ; trois petits signes de croix', position: 'credence', niveau: 'usage' },
            { si: { eveque: true }, moment: 'imposition', signal: 'Le thuriféraire va au trône pour l’imposition de l’encens.', action: 'Il l’accompagne, fait la génuflexion à l’évêque, remet la navette au prêtre assistant, s’agenouille près du thuriféraire et reprend la navette après la bénédiction de l’encens.', fiche: 'Avec le thuriféraire ; génuflexion à l’évêque ; navette au prêtre assistant ; à genoux ; la reprendre', position: 'naviculaire-droite-diacre', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'munda-cor', signal: 'Encens bénit.', action: 'Il se relève, fait la génuflexion à l’évêque et revient près de la crédence (génuflexion *in plano* au milieu en passant) ; il s’y tient tourné vers le livre pendant l’évangile, fait les trois petits signes de croix à l’annonce et incline la tête au nom de Jésus.', fiche: 'Génuflexion à l’évêque ; génuflexion au milieu ; près de la crédence, tourné vers le livre ; trois petits signes de croix', position: 'credence', niveau: 'usage' }
          ]
        },
        'credo': { posture: 'Debout ; assis pendant que le clergé est assis ; inclination profonde de *Et incarnatus est* à *homo factus est* (génuflexion s’il est debout).', position: 'banc-servants', actions: [] },
        'offertoire': {
          posture: 'Debout.',
          position: 'credence',
          actions: [
            { si: { eveque: false }, moment: 'imposition', signal: 'Le thuriféraire monte pour l’encensement des oblats.', action: 'Il monte avec lui et remet la navette au diacre ; il la reprend ensuite et retourne à sa place près de la crédence, où il reste pendant les encensements.', fiche: 'Monter avec le thuriféraire ; navette au diacre ; la reprendre ; retour à sa place', position: 'naviculaire-droite-diacre', niveau: 'usage', parcours: [{ moment: 'encensement-oblats', position: 'credence' }] },
            { si: { eveque: true }, signal: 'Le thuriféraire va au trône pour l’imposition de l’encens.', action: 'Il l’accompagne, fait la génuflexion à l’évêque, remet la navette au prêtre assistant, s’agenouille près du thuriféraire et reprend la navette après la bénédiction ; il retourne ensuite à sa place près de la crédence (génuflexion *in plano* au milieu en passant), où il reste pendant les encensements.', fiche: 'Avec le thuriféraire ; génuflexion à l’évêque ; navette au prêtre assistant ; à genoux ; la reprendre ; génuflexion au milieu, retour', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'lavabo': { posture: 'Debout, à la gauche du thuriféraire.', position: 'credence', actions: [] },
        'preface-sanctus': { posture: 'Debout près de la crédence ; à genoux au Sanctus.', position: 'credence', actions: [] },
        'canon-avant': {
          posture: 'À genoux sur la première marche, sur le côté des marches de l’autel, côté Épître, à la gauche du thuriféraire.',
          position: 'elevation-naviculaire',
          actions: [
            { moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur*.', action: 'Il accompagne le thuriféraire sur le côté des marches, côté Épître, met de l’encens dans l’encensoir, sans bénédiction, et s’agenouille à sa gauche, sur la première marche.', fiche: 'Encens dans l’encensoir ; à genoux à gauche du thuriféraire', position: 'elevation-naviculaire', niveau: 'usage' }
          ]
        },
        'consecration': {
          posture: 'À genoux sur la première marche, sur le côté des marches de l’autel, côté Épître, à la gauche du thuriféraire ; inclination profonde aux génuflexions du célébrant.',
          position: 'elevation-naviculaire',
          actions: [
            { moment: 'fin', signal: 'Calice reposé ; le thuriféraire se lève.', action: 'Il se lève avec le thuriféraire et revient à sa place près de la crédence ; il ne fait la génuflexion au milieu, *in plano*, que s’il passe devant la croix.', fiche: 'Se lever avec le thuriféraire ; retour à sa place', position: 'elevation-naviculaire', niveau: 'usage', parcours: [{ moment: 'fin', position: 'credence' }] }
          ]
        },
        'canon-fin': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
        'pater-agnus': { posture: 'À genoux près de la crédence (debout pendant le Pater là où c’est l’usage).', position: 'credence', actions: [] },
        'communion-pretre': { posture: 'À genoux ; incliné pendant le Confiteor, s’il est chanté.', position: 'credence', actions: [] },
        'communion-fideles': {
          posture: 'À genoux ; sur le bord du marchepied s’il communie.',
          position: 'credence',
          actions: [
            { moment: 'indulgentiam', signal: '*Indulgentiam*.', action: 'S’il communie, il monte avec les autres servants et s’agenouille sur le bord du marchepied, à la gauche du thuriféraire ; il se lève avec tous quand le cérémoniaire se lève.', fiche: 'S’il communie : à genoux sur le bord du marchepied, à gauche du thuriféraire ; se lever avec tous', position: 'communion-servant-2', niveau: 'usage', parcours: [{ moment: 'communion', position: 'credence' }] }
          ]
        },
        'ablutions': { posture: 'À genoux près de la crédence ; il se relève une fois le tabernacle refermé.', position: 'credence', actions: [] },
        'postcommunion': { posture: 'Debout pendant les oraisons.', position: 'credence', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'credence', actions: [] },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'credence',
          actions: [
            { si: { rolePresent: 'crucifere' }, moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il se place à la gauche du thuriféraire, en tête de la procession.', fiche: 'En tête, à gauche du thuriféraire', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'crucifere' }, moment: 'verbum-caro', signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il la fait avec lui, puis va prendre la croix dans son support et se place au bas des marches, au milieu, entre les acolytes, derrière le thuriféraire.', fiche: 'Génuflexion ; croix de procession ; au milieu, entre les acolytes', position: 'credence', niveau: 'usage', parcours: [{ moment: 'fin', position: 'bas-milieu' }] }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-milieu',
          actions: [
            { si: { rolePresent: 'crucifere' }, moment: 'reverence', signal: 'Le clergé fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* avec tous et rentre à la sacristie à la gauche du thuriféraire ; il s’y incline vers la croix.', fiche: 'Génuflexion *in plano* ; à gauche du thuriféraire ; à la sacristie, salut de la croix', position: 'bas-milieu', niveau: 'usage', parcours: [{ moment: 'sacristie', position: 'sacristie' }] },
            { si: { roleAbsent: 'crucifere' }, moment: 'reverence', signal: 'Le clergé fait la révérence à l’autel.', action: 'Sans faire de révérence, il se met en marche derrière le thuriféraire, entre les acolytes, et précède la procession jusqu’à la sacristie.', fiche: 'Sans révérence : croix derrière le thuriféraire, entre les acolytes', position: 'bas-milieu', niveau: 'usage' },
            { si: { roleAbsent: 'crucifere' }, moment: 'sacristie', signal: 'Arrivé à la sacristie.', action: 'Il se range de côté, la croix tournée vers le clergé, puis replace la croix.', fiche: 'Se ranger de côté ; croix replacée', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       PREMIER ACOLYTE (messe solennelle). Sans porte-flambeaux (4 et 5
       servants), il tient le premier flambeau (si: roleAbsent porte-flambeau-1).
       ===================================================================== */
    'acolyte-1': {
      resume: [{ si: { rolePresent: 'porte-flambeau-1' }, texte: 'Le premier acolyte porte son chandelier à l’entrée, à l’évangile et à la sortie, à droite du second acolyte. Sa place est à la crédence. Il pose le voile huméral sur les épaules du sous-diacre, présente les burettes au sous-diacre à l’offertoire et aux ablutions, le manuterge au lavabo, et sonne la clochette.' }, { si: { roleAbsent: 'porte-flambeau-1' }, texte: 'Le premier acolyte porte son chandelier à l’entrée, à l’évangile et à la sortie, à droite du second acolyte. Sa place est à la crédence. Il pose le voile huméral sur les épaules du sous-diacre, présente les burettes au sous-diacre à l’offertoire et aux ablutions, le manuterge au lavabo, et sonne la clochette. Il tient un flambeau de la consécration à la communion.' }],
      vetements: 'Soutane et [[surplis]].',
      objets: [{ si: { rolePresent: 'porte-flambeau-1' }, texte: 'Son [[chandeliers-acolytes|chandelier d’acolyte]] (entrée, évangile, sortie) ; à la crédence : burette de vin, manuterge, voile huméral, clochette.' }, { si: { roleAbsent: 'porte-flambeau-1' }, texte: 'Son [[chandeliers-acolytes|chandelier d’acolyte]] (entrée, évangile, sortie) ; à la crédence : burette de vin, manuterge, voile huméral, clochette ; un [[flambeau]] de la consécration à la communion.' }],
      placeDebut: 'Sacristie, à droite du second acolyte.',
      attention: [
        'Sa place est debout à la crédence, du côté de l’autel, quand il ne sert pas.',
        'Les deux acolytes agissent ensemble : ils partent, font la génuflexion (toujours *in plano*), se placent et reviennent en même temps.',
        'Le chandelier se tient de la main extérieure par le nœud, l’autre main sous le pied (côté Épître : main droite au nœud).',
        'Les burettes se présentent au sous-diacre, sans baiser : les baisers ne se font qu’au célébrant.',
        'Paix : il la reçoit du thuriféraire et la transmet au second acolyte ; quand les acolytes tiennent les flambeaux, ils ne la reçoivent pas.',
        { si: { roleAbsent: 'porte-flambeau-1' }, texte: 'Il va chercher un flambeau au Sanctus et le tient à genoux devant l’autel jusqu’après l’élévation (jusqu’à la fermeture du tabernacle s’il y a communion des fidèles) ; le cérémoniaire et le thuriféraire font alors son service.' },
        { si: { eveque: true }, texte: 'Avant l’évangile, les acolytes vont d’abord au trône, derrière le thuriféraire et devant le sous-diacre et le diacre, et s’agenouillent en ligne derrière les ministres pendant la bénédiction du diacre ; puis ils vont au lieu de l’évangile. Ils font la génuflexion simple à l’évêque en arrivant au trône, en le quittant et en passant devant lui.' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée du clergé.', action: 'Il revêt la soutane et le surplis ; avec le second acolyte, il allume les cierges de l’autel (d’abord du côté de l’Épître, génuflexion *in plano* au milieu en passant) et vérifie la crédence.', fiche: 'Cierges, d’abord côté Épître, avec le second acolyte ; crédence', position: 'credence', niveau: 'usage' },
            { si: { rolePresent: 'crucifere' }, signal: 'Cierges de l’autel allumés.', action: 'Il allume son chandelier et se place à droite du crucifère, derrière le thuriféraire ; il s’incline vers la croix de la sacristie avec tous, au signal.', fiche: 'Chandelier allumé ; à droite du crucifère ; salut de la croix', position: 'sacristie', niveau: 'usage' },
            { si: { aucunDesRoles: ['crucifere', 'naviculaire'] }, signal: 'Cierges de l’autel allumés.', action: 'Il allume son chandelier et se place à droite du second acolyte, derrière le thuriféraire ; il s’incline vers la croix de la sacristie avec tous, au signal.', fiche: 'Chandelier allumé ; à droite du second acolyte ; salut de la croix', position: 'sacristie', niveau: 'usage' },
            { si: { rolePresent: 'naviculaire', roleAbsent: 'crucifere' }, signal: 'Cierges de l’autel allumés.', action: 'Il allume son chandelier et se place à droite du naviculaire, qui porte la croix, derrière le thuriféraire ; il s’incline vers la croix de la sacristie avec tous, au signal.', fiche: 'Chandelier allumé ; à droite du naviculaire ; salut de la croix', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout, tenant le chandelier.',
          position: 'credence',
          actions: [
            { si: { rolePresent: 'crucifere' }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il marche à droite du crucifère, le chandelier tenu droit.', fiche: 'À droite du crucifère, chandelier droit', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { aucunDesRoles: ['crucifere', 'naviculaire'] }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il marche à droite du second acolyte, le chandelier tenu droit.', fiche: 'À droite du second acolyte, chandelier droit', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { rolePresent: 'naviculaire', roleAbsent: 'crucifere' }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il marche à droite du naviculaire, qui porte la croix, le chandelier tenu droit.', fiche: 'À droite du naviculaire, chandelier droit', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il s’arrête du côté de l’Épître, fait la génuflexion *in plano* avec le clergé (sans le chandelier incliné), puis pose son chandelier sur la crédence et y reste debout (à genoux pendant les prières au bas de l’autel).', fiche: 'Côté Épître : génuflexion *in plano*, chandelier droit ; chandelier à la crédence ; y rester', position: 'bas-cote-epitre', niveau: 'rubrique', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { avec: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il s’arrête du côté de l’Épître, fait la génuflexion *in plano* avec le clergé (sans le chandelier incliné), puis pose son chandelier sur la crédence et y reste debout (à genoux pendant l’aspersion et les prières au bas de l’autel).', fiche: 'Côté Épître : génuflexion *in plano*, chandelier droit ; chandelier à la crédence ; y rester', position: 'bas-cote-epitre', niveau: 'rubrique', parcours: [{ moment: 'places', position: 'credence' }] }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux à la crédence.',
          position: 'credence',
          actions: [
            { moment: 'debut', signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'Il se signe avec lui ; il s’incline profondément pendant les deux Confiteor.', fiche: 'Signe de croix ; inclination profonde aux deux Confiteor', position: 'credence', niveau: 'usage', note: 'Ce sont les ministres qui répondent.' },
            { moment: 'montee', signal: 'Le célébrant monte à l’autel.', action: 'Il se lève et se tient debout à la crédence, tourné vers l’autel.', fiche: 'Debout à la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout à la crédence ; assis au banc des servants pendant que le clergé est assis.',
          position: 'credence',
          actions: [
            { moment: 'assis', signal: 'Le clergé s’assied.', action: 'Il s’assied au banc des servants et se lève quand le clergé se lève.', fiche: 'Assis au banc des servants ; se lever avec le clergé', position: 'banc-servants', niveau: 'usage' }
          ]
        },
        'gloria': { posture: 'Debout à la crédence ; assis au banc des servants pendant que le clergé est assis ; inclinations avec le clergé ; signe de croix à *Cum Sancto Spiritu*.', position: 'credence', actions: [] },
        'collecte': { posture: 'Debout à la crédence ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
        'epitre': { posture: 'Debout à la crédence (ou assis au banc des servants là où c’est l’usage).', position: 'credence', actions: [] },
        'evangile': {
          posture: 'Debout ; au lieu de l’évangile, à la droite du sous-diacre, tenant le chandelier.',
          position: 'lieu-evangile',
          actions: [
            { si: { eveque: false }, moment: 'imposition', signal: 'Le célébrant bénit l’encens au milieu ; le cérémoniaire fait signe.', action: 'Il prend son chandelier et, avec le second acolyte, va au bas des marches, au milieu, devant le sous-diacre et le diacre.', fiche: 'Chandelier ; au milieu, avec le second acolyte, devant le sous-diacre', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'procession', signal: 'Le diacre a reçu la bénédiction et descend.', action: 'Il fait la génuflexion avec tous et se rend au lieu de l’évangile ; il se place à la droite du sous-diacre, tourné comme lui, le chandelier tenu droit.', fiche: 'Génuflexion ; au lieu de l’évangile, à droite du sous-diacre, chandelier droit', position: 'lieu-evangile-acolyte-1', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Le thuriféraire est allé au trône pour l’encens ; le cérémoniaire fait signe.', action: 'Il prend son chandelier et, avec le second acolyte, va au bas des marches, au milieu.', fiche: 'Chandelier ; au milieu, avec le second acolyte', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Le diacre est descendu au milieu avec le livre.', action: 'Il fait la génuflexion avec tous et se rend au trône avec le second acolyte, derrière le thuriféraire, devant le sous-diacre et le diacre ; il fait la génuflexion à l’évêque et s’agenouille avec le second acolyte, en ligne derrière le diacre et le sous-diacre, pendant la bénédiction du diacre ; puis il se rend au lieu de l’évangile et se place à la droite du sous-diacre, le chandelier tenu droit.', fiche: 'Génuflexion ; au trône, derrière le thuriféraire : génuflexion, à genoux ; au lieu de l’évangile, à droite du sous-diacre', position: 'lieu-evangile-acolyte-1', niveau: 'rubrique' },
            { moment: 'chant', signal: 'Le diacre chante l’évangile.', action: 'Il reste immobile, sans signe de croix ni inclination, tenant le chandelier.', fiche: 'Immobile, ni signe de croix, ni inclination', position: 'lieu-evangile-acolyte-1', niveau: 'usage' },
            { moment: 'baiser-livre', signal: 'Fin de l’évangile.', action: 'Il revient au milieu avec le second acolyte, fait la génuflexion *in plano*, repose son chandelier sur la crédence et reprend sa place.', fiche: 'Au milieu, génuflexion ; chandelier à la crédence', position: 'credence', niveau: 'rubrique' }
          ]
        },
        'credo': { posture: 'Debout à la crédence ; assis au banc des servants pendant que le clergé est assis ; à genoux pendant le chant de *Et incarnatus est* à *homo factus est*.', position: 'credence', actions: [] },
        'offertoire': {
          posture: 'Debout à la crédence ; au coin de l’Épître pour les burettes.',
          position: 'credence',
          actions: [
            { moment: 'oremus', signal: 'Le sous-diacre vient à la crédence.', action: 'Il lui pose le [[voile-humeral|voile huméral]] sur les épaules, l’extrémité droite un peu plus longue.', fiche: 'Voile huméral sur ses épaules, l’extrémité droite plus longue', position: 'credence', niveau: 'rubrique' },
            { moment: 'calice', signal: 'Le sous-diacre porte le calice à l’autel.', action: 'Il prend la burette de vin et monte au coin de l’Épître, le second acolyte avec la burette d’eau ; il présente la burette de vin au sous-diacre, qui la remet au diacre, puis la reprend.', fiche: 'Vin, au coin de l’Épître ; présenté au sous-diacre ; repris', position: 'burettes-premier', niveau: 'rubrique' },
            { moment: 'offrande-calice', signal: 'Burette reprise.', action: 'Il la reporte à la crédence et prend le [[manuterge]].', fiche: 'Vin à la crédence ; manuterge', position: 'credence', niveau: 'usage' }
          ]
        },
        'lavabo': {
          posture: 'Debout au coin de l’Épître, puis à la crédence.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'lavabo', signal: 'Le célébrant vient au coin de l’Épître pour le lavabo.', action: 'Debout à droite du second acolyte, il présente le manuterge quand le second a versé l’eau ; il le reprend et le rapporte à la crédence.', fiche: 'Manuterge, à droite du second acolyte ; le rapporter', position: 'burettes-premier', niveau: 'rubrique' },
            { moment: 'encensement-acolytes', signal: 'Le thuriféraire vient vers les acolytes.', action: 'Debout près de la crédence, il le salue d’une inclination de tête, reçoit un coup simple d’encensoir et le salue de nouveau.', fiche: 'Salut ; encensé : un coup simple ; salut', position: 'credence', niveau: 'usage' }
          ]
        },
        'preface-sanctus': {
          posture: 'Debout à la crédence ; à genoux au Sanctus.',
          position: 'credence',
          actions: [
            { si: { rolePresent: 'porte-flambeau-1' }, moment: 'sanctus', signal: 'Le célébrant dit le Sanctus.', action: 'À genoux à la crédence, il agite la [[clochette]], le plus souvent trois fois.', fiche: 'Trois coups de clochette, à genoux', position: 'credence', niveau: 'rubrique', note: 'Sonnerie au Sanctus : rubrique ; qui sonne : usage.' },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'preface', signal: 'Le célébrant commence la préface ; le cérémoniaire fait signe.', action: 'Avec le second acolyte, il va au milieu, fait la génuflexion *in plano*, va à la sacristie allumer un flambeau et revient au Sanctus ; ils font ensemble la génuflexion au milieu, se séparent et s’agenouillent *in plano* devant l’autel, lui du côté de l’Épître, le flambeau tenu de la main droite.', fiche: 'Génuflexion au milieu ; flambeau allumé à la sacristie ; retour, génuflexion au milieu ensemble ; à genoux *in plano*, côté Épître', position: 'flambeaux-epitre', niveau: 'rubrique', note: 'Deux flambeaux au moins à l’élévation.' }
          ]
        },
        'canon-avant': { posture: [{ si: { rolePresent: 'porte-flambeau-1' }, texte: 'À genoux à la crédence.' }, { si: { roleAbsent: 'porte-flambeau-1' }, texte: 'À genoux devant l’autel, côté Épître, tenant le flambeau.' }], position: 'credence', actions: [
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'te-igitur', signal: 'Sanctus achevé.', action: 'Il reste à genoux devant l’autel, côté Épître, tenant le flambeau droit.', fiche: 'À genoux devant l’autel, côté Épître, flambeau droit', position: 'flambeaux-epitre', niveau: 'usage' },
            { si: { aucunDesRoles: ['naviculaire'], rolePresent: 'porte-flambeau-1' }, moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur* ; le thuriféraire s’agenouille sur le côté des marches, côté Épître.', action: 'Il va à sa gauche, met de l’encens dans l’encensoir, sans bénédiction, puis revient à sa place.', fiche: 'Encens dans l’encensoir, à gauche du thuriféraire ; retour à sa place', position: 'elevation-naviculaire', niveau: 'usage' }
          ] },
        'consecration': {
          posture: [{ si: { rolePresent: 'porte-flambeau-1' }, texte: 'À genoux à la crédence.' }, { si: { roleAbsent: 'porte-flambeau-1' }, texte: 'À genoux devant l’autel, côté Épître, avec le flambeau.' }],
          position: 'credence',
          actions: [
            { si: { rolePresent: 'porte-flambeau-1' }, moment: 'elevation-hostie', signal: 'Le célébrant fait la génuflexion, élève l’hostie, puis refait la génuflexion ; de même pour le calice.', action: 'Il donne un coup de clochette à chacun de ces moments.', fiche: 'Un coup de clochette à chacune', position: 'credence', niveau: 'rubrique', note: 'Clochette aux élévations : rubrique ; génuflexion, élévation, génuflexion : usage.' },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'elevation-hostie', signal: 'Élévations.', action: 'Il tient le flambeau droit, regarde l’hostie, puis le calice, et s’incline profondément pendant les génuflexions du célébrant.', fiche: 'Regarder l’élévation ; inclination profonde aux génuflexions', position: 'flambeaux-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'fin', signal: 'Calice reposé et génuflexion du célébrant faite, s’il n’y a pas de communion des fidèles et que le clergé du chœur ne reste pas à genoux ce jour-là.', action: 'Il se lève avec le second acolyte ; ils font ensemble la génuflexion au milieu, rapportent les flambeaux à la sacristie et reviennent à la crédence.', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour à la crédence', position: 'credence', niveau: 'usage', horsPlan: true }
          ]
        },
        'canon-fin': { posture: 'À genoux à la crédence (ou devant l’autel avec le flambeau, s’il y a communion des fidèles).', position: 'credence', actions: [] },
        'pater-agnus': {
          posture: 'À genoux à la crédence (debout pendant le Pater là où c’est l’usage).',
          position: 'credence',
          actions: [
            { si: { rolePresent: 'thuriferaire' }, moment: 'paix-choeur', signal: 'Le thuriféraire lui dit *Pax tecum* (s’il ne tient pas de flambeau).', action: 'Il reçoit la paix (*Et cum spiritu tuo*), s’incline, puis la donne au second acolyte (*Pax tecum*). S’il tient un flambeau, il ne la reçoit pas.', fiche: '**Et cum spiritu tuo** ; paix au second acolyte : **Pax tecum** (sauf s’il tient un flambeau)', position: 'credence', texte: 'Et cum spiritu tuo. — Pax tecum.', voix: 'basse', niveau: 'rubrique', note: 'Les acolytes aux flambeaux ne reçoivent pas la paix.' },
            { moment: 'agnus', signal: 'Le célébrant dit l’Agnus Dei.', action: 'Il se frappe la poitrine trois fois avec lui.', fiche: 'Se frapper la poitrine, trois fois', position: 'credence', niveau: 'usage' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux à la crédence.',
          position: 'credence',
          actions: [
            { si: { rolePresent: 'porte-flambeau-1' }, moment: 'communion-hostie', signal: 'Le célébrant dit *Domine, non sum dignus*.', action: 'Il sonne la clochette une fois à chacun des trois.', fiche: 'Un coup de clochette, trois fois', position: 'credence', niveau: 'usage' }
          ]
        },
        'communion-fideles': {
          posture: [{ si: { rolePresent: 'porte-flambeau-1' }, texte: 'À genoux ; sur le bord du marchepied s’il communie.' }, { si: { roleAbsent: 'porte-flambeau-1' }, texte: 'À genoux devant l’autel avec le flambeau jusqu’à la fermeture du tabernacle ; sur le bord du marchepied s’il communie.' }],
          position: 'credence',
          actions: [
            { si: { rolePresent: 'porte-flambeau-1' }, moment: 'indulgentiam', signal: '*Indulgentiam*.', action: 'S’il communie, il monte avec les autres servants et s’agenouille sur le bord du marchepied, dans la ligne qui va du thuriféraire (côté Épître) au cérémoniaire (côté Évangile) ; il se lève avec tous quand le cérémoniaire se lève.', fiche: 'S’il communie : à genoux sur le bord du marchepied, dans la ligne ; se lever avec tous', position: 'communion-servant-3', niveau: 'usage', parcours: [{ moment: 'communion', position: 'credence' }] },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'communion', signal: 'Le célébrant distribue la communion aux fidèles.', action: 'Il reste à genoux devant l’autel, côté Épître, tenant le flambeau.', fiche: 'À genoux devant l’autel, côté Épître, flambeau droit', position: 'flambeaux-epitre', niveau: 'rubrique' },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'fin', signal: 'Le tabernacle est refermé.', action: 'Il se lève avec le second acolyte ; ils font ensemble la génuflexion *in plano* au milieu, rapportent les flambeaux à la sacristie et reviennent à la crédence.', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour à la crédence', position: 'credence', niveau: 'usage', note: 'On se relève une fois le tabernacle refermé.' }
          ]
        },
        'ablutions': {
          posture: 'Debout ; au coin de l’Épître pour les burettes.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'purification', signal: 'Le célébrant a communié (et le tabernacle est refermé) ; sauf s’il tient encore un flambeau (voir ci-dessous).', action: 'Il prend les burettes et monte à la droite du sous-diacre ; il les lui présente pour la purification et les ablutions, puis les reprend et les reporte à la crédence.', fiche: 'Burettes, à droite du sous-diacre : purification, ablutions ; à la crédence', position: 'marchepied-droite', niveau: 'rubrique' },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'purification', signal: 'S’il a tenu un flambeau pendant la communion des fidèles, il est encore au rail ou en chemin vers la sacristie.', action: 'Le thuriféraire présente les burettes au sous-diacre à sa place ; il reprend son service à son retour à la crédence.', fiche: 'Le thuriféraire présente les burettes à sa place', position: 'credence', niveau: 'usage' }
          ]
        },
        'postcommunion': { posture: 'Debout à la crédence pendant les oraisons ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
        'renvoi-benediction': {
          posture: 'À genoux à la crédence pour la bénédiction.',
          position: 'credence',
          actions: [
            { si: { eveque: false }, moment: 'benediction', signal: 'Le célébrant bénit le peuple.', action: 'Il se signe et répond *Amen*.', fiche: 'Signe de croix ; **Amen**', position: 'credence', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'benediction', signal: 'L’évêque, du trône, bénit le peuple.', action: 'Il se signe et répond *Amen*.', fiche: 'Signe de croix ; **Amen**', position: 'credence', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'credence',
          actions: [
            { moment: 'verbum-caro', signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il la fait en même temps.', fiche: 'Génuflexion', position: 'credence', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il prend son chandelier à la crédence et se place avec le second acolyte au bas des marches, côté Épître, derrière le thuriféraire.', fiche: 'Chandelier ; au bas des marches, côté Épître, derrière le thuriféraire', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, tenant le chandelier.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'reverence', signal: 'Le clergé fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* en même temps, puis reprend sa place dans la procession et rentre à la sacristie.', fiche: 'Génuflexion *in plano* ; départ en procession', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'sacristie', signal: 'Arrivés à la sacristie.', action: 'Il s’incline vers la croix avec tous, éteint son chandelier, puis retourne éteindre les cierges de l’autel avec le second acolyte et quitte le surplis.', fiche: 'Salut de la croix ; chandelier et cierges éteints', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       SECOND ACOLYTE (messe solennelle). Sans porte-flambeaux, il tient le
       second flambeau (si: roleAbsent porte-flambeau-2).
       ===================================================================== */
    'acolyte-2': {
      resume: [{ si: { rolePresent: 'porte-flambeau-2' }, texte: 'Le second acolyte porte son chandelier à l’entrée, à l’évangile et à la sortie, à gauche du premier. Sa place est à la crédence. Il reçoit le voile du calice, présente la burette d’eau, verse l’eau au lavabo et apporte le voile du calice au sous-diacre après les ablutions.' }, { si: { roleAbsent: 'porte-flambeau-2' }, texte: 'Le second acolyte porte son chandelier à l’entrée, à l’évangile et à la sortie, à gauche du premier. Sa place est à la crédence. Il reçoit le voile du calice, présente la burette d’eau, verse l’eau au lavabo et apporte le voile du calice au sous-diacre après les ablutions. Il tient un flambeau de la consécration à la communion.' }],
      vetements: 'Soutane et [[surplis]].',
      objets: [{ si: { rolePresent: 'porte-flambeau-2' }, texte: 'Son [[chandeliers-acolytes|chandelier d’acolyte]] (entrée, évangile, sortie) ; à la crédence : burette d’eau, bassin, voile du calice.' }, { si: { roleAbsent: 'porte-flambeau-2' }, texte: 'Son [[chandeliers-acolytes|chandelier d’acolyte]] (entrée, évangile, sortie) ; à la crédence : burette d’eau, bassin, voile du calice ; un [[flambeau]] de la consécration à la communion.' }],
      placeDebut: 'Sacristie, à gauche du premier acolyte.',
      attention: [
        'Il agit en même temps que le premier acolyte ; génuflexion toujours *in plano*.',
        'Le chandelier se tient de la main extérieure par le nœud, l’autre main sous le pied (côté Évangile : main gauche au nœud).',
        'Paix : il la reçoit du premier acolyte, sauf quand les acolytes tiennent les flambeaux.',
        { si: { roleAbsent: 'porte-flambeau-2' }, texte: 'Il tient le second flambeau, du côté de l’Évangile.' },
        { si: { eveque: true }, texte: 'Avant l’évangile, les acolytes vont d’abord au trône, derrière le thuriféraire et devant le sous-diacre et le diacre, et s’agenouillent en ligne derrière les ministres pendant la bénédiction du diacre ; puis ils vont au lieu de l’évangile. Ils font la génuflexion simple à l’évêque en arrivant au trône, en le quittant et en passant devant lui.' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { si: { rolePresent: 'crucifere' }, signal: 'Avant l’arrivée du clergé.', action: 'Il revêt la soutane et le surplis, allume avec le premier acolyte les cierges de l’autel, puis son chandelier ; il se place à gauche du crucifère.', fiche: 'Cierges, avec le premier acolyte ; chandelier allumé ; à gauche du crucifère', position: 'sacristie', niveau: 'usage' },
            { si: { aucunDesRoles: ['crucifere', 'naviculaire'] }, signal: 'Avant l’arrivée du clergé.', action: 'Il revêt la soutane et le surplis, allume avec le premier acolyte les cierges de l’autel, puis son chandelier ; il se place à gauche du premier acolyte.', fiche: 'Cierges, avec le premier acolyte ; chandelier allumé ; à sa gauche', position: 'sacristie', niveau: 'usage' },
            { si: { rolePresent: 'naviculaire', roleAbsent: 'crucifere' }, signal: 'Avant l’arrivée du clergé.', action: 'Il revêt la soutane et le surplis, allume avec le premier acolyte les cierges de l’autel, puis son chandelier ; il se place à gauche du naviculaire, qui porte la croix.', fiche: 'Cierges, avec le premier acolyte ; chandelier allumé ; à gauche du naviculaire', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout, tenant le chandelier.',
          position: 'credence',
          actions: [
            { si: { rolePresent: 'crucifere' }, moment: 'depart', signal: 'La procession se met en marche.', action: 'Il marche à gauche du crucifère, le chandelier tenu droit.', fiche: 'À gauche du crucifère, chandelier droit', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { aucunDesRoles: ['crucifere', 'naviculaire'] }, moment: 'depart', signal: 'La procession se met en marche.', action: 'Il marche à gauche du premier acolyte, le chandelier tenu droit.', fiche: 'À gauche du premier acolyte, chandelier droit', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { rolePresent: 'naviculaire', roleAbsent: 'crucifere' }, moment: 'depart', signal: 'La procession se met en marche.', action: 'Il marche à gauche du naviculaire, qui porte la croix, le chandelier tenu droit.', fiche: 'À gauche du naviculaire, chandelier droit', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il s’arrête du côté de l’Évangile, fait la génuflexion *in plano* avec le clergé, puis va poser son chandelier sur la crédence, à côté de celui du premier acolyte, et y reste (à genoux pendant les prières au bas de l’autel).', fiche: 'Côté Évangile : génuflexion *in plano* ; chandelier à la crédence ; y rester', position: 'bas-cote-evangile', niveau: 'rubrique', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { avec: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il s’arrête du côté de l’Évangile, fait la génuflexion *in plano* avec le clergé, puis va poser son chandelier sur la crédence, à côté de celui du premier acolyte, et y reste (à genoux pendant l’aspersion et les prières au bas de l’autel).', fiche: 'Côté Évangile : génuflexion *in plano* ; chandelier à la crédence ; y rester', position: 'bas-cote-evangile', niveau: 'rubrique', parcours: [{ moment: 'places', position: 'credence' }] }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux à la crédence.',
          position: 'credence',
          actions: [
            { moment: 'montee', signal: 'Le célébrant monte à l’autel.', action: 'Il se lève et se tient debout à la crédence, tourné vers l’autel.', fiche: 'Debout à la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'introit-kyrie': { posture: 'Debout à la crédence ; assis au banc des servants pendant que le clergé est assis.', position: 'credence', actions: [] },
        'gloria': { posture: 'Debout à la crédence ; assis au banc des servants pendant que le clergé est assis ; inclinations avec le clergé ; signe de croix à *Cum Sancto Spiritu*.', position: 'credence', actions: [] },
        'collecte': { posture: 'Debout à la crédence ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
        'epitre': { posture: 'Debout à la crédence (ou assis au banc des servants là où c’est l’usage).', position: 'credence', actions: [] },
        'evangile': {
          posture: 'Debout ; au lieu de l’évangile, à la gauche du sous-diacre, tenant le chandelier.',
          position: 'lieu-evangile',
          actions: [
            { si: { eveque: false }, moment: 'imposition', signal: 'Le premier acolyte prend son chandelier.', action: 'Il prend le sien et l’accompagne au bas des marches, au milieu ; il fait la génuflexion avec tous et se rend au lieu de l’évangile, à la gauche du sous-diacre.', fiche: 'Chandelier ; au milieu, génuflexion ; au lieu de l’évangile, à gauche du sous-diacre', position: 'bas-milieu', niveau: 'rubrique', parcours: [{ moment: 'annonce', position: 'lieu-evangile-acolyte-2' }] },
            { si: { eveque: true }, moment: 'imposition', signal: 'Le premier acolyte prend son chandelier.', action: 'Il prend le sien et l’accompagne au bas des marches, au milieu ; quand le diacre y est descendu avec le livre, il fait la génuflexion avec tous et se rend au trône à la gauche du premier acolyte, derrière le thuriféraire ; il fait la génuflexion à l’évêque et s’agenouille en ligne derrière le diacre et le sous-diacre pendant la bénédiction du diacre ; puis il se rend au lieu de l’évangile, à la gauche du sous-diacre.', fiche: 'Chandelier ; au milieu, génuflexion ; au trône, derrière le thuriféraire : génuflexion, à genoux ; au lieu de l’évangile, à gauche du sous-diacre', position: 'bas-milieu', niveau: 'rubrique', parcours: [{ moment: 'annonce', position: 'lieu-evangile-acolyte-2' }] },
            { moment: 'baiser-livre', signal: 'Fin de l’évangile.', action: 'Il revient au milieu avec le premier acolyte, fait la génuflexion *in plano* et repose son chandelier sur la crédence.', fiche: 'Au milieu, génuflexion ; chandelier à la crédence', position: 'credence', niveau: 'rubrique' }
          ]
        },
        'credo': { posture: 'Debout à la crédence ; assis au banc des servants pendant que le clergé est assis ; à genoux pendant le chant de *Et incarnatus est* à *homo factus est*.', position: 'credence', actions: [] },
        'offertoire': {
          posture: 'Debout ; au coin de l’Épître pour la burette d’eau.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'calice', signal: 'Le diacre ôte le voile du calice.', action: 'Il monte le recevoir, le plie et le porte à la crédence.', fiche: 'Voile reçu, plié ; à la crédence', position: 'credence', niveau: 'usage' },
            { moment: 'calice', signal: 'Le premier acolyte monte avec la burette de vin.', action: 'Il monte avec la burette d’eau et la présente au sous-diacre après le vin ; il la reprend.', fiche: 'Eau, présentée au sous-diacre après le vin ; reprise', position: 'burettes-second', niveau: 'rubrique' },
            { moment: 'offrande-calice', signal: 'Burette reprise.', action: 'Il prend à la crédence le bassin et la burette d’eau du lavabo.', fiche: 'Bassin et eau du lavabo', position: 'credence', niveau: 'usage' }
          ]
        },
        'lavabo': {
          posture: 'Debout au coin de l’Épître, puis à la crédence.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'lavabo', signal: 'Le célébrant vient au coin de l’Épître pour le lavabo.', action: 'À gauche du premier acolyte, il verse l’eau sur l’extrémité des doigts du célébrant au-dessus du bassin, puis rapporte bassin et burette à la crédence.', fiche: 'Eau sur les doigts, à gauche du premier acolyte ; bassin à la crédence', position: 'burettes-second', niveau: 'rubrique' },
            { moment: 'encensement-acolytes', signal: 'Le thuriféraire vient vers les acolytes.', action: 'Il le salue, reçoit un coup simple d’encensoir et le salue de nouveau.', fiche: 'Salut ; encensé : un coup simple ; salut', position: 'credence', niveau: 'usage' }
          ]
        },
        'preface-sanctus': {
          posture: 'Debout à la crédence ; à genoux au Sanctus.',
          position: 'credence',
          actions: [
            { si: { roleAbsent: 'porte-flambeau-2' }, moment: 'preface', signal: 'Le célébrant commence la préface ; le cérémoniaire fait signe.', action: 'Avec le premier acolyte, il va chercher un flambeau allumé à la sacristie et s’agenouille *in plano* devant l’autel, du côté de l’Évangile, le flambeau tenu de la main gauche.', fiche: 'Flambeau allumé à la sacristie ; à genoux *in plano*, côté Évangile', position: 'flambeaux-evangile', niveau: 'rubrique' }
          ]
        },
        'canon-avant': { posture: [{ si: { rolePresent: 'porte-flambeau-2' }, texte: 'À genoux à la crédence.' }, { si: { roleAbsent: 'porte-flambeau-2' }, texte: 'À genoux devant l’autel, côté Évangile, avec le flambeau.' }], position: 'credence', actions: [] },
        'consecration': {
          posture: [{ si: { rolePresent: 'porte-flambeau-2' }, texte: 'À genoux à la crédence ; inclination profonde aux génuflexions du célébrant.' }, { si: { roleAbsent: 'porte-flambeau-2' }, texte: 'À genoux devant l’autel, côté Évangile, avec le flambeau ; inclination profonde aux génuflexions du célébrant.' }],
          position: 'credence',
          actions: [
            { si: { roleAbsent: 'porte-flambeau-2' }, moment: 'elevation-hostie', signal: 'Élévations.', action: 'Il tient le flambeau droit, regarde l’hostie, puis le calice, et s’incline profondément pendant les génuflexions du célébrant.', fiche: 'Regarder l’élévation ; inclination profonde aux génuflexions', position: 'flambeaux-evangile', niveau: 'usage' },
            { si: { roleAbsent: 'porte-flambeau-2' }, moment: 'fin', signal: 'Calice reposé et génuflexion du célébrant faite, s’il n’y a pas de communion des fidèles et que le clergé du chœur ne reste pas à genoux ce jour-là.', action: 'Il se lève avec le premier acolyte ; ils font ensemble la génuflexion au milieu, rapportent les flambeaux à la sacristie et reviennent à la crédence.', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour à la crédence', position: 'credence', niveau: 'usage', horsPlan: true }
          ]
        },
        'canon-fin': { posture: 'À genoux à la crédence (ou devant l’autel avec le flambeau, s’il y a communion des fidèles).', position: 'credence', actions: [] },
        'pater-agnus': {
          posture: 'À genoux à la crédence (debout pendant le Pater là où c’est l’usage).',
          position: 'credence',
          actions: [
            { moment: 'paix-choeur', signal: 'Le premier acolyte lui dit *Pax tecum*.', action: 'Il reçoit la paix (*Et cum spiritu tuo*) et s’incline. S’il tient un flambeau, il ne la reçoit pas.', fiche: '**Et cum spiritu tuo** (sauf s’il tient un flambeau)', position: 'credence', texte: 'Et cum spiritu tuo.', voix: 'basse', niveau: 'rubrique' }
          ]
        },
        'communion-pretre': { posture: 'À genoux à la crédence ; incliné pendant le Confiteor, s’il est chanté.', position: 'credence', actions: [] },
        'communion-fideles': {
          posture: [{ si: { rolePresent: 'porte-flambeau-2' }, texte: 'À genoux ; sur le bord du marchepied s’il communie.' }, { si: { roleAbsent: 'porte-flambeau-2' }, texte: 'À genoux devant l’autel avec le flambeau jusqu’à la fermeture du tabernacle ; sur le bord du marchepied s’il communie.' }],
          position: 'credence',
          actions: [
            { si: { rolePresent: 'porte-flambeau-2' }, moment: 'indulgentiam', signal: '*Indulgentiam*.', action: 'S’il communie, il monte avec les autres servants et s’agenouille sur le bord du marchepied, dans la ligne du thuriféraire au cérémoniaire ; il se lève avec tous quand le cérémoniaire se lève.', fiche: 'S’il communie : à genoux sur le bord du marchepied, dans la ligne ; se lever avec tous', position: 'communion-servant-4', niveau: 'usage', parcours: [{ moment: 'communion', position: 'credence' }] },
            { si: { roleAbsent: 'porte-flambeau-2' }, moment: 'communion', signal: 'Le célébrant distribue la communion aux fidèles.', action: 'Il reste à genoux devant l’autel, côté Évangile, tenant le flambeau ; une fois le tabernacle refermé, il rapporte le flambeau à la sacristie avec le premier acolyte (génuflexion au milieu).', fiche: 'À genoux devant l’autel, côté Évangile ; le tabernacle refermé, génuflexion au milieu ensemble ; flambeau à la sacristie', position: 'flambeaux-evangile', niveau: 'rubrique', parcours: [{ moment: 'fin', position: 'credence' }] }
          ]
        },
        'ablutions': {
          posture: 'Debout ; au côté de l’Évangile pour le voile du calice.',
          position: 'credence',
          actions: [
            { moment: 'calice', signal: 'Le sous-diacre passe au côté de l’Évangile pour purifier le calice.', action: 'Il lui apporte le voile du calice (génuflexion *in plano* au milieu) et le pose près de lui, sur l’autel ; il revient à la crédence.', fiche: 'Voile du calice sur l’autel, côté Évangile (génuflexion au milieu) ; retour à la crédence', position: 'coin-evangile-marches', niveau: 'usage' }
          ]
        },
        'postcommunion': { posture: 'Debout à la crédence pendant les oraisons ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
        'renvoi-benediction': { posture: 'À genoux à la crédence pour la bénédiction ; il se signe.', position: 'credence', actions: [] },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'credence',
          actions: [
            { moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il prend son chandelier et se place avec le premier acolyte au bas des marches.', fiche: 'Chandelier ; au bas des marches, avec le premier acolyte', position: 'bas-cote-evangile', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, tenant le chandelier.',
          position: 'bas-cote-evangile',
          actions: [
            { moment: 'reverence', signal: 'Le clergé fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* en même temps et rentre à la sacristie à sa place ; il s’y incline vers la croix, éteint son chandelier et aide à éteindre les cierges de l’autel.', fiche: 'Génuflexion *in plano* ; à la sacristie, salut de la croix ; chandelier et cierges éteints', position: 'bas-cote-evangile', niveau: 'usage', parcours: [{ moment: 'sacristie', position: 'sacristie' }] }
          ]
        }
      }
    },

    /* =====================================================================
       CRUCIFÈRE (messe solennelle, à partir de 8 servants)
       ===================================================================== */
    'crucifere': {
      resume: 'Le crucifère porte la croix de procession à l’entrée et à la sortie, entre les deux acolytes. À la messe solennelle d’un prêtre, c’est un usage courant. Pendant la messe, il se tient au banc des servants.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'La [[croix-procession|croix de procession]], le crucifix tourné vers l’avant.',
      placeDebut: 'Sacristie, derrière le thuriféraire, entre les deux acolytes.',
      attention: [
        'En portant la croix, il ne fait ni génuflexion ni inclination ; il s’arrête simplement pendant que les autres font la révérence.',
        'Il tient la croix de la main droite plus haut, la main gauche plus bas, la hampe droite.',
        'Hors de l’entrée et de la sortie, il suit les postures des servants au banc.',
        { si: { eveque: true }, texte: 'Sans la croix, il fait la génuflexion simple à l’évêque quand il passe devant le trône ; en portant la croix, il ne fait aucune révérence.' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis, prend la croix de procession et se place derrière le thuriféraire, entre les deux acolytes.', fiche: 'Croix de procession, entre les acolytes', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout, portant la croix.',
          position: 'credence',
          actions: [
            { moment: 'depart', signal: 'Signal du départ.', action: 'Il marche derrière le thuriféraire, entre les acolytes, la croix bien droite.', fiche: 'Derrière le thuriféraire, entre les acolytes, croix droite', position: 'bas-milieu', niveau: 'usage' },
            { moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il s’arrête au milieu, sans révérence, pendant que les autres font la génuflexion ; puis il va placer la croix dans son support, près de la crédence.', fiche: 'Au milieu, sans révérence ; croix dans son support', position: 'bas-milieu', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { moment: 'places', signal: 'Croix placée.', action: 'Il va à sa place au banc des servants (génuflexion *in plano* au milieu s’il y passe).', fiche: 'À sa place, au banc des servants', position: 'banc-servants', niveau: 'usage' }
          ]
        },
        'prieres-bas': { posture: 'À genoux au banc des servants.', position: 'banc-servants', actions: [] },
        'introit-kyrie': { posture: 'Debout au banc des servants ; assis si le clergé s’assied.', position: 'banc-servants', actions: [] },
        'gloria': { posture: 'Debout ; assis pendant que le clergé est assis ; inclinations avec le clergé ; signe de croix à *Cum Sancto Spiritu*.', position: 'banc-servants', actions: [] },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'banc-servants', actions: [] },
        'epitre': { posture: 'Assis au banc des servants (usage).', position: 'banc-servants', actions: [] },
        'evangile': { posture: 'Debout, tourné vers le livre ; trois petits signes de croix à l’annonce.', position: 'banc-servants', actions: [] },
        'credo': { posture: 'Debout ; assis pendant que le clergé est assis ; inclination profonde de *Et incarnatus est* à *homo factus est* (génuflexion s’il est debout).', position: 'banc-servants', actions: [] },
        'offertoire': { posture: 'Assis au banc des servants ; debout pendant l’encensement du peuple.', position: 'banc-servants', actions: [] },
        'lavabo': { posture: 'Assis au banc des servants.', position: 'banc-servants', actions: [] },
        'preface-sanctus': { posture: 'Debout pendant la préface ; à genoux au Sanctus.', position: 'banc-servants', actions: [] },
        'canon-avant': { posture: 'À genoux au banc des servants.', position: 'banc-servants', actions: [] },
        'consecration': { posture: 'À genoux ; inclination profonde aux génuflexions du célébrant.', position: 'banc-servants', actions: [] },
        'canon-fin': { posture: 'À genoux au banc des servants.', position: 'banc-servants', actions: [] },
        'pater-agnus': { posture: 'À genoux (debout pendant le Pater là où c’est l’usage).', position: 'banc-servants', actions: [] },
        'communion-pretre': { posture: 'À genoux ; incliné pendant le Confiteor, s’il est chanté.', position: 'banc-servants', actions: [] },
        'communion-fideles': {
          posture: 'À genoux ; sur le bord du marchepied s’il communie.',
          position: 'banc-servants',
          actions: [
            { moment: 'indulgentiam', signal: '*Indulgentiam*.', action: 'S’il communie, il monte avec les autres servants et s’agenouille sur le bord du marchepied, dans la ligne du thuriféraire au cérémoniaire ; il se lève avec tous quand le cérémoniaire se lève.', fiche: 'S’il communie : à genoux sur le bord du marchepied, dans la ligne ; se lever avec tous', position: 'communion-servant-5', niveau: 'usage', parcours: [{ moment: 'communion', position: 'banc-servants' }] }
          ]
        },
        'ablutions': { posture: 'À genoux au banc des servants ; il se relève une fois le tabernacle refermé.', position: 'banc-servants', actions: [] },
        'postcommunion': { posture: 'Debout pendant les oraisons.', position: 'banc-servants', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'banc-servants', actions: [] },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'banc-servants',
          actions: [
            { moment: 'verbum-caro', signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il la fait avec lui, puis va prendre la croix dans son support et se place au bas des marches, au milieu, entre les acolytes, derrière le thuriféraire.', fiche: 'Génuflexion ; croix de procession ; au milieu, entre les acolytes', position: 'bas-milieu', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, portant la croix.',
          position: 'bas-milieu',
          actions: [
            { moment: 'reverence', signal: 'Le clergé fait la révérence à l’autel.', action: 'Sans faire de révérence, il se met en marche derrière le thuriféraire, entre les acolytes, et précède la procession jusqu’à la sacristie.', fiche: 'Sans révérence : croix derrière le thuriféraire, entre les acolytes', position: 'bas-milieu', niveau: 'usage' },
            { moment: 'sacristie', signal: 'Arrivé à la sacristie.', action: 'Il se range de côté, la croix tournée vers le clergé, puis replace la croix.', fiche: 'Se ranger de côté ; croix replacée', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },


    /* =====================================================================
       SERVANTS DU TRÔNE (évêque présent ; phase 4b, réponses V81 à V88).
       Le second cérémoniaire est produit par une fonction en fin de fichier
       (« Cérémoniaires en présence de l'évêque »).
       ===================================================================== */

    /* PORTE-LIVRE (minister de libro) */
    'porte-livre': {
      resume: 'Le porte-livre tient devant l’évêque, au trône, le missel ouvert chaque fois qu’il lit : l’introït, l’épître, le graduel, l’évangile, l’offertoire et la communion. Il est à genoux quand l’évêque est assis, debout quand il est debout ; le porte-bougeoir est à sa droite. Le reste du temps, il se tient à la gauche de l’évêque.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Le [[missel]] de l’évêque, marqué par le premier cérémoniaire.',
      placeDebut: 'Près du trône, à la gauche de l’évêque, où il l’attend avec le porte-bougeoir.',
      attention: [
        'Il fait la génuflexion à l’évêque avec le porte-bougeoir avant de prendre le livre et après l’avoir reposé, jamais en le tenant ; sans le livre, il fait la génuflexion simple en passant devant l’évêque.',
        'Devant l’évêque, il est à genoux quand l’évêque est assis ou à genoux, debout quand il est debout ; il tient le livre ouvert à hauteur commode, sans lire ni répondre.',
        'Hors des lectures, il se tient à la gauche de l’évêque, le porte-bougeoir à sa droite.',
        'Il n’est jamais remplacé par un autre servant et ne cumule aucune autre fonction : le livre et le bougeoir sont tenus en même temps.',
        'L’évêque dit de mémoire le Kyrie, le Gloria, le Credo, le Sanctus et l’Agnus Dei : le livre ne lui est pas présenté à ces moments.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis et reçoit du premier cérémoniaire le missel de l’évêque, marqué.', fiche: 'Missel de l’évêque, marqué', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le célébrant, ses ministres et les servants partent vers le sanctuaire.', action: 'Il se rend au trône avec le premier cérémoniaire et le porte-bougeoir (génuflexion *in plano* au milieu en passant), pose le missel à portée de main et attend l’évêque à la gauche du trône.', fiche: 'Au trône (génuflexion au milieu) ; à sa gauche, missel à portée', position: 'pres-trone-gauche', niveau: 'rubrique', note: 'Les servants de l’évêque l’attendent au trône.' }
          ]
        },
        'entree': {
          posture: 'Debout à la gauche du trône ; à genoux pendant la prière de l’évêque au prie-Dieu.',
          position: 'pres-trone-gauche',
          actions: [
            { signal: 'L’évêque entre au chœur.', action: 'Il fait la génuflexion simple à l’évêque quand il passe, puis s’agenouille à sa place pendant sa prière au prie-Dieu ; il se relève quand l’évêque se relève.', fiche: 'Génuflexion à l’évêque ; à genoux pendant sa prière', position: 'pres-trone-gauche', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux à sa place pendant les prières dites par l’évêque ; debout quand il revient au trône.',
          position: 'pres-trone-gauche',
          actions: [
            { signal: 'L’évêque, ayant béni le célébrant, retourne au trône en bénissant le chœur.', action: 'Il se signe à la bénédiction, se lève et fait la génuflexion à l’évêque quand il arrive au trône.', fiche: 'Signe de croix ; debout ; génuflexion à l’évêque à son arrivée', position: 'pres-trone-gauche', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout ; devant l’évêque, debout, pendant la lecture de l’introït.',
          position: 'devant-trone',
          actions: [
            { signal: 'Le célébrant, encensé, lit l’introït ; le premier cérémoniaire fait signe.', action: 'Il fait la génuflexion à l’évêque avec le porte-bougeoir, prend le missel, vient devant le trône et, debout, tient devant l’évêque le livre ouvert à l’introït.', fiche: 'Génuflexion à l’évêque ; debout devant lui, missel ouvert à l’introït', position: 'devant-trone', niveau: 'rubrique', note: 'Missel tenu par le porte-livre, le porte-bougeoir à sa droite.' },
            { signal: 'L’évêque a lu l’introït et commence le Kyrie.', action: 'Il ferme le livre, retourne à sa place, l’y pose et fait la génuflexion à l’évêque avec le porte-bougeoir.', fiche: 'Livre fermé ; à sa place ; génuflexion à l’évêque', position: 'pres-trone-gauche', niveau: 'rubrique' }
          ]
        },
        'gloria': { posture: 'Debout à la gauche du trône ; inclinations avec le clergé ; signe de croix à *Cum Sancto Spiritu*.', position: 'pres-trone-gauche', actions: [] },
        'collecte': { posture: 'Debout à la gauche du trône ; inclination de tête à *Oremus*.', position: 'pres-trone-gauche', actions: [] },
        'epitre': {
          posture: 'À genoux devant l’évêque, assis, pour l’épître et le graduel ; à sa place pendant la bénédiction du sous-diacre.',
          position: 'devant-trone',
          actions: [
            { moment: 'epitre', signal: 'Le sous-diacre commence l’épître ; l’évêque s’est assis ; le premier cérémoniaire fait signe.', action: 'Il fait la génuflexion à l’évêque avec le porte-bougeoir, prend le missel, vient devant le trône et s’agenouille en tenant le livre ouvert à l’épître.', fiche: 'Génuflexion à l’évêque ; à genoux devant lui, missel ouvert à l’épître', position: 'devant-trone', niveau: 'rubrique', note: 'À genoux quand l’évêque est assis.' },
            { signal: 'L’évêque a lu l’épître.', action: 'Il se relève et se retire à sa place avec le porte-bougeoir, sans génuflexion, le livre ouvert au graduel, pour laisser venir le sous-diacre.', fiche: 'Se retirer, sans génuflexion, livre ouvert au graduel', position: 'pres-trone-gauche', niveau: 'usage' },
            { signal: 'Le sous-diacre, béni, est retourné à l’autel.', action: 'Il revient devant l’évêque, assis, et s’agenouille en tenant le missel ouvert au graduel (alléluia ou trait).', fiche: 'À genoux devant l’évêque, missel ouvert au graduel', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: 'Devant l’évêque pour la lecture de l’évangile (à genoux s’il est assis, debout s’il est debout) ; debout à sa place, tourné vers le diacre, pendant le chant.',
          position: 'devant-trone',
          actions: [
            { signal: 'Graduel lu ; le diacre porte l’évangéliaire à l’autel.', action: 'Il tourne jusqu’à l’évangile et tient le missel ouvert devant l’évêque ; lecture faite, il ferme le livre, retourne à sa place, l’y pose et fait la génuflexion à l’évêque avec le porte-bougeoir.', fiche: 'Missel ouvert à l’évangile ; puis livre fermé ; à sa place ; génuflexion', position: 'devant-trone', niveau: 'rubrique' },
            { signal: 'Le diacre annonce *Sequentia sancti Evangelii*.', action: 'Tourné vers lui, il fait les trois petits signes de croix et incline la tête au saint Nom.', fiche: 'Trois petits signes de croix', position: 'pres-trone-gauche', niveau: 'rubrique' }
          ]
        },
        'credo': { posture: 'Debout à la gauche du trône ; génuflexion de *Et incarnatus est* à *homo factus est* avec le clergé qui récite ; inclination profonde pendant le chant de ces mots.', position: 'pres-trone-gauche', actions: [] },
        'offertoire': {
          posture: 'Debout devant l’évêque pour la lecture de l’offertoire ; puis debout à sa place.',
          position: 'devant-trone',
          actions: [
            { moment: 'oremus', signal: 'Le célébrant chante *Oremus* ; l’évêque se lève ; le premier cérémoniaire fait signe.', action: 'Il fait la génuflexion à l’évêque avec le porte-bougeoir, prend le missel et, debout devant l’évêque, le tient ouvert à l’antienne d’offertoire ; lecture faite, il ferme le livre, retourne à sa place, l’y pose et fait la génuflexion.', fiche: 'Génuflexion à l’évêque ; debout devant lui, missel ouvert à l’offertoire ; puis à sa place ; génuflexion', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'lavabo': { posture: 'Debout à la gauche du trône.', position: 'pres-trone-gauche', actions: [] },
        'preface-sanctus': { posture: 'Debout à la gauche du trône ; à genoux au Sanctus.', position: 'pres-trone-gauche', actions: [] },
        'canon-avant': { posture: 'À genoux à la gauche du trône.', position: 'pres-trone-gauche', actions: [] },
        'consecration': { posture: 'À genoux à la gauche du trône ; inclination profonde aux génuflexions du célébrant.', position: 'pres-trone-gauche', actions: [] },
        'canon-fin': { posture: 'À genoux à la gauche du trône.', position: 'pres-trone-gauche', actions: [] },
        'pater-agnus': {
          posture: 'À genoux à la gauche du trône (debout pendant le Pater là où c’est l’usage).',
          position: 'pres-trone-gauche',
          actions: [
            { moment: 'paix-choeur', signal: 'Le premier cérémoniaire vient à lui et lui dit *Pax tecum*.', action: 'Il reçoit la paix (*Et cum spiritu tuo*), s’incline, puis la donne au porte-bougeoir (*Pax tecum*).', fiche: '**Et cum spiritu tuo** ; paix au porte-bougeoir : **Pax tecum**', position: 'pres-trone-gauche', texte: 'Et cum spiritu tuo. — Pax tecum.', voix: 'basse', niveau: 'usage' }
          ]
        },
        'communion-pretre': { posture: 'À genoux à la gauche du trône ; incliné pendant le Confiteor, s’il est chanté.', position: 'pres-trone-gauche', actions: [] },
        'communion-fideles': {
          posture: 'À genoux à la gauche du trône ; il se relève une fois le tabernacle refermé.',
          position: 'pres-trone-gauche',
          actions: [
            { moment: 'indulgentiam', signal: '*Indulgentiam*.', action: 'S’il communie, il s’agenouille sur le bord du marchepied, dans la ligne des servants, juste avant les cérémoniaires (du côté de l’Évangile) ; il se lève avec tous quand le premier cérémoniaire se lève et regagne sa place.', fiche: 'S’il communie : à genoux sur le bord du marchepied, avant les cérémoniaires, côté Évangile ; se lever avec tous', position: 'marchepied-gauche', niveau: 'usage', parcours: [{ moment: 'communion', position: 'pres-trone-gauche' }] }
          ]
        },
        'ablutions': { posture: 'À genoux à la gauche du trône ; il se relève une fois le tabernacle refermé.', position: 'pres-trone-gauche', actions: [] },
        'postcommunion': {
          posture: 'Debout devant l’évêque pour l’antienne de communion ; debout à sa place pendant les oraisons.',
          position: 'devant-trone',
          actions: [
            { signal: 'Le célébrant lit l’antienne de communion au coin de l’Épître ; le premier cérémoniaire fait signe.', action: 'Il fait la génuflexion à l’évêque avec le porte-bougeoir, prend le missel et, debout, le tient ouvert à la communion devant l’évêque ; lecture faite, il ferme le livre, retourne à sa place, l’y pose et fait la génuflexion.', fiche: 'Génuflexion à l’évêque ; debout devant lui, missel ouvert à la communion ; puis à sa place ; génuflexion', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'renvoi-benediction': {
          posture: 'À genoux à la gauche du trône pour la bénédiction de l’évêque.',
          position: 'pres-trone-gauche',
          actions: [
            { signal: 'L’évêque chante la bénédiction.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'pres-trone-gauche', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': { posture: 'Debout à la gauche du trône ; génuflexion à *Et Verbum caro factum est*.', position: 'pres-trone-gauche', actions: [] },
        'retour-sacristie': {
          posture: 'Debout à la gauche du trône.',
          position: 'pres-trone-gauche',
          actions: [
            { signal: 'Le clergé de la messe est sorti ; l’évêque descend du trône et se retire.', action: 'Il fait la génuflexion à l’évêque quand il passe, puis rapporte le missel à la sacristie (génuflexion *in plano* au milieu en passant).', fiche: 'Génuflexion à l’évêque ; missel à la sacristie', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* PORTE-BOUGEOIR (minister de candela) */
    'porte-bougeoir': {
      resume: 'Le porte-bougeoir tient le bougeoir allumé, de la main droite, à côté du missel, chaque fois que l’évêque lit au trône : l’introït, l’épître, le graduel, l’évangile, l’offertoire et la communion. Il se tient à la droite du porte-livre et fait comme lui : à genoux quand l’évêque est assis, debout quand il est debout. Le reste du temps, il se tient à la droite de l’évêque.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Le [[bougeoir]], avec son cierge allumé.',
      placeDebut: 'Près du trône, à la droite de l’évêque, où il l’attend avec le porte-livre.',
      attention: [
        'Il agit en même temps que le porte-livre : ils font ensemble la génuflexion à l’évêque avant et après leur service, jamais en tenant le livre ou le bougeoir.',
        'Il tient le bougeoir de la main droite, la flamme à côté du livre, à la droite du porte-livre ; à genoux quand l’évêque est assis ou à genoux, debout quand il est debout.',
        'Hors des lectures, il se tient à la droite de l’évêque.',
        'Il n’est jamais remplacé par un autre servant et ne cumule aucune autre fonction.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis, prépare le bougeoir avec son cierge et l’allume.', fiche: 'Bougeoir préparé et allumé', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le célébrant, ses ministres et les servants partent vers le sanctuaire.', action: 'Il se rend au trône avec le premier cérémoniaire et le porte-livre (génuflexion *in plano* au milieu en passant) et attend l’évêque à la droite du trône.', fiche: 'Au trône (génuflexion au milieu) ; à sa droite', position: 'pres-trone-droite', niveau: 'rubrique', note: 'Les servants de l’évêque l’attendent au trône.' }
          ]
        },
        'entree': {
          posture: 'Debout à la droite du trône ; à genoux pendant la prière de l’évêque au prie-Dieu.',
          position: 'pres-trone-droite',
          actions: [
            { signal: 'L’évêque entre au chœur.', action: 'Il fait la génuflexion simple à l’évêque quand il passe, puis s’agenouille à sa place pendant sa prière au prie-Dieu ; il se relève quand l’évêque se relève.', fiche: 'Génuflexion à l’évêque ; à genoux pendant sa prière', position: 'pres-trone-droite', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux à sa place pendant les prières dites par l’évêque ; debout quand il revient au trône.',
          position: 'pres-trone-droite',
          actions: [
            { signal: 'L’évêque, ayant béni le célébrant, retourne au trône en bénissant le chœur.', action: 'Il se signe à la bénédiction, se lève et fait la génuflexion à l’évêque quand il arrive au trône.', fiche: 'Signe de croix ; debout ; génuflexion à l’évêque à son arrivée', position: 'pres-trone-droite', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout ; à la droite du porte-livre, debout, pendant la lecture de l’introït.',
          position: 'devant-trone-bougeoir',
          actions: [
            { signal: 'Le porte-livre fait la génuflexion pour venir devant l’évêque, pour l’introït.', action: 'Il la fait avec lui, prend le bougeoir et se tient debout à sa droite, la flamme à côté du livre ; lecture faite, il retourne à sa place, pose le bougeoir et fait la génuflexion avec lui.', fiche: 'Génuflexion avec le porte-livre ; debout à sa droite, flamme à côté du livre ; puis à sa place ; génuflexion', position: 'devant-trone-bougeoir', niveau: 'rubrique' }
          ]
        },
        'gloria': { posture: 'Debout à la droite du trône ; inclinations avec le clergé ; signe de croix à *Cum Sancto Spiritu*.', position: 'pres-trone-droite', actions: [] },
        'collecte': { posture: 'Debout à la droite du trône ; inclination de tête à *Oremus*.', position: 'pres-trone-droite', actions: [] },
        'epitre': {
          posture: 'À genoux à la droite du porte-livre pour l’épître et le graduel ; à sa place pendant la bénédiction du sous-diacre.',
          position: 'devant-trone-bougeoir',
          actions: [
            { signal: 'Le porte-livre vient devant l’évêque, assis, pour l’épître.', action: 'Il vient avec lui et s’agenouille à sa droite, le bougeoir à côté du livre ; il se retire avec lui pendant la bénédiction du sous-diacre, puis revient s’agenouiller pour le graduel.', fiche: 'À genoux à droite du porte-livre ; se retirer pour la bénédiction du sous-diacre ; revenir au graduel', position: 'devant-trone-bougeoir', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: 'À la droite du porte-livre pour la lecture de l’évangile ; debout à sa place, tourné vers le diacre, pendant le chant.',
          position: 'devant-trone-bougeoir',
          actions: [
            { signal: 'Graduel lu ; l’évêque lit l’évangile.', action: 'Il tient le bougeoir à côté du livre, dans la même posture que le porte-livre ; lecture faite, il retourne à sa place avec lui, pose le bougeoir et fait la génuflexion à l’évêque.', fiche: 'Bougeoir à côté du livre, même posture que le porte-livre ; puis à sa place ; génuflexion', position: 'devant-trone-bougeoir', niveau: 'rubrique' },
            { signal: 'Le diacre annonce *Sequentia sancti Evangelii*.', action: 'Tourné vers lui, il fait les trois petits signes de croix et incline la tête au saint Nom.', fiche: 'Trois petits signes de croix', position: 'pres-trone-droite', niveau: 'rubrique' }
          ]
        },
        'credo': { posture: 'Debout à la droite du trône ; génuflexion de *Et incarnatus est* à *homo factus est* avec le clergé qui récite ; inclination profonde pendant le chant de ces mots.', position: 'pres-trone-droite', actions: [] },
        'offertoire': {
          posture: 'Debout à la droite du porte-livre pour la lecture de l’offertoire ; puis debout à sa place.',
          position: 'devant-trone-bougeoir',
          actions: [
            { signal: 'Le porte-livre fait la génuflexion pour venir devant l’évêque, debout, pour l’offertoire.', action: 'Il la fait avec lui et se tient debout à sa droite, le bougeoir à côté du livre ; lecture faite, il retourne à sa place, pose le bougeoir et fait la génuflexion avec lui.', fiche: 'Génuflexion avec le porte-livre ; debout à sa droite ; puis à sa place ; génuflexion', position: 'devant-trone-bougeoir', niveau: 'rubrique' }
          ]
        },
        'lavabo': { posture: 'Debout à la droite du trône.', position: 'pres-trone-droite', actions: [] },
        'preface-sanctus': { posture: 'Debout à la droite du trône ; à genoux au Sanctus.', position: 'pres-trone-droite', actions: [] },
        'canon-avant': { posture: 'À genoux à la droite du trône.', position: 'pres-trone-droite', actions: [] },
        'consecration': { posture: 'À genoux à la droite du trône ; inclination profonde aux génuflexions du célébrant.', position: 'pres-trone-droite', actions: [] },
        'canon-fin': { posture: 'À genoux à la droite du trône.', position: 'pres-trone-droite', actions: [] },
        'pater-agnus': {
          posture: 'À genoux à la droite du trône (debout pendant le Pater là où c’est l’usage).',
          position: 'pres-trone-droite',
          actions: [
            { moment: 'paix-choeur', signal: 'Le porte-livre lui dit *Pax tecum*.', action: 'Il reçoit la paix (*Et cum spiritu tuo*), s’incline, puis la donne au caudataire (*Pax tecum*).', fiche: '**Et cum spiritu tuo** ; paix au caudataire : **Pax tecum**', position: 'pres-trone-droite', texte: 'Et cum spiritu tuo. — Pax tecum.', voix: 'basse', niveau: 'usage' }
          ]
        },
        'communion-pretre': { posture: 'À genoux à la droite du trône ; incliné pendant le Confiteor, s’il est chanté.', position: 'pres-trone-droite', actions: [] },
        'communion-fideles': {
          posture: 'À genoux à la droite du trône ; il se relève une fois le tabernacle refermé.',
          position: 'pres-trone-droite',
          actions: [
            { moment: 'indulgentiam', signal: '*Indulgentiam*.', action: 'S’il communie, il pose le bougeoir à sa place et s’agenouille sur le bord du marchepied, dans la ligne des servants, juste avant les cérémoniaires (du côté de l’Évangile) ; il se lève avec tous quand le premier cérémoniaire se lève et regagne sa place.', fiche: 'S’il communie : à genoux sur le bord du marchepied, avant les cérémoniaires, côté Évangile ; se lever avec tous', position: 'marchepied-gauche', niveau: 'usage', parcours: [{ moment: 'communion', position: 'pres-trone-droite' }] }
          ]
        },
        'ablutions': { posture: 'À genoux à la droite du trône ; il se relève une fois le tabernacle refermé.', position: 'pres-trone-droite', actions: [] },
        'postcommunion': {
          posture: 'Debout à la droite du porte-livre pour l’antienne de communion ; debout à sa place pendant les oraisons.',
          position: 'devant-trone-bougeoir',
          actions: [
            { signal: 'Le porte-livre fait la génuflexion pour venir devant l’évêque, pour l’antienne de communion.', action: 'Il la fait avec lui et se tient debout à sa droite, le bougeoir à côté du livre ; lecture faite, il retourne à sa place, pose le bougeoir et fait la génuflexion avec lui.', fiche: 'Génuflexion avec le porte-livre ; debout à sa droite ; puis à sa place ; génuflexion', position: 'devant-trone-bougeoir', niveau: 'rubrique' }
          ]
        },
        'renvoi-benediction': {
          posture: 'À genoux à la droite du trône pour la bénédiction de l’évêque.',
          position: 'pres-trone-droite',
          actions: [
            { signal: 'L’évêque chante la bénédiction.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'pres-trone-droite', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': { posture: 'Debout à la droite du trône ; génuflexion à *Et Verbum caro factum est*.', position: 'pres-trone-droite', actions: [] },
        'retour-sacristie': {
          posture: 'Debout à la droite du trône.',
          position: 'pres-trone-droite',
          actions: [
            { signal: 'Le clergé de la messe est sorti ; l’évêque descend du trône et se retire.', action: 'Il fait la génuflexion à l’évêque quand il passe, puis rapporte le bougeoir à la sacristie (génuflexion *in plano* au milieu en passant) et l’éteint.', fiche: 'Génuflexion à l’évêque ; bougeoir à la sacristie, éteint', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* CAUDATAIRE (caudatarius) */
    'caudataire': {
      resume: 'Le caudataire porte la traîne de la cappa magna de l’évêque, des deux mains, à chacun de ses déplacements : de la porte de l’église au chœur, au prie-Dieu, au bas de l’autel, au trône, et à la sortie. À l’arrêt, il se tient debout ou à genoux à l’écart, près de l’évêque : au trône, du côté de l’autel.',
      vetements: 'Soutane et [[surplis]] (une tenue propre au caudataire existe en certains lieux).',
      objets: 'La traîne de la [[cappa-magna|cappa magna]].',
      placeDebut: 'Derrière l’évêque, la traîne en mains, dès son arrivée à la porte de l’église.',
      attention: [
        'En marche, il suit l’évêque en tenant la traîne des deux mains. À l’arrêt, il se tient debout ou à genoux à l’écart, près de lui : au trône, du côté de l’autel ; au bas de l’autel, pendant les prières, à l’écart du côté de l’Évangile. Il ne s’assied pas sur la marche du trône.',
        'Quand l’évêque s’assied ou s’agenouille, il étend la traîne derrière lui.',
        'Quand il ne porte pas la traîne, il fait la génuflexion simple en passant devant l’évêque.',
        'Il n’est jamais remplacé par un autre servant et ne cumule aucune autre fonction.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, derrière l’évêque.',
          position: 'nef',
          actions: [
            { signal: 'L’évêque a revêtu la cappa.', action: 'En soutane et surplis, il se place derrière l’évêque et prend la traîne des deux mains.', fiche: 'Derrière l’évêque, traîne des deux mains', position: 'nef', niveau: 'usage' },
            { signal: 'Le clergé de la messe est parti vers le sanctuaire.', action: 'Il accompagne l’évêque à la porte de l’église en portant la traîne.', fiche: 'Traîne portée jusqu’à la porte', position: 'nef', niveau: 'rubrique', note: 'Le caudataire arrive avec l’évêque, derrière lui.' }
          ]
        },
        'entree': {
          posture: 'Debout en portant la traîne ; à genoux à l’écart pendant la prière de l’évêque au prie-Dieu.',
          position: 'pres-prie-dieu',
          actions: [
            { signal: 'L’évêque s’avance vers le chœur.', action: 'Il porte la traîne derrière lui.', fiche: 'Traîne portée derrière lui', position: 'nef', niveau: 'rubrique' },
            { signal: 'L’évêque s’agenouille au prie-Dieu.', action: 'Il étend la traîne derrière lui et s’agenouille à l’écart, près de lui.', fiche: 'Traîne étendue ; à genoux à l’écart', position: 'pres-prie-dieu', niveau: 'usage', note: 'À l’écart, près de l’évêque, traîne étendue.' },
            { si: { sans: ['aspersion'] }, signal: 'L’évêque se relève et va au bas de l’autel.', action: 'Il se relève, reprend la traîne et la porte jusqu’au bas de l’autel ; il l’étend derrière l’évêque et se retire à l’écart, du côté de l’Évangile.', fiche: 'Traîne portée, puis étendue ; à l’écart, côté Évangile', position: 'bas-ecart-evangile', niveau: 'rubrique' },
            { si: { avec: ['aspersion'] }, signal: 'L’évêque se relève et va au trône.', action: 'Il se relève, reprend la traîne et la porte jusqu’au trône ; il l’étend derrière l’évêque quand il s’assied et se retire à l’écart, du côté de l’autel.', fiche: 'Traîne portée ; étendue quand il s’assied ; à l’écart', position: 'pres-trone-est', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux à l’écart, du côté de l’Évangile, pendant les prières ; debout pour porter la traîne.',
          position: 'bas-ecart-evangile',
          actions: [
            { si: { avec: ['aspersion'] }, signal: 'L’évêque descend du trône pour les prières au bas de l’autel.', action: 'Il porte la traîne, l’étend derrière lui au bas de l’autel et se retire à l’écart, du côté de l’Évangile.', fiche: 'Traîne portée, puis étendue ; à l’écart, côté Évangile', position: 'bas-ecart-evangile', niveau: 'rubrique' },
            { moment: 'debut', signal: 'L’évêque commence *In nomine Patris*.', action: 'À genoux à l’écart, il se signe avec l’évêque et s’incline pendant les Confiteor.', fiche: 'À genoux ; signe de croix ; inclination profonde aux Confiteor', position: 'bas-ecart-evangile', niveau: 'usage' },
            { signal: 'Versets achevés ; l’évêque bénit le célébrant et retourne au trône.', action: 'Il se relève, reprend la traîne et la porte jusqu’au trône ; il l’étend derrière l’évêque quand il s’assied et se retire à l’écart, du côté de l’autel.', fiche: 'Traîne portée ; étendue quand il s’assied ; à l’écart', position: 'pres-trone-est', niveau: 'rubrique', note: 'Traîne étendue.' }
          ]
        },
        'introit-kyrie': { posture: 'Debout à l’écart, près du trône, du côté de l’autel ; il étend la traîne quand l’évêque s’assied.', position: 'pres-trone-est', actions: [] },
        'gloria': { posture: 'Debout à l’écart, près du trône ; inclinations avec le clergé ; signe de croix à *Cum Sancto Spiritu*.', position: 'pres-trone-est', actions: [] },
        'collecte': { posture: 'Debout à l’écart, près du trône ; inclination de tête à *Oremus*.', position: 'pres-trone-est', actions: [] },
        'epitre': { posture: 'Debout à l’écart, près du trône.', position: 'pres-trone-est', actions: [] },
        'evangile': {
          posture: 'Debout à l’écart, près du trône ; tourné vers le diacre pendant le chant de l’évangile.',
          position: 'pres-trone-est',
          actions: [
            { signal: 'Le diacre annonce *Sequentia sancti Evangelii*.', action: 'Il fait les trois petits signes de croix et incline la tête au saint Nom.', fiche: 'Trois petits signes de croix', position: 'pres-trone-est', niveau: 'rubrique' }
          ]
        },
        'credo': { posture: 'Debout à l’écart, près du trône ; génuflexion de *Et incarnatus est* à *homo factus est* avec le clergé qui récite ; inclination profonde pendant le chant de ces mots.', position: 'pres-trone-est', actions: [] },
        'offertoire': { posture: 'Debout à l’écart, près du trône.', position: 'pres-trone-est', actions: [] },
        'lavabo': { posture: 'Debout à l’écart, près du trône.', position: 'pres-trone-est', actions: [] },
        'preface-sanctus': {
          posture: 'Debout à l’écart, près du trône ; à genoux au Sanctus.',
          position: 'pres-trone-est',
          actions: [
            { signal: 'L’évêque s’agenouille sur le coussin devant le trône.', action: 'Il étend la traîne derrière lui, puis s’agenouille à sa place, à l’écart.', fiche: 'Traîne étendue ; à genoux à l’écart', position: 'pres-trone-est', niveau: 'usage' }
          ]
        },
        'canon-avant': { posture: 'À genoux à l’écart, près du trône.', position: 'pres-trone-est', actions: [] },
        'consecration': {
          posture: 'À genoux à l’écart, près du trône ; inclination profonde aux génuflexions du célébrant.',
          position: 'pres-trone-est',
          actions: [
            { signal: 'Le calice est reposé après l’élévation ; l’évêque se relève et retourne au trône.', action: 'Il se relève et étend la traîne quand l’évêque s’assied.', fiche: 'Debout ; traîne étendue quand il s’assied', position: 'pres-trone-est', niveau: 'usage' }
          ]
        },
        'canon-fin': { posture: 'Debout à l’écart, près du trône.', position: 'pres-trone-est', actions: [] },
        'pater-agnus': {
          posture: 'Debout à l’écart, près du trône.',
          position: 'pres-trone-est',
          actions: [
            { moment: 'paix-choeur', signal: 'Le porte-bougeoir lui dit *Pax tecum*.', action: 'Il reçoit la paix (*Et cum spiritu tuo*) et s’incline.', fiche: '**Et cum spiritu tuo**', position: 'pres-trone-est', texte: 'Et cum spiritu tuo.', voix: 'basse', niveau: 'usage' }
          ]
        },
        'communion-pretre': { posture: 'À genoux à l’écart, près du trône ; incliné pendant le Confiteor, s’il est chanté.', position: 'pres-trone-est', actions: [] },
        'communion-fideles': {
          posture: 'À genoux à l’écart, près du trône ; il se relève une fois le tabernacle refermé.',
          position: 'pres-trone-est',
          actions: [
            { moment: 'indulgentiam', signal: '*Indulgentiam*.', action: 'S’il communie, il s’agenouille sur le bord du marchepied, dans la ligne des servants, juste avant les cérémoniaires (du côté de l’Évangile) ; il se lève avec tous quand le premier cérémoniaire se lève et regagne sa place.', fiche: 'S’il communie : à genoux sur le bord du marchepied, avant les cérémoniaires, côté Évangile ; se lever avec tous', position: 'marchepied-gauche', niveau: 'usage', parcours: [{ moment: 'communion', position: 'pres-trone-est' }] }
          ]
        },
        'ablutions': { posture: 'À genoux à l’écart, près du trône ; il se relève une fois le tabernacle refermé.', position: 'pres-trone-est', actions: [] },
        'postcommunion': { posture: 'Debout à l’écart, près du trône.', position: 'pres-trone-est', actions: [] },
        'renvoi-benediction': {
          posture: 'À genoux à l’écart, près du trône, pour la bénédiction de l’évêque.',
          position: 'pres-trone-est',
          actions: [
            { signal: 'L’évêque chante la bénédiction.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'pres-trone-est', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': { posture: 'Debout à l’écart, près du trône ; génuflexion à *Et Verbum caro factum est*.', position: 'pres-trone-est', actions: [] },
        'retour-sacristie': {
          posture: 'Debout ; il porte la traîne en marchant.',
          position: 'pres-trone-est',
          actions: [
            { signal: 'Le clergé de la messe est sorti ; l’évêque descend du trône.', action: 'Il reprend la traîne des deux mains et la porte derrière l’évêque pendant la révérence à l’autel et jusqu’à la sortie.', fiche: 'Traîne portée jusqu’à la sortie', position: 'nef', niveau: 'rubrique' }
          ]
        }
      }
    }
  }
};

/* -------------------------------------------------------------------------
   PORTE-FLAMBEAUX (messe solennelle, 2, 4 ou 6 selon le nombre de servants).
   Les six fiches ont le même déroulé : seuls le côté (impair : Épître ; pair :
   Évangile), le rang et la place à la communion changent. Elles sont donc
   produites par une petite fonction ; pour corriger une action, modifier le
   texte ci-dessous (il vaut pour les six porte-flambeaux).
   Sans porte-flambeaux (4 et 5 servants), ce sont les acolytes qui tiennent
   les flambeaux : voir leurs fiches (champ « integres » des compositions).
   ------------------------------------------------------------------------- */
(function () {
  var roles = DONNEES_TYPES.solennelle.roles;

  function ficheFlambeau(n) {
    var epitre = (n % 2 === 1);
    var cote = epitre ? 'Épître' : 'Évangile';
    var main = epitre ? 'droite' : 'gauche';
    var rang = Math.ceil(n / 2);           // 1 : près du milieu ; 3 : le plus à l'extérieur
    var place = 'flambeaux-' + (epitre ? 'epitre' : 'evangile') + (rang > 1 ? '-' + rang : '');
    var sur = 'À genoux *in plano*, devant l’autel côté ' + cote + ', tenant le flambeau';
    // Réponse V63 : avec communion des fidèles, tous restent à genoux à leur place
    // devant l'autel jusqu'après la communion (fermeture du tabernacle).
    var communion = [
      { moment: 'communion', signal: 'Le célébrant distribue la communion aux fidèles.', action: 'Il reste à genoux à sa place, devant l’autel, tenant le flambeau, avec tous les autres porte-flambeaux.', fiche: 'À genoux à sa place, flambeau droit', position: place, niveau: 'rubrique' },
      { moment: 'fin', signal: 'Le tabernacle est refermé.', action: 'Il se lève avec les autres porte-flambeaux ; ils font ensemble la génuflexion au milieu, *in plano*, rapportent les flambeaux à la sacristie et reviennent au banc des servants.', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour au banc', position: 'banc-servants', niveau: 'usage', note: 'On se relève une fois le tabernacle refermé.' }
    ];
    return {
      resume: 'Le porte-flambeau tient un flambeau allumé, à genoux devant l’autel, du côté de l’' + cote + ', du Sanctus jusqu’après l’élévation (jusqu’à la fermeture du tabernacle s’il y a communion des fidèles). À la messe solennelle, les flambeaux sont prévus : deux, quatre ou six. Le reste du temps, il se tient au banc des servants.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Un [[flambeau]], pris à la sacristie au début de la préface.',
      placeDebut: 'Sacristie, dans la procession, derrière les acolytes' + (epitre ? ', à droite.' : ', à gauche.'),
      attention: [
        'Les porte-flambeaux agissent ensemble : ils partent, font la génuflexion, s’agenouillent et se relèvent en même temps, deux par deux.',
        'Le flambeau se tient de la main extérieure (ici la main ' + main + '), bien droit ; la main intérieure posée sur la poitrine.',
        'Rang ' + rang + ' du côté de l’' + cote + ' : ' + (rang === 1 ? 'le plus près du milieu.' : 'à l’extérieur du porte-flambeau de rang ' + (rang - 1) + '.'),
        'Ils ne reçoivent pas la paix.',
        'S’il y a communion des fidèles, tous restent à genoux devant l’autel jusqu’à la fermeture du tabernacle ; ils ne se retirent après l’élévation que s’il n’y a pas de communion et que le clergé ne reste pas à genoux ce jour-là.',
        'Hors du canon, ils suivent les postures des servants au banc.',
        { si: { eveque: true }, texte: 'Ils font la génuflexion simple à l’évêque quand ils passent devant le trône ; la bénédiction finale est donnée par l’évêque.' }
      ],
      deroule: {
        'sacristie-avant': { posture: 'Debout.', position: 'sacristie', actions: [
          { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis et vérifie que son flambeau est prêt (cierge, allumoir) à la sacristie.', fiche: 'Flambeau vérifié à la sacristie', position: 'sacristie', niveau: 'usage' }
        ] },
        'entree': { posture: 'Debout, mains jointes.', position: 'banc-servants', actions: [
          { moment: 'depart', signal: 'Signal du départ.', action: 'Il marche dans la procession derrière les acolytes, ' + (epitre ? 'à droite du porte-flambeau ' + (n + 1) : 'à gauche du porte-flambeau ' + (n - 1)) + ', mains jointes.', fiche: 'Derrière les acolytes, ' + (epitre ? 'à droite du porte-flambeau ' + (n + 1) : 'à gauche du porte-flambeau ' + (n - 1)), position: 'bas-milieu', niveau: 'usage' },
          { moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il fait la génuflexion *in plano* avec tous, puis va à sa place au banc des servants.', fiche: 'Génuflexion *in plano* ; à sa place, au banc des servants', position: epitre ? 'bas-cote-epitre' : 'bas-cote-evangile', niveau: 'usage', parcours: [{ moment: 'places', position: 'banc-servants' }] }
        ] },
        'prieres-bas': { posture: 'À genoux au banc des servants.', position: 'banc-servants', actions: [] },
        'introit-kyrie': { posture: 'Debout au banc des servants ; assis si le clergé s’assied.', position: 'banc-servants', actions: [] },
        'gloria': { posture: 'Debout ; assis pendant que le clergé est assis ; inclinations avec le clergé ; signe de croix à *Cum Sancto Spiritu*.', position: 'banc-servants', actions: [] },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'banc-servants', actions: [] },
        'epitre': { posture: 'Assis au banc des servants (usage).', position: 'banc-servants', actions: [] },
        'evangile': { posture: 'Debout, tourné vers le livre ; trois petits signes de croix à l’annonce.', position: 'banc-servants', actions: [] },
        'credo': { posture: 'Debout ; assis pendant que le clergé est assis ; inclination profonde de *Et incarnatus est* à *homo factus est* (génuflexion s’il est debout).', position: 'banc-servants', actions: [] },
        'offertoire': { posture: 'Assis au banc des servants ; debout pendant l’encensement du peuple.', position: 'banc-servants', actions: [] },
        'lavabo': { posture: 'Assis au banc des servants ; debout pendant l’encensement du peuple.', position: 'banc-servants', actions: [] },
        'preface-sanctus': { posture: 'Debout ; puis ' + sur.charAt(0).toLowerCase() + sur.slice(1) + '.', position: place, actions: [
          { moment: 'preface', signal: 'Le célébrant commence la préface ; le cérémoniaire fait signe.', action: 'Avec les autres porte-flambeaux, il va au milieu, fait la génuflexion *in plano* et se rend à la sacristie, où il allume son flambeau.', fiche: 'Génuflexion au milieu ensemble ; flambeau allumé à la sacristie', position: 'sacristie', niveau: 'usage' },
          { moment: 'sanctus', signal: 'Le chœur commence le Sanctus.', action: 'Ils reviennent deux par deux derrière le thuriféraire, le flambeau tenu de la main extérieure ; arrivés au milieu, ils font ensemble la génuflexion *in plano*, se séparent et s’agenouillent sur une ligne devant l’autel ; lui du côté de l’' + cote + ', ' + (rang === 1 ? 'le plus près du milieu.' : 'au rang ' + rang + ' à partir du milieu.'), fiche: 'Deux par deux, flambeau dans la main extérieure ; génuflexion au milieu ensemble ; à genoux côté ' + cote + ', ' + ['le plus près', 'deuxième', 'troisième', 'quatrième'][rang - 1] + (rang === 1 ? ' du milieu' : ' depuis le milieu'), position: place, niveau: 'usage', note: 'Leur nombre (2, 4 ou 6) relève de l’usage.' }
        ] },
        'canon-avant': { posture: sur + ' droit.', position: place, actions: [] },
        'consecration': { posture: sur + ' ; inclination profonde aux génuflexions du célébrant.', position: place, actions: [
          { moment: 'elevation-hostie', signal: 'Le célébrant élève l’hostie, puis le calice.', action: 'Il regarde l’hostie (puis le calice) élevé, et s’incline profondément pendant les génuflexions du célébrant.', fiche: 'Regarder l’élévation ; inclination profonde aux génuflexions', position: place, niveau: 'usage' },
          { moment: 'fin', signal: 'Calice reposé et génuflexion du célébrant faite, s’il n’y a pas de communion des fidèles et que le clergé du chœur ne reste pas à genoux ce jour-là.', action: 'Il se lève avec les autres porte-flambeaux ; ils font ensemble la génuflexion au milieu, rapportent les flambeaux à la sacristie, puis reviennent au banc des servants (génuflexion au milieu en passant).', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour au banc', position: 'banc-servants', niveau: 'usage', note: 'Ils ne se retirent après l’élévation que sans communion des fidèles et si le clergé ne reste pas à genoux ce jour-là.', horsPlan: true }
        ] },
        'canon-fin': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau (s’il y a communion des fidèles).', position: place, actions: [] },
        'pater-agnus': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau ; il ne reçoit pas la paix.', position: place, actions: [] },
        'communion-pretre': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau.', position: place, actions: [] },
        'communion-fideles': { posture: 'À genoux devant l’autel avec le flambeau jusqu’à la fermeture du tabernacle.', position: place, actions: communion },
        'ablutions': { posture: 'À genoux au banc des servants ; il se relève une fois le tabernacle refermé.', position: 'banc-servants', actions: [] },
        'postcommunion': { posture: 'Debout au banc des servants pendant les oraisons.', position: 'banc-servants', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'banc-servants', actions: [] },
        'dernier-evangile': { posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'banc-servants', actions: [
          { moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il va prendre sa place dans la procession, au bas des marches, derrière les acolytes.', fiche: 'Au bas des marches, derrière les acolytes', position: 'bas-milieu', niveau: 'usage' }
        ] },
        'retour-sacristie': { posture: 'Debout, mains jointes en marchant.', position: 'bas-milieu', actions: [
          { moment: 'reverence', signal: 'Le clergé fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* avec tous et rentre à la sacristie à sa place dans la procession ; il s’y incline vers la croix.', fiche: 'Génuflexion *in plano* ; départ ; à la sacristie, salut de la croix', position: epitre ? 'bas-cote-epitre' : 'bas-cote-evangile', niveau: 'usage', parcours: [{ moment: 'sacristie', position: 'sacristie' }] }
        ] }
      }
    };
  }

  for (var n = 1; n <= 6; n++) roles['porte-flambeau-' + n] = ficheFlambeau(n);
})();

/* -------------------------------------------------------------------------
   DIACRES ASSISTANTS (messe solennelle, évêque présent au trône ; phase 4a,
   réponses V66 à V76). Les deux fiches ont le même déroulé : seuls le côté
   (premier : à la droite de l'évêque ; second : à sa gauche) et la barrette
   (confiée par l'évêque au premier diacre assistant) changent. Produites par
   une fonction : pour corriger une action, modifier le texte ci-dessous.
   ------------------------------------------------------------------------- */
(function () {
  var roles = DONNEES_TYPES.solennelle.roles;

  function ficheDiacreAssistant(n) {
    var premier = (n === 1);
    var cote = premier ? 'droite' : 'gauche';
    var place = 'trone-diacre-' + n;
    var bas = premier ? 'arriere-eveque-droite' : 'arriere-eveque-gauche';
    var aCote = premier ? 'cote-eveque-droite' : 'cote-eveque-gauche';
    var autre = premier ? 'second' : 'premier';
    var postureTrone = 'Debout au trône, à la ' + cote + ' de l’évêque';
    return {
      resume: (premier ? 'Premier' : 'Second') + ' des deux chanoines (ou prêtres) qui assistent l’évêque au trône, en habit de chœur, à sa ' + cote + '. Il l’accompagne dans tous ses déplacements, se tient près de lui pendant toute la messe, l’assiste quand il se lève, s’assied ou s’agenouille' + (premier ? ', et garde sa barrette quand l’évêque l’ôte' : '') + ' ; il achève avec lui les prières au bas de l’autel, est encensé à l’offertoire et reçoit de lui la paix.',
      vetements: 'Habit de chœur : soutane, [[rochet]] ou [[surplis]], et la mozette ou la cappa de son rang s’il est chanoine ; [[barrette]]. Pas de dalmatique : celle-ci est propre à la messe pontificale.',
      objets: premier ? 'La barrette de l’évêque, quand celui-ci l’ôte et la lui confie.' : 'Aucun.',
      placeDebut: 'Avec l’évêque, qu’il accompagne à la porte de l’église ; puis au trône, à la ' + cote + ' de l’évêque.',
      attention: [
        'Il ne quitte pas l’évêque : il marche à sa ' + cote + ' quand il va au prie-Dieu, au bas de l’autel, au trône ou à la sortie, et soulève au besoin le bord de la cappa.',
        'Il s’assied et se couvre quand l’évêque est assis et couvert ; il se lève et se découvre avec lui.',
        'On ne peut pas le remplacer par un simple clerc en surplis.',
        'Il agit avec le ' + autre + ' diacre assistant : ils se lèvent, s’inclinent et s’agenouillent ensemble.'
      ].concat(premier ? ['L’évêque ôte et remet lui-même sa barrette : il la lui confie et la reprend de lui.'] : []),
      deroule: {
        'sacristie-avant': { posture: 'Debout, couvert en marchant.', position: 'nef', actions: [
          { signal: 'Le clergé de la messe est parti vers le sanctuaire.', action: 'Il se rend à la porte de l’église avec l’évêque, le prêtre assistant et l’autre diacre assistant.', fiche: 'À la porte de l’église, avec l’évêque', position: 'nef', niveau: 'rubrique' }
        ] },
        'entree': { posture: 'Debout ; découvert pour l’eau bénite ; à genoux derrière l’évêque au prie-Dieu.', position: 'prie-dieu', actions: [
          { signal: 'L’évêque s’avance vers le chœur.', action: 'Il marche à sa ' + cote + ', soulevant au besoin le bord de la cappa, jusqu’au prie-Dieu.', fiche: 'À sa ' + cote + ', cappa soulevée, jusqu’au prie-Dieu', position: 'prie-dieu', niveau: 'usage' }
        ].concat(premier ? [
          { signal: 'Au prie-Dieu, l’évêque ôte sa barrette.', action: 'Il la reçoit de lui et la garde.', fiche: 'Barrette reçue', position: 'prie-dieu', niveau: 'rubrique' }
        ] : []).concat([
          { signal: 'L’évêque prie à genoux au prie-Dieu.', action: 'Il s’agenouille derrière lui et prie.', fiche: 'À genoux derrière lui', position: 'prie-dieu', niveau: 'rubrique' },
          { si: { sans: ['aspersion'] }, signal: 'L’évêque se relève et va au bas de l’autel.', action: 'Il l’accompagne et se place derrière lui, à sa ' + cote + '.', fiche: 'Derrière lui, à sa ' + cote, position: bas, niveau: 'rubrique' },
          { si: { avec: ['aspersion'] }, signal: 'L’évêque se relève et va au trône.', action: 'Il l’accompagne et prend place au trône, à sa ' + cote + (premier ? ' ; il lui rend la barrette quand il s’assied.' : '.'), fiche: 'Au trône, à sa ' + cote + (premier ? ' ; barrette rendue quand il s’assied' : ''), position: place, niveau: 'usage' }
        ]) },
        'prieres-bas': { posture: 'Debout au bas des marches, derrière l’évêque, à sa ' + cote + ', découvert ; profondément incliné pour le Confiteor ; aux côtés de l’évêque pour les versets.', position: bas, actions: [
          { si: { avec: ['aspersion'] }, signal: 'Le célébrant, revêtu de la chasuble, est revenu au bas de l’autel ; l’évêque descend du trône.', action: 'Il l’accompagne' + (premier ? ', reçoit sa barrette,' : '') + ' et se place derrière lui, à sa ' + cote + '.', fiche: (premier ? 'Barrette reçue ; derrière lui, à sa ' : 'Derrière lui, à sa ') + cote, position: bas, niveau: 'usage' },
          { moment: 'debut', signal: 'L’évêque commence *In nomine Patris* ; le célébrant lui répond.', action: 'Il se signe ; il ne répond pas à l’évêque : il dit les prières, Confiteor compris, avec le prêtre assistant et l’autre diacre assistant, profondément incliné pour le Confiteor.', fiche: 'Signe de croix ; prières et **Confiteor** avec les assistants, sans répondre à l’évêque', position: bas, niveau: 'rubrique' },
          { moment: 'montee', signal: '*Indulgentiam* achevé ; le célébrant recule entre ses ministres.', action: 'Il vient au côté ' + (premier ? 'droit' : 'gauche') + ' de l’évêque et, légèrement incliné, achève avec lui les versets, jusqu’à *Oremus* exclusivement.', fiche: 'À son côté ' + (premier ? 'droit' : 'gauche') + ' : versets, un peu incliné, jusqu’à **Oremus** exclu', position: aCote, texte: 'Deus, tu conversus vivificabis nos…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
          { signal: 'L’évêque a béni le célébrant et ses ministres.', action: 'Il l’accompagne au trône, à sa ' + cote + ', et reprend sa place.', fiche: 'Au trône, à sa ' + cote, position: place, niveau: 'usage' }
        ] },
        'introit-kyrie': { posture: postureTrone + ' ; assis et couvert quand l’évêque s’assied.', position: place, actions: [
          { signal: 'L’évêque dit le Kyrie.', action: 'Il le dit de mémoire avec lui et le prêtre assistant.', fiche: '**Kyrie**, avec lui', position: place, texte: 'Kyrie, eleison…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
        ].concat(premier ? [
          { moment: 'assis', signal: 'L’évêque s’assied pendant le Kyrie.', action: 'Il lui rend la barrette, que l’évêque met lui-même ; il la reçoit de nouveau quand l’évêque l’ôte pour se lever.', fiche: 'Barrette rendue ; la reprendre quand il se lève', position: place, niveau: 'rubrique' }
        ] : []) },
        'gloria': { posture: postureTrone + ' pendant la récitation ; assis et couvert pendant le chant.', position: place, actions: [
          { moment: 'montee', signal: 'Le célébrant entonne le Gloria.', action: 'Il le dit avec l’évêque, à voix basse, et se signe à *Cum Sancto Spiritu*.', fiche: '**Gloria**, à voix basse ; signe de croix à la fin', position: place, texte: 'Gloria in excelsis Deo…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
        ] },
        'collecte': { posture: postureTrone + ', découvert.', position: place, actions: [] },
        'epitre': { posture: 'Assis et couvert pendant l’épître ; debout quand le sous-diacre vient au trône.', position: place, actions: [] },
        'evangile': { posture: postureTrone + ', découvert, tourné vers le diacre pendant l’évangile.', position: place, actions: [
          { moment: 'chant', signal: 'Le diacre chante l’évangile.', action: 'Il se signe à *Sequentia*, incline la tête au saint Nom et fait la génuflexion avec l’évêque si le texte le demande.', fiche: 'Trois petits signes de croix ; inclination de tête au saint Nom', position: place, niveau: 'rubrique' }
        ] },
        'credo': { posture: postureTrone + ' pendant la récitation ; assis et couvert pendant le chant.', position: place, actions: [
          { moment: 'montee', signal: 'Le célébrant entonne le Credo.', action: 'Il le dit avec l’évêque et fait la génuflexion avec lui de *Et incarnatus est* à *homo factus est* ; assis, il se découvre et s’incline quand le chœur chante ces mots.', fiche: '**Credo**, avec lui ; génuflexion : **Et incarnatus est** ; assis au chant : découvert, incliné', position: place, texte: 'Credo in unum Deum…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
        ] },
        'offertoire': { posture: 'Assis au trône ; debout pour être encensé.', position: place, actions: [
          { signal: 'Le prêtre assistant a encensé l’évêque ; le diacre vient au trône et encense le prêtre assistant' + (premier ? '.' : ', puis le premier diacre assistant.'), action: 'Debout, il reçoit deux coups doubles, en s’inclinant avant et après.', fiche: 'Debout ; encensé : deux coups doubles, inclination de tête avant et après', position: place, niveau: 'rubrique' }
        ] },
        'lavabo': { posture: 'Assis au trône.', position: place, actions: [] },
        'preface-sanctus': { posture: postureTrone + ', découvert ; à genoux après le Sanctus.', position: place, actions: [
          { signal: 'L’évêque s’agenouille après le Sanctus.', action: 'Il s’agenouille à sa place, près de l’évêque.', fiche: 'À genoux à sa place', position: place, niveau: 'usage' }
        ] },
        'canon-avant': { posture: 'À genoux à sa place.', position: place, actions: [] },
        'consecration': { posture: 'À genoux à sa place ; incliné aux élévations.', position: place, actions: [
          { signal: 'L’évêque se relève après l’élévation du calice.', action: 'Il se relève avec lui.', fiche: 'Debout', position: place, niveau: 'usage' }
        ] },
        'canon-fin': { posture: postureTrone + '.', position: place, actions: [] },
        'pater-agnus': { posture: postureTrone + ', découvert.', position: place, actions: [
          { signal: premier ? 'L’évêque a reçu la paix du prêtre assistant et se tourne vers lui.' : 'L’évêque a donné la paix au premier diacre assistant et se tourne vers lui.', action: 'Il reçoit la paix de l’évêque (*Pax tecum* — *Et cum spiritu tuo*) et s’incline vers lui.', fiche: '**Et cum spiritu tuo**', position: place, texte: 'Et cum spiritu tuo.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' }
        ] },
        'communion-pretre': { posture: 'À genoux à sa place.', position: place, actions: [] },
        'communion-fideles': { posture: 'À genoux à sa place jusqu’à la fermeture du tabernacle.', position: place, actions: [] },
        'ablutions': { posture: 'Assis au trône.', position: place, actions: [] },
        'postcommunion': { posture: postureTrone + '.', position: place, actions: [] },
        'renvoi-benediction': { posture: postureTrone + ', découvert, profondément incliné pour la bénédiction.', position: place, actions: [
          { signal: 'L’évêque donne la bénédiction.', action: 'Debout à sa place, profondément incliné, il la reçoit.', fiche: 'Debout, inclination profonde', position: place, niveau: 'rubrique', note: 'Debout et inclinés, comme des chanoines.' }
        ] },
        'dernier-evangile': { posture: postureTrone + ' ; génuflexion à *Et Verbum caro factum est*.', position: place, actions: [] },
        'retour-sacristie': { posture: 'Debout ; il accompagne l’évêque.', position: place, actions: [
          { signal: 'L’évêque quitte le trône après le départ du clergé de la messe.', action: 'Il l’accompagne, à sa ' + cote + ', jusqu’à la sortie.', fiche: 'À sa ' + cote + ', jusqu’à la sortie', position: 'nef', niveau: 'usage' }
        ] }
      }
    };
  }

  roles['diacre-assistant-1'] = ficheDiacreAssistant(1);
  roles['diacre-assistant-2'] = ficheDiacreAssistant(2);
})();


/* -------------------------------------------------------------------------
   CÉRÉMONIAIRES EN PRÉSENCE DE L'ÉVÊQUE (réponses V82 et V86).
   Le premier cérémoniaire dirige le trône ; le second fait à l'autel le
   service que fait le cérémoniaire sans évêque (Stehle ; Fortescue,
   O'Connell et Reid). Pour ne pas écrire ce service deux fois :
   - le déroulé du second cérémoniaire est copié de la fiche « ceremoniaire »
     (actions sans condition « eveque », et actions si: { eveque: true }) ;
   - dans la fiche « ceremoniaire », ces actions sont ensuite réservées à la
     messe sans évêque, et les actions du trône (tableau TRONE ci-dessous)
     leur sont ajoutées pour la messe avec l'évêque.
   Pour corriger une action d'autel du second cérémoniaire : modifier la
   fiche « ceremoniaire » plus haut. Pour une action du trône : modifier le
   tableau TRONE. À 7 servants, un seul cérémoniaire fait les deux (cumul).
   ------------------------------------------------------------------------- */
(function () {
  var roles = DONNEES_TYPES.solennelle.roles;
  var ce = roles['ceremoniaire'];

  // Valeur d'un champ qui peut dépendre de la configuration
  function avec(v) { return (v && typeof v === 'object' && 'avecEveque' in v) ? v.avecEveque : v; }
  function sans(v) { return (v && typeof v === 'object' && 'sansEveque' in v) ? v.sansEveque : v; }
  function copie(o) { return JSON.parse(JSON.stringify(o)); }

  /* Actions du premier cérémoniaire au trône, partie par partie. La
     condition « évêque présent » leur est ajoutée automatiquement. */
  var TRONE = {
    'sacristie-avant': {
      posture: 'Debout.',
      position: 'sacristie',
      actions: [
        { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis ; il fait préparer le trône (siège, coussins, tabouret du prêtre assistant), le prie-Dieu devant l’autel, le missel de l’évêque marqué à l’introït, à l’épître, au graduel, à l’évangile, à l’offertoire et à la communion, le bougeoir et le coussin pour l’agenouillement de l’évêque au Sanctus.', fiche: 'Trône, prie-Dieu, missel de l’évêque, bougeoir, coussin', position: 'pres-trone', niveau: 'usage' },
        { si: { sans: ['aspersion'] }, signal: 'Trône préparé.', action: 'Il fait préparer à la porte de l’église le bénitier et l’aspersoir que le prêtre assistant présentera à l’évêque.', fiche: 'Bénitier et aspersoir à la porte de l’église', position: 'nef', niveau: 'usage', note: 'Le prêtre assistant présente l’eau bénite à l’évêque à son arrivée.' },
        { signal: 'Le célébrant, ses ministres et les servants partent vers le sanctuaire.', action: 'Il se rend au trône avec le porte-livre et le porte-bougeoir (génuflexion *in plano* au milieu en passant) et y attend l’évêque ; c’est le prêtre assistant qui reçoit l’évêque à la porte.', fiche: 'Au trône (génuflexion au milieu), avec le porte-livre et le porte-bougeoir', position: 'pres-trone', niveau: 'rubrique', note: 'Les servants de l’évêque l’attendent au trône.' }
      ]
    },
    'entree': {
      posture: 'Debout près du trône ; à genoux pendant la prière de l’évêque au prie-Dieu.',
      position: 'pres-trone',
      actions: [
        { signal: 'L’évêque entre au chœur et bénit, devant la banquette, le célébrant et ses ministres.', action: 'Il fait la génuflexion simple à l’évêque quand il passe, puis s’agenouille à sa place pendant la prière de l’évêque au prie-Dieu.', fiche: 'Génuflexion à l’évêque ; à genoux pendant sa prière', position: 'pres-trone', niveau: 'rubrique', note: 'Génuflexion des servants à l’évêque.' },
        { si: { sans: ['aspersion'] }, signal: 'L’évêque se relève du prie-Dieu et va au bas de l’autel.', action: 'Il se rend au bas de l’autel, du côté de l’Épître (génuflexion *in plano* au milieu), et s’y agenouille pour les prières.', fiche: 'Au bas de l’autel, côté Épître (génuflexion au milieu) ; à genoux', position: 'bas-cote-epitre', niveau: 'rubrique', note: 'Premier cérémoniaire du côté de l’Épître, second du côté de l’Évangile.' },
        { si: { avec: ['aspersion'] }, signal: 'L’évêque se relève du prie-Dieu et va au trône.', action: 'Il se lève et se tient près du trône ; quand l’évêque s’assied, il veille à ce que le caudataire étende la traîne.', fiche: 'Près du trône ; traîne étendue', position: 'pres-trone', niveau: 'usage' }
      ]
    },
    'prieres-bas': {
      posture: 'À genoux *in plano*, du côté de l’Épître, pendant les prières dites par l’évêque.',
      position: 'bas-cote-epitre',
      actions: [
        { si: { avec: ['aspersion'] }, signal: 'Le célébrant, revêtu de la chasuble, est revenu au bas de l’autel ; l’évêque se lève.', action: 'Il précède l’évêque du trône au bas de l’autel, au milieu (génuflexion *in plano* à l’autel), puis s’agenouille du côté de l’Épître.', fiche: 'Précéder l’évêque au bas de l’autel ; génuflexion ; à genoux, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
        { signal: 'L’évêque commence *In nomine Patris*.', action: 'À genoux du côté de l’Épître, il se signe avec l’évêque et s’incline pendant les Confiteor.', fiche: 'À genoux, côté Épître : signe de croix ; inclination profonde aux Confiteor', position: 'bas-cote-epitre', niveau: 'rubrique' },
        { signal: 'L’évêque a béni le célébrant et ses ministres.', action: 'Il se lève et précède l’évêque au trône, en faisant la génuflexion *in plano* au milieu ; il se signe quand l’évêque bénit le chœur au passage, puis se tient près du trône.', fiche: 'Précéder l’évêque au trône (génuflexion au milieu)', position: 'pres-trone', niveau: 'usage' }
      ]
    },
    'introit-kyrie': {
      posture: 'Debout près du trône.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le célébrant monte à l’autel ; le thuriféraire arrive au trône avec l’encensoir (et le naviculaire avec la navette).', action: 'Il le fait venir devant l’évêque, où il s’agenouille, et fait signe au prêtre assistant de prendre la navette ; encens bénit, il le renvoie à l’autel, où le diacre prend l’encensoir.', fiche: 'Signe au prêtre assistant ; l’encens béni, thuriféraire renvoyé à l’autel', position: 'devant-trone', niveau: 'rubrique', note: 'Le premier cérémoniaire dirige les cérémonies du trône.' },
        { signal: 'Le célébrant, encensé, lit l’introït au coin de l’Épître.', action: 'Il fait venir devant l’évêque le porte-livre et le porte-bougeoir et indique l’introït dans le missel ; lecture faite, il les renvoie à leur place.', fiche: 'Appeler porte-livre et porte-bougeoir ; texte indiqué ; de même à chaque lecture de l’évêque', position: 'devant-trone', niveau: 'usage' },
        { signal: 'Le célébrant et ses ministres vont s’asseoir à la banquette.', action: 'Il avertit l’évêque et ses assistants de s’asseoir ; au dernier *Kyrie*, quand le célébrant se lève, il les avertit de se lever.', fiche: 'Avertir l’évêque et ses assistants : s’asseoir, se découvrir, se lever', position: 'pres-trone', niveau: 'usage' }
      ]
    },
    'gloria': {
      posture: 'Debout près du trône ; inclinations avec le clergé ; signe de croix à *Cum Sancto Spiritu*.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le célébrant s’assied à la banquette pendant le chant du Gloria.', action: 'Il avertit l’évêque et ses assistants de s’asseoir ; il les avertit de se découvrir à *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe* et *Suscipe deprecationem nostram*, et de se lever quand le célébrant se lève à *Cum Sancto Spiritu*.', fiche: false, position: 'pres-trone', niveau: 'usage' }
      ]
    },
    'collecte': { posture: 'Debout près du trône ; inclination de tête à *Oremus*.', position: 'pres-trone', actions: [] },
    'epitre': {
      posture: 'Debout près du trône.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le sous-diacre commence l’épître ; l’évêque s’est assis et couvert.', action: 'Il fait venir le porte-livre et le porte-bougeoir devant l’évêque et indique l’épître ; lecture faite, il les fait retirer de côté.', fiche: false, position: 'devant-trone', niveau: 'usage' },
        { signal: 'Le sous-diacre arrive au trône, accompagné du second cérémoniaire.', action: 'Il se tient de côté pendant la bénédiction.', fiche: false, position: 'pres-trone', niveau: 'usage' },
        { signal: 'Le sous-diacre est retourné à l’autel.', action: 'Il fait revenir le porte-livre et le porte-bougeoir pour le graduel, l’alléluia ou le trait.', fiche: false, position: 'devant-trone', niveau: 'usage' }
      ]
    },
    'evangile': {
      posture: 'Debout près du trône ; tourné vers le diacre pendant le chant de l’évangile.',
      position: 'pres-trone',
      actions: [
        { signal: 'Graduel lu ; le diacre porte l’évangéliaire à l’autel.', action: 'Il garde le porte-livre et le porte-bougeoir devant l’évêque pour la lecture de l’évangile, puis les renvoie à leur place.', fiche: false, position: 'devant-trone', niveau: 'usage' },
        { signal: 'Le diacre arrive au trône, suivi du thuriféraire.', action: 'Il fait monter le diacre baiser la main de l’évêque, puis fait venir le thuriféraire devant l’évêque, où il s’agenouille, et fait signe au prêtre assistant ; encens bénit, il le renvoie attendre devant l’autel.', fiche: 'Diacre d’abord, puis thuriféraire ; l’encens béni, le renvoyer à l’autel', position: 'devant-trone', niveau: 'rubrique', note: 'Le premier cérémoniaire dirige les cérémonies du trône.' },
        { signal: 'Le second cérémoniaire amène au trône le thuriféraire, les acolytes, le sous-diacre et le diacre.', action: 'Il se tient de côté pendant la bénédiction du diacre ; quand le diacre chante *Dominus vobiscum*, il avertit l’évêque de se lever.', fiche: 'Avertir l’évêque de se lever à *Dominus vobiscum*', position: 'pres-trone', niveau: 'usage' },
        { signal: 'Le diacre annonce *Sequentia sancti Evangelii*.', action: 'Tourné vers le diacre, il fait les trois petits signes de croix et incline la tête au saint Nom.', fiche: 'Trois petits signes de croix', position: 'pres-trone', niveau: 'rubrique' },
        { signal: 'S’il y a un sermon.', action: 'Il avertit l’évêque et ses assistants de s’asseoir.', fiche: 'Avertir l’évêque et ses assistants de s’asseoir', position: 'pres-trone', niveau: 'usage' }
      ]
    },
    'credo': {
      posture: 'Debout près du trône ; génuflexion de *Et incarnatus est* à *homo factus est* avec le clergé qui récite ; inclination profonde pendant le chant de ces mots.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le célébrant s’assied à la banquette.', action: 'Il avertit l’évêque et ses assistants de s’asseoir, de se découvrir à *Et incarnatus est* et de se lever quand le célébrant se lève à *Et vitam venturi saeculi*.', fiche: false, position: 'pres-trone', niveau: 'usage' }
      ]
    },
    'offertoire': {
      posture: 'Debout près du trône.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le célébrant chante *Oremus*.', action: 'Il fait venir le porte-livre et le porte-bougeoir pour la lecture de l’antienne d’offertoire, puis les renvoie.', fiche: false, position: 'devant-trone', niveau: 'usage' },
        { signal: 'Le célébrant a offert le calice ; le thuriféraire arrive au trône.', action: 'Il le fait venir devant l’évêque, où il s’agenouille, et fait signe au prêtre assistant ; encens bénit, il le renvoie à l’autel.', fiche: 'Signe au prêtre assistant ; l’encens béni, thuriféraire renvoyé à l’autel', position: 'devant-trone', niveau: 'rubrique', note: 'Le premier cérémoniaire dirige les cérémonies du trône.' },
        { signal: 'Le diacre apporte l’encensoir au trône, accompagné du thuriféraire.', action: 'Il avertit l’évêque de se lever et de se découvrir pour être encensé, et dirige l’encensement de l’évêque par le prêtre assistant, puis celui des assistants et du chœur par le diacre.', fiche: 'Avertir l’évêque : debout, découvert ; diriger les encensements', position: 'pres-trone', niveau: 'rubrique' }
      ]
    },
    'lavabo': {
      posture: 'Debout près du trône.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le célébrant se tourne vers le peuple pour *Orate, fratres*.', action: 'Il avertit l’évêque et ses assistants de se lever.', fiche: 'Avertir l’évêque et ses assistants de se lever', position: 'pres-trone', niveau: 'usage' }
      ]
    },
    'preface-sanctus': {
      posture: 'Debout près du trône ; à genoux au Sanctus.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le célébrant achève la préface.', action: 'Il fait placer par un servant le coussin devant le trône pour l’agenouillement de l’évêque, puis s’agenouille à sa place.', fiche: 'Coussin devant le trône ; à genoux à sa place', position: 'devant-trone', niveau: 'rubrique', note: 'Coussin placé par un servant, sous la direction du premier cérémoniaire.' }
      ]
    },
    'canon-avant': { posture: 'À genoux près du trône.', position: 'pres-trone', actions: [] },
    'consecration': {
      posture: 'À genoux près du trône ; inclination profonde aux génuflexions du célébrant.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le calice est reposé après l’élévation ; l’évêque se relève.', action: 'Il se lève et fait retirer le coussin.', fiche: 'Debout ; coussin retiré', position: 'pres-trone', niveau: 'usage' }
      ]
    },
    'canon-fin': { posture: 'Debout près du trône.', position: 'pres-trone', actions: [] },
    'pater-agnus': {
      posture: 'Debout près du trône.',
      position: 'pres-trone',
      actions: [
        { signal: 'Agnus Dei achevé ; le prêtre assistant quitte le trône pour recevoir la paix à l’autel.', action: 'Il l’accompagne à l’autel (génuflexion *in plano* au milieu) et le ramène au trône.', fiche: 'Accompagner le prêtre assistant à l’autel (génuflexion au milieu) ; le ramener au trône', position: 'pres-trone', niveau: 'usage', note: 'Le premier cérémoniaire dirige les cérémonies du trône, dont la paix.' },
        { signal: 'Le prêtre assistant, ayant donné la paix au sous-diacre, se tourne vers lui et lui dit *Pax tecum*.', action: 'Il reçoit la paix (*Et cum spiritu tuo*), s’incline, puis la donne au porte-livre (*Pax tecum*), qui la transmet au porte-bougeoir, puis au caudataire.', fiche: '**Et cum spiritu tuo** ; paix au porte-livre : **Pax tecum**', position: 'pres-trone', texte: 'Et cum spiritu tuo. — Pax tecum.', voix: 'basse', niveau: 'usage' }
      ]
    },
    'communion-pretre': { posture: 'À genoux près du trône.', position: 'pres-trone', actions: [] },
    'communion-fideles': {
      posture: 'À genoux près du trône ; il se relève une fois le tabernacle refermé.',
      position: 'pres-trone',
      actions: [
        { signal: '*Indulgentiam*.', action: 'S’il communie, il s’agenouille sur le bord du marchepied à l’extrémité du côté de l’Évangile, à la gauche du second cérémoniaire ; il communie le dernier, puis se lève : à ce signal, tous les servants se lèvent, font la génuflexion et regagnent leur place.', fiche: 'S’il communie : à genoux au bout, côté Évangile ; communier le dernier ; se lever, tous suivent, génuflexion', position: 'marchepied-gauche', niveau: 'usage', note: 'Second puis premier cérémoniaire en fin de ligne.' }
      ]
    },
    'ablutions': { posture: 'Debout près du trône.', position: 'pres-trone', actions: [] },
    'postcommunion': {
      posture: 'Debout près du trône.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le célébrant lit l’antienne de communion au coin de l’Épître.', action: 'Il fait venir le porte-livre et le porte-bougeoir pour la lecture de l’évêque, puis les renvoie.', fiche: false, position: 'devant-trone', niveau: 'usage' }
      ]
    },
    'renvoi-benediction': {
      posture: 'À genoux près du trône pour la bénédiction de l’évêque.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le célébrant a dit *Placeat* et s’est retiré vers le côté de l’Épître.', action: 'Il fait signe au premier diacre assistant de rendre la barrette à l’évêque, puis s’agenouille à sa place.', fiche: 'Barrette rendue à l’évêque ; à genoux', position: 'pres-trone', niveau: 'usage', note: 'L’évêque donne la bénédiction couvert de la barrette.' },
        { signal: 'L’évêque chante la bénédiction.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'pres-trone', niveau: 'rubrique' }
      ]
    },
    'dernier-evangile': {
      posture: 'Debout près du trône ; génuflexion à *Et Verbum caro factum est*.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le célébrant annonce le dernier évangile.', action: 'Il fait les trois petits signes de croix et la génuflexion à *Et Verbum caro factum est*, tourné vers l’autel.', fiche: 'Trois petits signes de croix ; génuflexion à *Et Verbum caro factum est*', position: 'pres-trone', niveau: 'rubrique' }
      ]
    },
    'retour-sacristie': {
      posture: 'Debout près du trône, puis en marchant devant l’évêque.',
      position: 'pres-trone',
      actions: [
        { signal: 'Le clergé de la messe, au bas de l’autel, salue l’évêque et part.', action: 'Il reste près du trône.', fiche: false, position: 'pres-trone', niveau: 'usage' },
        { signal: 'Le clergé de la messe est sorti ; l’évêque descend du trône.', action: 'Il le précède ; il fait la génuflexion *in plano* au milieu pendant que l’évêque fait la révérence à l’autel, puis le conduit jusqu’à la porte de l’église (ou jusqu’au lieu où il quitte la cappa).', fiche: 'Précéder l’évêque (génuflexion au milieu) jusqu’à la porte', position: 'nef', niveau: 'usage', note: 'L’évêque se retire après le clergé de la messe.' }
      ]
    }
  };

  /* 1. Second cérémoniaire : copie du service d'autel du cérémoniaire */
  var deroule2 = {};
  Object.keys(ce.deroule).forEach(function (p) {
    var d = ce.deroule[p];
    deroule2[p] = {
      posture: avec(d.posture),
      position: avec(d.position),
      actions: d.actions
        .filter(function (a) { return !(a.si && a.si.eveque === false); })
        .map(function (a) {
          var c = copie(a);
          if (c.si) { delete c.si.eveque; if (!Object.keys(c.si).length) delete c.si; }
          return c;
        })
    };
  });
  var attentionAutel = ce.attention.filter(function (x) { return typeof x === 'string'; });

  roles['ceremoniaire-2'] = {
    resume: 'Le second cérémoniaire fait à l’autel le service du cérémoniaire de la messe solennelle : il dirige le célébrant, ses ministres et les servants de l’autel, accompagne le sous-diacre au trône après l’épître, y conduit avant l’évangile le thuriféraire, les acolytes, le sous-diacre et le diacre, et accompagne le sous-diacre qui porte la paix. Le premier cérémoniaire dirige le trône.',
    vetements: 'Soutane et [[surplis]]. Les cérémoniaires sont, si possible, dans les ordres sacrés.',
    objets: sans(ce.objets),
    placeDebut: sans(ce.placeDebut),
    attention: [
      'Le premier cérémoniaire dirige les cérémonies du trône (lectures de l’évêque, encens et paix au trône) ; lui dirige les ministres de la messe et les servants de l’autel.',
      'Laïc, il fait la génuflexion simple à l’évêque en passant devant lui, en arrivant au trône et en le quittant. Il avertit le clergé de saluer l’évêque d’une inclination profonde en arrivant à l’autel et en le quittant, en allant à la banquette et en en revenant.'
    ].concat(attentionAutel),
    deroule: deroule2
  };

  /* 2. Premier cérémoniaire : service d'autel réservé à la messe sans
        évêque ; actions du trône ajoutées pour la messe avec l'évêque. */
  Object.keys(ce.deroule).forEach(function (p) {
    var d = ce.deroule[p], t = TRONE[p];
    var autel = d.actions
      .filter(function (a) { return !(a.si && a.si.eveque === true); })
      .map(function (a) { a.si = a.si || {}; a.si.eveque = false; return a; });
    var trone = t.actions.map(function (a) {
      var si = { eveque: true };
      Object.keys(a.si || {}).forEach(function (k) { si[k] = a.si[k]; });
      a.si = si;
      return a;
    });
    d.posture = { sansEveque: sans(d.posture), avecEveque: t.posture };
    d.position = { sansEveque: sans(d.position), avecEveque: t.position };
    d.actions = autel.concat(trone);
  });
  ce.resume = {
    sansEveque: sans(ce.resume),
    avecEveque: 'Le premier cérémoniaire dirige le trône : il y attend l’évêque, le conduit au bas de l’autel pour les prières et l’en ramène, avertit l’évêque et ses assistants des moments où se lever, s’asseoir et se découvrir, fait venir le porte-livre et le porte-bougeoir pour chaque lecture, et dirige au trône la bénédiction de l’encens, l’encensement de l’évêque et la paix. Le second cérémoniaire fait le service de l’autel.'
  };
  ce.objets = {
    sansEveque: sans(ce.objets),
    avecEveque: 'Aucun. Avant la messe, il fait préparer le [[trone|trône]], le [[prie-dieu]], le [[missel]] de l’évêque (marqué), le [[bougeoir]] et le coussin pour l’agenouillement de l’évêque.'
  };
  ce.placeDebut = { sansEveque: sans(ce.placeDebut), avecEveque: 'Près du trône, où il attend l’évêque avec le porte-livre et le porte-bougeoir.' };
  ce.attention = ce.attention
    .filter(function (x) { return typeof x === 'string'; })
    .map(function (x) { return { si: { eveque: false }, texte: x }; })
    .concat([
      { si: { eveque: true, rolePresent: 'ceremoniaire-2' }, texte: 'Le premier cérémoniaire dirige les cérémonies du trône ; le second fait à l’autel le service du cérémoniaire.' },
      { si: { eveque: true, roleAbsent: 'ceremoniaire-2' }, texte: 'Il dirige les cérémonies du trône et fait aussi à l’autel le service du second cérémoniaire : voir « Fonctions cumulées ».' },
      { si: { eveque: true }, texte: 'Il prévient l’évêque et ses assistants d’une inclination discrète : pour se lever quand le célébrant quitte la banquette, pour s’asseoir quand il s’y assied, pour se découvrir aux inclinations du Gloria et du Credo. L’évêque ôte et remet lui-même sa barrette, que garde le premier diacre assistant.' },
      { si: { eveque: true }, texte: 'Il fait venir le porte-livre et le porte-bougeoir pour chaque lecture de l’évêque : introït, épître, graduel, évangile, offertoire, communion.' },
      { si: { eveque: true }, texte: 'Laïc, il fait la génuflexion simple à l’évêque en passant devant lui, en arrivant au trône et en le quittant.' }
    ]);
})();
