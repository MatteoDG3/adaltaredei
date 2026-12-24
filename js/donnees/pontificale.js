/* =========================================================================
   pontificale.js — Messe pontificale au trône (l'évêque diocésain célèbre)
   -------------------------------------------------------------------------
   Phase 1 : configuration (voir RECAPITULATIF.md). Phase 5a : clergé
   (évêque célébrant, prêtre assistant, diacres assistants — fonction en
   fin de fichier —, diacre, sous-diacre, sous-diacre porte-croix).
   Phase 5b1 : servants du trône (porte-mitre, porte-crosse, porte-livre, porte-bougeoir, caudataire, porte-grémial, lavabo). Phase 5b2 : cérémoniaires, thuriféraire, naviculaire, acolytes et porte-flambeaux (fonctions en fin de fichier). Réponses V92 à V110 appliquées (13/12) ; Tierce non décrite. L'aspersion n'est pas proposée : le Cérémonial des
   évêques l'omet quand l'évêque célèbre solennellement.
   Structure : voir l'en-tête de basse.js. « evequeObligatoire » : la case
   « Évêque diocésain présent » est cochée et grisée.
   ========================================================================= */

var DONNEES_TYPES = DONNEES_TYPES || {};

DONNEES_TYPES.pontificale = {
  nom: 'Messe pontificale au trône',
  nomCourt: 'Pontificale',
  redige: { avecEveque: true },

  // Tous les rôles ont leur fiche (phase 5b2 achevée).
  rolesEnPreparation: { avecEveque: [] },
  evequeObligatoire: true,
  explicationEveque: 'À la messe pontificale au trône, c’est l’évêque diocésain qui célèbre.',

  parties: [
    'sacristie-avant', 'entree', 'habillement-trone', 'prieres-bas', 'introit-kyrie', 'gloria',
    'collecte', 'epitre', 'evangile', 'credo', 'offertoire', 'lavabo',
    'preface-sanctus', 'canon-avant', 'consecration', 'canon-fin',
    'pater-agnus', 'communion-pretre', 'communion-fideles', 'ablutions',
    'postcommunion', 'renvoi-benediction', 'dernier-evangile',
    'retour-sacristie'
  ],

  configurations: {
    avecEveque: {
      clerge: ['eveque', 'pretre-assistant', 'diacre-assistant-1', 'diacre-assistant-2', 'diacre', 'sous-diacre', 'sous-diacre-porte-croix'],
      placeEveque: 'L’évêque diocésain célèbre au trône, du côté de l’Évangile, jusqu’à l’offertoire, puis à l’autel.',
      facultatives: [],
      servantsMin: 13,
      servantsMax: 21,
      compositions: [
        { n: 13, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4'], cumuls: { 'ceremoniaire': ['ceremoniaire-2'], 'thuriferaire': ['naviculaire'], 'caudataire': ['porte-gremial'], 'acolyte-1': ['lavabo'] } },
        { n: 14, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4'], cumuls: { 'thuriferaire': ['naviculaire'], 'caudataire': ['porte-gremial'], 'acolyte-1': ['lavabo'] } },
        { n: 15, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4'], cumuls: { 'thuriferaire': ['naviculaire'], 'caudataire': ['porte-gremial'] } },
        { n: 16, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4'], cumuls: { 'caudataire': ['porte-gremial'] } },
        { n: 17, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-gremial', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4'], cumuls: {} },
        { n: 18, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-gremial', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6'], cumuls: { 'thuriferaire': ['naviculaire'] } },
        { n: 19, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-gremial', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6'], cumuls: {} },
        { n: 20, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-gremial', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6', 'porte-flambeau-7', 'porte-flambeau-8'], cumuls: { 'thuriferaire': ['naviculaire'] } },
        { n: 21, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-gremial', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6', 'porte-flambeau-7', 'porte-flambeau-8'], cumuls: {} }
      ],
      elementsPlan: ['trone']
    }
  },

  remplacements: {},

  roles: {

    /* =====================================================================
       ÉVÊQUE CÉLÉBRANT
       ===================================================================== */
    'eveque': {
      resume: 'À la messe pontificale au trône, l’évêque diocésain célèbre. Il arrive en cappa, se revêt au trône des ornements pontificaux et y préside la messe des catéchumènes (introït, Kyrie, Gloria, collecte, lectures, Credo) ; il descend à l’autel pour l’offertoire, y achève la messe et donne la bénédiction pontificale. Le prêtre assistant, les deux diacres assistants, le diacre et le sous-diacre de la messe l’assistent.',
      vetements: 'Pour venir : soutane violette, [[rochet]], [[cappa-magna|cappa magna]], [[calotte]] et [[barrette]]. Au trône : [[amict]], [[aube]], [[cordon]], croix pectorale, [[etole]], [[tunique|tunicelle]], [[dalmatique]], [[chasuble]], gants, anneau et [[mitre]] ; le [[manipule]] lui est mis au bas de l’autel. Bas et sandales pontificaux, que le sous-diacre lui met au trône.',
      objets: 'La [[crosse]], qu’il tient en marchant, pendant l’évangile et pour la bénédiction ; le reste du temps, le porte-crosse la garde. La [[mitre]] est gardée par le porte-mitre quand il ne la porte pas.',
      placeDebut: 'Porte de l’église, en cappa, où le clergé vient le recevoir ; puis le [[prie-dieu]] et le [[trone|trône]].',
      attention: [
        'Mitre : il la porte assis, en marchant, pour être encensé, pour se laver les mains et pour bénir ; il l’ôte pour prier, pour les intonations, pour l’évangile et pendant le canon. Mitre précieuse du début de la messe à l’introït, puis de la fin du Credo à la fin de la messe ; mitre orfrayée de l’introït à la fin du Credo. Au trône, le premier diacre assistant la lui met et le second la lui ôte ; à l’autel, c’est le diacre de la messe ; le porte-mitre la présente.',
        'Crosse : il la tient de la main gauche en marchant et pour la bénédiction, des deux mains pendant le chant de l’évangile. Le porte-crosse la lui présente et la reprend lui-même, avec les baisers d’usage.',
        'Quatre lavements des mains : avant l’habillement ; au trône, après la lecture de l’offertoire ; au Lavabo ; après l’ablution. Le servant du lavabo verse l’eau, le prêtre assistant présente la serviette (au premier, il étend aussi une serviette sur ses genoux).',
        'À la première salutation, quand le Gloria est dit, il chante *Pax vobis* au lieu de *Dominus vobiscum*.',
        'Il ne lit pas l’épître ni l’évangile, que chantent le sous-diacre et le diacre ; il lit l’introït, le graduel, l’offertoire et la communion.',
        'Au trône, le premier diacre assistant étend le grémial sur ses genoux quand il s’assied en chasuble ; le second le retire.',
        'Le premier cérémoniaire lui ôte la calotte juste avant la préface et la remet au porte-mitre (ou la pose sur la crédence) ; elle lui est rendue après les ablutions.',
        'Sans Tierce : l’évêque se revêt directement pour la messe.',
        'Le site suppose un évêque diocésain non archevêque, sans chapitre : l’obédience des chanoines n’est pas décrite.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, couvert de la barrette.',
          position: 'nef',
          actions: [
            { signal: 'Le clergé de la messe est revêtu.', action: 'En rochet, cappa, calotte et barrette, il se rend à la porte de l’église, où le clergé vient le recevoir.', fiche: 'En rochet, cappa, calotte et barrette, à la porte de l’église', position: 'nef', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout ; découvert pour l’eau bénite ; à genoux au prie-Dieu.',
          position: 'prie-dieu',
          actions: [
            { signal: 'À la porte, le prêtre assistant lui présente l’[[goupillon|aspersoir]] en baisant l’aspersoir puis sa main.', action: 'Découvert, il prend l’aspersoir, se signe en se touchant le front, puis asperge le clergé, puis l’assistance ; il rend l’aspersoir au prêtre assistant.', fiche: 'Découvert ; signe de croix au front ; asperger le clergé, puis l’assistance ; aspersoir rendu', position: 'nef', niveau: 'rubrique', note: 'L’*Asperges me* n’est pas chanté : l’évêque célébrant omet l’aspersion.' },
            { signal: 'Eau bénite donnée.', action: 'Couvert, il s’avance vers le chœur entre les diacres assistants, le caudataire portant la traîne ; le précèdent, dans l’ordre : le thuriféraire et le naviculaire, le sous-diacre porte-croix entre les acolytes, le clergé, le sous-diacre, puis le diacre et le prêtre assistant. Si le Saint-Sacrement est conservé dans une chapelle, il s’y arrête pour l’adorer, à genoux.', fiche: 'Couvert ; vers le chœur, entre les diacres assistants ; arrêt au Saint-Sacrement, s’il est dans une chapelle', position: 'nef', niveau: 'rubrique', note: 'Le prêtre assistant et les diacres assistants sont encore en habit de chœur.' },
            { signal: 'Arrivé devant l’autel.', action: 'Il ôte sa barrette, la confie au premier diacre assistant et prie à genoux au prie-Dieu.', fiche: 'Barrette au premier diacre assistant ; prière au prie-Dieu', position: 'prie-dieu', niveau: 'rubrique' },
            { signal: 'Prière achevée.', action: 'Il se lève, fait à l’autel l’inclination profonde (la génuflexion si le Saint-Sacrement est au tabernacle), reprend la barrette et va au trône, où il s’assied.', fiche: 'Révérence à l’autel ; barrette ; au trône, s’asseoir', position: 'trone', niveau: 'rubrique' }
          ]
        },
        'habillement-trone': {
          posture: 'Assis au trône pour les bas et les sandales et pour le lavement des mains ; debout pour être revêtu.',
          position: 'trone',
          actions: [
            { signal: 'Arrivé au trône, il s’est assis.', action: 'Assis, couvert, il lit les prières de la préparation à la messe au livre que tient le porte-livre. Pendant ce temps, un serviteur lui ôte ses chaussures et le sous-diacre de la messe, à genoux, lui met les bas, puis les sandales pontificaux, en commençant par le pied droit.', fiche: 'Assis, couvert : prières de la préparation, pendant les bas et les sandales', position: 'trone', texte: 'Quam dilecta tabernacula tua… (psaumes de la préparation)', voix: 'basse', livre: 'Missel, Praeparatio ad Missam', niveau: 'usage', note: 'Tierce n’est pas dite.' },
            { signal: 'Bas et sandales mis ; le cérémoniaire fait signe.', action: 'Il se lève ; un serviteur (d’ordinaire son valet) lui ôte la cappa ; le premier diacre assistant lui ôte la croix pectorale, si elle est portée sur la cappa, puis l’anneau. Les diacres assistants étant revenus en dalmatique, il s’assied, couvert de la barrette, et se lave les mains : le prêtre assistant étend une serviette sur ses genoux, le servant du lavabo, à genoux, tient le bassin et verse l’eau, et le prêtre assistant présente la seconde serviette.', fiche: 'Debout : cappa, croix pectorale et anneau ôtés ; assis, barrette : lavement des mains', position: 'trone', texte: 'Da, Domine, virtutem manibus meis…', voix: 'basse', livre: 'Missel, Praeparatio ad Missam', niveau: 'rubrique', note: 'Premier des quatre lavements. Le prêtre assistant va ensuite prendre l’amict et la chape.' },
            { signal: 'Mains lavées.', action: 'Debout, il est revêtu par le diacre, aidé au besoin du sous-diacre : amict, aube, cordon, croix pectorale (après le cordon), étole, tunicelle, dalmatique, chasuble ; il dit à chaque ornement la prière prescrite. Puis il reçoit les gants (le diacre met le droit, le sous-diacre le gauche), l’anneau, que le prêtre assistant, revenu en chape, lui met par-dessus le gant, et la mitre précieuse, que lui met le diacre.', fiche: 'Debout : ornements, avec la prière de chacun ; gants, anneau, mitre précieuse', position: 'trone', texte: 'Impone, Domine, capiti meo galeam salutis… (prières des ornements)', voix: 'basse', livre: 'Missel, Praeparatio ad Missam', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': {
          posture: 'Debout au bas de l’autel, découvert ; profondément incliné pendant le Confiteor.',
          position: 'bas-milieu',
          actions: [
            { signal: 'Le diacre et le sous-diacre ont pris leur manipule ; le cérémoniaire fait signe.', action: 'Mitre en tête, la crosse dans la main gauche, il descend du trône et va au bas de l’autel entre le prêtre assistant et le diacre, qui marchent un peu en arrière ; derrière lui viennent les diacres assistants, puis le porte-mitre et le porte-crosse.', fiche: 'Mitre, crosse dans la main gauche ; au bas de l’autel, entre le prêtre assistant et le diacre', position: 'bas-milieu', niveau: 'rubrique' },
            { signal: 'Arrivé au bas des marches.', action: 'Il rend la crosse au porte-crosse ; le diacre lui ôte la mitre ; il fait à l’autel l’inclination profonde (la génuflexion *in plano* si le Saint-Sacrement est au tabernacle).', fiche: 'Crosse rendue ; mitre ôtée ; révérence à l’autel', position: 'bas-milieu', niveau: 'rubrique' },
            { signal: 'Le prêtre assistant est passé à sa gauche, le diacre est à sa droite.', action: 'Il se signe et dit les prières au bas de l’autel ; ses ministres lui répondent.', fiche: 'Signe de croix ; prières au bas de l’autel', position: 'bas-milieu', texte: 'In nomine Patris… Introibo ad altare Dei.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Il a dit *Indulgentiam*.', action: 'Le sous-diacre baise le [[manipule]], le lui présente à baiser, le lui met au bras gauche et lui baise la main ; il poursuit les versets.', fiche: 'Après **Indulgentiam** : baiser du manipule, reçu au bras gauche ; suite des versets', position: 'bas-milieu', niveau: 'rubrique' },
            { signal: 'Versets achevés (*Oremus*).', action: 'Il monte à l’autel en disant *Aufer a nobis*, baise l’autel (*Oramus te*), puis baise l’évangéliaire que lui présente ouvert le sous-diacre.', fiche: '**Aufer a nobis**, en montant ; **Oramus te**, baiser de l’autel ; baiser de l’évangéliaire', position: 'milieu-marchepied', texte: 'Aufer a nobis… Oramus te, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout à l’autel pour l’encensement ; au trône, debout et découvert pour l’introït et le Kyrie, assis et couvert pendant le chant.',
          position: 'trone',
          actions: [
            { signal: 'Le diacre lui présente la cuiller (*Benedicite, pater reverendissime*).', action: 'Il impose l’encens et le bénit.', fiche: 'Encens, bénédiction', position: 'milieu-marchepied', texte: 'Ab illo benedicaris, in cujus honore cremaberis. Amen.', voix: 'basse', livre: 'Missel, Ritus servandus (encensement)', niveau: 'rubrique' },
            { signal: 'Le diacre lui présente l’encensoir.', action: 'Il encense la croix, puis l’autel, le diacre et le sous-diacre soulevant la chasuble ; au coin de l’Épître, il rend l’encensoir au diacre.', fiche: 'Encensement : croix, puis autel ; encensoir rendu au coin de l’Épître', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { signal: 'Encensement de l’autel achevé.', action: 'Le diacre lui met la mitre ; tourné vers le peuple au coin de l’Épître, il est encensé par le diacre de trois coups doubles.', fiche: 'Mitre ; au coin de l’Épître, vers le peuple ; encensé : trois coups doubles', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { signal: 'Encensé.', action: 'Mitre en tête, il va au trône entre les diacres assistants ; le diacre et le sous-diacre le saluent et vont à la banquette ; au trône, le second diacre assistant lui ôte la mitre précieuse.', fiche: 'Mitre en tête, au trône, entre les diacres assistants ; mitre ôtée', position: 'trone', niveau: 'usage', note: 'Mitre ôtée par le second diacre assistant.' },
            { signal: 'Au trône, debout, découvert.', action: 'Il lit l’introït au missel que tient le porte-livre, en se signant au début, puis dit le Kyrie alternativement avec ses assistants.', fiche: 'Introït, signe de croix ; **Kyrie**, en alternance', position: 'trone', texte: 'Introït du jour. — Kyrie, eleison…', voix: 'basse', livre: 'Missel, propre du jour ; Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Kyrie dit, le chœur le chantant encore.', action: 'Il s’assied ; le premier diacre assistant lui met la mitre orfrayée et étend le grémial. Au dernier *Kyrie*, il se lève ; le second diacre assistant retire le grémial et lui ôte la mitre.', fiche: 'S’asseoir, mitre orfrayée ; se lever, découvert, au dernier *Kyrie*', position: 'trone', niveau: 'rubrique' }
          ]
        },
        'gloria': {
          posture: 'Debout et découvert pour l’intonation et la récitation ; assis, mitre en tête et grémial étendu, pendant le chant.',
          position: 'trone',
          actions: [
            { signal: 'Le chœur a achevé le Kyrie.', action: 'Debout, tourné vers l’autel, il entonne le Gloria, puis le continue avec ses assistants, en inclinant la tête aux mots prévus.', fiche: 'Vers l’autel : **Gloria in excelsis Deo** ; suite avec ses assistants', position: 'trone', texte: 'Gloria in excelsis Deo…', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Gloria dit.', action: 'Il s’assied ; le premier diacre assistant lui met la mitre orfrayée et étend le grémial ; aux mots *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram*, chantés par le chœur, il incline la tête.', fiche: 'S’asseoir, mitre orfrayée ; inclination de tête à *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram*', position: 'trone', niveau: 'rubrique' },
            { signal: 'Le chœur chante *Cum Sancto Spiritu*.', action: 'Le second diacre assistant retire le grémial et lui ôte la mitre ; il se lève.', fiche: 'Grémial et mitre ôtés ; se lever', position: 'trone', niveau: 'rubrique' }
          ]
        },
        'collecte': {
          posture: 'Debout, découvert, au trône.',
          position: 'trone',
          actions: [
            { signal: 'Gloria achevé (sans Gloria : Kyrie achevé).', action: 'Tourné vers le peuple, il chante *Pax vobis* (sans Gloria : *Dominus vobiscum*) ; puis, tourné vers le livre tenu devant lui, il chante *Oremus* et les oraisons, les mains étendues.', fiche: 'Vers le peuple : **Pax vobis** (sans Gloria : **Dominus vobiscum**) ; vers le livre : **Oremus**, oraisons', position: 'trone', texte: 'Pax vobis. — Oremus. (oraisons du jour)', voix: 'chante', livre: 'Missel, propre du jour', niveau: 'rubrique' }
          ]
        },
        'epitre': {
          posture: 'Assis, mitre en tête, grémial étendu.',
          position: 'trone',
          actions: [
            { signal: 'Le sous-diacre chante l’épître.', action: 'Assis et couvert, il l’écoute sans la lire.', fiche: 'Assis, couvert ; écouter', position: 'trone', niveau: 'rubrique' },
            { signal: 'L’épître chantée, le sous-diacre vient au trône, s’agenouille et baise sa main posée sur le livre.', action: 'Assis, il le bénit d’un signe de croix.', fiche: 'Assis : bénédiction', position: 'trone', niveau: 'rubrique' },
            { signal: 'Le sous-diacre s’est retiré.', action: 'Il lit le graduel, l’alléluia ou le trait au livre tenu devant lui.', fiche: 'Graduel lu', position: 'trone', texte: 'Graduel, alléluia ou trait du jour', voix: 'basse', livre: 'Missel, propre du jour', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: 'Assis et couvert pour bénir l’encens et le diacre ; debout, découvert, la crosse en mains, pendant l’évangile.',
          position: 'trone',
          actions: [
            { signal: 'Le diacre, ayant posé l’évangéliaire sur l’autel, vient au trône et s’agenouille.', action: 'Il lui donne la main à baiser ; puis, le prêtre assistant lui présentant la cuiller (*Benedicite, pater reverendissime*), il impose l’encens et le bénit.', fiche: 'Main à baiser ; encens, bénédiction', position: 'trone', texte: 'Ab illo benedicaris, in cujus honore cremaberis. Amen.', voix: 'basse', livre: 'Missel, Ritus servandus (encensement)', niveau: 'rubrique' },
            { signal: 'Le diacre, revenu avec le livre, à genoux devant lui, dit *Jube, domne, benedicere*.', action: 'Assis et couvert, il le bénit d’un signe de croix et lui donne la main à baiser.', fiche: 'Assis, couvert : bénédiction ; main à baiser', position: 'trone', texte: 'Dominus sit in corde tuo et in labiis tuis… In nomine Patris, et Filii, ✠ et Spiritus Sancti. Amen.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le diacre se rend au lieu de l’évangile.', action: 'Il se lève ; le second diacre assistant retire le grémial et lui ôte la mitre ; le porte-crosse lui présente la crosse, qu’il tient des deux mains, tourné vers le diacre ; il se signe à *Sequentia sancti Evangelii* et incline la tête au saint Nom.', fiche: 'Debout, découvert, crosse des deux mains ; trois petits signes de croix ; inclination de tête au saint Nom', position: 'trone', niveau: 'rubrique', note: 'Crosse tenue des deux mains pendant l’évangile.' },
            { signal: 'Évangile achevé ; le sous-diacre lui apporte le livre ouvert et lui montre le début du texte.', action: 'Il rend la crosse au porte-crosse et baise le texte.', fiche: 'Crosse rendue ; baiser du texte', position: 'trone', texte: 'Per evangelica dicta deleantur nostra delicta.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le diacre vient devant le trône avec l’encensoir.', action: 'Debout et découvert, il est encensé de trois coups doubles.', fiche: 'Debout, découvert ; encensé : trois coups doubles', position: 'trone', niveau: 'rubrique' },
            { signal: 'S’il y a un sermon.', action: 'Il s’assied, mitre en tête ; s’il prêche lui-même, il le fait du trône, assis et couvert, ou à l’endroit préparé.', fiche: 'S’asseoir, mitre ; sermon, s’il prêche', position: 'trone', niveau: 'usage' }
          ]
        },
        'credo': {
          posture: 'Debout et découvert pour l’intonation et la récitation ; assis, mitre en tête et grémial étendu, pendant le chant.',
          position: 'trone',
          actions: [
            { signal: 'Encensé (ou sermon achevé).', action: 'Debout, tourné vers l’autel, il entonne le Credo, puis le continue avec ses assistants ; à *Et incarnatus est*, il fait la génuflexion.', fiche: 'Vers l’autel : **Credo in unum Deum** ; suite ; génuflexion à **Et incarnatus est**', position: 'trone', texte: 'Credo in unum Deum…', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Credo dit.', action: 'Il s’assied ; le premier diacre assistant lui met la mitre orfrayée et étend le grémial. Pendant le chant de *Et incarnatus est… et homo factus est*, il incline la tête, assis et couvert.', fiche: 'S’asseoir, mitre orfrayée ; inclination de tête au chant de *Et incarnatus est*', position: 'trone', niveau: 'rubrique' },
            { signal: 'Le chœur chante *Et vitam venturi saeculi*.', action: 'Le second diacre assistant retire le grémial et lui ôte la mitre ; il se lève.', fiche: 'Grémial et mitre ôtés ; se lever', position: 'trone', niveau: 'rubrique' }
          ]
        },
        'offertoire': {
          posture: 'Debout au trône ; assis pour le lavement des mains ; puis debout à l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Credo achevé (sans Credo : évangile ou sermon achevé).', action: 'Debout et découvert, il chante *Dominus vobiscum* et *Oremus*, puis lit l’antienne d’offertoire au livre tenu devant lui.', fiche: 'Debout, découvert : **Dominus vobiscum** ; **Oremus** ; antienne d’offertoire', position: 'trone', texte: 'Dominus vobiscum. — Oremus. (antienne d’offertoire)', voix: 'chante', livre: 'Missel, Ordinaire de la messe ; propre du jour', niveau: 'rubrique' },
            { signal: 'Antienne lue.', action: 'Il s’assied ; le premier diacre assistant lui met la mitre précieuse ; les diacres assistants lui ôtent l’anneau et les gants ; il se lave les mains, le servant du lavabo versant l’eau et le prêtre assistant présentant la serviette ; puis le prêtre assistant lui remet l’anneau.', fiche: 'S’asseoir, mitre précieuse ; anneau et gants ôtés ; lavement des mains ; anneau', position: 'trone', niveau: 'rubrique' },
            { signal: 'Mains lavées.', action: 'Mitre en tête, la crosse dans la main gauche, il va à l’autel en bénissant le chœur, le prêtre assistant à sa gauche, le diacre à sa droite, les diacres assistants de part et d’autre ; au bas des marches, il rend la crosse au porte-crosse, le diacre lui ôte la mitre ; il fait la révérence à l’autel et monte au milieu, où le sous-diacre apporte le calice.', fiche: 'Mitre et crosse ; vers l’autel, en bénissant le chœur ; crosse et mitre rendues, révérence ; monter', position: 'milieu-marchepied', niveau: 'rubrique' },
            { signal: 'Le diacre lui présente la patène avec l’hostie.', action: 'Il l’offre, puis trace avec elle un signe de croix et dépose l’hostie sur le corporal.', fiche: 'Offrande de l’hostie ; signe de croix avec la patène', position: 'milieu-marchepied', texte: 'Suscipe, sancte Pater…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le sous-diacre, ayant versé l’eau dans le calice, lui demande la bénédiction (*Benedicite, pater reverendissime*).', action: 'Il bénit l’eau et dit la prière ; puis il offre le calice avec le diacre.', fiche: 'Bénédiction de l’eau ; offrande du calice, avec le diacre', position: 'milieu-marchepied', texte: 'Deus, qui humanae substantiae… — Offerimus tibi, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le diacre lui présente la cuiller.', action: 'Il bénit l’encens, puis encense les oblats, la croix et l’autel, et rend l’encensoir au diacre au coin de l’Épître.', fiche: 'Encens, bénédiction ; oblats, croix, autel ; encensoir rendu au coin de l’Épître', position: 'coin-epitre-marchepied', texte: 'Per intercessionem beati Michaelis Archangeli… — Incensum istud… — Dirigatur, Domine, oratio mea…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Per intercessionem* à voix basse, en réponse au diacre ; le reste en secret.' },
            { signal: 'Encensement de l’autel achevé.', action: 'Le diacre lui met la mitre ; au coin de l’Épître, tourné vers le peuple, il est encensé par le diacre de trois coups doubles.', fiche: 'Mitre ; au coin de l’Épître, vers le peuple ; encensé : trois coups doubles', position: 'coin-epitre-marchepied', niveau: 'rubrique' }
          ]
        },
        'lavabo': {
          posture: 'Debout, mitre en tête pour le lavement des mains ; découvert au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Encensé.', action: 'Mitre en tête, au coin de l’Épître, il se lave les mains, le servant du lavabo versant l’eau et le prêtre assistant présentant la serviette.', fiche: 'Mitre en tête, au coin de l’Épître : lavement des mains', position: 'coin-epitre-marchepied', texte: 'Lavabo inter innocentes manus meas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Troisième lavement.' },
            { signal: 'Mains lavées.', action: 'Le diacre lui ôte la mitre ; il revient au milieu, dit *Suscipe, sancta Trinitas*, baise l’autel, se tourne vers le peuple pour *Orate, fratres*, puis dit les secrètes.', fiche: 'Mitre ôtée ; **Suscipe, sancta Trinitas** ; baiser de l’autel ; **Orate, fratres** ; secrètes', position: 'milieu-marchepied', texte: 'Suscipe, sancta Trinitas… — Orate, fratres…', voix: 'elevee', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Orate, fratres* à voix légèrement élevée ; le reste en secret.' }
          ]
        },
        'preface-sanctus': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Il arrive à la fin de la dernière secrète.', action: 'Le premier cérémoniaire lui ôte la calotte, juste avant la préface, et la remet au porte-mitre (ou la pose sur la crédence).', fiche: 'Calotte ôtée par le premier cérémoniaire', position: 'milieu-marchepied', niveau: 'rubrique' },
            { signal: 'Calotte ôtée.', action: 'Il chante *Per omnia saecula saeculorum*, le dialogue et la préface, mains étendues ; puis il dit le Sanctus, incliné, avec ses ministres.', fiche: 'Conclusion chantée ; préface ; **Sanctus**, incliné', position: 'milieu-marchepied', texte: 'Per omnia saecula saeculorum. — Sursum corda… (préface) — Sanctus…', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'canon-avant': {
          posture: 'Debout au milieu de l’autel ; le prêtre assistant au missel, à sa gauche.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Sanctus dit.', action: 'Il commence le canon, le prêtre assistant lui indiquant le texte et tournant les pages.', fiche: 'Début du Canon', position: 'milieu-marchepied', texte: 'Te igitur…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },
        'consecration': {
          posture: 'Debout au milieu de l’autel ; génuflexions avant et après chaque élévation.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Paroles de la consécration de l’hostie dites.', action: 'Il fait la génuflexion, élève l’hostie, la repose et fait la génuflexion ; le diacre, à genoux à sa droite, soulève l’extrémité de la chasuble.', fiche: 'Génuflexion, élévation, génuflexion', position: 'milieu-marchepied', texte: 'Hoc est enim Corpus meum.', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Le diacre a découvert le calice.', action: 'Il consacre le vin, fait la génuflexion, élève le calice, le repose ; le diacre le couvre de la pale ; il fait la génuflexion.', fiche: 'Consécration ; génuflexion, élévation, génuflexion', position: 'milieu-marchepied', texte: 'Hic est enim calix Sanguinis mei…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },
        'canon-fin': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Après l’élévation du calice.', action: 'Il poursuit le canon ; il dit *Nobis quoque peccatoribus* à voix légèrement élevée en se frappant la poitrine ; à *Per ipsum*, le diacre découvre le calice et il fait la petite élévation.', fiche: 'Suite du Canon ; **Nobis quoque peccatoribus** ; petite élévation', position: 'milieu-marchepied', texte: 'Unde et memores… — Nobis quoque peccatoribus… — Per ipsum…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },
        'pater-agnus': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Fin du canon.', action: 'Il chante *Per omnia saecula saeculorum*, *Oremus. Praeceptis salutaribus* et le Pater.', fiche: 'Conclusion chantée ; **Oremus** ; Pater', position: 'milieu-marchepied', texte: 'Per omnia saecula saeculorum. — Oremus. Praeceptis salutaribus moniti… Pater noster…', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le chœur a répondu *Sed libera nos a malo* ; le diacre lui présente la patène.', action: 'Il dit *Libera nos*, se signe avec la patène, fait la fraction et chante *Pax Domini sit semper vobiscum* ; puis il dit l’Agnus Dei avec ses ministres.', fiche: '**Libera nos** ; signe de croix avec la patène ; fraction ; **Pax Domini** ; **Agnus Dei**', position: 'milieu-marchepied', texte: 'Libera nos… — Pax Domini sit semper vobiscum. — Agnus Dei…', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Libera nos* en secret ; l’Agnus Dei à voix basse, avec les ministres ; *Per omnia* et *Pax Domini* chantés.' },
            { signal: 'Agnus Dei dit.', action: 'Il dit la première oraison avant la communion, baise l’autel en même temps que le prêtre assistant et lui donne la paix (*Pax tecum*) ; viennent ensuite la recevoir de lui les diacres assistants, le diacre et le sous-diacre.', fiche: 'Première oraison ; baiser de l’autel ; paix : prêtre assistant, diacres assistants, diacre, sous-diacre', position: 'milieu-marchepied', texte: 'Domine Jesu Christe, qui dixisti… — Pax tecum.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'communion-pretre': {
          posture: 'Debout au milieu de l’autel, incliné pendant les oraisons.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Paix donnée.', action: 'Il dit les deux autres oraisons, fait la génuflexion, communie à l’hostie, recueille les fragments et communie au précieux Sang.', fiche: 'Deux oraisons ; génuflexion ; communion à l’hostie, puis au calice', position: 'milieu-marchepied', texte: 'Domine Jesu Christe, Fili Dei vivi… — Domine, non sum dignus… — Quid retribuam Domino…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Domine, non sum dignus* (trois fois) à voix légèrement élevée.' }
          ]
        },
        'communion-fideles': {
          posture: 'Debout, sans mitre ; au milieu de l’autel, puis au rail de communion.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Les communiants sont au rail ; le Confiteor a été dit (usage).', action: 'Tourné vers le peuple, il dit *Misereatur* et *Indulgentiam*, montre une hostie (*Ecce Agnus Dei*, *Domine, non sum dignus* trois fois) et distribue la communion sans mitre ; le diacre, qui a découvert le ciboire, le tient devant lui, et le sous-diacre tient la patène.', fiche: '**Misereatur** ; **Indulgentiam** ; **Ecce Agnus Dei** ; **Domine, non sum dignus**, trois fois ; communion, sans mitre', position: 'rail-communion', texte: 'Misereatur vestri… — Indulgentiam… — Ecce Agnus Dei… — Corpus Domini nostri Jesu Christi…', voix: 'haute', livre: 'Missel, Ritus servandus', niveau: 'rubrique', note: 'Il ne reprend la mitre qu’après les ablutions.' }
          ]
        },
        'ablutions': {
          posture: 'Debout ; au milieu de l’autel pour la purification, au coin de l’Épître pour l’ablution ; mitre en tête pour le lavement des mains.',
          position: 'coin-epitre-marchepied',
          actions: [
            { signal: 'Communion achevée, tabernacle refermé.', action: 'Il prend la purification au milieu, puis l’ablution au coin de l’Épître, le sous-diacre versant le vin et l’eau.', fiche: 'Purification au milieu ; ablution au coin de l’Épître', position: 'coin-epitre-marchepied', texte: 'Quod ore sumpsimus… — Corpus tuum, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Ablution prise.', action: 'On lui rend la calotte, puis le diacre lui met la mitre précieuse ; au coin de l’Épître, il se lave les mains, le servant du lavabo versant l’eau et le prêtre assistant présentant la serviette.', fiche: 'Calotte et mitre précieuse ; au coin de l’Épître : lavement des mains', position: 'coin-epitre-marchepied', niveau: 'rubrique', note: 'Quatrième lavement.' }
          ]
        },
        'postcommunion': {
          posture: 'Debout, découvert ; au coin de l’Épître et au milieu de l’autel.',
          position: 'coin-epitre-marchepied',
          actions: [
            { signal: 'Mains lavées ; le diacre lui ôte la mitre.', action: 'Il lit l’antienne de communion au coin de l’Épître, va au milieu chanter *Dominus vobiscum*, revient au missel et chante les postcommunions.', fiche: 'Antienne de communion ; au milieu : **Dominus vobiscum** ; postcommunions', position: 'coin-epitre-marchepied', texte: 'Antienne de communion. — Dominus vobiscum. — Oremus. (postcommunions)', voix: 'chante', livre: 'Missel, propre du jour', niveau: 'rubrique', note: 'Antienne lue à voix basse.' }
          ]
        },
        'renvoi-benediction': {
          posture: 'Debout ; mitre en tête et crosse en main pour la bénédiction.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Postcommunions achevées.', action: 'Au milieu, il chante *Dominus vobiscum* ; le diacre chante *Ite, missa est* ; incliné, il dit *Placeat tibi*, puis baise l’autel.', fiche: '**Dominus vobiscum** ; après *Ite, missa est* : **Placeat**, incliné ; baiser de l’autel', position: 'milieu-marchepied', texte: 'Dominus vobiscum. — Placeat tibi, sancta Trinitas…', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Placeat* en secret.' },
            { signal: 'Autel baisé ; le diacre lui met la mitre.', action: 'Il chante *Sit nomen Domini benedictum* et *Adjutorium nostrum*, en se signant ; puis, ayant reçu la crosse du porte-crosse dans la main gauche, il se tourne vers le peuple et le bénit d’un triple signe de croix.', fiche: '**Sit nomen Domini benedictum** ; **Adjutorium nostrum**, signe de croix ; crosse ; bénédiction, trois signes de croix', position: 'milieu-marchepied', texte: 'Sit nomen Domini benedictum. — Adjutorium nostrum in nomine Domini. — Benedicat vos omnipotens Deus, Pater, et Filius, ✠ et Spiritus Sanctus.', voix: 'chante', livre: 'Missel, Ordinaire de la messe ; Cérémonial des évêques', niveau: 'rubrique' },
            { signal: 'Bénédiction donnée, s’il n’y a eu ni sermon ni bénédiction papale.', action: 'Debout, mitre en tête, il attend que le prêtre assistant ait publié l’indulgence au coin de l’Épître.', fiche: 'Debout, mitre, pendant la publication de l’indulgence', position: 'milieu-marchepied', niveau: 'rubrique', note: 'S’il y a eu un sermon, l’indulgence y a été publiée.' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; découvert pour commencer le dernier évangile ; mitre en tête et crosse en main pour aller au trône.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Bénédiction donnée (et indulgence publiée).', action: 'Au milieu de l’autel, il dit *Dominus vobiscum* et *Initium sancti Evangelii*, trace un signe de croix sur l’autel, puis se signe au front, à la bouche et à la poitrine ; il reçoit du diacre la mitre précieuse et du porte-crosse la crosse, et poursuit le dernier évangile en allant au trône. Au trône, le diacre lui ôte la mitre ; à *Et Verbum caro factum est*, il fait la génuflexion sur un coussin.', fiche: '**Dominus vobiscum** ; **Initium sancti Evangelii** ; signe de croix sur l’autel, puis front, bouche, poitrine ; mitre et crosse, suite en allant au trône ; découvert, génuflexion à **Et Verbum caro factum est**', position: 'milieu-marchepied', texte: 'Dominus vobiscum. — Initium sancti Evangelii secundum Joannem… — In principio erat Verbum…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout au trône pour quitter les ornements ; assis pour les sandales ; puis en marchant, couvert de la barrette.',
          position: 'trone',
          actions: [
            { signal: 'Arrivé au trône, le dernier évangile achevé.', action: 'Le diacre, ayant déposé son manipule, le dévêt avec l’aide du sous-diacre ; le sous-diacre lui ôte les sandales et les bas comme il les a mis. Son serviteur lui remet la cappa ; il reprend la barrette, va prier à l’autel du Saint-Sacrement, puis se retire, accompagné des ministres parés dans le même ordre qu’à l’entrée et précédé de la croix, le caudataire portant la traîne.', fiche: 'Ornements ôtés ; cappa, barrette ; prière à l’autel du Saint-Sacrement ; départ', position: 'trone', niveau: 'rubrique', note: 'Dévêtement au trône.' }
          ]
        }
      }
    },

    /* =====================================================================
       PRÊTRE ASSISTANT
       ===================================================================== */
    'pretre-assistant': {
      resume: 'Prêtre (de préférence le premier dignitaire du chapitre) qui assiste l’évêque célébrant. En habit de chœur, il lui présente l’eau bénite à son arrivée ; au premier lavement des mains, il étend une serviette sur les genoux de l’évêque et lui présente la seconde, puis va prendre l’amict et la chape et revient mettre l’anneau à l’évêque. Au trône, assis à sa droite, il lui présente la cuiller pour l’encens de l’évangile et la serviette aux lavements des mains ; à l’autel, de l’offertoire à l’*Agnus Dei*, il se tient au missel, à la gauche de l’évêque. Il reçoit le premier la paix et publie l’indulgence après la bénédiction.',
      vetements: 'Habit de chœur ([[rochet]] ou [[surplis]]), [[amict]] et [[chape]] ; [[barrette]].',
      objets: 'L’aspersoir, à la porte ; la cuiller de la navette, à l’évangile ; la serviette, aux lavements des mains ; l’anneau de l’évêque.',
      placeDebut: 'Porte de l’église, en habit de chœur, pour recevoir l’évêque ; puis au trône, sur un tabouret à la droite de l’évêque.',
      attention: [
        'Il baise l’objet puis la main de l’évêque en le présentant (aspersoir, cuiller), la main puis l’objet en le reprenant.',
        { si: { rolePresent: 'lavabo' }, texte: 'Il présente la serviette aux quatre lavements des mains ; le servant du lavabo verse l’eau.' },
        { si: { roleAbsent: 'lavabo' }, texte: 'Il présente la serviette aux quatre lavements des mains ; le premier acolyte verse l’eau.' },
        'De l’offertoire à l’*Agnus Dei*, il se tient au missel, à la gauche de l’évêque, lui indique le texte et tourne les pages ; pendant l’encensement, il ôte le missel avec le porte-bougeoir.',
        'Aux prières au bas de l’autel, il passe derrière l’évêque pour se placer à sa gauche, le diacre étant à sa droite.',
        'Il s’assied et se couvre quand l’évêque est assis et couvert ; il se lève et se découvre avec lui.',
        'On ne peut pas remplacer le prêtre assistant et les diacres assistants par de simples clercs en surplis.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée de l’évêque.', action: 'En habit de chœur, sans chape, il se rend à la porte de l’église avec le clergé.', fiche: 'En habit de chœur, sans chape, à la porte de l’église', position: 'nef', niveau: 'rubrique', note: 'Il prend l’amict et la chape après le premier lavement des mains de l’évêque.' }
          ]
        },
        'entree': {
          posture: 'Debout ; à genoux derrière l’évêque pendant sa prière au prie-Dieu.',
          position: 'pres-prie-dieu',
          actions: [
            { signal: 'L’évêque arrive à la porte ; le cérémoniaire lui remet l’aspersoir.', action: 'Il présente l’aspersoir à l’évêque en baisant l’aspersoir puis sa main ; quand l’évêque s’est aspergé et a aspergé ceux qui l’entourent, il le reprend (la main, puis l’aspersoir) et le rend au cérémoniaire.', fiche: 'Aspersoir présenté, avec baisers ; le reprendre, avec baisers ; au cérémoniaire', position: 'nef', niveau: 'rubrique' },
            { signal: 'L’évêque s’avance vers le chœur.', action: 'Il marche à côté du diacre, juste devant l’évêque et les diacres assistants.', fiche: 'À côté du diacre, juste devant l’évêque', position: 'nef', niveau: 'rubrique' },
            { signal: 'L’évêque s’agenouille au prie-Dieu.', action: 'Il s’agenouille derrière lui.', fiche: 'À genoux derrière lui', position: 'pres-prie-dieu', niveau: 'usage' },
            { signal: 'L’évêque se relève et va au trône.', action: 'Il se relève, fait la révérence à l’autel avec lui et l’accompagne au trône, où il se tient à sa droite, près de son tabouret.', fiche: 'Révérence à l’autel ; au trône, à sa droite', position: 'trone-pretre-assistant', niveau: 'usage' }
          ]
        },
        'habillement-trone': {
          posture: 'Debout ; il présente les serviettes au premier lavement des mains, puis quitte le trône pour prendre la chape et revient pendant l’habillement.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'L’évêque, la cappa ôtée, s’assied pour se laver les mains.', action: 'Il étend une serviette sur les genoux de l’évêque ; quand le servant du lavabo a versé l’eau, il lui présente la seconde serviette.', fiche: 'Serviette sur ses genoux ; seconde serviette présentée, l’eau versée', position: 'trone-pretre-assistant', niveau: 'rubrique', note: 'Premier lavement.' },
            { signal: 'Lavement des mains achevé.', action: 'Il va prendre l’amict et la chape, de préférence à la sacristie, et revient au trône pendant l’habillement de l’évêque.', fiche: 'Amict et chape, à la sacristie ; retour au trône', position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Le diacre a mis le gant droit à l’évêque, le sous-diacre le gant gauche.', action: 'Revenu en chape, il lui met l’anneau par-dessus le gant, avec les baisers d’usage (l’anneau, puis la main).', fiche: 'Anneau mis par-dessus le gant, avec baisers', position: 'trone-pretre-assistant', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': {
          posture: 'Debout au bas des marches, à la gauche de l’évêque ; incliné pendant le Confiteor.',
          position: 'bas-gauche-eveque',
          actions: [
            { signal: 'L’évêque descend du trône.', action: 'Il marche à côté de lui, un peu en arrière, le diacre de l’autre côté ; au bas de l’autel, il se tient d’abord du côté de l’Épître et fait la révérence avec tous ; puis il passe derrière l’évêque et se place à sa gauche.', fiche: 'À son côté, un peu en arrière ; côté Épître, révérence ; puis à sa gauche', position: 'bas-pretre-assistant', niveau: 'rubrique' },
            { signal: 'L’évêque commence *In nomine Patris*.', action: 'Il répond aux prières avec les ministres.', fiche: 'Réponses, avec les ministres', position: 'bas-gauche-eveque', texte: 'Ad Deum qui laetificat juventutem meam… (réponses)', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'L’évêque monte à l’autel.', action: 'Il va à son siège, près du trône, où il attend l’évêque.', fiche: 'À son siège, près du trône', position: 'trone-pretre-assistant', niveau: 'rubrique' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout à la droite de l’évêque pendant l’introït et le Kyrie ; assis et couvert quand il s’assied.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'L’évêque, revenu au trône, lit l’introït.', action: 'Debout à sa droite, sans lire avec lui, il dit ensuite le Kyrie avec lui, en alternant.', fiche: 'Debout à sa droite, sans lire ; **Kyrie**, en alternance', position: 'trone-pretre-assistant', texte: 'Kyrie, eleison…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'usage' }
          ]
        },
        'gloria': {
          posture: 'Debout pendant la récitation ; assis et couvert pendant le chant ; découvert aux inclinations.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'L’évêque a entonné le Gloria.', action: 'Il le continue avec lui à voix basse, en inclinant la tête aux mots prévus ; il s’assied et se couvre quand l’évêque s’assied, se découvre aux inclinations du chœur et se lève à *Cum Sancto Spiritu*.', fiche: 'Suite à voix basse ; s’asseoir et se lever avec lui', position: 'trone-pretre-assistant', texte: 'Et in terra pax hominibus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'usage' }
          ]
        },
        'collecte': { posture: 'Debout, découvert, à la droite de l’évêque ; inclination de tête à *Oremus*.', position: 'trone-pretre-assistant', actions: [] },
        'epitre': {
          posture: 'Assis et couvert pendant l’épître ; debout quand le sous-diacre vient au trône et pendant la lecture du graduel.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'Le sous-diacre vient au trône pour la bénédiction.', action: 'Il se lève et se découvre, puis se rassied quand le sous-diacre s’est retiré.', fiche: 'Se lever, découvert ; se rasseoir ensuite', position: 'trone-pretre-assistant', niveau: 'usage' }
          ]
        },
        'evangile': {
          posture: 'Debout ; tourné vers le diacre pendant le chant de l’évangile.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'Le diacre a baisé la main de l’évêque ; le thuriféraire est devant le trône.', action: 'Il reçoit la navette et présente la cuiller à l’évêque en baisant la cuiller puis sa main ; il la reprend après l’imposition (la main, puis la cuiller) et rend la navette.', fiche: 'Navette ; cuiller, avec baisers ; navette rendue', position: 'trone-pretre-assistant', texte: 'Benedicite, pater reverendissime.', voix: 'basse', livre: 'Cérémonial des évêques', niveau: 'rubrique' },
            { signal: 'Le diacre annonce *Sequentia sancti Evangelii*.', action: 'Tourné vers lui, il fait les trois petits signes de croix et incline la tête au saint Nom.', fiche: 'Trois petits signes de croix', position: 'trone-pretre-assistant', niveau: 'rubrique' }
          ]
        },
        'credo': {
          posture: 'Debout pendant la récitation ; assis et couvert pendant le chant ; génuflexion de *Et incarnatus est* à *homo factus est* avec l’évêque.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'L’évêque a entonné le Credo.', action: 'Il le continue avec lui à voix basse et fait la génuflexion avec lui de *Et incarnatus est* à *homo factus est* ; il s’assied et se couvre quand l’évêque s’assied ; pendant le chant de *Et incarnatus est*, il incline la tête, découvert ; il se lève à *Et vitam venturi saeculi*.', fiche: 'Suite à voix basse ; génuflexion à **Et incarnatus est** ; s’asseoir avec lui ; au chant : découvert, inclination de tête', position: 'trone-pretre-assistant', texte: 'Patrem omnipotentem…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'Debout ; au trône, puis au missel, à la gauche de l’évêque.',
          position: 'livre-pretre-assistant',
          actions: [
            { signal: 'Les diacres assistants ont ôté l’anneau et les gants de l’évêque ; le servant du lavabo verse l’eau.', action: 'Il présente la serviette, puis remet l’anneau à l’évêque, avec les baisers d’usage.', fiche: 'Serviette ; anneau remis, avec baisers', position: 'trone-pretre-assistant', niveau: 'rubrique' },
            { signal: 'L’évêque va à l’autel.', action: 'Il marche à sa gauche pendant qu’il bénit le chœur, fait la révérence avec lui au bas des marches et monte au missel, à sa gauche.', fiche: 'À sa gauche ; révérence ; monter au missel, à sa gauche', position: 'livre-pretre-assistant', niveau: 'rubrique' },
            { signal: 'L’évêque encense l’autel.', action: 'Il ôte le missel avec son pupitre et descend sur la marche, du côté de l’Évangile, avec le porte-bougeoir ; quand l’évêque a encensé ce côté, il remet le missel en place.', fiche: 'Missel ôté, côté Évangile, avec le porte-bougeoir ; le replacer ensuite', position: 'coin-evangile-marches', niveau: 'rubrique' },
            { signal: 'Le diacre, ayant encensé l’évêque, vient à lui.', action: 'Il reçoit deux coups doubles, en s’inclinant avant et après.', fiche: 'Encensé : deux coups doubles ; inclination de tête avant et après', position: 'livre-pretre-assistant', niveau: 'rubrique', note: 'Ordre : l’évêque, le prêtre assistant, les diacres assistants, le clergé et le sous-diacre.' }
          ]
        },
        'lavabo': {
          posture: 'Debout ; au coin de l’Épître pour le lavement des mains ; puis au missel.',
          position: 'livre-pretre-assistant',
          actions: [
            { signal: 'L’évêque, encensé, se lave les mains au coin de l’Épître.', action: 'Il y présente la serviette, puis revient au missel et indique les secrètes.', fiche: 'Serviette ; au missel : secrètes', position: 'coin-epitre-marchepied', niveau: 'rubrique', note: 'Troisième lavement.' }
          ]
        },
        'preface-sanctus': {
          posture: 'Debout au missel, à la gauche de l’évêque ; incliné au Sanctus.',
          position: 'livre-pretre-assistant',
          actions: [
            { signal: 'L’évêque chante la préface.', action: 'Il lui indique le texte et dit le Sanctus avec lui, incliné.', fiche: 'Texte indiqué ; **Sanctus**, incliné', position: 'livre-pretre-assistant', texte: 'Sanctus, Sanctus, Sanctus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'usage' }
          ]
        },
        'canon-avant': {
          posture: 'Debout au missel, à la gauche de l’évêque.',
          position: 'livre-pretre-assistant',
          actions: [
            { signal: 'L’évêque commence le canon.', action: 'Il lui indique le texte et tourne les pages.', fiche: 'Texte indiqué ; pages', position: 'livre-pretre-assistant', niveau: 'usage' }
          ]
        },
        'consecration': {
          posture: 'À genoux au bord du marchepied, à la gauche de l’évêque, pendant l’élévation ; puis debout au livre.',
          position: 'livre-pretre-assistant',
          actions: [
            { signal: 'L’évêque dit *Qui pridie* ; le porte-bougeoir pose le bougeoir sur l’autel.', action: 'Il s’agenouille au bord du marchepied, à la gauche de l’évêque, et reste à genoux pendant l’élévation de l’hostie et du calice ; puis il revient au livre avec le porte-bougeoir.', fiche: 'À genoux au bord du marchepied, à sa gauche ; puis retour au livre', position: 'marchepied-gauche', niveau: 'rubrique' }
          ]
        },
        'canon-fin': {
          posture: 'Debout au missel, à la gauche de l’évêque ; génuflexions avec lui.',
          position: 'livre-pretre-assistant',
          actions: [
            { signal: 'Après l’élévation du calice.', action: 'Il se relève, tourne les pages et fait les génuflexions avec l’évêque.', fiche: 'Se relever ; pages ; génuflexions avec l’évêque', position: 'livre-pretre-assistant', niveau: 'usage' }
          ]
        },
        'pater-agnus': {
          posture: 'Debout au missel ; incliné pendant l’Agnus Dei.',
          position: 'livre-pretre-assistant',
          actions: [
            { signal: 'L’évêque a dit la première oraison avant la communion.', action: 'Il baise l’autel en même temps que l’évêque, reçoit de lui la paix (*Pax tecum* — *Et cum spiritu tuo*) et s’incline. S’il y a au chœur des dignitaires ou des chanoines, il va la leur porter, accompagné du second cérémoniaire ; puis il la donne à ce cérémoniaire, qui la porte au reste du clergé, au premier cérémoniaire et aux servants. Il revient ensuite près de l’évêque.', fiche: 'Baiser de l’autel avec lui ; paix reçue : **Et cum spiritu tuo** ; paix aux dignitaires, puis au second cérémoniaire ; retour', position: 'livre-pretre-assistant', texte: 'Et cum spiritu tuo.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'communion-pretre': { posture: 'Debout au missel, incliné pendant la communion de l’évêque ; génuflexions avec lui.', position: 'livre-pretre-assistant', actions: [] },
        'communion-fideles': { posture: 'Debout à sa place pendant la distribution de la communion.', position: 'livre-pretre-assistant', actions: [] },
        'ablutions': {
          posture: 'Debout ; au coin de l’Épître pour le lavement des mains.',
          position: 'coin-epitre-marchepied',
          actions: [
            { signal: 'L’évêque, ayant pris l’ablution, se lave les mains au coin de l’Épître.', action: 'Il présente la serviette ; il reste ensuite au missel, au coin de l’Épître.', fiche: 'Serviette ; au missel, coin de l’Épître', position: 'coin-epitre-marchepied', niveau: 'rubrique', note: 'Quatrième lavement.' }
          ]
        },
        'postcommunion': {
          posture: 'Debout au missel, à la gauche de l’évêque.',
          position: 'coin-epitre-marchepied',
          actions: [
            { signal: 'L’évêque lit l’antienne de communion.', action: 'Il lui indique l’antienne, puis les postcommunions.', fiche: 'Antienne, puis postcommunions indiquées', position: 'coin-epitre-marchepied', niveau: 'usage' }
          ]
        },
        'renvoi-benediction': {
          posture: 'À genoux sur le marchepied, au coin de l’Épître, pour la bénédiction ; puis debout.',
          position: 'coin-epitre-marchepied',
          actions: [
            { signal: 'L’évêque chante *Sit nomen Domini*.', action: 'Il s’agenouille sur le marchepied, au coin de l’Épître, et se signe à la bénédiction.', fiche: 'À genoux sur le marchepied, au coin de l’Épître ; signe de croix', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { signal: 'Bénédiction donnée, s’il n’y a eu ni sermon ni bénédiction papale.', action: 'Il se lève et, au coin de l’Épître, tourné vers le peuple, publie l’indulgence.', fiche: 'Au coin de l’Épître, vers le peuple : publication de l’indulgence', position: 'coin-epitre-marchepied', texte: 'Formule de publication de l’indulgence', voix: 'haute', livre: 'Cérémonial des évêques', niveau: 'rubrique', note: 'S’il y a eu un sermon, elle y a été publiée.' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'L’évêque commence le dernier évangile.', action: 'Il prend le missel (ou le canon) et précède l’évêque au trône.', fiche: 'Missel (ou canon) ; précéder l’évêque au trône', position: 'trone-pretre-assistant', niveau: 'rubrique' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout près du trône, puis en marchant.',
          position: 'trone-pretre-assistant',
          actions: [
            { signal: 'L’évêque, arrivé au trône, va être dévêtu.', action: 'Avec les diacres assistants, il salue l’évêque et la croix, puis va quitter l’amict et la chape à la sacristie.', fiche: 'Salut de l’évêque et de la croix ; amict et chape, à la sacristie', position: 'sacristie', niveau: 'rubrique' }
          ]
        }
      }
    },

    /* =====================================================================
       DIACRE DE LA MESSE
       ===================================================================== */
    'diacre': {
      resume: 'Le diacre de la messe pontificale revêt l’évêque au trône avec le sous-diacre, l’assiste à l’autel pour l’encensement et l’offertoire, chante l’évangile après avoir reçu la bénédiction de l’évêque au trône, encense l’évêque trois fois (introït, après l’évangile, offertoire) et chante *Ite, missa est*. À l’autel, c’est lui qui met et ôte la mitre de l’évêque. Au trône, le prêtre assistant et les diacres assistants servent l’évêque ; au missel, c’est le prêtre assistant.',
      vetements: '[[amict]], [[aube]], [[cordon]], [[etole]] en sautoir, [[dalmatique]] ; [[manipule]], pris à la banquette après l’habillement de l’évêque.',
      objets: 'L’[[evangeliaire|évangéliaire]] ; l’encensoir, qu’il présente à l’évêque et avec lequel il l’encense.',
      placeDebut: 'Sacristie, puis porte de l’église avec le clergé qui reçoit l’évêque.',
      attention: [
        'Il fait les baisers d’usage (cuiller, encensoir, patène, burette) et baise la main de l’évêque, sauf pendant les encensements.',
        'Il encense l’évêque de trois coups doubles : après l’encensement de l’autel à l’introït, au trône après l’évangile, et après l’encensement des oblats à l’offertoire.',
        'Pendant que l’évêque est au trône, il se tient avec le sous-diacre à la banquette, côté Épître : debout quand l’évêque est debout, assis quand il est assis ; ils y disent entre eux le Kyrie, le Gloria et le Credo.',
        'Il revêt l’évêque au trône, aidé au besoin du sous-diacre, et lui met le gant droit et la mitre précieuse.',
        'À l’autel, il met et ôte la mitre de l’évêque, que présente le porte-mitre ; le prêtre assistant étant au missel, il reste à la droite de l’évêque pendant le canon.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée de l’évêque.', action: 'Il revêt l’amict, l’aube, le cordon, l’étole en sautoir et la dalmatique, en disant les prières des ornements ; il ne prend pas encore le manipule.', fiche: 'Amict, aube, cordon, étole, dalmatique, avec leurs prières ; sans manipule', position: 'sacristie', texte: 'Impone, Domine, capiti meo galeam salutis…', voix: 'basse', livre: 'Missel, Praeparatio ad Missam', niveau: 'rubrique', note: 'Manipule pris après l’habillement de l’évêque.' },
            { signal: 'Le clergé part recevoir l’évêque.', action: 'Il se rend à la porte de l’église avec le sous-diacre et le clergé.', fiche: 'À la porte de l’église, avec le sous-diacre', position: 'nef', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout ; à genoux pendant la prière de l’évêque au prie-Dieu.',
          position: 'pres-prie-dieu',
          actions: [
            { signal: 'L’évêque, ayant reçu l’eau bénite, s’avance vers le chœur.', action: 'Il marche à côté du prêtre assistant, juste devant l’évêque ; le sous-diacre les précède.', fiche: 'À côté du prêtre assistant, juste devant l’évêque', position: 'nef', niveau: 'rubrique' },
            { signal: 'L’évêque s’agenouille au prie-Dieu.', action: 'Il s’agenouille derrière lui, à côté du sous-diacre.', fiche: 'À genoux derrière lui, à côté du sous-diacre', position: 'pres-prie-dieu', niveau: 'usage' },
            { signal: 'L’évêque va au trône.', action: 'Il fait la révérence à l’autel et se rend devant le trône avec le sous-diacre.', fiche: 'Révérence à l’autel ; devant le trône, avec le sous-diacre', position: 'devant-trone', niveau: 'usage' }
          ]
        },
        'habillement-trone': {
          posture: 'Debout à la droite de l’évêque pour le revêtir ; puis à la banquette pour prendre le manipule.',
          position: 'trone-marche-droite',
          actions: [
            { signal: 'L’évêque, mains lavées, se lève.', action: 'Il le revêt, aidé au besoin du sous-diacre, en recevant chaque ornement des servants qui les apportent de l’autel : amict, aube, cordon, croix pectorale (après le cordon), étole, tunicelle, dalmatique, chasuble. Puis il lui met le gant droit, avec les baisers d’usage, et, quand le prêtre assistant a mis l’anneau, la mitre précieuse, que présente le porte-mitre.', fiche: 'Le revêtir : amict, aube, cordon, croix pectorale, étole, tunicelle, dalmatique, chasuble ; gant droit, avec baisers ; après l’anneau, mitre précieuse', position: 'trone-marche-droite', niveau: 'rubrique' },
            { signal: 'L’évêque est revêtu et mitré.', action: 'Il va à la banquette avec le sous-diacre, y prend son manipule et revient devant le trône.', fiche: 'À la banquette : manipule ; retour devant le trône', position: 'banquette-droite', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': {
          posture: 'Debout *in plano*, à la droite de l’évêque ; incliné pendant le Confiteor de l’évêque ; profondément incliné pour dire le sien.',
          position: 'bas-droite-eveque',
          actions: [
            { signal: 'L’évêque descend du trône.', action: 'Il marche à côté de lui, un peu en arrière, le prêtre assistant de l’autre côté ; au bas de l’autel, il fait la révérence avec tous et se place à la droite de l’évêque.', fiche: 'À son côté, un peu en arrière ; révérence ; à sa droite', position: 'bas-droite-eveque', niveau: 'rubrique' },
            { signal: 'L’évêque a rendu la crosse au porte-crosse.', action: 'Il lui ôte la mitre et la remet au porte-mitre.', fiche: 'Mitre ôtée, au porte-mitre', position: 'bas-droite-eveque', niveau: 'rubrique', note: 'À l’autel, le diacre met et ôte la mitre.' },
            { signal: 'L’évêque commence *In nomine Patris*.', action: 'Il se signe avec lui et lui répond avec le sous-diacre ; il dit le Confiteor, tourné vers l’évêque à *tibi, pater* et *te, pater*.', fiche: 'Signe de croix ; réponses ; **Confiteor**, vers lui à **tibi, pater** et **te, pater**', position: 'bas-droite-eveque', texte: 'Ad Deum qui laetificat juventutem meam… — Confiteor Deo omnipotenti…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Versets achevés.', action: 'Il monte à l’autel avec l’évêque, à sa droite, en soulevant le devant de l’aube, et se tient sur le marchepied pendant qu’il baise l’autel et l’évangéliaire.', fiche: 'Monter à sa droite, aube soulevée', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout à l’autel pour l’encensement ; puis à la banquette, debout quand l’évêque est debout, assis quand il est assis.',
          position: 'banquette-droite',
          actions: [
            { signal: 'L’évêque a baisé l’évangéliaire ; le thuriféraire s’approche.', action: 'Il reçoit la navette, présente la cuiller à l’évêque en la baisant puis en baisant sa main et dit *Benedicite, pater reverendissime* ; il la reprend après l’imposition.', fiche: 'Navette ; cuiller, avec baisers : **Benedicite, pater reverendissime**', position: 'marchepied-droite', texte: 'Benedicite, pater reverendissime.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { signal: 'Encens bénit.', action: 'Il présente l’encensoir à l’évêque (le haut des chaînes, puis le bas, avec les baisers d’usage) ; pendant l’encensement de l’autel, il soulève la chasuble à la droite de l’évêque et fait avec lui les révérences.', fiche: 'Encensoir remis, avec baisers ; à sa droite, chasuble soulevée', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'L’évêque a encensé l’autel ; au coin de l’Épître, il lui rend l’encensoir.', action: 'Il le reçoit et met à l’évêque la mitre précieuse, que présente le porte-mitre ; puis il descend *in plano* du côté de l’Épître, le sous-diacre à sa gauche, et encense l’évêque de trois coups doubles, en s’inclinant avant et après.', fiche: 'Encensoir repris ; mitre précieuse ; *in plano*, côté Épître : l’encenser, trois coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { signal: 'L’évêque va au trône.', action: 'Il le salue d’une inclination profonde et va avec le sous-diacre à la banquette, côté Épître, où ils disent entre eux le Kyrie, debout.', fiche: 'Inclination profonde ; à la banquette : **Kyrie**, debout', position: 'banquette-droite', texte: 'Kyrie, eleison…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'gloria': {
          posture: 'Debout à la banquette pendant la récitation ; assis pendant le chant, quand l’évêque est assis.',
          position: 'banquette-droite',
          actions: [
            { signal: 'L’évêque entonne le Gloria.', action: 'Il le récite à la banquette avec le sous-diacre, en inclinant la tête aux mots prévus ; il s’assied quand l’évêque s’assied et se lève quand il se lève.', fiche: 'Récité à la banquette, avec le sous-diacre ; s’asseoir et se lever avec l’évêque', position: 'banquette-droite', texte: 'Gloria in excelsis Deo…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'collecte': { posture: 'Debout à sa place, tourné vers le trône ; inclination de tête à *Oremus*.', position: 'banquette-droite', actions: [] },
        'epitre': {
          posture: 'Assis à sa place pendant l’épître ; debout pour aller chercher l’évangéliaire.',
          position: 'banquette-droite',
          actions: [
            { signal: 'Le sous-diacre, béni, a quitté le trône ; l’évêque lit le graduel.', action: 'Il se lève, salue l’évêque, va prendre l’évangéliaire à la crédence et le porte au milieu de l’autel (génuflexion *in plano* en passant au milieu).', fiche: 'Salut de l’évêque ; évangéliaire, de la crédence au milieu de l’autel (génuflexion *in plano*)', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: 'Debout ; à genoux pour baiser la main de l’évêque, sur le degré inférieur pour *Munda cor meum* et pour la bénédiction ; debout au lieu de l’évangile.',
          position: 'lieu-evangile',
          actions: [
            { signal: 'Livre posé sur l’autel.', action: 'Il descend, fait la génuflexion *in plano* au milieu et se rend au trône, suivi du thuriféraire ; il salue l’évêque d’une inclination profonde, monte les degrés du trône et, à genoux, lui baise la main ; il reste à côté pendant la bénédiction de l’encens.', fiche: 'Génuflexion *in plano* ; au trône : inclination profonde, main de l’évêque baisée à genoux ; rester pendant l’encens', position: 'devant-trone', niveau: 'rubrique' },
            { signal: 'Encens bénit.', action: 'Il salue l’évêque, revient au milieu (génuflexion *in plano*) et s’agenouille sur le degré inférieur, au milieu, incliné, mains jointes, pour dire *Munda cor meum*.', fiche: 'Salut de l’évêque ; génuflexion *in plano* ; **Munda cor meum**, à genoux au bas des marches', position: 'bas-milieu', texte: 'Munda cor meum ac labia mea, omnipotens Deus…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: '*Munda cor meum* dit.', action: 'Il prend le livre sur l’autel, descend *in plano* au milieu, le sous-diacre à sa gauche, fait la génuflexion avec tous et se rend au trône derrière le thuriféraire, les acolytes et le sous-diacre ; il salue l’évêque, s’agenouille devant lui et dit *Jube, domne, benedicere* ; il baise la main de l’évêque après la bénédiction.', fiche: 'Livre pris ; génuflexion avec tous ; au trône, à genoux : **Jube, domne, benedicere** ; baiser de sa main', position: 'devant-trone', texte: 'Jube, domne, benedicere.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Béni.', action: 'Il se lève, salue l’évêque et se rend au lieu de l’évangile ; il chante *Dominus vobiscum* et *Sequentia sancti Evangelii*, encense le livre de trois coups doubles et chante l’évangile, mains jointes.', fiche: 'Salut de l’évêque ; **Dominus vobiscum** ; **Sequentia** ; livre encensé, trois coups doubles ; évangile', position: 'lieu-evangile', texte: 'Dominus vobiscum. — Sequentia sancti Evangelii secundum N. (évangile du jour)', voix: 'chante', livre: 'Évangéliaire', niveau: 'rubrique' },
            { signal: 'Évangile achevé ; le sous-diacre porte le livre à l’évêque.', action: 'Il reçoit l’encensoir, se rend devant le trône, salue l’évêque, l’encense de trois coups doubles et le salue de nouveau ; puis il rend l’encensoir et gagne sa place.', fiche: 'Encensoir reçu ; devant le trône : évêque encensé, trois coups doubles ; encensoir rendu', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'credo': {
          posture: 'Debout à sa place pendant la récitation ; génuflexion de *Et incarnatus est* à *homo factus est* ; assis pendant le chant.',
          position: 'banquette-droite',
          actions: [
            { signal: 'L’évêque entonne le Credo.', action: 'Il le récite à sa place avec le sous-diacre et fait la génuflexion de *Et incarnatus est* à *homo factus est* ; il s’assied quand l’évêque s’assied.', fiche: 'Récité avec le sous-diacre ; génuflexion à **Et incarnatus est** ; s’asseoir avec l’évêque', position: 'banquette-droite', texte: 'Credo in unum Deum…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le chœur a chanté *Et homo factus est*.', action: 'Il se lève, salue l’évêque, va prendre la bourse à la crédence, la porte à l’autel, étend le corporal, puis revient à sa place par le même chemin.', fiche: 'Salut de l’évêque ; bourse, à la crédence ; corporal étendu ; retour', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },
        'offertoire': {
          posture: 'Debout ; à la droite de l’évêque à l’autel.',
          position: 'marchepied-droite',
          actions: [
            { signal: 'L’évêque, mains lavées, se met en marche vers l’autel.', action: 'Il marche à sa droite pendant qu’il bénit le chœur ; au bas des marches, il lui ôte la mitre (que reçoit le porte-mitre), fait la révérence avec lui et monte à sa droite.', fiche: 'À sa droite ; mitre ôtée au bas des marches ; révérence ; monter à sa droite', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'L’évêque est au milieu de l’autel.', action: 'Il découvre le calice, présente la patène avec l’hostie (baisers de la patène et de la main), verse le vin dans le calice, puis l’offre avec l’évêque en soutenant le pied du calice.', fiche: 'Calice dévoilé ; patène présentée, avec baisers ; vin ; offrande du calice avec lui', position: 'marchepied-droite', texte: 'Offerimus tibi, Domine, calicem salutaris…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le calice est posé et couvert.', action: 'Il présente la cuiller pour l’encens (*Benedicite, pater reverendissime*), puis l’encensoir ; il soulève la chasuble pendant l’encensement et reçoit l’encensoir au coin de l’Épître.', fiche: 'Cuiller : **Benedicite, pater reverendissime** ; encensoir ; chasuble soulevée', position: 'marchepied-droite', texte: 'Benedicite, pater reverendissime.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { signal: 'L’évêque a achevé l’encensement de l’autel.', action: 'Il reçoit l’encensoir au coin de l’Épître, met la mitre précieuse à l’évêque, descend *in plano* du côté de l’Épître et l’encense de trois coups doubles ; puis il encense de deux coups doubles le prêtre assistant et chacun des diacres assistants, ensuite les prélats et les chanoines, s’il y en a, et le sous-diacre. Il rend l’encensoir au thuriféraire, se place derrière l’évêque et est encensé par lui ; le thuriféraire encense ensuite le reste du clergé, les cérémoniaires, les servants et le peuple.', fiche: 'Encensoir repris ; mitre précieuse ; *in plano*, côté Épître : évêque, trois coups doubles ; assistants, chanoines, sous-diacre : deux coups doubles ; encensoir rendu ; encensé : deux coups doubles', position: 'bas-cote-epitre', niveau: 'rubrique' }
          ]
        },
        'lavabo': {
          posture: 'Debout derrière l’évêque, sur la marche, puis à sa droite.',
          position: 'derriere-epitre-marche',
          actions: [
            { signal: 'L’évêque se lave les mains au coin de l’Épître.', action: 'Il se tient sur la marche derrière lui et lui ôte la mitre quand il s’est lavé les mains ; puis il le suit au milieu et répond *Suscipiat* avec le sous-diacre.', fiche: 'Derrière lui ; mitre ôtée ; le suivre au milieu ; **Suscipiat**', position: 'derriere-milieu-marche', texte: 'Suscipiat Dominus sacrificium de manibus tuis…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'preface-sanctus': {
          posture: 'Debout sur la marche derrière l’évêque pendant la préface ; à sa droite pour le Sanctus.',
          position: 'derriere-milieu-marche',
          actions: [
            { signal: 'Fin de la préface.', action: 'Il monte à la droite de l’évêque et dit avec lui le Sanctus, incliné.', fiche: 'Monter à sa droite : **Sanctus**, incliné', position: 'marchepied-droite', texte: 'Sanctus, Sanctus, Sanctus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'canon-avant': {
          posture: 'Debout à la droite de l’évêque.',
          position: 'marchepied-droite',
          actions: [
            { signal: '*Quam oblationem*.', action: 'Il s’agenouille sur le bord du marchepied, à la droite de l’évêque.', fiche: 'À genoux au bord du marchepied, à sa droite', position: 'marchepied-droite', niveau: 'rubrique', note: 'Le prêtre assistant étant au missel, le diacre ne passe pas à la gauche de l’évêque.' }
          ]
        },
        'consecration': {
          posture: 'À genoux sur le bord du marchepied, à la droite de l’évêque.',
          position: 'marchepied-droite',
          actions: [
            { signal: 'L’évêque élève l’hostie, puis le calice.', action: 'Il soulève l’extrémité de la chasuble ; avant l’élévation du calice, il se lève pour le découvrir, s’agenouille, puis se relève pour le couvrir de la pale après l’élévation.', fiche: 'Chasuble soulevée ; calice découvert, puis pale après l’élévation', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },
        'canon-fin': {
          posture: 'Debout à la droite de l’évêque ; génuflexions avec lui.',
          position: 'marchepied-droite',
          actions: [
            { signal: '*Per quem haec omnia*.', action: 'Il découvre le calice, fait la génuflexion avec l’évêque et le recouvre après la petite élévation.', fiche: 'Calice découvert, génuflexion ; pale', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },
        'pater-agnus': {
          posture: 'Debout sur la marche derrière l’évêque pendant le Pater ; à sa droite ensuite.',
          position: 'marchepied-droite',
          actions: [
            { signal: '*Et dimitte nobis debita nostra*.', action: 'Il monte à la droite de l’évêque, reçoit la patène du sous-diacre, l’essuie et la présente à l’évêque à la fin du Pater (baisers d’usage).', fiche: 'Monter à sa droite ; patène essuyée, présentée à la fin du Pater', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'L’évêque a donné la paix au prêtre assistant et aux diacres assistants.', action: 'Il reçoit la paix de l’évêque (*Pax tecum* — *Et cum spiritu tuo*) et le salue ; le sous-diacre la reçoit ensuite de l’évêque.', fiche: 'Paix reçue : **Et cum spiritu tuo** ; salut', position: 'marchepied-droite', texte: 'Et cum spiritu tuo.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'communion-pretre': {
          posture: 'À la droite de l’évêque, profondément incliné pendant sa communion.',
          position: 'marchepied-droite',
          actions: [
            { signal: 'L’évêque a communié à l’hostie.', action: 'Il découvre le calice, fait la génuflexion avec lui et reste incliné pendant qu’il communie au précieux Sang.', fiche: 'Calice découvert, génuflexion ; incliné', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },
        'communion-fideles': {
          posture: 'Debout ; à la droite de l’évêque, puis au rail de communion.',
          position: 'marchepied-droite',
          actions: [
            { signal: 'S’il y a des communiants.', action: 'Il ouvre le tabernacle, chante le Confiteor si c’est l’usage et s’agenouille d’abord avec le sous-diacre au bord du marchepied ; pour la distribution, il découvre le ciboire et le tient devant l’évêque, qui distribue la communion sans mitre.', fiche: 'Tabernacle ouvert ; **Confiteor** (usage) ; à genoux ; ciboire tenu devant lui', position: 'rail-communion', niveau: 'rubrique' }
          ]
        },
        'ablutions': {
          posture: 'Debout ; à la gauche de l’évêque pendant les ablutions, puis au coin de l’Évangile.',
          position: 'marchepied-gauche',
          actions: [
            { signal: 'L’évêque prend la purification.', action: 'Il passe à la gauche de l’évêque et le sous-diacre à sa droite, pour verser le vin et l’eau.', fiche: 'À sa gauche ; sous-diacre à sa droite', position: 'marchepied-gauche', niveau: 'usage' },
            { signal: 'L’évêque a pris l’ablution.', action: 'Il lui met la mitre précieuse, que présente le porte-mitre, puis se tient derrière lui pendant le lavement des mains.', fiche: 'Mitre précieuse ; derrière lui', position: 'derriere-epitre-marche', niveau: 'rubrique' }
          ]
        },
        'postcommunion': {
          posture: 'Debout sur la marche, derrière l’évêque.',
          position: 'derriere-epitre-marche',
          actions: [
            { signal: 'L’évêque chante les postcommunions.', action: 'Il lui ôte la mitre après le lavement des mains, se tient derrière lui et le suit au milieu pour *Dominus vobiscum*.', fiche: 'Mitre ôtée avant ; derrière lui ; le suivre au milieu', position: 'derriere-epitre-marche', niveau: 'rubrique' }
          ]
        },
        'renvoi-benediction': {
          posture: 'Debout ; à genoux sur le bord du marchepied pour la bénédiction.',
          position: 'marchepied-droite',
          actions: [
            { signal: 'L’évêque a chanté *Dominus vobiscum*.', action: 'Tourné vers le peuple, il chante *Ite, missa est* (ou *Benedicamus Domino*).', fiche: '**Ite, missa est**, vers le peuple (ou **Benedicamus Domino**)', position: 'derriere-milieu-marche', texte: 'Ite, missa est.', voix: 'chante', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'L’évêque a dit *Placeat* et baisé l’autel.', action: 'Il lui met la mitre précieuse, que présente le porte-mitre.', fiche: 'Mitre précieuse', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'L’évêque chante *Sit nomen Domini*.', action: 'Il s’agenouille sur le bord du marchepied et reçoit la bénédiction en se signant.', fiche: 'À genoux au bord du marchepied ; signe de croix', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'devant-trone',
          actions: [
            { signal: 'L’évêque a commencé le dernier évangile au milieu de l’autel.', action: 'Il lui met la mitre précieuse et l’accompagne au trône ; là, il lui ôte la mitre et fait la génuflexion avec lui à *Et Verbum caro factum est*.', fiche: 'Mitre précieuse ; au trône avec lui ; mitre ôtée ; génuflexion à *Et Verbum caro factum est*', position: 'trone-marche-droite', niveau: 'rubrique' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout au trône ; puis en marchant.',
          position: 'trone-marche-droite',
          actions: [
            { signal: 'Le dernier évangile achevé, l’évêque est au trône.', action: 'Il dépose son manipule, puis, aidé du sous-diacre, ôte à l’évêque ses ornements dans l’ordre inverse et les remet aux servants. L’évêque ayant repris la cappa, il l’accompagne à la sortie avec le sous-diacre, dans le même ordre qu’à l’entrée.', fiche: 'Manipule déposé ; ornements ôtés à l’évêque, dans l’ordre inverse ; l’accompagner à la sortie', position: 'trone-marche-droite', niveau: 'rubrique', note: 'Dévêtement au trône.' }
          ]
        }
      }
    },

    /* =====================================================================
       SOUS-DIACRE DE LA MESSE
       ===================================================================== */
    'sous-diacre': {
      resume: 'Le sous-diacre de la messe pontificale met à l’évêque les bas et les sandales pontificaux, aide le diacre à le revêtir au trône et lui met le gant gauche ; il lui met le manipule après l’*Indulgentiam*, lui présente l’évangéliaire à baiser, chante l’épître et reçoit la bénédiction de l’évêque au trône, porte le livre de l’évangile à baiser, apporte le calice, verse l’eau et tient la patène jusqu’au Pater.',
      vetements: '[[amict]], [[aube]], [[cordon]], [[tunique]] ; [[manipule]], pris à la banquette après l’habillement de l’évêque.',
      objets: 'Les bas et les sandales de l’évêque ; son [[manipule]] ; l’[[evangeliaire|évangéliaire]] ; l’[[epistolier]] ; le calice et la [[patene]].',
      placeDebut: 'Sacristie, puis porte de l’église avec le clergé qui reçoit l’évêque.',
      attention: [
        'Il ne doit pas confondre sa fonction avec celle du sous-diacre porte-croix, qui ne sert pas à l’autel.',
        'Après l’*Indulgentiam*, il baise le manipule, le présente à baiser à l’évêque, le lui met au bras gauche et lui baise la main ; il lui présente l’évangéliaire ouvert à baiser après le baiser de l’autel.',
        'À genoux, il met à l’évêque les bas, puis les sandales, pied droit d’abord, aidé du second cérémoniaire ; il les lui ôte de même à la fin.',
        'Pendant que l’évêque est au trône, il se tient avec le diacre à la banquette, côté Épître.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée de l’évêque.', action: 'Il revêt l’amict, l’aube, le cordon et la tunique, en disant les prières des ornements ; il ne prend pas encore le manipule.', fiche: 'Amict, aube, cordon, tunique, avec leurs prières ; sans manipule', position: 'sacristie', texte: 'Impone, Domine, capiti meo galeam salutis…', voix: 'basse', livre: 'Missel, Praeparatio ad Missam', niveau: 'rubrique', note: 'Manipule pris après l’habillement de l’évêque.' },
            { signal: 'Le clergé part recevoir l’évêque.', action: 'Il se rend à la porte de l’église avec le diacre et le clergé.', fiche: 'À la porte de l’église, avec le diacre', position: 'nef', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout ; à genoux pendant la prière de l’évêque au prie-Dieu.',
          position: 'pres-prie-dieu',
          actions: [
            { signal: 'L’évêque s’avance vers le chœur.', action: 'Il marche seul, derrière le clergé, devant le diacre et le prêtre assistant.', fiche: 'Seul, derrière le clergé, devant le diacre et le prêtre assistant', position: 'nef', niveau: 'rubrique' },
            { signal: 'L’évêque s’agenouille au prie-Dieu.', action: 'Il s’agenouille derrière lui, à côté du diacre.', fiche: 'À genoux derrière lui, à côté du diacre', position: 'pres-prie-dieu', niveau: 'usage' },
            { signal: 'L’évêque va au trône.', action: 'Il fait la révérence à l’autel et se rend devant le trône avec le diacre.', fiche: 'Révérence à l’autel ; devant le trône, avec le diacre', position: 'devant-trone', niveau: 'usage' }
          ]
        },
        'habillement-trone': {
          posture: 'À genoux devant l’évêque pour les bas et les sandales ; debout à sa gauche pour le revêtir ; puis à la banquette pour prendre le manipule.',
          position: 'trone-marche-gauche',
          actions: [
            { signal: 'L’évêque s’est assis au trône ; un serviteur lui a ôté ses chaussures.', action: 'À genoux devant lui, il lui met les bas, puis les sandales, en commençant par le pied droit, aidé du second cérémoniaire (ou d’un chapelain).', fiche: 'À genoux : bas, puis sandales, pied droit d’abord', position: 'trone-marche-gauche', niveau: 'rubrique' },
            { signal: 'L’évêque, mains lavées, se lève.', action: 'À sa gauche, il aide au besoin le diacre à le revêtir ; puis il lui met le gant gauche, avec les baisers d’usage.', fiche: 'À sa gauche : aide au diacre ; gant gauche, avec baisers', position: 'trone-marche-gauche', niveau: 'rubrique' },
            { signal: 'L’évêque est revêtu et mitré.', action: 'Il va à la banquette avec le diacre, y prend son manipule et revient devant le trône.', fiche: 'À la banquette : manipule ; retour devant le trône', position: 'banquette-gauche', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': {
          posture: 'Debout *in plano*, du côté de l’Évangile ; profondément incliné pour dire le Confiteor.',
          position: 'bas-sous-diacre-pontificale',
          actions: [
            { signal: 'L’évêque descend du trône.', action: 'Il le précède au bas de l’autel, se place du côté de l’Évangile et fait la révérence avec tous ; le prêtre assistant passant à la gauche de l’évêque, il se trouve à la gauche du prêtre assistant pendant les prières.', fiche: 'Le précéder au bas de l’autel ; côté Évangile, révérence ; à gauche du prêtre assistant', position: 'bas-sous-diacre-pontificale', niveau: 'rubrique' },
            { signal: 'L’évêque commence *In nomine Patris*.', action: 'Il se signe avec lui et lui répond avec le diacre.', fiche: 'Signe de croix ; réponses, avec le diacre', position: 'bas-sous-diacre-pontificale', texte: 'Ad Deum qui laetificat juventutem meam… — Confiteor Deo omnipotenti…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'L’évêque a dit *Indulgentiam*.', action: 'Il reçoit du second cérémoniaire le manipule de l’évêque, le baise, le présente à baiser à l’évêque, le lui met au bras gauche et lui baise la main.', fiche: 'Manipule de l’évêque : baisé, présenté à baiser, mis au bras gauche ; baiser de sa main', position: 'bas-sous-diacre-pontificale', niveau: 'rubrique' },
            { signal: 'Versets achevés.', action: 'Il monte à l’autel à la gauche de l’évêque ; quand il a baisé l’autel, il lui présente ouvert l’évangéliaire, qu’il a reçu du cérémoniaire, en lui montrant le début de l’évangile du jour ; il le rend ensuite au cérémoniaire.', fiche: 'Monter à sa gauche ; évangéliaire ouvert présenté à baiser ; au cérémoniaire', position: 'marchepied-gauche', niveau: 'rubrique' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout à l’autel pour l’encensement ; puis à la banquette, debout quand l’évêque est debout, assis quand il est assis.',
          position: 'banquette-gauche',
          actions: [
            { signal: 'L’évêque encense l’autel.', action: 'Il soulève la chasuble à sa gauche et fait avec lui les révérences.', fiche: 'À sa gauche, chasuble soulevée', position: 'marchepied-gauche', niveau: 'rubrique' },
            { signal: 'Le diacre encense l’évêque.', action: 'Il se tient *in plano*, à la gauche du diacre, et s’incline avec lui.', fiche: '*In plano*, à gauche du diacre ; inclination de tête avec lui', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { signal: 'L’évêque va au trône.', action: 'Il le salue d’une inclination profonde et va avec le diacre à la banquette, côté Épître, où ils disent entre eux le Kyrie, debout.', fiche: 'Inclination profonde ; à la banquette : **Kyrie**, debout', position: 'banquette-gauche', texte: 'Kyrie, eleison…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'gloria': {
          posture: 'Debout à la banquette pendant la récitation ; assis pendant le chant, quand l’évêque est assis.',
          position: 'banquette-gauche',
          actions: [
            { signal: 'L’évêque entonne le Gloria.', action: 'Il le récite à la banquette avec le diacre ; il s’assied quand l’évêque s’assied et se lève quand il se lève.', fiche: 'Récité à la banquette, avec le diacre ; s’asseoir et se lever avec l’évêque', position: 'banquette-gauche', texte: 'Gloria in excelsis Deo…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'collecte': {
          posture: 'Debout à sa place, tourné vers le trône ; inclination de tête à *Oremus*.',
          position: 'banquette-gauche',
          actions: [
            { signal: 'L’évêque chante la dernière oraison.', action: 'Il va prendre l’épistolier, que lui remet le cérémoniaire, et se rend au lieu de l’épître (génuflexion *in plano* au milieu en passant, salut à l’évêque).', fiche: 'Épistolier reçu ; génuflexion *in plano* au milieu, salut de l’évêque ; au lieu de l’épître', position: 'derriere-epitre-plano', niveau: 'rubrique' }
          ]
        },
        'epitre': {
          posture: 'Debout au lieu de l’épître ; à genoux devant l’évêque pour la bénédiction.',
          position: 'derriere-epitre-plano',
          actions: [
            { signal: 'Le chœur a répondu *Amen* à la dernière oraison.', action: 'Il chante l’épître, le livre tenu des deux mains.', fiche: 'Épître chantée, livre des deux mains', position: 'derriere-epitre-plano', texte: 'Épître du jour', voix: 'chante', livre: 'Épistolier', niveau: 'rubrique' },
            { signal: 'Épître achevée.', action: 'Il ferme le livre, va au milieu faire la génuflexion *in plano* et se rend au trône, accompagné d’un cérémoniaire ; il salue l’évêque d’une inclination profonde, s’agenouille, baise sa main posée sur le livre et reçoit sa bénédiction ; puis il se relève, salue l’évêque, rend le livre au cérémoniaire et regagne sa place.', fiche: 'Génuflexion *in plano* au milieu ; au trône : inclination profonde, à genoux, main de l’évêque baisée ; bénédiction ; livre rendu', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: 'Debout ; à genoux *in plano* devant le trône pendant la bénédiction du diacre ; au lieu de l’évangile, face au diacre.',
          position: 'lieu-evangile',
          actions: [
            { signal: '*Munda cor meum* dit ; le diacre descend avec le livre.', action: 'Il descend *in plano* au milieu, à la gauche du diacre, fait la génuflexion avec lui et l’accompagne au trône, derrière le thuriféraire et les acolytes ; il salue l’évêque et s’agenouille *in plano* devant le trône, à la gauche du diacre, pendant la bénédiction ; puis il se rend au lieu de l’évangile entre les acolytes.', fiche: 'Au milieu, à gauche du diacre ; génuflexion ; au trône : salut, à genoux ; au lieu de l’évangile, entre les acolytes', position: 'devant-trone', niveau: 'rubrique', note: 'Chanoine : debout.' },
            { signal: 'Arrivé au lieu de l’évangile.', action: 'Il reçoit le livre du diacre, l’ouvre et le tient des deux mains, face au diacre, immobile pendant le chant.', fiche: 'Livre ouvert, tenu face au diacre, sans bouger', position: 'lieu-evangile', niveau: 'rubrique' },
            { signal: 'Évangile achevé.', action: 'Il porte le livre ouvert à l’évêque, au trône, par le chemin le plus direct, et lui montre du doigt le début du texte ; après le baiser, il ferme le livre, salue l’évêque, le remet au cérémoniaire et regagne sa place.', fiche: 'Livre ouvert à l’évêque ; début du texte montré ; livre fermé, salut', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'credo': {
          posture: 'Debout à sa place pendant la récitation ; génuflexion de *Et incarnatus est* à *homo factus est* ; assis pendant le chant.',
          position: 'banquette-gauche',
          actions: [
            { signal: 'L’évêque entonne le Credo.', action: 'Il le récite à sa place avec le diacre et fait la génuflexion de *Et incarnatus est* à *homo factus est* ; il s’assied quand l’évêque s’assied et se lève quand il se lève.', fiche: 'Récité avec le diacre ; génuflexion à **Et incarnatus est** ; s’asseoir et se lever avec l’évêque', position: 'banquette-gauche', texte: 'Credo in unum Deum…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'offertoire': {
          posture: 'Debout ; à la crédence, puis à l’autel ; *in plano* derrière le diacre, la patène en mains.',
          position: 'derriere-milieu-plano',
          actions: [
            { signal: 'L’évêque, mains lavées, se met en marche vers l’autel.', action: 'Il va à la crédence, reçoit le voile huméral et porte à l’autel le calice couvert de la pale et de la patène, de façon à y arriver en même temps que l’évêque ; il le remet au diacre.', fiche: 'À la crédence : voile huméral ; calice à l’autel, en même temps que l’évêque ; au diacre', position: 'credence', niveau: 'rubrique' },
            { signal: 'Le diacre a versé le vin dans le calice.', action: 'Il présente la burette d’eau à l’évêque (*Benedicite, pater reverendissime*), verse quelques gouttes d’eau après la bénédiction et rend la burette.', fiche: 'Burette d’eau : **Benedicite, pater reverendissime** ; quelques gouttes', position: 'marchepied-gauche', texte: 'Benedicite, pater reverendissime.', voix: 'basse', livre: 'Missel, Ritus servandus', niveau: 'rubrique' },
            { signal: 'Calice offert.', action: 'Il reçoit la patène dans la main droite, couverte de l’extrémité du voile huméral, descend au milieu *in plano* et l’y tient élevée à hauteur des yeux jusqu’au Pater.', fiche: 'Patène sous le voile ; *in plano*, au milieu, à hauteur des yeux', position: 'derriere-milieu-plano', niveau: 'rubrique' },
            { signal: 'Encensement des oblats et de l’autel.', action: 'Il reste à sa place, la patène en mains ; quand le diacre, après avoir encensé l’évêque, ses assistants et le clergé, vient l’encenser, il reçoit deux coups doubles, en s’inclinant avant et après.', fiche: 'À sa place, patène en mains ; encensé : deux coups doubles', position: 'derriere-milieu-plano', niveau: 'rubrique' }
          ]
        },
        'lavabo': { posture: 'Debout *in plano*, au milieu, la patène élevée ; il répond *Suscipiat* avec le diacre.', position: 'derriere-milieu-plano', actions: [] },
        'preface-sanctus': { posture: 'Debout *in plano*, la patène en mains ; incliné au Sanctus.', position: 'derriere-milieu-plano', actions: [] },
        'canon-avant': { posture: 'Debout *in plano*, la patène en mains.', position: 'derriere-milieu-plano', actions: [] },
        'consecration': { posture: 'À genoux *in plano*, au milieu, la patène en mains, pendant les élévations ; il s’incline à chaque élévation.', position: 'derriere-milieu-plano', actions: [] },
        'canon-fin': { posture: 'Debout *in plano*, la patène en mains.', position: 'derriere-milieu-plano', actions: [] },
        'pater-agnus': {
          posture: 'Debout *in plano* ; puis à la gauche de l’évêque pour l’Agnus Dei.',
          position: 'marchepied-gauche',
          actions: [
            { signal: '*Et dimitte nobis debita nostra*.', action: 'Il monte à la droite du diacre, lui remet la patène, laisse le voile huméral (qu’un acolyte retire), fait la génuflexion et revient *in plano* au milieu.', fiche: 'À droite du diacre : patène remise, voile ôté ; génuflexion ; *in plano*, au milieu', position: 'derriere-milieu-plano', niveau: 'rubrique' },
            { signal: '*Pax Domini sit semper vobiscum*.', action: 'Il monte à la gauche de l’évêque, fait la génuflexion et dit l’Agnus Dei avec lui, incliné.', fiche: 'Monter à sa gauche ; génuflexion ; **Agnus Dei**, incliné', position: 'marchepied-gauche', texte: 'Agnus Dei…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le diacre a reçu la paix de l’évêque.', action: 'Il reçoit à son tour la paix de l’évêque (*Pax tecum* — *Et cum spiritu tuo*) et le salue ; c’est le prêtre assistant qui la porte au chœur.', fiche: 'Paix reçue : **Et cum spiritu tuo** ; salut', position: 'marchepied-gauche', texte: 'Et cum spiritu tuo.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },
        'communion-pretre': { posture: 'À la gauche de l’évêque, profondément incliné pendant sa communion.', position: 'marchepied-gauche', actions: [] },
        'communion-fideles': {
          posture: 'Debout ; à la gauche de l’évêque, puis au rail de communion.',
          position: 'marchepied-gauche',
          actions: [
            { signal: 'S’il y a des communiants.', action: 'Il s’agenouille d’abord avec le diacre au bord du marchepied ; puis il accompagne l’évêque au rail, à sa gauche, et tient la patène pendant la distribution.', fiche: 'À genoux au bord du marchepied ; puis à sa gauche, avec la patène', position: 'rail-communion', niveau: 'rubrique' }
          ]
        },
        'ablutions': {
          posture: 'Debout à la droite de l’évêque pendant les ablutions.',
          position: 'marchepied-droite',
          actions: [
            { signal: 'L’évêque présente le calice pour la purification.', action: 'Il passe à sa droite, verse le vin, puis le vin et l’eau pour l’ablution, purifie et couvre le calice et le porte à la crédence.', fiche: 'À sa droite : vin, puis vin et eau ; calice purifié, à la crédence', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },
        'postcommunion': { posture: 'Debout *in plano*, derrière le diacre.', position: 'derriere-epitre-plano', actions: [] },
        'renvoi-benediction': {
          posture: 'Debout ; à genoux sur le bord du marchepied pour la bénédiction.',
          position: 'marchepied-gauche',
          actions: [
            { signal: 'L’évêque chante *Sit nomen Domini*.', action: 'Il s’agenouille sur le bord du marchepied et reçoit la bénédiction en se signant.', fiche: 'À genoux au bord du marchepied ; signe de croix', position: 'marchepied-gauche', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'devant-trone',
          actions: [
            { signal: 'L’évêque commence le dernier évangile.', action: 'Il l’accompagne au trône avec le diacre.', fiche: 'Accompagner l’évêque au trône, avec le diacre', position: 'devant-trone', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout au trône ; puis en marchant.',
          position: 'trone-marche-gauche',
          actions: [
            { signal: 'Le dernier évangile achevé, l’évêque est au trône.', action: 'Il aide le diacre à dévêtir l’évêque ; puis, à genoux, il lui ôte les sandales et les bas, comme il les a mis. L’évêque ayant repris la cappa, il l’accompagne à la sortie avec le diacre, dans le même ordre qu’à l’entrée.', fiche: 'Aide au diacre ; à genoux, sandales et bas ôtés ; l’accompagner à la sortie', position: 'trone-marche-gauche', niveau: 'rubrique', note: 'Dévêtement au trône.' }
          ]
        }
      }
    },

    /* =====================================================================
       SOUS-DIACRE PORTE-CROIX
       ===================================================================== */
    'sous-diacre-porte-croix': {
      resume: 'Sous-diacre en tunique, distinct du sous-diacre de la messe, qui porte la croix de procession devant l’évêque à l’entrée et à la sortie. Pendant la messe, il n’a pas d’autre fonction : il assiste à la place que lui indique le cérémoniaire et suit les postures du clergé.',
      vetements: '[[amict]], [[aube]], [[cordon]], [[tunique]] ; ni manipule, ni étole.',
      objets: 'La [[croix-procession|croix de procession]].',
      placeDebut: 'Sacristie, où il prend la croix ; puis en tête du clergé qui va recevoir l’évêque.',
      attention: [
        'En portant la croix, il ne fait aucune révérence, ni à l’autel ni à l’évêque.',
        'Il marche en tête, entre les deux acolytes portant leurs chandeliers.',
        'Pendant la messe, la croix est posée dans son support, du côté de l’Évangile, et il se tient près d’elle.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée de l’évêque.', action: 'Il revêt l’amict, l’aube, le cordon et la tunique, puis prend la croix de procession.', fiche: 'Amict, aube, cordon, tunique ; croix de procession', position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Le clergé part recevoir l’évêque.', action: 'Il marche derrière le thuriféraire et le naviculaire, entre les acolytes, jusqu’à la porte de l’église, où il se tient, la croix tournée vers l’entrée.', fiche: 'Derrière le thuriféraire, entre les acolytes ; à la porte, croix tournée vers l’entrée', position: 'nef', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout, en tenant la croix.',
          position: 'croix-sous-diacre',
          actions: [
            { signal: 'L’évêque a reçu l’eau bénite.', action: 'Il se retourne et marche, derrière le thuriféraire et le naviculaire, jusqu’au chœur, entre les acolytes ; le suivent le clergé, le sous-diacre, le diacre et le prêtre assistant, puis l’évêque entre les diacres assistants.', fiche: 'Vers le chœur, derrière le thuriféraire, entre les acolytes', position: 'nef', niveau: 'rubrique' },
            { signal: 'Arrivé au chœur.', action: 'Il pose la croix dans son support, du côté de l’Évangile, et se tient près d’elle.', fiche: 'Croix dans son support, côté Évangile ; rester auprès', position: 'croix-sous-diacre', niveau: 'rubrique' }
          ]
        },
        'habillement-trone': { posture: 'Debout à sa place pendant l’habillement de l’évêque ; il suit les postures du chœur.', position: 'croix-sous-diacre', actions: [] },
        'prieres-bas': { posture: 'À genoux à sa place pendant les prières au bas de l’autel.', position: 'croix-sous-diacre', actions: [] },
        'introit-kyrie': { posture: 'Debout ; assis quand l’évêque s’assied.', position: 'croix-sous-diacre', actions: [] },
        'gloria': { posture: 'Debout pendant l’intonation ; assis pendant le chant ; inclinations avec le clergé.', position: 'croix-sous-diacre', actions: [] },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'croix-sous-diacre', actions: [] },
        'epitre': { posture: 'Assis.', position: 'croix-sous-diacre', actions: [] },
        'evangile': {
          posture: 'Debout, tourné vers le diacre.',
          position: 'croix-sous-diacre',
          actions: [
            { signal: 'Le diacre annonce *Sequentia sancti Evangelii*.', action: 'Il fait les trois petits signes de croix et incline la tête au saint Nom.', fiche: 'Trois petits signes de croix', position: 'croix-sous-diacre', niveau: 'rubrique' }
          ]
        },
        'credo': { posture: 'Debout pendant l’intonation ; génuflexion de *Et incarnatus est* à *homo factus est* ; assis pendant le chant ; inclination profonde pendant le chant de *Et incarnatus est*.', position: 'croix-sous-diacre', actions: [] },
        'offertoire': { posture: 'Assis ; debout pour être encensé avec le chœur.', position: 'croix-sous-diacre', actions: [] },
        'lavabo': { posture: 'Debout.', position: 'croix-sous-diacre', actions: [] },
        'preface-sanctus': { posture: 'Debout ; à genoux après le Sanctus.', position: 'croix-sous-diacre', actions: [] },
        'canon-avant': { posture: 'À genoux.', position: 'croix-sous-diacre', actions: [] },
        'consecration': { posture: 'À genoux ; inclination profonde aux élévations.', position: 'croix-sous-diacre', actions: [] },
        'canon-fin': { posture: 'À genoux (debout après l’élévation, comme le clergé du chœur).', position: 'croix-sous-diacre', actions: [] },
        'pater-agnus': { posture: 'Debout ; il reçoit la paix avec le clergé, s’il y en a.', position: 'croix-sous-diacre', actions: [] },
        'communion-pretre': { posture: 'À genoux.', position: 'croix-sous-diacre', actions: [] },
        'communion-fideles': { posture: 'À genoux.', position: 'croix-sous-diacre', actions: [] },
        'ablutions': { posture: 'Debout ou assis, comme le clergé du chœur.', position: 'croix-sous-diacre', actions: [] },
        'postcommunion': { posture: 'Debout.', position: 'croix-sous-diacre', actions: [] },
        'renvoi-benediction': {
          posture: 'À genoux pour la bénédiction.',
          position: 'croix-sous-diacre',
          actions: [
            { signal: 'L’évêque bénit le peuple.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'croix-sous-diacre', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'croix-sous-diacre',
          actions: [
          ]
        },
        'retour-sacristie': {
          posture: 'Debout ; il marche en tenant la croix.',
          position: 'croix-sous-diacre',
          actions: [
            { signal: 'L’évêque, dévêtu au trône, a repris la cappa.', action: 'Il reprend la croix, se place entre les acolytes et marche en tête jusqu’à la sacristie, devant le clergé, les ministres et l’évêque.', fiche: 'Croix reprise ; en tête, entre les acolytes, jusqu’à la sacristie', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },
    /* =====================================================================
       PORTE-MITRE (phase 5b1)
       ===================================================================== */
    'porte-mitre': {
      resume: 'Le porte-mitre garde les deux mitres de l’évêque, la précieuse et l’orfrayée, et les tient à travers la vimpe, sans les toucher des mains nues. Il présente la mitre à celui qui la met à l’évêque (au trône, le premier diacre assistant ; à l’autel, le diacre) et la reçoit de celui qui la lui ôte (au trône, le second diacre assistant ; à l’autel, le diacre). Il garde aussi la calotte de l’évêque pendant le canon.',
      vetements: 'Soutane, [[surplis]] et [[vimpe]] sur les épaules.',
      objets: 'La [[mitre]] précieuse et la mitre orfrayée ; la [[calotte]] de l’évêque, du début de la préface aux ablutions.',
      placeDebut: 'Près de la crédence, avec le porte-crosse, avant l’arrivée de la procession ; puis près du trône, derrière le premier diacre assistant.',
      attention: [
        'Mitre précieuse : du début de la messe à l’introït, puis de la fin du Credo à la fin de la messe ; mitre orfrayée : de l’introït à la fin du Credo. C’est à lui de tenir prête la bonne mitre.',
        'Il tient la mitre à travers la vimpe, les fanons tournés vers lui, et la présente de façon que celui qui la met à l’évêque la prenne par les côtés.',
        'Au trône, il présente la mitre au premier diacre assistant et la reçoit du second ; à l’autel, il la présente au diacre de la messe et la reçoit de lui.',
        'Il suit l’évêque dans ses déplacements avec le porte-crosse, derrière les diacres assistants.',
        'Il fait la génuflexion simple à l’évêque en passant devant lui. Au trône, il se tient derrière le premier diacre assistant ; à l’autel, derrière les diacres assistants, côté Épître. Tenant l’insigne, il ne se signe pas.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis et met la vimpe sur ses épaules ; les deux mitres sont posées sur l’autel ou sur la crédence, fanons tournés vers l’extérieur.', fiche: 'Vimpe sur les épaules ; mitres à l’autel ou à la crédence', position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Le clergé part recevoir l’évêque.', action: 'Il va se placer près de la crédence avec le porte-crosse.', fiche: 'Près de la crédence, avec le porte-crosse', position: 'mitre-autel', niveau: 'rubrique' }
          ]
        },
        'entree': {
          posture: 'Debout ; à genoux pendant la prière de l’évêque au prie-Dieu.',
          position: 'mitre-autel',
          actions: [
            { signal: 'L’évêque entre au chœur.', action: 'Il fait la génuflexion simple à l’évêque quand il passe, puis s’agenouille pendant sa prière au prie-Dieu ; il se relève quand l’évêque se relève.', fiche: 'Génuflexion à l’évêque ; à genoux pendant sa prière', position: 'mitre-autel', niveau: 'usage' },
            { signal: 'L’évêque va au trône.', action: 'Il va se placer près du trône, derrière le premier diacre assistant.', fiche: 'Près du trône, derrière le premier diacre assistant', position: 'mitre-trone', niveau: 'usage' }
          ]
        },
        'habillement-trone': {
          posture: 'Debout près du trône.',
          position: 'mitre-trone',
          actions: [
            { signal: 'Le prêtre assistant a mis l’anneau à l’évêque.', action: 'Il apporte la mitre précieuse, tenue à travers la vimpe, et la présente au diacre, qui la met à l’évêque.', fiche: 'Mitre précieuse au diacre, à travers la vimpe', position: 'trone-marche-droite', niveau: 'rubrique', note: 'Mitre précieuse mise par le diacre.' }
          ]
        },
        'prieres-bas': {
          posture: 'Debout *in plano*, derrière les diacres assistants, la mitre en mains.',
          position: 'mitre-bas',
          actions: [
            { signal: 'L’évêque descend du trône.', action: 'Il marche derrière les diacres assistants, à côté du porte-crosse.', fiche: 'Derrière les diacres assistants, à côté du porte-crosse', position: 'mitre-bas', niveau: 'rubrique' },
            { signal: 'Au bas des marches, le diacre ôte la mitre à l’évêque.', action: 'Il la reçoit du diacre et la garde à travers la vimpe pendant les prières.', fiche: 'Mitre reçue du diacre, gardée pendant les prières', position: 'mitre-bas', niveau: 'rubrique' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout ; au coin de l’Épître pour la mitre, puis près du trône.',
          position: 'mitre-trone',
          actions: [
            { signal: 'L’évêque achève l’encensement de l’autel au coin de l’Épître.', action: 'Il monte présenter la mitre précieuse au diacre, qui la met à l’évêque.', fiche: 'Monter : mitre précieuse au diacre', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { signal: 'L’évêque, encensé, va au trône.', action: 'Il le suit avec le porte-crosse ; au trône, il reçoit la mitre précieuse du second diacre assistant et prend la mitre orfrayée.', fiche: 'Le suivre ; mitre précieuse reçue ; prendre la mitre orfrayée', position: 'mitre-trone', niveau: 'rubrique', note: 'Mitre orfrayée de l’introït à la fin du Credo.' },
            { signal: 'Kyrie dit ; l’évêque s’assied.', action: 'Il présente la mitre orfrayée au premier diacre assistant ; au dernier *Kyrie*, il la reçoit du second diacre assistant.', fiche: 'Mitre orfrayée au premier diacre assistant ; la reprendre au dernier *Kyrie*', position: 'mitre-trone', niveau: 'rubrique' }
          ]
        },
        'gloria': {
          posture: 'Debout près du trône ; inclinations avec le clergé.',
          position: 'mitre-trone',
          actions: [
            { signal: 'Gloria dit ; l’évêque s’assied.', action: 'Il présente la mitre orfrayée au premier diacre assistant ; à *Cum Sancto Spiritu*, il la reçoit du second.', fiche: 'Mitre orfrayée au premier diacre assistant ; la reprendre à *Cum Sancto Spiritu*', position: 'mitre-trone', niveau: 'rubrique' }
          ]
        },
        'collecte': { posture: 'Debout près du trône ; inclination de tête à *Oremus*.', position: 'mitre-trone', actions: [] },
        'epitre': {
          posture: 'Debout près du trône.',
          position: 'mitre-trone',
          actions: [
            { signal: 'L’évêque s’assied pour l’épître.', action: 'Il présente la mitre orfrayée au premier diacre assistant.', fiche: 'Mitre orfrayée au premier diacre assistant', position: 'mitre-trone', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: 'Debout, tourné vers le diacre pendant le chant de l’évangile.',
          position: 'mitre-trone',
          actions: [
            { signal: 'Le diacre, béni, se rend au lieu de l’évangile.', action: 'Il reçoit la mitre du second diacre assistant.', fiche: 'Mitre reçue du second diacre assistant', position: 'mitre-trone', niveau: 'rubrique' },
            { signal: 'Le diacre annonce *Sequentia sancti Evangelii*.', action: 'Tenant la mitre, il ne fait pas les petits signes de croix.', fiche: 'Mitre en mains : pas de signes de croix', position: 'mitre-trone', niveau: 'usage' }
          ]
        },
        'credo': {
          posture: 'Debout près du trône ; génuflexion de *Et incarnatus est* à *homo factus est* avec l’évêque.',
          position: 'mitre-trone',
          actions: [
            { signal: 'Credo dit ; l’évêque s’assied.', action: 'Il présente la mitre orfrayée au premier diacre assistant ; à *Et vitam venturi saeculi*, il la reçoit du second et prend la mitre précieuse.', fiche: 'Mitre orfrayée au premier diacre assistant ; la reprendre à *Et vitam venturi saeculi* ; prendre la mitre précieuse', position: 'mitre-trone', niveau: 'rubrique' }
          ]
        },
        'offertoire': {
          posture: 'Debout ; près du trône, puis derrière l’évêque, puis derrière les diacres assistants, côté Épître.',
          position: 'mitre-autel',
          actions: [
            { signal: 'L’évêque a lu l’antienne d’offertoire et s’assied.', action: 'Il présente la mitre précieuse au premier diacre assistant.', fiche: 'Mitre précieuse au premier diacre assistant', position: 'mitre-trone', niveau: 'rubrique' },
            { signal: 'L’évêque va à l’autel.', action: 'Il le suit avec le porte-crosse ; au bas des marches, il reçoit la mitre du diacre, puis se place derrière les diacres assistants, côté Épître.', fiche: 'Le suivre ; mitre reçue du diacre au bas des marches ; côté Épître, derrière les diacres assistants', position: 'mitre-autel', niveau: 'rubrique' },
            { signal: 'L’évêque achève l’encensement de l’autel au coin de l’Épître.', action: 'Il présente la mitre au diacre, qui la met à l’évêque pour être encensé.', fiche: 'Mitre au diacre', position: 'coin-epitre-marches', niveau: 'rubrique' }
          ]
        },
        'lavabo': {
          posture: 'Debout derrière les diacres assistants, côté Épître.',
          position: 'mitre-autel',
          actions: [
            { signal: 'L’évêque s’est lavé les mains.', action: 'Il reçoit la mitre du diacre et retourne à sa place.', fiche: 'Mitre reçue du diacre ; à sa place', position: 'coin-epitre-marches', niveau: 'rubrique' }
          ]
        },
        'preface-sanctus': {
          posture: 'Debout derrière les diacres assistants, côté Épître ; à genoux après le Sanctus.',
          position: 'mitre-autel',
          actions: [
            { signal: 'Le premier cérémoniaire ôte la calotte à l’évêque, juste avant la préface.', action: 'Il reçoit la calotte et la garde.', fiche: 'Calotte reçue et gardée', position: 'mitre-autel', niveau: 'rubrique' }
          ]
        },
        'canon-avant': { posture: 'À genoux derrière les diacres assistants, côté Épître.', position: 'mitre-autel', actions: [] },
        'consecration': { posture: 'À genoux ; inclination profonde aux élévations.', position: 'mitre-autel', actions: [] },
        'canon-fin': { posture: 'À genoux jusqu’après l’élévation, puis debout.', position: 'mitre-autel', actions: [] },
        'pater-agnus': { posture: 'Debout ; à genoux à *Agnus Dei* là où c’est l’usage ; il reçoit la paix du premier cérémoniaire.', position: 'mitre-autel', actions: [
  { signal: 'Le premier cérémoniaire vient à lui avec la paix.', action: 'Il la reçoit (*Pax tecum* — *Et cum spiritu tuo*), les mains sous les coudes du cérémoniaire, et s’incline.', fiche: '**Et cum spiritu tuo**', position: 'mitre-autel', niveau: 'usage' }
] },
        'communion-pretre': { posture: 'À genoux.', position: 'mitre-autel', actions: [] },
        'communion-fideles': { posture: 'À genoux.', position: 'mitre-autel', actions: [] },
        'ablutions': {
          posture: 'Debout.',
          position: 'mitre-autel',
          actions: [
            { signal: 'L’évêque a pris l’ablution.', action: 'Il rend la calotte, qui est remise à l’évêque, puis présente la mitre précieuse au diacre, qui la lui met pour le lavement des mains.', fiche: 'Calotte rendue ; mitre précieuse au diacre', position: 'coin-epitre-marches', niveau: 'rubrique', note: 'Calotte rendue après les ablutions ; le diacre met la mitre précieuse.' },
            { signal: 'Mains lavées.', action: 'Il reçoit la mitre du diacre et retourne à sa place.', fiche: 'Mitre reçue du diacre ; à sa place', position: 'mitre-autel', niveau: 'rubrique' }
          ]
        },
        'postcommunion': { posture: 'Debout derrière les diacres assistants, côté Épître.', position: 'mitre-autel', actions: [] },
        'renvoi-benediction': {
          posture: 'Debout ; à genoux pour la bénédiction.',
          position: 'mitre-autel',
          actions: [
            { signal: 'L’évêque a dit *Placeat* et baisé l’autel.', action: 'Il présente la mitre au diacre, qui la met à l’évêque, puis s’agenouille pour la bénédiction.', fiche: 'Mitre au diacre ; à genoux', position: 'mitre-bas', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'mitre-trone',
          actions: [
            { signal: 'Bénédiction donnée.', action: 'Il reçoit la mitre du diacre, l’évêque commençant le dernier évangile découvert.', fiche: 'Mitre reçue du diacre', position: 'mitre-bas', niveau: 'rubrique', note: 'L’évêque reçoit la mitre après avoir commencé le dernier évangile.' },
            { signal: 'L’évêque a commencé le dernier évangile au milieu de l’autel.', action: 'Il présente de nouveau la mitre précieuse au diacre, qui la met à l’évêque, puis suit l’évêque au trône avec le porte-crosse ; au trône, il reçoit la mitre du diacre.', fiche: 'Mitre précieuse au diacre ; suivre l’évêque au trône ; mitre reçue du diacre', position: 'mitre-trone', niveau: 'rubrique' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout ; puis en marchant.',
          position: 'mitre-trone',
          actions: [
            { signal: 'L’évêque, dévêtu, a repris la cappa.', action: 'Il suit l’évêque dans la procession de sortie, avec le porte-crosse, comme à l’entrée, et rapporte les mitres à la sacristie.', fiche: 'Suivre l’évêque, avec le porte-crosse ; mitres à la sacristie', position: 'sacristie', niveau: 'rubrique', note: 'Les insignes suivent l’évêque ; à la sortie, même ordre qu’à l’entrée.' }
          ]
        }
      }
    },

    /* =====================================================================
       PORTE-CROSSE (phase 5b1)
       ===================================================================== */
    'porte-crosse': {
      resume: 'Le porte-crosse garde la crosse de l’évêque, qu’il tient à travers la vimpe. Il la présente lui-même à l’évêque et la reprend, avec les baisers d’usage : pour aller du trône à l’autel (aux prières et à l’offertoire), pour l’évangile, pour la bénédiction et pour le dernier évangile.',
      vetements: 'Soutane, [[surplis]] et [[vimpe]] sur les épaules.',
      objets: 'La [[crosse]].',
      placeDebut: 'Près de la crédence, avec le porte-mitre, avant l’arrivée de la procession ; puis près du trône, derrière le premier diacre assistant.',
      attention: [
        'Il présente la crosse lui-même, en baisant la crosse puis la main de l’évêque ; il la reprend en baisant la main, puis la crosse.',
        'Il la tient la volute tournée vers l’avant, de façon que l’évêque la prenne de la main gauche, la volute tournée vers le peuple.',
        'Il suit l’évêque avec le porte-mitre, derrière les diacres assistants.',
        'Il fait la génuflexion simple à l’évêque en passant devant lui. Au trône, il se tient derrière le premier diacre assistant ; à l’autel, derrière les diacres assistants, côté Épître. Tenant l’insigne, il ne se signe pas.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis, met la vimpe sur ses épaules et prend la crosse.', fiche: 'Vimpe sur les épaules ; crosse', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le clergé part recevoir l’évêque.', action: 'Il va se placer près de la crédence avec le porte-mitre.', fiche: 'Près de la crédence, avec le porte-mitre', position: 'crosse-autel', niveau: 'rubrique' }
          ]
        },
        'entree': {
          posture: 'Debout ; à genoux pendant la prière de l’évêque au prie-Dieu.',
          position: 'crosse-autel',
          actions: [
            { signal: 'L’évêque entre au chœur.', action: 'Il fait la génuflexion simple à l’évêque quand il passe, puis s’agenouille pendant sa prière au prie-Dieu ; il se relève quand l’évêque se relève.', fiche: 'Génuflexion à l’évêque ; à genoux pendant sa prière', position: 'crosse-autel', niveau: 'usage' },
            { signal: 'L’évêque va au trône.', action: 'Il va se placer près du trône, derrière le premier diacre assistant.', fiche: 'Près du trône, derrière le premier diacre assistant', position: 'crosse-trone', niveau: 'usage' }
          ]
        },
        'habillement-trone': { posture: 'Debout près du trône.', position: 'crosse-trone', actions: [] },
        'prieres-bas': {
          posture: 'Debout *in plano*, derrière les diacres assistants, la crosse en mains.',
          position: 'crosse-bas',
          actions: [
            { signal: 'L’évêque, revêtu et mitré, se lève pour aller à l’autel.', action: 'Il lui présente la crosse (baiser de la crosse, puis de la main), puis marche derrière les diacres assistants, à côté du porte-mitre.', fiche: 'Crosse présentée, avec baisers ; derrière les diacres assistants, à côté du porte-mitre', position: 'crosse-trone', niveau: 'rubrique' },
            { signal: 'Arrivé au bas des marches, l’évêque rend la crosse.', action: 'Il la reprend (baiser de la main, puis de la crosse) et la garde pendant les prières.', fiche: 'Crosse reprise, avec baisers', position: 'crosse-bas', niveau: 'rubrique' }
          ]
        },
        'introit-kyrie': {
          posture: 'Debout près du trône.',
          position: 'crosse-trone',
          actions: [
            { signal: 'L’évêque, encensé, va au trône.', action: 'Il le suit avec le porte-mitre et reprend sa place près du trône.', fiche: 'Le suivre, avec le porte-mitre ; près du trône', position: 'crosse-trone', niveau: 'usage' }
          ]
        },
        'gloria': { posture: 'Debout près du trône ; inclinations avec le clergé.', position: 'crosse-trone', actions: [] },
        'collecte': { posture: 'Debout près du trône ; inclination de tête à *Oremus*.', position: 'crosse-trone', actions: [] },
        'epitre': { posture: 'Debout près du trône.', position: 'crosse-trone', actions: [] },
        'evangile': {
          posture: 'Debout ; tourné vers le diacre pendant le chant de l’évangile.',
          position: 'crosse-trone',
          actions: [
            { signal: 'Le diacre, béni, se rend au lieu de l’évangile ; le second diacre assistant ôte la mitre à l’évêque.', action: 'Il présente la crosse à l’évêque, qui la tient des deux mains pendant l’évangile.', fiche: 'Crosse présentée', position: 'crosse-trone', niveau: 'rubrique', note: 'Le porte-crosse présente lui-même la crosse, tenue des deux mains.' },
            { signal: 'Évangile achevé ; le sous-diacre apporte le livre à l’évêque.', action: 'Il reprend la crosse.', fiche: 'Crosse reprise', position: 'crosse-trone', niveau: 'rubrique' }
          ]
        },
        'credo': { posture: 'Debout près du trône ; génuflexion de *Et incarnatus est* à *homo factus est* avec l’évêque.', position: 'crosse-trone', actions: [] },
        'offertoire': {
          posture: 'Debout ; près du trône, puis derrière l’évêque, puis derrière les diacres assistants, côté Épître.',
          position: 'crosse-autel',
          actions: [
            { signal: 'L’évêque, mains lavées, se lève pour aller à l’autel.', action: 'Il lui présente la crosse, le suit avec le porte-mitre et la reprend au bas des marches ; puis il se place derrière les diacres assistants, côté Épître.', fiche: 'Crosse présentée ; le suivre ; la reprendre au bas des marches ; côté Épître, derrière les diacres assistants', position: 'crosse-autel', niveau: 'rubrique' }
          ]
        },
        'lavabo': { posture: 'Debout derrière les diacres assistants, côté Épître.', position: 'crosse-autel', actions: [] },
        'preface-sanctus': { posture: 'Debout ; à genoux après le Sanctus.', position: 'crosse-autel', actions: [] },
        'canon-avant': { posture: 'À genoux.', position: 'crosse-autel', actions: [] },
        'consecration': { posture: 'À genoux ; inclination profonde aux élévations.', position: 'crosse-autel', actions: [] },
        'canon-fin': { posture: 'À genoux jusqu’après l’élévation, puis debout.', position: 'crosse-autel', actions: [] },
        'pater-agnus': { posture: 'Debout ; il reçoit la paix du premier cérémoniaire.', position: 'crosse-autel', actions: [
  { signal: 'Le premier cérémoniaire vient à lui avec la paix.', action: 'Il la reçoit (*Pax tecum* — *Et cum spiritu tuo*), les mains sous les coudes du cérémoniaire, et s’incline.', fiche: '**Et cum spiritu tuo**', position: 'crosse-autel', niveau: 'usage' }
] },
        'communion-pretre': { posture: 'À genoux.', position: 'crosse-autel', actions: [] },
        'communion-fideles': { posture: 'À genoux.', position: 'crosse-autel', actions: [] },
        'ablutions': { posture: 'Debout.', position: 'crosse-autel', actions: [] },
        'postcommunion': { posture: 'Debout.', position: 'crosse-autel', actions: [] },
        'renvoi-benediction': {
          posture: 'Debout ; à genoux pour la bénédiction, après avoir présenté la crosse.',
          position: 'crosse-autel',
          actions: [
            { signal: 'L’évêque, mitré, chante *Sit nomen Domini*.', action: 'Il lui présente la crosse, qu’il prend de la main gauche, puis s’agenouille *in plano* pour la bénédiction ; il la reprend après la bénédiction.', fiche: 'Crosse présentée ; à genoux *in plano* ; la reprendre après la bénédiction', position: 'crosse-bas', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'crosse-trone',
          actions: [
            { signal: 'L’évêque a commencé le dernier évangile au milieu de l’autel et reçu la mitre.', action: 'Il lui présente de nouveau la crosse et le suit au trône ; il la reprend au trône.', fiche: 'Crosse présentée ; le suivre au trône ; la reprendre', position: 'crosse-trone', niveau: 'rubrique' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout ; puis en marchant.',
          position: 'crosse-trone',
          actions: [
            { signal: 'L’évêque, dévêtu, a repris la cappa.', action: 'Il suit l’évêque dans la procession de sortie, avec le porte-mitre, comme à l’entrée, et rapporte la crosse à la sacristie.', fiche: 'Suivre l’évêque, avec le porte-mitre ; crosse à la sacristie', position: 'sacristie', niveau: 'rubrique', note: 'Les insignes suivent l’évêque ; à la sortie, même ordre qu’à l’entrée.' }
          ]
        }
      }
    },

    /* =====================================================================
       PORTE-LIVRE (phase 5b1)
       ===================================================================== */
    'porte-livre': {
      resume: 'Le porte-livre tient devant l’évêque, au trône, le livre ouvert chaque fois qu’il lit ou chante : prières de la préparation, introït, oraisons, graduel, offertoire. Il tient le livre à genoux, l’évêque étant un prélat majeur ; le porte-bougeoir se tient à sa droite. À partir de l’offertoire, l’évêque lit au missel de l’autel et le porte-livre n’a plus de fonction.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Le livre de l’évêque (missel ou canon pontifical), marqué par le premier cérémoniaire.',
      placeDebut: 'Près du trône, à la gauche de l’évêque, où il l’attend avec le porte-bougeoir.',
      attention: [
        'Il fait la génuflexion à l’évêque avec le porte-bougeoir avant de prendre le livre et après l’avoir reposé, jamais en le tenant.',
        'Devant l’évêque, prélat majeur, il tient le livre à genoux ; il tient le livre ouvert à hauteur commode, sans lire ni répondre.',
        'Hors des lectures, il se tient à la gauche du trône, le porte-bougeoir à sa droite.',
        'Il présente aussi le canon pontifical : pour les prières des ornements, pour l’intonation du Gloria, où il le reçoit du prêtre assistant, et pour celle du Credo.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis et reçoit du premier cérémoniaire le livre de l’évêque, marqué.', fiche: 'Livre de l’évêque reçu, marqué', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le clergé part recevoir l’évêque.', action: 'Il se rend au trône avec le porte-bougeoir et y attend l’évêque, à gauche du trône.', fiche: 'À gauche du trône, avec le porte-bougeoir', position: 'pres-trone-gauche', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout à la gauche du trône ; à genoux pendant la prière de l’évêque au prie-Dieu.',
          position: 'pres-trone-gauche',
          actions: [
            { signal: 'L’évêque entre au chœur.', action: 'Il fait la génuflexion simple à l’évêque quand il passe, puis s’agenouille pendant sa prière au prie-Dieu ; il se relève quand l’évêque se relève.', fiche: 'Génuflexion à l’évêque ; à genoux pendant sa prière', position: 'pres-trone-gauche', niveau: 'rubrique' }
          ]
        },
        'habillement-trone': {
          posture: 'À genoux devant l’évêque pour les prières de la préparation et des ornements.',
          position: 'devant-trone',
          actions: [
            { signal: 'L’évêque, arrivé au trône, s’assied.', action: 'Il fait la génuflexion avec le porte-bougeoir, vient devant le trône et, à genoux, tient le livre ouvert aux prières de la préparation à la messe.', fiche: 'Génuflexion ; à genoux devant l’évêque, livre ouvert à la préparation', position: 'devant-trone', niveau: 'usage' },
            { signal: 'L’évêque se lève pour le lavement des mains.', action: 'Il ferme le livre, retourne à sa place et fait la génuflexion avec le porte-bougeoir.', fiche: 'Livre fermé ; à sa place ; génuflexion', position: 'pres-trone-gauche', niveau: 'usage' },
            { signal: 'Le diacre commence à revêtir l’évêque.', action: 'Il vient devant le trône avec le porte-bougeoir et, à genoux, tient ouvert le canon pontifical aux prières des ornements ; puis il retourne à sa place.', fiche: 'À genoux devant le trône, canon ouvert aux prières des ornements ; puis à sa place', position: 'devant-trone', niveau: 'usage' }
          ]
        },
        'prieres-bas': { posture: 'À genoux à sa place pendant les prières au bas de l’autel.', position: 'pres-trone-gauche', actions: [] },
        'introit-kyrie': {
          posture: 'Debout ; à genoux devant l’évêque pendant la lecture de l’introït.',
          position: 'devant-trone',
          actions: [
            { signal: 'L’évêque, revenu au trône, se découvre pour lire l’introït.', action: 'Il fait la génuflexion avec le porte-bougeoir, prend le livre, vient devant le trône et tient le livre ouvert à l’introït, à genoux.', fiche: 'Génuflexion ; à genoux devant le trône, livre ouvert à l’introït', position: 'devant-trone', niveau: 'rubrique' },
            { signal: 'L’évêque a lu l’introït.', action: 'Il ferme le livre, retourne à sa place et fait la génuflexion avec le porte-bougeoir.', fiche: 'Livre fermé ; à sa place ; génuflexion', position: 'pres-trone-gauche', niveau: 'rubrique' }
          ]
        },
        'gloria': {
          posture: 'À genoux devant l’évêque pour l’intonation ; puis debout à sa place ; inclinations avec le clergé.',
          position: 'pres-trone-gauche',
          actions: [
            { signal: 'Le chœur achève le Kyrie.', action: 'Il reçoit du prêtre assistant le canon pontifical, vient devant le trône avec le porte-bougeoir et, à genoux, le tient ouvert pendant l’intonation du Gloria ; puis il retourne à sa place.', fiche: 'Canon reçu du prêtre assistant ; à genoux devant le trône ; puis à sa place', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'collecte': {
          posture: 'À genoux devant l’évêque, le livre ouvert.',
          position: 'devant-trone',
          actions: [
            { signal: 'Le chœur achève le Gloria (sans Gloria : le Kyrie).', action: 'Il vient devant le trône avec le porte-bougeoir et tient le livre ouvert aux oraisons pendant que l’évêque les chante ; puis il retourne à sa place.', fiche: 'Devant le trône, livre ouvert aux oraisons ; puis à sa place', position: 'devant-trone', niveau: 'rubrique', note: 'Oraisons chantées au livre tenu devant l’évêque.' }
          ]
        },
        'epitre': {
          posture: 'À genoux devant l’évêque, assis, pour le graduel.',
          position: 'devant-trone',
          actions: [
            { signal: 'Le sous-diacre, béni, s’est retiré du trône.', action: 'Il vient devant le trône avec le porte-bougeoir et, à genoux, tient le livre ouvert au graduel, à l’alléluia ou au trait ; puis il retourne à sa place.', fiche: 'À genoux devant le trône, livre ouvert au graduel ; puis à sa place', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'evangile': { posture: 'Debout à sa place, tourné vers le diacre ; trois petits signes de croix à l’annonce.', position: 'pres-trone-gauche', actions: [] },
        'credo': {
          posture: 'À genoux devant l’évêque pour l’intonation ; puis debout ; génuflexion de *Et incarnatus est* à *homo factus est* avec l’évêque.',
          position: 'pres-trone-gauche',
          actions: [
            { signal: 'L’évêque a été encensé (ou le sermon est achevé).', action: 'Il vient devant le trône avec le porte-bougeoir et, à genoux, tient le livre ouvert pendant l’intonation du Credo ; puis il retourne à sa place.', fiche: 'À genoux devant le trône, livre ouvert à l’intonation ; puis à sa place', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'offertoire': {
          posture: 'À genoux devant l’évêque pour l’offertoire ; puis à sa place.',
          position: 'devant-trone',
          actions: [
            { signal: 'Credo achevé.', action: 'Il vient devant le trône avec le porte-bougeoir et tient le livre ouvert pendant que l’évêque chante *Dominus vobiscum*, *Oremus* et lit l’antienne d’offertoire ; puis il retourne à sa place et pose le livre.', fiche: 'Devant le trône, livre ouvert à l’offertoire ; puis à sa place', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'lavabo': { posture: 'Debout à sa place.', position: 'pres-trone-gauche', actions: [] },
        'preface-sanctus': { posture: 'Debout ; à genoux après le Sanctus.', position: 'pres-trone-gauche', actions: [] },
        'canon-avant': { posture: 'À genoux.', position: 'pres-trone-gauche', actions: [] },
        'consecration': { posture: 'À genoux ; inclination profonde aux élévations.', position: 'pres-trone-gauche', actions: [] },
        'canon-fin': { posture: 'À genoux jusqu’après l’élévation, puis debout.', position: 'pres-trone-gauche', actions: [] },
        'pater-agnus': { posture: 'Debout ; il reçoit la paix du premier cérémoniaire.', position: 'pres-trone-gauche', actions: [
  { signal: 'Le premier cérémoniaire vient à lui avec la paix.', action: 'Il la reçoit (*Pax tecum* — *Et cum spiritu tuo*), les mains sous les coudes du cérémoniaire, et s’incline.', fiche: '**Et cum spiritu tuo**', position: 'pres-trone-gauche', niveau: 'usage' }
] },
        'communion-pretre': { posture: 'À genoux.', position: 'pres-trone-gauche', actions: [] },
        'communion-fideles': { posture: 'À genoux.', position: 'pres-trone-gauche', actions: [] },
        'ablutions': { posture: 'Debout.', position: 'pres-trone-gauche', actions: [] },
        'postcommunion': { posture: 'Debout.', position: 'pres-trone-gauche', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'pres-trone-gauche', actions: [] },
        'dernier-evangile': { posture: 'Debout ; génuflexion à *Et Verbum caro factum est* ; génuflexion à l’évêque quand il arrive au trône.', position: 'pres-trone-gauche', actions: [] },
        'retour-sacristie': {
          posture: 'Debout ; puis en marchant.',
          position: 'pres-trone-gauche',
          actions: [
            { signal: 'L’évêque, dévêtu, a repris la cappa.', action: 'Il rapporte le livre à la sacristie, dans la procession de sortie, à la place que fixe le cérémoniaire.', fiche: 'Livre à la sacristie, dans la procession', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       PORTE-BOUGEOIR (phase 5b1)
       ===================================================================== */
    'porte-bougeoir': {
      resume: 'Le porte-bougeoir tient le bougeoir allumé près du livre chaque fois que l’évêque lit : au trône, à la droite du porte-livre ; à l’autel, à partir de l’offertoire, près du missel. Au trône, il se tient à côté du porte-livre ; à l’autel, au livre, à la gauche du prêtre assistant.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Le [[bougeoir]], cierge allumé.',
      placeDebut: 'Près du trône, à la droite de l’évêque, où il l’attend avec le porte-livre.',
      attention: [
        'Il fait la génuflexion à l’évêque avec le porte-livre avant et après leur service ; il tient le bougeoir de la main droite, du côté du livre opposé au porte-livre.',
        'Au trône, il prend la même posture que le porte-livre, à côté de lui (usage).',
        'À l’autel, il descend avec le prêtre assistant quand celui-ci ôte le missel pour l’encensement.',
        'À l’autel, il tient le bougeoir au livre pendant tout ce que l’évêque y lit (secrètes, préface, antienne de communion, postcommunions) ; à *Qui pridie*, il pose le bougeoir sur l’autel et s’agenouille sur le degré inférieur, côté Évangile, puis revient au livre après l’élévation.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis, prépare le bougeoir et l’allume.', fiche: 'Bougeoir préparé et allumé', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le clergé part recevoir l’évêque.', action: 'Il se rend au trône avec le porte-livre et y attend l’évêque, à droite du trône.', fiche: 'À droite du trône, avec le porte-livre', position: 'pres-trone-droite', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout à la droite du trône ; à genoux pendant la prière de l’évêque au prie-Dieu.',
          position: 'pres-trone-droite',
          actions: [
            { signal: 'L’évêque entre au chœur.', action: 'Il fait la génuflexion simple à l’évêque quand il passe, puis s’agenouille pendant sa prière au prie-Dieu ; il se relève quand l’évêque se relève.', fiche: 'Génuflexion à l’évêque ; à genoux pendant sa prière', position: 'pres-trone-droite', niveau: 'rubrique' }
          ]
        },
        'habillement-trone': {
          posture: 'À genoux devant l’évêque assis, à la droite du porte-livre.',
          position: 'devant-trone-bougeoir',
          actions: [
            { signal: 'Le porte-livre présente le livre pour les prières de la préparation.', action: 'Il fait la génuflexion avec lui et tient le bougeoir près du livre, à genoux ; il retourne à sa place avec lui.', fiche: 'Génuflexion avec le porte-livre ; à genoux, bougeoir près du livre ; puis à sa place', position: 'devant-trone-bougeoir', niveau: 'usage' }
          ]
        },
        'prieres-bas': { posture: 'À genoux à sa place pendant les prières au bas de l’autel.', position: 'pres-trone-droite', actions: [] },
        'introit-kyrie': {
          posture: 'Debout ; à genoux devant l’évêque, à côté du porte-livre, pendant la lecture de l’introït.',
          position: 'devant-trone-bougeoir',
          actions: [
            { signal: 'Le porte-livre présente le livre pour l’introït.', action: 'Il fait la génuflexion avec lui et tient le bougeoir près du livre, à genoux ; il retourne à sa place avec lui.', fiche: 'Génuflexion avec le porte-livre ; à genoux, bougeoir près du livre ; puis à sa place', position: 'devant-trone-bougeoir', niveau: 'rubrique' }
          ]
        },
        'gloria': {
          posture: 'À genoux devant l’évêque pour l’intonation ; puis debout à sa place ; inclinations avec le clergé.',
          position: 'pres-trone-droite',
          actions: [
            { signal: 'Le porte-livre présente le canon pontifical pour l’intonation du Gloria.', action: 'Il l’accompagne et tient le bougeoir près du livre, à genoux ; puis il retourne à sa place avec lui.', fiche: 'Avec le porte-livre ; à genoux, bougeoir près du livre ; puis à sa place', position: 'devant-trone-bougeoir', niveau: 'usage' }
          ]
        },
        'collecte': {
          posture: 'À genoux devant l’évêque, à la droite du porte-livre.',
          position: 'devant-trone-bougeoir',
          actions: [
            { signal: 'Le porte-livre présente le livre pour les oraisons.', action: 'Il tient le bougeoir près du livre pendant le chant des oraisons, puis retourne à sa place avec le porte-livre.', fiche: 'Bougeoir près du livre ; puis à sa place', position: 'devant-trone-bougeoir', niveau: 'rubrique' }
          ]
        },
        'epitre': {
          posture: 'À genoux devant l’évêque, assis, pour le graduel.',
          position: 'devant-trone-bougeoir',
          actions: [
            { signal: 'Le porte-livre présente le livre pour le graduel.', action: 'Il tient le bougeoir près du livre, à genoux, puis retourne à sa place avec lui.', fiche: 'À genoux, bougeoir près du livre ; puis à sa place', position: 'devant-trone-bougeoir', niveau: 'rubrique' }
          ]
        },
        'evangile': { posture: 'Debout à sa place, tourné vers le diacre ; trois petits signes de croix à l’annonce.', position: 'pres-trone-droite', actions: [] },
        'credo': {
          posture: 'À genoux devant l’évêque pour l’intonation ; puis debout ; génuflexion de *Et incarnatus est* à *homo factus est* avec l’évêque.',
          position: 'pres-trone-droite',
          actions: [
            { signal: 'Le porte-livre présente le livre pour l’intonation du Credo.', action: 'Il l’accompagne et tient le bougeoir près du livre, à genoux ; puis il retourne à sa place avec lui.', fiche: 'Avec le porte-livre ; à genoux, bougeoir près du livre ; puis à sa place', position: 'devant-trone-bougeoir', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'À genoux devant l’évêque pour l’offertoire ; puis à l’autel, au livre.',
          position: 'bougeoir-autel',
          actions: [
            { signal: 'Le porte-livre présente le livre pour l’offertoire.', action: 'Il tient le bougeoir près du livre, puis retourne à sa place avec lui.', fiche: 'Bougeoir près du livre, puis à sa place', position: 'devant-trone-bougeoir', niveau: 'rubrique' },
            { signal: 'L’évêque, mains lavées, va à l’autel.', action: 'Il monte sur le marchepied et se tient au livre, à la gauche du prêtre assistant, le bougeoir allumé (ou il pose le bougeoir sur l’autel et se tient au bas, côté Évangile).', fiche: 'Sur le marchepied, au livre, à gauche du prêtre assistant', position: 'bougeoir-autel', niveau: 'rubrique' },
            { signal: 'Le prêtre assistant ôte le missel pour l’encensement de l’autel.', action: 'Il descend avec lui sur la marche, puis remonte quand le missel est remis en place.', fiche: 'Descendre avec le prêtre assistant sur la marche ; remonter avec le missel', position: 'coin-evangile-marches', niveau: 'rubrique' }
          ]
        },
        'lavabo': { posture: 'Debout au livre, le bougeoir allumé.', position: 'bougeoir-autel', actions: [] },
        'preface-sanctus': { posture: 'Debout au livre, le bougeoir près du missel.', position: 'bougeoir-autel', actions: [] },
        'canon-avant': {
          posture: 'Debout au livre ; à genoux sur le degré inférieur, côté Évangile, à partir de *Qui pridie*.',
          position: 'bougeoir-autel',
          actions: [
            { signal: 'L’évêque dit *Qui pridie*.', action: 'Il pose le bougeoir sur l’autel, descend et s’agenouille sur le degré inférieur, côté Évangile.', fiche: 'Bougeoir sur l’autel ; à genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'consecration': { posture: 'À genoux sur le degré inférieur, côté Évangile ; inclination profonde aux élévations.', position: 'marche-inf-evangile', actions: [] },
        'canon-fin': {
          posture: 'Debout au livre, le bougeoir en main.',
          position: 'bougeoir-autel',
          actions: [
            { signal: 'Élévation du calice achevée.', action: 'Il se relève, reprend le bougeoir et revient au livre avec le prêtre assistant.', fiche: 'Se relever ; bougeoir repris ; au livre', position: 'bougeoir-autel', niveau: 'rubrique' }
          ]
        },
        'pater-agnus': { posture: 'Debout ; il reçoit la paix du premier cérémoniaire.', position: 'bougeoir-autel', actions: [
  { signal: 'Le premier cérémoniaire vient à lui avec la paix.', action: 'Il la reçoit (*Pax tecum* — *Et cum spiritu tuo*), les mains sous les coudes du cérémoniaire, et s’incline.', fiche: '**Et cum spiritu tuo**', position: 'bougeoir-autel', niveau: 'usage' }
] },
        'communion-pretre': { posture: 'À genoux.', position: 'bougeoir-autel', actions: [] },
        'communion-fideles': { posture: 'À genoux.', position: 'bougeoir-autel', actions: [] },
        'ablutions': {
          posture: 'Debout.',
          position: 'bougeoir-autel',
          actions: [
            { signal: 'Le missel est porté au coin de l’Épître.', action: 'Il s’y rend et tient le bougeoir au livre pour l’antienne de communion et les postcommunions.', fiche: 'Au coin de l’Épître, bougeoir au livre', position: 'coin-epitre-marches', niveau: 'rubrique' }
          ]
        },
        'postcommunion': { posture: 'Debout près du missel.', position: 'coin-epitre-marches', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'coin-epitre-marches', actions: [] },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'pres-trone-droite',
          actions: [
            { signal: 'L’évêque se rend au trône pour achever le dernier évangile.', action: 'Il revient à sa place près du trône et fait la génuflexion à l’évêque.', fiche: 'À sa place, près du trône ; génuflexion à l’évêque', position: 'pres-trone-droite', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout ; puis en marchant.',
          position: 'pres-trone-droite',
          actions: [
            { signal: 'L’évêque, dévêtu, a repris la cappa.', action: 'Il éteint le bougeoir et le rapporte à la sacristie, dans la procession de sortie, à la place que fixe le cérémoniaire.', fiche: 'Bougeoir éteint ; à la sacristie, dans la procession', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       CAUDATAIRE (phase 5b1)
       ===================================================================== */
    'caudataire': {
      resume: 'Le caudataire porte la traîne de la cappa magna de l’évêque quand il arrive et quand il part. Quand un serviteur de l’évêque lui a ôté la cappa au trône, il la reçoit, la plie et la garde à la crédence pendant la messe ; il la rapporte à la fin. Il n’a pas d’autre fonction propre, sauf s’il porte aussi le grémial (petits effectifs).',
      vetements: 'Soutane et [[surplis]] (une tenue propre au caudataire existe en certains lieux).',
      objets: 'La traîne de la [[cappa-magna|cappa magna]], puis la cappa elle-même pendant la messe.',
      placeDebut: 'Derrière l’évêque, la traîne en mains, dès son arrivée à la porte de l’église.',
      attention: [
        'En marche, il suit l’évêque en tenant la traîne des deux mains ; quand l’évêque s’assied ou s’agenouille, il étend la traîne derrière lui.',
        'Quand il ne porte pas la traîne, il fait la génuflexion simple en passant devant l’évêque.',
        'Un serviteur de l’évêque (d’ordinaire son valet) ôte la cappa au trône et la lui remet après le dévêtement ; le caudataire la garde pliée à la crédence.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, derrière l’évêque.',
          position: 'nef',
          actions: [
            { signal: 'L’évêque a revêtu la cappa.', action: 'En soutane et surplis, il se place derrière l’évêque et prend la traîne des deux mains ; il l’accompagne à la porte de l’église.', fiche: 'Derrière l’évêque, traîne des deux mains, à la porte de l’église', position: 'nef', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout, la traîne en mains ; à genoux derrière l’évêque au prie-Dieu.',
          position: 'pres-prie-dieu',
          actions: [
            { signal: 'L’évêque s’avance vers le chœur.', action: 'Il le suit en portant la traîne.', fiche: 'Traîne portée derrière lui', position: 'nef', niveau: 'rubrique' },
            { signal: 'L’évêque s’agenouille au prie-Dieu.', action: 'Il étend la traîne derrière lui et s’agenouille à l’écart.', fiche: 'Traîne étendue ; à genoux à l’écart', position: 'pres-prie-dieu', niveau: 'usage' },
            { signal: 'L’évêque va au trône.', action: 'Il reprend la traîne, le suit au trône et l’étend quand il s’assied.', fiche: 'Traîne portée ; étendue quand il s’assied', position: 'pres-trone-est', niveau: 'usage' }
          ]
        },
        'habillement-trone': {
          posture: 'Debout à l’écart, près du trône.',
          position: 'credence',
          actions: [
            { signal: 'Le serviteur de l’évêque lui ôte la cappa.', action: 'Il la reçoit, la plie et la porte à la crédence, où il se tient pendant la messe.', fiche: 'Cappa reçue, pliée ; à la crédence', position: 'credence', niveau: 'usage', note: 'Cappa ôtée par un serviteur de l’évêque.' }
          ]
        },
        'prieres-bas': { posture: 'À genoux à sa place pendant les prières au bas de l’autel.', position: 'credence', actions: [] },
        'introit-kyrie': { posture: 'Debout ; assis si le clergé s’assied.', position: 'credence', actions: [] },
        'gloria': { posture: 'Debout ; inclinations avec le clergé.', position: 'credence', actions: [] },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
        'epitre': { posture: 'Debout à sa place.', position: 'credence', actions: [] },
        'evangile': { posture: 'Debout, tourné vers le diacre ; trois petits signes de croix à l’annonce.', position: 'credence', actions: [] },
        'credo': { posture: 'Debout ; génuflexion de *Et incarnatus est* à *homo factus est* avec l’évêque.', position: 'credence', actions: [] },
        'offertoire': { posture: 'Debout à sa place.', position: 'credence', actions: [] },
        'lavabo': { posture: 'Debout.', position: 'credence', actions: [] },
        'preface-sanctus': { posture: 'Debout ; à genoux après le Sanctus.', position: 'credence', actions: [] },
        'canon-avant': { posture: 'À genoux.', position: 'credence', actions: [] },
        'consecration': { posture: 'À genoux ; inclination profonde aux élévations.', position: 'credence', actions: [] },
        'canon-fin': { posture: 'À genoux jusqu’après l’élévation, puis debout.', position: 'credence', actions: [] },
        'pater-agnus': { posture: 'Debout ; il reçoit la paix du premier cérémoniaire.', position: 'credence', actions: [
  { signal: 'Le premier cérémoniaire vient à lui avec la paix.', action: 'Il la reçoit (*Pax tecum* — *Et cum spiritu tuo*), les mains sous les coudes du cérémoniaire, et s’incline.', fiche: '**Et cum spiritu tuo**', position: 'credence', niveau: 'usage' }
] },
        'communion-pretre': { posture: 'À genoux.', position: 'credence', actions: [] },
        'communion-fideles': { posture: 'À genoux.', position: 'credence', actions: [] },
        'ablutions': { posture: 'Debout.', position: 'credence', actions: [] },
        'postcommunion': { posture: 'Debout.', position: 'credence', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'credence', actions: [] },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'credence',
          actions: [
            { signal: 'L’évêque va au trône pour achever le dernier évangile.', action: 'Il prend la cappa à la crédence et la tient prête près du trône.', fiche: 'Cappa prête, près du trône', position: 'pres-trone-est', niveau: 'usage' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout ; puis en marchant, la traîne en mains.',
          position: 'pres-trone-est',
          actions: [
            { signal: 'L’évêque est dévêtu.', action: 'Il donne la cappa au serviteur de l’évêque, qui la lui remet ; puis il prend la traîne et suit l’évêque à l’autel du Saint-Sacrement et à la sortie.', fiche: 'Cappa remise ; traîne portée jusqu’à la sortie', position: 'nef', niveau: 'rubrique', note: 'Le serviteur de l’évêque remet la cappa.' }
          ]
        }
      }
    },

    /* =====================================================================
       PORTE-GRÉMIAL (phase 5b1 ; cumulé par le caudataire de 13 à 16 servants)
       ===================================================================== */
    'porte-gremial': {
      resume: 'Le porte-grémial garde le grémial et le présente au premier diacre assistant chaque fois que l’évêque s’assied en chasuble au trône (Kyrie, Gloria, épître, Credo, sermon) ; il le reçoit du second diacre assistant quand l’évêque se lève. Entre deux utilisations, il le garde en main près du trône, derrière les diacres assistants.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Le [[gremial|grémial]].',
      placeDebut: 'Près du trône, derrière les diacres assistants.',
      attention: [
        'Au trône, le premier diacre assistant étend le grémial et le second le retire.',
        'Il le porte plié sur les avant-bras et le présente de façon que le diacre assistant le prenne par les angles (usage).',
        'Entre deux utilisations, il garde le grémial en main près du trône, derrière les diacres assistants.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis et prend le grémial, de la couleur du jour.', fiche: 'Grémial, de la couleur du jour', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le clergé part recevoir l’évêque.', action: 'Il va se placer près du trône, derrière la place des diacres assistants.', fiche: 'Près du trône, derrière les diacres assistants', position: 'gremial-trone', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout ; à genoux pendant la prière de l’évêque au prie-Dieu.',
          position: 'gremial-trone',
          actions: [
            { signal: 'L’évêque entre au chœur.', action: 'Il fait la génuflexion simple à l’évêque quand il passe, puis s’agenouille pendant sa prière.', fiche: 'Génuflexion à l’évêque ; à genoux pendant sa prière au prie-Dieu', position: 'gremial-trone', niveau: 'usage' }
          ]
        },
        'habillement-trone': { posture: 'Debout à sa place.', position: 'gremial-trone', actions: [] },
        'prieres-bas': { posture: 'À genoux à sa place pendant les prières au bas de l’autel.', position: 'gremial-trone', actions: [] },
        'introit-kyrie': {
          posture: 'Debout à sa place.',
          position: 'gremial-trone',
          actions: [
            { signal: 'Kyrie dit ; l’évêque s’assied.', action: 'Il présente le grémial au premier diacre assistant, qui l’étend sur les genoux de l’évêque ; au dernier *Kyrie*, il le reçoit du second diacre assistant, le plie et retourne à sa place.', fiche: 'Grémial au premier diacre assistant ; le reprendre au dernier *Kyrie*', position: 'trone-diacre-1', niveau: 'rubrique', note: 'Le second diacre assistant remet le grémial à un servant, de qui le premier le reprend.' }
          ]
        },
        'gloria': {
          posture: 'Debout à sa place ; inclinations avec le clergé.',
          position: 'gremial-trone',
          actions: [
            { signal: 'Gloria dit ; l’évêque s’assied.', action: 'Il présente le grémial au premier diacre assistant ; à *Cum Sancto Spiritu*, il le reçoit du second.', fiche: 'Grémial au premier diacre assistant ; le reprendre à *Cum Sancto Spiritu*', position: 'trone-diacre-1', niveau: 'rubrique' }
          ]
        },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'gremial-trone', actions: [] },
        'epitre': {
          posture: 'Debout à sa place.',
          position: 'gremial-trone',
          actions: [
            { signal: 'L’évêque s’assied pour l’épître.', action: 'Il présente le grémial au premier diacre assistant.', fiche: 'Grémial au premier diacre assistant', position: 'trone-diacre-1', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: 'Debout, tourné vers le diacre pendant l’évangile.',
          position: 'gremial-trone',
          actions: [
            { signal: 'Le diacre, béni, se rend au lieu de l’évangile.', action: 'Il reçoit le grémial du second diacre assistant ; s’il y a un sermon, il le présente de nouveau quand l’évêque s’assied.', fiche: 'Grémial reçu du second diacre assistant ; le présenter de nouveau s’il y a sermon', position: 'trone-diacre-2', niveau: 'rubrique' }
          ]
        },
        'credo': {
          posture: 'Debout ; génuflexion de *Et incarnatus est* à *homo factus est* avec l’évêque.',
          position: 'gremial-trone',
          actions: [
            { signal: 'Credo dit ; l’évêque s’assied.', action: 'Il présente le grémial au premier diacre assistant ; à *Et vitam venturi saeculi*, il le reçoit du second, le plie et le dépose à la crédence (usage).', fiche: 'Grémial au premier diacre assistant ; le reprendre à *Et vitam venturi saeculi* ; à la crédence (usage)', position: 'trone-diacre-1', niveau: 'rubrique' }
          ]
        },
        'offertoire': { posture: 'Debout à sa place.', position: 'gremial-trone', actions: [] },
        'lavabo': { posture: 'Debout.', position: 'gremial-trone', actions: [] },
        'preface-sanctus': { posture: 'Debout ; à genoux après le Sanctus.', position: 'gremial-trone', actions: [] },
        'canon-avant': { posture: 'À genoux.', position: 'gremial-trone', actions: [] },
        'consecration': { posture: 'À genoux ; inclination profonde aux élévations.', position: 'gremial-trone', actions: [] },
        'canon-fin': { posture: 'À genoux jusqu’après l’élévation, puis debout.', position: 'gremial-trone', actions: [] },
        'pater-agnus': { posture: 'Debout près du trône.', position: 'gremial-trone', actions: [
  { si: { rolePresent: 'porte-gremial' }, signal: 'Le premier cérémoniaire, qui vient de donner la paix au caudataire, vient à lui.', action: 'Il la reçoit (*Pax tecum* — *Et cum spiritu tuo*), les mains sous les coudes du cérémoniaire, et s’incline.', fiche: '**Et cum spiritu tuo**', position: 'gremial-trone', niveau: 'usage' }
] },
        'communion-pretre': { posture: 'À genoux.', position: 'gremial-trone', actions: [] },
        'communion-fideles': { posture: 'À genoux.', position: 'gremial-trone', actions: [] },
        'ablutions': { posture: 'Debout.', position: 'gremial-trone', actions: [] },
        'postcommunion': { posture: 'Debout.', position: 'gremial-trone', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'gremial-trone', actions: [] },
        'dernier-evangile': { posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'gremial-trone', actions: [] },
        'retour-sacristie': {
          posture: 'Debout ; puis en marchant.',
          position: 'gremial-trone',
          actions: [
            { signal: 'L’évêque, dévêtu, se met en marche.', action: 'Il rentre à la sacristie dans la procession de sortie, à la place que fixe le cérémoniaire.', fiche: 'Dans la procession de sortie, à la place fixée', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       SERVANT DU LAVABO (phase 5b1 ; cumulé par le premier acolyte de 13 à
       14 servants : V21)
       ===================================================================== */
    'lavabo': {
      resume: 'Le servant du lavabo tient l’aiguière et le bassin aux quatre lavements des mains de l’évêque : au trône avant l’habillement, au trône après la lecture de l’offertoire, au Lavabo et après l’ablution, au coin de l’Épître. À genoux, il verse l’eau sur les mains de l’évêque au-dessus du bassin ; le prêtre assistant présente la serviette.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'L’aiguière et le bassin, sur lequel il apporte la serviette que présente le prêtre assistant.',
      placeDebut: 'Crédence, où sont préparés l’aiguière, le bassin et la serviette.',
      attention: [
        'Quatre lavements, et aucun après la messe.',
        'Il s’agenouille pour verser l’eau : au trône, devant l’évêque ; à l’autel, au bord du marchepied, au coin de l’Épître.',
        'Le prêtre assistant présente la serviette ; au premier lavement, au trône, il étend aussi une serviette sur les genoux de l’évêque, puis va prendre la chape.',
        { si: { roleAbsent: 'lavabo' }, texte: 'Le premier acolyte tient l’aiguière et le bassin, et le second apporte la serviette.' },
        'Il fait la génuflexion à l’évêque avant et après son service.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis et vérifie à la crédence l’aiguière remplie d’eau, le bassin et la serviette.', fiche: 'Aiguière remplie, bassin, serviette', position: 'credence', niveau: 'usage' }
          ]
        },
        'entree': { posture: 'Debout près de la crédence ; à genoux pendant la prière de l’évêque au prie-Dieu.', position: 'credence', actions: [] },
        'habillement-trone': {
          posture: 'À genoux devant l’évêque pour le lavement des mains.',
          position: 'devant-trone',
          actions: [
            { signal: 'Bas et sandales mis, l’évêque se lève pour qu’on lui ôte la cappa.', action: 'Il apporte l’aiguière et le bassin devant le trône, fait la génuflexion à l’évêque et, quand il s’est assis, s’agenouille et verse l’eau sur ses mains au-dessus du bassin ; puis il se relève, fait la génuflexion et rapporte l’aiguière et le bassin à la crédence.', fiche: 'Aiguière et bassin au trône ; génuflexion ; l’évêque assis, à genoux : eau versée ; génuflexion ; à la crédence', position: 'devant-trone', niveau: 'rubrique', note: 'Premier lavement. Le prêtre assistant étend une serviette sur les genoux de l’évêque et présente la seconde.' }
          ]
        },
        'prieres-bas': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
        'introit-kyrie': { posture: 'Debout près de la crédence ; assis si les servants s’assoient.', position: 'credence', actions: [] },
        'gloria': { posture: 'Debout ; inclinations avec le clergé.', position: 'credence', actions: [] },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
        'epitre': { posture: 'Assis ou debout près de la crédence, comme les autres servants.', position: 'credence', actions: [] },
        'evangile': { posture: 'Debout, tourné vers le diacre ; trois petits signes de croix à l’annonce.', position: 'credence', actions: [] },
        'credo': { posture: 'Debout ; génuflexion de *Et incarnatus est* à *homo factus est*.', position: 'credence', actions: [] },
        'offertoire': {
          posture: 'À genoux devant l’évêque pour le lavement des mains.',
          position: 'devant-trone',
          actions: [
            { signal: 'L’évêque a lu l’antienne d’offertoire ; on lui ôte l’anneau et les gants.', action: 'Il apporte l’aiguière et le bassin devant le trône, fait la génuflexion, s’agenouille et verse l’eau sur les mains de l’évêque ; puis il fait la génuflexion et retourne à la crédence.', fiche: 'Aiguière et bassin au trône ; génuflexion ; à genoux : eau versée ; génuflexion ; à la crédence', position: 'devant-trone', niveau: 'rubrique' }
          ]
        },
        'lavabo': {
          posture: 'À genoux au coin de l’Épître pour le lavement des mains.',
          position: 'coin-epitre-marches',
          actions: [
            { signal: 'Le diacre a encensé l’évêque, qui se tient au coin de l’Épître, mitre en tête.', action: 'Il monte au coin de l’Épître avec l’aiguière et le bassin, s’agenouille au bord du marchepied et verse l’eau sur les mains de l’évêque pendant le *Lavabo* ; puis il retourne à la crédence.', fiche: 'Aiguière et bassin au coin de l’Épître ; à genoux au bord du marchepied : eau versée ; à la crédence', position: 'coin-epitre-marches', niveau: 'rubrique', note: 'Troisième lavement.' }
          ]
        },
        'preface-sanctus': { posture: 'Debout près de la crédence ; à genoux après le Sanctus.', position: 'credence', actions: [] },
        'canon-avant': { posture: 'À genoux.', position: 'credence', actions: [] },
        'consecration': { posture: 'À genoux ; inclination profonde aux élévations.', position: 'credence', actions: [] },
        'canon-fin': { posture: 'À genoux jusqu’après l’élévation, puis debout.', position: 'credence', actions: [] },
        'pater-agnus': { posture: 'Debout ; il reçoit la paix du premier cérémoniaire.', position: 'credence', actions: [
  { signal: 'Le premier cérémoniaire vient à lui avec la paix.', action: 'Il la reçoit (*Pax tecum* — *Et cum spiritu tuo*), les mains sous les coudes du cérémoniaire, et s’incline.', fiche: '**Et cum spiritu tuo**', position: 'credence', niveau: 'usage' }
] },
        'communion-pretre': { posture: 'À genoux.', position: 'credence', actions: [] },
        'communion-fideles': { posture: 'À genoux.', position: 'credence', actions: [] },
        'ablutions': {
          posture: 'À genoux au coin de l’Épître pour le lavement des mains.',
          position: 'coin-epitre-marches',
          actions: [
            { signal: 'L’évêque a pris l’ablution et reçu la mitre.', action: 'Il monte au coin de l’Épître avec l’aiguière et le bassin, s’agenouille au bord du marchepied et verse l’eau sur les mains de l’évêque ; puis il rapporte l’aiguière et le bassin à la crédence.', fiche: 'Au coin de l’Épître, à genoux au bord du marchepied : eau versée ; aiguière et bassin à la crédence', position: 'coin-epitre-marches', niveau: 'rubrique', note: 'Quatrième lavement.' }
          ]
        },
        'postcommunion': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'credence', actions: [] },
        'dernier-evangile': { posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'credence', actions: [] },
        'retour-sacristie': {
          posture: 'Debout ; puis en marchant.',
          position: 'credence',
          actions: [
            { signal: 'L’évêque, dévêtu, se met en marche.', action: 'Il rentre à la sacristie dans la procession de sortie, à la place que fixe le cérémoniaire ; aucun lavement des mains après la messe.', fiche: 'Dans la procession de sortie ; plus de lavement des mains', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    }
  }
};

/* -------------------------------------------------------------------------
   DIACRES ASSISTANTS (messe pontificale). Les deux fiches sont produites
   par la fonction ci-dessous, à partir d'un tableau commun : « n » vaut 1
   (premier diacre assistant, à la droite de l'évêque) ou 2 (second, à sa
   gauche). Pour corriger une action, modifier le tableau DEROULE ; les
   actions propres à l'un des deux portent « seul: 1 » ou « seul: 2 »
   (champ retiré avant affichage).
   ------------------------------------------------------------------------- */
(function () {
  var T = DONNEES_TYPES.pontificale;
  var COTE = { 1: 'à la droite de l’évêque', 2: 'à la gauche de l’évêque' };
  var POS_TRONE = { 1: 'trone-diacre-1', 2: 'trone-diacre-2' };
  var POS_BAS = { 1: 'arriere-eveque-droite', 2: 'arriere-eveque-gauche' };
  var POS_PIED = { 1: 'bas-cote-epitre', 2: 'bas-cote-evangile' };
  var COTE_AUTEL = { 1: 'du côté de l’Épître', 2: 'du côté de l’Évangile' };

  // Gabarit : {T} = position au trône, {B} = position au bas de l'autel,
  // {COTE} = « à la droite / à la gauche de l'évêque ».
  // {DG}, {dg} = « à sa droite / à sa gauche », {COTE_FICHE} = « côté
  // Épître / côté Évangile » : pour la fiche à imprimer.
  // {P} = place au pied des degrés de l'offertoire à la fin, {SIDE} = côté
  // de l'autel où il s'y tient (un de chaque côté, selon Stehle).
  var DEROULE = {
    'sacristie-avant': {
      posture: 'Debout.', position: 'sacristie',
      actions: [
        { signal: 'Avant l’arrivée de l’évêque.', action: 'En habit de chœur, sans dalmatique, il se rend à la porte de l’église avec le clergé.', fiche: 'En habit de chœur, sans dalmatique, à la porte de l’église', position: 'nef', niveau: 'rubrique', note: 'Il prend l’amict et la dalmatique juste avant le premier lavement des mains de l’évêque.' }
      ]
    },
    'entree': {
      posture: 'Debout ; à genoux derrière l’évêque pendant sa prière au prie-Dieu.', position: 'pres-prie-dieu',
      actions: [
        { signal: 'L’évêque, ayant reçu l’eau bénite, s’avance vers le chœur.', action: 'Il marche {COTE}.', fiche: '{DG}', position: 'nef', niveau: 'rubrique', note: 'L’évêque entre les diacres assistants.' },
        { seul: 1, signal: 'L’évêque arrive au prie-Dieu et ôte sa barrette.', action: 'Il la reçoit et la remet au cérémoniaire (ou la garde).', fiche: 'Barrette reçue', position: 'pres-prie-dieu', niveau: 'usage' },
        { signal: 'L’évêque s’agenouille au prie-Dieu.', action: 'Il s’agenouille derrière lui.', fiche: 'À genoux derrière lui', position: 'pres-prie-dieu', niveau: 'usage' },
        { signal: 'L’évêque va au trône.', action: 'Il l’accompagne et se tient à sa place, {COTE}.', fiche: 'L’accompagner ; {dg}', position: '{T}', niveau: 'usage' }
      ]
    },
    'habillement-trone': {
      posture: 'Debout {COTE} ; il quitte le trône pour prendre la dalmatique et revient avant le premier lavement des mains.', position: '{T}',
      actions: [
        { seul: 1, signal: 'Bas et sandales mis, l’évêque se lève ; son serviteur lui ôte la cappa.', action: 'Il lui ôte la croix pectorale, si elle est portée sur la cappa, puis l’anneau.', fiche: 'Croix pectorale et anneau ôtés', position: '{T}', niveau: 'rubrique' },
        { signal: 'La cappa ôtée, avant le lavement des mains.', action: 'Il va prendre l’amict et la dalmatique, d’ordinaire à la sacristie, et revient à sa place au trône avant que le lavement commence.', fiche: 'Amict et dalmatique, à la sacristie ; retour avant le lavement', position: 'sacristie', niveau: 'rubrique', note: 'À la sacristie ou aux stalles.' }
      ]
    },
    'prieres-bas': {
      posture: 'Debout *in plano*, derrière l’évêque ; incliné pendant le Confiteor ; puis au pied des degrés, {SIDE}.', position: '{B}',
      actions: [
        { signal: 'L’évêque descend du trône.', action: 'Il marche derrière l’évêque, devant le porte-mitre et le porte-crosse, et se tient *in plano* derrière lui, {COTE}, pendant les prières.', fiche: 'Derrière l’évêque, puis *in plano*, {dg}', position: '{B}', niveau: 'rubrique' },
        { signal: 'L’évêque monte à l’autel.', action: 'Il reste *in plano*, au pied des degrés, {SIDE} (ou sur le second degré, là où c’est la coutume), pendant l’encensement de l’autel.', fiche: '*In plano*, {COTE_FICHE}, au pied des degrés', position: '{P}', niveau: 'rubrique' }
      ]
    },
    'introit-kyrie': {
      posture: 'Debout {COTE} ; assis et couvert quand l’évêque s’assied.', position: '{T}',
      actions: [
        { signal: 'L’évêque, encensé, va au trône.', action: 'Il l’accompagne, {COTE}, et reprend sa place.', fiche: 'L’accompagner, {dg} ; à sa place', position: '{T}', niveau: 'usage' },
        { seul: 2, signal: 'L’évêque arrive au trône.', action: 'Il lui ôte la mitre précieuse et la remet au porte-mitre.', fiche: 'Mitre précieuse ôtée, au porte-mitre', position: '{T}', niveau: 'rubrique', note: 'Au trône, le premier diacre assistant met la mitre et le grémial, le second les ôte.' },
        { signal: 'L’évêque a lu l’introït.', action: 'Il dit le Kyrie avec lui, en alternant.', fiche: '**Kyrie** avec lui, en alternance', position: '{T}', texte: 'Kyrie, eleison…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'usage' },
        { seul: 1, signal: 'Kyrie dit ; l’évêque s’assied.', action: 'Il lui met la mitre orfrayée, que présente le porte-mitre, et étend le grémial, qu’il reçoit du porte-grémial, sur ses genoux.', fiche: 'Mitre orfrayée ; grémial sur ses genoux', position: '{T}', niveau: 'rubrique' },
        { seul: 2, signal: 'Le chœur chante le dernier *Kyrie*.', action: 'Il retire le grémial, qu’il remet au porte-grémial, et ôte la mitre à l’évêque, qui se lève.', fiche: 'Grémial retiré ; mitre ôtée ; l’évêque se lève', position: '{T}', niveau: 'rubrique' }
      ]
    },
    'gloria': {
      posture: 'Debout pendant la récitation ; assis et couvert pendant le chant ; découvert aux inclinations.', position: '{T}',
      actions: [
        { signal: 'L’évêque a entonné le Gloria.', action: 'Il le continue avec lui à voix basse, en inclinant la tête aux mots prévus.', fiche: 'Suite à voix basse, avec lui', position: '{T}', texte: 'Et in terra pax hominibus…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'usage' },
        { seul: 1, signal: 'Gloria dit ; l’évêque s’assied.', action: 'Il lui met la mitre orfrayée, que présente le porte-mitre, et étend le grémial, qu’il reçoit du porte-grémial.', fiche: 'Mitre orfrayée ; grémial', position: '{T}', niveau: 'rubrique' },
        { seul: 2, signal: 'Le chœur chante *Cum Sancto Spiritu*.', action: 'Il retire le grémial, qu’il remet au porte-grémial, et ôte la mitre à l’évêque.', fiche: 'Grémial retiré ; mitre ôtée', position: '{T}', niveau: 'rubrique' }
      ]
    },
    'collecte': { posture: 'Debout, découvert, {COTE} ; inclination de tête à *Oremus*.', position: '{T}', actions: [] },
    'epitre': {
      posture: 'Assis et couvert pendant l’épître ; debout quand le sous-diacre vient au trône.', position: '{T}',
      actions: [
        { seul: 1, signal: 'L’évêque s’assied pour l’épître.', action: 'Il lui met la mitre orfrayée et étend le grémial, qu’il reçoit du porte-grémial.', fiche: 'Mitre orfrayée, puis grémial', position: '{T}', niveau: 'rubrique' }
      ]
    },
    'evangile': {
      posture: 'Debout ; tourné vers le diacre pendant le chant de l’évangile.', position: '{T}',
      actions: [
        { seul: 2, signal: 'Le diacre, béni, se rend au lieu de l’évangile.', action: 'Il retire le grémial, qu’il remet au porte-grémial, et ôte la mitre à l’évêque ; le porte-crosse lui présente lui-même la crosse.', fiche: 'Grémial retiré, mitre ôtée ; la crosse vient du porte-crosse', position: '{T}', niveau: 'rubrique' },
        { signal: 'Le diacre annonce *Sequentia sancti Evangelii*.', action: 'Tourné vers lui, il fait les trois petits signes de croix et incline la tête au saint Nom.', fiche: 'Trois petits signes de croix', position: '{T}', niveau: 'rubrique' }
      ]
    },
    'credo': {
      posture: 'Debout pendant la récitation ; génuflexion de *Et incarnatus est* à *homo factus est* ; assis et couvert pendant le chant.', position: '{T}',
      actions: [
        { signal: 'L’évêque a entonné le Credo.', action: 'Il le continue avec lui et fait la génuflexion de *Et incarnatus est* à *homo factus est*.', fiche: 'Suite avec lui ; génuflexion à **Et incarnatus est**', position: '{T}', texte: 'Patrem omnipotentem…', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'usage' },
        { seul: 1, signal: 'Credo dit ; l’évêque s’assied.', action: 'Il lui met la mitre orfrayée et étend le grémial, qu’il reçoit du porte-grémial.', fiche: 'Mitre orfrayée, puis grémial', position: '{T}', niveau: 'rubrique' },
        { seul: 2, signal: 'Le chœur chante *Et vitam venturi saeculi*.', action: 'Il retire le grémial, qu’il remet au porte-grémial, et ôte la mitre à l’évêque.', fiche: 'Grémial retiré ; mitre ôtée', position: '{T}', niveau: 'rubrique' }
      ]
    },
    'offertoire': {
      posture: 'Debout au trône ; puis debout *in plano*, au pied des degrés, {SIDE}.', position: '{P}',
      actions: [
        { seul: 1, signal: 'L’évêque a lu l’antienne d’offertoire et s’assied.', action: 'Il lui met la mitre précieuse, que présente le porte-mitre.', fiche: 'Mitre précieuse', position: '{T}', niveau: 'rubrique' },
        { signal: 'L’évêque, mitré, va se laver les mains.', action: 'Avec l’autre diacre assistant, il lui ôte l’anneau et les gants ; le prêtre assistant lui remettra l’anneau après le lavement des mains.', fiche: 'Anneau et gants ôtés, avec l’autre diacre assistant', position: '{T}', niveau: 'rubrique' },
        { signal: 'L’évêque va à l’autel en bénissant le chœur.', action: 'Il marche {COTE}, le prêtre assistant et le diacre étant à ses côtés ; au bas des marches, il fait la révérence avec lui et se place *in plano*, au pied des degrés, {SIDE} (ou sur le second degré, là où c’est la coutume).', fiche: '{DG} ; révérence ; *in plano*, {COTE_FICHE}', position: '{P}', niveau: 'rubrique' },
        { signal: 'Le diacre, ayant encensé l’évêque et le prêtre assistant, vient à lui.', action: 'Il reçoit deux coups doubles, en s’inclinant avant et après.', fiche: 'Encensé : deux coups doubles ; inclination de tête avant et après', position: '{P}', niveau: 'rubrique' }
      ]
    },
    'lavabo': { posture: 'Debout à sa place, au pied des degrés.', position: '{P}', actions: [] },
    'preface-sanctus': { posture: 'Debout à sa place ; incliné au Sanctus.', position: '{P}', actions: [] },
    'canon-avant': { posture: 'Debout à sa place.', position: '{P}', actions: [] },
    'consecration': { posture: 'À genoux sur le degré, à sa place, pour l’élévation ; inclination profonde aux élévations.', position: '{P}', actions: [] },
    'canon-fin': { posture: 'Debout à sa place jusqu’à la paix.', position: '{P}', actions: [] },
    'pater-agnus': {
      posture: 'Debout à sa place ; incliné pendant l’Agnus Dei.', position: '{P}',
      actions: [
        { signal: 'L’évêque a donné la paix au prêtre assistant.', action: 'Il monte à {COTE2} et reçoit la paix de l’évêque (*Pax tecum* — *Et cum spiritu tuo*), puis redescend à sa place.', fiche: 'Monter {dg} ; paix reçue : **Et cum spiritu tuo** ; à sa place', position: '{P}', texte: 'Et cum spiritu tuo.', voix: 'basse', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Après le prêtre assistant, avant le diacre et le sous-diacre.' }
      ]
    },
    'communion-pretre': { posture: 'À genoux à sa place, profondément incliné pendant la communion de l’évêque.', position: '{P}', actions: [] },
    'communion-fideles': { posture: 'À genoux à sa place.', position: '{P}', actions: [] },
    'ablutions': {
      posture: 'Debout à sa place.', position: '{P}',
      actions: [
      ]
    },
    'postcommunion': { posture: 'Debout à sa place.', position: '{P}', actions: [] },
    'renvoi-benediction': {
      posture: 'À genoux à sa place pour la bénédiction.', position: '{P}',
      actions: [
        { signal: 'L’évêque bénit le peuple.', action: 'Il se signe.', fiche: 'Signe de croix', position: '{P}', niveau: 'rubrique' }
      ]
    },
    'dernier-evangile': {
      posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: '{T}',
      actions: [
        { signal: 'L’évêque commence le dernier évangile.', action: 'Il l’accompagne au trône, {COTE}.', fiche: 'Accompagner l’évêque au trône, {dg}', position: '{T}', niveau: 'usage' }
      ]
    },
    'retour-sacristie': {
      posture: 'Debout {COTE} ; puis il se retire.', position: '{T}',
      actions: [
        { signal: 'L’évêque, arrivé au trône, va être dévêtu.', action: 'Avec le prêtre assistant, il salue l’évêque et la croix, puis va quitter l’amict et la dalmatique, d’ordinaire à la sacristie.', fiche: 'Salut de l’évêque et de la croix ; amict et dalmatique, à la sacristie', position: 'sacristie', niveau: 'rubrique' }
      ]
    }
  };

  function remplir(texte, n) {
    return texte
      .replace(/\{COTE2\}/g, n === 1 ? 'la droite de l’évêque' : 'la gauche de l’évêque')
      .replace(/\{COTE\}/g, COTE[n])
      .replace(/\{DG\}/g, n === 1 ? 'À sa droite' : 'À sa gauche')
      .replace(/\{dg\}/g, n === 1 ? 'à sa droite' : 'à sa gauche')
      .replace(/\{COTE_FICHE\}/g, n === 1 ? 'côté Épître' : 'côté Évangile')
      .replace(/\{T\}/g, POS_TRONE[n])
      .replace(/\{B\}/g, POS_BAS[n])
      .replace(/\{P\}/g, POS_PIED[n])
      .replace(/\{SIDE\}/g, COTE_AUTEL[n]);
  }

  [1, 2].forEach(function (n) {
    var deroule = {};
    Object.keys(DEROULE).forEach(function (p) {
      var d = DEROULE[p];
      deroule[p] = {
        posture: remplir(d.posture, n),
        position: remplir(d.position, n),
        actions: d.actions
          .filter(function (a) { return !a.seul || a.seul === n; })
          .map(function (a) {
            var c = {};
            Object.keys(a).forEach(function (k) {
              if (k !== 'seul') c[k] = typeof a[k] === 'string' ? remplir(a[k], n) : a[k];
            });
            return c;
          })
      };
    });
    T.roles['diacre-assistant-' + n] = {
      resume: n === 1
        ? 'Le premier diacre assistant se tient au trône à la droite de l’évêque célébrant. Venu en habit de chœur, il ôte à l’évêque la croix pectorale et l’anneau, puis va prendre la dalmatique avant le premier lavement des mains. Au trône, il met la mitre à l’évêque et étend le grémial ; avec le second, il lui ôte l’anneau et les gants à l’offertoire. Il l’accompagne dans ses déplacements, se tient au pied des degrés, du côté de l’Épître, de l’offertoire à la fin, et reçoit la paix après le prêtre assistant.'
        : 'Le second diacre assistant se tient au trône à la gauche de l’évêque célébrant. Venu en habit de chœur, il va prendre la dalmatique avant le premier lavement des mains. Au trône, il ôte la mitre à l’évêque et retire le grémial ; avec le premier, il lui ôte l’anneau et les gants à l’offertoire. Il l’accompagne dans ses déplacements, se tient au pied des degrés, du côté de l’Évangile, de l’offertoire à la fin, et reçoit la paix après le premier diacre assistant.',
      vetements: 'Habit de chœur ([[rochet]] ou [[surplis]]), [[amict]] et [[dalmatique]] ; [[barrette]].',
      objets: n === 1 ? 'La [[mitre]] et le [[gremial|grémial]], qu’il met à l’évêque au trône (le porte-mitre présente la mitre).' : 'La [[mitre]] et le [[gremial|grémial]], qu’il ôte à l’évêque au trône.',
      placeDebut: 'Porte de l’église, en habit de chœur, pour recevoir l’évêque ; puis au trône, ' + COTE[n] + '.',
      attention: [
        'Au trône, le premier diacre assistant met la mitre et étend le grémial, le second les ôte ; tous deux ôtent l’anneau et les gants à l’offertoire ; la cappa est ôtée par un serviteur de l’évêque. À l’autel, c’est le diacre de la messe qui met et ôte la mitre ; le porte-crosse présente lui-même la crosse.',
        'Ils marchent aux côtés de l’évêque quand il se déplace, le premier à sa droite, le second à sa gauche.',
        'Ils s’assoient et se couvrent quand l’évêque est assis et couvert, se lèvent et se découvrent avec lui.',
        'De l’offertoire à la fin, ils se tiennent debout *in plano* au pied des degrés, un de chaque côté (ou sur le second degré, là où c’est la coutume), et s’agenouillent sur le degré pour l’élévation.'
      ],
      deroule: deroule
    };
  });
})();

/* -------------------------------------------------------------------------
   PHASE 5b2 — AUTRES SERVANTS DE LA MESSE PONTIFICALE AU TRÔNE
   Premier cérémoniaire (au trône, puis à l'autel), second cérémoniaire
   (auprès des ministres), thuriféraire, naviculaire, acolytes et
   porte-flambeaux (fonction : 4, 6 ou 8 selon le nombre de servants).
   Source suivie : Fortescue, O'Connell et Reid ; Cérémonial des évêques ;
   pour les points sans texte, le même usage qu'à la messe solennelle en
   présence de l'évêque (phase 4), signalé en note.
   ------------------------------------------------------------------------- */
(function () {
  var roles = DONNEES_TYPES.pontificale.roles;

  /* ---------------- PREMIER CÉRÉMONIAIRE ---------------- */
  roles['ceremoniaire'] = {
    resume: 'Le premier cérémoniaire dirige la cérémonie et se tient auprès de l’évêque : à la porte de l’église, au trône jusqu’à l’offertoire, puis à l’autel. Il donne les signaux aux assistants et aux porteurs d’insignes, fait présenter le livre et le bougeoir, ôte la calotte à l’évêque avant la préface et veille à l’ordre des processions.',
    vetements: 'Soutane et [[surplis]]. À la messe pontificale, les deux cérémoniaires sont dans les ordres sacrés.',
    objets: 'Aucun objet propre ; il remet l’aspersoir au prêtre assistant à la porte.',
    placeDebut: 'Sacristie ; puis à la porte de l’église avec le clergé qui reçoit l’évêque ; au trône, à la gauche de l’évêque.',
    attention: [
      'Il fait la génuflexion simple à l’évêque chaque fois qu’il passe devant lui.',
      'Il règle les mouvements de la mitre, de la crosse et du grémial : chaque fois que l’évêque s’assied ou se lève, il avertit les diacres assistants et les porteurs d’insignes d’un signe discret.',
      'Il marque à l’avance le canon pontifical et le missel de l’évêque, et vérifie que les ornements de l’évêque sont posés sur l’autel dans l’ordre où on les met.',
      { si: { rolePresent: 'ceremoniaire-2' }, texte: 'Le second cérémoniaire dirige les ministres à l’autel.' },
      { si: { roleAbsent: 'ceremoniaire-2' }, texte: 'Il dirige aussi les ministres à l’autel, à la place du second cérémoniaire (voir « Fonctions cumulées »).' },
      'Après la messe, il veille à ce que le serviteur de l’évêque rende la cappa et à ce que la procession de sortie se forme dans l’ordre de l’entrée, la croix en tête.'
    ],
    deroule: {
      'sacristie-avant': { posture: 'Debout.', position: 'sacristie', actions: [
        { signal: 'Avant la messe.', action: 'Il revêt la soutane et le surplis. Il fait préparer : le trône et le tabouret du prêtre assistant ; le prie-Dieu devant l’autel ; sur l’autel, au milieu, les ornements de l’évêque (chasuble, dalmatique, tunicelle, étole, croix pectorale, cordon, aube, amict, du dessus vers le dessous) ; les deux mitres et les gants ; à la crédence, l’aiguière, le bassin et les serviettes ; à la porte, le bénitier et l’aspersoir.', fiche: 'Trône, tabouret, prie-Dieu ; ornements sur l’autel, mitres, gants ; crédence : aiguière, bassin, serviettes ; bénitier à la porte', position: 'sacristie', niveau: 'rubrique' },
        { signal: 'Préparatifs faits.', action: 'Il marque le canon pontifical (prières de la préparation et des ornements, Gloria, Credo) et le missel de l’évêque (introït, oraisons, épître, graduel, évangile, offertoire, secrètes, préface, communion, postcommunions), et les remet au porte-livre.', fiche: 'Canon et missel de l’évêque marqués, au porte-livre', position: 'sacristie', niveau: 'usage' }
      ] },
      'entree': { posture: 'Debout ; à genoux pendant la prière de l’évêque au prie-Dieu.', position: 'nef', actions: [
        { signal: 'Le clergé part recevoir l’évêque.', action: 'Il précède le clergé à la porte de l’église et s’y tient près du bénitier.', fiche: 'Précéder le clergé à la porte de l’église ; près du bénitier', position: 'nef', niveau: 'usage' },
        { signal: 'L’évêque arrive à la porte.', action: 'Il remet l’aspersoir au prêtre assistant, qui le présente à l’évêque, puis s’agenouille pendant que l’évêque asperge le clergé et les fidèles ; il reprend l’aspersoir du prêtre assistant.', fiche: 'Aspersoir au prêtre assistant ; à genoux pendant l’aspersion ; aspersoir repris', position: 'nef', niveau: 'rubrique' },
        { signal: 'L’évêque s’avance vers le chœur.', action: 'Il marche devant l’évêque, derrière le diacre et le prêtre assistant ; arrivé au chœur, il s’agenouille un peu en arrière du prie-Dieu pendant la prière de l’évêque.', fiche: 'Devant l’évêque ; à genoux derrière le prie-Dieu', position: 'pres-prie-dieu', niveau: 'usage' },
        { signal: 'L’évêque se relève et va au trône.', action: 'Il se rend au trône avec lui et se tient à sa place, du côté de la nef.', fiche: 'Au trône, à sa place, du côté de la nef', position: 'ceremoniaire-trone', niveau: 'usage' }
      ] },
      'habillement-trone': { posture: 'Debout près du trône.', position: 'ceremoniaire-trone', actions: [
        { signal: 'L’évêque s’est assis au trône.', action: 'Il fait venir le porte-livre et le porte-bougeoir pour les prières de la préparation ; il fait signe au sous-diacre et au second cérémoniaire de mettre les bas et les sandales.', fiche: 'Appeler porte-livre et porte-bougeoir ; signe au sous-diacre : bas et sandales', position: 'ceremoniaire-trone', niveau: 'usage' },
        { si: { rolePresent: 'lavabo' }, signal: 'Bas et sandales mis.', action: 'Il fait signe à l’évêque de se lever : le serviteur de l’évêque lui ôte la cappa ; il envoie les diacres assistants prendre la dalmatique, puis fait venir le servant du lavabo quand ils sont revenus.', fiche: 'Signe à l’évêque de se lever ; diacres assistants à leur dalmatique ; puis servant du lavabo', position: 'ceremoniaire-trone', niveau: 'rubrique' },
        { si: { roleAbsent: 'lavabo' }, signal: 'Bas et sandales mis.', action: 'Il fait signe à l’évêque de se lever : le serviteur de l’évêque lui ôte la cappa ; il envoie les diacres assistants prendre la dalmatique, puis fait venir le premier acolyte quand ils sont revenus.', fiche: 'Signe à l’évêque de se lever ; diacres assistants à leur dalmatique ; puis premier acolyte', position: 'ceremoniaire-trone', niveau: 'rubrique' },
        { signal: 'Mains lavées.', action: 'Il veille à ce que les servants apportent au trône, un à un et dans l’ordre où on les met, les ornements que le second cérémoniaire leur remet à l’autel, et à ce que le porte-livre présente le canon pontifical pour les prières des ornements.', fiche: 'Ornements apportés un à un, dans l’ordre ; canon présenté', position: 'ceremoniaire-trone', niveau: 'rubrique' },
        { signal: 'L’évêque a reçu la mitre précieuse.', action: 'Il fait signe au diacre et au sous-diacre d’aller prendre leur manipule, puis, quand ils sont revenus, à l’évêque de descendre au bas de l’autel ; le porte-crosse présente la crosse.', fiche: 'Diacre et sous-diacre à leur manipule ; puis signe à l’évêque de descendre ; crosse', position: 'ceremoniaire-trone', niveau: 'rubrique' }
      ] },
      'prieres-bas': { posture: 'À genoux *in plano*, du côté de l’Épître, pendant les prières.', position: 'bas-cote-epitre', actions: [
        { signal: 'L’évêque descend du trône.', action: 'Il le précède au bas de l’autel (génuflexion simple à l’évêque au départ) et s’agenouille du côté de l’Épître, en arrière du prêtre assistant.', fiche: 'Génuflexion à l’évêque ; le précéder ; à genoux, côté Épître', position: 'bas-cote-epitre', niveau: 'rubrique' },
        { signal: 'L’évêque commence *In nomine Patris*.', action: 'Il se signe avec lui, s’incline profondément pendant les deux Confiteor et se signe à *Indulgentiam*.', fiche: 'Signe de croix ; inclination profonde aux Confiteor ; signe de croix à *Indulgentiam*', position: 'bas-cote-epitre', niveau: 'rubrique' }
      ] },
      'introit-kyrie': { posture: 'Debout ; près du trône dès que l’évêque y est revenu.', position: 'ceremoniaire-trone', actions: [
        { signal: 'L’évêque monte à l’autel.', action: 'Il fait signe au thuriféraire de monter à la droite du diacre pour l’encens.', fiche: 'Faire monter le thuriféraire', position: 'bas-cote-epitre', niveau: 'usage' },
        { signal: 'L’évêque, encensé et mitré, va au trône.', action: 'Il le précède au trône ; il y fait venir le porte-livre et le porte-bougeoir pour l’introït et le Kyrie.', fiche: 'Le précéder ; appeler porte-livre et porte-bougeoir', position: 'ceremoniaire-trone', niveau: 'usage' },
        { signal: 'Kyrie dit.', action: 'Il fait signe à l’évêque de s’asseoir, au premier diacre assistant de mettre la mitre orfrayée et au porte-grémial d’apporter le grémial ; au dernier *Kyrie*, il fait signe au second diacre assistant de les ôter.', fiche: 'Signe : s’asseoir, mitre orfrayée, grémial ; les faire ôter au dernier *Kyrie*', position: 'ceremoniaire-trone', niveau: 'rubrique' }
      ] },
      'gloria': { posture: 'Debout près du trône ; inclinations avec le clergé.', position: 'ceremoniaire-trone', actions: [
        { signal: 'Le chœur achève le Kyrie.', action: 'Il fait remettre par le prêtre assistant le canon pontifical au porte-livre pour l’intonation du Gloria.', fiche: 'Canon au porte-livre', position: 'ceremoniaire-trone', niveau: 'rubrique' },
        { signal: 'Gloria dit ; l’évêque s’assied.', action: 'Il fait mettre la mitre orfrayée et le grémial ; il avertit l’évêque de se découvrir aux mots où l’on s’incline, et fait ôter la mitre et le grémial à *Cum Sancto Spiritu*.', fiche: 'Mitre et grémial ; avertir l’évêque de se découvrir ; les faire ôter à *Cum Sancto Spiritu*', position: 'ceremoniaire-trone', niveau: 'usage' }
      ] },
      'collecte': { posture: 'Debout près du trône ; inclination de tête à *Oremus*.', position: 'ceremoniaire-trone', actions: [
        { signal: 'L’évêque se lève pour les oraisons.', action: 'Il fait venir le porte-livre et le porte-bougeoir devant l’évêque et indique les oraisons.', fiche: 'Appeler porte-livre et porte-bougeoir ; oraisons indiquées', position: 'ceremoniaire-trone', niveau: 'usage' }
      ] },
      'epitre': { posture: 'Debout près du trône.', position: 'ceremoniaire-trone', actions: [
        { signal: 'Le sous-diacre chante l’épître ; l’évêque est assis, mitré.', action: 'Il se tient debout près du trône ; à la fin, il veille à ce que le sous-diacre vienne s’agenouiller devant le trône.', fiche: 'Debout près du trône ; à la fin, sous-diacre à genoux devant le trône', position: 'ceremoniaire-trone', niveau: 'usage' },
        { signal: 'Le sous-diacre s’est retiré.', action: 'Il fait venir le porte-livre et le porte-bougeoir pour le graduel, l’alléluia ou le trait.', fiche: 'Appeler porte-livre et porte-bougeoir : graduel', position: 'ceremoniaire-trone', niveau: 'usage' }
      ] },
      'evangile': { posture: 'Debout près du trône ; tourné vers le diacre pendant l’évangile.', position: 'ceremoniaire-trone', actions: [
        { signal: 'Le diacre arrive au trône, suivi du thuriféraire.', action: 'Il fait monter le diacre baiser la main de l’évêque, puis fait agenouiller le thuriféraire devant l’évêque et avertit le prêtre assistant de présenter la cuiller.', fiche: 'Faire monter le diacre, puis agenouiller le thuriféraire ; avertir le prêtre assistant', position: 'ceremoniaire-trone', niveau: 'rubrique' },
        { signal: 'Le diacre se rend au lieu de l’évangile.', action: 'Il fait signe au second diacre assistant d’ôter la mitre et le grémial et au porte-crosse de présenter la crosse ; l’évêque se lève.', fiche: 'Faire ôter mitre et grémial ; crosse ; l’évêque se lève', position: 'ceremoniaire-trone', niveau: 'rubrique' },
        { signal: 'Le diacre annonce *Sequentia sancti Evangelii*.', action: 'Tourné vers le diacre, il fait les trois petits signes de croix et incline la tête au saint Nom.', fiche: 'Vers le diacre : trois petits signes de croix ; inclination de tête au saint Nom', position: 'ceremoniaire-trone', niveau: 'rubrique' },
        { signal: 'S’il y a un sermon.', action: 'Il fait asseoir l’évêque et mettre la mitre orfrayée.', fiche: 'Faire asseoir l’évêque ; mitre orfrayée', position: 'ceremoniaire-trone', niveau: 'usage' }
      ] },
      'credo': { posture: 'Debout près du trône ; génuflexion de *Et incarnatus est* à *homo factus est* avec l’évêque.', position: 'ceremoniaire-trone', actions: [
        { signal: 'L’évêque a été encensé (ou le sermon est achevé).', action: 'Il fait venir le porte-livre pour l’intonation du Credo.', fiche: 'Appeler le porte-livre : intonation du Credo', position: 'ceremoniaire-trone', niveau: 'rubrique' },
        { signal: 'Credo dit.', action: 'Il fait asseoir l’évêque, mettre la mitre et le grémial ; au chant d’*Et incarnatus est*, il fait découvrir l’évêque ; à *Et vitam venturi saeculi*, il fait ôter mitre et grémial.', fiche: 'Faire asseoir l’évêque ; mitre et grémial ; le faire découvrir à *Et incarnatus est* ; les faire ôter à *Et vitam venturi saeculi*', position: 'ceremoniaire-trone', niveau: 'usage' }
      ] },
      'offertoire': { posture: 'Debout près du trône ; puis à l’autel, du côté de l’Épître.', position: 'ceremoniaire-trone', actions: [
        { signal: 'L’évêque a lu l’antienne d’offertoire.', action: 'Il fait mettre la mitre précieuse, fait ôter l’anneau et les gants par les diacres assistants et fait venir le servant du lavabo pour le deuxième lavement des mains.', fiche: 'Mitre précieuse ; anneau et gants ôtés ; servant du lavabo', position: 'ceremoniaire-trone', niveau: 'rubrique' },
        { signal: 'Mains lavées.', action: 'Il fait présenter la crosse et précède l’évêque à l’autel ; arrivé au bas des marches, il se range du côté de l’Épître.', fiche: 'Crosse ; précéder l’évêque à l’autel ; se ranger côté Épître', position: 'bas-cote-epitre', niveau: 'usage', note: 'Place *in plano* du côté de l’Épître jusqu’à la fin.' }
      ] },
      'lavabo': { posture: 'Debout *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [
        { signal: 'Le diacre a encensé l’évêque.', action: 'Il fait venir le servant du lavabo au coin de l’Épître pour le troisième lavement des mains.', fiche: 'Servant du lavabo au coin de l’Épître', position: 'bas-cote-epitre', niveau: 'usage' }
      ] },
      'preface-sanctus': { posture: 'Debout ; à genoux au Sanctus.', position: 'bas-cote-epitre', actions: [
        { signal: 'L’évêque arrive à la fin de la dernière secrète.', action: 'Il monte sur le marchepied, ôte la [[calotte]] à l’évêque et la remet au porte-mitre (ou la pose sur la crédence) ; puis il redescend.', fiche: 'Calotte ôtée à l’évêque, au porte-mitre ; redescendre', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
        { signal: 'L’évêque commence la préface.', action: 'Il fait signe aux porte-flambeaux d’aller chercher les flambeaux et au thuriféraire de préparer l’encensoir.', fiche: 'Envoyer porte-flambeaux et thuriféraire', position: 'bas-cote-epitre', niveau: 'usage' }
      ] },
      'canon-avant': { posture: 'À genoux *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [] },
      'consecration': { posture: 'À genoux *in plano*, du côté de l’Épître ; inclination profonde aux génuflexions de l’évêque.', position: 'bas-cote-epitre', actions: [
        { signal: 'Après l’élévation du calice.', action: 'Il se lève et se tient debout du côté de l’Épître.', fiche: 'Debout, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' }
      ] },
      'canon-fin': { posture: 'Debout *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [] },
      'pater-agnus': { posture: 'Debout *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [
        { si: { rolePresent: 'ceremoniaire-2' }, signal: 'Le second cérémoniaire vient à lui avec la paix.', action: 'Il la reçoit (*Pax tecum* — *Et cum spiritu tuo*), les mains sous les coudes de celui qui la donne, et s’incline.', fiche: '**Et cum spiritu tuo**', position: 'bas-cote-epitre', niveau: 'rubrique' },
        { signal: 'Paix reçue.', action: 'Il la porte aux servants du trône (porte-livre, porte-bougeoir, caudataire, puis porte-grémial s’il est distinct du caudataire), puis aux porteurs d’insignes (porte-mitre, porte-crosse) et au servant du lavabo, en disant à chacun *Pax tecum*.', fiche: 'Paix aux servants du trône, porteurs d’insignes et servant du lavabo : **Pax tecum**', position: 'credence', niveau: 'usage' }
      ] },
      'communion-pretre': { posture: 'À genoux *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [] },
      'communion-fideles': { posture: 'À genoux ; sur le bord du marchepied s’il communie.', position: 'bas-cote-epitre', actions: [
        { signal: '*Indulgentiam*.', action: 'S’il communie, il monte avec les servants et s’agenouille sur le bord du marchepied, à l’extrémité du côté de l’Évangile ; il communie le dernier des servants et se lève le premier.', fiche: 'S’il communie : à genoux au bout, côté Évangile ; communier le dernier, se lever le premier', position: 'marchepied-gauche', niveau: 'usage' }
      ] },
      'ablutions': { posture: 'Debout *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [
        { signal: 'Ablution prise.', action: 'Il rend la calotte à l’évêque, puis fait venir le porte-mitre et le servant du lavabo pour le quatrième lavement des mains.', fiche: 'Calotte rendue ; porte-mitre et servant du lavabo', position: 'coin-epitre-marchepied', niveau: 'rubrique' }
      ] },
      'postcommunion': { posture: 'Debout *in plano*, du côté de l’Épître ; inclination de tête à *Oremus*.', position: 'bas-cote-epitre', actions: [] },
      'renvoi-benediction': { posture: 'Debout ; à genoux pour la bénédiction.', position: 'bas-cote-epitre', actions: [
        { signal: 'Le diacre chante *Ite, missa est*.', action: 'Il fait approcher le porte-mitre et le porte-crosse.', fiche: 'Appeler porte-mitre et porte-crosse', position: 'bas-cote-epitre', niveau: 'usage' },
        { signal: 'L’évêque bénit le peuple.', action: 'À genoux, il se signe.', fiche: 'À genoux ; signe de croix', position: 'bas-cote-epitre', niveau: 'rubrique' },
        { signal: 'Bénédiction donnée.', action: 'S’il n’y a pas eu de sermon ni de bénédiction papale, il accompagne le prêtre assistant au coin de l’Épître pour la publication de l’indulgence.', fiche: 'Accompagner le prêtre assistant au coin de l’Épître pour l’indulgence, sauf sermon ou bénédiction papale', position: 'coin-epitre-marches', niveau: 'usage' }
      ] },
      'dernier-evangile': { posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'ceremoniaire-trone', actions: [
        { signal: 'L’évêque, ayant commencé le dernier évangile, va au trône.', action: 'Il le précède au trône et fait la génuflexion à *Et Verbum caro factum est* avec lui.', fiche: 'Précéder l’évêque au trône ; génuflexion à *Et Verbum caro factum est*', position: 'ceremoniaire-trone', niveau: 'rubrique' }
      ] },
      'retour-sacristie': { posture: 'Debout près du trône ; puis en marchant.', position: 'ceremoniaire-trone', actions: [
        { signal: 'Dernier évangile achevé.', action: 'Il dirige le dévêtement de l’évêque au trône ; les ornements sont reportés sur l’autel ; il fait rendre la cappa à l’évêque par son serviteur.', fiche: 'Diriger le dévêtement ; ornements à l’autel ; cappa rendue', position: 'ceremoniaire-trone', niveau: 'rubrique', note: 'Dévêtement au trône ; cappa rendue par le serviteur de l’évêque.' },
        { signal: 'L’évêque a repris la cappa.', action: 'Il fait former la procession de sortie dans l’ordre de l’entrée, la croix en tête, et la conduit à la sacristie.', fiche: 'Former la procession, croix en tête ; la conduire à la sacristie', position: 'sacristie', niveau: 'usage' }
      ] }
    }
  };

  /* ---------------- SECOND CÉRÉMONIAIRE ---------------- */
  roles['ceremoniaire-2'] = {
    resume: 'Le second cérémoniaire assiste les ministres de l’autel (diacre et sous-diacre) : il aide le sous-diacre à chausser l’évêque, lui donne le manipule de l’évêque, l’épistolier et l’évangéliaire, conduit le diacre et le sous-diacre au trône et au lieu de l’évangile, et porte la paix aux servants.',
    vetements: 'Soutane et [[surplis]]. À la messe pontificale, les deux cérémoniaires sont dans les ordres sacrés.',
    objets: 'Le [[manipule]] de l’évêque (jusqu’à *Indulgentiam*) ; l’épistolier et l’évangéliaire.',
    placeDebut: 'Sacristie ; puis avec le clergé qui reçoit l’évêque.',
    attention: [
      'Il fait la génuflexion simple à l’évêque en passant devant lui.',
      'Il dirige le diacre et le sous-diacre à l’autel (places, révérences, livres), pendant que le premier cérémoniaire s’occupe de l’évêque.',
      'Il garde le manipule de l’évêque jusqu’à *Indulgentiam*, puis le remet au sous-diacre.'
    ],
    deroule: {
      'sacristie-avant': { posture: 'Debout.', position: 'sacristie', actions: [
        { signal: 'Avant l’arrivée de l’évêque.', action: 'Il revêt la soutane et le surplis, aide le diacre et le sous-diacre à se revêtir, et prépare à la crédence le calice, les burettes, l’épistolier, l’évangéliaire et le manipule de l’évêque.', fiche: 'Aide aux ministres ; crédence : calice, burettes, épistolier, évangéliaire, manipule de l’évêque', position: 'sacristie', niveau: 'usage' }
      ] },
      'entree': { posture: 'Debout ; à genoux pendant la prière de l’évêque au prie-Dieu.', position: 'pres-prie-dieu', actions: [
        { signal: 'Le clergé part recevoir l’évêque.', action: 'Il marche avec le clergé, devant le sous-diacre, jusqu’à la porte de l’église.', fiche: 'Avec le clergé, devant le sous-diacre', position: 'nef', niveau: 'usage' },
        { signal: 'L’évêque prie au prie-Dieu.', action: 'Il s’agenouille près du diacre et du sous-diacre.', fiche: 'À genoux près du diacre et du sous-diacre', position: 'pres-prie-dieu', niveau: 'usage' }
      ] },
      'habillement-trone': { posture: 'À genoux pour les bas et les sandales ; puis debout près du trône.', position: 'trone-marche-gauche', actions: [
        { signal: 'L’évêque s’est assis au trône ; son serviteur lui a ôté les chaussures.', action: 'À genoux, il aide le sous-diacre à lui mettre les bas, puis les sandales, pied droit d’abord.', fiche: 'À genoux : aide au sous-diacre, bas, puis sandales', position: 'trone-marche-gauche', niveau: 'rubrique' },
        { signal: 'Mains lavées.', action: 'Il va à l’autel et remet chaque ornement de l’évêque à un servant (d’ordinaire un porte-flambeau), dans l’ordre où on les met : amict, aube, cordon, croix pectorale, étole, tunicelle, dalmatique, chasuble ; les servants les portent un à un au trône, où le diacre les met à l’évêque.', fiche: 'À l’autel : ornements aux servants, un à un, dans l’ordre', position: 'milieu-marchepied', niveau: 'rubrique' },
        { signal: 'L’évêque a reçu la mitre précieuse.', action: 'Il conduit le diacre et le sous-diacre à la banquette prendre leur manipule ; il prend celui de l’évêque à la crédence.', fiche: 'Ministres à la banquette ; manipule de l’évêque, à la crédence', position: 'credence', niveau: 'rubrique' }
      ] },
      'prieres-bas': { posture: 'À genoux *in plano*, du côté de l’Évangile, derrière le sous-diacre.', position: 'bas-cote-evangile', actions: [
        { signal: 'L’évêque a dit *Indulgentiam*.', action: 'Il remet au sous-diacre le manipule de l’évêque.', fiche: 'Manipule de l’évêque au sous-diacre', position: 'bas-cote-evangile', niveau: 'rubrique' },
        { signal: 'L’évêque monte à l’autel.', action: 'Il remet au sous-diacre l’évangéliaire ouvert, que celui-ci présente à baiser à l’évêque, et le reprend ensuite.', fiche: 'Évangéliaire ouvert au sous-diacre ; le reprendre', position: 'coin-epitre-marches', niveau: 'rubrique' }
      ] },
      'introit-kyrie': { posture: 'Debout, du côté de l’Épître ; près de la banquette quand les ministres y sont.', position: 'coin-epitre-marches', actions: [
        { signal: 'L’évêque encense l’autel.', action: 'Pendant l’encensement de la croix, il ôte le missel avec son pupitre et le remet en place ensuite.', fiche: 'Missel ôté pendant la croix, puis replacé', position: 'coin-epitre-marches', niveau: 'usage' },
        { signal: 'L’évêque va au trône.', action: 'Il conduit le diacre et le sous-diacre à la banquette (inclination profonde à l’évêque en passant) et leur indique quand s’asseoir et se lever.', fiche: 'Ministres à la banquette, inclination profonde à l’évêque ; indiquer quand s’asseoir et se lever', position: 'banquette', niveau: 'usage' }
      ] },
      'gloria': { posture: 'Debout près de la banquette ; inclinations avec le clergé.', position: 'banquette', actions: [] },
      'collecte': { posture: 'Debout près de la banquette ; inclination de tête à *Oremus*.', position: 'banquette', actions: [
        { signal: 'L’évêque chante la dernière oraison.', action: 'Il prend l’épistolier à la crédence et le remet au sous-diacre.', fiche: 'Épistolier au sous-diacre', position: 'credence', niveau: 'rubrique' }
      ] },
      'epitre': { posture: 'Debout *in plano*, à la gauche du sous-diacre, un peu en arrière.', position: 'derriere-epitre-plano', actions: [
        { signal: 'Épître achevée.', action: 'Il accompagne le sous-diacre au trône (génuflexion *in plano* au milieu, génuflexion simple à l’évêque), se tient à côté pendant la bénédiction, puis reprend l’épistolier.', fiche: 'Accompagner le sous-diacre au trône (génuflexion *in plano*, génuflexion à l’évêque) ; épistolier repris', position: 'devant-trone', niveau: 'usage' },
        { signal: 'Vers la fin du graduel.', action: 'Il présente au diacre l’évangéliaire à la crédence et l’accompagne à l’autel, où le diacre le pose.', fiche: 'Évangéliaire au diacre ; l’accompagner à l’autel', position: 'credence', niveau: 'usage' }
      ] },
      'evangile': { posture: 'Debout ; au lieu de l’évangile pendant le chant.', position: 'lieu-evangile', actions: [
        { signal: 'Le diacre a posé l’évangéliaire sur l’autel.', action: 'Il l’envoie au trône baiser la main de l’évêque, suivi du thuriféraire.', fiche: 'Envoyer le diacre au trône, suivi du thuriféraire', position: 'bas-milieu', niveau: 'rubrique' },
        { signal: '*Munda cor meum* dit ; le diacre prend le livre et descend au milieu.', action: 'Il range au bas des marches le thuriféraire, les acolytes, le sous-diacre et le diacre, les conduit au trône pour la bénédiction, puis au lieu de l’évangile.', fiche: 'Ranger le cortège : thuriféraire, acolytes, sous-diacre, diacre ; au trône, puis au lieu de l’évangile', position: 'devant-trone', niveau: 'rubrique' },
        { signal: 'Le chœur a répondu *Gloria tibi, Domine*.', action: 'Il reçoit du thuriféraire l’encensoir fermé et le présente au diacre ; il le reprend après l’encensement du livre et le rend au thuriféraire.', fiche: 'Encensoir au diacre ; puis rendu au thuriféraire (fermé)', position: 'lieu-evangile', niveau: 'usage' },
        { signal: 'Fin de l’évangile.', action: 'Il ramène les servants au milieu (génuflexion *in plano*) et conduit le diacre au trône pour l’encensement de l’évêque.', fiche: 'Servants au milieu, génuflexion *in plano* ; diacre au trône', position: 'bas-milieu', niveau: 'usage' }
      ] },
      'credo': { posture: 'Debout près de la banquette ; génuflexion de *Et incarnatus est* à *homo factus est*.', position: 'banquette', actions: [
        { signal: 'Le diacre se lève pour aller étendre le corporal.', action: 'Il l’accompagne à la crédence et lui présente la bourse.', fiche: 'Bourse au diacre, à la crédence', position: 'credence', niveau: 'usage' }
      ] },
      'offertoire': { posture: 'Debout, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [
        { signal: 'L’évêque se lave les mains au trône.', action: 'Il envoie le sous-diacre à la crédence, où le premier acolyte lui pose le voile huméral, et veille à ce que le calice arrive à l’autel en même temps que l’évêque.', fiche: 'Sous-diacre à la crédence : voile huméral ; calice à l’autel avec l’évêque', position: 'credence', niveau: 'rubrique' },
        { signal: 'Le calice est offert.', action: 'Il fait monter le thuriféraire pour l’encens ; pendant l’encensement de la croix, il ôte le missel avec son pupitre et le remet en place.', fiche: 'Faire monter le thuriféraire ; missel ôté pendant la croix, puis replacé', position: 'coin-epitre-marches', niveau: 'usage' }
      ] },
      'lavabo': { posture: 'Debout *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [] },
      'preface-sanctus': { posture: 'Debout ; à genoux au Sanctus.', position: 'bas-cote-epitre', actions: [] },
      'canon-avant': { posture: 'À genoux *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [
        { signal: 'L’évêque arrive à *Hanc igitur*.', action: 'Il met de l’encens dans l’encensoir que lui présente le thuriféraire, sans bénédiction.', fiche: 'Encens dans l’encensoir', position: 'bas-cote-epitre', niveau: 'usage' }
      ] },
      'consecration': { posture: 'À genoux *in plano*, du côté de l’Épître ; inclination profonde aux génuflexions de l’évêque.', position: 'bas-cote-epitre', actions: [] },
      'canon-fin': { posture: 'Debout *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [] },
      'pater-agnus': { posture: 'Debout *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [
        { signal: '*Et dimitte nobis debita nostra* ; le sous-diacre remet la patène.', action: 'Il veille à ce que le premier acolyte retire le voile huméral au sous-diacre.', fiche: 'Voile huméral ôté par le premier acolyte', position: 'derriere-milieu-plano', niveau: 'usage' },
        { signal: 'Le prêtre assistant, qu’il a accompagné, lui donne la paix.', action: 'Il la reçoit (*Et cum spiritu tuo*), puis la donne au clergé du chœur qui n’est pas chanoine, au premier cérémoniaire et au thuriféraire, à la crédence, qui la transmet aux acolytes ; les porte-flambeaux ne la reçoivent pas.', fiche: '**Et cum spiritu tuo** ; paix au clergé, au premier cérémoniaire, au thuriféraire', position: 'credence', niveau: 'rubrique' }
      ] },
      'communion-pretre': { posture: 'À genoux *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [] },
      'communion-fideles': { posture: 'À genoux ; sur le bord du marchepied s’il communie.', position: 'bas-cote-epitre', actions: [
        { signal: '*Indulgentiam*.', action: 'S’il communie, il monte avec les servants et s’agenouille sur le bord du marchepied ; il communie avant le premier cérémoniaire.', fiche: 'S’il communie : à genoux sur le bord du marchepied ; communier avant le premier cérémoniaire', position: 'marchepied-gauche', niveau: 'usage' }
      ] },
      'ablutions': { posture: 'Debout, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [
        { signal: 'Le diacre porte le missel au coin de l’Épître.', action: 'Il veille à ce que le porte-bougeoir s’y rende ; il couvre le calice avec le sous-diacre si besoin.', fiche: 'Porte-bougeoir au coin de l’Épître ; calice couvert, au besoin', position: 'coin-epitre-marches', niveau: 'usage' }
      ] },
      'postcommunion': { posture: 'Debout, du côté de l’Épître ; inclination de tête à *Oremus*.', position: 'bas-cote-epitre', actions: [] },
      'renvoi-benediction': { posture: 'À genoux *in plano* pour la bénédiction.', position: 'bas-cote-epitre', actions: [
        { signal: 'L’évêque bénit le peuple.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'bas-cote-epitre', niveau: 'rubrique' }
      ] },
      'dernier-evangile': { posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'bas-cote-epitre', actions: [
        { signal: 'L’évêque va au trône.', action: 'Il accompagne le diacre et le sous-diacre au trône pour le dévêtement.', fiche: 'Accompagner les ministres au trône', position: 'pres-trone', niveau: 'usage' }
      ] },
      'retour-sacristie': { posture: 'Debout ; à genoux pour les sandales ; puis en marchant.', position: 'trone-marche-gauche', actions: [
        { signal: 'L’évêque est dévêtu et assis.', action: 'À genoux, il aide le sous-diacre à lui ôter les sandales et les bas.', fiche: 'À genoux : aide au sous-diacre, sandales et bas ôtés', position: 'trone-marche-gauche', niveau: 'rubrique' },
        { signal: 'L’évêque a repris la cappa.', action: 'Il rentre à la sacristie devant le diacre et le sous-diacre, dans l’ordre de l’entrée.', fiche: 'Devant le diacre et le sous-diacre, à la sacristie', position: 'sacristie', niveau: 'usage' }
      ] }
    }
  };

  /* ---------------- THURIFÉRAIRE ---------------- */
  roles['thuriferaire'] = {
    resume: 'Le thuriféraire porte l’[[encensoir]] : à l’autel après les prières au bas de l’autel, au trône pour la bénédiction de l’encens avant l’évangile, à l’offertoire et à l’élévation. Après l’offertoire, il encense le diacre, puis les autres servants et le peuple.',
    vetements: 'Soutane et [[surplis]].',
    objets: [{ si: { unDesRoles: ['naviculaire'] }, texte: 'L’[[encensoir]].' }, { si: { aucunDesRoles: ['naviculaire'] }, texte: 'L’[[encensoir]] et la [[navette]].' }],
    placeDebut: 'Sacristie, où il prépare les charbons ; puis en tête de la procession qui va recevoir l’évêque à la porte.',
    attention: [
      'Devant l’évêque assis au trône, il s’agenouille pour la bénédiction de l’encens, l’encensoir ouvert à hauteur convenable.',
      'Il fait la génuflexion simple à l’évêque quand il passe devant lui.',
      'Charbons ardents dès les prières au bas de l’autel : l’encens sert quatre fois (introït, évangile, offertoire, élévation).'
    ],
    deroule: {
      'sacristie-avant': { posture: 'Debout.', position: 'sacristie', actions: [
        { signal: 'Avant l’arrivée de l’évêque.', action: 'Il revêt la soutane et le surplis, allume les charbons et prépare l’encensoir.', fiche: 'Charbons allumés ; encensoir prêt', position: 'sacristie', niveau: 'usage' }
      ] },
      'entree': { posture: 'Debout, l’encensoir en main ; à genoux pendant la prière de l’évêque au prie-Dieu.', position: 'credence', actions: [
          { signal: 'Le clergé part recevoir l’évêque.', action: 'Il marche en tête, le naviculaire à sa gauche, devant la croix, jusqu’à la porte de l’église, où il se range pour laisser passer le clergé.', fiche: 'En tête, naviculaire à gauche ; à la porte, se ranger', position: 'nef', niveau: 'usage' },
          { signal: 'L’évêque a reçu l’eau bénite ; la procession revient vers le chœur.', action: 'Il marche en tête, le naviculaire à sa gauche, devant la croix et les acolytes.', fiche: 'En tête, naviculaire à gauche, devant la croix', position: 'nef', niveau: 'usage' },
        { signal: 'Arrivé au chœur.', action: 'Il fait la génuflexion *in plano* avec tous, puis porte l’encensoir à la sacristie et revient près de la crédence ; il fait la génuflexion simple à l’évêque quand il passe et s’agenouille pendant sa prière.', fiche: 'Génuflexion *in plano* avec tous ; encensoir à la sacristie ; près de la crédence ; génuflexion à l’évêque ; à genoux', position: 'credence', niveau: 'usage' }
      ] },
      'habillement-trone': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
      'prieres-bas': { posture: 'À genoux près de la crédence ; puis debout.', position: 'credence', actions: [
        { signal: 'L’évêque dit *Indulgentiam*.', action: 'Il va à la sacristie prendre l’encensoir (génuflexion au milieu en passant, s’il passe devant l’autel) et revient près de la crédence, le naviculaire à sa gauche.', fiche: 'Encensoir pris à la sacristie (génuflexion au milieu) ; près de la crédence', position: 'credence', niveau: 'usage' }
      ] },
      'introit-kyrie': { posture: 'Debout ; à la droite du diacre pour l’encens, puis près de la crédence.', position: 'marchepied-droite', actions: [
        { si: { unDesRoles: ['naviculaire'] }, signal: 'L’évêque a baisé l’évangéliaire.', action: 'Il monte à la droite du diacre et présente l’encensoir ouvert ; après l’imposition, il ferme l’encensoir et le remet au diacre.', fiche: 'À droite du diacre, encensoir ouvert ; le fermer, au diacre', position: 'marchepied-droite', niveau: 'rubrique' },
        { si: { aucunDesRoles: ['naviculaire'] }, signal: 'L’évêque a baisé l’évangéliaire.', action: 'Il monte à la droite du diacre, lui remet la navette et présente l’encensoir ouvert ; après l’imposition, il ferme l’encensoir et le remet au diacre.', fiche: 'À droite du diacre : navette, encensoir ouvert ; le fermer, au diacre', position: 'marchepied-droite', niveau: 'rubrique' },
        { signal: 'Le diacre a encensé l’évêque au coin de l’Épître.', action: 'Il reçoit l’encensoir, le reporte à la sacristie et revient près de la crédence.', fiche: 'Encensoir reçu ; à la sacristie ; près de la crédence', position: 'credence', niveau: 'usage' }
      ] },
      'gloria': { posture: 'Debout près de la crédence ; assis au banc des servants pendant que le clergé est assis.', position: 'credence', actions: [] },
      'collecte': { posture: 'Debout près de la crédence ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
      'epitre': { posture: 'Debout près de la crédence.', position: 'credence', actions: [
        { signal: 'Le sous-diacre chante l’épître.', action: 'Il va à la sacristie prendre l’encensoir et revient près de la crédence.', fiche: 'Encensoir pris à la sacristie, puis près de la crédence', position: 'credence', niveau: 'usage' }
      ] },
      'evangile': { posture: 'Debout ; à genoux devant l’évêque pour l’encens ; au lieu de l’évangile pendant le chant.', position: 'lieu-evangile', actions: [
        { signal: 'Le diacre a posé l’évangéliaire sur l’autel et se rend au trône.', action: 'Il le suit au trône (génuflexion *in plano* au milieu en passant), fait la génuflexion simple à l’évêque et s’agenouille devant lui, l’encensoir ouvert ; le prêtre assistant présente la cuiller.', fiche: 'Le suivre au trône (génuflexion *in plano*) ; génuflexion à l’évêque ; à genoux, encensoir ouvert', position: 'devant-trone', niveau: 'rubrique' },
        { signal: 'Encens bénit.', action: 'Il se relève, ferme l’encensoir, fait la génuflexion à l’évêque et revient au bas de l’autel, au milieu.', fiche: 'Encensoir fermé ; génuflexion à l’évêque ; au bas de l’autel, au milieu', position: 'bas-milieu', niveau: 'rubrique' },
        { signal: 'Le diacre descend avec le livre.', action: 'Il marche en tête, devant les acolytes, jusqu’au trône, puis au lieu de l’évangile, où il se place à la gauche du diacre, un peu en retrait.', fiche: 'En tête : au trône, puis au lieu de l’évangile, à gauche du diacre', position: 'lieu-evangile', niveau: 'rubrique' },
        { signal: 'Le chœur a répondu *Gloria tibi, Domine*.', action: 'Il remet l’encensoir fermé au second cérémoniaire, qui le présente au diacre ; il le reprend ensuite.', fiche: 'Encensoir fermé au second cérémoniaire ; le reprendre', position: 'lieu-evangile', niveau: 'usage' },
        { signal: 'Fin de l’évangile ; le sous-diacre porte le livre à l’évêque.', action: 'Il donne l’encensoir au diacre, l’accompagne devant le trône pendant que celui-ci encense l’évêque, puis reprend l’encensoir et le reporte à la sacristie.', fiche: 'Encensoir au diacre ; l’accompagner devant le trône ; encensoir à la sacristie', position: 'devant-trone', niveau: 'rubrique' }
      ] },
      'credo': { posture: 'Debout ; assis au banc des servants pendant que le clergé est assis ; génuflexion de *Et incarnatus est* à *homo factus est* s’il est debout.', position: 'credence', actions: [
        { signal: 'Le chœur chante les derniers articles du Credo.', action: 'Il va préparer l’encensoir à la sacristie et revient près de la crédence.', fiche: 'Encensoir préparé à la sacristie ; près de la crédence', position: 'credence', niveau: 'usage' }
      ] },
      'offertoire': { posture: 'Debout.', position: 'marchepied-droite', actions: [
        { si: { unDesRoles: ['naviculaire'] }, signal: 'Le calice est offert et couvert.', action: 'Il monte à la droite du diacre et présente l’encensoir ouvert pour l’imposition de l’encens par l’évêque.', fiche: 'À droite du diacre, encensoir ouvert', position: 'marchepied-droite', niveau: 'rubrique' },
        { si: { aucunDesRoles: ['naviculaire'] }, signal: 'Le calice est offert et couvert.', action: 'Il monte à la droite du diacre, remet la navette et présente l’encensoir ouvert pour l’imposition de l’encens par l’évêque.', fiche: 'À droite du diacre : navette, encensoir ouvert', position: 'marchepied-droite', niveau: 'rubrique' },
        { signal: 'Le diacre a encensé l’évêque, le prêtre assistant, les diacres assistants, les prélats et chanoines s’il y en a, et le sous-diacre.', action: 'Il reçoit l’encensoir ; le diacre s’étant placé derrière l’évêque, il l’encense de deux coups doubles, en le saluant avant et après.', fiche: 'Encensoir reçu ; diacre encensé : deux coups doubles', position: 'bas-milieu', niveau: 'rubrique' },
        { signal: 'Diacre encensé.', action: 'Il encense ensuite le reste du clergé, s’il y en a, puis les cérémoniaires, les porteurs d’insignes, le caudataire et les acolytes, chacun d’un coup simple, puis le peuple, du milieu, de trois coups simples ; il reporte l’encensoir à la sacristie.', fiche: 'Clergé ; cérémoniaires, insignes, caudataire, acolytes : un coup simple ; peuple : trois coups simples ; encensoir à la sacristie', position: 'bas-milieu', niveau: 'rubrique' }
      ] },
      'lavabo': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
      'preface-sanctus': { posture: 'Debout près de la crédence ; à genoux au Sanctus.', position: 'credence', actions: [
        { signal: 'Le chœur commence le Sanctus.', action: 'Il revient de la sacristie avec l’encensoir (avec les porte-flambeaux), fait la génuflexion au milieu, *in plano*, et se tient près de la crédence.', fiche: 'Encensoir pris à la sacristie ; génuflexion *in plano* au milieu ; près de la crédence', position: 'credence', niveau: 'usage' }
      ] },
      'canon-avant': { posture: 'À genoux *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [
        { signal: 'L’évêque arrive à *Hanc igitur*.', action: 'Il va au bas des marches du côté de l’Épître et présente l’encensoir au second cérémoniaire, qui y met de l’encens sans bénédiction ; il s’agenouille.', fiche: 'Au bas des marches, côté Épître : encens mis par le second cérémoniaire ; à genoux', position: 'bas-cote-epitre', niveau: 'usage' }
      ] },
      'consecration': { posture: 'À genoux *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [
        { signal: 'L’évêque élève l’hostie.', action: 'Il encense l’hostie de trois coups doubles, en s’inclinant profondément avant et après.', fiche: 'Hostie encensée : trois coups doubles, inclination profonde avant et après', position: 'bas-cote-epitre', niveau: 'rubrique' },
        { signal: 'L’évêque élève le calice.', action: 'Il encense le calice de trois coups doubles, en s’inclinant profondément avant et après.', fiche: 'Calice encensé : trois coups doubles, inclination profonde avant et après', position: 'bas-cote-epitre', niveau: 'rubrique' },
        { signal: 'Calice reposé, génuflexion de l’évêque faite.', action: 'Il se lève, fait la génuflexion au milieu, *in plano*, reporte l’encensoir à la sacristie et revient près de la crédence.', fiche: 'Génuflexion *in plano* au milieu ; encensoir à la sacristie ; près de la crédence', position: 'credence', niveau: 'usage' }
      ] },
      'canon-fin': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
      'pater-agnus': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [
        { signal: 'Le second cérémoniaire vient à lui avec la paix.', action: 'Il la reçoit (*Et cum spiritu tuo*) et la donne au premier acolyte (*Pax tecum*).', fiche: '**Et cum spiritu tuo** ; paix au premier acolyte : **Pax tecum**', position: 'credence', niveau: 'usage' }
      ] },
      'communion-pretre': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
      'communion-fideles': { posture: 'À genoux ; sur le bord du marchepied s’il communie.', position: 'credence', actions: [
        { signal: '*Indulgentiam*.', action: 'S’il communie, il monte et s’agenouille sur le bord du marchepied, à l’extrémité du côté de l’Épître ; il communie le premier des servants.', fiche: 'S’il communie : à genoux sur le bord du marchepied, au bout, côté Épître ; communier le premier', position: 'marchepied-droite', niveau: 'usage' }
      ] },
      'ablutions': { posture: 'À genoux près de la crédence ; il se relève une fois le tabernacle refermé.', position: 'credence', actions: [] },
      'postcommunion': { posture: 'Debout près de la crédence ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
      'renvoi-benediction': { posture: 'À genoux près de la crédence pour la bénédiction.', position: 'credence', actions: [
        { signal: 'L’évêque bénit le peuple.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'credence', niveau: 'rubrique' }
      ] },
      'dernier-evangile': { posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'credence', actions: [] },
      'retour-sacristie': { posture: 'Debout, mains jointes en marchant.', position: 'credence', actions: [
        { signal: 'L’évêque a repris la cappa ; la croix se met en marche.', action: 'Il suit la croix et les acolytes avec les autres servants, mains jointes, jusqu’à la sacristie ; il y vide et range l’encensoir.', fiche: 'Suivre la croix et les acolytes ; à la sacristie, encensoir rangé', position: 'sacristie', niveau: 'usage' }
      ] }
    }
  };

  /* ---------------- NAVICULAIRE ---------------- */
  roles['naviculaire'] = {
    resume: 'Le naviculaire porte la [[navette]] et accompagne partout le thuriféraire, à sa gauche. Il remet la navette au diacre (à l’autel) ou au prêtre assistant (au trône) pour l’imposition de l’encens.',
    vetements: 'Soutane et [[surplis]].',
    objets: 'La [[navette]].',
    placeDebut: 'Sacristie, puis en tête de la procession, à la gauche du thuriféraire.',
    attention: [
      'Il suit tous les mouvements du thuriféraire, à sa gauche, et fait les mêmes génuflexions.',
      'Devant l’évêque au trône, il s’agenouille avec le thuriféraire.',
      'Il fait la génuflexion simple à l’évêque quand il passe devant lui.'
    ],
    deroule: {
      'sacristie-avant': { posture: 'Debout.', position: 'sacristie', actions: [
        { signal: 'Avant l’arrivée de l’évêque.', action: 'Il revêt la soutane et le surplis et vérifie que la navette est remplie d’encens.', fiche: 'Navette garnie', position: 'sacristie', niveau: 'usage' }
      ] },
      'entree': { posture: 'Debout ; à genoux pendant la prière de l’évêque au prie-Dieu.', position: 'credence', actions: [
        { signal: 'Le clergé part recevoir l’évêque.', action: 'Il marche en tête à la gauche du thuriféraire jusqu’à la porte de l’église, puis revient de même en tête de la procession.', fiche: 'En tête, à gauche du thuriféraire', position: 'nef', niveau: 'usage' },
        { signal: 'Arrivé au chœur.', action: 'Il fait la génuflexion *in plano* avec tous et se tient près de la crédence avec le thuriféraire ; il fait la génuflexion simple à l’évêque quand il passe et s’agenouille pendant sa prière.', fiche: 'Génuflexion *in plano* avec tous ; près de la crédence ; génuflexion à l’évêque ; à genoux', position: 'credence', niveau: 'usage' }
      ] },
      'habillement-trone': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
      'prieres-bas': { posture: 'À genoux près de la crédence ; puis debout.', position: 'credence', actions: [
        { signal: 'Le thuriféraire va prendre l’encensoir.', action: 'Il l’accompagne à la sacristie et revient avec lui, à sa gauche.', fiche: 'À la sacristie avec le thuriféraire, à sa gauche ; retour', position: 'credence', niveau: 'usage' }
      ] },
      'introit-kyrie': { posture: 'Debout.', position: 'marchepied-droite', actions: [
        { signal: 'L’évêque a baisé l’évangéliaire.', action: 'Il monte avec le thuriféraire et remet la navette ouverte au diacre ; il la reprend après l’imposition.', fiche: 'Monter avec le thuriféraire ; navette au diacre ; la reprendre', position: 'marchepied-droite', niveau: 'rubrique' },
        { signal: 'Encens imposé.', action: 'Il redescend avec le thuriféraire et l’accompagne à la sacristie, puis à la crédence.', fiche: 'Descendre avec le thuriféraire ; à la sacristie, puis à la crédence', position: 'credence', niveau: 'usage' }
      ] },
      'gloria': { posture: 'Debout près de la crédence ; assis au banc des servants pendant que le clergé est assis.', position: 'credence', actions: [] },
      'collecte': { posture: 'Debout près de la crédence ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
      'epitre': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
      'evangile': { posture: 'Debout ; à genoux devant l’évêque pour l’encens.', position: 'devant-trone', actions: [
        { signal: 'Le thuriféraire suit le diacre au trône.', action: 'Il l’accompagne, s’agenouille à sa gauche devant l’évêque et remet la navette au prêtre assistant ; il la reprend après l’imposition.', fiche: 'À genoux à sa gauche ; navette au prêtre assistant ; la reprendre', position: 'devant-trone', niveau: 'rubrique' },
        { signal: 'Encens bénit.', action: 'Il se relève avec le thuriféraire, fait la génuflexion à l’évêque et retourne à la crédence ; il n’accompagne pas le diacre au lieu de l’évangile.', fiche: 'Génuflexion à l’évêque ; à la crédence, sans aller à l’évangile', position: 'credence', niveau: 'usage' }
      ] },
      'credo': { posture: 'Debout ; assis au banc des servants pendant que le clergé est assis.', position: 'credence', actions: [] },
      'offertoire': { posture: 'Debout.', position: 'marchepied-droite', actions: [
        { signal: 'Le calice est offert et couvert.', action: 'Il monte avec le thuriféraire et remet la navette au diacre ; il la reprend après l’imposition et retourne à la crédence.', fiche: 'Monter avec le thuriféraire ; navette au diacre ; la reprendre ; à la crédence', position: 'marchepied-droite', niveau: 'rubrique' }
      ] },
      'lavabo': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
      'preface-sanctus': { posture: 'Debout près de la crédence ; à genoux au Sanctus.', position: 'credence', actions: [] },
      'canon-avant': { posture: 'À genoux près du thuriféraire, *in plano*, du côté de l’Épître.', position: 'bas-cote-epitre', actions: [
        { signal: 'L’évêque arrive à *Hanc igitur*.', action: 'Il présente la navette ouverte au second cérémoniaire, qui met l’encens.', fiche: 'Navette au second cérémoniaire', position: 'bas-cote-epitre', niveau: 'usage' }
      ] },
      'consecration': { posture: 'À genoux, à la gauche du thuriféraire ; inclination profonde aux élévations.', position: 'bas-cote-epitre', actions: [] },
      'canon-fin': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
      'pater-agnus': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
      'communion-pretre': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
      'communion-fideles': { posture: 'À genoux ; sur le bord du marchepied s’il communie.', position: 'credence', actions: [] },
      'ablutions': { posture: 'À genoux près de la crédence ; il se relève une fois le tabernacle refermé.', position: 'credence', actions: [] },
      'postcommunion': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
      'renvoi-benediction': { posture: 'À genoux pour la bénédiction ; il se signe.', position: 'credence', actions: [] },
      'dernier-evangile': { posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'credence', actions: [] },
      'retour-sacristie': { posture: 'Debout, mains jointes en marchant.', position: 'credence', actions: [
        { signal: 'La procession de sortie se met en marche.', action: 'Il marche à la gauche du thuriféraire jusqu’à la sacristie.', fiche: 'À gauche du thuriféraire, jusqu’à la sacristie', position: 'sacristie', niveau: 'usage' }
      ] }
    }
  };

  /* ---------------- ACOLYTES (fonction : deux fiches) ---------------- */
  function ficheAcolyte(k) {
    var p = (k === 1);
    var autre = p ? 'le second acolyte' : 'le premier acolyte';
    var cote = p ? 'à droite' : 'à gauche';
    var d = {
      'sacristie-avant': { posture: 'Debout.', position: 'sacristie', actions: [
        { signal: 'Avant l’arrivée de l’évêque.', action: 'Il revêt la soutane et le surplis ; avec ' + autre + ', il allume les sept cierges de l’autel, puis son [[chandeliers-acolytes|chandelier]].', fiche: 'Sept cierges, avec ' + autre + ' ; chandelier allumé', position: 'sacristie', niveau: 'usage', note: 'Septième cierge quand l’évêque diocésain célèbre.' }
      ] },
      'entree': { posture: 'Debout, tenant le chandelier ; à genoux pendant la prière de l’évêque.', position: 'credence', actions: [
        { signal: 'Le clergé part recevoir l’évêque.', action: 'Il marche, derrière le thuriféraire, ' + cote + ' du sous-diacre porte-croix jusqu’à la porte de l’église.', fiche: (p ? 'À droite' : 'À gauche') + ' de la croix, jusqu’à la porte de l’église', position: 'nef', niveau: 'rubrique' },
        { signal: 'L’évêque a reçu l’eau bénite.', action: 'Il revient, derrière le thuriféraire, ' + cote + ' de la croix ; arrivé au chœur, il pose son chandelier sur la crédence et s’agenouille pendant la prière de l’évêque.', fiche: (p ? 'À droite' : 'À gauche') + ' de la croix ; chandelier à la crédence ; à genoux pendant la prière de l’évêque', position: 'credence', niveau: 'rubrique', note: 'La croix va dans son support, du côté de l’Évangile.' }
      ] },
      'habillement-trone': { posture: p ? [{ si: { rolePresent: 'lavabo' }, texte: 'Debout près de la crédence.' }, { si: { roleAbsent: 'lavabo' }, texte: 'Debout près de la crédence ; à genoux devant l’évêque quand il tient le bassin.' }] : [{ si: { rolePresent: 'lavabo' }, texte: 'Debout près de la crédence.' }, { si: { roleAbsent: 'lavabo' }, texte: 'Debout près de la crédence ; près du trône quand il apporte la serviette.' }], position: 'credence', actions: [
      ] },
      'prieres-bas': { posture: 'À genoux près de la crédence ; il se signe avec l’évêque et s’incline pendant les Confiteor.', position: 'credence', actions: [] },
      'introit-kyrie': { posture: 'Debout près de la crédence ; assis au banc des servants pendant que le clergé est assis.', position: 'credence', actions: [] },
      'gloria': { posture: 'Debout près de la crédence ; assis au banc des servants pendant que le clergé est assis ; inclinations avec le clergé.', position: 'credence', actions: [] },
      'collecte': { posture: 'Debout près de la crédence ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
      'epitre': { posture: 'Assis au banc des servants (usage).', position: 'banc-servants', actions: [] },
      'evangile': { posture: 'Debout, tenant le chandelier ; immobile pendant le chant de l’évangile.', position: 'lieu-evangile', actions: [
        { signal: 'Le thuriféraire revient du trône au bas de l’autel.', action: 'Il prend son chandelier et va avec ' + autre + ' au bas des marches, au milieu.', fiche: 'Chandelier ; au bas des marches, avec ' + autre, position: 'bas-milieu', niveau: 'rubrique' },
        { signal: 'Le diacre est descendu au milieu avec le livre.', action: 'Il fait la génuflexion avec tous, se rend au trône derrière le thuriféraire, fait la génuflexion simple à l’évêque, puis va au lieu de l’évangile, ' + cote + ' du sous-diacre.', fiche: 'Génuflexion avec tous ; au trône, génuflexion à l’évêque ; au lieu de l’évangile, ' + cote + ' du sous-diacre', position: 'lieu-evangile', niveau: 'rubrique' },
        { signal: 'Fin de l’évangile.', action: 'Il revient au milieu avec ' + autre + ', fait la génuflexion *in plano*, repose son chandelier sur la crédence.', fiche: 'Au milieu, génuflexion *in plano* ; chandelier à la crédence', position: 'credence', niveau: 'usage' }
      ] },
      'credo': { posture: 'Debout ; assis au banc des servants pendant que le clergé est assis ; génuflexion de *Et incarnatus est* à *homo factus est* s’il est debout.', position: 'credence', actions: [] },
      'offertoire': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
      'lavabo': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
      'preface-sanctus': { posture: 'Debout près de la crédence ; à genoux au Sanctus.', position: 'credence', actions: [] },
      'canon-avant': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
      'consecration': { posture: 'À genoux près de la crédence ; inclination profonde aux élévations.', position: 'credence', actions: [] },
      'canon-fin': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
      'pater-agnus': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
      'communion-pretre': { posture: 'À genoux près de la crédence.', position: 'credence', actions: [] },
      'communion-fideles': { posture: 'À genoux ; sur le bord du marchepied s’il communie.', position: 'credence', actions: [
        { signal: '*Indulgentiam*.', action: 'S’il communie, il monte avec les autres servants et s’agenouille sur le bord du marchepied ; il se lève avec tous.', fiche: 'S’il communie : à genoux sur le bord du marchepied ; se lever avec tous', position: p ? 'marchepied-droite' : 'marchepied-gauche', niveau: 'usage' }
      ] },
      'ablutions': { posture: 'Debout près de la crédence.', position: 'credence', actions: [] },
      'postcommunion': { posture: 'Debout près de la crédence ; inclination de tête à *Oremus*.', position: 'credence', actions: [] },
      'renvoi-benediction': { posture: 'À genoux près de la crédence pour la bénédiction ; il se signe.', position: 'credence', actions: [] },
      'dernier-evangile': { posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'credence', actions: [] },
      'retour-sacristie': { posture: 'Debout, tenant le chandelier.', position: 'croix-sous-diacre', actions: [
        { signal: 'L’évêque est dévêtu au trône.', action: 'Il prend son chandelier à la crédence et se place ' + cote + ' du sous-diacre porte-croix, près de la croix.', fiche: 'Chandelier ; ' + cote + ' de la croix', position: 'croix-sous-diacre', niveau: 'usage' },
        { signal: 'L’évêque a repris la cappa.', action: 'Il marche en tête ' + cote + ' de la croix jusqu’à la sacristie ; il y éteint son chandelier, puis retourne éteindre les cierges de l’autel.', fiche: 'En tête, ' + cote + ' de la croix ; à la sacristie, chandelier et cierges éteints', position: 'sacristie', niveau: 'usage' }
      ] }
    };
    if (p) {
      d['offertoire'].actions.push(
        { signal: 'L’évêque se lave les mains au trône ; le sous-diacre vient à la crédence.', action: 'Il lui pose le [[voile-humeral|voile huméral]] sur les épaules.', fiche: 'Voile huméral sur ses épaules', position: 'credence', niveau: 'rubrique' },
        { signal: 'Le sous-diacre porte le calice à l’autel.', action: 'Il le suit avec les [[burettes]] et les présente au diacre (vin) et au sous-diacre (eau) au coin de l’Épître ; il les reprend.', fiche: 'Burettes au coin de l’Épître : vin au diacre, eau au sous-diacre ; les reprendre', position: 'coin-epitre-marches', niveau: 'usage' }
      );
      d['preface-sanctus'].actions.push(
        { signal: 'L’évêque dit le Sanctus.', action: 'À genoux à la crédence, il agite la [[clochette]].', fiche: 'À genoux à la crédence : clochette', position: 'credence', niveau: 'usage' }
      );
      d['consecration'].actions.push(
        { signal: 'Génuflexions et élévations de l’hostie et du calice.', action: 'Il donne un coup de clochette à chacun de ces moments.', fiche: 'Un coup de clochette à chacune', position: 'credence', niveau: 'usage' }
      );
      d['pater-agnus'].actions.push(
        { signal: '*Et dimitte nobis debita nostra* ; le sous-diacre a remis la patène au diacre.', action: 'Il monte derrière le sous-diacre et lui retire le voile huméral, qu’il plie et rapporte à la crédence.', fiche: 'Voile huméral ôté au sous-diacre, plié ; à la crédence', position: 'derriere-milieu-plano', niveau: 'rubrique' },
        { signal: 'Le thuriféraire lui donne la paix.', action: 'Il la reçoit (*Et cum spiritu tuo*) et la donne au second acolyte.', fiche: '**Et cum spiritu tuo** ; paix au second acolyte : **Pax tecum**', position: 'credence', niveau: 'usage' }
      );
      d['ablutions'].actions.push(
        { signal: 'L’évêque présente le calice pour la purification.', action: 'Il monte avec les burettes et les remet au sous-diacre, qui verse ; il les reprend ensuite.', fiche: 'Burettes au sous-diacre ; les reprendre', position: 'coin-epitre-marches', niveau: 'usage' }
      );
    } else {
      d['habillement-trone'].actions.unshift(
        { si: { roleAbsent: 'lavabo' }, signal: 'La cappa ôtée, les diacres assistants revenus.', action: 'Il apporte la serviette au trône pendant que le premier acolyte tient l’aiguière et le bassin ; il la remet au prêtre assistant.', fiche: 'Serviette au prêtre assistant', position: 'devant-trone', niveau: 'usage' }
      );
      ['offertoire', 'lavabo', 'ablutions'].forEach(function (pt) {
        d[pt].actions.push(
          { si: { roleAbsent: 'lavabo' }, signal: 'Lavement des mains de l’évêque (le premier acolyte tient l’aiguière et le bassin).', action: 'Il apporte la serviette sur un plateau et la présente au prêtre assistant ; il la reprend après le lavement.', fiche: 'Serviette au prêtre assistant ; la reprendre', position: pt === 'offertoire' ? 'devant-trone' : 'coin-epitre-marches', niveau: 'usage' }
        );
      });
      d['pater-agnus'].actions.push(
        { signal: 'Le premier acolyte lui donne la paix.', action: 'Il la reçoit (*Et cum spiritu tuo*) et s’incline.', fiche: '**Et cum spiritu tuo**', position: 'credence', niveau: 'usage' }
      );
    }
    return {
      resume: p
        ? [{ si: { rolePresent: 'lavabo' }, texte: 'Le premier acolyte porte son chandelier à droite de la croix à la réception et à la sortie de l’évêque, et à l’évangile. À l’offertoire, il pose le voile huméral sur les épaules du sous-diacre et apporte les burettes ; il le lui retire au Pater. Il sonne la clochette.' }, { si: { roleAbsent: 'lavabo' }, texte: 'Le premier acolyte porte son chandelier à droite de la croix à la réception et à la sortie de l’évêque, et à l’évangile. À l’offertoire, il pose le voile huméral sur les épaules du sous-diacre et apporte les burettes ; il le lui retire au Pater. Il sonne la clochette. Il tient l’aiguière et le bassin aux quatre lavements des mains.' }]
        : [{ si: { rolePresent: 'lavabo' }, texte: 'Le second acolyte porte son chandelier à gauche de la croix à la réception et à la sortie de l’évêque, et à l’évangile.' }, { si: { roleAbsent: 'lavabo' }, texte: 'Le second acolyte porte son chandelier à gauche de la croix à la réception et à la sortie de l’évêque, et à l’évangile. Il apporte la serviette aux lavements des mains de l’évêque.' }],
      vetements: 'Soutane et [[surplis]].',
      objets: p ? 'Son [[chandeliers-acolytes|chandelier d’acolyte]] ; à la crédence : voile huméral, burettes, clochette.' : [{ si: { rolePresent: 'lavabo' }, texte: 'Son [[chandeliers-acolytes|chandelier d’acolyte]].' }, { si: { roleAbsent: 'lavabo' }, texte: 'Son [[chandeliers-acolytes|chandelier d’acolyte]] ; la serviette.' }],
      placeDebut: 'Sacristie, ' + cote + ' du sous-diacre porte-croix.',
      attention: [
        'Les deux acolytes marchent, s’arrêtent et font la génuflexion ensemble ; on ne fait pas la génuflexion en tenant le chandelier (on s’incline).',
        'Il fait la génuflexion simple à l’évêque quand il passe devant lui.',
        'À l’évangile, il ne fait ni signe de croix ni inclination : il tient le chandelier immobile.'
      ],
      deroule: d
    };
  }
  roles['acolyte-1'] = ficheAcolyte(1);
  roles['acolyte-2'] = ficheAcolyte(2);

  /* ---------------- PORTE-FLAMBEAUX (4, 6 ou 8) ---------------- */
  function ficheFlambeau(n) {
    var epitre = (n % 2 === 1);
    var cote = epitre ? 'Épître' : 'Évangile';
    var rang = Math.ceil(n / 2);
    var place = 'flambeaux-' + (epitre ? 'epitre' : 'evangile') + (rang > 1 ? '-' + rang : '');
    var sur = 'À genoux *in plano*, devant l’autel côté ' + cote + ', tenant le flambeau';
    return {
      resume: 'Le porte-flambeau tient un [[flambeau]] allumé, à genoux devant l’autel, du côté de l’' + cote + ', du Sanctus jusqu’après l’élévation (jusqu’à la fermeture du tabernacle s’il y a communion des fidèles). À la messe pontificale, on en compte quatre, six ou huit. Le reste du temps, il se tient au banc des servants.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Un [[flambeau]], pris à la sacristie au début de la préface.',
      placeDebut: 'Banc des servants, avant l’arrivée de l’évêque.',
      attention: [
        'Les porte-flambeaux agissent ensemble : ils partent, font la génuflexion, s’agenouillent et se relèvent en même temps, deux par deux.',
        'Rang ' + rang + ' du côté de l’' + cote + ' : ' + (rang === 1 ? 'le plus près du milieu.' : 'à l’extérieur du porte-flambeau de rang ' + (rang - 1) + '.'),
        'Ils font la génuflexion simple à l’évêque quand ils passent devant lui.',
        'S’il y a communion des fidèles, tous restent à genoux jusqu’à la fermeture du tabernacle.'
      ],
      deroule: {
        'sacristie-avant': { posture: 'Debout.', position: 'sacristie', actions: [
          { signal: 'Avant l’arrivée de l’évêque.', action: 'Il revêt la soutane et le surplis, prépare son flambeau à la sacristie, puis va au banc des servants avant que le clergé parte recevoir l’évêque.', fiche: 'Flambeau préparé à la sacristie ; au banc des servants', position: 'banc-servants', niveau: 'usage' }
        ] },
        'entree': { posture: 'Debout au banc des servants ; à genoux pendant la prière de l’évêque.', position: 'banc-servants', actions: [
          { signal: 'L’évêque entre au chœur.', action: 'Il fait la génuflexion simple à l’évêque quand il passe et s’agenouille pendant sa prière au prie-Dieu.', fiche: 'Génuflexion à l’évêque ; à genoux pendant sa prière au prie-Dieu', position: 'banc-servants', niveau: 'usage' }
        ] },
        'habillement-trone': { posture: 'Debout ; il porte un ornement de l’autel au trône.', position: 'banc-servants', actions: [
          { signal: 'L’évêque s’est lavé les mains ; le second cérémoniaire est à l’autel.', action: 'À son tour, il monte à l’autel (génuflexion *in plano* au milieu), reçoit du second cérémoniaire un ornement, le porte au trône (génuflexion simple à l’évêque) et le remet au diacre ; puis il revient au banc des servants.', fiche: 'À son tour, à l’autel (génuflexion *in plano*) : un ornement, porté au diacre, au trône (génuflexion à l’évêque) ; retour au banc', position: 'devant-trone', niveau: 'usage', note: 'Ce peuvent être les porte-flambeaux qui portent les ornements.' }
        ] },
        'prieres-bas': { posture: 'À genoux au banc des servants.', position: 'banc-servants', actions: [] },
        'introit-kyrie': { posture: 'Debout ; assis quand le clergé s’assied.', position: 'banc-servants', actions: [] },
        'gloria': { posture: 'Debout ; assis pendant que le clergé est assis ; inclinations avec le clergé.', position: 'banc-servants', actions: [] },
        'collecte': { posture: 'Debout ; inclination de tête à *Oremus*.', position: 'banc-servants', actions: [] },
        'epitre': { posture: 'Assis au banc des servants (usage).', position: 'banc-servants', actions: [] },
        'evangile': { posture: 'Debout, tourné vers le livre ; trois petits signes de croix à l’annonce.', position: 'banc-servants', actions: [] },
        'credo': { posture: 'Debout ; assis pendant que le clergé est assis ; génuflexion de *Et incarnatus est* à *homo factus est* s’il est debout.', position: 'banc-servants', actions: [] },
        'offertoire': { posture: 'Assis au banc des servants ; debout pendant l’encensement du peuple.', position: 'banc-servants', actions: [] },
        'lavabo': { posture: 'Assis au banc des servants.', position: 'banc-servants', actions: [] },
        'preface-sanctus': { posture: 'Debout ; puis ' + sur.charAt(0).toLowerCase() + sur.slice(1) + '.', position: place, actions: [
          { signal: 'L’évêque commence la préface ; le premier cérémoniaire fait signe.', action: 'Avec les autres porte-flambeaux, il va au milieu, fait la génuflexion *in plano* et se rend à la sacristie, où il allume son flambeau.', fiche: 'Génuflexion au milieu ensemble ; flambeau allumé à la sacristie', position: 'sacristie', niveau: 'usage' },
          { signal: 'Le chœur commence le Sanctus.', action: 'Ils reviennent deux par deux derrière le thuriféraire ; arrivés au milieu, ils font ensemble la génuflexion *in plano*, se séparent et s’agenouillent sur une ligne devant l’autel ; lui du côté de l’' + cote + ', ' + (rang === 1 ? 'le plus près du milieu.' : 'au rang ' + rang + ' à partir du milieu.'), fiche: 'Deux par deux ; génuflexion *in plano* ensemble ; à genoux côté ' + cote + ', ' + ['le plus près', 'deuxième', 'troisième', 'quatrième'][rang - 1] + (rang === 1 ? ' du milieu' : ' depuis le milieu'), position: place, niveau: 'rubrique', note: 'Leur nombre (4, 6 ou 8) relève de l’usage.' }
        ] },
        'canon-avant': { posture: sur + ' droit.', position: place, actions: [] },
        'consecration': { posture: sur + ' ; inclination profonde aux génuflexions de l’évêque.', position: place, actions: [
          { signal: 'Calice reposé et génuflexion de l’évêque faite, s’il n’y a pas de communion des fidèles.', action: 'Il se lève avec les autres porte-flambeaux ; ils font ensemble la génuflexion au milieu, rapportent les flambeaux à la sacristie et reviennent au banc des servants.', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour au banc', position: 'banc-servants', niveau: 'usage', horsPlan: true }
        ] },
        'canon-fin': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau (s’il y a communion des fidèles).', position: place, actions: [] },
        'pater-agnus': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau ; il ne reçoit pas la paix.', position: place, actions: [] },
        'communion-pretre': { posture: 'À genoux, au banc des servants ou devant l’autel avec le flambeau.', position: place, actions: [] },
        'communion-fideles': { posture: 'À genoux devant l’autel avec le flambeau jusqu’à la fermeture du tabernacle.', position: place, actions: [
          { signal: 'Le tabernacle est refermé.', action: 'Il se lève avec les autres porte-flambeaux ; ils font ensemble la génuflexion au milieu, rapportent les flambeaux à la sacristie et reviennent au banc des servants.', fiche: 'Génuflexion au milieu ensemble ; flambeaux à la sacristie ; retour au banc', position: 'banc-servants', niveau: 'usage' }
        ] },
        'ablutions': { posture: 'À genoux au banc des servants ; il se relève une fois le tabernacle refermé.', position: 'banc-servants', actions: [] },
        'postcommunion': { posture: 'Debout pendant les oraisons.', position: 'banc-servants', actions: [] },
        'renvoi-benediction': { posture: 'À genoux pour la bénédiction de l’évêque ; il se signe.', position: 'banc-servants', actions: [] },
        'dernier-evangile': { posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'banc-servants', actions: [] },
        'retour-sacristie': { posture: 'Debout, mains jointes en marchant.', position: 'banc-servants', actions: [
          { signal: 'L’évêque a repris la cappa ; la croix se met en marche.', action: 'Il suit la croix et les acolytes avec les autres servants jusqu’à la sacristie.', fiche: 'Suivre la croix et les acolytes, avec les servants', position: 'sacristie', niveau: 'usage' }
        ] }
      }
    };
  }
  for (var n = 1; n <= 8; n++) roles['porte-flambeau-' + n] = ficheFlambeau(n);

})();
