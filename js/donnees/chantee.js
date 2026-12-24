/* =========================================================================
   chantee.js — Messe chantée (Missa cantata), avec ou sans l'évêque
   -------------------------------------------------------------------------
   Sources : rubriques du Missel romain de 1962 (Ritus servandus, Code des
   rubriques de 1960) ; Fortescue, O'Connell et Reid (forme simple, sans
   encens, et forme plus solennelle, avec cérémoniaire et thuriféraire) ;
   Le Vavasseur pour le vocabulaire.
   Structure : voir l'en-tête de basse.js.

   Phase 2a : configuration sans évêque ; phase 2b : évêque présent
   (V04 : livre à baiser, encensement unique de l'évêque, paix avec
   l'instrument, bénédiction après inclination ; actions si: { eveque: true }).
   Seuils exprimés par les rôles présents (unDesRoles, aucunDesRoles) pour
   rester justes quand le chapelain compte parmi les servants.

   CONVENTIONS PROPRES À LA MESSE CHANTÉE
   - Encens : il y en a dès qu'un thuriféraire est présent ; les actions
     liées à l'encens portent si: { rolePresent: 'thuriferaire' }.
   - Fonctions intégrées (champ « integres » des compositions) : quand un
     rôle en reprend un autre (le premier acolyte reprend le cérémoniaire,
     le thuriféraire reprend le naviculaire…), les actions correspondantes
     sont écrites dans la fiche du titulaire, avec une condition
     si: { roleAbsent: '…' }. Le moteur annonce ces fonctions dans
     « Fonctions cumulées » sans ajouter d'actions « au titre de ».
   - Partage des tâches sans cérémoniaire (2 et 3 servants) : le premier
     acolyte reçoit la barrette, accompagne le célébrant à la banquette,
     transporte le missel, sonne la clochette et tient le plateau ; à
     3 servants, le thuriféraire donne le signal, porte le bénitier à
     l'aspersion et présente lui-même la navette.
   ========================================================================= */

/* Option facultative propre à la messe chantée : l’épître chantée par le
   cérémoniaire. Elle n’ajoute pas de partie : les actions concernées
   portent si: { avec: ['epitre-ceremoniaire'] } ou si: { sans: [...] }.
   Proposée seulement quand un cérémoniaire est présent (champ « si »). */
var PARTIES_FACULTATIVES = PARTIES_FACULTATIVES || {};

PARTIES_FACULTATIVES['epitre-ceremoniaire'] = {
  libelle: 'Épître chantée par le cérémoniaire (autorisation donnée sous Pie XII) ; le célébrant s’assied et l’écoute',
  libelleCourt: 'épître par le cérémoniaire',
  si: { rolePresent: 'ceremoniaire' },
  insererAvant: 'epitre',
  parties: []
};

var DONNEES_TYPES = DONNEES_TYPES || {};

DONNEES_TYPES.chantee = {
  nom: 'Messe chantée',
  nomCourt: 'Chantée',
  redige: true,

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
    'introit-kyrie': ['imposition', 'encensement-autel', 'encensement-epitre', 'encensement-celebrant', 'introit', 'kyrie', 'assis', 'retour'],
    'gloria': ['intonation', 'assis', 'inclinations', 'retour'],
    'collecte': ['dominus-vobiscum', 'oraisons'],
    'epitre': ['derniere-oraison', 'epitre', 'fin-epitre', 'graduel'],
    'evangile': ['imposition', 'munda-cor', 'annonce', 'encensement-livre', 'chant-evangile', 'encensement-celebrant', 'retour-evangile', 'sermon'],
    'credo': ['reprise-ornements', 'intonation', 'assis', 'calice', 'incarnatus', 'retour'],
    'offertoire': ['debut', 'suscipe', 'burettes', 'calice', 'in-spiritu', 'imposition', 'encensement-oblats', 'encensement-evangile', 'encensement-celebrant', 'encensement-eveque', 'encensement-ceremoniaire', 'encensement-clerge'],
    'lavabo': ['lavabo', 'retour-milieu', 'encensement-acolytes', 'encensement-peuple', 'orate', 'suscipiat'],
    'preface-sanctus': ['secretes', 'preface', 'fin-preface', 'sanctus'],
    'canon-avant': ['te-igitur', 'memento', 'hanc-igitur', 'quam-oblationem'],
    'consecration': ['hostie', 'elevation-hostie', 'calice', 'elevation-calice', 'fin'],
    'pater-agnus': ['pater', 'libera', 'fraction', 'pax', 'agnus', 'oraisons'],
    'communion-pretre': ['domine-non-sum', 'communion-hostie', 'communion-calice'],
    'communion-fideles': ['ciboire', 'misereatur', 'montee', 'ecce-agnus', 'communion-servants', 'communion-fideles', 'fin'],
    'ablutions': ['purification', 'ablutions', 'retour', 'voile', 'fin'],
    'postcommunion': ['communion', 'dominus-vobiscum', 'postcommunions', 'fin'],
    'renvoi-benediction': ['ite', 'placeat', 'benediction'],
    'dernier-evangile': ['initium', 'verbum-caro', 'fin'],
    'retour-sacristie': ['reverence', 'sacristie', 'benediction', 'fin']
  },

  configurations: {
    sansEveque: {
      clerge: ['celebrant'],
      placeEveque: null,
      facultatives: ['aspersion', 'epitre-ceremoniaire'],
      servantsMin: 1,
      servantsMax: 8,
      compositions: [
        { n: 1, roles: ['servant'], cumuls: {}, integres: { 'servant': ['ceremoniaire', 'acolyte-1', 'acolyte-2'] } },
        { n: 2, roles: ['acolyte-1', 'acolyte-2'], cumuls: {}, integres: { 'acolyte-1': ['ceremoniaire'] } },
        { n: 3, roles: ['thuriferaire', 'acolyte-1', 'acolyte-2'], cumuls: {}, integres: { 'thuriferaire': ['ceremoniaire', 'naviculaire'] } },
        { n: 4, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2'], cumuls: {}, integres: { 'thuriferaire': ['naviculaire'] } },
        { n: 5, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2'], cumuls: {}, integres: { 'naviculaire': ['crucifere'] } },
        { n: 6, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-flambeau-1', 'porte-flambeau-2'], cumuls: {}, integres: { 'thuriferaire': ['naviculaire'] } },
        { n: 7, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-flambeau-1', 'porte-flambeau-2'], cumuls: {}, integres: { 'naviculaire': ['crucifere'] } },
        { n: 8, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-flambeau-1', 'porte-flambeau-2', 'crucifere'], cumuls: {} }
      ],
      elementsPlan: []
    },
    avecEveque: {
      clerge: ['celebrant', 'eveque'],
      placeEveque: 'L’évêque diocésain assiste en rochet et mozette, au siège préparé pour lui à la première place du chœur (pas de trône à la messe chantée).',
      facultatives: ['aspersion', 'epitre-ceremoniaire'],
      servantsMin: 1,
      servantsMax: 9,
      compositions: [
        { n: 1, roles: ['servant'], cumuls: { 'servant': ['chapelain'] }, integres: { 'servant': ['ceremoniaire', 'acolyte-1', 'acolyte-2'] } },
        { n: 2, roles: ['acolyte-1', 'acolyte-2'], cumuls: { 'acolyte-1': ['chapelain'] }, integres: { 'acolyte-1': ['ceremoniaire'] } },
        { n: 3, roles: ['acolyte-1', 'acolyte-2', 'chapelain'], cumuls: {}, integres: { 'acolyte-1': ['ceremoniaire'] } },
        { n: 4, roles: ['thuriferaire', 'acolyte-1', 'acolyte-2', 'chapelain'], cumuls: {}, integres: { 'thuriferaire': ['ceremoniaire', 'naviculaire'] } },
        { n: 5, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'chapelain'], cumuls: {}, integres: { 'thuriferaire': ['naviculaire'] } },
        { n: 6, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'chapelain'], cumuls: {}, integres: { 'naviculaire': ['crucifere'] } },
        { n: 7, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'chapelain', 'porte-flambeau-1', 'porte-flambeau-2'], cumuls: {}, integres: { 'thuriferaire': ['naviculaire'] } },
        { n: 8, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'chapelain', 'porte-flambeau-1', 'porte-flambeau-2'], cumuls: {}, integres: { 'naviculaire': ['crucifere'] } },
        { n: 9, roles: ['ceremoniaire', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'chapelain', 'porte-flambeau-1', 'porte-flambeau-2', 'crucifere'], cumuls: {} }
      ],
      elementsPlan: ['siege-eveque']
    }
  },

  remplacements: {
    'servant': 'acolyte-1', 'acolyte-1': 'servant', 'acolyte-2': 'servant',
    'ceremoniaire': 'acolyte-1', 'naviculaire': 'thuriferaire',
    'porte-flambeau-1': 'acolyte-1', 'porte-flambeau-2': 'acolyte-2', 'crucifere': 'acolyte-1'
  },

  roles: {

    /* =====================================================================
       CÉLÉBRANT
       ===================================================================== */
    'celebrant': {
      resume: 'Le prêtre qui célèbre la messe chantée sans diacre ni sous-diacre. Il chante ce que les rubriques réservent au célébrant (intonations, oraisons, épître, évangile, préface, Pater, *Ite, missa est*) et lit lui-même à voix basse ce que chante le chœur. S’il y a de l’encens, il encense lui-même l’autel, le livre de l’évangile et les oblats.',
      vetements: [{ si: { sans: ['aspersion'] }, texte: 'Soutane ; [[amict]], [[aube]], [[cordon]], [[manipule]], [[etole|étole]] croisée sur la poitrine, [[chasuble]] de la couleur du jour ; [[barrette]] pour aller à l’autel, en revenir et à la banquette.' }, { si: { avec: ['aspersion'] }, texte: 'Soutane ; [[amict]], [[aube]], [[cordon]], [[etole|étole]] croisée sur la poitrine et, pour l’aspersion, [[chape]] de la couleur du jour, sans manipule ; puis [[manipule]] et [[chasuble]] de la couleur du jour, préparés à la banquette ; [[barrette]] pour aller à l’autel, en revenir et à la banquette.' }],
      objets: 'Aucun en entrant : le calice préparé est placé d’avance sur l’autel (voir « À la sacristie »).',
      placeDebut: 'Sacristie.',
      attention: [
        'Ce que chante le chœur (introït, Kyrie, suite du Gloria et du Credo, graduel, offertoire, Sanctus, Agnus Dei, communion), le célébrant le lit lui-même à voix basse ; les prières qui ne sont pas chantées se disent au niveau de voix indiqué pour chaque action de cette fiche.',
        'Il peut s’asseoir à la [[banquette]] pendant le chant du Kyrie, du Gloria et du Credo. Il y va par le chemin le plus court (sans descendre au milieu) et revient par le plus long (au bas des marches, révérence au milieu, puis il monte).',
        'Assis, il se découvre et incline la tête quand le chœur chante les mots qui demandent une inclination (*Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram* ; *Jesum Christum*, *simul adoratur*) ; à *Et incarnatus est*, il s’incline profondément.',
        { si: { eveque: false }, texte: 'Encens (dès qu’il y a un thuriféraire) : imposition et bénédiction, puis encensement de la croix et de l’autel à l’introït ; encensement du livre à l’évangile ; encensement des oblats, de la croix et de l’autel à l’offertoire. Après chacun, il est lui-même encensé de trois coups doubles.' },
        { si: { eveque: true }, texte: 'Encens (dès qu’il y a un thuriféraire) : imposition et bénédiction, puis encensement de la croix et de l’autel à l’introït ; encensement du livre à l’évangile ; encensement des oblats, de la croix et de l’autel à l’offertoire. Après chacun, il est lui-même encensé de deux coups doubles.' },
        'Il attend que le chœur ait achevé une pièce avant de chanter la partie suivante (oraison, évangile, préface…).',
        { si: { eveque: true }, texte: 'Salut à l’évêque à l’arrivée et au départ ; *tibi, pater* et *te, pater* au Confiteor ; livre de l’évangile porté à l’évêque, que le célébrant ne baise pas ; deux coups d’encensoir seulement pour le célébrant ; paix avec l’instrument ; inclination profonde vers l’évêque avant la bénédiction, donnée du côté de l’Épître.' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, tête découverte pendant la préparation et l’habillement.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant de s’habiller.', action: 'Il prévoit la messe du jour (oraisons, préface, tons de ce qu’il chante) et vérifie que le [[missel]] de l’autel est marqué et posé, fermé, au coin de l’Épître.', fiche: 'Missel vérifié, fermé au coin de l’Épître', position: 'sacristie', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, signal: 'Missel vérifié.', action: 'Il prépare le calice (purificatoire, patène avec l’hostie, pale, voile, bourse avec le corporal), ou vérifie que le sacristain l’a fait. Le calice reste à la crédence : le cérémoniaire l’apportera à l’autel pendant le chant du Credo (ou, sans Credo, au début du sermon). S’il n’y a ni Credo ni sermon, le calice est posé d’avance sur l’autel, au milieu, sur le corporal étendu, la bourse dressée du côté de l’Évangile.', fiche: 'Calice prêt à la crédence (sur l’autel, sans Credo ni sermon)', position: 'sacristie', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Missel vérifié.', action: 'Il prépare le calice (purificatoire, patène avec l’hostie, pale, voile, bourse avec le corporal), ou vérifie que le sacristain l’a fait. Le calice est posé d’avance sur l’autel, au milieu, sur le corporal étendu, la bourse dressée du côté de l’Évangile.', fiche: 'Calice prêt sur l’autel, corporal étendu', position: 'sacristie', niveau: 'usage' },
            { signal: 'Calice en place.', action: 'Il se lave les mains.', fiche: false, position: 'sacristie', texte: 'Da, Domine, virtutem manibus meis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { signal: 'Mains lavées.', action: 'Il prend l’[[amict]], en baise la croix, le pose d’abord sur la tête puis l’abaisse sur le cou et les épaules, et en noue les cordons.', fiche: false, position: 'sacristie', texte: 'Impone, Domine, capiti meo galeam salutis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { signal: 'Amict mis.', action: 'Il revêt l’[[aube]].', fiche: false, position: 'sacristie', texte: 'Dealba me, Domine…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { signal: 'Aube revêtue.', action: 'Il serre l’aube avec le [[cordon]].', fiche: false, position: 'sacristie', texte: 'Praecinge me, Domine, cingulo puritatis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, signal: 'Cordon noué.', action: 'Il baise la croix du [[manipule]] et le place sur l’avant-bras gauche.', fiche: false, position: 'sacristie', texte: 'Merear, Domine, portare manipulum…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, signal: 'Manipule placé.', action: 'Il baise la croix de l’[[etole|étole]], la pose sur le cou, la croise sur la poitrine et en fixe les extrémités avec le cordon.', fiche: false, position: 'sacristie', texte: 'Redde mihi, Domine, stolam immortalitatis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, signal: 'Étole croisée.', action: 'Il revêt la [[chasuble]].', fiche: false, position: 'sacristie', texte: 'Domine, qui dixisti: Jugum meum suave est…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { si: { avec: ['aspersion'], rolePresent: 'ceremoniaire' }, signal: 'Cordon noué.', action: 'Sans prendre le manipule, il baise la croix de l’étole, la pose sur le cou et la croise sur la poitrine ; puis il revêt la [[chape]] de la couleur du jour, que le cérémoniaire agrafe sur la poitrine.', fiche: 'Étole croisée et chape, sans manipule', position: 'sacristie', texte: 'Redde mihi, Domine, stolam immortalitatis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique', note: 'Jamais de manipule avec la chape. Sans chape, il reste en aube et étole. La chasuble et le manipule sont préparés à la banquette.' },
            { si: { avec: ['aspersion'], roleAbsent: 'ceremoniaire' }, signal: 'Cordon noué.', action: 'Sans prendre le manipule, il baise la croix de l’étole, la pose sur le cou et la croise sur la poitrine ; puis il revêt la [[chape]] de la couleur du jour, agrafée sur la poitrine.', fiche: 'Étole croisée et chape, sans manipule', position: 'sacristie', texte: 'Redde mihi, Domine, stolam immortalitatis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique', note: 'Jamais de manipule avec la chape. Sans chape, il reste en aube et étole. La chasuble et le manipule sont préparés à la banquette.' },
            { signal: 'Il est habillé.', action: 'Il se couvre de la [[barrette]] et attend, mains jointes, le signal du départ.', fiche: false, position: 'sacristie', niveau: 'usage' },
            { si: { eveque: true, sans: ['aspersion'], rolePresent: 'thuriferaire' }, signal: 'Le thuriféraire lui présente l’encensoir avant le départ.', action: 'Il met l’encens et le bénit, comme à l’autel.', fiche: 'Encens, trois fois ; bénédiction', position: 'sacristie', texte: 'Ab illo benedicaris, in cujus honore cremaberis. Amen.', voix: 'basse', livre: 'Missel, Ritus servandus (encensement)', niveau: 'usage', note: 'Encensoir porté allumé, l’encens imposé par le célébrant ; l’évêque en mozette ne bénit pas l’encens.' },
            { si: { rolePresent: 'ceremoniaire' }, signal: 'Le cérémoniaire donne le signal.', action: 'Il fait avec les servants une [[inclination-tete|inclination de tête]] à la croix de la sacristie, puis suit les servants.', fiche: 'Salut de la croix', position: 'sacristie', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire', rolePresent: 'thuriferaire' }, signal: 'Le thuriféraire donne le signal.', action: 'Il fait avec les servants une [[inclination-tete|inclination de tête]] à la croix de la sacristie, puis suit les servants.', fiche: 'Salut de la croix', position: 'sacristie', niveau: 'rubrique' },
            { si: { roleAbsent: 'thuriferaire', rolePresent: 'acolyte-1' }, signal: 'Le premier acolyte donne le signal.', action: 'Il fait avec les servants une [[inclination-tete|inclination de tête]] à la croix de la sacristie, puis suit les servants.', fiche: 'Salut de la croix', position: 'sacristie', niveau: 'rubrique' },
            { si: { roleAbsent: 'acolyte-1' }, signal: 'Le servant donne le signal.', action: 'Il fait avec les servants une [[inclination-tete|inclination de tête]] à la croix de la sacristie, puis suit les servants.', fiche: 'Salut de la croix', position: 'sacristie', niveau: 'rubrique' }
          ]
        },

        'entree': {
          posture: 'Debout ; tête couverte de la barrette en marchant, découverte au bas de l’autel.',
          position: 'bas-milieu',
          actions: [
            { moment: 'depart', signal: 'Les servants sortent de la sacristie.', action: 'Il les suit d’un pas grave, mains jointes devant la poitrine, le dernier de la procession.', fiche: false, position: 'bas-milieu', niveau: 'rubrique' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'arrivee', signal: 'Arrivé au bas des marches, au milieu.', action: 'Il se découvre et remet la barrette au cérémoniaire, qui se tient à sa droite.', fiche: 'Barrette au cérémoniaire', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire', rolePresent: 'acolyte-1' }, moment: 'arrivee', signal: 'Arrivé au bas des marches, au milieu.', action: 'Il se découvre et remet la barrette au premier acolyte, qui se tient à sa droite.', fiche: 'Barrette au premier acolyte', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { roleAbsent: 'acolyte-1' }, moment: 'arrivee', signal: 'Arrivé au bas des marches, au milieu.', action: 'Il se découvre et remet la barrette au servant, qui se tient à sa droite.', fiche: 'Barrette au servant', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Barrette remise.', action: 'Il se tourne vers l’évêque, à son siège, le salue d’une [[inclination-profonde|inclination profonde]] et attend qu’il lui fasse signe de commencer.', fiche: 'Inclination profonde à l’évêque ; attendre son signe', position: 'bas-milieu', niveau: 'rubrique', note: 'Cette inclination profonde à l’évêque précède la révérence à l’autel.' },
            { si: { sans: ['aspersion'], eveque: false }, moment: 'reverence', signal: 'Barrette remise.', action: 'Il fait la révérence à l’autel avec les servants : [[genuflexion]] [[in-plano|*in plano*]] si le Saint-Sacrement est au tabernacle ; sinon [[inclination-profonde|inclination profonde]] à la croix.', fiche: 'Révérence à l’autel', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { sans: ['aspersion'], eveque: true }, moment: 'reverence', signal: 'Barrette remise ; l’évêque a donné le signal de commencer.', action: 'Il fait la révérence à l’autel avec les servants : [[genuflexion]] [[in-plano|*in plano*]] si le Saint-Sacrement est au tabernacle ; sinon [[inclination-profonde|inclination profonde]] à la croix.', fiche: 'Révérence à l’autel', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { avec: ['aspersion'], eveque: false }, moment: 'reverence', signal: 'Barrette remise.', action: 'Il fait la révérence à l’autel avec les servants, puis s’agenouille sur la marche inférieure, au milieu, pour l’aspersion (voir « Aspersion de l’eau bénite »).', fiche: 'Révérence ; à genoux sur la marche inférieure : aspersion', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { avec: ['aspersion'], eveque: true }, moment: 'reverence', signal: 'Barrette remise ; l’évêque a donné le signal de commencer.', action: 'Il fait la révérence à l’autel avec les servants, puis s’agenouille sur la marche inférieure, au milieu, pour l’aspersion (voir « Aspersion de l’eau bénite »).', fiche: 'Révérence ; à genoux sur la marche inférieure : aspersion', position: 'bas-milieu', niveau: 'rubrique' }
          ]
        },

        'prieres-bas': {
          posture: 'Debout au bas des marches, au milieu, tête découverte, mains jointes.',
          position: 'bas-milieu',
          actions: [
            { moment: 'debut', signal: 'Révérence faite (pendant que le chœur commence l’introït).', action: 'Il se signe, la main gauche posée sous la poitrine, puis dit l’antienne.', fiche: false, position: 'bas-milieu', texte: 'In nomine Patris… — Introibo ad altare Dei.', voix: 'moyenne', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Les prières au bas de l’autel ne se chantent pas : il les dit de façon que les servants l’entendent et répondent.' },
            { signal: 'Les servants ont répondu *Ad Deum qui laetificat…*', action: 'Il dit le psaume en alternant avec eux ; il incline la tête vers la croix au *Gloria Patri*.', fiche: false, position: 'bas-milieu', texte: 'Judica me, Deus…', voix: 'moyenne', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Psaume omis aux messes du temps de la Passion.' },
            { signal: 'Psaume achevé.', action: 'Il reprend l’antienne, puis se signe en disant *Adjutorium nostrum*.', fiche: false, position: 'bas-milieu', texte: 'Introibo ad altare Dei. — Adjutorium nostrum in nomine Domini.', voix: 'moyenne', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Les servants ont répondu *Qui fecit caelum et terram*.', action: 'Profondément incliné, mains jointes, il dit le Confiteor ; à *mea culpa, mea culpa, mea maxima culpa*, il se frappe trois fois la poitrine de la main droite. Il reste incliné pendant le *Misereatur* des servants, répond *Amen* et se redresse.', fiche: '**Confiteor**, profondément incliné jusqu’à la fin du *Misereatur*', position: 'bas-milieu', texte: 'Confiteor Deo omnipotenti…', voix: 'moyenne', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Au Confiteor.', action: 'Il dit « *tibi, pater* » au lieu de « *vobis, fratres* » et « *te, pater* » au lieu de « *vos, fratres* », en se tournant, profondément incliné, vers l’évêque.', fiche: '**Tibi, pater** et **te, pater** : incliné vers l’évêque', position: 'bas-milieu', voix: 'moyenne', texte: 'Confiteor…', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Le célébrant se tourne vers l’évêque pour dire ces mots.' },
            { signal: 'Les servants ont dit leur Confiteor.', action: 'Mains jointes, il dit *Misereatur vestri*, puis se signe en disant *Indulgentiam*.', fiche: '**Misereatur vestri** ; **Indulgentiam**, signe de croix', position: 'bas-milieu', texte: 'Misereatur vestri… — Indulgentiam, absolutionem…', voix: 'moyenne', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Les servants ont répondu *Amen*.', action: '[[inclination-mediocre|Médiocrement incliné]], mains jointes, il dit les versets ; il se redresse pour *Dominus vobiscum*, en étendant et joignant les mains, puis dit *Oremus*.', fiche: 'Versets, médiocrement incliné', position: 'bas-milieu', texte: 'Deus, tu conversus… — Ostende nobis… — Domine, exaudi… — Dominus vobiscum. — Oremus.', voix: 'moyenne', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'montee', signal: 'Il a dit *Oremus*.', action: 'Avant de monter, il s’incline vers l’évêque.', fiche: 'Inclination de tête à l’évêque avant de monter', position: 'bas-milieu', niveau: 'usage' },
            { si: { eveque: false }, moment: 'montee', signal: 'Il a dit *Oremus*.', action: 'Mains jointes, il monte à l’autel en disant la prière.', fiche: false, position: 'milieu-marchepied', texte: 'Aufer a nobis…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'montee', signal: 'Il a dit *Oremus* et s’est incliné vers l’évêque.', action: 'Mains jointes, il monte à l’autel en disant la prière.', fiche: false, position: 'milieu-marchepied', texte: 'Aufer a nobis…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'baiser', signal: 'Arrivé au milieu de l’autel.', action: 'Incliné, les mains jointes posées sur le bord de l’autel, il dit la prière ; à *quorum reliquiae hic sunt*, il pose les mains étendues sur l’autel de chaque côté et baise l’autel au milieu.', fiche: '**Oramus te**, incliné ; baiser de l’autel à **quorum reliquiae**', position: 'milieu-marchepied', texte: 'Oramus te, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'introit-kyrie': {
          posture: 'Debout à l’autel ; assis à la banquette, tête couverte, s’il le veut, pendant le chant du Kyrie.',
          position: 'coin-epitre-marchepied',
          actions: [
            { si: { rolePresent: 'thuriferaire' }, moment: 'imposition', signal: 'Il a baisé l’autel ; le thuriféraire est monté à sa droite.', action: 'Sans quitter le milieu, il se tourne un peu vers sa droite, prend trois fois de l’encens avec la cuiller et le met sur les charbons, puis bénit l’encens d’un signe de croix, la main gauche posée sur la poitrine.', fiche: 'Encens, trois fois ; bénédiction', position: 'milieu-marchepied', texte: 'Benedicite, pater reverende (dit par celui qui présente la navette). — Ab illo benedicaris, in cujus honore cremaberis. Amen.', voix: 'basse', livre: 'Missel, Ritus servandus (encensement)', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire', eveque: false }, moment: 'encensement-autel', signal: 'Encens béni ; on lui remet l’[[encensoir]].', action: 'Il prend le haut des chaînes de la main gauche et les chaînes près du couvercle de la main droite. Il fait la révérence à la croix et l’encense de trois coups doubles ([[ductus]]) ; s’il y a des reliques ou des images entre les chandeliers, il les encense de deux coups doubles de chaque côté. Après une nouvelle révérence, il encense l’autel : le dessus du côté de l’Épître, de trois coups simples en allant vers le coin ; le côté de l’autel, de deux coups (en bas, puis en haut) ; revenu au milieu, après la révérence, le dessus du côté de l’Évangile, de trois coups ; le côté de l’autel, de deux coups ; puis le devant de l’autel, de trois coups en revenant vers le milieu et de trois coups en allant vers le coin de l’Épître.', fiche: 'Croix : trois coups doubles ; reliques : deux de chaque côté ; autel : côté Épître, côté Évangile, devant', position: 'milieu-marchepied', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire', eveque: true }, moment: 'encensement-autel', signal: 'Encens béni ; on lui remet l’[[encensoir]].', action: 'Il prend le haut des chaînes de la main gauche et les chaînes près du couvercle de la main droite. Il fait la révérence à la croix et l’encense de deux coups doubles ([[ductus]]) ; s’il y a des reliques ou des images entre les chandeliers, il les encense de deux coups doubles de chaque côté. Après une nouvelle révérence, il encense l’autel : le dessus du côté de l’Épître, de trois coups simples en allant vers le coin ; le côté de l’autel, de deux coups (en bas, puis en haut) ; revenu au milieu, après la révérence, le dessus du côté de l’Évangile, de trois coups ; le côté de l’autel, de deux coups ; puis le devant de l’autel, de trois coups en revenant vers le milieu et de trois coups en allant vers le coin de l’Épître.', fiche: 'Croix : deux coups doubles ; reliques : deux de chaque côté ; autel : côté Épître, côté Évangile, devant', position: 'milieu-marchepied', niveau: 'rubrique' },
            { si: { eveque: false, rolePresent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître.', action: 'Il rend l’encensoir et, les mains jointes, reçoit l’encensement de trois coups doubles, du cérémoniaire ; il incline la tête avant et après.', fiche: 'Encensoir rendu ; encensé : trois coups doubles', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire', eveque: false, roleAbsent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître.', action: 'Il rend l’encensoir et, les mains jointes, reçoit l’encensement de trois coups doubles, du thuriféraire ; il incline la tête avant et après.', fiche: 'Encensoir rendu ; encensé : trois coups doubles', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { eveque: true, rolePresent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître.', action: 'Il rend l’encensoir et, les mains jointes, reçoit l’encensement de deux coups doubles, du cérémoniaire ; il incline la tête avant et après.', fiche: 'Encensoir rendu ; encensé : deux coups doubles', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire', eveque: true, roleAbsent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître.', action: 'Il rend l’encensoir et, les mains jointes, reçoit l’encensement de deux coups doubles, du thuriféraire ; il incline la tête avant et après.', fiche: 'Encensoir rendu ; encensé : deux coups doubles', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { moment: 'introit', signal: 'Il a baisé l’autel (et, s’il y a de l’encens, a été encensé).', action: 'Au coin de l’Épître, il se signe en commençant l’introït ; il incline la tête vers la croix au *Gloria Patri* ; il répète l’antienne.', fiche: 'Introït, signe de croix', position: 'coin-epitre-marchepied', texte: 'Introït du jour', voix: 'basse', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { moment: 'kyrie', signal: 'Introït lu.', action: 'Restant au coin de l’Épître, mains jointes, il dit le Kyrie en alternant avec les servants (neuf invocations).', fiche: false, position: 'coin-epitre-marchepied', texte: 'Kyrie, eleison…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Kyrie dit, pendant que le chœur le chante.', action: 'S’il veut s’asseoir, il descend directement du coin de l’Épître à la banquette, sans passer par le milieu ; il s’assied, reçoit la barrette, se couvre et pose les mains sur les genoux. Sinon, il va au milieu de l’autel et y attend la fin du chant.', fiche: 'S’il s’assied : par le plus court, barrette', position: 'banquette', niveau: 'rubrique', note: 'S’asseoir est permis, non obligatoire.' },
            { moment: 'retour', signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il se découvre, remet la barrette, se lève et revient à l’autel par le chemin le plus long : au bas des marches, au milieu, il fait la révérence, puis il monte au milieu de l’autel.', fiche: 'Barrette ôtée ; retour par le plus long, révérence', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'gloria': {
          posture: 'Debout au milieu de l’autel pour l’intonation ; assis à la banquette, tête couverte, pendant le chant.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'intonation', signal: 'Le chœur a achevé le Kyrie ; il est au milieu de l’autel.', action: 'Il étend les mains, les élève à la hauteur des épaules et les joint en chantant l’intonation ; il incline la tête à *Deo*. Il poursuit le Gloria à voix basse, mains jointes, en inclinant la tête à *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe* et *Suscipe deprecationem nostram*, et se signe à *Cum Sancto Spiritu*.', fiche: '**Gloria in excelsis Deo**, inclination de tête ; suite à voix basse ; signe de croix à la fin', position: 'milieu-marchepied', texte: 'Gloria in excelsis Deo.', voix: 'chante', livre: 'Missel, Ordinaire de la messe (intonation notée)', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Gloria achevé à voix basse.', action: 'Il incline la tête vers la croix et va à la banquette par le chemin le plus court : il gagne le coin de l’Épître et descend par le côté. Il s’assied, reçoit la barrette et se couvre.', fiche: 'Inclination de tête à la croix ; s’asseoir, par le plus court', position: 'banquette', niveau: 'rubrique' },
            { moment: 'inclinations', signal: 'Le chœur chante *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe* et *Suscipe deprecationem nostram*.', action: 'Il se découvre, incline la tête, puis se couvre.', fiche: 'Barrette ôtée, inclination de tête', position: 'banquette', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Le chœur commence *Cum Sancto Spiritu* (signal du cérémoniaire).', action: 'Il se découvre, remet la barrette, se lève et revient à l’autel par le chemin le plus long (révérence au bas des marches, au milieu).', fiche: 'Barrette ôtée ; retour par le plus long, révérence', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'collecte': {
          posture: 'Debout ; mains étendues pendant les oraisons.',
          position: 'coin-epitre-marchepied',
          actions: [
            { moment: 'dominus-vobiscum', signal: 'Le chœur a achevé le Gloria (ou le Kyrie, s’il n’y a pas de Gloria).', action: 'Il baise l’autel, se tourne vers le peuple par sa droite, chante *Dominus vobiscum* en étendant et joignant les mains, et se retourne par le même côté.', fiche: 'Baiser de l’autel ; **Dominus vobiscum**, vers le peuple', position: 'milieu-marchepied', texte: 'Dominus vobiscum.', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'oraisons', signal: 'Le chœur a répondu *Et cum spiritu tuo*.', action: 'Il va au coin de l’Épître, chante *Oremus* en étendant et joignant les mains et en inclinant la tête vers la croix, puis chante la collecte, mains étendues ; il joint les mains et incline la tête à *Per Dominum nostrum Jesum Christum*.', fiche: '**Oremus**, inclination de tête ; collecte, mains étendues', position: 'coin-epitre-marchepied', texte: 'Oremus. — Collecte du jour.', voix: 'chante', livre: 'Missel, Propre du jour (tons des oraisons en annexe)', niveau: 'rubrique', note: 'S’il y a d’autres oraisons, il ne rechante *Oremus* qu’avant la deuxième.' }
          ]
        },

        'epitre': {
          posture: [
            { si: { avec: ['epitre-ceremoniaire'] }, texte: 'Assis à la banquette, tête couverte, pendant que le cérémoniaire chante l’épître ; puis debout au coin de l’Épître pour le graduel.' },
            { texte: 'Debout au coin de l’Épître, les mains posées sur le missel ou sur l’autel.' }
          ],
          position: [
            { si: { avec: ['epitre-ceremoniaire'] }, texte: 'banquette' },
            { texte: 'coin-epitre-marchepied' }
          ],
          actions: [
            { si: { sans: ['epitre-ceremoniaire'] }, moment: 'epitre', signal: 'Le chœur a répondu *Amen* à la dernière oraison.', action: 'Il chante l’épître, les mains posées sur le missel ou sur l’autel.', fiche: false, position: 'coin-epitre-marchepied', texte: 'Épître du jour', voix: 'chante', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { si: { sans: ['epitre-ceremoniaire'] }, moment: 'graduel', signal: 'Épître chantée.', action: 'Il lit à voix basse le graduel, puis l’alléluia et son verset, ou le trait, et la séquence s’il y en a une.', fiche: 'Graduel, à voix basse', position: 'coin-epitre-marchepied', texte: 'Graduel du jour…', voix: 'basse', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { si: { avec: ['epitre-ceremoniaire'] }, moment: 'epitre', signal: 'Le chœur a répondu *Amen* à la dernière oraison.', action: 'Il ne lit pas l’épître : il va s’asseoir à la banquette par le chemin le plus court (il gagne le coin de l’Épître et descend par le côté), se couvre de la barrette et écoute l’épître chantée par le cérémoniaire.', fiche: 'S’asseoir, par le plus court ; écouter l’épître', position: 'banquette', niveau: 'rubrique' },
            { si: { avec: ['epitre-ceremoniaire'] }, moment: 'fin-epitre', signal: 'L’épître a été chantée.', action: 'Il se découvre, remet la barrette, se lève et revient à l’autel par le chemin le plus court, au coin de l’Épître.', fiche: 'Retour au coin de l’Épître, par le plus court', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { avec: ['epitre-ceremoniaire'] }, moment: 'graduel', signal: 'Revenu au coin de l’Épître.', action: 'Il lit à voix basse le graduel, puis l’alléluia et son verset, ou le trait, et la séquence s’il y en a une.', fiche: 'Graduel, à voix basse', position: 'coin-epitre-marchepied', texte: 'Graduel du jour…', voix: 'basse', livre: 'Missel, Propre du jour', niveau: 'usage' }
          ]
        },

        'evangile': {
          posture: 'Debout ; profondément incliné au milieu pour *Munda cor meum*.',
          position: 'coin-evangile-marchepied',
          actions: [
            { si: { rolePresent: 'thuriferaire' }, signal: 'Il est au milieu de l’autel ; le thuriféraire est monté à sa droite.', action: 'Il met l’encens et le bénit comme à l’introït.', fiche: 'Encens, trois fois ; bénédiction', moment: 'imposition', position: 'milieu-marchepied', texte: 'Ab illo benedicaris, in cujus honore cremaberis. Amen.', voix: 'basse', livre: 'Missel, Ritus servandus (encensement)', niveau: 'rubrique' },
            { signal: 'Au milieu de l’autel (encens béni, s’il y en a).', moment: 'munda-cor', action: 'Il lève les yeux vers la croix puis, profondément incliné, mains jointes, dit les prières de préparation à l’évangile.', fiche: 'Yeux levés, puis **Munda cor meum**, profondément incliné', position: 'milieu-marchepied', texte: 'Munda cor meum… — Jube, Domine, benedicere. — Dominus sit in corde meo…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le missel a été porté au coin de l’Évangile.', moment: 'annonce', action: 'Il va au [[coin-evangile|coin de l’Évangile]] et, mains jointes, tourné vers le missel, chante *Dominus vobiscum* ; en chantant l’annonce de l’évangile, il trace du pouce droit un signe de croix sur le début du texte, puis sur son front, sa bouche et sa poitrine.', fiche: '**Dominus vobiscum**, mains jointes ; signe de croix sur le livre, puis front, bouche, poitrine', position: 'coin-evangile-marchepied', texte: 'Dominus vobiscum. — Sequentia (ou Initium) sancti Evangelii secundum N.', voix: 'chante', livre: 'Missel, Ordinaire de la messe (tons de l’évangile en annexe)', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire' }, signal: 'Le chœur a répondu *Gloria tibi, Domine*.', moment: 'encensement-livre', action: 'Il reçoit l’encensoir et encense le livre de trois coups doubles : au milieu, à sa gauche, à sa droite ; puis il rend l’encensoir.', fiche: 'Livre encensé : trois coups doubles, milieu, gauche, droite', position: 'coin-evangile-marchepied', niveau: 'rubrique' },
            { signal: '*Gloria tibi, Domine* chanté (et livre encensé, s’il y a de l’encens).', moment: 'chant-evangile', action: 'Mains jointes, il chante l’évangile ; au nom de Jésus, il incline la tête vers le livre, et il fait la génuflexion si le texte le marque.', fiche: false, position: 'coin-evangile-marchepied', texte: 'Évangile du jour', voix: 'chante', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { si: { eveque: false }, signal: 'Fin de l’évangile.', action: 'Il soulève le missel des deux mains et baise le début du texte en disant la prière.', fiche: 'Baiser du livre, **Per evangelica dicta**', position: 'coin-evangile-marchepied', texte: 'Per evangelica dicta deleantur nostra delicta.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Fin de l’évangile.', action: 'Il ne baise pas le livre et ne dit pas *Per evangelica dicta* : le chapelain (ou celui qui en tient la place) porte le livre à baiser à l’évêque.', fiche: 'Ni baiser du livre, ni **Per evangelica dicta** (livre porté à l’évêque)', position: 'coin-evangile-marchepied', niveau: 'rubrique' },
            { si: { eveque: false, rolePresent: 'ceremoniaire' }, signal: 'Livre baisé.', moment: 'encensement-celebrant', action: 'Il se tourne vers celui qui l’encense, le cérémoniaire, et reçoit l’encensement de trois coups doubles, mains jointes, en inclinant la tête avant et après.', fiche: 'Encensé : trois coups doubles', position: 'coin-evangile-marchepied', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire', eveque: false, roleAbsent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Livre baisé.', action: 'Il se tourne vers celui qui l’encense, le thuriféraire, et reçoit l’encensement de trois coups doubles, mains jointes, en inclinant la tête avant et après.', fiche: 'Encensé : trois coups doubles', position: 'coin-evangile-marchepied', niveau: 'rubrique' },
            { si: { eveque: true, rolePresent: 'ceremoniaire' }, signal: 'Livre porté à l’évêque.', moment: 'encensement-celebrant', action: 'Il se tourne vers celui qui l’encense, le cérémoniaire, et reçoit l’encensement de deux coups doubles, mains jointes, en inclinant la tête avant et après.', fiche: 'Encensé : deux coups doubles', position: 'coin-evangile-marchepied', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire', eveque: true, roleAbsent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Livre porté à l’évêque.', action: 'Il se tourne vers celui qui l’encense, le thuriféraire, et reçoit l’encensement de deux coups doubles, mains jointes, en inclinant la tête avant et après.', fiche: 'Encensé : deux coups doubles', position: 'coin-evangile-marchepied', niveau: 'rubrique' },
            { si: { eveque: false, rolePresent: 'ceremoniaire' }, signal: 'Évangile achevé ; il a été encensé.', action: 'Il ramène le missel vers le milieu, du côté de l’Évangile, près du corporal, et revient au milieu de l’autel.', fiche: 'Missel ramené près du corporal', position: 'milieu-marchepied', niveau: 'rubrique', moment: 'retour-evangile' },
            { si: { eveque: true, rolePresent: 'ceremoniaire' }, signal: 'Évangile achevé ; il a été encensé.', action: 'Il revient au milieu de l’autel ; le chapelain rapporte le missel près du corporal.', fiche: 'Retour au milieu', position: 'milieu-marchepied', niveau: 'rubrique', moment: 'retour-evangile' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Évangile achevé (et, s’il y a de l’encens, célébrant encensé).', action: 'Il revient au milieu de l’autel.', fiche: false, position: 'milieu-marchepied', niveau: 'rubrique', moment: 'retour-evangile' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'sermon', signal: 'Revenu au milieu de l’autel, s’il prêche.', action: 'Il ôte le manipule et le pose sur le missel (là où c’est l’usage, il quitte aussi la chasuble). Il descend au bas des marches, au milieu, où l’attend le cérémoniaire ; il fait la révérence avec lui, reçoit la barrette et se rend au pupitre pour prêcher.', fiche: 'Manipule sur le missel ; révérence ; barrette ; pupitre', position: 'milieu-marchepied', positionApres: 'pupitre-sermon', niveau: 'usage', note: 'Le sermon ne fait pas partie du rite ; le plus souvent, le célébrant prêche à un pupitre (ou en chaire), rarement à l’autel. La place du pupitre dépend de l’église.' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'sermon', signal: 'Revenu au milieu de l’autel, s’il prêche.', action: 'Il ôte le manipule et le pose sur le missel (là où c’est l’usage, il quitte aussi la chasuble). Il descend au bas des marches, au milieu, fait la révérence et se rend au pupitre pour prêcher.', fiche: 'Manipule sur le missel ; révérence ; pupitre', position: 'milieu-marchepied', positionApres: 'pupitre-sermon', niveau: 'usage', note: 'Le sermon ne fait pas partie du rite ; le plus souvent, le célébrant prêche à un pupitre (ou en chaire), rarement à l’autel. La place du pupitre dépend de l’église.' }
          ]
        },

        'credo': {
          posture: 'Debout au milieu de l’autel pour l’intonation ; assis à la banquette, tête couverte, pendant le chant.',
          position: 'milieu-marchepied',
          actions: [
            { si: { rolePresent: 'ceremoniaire' }, signal: 'Sermon achevé.', action: 'Il revient du pupitre au bas des marches, au milieu, avec le cérémoniaire, lui remet la barrette et fait la révérence avec lui ; il monte à l’autel et reprend le manipule posé sur le missel (et la chasuble, s’il l’avait quittée).', fiche: 'Révérence ; manipule repris à l’autel', position: 'bas-milieu', positionApres: 'milieu-marchepied', niveau: 'usage', moment: 'reprise-ornements' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Sermon achevé.', action: 'Il revient du pupitre au bas des marches, au milieu, fait la révérence, monte à l’autel et reprend le manipule posé sur le missel (et la chasuble, s’il l’avait quittée).', fiche: 'Révérence ; manipule repris à l’autel', position: 'bas-milieu', positionApres: 'milieu-marchepied', niveau: 'usage', moment: 'reprise-ornements' },
            { moment: 'intonation', signal: 'Au milieu de l’autel, prêt à commencer le Credo.', action: 'Il étend, élève et joint les mains en chantant l’intonation, et incline la tête à *Deum* ; il poursuit le Credo à voix basse, mains jointes, avec les inclinations habituelles ; de *Et incarnatus est* à *homo factus est*, il fait la génuflexion ; il se signe à *Et vitam venturi saeculi*.', fiche: '**Credo in unum Deum**, inclination de tête ; suite à voix basse ; génuflexion : **Et incarnatus est** ; signe de croix à la fin', position: 'milieu-marchepied', texte: 'Credo in unum Deum.', voix: 'chante', livre: 'Missel, Ordinaire de la messe (intonation notée)', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Credo achevé à voix basse.', action: 'Il incline la tête vers la croix et va à la banquette par le chemin le plus court ; il s’assied, reçoit la barrette et se couvre.', fiche: 'Inclination de tête à la croix ; s’asseoir, par le plus court', position: 'banquette', niveau: 'rubrique' },
            { moment: 'incarnatus', signal: 'Le chœur chante *Et incarnatus est… et homo factus est*.', action: 'Il se découvre et s’incline profondément, assis ; puis il se couvre. Il se découvre aussi et incline la tête à *Jesum Christum* et à *simul adoratur*.', fiche: 'Barrette ôtée, profondément incliné', position: 'banquette', niveau: 'rubrique', note: 'À Noël et à l’Annonciation, il va s’agenouiller sur la marche inférieure pendant ces paroles.' },
            { moment: 'retour', signal: 'Le chœur commence *Et vitam venturi saeculi* (signal du cérémoniaire).', action: 'Il se découvre, remet la barrette, se lève et revient à l’autel par le chemin le plus long.', fiche: 'Barrette ôtée ; retour par le plus long', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'offertoire': {
          posture: 'Debout au milieu de l’autel ; au coin de l’Épître pour le vin et l’eau.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'debut', signal: 'Le chœur a achevé le Credo (ou l’évangile est fini, s’il n’y a pas de Credo).', action: 'Il baise l’autel, se tourne vers le peuple et chante *Dominus vobiscum* ; revenu vers l’autel, il chante *Oremus* en inclinant la tête vers la croix, puis lit à voix basse l’antienne d’offertoire.', fiche: 'Baiser de l’autel ; **Dominus vobiscum** ; **Oremus** ; antienne à voix basse', position: 'milieu-marchepied', texte: 'Dominus vobiscum. — Oremus. — Offertoire du jour.', voix: 'chante', livre: 'Missel, Propre du jour', niveau: 'rubrique', note: 'L’antienne d’offertoire est lue à voix basse.' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'suscipe', signal: 'Antienne d’offertoire lue.', action: 'Il découvre le calice et remet le voile au cérémoniaire ; il place le calice hors du corporal, du côté de l’Épître, prend la patène avec l’hostie, l’élève à la hauteur de la poitrine et dit la prière.', fiche: 'Calice découvert ; **Suscipe, sancte Pater**, patène élevée', position: 'milieu-marchepied', texte: 'Suscipe, sancte Pater…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire', rolePresent: 'acolyte-1' }, moment: 'suscipe', signal: 'Antienne d’offertoire lue.', action: 'Il découvre le calice et remet le voile au premier acolyte ; il place le calice hors du corporal, du côté de l’Épître, prend la patène avec l’hostie, l’élève à la hauteur de la poitrine et dit la prière.', fiche: 'Calice découvert ; **Suscipe, sancte Pater**, patène élevée', position: 'milieu-marchepied', texte: 'Suscipe, sancte Pater…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { roleAbsent: 'acolyte-1' }, moment: 'suscipe', signal: 'Antienne d’offertoire lue.', action: 'Il découvre le calice et remet le voile au servant ; il place le calice hors du corporal, du côté de l’Épître, prend la patène avec l’hostie, l’élève à la hauteur de la poitrine et dit la prière.', fiche: 'Calice découvert ; **Suscipe, sancte Pater**, patène élevée', position: 'milieu-marchepied', texte: 'Suscipe, sancte Pater…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Prière achevée.', action: 'Il trace avec la patène un signe de croix au-dessus du corporal, y dépose l’hostie, glisse la patène en partie sous le corporal du côté de l’Épître et la couvre du purificatoire.', fiche: 'Signe de croix avec la patène ; hostie sur le corporal, patène à demi dessous', position: 'milieu-marchepied', niveau: 'rubrique' },
            { si: { eveque: false, rolePresent: 'acolyte-1' }, moment: 'burettes', signal: 'Hostie déposée.', action: 'Il porte le calice au coin de l’Épître, l’essuie avec le purificatoire, y verse le vin présenté par le premier acolyte ; il bénit d’un signe de croix la burette d’eau présentée par le second acolyte et en verse quelques gouttes.', fiche: 'Coin de l’Épître : vin ; eau bénite, quelques gouttes', position: 'coin-epitre-marchepied', texte: 'Deus, qui humanae substantiae…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false, roleAbsent: 'acolyte-1' }, moment: 'burettes', signal: 'Hostie déposée.', action: 'Il porte le calice au coin de l’Épître, l’essuie avec le purificatoire, y verse le vin présenté par le servant ; il bénit d’un signe de croix la burette d’eau qu’il lui présente et en verse quelques gouttes.', fiche: 'Coin de l’Épître : vin ; eau bénite, quelques gouttes', position: 'coin-epitre-marchepied', texte: 'Deus, qui humanae substantiae…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true, rolePresent: 'acolyte-1' }, moment: 'burettes', signal: 'Hostie déposée.', action: 'Il porte le calice au coin de l’Épître, l’essuie avec le purificatoire, y verse le vin présenté par le premier acolyte ; il bénit d’un signe de croix la burette d’eau présentée par le second acolyte et en verse quelques gouttes.', fiche: 'Coin de l’Épître : vin ; eau bénite, quelques gouttes', position: 'coin-epitre-marchepied', texte: 'Deus, qui humanae substantiae…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'L’évêque ne bénit pas l’eau : c’est le célébrant qui la bénit.' },
            { si: { eveque: true, roleAbsent: 'acolyte-1' }, moment: 'burettes', signal: 'Hostie déposée.', action: 'Il porte le calice au coin de l’Épître, l’essuie avec le purificatoire, y verse le vin présenté par le servant ; il bénit d’un signe de croix la burette d’eau qu’il lui présente et en verse quelques gouttes.', fiche: 'Coin de l’Épître : vin ; eau bénite, quelques gouttes', position: 'coin-epitre-marchepied', texte: 'Deus, qui humanae substantiae…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'L’évêque ne bénit pas l’eau : c’est le célébrant qui la bénit.' },
            { moment: 'calice', signal: 'Eau versée.', action: 'Il revient au milieu, élève le calice à la hauteur des yeux en disant la prière, trace avec lui un signe de croix au-dessus du corporal, le pose au milieu derrière l’hostie et le couvre de la pale.', fiche: '**Offerimus**, calice élevé ; signe de croix avec le calice ; pale', position: 'milieu-marchepied', texte: 'Offerimus tibi, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'in-spiritu', signal: 'Calice couvert.', action: 'Médiocrement incliné, les mains jointes posées sur l’autel, il dit *In spiritu humilitatis* ; il se redresse, lève les yeux, étend et joint les mains et bénit l’hostie et le calice d’un signe de croix à *benedic*.', fiche: '**In spiritu humilitatis**, incliné ; bénédiction à **benedic**', position: 'milieu-marchepied', texte: 'In spiritu humilitatis… — Veni, sanctificator…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire' }, moment: 'imposition', signal: '*Veni, sanctificator* achevé ; le thuriféraire est monté à sa droite.', action: 'Il met trois fois de l’encens et le bénit d’un signe de croix.', fiche: 'Encens, trois fois ; bénédiction', position: 'milieu-marchepied', texte: 'Per intercessionem beati Michaelis Archangeli… benedicere dignetur, et in odorem suavitatis accipere. Per Christum Dominum nostrum. Amen.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire' }, moment: 'encensement-oblats', signal: 'On lui remet l’encensoir.', action: 'Il encense les oblats : trois signes de croix au-dessus du calice et de l’hostie, puis deux cercles de droite à gauche et un de gauche à droite. Il fait la révérence, encense la croix de trois coups doubles, refait la révérence et encense l’autel comme à l’introït.', fiche: 'Oblats : trois croix, trois cercles ; puis croix et autel comme à l’introït', position: 'milieu-marchepied', texte: 'Incensum istud a te benedictum… — Dirigatur, Domine, oratio mea…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Incensum istud* pendant l’encensement des oblats ; *Dirigatur* pendant celui de la croix et de l’autel.' },
            { si: { eveque: false, rolePresent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître.', action: 'Il rend l’encensoir en disant la prière, puis, mains jointes, reçoit l’encensement de trois coups doubles, du cérémoniaire.', fiche: 'Encensoir rendu ; encensé : trois coups doubles', position: 'coin-epitre-marchepied', texte: 'Accendat in nobis Dominus ignem sui amoris, et flammam aeternae caritatis. Amen.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire', eveque: false, roleAbsent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître.', action: 'Il rend l’encensoir en disant la prière, puis, mains jointes, reçoit l’encensement de trois coups doubles, du thuriféraire.', fiche: 'Encensoir rendu ; encensé : trois coups doubles', position: 'coin-epitre-marchepied', texte: 'Accendat in nobis Dominus ignem sui amoris, et flammam aeternae caritatis. Amen.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true, rolePresent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître.', action: 'Il rend l’encensoir en disant la prière, puis, mains jointes, reçoit l’encensement de deux coups doubles, du cérémoniaire.', fiche: 'Encensoir rendu ; encensé : deux coups doubles', position: 'coin-epitre-marchepied', texte: 'Accendat in nobis Dominus ignem sui amoris, et flammam aeternae caritatis. Amen.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { rolePresent: 'thuriferaire', eveque: true, roleAbsent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Arrivé au coin de l’Épître.', action: 'Il rend l’encensoir en disant la prière, puis, mains jointes, reçoit l’encensement de deux coups doubles, du thuriféraire.', fiche: 'Encensoir rendu ; encensé : deux coups doubles', position: 'coin-epitre-marchepied', texte: 'Accendat in nobis Dominus ignem sui amoris, et flammam aeternae caritatis. Amen.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'lavabo': {
          posture: 'Debout au coin de l’Épître, puis au milieu de l’autel.',
          position: 'coin-epitre-marchepied',
          actions: [
            { si: { rolePresent: 'thuriferaire' }, moment: 'lavabo', signal: 'Célébrant encensé.', action: 'Au coin de l’Épître, il présente l’extrémité du pouce et de l’index de chaque main au-dessus du bassin ; l’acolyte y verse l’eau ; il dit le psaume, s’essuie avec le [[manuterge]] et incline la tête vers la croix au *Gloria Patri*.', fiche: 'Lavabo ; inclination de tête au **Gloria Patri**', position: 'coin-epitre-marchepied', texte: 'Lavabo inter innocentes manus meas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Gloria Patri* omis au temps de la Passion.' },
            { si: { roleAbsent: 'thuriferaire', rolePresent: 'acolyte-1' }, moment: 'lavabo', signal: '*Veni, sanctificator* achevé.', action: 'Au coin de l’Épître, il présente l’extrémité du pouce et de l’index de chaque main au-dessus du bassin ; l’acolyte y verse l’eau ; il dit le psaume, s’essuie avec le [[manuterge]] et incline la tête vers la croix au *Gloria Patri*.', fiche: 'Lavabo ; inclination de tête au **Gloria Patri**', position: 'coin-epitre-marchepied', texte: 'Lavabo inter innocentes manus meas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Gloria Patri* omis au temps de la Passion.' },
            { si: { roleAbsent: 'acolyte-1' }, moment: 'lavabo', signal: '*Veni, sanctificator* achevé.', action: 'Au coin de l’Épître, il présente l’extrémité du pouce et de l’index de chaque main au-dessus du bassin ; le servant y verse l’eau ; il dit le psaume, s’essuie avec le [[manuterge]] et incline la tête vers la croix au *Gloria Patri*.', fiche: 'Lavabo ; inclination de tête au **Gloria Patri**', position: 'coin-epitre-marchepied', texte: 'Lavabo inter innocentes manus meas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Gloria Patri* omis au temps de la Passion.' },
            { moment: 'retour-milieu', signal: 'Psaume achevé.', action: 'Il revient au milieu, lève les yeux vers la croix puis, médiocrement incliné, les mains jointes posées sur l’autel, dit la prière.', fiche: '**Suscipe, sancta Trinitas**, au milieu, incliné', position: 'milieu-marchepied', texte: 'Suscipe, sancta Trinitas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'orate', signal: 'Prière achevée.', action: 'Il baise l’autel, se tourne vers le peuple, dit *Orate, fratres* en étendant et joignant les mains, puis achève la phrase en secret en se retournant vers l’autel par sa gauche (tour complet).', fiche: 'Baiser de l’autel ; **Orate, fratres**, tour complet', position: 'milieu-marchepied', texte: 'Orate, fratres…', voix: 'elevee', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'suscipiat', signal: 'Les servants ont répondu *Suscipiat Dominus…*', action: 'Il répond *Amen* à voix basse.', fiche: false, position: 'milieu-marchepied', texte: 'Amen.', voix: 'basse', niveau: 'rubrique' }
          ]
        },

        'preface-sanctus': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'secretes', signal: '*Amen* dit après *Orate, fratres*.', action: 'Mains étendues, il dit en secret la secrète (et les autres secrètes) ; il chante la conclusion *Per omnia saecula saeculorum*, les mains posées sur l’autel.', fiche: 'Secrète, mains étendues ; conclusion chantée', position: 'milieu-marchepied', texte: 'Secrète du jour. — Per omnia saecula saeculorum.', voix: 'chante', livre: 'Missel, Propre du jour', niveau: 'rubrique', note: 'Seule la conclusion est chantée ; la secrète se dit en secret.' },
            { moment: 'preface', signal: 'Le chœur a répondu *Amen*.', action: 'Sans se tourner, il chante *Dominus vobiscum* ; il élève les mains à *Sursum corda* ; il les joint à *Gratias agamus* en levant les yeux et incline la tête à *Deo nostro* ; puis il chante la préface, mains étendues.', fiche: 'Dialogue de la préface, sans se tourner ; inclination de tête à **Deo nostro** ; préface', position: 'milieu-marchepied', texte: 'Dominus vobiscum. — Sursum corda. — Gratias agamus… — Vere dignum…', voix: 'chante', livre: 'Missel, Préfaces (ton solennel ou férial)', niveau: 'rubrique' },
            { moment: 'sanctus', signal: 'Préface chantée.', action: 'Mains jointes, médiocrement incliné, il dit le Sanctus à voix basse pendant que le chœur le chante ; il se redresse et se signe à *Benedictus qui venit*.', fiche: '**Sanctus** à voix basse, incliné ; signe de croix à **Benedictus**', position: 'milieu-marchepied', texte: 'Sanctus, Sanctus, Sanctus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'canon-avant': {
          posture: 'Debout au milieu de l’autel ; tout est dit en secret.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'te-igitur', signal: 'Sanctus dit.', action: 'Il étend et élève les mains, lève les yeux vers la croix, les abaisse, joint les mains sur l’autel et, profondément incliné, commence le [[canon]] ; il baise l’autel, se redresse et trace trois signes de croix sur l’hostie et le calice à *haec dona, haec munera, haec sancta sacrificia illibata* ; il poursuit mains étendues.', fiche: '**Te igitur**, profondément incliné ; baiser de l’autel ; trois signes de croix', position: 'milieu-marchepied', texte: 'Te igitur…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'memento', signal: 'Il arrive au Memento des vivants.', action: 'Il joint les mains à la hauteur du visage, prie un moment en silence, puis reprend mains étendues.', fiche: false, position: 'milieu-marchepied', texte: 'Memento, Domine…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Memento achevé.', action: 'Il dit le *Communicantes*, mains étendues, et joint les mains à *Per eumdem Christum*.', fiche: false, position: 'milieu-marchepied', texte: 'Communicantes…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'hanc-igitur', signal: '*Communicantes* achevé.', action: 'Il étend les mains au-dessus de l’hostie et du calice, paumes vers le bas, le pouce droit croisé sur le gauche.', fiche: '**Hanc igitur**, mains étendues sur les oblats', position: 'milieu-marchepied', texte: 'Hanc igitur…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'quam-oblationem', signal: '*Hanc igitur* achevé.', action: 'Il trace cinq signes de croix : trois sur l’hostie et le calice ensemble, puis un sur l’hostie et un sur le calice.', fiche: '**Quam oblationem**, cinq signes de croix : trois sur les oblats, un sur l’hostie, un sur le calice', position: 'milieu-marchepied', texte: 'Quam oblationem…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },

        'consecration': {
          posture: 'Debout au milieu de l’autel ; génuflexions simples, les mains posées sur l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'hostie', signal: '*Quam oblationem* achevé.', action: 'Il prend l’hostie, lève les yeux, incline la tête à *tibi gratias agens*, bénit l’hostie puis, incliné, les avant-bras appuyés sur l’autel, prononce distinctement les paroles de la consécration.', fiche: '**Qui pridie** : hostie en main ; yeux levés ; inclination de tête à **gratias agens** ; bénédiction ; consécration', position: 'milieu-marchepied', texte: 'Qui pridie quam pateretur… Hoc est enim Corpus meum.', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'elevation-hostie', signal: 'Paroles prononcées sur l’hostie.', action: 'Il fait la génuflexion et adore ; il élève l’hostie au-dessus de sa tête pour la montrer au peuple, la repose sur le corporal et fait de nouveau la génuflexion. Désormais il tient joints le pouce et l’index de chaque main.', fiche: 'Génuflexion, élévation, génuflexion ; pouce et index joints désormais', position: 'milieu-marchepied', niveau: 'rubrique' },
            { moment: 'calice', signal: 'Hostie reposée.', action: 'Il découvre le calice, le prend des deux mains, incline la tête à *tibi gratias agens*, le bénit, puis prononce les paroles de la consécration, le calice un peu soulevé.', fiche: '**Simili modo** : calice en main ; inclination de tête à **gratias agens** ; bénédiction ; consécration', position: 'milieu-marchepied', texte: 'Simili modo… Hic est enim Calix Sanguinis mei…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'elevation-calice', signal: 'Paroles prononcées sur le calice.', action: 'Il repose le calice en disant *Haec quotiescumque feceritis*, fait la génuflexion, élève le calice au-dessus de sa tête, le repose, le couvre de la pale et fait la génuflexion.', fiche: 'Génuflexion, élévation, pale, génuflexion', position: 'milieu-marchepied', texte: 'Haec quotiescumque feceritis…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },

        'canon-fin': {
          posture: 'Debout au milieu de l’autel ; en secret, sauf trois mots et la conclusion chantée.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Calice reposé, génuflexion faite.', action: 'Mains étendues, il dit *Unde et memores* et trace cinq signes de croix sur l’hostie et le calice à *hostiam puram…* ; il dit *Supra quae* mains étendues.', fiche: '**Unde et memores** ; cinq signes de croix à **hostiam puram**', position: 'milieu-marchepied', texte: 'Unde et memores… — Supra quae…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: '*Supra quae* achevé.', action: 'Profondément incliné, mains jointes sur l’autel, il dit *Supplices te rogamus* ; il baise l’autel à *ex hac altaris participatione*, se redresse, fait un signe de croix sur l’hostie, un sur le calice, puis se signe.', fiche: '**Supplices**, profondément incliné ; baiser de l’autel ; signes de croix : hostie, calice, soi', position: 'milieu-marchepied', texte: 'Supplices te rogamus…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: '*Supplices* achevé.', action: 'Mains jointes devant le visage, il prie un moment pour les défunts, puis poursuit mains étendues ; il incline la tête à *Per eumdem Christum*.', fiche: false, position: 'milieu-marchepied', texte: 'Memento etiam, Domine… — Ipsis, Domine…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Memento des défunts achevé.', action: 'Il se frappe la poitrine des trois derniers doigts de la main droite en disant les trois premiers mots, puis poursuit en secret.', fiche: false, position: 'milieu-marchepied', texte: 'Nobis quoque peccatoribus…', voix: 'elevee', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Il arrive à *Per quem haec omnia*.', action: 'Il trace trois signes de croix sur l’hostie et le calice ; il découvre le calice, fait la génuflexion, prend l’hostie et trace trois signes de croix au-dessus du calice, puis deux entre le calice et sa poitrine ; à *omnis honor et gloria*, il élève un peu ensemble le calice et l’hostie ; il repose l’hostie, couvre le calice et fait la génuflexion.', fiche: '**Per quem haec omnia** ; trois signes de croix ; calice découvert, génuflexion ; trois signes de croix, puis deux ; petite élévation ; pale, génuflexion', position: 'milieu-marchepied', texte: 'Per quem haec omnia… — Per ipsum, et cum ipso, et in ipso…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Génuflexion faite.', action: 'Les mains posées sur le corporal, il chante la conclusion du Canon.', fiche: false, position: 'milieu-marchepied', texte: 'Per omnia saecula saeculorum.', voix: 'chante', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },

        'pater-agnus': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'pater', signal: 'Le chœur a répondu *Amen*.', action: 'Il chante *Oremus* en inclinant la tête, *Praeceptis salutaribus moniti* mains jointes, puis le Pater, mains étendues, les yeux fixés sur l’hostie.', fiche: 'Inclination de tête à **Oremus** ; **Pater** chanté, mains étendues', position: 'milieu-marchepied', texte: 'Oremus. Praeceptis salutaribus moniti… — Pater noster…', voix: 'chante', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'libera', signal: 'Le chœur a chanté *Sed libera nos a malo*.', action: 'Il répond *Amen* en secret, prend la patène et dit *Libera nos* ; à *da propitius pacem*, il se signe avec la patène, la baise sur le bord et la glisse sous l’hostie.', fiche: '**Libera nos** ; signe de croix avec la patène, la baiser, la glisser sous l’hostie', position: 'milieu-marchepied', texte: 'Amen. — Libera nos, quaesumus, Domine…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'fraction', signal: 'Patène glissée sous l’hostie.', action: 'Il découvre le calice, fait la génuflexion, rompt l’hostie au-dessus du calice et détache une parcelle ; il chante *Per omnia saecula saeculorum* puis *Pax Domini sit semper vobiscum*, en traçant avec la parcelle trois signes de croix au-dessus du calice.', fiche: 'Génuflexion ; fraction ; trois signes de croix à **Pax Domini**', position: 'milieu-marchepied', texte: 'Per omnia saecula saeculorum. — Pax Domini sit semper vobiscum.', voix: 'chante', livre: 'Missel, Canon de la messe', niveau: 'rubrique', note: '*Per eumdem Dominum nostrum…* jusqu’à *Deus* se dit en secret pendant la fraction.' },
            { moment: 'pax', signal: 'Le chœur a répondu *Et cum spiritu tuo*.', action: 'Il laisse tomber la parcelle dans le calice en disant la prière, couvre le calice et fait la génuflexion.', fiche: 'Parcelle dans le calice ; pale, génuflexion', position: 'milieu-marchepied', texte: 'Haec commixtio…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'agnus', signal: 'Génuflexion faite.', action: 'Médiocrement incliné, mains jointes, il dit l’Agnus Dei à voix basse en se frappant la poitrine à *miserere nobis* (deux fois) et à *dona nobis pacem*.', fiche: '**Agnus Dei** à voix basse, incliné, en se frappant la poitrine', position: 'milieu-marchepied', texte: 'Agnus Dei…', voix: 'basse', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'oraisons', signal: 'Agnus Dei dit.', action: 'Incliné, les mains jointes posées sur l’autel, il dit les trois oraisons avant la communion.', fiche: 'Trois oraisons, incliné', position: 'milieu-marchepied', texte: 'Domine Jesu Christe, qui dixisti… — Domine Jesu Christe, Fili Dei vivi… — Perceptio Corporis tui…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique', note: 'La paix n’est pas donnée.' },
            { si: { eveque: true }, moment: 'oraisons', signal: 'Agnus Dei dit.', action: 'Incliné, les mains jointes posées sur l’autel, il dit les trois oraisons avant la communion.', fiche: 'Trois oraisons, incliné', position: 'milieu-marchepied', texte: 'Domine Jesu Christe, qui dixisti… — Domine Jesu Christe, Fili Dei vivi… — Perceptio Corporis tui…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Première oraison (*Domine Jesu Christe, qui dixisti*) achevée.', action: 'Il baise l’autel, puis l’[[instrument-paix|instrument de paix]] que lui présente le chapelain (ou celui qui en tient la place), en disant *Pax tecum* ; on lui répond *Et cum spiritu tuo*. Il dit ensuite les deux autres oraisons.', fiche: 'Baiser de l’autel, puis de l’instrument de paix : **Pax tecum**', position: 'milieu-marchepied', texte: 'Pax tecum.', voix: 'basse', niveau: 'usage', note: 'Paix avec l’instrument à la messe chantée sans ministres sacrés et à l’évêque en habit de chœur.' }
          ]
        },

        'communion-pretre': {
          posture: 'Debout au milieu de l’autel, légèrement incliné pour communier.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'domine-non-sum', signal: 'Oraisons achevées.', action: 'Il fait la génuflexion et dit *Panem caelestem accipiam* ; il prend les deux moitiés de l’hostie dans la main gauche, la patène dessous ; légèrement incliné, il se frappe trois fois la poitrine en disant *Domine, non sum dignus* (les quatre premiers mots à voix légèrement élevée).', fiche: 'Génuflexion ; **Domine, non sum dignus**, trois fois', position: 'milieu-marchepied', texte: 'Panem caelestem accipiam… — Domine, non sum dignus…', voix: 'elevee', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'communion-hostie', signal: 'Troisième *Domine, non sum dignus* achevé.', action: 'Il se signe avec l’hostie au-dessus de la patène en disant la formule et communie ; il demeure un moment recueilli.', fiche: 'Signe de croix avec l’hostie ; communion', position: 'milieu-marchepied', texte: 'Corpus Domini nostri Jesu Christi custodiat animam meam…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { moment: 'communion-calice', signal: 'Après un moment de recueillement.', action: 'Il découvre le calice, fait la génuflexion, recueille avec la patène les parcelles du corporal et les fait tomber dans le calice ; il se signe avec le calice et communie au précieux Sang.', fiche: 'Génuflexion ; parcelles recueillies ; signe de croix avec le calice ; communion', position: 'milieu-marchepied', texte: 'Quid retribuam Domino… — Calicem salutaris accipiam… — Sanguis Domini nostri Jesu Christi…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },

        'communion-fideles': {
          posture: 'Debout ; au rail de communion pour la distribuer.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'ciboire', signal: 'Il a communié au précieux Sang et des fidèles se présentent.', action: 'Il pose le calice sur le corporal, du côté de l’Épître, et le couvre de la pale ; il ouvre le [[tabernacle]], fait la génuflexion, en tire le [[ciboire]], le pose sur le corporal, le découvre et fait la génuflexion.', fiche: 'Pale ; tabernacle ouvert, génuflexion ; ciboire découvert, génuflexion', position: 'milieu-marchepied', niveau: 'rubrique' },
            { moment: 'misereatur', signal: 'Les servants ont achevé le Confiteor.', action: 'Il se tourne d’un quart vers le côté de l’Épître (vers sa droite), pose la main gauche sur l’autel et, la main droite sous la poitrine, dit *Misereatur vestri* ; puis, sans se tourner davantage vers les fidèles, il trace de la main droite un signe de croix en disant *Indulgentiam*. Il se retourne vers l’autel et fait la génuflexion.', fiche: '**Misereatur vestri** ; **Indulgentiam**, signe de croix ; génuflexion', position: 'milieu-marchepied', texte: 'Misereatur vestri… — Indulgentiam, absolutionem et remissionem peccatorum vestrorum…', voix: 'haute', niveau: 'usage', note: 'Prières supprimées à cet endroit en 1960, mais maintenues par l’usage, notamment dans la plupart des paroisses de France.' },
            { moment: 'ecce-agnus', signal: 'Retourné vers l’autel, génuflexion faite.', action: 'Il prend une hostie et la tient au-dessus du ciboire ; tourné vers le peuple, au milieu de l’autel, il dit *Ecce Agnus Dei*, puis trois fois *Domine, non sum dignus*.', fiche: '**Ecce Agnus Dei** ; **Domine, non sum dignus**, trois fois', position: 'milieu-marchepied', texte: 'Ecce Agnus Dei… — Domine, non sum dignus…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'communion-servants', signal: 'Les servants qui communient sont à genoux sur le bord du marchepied.', action: 'Il leur donne d’abord la communion, en commençant par celui qui est à l’extrémité du côté de l’Épître (le thuriféraire) et en finissant par le cérémoniaire ; puis il descend au [[rail-communion|rail de communion]] et la distribue en commençant du côté de l’Épître ; pour chacun, il trace avec l’hostie un signe de croix au-dessus du ciboire en disant la formule.', fiche: 'Communion des servants, puis des fidèles, depuis l’Épître', position: 'milieu-marchepied', texte: 'Corpus Domini nostri Jesu Christi custodiat animam tuam in vitam aeternam. Amen.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Le chœur chante pendant ce temps l’antienne de communion (avec ses versets) ou un chant permis.', parcours: [{ moment: 'communion-fideles', position: 'rail-communion' }] },
            { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, moment: 'communion-servants', signal: 'Les servants qui communient sont à genoux sur le bord du marchepied.', action: 'Il leur donne d’abord la communion, en commençant par celui qui est à l’extrémité du côté de l’Épître (le thuriféraire) et en finissant par le premier acolyte ; puis il descend au [[rail-communion|rail de communion]] et la distribue en commençant du côté de l’Épître ; pour chacun, il trace avec l’hostie un signe de croix au-dessus du ciboire en disant la formule.', fiche: 'Communion des servants, puis des fidèles, depuis l’Épître', position: 'milieu-marchepied', texte: 'Corpus Domini nostri Jesu Christi custodiat animam tuam in vitam aeternam. Amen.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Le chœur chante pendant ce temps l’antienne de communion (avec ses versets) ou un chant permis.', parcours: [{ moment: 'communion-fideles', position: 'rail-communion' }] },
            { si: { roleAbsent: 'thuriferaire' }, moment: 'communion-servants', signal: 'Les servants qui communient sont à genoux sur le bord du marchepied.', action: 'Il leur donne d’abord la communion, en commençant par celui qui est à l’extrémité du côté de l’Épître ; puis il descend au [[rail-communion|rail de communion]] et la distribue en commençant du côté de l’Épître ; pour chacun, il trace avec l’hostie un signe de croix au-dessus du ciboire en disant la formule.', fiche: 'Communion des servants, puis des fidèles, depuis l’Épître', position: 'milieu-marchepied', texte: 'Corpus Domini nostri Jesu Christi custodiat animam tuam in vitam aeternam. Amen.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Le chœur chante pendant ce temps l’antienne de communion (avec ses versets) ou un chant permis.', parcours: [{ moment: 'communion-fideles', position: 'rail-communion' }] },
            { moment: 'fin', signal: 'Communion distribuée.', action: 'Il remonte à l’autel, pose le ciboire sur le corporal et fait la génuflexion ; puis il fait tomber dans le calice les parcelles du [[plateau-communion|plateau de communion]] qu’on lui présente, couvre le ciboire, le remet au tabernacle, fait la génuflexion et ferme le tabernacle.', fiche: 'Ciboire posé, génuflexion ; ciboire au tabernacle, génuflexion', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'ablutions': {
          posture: 'Debout au milieu de l’autel, puis au coin de l’Épître.',
          position: 'milieu-marchepied',
          actions: [
            { si: { rolePresent: 'acolyte-1' }, moment: 'purification', signal: 'Communion achevée.', action: 'Restant au milieu de l’autel, il tend le calice vers le premier acolyte, monté à sa droite, qui y verse un peu de vin ; il dit la prière et prend cette [[purification]].', fiche: 'Au milieu : vin, purification', position: 'milieu-marchepied', texte: 'Quod ore sumpsimus…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { roleAbsent: 'acolyte-1' }, moment: 'purification', signal: 'Communion achevée.', action: 'Restant au milieu de l’autel, il tend le calice vers le servant, monté à sa droite, qui y verse un peu de vin ; il dit la prière et prend cette [[purification]].', fiche: 'Au milieu : vin, purification', position: 'milieu-marchepied', texte: 'Quod ore sumpsimus…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'ablutions', signal: 'Purification prise.', action: 'Il va au coin de l’Épître et tient le pouce et l’index de chaque main au-dessus du calice ; on y verse le vin puis l’eau ; il dit la prière.', fiche: 'Coin de l’Épître : vin et eau sur les doigts', position: 'coin-epitre-marchepied', texte: 'Corpus tuum, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Ablutions versées.', action: 'Il revient au milieu, s’essuie les doigts avec le purificatoire, prend l’[[ablutions|ablution]], essuie la bouche et le calice, puis recouvre le calice : purificatoire, patène, pale, voile, et la bourse avec le corporal plié ; il le laisse au milieu de l’autel.', fiche: 'Au milieu : ablution ; calice essuyé et recouvert', position: 'milieu-marchepied', niveau: 'rubrique', note: 'Le voile et la bourse lui sont présentés par un servant venu à sa gauche.' }
          ]
        },

        'postcommunion': {
          posture: 'Debout au coin de l’Épître, puis au milieu de l’autel.',
          position: 'coin-epitre-marchepied',
          actions: [
            { moment: 'communion', signal: 'Calice recouvert et missel porté au coin de l’Épître.', action: 'Il va au coin de l’Épître et lit à voix basse l’antienne de communion, mains jointes.', fiche: false, position: 'coin-epitre-marchepied', texte: 'Communion du jour', voix: 'basse', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { moment: 'dominus-vobiscum', signal: 'Antienne lue (et chantée par le chœur).', action: 'Il revient au milieu, baise l’autel, se tourne et chante *Dominus vobiscum* ; revenu au missel, il chante *Oremus* et les postcommunions, mains étendues, comme les collectes.', fiche: 'Baiser de l’autel ; **Dominus vobiscum** ; postcommunions', position: 'coin-epitre-marchepied', texte: 'Dominus vobiscum. — Oremus. — Postcommunion du jour.', voix: 'chante', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Postcommunions chantées.', action: 'Il ferme le missel (sauf si le dernier évangile est propre) et revient au milieu de l’autel.', fiche: 'Missel fermé, sauf dernier évangile propre', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'renvoi-benediction': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'ite', signal: 'Revenu au milieu.', action: 'Il baise l’autel, se tourne vers le peuple, chante *Dominus vobiscum* puis, mains jointes, *Ite, missa est*, et se retourne vers l’autel.', fiche: 'Baiser de l’autel ; **Dominus vobiscum** ; **Ite, missa est**', position: 'milieu-marchepied', texte: 'Dominus vobiscum. — Ite, missa est.', voix: 'chante', livre: 'Missel, Ordinaire de la messe (tons de l’*Ite* en annexe)', niveau: 'rubrique', note: '*Benedicamus Domino* (tourné vers l’autel) seulement si une autre action liturgique suit immédiatement ; la bénédiction est alors omise.' },
            { moment: 'placeat', signal: 'Le chœur a répondu *Deo gratias*.', action: 'Incliné, les mains jointes posées sur l’autel, il dit la prière, puis baise l’autel.', fiche: '**Placeat**, incliné ; baiser de l’autel', position: 'milieu-marchepied', texte: 'Placeat tibi, sancta Trinitas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'benediction', signal: 'Autel baisé, après *Ite, missa est*.', action: 'Il lève les yeux, étend, élève et joint les mains et incline la tête vers la croix en disant *Benedicat vos omnipotens Deus* ; il se tourne vers le peuple par sa droite et le bénit d’un seul signe de croix, la main gauche sous la poitrine, puis achève le tour et va au coin de l’Évangile.', fiche: '**Benedicat vos**, inclination de tête à la croix ; bénédiction, tour complet', position: 'milieu-marchepied', texte: 'Benedicat vos omnipotens Deus, Pater, et Filius, et Spiritus Sanctus.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'La bénédiction se dit, elle ne se chante pas.' },
            { si: { eveque: true }, moment: 'benediction', signal: 'Autel baisé, après *Ite, missa est*.', action: 'Il dit *Benedicat vos omnipotens Deus* en inclinant la tête vers la croix ; il se tourne alors vers l’évêque et lui fait une inclination profonde pour lui demander la permission de bénir ; sur un signe de l’évêque, il bénit le peuple du côté où l’évêque n’est pas (ici, du côté de l’Épître), puis va au coin de l’Évangile.', fiche: '**Benedicat vos** ; inclination profonde à l’évêque ; bénédiction, sauf du côté de l’évêque', position: 'milieu-marchepied', texte: 'Benedicat vos omnipotens Deus, Pater, et Filius, et Spiritus Sanctus.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'usage' },
          ]
        },

        'dernier-evangile': {
          posture: 'Debout au coin de l’Évangile ; génuflexion à *Et Verbum caro factum est*.',
          position: 'coin-evangile-marchepied',
          actions: [
            { moment: 'initium', signal: 'Arrivé au coin de l’Évangile.', action: 'Il dit *Dominus vobiscum* ; en annonçant l’évangile, il trace un signe de croix sur le [[canons-autel|canon d’autel]] (ou sur l’autel) puis sur son front, sa bouche et sa poitrine ; il lit le prologue de saint Jean, mains jointes.', fiche: '**Dominus vobiscum** ; signe de croix sur le canon d’autel, puis front, bouche, poitrine', position: 'coin-evangile-marchepied', texte: 'Dominus vobiscum. — Initium sancti Evangelii secundum Joannem. — In principio erat Verbum…', voix: 'haute', livre: 'Canon d’autel du côté de l’Évangile (Jn 1, 1-14)', niveau: 'rubrique' },
            { moment: 'verbum-caro', signal: 'Il arrive à *Et Verbum caro factum est*.', action: 'Il fait la génuflexion, les mains posées sur l’autel, puis achève la lecture.', fiche: 'Génuflexion à **Et Verbum caro factum est**', position: 'coin-evangile-marchepied', niveau: 'rubrique' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'fin', signal: 'Les servants ont répondu *Deo gratias*.', action: 'Il revient au milieu, incline la tête vers la croix et descend au bas des marches, au milieu ; il laisse le calice voilé sur l’autel : le cérémoniaire le rapportera à la sacristie.', fiche: 'Inclination de tête à la croix ; descente, sans le calice', position: 'bas-milieu', niveau: 'usage' },
            { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, moment: 'fin', signal: 'Les servants ont répondu *Deo gratias*.', action: 'Il revient au milieu, incline la tête vers la croix et descend au bas des marches, au milieu ; il laisse le calice voilé sur l’autel : le thuriféraire le rapportera à la sacristie.', fiche: 'Inclination de tête à la croix ; descente, sans le calice', position: 'bas-milieu', niveau: 'usage' },
            { si: { roleAbsent: 'thuriferaire', rolePresent: 'acolyte-1' }, moment: 'fin', signal: 'Les servants ont répondu *Deo gratias*.', action: 'Il revient au milieu, incline la tête vers la croix et descend au bas des marches, au milieu ; il laisse le calice voilé sur l’autel : le premier acolyte le rapportera à la sacristie.', fiche: 'Inclination de tête à la croix ; descente, sans le calice', position: 'bas-milieu', niveau: 'usage' },
            { si: { roleAbsent: 'acolyte-1' }, moment: 'fin', signal: 'Les servants ont répondu *Deo gratias*.', action: 'Il revient au milieu, incline la tête vers la croix et descend au bas des marches, au milieu ; il laisse le calice voilé sur l’autel : le servant le rapportera à la sacristie.', fiche: 'Inclination de tête à la croix ; descente, sans le calice', position: 'bas-milieu', niveau: 'usage' }
          ]
        },

        'retour-sacristie': {
          posture: 'Debout ; tête couverte de la barrette en marchant.',
          position: 'sacristie',
          actions: [
            { si: { eveque: true }, moment: 'reverence', signal: 'Arrivé au bas des marches, les servants alignés.', action: 'Il se tourne vers l’évêque et lui fait une inclination profonde ; après la révérence à l’autel, le cortège part sans attendre, l’évêque restant à son siège.', fiche: 'Inclination profonde à l’évêque ; départ avant lui', position: 'bas-milieu', niveau: 'rubrique', note: 'La révérence à l’évêque précède la révérence à l’autel ; le cortège part avant l’évêque.' },
            { si: { eveque: false }, moment: 'reverence', signal: 'Arrivé au bas des marches, les servants alignés.', action: 'Il fait la révérence à l’autel avec les servants (génuflexion *in plano* si le Saint-Sacrement est présent, sinon inclination profonde), reçoit la barrette, se couvre et suit les servants.', fiche: 'Révérence ; barrette', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Arrivé au bas des marches, les servants alignés ; l’évêque est salué.', action: 'Il fait la révérence à l’autel avec les servants (génuflexion *in plano* si le Saint-Sacrement est présent, sinon inclination profonde), reçoit la barrette, se couvre et suit les servants.', fiche: 'Révérence ; barrette', position: 'bas-milieu', niveau: 'rubrique' },
            { moment: 'sacristie', signal: 'Arrivé à la sacristie.', action: 'Il incline la tête vers la croix avec les servants et se découvre.', fiche: 'Salut de la croix', position: 'sacristie', niveau: 'rubrique' },
            { moment: 'benediction', signal: 'Le premier des servants dit *Jube, domne, benedicere*.', action: 'Il les bénit d’un signe de croix en disant la formule.', fiche: 'Bénédiction des servants', position: 'sacristie', texte: 'Benedictio Dei omnipotentis, Patris et Filii et Spiritus Sancti, descendat super vos et maneat semper.', voix: 'haute', niveau: 'usage' },
            { moment: 'fin', signal: 'Bénédiction donnée.', action: 'Il quitte les ornements dans l’ordre inverse : chasuble, étole, manipule, cordon, aube, amict ; puis il fait son action de grâces.', fiche: 'Action de grâces', position: 'sacristie', livre: 'Missel, action de grâces après la messe', niveau: 'rubrique' }
          ]
        }
      }
    },

    /* =====================================================================
       SERVANT SEUL (messe chantée, forme simple, un seul servant)
       Il sert comme à la messe basse ; s'y ajoutent l'accompagnement du
       célébrant à la banquette et le fait que le chœur chante la plupart
       des réponses.
       ===================================================================== */
    'servant': {
      resume: 'À la messe chantée servie par un seul servant (forme simple, sans encens), il transporte le missel, présente les burettes et l’eau du lavabo, sonne la clochette et tient le plateau de communion. Il accompagne en outre le célébrant à la banquette. Le chœur chante la plupart des réponses ; le servant dit celles qui ne sont pas chantées.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Aucun en entrant. À la [[credence|crédence]] : [[burettes]], bassin du lavabo, [[manuterge]], [[clochette]], [[plateau-communion|plateau de communion]].',
      placeDebut: 'Sacristie, près de la porte, devant le célébrant.',
      attention: [
        'Il fait seul tout ce que font, aux messes plus solennelles, le cérémoniaire et les deux acolytes ; ces fonctions sont décrites dans le déroulé.',
        'Il ne répond pas ce que chante le chœur (*Et cum spiritu tuo*, *Amen*, *Gloria tibi, Domine*…) ; il dit les réponses des prières au bas de l’autel, le Kyrie en alternance avec le célébrant, *Suscipiat*, *Laus tibi, Christe* et les réponses du dernier évangile.',
        'Règle de place : il se tient toujours du côté opposé au missel. Génuflexion toujours *in plano* en passant devant le milieu.',
        'Quand le célébrant s’assied, il lui remet la barrette (en la présentant par une corne) ; quand le célébrant se lève, il la reprend.',
        'Burettes : baiser la burette avant de la présenter et quand on la reprend ; présenter de la main droite, reprendre le vin de la main gauche.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée du célébrant.', action: 'Il revêt la soutane et le surplis.', fiche: false, position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Habillé.', action: 'Il vérifie à la crédence les burettes, le bassin et le manuterge, la clochette et le plateau de communion ; il vérifie que le missel est marqué et posé, fermé, au coin de l’Épître.', fiche: 'Crédence ; missel marqué, fermé au coin de l’Épître', position: 'credence', niveau: 'usage' },
            { signal: 'Crédence prête.', action: 'Il allume les cierges de l’autel, d’abord du côté de l’Épître, puis du côté de l’Évangile, en faisant la génuflexion *in plano* au milieu en passant.', fiche: 'Cierges : côté Épître, puis côté Évangile', position: 'marche-inf-epitre', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, signal: 'Cierges allumés.', action: 'Il pose sur la marche inférieure, au milieu, côté Épître, le [[benitier|bénitier]] rempli d’eau bénite avec l’aspersoir, et dépose à la banquette la chasuble et le manipule du célébrant.', fiche: 'Bénitier sur la marche inférieure, côté Épître ; chasuble et manipule à la banquette', position: 'marche-inf-epitre', niveau: 'usage', note: 'Bénitier posé sur les marches avant la messe, faute de thuriféraire pour le porter.' },
            { signal: 'Le célébrant a fini de s’habiller.', action: 'Il se tient près de la porte et s’incline vers la croix de la sacristie en même temps que le célébrant.', fiche: false, position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout ; mains jointes en marchant.',
          position: 'bas-epitre',
          actions: [
            { si: { sans: ['aspersion'] }, moment: 'depart', signal: 'Le célébrant a salué la croix de la sacristie.', action: 'Il marche devant lui jusqu’à l’autel, mains jointes.', fiche: 'Ouvrir la marche, mains jointes', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la droite du célébrant, reçoit la barrette (en baisant la barrette puis la main du célébrant là où c’est l’usage) et fait la génuflexion *in plano* pendant que le célébrant fait la révérence.', fiche: 'Barrette reçue, à droite ; génuflexion *in plano*', position: 'bas-epitre', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, moment: 'depart', signal: 'Le célébrant a salué la croix de la sacristie.', action: 'Il marche devant lui, mains jointes ; au bas des marches, il se place à sa droite, reçoit la barrette, fait la génuflexion *in plano* avec lui et va la poser sur la banquette ; puis il revient prendre le bénitier posé sur la marche et s’agenouille à la droite du célébrant pour l’aspersion.', fiche: 'Barrette reçue, génuflexion *in plano* ; barrette à la banquette ; bénitier, à genoux à sa droite', position: 'bas-epitre', niveau: 'usage' },
            { si: { sans: ['aspersion'] }, moment: 'reverence', signal: 'Révérence faite.', action: 'Il porte la barrette à la [[banquette]], revient au milieu (génuflexion *in plano*) et s’agenouille *in plano* à gauche du célébrant.', fiche: 'Barrette à la banquette ; génuflexion au milieu ; à genoux à sa gauche', position: 'bas-evangile', niveau: 'usage' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Génuflexion faite au bas des marches.', action: 'Il salue l’évêque d’une inclination de tête.', fiche: 'Inclination de tête à l’évêque', position: 'bas-epitre', niveau: 'usage' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux *in plano*, à gauche du célébrant et un peu en arrière, mains jointes.',
          position: 'bas-evangile',
          actions: [
            { moment: 'debut', signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'Il se signe avec lui, puis répond à l’antienne et au psaume ; il incline la tête au *Gloria Patri*.', fiche: 'Signe de croix ; inclination de tête au *Gloria Patri*', position: 'bas-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant dit *Adjutorium nostrum*.', action: 'Il se signe et répond *Qui fecit caelum et terram*.', fiche: 'Signe de croix ; **Qui fecit caelum et terram**', position: 'bas-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant achève son Confiteor.', action: 'Un peu incliné et tourné vers le célébrant, il dit *Misereatur tui*.', fiche: '**Misereatur tui**, tourné vers lui', position: 'bas-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant a répondu *Amen* et s’est redressé.', action: 'Profondément incliné, il dit le Confiteor ; il se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater* ; il se frappe trois fois la poitrine ; il reste incliné pendant le *Misereatur vestri* et répond *Amen*.', fiche: '**Confiteor**, profondément incliné jusqu’à la fin du *Misereatur* ; vers lui à **tibi, pater** et **te, pater** ; **Amen**', position: 'bas-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant dit *Indulgentiam*.', action: 'Il se redresse, se signe et répond *Amen* ; il s’incline médiocrement pendant les versets et y répond.', fiche: 'Se redresser, signe de croix, **Amen** ; versets, médiocrement incliné', position: 'bas-evangile', niveau: 'rubrique' },
            { moment: 'montee', signal: 'Le célébrant dit *Oremus* et monte à l’autel.', action: 'Il soulève légèrement le bas de l’aube du célébrant à la première marche, puis va se tenir debout au bas des marches, côté Épître, tourné vers le célébrant.', fiche: 'Aube soulevée ; debout au bas des marches, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout au bas des marches, côté Épître ; debout près de la banquette si le célébrant s’assied.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'introit', signal: 'Le célébrant commence l’introït et se signe.', action: 'Il se signe avec lui ; il incline la tête au *Gloria Patri*.', fiche: 'Signe de croix ; inclination de tête au *Gloria Patri*', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'kyrie', signal: 'Le célébrant, au coin de l’Épître, dit *Kyrie, eleison*.', action: 'Il répond en alternant : *Kyrie, eleison* ; *Christe, eleison* ; *Christe, eleison* ; *Kyrie, eleison*.', fiche: '**Kyrie, eleison**, en alternance', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Le célébrant descend vers la banquette.', action: 'Il le précède à la banquette, lui présente la barrette quand il est assis, puis se tient debout près de la banquette, mains jointes (ou s’assied à sa place là où c’est l’usage).', fiche: 'Le précéder ; barrette présentée ; debout près de lui', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'retour', signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il reprend la barrette, la pose sur la banquette et accompagne le célébrant au bas des marches, à sa droite ; il fait la génuflexion *in plano* avec lui, puis revient se tenir au bas des marches, côté Épître.', fiche: 'Barrette reprise ; retour, génuflexion ; debout côté Épître', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'gloria': {
          posture: 'Debout au bas des marches, côté Épître ; puis près de la banquette pendant que le célébrant est assis.',
          position: 'pres-banquette',
          actions: [
            { moment: 'assis', signal: 'Le célébrant achève le Gloria à voix basse et se dirige vers la banquette.', action: 'Il va à la banquette, lui présente la barrette quand il est assis, puis se tient près de lui.', fiche: 'Barrette présentée ; debout près de lui', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'inclinations', signal: 'Le chœur chante *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram*.', action: 'Il incline la tête en même temps que le célébrant.', fiche: 'Inclination de tête', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'retour', signal: 'Le chœur commence *Cum Sancto Spiritu*.', action: 'Il se signe ; il avertit au besoin le célébrant d’une inclination, reprend la barrette et l’accompagne au bas des marches (génuflexion *in plano* avec lui), puis s’agenouille sur la marche inférieure, côté Évangile.', fiche: 'Signe de croix ; barrette reprise ; retour, génuflexion ; à genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'collecte': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { moment: 'oraisons', signal: 'Le célébrant chante les oraisons.', action: 'Il incline la tête à *Oremus* et au nom de Jésus ; les réponses sont chantées par le chœur.', fiche: 'Inclination de tête à *Oremus*', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'epitre': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { moment: 'fin-epitre', signal: 'Fin de l’épître chantée.', action: 'Il répond *Deo gratias* à voix intelligible.', fiche: '**Deo gratias**, parlé', position: 'marche-inf-evangile', niveau: 'usage' },
            { moment: 'graduel', signal: 'Le célébrant lit le graduel.', action: 'Il se lève, va au milieu, fait la génuflexion *in plano*, puis se tient debout au bas des marches du côté de l’Épître, prêt à prendre le missel.', fiche: 'Génuflexion au milieu ; debout au bas des marches, côté Épître', position: 'bas-cote-epitre', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: 'Debout.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'munda-cor', signal: 'Le célébrant quitte le coin de l’Épître pour aller au milieu (*Munda cor meum*).', action: 'Il monte au coin de l’Épître, prend le missel avec son pupitre, descend, fait la génuflexion au milieu, *in plano*, monte au coin de l’Évangile et pose le missel de biais, tourné vers le milieu de l’autel.', fiche: 'Missel au coin de l’Évangile (génuflexion au milieu)', position: 'coin-evangile-marches', niveau: 'rubrique' },
            { moment: 'annonce', signal: 'Missel posé.', action: 'Il descend, passe au côté de l’Épître en faisant la génuflexion au milieu, *in plano*, et s’y tient debout au bas des marches, tourné vers le célébrant ; il fait les trois petits signes de croix à l’annonce de l’évangile et incline la tête au nom de Jésus.', fiche: 'Génuflexion au milieu ; debout au bas des marches, côté Épître ; trois petits signes de croix à l’annonce', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'encensement-celebrant', signal: 'Fin de l’évangile chanté.', action: 'Il répond *Laus tibi, Christe*.', fiche: '**Laus tibi, Christe**', position: 'bas-cote-epitre', niveau: 'usage', note: 'Réponse dite par le servant, non chantée par le chœur.' }
          ]
        },
        'credo': {
          posture: 'Debout près de la banquette pendant que le célébrant est assis ; à genoux sur la marche inférieure, côté Épître, ensuite.',
          position: 'pres-banquette',
          actions: [
            { moment: 'assis', signal: 'Le célébrant achève le Credo à voix basse (génuflexion de *Et incarnatus est* à *homo factus est*).', action: 'Il fait la génuflexion avec lui de *Et incarnatus est* à *homo factus est*, puis va à la banquette et lui présente la barrette quand il est assis.', fiche: 'Génuflexion avec lui ; le précéder ; barrette présentée', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'incarnatus', signal: 'Le chœur chante *Et incarnatus est… et homo factus est*.', action: 'Il s’agenouille sur place pendant ces paroles, ou s’incline profondément s’il est assis.', fiche: 'À genoux, ou inclination profonde si l’on est assis', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'retour', signal: 'Le chœur commence *Et vitam venturi saeculi*.', action: 'Il reprend la barrette, accompagne le célébrant au bas des marches (génuflexion *in plano*) et s’agenouille sur la marche inférieure, côté Épître.', fiche: 'Barrette reprise ; retour, génuflexion ; à genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'À genoux, puis debout au coin de l’Épître.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'debut', signal: 'Le célébrant chante *Oremus* et lit l’antienne d’offertoire.', action: 'Il se lève et monte au coin de l’Épître.', fiche: 'Debout, au coin de l’Épître', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'suscipe', signal: 'Le célébrant découvre le calice et lui tend le voile.', action: 'Il reçoit le [[voile-calice|voile du calice]], le plie en trois et le pose sur l’autel, du côté de l’Épître, hors du corporal.', fiche: 'Voile plié, posé sur l’autel, côté Épître', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'suscipe', signal: 'Voile posé.', action: 'Il prend à la crédence la burette de vin de la main droite et celle d’eau de la main gauche, et monte se tenir au coin de l’Épître, face au célébrant.', fiche: 'Vin à droite, eau à gauche', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { moment: 'burettes', signal: 'Le célébrant arrive au coin de l’Épître avec le calice.', action: 'Il baise la burette de vin et la présente de la main droite ; il passe aussitôt la burette d’eau dans la main droite.', fiche: 'Vin de la main droite, avec baiser', position: 'coin-epitre-marches', niveau: 'usage', note: 'Présenter le vin puis l’eau : rubrique. Baiser des burettes et main droite : usage courant.' },
            { moment: 'burettes', signal: 'Le célébrant lui rend la burette de vin.', action: 'Il la reprend de la main gauche et la baise ; puis il baise la burette d’eau et la présente de la main droite ; il incline la tête quand le célébrant bénit l’eau.', fiche: 'Vin repris ; eau de la main droite, avec baiser ; inclination de tête à la bénédiction', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'calice', signal: 'Le célébrant lui rend la burette d’eau.', action: 'Il la reprend et la baise, pose la burette de vin à la crédence, garde celle d’eau et prend le bassin et le manuterge.', fiche: 'Burettes rapportées ; eau, bassin, manuterge', position: 'credence', niveau: 'usage' }
          ]
        },
        'lavabo': {
          posture: 'Debout au coin de l’Épître, puis à genoux sur la marche inférieure, côté Épître.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'lavabo', signal: 'Le célébrant revient au coin de l’Épître après *Veni, sanctificator*.', action: 'Tenant le bassin de la main gauche, la burette d’eau de la main droite et le manuterge sur l’avant-bras gauche, il verse l’eau sur les doigts du célébrant, puis lui présente le manuterge.', fiche: 'Eau sur les doigts, puis manuterge', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { moment: 'retour-milieu', signal: 'Le célébrant rend le manuterge.', action: 'Il incline la tête vers lui, rapporte le tout à la crédence et s’agenouille sur la marche inférieure, côté Épître.', fiche: 'Inclination de tête ; à genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' },
            { moment: 'suscipiat', signal: 'Le célébrant a dit *Orate, fratres* et s’est retourné vers l’autel.', action: 'Il répond *Suscipiat Dominus sacrificium…*', fiche: '**Suscipiat Dominus sacrificium…**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'preface-sanctus': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'sanctus', signal: 'Le célébrant dit le Sanctus, médiocrement incliné.', action: 'Il agite la [[clochette]], le plus souvent trois fois.', fiche: 'Trois coups de clochette', position: 'marche-inf-epitre', niveau: 'rubrique', note: 'Sonnerie au Sanctus : rubrique. Nombre de coups : usage.' }
          ]
        },
        'canon-avant': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'hanc-igitur', signal: 'Le célébrant étend les mains au-dessus du calice (*Hanc igitur*).', action: 'Là où c’est l’usage, il donne un coup de clochette.', fiche: 'Un coup de clochette, si c’est l’usage', position: 'marche-inf-epitre', niveau: 'usage' },
            { moment: 'quam-oblationem', signal: 'Le célébrant trace des signes de croix sur les oblats (*Quam oblationem*).', action: 'Il prend la clochette, monte et s’agenouille sur le bord du [[marchepied]], à droite du célébrant et un peu en arrière.', fiche: 'Clochette ; à genoux sur le bord du marchepied, à sa droite', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },
        'consecration': {
          posture: 'À genoux sur le bord du marchepied, à droite du célébrant et un peu en arrière.',
          position: 'marchepied-droite',
          actions: [
            { signal: 'Le célébrant fait la génuflexion après la consécration de l’hostie.', action: 'Il donne un coup de clochette.', fiche: 'Un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'elevation-hostie', signal: 'Le célébrant élève l’hostie.', action: 'De la main gauche, il soulève légèrement le bas de la chasuble ; de la main droite, il donne un coup de clochette.', fiche: 'Chasuble soulevée ; un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Le célébrant repose l’hostie et fait la génuflexion.', action: 'Il lâche la chasuble et donne un coup de clochette.', fiche: 'Un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'elevation-calice', signal: 'Génuflexion, élévation et génuflexion pour le calice.', action: 'Il fait de même : un coup de clochette à chaque fois, la chasuble soulevée pendant l’élévation.', fiche: 'De même : clochette, chasuble soulevée', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Le célébrant poursuit le Canon (*Unde et memores*).', action: 'Il redescend, remet la clochette à sa place et s’agenouille sur la marche inférieure, côté Épître.', fiche: 'À genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'canon-fin': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant chante *Per omnia saecula saeculorum*.', action: 'Il reste à genoux ; le chœur chante *Amen*.', fiche: false, position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'pater-agnus': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'agnus', signal: 'Le célébrant dit l’Agnus Dei.', action: 'Il se frappe la poitrine trois fois avec lui.', fiche: 'Se frapper la poitrine, trois fois', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'domine-non-sum', signal: 'Le célébrant dit *Domine, non sum dignus* en se frappant la poitrine.', action: 'Il sonne la clochette une fois à chacun des trois.', fiche: 'Un coup de clochette, trois fois', position: 'marche-inf-epitre', niveau: 'usage' },
            { signal: 'Le célébrant communie à l’hostie, et des fidèles vont communier.', action: 'Il va à la crédence, y pose la clochette, prend le [[plateau-communion|plateau de communion]] et revient s’agenouiller à sa place.', fiche: 'Plateau, s’il y a des communiants ; à genoux', position: 'credence', niveau: 'usage' },
            { moment: 'communion-calice', signal: 'Le célébrant communie au précieux Sang, et des fidèles vont communier.', action: 'Profondément incliné, il dit le Confiteor (avec *tibi, pater* et *te, pater*), en se frappant trois fois la poitrine.', fiche: '**Confiteor**, profondément incliné', position: 'marche-inf-epitre', niveau: 'usage', note: 'Supprimé à cet endroit en 1960, mais maintenu par l’usage, notamment dans la plupart des paroisses de France.' },
            { moment: 'communion-calice', signal: 'Le célébrant communie au précieux Sang, et personne ne va communier.', action: 'Il va à la crédence prendre les burettes pour la purification.', fiche: 'Burettes à la crédence', position: 'credence', niveau: 'rubrique', horsPlan: true }
          ]
        },
        'communion-fideles': {
          posture: 'À genoux ; à genoux sur le bord du marchepied pour communier ; debout au rail de communion.',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'misereatur', signal: '*Misereatur vestri*, puis *Indulgentiam*.', action: 'Il répond *Amen* deux fois, en se signant à *Indulgentiam*.', fiche: '**Amen** ; signe de croix, **Amen**', position: 'marche-inf-epitre', niveau: 'usage' },
            { moment: 'montee', signal: 'Il a répondu *Amen* à *Indulgentiam*.', action: 'Le plateau en main, il va au milieu (génuflexion *in plano*), monte et s’agenouille sur le bord du marchepied.', fiche: 'Plateau ; génuflexion au milieu ; à genoux sur le bord du marchepied', position: 'marchepied-droite', niveau: 'usage' },
            { moment: 'ecce-agnus', signal: '*Ecce Agnus Dei* ; *Domine, non sum dignus*.', action: 'Il dit trois fois à voix basse *Domine, non sum dignus…* en se frappant la poitrine ; s’il communie, il tient le plateau bien droit sous son menton.', fiche: 'Plateau sous le menton', position: 'marchepied-droite', niveau: 'usage' },
            { moment: 'communion-fideles', signal: 'Le célébrant descend vers le rail de communion.', action: 'Il l’accompagne à sa droite et tient le plateau sous le menton de chaque communiant.', fiche: 'À sa droite, plateau sous le menton des communiants', position: 'rail-communion', niveau: 'usage' },
            { signal: 'Le célébrant remonte à l’autel.', action: 'Il le suit, fait la génuflexion *in plano*, monte et lui présente le plateau, qu’il lui laisse : le célébrant le purifiera au-dessus du calice ; puis il va prendre les burettes à la crédence.', fiche: 'Génuflexion ; plateau laissé à l’autel ; burettes', position: 'credence', niveau: 'usage' }
          ]
        },
        'ablutions': {
          posture: 'Debout, au milieu de l’autel à droite du célébrant, puis au coin de l’Épître ; enfin à sa gauche pour le voile et la bourse.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'purification', signal: 'Le célébrant a communié (et remis le ciboire au tabernacle).', action: 'La burette de vin dans la main droite, celle d’eau dans la gauche, il monte et se tient debout à la droite du célébrant, au milieu de l’autel.', fiche: 'À sa droite, au milieu : vin à droite, eau à gauche', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'purification', signal: 'Le célébrant lui tend le calice.', action: 'Il y verse un peu de vin pour la [[purification]].', fiche: 'Un peu de vin', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'ablutions', signal: 'Le célébrant va au coin de l’Épître et tient ses doigts au-dessus du calice.', action: 'Il s’y rend et verse un peu de vin, puis davantage d’eau ; il s’arrête quand le célébrant relève les doigts.', fiche: 'Sur les doigts : un peu de vin, puis l’eau', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Ablutions versées.', action: 'Il incline la tête vers le célébrant et rapporte les burettes à la crédence.', fiche: 'Inclination de tête ; burettes à la crédence', position: 'credence', niveau: 'usage' },
            { signal: 'Burettes posées.', action: 'Il va au coin de l’Évangile (génuflexion au milieu, *in plano*), prend le missel avec son pupitre, le porte au coin de l’Épître (génuflexion au milieu, *in plano*) et l’y pose droit, ouvert à l’antienne de communion.', fiche: 'Missel au coin de l’Épître (génuflexion au milieu), ouvert à la communion', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { moment: 'ablutions', signal: 'Missel posé au coin de l’Épître.', action: 'Il prend le voile plié, descend, fait la génuflexion au milieu, *in plano*, monte à la gauche du célébrant et pose le voile sur l’autel ; il ouvre la [[bourse]] pour le corporal, puis donne le voile et la bourse au célébrant.', fiche: 'Voile, à sa gauche (génuflexion au milieu) ; bourse ouverte, puis voile, puis bourse', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'fin', signal: 'Bourse posée sur le calice.', action: 'Il descend et s’agenouille sur la marche inférieure, côté Évangile.', fiche: 'À genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'postcommunion': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant chante les postcommunions.', action: 'Il incline la tête à *Oremus* ; les réponses sont chantées par le chœur.', fiche: false, position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'renvoi-benediction': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { moment: 'benediction', signal: 'Le célébrant se tourne et bénit le peuple.', action: 'Il se signe et répond *Amen*.', fiche: 'Signe de croix ; **Amen**', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'initium', signal: 'Le célébrant, au coin de l’Évangile, dit *Dominus vobiscum*.', action: 'Il se lève, se tient debout sur la marche supérieure, côté Évangile, et répond *Et cum spiritu tuo* puis *Gloria tibi, Domine*, en faisant les trois petits signes de croix.', fiche: 'Debout côté Évangile : **Et cum spiritu tuo** ; trois petits signes de croix, **Gloria tibi, Domine**', position: 'coin-evangile-marches', niveau: 'rubrique' },
            { signal: 'Le célébrant commence la lecture.', action: 'Il descend, passe au côté de l’Épître (génuflexion au milieu, *in plano*) et s’y tient debout au bas des marches.', fiche: 'Génuflexion au milieu ; debout côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'verbum-caro', signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il fait la génuflexion en même temps.', fiche: 'Génuflexion', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il répond *Deo gratias*, va prendre la barrette à la banquette et se place au bas des marches, à droite du célébrant.', fiche: '**Deo gratias** ; barrette ; au bas des marches, à sa droite', position: 'bas-epitre', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-epitre',
          actions: [
            { si: { eveque: true }, moment: 'reverence', signal: 'Le célébrant, au bas des marches, salue l’évêque.', action: 'Il reste à sa place pendant ce salut, puis part avec le cortège, avant l’évêque.', fiche: 'Rester en place ; sortir avant l’évêque', position: 'bas-epitre', niveau: 'usage' },
            { moment: 'reverence', signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* en même temps, lui présente la barrette et le précède à la sacristie.', fiche: 'Génuflexion *in plano* ; barrette présentée ; ouvrir la marche', position: 'bas-epitre', niveau: 'rubrique' },
            { moment: 'sacristie', signal: 'Arrivés à la sacristie.', action: 'Il s’incline vers la croix avec le célébrant et dit *Jube, domne, benedicere* ; il se signe à la bénédiction et répond *Amen*.', fiche: 'Salut de la croix ; **Jube, domne, benedicere** ; signe de croix, **Amen**', position: 'sacristie', niveau: 'usage' },
            { moment: 'fin', signal: 'Bénédiction reçue.', action: 'Il retourne à l’autel (génuflexion *in plano*) et rapporte le calice à la sacristie, le calice tenu de la main gauche par le nœud, avec des gants blancs ou, à défaut, un linge (manuterge ou autre), la main droite posée sur la bourse, croix vers l’avant ; puis il éteint les cierges (d’abord du côté de l’Évangile, puis du côté de l’Épître) et quitte le surplis.', fiche: 'Calice rapporté ; cierges éteints : côté Évangile, puis côté Épître', position: 'sacristie', niveau: 'usage', note: 'Le servant le plus digne rapporte les vases sacrés (et les reliques s’il y a lieu).' }
          ]
        }
      }
    },

    /* =====================================================================
       PREMIER ACOLYTE (messe chantée, 2 servants ou plus)
       Sans cérémoniaire (2 et 3 servants), il en reprend les fonctions
       pratiques : barrette, banquette, missel, clochette, plateau.
       Avec cérémoniaire (V35, réponse de l'utilisateur) : sa place est près
       de la banquette ; pendant le Canon, il s'agenouille sur la marche
       inférieure, côté Épître, comme le servant de messe basse.
       ===================================================================== */
    'acolyte-1': {
      resume: [{ si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'Le premier acolyte se tient du côté de l’Épître : sa place est près de la banquette du célébrant. Il présente la burette de vin, le manuterge au lavabo, verse le vin aux purifications et sonne la clochette. Il porte son chandelier à l’entrée, à l’évangile et à la sortie.' }, { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'Le premier acolyte se tient du côté de l’Épître : sa place est près de la banquette du célébrant. Il présente la burette de vin, le manuterge au lavabo, verse le vin aux purifications et sonne la clochette. Il porte la croix de procession à l’entrée et à la sortie.' }, { si: { roleAbsent: 'ceremoniaire' }, texte: 'Le premier acolyte se tient du côté de l’Épître : sa place est près de la banquette du célébrant. Il présente la burette de vin, le manuterge au lavabo, verse le vin aux purifications et sonne la clochette. Il reçoit aussi la barrette, accompagne le célébrant à la banquette, transporte le missel et tient le plateau de communion.' }],
      vetements: 'Soutane et [[surplis]].',
      objets: [{ si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'Son [[chandeliers-acolytes|chandelier d’acolyte]] (entrée, évangile, sortie). À la [[credence|crédence]] : burette de vin, manuterge, clochette, plateau de communion.' }, { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'La [[croix-procession|croix de procession]]. À la [[credence|crédence]] : burette de vin, manuterge, clochette, plateau de communion.' }, { si: { roleAbsent: 'ceremoniaire' }, texte: 'À la [[credence|crédence]] : burette de vin, manuterge, clochette, plateau de communion.' }],
      placeDebut: 'Sacristie, à droite du second acolyte.',
      attention: [
        { si: { rolePresent: 'ceremoniaire' }, texte: 'Sa place est près de la banquette, du côté de l’autel. Il ne la quitte que pour le chandelier à l’entrée et à l’évangile, les burettes, le lavabo et, de la fin de la préface jusqu’à sa communion, pour s’agenouiller sur la marche inférieure, côté Épître, face au canon d’autel.' },
        { si: { roleAbsent: 'ceremoniaire' }, texte: 'Sa place est près de la banquette, du côté de l’autel.' },
        'Règle générale : après la communion, on se relève une fois le tabernacle refermé.',
        'Les acolytes répondent ensemble, d’une seule voix, ce que le chœur ne chante pas (prières au bas de l’autel, Kyrie alterné, *Suscipiat*, *Laus tibi, Christe*, dernier évangile).',
        'Génuflexion toujours *in plano*, ensemble quand les deux acolytes passent ou arrivent au milieu.',
        'Burettes : baiser la burette avant de la présenter et quand on la reprend ; toujours de la main droite. Le vin au premier acolyte, l’eau au second.',
        { si: { roleAbsent: 'ceremoniaire' }, texte: 'C’est lui qui transporte le missel, accompagne le célébrant à la banquette et tient le plateau de communion au rail.' },
        { si: { aucunDesRoles: ['ceremoniaire', 'thuriferaire'] }, texte: 'Servant le plus digne, c’est aussi lui qui rapporte le calice à la sacristie après la messe.' },
        { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'C’est lui qui porte la croix de procession à l’entrée et à la sortie.' },
        { si: { rolePresent: 'ceremoniaire' }, texte: 'Après les ablutions, c’est lui qui transporte le missel du coin de l’Évangile au coin de l’Épître.' },
        { si: { rolePresent: 'thuriferaire', roleAbsent: 'naviculaire' }, texte: 'À *Hanc igitur*, faute de naviculaire, c’est lui qui met l’encens dans l’encensoir, sans bénédiction, pour l’élévation.' },
        { si: { eveque: false, servantsMax: 5 }, texte: 'Pas de flambeaux à la consécration.' },
        { si: { eveque: true, servantsMax: 6 }, texte: 'Pas de flambeaux à la consécration.' },
        'S’il y a de l’encens, il ôte le missel posé du côté de l’Épître pendant que le célébrant encense ce côté de l’autel, puis le replace.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée du célébrant.', action: 'Il revêt la soutane et le surplis.', fiche: false, position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Habillé.', action: 'Avec le second acolyte, il allume les cierges de l’autel (d’abord du côté de l’Épître, génuflexion *in plano* au milieu en passant) et vérifie la crédence.', fiche: 'Cierges, avec le second acolyte ; crédence', position: 'credence', niveau: 'usage' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Cierges de l’autel allumés.', action: 'Il allume son chandelier d’acolyte.', fiche: 'Chandelier allumé', position: 'sacristie', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Cierges de l’autel allumés.', action: 'Il prend la croix de procession.', fiche: 'Croix de procession en main', position: 'sacristie', niveau: 'usage' },
            { si: { avec: ['aspersion'], roleAbsent: 'thuriferaire' }, signal: 'Cierges de l’autel allumés.', action: 'Il pose sur la marche inférieure, au milieu, côté Épître, le [[benitier|bénitier]] rempli d’eau bénite avec l’aspersoir.', fiche: 'Bénitier et aspersoir sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage', note: 'Bénitier posé sur les marches, faute de thuriféraire pour le porter.' },
            { signal: 'Le célébrant a fini de s’habiller.', action: 'Il se place à droite du second acolyte et s’incline vers la croix de la sacristie avec tous, au signal.', fiche: false, position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout ; mains jointes en marchant, ou tenant le chandelier.',
          position: 'bas-cote-epitre',
          actions: [
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'], rolePresent: 'crucifere' }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il marche à droite du crucifère, le chandelier tenu de la main droite par le nœud et de la gauche par le pied.', fiche: 'À droite du crucifère, chandelier en main', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { rolePresent: 'porte-flambeau-1', aucunDesRoles: ['naviculaire', 'crucifere'] }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il marche à droite du second acolyte, le chandelier tenu de la main droite par le nœud et de la gauche par le pied.', fiche: 'À droite du second acolyte, chandelier en main', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { rolePresent: 'naviculaire', roleAbsent: 'crucifere' }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il marche à droite du naviculaire, qui porte la croix, le chandelier tenu de la main droite par le nœud et de la gauche par le pied.', fiche: 'À droite du naviculaire, chandelier en main', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il porte la croix de procession, le crucifix tourné vers l’avant ; le second acolyte le suit.', fiche: 'Croix de procession, devant le second acolyte', position: 'bas-milieu', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Sans faire de révérence, il va placer la croix dans son support, près de la crédence.', fiche: 'Croix dans son support, sans révérence', position: 'bas-milieu', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il s’arrête du côté de l’Épître, fait la génuflexion *in plano* avec le célébrant, puis pose son chandelier sur la crédence.', fiche: 'Côté Épître : génuflexion *in plano* ; chandelier à la crédence', position: 'bas-cote-epitre', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { rolePresent: 'ceremoniaire', unDesRoles: ['naviculaire', 'porte-flambeau-1'], sans: ['aspersion'] }, moment: 'places', signal: 'Chandelier posé.', action: 'Il va à sa place, près de la banquette, du côté de l’autel, et s’y agenouille pour les prières au bas de l’autel.', fiche: 'À genoux à sa place, près de la banquette', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', unDesRoles: ['naviculaire', 'porte-flambeau-1'], avec: ['aspersion'] }, moment: 'places', signal: 'Chandelier posé.', action: 'Il va à sa place, près de la banquette, du côté de l’autel, et s’y agenouille pendant l’aspersion, puis pour les prières au bas de l’autel.', fiche: 'À genoux à sa place, près de la banquette', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'], sans: ['aspersion'] }, moment: 'places', signal: 'Croix placée.', action: 'Il va à sa place, près de la banquette, du côté de l’autel, et s’y agenouille pour les prières au bas de l’autel.', fiche: 'À genoux à sa place, près de la banquette', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'], avec: ['aspersion'] }, moment: 'places', signal: 'Croix placée.', action: 'Il va à sa place, près de la banquette, du côté de l’autel, et s’y agenouille pendant l’aspersion, puis pour les prières au bas de l’autel.', fiche: 'À genoux à sa place, près de la banquette', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire', rolePresent: 'thuriferaire' }, moment: 'depart', signal: 'La procession se met en marche.', action: 'Il marche à droite du second acolyte, mains jointes, devant le célébrant.', fiche: 'À droite du second acolyte, mains jointes', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'thuriferaire' }, moment: 'depart', signal: 'La procession se met en marche.', action: 'Il marche à droite du second acolyte, mains jointes, devant le célébrant.', fiche: 'À droite du second acolyte, mains jointes', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire', sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la droite du célébrant, reçoit la barrette (baisers d’usage là où on les fait) et fait la génuflexion *in plano* avec lui ; il porte la barrette à la banquette et revient s’agenouiller *in plano* à droite du célébrant.', fiche: 'À sa droite : barrette reçue, génuflexion *in plano* ; barrette à la banquette ; à genoux à sa droite', position: 'bas-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire', avec: ['aspersion'], aucunDesRoles: ['thuriferaire'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la droite du célébrant, reçoit la barrette (baisers d’usage là où on les fait) et fait la génuflexion *in plano* avec lui ; il porte la barrette à la banquette et revient s’agenouiller *in plano* à droite du célébrant ; il prend en revenant le bénitier posé sur la marche inférieure.', fiche: 'À sa droite : barrette reçue, génuflexion *in plano* ; barrette à la banquette ; bénitier ; à genoux à sa droite', position: 'bas-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire', avec: ['aspersion'], unDesRoles: ['thuriferaire'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la droite du célébrant, reçoit la barrette (baisers d’usage là où on les fait) et fait la génuflexion *in plano* avec lui ; il porte la barrette à la banquette et revient s’agenouiller *in plano* à la gauche du célébrant, le thuriféraire gardant le bénitier.', fiche: 'À sa droite : barrette reçue, génuflexion *in plano* ; barrette à la banquette ; à genoux à sa gauche', position: 'bas-epitre', niveau: 'usage' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Génuflexion faite au bas des marches.', action: 'Il salue l’évêque d’une inclination de tête.', fiche: 'Inclination de tête à l’évêque', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'prieres-bas': {
          posture: [{ si: { roleAbsent: 'ceremoniaire' }, texte: 'À genoux *in plano* à droite du célébrant.' }, { si: { rolePresent: 'ceremoniaire' }, texte: 'À genoux à sa place, près de la banquette.' }],
          position: [{ si: { roleAbsent: 'ceremoniaire' }, texte: 'bas-epitre' }, { si: { rolePresent: 'ceremoniaire' }, texte: 'banquette-acolyte-1' }],
          actions: [
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'debut', signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'Il se signe avec lui et répond avec le second acolyte à l’antienne, au psaume et aux versets ; il dit le Confiteor profondément incliné, en se frappant trois fois la poitrine ; il se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.', fiche: 'Réponses ; **Confiteor** incliné, vers lui à **tibi, pater** et **te, pater**', position: 'bas-epitre', niveau: 'rubrique' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'debut', signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'À genoux à sa place, il se signe avec lui et répond avec les autres servants ; il dit le Confiteor profondément incliné, en se frappant trois fois la poitrine ; il se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.', fiche: 'Réponses ; **Confiteor** incliné, vers lui à **tibi, pater** et **te, pater**', position: 'banquette-acolyte-1', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'montee', signal: 'Le célébrant monte à l’autel.', action: 'Il se lève, va à sa place près de la banquette et se tient debout, tourné vers l’autel.', fiche: 'Debout à sa place, près de la banquette', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'montee', signal: 'Le célébrant monte à l’autel.', action: 'Il se lève et se tient debout, tourné vers l’autel.', fiche: 'Debout, tourné vers l’autel', position: 'banquette-acolyte-1', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout à sa place, près de la banquette ; assis quand le célébrant est assis, s’il y a un siège.',
          position: 'banquette-acolyte-1',
          actions: [
            { si: { rolePresent: 'thuriferaire' }, moment: 'encensement-epitre', signal: 'Le célébrant, ayant encensé la croix, va encenser le côté de l’Épître.', action: 'Il monte au coin de l’Épître, ôte le missel avec son pupitre et le tient, debout sur la marche, jusqu’à ce que ce côté de l’autel soit encensé ; puis il le replace et revient à sa place.', fiche: 'Missel ôté au coin de l’Épître, puis replacé', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'introit', signal: 'Le célébrant commence l’introït et se signe.', action: 'Il se signe avec lui.', fiche: 'Signe de croix', position: 'banquette-acolyte-1', niveau: 'usage' },
            { moment: 'kyrie', signal: 'Le célébrant, au coin de l’Épître, dit *Kyrie, eleison*.', action: 'Il répond en alternant avec les autres servants : *Kyrie, eleison* ; *Christe, eleison* ; *Christe, eleison* ; *Kyrie, eleison*.', fiche: '**Kyrie, eleison**, en alternance', position: 'banquette-acolyte-1', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'assis', signal: 'Le célébrant descend vers la banquette.', action: 'Il lui présente la barrette quand il est assis, puis reprend sa place.', fiche: 'Barrette présentée', position: 'pres-banquette', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'assis', signal: 'Le célébrant s’assied.', action: 'Il reste à sa place (assis s’il y a un siège).', fiche: false, position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'retour', signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il se lève.', fiche: false, position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'retour', signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il se lève, reprend la barrette et accompagne le célébrant au bas des marches (génuflexion *in plano* avec lui), puis revient à sa place.', fiche: 'Barrette reprise ; retour, génuflexion ; à sa place', position: 'banquette-acolyte-1', niveau: 'usage' }
          ]
        },
        'gloria': {
          posture: 'Debout à sa place, près de la banquette ; assis pendant que le célébrant est assis, s’il y a un siège ; signe de croix à *Cum Sancto Spiritu*.',
          position: 'banquette-acolyte-1',
          actions: [
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'assis', signal: 'Le célébrant achève le Gloria à voix basse et vient s’asseoir.', action: 'Il lui présente la barrette quand il est assis, puis reprend sa place.', fiche: 'Barrette présentée', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'inclinations', signal: 'Le chœur chante *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram*.', action: 'Il incline la tête.', fiche: 'Inclination de tête', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'retour', signal: 'Le chœur commence *Cum Sancto Spiritu*.', action: 'Il se lève.', fiche: false, position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'retour', signal: 'Le chœur commence *Cum Sancto Spiritu*.', action: 'Il se lève, reprend la barrette et accompagne le célébrant au bas des marches (génuflexion *in plano*), puis revient à sa place.', fiche: 'Barrette reprise ; retour, génuflexion ; à sa place', position: 'banquette-acolyte-1', niveau: 'usage' }
          ]
        },
        'collecte': {
          posture: 'Debout à sa place, près de la banquette, tourné vers l’autel.',
          position: 'banquette-acolyte-1',
          actions: [
            { moment: 'oraisons', signal: 'Le célébrant chante *Oremus*.', action: 'Il incline la tête vers la croix.', fiche: 'Inclination de tête à la croix', position: 'banquette-acolyte-1', niveau: 'usage' }
          ]
        },
        'epitre': {
          posture: 'Debout à sa place, près de la banquette (ou assis là où c’est l’usage).',
          position: 'banquette-acolyte-1',
          actions: [
            { si: { sans: ['epitre-ceremoniaire'] }, moment: 'fin-epitre', signal: 'Fin de l’épître chantée.', action: 'Il répond *Deo gratias* avec les autres servants.', fiche: '**Deo gratias**', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'graduel', signal: 'Le célébrant lit le graduel.', action: 'Il va se tenir debout au bas des marches du côté de l’Épître, prêt à prendre le missel.', fiche: 'Debout au bas des marches, côté Épître', position: 'bas-cote-epitre', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: [
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'Debout, son chandelier en main : au milieu, *in plano*, derrière le cérémoniaire pendant *Munda cor meum* ; puis à l’extrémité de l’autel, du côté de l’Évangile, tourné vers le célébrant.' },
            { texte: 'Debout, tourné vers le livre.' }
          ],
          position: [
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'evangile-acolyte-1' },
            { texte: 'banquette-acolyte-1' }
          ],
          actions: [
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'munda-cor', signal: 'Le célébrant quitte le coin de l’Épître pour aller au milieu.', action: 'Il monte au coin de l’Épître, prend le missel avec son pupitre, descend, fait la génuflexion au milieu, *in plano*, monte au coin de l’Évangile et pose le missel de biais, tourné vers le milieu de l’autel ; puis il redescend et revient à sa place (génuflexion au milieu, *in plano*).', fiche: 'Missel au coin de l’Évangile (génuflexion au milieu) ; retour à sa place', position: 'coin-evangile-marches', niveau: 'rubrique' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'], sans: ['epitre-ceremoniaire'] }, signal: 'Le célébrant lit le graduel.', action: 'Il va à la crédence avec le second acolyte et prend son chandelier.', fiche: 'Chandelier pris, avec le second acolyte', position: 'credence', niveau: 'usage', moment: 'imposition' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'], avec: ['epitre-ceremoniaire'] }, signal: 'Le célébrant se lève à la banquette.', action: 'Il va à la crédence avec le second acolyte et prend son chandelier.', fiche: 'Chandelier pris, avec le second acolyte', position: 'credence', niveau: 'usage', moment: 'imposition' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Le célébrant dit *Munda cor meum*.', action: 'Il se place au bas des marches, au milieu, *in plano*, derrière le cérémoniaire (qui tient le missel), le second acolyte à sa gauche, derrière le thuriféraire.', fiche: 'Au milieu, derrière le cérémoniaire, second acolyte à gauche', position: 'milieu-acolyte-1', niveau: 'usage', moment: 'munda-cor' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Le célébrant va au coin de l’Évangile.', action: 'Il fait la génuflexion avec le cérémoniaire, le thuriféraire et le second acolyte ; puis il va avec le second acolyte jusqu’à l’extrémité de l’autel, du côté de l’Évangile, et s’y tient tourné vers le célébrant, à la droite du second acolyte.', fiche: 'Génuflexion ; au bout de l’autel, côté Évangile, tourné vers lui', position: 'evangile-acolyte-1', niveau: 'usage', moment: 'annonce' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Le célébrant chante l’évangile.', action: 'Il tient son chandelier droit, tourné vers le célébrant ; il incline la tête au nom de Jésus.', fiche: false, position: 'evangile-acolyte-1', niveau: 'usage', moment: 'chant-evangile' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Fin de l’évangile.', action: 'Il répond *Laus tibi, Christe* avec les autres servants et reste à sa place pendant l’encensement du célébrant.', fiche: '**Laus tibi, Christe**', position: 'evangile-acolyte-1', niveau: 'usage', moment: 'encensement-celebrant' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Célébrant encensé.', action: 'Il revient au milieu avec le second acolyte, derrière le cérémoniaire et le thuriféraire, dans la même disposition que pendant *Munda cor meum*, et fait la génuflexion avec eux ; puis il rapporte son chandelier à la crédence et revient à sa place.', fiche: 'Au milieu, génuflexion ; chandelier à la crédence', position: 'milieu-acolyte-1', niveau: 'usage', moment: 'retour-evangile' },
            { signal: 'Le célébrant prêche.', action: 'Il est assis à sa place, près de la banquette, et écoute le sermon.', fiche: false, position: 'banquette-acolyte-1', niveau: 'usage', moment: 'sermon' },
            { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'annonce', signal: 'Le célébrant chante l’annonce de l’évangile.', action: 'Il fait les trois petits signes de croix (front, bouche, poitrine) et incline la tête au nom de Jésus.', fiche: 'Trois petits signes de croix', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'encensement-celebrant', signal: 'Fin de l’évangile.', action: 'Il répond *Laus tibi, Christe* avec les autres servants.', fiche: '**Laus tibi, Christe**', position: 'banquette-acolyte-1', niveau: 'usage', note: 'Réponse dite, non chantée par le chœur.' }
          ]
        },
        'credo': {
          posture: 'Debout à sa place, près de la banquette ; assis pendant que le célébrant est assis, s’il y a un siège.',
          position: 'banquette-acolyte-1',
          actions: [
            { moment: 'intonation', signal: 'Le célébrant fait la génuflexion de *Et incarnatus est* à *homo factus est* en récitant le Credo.', action: 'Il fait la génuflexion avec lui.', fiche: 'Génuflexion avec lui', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'assis', signal: 'Le célébrant achève le Credo à voix basse et vient s’asseoir.', action: 'Il lui présente la barrette, puis reprend sa place.', fiche: 'Barrette présentée', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'incarnatus', signal: 'Le chœur chante *Et incarnatus est… et homo factus est*.', action: 'Il s’agenouille, ou s’incline profondément s’il est assis.', fiche: 'À genoux, ou inclination profonde si l’on est assis', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'retour', signal: 'Le chœur commence *Et vitam venturi saeculi*.', action: 'Il se lève.', fiche: false, position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'retour', signal: 'Le chœur commence *Et vitam venturi saeculi*.', action: 'Il se lève, reprend la barrette et accompagne le célébrant au bas des marches (génuflexion *in plano*), puis revient à sa place.', fiche: 'Barrette reprise ; retour, génuflexion ; à sa place', position: 'banquette-acolyte-1', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'Debout ; au coin de l’Épître pour la burette de vin.',
          position: 'coin-epitre-marches',
          actions: [
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'suscipe', signal: 'Le célébrant découvre le calice et lui tend le voile.', action: 'Monté au coin de l’Épître pendant l’antienne d’offertoire, il reçoit le [[voile-calice|voile]], le plie en trois et le pose sur l’autel, du côté de l’Épître, hors du corporal.', fiche: 'Au coin de l’Épître : voile plié, posé sur l’autel, côté Épître', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'suscipe', signal: 'Le célébrant offre l’hostie.', action: 'Il prend à la crédence la burette de vin et monte au coin de l’Épître ; le second acolyte l’y rejoint avec la burette d’eau.', fiche: 'Vin, au coin de l’Épître', position: 'burettes-premier', niveau: 'usage' },
            { moment: 'burettes', signal: 'Le célébrant arrive au coin de l’Épître avec le calice.', action: 'Il baise la burette de vin et la présente de la main droite ; le second acolyte présente ensuite l’eau.', fiche: 'Vin de la main droite, avec baiser', position: 'burettes-premier', niveau: 'usage', note: 'Présenter le vin puis l’eau : rubrique. Baiser des burettes et main droite : usage courant.' },
            { moment: 'calice', signal: 'Le célébrant lui rend la burette de vin.', action: 'Il la reprend et la baise, la reporte à la crédence et prend le [[manuterge]].', fiche: 'Vin repris, avec baiser ; manuterge', position: 'credence', niveau: 'usage' }
          ]
        },
        'lavabo': {
          posture: [{ si: { rolePresent: 'ceremoniaire' }, texte: 'Debout au coin de l’Épître, puis près de la crédence ; ensuite à sa place près de la banquette.' }, { si: { roleAbsent: 'ceremoniaire' }, texte: 'Debout au coin de l’Épître, puis près de la crédence ; ensuite à genoux sur la marche inférieure, côté Épître.' }],
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'lavabo', signal: 'Le célébrant vient au coin de l’Épître pour le lavabo.', action: 'Debout à droite du second acolyte, il présente le manuterge quand le second acolyte a versé l’eau.', fiche: 'Manuterge, à droite du second acolyte', position: 'burettes-premier', niveau: 'usage' },
            { moment: 'retour-milieu', signal: 'Le célébrant rend le manuterge.', action: 'Il le rapporte à la crédence.', fiche: 'Manuterge à la crédence', position: 'credence', niveau: 'usage' },
            { si: { rolePresent: 'thuriferaire' }, moment: 'encensement-acolytes', signal: 'Manuterge posé ; le thuriféraire vient vers les acolytes.', action: 'Debout près de la crédence, tourné vers le thuriféraire, il le salue d’une inclination de tête, reçoit un coup simple d’encensoir et le salue de nouveau.', fiche: 'Salut ; encensé : un coup simple ; salut', position: 'credence', niveau: 'usage', note: 'Un coup simple à chaque acolyte, après qu’ils ont posé le bassin, le manuterge et la burette.' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'encensement-acolytes', signal: 'Manuterge posé (et, s’il y a de l’encens, acolytes encensés).', action: 'Il s’agenouille sur la marche inférieure, côté Épître.', fiche: 'À genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'encensement-peuple', signal: 'Acolytes encensés.', action: 'Il retourne à sa place près de la banquette.', fiche: 'Retour à sa place, près de la banquette', position: 'banquette-acolyte-1', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'suscipiat', signal: 'Le célébrant s’est retourné vers l’autel après *Orate, fratres*.', action: 'Il répond *Suscipiat Dominus…* avec les autres servants.', fiche: '**Suscipiat Dominus sacrificium…**', position: 'banquette-acolyte-1', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'suscipiat', signal: 'Le célébrant s’est retourné vers l’autel après *Orate, fratres*.', action: 'Il répond *Suscipiat Dominus…* avec les autres servants.', fiche: '**Suscipiat Dominus sacrificium…**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'preface-sanctus': {
          posture: [{ si: { rolePresent: 'ceremoniaire' }, texte: 'Debout à sa place pendant la préface ; au Sanctus, à genoux sur la marche inférieure, côté Épître, face au canon d’autel.' }, { si: { roleAbsent: 'ceremoniaire' }, texte: 'À genoux sur la marche inférieure, côté Épître, pendant la préface ; au Sanctus, face au canon d’autel.' }],
          position: 'marche-inf-epitre',
          actions: [
            { si: { rolePresent: 'ceremoniaire' }, moment: 'fin-preface', signal: 'Le célébrant achève la préface.', action: 'Il quitte sa place, prend la clochette et va s’agenouiller sur la marche inférieure, côté Épître, face au canon d’autel.', fiche: 'Clochette ; à genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage', note: 'Les acolytes restent près de la banquette, sauf pendant le Canon.' },
            { moment: 'sanctus', signal: 'Le célébrant dit le Sanctus, médiocrement incliné.', action: 'Il agite la [[clochette]], le plus souvent trois fois.', fiche: 'Trois coups de clochette', position: 'marche-inf-epitre', niveau: 'rubrique', note: 'Sonnerie au Sanctus : rubrique. Qui sonne et combien de coups : usage.' },
          ]
        },
        'canon-avant': {
          posture: 'À genoux sur la marche inférieure, côté Épître, face au canon d’autel.',
          position: 'marche-inf-epitre',
          actions: [
            { si: { rolePresent: 'thuriferaire', roleAbsent: 'naviculaire' }, moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur* ; le thuriféraire s’agenouille sur le côté des marches, côté Épître.', action: 'Il va à sa gauche, met de l’encens dans l’encensoir, sans bénédiction, puis revient à sa place.', fiche: 'Encens dans l’encensoir, à gauche du thuriféraire ; retour à sa place', position: 'elevation-naviculaire', niveau: 'usage' },
            { moment: 'hanc-igitur', signal: 'Le célébrant étend les mains au-dessus du calice (*Hanc igitur*).', action: 'Là où c’est l’usage, il donne un coup de clochette.', fiche: 'Un coup de clochette, si c’est l’usage', position: 'marche-inf-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'quam-oblationem', signal: 'Le célébrant trace des signes de croix sur les oblats (*Quam oblationem*).', action: 'Il prend la clochette, monte et s’agenouille sur le bord du marchepied, à droite du célébrant et un peu en arrière.', fiche: 'Clochette ; à genoux sur le bord du marchepied, à sa droite', position: 'marchepied-droite', niveau: 'usage' }
          ]
        },
        'consecration': {
          posture: [{ si: { roleAbsent: 'ceremoniaire' }, texte: 'À genoux sur le bord du marchepied.' }, { si: { rolePresent: 'ceremoniaire' }, texte: 'À genoux sur la marche inférieure, côté Épître.' }],
          position: 'marche-inf-epitre',
          actions: [
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'elevation-hostie', signal: 'Le célébrant fait la génuflexion, élève l’hostie, puis refait la génuflexion.', action: 'Il donne un coup de clochette à chacun de ces trois moments ; il soulève de la main gauche le bas de la chasuble pendant l’élévation.', fiche: 'Un coup de clochette à chacun ; chasuble soulevée à l’élévation', position: 'marche-inf-epitre', niveau: 'rubrique', note: 'Sonnerie aux élévations : rubrique. Répartition génuflexion – élévation – génuflexion : usage le plus répandu.' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'elevation-hostie', signal: 'Le célébrant fait la génuflexion, élève l’hostie, puis refait la génuflexion.', action: 'Il donne un coup de clochette à chacun de ces trois moments.', fiche: 'Un coup de clochette à chacun', position: 'marche-inf-epitre', niveau: 'rubrique', note: 'Sonnerie aux élévations : rubrique. Répartition génuflexion – élévation – génuflexion : usage le plus répandu.' },
            { moment: 'elevation-calice', signal: 'Génuflexion, élévation et génuflexion pour le calice.', action: 'Il fait de même.', fiche: 'De même', position: 'marche-inf-epitre', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Le célébrant poursuit le Canon (*Unde et memores*).', action: 'Il redescend et s’agenouille sur la marche inférieure, côté Épître ; il remet la clochette à sa place.', fiche: 'À genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'canon-fin': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant chante *Per omnia saecula saeculorum*.', action: 'Il reste à genoux ; le chœur chante *Amen*.', fiche: false, position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'pater-agnus': {
          posture: 'À genoux sur la marche inférieure, côté Épître (debout pendant le Pater là où c’est l’usage).',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'agnus', signal: 'Le célébrant dit l’Agnus Dei.', action: 'Il se frappe la poitrine trois fois avec lui.', fiche: 'Se frapper la poitrine, trois fois', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'domine-non-sum', signal: 'Le célébrant dit *Domine, non sum dignus*.', action: 'Il sonne la clochette une fois à chacun des trois.', fiche: 'Un coup de clochette, trois fois', position: 'marche-inf-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'thuriferaire' }, signal: 'Le célébrant communie à l’hostie, et des fidèles vont communier.', action: 'Il va à la crédence, y pose la clochette, prend le [[plateau-communion|plateau de communion]] et revient s’agenouiller à sa place.', fiche: 'Plateau, s’il y a des communiants ; à genoux', position: 'credence', niveau: 'usage' },
            { moment: 'communion-calice', signal: 'Le célébrant communie au précieux Sang, et des fidèles vont communier.', action: 'Profondément incliné, il dit le Confiteor avec les autres servants.', fiche: '**Confiteor**, profondément incliné', position: 'marche-inf-epitre', niveau: 'usage', note: 'Supprimé à cet endroit en 1960, mais maintenu par l’usage, notamment dans la plupart des paroisses de France.' },
            { moment: 'communion-calice', signal: 'Le célébrant communie au précieux Sang, et personne ne va communier.', action: 'Il va à la crédence prendre la burette de vin.', fiche: 'Vin à la crédence', position: 'credence', niveau: 'usage', horsPlan: true }
          ]
        },
        'communion-fideles': {
          posture: 'À genoux ; à genoux sur le bord du marchepied pour communier.',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'misereatur', signal: '*Misereatur vestri*, puis *Indulgentiam*.', action: 'Il répond *Amen* deux fois, en se signant à *Indulgentiam*.', fiche: '**Amen** ; signe de croix, **Amen**', position: 'marche-inf-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'thuriferaire' }, moment: 'montee', signal: 'Ils ont répondu *Amen* à *Indulgentiam*.', action: 'Le plateau en main, il va au milieu avec le second acolyte (génuflexion *in plano*), monte et s’agenouille sur le bord du marchepied, du côté de l’Épître ; il dit trois fois *Domine, non sum dignus…* et, s’il communie, reçoit la communion en tenant le plateau sous son menton.', fiche: 'Plateau ; génuflexion au milieu ; à genoux sur le bord du marchepied, côté Épître', position: 'communion-servant-1', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'montee', signal: 'Ils ont répondu *Amen* à *Indulgentiam*.', action: 'S’il communie, il monte avec les autres servants et s’agenouille sur le bord du marchepied, dans la ligne qui va du thuriféraire (extrémité côté Épître) au cérémoniaire (extrémité côté Évangile). Il dit trois fois *Domine, non sum dignus…* avec l’assemblée.', fiche: 'S’il communie : à genoux sur le bord du marchepied, entre le thuriféraire et le cérémoniaire', position: 'communion-servant-3', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.' },
            { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, moment: 'montee', signal: 'Ils ont répondu *Amen* à *Indulgentiam*.', action: 'S’il communie, il monte avec les autres servants et s’agenouille sur le bord du marchepied, dans la ligne qui va du thuriféraire (extrémité côté Épître) jusqu’à lui (extrémité côté Évangile). Il dit trois fois *Domine, non sum dignus…* avec l’assemblée.', fiche: 'S’il communie : à genoux sur le bord du marchepied, au bout, côté Évangile', position: 'communion-servant-3', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au premier acolyte, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'communion-servants', signal: 'Son voisin de droite, ayant communié, lui passe le plateau.', action: 'Il communie, le plateau tenu bien droit sous son menton, puis passe le plateau à son voisin de gauche.', fiche: 'Plateau sous le menton ; le passer à gauche', position: 'communion-servant-3', niveau: 'usage' },
            { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, moment: 'communion-servants', signal: 'Son voisin de droite, ayant communié, lui passe le plateau.', action: 'Il communie le dernier, le plateau tenu bien droit sous son menton ; il garde le plateau, puis se lève, et tous se lèvent avec lui.', fiche: 'Communier le dernier, garder le plateau ; se lever, tous suivent', position: 'communion-servant-3', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'communion-fideles', signal: 'Le cérémoniaire, ayant communié le dernier, se lève.', action: 'Il se lève avec tous les servants, qu’il ait communié ou non, et retourne s’agenouiller à sa place, près de la banquette.', fiche: 'Se lever ; à genoux à sa place', position: 'banquette-acolyte-1', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'communion-fideles', signal: 'Le célébrant descend vers le rail de communion.', action: 'Il l’accompagne à sa droite, en tenant le plateau sous le menton de chaque communiant ; quand le célébrant remonte à l’autel, il lui présente le plateau et le lui laisse : le célébrant le purifiera au-dessus du calice ; puis il descend s’agenouiller sur la marche inférieure, côté Épître.', fiche: 'À sa droite, plateau sous le menton des communiants ; puis à genoux sur la marche inférieure, côté Épître', position: 'rail-communion', niveau: 'usage', note: 'Le dernier servant à communier garde le plateau pour la communion des fidèles.' },
            { moment: 'fin', signal: 'Le tabernacle est refermé.', action: 'Il se lève et va prendre la burette de vin à la crédence.', fiche: 'Vin à la crédence', position: 'credence', niveau: 'usage', note: 'On se relève une fois le tabernacle refermé.' }
          ]
        },
        'ablutions': {
          posture: [{ si: { rolePresent: 'ceremoniaire' }, texte: 'Debout : au milieu à droite du célébrant, puis au coin de l’Épître.' }, { si: { roleAbsent: 'ceremoniaire' }, texte: 'Debout : au milieu à droite du célébrant, puis au coin de l’Épître pour transporter le missel.' }],
          position: 'marchepied-droite',
          actions: [
            { moment: 'purification', signal: 'Le célébrant a communié (et remis le ciboire au tabernacle).', action: 'Il monte avec la burette de vin et se tient debout à la droite du célébrant, au milieu de l’autel.', fiche: 'Vin, à sa droite, au milieu', position: 'marchepied-droite', niveau: 'usage', note: 'Le vin au premier acolyte, l’eau au second.' },
            { moment: 'purification', signal: 'Le célébrant lui tend le calice.', action: 'Il verse un peu de vin pour la purification.', fiche: 'Un peu de vin', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'ablutions', signal: 'Le célébrant va au coin de l’Épître et tient ses doigts au-dessus du calice.', action: 'Il s’y rend aussi et, côte à côte avec le second acolyte, verse le vin ; le second verse ensuite l’eau.', fiche: 'Vin sur les doigts, avant l’eau du second acolyte', position: 'burettes-premier', niveau: 'usage' },
            { moment: 'retour', signal: 'Ablutions versées.', action: 'Il pose la burette de vin à la crédence, en même temps que le second acolyte pose la sienne.', fiche: 'Vin à la crédence', position: 'credence', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Burettes posées.', action: 'Il va au milieu avec le second acolyte, à sa droite, et fait la génuflexion *in plano* avec lui ; puis il monte du côté de l’Évangile en passant devant le second acolyte et prend le missel avec son pupitre.', fiche: 'Génuflexion au milieu, à droite du second acolyte ; missel pris côté Évangile', position: 'coin-evangile-marches', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Missel en main, le second acolyte ayant pris le voile.', action: 'Il descend en même temps que le second acolyte et, au bas des marches, se retourne vers l’autel.', fiche: 'Descendre ensemble ; se tourner vers l’autel', position: 'bas-cote-evangile', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Le second acolyte a décroisé les bras.', action: 'Il passe au milieu en croisant le second acolyte (il passe le premier), fait la génuflexion *in plano*, monte au coin de l’Épître, pose le missel et l’ouvre à l’antienne de communion.', fiche: 'Passer le premier ; génuflexion *in plano* ; missel ouvert au coin de l’Épître', position: 'coin-epitre-marches', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'fin', signal: 'Missel posé.', action: 'Il salue le célébrant d’une inclination de tête, descend et s’agenouille sur la marche inférieure, côté Épître.', fiche: 'Inclination de tête ; à genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'retour', signal: 'Burette posée.', action: 'Il va au milieu, fait la génuflexion *in plano*, monte au coin de l’Évangile et prend le missel avec son pupitre ; il redescend, fait la génuflexion au milieu, *in plano*, monte au coin de l’Épître, pose le missel et l’ouvre à l’antienne de communion.', fiche: 'Missel au coin de l’Épître (génuflexion au milieu), ouvert à la communion', position: 'coin-evangile-marches', positionApres: 'coin-epitre-marches', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'fin', signal: 'Missel posé.', action: 'Il salue le célébrant d’une inclination de tête, descend et retourne à sa place près de la banquette.', fiche: 'Inclination de tête ; retour à sa place, près de la banquette', position: 'banquette-acolyte-1', niveau: 'usage' }
          ]
        },
        'postcommunion': {
          posture: [{ si: { rolePresent: 'ceremoniaire' }, texte: 'À sa place près de la banquette ; debout pendant les oraisons là où c’est l’usage.' }, { si: { roleAbsent: 'ceremoniaire' }, texte: 'À genoux sur la marche inférieure, côté Épître ; debout pendant les oraisons là où c’est l’usage.' }],
          position: 'banquette-acolyte-1',
          actions: [
            { moment: 'postcommunions', signal: 'Le célébrant chante *Oremus*.', action: 'Il incline la tête vers la croix.', fiche: 'Inclination de tête à la croix', position: 'banquette-acolyte-1', niveau: 'usage' }
          ]
        },
        'renvoi-benediction': {
          posture: 'À genoux pour la bénédiction, à sa place.',
          position: 'banquette-acolyte-1',
          actions: [
            { moment: 'benediction', signal: 'Le célébrant bénit le peuple.', action: 'Il se signe et répond *Amen*.', fiche: 'Signe de croix ; **Amen**', position: 'banquette-acolyte-1', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'banquette-acolyte-1',
          actions: [
            { moment: 'initium', signal: 'Le célébrant, au coin de l’Évangile, dit *Dominus vobiscum*.', action: 'Il se lève et répond avec les autres servants *Et cum spiritu tuo*, puis *Gloria tibi, Domine*, en faisant les trois petits signes de croix.', fiche: 'Debout ; **Et cum spiritu tuo** ; trois petits signes de croix, **Gloria tibi, Domine**', position: 'banquette-acolyte-1', niveau: 'rubrique' },
            { moment: 'verbum-caro', signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il fait la génuflexion en même temps.', fiche: 'Génuflexion', position: 'banquette-acolyte-1', niveau: 'rubrique' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il répond *Deo gratias* et reprend son chandelier à la crédence. Il se place au bas des marches, du côté de l’Épître.', fiche: '**Deo gratias** ; chandelier ; au bas des marches, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il répond *Deo gratias* et reprend la croix de procession, qu’il porte sans faire de révérence. Il se place au bas des marches, du côté de l’Épître.', fiche: '**Deo gratias** ; croix de procession ; au bas des marches, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il répond *Deo gratias* et prend la barrette à la banquette. Il se place au bas des marches, du côté de l’Épître.', fiche: '**Deo gratias** ; barrette ; au bas des marches, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes ou tenant le chandelier.',
          position: 'bas-cote-epitre',
          actions: [
            { si: { eveque: true }, moment: 'reverence', signal: 'Le célébrant, au bas des marches, salue l’évêque.', action: 'Il reste à sa place pendant ce salut, puis part avec le cortège, avant l’évêque.', fiche: 'Rester en place ; sortir avant l’évêque', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'reverence', signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* en même temps et présente la barrette au célébrant. Puis il reprend sa place dans la procession et rentre à la sacristie.', fiche: 'Génuflexion ; barrette présentée ; départ en procession', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'reverence', signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* en même temps. Puis il reprend sa place dans la procession et rentre à la sacristie.', fiche: 'Génuflexion ; départ en procession', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'sacristie', signal: 'Arrivés à la sacristie.', action: 'Il s’incline vers la croix avec tous ; le premier des servants dit *Jube, domne, benedicere* ; il se signe à la bénédiction et répond *Amen*.', fiche: 'Salut de la croix ; signe de croix, **Amen**', position: 'sacristie', niveau: 'usage' },
            { si: { roleAbsent: 'thuriferaire' }, moment: 'fin', signal: 'Bénédiction reçue.', action: 'Servant le plus digne, il retourne à l’autel (génuflexion *in plano*) et rapporte le calice à la sacristie, le calice tenu de la main gauche par le nœud, avec des gants blancs ou, à défaut, un linge (manuterge ou autre), la main droite posée sur la bourse, croix vers l’avant.', fiche: 'Calice rapporté (le plus digne)', position: 'sacristie', niveau: 'usage', note: 'Le servant le plus digne rapporte les vases sacrés (et les reliques s’il y a lieu).' },
            { moment: 'fin', signal: 'Bénédiction reçue (et, s’il y a lieu, calice rapporté).', action: 'Il éteint son chandelier (s’il en porte), retourne éteindre les cierges de l’autel avec le second acolyte et quitte le surplis.', fiche: 'Cierges éteints, avec le second acolyte', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       SECOND ACOLYTE (messe chantée, 2 servants ou plus)
       ===================================================================== */
    'acolyte-2': {
      resume: [{ si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'Le second acolyte se tient du côté de l’Évangile par rapport au premier : sa place est près de la banquette du célébrant. Il présente la burette d’eau à l’offertoire, verse l’eau au lavabo en tenant le bassin, verse l’eau aux ablutions puis présente le voile et la bourse au célébrant. Il porte son chandelier à l’entrée, à l’évangile et à la sortie.' }, { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'Le second acolyte se tient du côté de l’Évangile par rapport au premier : sa place est près de la banquette du célébrant. Il présente la burette d’eau à l’offertoire, verse l’eau au lavabo en tenant le bassin, verse l’eau aux ablutions puis présente le voile et la bourse au célébrant.' }],
      vetements: 'Soutane et [[surplis]].',
      objets: [{ si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'Son [[chandeliers-acolytes|chandelier d’acolyte]] (entrée, évangile, sortie). À la [[credence|crédence]] : burette d’eau, bassin du lavabo.' }, { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'À la [[credence|crédence]] : burette d’eau, bassin du lavabo.' }],
      placeDebut: 'Sacristie, à gauche du premier acolyte.',
      attention: [
        { si: { rolePresent: 'ceremoniaire' }, texte: 'Sa place est près de la banquette, du côté de la nef. Il ne la quitte que pour le chandelier, les burettes, le lavabo, le voile et la bourse, et, de la fin de la préface jusqu’à sa communion, pour s’agenouiller sur la marche inférieure, côté Évangile, face au canon d’autel.' },
        { si: { roleAbsent: 'ceremoniaire' }, texte: 'Sa place est près de la banquette, du côté de la nef.' },
        'Règle générale : après la communion, on se relève une fois le tabernacle refermé.',
        'Les acolytes répondent ensemble, d’une seule voix, ce que le chœur ne chante pas.',
        'Génuflexion toujours *in plano*, ensemble quand les deux acolytes passent ou arrivent au milieu.',
        'Burettes : baiser la burette avant de la présenter et quand on la reprend ; toujours de la main droite.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée du célébrant.', action: 'Il revêt la soutane et le surplis.', fiche: false, position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Habillé.', action: 'Avec le premier acolyte, il allume les cierges de l’autel (du côté de l’Évangile) et vérifie la crédence.', fiche: 'Cierges côté Évangile, avec le premier acolyte ; crédence', position: 'credence', niveau: 'usage' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Cierges de l’autel allumés.', action: 'Il allume son chandelier d’acolyte.', fiche: 'Chandelier allumé', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le célébrant a fini de s’habiller.', action: 'Il se place à gauche du premier acolyte et s’incline vers la croix de la sacristie avec tous, au signal.', fiche: 'À gauche du premier acolyte ; salut de la croix', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout ; mains jointes en marchant, ou tenant le chandelier.',
          position: 'bas-cote-evangile',
          actions: [
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'], rolePresent: 'crucifere' }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il marche à gauche du crucifère, le chandelier tenu de la main gauche par le nœud et de la droite par le pied.', fiche: 'À gauche du crucifère, chandelier en main', position: 'bas-cote-evangile', niveau: 'usage' },
            { si: { rolePresent: 'porte-flambeau-1', aucunDesRoles: ['naviculaire', 'crucifere'] }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il marche à gauche du premier acolyte, le chandelier tenu de la main gauche par le nœud et de la droite par le pied.', fiche: 'À gauche du premier acolyte, chandelier en main', position: 'bas-cote-evangile', niveau: 'usage' },
            { si: { rolePresent: 'naviculaire', roleAbsent: 'crucifere' }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il marche à gauche du naviculaire, qui porte la croix, le chandelier tenu de la main gauche par le nœud et de la droite par le pied.', fiche: 'À gauche du naviculaire, chandelier en main', position: 'bas-cote-evangile', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'depart', signal: 'La procession se met en marche, derrière le thuriféraire.', action: 'Il marche, mains jointes, derrière le premier acolyte qui porte la croix ; au bas des marches, il fait la génuflexion *in plano* avec le célébrant.', fiche: 'Derrière le premier acolyte, mains jointes ; génuflexion *in plano*', position: 'bas-cote-evangile', niveau: 'usage' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il s’arrête du côté de l’Évangile, fait la génuflexion *in plano* avec le célébrant, puis porte son chandelier à la crédence (génuflexion au milieu en passant).', fiche: 'Côté Évangile : génuflexion *in plano* ; chandelier à la crédence', position: 'bas-cote-evangile', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { rolePresent: 'ceremoniaire', unDesRoles: ['naviculaire', 'porte-flambeau-1'], sans: ['aspersion'] }, moment: 'places', signal: 'Chandelier posé.', action: 'Il va à sa place, près de la banquette, du côté de la nef, et s’y agenouille pour les prières au bas de l’autel.', fiche: 'À genoux à sa place, près de la banquette', position: 'banquette-acolyte-2', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', unDesRoles: ['naviculaire', 'porte-flambeau-1'], avec: ['aspersion'] }, moment: 'places', signal: 'Chandelier posé.', action: 'Il va à sa place, près de la banquette, du côté de la nef, et s’y agenouille pendant l’aspersion, puis pour les prières au bas de l’autel.', fiche: 'À genoux à sa place, près de la banquette', position: 'banquette-acolyte-2', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'], sans: ['aspersion'] }, moment: 'reverence', signal: 'Génuflexion faite.', action: 'Il va à sa place, près de la banquette, du côté de la nef, et s’y agenouille pour les prières au bas de l’autel.', fiche: 'À genoux à sa place, près de la banquette', position: 'banquette-acolyte-2', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire', 'porte-flambeau-1'], avec: ['aspersion'] }, moment: 'reverence', signal: 'Génuflexion faite.', action: 'Il va à sa place, près de la banquette, du côté de la nef, et s’y agenouille pendant l’aspersion, puis pour les prières au bas de l’autel.', fiche: 'À genoux à sa place, près de la banquette', position: 'banquette-acolyte-2', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'depart', signal: 'La procession se met en marche.', action: 'Il marche à gauche du premier acolyte, mains jointes.', fiche: 'À gauche du premier acolyte, mains jointes', position: 'bas-cote-evangile', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire', sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la gauche du célébrant, fait la génuflexion *in plano* avec lui et s’agenouille *in plano* à sa gauche.', fiche: 'À sa gauche : génuflexion *in plano* ; à genoux *in plano*', position: 'bas-evangile', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire', avec: ['aspersion'], aucunDesRoles: ['thuriferaire'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la gauche du célébrant, fait la génuflexion *in plano* avec lui et s’agenouille *in plano* à sa gauche.', fiche: 'À sa gauche : génuflexion *in plano* ; à genoux *in plano*', position: 'bas-evangile', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire', avec: ['aspersion'], unDesRoles: ['thuriferaire'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il fait la génuflexion *in plano* avec le célébrant, puis attend à sa place, près de la banquette, pendant l’aspersion ; il ne vient à la gauche du célébrant que pour les prières au bas de l’autel.', fiche: 'Génuflexion *in plano* ; à sa place pendant l’aspersion ; à sa gauche pour les prières', position: 'bas-evangile', niveau: 'usage' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Génuflexion faite au bas des marches.', action: 'Il salue l’évêque d’une inclination de tête.', fiche: 'Inclination de tête à l’évêque', position: 'bas-cote-evangile', niveau: 'usage' }
          ]
        },
        'prieres-bas': {
          posture: [{ si: { roleAbsent: 'ceremoniaire' }, texte: 'À genoux *in plano* à gauche du célébrant.' }, { si: { rolePresent: 'ceremoniaire' }, texte: 'À genoux à sa place, près de la banquette.' }],
          position: [{ si: { roleAbsent: 'ceremoniaire' }, texte: 'bas-evangile' }, { si: { rolePresent: 'ceremoniaire' }, texte: 'banquette-acolyte-2' }],
          actions: [
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'debut', signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'Il se signe avec lui et répond avec le premier acolyte ; il dit le Confiteor profondément incliné ; il se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.', fiche: 'Réponses ; **Confiteor** incliné, vers lui à **tibi, pater** et **te, pater**', position: 'bas-evangile', niveau: 'rubrique' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'debut', signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'À genoux à sa place, il se signe avec lui et répond avec les autres servants ; il dit le Confiteor profondément incliné ; il se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.', fiche: 'Réponses ; **Confiteor** incliné, vers lui à **tibi, pater** et **te, pater**', position: 'banquette-acolyte-2', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'montee', signal: 'Le célébrant monte à l’autel.', action: 'Il se lève, fait la génuflexion au milieu, *in plano*, va à sa place près de la banquette et se tient debout, tourné vers l’autel.', fiche: 'Génuflexion au milieu ; debout à sa place, près de la banquette', position: 'banquette-acolyte-2', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'montee', signal: 'Le célébrant monte à l’autel.', action: 'Il se lève et se tient debout, tourné vers l’autel.', fiche: 'Debout, tourné vers l’autel', position: 'banquette-acolyte-2', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout à sa place, près de la banquette ; assis quand le célébrant est assis, s’il y a un siège.',
          position: 'banquette-acolyte-2',
          actions: [
            { moment: 'kyrie', signal: 'Le célébrant, au coin de l’Épître, dit *Kyrie, eleison*.', action: 'Il répond en alternant avec les autres servants.', fiche: '**Kyrie, eleison**, en alternance', position: 'banquette-acolyte-2', niveau: 'rubrique' },
            { moment: 'assis', signal: 'Le célébrant s’assied.', action: 'Il reste à sa place (assis s’il y a un siège) ; il se lève quand le célébrant se lève.', fiche: 'À sa place, assis ; se lever avec lui', position: 'banquette-acolyte-2', niveau: 'usage' }
          ]
        },
        'gloria': {
          posture: 'Debout à sa place ; assis pendant que le célébrant est assis, s’il y a un siège ; signe de croix à *Cum Sancto Spiritu*.',
          position: 'banquette-acolyte-2',
          actions: [
            { moment: 'inclinations', signal: 'Le chœur chante *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram*.', action: 'Il incline la tête.', fiche: 'Inclination de tête', position: 'banquette-acolyte-2', niveau: 'usage' }
          ]
        },
        'collecte': {
          posture: 'Debout à sa place, près de la banquette, tourné vers l’autel.',
          position: 'banquette-acolyte-2',
          actions: [
            { moment: 'oraisons', signal: 'Le célébrant chante *Oremus*.', action: 'Il incline la tête vers la croix.', fiche: 'Inclination de tête à la croix', position: 'banquette-acolyte-2', niveau: 'usage' }
          ]
        },
        'epitre': {
          posture: 'Debout à sa place (ou assis là où c’est l’usage).',
          position: 'banquette-acolyte-2',
          actions: [
            { si: { sans: ['epitre-ceremoniaire'] }, moment: 'fin-epitre', signal: 'Fin de l’épître chantée.', action: 'Il répond *Deo gratias* avec les autres servants.', fiche: '**Deo gratias**', position: 'banquette-acolyte-2', niveau: 'usage' }
          ]
        },
        'evangile': {
          posture: [
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'Debout, son chandelier en main : au milieu, *in plano*, derrière le thuriféraire pendant *Munda cor meum* ; puis à l’extrémité de l’autel, du côté de l’Évangile, tourné vers le célébrant.' },
            { texte: 'Debout, tourné vers le livre.' }
          ],
          position: [
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, texte: 'evangile-acolyte-2' },
            { texte: 'banquette-acolyte-2' }
          ],
          actions: [
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'], sans: ['epitre-ceremoniaire'] }, signal: 'Le célébrant lit le graduel.', action: 'Il va à la crédence avec le premier acolyte et prend son chandelier.', fiche: 'Chandelier pris, avec le premier acolyte', position: 'credence', niveau: 'usage', moment: 'imposition' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'], avec: ['epitre-ceremoniaire'] }, signal: 'Le célébrant se lève à la banquette.', action: 'Il va à la crédence avec le premier acolyte et prend son chandelier.', fiche: 'Chandelier pris, avec le premier acolyte', position: 'credence', niveau: 'usage', moment: 'imposition' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Le célébrant dit *Munda cor meum*.', action: 'Il se place au bas des marches, au milieu, *in plano*, derrière le thuriféraire, le premier acolyte à sa droite, derrière le cérémoniaire.', fiche: 'Au milieu, derrière le thuriféraire, premier acolyte à droite', position: 'milieu-acolyte-2', niveau: 'usage', moment: 'munda-cor' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Le célébrant va au coin de l’Évangile.', action: 'Il fait la génuflexion avec le cérémoniaire, le thuriféraire et le premier acolyte ; puis il va avec le premier acolyte jusqu’à l’extrémité de l’autel, du côté de l’Évangile, et s’y tient tourné vers le célébrant, à la gauche du premier acolyte (du côté de l’autel).', fiche: 'Génuflexion ; au bout de l’autel, côté Évangile, à gauche du premier acolyte', position: 'evangile-acolyte-2', niveau: 'usage', moment: 'annonce' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Le célébrant chante l’évangile.', action: 'Il tient son chandelier droit, tourné vers le célébrant ; il incline la tête au nom de Jésus.', fiche: false, position: 'evangile-acolyte-2', niveau: 'usage', moment: 'chant-evangile' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Fin de l’évangile.', action: 'Il répond *Laus tibi, Christe* avec les autres servants et reste à sa place pendant l’encensement du célébrant.', fiche: '**Laus tibi, Christe**', position: 'evangile-acolyte-2', niveau: 'usage', moment: 'encensement-celebrant' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Célébrant encensé.', action: 'Il revient au milieu avec le premier acolyte, derrière le thuriféraire et le cérémoniaire, dans la même disposition que pendant *Munda cor meum*, et fait la génuflexion avec eux ; puis il rapporte son chandelier à la crédence et revient à sa place.', fiche: 'Au milieu, génuflexion ; chandelier à la crédence', position: 'milieu-acolyte-2', niveau: 'usage', moment: 'retour-evangile' },
            { signal: 'Le célébrant prêche.', action: 'Il est assis à sa place, près de la banquette, et écoute le sermon.', fiche: false, position: 'banquette-acolyte-2', niveau: 'usage', moment: 'sermon' },
            { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'annonce', signal: 'Le célébrant chante l’annonce de l’évangile.', action: 'Il fait les trois petits signes de croix et incline la tête au nom de Jésus.', fiche: 'Trois petits signes de croix', position: 'banquette-acolyte-2', niveau: 'usage' },
            { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'encensement-celebrant', signal: 'Fin de l’évangile.', action: 'Il répond *Laus tibi, Christe* avec les autres servants.', fiche: '**Laus tibi, Christe**', position: 'banquette-acolyte-2', niveau: 'usage' }
          ]
        },
        'credo': {
          posture: 'Debout à sa place ; assis pendant que le célébrant est assis, s’il y a un siège.',
          position: 'banquette-acolyte-2',
          actions: [
            { moment: 'intonation', signal: 'Le célébrant fait la génuflexion de *Et incarnatus est* à *homo factus est*.', action: 'Il fait la génuflexion avec lui.', fiche: 'Génuflexion avec lui', position: 'banquette-acolyte-2', niveau: 'usage' },
            { moment: 'incarnatus', signal: 'Le chœur chante *Et incarnatus est… et homo factus est*.', action: 'Il s’agenouille, ou s’incline profondément s’il est assis.', fiche: 'À genoux, ou inclination profonde si l’on est assis', position: 'banquette-acolyte-2', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'Debout ; au coin de l’Épître pour la burette d’eau.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'suscipe', signal: 'Le célébrant offre l’hostie.', action: 'Il prend à la crédence la burette d’eau et monte au coin de l’Épître, à côté du premier acolyte.', fiche: 'Eau, au coin de l’Épître', position: 'burettes-second', niveau: 'usage' },
            { moment: 'burettes', signal: 'Le premier acolyte a présenté la burette de vin.', action: 'Il baise la burette d’eau et la présente de la main droite ; il incline la tête quand le célébrant bénit l’eau.', fiche: 'Eau de la main droite, avec baiser ; inclination de tête à la bénédiction', position: 'burettes-second', niveau: 'usage', note: 'Présenter le vin puis l’eau : rubrique. Baiser des burettes et main droite : usage courant.' },
            { moment: 'calice', signal: 'Le célébrant lui rend la burette d’eau.', action: 'Il la reprend et la baise, et la pose à la crédence.', fiche: 'Eau reprise, avec baiser', position: 'credence', niveau: 'usage' },
            { si: { rolePresent: 'thuriferaire' }, moment: 'encensement-evangile', signal: 'Le célébrant, ayant encensé les oblats et la croix, va encenser le côté de l’Évangile.', action: 'Il monte du côté de l’Évangile, ôte le missel avec son pupitre et le tient, debout sur la marche, jusqu’à ce que ce côté de l’autel soit encensé ; puis il le replace et revient à la crédence.', fiche: 'Missel ôté côté Évangile, puis replacé', position: 'coin-evangile-marches', niveau: 'usage' },
            { moment: 'encensement-celebrant', signal: 'Le célébrant se rend au coin de l’Épître pour le lavabo.', action: 'Il prend à la crédence la burette d’eau et le bassin du lavabo.', fiche: 'Eau et bassin', position: 'credence', niveau: 'usage' },
          ]
        },
        'lavabo': {
          posture: [{ si: { rolePresent: 'ceremoniaire' }, texte: 'Debout au coin de l’Épître, puis près de la crédence ; ensuite à sa place près de la banquette.' }, { si: { roleAbsent: 'ceremoniaire' }, texte: 'Debout au coin de l’Épître, puis près de la crédence ; ensuite à genoux sur la marche inférieure, côté Évangile.' }],
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'lavabo', signal: 'Le célébrant vient au coin de l’Épître pour le lavabo.', action: 'À la gauche du premier acolyte, il verse l’eau sur les doigts du célébrant en tenant le bassin dessous.', fiche: 'Eau sur les doigts, bassin dessous', position: 'burettes-second', niveau: 'usage' },
            { moment: 'retour-milieu', signal: 'Le célébrant rend le manuterge au premier acolyte.', action: 'Il rapporte la burette et le bassin à la crédence.', fiche: 'Burette et bassin à la crédence', position: 'credence', niveau: 'usage' },
            { si: { rolePresent: 'thuriferaire' }, moment: 'encensement-acolytes', signal: 'Bassin posé ; le thuriféraire vient vers les acolytes.', action: 'Debout près de la crédence, tourné vers le thuriféraire, il le salue d’une inclination de tête, reçoit un coup simple d’encensoir et le salue de nouveau.', fiche: 'Salut ; encensé : un coup simple ; salut', position: 'credence', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'encensement-acolytes', signal: 'Bassin posé (et, s’il y a de l’encens, acolytes encensés).', action: 'Il va au milieu (génuflexion *in plano*) et s’agenouille sur la marche inférieure, côté Évangile.', fiche: 'Génuflexion au milieu ; à genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'encensement-peuple', signal: 'Acolytes encensés.', action: 'Il retourne à sa place près de la banquette.', fiche: 'Retour à sa place, près de la banquette', position: 'banquette-acolyte-2', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'suscipiat', signal: 'Le célébrant s’est retourné vers l’autel après *Orate, fratres*.', action: 'Il répond *Suscipiat Dominus…* avec les autres servants.', fiche: '**Suscipiat Dominus sacrificium…**', position: 'banquette-acolyte-2', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'suscipiat', signal: 'Le célébrant s’est retourné vers l’autel après *Orate, fratres*.', action: 'Il répond *Suscipiat Dominus…* avec les autres servants.', fiche: '**Suscipiat Dominus sacrificium…**', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'preface-sanctus': {
          posture: [{ si: { rolePresent: 'ceremoniaire' }, texte: 'Debout à sa place pendant la préface ; au Sanctus, à genoux sur la marche inférieure, côté Évangile, face au canon d’autel.' }, { si: { roleAbsent: 'ceremoniaire' }, texte: 'À genoux sur la marche inférieure, côté Évangile, pendant la préface ; au Sanctus, face au canon d’autel.' }],
          position: 'marche-inf-evangile',
          actions: [
            { si: { rolePresent: 'ceremoniaire' }, moment: 'fin-preface', signal: 'Le célébrant achève la préface.', action: 'Il quitte sa place, va au milieu (génuflexion *in plano*) et s’agenouille sur la marche inférieure, côté Évangile, face au canon d’autel.', fiche: 'Génuflexion au milieu ; à genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' },
            { moment: 'sanctus', signal: 'Sanctus.', action: 'Il reste à genoux, mains jointes.', fiche: false, position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'canon-avant': { posture: 'À genoux sur la marche inférieure, côté Évangile, face au canon d’autel.', position: 'marche-inf-evangile', actions: [] },
        'consecration': {
          posture: 'À genoux sur la marche inférieure, côté Évangile ; inclination profonde aux génuflexions du célébrant.',
          position: 'marche-inf-evangile',
          actions: [
            { moment: 'elevation-hostie', signal: 'Le célébrant élève l’hostie, puis le calice.', action: 'Il regarde l’hostie (puis le calice) élevé, puis s’incline profondément pendant la génuflexion qui suit.', fiche: 'Regarder l’élévation ; inclination profonde à la génuflexion', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'canon-fin': { posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile', actions: [] },
        'pater-agnus': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { moment: 'agnus', signal: 'Le célébrant dit l’Agnus Dei.', action: 'Il se frappe la poitrine trois fois avec lui.', fiche: 'Se frapper la poitrine, trois fois', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { moment: 'communion-calice', signal: 'Le célébrant communie au précieux Sang, et des fidèles vont communier.', action: 'Profondément incliné, il dit le Confiteor avec les autres servants.', fiche: '**Confiteor**, profondément incliné', position: 'marche-inf-evangile', niveau: 'usage', note: 'Supprimé à cet endroit en 1960, mais maintenu par l’usage.' },
            { moment: 'communion-calice', signal: 'Le célébrant communie au précieux Sang, et personne ne va communier.', action: 'Il se lève, fait la génuflexion au milieu, *in plano*, et va prendre la burette d’eau à la crédence.', fiche: 'Génuflexion au milieu ; eau à la crédence', position: 'credence', niveau: 'usage', horsPlan: true }
          ]
        },
        'communion-fideles': {
          posture: 'À genoux ; à genoux sur le bord du marchepied pour communier.',
          position: 'marche-inf-evangile',
          actions: [
            { moment: 'misereatur', signal: '*Misereatur vestri*, puis *Indulgentiam*.', action: 'Il répond *Amen* deux fois, en se signant à *Indulgentiam*.', fiche: '**Amen** ; signe de croix, **Amen**', position: 'marche-inf-evangile', niveau: 'usage' },
            { si: { roleAbsent: 'thuriferaire' }, moment: 'montee', signal: 'Ils ont répondu *Amen* à *Indulgentiam*.', action: 'S’il communie, il va au milieu avec le premier acolyte (génuflexion *in plano*), monte et s’agenouille sur le bord du marchepied, du côté de l’Évangile ; il dit trois fois *Domine, non sum dignus…* et reçoit la communion, le premier acolyte tenant le plateau ; puis il retourne s’agenouiller sur la marche inférieure, côté Évangile.', fiche: 'S’il communie : génuflexion au milieu ; à genoux sur le bord du marchepied, côté Évangile ; puis retour à la marche inférieure', position: 'communion-servant-2', niveau: 'usage' },
            { si: { rolePresent: 'thuriferaire' }, moment: 'montee', signal: 'Ils ont répondu *Amen* à *Indulgentiam*.', action: 'S’il communie, il monte avec les autres servants et s’agenouille sur le bord du marchepied, dans la ligne qui va du thuriféraire (extrémité côté Épître) au cérémoniaire (extrémité côté Évangile) ; il dit trois fois *Domine, non sum dignus…* avec l’assemblée.', fiche: 'S’il communie : à genoux sur le bord du marchepied, entre le thuriféraire et le cérémoniaire', position: 'communion-servant-4', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.' },
            { si: { rolePresent: 'thuriferaire' }, moment: 'communion-servants', signal: 'Son voisin de droite, ayant communié, lui passe le plateau.', action: 'Il communie, le plateau tenu bien droit sous son menton, puis passe le plateau à son voisin de gauche.', fiche: 'Plateau sous le menton ; le passer à gauche', position: 'communion-servant-4', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'communion-fideles', signal: 'Le dernier servant, le cérémoniaire, a communié et se lève.', action: 'Il se lève avec tous les servants, qu’il ait communié ou non, et retourne s’agenouiller à sa place près de la banquette.', fiche: 'Se lever ; à genoux à sa place', position: 'banquette-acolyte-2', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.' },
            { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, moment: 'communion-fideles', signal: 'Le dernier servant, le premier acolyte, a communié et se lève.', action: 'Il se lève avec tous les servants, qu’il ait communié ou non, et retourne s’agenouiller à sa place sur la marche inférieure, côté Évangile.', fiche: 'Se lever ; à genoux sur la marche inférieure, côté Évangile', position: 'banquette-acolyte-2', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au premier acolyte, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.' },
            { moment: 'fin', signal: 'Le tabernacle est refermé.', action: 'Il se lève, fait la génuflexion au milieu, *in plano*, et va prendre la burette d’eau à la crédence.', fiche: 'Génuflexion au milieu ; eau à la crédence', position: 'credence', niveau: 'usage', note: 'On se relève une fois le tabernacle refermé (règle générale).' }
          ]
        },
        'ablutions': {
          posture: 'Debout : au coin de l’Épître avec la burette d’eau, puis pour porter le voile et présenter la bourse.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'ablutions', signal: 'Le célébrant va au coin de l’Épître et tient ses doigts au-dessus du calice.', action: 'Côte à côte avec le premier acolyte, quand celui-ci a versé le vin, il verse l’eau et s’arrête quand le célébrant relève les doigts.', fiche: 'Eau sur les doigts, après le vin', position: 'burettes-second', niveau: 'usage' },
            { moment: 'retour', signal: 'Eau versée.', action: 'Il pose la burette d’eau à la crédence, en même temps que le premier acolyte pose la sienne.', fiche: 'Eau à la crédence', position: 'credence', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Burettes posées.', action: 'Il va au milieu avec le premier acolyte, à sa gauche, et fait la génuflexion *in plano* avec lui ; le premier passe devant lui pour monter du côté de l’Évangile ; il monte ensuite du côté de l’Épître.', fiche: 'Génuflexion au milieu, à gauche du premier acolyte ; monter côté Épître', position: 'coin-epitre-marches', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Arrivé au voile, posé côté Épître.', action: 'Il prend le [[voile-calice|voile]] par les coins supérieurs et croise les bras, de sorte que la croix du voile reste tournée vers le peuple ; il descend en même temps que le premier acolyte et, au bas des marches, se retourne vers l’autel et décroise les bras.', fiche: 'Voile pris par les coins, bras croisés ; descendre, se tourner vers l’autel, décroiser les bras', position: 'bas-cote-epitre', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Bras décroisés.', action: 'Il passe au milieu en croisant le premier acolyte, qui passe devant lui, fait la génuflexion *in plano* et monte à la gauche du célébrant.', fiche: 'Laisser passer le premier acolyte ; génuflexion *in plano* ; monter à sa gauche', position: 'marchepied-gauche', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'retour', signal: 'Burette posée.', action: 'Il monte au coin de l’Épître prendre le voile plié, descend, fait la génuflexion au milieu, *in plano*, et monte à la gauche du célébrant.', fiche: 'Voile, à sa gauche (génuflexion au milieu)', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'voile', signal: 'Arrivé à la gauche du célébrant.', action: 'Il pose le voile à plat sur l’autel, ouvre la [[bourse]] et la repose ouverte pour le corporal ; il donne le voile au célébrant, puis, quand le calice est couvert, la bourse.', fiche: 'Voile posé ; bourse ouverte, puis voile, puis bourse', position: 'marchepied-gauche', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'fin', signal: 'Bourse posée sur le calice.', action: 'Il salue le célébrant d’une inclination de tête, descend et s’agenouille sur la marche inférieure, côté Évangile.', fiche: 'Inclination de tête ; à genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'fin', signal: 'Bourse posée sur le calice.', action: 'Il salue le célébrant d’une inclination de tête, descend, fait la génuflexion au milieu, *in plano*, et retourne à sa place près de la banquette.', fiche: 'Inclination de tête ; génuflexion au milieu ; retour à sa place', position: 'banquette-acolyte-2', niveau: 'usage' }
          ]
        },
        'postcommunion': { posture: [{ si: { rolePresent: 'ceremoniaire' }, texte: 'À sa place près de la banquette ; debout pendant les oraisons là où c’est l’usage.' }, { si: { roleAbsent: 'ceremoniaire' }, texte: 'À genoux sur la marche inférieure, côté Évangile ; debout pendant les oraisons là où c’est l’usage.' }], position: 'banquette-acolyte-2', actions: [] },
        'renvoi-benediction': {
          posture: 'À genoux pour la bénédiction, à sa place.',
          position: 'banquette-acolyte-2',
          actions: [
            { moment: 'benediction', signal: 'Le célébrant bénit le peuple.', action: 'Il se signe et répond *Amen*.', fiche: 'Signe de croix ; **Amen**', position: 'banquette-acolyte-2', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'banquette-acolyte-2',
          actions: [
            { moment: 'initium', signal: 'Le célébrant, au coin de l’Évangile, dit *Dominus vobiscum*.', action: 'Il se lève et répond avec les autres servants *Et cum spiritu tuo* et *Gloria tibi, Domine*.', fiche: 'Debout ; **Et cum spiritu tuo** ; trois petits signes de croix, **Gloria tibi, Domine**', position: 'banquette-acolyte-2', niveau: 'rubrique' },
            { moment: 'verbum-caro', signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il fait la génuflexion en même temps.', fiche: 'Génuflexion', position: 'banquette-acolyte-2', niveau: 'rubrique' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il répond *Deo gratias* et reprend son chandelier à la crédence. Il se place au bas des marches, du côté de l’Évangile.', fiche: '**Deo gratias** ; chandelier ; au bas des marches, côté Évangile', position: 'bas-cote-evangile', niveau: 'usage' },
            { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il répond *Deo gratias*. Il se place au bas des marches, du côté de l’Évangile.', fiche: '**Deo gratias** ; au bas des marches, côté Évangile', position: 'bas-cote-evangile', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes ou tenant le chandelier.',
          position: 'bas-cote-evangile',
          actions: [
            { si: { eveque: true }, moment: 'reverence', signal: 'Le célébrant, au bas des marches, salue l’évêque.', action: 'Il reste à sa place pendant ce salut, puis part avec le cortège, avant l’évêque.', fiche: 'Rester en place ; sortir avant l’évêque', position: 'bas-cote-evangile', niveau: 'usage' },
            { moment: 'reverence', signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* en même temps, puis reprend sa place dans la procession et rentre à la sacristie.', fiche: 'Génuflexion *in plano* ; départ en procession', position: 'bas-cote-evangile', niveau: 'usage' },
            { moment: 'sacristie', signal: 'Arrivés à la sacristie.', action: 'Il s’incline vers la croix avec tous, se signe à la bénédiction et répond *Amen*.', fiche: 'Salut de la croix ; signe de croix, **Amen**', position: 'sacristie', niveau: 'usage' },
            { moment: 'fin', signal: 'Bénédiction reçue.', action: 'Il éteint son chandelier (s’il en porte), aide à éteindre les cierges de l’autel et quitte le surplis.', fiche: 'Chandelier et cierges éteints', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       CÉRÉMONIAIRE (messe chantée, à partir de 4 servants)
       Dans la configuration sans évêque, il n'est présent qu'avec le
       thuriféraire : ses actions supposent donc l'encens.
       ===================================================================== */
    'ceremoniaire': {
      resume: 'Le cérémoniaire dirige la cérémonie et assiste le célébrant de près : il reçoit et rend la barrette, l’accompagne à la banquette, lui indique les textes au missel, présente la navette et l’encensoir, transporte le missel et tient le plateau de communion. Il donne aux autres servants les signaux convenus.',
      vetements: 'Soutane et [[surplis]].',
      objets: [{ si: { sans: ['aspersion'] }, texte: 'Aucun en entrant. Il prépare le missel et vérifie la crédence avant la messe.' }, { si: { avec: ['aspersion'] }, texte: 'Le [[benitier|bénitier]] et l’aspersoir en entrant. Il prépare le missel et vérifie la crédence avant la messe.' }],
      placeDebut: 'Sacristie, immédiatement devant le célébrant.',
      attention: [
        'Il connaît toute la cérémonie et prévient chaque mouvement par un signe discret (inclination, geste de la main), sans parler.',
        'Il se tient près du célébrant sans le gêner : à sa droite aux prières au bas de l’autel, au missel du côté de l’Épître et pour l’encensement ; à partir de son propre encensement, à l’offertoire, à sa gauche, du côté de l’Évangile, pour tourner les pages, et à genoux à sa gauche sur le marchepied à la consécration.',
        'C’est toujours lui qui encense le célébrant : après l’encensement de l’autel à l’introït, après l’évangile et à l’offertoire.',
        { si: { eveque: true }, texte: 'Il encense le célébrant de deux coups doubles seulement ; à l’offertoire, il encense ensuite l’évêque, à son siège, de trois coups doubles (une seule fois pendant la messe).' },
        'Il ne touche jamais le calice à mains nues : il le porte de la main gauche avec des gants blancs ou un linge, la main droite sur la bourse.',
        'Il présente la cuiller de la navette en disant *Benedicite, pater reverende* et remet l’encensoir au célébrant : le haut des chaînes dans sa main gauche, le bas des chaînes dans sa main droite, avec les baisers d’usage (en le remettant, l’encensoir puis la main ; en le recevant, la main puis l’encensoir).',
        'Avant l’encensement et la consécration, rien ne doit rester sur l’autel que ce qui sert à la messe : missels des fidèles, partitions et papillons adhésifs sont ôtés ; les papillons d’une messe de dévotion peuvent être glissés sous le missel pendant la consécration.',
        'Il veille au chemin le plus court pour aller à la banquette et au plus long pour en revenir, et avertit le célébrant de se lever à *Cum Sancto Spiritu* et à *Et vitam venturi*.',
        'Génuflexion toujours *in plano* quand il passe devant le milieu, sauf quand il accompagne le célébrant sur le marchepied : il fait alors la génuflexion avec lui sur le marchepied.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée du célébrant.', action: 'Il revêt la soutane et le surplis, marque le missel (introït, oraisons, épître, évangile, préface, communion, postcommunion), le pose fermé au coin de l’Épître et vérifie la crédence, les cierges et l’encensoir ; il fait ôter de l’autel tout ce qui gênerait l’encensement et la consécration (missels des fidèles, partitions, papillons adhésifs). Le calice préparé reste à la crédence ; s’il n’y aura ni Credo ni sermon, il le pose dès maintenant sur l’autel, corporal étendu.', fiche: 'Missel marqué, fermé au coin de l’Épître ; crédence, cierges, encensoir ; calice à la crédence (sur l’autel, sans Credo ni sermon)', position: 'coin-epitre-marches', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, signal: 'Missel préparé.', action: 'Il fait préparer le bénitier rempli d’eau bénite et l’aspersoir, que le thuriféraire portera dans la procession ; il dépose à la banquette la chasuble et le manipule du célébrant et prépare le livre (ou le carton) des versets et de l’oraison.', fiche: 'Bénitier et aspersoir ; chasuble et manipule à la banquette ; livre des versets', position: 'banquette', niveau: 'usage' },
            { si: { sans: ['aspersion'] }, signal: 'Le célébrant s’habille.', action: 'Il l’aide à revêtir les ornements, puis lui présente la barrette.', fiche: false, position: 'sacristie', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, signal: 'Le célébrant s’habille.', action: 'Il l’aide à revêtir les ornements et agrafe la chape, puis lui présente la barrette.', fiche: 'Aide à l’habillement ; chape agrafée', position: 'sacristie', niveau: 'usage' },
            { signal: 'Tous sont prêts, chacun à sa place dans la procession.', action: 'Il donne le signal par une inclination à la croix de la sacristie, que tous font avec lui ; puis il fait signe au thuriféraire de partir.', fiche: 'Salut de la croix ; faire partir le thuriféraire', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-epitre',
          actions: [
            { moment: 'depart', signal: 'La procession part.', action: 'Il marche immédiatement devant le célébrant, mains jointes.', fiche: false, position: 'bas-milieu', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la droite du célébrant, reçoit la barrette, fait la génuflexion *in plano* avec lui et va la poser sur la banquette ; il revient s’agenouiller sur la marche inférieure à la gauche du célébrant pour l’aspersion, le thuriféraire (avec le bénitier) étant à sa droite.', fiche: 'À sa droite : barrette reçue, génuflexion *in plano* ; barrette à la banquette ; à genoux à sa gauche', position: 'bas-evangile', niveau: 'usage' },
            { si: { sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la droite du célébrant, reçoit la barrette (baisers d’usage là où on les fait) et fait la génuflexion *in plano* avec lui ; il porte la barrette à la banquette et revient s’agenouiller *in plano* à la droite du célébrant.', fiche: 'À sa droite : barrette reçue, génuflexion *in plano* ; barrette à la banquette ; à genoux à sa droite', position: 'bas-epitre', niveau: 'usage', note: 'À droite du célébrant ; les acolytes se tiennent près de la banquette.' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Génuflexion faite au bas des marches.', action: 'Il salue l’évêque d’une inclination de tête.', fiche: 'Inclination de tête à l’évêque', position: 'bas-epitre', niveau: 'usage' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux *in plano*, à droite du célébrant et un peu en arrière.',
          position: 'bas-epitre',
          actions: [
            { moment: 'debut', signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'Il se signe avec lui et répond, avec les autres servants, à l’antienne, au psaume et aux versets ; au Confiteor, il se tourne un peu vers le célébrant pour *Misereatur tui*, puis dit le sien profondément incliné ; il se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.', fiche: 'Réponses ; **Confiteor** incliné, vers lui à **tibi, pater** et **te, pater**', position: 'bas-epitre', niveau: 'rubrique' },
            { moment: 'montee', signal: 'Le célébrant dit *Oremus* et monte à l’autel.', action: 'Il soulève légèrement le bas de l’aube à la première marche, monte avec lui et se tient à sa droite, un peu en arrière, sur le marchepied ; il fait signe au thuriféraire de monter.', fiche: 'Monter à sa droite ; signe au thuriféraire', position: 'marchepied-droite', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout : à la droite du célébrant pour l’encensement et l’introït ; *in plano*, au bas des marches du côté de l’Épître, pendant le Kyrie récité ; près de la banquette quand le célébrant est assis.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'imposition', signal: 'Le célébrant a baisé l’autel ; le thuriféraire est arrivé.', action: 'Il prend la navette (du naviculaire ou du thuriféraire), l’ouvre, présente la cuiller au célébrant en disant *Benedicite, pater reverende* et lui tient la navette ouverte ; il reprend la cuiller, ferme la navette et la rend.', fiche: 'Cuiller : **Benedicite, pater reverende** ; navette ouverte', position: 'encens-ceremoniaire', niveau: 'usage' },
            { moment: 'encensement-autel', signal: 'Encens béni.', action: 'Il reçoit l’encensoir du thuriféraire et le remet au célébrant, le haut des chaînes dans sa main gauche, le bas dans sa main droite, avec les baisers d’usage (le haut des chaînes, puis la main du célébrant).', fiche: 'Encensoir remis : haut des chaînes dans sa main gauche, bas dans la droite', position: 'encens-ceremoniaire', niveau: 'usage', note: 'En recevant l’encensoir, il baise la main puis l’encensoir.' },
            { moment: 'encensement-autel', signal: 'Le célébrant encense la croix et l’autel.', action: 'Il l’accompagne à sa droite, le thuriféraire à sa gauche. Aux génuflexions (ou inclinations) du célébrant, il pose la main sous son coude droit. Si la chasuble est de forme « violon », il n’y touche pas ; si elle est ample, il en soulève légèrement le bord. Il fait les révérences avec lui ; le premier acolyte ôte et replace le missel.', fiche: 'À sa droite, main sous le coude aux génuflexions', position: 'marchepied-droite', niveau: 'usage' },
            { si: { eveque: false }, moment: 'encensement-celebrant', signal: 'Le célébrant arrive au coin de l’Épître.', action: 'Il reçoit l’encensoir (en baisant la main du célébrant, puis l’encensoir) et, tourné vers le célébrant, l’encense de trois coups doubles, en s’inclinant avant et après ; il rend l’encensoir au thuriféraire, puis se tient à la droite du célébrant au missel et lui indique l’introït.', fiche: 'Encensoir reçu ; l’encenser : trois coups doubles ; introït indiqué', position: 'coin-epitre-marchepied', niveau: 'usage', note: 'Le cérémoniaire encense toujours le célébrant.' },
            { si: { eveque: true }, moment: 'encensement-celebrant', signal: 'Le célébrant arrive au coin de l’Épître.', action: 'Il reçoit l’encensoir (en baisant la main du célébrant, puis l’encensoir) et, tourné vers le célébrant, l’encense de deux coups doubles, en s’inclinant avant et après ; il rend l’encensoir au thuriféraire, puis se tient à la droite du célébrant au missel et lui indique l’introït.', fiche: 'Encensoir reçu ; l’encenser : deux coups doubles ; introït indiqué', position: 'coin-epitre-marchepied', niveau: 'usage', note: 'Le cérémoniaire encense toujours le célébrant.' },
            { moment: 'kyrie', signal: 'Le célébrant a lu l’introït et commence le Kyrie.', action: 'Il descend se tenir debout *in plano*, au bas des marches du côté de l’Épître, mains jointes, et répond en alternant, avec les autres servants.', fiche: 'Au bas des marches, côté Épître : réponses', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'assis', signal: 'Le célébrant va s’asseoir.', action: 'Il le précède à la banquette par le chemin le plus court, relève la chasuble sur le dossier pour qu’il ne s’assoie pas dessus, lui présente la barrette quand il est assis, puis se tient debout à sa droite, mains jointes.', fiche: 'Le précéder ; chasuble relevée ; barrette ; debout à sa droite', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'retour', signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il avertit le célébrant d’une inclination, reçoit la barrette, la pose sur la banquette et l’accompagne par le chemin le plus long ; au bas des marches, il fait la génuflexion avec lui et reste debout *in plano*, du côté de l’Épître, pendant le Gloria ; s’il n’y a pas de Gloria, il monte à sa droite au missel.', fiche: 'L’avertir ; barrette ; retour par le plus long, génuflexion ; au bas des marches, côté Épître (sans Gloria : au missel)', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'gloria': {
          posture: 'Debout : *in plano*, au bas des marches du côté de l’Épître, pendant que le célébrant récite le Gloria ; près de la banquette pendant qu’il est assis.',
          position: 'pres-banquette',
          actions: [
            { moment: 'intonation', signal: 'Le célébrant chante l’intonation du Gloria.', action: 'Il se tient debout *in plano*, au bas des marches du côté de l’Épître, mains jointes, et incline la tête avec le célébrant à *Deo*, *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe* et *Suscipe deprecationem nostram*.', fiche: 'Au bas des marches, côté Épître ; inclination de tête avec lui', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'assis', signal: 'Gloria achevé à voix basse.', action: 'Il accompagne le célébrant à la banquette par le chemin le plus court, relève la chasuble, présente la barrette et se tient debout à sa droite.', fiche: 'L’accompagner ; chasuble relevée ; barrette ; debout à sa droite', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'inclinations', signal: 'Le chœur chante *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram*.', action: 'Il incline la tête vers l’autel, et avertit au besoin le célébrant de se découvrir.', fiche: 'Inclination de tête ; l’avertir de se découvrir', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'retour', signal: 'Le chœur commence *Cum Sancto Spiritu*.', action: 'Il se signe ; il avertit le célébrant, reçoit la barrette et l’accompagne par le chemin le plus long jusqu’au missel, où il se tient à sa droite.', fiche: 'Signe de croix ; l’avertir ; barrette ; retour par le plus long, au missel', position: 'coin-epitre-marchepied', niveau: 'usage' }
          ]
        },
        'collecte': {
          posture: 'Debout à la droite du célébrant, au missel.',
          position: 'coin-epitre-marchepied',
          actions: [
            { moment: 'oraisons', signal: 'Le célébrant chante les oraisons.', action: 'Il lui indique les oraisons au missel et tourne les pages ; il incline la tête à *Oremus* et au nom de Jésus.', fiche: 'Au missel : oraisons, pages ; inclination de tête à *Oremus*', position: 'coin-epitre-marchepied', niveau: 'usage' }
          ]
        },
        'epitre': {
          posture: [
            { si: { avec: ['epitre-ceremoniaire'] }, texte: 'Debout : *in plano*, côté Épître, à distance de l’autel, pour chanter l’épître ; puis à la droite du célébrant, au missel.' },
            { texte: 'Debout à la droite du célébrant, au missel.' }
          ],
          position: [
            { si: { avec: ['epitre-ceremoniaire'] }, texte: 'lieu-epitre' },
            { texte: 'coin-epitre-marchepied' }
          ],
          actions: [
            { si: { sans: ['epitre-ceremoniaire'] }, moment: 'epitre', signal: 'Le célébrant chante l’épître.', action: 'Il reste à sa droite et tourne la page au besoin.', fiche: 'À sa droite, au missel', position: 'coin-epitre-marchepied', niveau: 'usage' },
            { si: { sans: ['epitre-ceremoniaire'] }, moment: 'fin-epitre', signal: 'Fin de l’épître chantée.', action: 'Il répond *Deo gratias* avec les autres servants ; pendant que le célébrant lit le graduel, il fait signe au thuriféraire de venir.', fiche: '**Deo gratias** ; signe au thuriféraire', position: 'coin-epitre-marchepied', niveau: 'usage' },
            { si: { avec: ['epitre-ceremoniaire'] }, moment: 'derniere-oraison', signal: 'Le célébrant chante la dernière oraison.', action: 'Il prend à la crédence le livre des leçons ([[epistolier|épistolier]], sinon le second missel posé sur la crédence, sinon un missel des fidèles), va au milieu du chœur, fait la génuflexion et s’incline vers le célébrant ; puis il va à la place où l’on chante l’épître, *in plano*, côté Épître, à distance de l’autel, et attend que le célébrant soit assis.', fiche: 'Livre des leçons ; génuflexion au milieu, salut au célébrant ; *in plano*, côté Épître', position: 'lieu-epitre', niveau: 'rubrique', note: 'L’inclination vers le célébrant après la génuflexion est un usage.' },
            { si: { avec: ['epitre-ceremoniaire'] }, moment: 'epitre', signal: 'Le célébrant est assis à la banquette.', action: 'Il chante l’épître, le livre tenu ouvert devant lui. Il ne va pas ensuite recevoir la bénédiction du célébrant, et l’on ne répond pas *Deo gratias*.', fiche: 'Épître chantée, sans bénédiction ni *Deo gratias*', position: 'lieu-epitre', niveau: 'rubrique' },
            { si: { avec: ['epitre-ceremoniaire'] }, moment: 'fin-epitre', signal: 'Épître chantée.', action: 'Il revient au milieu, fait la génuflexion et s’incline vers le célébrant, puis rapporte le livre à la crédence.', fiche: 'Génuflexion au milieu, salut au célébrant ; livre à la crédence', position: 'bas-milieu', positionApres: 'credence', niveau: 'rubrique', note: 'L’inclination vers le célébrant après la génuflexion est un usage.' },
            { si: { avec: ['epitre-ceremoniaire'] }, moment: 'graduel', signal: 'Le célébrant est revenu au coin de l’Épître.', action: 'Il monte à sa droite au missel pendant qu’il lit le graduel, et fait signe au thuriféraire de venir.', fiche: 'À sa droite, au missel ; signe au thuriféraire', position: 'coin-epitre-marchepied', niveau: 'usage' }
          ]
        },
        'evangile': {
          posture: 'Debout. Pour l’imposition de l’encens, à la droite du célébrant, côte à côte avec le thuriféraire ; pendant *Munda cor meum*, au milieu, *in plano*, le missel en main ; pendant l’évangile, *in plano*, du côté de l’Évangile, à la droite du thuriféraire.',
          position: 'evangile-ceremoniaire',
          actions: [
            { si: { rolePresent: 'naviculaire' }, signal: 'Le célébrant est au milieu de l’autel ; le thuriféraire est monté.', action: 'Il se tient à la droite du célébrant, côte à côte avec le thuriféraire : le thuriféraire du côté de l’autel, lui du côté de la nef ; le naviculaire est juste derrière eux. Il prend la navette du naviculaire, l’ouvre, présente la cuiller au célébrant en disant *Benedicite, pater reverende* et lui tient la navette ouverte ; il reprend la cuiller, ferme la navette et la rend.', fiche: 'À sa droite : cuiller et navette, comme à l’introït', position: 'encens-ceremoniaire', niveau: 'usage', moment: 'imposition' },
            { si: { roleAbsent: 'naviculaire' }, signal: 'Le célébrant est au milieu de l’autel ; le thuriféraire est monté.', action: 'Il se tient à la droite du célébrant, côte à côte avec le thuriféraire : le thuriféraire du côté de l’autel, lui du côté de la nef. Il prend la navette du thuriféraire, l’ouvre, présente la cuiller au célébrant en disant *Benedicite, pater reverende* et lui tient la navette ouverte ; il reprend la cuiller, ferme la navette et la rend.', fiche: 'À sa droite : cuiller et navette, comme à l’introït', position: 'encens-ceremoniaire', niveau: 'usage', moment: 'imposition' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Encens béni ; le célébrant dit *Munda cor meum*.', action: 'Il va au coin de l’Épître, prend le missel avec son pupitre, descend et se tient au bas des marches, au milieu, *in plano*, le missel en main, tourné vers l’autel ; le thuriféraire est à sa gauche, les acolytes avec leurs chandeliers derrière eux.', fiche: 'Missel pris ; au milieu, *in plano*, thuriféraire à gauche, acolytes derrière', position: 'milieu-ceremoniaire', niveau: 'usage', moment: 'munda-cor' },
            { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Encens béni ; le célébrant dit *Munda cor meum*.', action: 'Il va au coin de l’Épître, prend le missel avec son pupitre, descend et se tient au bas des marches, au milieu, *in plano*, le missel en main, tourné vers l’autel ; le thuriféraire est à sa gauche.', fiche: 'Missel pris ; au milieu, *in plano*, thuriféraire à gauche', position: 'milieu-ceremoniaire', niveau: 'usage', moment: 'munda-cor' },
            { signal: 'Le célébrant va au coin de l’Évangile.', action: 'Il fait la génuflexion avec ceux qui l’entourent, monte au coin de l’Évangile et pose le missel de biais, tourné vers le milieu de l’autel ; puis il redescend *in plano* et se place à la droite du thuriféraire.', fiche: 'Génuflexion ; missel au coin de l’Évangile ; à droite du thuriféraire', position: 'coin-evangile-marches', niveau: 'usage', moment: 'annonce' },
            { signal: 'Le chœur a répondu *Gloria tibi, Domine*.', action: 'Il reçoit l’encensoir du thuriféraire, monte à la droite du célébrant et le lui remet, avec les baisers d’usage (le haut des chaînes, puis la main du célébrant). Après l’encensement du livre, il reprend l’encensoir, redescend, le rend au thuriféraire et se place à sa droite.', fiche: 'Encensoir remis ; repris après l’encensement du livre', position: 'evangile-droite-celebrant', niveau: 'usage', moment: 'encensement-livre' },
            { signal: 'Le célébrant chante l’évangile.', action: 'Debout *in plano*, à la droite du thuriféraire, mains jointes, tourné vers le livre, il incline la tête au nom de Jésus.', fiche: false, position: 'evangile-ceremoniaire', niveau: 'usage', moment: 'chant-evangile' },
            { si: { eveque: false }, signal: 'Fin de l’évangile.', action: 'Il répond *Laus tibi, Christe*. Quand le célébrant a baisé le livre, il reçoit l’encensoir du thuriféraire et, sans changer de place, encense le célébrant de trois coups doubles, en s’inclinant avant et après ; puis il rend l’encensoir.', fiche: '**Laus tibi, Christe** ; l’encenser de sa place : trois coups doubles', position: 'evangile-ceremoniaire', niveau: 'usage', moment: 'encensement-celebrant', note: 'Le cérémoniaire encense toujours le célébrant.' },
            { si: { eveque: true }, signal: 'Fin de l’évangile.', action: 'Il répond *Laus tibi, Christe*. Quand le chapelain a pris le livre pour le porter à l’évêque, il reçoit l’encensoir du thuriféraire et, sans changer de place, encense le célébrant de deux coups doubles, en s’inclinant avant et après ; puis il rend l’encensoir.', fiche: '**Laus tibi, Christe** ; après l’évêque, l’encenser de sa place : deux coups doubles', position: 'evangile-ceremoniaire', niveau: 'usage', moment: 'encensement-celebrant', note: 'Le cérémoniaire encense toujours le célébrant.' },
            { si: { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Célébrant encensé.', action: 'Il revient au milieu avec le thuriféraire, à sa gauche, et les acolytes derrière eux, dans la même disposition que pendant *Munda cor meum* ; ils font ensemble la génuflexion *in plano*.', fiche: 'Au milieu, avec le thuriféraire et les acolytes : génuflexion', position: 'milieu-ceremoniaire', niveau: 'usage', moment: 'retour-evangile' },
            { si: { aucunDesRoles: ['naviculaire', 'porte-flambeau-1'] }, signal: 'Célébrant encensé.', action: 'Il revient au milieu avec le thuriféraire, à sa gauche, dans la même disposition que pendant *Munda cor meum* ; ils font ensemble la génuflexion *in plano*.', fiche: 'Au milieu, avec le thuriféraire : génuflexion', position: 'milieu-ceremoniaire', niveau: 'usage', moment: 'retour-evangile' },
            { moment: 'sermon', signal: 'Le célébrant s’apprête à prêcher : il a posé le manipule sur le missel.', action: 'Il ne monte pas à l’autel : il attend au bas des marches, au milieu, que le célébrant en descende ; il fait la révérence avec lui, lui présente la barrette et l’accompagne au pupitre ; puis il va s’asseoir à sa place, près de la banquette, pendant le sermon.', fiche: 'Au bas des marches : révérence, barrette ; l’accompagner au pupitre', position: 'bas-milieu', positionApres: 'pres-banquette', niveau: 'usage', note: 'Le sermon ne fait pas partie du rite ; le plus souvent, le célébrant prêche à un pupitre (ou en chaire), rarement à l’autel. La place du pupitre dépend de l’église.' },
            { signal: 'S’il n’y a pas de Credo : le célébrant commence le sermon.', action: 'Il apporte le calice à l’autel comme il le fait d’ordinaire pendant le Credo (voir « Credo »).', fiche: 'Calice à l’autel, comme au Credo', position: 'milieu-marchepied', niveau: 'usage', note: 'Sans Credo ni sermon, le calice est posé sur l’autel avant la messe.', horsPlan: true }
          ]
        },
        'credo': {
          posture: 'Debout : *in plano*, au bas des marches du côté de l’Épître, pendant que le célébrant récite le Credo ; près de la banquette pendant qu’il est assis.',
          position: 'pres-banquette',
          actions: [
            { signal: 'Sermon achevé.', action: 'Il rejoint le célébrant au pupitre et l’accompagne au bas des marches, au milieu ; il reçoit la barrette et fait la révérence avec lui ; le célébrant monte seul à l’autel ; il va au bas des marches du côté de l’Épître.', fiche: 'Barrette ; révérence avec lui ; au bas des marches, côté Épître', position: 'bas-milieu', positionApres: 'bas-cote-epitre', niveau: 'usage', moment: 'reprise-ornements' },
            { moment: 'intonation', signal: 'Le célébrant récite le Credo à voix basse.', action: 'Il se tient debout *in plano*, au bas des marches du côté de l’Épître, mains jointes ; il incline la tête avec le célébrant à *Deum*, *Jesum Christum* et *simul adoratur*, et fait la génuflexion avec lui de *Et incarnatus est* à *homo factus est*.', fiche: 'Au bas des marches, côté Épître ; inclination de tête et génuflexion avec lui', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'assis', signal: 'Credo achevé à voix basse.', action: 'Il accompagne le célébrant à la banquette, relève la chasuble, présente la barrette et se tient debout à sa droite.', fiche: 'L’accompagner ; chasuble relevée ; barrette ; debout à sa droite', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'calice', signal: 'Le célébrant est assis ; le chœur chante le Credo.', action: 'Il va à la crédence et prend le calice préparé (voile et bourse dessus), le calice tenu de la main gauche par le nœud, avec des gants blancs ou, à défaut, un linge (manuterge ou autre) pour ne pas le toucher à mains nues, la main droite posée sur la bourse, croix vers l’avant. Il le porte à l’autel en faisant la génuflexion *in plano* au milieu, monte, pose le calice du côté de l’Évangile, tire le corporal de la bourse, l’étend au milieu, y place le calice voilé et dresse la bourse du côté de l’Évangile. Puis il redescend (génuflexion *in plano*) et revient près de la banquette.', fiche: 'Calice à l’autel (génuflexion au milieu) : corporal étendu, bourse côté Évangile ; génuflexion au milieu', position: 'milieu-marchepied', niveau: 'usage' },
            { moment: 'incarnatus', signal: 'Le chœur chante *Et incarnatus est… et homo factus est*.', action: 'Il s’agenouille sur place (ou s’incline profondément), et avertit le célébrant de se découvrir.', fiche: 'À genoux, ou inclination profonde ; l’avertir de se découvrir', position: 'pres-banquette', niveau: 'usage' },
            { moment: 'retour', signal: 'Le chœur commence *Et vitam venturi saeculi*.', action: 'Il avertit le célébrant, reçoit la barrette et l’accompagne par le chemin le plus long au milieu de l’autel, où il se tient à sa droite.', fiche: 'L’avertir ; barrette ; retour par le plus long, à sa droite', position: 'marchepied-droite', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'Debout à la droite du célébrant.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'suscipe', signal: 'Le célébrant découvre le calice et lui tend le voile.', action: 'Il reçoit le [[voile-calice|voile]], le plie en trois et le pose sur l’autel, du côté de l’Épître, hors du corporal.', fiche: 'Voile plié, posé sur l’autel, côté Épître', position: 'marchepied-droite', niveau: 'usage' },
            { moment: 'imposition', signal: 'Le célébrant a dit *Veni, sanctificator* ; le thuriféraire est arrivé.', action: 'Il présente la navette pour l’imposition de l’encens, puis remet l’encensoir au célébrant, avec les baisers d’usage.', fiche: 'Navette, puis encensoir', position: 'encens-ceremoniaire', niveau: 'usage' },
            { moment: 'encensement-oblats', signal: 'Le célébrant encense les oblats, la croix et l’autel.', action: 'Il l’accompagne à sa droite comme à l’introït (main sous le coude aux génuflexions, chasuble soulevée si sa forme l’exige), le thuriféraire à sa gauche ; le second acolyte ôte et replace le missel, alors du côté de l’Évangile.', fiche: 'À sa droite, comme à l’introït', position: 'marchepied-droite', niveau: 'usage' },
            { si: { eveque: false }, moment: 'encensement-celebrant', signal: 'Le célébrant arrive au coin de l’Épître et lui rend l’encensoir.', action: 'Il reçoit l’encensoir (en baisant la main du célébrant, puis l’encensoir) et, tourné vers le célébrant, l’encense de trois coups doubles, en s’inclinant avant et après.', fiche: 'L’encenser : trois coups doubles', position: 'coin-epitre-marches', niveau: 'usage', note: 'Le cérémoniaire encense le célébrant à l’offertoire.' },
            { si: { eveque: true }, moment: 'encensement-celebrant', signal: 'Le célébrant arrive au coin de l’Épître et lui rend l’encensoir.', action: 'Il reçoit l’encensoir (en baisant la main du célébrant, puis l’encensoir) et, tourné vers le célébrant, l’encense de deux coups doubles, en s’inclinant avant et après.', fiche: 'L’encenser : deux coups doubles', position: 'coin-epitre-marches', niveau: 'usage', note: 'Le cérémoniaire encense le célébrant à l’offertoire.' },
            { si: { eveque: true }, moment: 'encensement-eveque', signal: 'Célébrant encensé.', action: 'Il descend, va au milieu (génuflexion *in plano*) et se rend devant l’évêque ; il s’incline profondément, l’encense de trois coups doubles et s’incline de nouveau ; puis il revient au milieu (génuflexion *in plano*).', fiche: 'Génuflexion au milieu ; évêque encensé : trois coups doubles, inclination profonde avant et après ; génuflexion au milieu', position: 'siege-eveque', niveau: 'usage', note: 'Évêque encensé une seule fois, après l’oblation, de trois coups, par le cérémoniaire.' },
            { si: { eveque: false }, moment: 'encensement-ceremoniaire', signal: 'Célébrant encensé.', action: 'Il rend l’encensoir au thuriféraire ; ils vont ensemble au milieu et font la génuflexion *in plano* ; puis il monte à l’autel du côté de l’Évangile, à la gauche de la place du célébrant, qu’il ne quittera plus jusqu’à la communion, et se tourne vers le thuriféraire.', fiche: 'Encensoir rendu ; génuflexion au milieu ; au missel, à sa gauche, jusqu’à la communion', position: 'marchepied-gauche', niveau: 'usage' },
            { si: { eveque: true }, moment: 'encensement-ceremoniaire', signal: 'Célébrant et évêque encensés.', action: 'Il rend l’encensoir au thuriféraire ; ils vont ensemble au milieu et font la génuflexion *in plano* ; puis il monte à l’autel du côté de l’Évangile, à la gauche de la place du célébrant, qu’il ne quittera plus jusqu’à la communion, et se tourne vers le thuriféraire.', fiche: 'Encensoir rendu ; génuflexion au milieu ; au missel, à sa gauche, jusqu’à la communion', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'encensement-ceremoniaire', signal: 'Le thuriféraire le salue.', action: 'Il rend le salut d’une inclination de tête, reçoit un coup simple d’encensoir et salue de nouveau.', fiche: 'Salut ; encensé : un coup simple ; salut', position: 'marchepied-gauche', niveau: 'usage' }
          ]
        },
        'lavabo': {
          posture: 'Debout du côté de l’Évangile, à la gauche de la place du célébrant, près du missel.',
          position: 'marchepied-gauche',
          actions: [
            { moment: 'lavabo', signal: 'Les acolytes font le lavabo.', action: 'Il se tient du côté de l’Évangile, près du missel, mains jointes, et attend le retour du célébrant au milieu.', fiche: false, position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'suscipiat', signal: 'Le célébrant s’est retourné vers l’autel après *Orate, fratres*.', action: 'Il répond *Suscipiat Dominus…* avec les autres servants.', fiche: '**Suscipiat Dominus sacrificium…**', position: 'marchepied-gauche', niveau: 'rubrique' }
          ]
        },
        'preface-sanctus': {
          posture: 'Debout à la gauche du célébrant, du côté de l’Évangile, près du missel.',
          position: 'marchepied-gauche',
          actions: [
            { moment: 'secretes', signal: 'Le célébrant dit les secrètes.', action: 'Il lui indique la préface et tourne les pages.', fiche: 'Préface indiquée ; pages', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'sanctus', signal: 'Le célébrant dit le Sanctus.', action: 'Il s’incline médiocrement avec lui, puis tourne les pages du Canon.', fiche: 'Incliné avec lui ; pages du Canon', position: 'marchepied-gauche', niveau: 'usage' }
          ]
        },
        'canon-avant': {
          posture: 'Debout à la gauche du célébrant, un peu en arrière.',
          position: 'marchepied-gauche',
          actions: [
            { moment: 'quam-oblationem', signal: 'Le célébrant arrive à *Quam oblationem*.', action: 'Il tourne la page qui donne les paroles de la consécration, puis s’agenouille sur le marchepied, à la gauche du célébrant, un peu en arrière.', fiche: 'Page de la consécration ; à genoux à sa gauche', position: 'marchepied-gauche', niveau: 'usage' }
          ]
        },
        'consecration': {
          posture: 'À genoux sur le marchepied, à gauche du célébrant, un peu en arrière.',
          position: 'marchepied-gauche',
          actions: [
            { moment: 'elevation-hostie', signal: 'Le célébrant élève l’hostie.', action: 'De la main droite, il soulève légèrement le bas de la chasuble ; il regarde l’hostie.', fiche: 'Chasuble soulevée', position: 'marchepied-gauche', niveau: 'rubrique', note: 'Le ministre soulève la chasuble ; le côté découle de la place du cérémoniaire.' },
            { moment: 'elevation-calice', signal: 'Le célébrant élève le calice.', action: 'Il soulève de nouveau la chasuble.', fiche: 'Chasuble soulevée', position: 'marchepied-gauche', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Le célébrant a fait la génuflexion après l’élévation du calice.', action: 'Il se lève, fait la génuflexion avec lui et reprend sa place debout à sa gauche pour tourner les pages.', fiche: 'Debout, génuflexion ; au missel', position: 'marchepied-gauche', niveau: 'usage' }
          ]
        },
        'canon-fin': {
          posture: 'Debout à la gauche du célébrant ; génuflexion avec lui chaque fois qu’il la fait.',
          position: 'marchepied-gauche',
          actions: [
            { signal: 'Le célébrant fait la génuflexion.', action: 'Il la fait avec lui.', fiche: 'Génuflexion avec lui', position: 'marchepied-gauche', niveau: 'usage' }
          ]
        },
        'pater-agnus': {
          posture: 'Debout à la gauche du célébrant.',
          position: 'marchepied-gauche',
          actions: [
            { moment: 'agnus', signal: 'Le célébrant dit l’Agnus Dei.', action: 'Il s’incline médiocrement et se frappe la poitrine avec lui.', fiche: 'Incliné ; se frapper la poitrine', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'oraisons', signal: 'Le célébrant dit les oraisons avant la communion.', action: 'Il fait la génuflexion, descend au bas des marches, côté Épître, et s’agenouille sur la marche inférieure.', fiche: 'Génuflexion ; à genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'communion-calice', signal: 'Le célébrant communie au précieux Sang, et des fidèles vont communier.', action: 'Profondément incliné, il dit le Confiteor avec les autres servants.', fiche: '**Confiteor**, profondément incliné', position: 'marche-inf-epitre', niveau: 'usage', note: 'Supprimé à cet endroit en 1960, mais maintenu par l’usage.' }
          ]
        },
        'communion-fideles': {
          posture: 'À genoux sur le bord du marchepied ; debout au rail de communion.',
          position: 'communion-servant-6',
          actions: [
            { moment: 'montee', signal: '*Indulgentiam*.', action: 'Il se signe et répond *Amen* ; il monte avec les servants qui communient et s’agenouille sur le bord du marchepied, à l’extrémité du côté de l’Évangile.', fiche: 'Signe de croix, **Amen** ; s’il communie : à genoux sur le bord du marchepied, au bout, côté Évangile', position: 'communion-servant-6', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.' },
            { moment: 'ecce-agnus', signal: '*Ecce Agnus Dei*.', action: 'Il dit trois fois *Domine, non sum dignus…* avec l’assemblée et les servants, en se frappant la poitrine.', fiche: false, position: 'communion-servant-6', niveau: 'usage' },
            { moment: 'communion-servants', signal: 'Le servant à sa droite, ayant communié, lui passe le plateau.', action: 'Il communie le dernier, le plateau tenu bien droit sous son menton ; puis il se lève : à ce signal, tous les servants se lèvent et regagnent leur place.', fiche: 'Communier le dernier, garder le plateau ; se lever, tous suivent', position: 'communion-servant-6', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.' },
            { moment: 'communion-fideles', signal: 'Le célébrant descend vers le rail de communion.', action: 'Gardant le plateau, il l’accompagne à sa droite et le tient sous le menton de chaque communiant ; quand le célébrant remonte à l’autel, il lui présente le plateau et le lui laisse : le célébrant le purifiera au-dessus du calice ; puis il descend au bas des marches, côté Épître.', fiche: 'À sa droite, plateau sous le menton des communiants ; puis au bas des marches, côté Épître', position: 'rail-communion', niveau: 'usage', parcours: [{ moment: 'fin', position: 'bas-cote-epitre' }] }
          ]
        },
        'ablutions': {
          posture: 'Debout ; pour transporter le missel.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'purification', signal: 'Le célébrant prend la purification ; les acolytes montent avec les burettes.', action: 'Il reste au bas des marches, du côté de l’Épître : c’est le premier acolyte qui transporte le missel.', fiche: false, position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'fin', signal: 'Le premier acolyte a posé le missel au coin de l’Épître.', action: 'Il monte se tenir à la droite du missel, sur la marche, et attend le célébrant.', fiche: 'À droite du missel', position: 'coin-epitre-marches', niveau: 'usage' }
          ]
        },
        'postcommunion': {
          posture: 'Debout à la droite du célébrant, au missel.',
          position: 'coin-epitre-marchepied',
          actions: [
            { moment: 'communion', signal: 'Le célébrant vient au missel.', action: 'Il lui indique l’antienne de communion, puis les postcommunions ; il incline la tête à *Oremus*.', fiche: 'Antienne de communion, puis postcommunions', position: 'coin-epitre-marchepied', niveau: 'usage' },
            { moment: 'fin', signal: 'Postcommunions chantées.', action: 'Si le dernier évangile est propre, il laisse le missel ouvert et le porte au coin de l’Évangile après la bénédiction ; sinon, le célébrant le ferme. Il accompagne le célébrant au milieu.', fiche: 'Au milieu, avec lui ; missel au coin de l’Évangile si le dernier évangile est propre', position: 'marchepied-droite', niveau: 'usage' }
          ]
        },
        'renvoi-benediction': {
          posture: 'À genoux sur le bord du marchepied (ou sur la marche inférieure), côté Épître, pour la bénédiction.',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'placeat', signal: 'Le célébrant dit *Placeat*.', action: 'Il descend sur la marche inférieure, côté Épître, et s’y agenouille.', fiche: 'À genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' },
            { moment: 'benediction', signal: 'Le célébrant bénit le peuple.', action: 'Il se signe et répond *Amen*.', fiche: 'Signe de croix ; **Amen**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'coin-evangile-marches',
          actions: [
            { moment: 'initium', signal: 'Le célébrant va au coin de l’Évangile.', action: 'Il se tient au bas des marches, côté Évangile, et répond *Et cum spiritu tuo* et *Gloria tibi, Domine*.', fiche: 'Au bas des marches, côté Évangile : réponses', position: 'bas-cote-evangile', niveau: 'rubrique' },
            { moment: 'verbum-caro', signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il la fait en même temps.', fiche: 'Génuflexion', position: 'bas-cote-evangile', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il répond *Deo gratias*, fait aligner les servants au bas des marches, prend la barrette à la banquette et se place à la droite du célébrant.', fiche: '**Deo gratias** ; servants alignés ; barrette, à sa droite', position: 'bas-epitre', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-epitre',
          actions: [
            { si: { eveque: true }, moment: 'reverence', signal: 'Le célébrant, au bas des marches, salue l’évêque.', action: 'Il reste à sa place pendant ce salut, puis part avec le cortège, avant l’évêque.', fiche: 'Rester en place ; sortir avant l’évêque', position: 'bas-epitre', niveau: 'usage' },
            { moment: 'reverence', signal: 'Le célébrant arrive au bas des marches.', action: 'Il fait la génuflexion *in plano* avec lui, lui présente la barrette, puis donne le signal du départ et marche devant le célébrant.', fiche: 'Génuflexion avec lui ; barrette ; signal du départ', position: 'bas-epitre', niveau: 'usage' },
            { moment: 'sacristie', signal: 'Arrivés à la sacristie.', action: 'Il fait incliner tous les servants vers la croix avec le célébrant et dit *Jube, domne, benedicere* ; il se signe à la bénédiction et répond *Amen*.', fiche: 'Salut de la croix ; **Jube, domne, benedicere** ; signe de croix, **Amen**', position: 'sacristie', niveau: 'usage' },
            { moment: 'fin', signal: 'Bénédiction reçue.', action: 'Il aide le célébrant à quitter les ornements ; puis il retourne à l’autel (génuflexion *in plano*), y reprend le calice (et, s’il y a lieu, les reliques), le calice tenu de la main gauche par le nœud, avec des gants blancs ou, à défaut, un linge (manuterge ou autre) pour ne pas le toucher à mains nues, la main droite posée sur la bourse, croix vers l’avant, et le rapporte à la sacristie ; il fait éteindre les cierges et ranger le missel.', fiche: 'Calice rapporté ; faire éteindre les cierges et ranger', position: 'sacristie', niveau: 'usage', note: 'Le calice reste sur l’autel jusqu’au retour du célébrant à la sacristie ; le servant le plus digne rapporte les vases sacrés.' }
          ]
        }
      }
    },

    /* =====================================================================
       THURIFÉRAIRE (messe chantée, à partir de 3 servants)
       ===================================================================== */
    'thuriferaire': {
      resume: [{ si: { rolePresent: 'ceremoniaire', unDesRoles: ['naviculaire'] }, texte: 'Le thuriféraire porte l’encensoir. Il le présente au célébrant pour l’imposition de l’encens à l’introït, à l’évangile et à l’offertoire ; le cérémoniaire encense le célébrant après chacun de ces encensements ; à l’offertoire, le thuriféraire encense ensuite le cérémoniaire, le clergé du chœur, les acolytes et le peuple ; il encense l’hostie et le calice aux élévations.' }, { si: { rolePresent: 'ceremoniaire', aucunDesRoles: ['naviculaire'] }, texte: 'Le thuriféraire porte l’encensoir et la navette. Il les présente au célébrant pour l’imposition de l’encens à l’introït, à l’évangile et à l’offertoire ; le cérémoniaire encense le célébrant après chacun de ces encensements ; à l’offertoire, le thuriféraire encense ensuite le cérémoniaire, le clergé du chœur, les acolytes et le peuple ; il encense l’hostie et le calice aux élévations.' }, { si: { roleAbsent: 'ceremoniaire' }, texte: 'Le thuriféraire porte l’encensoir et la navette. Il présente lui-même la navette au célébrant et lui présente l’encensoir pour l’imposition de l’encens à l’introït, à l’évangile et à l’offertoire ; il encense le célébrant après chacun de ces encensements ; à l’offertoire, il encense ensuite le clergé du chœur, les acolytes et le peuple ; il encense l’hostie et le calice aux élévations.' }],
      vetements: 'Soutane et [[surplis]].',
      objets: [{ si: { sans: ['aspersion'], unDesRoles: ['naviculaire'] }, texte: '[[encensoir]] (pris à la sacristie après les prières au bas de l’autel).' }, { si: { sans: ['aspersion'], aucunDesRoles: ['naviculaire'] }, texte: '[[encensoir]] (pris à la sacristie après les prières au bas de l’autel) et la [[navette]].' }, { si: { avec: ['aspersion'], unDesRoles: ['naviculaire'] }, texte: '[[encensoir]] (pris à la sacristie après les prières au bas de l’autel) ; le [[benitier|bénitier]] et l’aspersoir dans la procession d’entrée.' }, { si: { avec: ['aspersion'], aucunDesRoles: ['naviculaire'] }, texte: '[[encensoir]] (pris à la sacristie après les prières au bas de l’autel) et la [[navette]] ; le [[benitier|bénitier]] et l’aspersoir dans la procession d’entrée.' }],
      placeDebut: 'Sacristie, en tête de la procession.',
      attention: [
        { si: { eveque: false, sans: ['aspersion'] }, texte: 'Il entre mains vides et va chercher l’encensoir une fois les prières au bas de l’autel terminées.' },
        { si: { avec: ['aspersion'] }, texte: 'Il entre en portant le bénitier et va chercher l’encensoir une fois les prières au bas de l’autel terminées.' },
        { si: { eveque: true, sans: ['aspersion'] }, texte: 'Il entre en portant l’encensoir allumé, l’encens imposé.' },
        'Il garde les charbons bien allumés pendant toute la messe ; il retourne les ranimer à la sacristie si nécessaire.',
        'Pendant l’encensement de l’autel, il accompagne le célébrant à sa gauche : main sous le coude aux génuflexions ; il soulève légèrement le bord gauche d’une chasuble ample, sans toucher une chasuble « violon ».',
        'Il tient l’encensoir de la main droite par le haut des chaînes, la main gauche sur la poitrine (ou tenant la navette) ; pour encenser, il prend le haut des chaînes de la main gauche et les chaînes près du couvercle de la main droite.',
        { si: { eveque: false }, texte: 'Coups d’encensoir ([[ductus]]) : trois coups doubles au célébrant ; un coup simple au cérémoniaire, à chaque clerc du chœur et à chaque acolyte ; trois coups simples au peuple (en face, à gauche, à droite) ; aux élévations, trois coups doubles à l’hostie, puis trois au calice.' },
        { si: { eveque: true }, texte: 'Coups d’encensoir ([[ductus]]) : deux coups doubles au célébrant ; trois coups doubles à l’évêque, une seule fois, à l’offertoire ; un coup simple au cérémoniaire, à chaque clerc du chœur et à chaque acolyte ; trois coups simples au peuple (en face, à gauche, à droite) ; aux élévations, trois coups doubles à l’hostie, puis trois au calice.' },
        'Il s’incline avant et après chaque encensement d’une personne.',
        { si: { roleAbsent: 'ceremoniaire' }, texte: 'Il présente lui-même la navette au célébrant en disant *Benedicite, pater reverende* et lui remet directement l’encensoir.' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis, allume les charbons assez tôt pour qu’ils soient bien ardents, et vérifie que la navette contient de l’encens.', fiche: 'Charbons allumés ; navette garnie', position: 'sacristie', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, signal: 'Charbons allumés.', action: 'Il prend le bénitier rempli d’eau bénite et l’aspersoir pour la procession d’entrée ; l’encensoir reste prêt à la sacristie.', fiche: 'Bénitier et aspersoir en main ; encensoir prêt à la sacristie', position: 'sacristie', niveau: 'usage' },
            { si: { eveque: true, sans: ['aspersion'] }, signal: 'Le célébrant est habillé.', action: 'Il lui présente l’encensoir ouvert pour qu’il y mette l’encens et le bénisse.', fiche: 'Encensoir présenté ouvert', position: 'sacristie', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, signal: 'Le cérémoniaire donne le signal.', action: 'Il s’incline vers la croix de la sacristie avec tous.', fiche: 'Salut de la croix', position: 'sacristie', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Tous sont prêts.', action: 'Il donne le signal et s’incline vers la croix de la sacristie avec tous.', fiche: 'Signal du départ ; salut de la croix', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: [{ si: { sans: ['aspersion'] }, texte: 'Debout ; mains jointes.' }, { si: { avec: ['aspersion'] }, texte: 'Debout ; il tient le bénitier.' }],
          position: 'bas-cote-epitre',
          actions: [
            { si: { eveque: false, sans: ['aspersion'], unDesRoles: ['crucifere'] }, moment: 'depart', signal: 'Signal du départ.', action: 'Il marche en tête de la procession, mains jointes, le naviculaire à sa gauche ; l’encensoir reste prêt à la sacristie.', fiche: 'En tête, mains jointes, naviculaire à gauche', position: 'bas-milieu', niveau: 'usage', note: 'L’encensoir n’est pas porté à l’entrée.' },
            { si: { eveque: false, sans: ['aspersion'], aucunDesRoles: ['crucifere'] }, moment: 'depart', signal: 'Signal du départ.', action: 'Il marche en tête de la procession, mains jointes ; l’encensoir reste prêt à la sacristie.', fiche: 'En tête, mains jointes', position: 'bas-milieu', niveau: 'usage', note: 'L’encensoir n’est pas porté à l’entrée.' },
            { si: { eveque: true, sans: ['aspersion'], unDesRoles: ['crucifere'] }, moment: 'depart', signal: 'Signal du départ.', action: 'Il marche en tête de la procession, l’encensoir allumé à la main droite, l’encens imposé (le naviculaire à sa gauche, avec la navette) ; au bas des marches, il fait la génuflexion *in plano* et va s’agenouiller près de la crédence avec l’encensoir.', fiche: 'En tête, encensoir fumant, naviculaire à gauche ; génuflexion *in plano* ; à genoux près de la crédence', position: 'credence', niveau: 'usage' },
            { si: { eveque: true, sans: ['aspersion'], aucunDesRoles: ['crucifere'] }, moment: 'depart', signal: 'Signal du départ.', action: 'Il marche en tête de la procession, l’encensoir allumé à la main droite, l’encens imposé (il porte aussi la navette) ; au bas des marches, il fait la génuflexion *in plano* et va s’agenouiller près de la crédence avec l’encensoir.', fiche: 'En tête, encensoir fumant et navette ; génuflexion *in plano* ; à genoux près de la crédence', position: 'credence', niveau: 'usage' },
            { si: { eveque: false, sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il se range du côté de l’Épître, fait la génuflexion *in plano* avec le célébrant, puis va à la crédence et s’agenouille près d’elle, *in plano*, pendant les prières au bas de l’autel.', fiche: 'Côté Épître : génuflexion *in plano* ; à genoux près de la crédence', position: 'bas-cote-epitre', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { avec: ['aspersion'] }, moment: 'depart', signal: 'Signal du départ.', action: 'Il marche en tête de la procession en portant le bénitier et l’aspersoir ; au bas des marches, il fait la génuflexion *in plano* avec le célébrant et s’agenouille à sa droite, le bénitier à la main, pour l’aspersion.', fiche: 'En tête, bénitier et aspersoir ; génuflexion *in plano* ; à genoux à sa droite', position: 'bas-epitre', niveau: 'usage', note: 'Il porte le bénitier dans la procession et le tient pour l’aspersion.' },,
            { si: { eveque: true }, moment: 'reverence', signal: 'Génuflexion faite au bas des marches.', action: 'Il salue l’évêque d’une inclination de tête.', fiche: 'Inclination de tête à l’évêque', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux *in plano*, près de la crédence ; il dit le Confiteor avec les autres servants, profondément incliné, et se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.',
          position: 'credence',
          actions: [
            { si: { eveque: false }, moment: 'montee', signal: 'Les prières au bas de l’autel sont terminées ; le célébrant monte à l’autel.', action: 'Il se lève, va à la sacristie prendre l’encensoir allumé (le naviculaire prend la navette), revient et monte à la droite du célébrant, au milieu de l’autel, l’encensoir ouvert.', fiche: 'Encensoir pris à la sacristie ; à sa droite, encensoir ouvert', position: 'sacristie', niveau: 'usage', parcours: [{ moment: 'baiser', position: 'encens-thuriferaire' }] },
            { si: { eveque: true, avec: ['aspersion'] }, moment: 'montee', signal: 'Les prières au bas de l’autel sont terminées ; le célébrant monte à l’autel.', action: 'Il se lève, va à la sacristie prendre l’encensoir allumé (le naviculaire prend la navette), revient et monte à la droite du célébrant, au milieu de l’autel, l’encensoir ouvert.', fiche: 'Encensoir pris à la sacristie ; à sa droite, encensoir ouvert', position: 'sacristie', niveau: 'usage', parcours: [{ moment: 'baiser', position: 'encens-thuriferaire' }] },
            { si: { eveque: true, sans: ['aspersion'] }, moment: 'montee', signal: 'Les prières au bas de l’autel sont terminées ; le célébrant monte à l’autel.', action: 'Il se lève et monte, l’encensoir à la main, à la droite du célébrant, au milieu de l’autel, avec le naviculaire.', fiche: 'À sa droite, avec l’encensoir et le naviculaire', position: 'marchepied-droite', niveau: 'usage', note: 'Encensoir déjà apporté à l’entrée.' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'imposition', signal: 'Le célébrant a baisé l’autel.', action: 'Il présente l’encensoir ouvert à la hauteur des mains du célébrant, le couvercle relevé, tenant de la main gauche le haut des chaînes et de la droite les chaînes près du couvercle.', fiche: 'Encensoir ouvert, à la hauteur de ses mains', position: 'encens-thuriferaire', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'imposition', signal: 'Encensoir présenté.', action: 'Il présente lui-même la navette ouverte au célébrant en disant *Benedicite, pater reverende*.', fiche: 'Navette : **Benedicite, pater reverende**', position: 'marchepied-droite', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'encensement-autel', signal: 'Encens béni.', action: 'Il ferme l’encensoir et le remet au cérémoniaire ; puis il passe à la gauche du célébrant et l’accompagne pendant l’encensement de la croix et de l’autel : il pose la main sous son coude gauche aux génuflexions ; si la chasuble est ample, il en soulève légèrement le bord gauche (il ne touche pas une chasuble « violon »).', fiche: 'Encensoir fermé, remis au cérémoniaire ; à sa gauche, main sous le coude aux génuflexions', position: 'marchepied-gauche', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'encensement-autel', signal: 'Encens béni.', action: 'Il ferme l’encensoir et le remet directement au célébrant ; puis il passe à la gauche du célébrant et l’accompagne pendant l’encensement de la croix et de l’autel : il pose la main sous son coude gauche aux génuflexions ; si la chasuble est ample, il en soulève légèrement le bord gauche (il ne touche pas une chasuble « violon »).', fiche: 'Encensoir fermé, remis au célébrant ; à sa gauche, main sous le coude aux génuflexions', position: 'marchepied-gauche', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire', eveque: false }, moment: 'encensement-celebrant', signal: 'Le célébrant arrive au coin de l’Épître après l’encensement de l’autel.', action: 'Il reçoit l’encensoir du célébrant au coin de l’Épître (baisers d’usage : la main, puis l’encensoir), descend *in plano* et encense le célébrant de trois coups doubles, en s’inclinant avant et après.', fiche: 'Encensoir reçu, avec baisers ; l’encenser *in plano* : trois coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire', eveque: true }, moment: 'encensement-celebrant', signal: 'Le célébrant arrive au coin de l’Épître après l’encensement de l’autel.', action: 'Il reçoit l’encensoir du célébrant au coin de l’Épître (baisers d’usage : la main, puis l’encensoir), descend *in plano* et encense le célébrant de deux coups doubles, en s’inclinant avant et après.', fiche: 'Encensoir reçu, avec baisers ; l’encenser *in plano* : deux coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'encensement-celebrant', signal: 'Le cérémoniaire a encensé le célébrant au coin de l’Épître.', action: 'Il reçoit de lui l’encensoir, *in plano*.', fiche: 'Encensoir repris, *in plano*', position: 'bas-cote-epitre', niveau: 'usage', note: 'Le cérémoniaire encense toujours le célébrant.' },
            { moment: 'introit', signal: 'Célébrant encensé.', action: 'Il reporte l’encensoir à la sacristie (ou le dépose à l’endroit prévu) et revient à sa place, près de la crédence.', fiche: 'Encensoir à la sacristie ; retour près de la crédence', position: 'credence', niveau: 'usage' },
            { moment: 'assis', signal: 'Le célébrant s’assied.', action: 'Il s’assied au banc des servants ; il se lève quand le célébrant se lève.', fiche: 'Assis au banc des servants ; se lever avec lui', position: 'banc-servants', niveau: 'usage' }
          ]
        },
        'gloria': {
          posture: 'Debout près de la crédence ; assis au banc des servants pendant que le célébrant est assis ; inclinations avec le célébrant ; signe de croix à *Cum Sancto Spiritu*.',
          position: 'banc-servants',
          actions: [
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'retour', signal: 'Le chœur commence *Cum Sancto Spiritu*.', action: 'Il avertit le célébrant d’une inclination qu’il est temps de revenir à l’autel.', fiche: 'L’avertir par une inclination', position: 'banc-servants', niveau: 'usage' }
          ]
        },
        'collecte': { posture: 'Debout près de la crédence, tourné vers l’autel ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
        'epitre': {
          posture: 'Debout près de la crédence (ou assis au banc des servants là où c’est l’usage).',
          position: 'credence',
          actions: [
            { si: { sans: ['epitre-ceremoniaire'] }, moment: 'epitre', signal: 'Le célébrant chante l’épître.', action: 'Il va à la sacristie prendre l’encensoir (génuflexion au milieu s’il passe devant) et revient se tenir près de la crédence.', fiche: 'Encensoir pris à la sacristie ; près de la crédence', position: 'credence', niveau: 'usage' },
            { si: { avec: ['epitre-ceremoniaire'] }, moment: 'epitre', signal: 'Le cérémoniaire chante l’épître.', action: 'Il va à la sacristie prendre l’encensoir (génuflexion au milieu s’il passe devant) et revient se tenir près de la crédence.', fiche: 'Encensoir pris à la sacristie ; près de la crédence', position: 'credence', niveau: 'usage' },
            { moment: 'graduel', signal: 'Le célébrant lit le graduel.', action: 'Il monte au coin de l’Épître, puis accompagne le célébrant au milieu de l’autel, à sa droite.', fiche: 'Au coin de l’Épître, puis à sa droite au milieu', position: 'marchepied-droite', niveau: 'usage' },
          ]
        },
        'evangile': {
          posture: [
            { si: { rolePresent: 'ceremoniaire' }, texte: 'Debout. Pour l’imposition de l’encens, à la droite du célébrant, du côté de l’autel ; pendant *Munda cor meum*, au milieu, *in plano*, à la gauche du cérémoniaire ; pendant l’évangile, *in plano*, du côté de l’Évangile.' },
            { texte: 'Debout.' }
          ],
          position: 'bas-cote-evangile',
          actions: [
            { si: { rolePresent: 'ceremoniaire' }, signal: 'Le célébrant est au milieu de l’autel.', action: 'Il se tient à la droite du célébrant, du côté de l’autel, le cérémoniaire à côté de lui du côté de la nef ; il présente l’encensoir ouvert pour l’imposition de l’encens.', fiche: 'À sa droite : encensoir ouvert', position: 'encens-thuriferaire', niveau: 'rubrique', moment: 'imposition' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Le célébrant est au milieu de l’autel.', action: 'Il présente la navette et l’encensoir pour l’imposition de l’encens, comme à l’introït.', fiche: 'Navette et encensoir, comme à l’introït', position: 'marchepied-droite', niveau: 'rubrique', moment: 'imposition' },
            { si: { rolePresent: 'ceremoniaire' }, signal: 'Encens béni.', action: 'Il ferme l’encensoir, descend et se tient au bas des marches, au milieu, *in plano*, à la gauche du cérémoniaire, qui tient le missel.', fiche: 'Encensoir fermé ; au milieu, *in plano*, à gauche du cérémoniaire', position: 'milieu-thuriferaire', niveau: 'usage', moment: 'munda-cor' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Encens béni.', action: 'Il descend, va au milieu (génuflexion *in plano*) et se tient au bas des marches du côté de l’Évangile, près du livre.', fiche: 'Génuflexion au milieu ; au bas des marches, côté Évangile, près du livre', position: 'bas-cote-evangile', niveau: 'usage', moment: 'munda-cor' },
            { si: { rolePresent: 'ceremoniaire' }, signal: 'Le célébrant va au coin de l’Évangile.', action: 'Il fait la génuflexion avec le cérémoniaire, va du côté de l’Évangile et se tient *in plano*, au bas des marches, tourné vers le livre ; le cérémoniaire vient se placer à sa droite.', fiche: 'Génuflexion ; côté Évangile, *in plano*, tourné vers le livre', position: 'bas-cote-evangile', niveau: 'usage', moment: 'annonce' },
            { si: { rolePresent: 'ceremoniaire' }, signal: 'Le chœur a répondu *Gloria tibi, Domine*.', action: 'Il remet l’encensoir au cérémoniaire, qui monte le donner au célébrant pour l’encensement du livre ; il le reprend quand le cérémoniaire redescend le lui rendre.', fiche: 'Encensoir au cérémoniaire ; le reprendre', position: 'bas-cote-evangile', niveau: 'usage', moment: 'encensement-livre' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Le chœur a répondu *Gloria tibi, Domine*.', action: 'Il remet l’encensoir au célébrant pour l’encensement du livre, puis le reprend.', fiche: 'Encensoir au célébrant ; le reprendre', position: 'bas-cote-evangile', niveau: 'usage', moment: 'encensement-livre' },
            { signal: 'Le célébrant chante l’évangile.', action: 'Il se tient debout, tourné vers le livre, l’encensoir à la main ; il incline la tête au nom de Jésus.', fiche: 'Debout, tourné vers le livre', position: 'bas-cote-evangile', niveau: 'usage', moment: 'chant-evangile' },
            { si: { roleAbsent: 'ceremoniaire', eveque: false }, signal: 'Le célébrant a baisé le livre.', action: 'Il encense le célébrant de trois coups doubles, en s’inclinant avant et après.', fiche: 'L’encenser : trois coups doubles', position: 'bas-cote-evangile', niveau: 'rubrique', moment: 'encensement-celebrant' },
            { si: { roleAbsent: 'ceremoniaire', eveque: true }, signal: 'Le célébrant a baisé le livre.', action: 'Il encense le célébrant de deux coups doubles, en s’inclinant avant et après.', fiche: 'L’encenser : deux coups doubles', position: 'bas-cote-evangile', niveau: 'rubrique', moment: 'encensement-celebrant' },
            { si: { rolePresent: 'ceremoniaire' }, signal: 'Fin de l’évangile.', action: 'Il remet l’encensoir au cérémoniaire, à sa droite, qui encense le célébrant sans changer de place, puis le reprend.', fiche: 'Encensoir au cérémoniaire ; le reprendre', position: 'bas-cote-evangile', niveau: 'usage', moment: 'encensement-celebrant', note: 'Le cérémoniaire encense toujours le célébrant.' },
            { si: { rolePresent: 'ceremoniaire' }, signal: 'Célébrant encensé.', action: 'Il revient au milieu, *in plano*, à la gauche du cérémoniaire, dans la même disposition que pendant *Munda cor meum*, et fait la génuflexion avec lui ; puis il reporte l’encensoir à la sacristie et revient à sa place.', fiche: 'Au milieu, à gauche du cérémoniaire : génuflexion ; encensoir à la sacristie', position: 'milieu-thuriferaire', niveau: 'usage', moment: 'retour-evangile' },
            { si: { roleAbsent: 'ceremoniaire' }, signal: 'Célébrant encensé.', action: 'Il reporte l’encensoir à la sacristie et revient à sa place ; il ne fait la génuflexion au milieu, *in plano*, que s’il passe devant la croix.', fiche: 'Encensoir à la sacristie ; retour à sa place', position: 'credence', niveau: 'usage', moment: 'retour-evangile' },
            { signal: 'Le célébrant prêche.', action: 'Il est assis à sa place, près de la crédence (ou au banc des servants), et écoute le sermon.', fiche: false, position: 'credence', niveau: 'usage', moment: 'sermon' }
          ]
        },
        'credo': {
          posture: 'Debout ; assis au banc des servants pendant que le célébrant est assis ; inclination profonde de *Et incarnatus est* à *homo factus est* (génuflexion s’il est debout).',
          position: 'banc-servants',
          actions: [
            { moment: 'retour', signal: 'Le chœur chante les derniers articles du Credo.', action: 'Il va à la sacristie préparer l’encensoir pour l’offertoire, puis revient près de la crédence.', fiche: 'Encensoir préparé à la sacristie ; près de la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'Debout.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'calice', signal: 'Le célébrant offre le calice.', action: 'Il monte au coin de l’Épître, puis à la droite du célébrant, avec le naviculaire.', fiche: 'Au coin de l’Épître, puis à sa droite, avec le naviculaire', position: 'marchepied-droite', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'imposition', signal: 'Le célébrant a dit *Veni, sanctificator*.', action: 'Il présente l’encensoir pour l’imposition de l’encens, le ferme et le remet au cérémoniaire ; puis il accompagne le célébrant à sa gauche pendant l’encensement des oblats, de la croix et de l’autel, comme à l’introït.', fiche: 'Encensoir présenté ouvert ; remis au cérémoniaire ; à sa gauche, comme à l’introït', position: 'encens-thuriferaire', niveau: 'rubrique', parcours: [{ moment: 'encensement-oblats', position: 'marchepied-gauche' }, { moment: 'encensement-celebrant', position: 'bas-cote-epitre' }] },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'imposition', signal: 'Le célébrant a dit *Veni, sanctificator*.', action: 'Il présente la navette et l’encensoir pour l’imposition de l’encens, ferme l’encensoir et le remet au célébrant ; puis il accompagne le célébrant à sa gauche pendant l’encensement des oblats, de la croix et de l’autel, comme à l’introït.', fiche: 'Navette et encensoir ; encensoir remis au célébrant ; à sa gauche, comme à l’introït', position: 'marchepied-droite', niveau: 'rubrique', parcours: [{ moment: 'encensement-oblats', position: 'marchepied-gauche' }] },
            { si: { roleAbsent: 'ceremoniaire', eveque: false }, moment: 'encensement-celebrant', signal: 'Le célébrant arrive au coin de l’Épître et rend l’encensoir.', action: 'Il reçoit l’encensoir et encense le célébrant de trois coups doubles.', fiche: 'L’encenser : trois coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire', eveque: true }, moment: 'encensement-celebrant', signal: 'Le célébrant arrive au coin de l’Épître et rend l’encensoir.', action: 'Il reçoit l’encensoir et encense le célébrant de deux coups doubles.', fiche: 'L’encenser : deux coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { si: { roleAbsent: 'ceremoniaire', eveque: true }, moment: 'encensement-eveque', signal: 'Célébrant encensé.', action: 'Il va au milieu (génuflexion *in plano*) et se rend devant l’évêque ; il s’incline profondément, l’encense de trois coups doubles et s’incline de nouveau ; puis il revient au milieu (génuflexion *in plano*).', fiche: 'Génuflexion au milieu ; évêque encensé : trois coups doubles, inclination profonde avant et après ; génuflexion au milieu', position: 'siege-eveque', niveau: 'usage', note: 'Évêque encensé une seule fois, après l’oblation, de trois coups doubles.' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'encensement-ceremoniaire', signal: 'Le cérémoniaire a encensé le célébrant.', action: 'Il reçoit l’encensoir du cérémoniaire ; ils vont ensemble au milieu et font la génuflexion *in plano* ; le cérémoniaire monte à l’autel du côté de l’Évangile ; il le salue d’une inclination de tête, l’encense d’un coup simple et le salue de nouveau.', fiche: 'Encensoir reçu ; génuflexion au milieu ensemble ; cérémoniaire encensé : un coup simple', position: 'bas-cote-evangile', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'encensement-clerge', signal: 'Cérémoniaire encensé.', action: 'S’il y a un clergé au chœur, il encense chaque clerc d’un coup simple, en le saluant avant et après ; puis il va près de la crédence et attend que les acolytes aient posé le bassin, le manuterge et la burette du lavabo.', fiche: 'Clergé du chœur : un coup simple à chacun ; près de la crédence', position: 'credence', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire', eveque: false }, moment: 'encensement-clerge', signal: 'Célébrant encensé.', action: 'S’il y a un clergé au chœur, il encense chaque clerc d’un coup simple, en le saluant avant et après ; puis il va près de la crédence et attend que les acolytes aient posé le bassin, le manuterge et la burette du lavabo.', fiche: 'Clergé du chœur : un coup simple à chacun ; près de la crédence', position: 'credence', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire', eveque: true }, moment: 'encensement-clerge', signal: 'Évêque encensé.', action: 'S’il y a un clergé au chœur, il encense chaque clerc d’un coup simple, en le saluant avant et après ; puis il va près de la crédence et attend que les acolytes aient posé le bassin, le manuterge et la burette du lavabo.', fiche: 'Clergé du chœur : un coup simple à chacun ; près de la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'lavabo': {
          posture: 'Debout ; encensement des acolytes et du peuple, puis à la sacristie.',
          position: 'credence',
          actions: [
            { moment: 'encensement-acolytes', signal: 'Les acolytes ont posé à la crédence le bassin, le manuterge et la burette.', action: 'Il encense chaque acolyte d’un coup simple, en le saluant avant et après.', fiche: 'Acolytes encensés : un coup simple à chacun', position: 'credence', niveau: 'usage' },
            { moment: 'encensement-peuple', signal: 'Acolytes encensés.', action: 'Il va au milieu et fait la génuflexion *in plano* ; il se retourne vers le peuple, le salue, l’encense de trois coups simples (en face, à sa gauche, à sa droite), le salue de nouveau, se retourne vers l’autel et fait la génuflexion.', fiche: 'Génuflexion au milieu ; peuple encensé : trois coups simples, face, gauche, droite ; génuflexion', position: 'bas-milieu', niveau: 'usage' },
            { moment: 'orate', signal: 'Peuple encensé.', action: 'Il reporte l’encensoir à la sacristie et y ravive les charbons pour l’élévation.', fiche: 'Encensoir à la sacristie, charbons ravivés', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'preface-sanctus': {
          posture: 'Debout près de la crédence ; à genoux au Sanctus.',
          position: 'credence',
          actions: [
            { si: { rolePresent: 'porte-flambeau-1' }, moment: 'preface', signal: 'Le célébrant chante la préface.', action: 'Il revient de la sacristie avec l’encensoir (avec les porte-flambeaux), et se tient près de la crédence ; il ne fait la génuflexion au milieu, *in plano*, que s’il passe devant la croix.', fiche: 'Retour avec l’encensoir et les porte-flambeaux ; près de la crédence', position: 'credence', niveau: 'usage' },
            { si: { roleAbsent: 'porte-flambeau-1' }, moment: 'preface', signal: 'Le célébrant chante la préface.', action: 'Il revient de la sacristie avec l’encensoir, et se tient près de la crédence ; il ne fait la génuflexion au milieu, *in plano*, que s’il passe devant la croix.', fiche: 'Retour avec l’encensoir ; près de la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'canon-avant': {
          posture: 'À genoux sur la première marche, sur le côté des marches de l’autel, côté Épître.',
          position: 'elevation-thuriferaire',
          actions: [
            { si: { rolePresent: 'naviculaire' }, moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur*.', action: 'Il va sur le côté des marches de l’autel, côté Épître, et s’agenouille sur la première marche, tourné vers l’autel ; le naviculaire, à sa gauche, met de l’encens dans l’encensoir, sans bénédiction.', fiche: 'À genoux sur la première marche, côté Épître ; encens mis par le naviculaire', position: 'elevation-thuriferaire', niveau: 'rubrique', note: 'Encens imposé sans bénédiction pour l’élévation.' },
            { si: { roleAbsent: 'naviculaire' }, moment: 'hanc-igitur', signal: 'Le célébrant arrive à *Hanc igitur*.', action: 'Il va sur le côté des marches de l’autel, côté Épître, et s’agenouille sur la première marche, tourné vers l’autel ; le premier acolyte vient mettre de l’encens dans l’encensoir, sans bénédiction.', fiche: 'À genoux sur la première marche, côté Épître ; encens mis par le premier acolyte', position: 'elevation-thuriferaire', niveau: 'rubrique', note: 'Encens imposé sans bénédiction pour l’élévation.' }
          ]
        },
        'consecration': {
          posture: 'À genoux sur la première marche, sur le côté des marches de l’autel, côté Épître.',
          position: 'elevation-thuriferaire',
          actions: [
            { moment: 'elevation-hostie', signal: 'Le célébrant élève l’hostie.', action: 'Il encense l’hostie de trois coups doubles, en s’inclinant profondément avant et après.', fiche: 'Hostie encensée : trois coups doubles, inclination profonde avant et après', position: 'elevation-thuriferaire', niveau: 'rubrique' },
            { moment: 'elevation-calice', signal: 'Le célébrant élève le calice.', action: 'Il encense le calice de trois coups doubles, en s’inclinant profondément avant et après.', fiche: 'Calice encensé : trois coups doubles, inclination profonde avant et après', position: 'elevation-thuriferaire', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Calice reposé, génuflexion du célébrant faite.', action: 'Il se lève, reporte l’encensoir à la sacristie et revient à sa place ; il ne fait la génuflexion au milieu, *in plano*, que s’il passe devant la croix.', fiche: 'Encensoir à la sacristie ; retour à sa place', position: 'credence', niveau: 'usage' }
          ]
        },
        'canon-fin': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
        'pater-agnus': { posture: 'Debout près de la crédence pendant le Pater là où c’est l’usage ; à genoux à l’Agnus Dei.', position: 'credence', actions: [] },
        'communion-pretre': {
          posture: 'À genoux près de la crédence.',
          position: 'credence',
          actions: [
            { moment: 'communion-calice', signal: 'Le célébrant communie au précieux Sang, et des fidèles vont communier.', action: 'Il prend à la crédence le [[plateau-communion|plateau de communion]] ; puis, profondément incliné, il dit le Confiteor avec les autres servants.', fiche: 'Plateau ; **Confiteor**, profondément incliné', position: 'credence', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.' }
          ]
        },
        'communion-fideles': {
          posture: 'À genoux sur le bord du marchepied, à l’extrémité côté Épître, avec le plateau ; puis à genoux à sa place.',
          position: 'communion-servant-1',
          actions: [
            { moment: 'montee', signal: '*Indulgentiam*.', action: 'Il se signe et répond *Amen* ; il monte, le plateau en main (génuflexion *in plano* au milieu), et s’agenouille sur le bord du marchepied, à l’extrémité du côté de l’Épître.', fiche: 'Signe de croix, **Amen** ; plateau ; génuflexion au milieu ; à genoux sur le bord du marchepied, au bout, côté Épître', position: 'communion-servant-1', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.' },
            { moment: 'ecce-agnus', signal: '*Ecce Agnus Dei*.', action: 'Il dit trois fois *Domine, non sum dignus…* avec l’assemblée et les servants.', fiche: '**Domine, non sum dignus**, trois fois', position: 'communion-servant-1', niveau: 'usage' },
            { moment: 'communion-servants', signal: 'Le célébrant vient à lui avec l’hostie.', action: 'Il communie le premier, le plateau tenu bien droit sous son menton, puis passe le plateau à son voisin de gauche.', fiche: 'Communier le premier ; plateau passé à gauche', position: 'communion-servant-1', niveau: 'usage' },
            { si: { rolePresent: 'ceremoniaire' }, moment: 'communion-fideles', signal: 'Le dernier servant, le cérémoniaire, a communié et se lève.', action: 'Il se lève avec tous et retourne s’agenouiller à sa place, près de la crédence ; il se relèvera une fois le tabernacle refermé.', fiche: 'Se lever ; à genoux à sa place', position: 'credence', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'communion-fideles', signal: 'Le dernier servant, le premier acolyte, a communié et se lève.', action: 'Il se lève avec tous et retourne s’agenouiller à sa place, près de la crédence ; il se relèvera une fois le tabernacle refermé.', fiche: 'Se lever ; à genoux à sa place', position: 'credence', niveau: 'usage' }
          ]
        },
        'ablutions': { posture: 'À genoux près de la crédence ; il se relève une fois le tabernacle refermé.', position: 'credence', actions: [] },
        'postcommunion': { posture: 'Debout près de la crédence pendant les oraisons là où c’est l’usage.', position: 'credence', actions: [] },
        'renvoi-benediction': {
          posture: 'À genoux près de la crédence pour la bénédiction.',
          position: 'credence',
          actions: [
            { moment: 'benediction', signal: 'Le célébrant bénit le peuple.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'credence', niveau: 'rubrique' }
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
            { si: { eveque: true }, moment: 'reverence', signal: 'Le célébrant, au bas des marches, salue l’évêque.', action: 'Il reste à sa place pendant ce salut, puis part avec le cortège, avant l’évêque.', fiche: 'Rester en place ; sortir avant l’évêque', position: 'bas-milieu', niveau: 'usage' },
            { moment: 'reverence', signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* avec tous et marche en tête jusqu’à la sacristie, mains jointes.', fiche: 'Génuflexion *in plano* ; ouvrir la marche, mains jointes', position: 'bas-milieu', niveau: 'usage', note: 'Il rentre les mains vides.' },
            { moment: 'sacristie', signal: 'Arrivés à la sacristie.', action: 'Il s’incline vers la croix avec tous, se signe à la bénédiction et répond *Amen* ; puis il vide et range l’encensoir.', fiche: 'Salut de la croix ; signe de croix, **Amen** ; encensoir vidé et rangé', position: 'sacristie', niveau: 'usage' },
            { si: { roleAbsent: 'ceremoniaire' }, moment: 'fin', signal: 'Bénédiction reçue.', action: 'Servant le plus digne, il retourne à l’autel (génuflexion *in plano*) et rapporte le calice à la sacristie, le calice tenu de la main gauche par le nœud, avec des gants blancs ou, à défaut, un linge (manuterge ou autre), la main droite posée sur la bourse, croix vers l’avant.', fiche: 'Calice rapporté (le plus digne)', position: 'sacristie', niveau: 'usage', note: 'Le servant le plus digne rapporte les vases sacrés (et les reliques s’il y a lieu).' }
          ]
        }
      }
    },

    /* =====================================================================
       NAVICULAIRE (messe chantée, 5, 7 ou 8 servants)
       ===================================================================== */
    'naviculaire': {
      resume: [{ si: { roleAbsent: 'crucifere' }, texte: 'Le naviculaire porte la croix de procession à l’entrée et à la sortie, puis la navette d’encens. Il présente la navette au cérémoniaire pour l’imposition de l’encens et retourne à la crédence pendant les encensements ; à *Hanc igitur*, il met l’encens dans l’encensoir pour l’élévation. Sa fonction est d’usage courant.' }, { si: { rolePresent: 'crucifere' }, texte: 'Le naviculaire porte la navette d’encens. Il présente la navette au cérémoniaire pour l’imposition de l’encens et retourne à la crédence pendant les encensements ; à *Hanc igitur*, il met l’encens dans l’encensoir pour l’élévation. Sa fonction est d’usage courant.' }],
      vetements: 'Soutane et [[surplis]].',
      objets: [{ si: { roleAbsent: 'crucifere' }, texte: 'La [[croix-procession|croix de procession]] (entrée et sortie) ; la [[navette]] contenant l’encens, avec sa cuiller.' }, { si: { rolePresent: 'crucifere' }, texte: '[[navette]] contenant l’encens, avec sa cuiller.' }],
      placeDebut: [{ si: { roleAbsent: 'crucifere' }, texte: 'Sacristie, avec la croix, derrière le thuriféraire, entre les deux acolytes.' }, { si: { rolePresent: 'crucifere' }, texte: 'Sacristie, à gauche du thuriféraire.' }],
      attention: [
        'Il ne suit pas le thuriféraire pendant les encensements : après avoir présenté la navette, il retourne à sa place près de la crédence.',
        'À *Hanc igitur*, il accompagne le thuriféraire sur le côté des marches, côté Épître, met l’encens dans l’encensoir sans bénédiction et s’agenouille à sa gauche, sur la première marche.',
        'Il tient la navette fermée de la main droite, la main gauche sur la poitrine ; il l’ouvre seulement au moment de la présenter.',
        'Quand il n’accompagne pas le thuriféraire, il se tient à la place des servants, près de la crédence.'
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
          position: 'bas-cote-epitre',
          actions: [
            { si: { rolePresent: 'crucifere' }, moment: 'depart', signal: 'Signal du départ.', action: 'Il marche à la gauche du thuriféraire, mains jointes ; la navette reste à la sacristie avec l’encensoir.', fiche: 'À gauche du thuriféraire, mains jointes', position: 'bas-milieu', niveau: 'usage' },
            { si: { rolePresent: 'crucifere' }, moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il fait la génuflexion *in plano* avec le thuriféraire, puis s’agenouille près de lui, près de la crédence.', fiche: 'Génuflexion *in plano* ; à genoux près de la crédence', position: 'bas-cote-epitre', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { roleAbsent: 'crucifere' }, moment: 'depart', signal: 'Signal du départ.', action: 'Il porte la croix de procession, le crucifix tourné vers l’avant, derrière le thuriféraire, entre les acolytes.', fiche: 'Croix de procession, entre les acolytes', position: 'bas-milieu', niveau: 'usage' },
            { si: { roleAbsent: 'crucifere' }, moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il s’arrête au milieu, sans faire de révérence, pendant que les autres font la génuflexion ; puis il va placer la croix dans son support, près de la crédence (côté Épître).', fiche: 'Au milieu, sans révérence ; croix dans son support, côté Épître', position: 'bas-milieu', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { si: { roleAbsent: 'crucifere' }, moment: 'places', signal: 'Croix placée.', action: 'Il s’agenouille à sa place, près de la crédence.', fiche: 'À genoux près de la crédence', position: 'credence', niveau: 'usage' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Génuflexion faite au bas des marches.', action: 'Il salue l’évêque d’une inclination de tête.', fiche: 'Inclination de tête à l’évêque', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux *in plano*, près de la crédence ; il dit le Confiteor avec les autres servants, profondément incliné, et se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.',
          position: 'credence',
          actions: [
            { moment: 'montee', signal: 'Les prières au bas de l’autel sont terminées.', action: 'Il va avec le thuriféraire à la sacristie, prend la navette et monte avec lui, à sa gauche, jusqu’à la droite du célébrant.', fiche: 'Navette prise à la sacristie ; monter à gauche du thuriféraire', position: 'sacristie', niveau: 'usage', parcours: [{ moment: 'baiser', position: 'encens-naviculaire' }] }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout ; assis au banc des servants si le célébrant s’assied.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'imposition', signal: 'Le thuriféraire présente l’encensoir.', action: 'Il ouvre la navette et la remet au cérémoniaire, qui présente la cuiller ; il la reprend fermée.', fiche: 'Navette ouverte au cérémoniaire ; la reprendre fermée', position: 'encens-naviculaire', niveau: 'usage' },
            { moment: 'encensement-autel', signal: 'Encens béni.', action: 'Il ne suit pas le thuriféraire pendant l’encensement : il descend et retourne à sa place près de la crédence.', fiche: 'Descendre à sa place, près de la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'gloria': { posture: 'Debout près de la crédence ; assis au banc des servants pendant que le célébrant est assis ; inclinations avec le célébrant ; signe de croix à *Cum Sancto Spiritu*.', position: 'banc-servants', actions: [] },
        'collecte': { posture: 'Debout près de la crédence ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
        'epitre': { posture: 'Debout près de la crédence (ou assis là où c’est l’usage) ; il rejoint le thuriféraire quand celui-ci monte pour l’imposition de l’encens.', position: 'credence', actions: [] },
        'evangile': {
          posture: 'Debout : juste derrière le thuriféraire et le cérémoniaire pour l’imposition de l’encens ; puis près de la crédence jusqu’à la fin de l’évangile.',
          position: 'credence',
          actions: [
            { signal: 'Le célébrant est au milieu de l’autel.', action: 'Il se tient juste derrière le thuriféraire et le cérémoniaire ; il ouvre la navette et la tend au cérémoniaire, qui présente la cuiller, puis il la reprend fermée.', fiche: 'Derrière le thuriféraire ; navette ouverte au cérémoniaire ; la reprendre', position: 'encens-naviculaire', niveau: 'usage', moment: 'imposition' },
            { signal: 'Encens béni.', action: 'Il ne suit pas le thuriféraire : il descend et retourne à sa place près de la crédence, où il se tient debout, tourné vers le livre, jusqu’à la fin de l’évangile.', fiche: 'Descendre à sa place, debout, tourné vers le livre', position: 'credence', niveau: 'usage', moment: 'munda-cor' },
            { signal: 'Le célébrant chante l’annonce de l’évangile.', action: 'Il fait de la main droite les trois petits signes de croix (front, bouche, poitrine), la navette dans la main gauche, et incline la tête au nom de Jésus.', fiche: 'Trois petits signes de croix', position: 'credence', niveau: 'usage', moment: 'chant-evangile' },
            { signal: 'Le célébrant prêche.', action: 'Il est assis à sa place, au banc des servants, et écoute le sermon.', fiche: false, position: 'banc-servants', niveau: 'usage', moment: 'sermon' }
          ]
        },
        'credo': { posture: 'Debout ; assis au banc des servants pendant que le célébrant est assis ; inclination profonde de *Et incarnatus est* à *homo factus est*.', position: 'banc-servants', actions: [] },
        'offertoire': {
          posture: 'Debout.',
          position: 'credence',
          actions: [
            { moment: 'imposition', signal: 'Le célébrant a dit *Veni, sanctificator*.', action: 'Il présente la navette comme à l’introït, puis retourne à sa place près de la crédence, où il reste pendant les encensements.', fiche: 'Navette, comme à l’introït ; retour à sa place', position: 'encens-naviculaire', niveau: 'usage', parcours: [{ moment: 'encensement-oblats', position: 'credence' }] }
          ]
        },
        'lavabo': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
        'preface-sanctus': { posture: 'Debout près de la crédence ; à genoux au Sanctus.', position: 'credence', actions: [] },
        'canon-avant': {
          posture: 'À genoux sur la première marche, sur le côté des marches de l’autel, côté Épître, à la gauche du thuriféraire.',
          position: 'elevation-naviculaire',
          actions: [
            { moment: 'hanc-igitur', signal: 'Le thuriféraire va au coin de l’Épître pour l’élévation.', action: 'Il l’accompagne sur le côté des marches, côté Épître, met de l’encens dans l’encensoir, sans bénédiction, et s’agenouille à sa gauche, sur la première marche.', fiche: 'Encens dans l’encensoir ; à genoux à gauche du thuriféraire', position: 'elevation-naviculaire', niveau: 'usage' }
          ]
        },
        'consecration': {
          posture: 'À genoux sur la première marche, sur le côté des marches de l’autel, côté Épître, à la gauche du thuriféraire ; inclination profonde à chaque élévation.',
          position: 'elevation-naviculaire',
          actions: [
            { moment: 'fin', signal: 'Calice reposé.', action: 'Il se lève avec le thuriféraire et revient à sa place près de la crédence ; il ne fait la génuflexion au milieu, *in plano*, que s’il passe devant la croix.', fiche: 'Se lever avec le thuriféraire ; retour à sa place', position: 'credence', niveau: 'usage' }
          ]
        },
        'canon-fin': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
        'pater-agnus': { posture: 'Debout près de la crédence pendant le Pater là où c’est l’usage ; à genoux à l’Agnus Dei.', position: 'credence', actions: [] },
        'communion-pretre': { posture: 'À genoux près de la crédence ; Confiteor avec les servants s’il y a communion des fidèles.', position: 'credence', actions: [] },
        'communion-fideles': {
          posture: 'À genoux ; sur le bord du marchepied s’il communie.',
          position: 'credence',
          actions: [
            { moment: 'montee', signal: '*Indulgentiam*.', action: 'S’il communie, il monte avec les autres servants et s’agenouille sur le bord du marchepied, dans la ligne qui va du thuriféraire (côté Épître) au cérémoniaire (côté Évangile) ; il communie le plateau sous le menton quand son voisin de droite le lui passe, puis le passe à son voisin de gauche. Quand le cérémoniaire se lève, il se lève avec tous et retourne à sa place.', fiche: 'S’il communie : à genoux sur le bord du marchepied, dans la ligne ; plateau passé à gauche ; se lever avec le cérémoniaire', position: 'communion-servant-2', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.', parcours: [{ moment: 'communion-fideles', position: 'credence' }] }
          ]
        },
        'ablutions': { posture: 'À genoux près de la crédence ; il se relève une fois le tabernacle refermé.', position: 'credence', actions: [] },
        'postcommunion': { posture: 'Debout près de la crédence pendant les oraisons là où c’est l’usage.', position: 'credence', actions: [] },
        'renvoi-benediction': {
          posture: 'À genoux près de la crédence pour la bénédiction.',
          position: 'credence',
          actions: [
            { moment: 'benediction', signal: 'Le célébrant bénit le peuple.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'credence', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'credence',
          actions: [
            { si: { roleAbsent: 'crucifere' }, moment: 'verbum-caro', signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il la fait avec lui, puis va prendre la croix dans son support et se place au bas des marches, au milieu, derrière les servants, entre les acolytes.', fiche: 'Génuflexion ; croix de procession ; au milieu, entre les acolytes', position: 'credence', niveau: 'usage', parcours: [{ moment: 'fin', position: 'derriere-milieu-plano' }] }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-milieu',
          actions: [
            { si: { eveque: true }, moment: 'reverence', signal: 'Le célébrant, au bas des marches, salue l’évêque.', action: 'Il reste à sa place pendant ce salut, puis part avec le cortège, avant l’évêque.', fiche: 'Rester en place ; sortir avant l’évêque', position: 'bas-milieu', niveau: 'usage' },
            { si: { rolePresent: 'crucifere' }, moment: 'reverence', signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il fait la génuflexion avec tous et marche à la gauche du thuriféraire jusqu’à la sacristie ; il s’y incline vers la croix et reçoit la bénédiction.', fiche: 'Génuflexion ; à gauche du thuriféraire ; à la sacristie, salut de la croix', position: 'bas-milieu', niveau: 'usage', parcours: [{ moment: 'sacristie', position: 'sacristie' }] },
            { si: { roleAbsent: 'crucifere' }, moment: 'reverence', signal: 'Les servants et le célébrant font la révérence à l’autel.', action: 'Sans faire de révérence, il se met en marche derrière le thuriféraire, entre les acolytes, et précède la procession jusqu’à la sacristie.', fiche: 'Sans révérence : croix derrière le thuriféraire, entre les acolytes', position: 'bas-milieu', niveau: 'usage' },
            { si: { roleAbsent: 'crucifere' }, moment: 'sacristie', signal: 'Arrivé à la sacristie.', action: 'Il se range de côté, la croix tournée vers le célébrant ; il reçoit la bénédiction, puis replace la croix.', fiche: 'Se ranger de côté ; bénédiction ; croix replacée', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       PORTE-FLAMBEAUX (messe chantée, à partir de 6 servants)
       Les deux fiches ne diffèrent que par le côté.
       ===================================================================== */
    'porte-flambeau-1': {
      resume: 'Le premier porte-flambeau (côté Épître) tient un flambeau allumé, à genoux devant l’autel, pendant la consécration. À la messe chantée, les flambeaux sont facultatifs, « normalement deux ». Le reste du temps, il se tient au banc des servants.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Un [[flambeau]], pris à la sacristie au début de la préface.',
      placeDebut: 'Sacristie, dans la procession, derrière les acolytes.',
      attention: [
        'Les deux porte-flambeaux agissent ensemble : ils partent, font la génuflexion, s’agenouillent et se relèvent en même temps.',
        'Le flambeau se tient de la main extérieure (côté Épître : main droite), bien droit ; la main intérieure posée sur la poitrine.',
        'Ils restent jusqu’après l’élévation du calice ; s’il y a communion des fidèles, ils restent, se tiennent debout aux deux extrémités du rail de communion pendant la distribution, et se retirent une fois le tabernacle refermé.',
        'Hors de l’élévation, ils suivent les postures des servants au banc.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis et vérifie que son flambeau est prêt (cierge, allumoir) à la sacristie.', fiche: 'Flambeau vérifié à la sacristie', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout, mains jointes.',
          position: 'banc-servants',
          actions: [
            { moment: 'depart', signal: 'Signal du départ.', action: 'Il marche dans la procession, à droite de l’autre porte-flambeau, derrière les acolytes, mains jointes.', fiche: 'À droite de l’autre porte-flambeau, derrière les acolytes', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il fait la génuflexion *in plano* avec tous, puis va à sa place au banc des servants.', fiche: 'Génuflexion *in plano* ; à sa place, au banc des servants', position: 'bas-cote-epitre', niveau: 'usage', parcours: [{ moment: 'places', position: 'banc-servants' }] },
            { si: { eveque: true }, moment: 'reverence', signal: 'Génuflexion faite au bas des marches.', action: 'Il salue l’évêque d’une inclination de tête.', fiche: 'Inclination de tête à l’évêque', position: 'banc-servants', niveau: 'usage' }
          ]
        },
        'prieres-bas': { posture: 'À genoux au banc des servants ; il dit le Confiteor avec les autres servants, profondément incliné, et se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.', position: 'banc-servants', actions: [] },
        'introit-kyrie': { posture: 'Debout au banc des servants ; assis si le célébrant s’assied.', position: 'banc-servants', actions: [] },
        'gloria': { posture: 'Debout ; assis pendant que le célébrant est assis ; inclinations avec le célébrant ; signe de croix à *Cum Sancto Spiritu*.', position: 'banc-servants', actions: [] },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'banc-servants', actions: [] },
        'epitre': { posture: 'Assis au banc des servants (usage).', position: 'banc-servants', actions: [] },
        'evangile': { posture: 'Debout, tourné vers le livre ; trois petits signes de croix à l’annonce.', position: 'banc-servants', actions: [] },
        'credo': { posture: 'Debout ; assis pendant que le célébrant est assis ; inclination profonde de *Et incarnatus est* à *homo factus est* (génuflexion s’il est debout).', position: 'banc-servants', actions: [] },
        'offertoire': { posture: 'Assis au banc des servants ; debout pour l’encensement des servants s’il a lieu.', position: 'banc-servants', actions: [] },
        'lavabo': { posture: 'Assis au banc des servants.', position: 'banc-servants', actions: [] },
        'preface-sanctus': {
          posture: 'Debout ; puis à genoux *in plano*, devant l’autel, avec le flambeau.',
          position: 'flambeaux-epitre',
          actions: [
            { moment: 'preface', signal: 'Le célébrant commence la préface.', action: 'Avec l’autre porte-flambeau, il va au milieu, fait la génuflexion *in plano* et se rend à la sacristie, où il allume son flambeau.', fiche: 'Génuflexion au milieu ensemble ; flambeau allumé à la sacristie', position: 'sacristie', niveau: 'usage' },
            { moment: 'sanctus', signal: 'Le chœur commence le Sanctus.', action: 'Ils reviennent ensemble, le flambeau tenu de la main extérieure ; arrivés au milieu, ils font ensemble la génuflexion *in plano*, se séparent et s’agenouillent sur le pavement devant l’autel, lui du côté de l’Épître.', fiche: 'Flambeau dans la main extérieure ; génuflexion au milieu ensemble ; à genoux devant l’autel, côté Épître', position: 'flambeaux-epitre', niveau: 'usage', note: 'Flambeaux facultatifs à la messe chantée, normalement deux.' }
          ]
        },
        'canon-avant': { posture: 'À genoux *in plano*, devant l’autel côté Épître, tenant le flambeau droit.', position: 'flambeaux-epitre', actions: [] },
        'consecration': {
          posture: 'À genoux *in plano*, devant l’autel côté Épître, tenant le flambeau ; inclination profonde aux génuflexions du célébrant.',
          position: 'flambeaux-epitre',
          actions: [
            { moment: 'elevation-hostie', signal: 'Le célébrant élève l’hostie, puis le calice.', action: 'Il regarde l’hostie (puis le calice) élevé, et s’incline profondément pendant les génuflexions du célébrant.', fiche: 'Regarder l’élévation ; inclination profonde aux génuflexions', position: 'flambeaux-epitre', niveau: 'usage' },
            { moment: 'fin', signal: 'Calice reposé et génuflexion du célébrant faite, s’il n’y a pas de communion des fidèles.', action: 'Il se lève avec l’autre porte-flambeau, ils font ensemble la génuflexion au milieu et rapportent les flambeaux à la sacristie, puis reviennent au banc des servants (génuflexion au milieu en passant).', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour au banc', position: 'banc-servants', niveau: 'usage', note: 'Sans communion des fidèles, ils se retirent après l’élévation.', horsPlan: true }
          ]
        },
        'canon-fin': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau (s’il y a communion des fidèles).', position: 'flambeaux-epitre', actions: [] },
        'pater-agnus': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau.', position: 'flambeaux-epitre', actions: [] },
        'communion-pretre': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau.', position: 'flambeaux-epitre', actions: [] },
        'communion-fideles': {
          posture: 'À genoux devant l’autel avec le flambeau ; puis debout à l’extrémité du rail de communion pendant la distribution.',
          position: 'flambeaux-epitre',
          actions: [
            { moment: 'communion-fideles', signal: 'Après la communion des servants, le célébrant descend vers le rail de communion.', action: 'Avec l’autre porte-flambeau, il se lève, fait la génuflexion au milieu, *in plano*, et va se placer debout, le flambeau à la main, à l’extrémité droite (côté Épître) du rail de communion.', fiche: 'Génuflexion au milieu ensemble ; debout au bout du rail, côté Épître', position: 'rail-extremite-epitre', niveau: 'usage', note: 'Les autres servants restent à genoux.' },
            { moment: 'fin', signal: 'Le tabernacle est refermé.', action: 'Ils reviennent au milieu, font ensemble la génuflexion *in plano*, rapportent les flambeaux à la sacristie et reviennent au banc des servants.', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour au banc', position: 'banc-servants', niveau: 'usage' }
          ]
        },
        'ablutions': { posture: 'À genoux au banc des servants ; il se relève une fois le tabernacle refermé.', position: 'banc-servants', actions: [] },
        'postcommunion': { posture: 'Debout au banc des servants pendant les oraisons.', position: 'banc-servants', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'banc-servants', actions: [] },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'banc-servants',
          actions: [
            { moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il va prendre sa place dans la procession, au bas des marches.', fiche: 'À sa place dans la procession', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-cote-epitre',
          actions: [
            { si: { eveque: true }, moment: 'reverence', signal: 'Le célébrant, au bas des marches, salue l’évêque.', action: 'Il reste à sa place pendant ce salut, puis part avec le cortège, avant l’évêque.', fiche: 'Rester en place ; sortir avant l’évêque', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'reverence', signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* avec tous et rentre à la sacristie à sa place dans la procession ; il s’y incline vers la croix et reçoit la bénédiction.', fiche: 'Génuflexion *in plano* ; départ ; à la sacristie, salut de la croix', position: 'bas-cote-epitre', niveau: 'usage', parcours: [{ moment: 'sacristie', position: 'sacristie' }] }
          ]
        }
      }
    },

    'porte-flambeau-2': {
      resume: 'Le second porte-flambeau (côté Évangile) tient un flambeau allumé, à genoux devant l’autel, pendant la consécration. À la messe chantée, les flambeaux sont facultatifs, « normalement deux ». Le reste du temps, il se tient au banc des servants.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Un [[flambeau]], pris à la sacristie au début de la préface.',
      placeDebut: 'Sacristie, dans la procession, derrière les acolytes.',
      attention: [
        'Les deux porte-flambeaux agissent ensemble : ils partent, font la génuflexion, s’agenouillent et se relèvent en même temps.',
        'Le flambeau se tient de la main extérieure (côté Évangile : main gauche), bien droit ; la main intérieure posée sur la poitrine.',
        'Ils restent jusqu’après l’élévation du calice ; s’il y a communion des fidèles, ils restent, se tiennent debout aux deux extrémités du rail de communion pendant la distribution, et se retirent une fois le tabernacle refermé.',
        'Hors de l’élévation, ils suivent les postures des servants au banc.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis et vérifie que son flambeau est prêt à la sacristie.', fiche: 'Flambeau vérifié à la sacristie', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout, mains jointes.',
          position: 'banc-servants',
          actions: [
            { moment: 'depart', signal: 'Signal du départ.', action: 'Il marche dans la procession, à gauche de l’autre porte-flambeau, derrière les acolytes, mains jointes.', fiche: 'À gauche de l’autre porte-flambeau, derrière les acolytes', position: 'bas-cote-evangile', niveau: 'usage' },
            { moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il fait la génuflexion *in plano* avec tous, puis va à sa place au banc des servants.', fiche: 'Génuflexion *in plano* ; à sa place, au banc des servants', position: 'bas-cote-evangile', niveau: 'usage', parcours: [{ moment: 'places', position: 'banc-servants' }] },
            { si: { eveque: true }, moment: 'reverence', signal: 'Génuflexion faite au bas des marches.', action: 'Il salue l’évêque d’une inclination de tête.', fiche: 'Inclination de tête à l’évêque', position: 'banc-servants', niveau: 'usage' }
          ]
        },
        'prieres-bas': { posture: 'À genoux au banc des servants ; il dit le Confiteor avec les autres servants, profondément incliné, et se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.', position: 'banc-servants', actions: [] },
        'introit-kyrie': { posture: 'Debout au banc des servants ; assis si le célébrant s’assied.', position: 'banc-servants', actions: [] },
        'gloria': { posture: 'Debout ; assis pendant que le célébrant est assis ; inclinations avec le célébrant ; signe de croix à *Cum Sancto Spiritu*.', position: 'banc-servants', actions: [] },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'banc-servants', actions: [] },
        'epitre': { posture: 'Assis au banc des servants (usage).', position: 'banc-servants', actions: [] },
        'evangile': { posture: 'Debout, tourné vers le livre ; trois petits signes de croix à l’annonce.', position: 'banc-servants', actions: [] },
        'credo': { posture: 'Debout ; assis pendant que le célébrant est assis ; inclination profonde de *Et incarnatus est* à *homo factus est* (génuflexion s’il est debout).', position: 'banc-servants', actions: [] },
        'offertoire': { posture: 'Assis au banc des servants ; debout pour l’encensement des servants s’il a lieu.', position: 'banc-servants', actions: [] },
        'lavabo': { posture: 'Assis au banc des servants.', position: 'banc-servants', actions: [] },
        'preface-sanctus': {
          posture: 'Debout ; puis à genoux *in plano*, devant l’autel, avec le flambeau.',
          position: 'flambeaux-evangile',
          actions: [
            { moment: 'preface', signal: 'Le célébrant commence la préface.', action: 'Avec l’autre porte-flambeau, il va au milieu, fait la génuflexion *in plano* et se rend à la sacristie, où il allume son flambeau.', fiche: 'Génuflexion au milieu ensemble ; flambeau allumé à la sacristie', position: 'sacristie', niveau: 'usage' },
            { moment: 'sanctus', signal: 'Le chœur commence le Sanctus.', action: 'Ils reviennent ensemble ; arrivés au milieu, ils font ensemble la génuflexion *in plano*, se séparent et s’agenouillent sur le pavement devant l’autel, lui du côté de l’Évangile.', fiche: 'Flambeau dans la main extérieure ; génuflexion au milieu ensemble ; à genoux devant l’autel, côté Évangile', position: 'flambeaux-evangile', niveau: 'usage', note: 'Flambeaux facultatifs à la messe chantée, normalement deux.' }
          ]
        },
        'canon-avant': { posture: 'À genoux *in plano*, devant l’autel côté Évangile, tenant le flambeau droit.', position: 'flambeaux-evangile', actions: [] },
        'consecration': {
          posture: 'À genoux *in plano*, devant l’autel côté Évangile, tenant le flambeau ; inclination profonde aux génuflexions du célébrant.',
          position: 'flambeaux-evangile',
          actions: [
            { moment: 'elevation-hostie', signal: 'Le célébrant élève l’hostie, puis le calice.', action: 'Il regarde l’hostie (puis le calice) élevé, et s’incline profondément pendant les génuflexions du célébrant.', fiche: 'Regarder l’élévation ; inclination profonde aux génuflexions', position: 'flambeaux-evangile', niveau: 'usage' },
            { moment: 'fin', signal: 'Calice reposé et génuflexion du célébrant faite, s’il n’y a pas de communion des fidèles.', action: 'Il se lève avec l’autre porte-flambeau, ils font ensemble la génuflexion au milieu et rapportent les flambeaux à la sacristie, puis reviennent au banc des servants.', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour au banc', position: 'banc-servants', niveau: 'usage', note: 'Sans communion des fidèles, ils se retirent après l’élévation.', horsPlan: true }
          ]
        },
        'canon-fin': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau (s’il y a communion des fidèles).', position: 'flambeaux-evangile', actions: [] },
        'pater-agnus': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau.', position: 'flambeaux-evangile', actions: [] },
        'communion-pretre': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau.', position: 'flambeaux-evangile', actions: [] },
        'communion-fideles': {
          posture: 'À genoux devant l’autel avec le flambeau ; puis debout à l’extrémité du rail de communion pendant la distribution.',
          position: 'flambeaux-evangile',
          actions: [
            { moment: 'communion-fideles', signal: 'Après la communion des servants, le célébrant descend vers le rail de communion.', action: 'Avec l’autre porte-flambeau, il se lève, fait la génuflexion au milieu, *in plano*, et va se placer debout, le flambeau à la main, à l’extrémité gauche (côté Évangile) du rail de communion.', fiche: 'Génuflexion au milieu ensemble ; debout au bout du rail, côté Évangile', position: 'rail-extremite-evangile', niveau: 'usage', note: 'Les autres servants restent à genoux.' },
            { moment: 'fin', signal: 'Le tabernacle est refermé.', action: 'Ils reviennent au milieu, font ensemble la génuflexion *in plano*, rapportent les flambeaux à la sacristie et reviennent au banc des servants.', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour au banc', position: 'banc-servants', niveau: 'usage' }
          ]
        },
        'ablutions': { posture: 'À genoux au banc des servants ; il se relève une fois le tabernacle refermé.', position: 'banc-servants', actions: [] },
        'postcommunion': { posture: 'Debout au banc des servants pendant les oraisons.', position: 'banc-servants', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'banc-servants', actions: [] },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'banc-servants',
          actions: [
            { moment: 'fin', signal: 'Fin du dernier évangile.', action: 'Il va prendre sa place dans la procession, au bas des marches.', fiche: 'À sa place dans la procession', position: 'bas-cote-evangile', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-cote-evangile',
          actions: [
            { si: { eveque: true }, moment: 'reverence', signal: 'Le célébrant, au bas des marches, salue l’évêque.', action: 'Il reste à sa place pendant ce salut, puis part avec le cortège, avant l’évêque.', fiche: 'Rester en place ; sortir avant l’évêque', position: 'bas-cote-evangile', niveau: 'usage' },
            { moment: 'reverence', signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il fait la génuflexion *in plano* avec tous et rentre à la sacristie à sa place dans la procession ; il s’y incline vers la croix et reçoit la bénédiction.', fiche: 'Génuflexion *in plano* ; départ ; à la sacristie, salut de la croix', position: 'bas-cote-evangile', niveau: 'usage', parcours: [{ moment: 'sacristie', position: 'sacristie' }] }
          ]
        }
      }
    },

    /* =====================================================================
       CRUCIFÈRE (messe chantée, 8 servants)
       ===================================================================== */
    'crucifere': {
      resume: 'Le crucifère porte la croix de procession à l’entrée et à la sortie, entre les deux acolytes. À la messe chantée d’un prêtre, c’est un usage courant : aucune règle ne l’impose ni ne l’interdit. Pendant la messe, il se tient au banc des servants.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'La [[croix-procession|croix de procession]], le crucifix tourné vers l’avant.',
      placeDebut: 'Sacristie, derrière le thuriféraire, entre les deux acolytes.',
      attention: [
        'En portant la croix, il ne fait ni génuflexion ni inclination ; il s’arrête simplement pendant que les autres font la révérence.',
        'Il tient la croix de la main droite plus haut, la main gauche plus bas, la hampe droite, le crucifix tourné dans le sens de la marche.',
        'Hors de l’entrée et de la sortie, il suit les postures des servants au banc.'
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
            { moment: 'arrivee', signal: 'Arrivé au bas des marches.', action: 'Il s’arrête au milieu, sans faire de révérence, pendant que les autres font la génuflexion ; puis il va placer la croix dans son support, près de la crédence (côté Épître).', fiche: 'Au milieu, sans révérence ; croix dans son support, côté Épître', position: 'bas-milieu', niveau: 'usage', parcours: [{ moment: 'places', position: 'credence' }] },
            { moment: 'places', signal: 'Croix placée.', action: 'Il fait la génuflexion *in plano* au milieu (s’il y passe) et va à sa place au banc des servants.', fiche: 'À sa place, au banc des servants', position: 'banc-servants', niveau: 'usage' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Génuflexion faite au bas des marches.', action: 'Il salue l’évêque d’une inclination de tête.', fiche: 'Inclination de tête à l’évêque', position: 'credence', niveau: 'usage' }
          ]
        },
        'prieres-bas': { posture: 'À genoux au banc des servants ; il dit le Confiteor avec les autres servants, profondément incliné, et se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.', position: 'banc-servants', actions: [] },
        'introit-kyrie': { posture: 'Debout au banc des servants ; assis si le célébrant s’assied.', position: 'banc-servants', actions: [] },
        'gloria': { posture: 'Debout ; assis pendant que le célébrant est assis ; inclinations avec le célébrant ; signe de croix à *Cum Sancto Spiritu*.', position: 'banc-servants', actions: [] },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'banc-servants', actions: [] },
        'epitre': { posture: 'Assis au banc des servants (usage).', position: 'banc-servants', actions: [] },
        'evangile': { posture: 'Debout, tourné vers le livre ; trois petits signes de croix à l’annonce.', position: 'banc-servants', actions: [] },
        'credo': { posture: 'Debout ; assis pendant que le célébrant est assis ; inclination profonde de *Et incarnatus est* à *homo factus est* (génuflexion s’il est debout).', position: 'banc-servants', actions: [] },
        'offertoire': { posture: 'Assis au banc des servants ; debout pour l’encensement des servants s’il a lieu.', position: 'banc-servants', actions: [] },
        'lavabo': { posture: 'Assis au banc des servants.', position: 'banc-servants', actions: [] },
        'preface-sanctus': { posture: 'Debout pendant la préface ; à genoux au Sanctus.', position: 'banc-servants', actions: [] },
        'canon-avant': { posture: 'À genoux au banc des servants.', position: 'banc-servants', actions: [] },
        'consecration': { posture: 'À genoux ; inclination profonde aux génuflexions du célébrant.', position: 'banc-servants', actions: [] },
        'canon-fin': { posture: 'À genoux au banc des servants.', position: 'banc-servants', actions: [] },
        'pater-agnus': { posture: 'À genoux (debout pendant le Pater là où c’est l’usage).', position: 'banc-servants', actions: [] },
        'communion-pretre': { posture: 'À genoux ; Confiteor avec les servants s’il y a communion des fidèles.', position: 'banc-servants', actions: [] },
        'communion-fideles': {
          posture: 'À genoux ; sur le bord du marchepied s’il communie.',
          position: 'banc-servants',
          actions: [
            { moment: 'montee', signal: '*Indulgentiam*.', action: 'S’il communie, il monte avec les autres servants et s’agenouille sur le bord du marchepied, dans la ligne qui va du thuriféraire (côté Épître) au cérémoniaire (côté Évangile) ; il communie le plateau sous le menton quand son voisin de droite le lui passe, puis le passe à son voisin de gauche. Quand le cérémoniaire se lève, il se lève avec tous et retourne à sa place.', fiche: 'S’il communie : à genoux sur le bord du marchepied, dans la ligne ; plateau passé à gauche ; se lever avec le cérémoniaire', position: 'communion-servant-5', niveau: 'usage', note: 'Le thuriféraire, qui a pris le plateau, est à l’extrémité côté Épître et communie le premier ; le plateau passe de l’un à l’autre jusqu’au cérémoniaire, qui communie le dernier ; quand il se lève, tous se lèvent et regagnent leur place.', parcours: [{ moment: 'communion-fideles', position: 'banc-servants' }] }
          ]
        },
        'ablutions': { posture: 'À genoux au banc des servants ; il se relève une fois le tabernacle refermé.', position: 'banc-servants', actions: [] },
        'postcommunion': { posture: 'Debout pendant les oraisons.', position: 'banc-servants', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'banc-servants', actions: [] },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'banc-servants',
          actions: [
            { moment: 'verbum-caro', signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il la fait avec lui, puis va prendre la croix dans son support et se place au bas des marches, au milieu, derrière les servants, entre les acolytes.', fiche: 'Génuflexion ; croix de procession ; au milieu, entre les acolytes', position: 'credence', niveau: 'usage', parcours: [{ moment: 'fin', position: 'derriere-milieu-plano' }] }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, portant la croix.',
          position: 'bas-milieu',
          actions: [
            { si: { eveque: true }, moment: 'reverence', signal: 'Le célébrant, au bas des marches, salue l’évêque.', action: 'Il reste à sa place pendant ce salut, puis part avec le cortège, avant l’évêque.', fiche: 'Rester en place ; sortir avant l’évêque', position: 'bas-milieu', niveau: 'usage' },
            { moment: 'reverence', signal: 'Les servants et le célébrant font la révérence à l’autel.', action: 'Sans faire de révérence, il se met en marche derrière le thuriféraire, entre les acolytes, et précède la procession jusqu’à la sacristie.', fiche: 'Sans révérence : croix derrière le thuriféraire, entre les acolytes', position: 'bas-milieu', niveau: 'usage' },
            { moment: 'sacristie', signal: 'Arrivé à la sacristie.', action: 'Il se range de côté, la croix tournée vers le célébrant ; il reçoit la bénédiction, puis replace la croix.', fiche: 'Se ranger de côté ; bénédiction ; croix replacée', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       CHAPELAIN DE L'ÉVÊQUE (messe chantée, évêque présent)
       Livre à baiser et instrument de paix : gestes du chapelain à la
       messe basse (Cérémonial des évêques), retenus à la messe chantée
       (V04). Ses actions propres portent si: { rolePresent: 'chapelain' }
       pour ne pas passer au servant qui cumule sa fonction.
       ===================================================================== */
    'chapelain': {
      resume: 'Il assiste l’évêque diocésain présent à la messe chantée : il lui porte le livre de l’évangile à baiser et lui présente l’instrument de paix.',
      vetements: 'Soutane et [[surplis]] (cotta).',
      objets: 'L’[[instrument-paix|instrument de paix]], son voile et un [[purificatoire]], préparés à la crédence.',
      placeDebut: 'Auprès de l’évêque, qu’il accompagne à son siège.',
      attention: [
        'Il se tient près du siège de l’évêque, un peu en arrière, et en suit les postures.',
        'Il ne fait aucune révérence avant d’avoir présenté le livre ou la paix au baiser ; après le baiser, il fait la génuflexion à l’évêque.',
        'En passant devant le milieu de l’autel, génuflexion *in plano*.',
        'La formule de la paix : il dit *Pax tecum* en présentant l’instrument ; on lui répond *Et cum spiritu tuo*.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.', position: 'pres-siege-eveque',
          actions: [
            { signal: 'Avant la messe.', action: 'Il s’assure que l’instrument de paix, son voile et un purificatoire sont à la crédence.', fiche: 'Instrument de paix, voile et purificatoire à la crédence', position: 'credence', niveau: 'usage' },
            { si: { rolePresent: 'chapelain' }, signal: 'L’évêque se rend à son siège, avant l’entrée du clergé.', action: 'Il l’accompagne et se place près de son siège, un peu en arrière.', fiche: 'L’accompagner ; debout près de son siège', position: 'pres-siege-eveque', niveau: 'usage' }
          ]
        },
        'entree': { posture: 'Debout près du siège de l’évêque, un peu en arrière.', position: 'pres-siege-eveque', actions: [] },
        'prieres-bas': { posture: 'À genoux près du siège de l’évêque, comme lui ; il s’incline au Confiteor.', position: 'pres-siege-eveque', actions: [] },
        'introit-kyrie': { posture: 'Comme l’évêque : debout, assis quand il s’assied.', position: 'pres-siege-eveque', actions: [] },
        'gloria': { posture: 'Comme l’évêque : debout, assis quand il s’assied ; inclinations aux mots prévus ; signe de croix à *Cum Sancto Spiritu*.', position: 'pres-siege-eveque', actions: [] },
        'collecte': { posture: 'Debout.', position: 'pres-siege-eveque', actions: [] },
        'epitre': { posture: 'Assis, comme l’évêque.', position: 'pres-siege-eveque', actions: [] },
        'evangile': {
          posture: 'Debout pendant l’évangile.', position: 'pres-siege-eveque',
          actions: [
            { si: { rolePresent: 'chapelain' }, signal: 'Le célébrant annonce l’évangile.', action: 'Il fait les trois petits signes de croix avec l’évêque.', fiche: 'Trois petits signes de croix', position: 'pres-siege-eveque', niveau: 'rubrique' },
            { signal: 'Fin de l’évangile (*Laus tibi, Christe*).', action: 'Il prend le missel au coin de l’Évangile et le porte ouvert à l’évêque, sans aucune révérence, en lui montrant le début de l’évangile ; l’évêque le baise.', fiche: 'Livre ouvert porté à l’évêque, sans révérence ; début du texte montré', position: 'siege-eveque', niveau: 'usage', note: 'Le livre est porté à l’évêque, par le chapelain.' },
            { signal: 'L’évêque a baisé le livre en disant *Per evangelica dicta*.', action: 'Il ferme le livre, fait la génuflexion à l’évêque et rapporte le missel sur l’autel, du côté de l’Évangile, près du corporal (génuflexion *in plano* au milieu en passant).', fiche: 'Livre fermé ; génuflexion à l’évêque ; missel sur l’autel, côté Évangile (génuflexion au milieu)', position: 'coin-evangile-marches', niveau: 'usage', note: 'Génuflexion à l’évêque.' }
          ]
        },
        'credo': { posture: 'Comme l’évêque : debout, assis quand il s’assied ; à genoux (ou incliné s’il est assis) à *Et incarnatus est*.', position: 'pres-siege-eveque', actions: [] },
        'offertoire': { posture: 'Assis ; debout pendant que l’évêque est encensé.', position: 'pres-siege-eveque', actions: [] },
        'lavabo': { posture: 'Assis.', position: 'pres-siege-eveque', actions: [] },
        'preface-sanctus': { posture: 'Debout ; à genoux au Sanctus.', position: 'pres-siege-eveque', actions: [] },
        'canon-avant': { posture: 'À genoux près du siège de l’évêque.', position: 'pres-siege-eveque', actions: [] },
        'consecration': { posture: 'À genoux ; il s’incline profondément aux élévations.', position: 'pres-siege-eveque', actions: [] },
        'canon-fin': { posture: 'À genoux.', position: 'pres-siege-eveque', actions: [] },
        'pater-agnus': {
          posture: 'Debout ou à genoux comme l’évêque ; puis debout pour porter la paix.', position: 'pres-siege-eveque',
          actions: [
            { moment: 'agnus', signal: 'Le célébrant dit l’Agnus Dei.', action: 'Il prend à la crédence l’instrument de paix, couvert de son voile, avec un purificatoire, monte et s’agenouille sur le bord du marchepied, à droite du célébrant ; il découvre l’instrument.', fiche: 'Instrument de paix et purificatoire ; à genoux sur le bord du marchepied, à droite', position: 'marchepied-droite', niveau: 'usage', note: 'À la messe chantée sans ministres sacrés, la paix se donne avec l’instrument de paix.' },
            { signal: 'Le célébrant a dit la première oraison et baisé l’autel.', action: 'Il lui présente l’instrument de paix à baiser ; le célébrant dit *Pax tecum* ; il répond *Et cum spiritu tuo*.', fiche: 'Instrument à baiser ; **Et cum spiritu tuo**', position: 'marchepied-droite', niveau: 'usage' },
            { signal: 'Le célébrant a baisé l’instrument.', action: 'Il l’essuie avec le purificatoire, descend (génuflexion *in plano* au milieu) et le porte à l’évêque sans aucune révérence ; il le lui présente en disant *Pax tecum* ; l’évêque répond *Et cum spiritu tuo* et le baise.', fiche: 'Essuyer ; génuflexion au milieu ; à l’évêque, sans révérence : **Pax tecum**', position: 'siege-eveque', niveau: 'usage' },
            { signal: 'L’évêque a baisé l’instrument.', action: 'Il fait la génuflexion à l’évêque, rapporte l’instrument à la crédence et revient à sa place (génuflexion *in plano* au milieu en passant).', fiche: 'Génuflexion à l’évêque ; instrument à la crédence (génuflexion au milieu)', position: 'credence', niveau: 'usage', note: 'Génuflexion à l’évêque.' }
          ]
        },
        'communion-pretre': { posture: 'À genoux près du siège de l’évêque.', position: 'pres-siege-eveque', actions: [] },
        'communion-fideles': { posture: 'À genoux ; il se relève une fois le tabernacle refermé.', position: 'pres-siege-eveque', actions: [] },
        'ablutions': { posture: 'Comme l’évêque.', position: 'pres-siege-eveque', actions: [] },
        'postcommunion': { posture: 'Debout.', position: 'pres-siege-eveque', actions: [] },
        'renvoi-benediction': {
          posture: 'Debout ; il se signe à la bénédiction.', position: 'pres-siege-eveque',
          actions: [
            { si: { rolePresent: 'chapelain' }, moment: 'benediction', signal: 'Le célébrant bénit le peuple.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'pres-siege-eveque', niveau: 'usage' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'pres-siege-eveque',
          actions: [
            { si: { rolePresent: 'chapelain' }, signal: 'Le célébrant commence le dernier évangile.', action: 'Il fait les trois petits signes de croix et la génuflexion à *Et Verbum caro factum est*, avec l’évêque.', fiche: 'Trois petits signes de croix ; génuflexion à *Et Verbum caro factum est*', position: 'pres-siege-eveque', niveau: 'rubrique' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout.', position: 'pres-siege-eveque',
          actions: [
            { si: { rolePresent: 'chapelain' }, signal: 'Le célébrant, au bas de l’autel, salue l’évêque.', action: 'Il reste près de l’évêque pendant le départ du cortège, puis l’accompagne quand il se retire.', fiche: 'Rester près de l’évêque, puis l’accompagner', position: 'pres-siege-eveque', niveau: 'usage', note: 'Le cortège part avant l’évêque.' }
          ]
        }
      }
    },

    /* =====================================================================
       ÉVÊQUE DIOCÉSAIN (assistant à la messe chantée, en rochet et mozette)
       Aucun texte ne traite ce cas : on retient ce que disent les textes
       voisins (V04). Postures : par analogie avec les règles du chœur (V48).
       ===================================================================== */
    'eveque': {
      resume: 'L’évêque diocésain assiste à la messe chantée d’un prêtre, en rochet et mozette, au siège préparé pour lui à la première place du chœur ; il n’y a pas de trône. Il reçoit le livre de l’évangile à baiser, il est encensé une seule fois, à l’offertoire, et reçoit la paix avec l’instrument. Le célébrant le salue en arrivant et en partant et s’incline vers lui avant de bénir le peuple.',
      vetements: 'Soutane violette, [[rochet]], [[mozette]], croix pectorale, [[calotte]] et [[barrette]] violettes.',
      objets: 'Aucun.',
      placeDebut: 'Siège préparé à la première place du chœur (le plan le place du côté de l’Évangile).',
      attention: [
        'Postures : celles du chœur (debout, assis quand le célébrant est assis, à genoux de la fin du Sanctus jusqu’après l’élévation et pendant la communion).',
        'Il n’est encensé qu’une fois, après l’oblation, de trois coups doubles',
        'Il n’est pas béni : le célébrant s’incline profondément vers lui avant de bénir le peuple, du côté où il n’est pas.',
        'Calotte : ôtée à la préface et reprise après la communion, comme au chœur.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout ; calotte sur la tête.', position: 'siege-eveque',
          actions: [
            { signal: 'Avant l’entrée du clergé.', action: 'Il se rend à son siège, accompagné du chapelain.', fiche: 'À son siège, avec le chapelain', position: 'siege-eveque', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout à son siège pendant l’entrée du clergé.', position: 'siege-eveque',
          actions: [
            { signal: 'Le célébrant, arrivé au bas de l’autel, le salue par une inclination profonde et attend, tourné vers lui.', action: 'Il lui fait signe de commencer la messe.', fiche: 'Signe de commencer', position: 'siege-eveque', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux à son siège ; il s’incline au Confiteor.', position: 'siege-eveque',
          actions: [
            { signal: 'Le célébrant commence les prières au bas de l’autel.', action: 'Il s’agenouille à son siège pendant ces prières, comme le chœur.', fiche: 'À genoux à son siège', position: 'siege-eveque', niveau: 'usage' }
          ]
        },
        'introit-kyrie': { posture: 'Debout ; assis quand le célébrant s’assied.', position: 'siege-eveque', actions: [] },
        'gloria': { posture: 'Debout ; assis quand le célébrant s’assied ; il incline la tête aux mots prévus et se signe à *Cum Sancto Spiritu*.', position: 'siege-eveque', actions: [] },
        'collecte': { posture: 'Debout.', position: 'siege-eveque', actions: [] },
        'epitre': { posture: 'Assis pendant l’épître et le graduel.', position: 'siege-eveque', actions: [] },
        'evangile': {
          posture: 'Debout, tourné vers le livre ; debout pour baiser le livre.', position: 'siege-eveque',
          actions: [
            { signal: 'Le célébrant annonce l’évangile.', action: 'Il fait du pouce les trois petits signes de croix sur le front, la bouche et la poitrine.', fiche: 'Trois petits signes de croix', position: 'siege-eveque', niveau: 'rubrique' },
            { signal: 'Le chapelain (ou celui qui en tient la place) lui présente le missel ouvert.', action: 'Il baise le début du texte de l’évangile en disant la formule.', fiche: 'Baiser du livre, **Per evangelica dicta**', position: 'siege-eveque', texte: 'Per evangelica dicta deleantur nostra delicta.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'usage', note: 'Le livre est porté à l’évêque, qui dit la formule.' }
          ]
        },
        'credo': { posture: 'Debout ; assis quand le célébrant s’assied ; à *Et incarnatus est*, à genoux s’il est debout, incliné s’il est assis.', position: 'siege-eveque', actions: [] },
        'offertoire': {
          posture: 'Assis ; debout pour être encensé.', position: 'siege-eveque',
          actions: [
            { si: { rolePresent: 'ceremoniaire' }, moment: 'encensement-eveque', signal: 'Après avoir encensé le célébrant, le cérémoniaire vient devant lui et s’incline.', action: 'Debout, il reçoit l’encensement de trois coups doubles ; puis il se rassied.', fiche: 'Debout ; encensé : trois coups doubles ; se rasseoir', position: 'siege-eveque', niveau: 'usage', note: 'Encensé une seule fois, après l’oblation, de trois coups, par le cérémoniaire.' },
            { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, moment: 'encensement-eveque', signal: 'Après avoir encensé le célébrant, le thuriféraire vient devant lui et s’incline.', action: 'Debout, il reçoit l’encensement de trois coups doubles ; puis il se rassied.', fiche: 'Debout ; encensé : trois coups doubles ; se rasseoir', position: 'siege-eveque', niveau: 'usage', note: 'Encensé une seule fois, après l’oblation, de trois coups, par le thuriféraire.' }
          ]
        },
        'lavabo': { posture: 'Assis.', position: 'siege-eveque', actions: [] },
        'preface-sanctus': {
          posture: 'Debout, tête découverte ; à genoux au Sanctus.', position: 'siege-eveque',
          actions: [
            { signal: 'Le célébrant chante *Per omnia saecula saeculorum* avant la préface.', action: 'Il ôte la [[calotte]].', fiche: 'Calotte ôtée', position: 'siege-eveque', niveau: 'usage' }
          ]
        },
        'canon-avant': { posture: 'À genoux, tête découverte.', position: 'siege-eveque', actions: [] },
        'consecration': { posture: 'À genoux, tête découverte ; il s’incline profondément aux élévations.', position: 'siege-eveque', actions: [] },
        'canon-fin': { posture: 'À genoux, tête découverte.', position: 'siege-eveque', actions: [] },
        'pater-agnus': {
          posture: 'Debout, tête découverte.', position: 'siege-eveque',
          actions: [
            { signal: 'Le chapelain (ou celui qui en tient la place) lui présente l’instrument de paix en disant *Pax tecum*.', action: 'Il répond *Et cum spiritu tuo* et baise l’instrument.', fiche: '**Et cum spiritu tuo** ; baiser de l’instrument', position: 'siege-eveque', niveau: 'usage', note: 'Paix avec l’instrument à l’évêque qui assiste en habit de chœur.' }
          ]
        },
        'communion-pretre': { posture: 'À genoux, tête découverte.', position: 'siege-eveque', actions: [] },
        'communion-fideles': { posture: 'À genoux, tête découverte ; il se relève une fois le tabernacle refermé.', position: 'siege-eveque', actions: [] },
        'ablutions': {
          posture: 'Assis.', position: 'siege-eveque',
          actions: [
            { moment: 'purification', signal: 'La communion est achevée : le célébrant prend la purification.', action: 'Il reprend la calotte.', fiche: 'Calotte remise', position: 'siege-eveque', niveau: 'usage' }
          ]
        },
        'postcommunion': { posture: 'Debout.', position: 'siege-eveque', actions: [] },
        'renvoi-benediction': {
          posture: 'Debout.', position: 'siege-eveque',
          actions: [
            { signal: 'Le célébrant se tourne vers lui et s’incline profondément avant de bénir.', action: 'Il lui fait un signe de tête pour l’autoriser à bénir ; il n’est pas béni lui-même.', fiche: 'Signe de tête pour l’autoriser à bénir', position: 'siege-eveque', niveau: 'usage' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'siege-eveque',
          actions: [
            { signal: 'Le célébrant annonce le dernier évangile.', action: 'Il fait les trois petits signes de croix et la génuflexion à *Et Verbum caro factum est*.', fiche: 'Trois petits signes de croix ; génuflexion à *Et Verbum caro factum est*', position: 'siege-eveque', niveau: 'rubrique' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout à son siège.', position: 'siege-eveque',
          actions: [
            { signal: 'Le célébrant, au bas de l’autel, se tourne vers lui et le salue d’une inclination profonde.', action: 'Il reste à son siège pendant le départ du cortège, puis se retire avec le chapelain.', fiche: 'À son siège jusqu’au départ du cortège', position: 'siege-eveque', niveau: 'usage' }
          ]
        }
      }
    }
  }
};
