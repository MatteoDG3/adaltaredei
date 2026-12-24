/* =========================================================================
   basse.js — Messe basse (Missa lecta), avec ou sans l'évêque diocésain
   -------------------------------------------------------------------------
   Sources : rubriques du Missel romain de 1962 (Ritus servandus, Code des
   rubriques de 1960) ; Fortescue, O'Connell et Reid ; Le Vavasseur ;
   Caeremoniale Episcoporum et Stehle pour l'évêque.

   STRUCTURE (identique pour chaque type de messe) :
   DONNEES_TYPES.basse = {
     nom, nomCourt, redige (true quand le contenu est complet),
     parties: [identifiants de DONNEES_COMMUN.parties, dans l'ordre],
     configurations: {
       sansEveque: { clerge, placeEveque, facultatives, servantsMin,
                     servantsMax, compositions, elementsPlan },
       avecEveque: { … }
     },
     remplacements: { rôle absent: rôle à afficher à sa place },
     roles: {
       identifiant: {
         resume, vetements, objets, placeDebut,
         attention: [ … ],
         deroule: {
           identifiantDePartie: {
             posture: '…', position: 'identifiant de position',
             actions: [ { signal, action, position, voix, texte, livre,
                          niveau, ref, note, si } ]
           }
         }
       }
     }
   }

   CHAMPS D'UNE ACTION :
     signal   : ce que le rôle voit ou entend et qui déclenche l'action ;
     action   : le geste, décrit précisément ;
     fiche    : facultatif, le même geste sur la fiche à imprimer pour la messe
                (js/fiche-messe.js) : false, le geste n'y paraît pas ; un
                texte, le geste y est abrégé ; absent, il y est en entier.
                Style bref, sans phrase (« Salut de la croix ») ; **mots**
                que cette fonction dit, *mots* qu'elle entend ;
     position : identifiant d'une position du plan (DONNEES_COMMUN.positions) ;
     voix     : pour le clergé, clé de DONNEES_COMMUN.voix ;
     texte    : premiers mots en latin de ce qui est dit ;
     livre    : où se trouve le texte ;
     niveau   : 'rubrique', 'usage' ou 'verifier' ;
     ref      : numéro du point dans A_VERIFIER.md (obligatoire si 'verifier') ;
     note     : précision facultative ;
     si       : condition facultative, par exemple
                { eveque: true }            seulement si l'évêque est présent ;
                { eveque: false }           seulement s'il est absent ;
                { avec: ['aspersion'] }     seulement si l'aspersion est cochée ;
                { sans: ['aspersion'] }     seulement si elle ne l'est pas ;
                { servantsMin: 2 }          à partir de 2 servants ;
                { servantsMax: 1 }          jusqu'à 1 servant ;
                { rolePresent: 'chapelain' } / { roleAbsent: 'chapelain' } ;
                { unDesRoles: ['naviculaire', 'porte-flambeau-1'] }  si l'un d'eux est présent ;
                { aucunDesRoles: [ … ] }    si aucun d'eux n'est présent.

   POUR CORRIGER UNE ACTION : modifier le texte entre apostrophes droites ;
   utiliser l'apostrophe typographique ’ dans le français.
   ========================================================================= */

var DONNEES_TYPES = DONNEES_TYPES || {};

DONNEES_TYPES.basse = {
  nom: 'Messe basse',
  nomCourt: 'Basse',
  redige: true,

  parties: [
    'sacristie-avant', 'entree', 'prieres-bas', 'introit-kyrie', 'gloria',
    'collecte', 'epitre', 'evangile', 'credo', 'offertoire', 'lavabo',
    'preface-sanctus', 'canon-avant', 'consecration', 'canon-fin',
    'pater-agnus', 'communion-pretre', 'communion-fideles', 'ablutions',
    'postcommunion', 'renvoi-benediction', 'dernier-evangile',
    'prieres-apres', 'retour-sacristie'
  ],

  /* Ordre chronologique des moments de chaque partie : le plan du chœur
     s’en sert pour placer tous les rôles au même instant. */
  moments: {
    'entree': ['depart', 'arrivee', 'reverence', 'calice', 'missel', 'descente'],
    'evangile': ['munda-cor', 'annonce', 'lecture', 'fin', 'retour'],
    'offertoire': ['debut', 'antienne', 'suscipe', 'burettes', 'calice', 'in-spiritu'],
    'lavabo': ['lavabo', 'retour-milieu', 'orate', 'suscipiat'],
    'communion-fideles': ['ciboire', 'misereatur', 'montee', 'ecce', 'communion-servants', 'communion-fideles', 'fin'],
    'ablutions': ['purification', 'ablutions', 'retour', 'missel', 'voile', 'fin']
  },

  configurations: {
    sansEveque: {
      clerge: ['celebrant'],
      placeEveque: null,
      facultatives: ['aspersion'],
      servantsMin: 1,
      servantsMax: 2,
      compositions: [
        { n: 1, roles: ['servant'], cumuls: {} },
        { n: 2, roles: ['servant-1', 'servant-2'], cumuls: {} }
      ],
      elementsPlan: []
    },
    avecEveque: {
      clerge: ['celebrant', 'eveque'],
      placeEveque: 'L’évêque diocésain assiste en rochet et mozette, à un prie-Dieu placé devant l’autel, légèrement du côté de l’Épître.',
      facultatives: ['aspersion'],
      servantsMin: 1,
      servantsMax: 3,
      compositions: [
        { n: 1, roles: ['servant'], cumuls: { 'servant': ['chapelain'] } },
        { n: 2, roles: ['servant', 'chapelain'], cumuls: {} },
        { n: 3, roles: ['servant-1', 'servant-2', 'chapelain'], cumuls: {} }
      ],
      elementsPlan: ['prie-dieu']
    }
  },

  remplacements: { 'servant': 'servant-1', 'servant-1': 'servant', 'servant-2': 'servant' },

  roles: {

    /* =====================================================================
       CÉLÉBRANT
       ===================================================================== */
    'celebrant': {
      resume: 'Le prêtre qui célèbre la messe. À la messe basse, il lit tout à l’autel, sans chant, assisté d’un servant (ou de deux). Il dit à voix haute ce que le servant et les fidèles doivent entendre, le reste en secret.',
      vetements: 'Soutane ; [[amict]], [[aube]], [[cordon]], [[manipule]], [[etole|étole]] croisée sur la poitrine, [[chasuble]] de la couleur du jour ; [[barrette]] pour aller à l’autel et en revenir.',
      objets: 'Le calice préparé ([[purificatoire]], [[patene|patène]] avec l’hostie, [[pale]], [[voile-calice|voile]], [[bourse]] contenant le [[corporal]]), tenu de la main gauche par le nœud, la main droite posée sur la bourse.',
      placeDebut: 'Sacristie.',
      attention: [
        'Révérence à l’autel : génuflexion si le Saint-Sacrement est au [[tabernacle]], sinon [[inclination-profonde|inclination profonde]] à la croix. En passant devant le milieu de l’autel, sur le marchepied, il incline la tête vers la croix ; après la consécration, il fait la génuflexion chaque fois qu’il découvre ou recouvre le calice, ou qu’il prend ou repose l’hostie.',
        'Trois niveaux de voix : voix haute pour ce que les assistants doivent entendre ; voix légèrement élevée pour quelques mots (*Orate, fratres*, *Nobis quoque peccatoribus*, *Domine, non sum dignus*) ; [[voix-secrete|en secret]] pour l’offertoire, le Canon et les prières de la communion.',
        'Pour *Dominus vobiscum*, il se tourne vers le peuple par sa droite et revient par le même côté ; pour *Orate, fratres* et la bénédiction, il achève le tour complet.',
        'De la consécration aux ablutions, il garde joints le pouce et l’index de chaque main, sauf pour toucher l’hostie.',
        'Le Gloria et le Credo ne se disent que si la messe du jour les comporte ; le psaume *Judica me* est omis aux messes du temps de la Passion.',
        'Il n’y a plus de Confiteor avant la communion des fidèles ; si une coutume locale le maintient, il faut le savoir à l’avance.',
        { si: { eveque: true }, texte: 'Il salue l’évêque en arrivant et en partant, ne baise pas le livre de l’évangile, reçoit l’instrument de paix et s’incline vers l’évêque avant de bénir le peuple du côté où il n’est pas.' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, tête découverte pendant la préparation et l’habillement.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant de s’habiller.', action: 'Il ouvre le [[missel]] à la messe du jour, la lit et dispose les signets.', fiche: false, position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Missel préparé.', action: 'Il se lave les mains.', fiche: false, position: 'sacristie', texte: 'Da, Domine, virtutem manibus meis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { signal: 'Mains lavées.', action: 'Il prépare le calice : purificatoire sur la coupe, patène avec une grande hostie, pale, voile, et par-dessus la bourse contenant le corporal.', fiche: 'Préparation du calice', position: 'sacristie', niveau: 'rubrique', note: 'Là où le sacristain prépare le calice, le célébrant vérifie qu’il est complet.' },
            { si: { avec: ['aspersion'] }, signal: 'Arrivé à la sacristie.', action: 'Avant de s’habiller, il porte le calice sur l’autel, étend le corporal au milieu, y place le calice voilé, dresse la bourse du côté de l’Évangile et ouvre le missel à l’introït ; ou il vérifie que le sacristain l’a fait.', fiche: 'Calice voilé sur l’autel, missel à l’introït', position: 'milieu-marchepied', niveau: 'usage' },
            { signal: 'Calice préparé.', action: 'Il prend l’[[amict]], en baise la croix, le pose d’abord sur la tête puis l’abaisse sur le cou et les épaules, et en noue les cordons.', fiche: false, position: 'sacristie', texte: 'Impone, Domine, capiti meo galeam salutis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { signal: 'Amict mis.', action: 'Il revêt l’[[aube]].', fiche: false, position: 'sacristie', texte: 'Dealba me, Domine…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { signal: 'Aube revêtue.', action: 'Il serre l’aube avec le [[cordon]].', fiche: false, position: 'sacristie', texte: 'Praecinge me, Domine, cingulo puritatis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, signal: 'Cordon noué.', action: 'Il baise la croix du [[manipule]] et le place sur l’avant-bras gauche.', fiche: false, position: 'sacristie', texte: 'Merear, Domine, portare manipulum…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, signal: 'Manipule placé.', action: 'Il baise la croix de l’[[etole|étole]], la pose sur le cou, la croise sur la poitrine et en fixe les extrémités avec le cordon.', fiche: false, position: 'sacristie', texte: 'Redde mihi, Domine, stolam immortalitatis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, signal: 'Étole croisée.', action: 'Il revêt la [[chasuble]].', fiche: false, position: 'sacristie', texte: 'Domine, qui dixisti: Jugum meum suave est…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique' },
            { si: { avec: ['aspersion'] }, signal: 'Cordon noué.', action: 'Sans prendre le manipule, il baise la croix de l’étole, la pose sur le cou et la croise sur la poitrine ; puis il revêt la [[chape]] de la couleur du jour, que le servant agrafe sur la poitrine.', fiche: 'Étole croisée et chape, sans manipule', position: 'sacristie', texte: 'Redde mihi, Domine, stolam immortalitatis…', voix: 'basse', livre: 'Missel, prières de la préparation à la messe', niveau: 'rubrique', note: 'Jamais de manipule avec la chape ; sans chape, il reste en aube et étole, sans chasuble ni manipule. La chasuble et le manipule sont préparés à la banquette.' },
            { si: { avec: ['aspersion'] }, signal: 'Il est habillé.', action: 'Il se couvre de la [[barrette]] et attend, mains jointes.', fiche: false, position: 'sacristie', niveau: 'usage' },
            { si: { sans: ['aspersion'] }, signal: 'Il est habillé.', action: 'Il se couvre de la [[barrette]], prend le calice de la main gauche par le nœud, pose la main droite sur la bourse et tient le calice élevé devant la poitrine.', fiche: 'Barrette ; calice en main', position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Le servant est prêt à la porte.', action: 'Il fait une [[inclination-tete|inclination de tête]] à la croix ou à l’image de la sacristie, puis suit le servant.', fiche: 'Salut de la croix', position: 'sacristie', niveau: 'rubrique' }
          ]
        },

        'entree': {
          posture: 'Debout ; tête couverte de la barrette en marchant, découverte au bas de l’autel.',
          position: 'bas-milieu',
          actions: [
            { si: { sans: ['aspersion'] }, moment: 'depart', signal: 'Le servant sort de la sacristie.', action: 'Il le suit d’un pas grave, les yeux baissés, le corps droit, tenant le calice devant la poitrine.', fiche: false, position: 'bas-milieu', niveau: 'rubrique' },
            { si: { avec: ['aspersion'] }, moment: 'depart', signal: 'Le servant sort de la sacristie.', action: 'Il le suit d’un pas grave, mains jointes, la barrette sur la tête.', fiche: false, position: 'bas-milieu', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivé au bas des marches, au milieu.', action: 'Il se découvre et donne la barrette au servant, qui se tient à sa droite.', fiche: 'Barrette au servant', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { avec: ['aspersion'], rolePresent: 'servant-1' }, moment: 'arrivee', signal: 'Arrivé au bas des marches, au milieu.', action: 'Il se découvre et remet la barrette au premier servant, qui se tient à sa droite.', fiche: 'Barrette au premier servant', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { avec: ['aspersion'], roleAbsent: 'servant-1' }, moment: 'arrivee', signal: 'Arrivé au bas des marches, au milieu.', action: 'Il se découvre et remet la barrette au servant, qui se tient à sa droite.', fiche: 'Barrette au servant', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Barrette remise.', action: 'Il se tourne vers l’évêque, à son [[prie-dieu]], le salue d’une [[inclination-profonde|inclination profonde]] et attend qu’il lui fasse signe de commencer.', fiche: 'Inclination profonde à l’évêque ; attendre son signe', position: 'bas-milieu', niveau: 'rubrique', note: 'Cette inclination profonde à l’évêque précède la révérence à l’autel ; une seconde inclination suit quand l’évêque donne le signal.' },
            { si: { eveque: false }, moment: 'reverence', signal: 'Barrette remise.', action: 'Il fait la révérence à l’autel : [[genuflexion]] [[in-plano|*in plano*]] si le Saint-Sacrement est au tabernacle ; sinon [[inclination-profonde|inclination profonde]] à la croix.', fiche: 'Révérence à l’autel', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Barrette remise ; l’évêque a donné le signal de commencer.', action: 'Il fait la révérence à l’autel : [[genuflexion]] [[in-plano|*in plano*]] si le Saint-Sacrement est au tabernacle ; sinon [[inclination-profonde|inclination profonde]] à la croix.', fiche: 'Révérence à l’autel', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, moment: 'calice', signal: 'Révérence faite.', action: 'Il monte au milieu de l’autel, pose le calice du côté de l’Évangile, tire le corporal de la bourse, le déplie au milieu de l’autel, dresse la bourse du côté de l’Évangile et place le calice voilé au milieu du corporal.', fiche: 'Calice côté Évangile, corporal déplié, calice au milieu', position: 'milieu-marchepied', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, moment: 'missel', signal: 'Calice placé.', action: 'Il va au [[coin-epitre|coin de l’Épître]], ouvre le missel à l’introït, revient au milieu et incline la tête vers la croix.', fiche: 'Missel ouvert ; inclination de tête à la croix, au milieu', position: 'coin-epitre-marchepied', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, moment: 'descente', signal: 'Missel ouvert.', action: 'Il se tourne par sa droite, descend au bas des marches, se retourne vers l’autel et fait la révérence (génuflexion *in plano* si le Saint-Sacrement est présent, sinon inclination profonde).', fiche: 'Descente ; révérence', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { avec: ['aspersion'] }, moment: 'calice', signal: 'Révérence faite.', action: 'Il s’agenouille sur la marche inférieure, au milieu, pour l’aspersion (voir « Aspersion de l’eau bénite »).', fiche: 'À genoux sur la marche inférieure : aspersion', position: 'bas-milieu', niveau: 'rubrique' }
          ]
        },

        'prieres-bas': {
          posture: 'Debout au bas des marches, au milieu, tête découverte, mains jointes devant la poitrine.',
          position: 'bas-milieu',
          actions: [
            { signal: 'Révérence faite.', action: 'Il se signe, la main gauche posée sous la poitrine, puis dit l’antienne.', fiche: false, position: 'bas-milieu', texte: 'In nomine Patris… — Introibo ad altare Dei.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le servant a répondu *Ad Deum qui laetificat…*', action: 'Il dit le psaume en alternant avec le servant ; il incline la tête vers la croix au *Gloria Patri*.', fiche: false, position: 'bas-milieu', texte: 'Judica me, Deus…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Psaume omis aux messes du temps de la Passion.' },
            { signal: 'Psaume achevé.', action: 'Il reprend l’antienne, puis se signe en disant *Adjutorium nostrum*.', fiche: false, position: 'bas-milieu', texte: 'Introibo ad altare Dei. — Adjutorium nostrum in nomine Domini.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le servant a répondu *Qui fecit caelum et terram*.', action: 'Profondément incliné, mains jointes, il dit le Confiteor ; à *mea culpa, mea culpa, mea maxima culpa*, il se frappe trois fois la poitrine de la main droite. Il reste incliné pendant le *Misereatur* du servant, répond *Amen* et se redresse.', fiche: '**Confiteor**, profondément incliné jusqu’à la fin du *Misereatur*', position: 'bas-milieu', texte: 'Confiteor Deo omnipotenti…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Au Confiteor.', action: 'Il dit « *tibi, pater* » au lieu de « *vobis, fratres* » et « *te, pater* » au lieu de « *vos, fratres* », en se tournant, profondément incliné, vers l’évêque.', fiche: '**Tibi, pater** et **te, pater** : incliné vers l’évêque', position: 'bas-milieu', voix: 'haute', texte: 'Confiteor…', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Le célébrant se tourne vers l’évêque pour dire ces mots.' },
            { signal: 'Le servant a dit son Confiteor.', action: 'Mains jointes, il dit *Misereatur vestri*, puis se signe en disant *Indulgentiam*.', fiche: '**Misereatur vestri** ; **Indulgentiam**, signe de croix', position: 'bas-milieu', texte: 'Misereatur vestri… — Indulgentiam, absolutionem…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le servant a répondu *Amen*.', action: '[[inclination-mediocre|Médiocrement incliné]], mains jointes, il dit les versets ; il se redresse pour *Dominus vobiscum*, en étendant et joignant les mains, puis dit *Oremus*.', fiche: 'Versets, médiocrement incliné', position: 'bas-milieu', texte: 'Deus, tu conversus… — Ostende nobis… — Domine, exaudi… — Dominus vobiscum. — Oremus.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Il a dit *Oremus*.', action: 'Avant de monter, il s’incline vers l’évêque.', fiche: 'Inclination de tête à l’évêque avant de monter', position: 'bas-milieu', niveau: 'usage' },
            { si: { eveque: false }, signal: 'Il a dit *Oremus*.', action: 'Mains jointes, il monte à l’autel en disant la prière.', fiche: false, position: 'milieu-marchepied', texte: 'Aufer a nobis…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Il a dit *Oremus* et s’est incliné vers l’évêque.', action: 'Mains jointes, il monte à l’autel en disant la prière.', fiche: false, position: 'milieu-marchepied', texte: 'Aufer a nobis…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Arrivé au milieu de l’autel.', action: 'Incliné, les mains jointes posées sur le bord de l’autel, il dit la prière ; à *quorum reliquiae hic sunt*, il pose les mains étendues sur l’autel de chaque côté et baise l’autel au milieu.', fiche: '**Oramus te**, incliné ; baiser de l’autel à **quorum reliquiae**', position: 'milieu-marchepied', texte: 'Oramus te, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'introit-kyrie': {
          posture: 'Debout à l’autel, tête découverte.',
          position: 'coin-epitre-marchepied',
          actions: [
            { signal: 'Il a baisé l’autel.', action: 'Il va au coin de l’Épître et se signe en commençant l’introït ; il incline la tête vers la croix au *Gloria Patri* ; il répète l’antienne.', fiche: 'Introït, signe de croix ; inclination de tête au **Gloria Patri**', position: 'coin-epitre-marchepied', texte: 'Introït du jour', voix: 'haute', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { signal: 'Introït achevé.', action: 'Il revient au milieu, mains jointes, et dit le Kyrie en alternant avec le servant (neuf invocations).', fiche: '**Kyrie**, au milieu', position: 'milieu-marchepied', texte: 'Kyrie, eleison…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'gloria': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Kyrie achevé.', action: 'Il étend les mains, les élève à la hauteur des épaules et les joint en commençant le Gloria ; il incline la tête à *Deo* ; il poursuit mains jointes, en inclinant la tête vers la croix à *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe* (deux fois) et *Suscipe deprecationem nostram* ; il se signe à *Cum Sancto Spiritu*.', fiche: 'Inclination de tête : **Deo**, **Adoramus te**, **Gratias agimus**, **Jesu Christe**, **Suscipe** ; signe de croix à la fin', position: 'milieu-marchepied', texte: 'Gloria in excelsis Deo…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'collecte': {
          posture: 'Debout ; mains étendues pendant les oraisons.',
          position: 'coin-epitre-marchepied',
          actions: [
            { signal: 'Gloria achevé (ou Kyrie, s’il n’y a pas de Gloria).', action: 'Il baise l’autel, se tourne vers le peuple par sa droite, dit *Dominus vobiscum* en étendant et joignant les mains, et se retourne par le même côté.', fiche: 'Baiser de l’autel ; **Dominus vobiscum**, vers le peuple', position: 'milieu-marchepied', texte: 'Dominus vobiscum.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Le servant a répondu *Et cum spiritu tuo*.', action: 'Il va au coin de l’Épître, dit *Oremus* en étendant et joignant les mains et en inclinant la tête vers la croix, puis dit la collecte, mains étendues ; à *Per Dominum nostrum Jesum Christum*, il joint les mains et incline la tête.', fiche: '**Oremus**, inclination de tête ; collecte, mains étendues', position: 'coin-epitre-marchepied', texte: 'Oremus. — Collecte du jour.', voix: 'haute', livre: 'Missel, Propre du jour', niveau: 'rubrique', note: 'S’il y a d’autres oraisons, il ne redit *Oremus* qu’avant la deuxième.' }
          ]
        },

        'epitre': {
          posture: 'Debout au coin de l’Épître, les mains posées sur le missel ou sur l’autel.',
          position: 'coin-epitre-marchepied',
          actions: [
            { signal: 'Oraisons achevées.', action: 'Il lit l’épître, les mains posées sur le missel ou sur l’autel.', fiche: false, position: 'coin-epitre-marchepied', texte: 'Épître du jour', voix: 'haute', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { signal: 'Le servant a répondu *Deo gratias*.', action: 'Il lit le graduel, puis l’alléluia et son verset, ou le trait, et la séquence s’il y en a une.', fiche: false, position: 'coin-epitre-marchepied', texte: 'Graduel du jour…', voix: 'haute', livre: 'Missel, Propre du jour', niveau: 'rubrique' }
          ]
        },

        'evangile': {
          posture: 'Debout ; profondément incliné au milieu pour *Munda cor meum*.',
          position: 'coin-evangile-marchepied',
          actions: [
            { moment: 'munda-cor', signal: 'Graduel (ou trait, ou séquence) achevé.', action: 'Il va au milieu, lève les yeux vers la croix puis, profondément incliné, mains jointes, dit les prières de préparation à l’évangile.', fiche: 'Yeux levés, puis **Munda cor meum**, profondément incliné', position: 'milieu-marchepied', texte: 'Munda cor meum… — Jube, Domine, benedicere. — Dominus sit in corde meo…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'annonce', signal: 'Le servant a posé le missel au coin de l’Évangile.', action: 'Il va au [[coin-evangile|coin de l’Évangile]] et, mains jointes, tourné vers le missel, dit *Dominus vobiscum* ; puis, en annonçant l’évangile, il trace du pouce droit un signe de croix sur le début du texte, puis sur son front, sa bouche et sa poitrine.', fiche: '**Dominus vobiscum**, mains jointes ; signe de croix sur le livre, puis front, bouche, poitrine', position: 'coin-evangile-marchepied', texte: 'Dominus vobiscum. — Sequentia (ou Initium) sancti Evangelii secundum N.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'lecture', signal: 'Le servant a répondu *Gloria tibi, Domine*.', action: 'Il lit l’évangile, mains jointes ; au nom de Jésus, il incline la tête vers le livre, et il fait la génuflexion si le texte le marque.', fiche: false, position: 'coin-evangile-marchepied', texte: 'Évangile du jour', voix: 'haute', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'fin', signal: 'Fin de l’évangile.', action: 'Il soulève le missel des deux mains et baise le début du texte en disant la prière.', fiche: 'Baiser du livre, **Per evangelica dicta**', position: 'coin-evangile-marchepied', texte: 'Per evangelica dicta deleantur nostra delicta.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true, rolePresent: 'chapelain' }, moment: 'fin', signal: 'Fin de l’évangile.', action: 'Il ne baise pas le livre et ne dit pas *Per evangelica dicta* : le chapelain porte le livre à baiser à l’évêque, qui dit la formule.', fiche: 'Ni baiser du livre, ni **Per evangelica dicta** (livre porté à l’évêque)', position: 'coin-evangile-marchepied', niveau: 'rubrique', note: 'Il ne baise pas le livre et ne dit pas la formule.' },
            { si: { eveque: true, roleAbsent: 'chapelain' }, moment: 'fin', signal: 'Fin de l’évangile.', action: 'Il ne baise pas le livre et ne dit pas *Per evangelica dicta* : le servant porte le livre à baiser à l’évêque, qui dit la formule.', fiche: 'Ni baiser du livre, ni **Per evangelica dicta** (livre porté à l’évêque)', position: 'coin-evangile-marchepied', niveau: 'rubrique', note: 'Il ne baise pas le livre et ne dit pas la formule.' },
            { si: { eveque: false }, moment: 'retour', signal: 'Évangile achevé.', action: 'Il ramène le missel vers le milieu, du côté de l’Évangile, près du corporal, et revient au milieu de l’autel.', fiche: 'Missel ramené près du corporal', position: 'milieu-marchepied', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'retour', signal: 'Évangile achevé ; le missel est rapporté à l’autel.', action: 'Il ramène le missel vers le milieu, du côté de l’Évangile, près du corporal, et revient au milieu de l’autel.', fiche: 'Missel ramené près du corporal', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'credo': {
          posture: 'Debout au milieu de l’autel ; génuflexion de *Et incarnatus est* à *homo factus est*.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Évangile achevé.', action: 'Il étend, élève et joint les mains en commençant le Credo et incline la tête à *Deum* ; il poursuit mains jointes, en inclinant la tête vers la croix à *Jesum Christum* et à *simul adoratur* ; de *Et incarnatus est* à *homo factus est*, il fait lentement la génuflexion, les mains posées sur l’autel ; il se signe à *Et vitam venturi saeculi*.', fiche: 'Inclination de tête : **Deum**, **Jesum Christum**, **simul adoratur** ; génuflexion : **Et incarnatus est** ; signe de croix à la fin', position: 'milieu-marchepied', texte: 'Credo in unum Deum…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'offertoire': {
          posture: 'Debout au milieu de l’autel ; au coin de l’Épître pour le vin et l’eau.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'debut', signal: 'Credo achevé (ou évangile, s’il n’y a pas de Credo).', action: 'Il baise l’autel, se tourne vers le peuple et dit *Dominus vobiscum* ; revenu vers l’autel, il dit *Oremus* en inclinant la tête vers la croix, puis lit l’antienne d’offertoire.', fiche: 'Baiser de l’autel ; **Dominus vobiscum** ; **Oremus** ; antienne', position: 'milieu-marchepied', texte: 'Dominus vobiscum. — Oremus. — Offertoire du jour.', voix: 'haute', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { moment: 'suscipe', signal: 'Antienne d’offertoire lue.', action: 'Il découvre le calice et remet le voile au servant (s’il n’y a personne pour le recevoir, il le plie lui-même et le pose du côté de l’Épître) ; il place le calice hors du corporal, du côté de l’Épître, prend la patène avec l’hostie, l’élève à la hauteur de la poitrine et dit la prière, les yeux d’abord levés puis baissés.', fiche: 'Calice découvert ; **Suscipe, sancte Pater**, patène élevée', position: 'milieu-marchepied', texte: 'Suscipe, sancte Pater…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { signal: 'Prière achevée.', action: 'Il trace avec la patène un signe de croix au-dessus du corporal, y dépose l’hostie, glisse la patène en partie sous le corporal du côté de l’Épître et la couvre du purificatoire.', fiche: 'Signe de croix avec la patène ; hostie sur le corporal, patène à demi dessous', position: 'milieu-marchepied', niveau: 'rubrique' },
            { si: { eveque: false }, moment: 'burettes', signal: 'Hostie déposée.', action: 'Il porte le calice au coin de l’Épître, l’essuie avec le purificatoire, reçoit du servant la burette de vin et en verse dans le calice ; il bénit d’un signe de croix la burette d’eau que présente le servant et en verse quelques gouttes.', fiche: 'Coin de l’Épître : vin ; eau bénite, quelques gouttes', position: 'coin-epitre-marchepied', texte: 'Deus, qui humanae substantiae…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: true }, moment: 'burettes', signal: 'Hostie déposée.', action: 'Il porte le calice au coin de l’Épître, l’essuie avec le purificatoire, reçoit du servant la burette de vin et en verse dans le calice ; il bénit d’un signe de croix la burette d’eau que présente le servant et en verse quelques gouttes.', fiche: 'Coin de l’Épître : vin ; eau bénite, quelques gouttes', position: 'coin-epitre-marchepied', texte: 'Deus, qui humanae substantiae…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'L’évêque ne bénit pas l’eau : c’est le célébrant qui la bénit.' },
            { moment: 'calice', signal: 'Eau versée.', action: 'Il revient au milieu, élève le calice à la hauteur des yeux en disant la prière, trace avec lui un signe de croix au-dessus du corporal, le pose au milieu derrière l’hostie et le couvre de la pale.', fiche: '**Offerimus**, calice élevé ; signe de croix avec le calice ; pale', position: 'milieu-marchepied', texte: 'Offerimus tibi, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'in-spiritu', signal: 'Calice couvert.', action: 'Médiocrement incliné, les mains jointes posées sur l’autel, il dit *In spiritu humilitatis* ; il se redresse, lève les yeux, étend et joint les mains et bénit l’hostie et le calice d’un signe de croix à *benedic*.', fiche: '**In spiritu humilitatis**, incliné ; bénédiction à **benedic**', position: 'milieu-marchepied', texte: 'In spiritu humilitatis… — Veni, sanctificator…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'lavabo': {
          posture: 'Debout au coin de l’Épître, puis au milieu de l’autel.',
          position: 'coin-epitre-marchepied',
          actions: [
            { moment: 'lavabo', signal: '*Veni, sanctificator* achevé.', action: 'Il va au coin de l’Épître ; le servant lui verse l’eau sur l’extrémité du pouce et de l’index de chaque main ; il dit le psaume, s’essuie avec le [[manuterge]] et incline la tête vers la croix au *Gloria Patri*.', fiche: 'Lavabo ; inclination de tête au **Gloria Patri**', position: 'coin-epitre-marchepied', texte: 'Lavabo inter innocentes manus meas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: '*Gloria Patri* omis au temps de la Passion.' },
            { moment: 'retour-milieu', signal: 'Psaume achevé.', action: 'Il revient au milieu, lève les yeux vers la croix puis, médiocrement incliné, les mains jointes posées sur l’autel, dit la prière.', fiche: '**Suscipe, sancta Trinitas**, au milieu, incliné', position: 'milieu-marchepied', texte: 'Suscipe, sancta Trinitas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'orate', signal: 'Prière achevée.', action: 'Il baise l’autel, se tourne vers le peuple, dit *Orate, fratres* en étendant et joignant les mains, puis achève la phrase en secret en se retournant vers l’autel par sa gauche, achevant ainsi le tour complet.', fiche: 'Baiser de l’autel ; **Orate, fratres**, tour complet', position: 'milieu-marchepied', texte: 'Orate, fratres…', voix: 'elevee', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'suscipiat', signal: 'Le servant a répondu *Suscipiat Dominus…*', action: 'Il répond *Amen* à voix basse.', fiche: false, position: 'milieu-marchepied', texte: 'Amen.', voix: 'basse', niveau: 'rubrique' }
          ]
        },

        'preface-sanctus': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { signal: '*Amen* dit après *Orate, fratres*.', action: 'Mains étendues, il dit la secrète (et les autres secrètes) ; il dit à voix haute la conclusion *Per omnia saecula saeculorum*.', fiche: 'Secrète, mains étendues ; conclusion à voix haute', position: 'milieu-marchepied', texte: 'Secrète du jour. — Per omnia saecula saeculorum.', voix: 'secret', livre: 'Missel, Propre du jour', niveau: 'rubrique', note: 'Seule la conclusion *Per omnia saecula saeculorum* est dite à voix haute.' },
            { signal: 'Le servant a répondu *Amen*.', action: 'Sans se tourner, il dit *Dominus vobiscum* ; il élève les mains à *Sursum corda* ; il les joint à *Gratias agamus* en levant les yeux et incline la tête à *Deo nostro* ; puis il dit la préface, mains étendues.', fiche: 'Dialogue de la préface, sans se tourner ; inclination de tête à **Deo nostro** ; préface', position: 'milieu-marchepied', texte: 'Dominus vobiscum. — Sursum corda. — Gratias agamus… — Vere dignum…', voix: 'haute', livre: 'Missel, Préfaces', niveau: 'rubrique' },
            { signal: 'Préface achevée.', action: 'Mains jointes, médiocrement incliné, il dit le Sanctus ; il se redresse et se signe à *Benedictus qui venit*.', fiche: '**Sanctus**, incliné ; signe de croix à **Benedictus**', position: 'milieu-marchepied', texte: 'Sanctus, Sanctus, Sanctus…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' }
          ]
        },

        'canon-avant': {
          posture: 'Debout au milieu de l’autel ; tout est dit en secret.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Sanctus achevé.', action: 'Il étend et élève les mains, lève les yeux vers la croix, les abaisse, joint les mains sur l’autel et, profondément incliné, commence le [[canon]] ; il baise l’autel, se redresse et trace trois signes de croix sur l’hostie et le calice à *haec dona, haec munera, haec sancta sacrificia illibata* ; il poursuit mains étendues.', fiche: '**Te igitur**, profondément incliné ; baiser de l’autel ; trois signes de croix', position: 'milieu-marchepied', texte: 'Te igitur…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Il arrive au Memento des vivants.', action: 'Il joint les mains à la hauteur du visage, prie un moment en silence pour ceux qu’il veut recommander, puis reprend mains étendues.', fiche: false, position: 'milieu-marchepied', texte: 'Memento, Domine…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Memento achevé.', action: 'Il dit le *Communicantes*, mains étendues, et joint les mains à *Per eumdem Christum*.', fiche: false, position: 'milieu-marchepied', texte: 'Communicantes…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: '*Communicantes* achevé.', action: 'Il étend les mains au-dessus de l’hostie et du calice, paumes vers le bas, le pouce droit croisé sur le gauche.', fiche: '**Hanc igitur**, mains étendues sur les oblats', position: 'milieu-marchepied', texte: 'Hanc igitur…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: '*Hanc igitur* achevé.', action: 'Il trace cinq signes de croix : trois sur l’hostie et le calice ensemble, puis un sur l’hostie et un sur le calice.', fiche: '**Quam oblationem**, cinq signes de croix : trois sur les oblats, un sur l’hostie, un sur le calice', position: 'milieu-marchepied', texte: 'Quam oblationem…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },

        'consecration': {
          posture: 'Debout au milieu de l’autel ; génuflexions simples, les mains posées sur l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { signal: '*Quam oblationem* achevé.', action: 'Il essuie au besoin le pouce et l’index sur le corporal, prend l’hostie, lève les yeux, incline la tête à *tibi gratias agens*, bénit l’hostie puis, incliné, les avant-bras appuyés sur l’autel, prononce distinctement les paroles de la consécration.', fiche: '**Qui pridie** : hostie en main ; yeux levés ; inclination de tête à **gratias agens** ; bénédiction ; consécration', position: 'milieu-marchepied', texte: 'Qui pridie quam pateretur… Hoc est enim Corpus meum.', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Paroles prononcées sur l’hostie.', action: 'Il fait la génuflexion et adore ; il élève l’hostie au-dessus de sa tête pour la montrer au peuple, la repose sur le corporal et fait de nouveau la génuflexion. Désormais il tient joints le pouce et l’index de chaque main.', fiche: 'Génuflexion, élévation, génuflexion ; pouce et index joints désormais', position: 'milieu-marchepied', niveau: 'rubrique' },
            { signal: 'Hostie reposée.', action: 'Il découvre le calice, prend le calice des deux mains, incline la tête à *tibi gratias agens*, le bénit, puis prononce les paroles de la consécration, le calice un peu soulevé.', fiche: '**Simili modo** : calice en main ; inclination de tête à **gratias agens** ; bénédiction ; consécration', position: 'milieu-marchepied', texte: 'Simili modo… Hic est enim Calix Sanguinis mei…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Paroles prononcées sur le calice.', action: 'Il repose le calice en disant *Haec quotiescumque feceritis*, fait la génuflexion, élève le calice au-dessus de sa tête, le repose, le couvre de la pale et fait la génuflexion.', fiche: 'Génuflexion, élévation, pale, génuflexion', position: 'milieu-marchepied', texte: 'Haec quotiescumque feceritis…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },

        'canon-fin': {
          posture: 'Debout au milieu de l’autel ; en secret, sauf trois mots.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Calice reposé, génuflexion faite.', action: 'Mains étendues, il dit *Unde et memores* et trace cinq signes de croix sur l’hostie et le calice à *hostiam puram…* ; il dit *Supra quae* mains étendues.', fiche: '**Unde et memores** ; cinq signes de croix à **hostiam puram**', position: 'milieu-marchepied', texte: 'Unde et memores… — Supra quae…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: '*Supra quae* achevé.', action: 'Profondément incliné, mains jointes sur l’autel, il dit *Supplices te rogamus* ; il baise l’autel à *ex hac altaris participatione*, se redresse, fait un signe de croix sur l’hostie, un sur le calice, puis se signe.', fiche: '**Supplices**, profondément incliné ; baiser de l’autel ; signes de croix : hostie, calice, soi', position: 'milieu-marchepied', texte: 'Supplices te rogamus…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: '*Supplices* achevé.', action: 'Mains jointes devant le visage, il prie un moment pour les défunts, puis poursuit mains étendues ; il incline la tête à *Per eumdem Christum*.', fiche: '**Memento** des défunts ; mains jointes, en silence ; inclination de tête à **Per eumdem Christum**', position: 'milieu-marchepied', texte: 'Memento etiam, Domine… — Ipsis, Domine…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Memento des défunts achevé.', action: 'Il se frappe la poitrine des trois derniers doigts de la main droite en disant les trois premiers mots, puis poursuit en secret.', fiche: false, position: 'milieu-marchepied', texte: 'Nobis quoque peccatoribus…', voix: 'elevee', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Il arrive à *Per quem haec omnia*.', action: 'Il trace trois signes de croix sur l’hostie et le calice ; il découvre le calice, fait la génuflexion, prend l’hostie et trace trois signes de croix au-dessus du calice, puis deux entre le calice et sa poitrine ; à *omnis honor et gloria*, il élève un peu ensemble le calice et l’hostie ; il repose l’hostie, couvre le calice et fait la génuflexion.', fiche: '**Per quem haec omnia** ; trois signes de croix ; calice découvert, génuflexion ; trois signes de croix, puis deux ; petite élévation ; pale, génuflexion', position: 'milieu-marchepied', texte: 'Per quem haec omnia… — Per ipsum, et cum ipso, et in ipso…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Génuflexion faite.', action: 'Les mains posées sur le corporal, il dit à voix haute la conclusion du Canon.', fiche: false, position: 'milieu-marchepied', texte: 'Per omnia saecula saeculorum.', voix: 'haute', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },

        'pater-agnus': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Le servant a répondu *Amen*.', action: 'Il dit *Oremus* en inclinant la tête, *Praeceptis salutaribus moniti* mains jointes, puis le Pater, mains étendues, les yeux fixés sur l’hostie.', fiche: 'Inclination de tête à **Oremus** ; **Pater**, mains étendues', position: 'milieu-marchepied', texte: 'Oremus. Praeceptis salutaribus moniti… — Pater noster…', voix: 'haute', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Le servant a répondu *Sed libera nos a malo*.', action: 'Il répond *Amen* en secret, prend la patène et dit *Libera nos* ; à *da propitius pacem*, il se signe avec la patène, la baise sur le bord et la glisse sous l’hostie.', fiche: '**Libera nos** ; signe de croix avec la patène, la baiser, la glisser sous l’hostie', position: 'milieu-marchepied', texte: 'Amen. — Libera nos, quaesumus, Domine…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Patène glissée sous l’hostie.', action: 'Il découvre le calice, fait la génuflexion, rompt l’hostie en deux au-dessus du calice et détache une parcelle de la moitié gauche ; il dit à voix haute *Per omnia saecula saeculorum* puis *Pax Domini sit semper vobiscum*, en traçant avec la parcelle trois signes de croix au-dessus du calice.', fiche: 'Génuflexion ; fraction ; trois signes de croix à **Pax Domini**', position: 'milieu-marchepied', texte: 'Per eumdem Dominum nostrum… — Per omnia saecula saeculorum. — Pax Domini sit semper vobiscum.', voix: 'haute', livre: 'Missel, Canon de la messe', niveau: 'rubrique', note: '*Per eumdem Dominum nostrum…* jusqu’à *Deus* se dit en secret pendant la fraction.' },
            { signal: 'Le servant a répondu *Et cum spiritu tuo*.', action: 'Il laisse tomber la parcelle dans le calice en disant la prière, couvre le calice et fait la génuflexion.', fiche: 'Parcelle dans le calice ; pale, génuflexion', position: 'milieu-marchepied', texte: 'Haec commixtio…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Génuflexion faite.', action: 'Médiocrement incliné, mains jointes, il dit l’Agnus Dei en se frappant la poitrine à *miserere nobis* (deux fois) et à *dona nobis pacem*.', fiche: '**Agnus Dei**, incliné, en se frappant la poitrine', position: 'milieu-marchepied', texte: 'Agnus Dei…', voix: 'haute', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Agnus Dei achevé.', action: 'Incliné, les mains jointes posées sur l’autel, il dit les trois oraisons avant la communion.', fiche: 'Trois oraisons, incliné', position: 'milieu-marchepied', texte: 'Domine Jesu Christe, qui dixisti… — Domine Jesu Christe, Fili Dei vivi… — Perceptio Corporis tui…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { si: { eveque: true, rolePresent: 'chapelain' }, signal: 'Première oraison (*Domine Jesu Christe, qui dixisti*) achevée.', action: 'Il baise l’autel, puis l’[[instrument-paix|instrument de paix]] que lui présente le chapelain, en disant *Pax tecum* ; on lui répond *Et cum spiritu tuo*. Il dit ensuite les deux autres oraisons.', fiche: 'Baiser de l’autel, puis de l’instrument de paix : **Pax tecum**', position: 'milieu-marchepied', texte: 'Pax tecum.', voix: 'basse', niveau: 'rubrique' },
            { si: { eveque: true, roleAbsent: 'chapelain' }, signal: 'Première oraison (*Domine Jesu Christe, qui dixisti*) achevée.', action: 'Il baise l’autel, puis l’[[instrument-paix|instrument de paix]] que lui présente le servant, en disant *Pax tecum* ; on lui répond *Et cum spiritu tuo*. Il dit ensuite les deux autres oraisons.', fiche: 'Baiser de l’autel, puis de l’instrument de paix : **Pax tecum**', position: 'milieu-marchepied', texte: 'Pax tecum.', voix: 'basse', niveau: 'rubrique' }
          ]
        },

        'communion-pretre': {
          posture: 'Debout au milieu de l’autel, légèrement incliné pour communier.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Oraisons achevées.', action: 'Il fait la génuflexion et dit *Panem caelestem accipiam* ; il prend les deux moitiés de l’hostie dans la main gauche, la patène dessous ; légèrement incliné, il se frappe trois fois la poitrine en disant *Domine, non sum dignus* (les quatre premiers mots à voix légèrement élevée, la suite en secret).', fiche: 'Génuflexion ; **Domine, non sum dignus**, trois fois', position: 'milieu-marchepied', texte: 'Panem caelestem accipiam… — Domine, non sum dignus…', voix: 'elevee', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Troisième *Domine, non sum dignus* achevé.', action: 'Il se signe avec l’hostie au-dessus de la patène en disant la formule et communie ; il demeure un moment recueilli.', fiche: 'Signe de croix avec l’hostie ; communion', position: 'milieu-marchepied', texte: 'Corpus Domini nostri Jesu Christi custodiat animam meam…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' },
            { signal: 'Après un moment de recueillement.', action: 'Il découvre le calice, fait la génuflexion, recueille avec la patène les parcelles du corporal et les fait tomber dans le calice ; il prend le calice, se signe avec lui et communie au précieux Sang avec la parcelle.', fiche: 'Génuflexion ; parcelles recueillies ; signe de croix avec le calice ; communion', position: 'milieu-marchepied', texte: 'Quid retribuam Domino… — Calicem salutaris accipiam… — Sanguis Domini nostri Jesu Christi…', voix: 'secret', livre: 'Missel, Canon de la messe', niveau: 'rubrique' }
          ]
        },

        'communion-fideles': {
          posture: 'Debout ; au rail de communion pour la distribuer.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'ciboire', signal: 'Il a communié au précieux Sang et des fidèles se présentent.', action: 'Il pose le calice sur le corporal, du côté de l’Épître, et le couvre de la pale ; il ouvre le [[tabernacle]], fait la génuflexion, en tire le [[ciboire]], le pose sur le corporal, le découvre et fait la génuflexion.', fiche: 'Pale ; tabernacle ouvert, génuflexion ; ciboire découvert, génuflexion', position: 'milieu-marchepied', niveau: 'rubrique' },
            { moment: 'misereatur', signal: 'Le servant a achevé le Confiteor.', action: 'Ayant tiré le ciboire du tabernacle, il fait la génuflexion, se tourne d’un quart vers le côté de l’Épître (vers sa droite), pose la main gauche sur l’autel et, la main droite sous la poitrine, dit *Misereatur vestri* ; puis, sans se tourner davantage vers les fidèles, il trace de la main droite un signe de croix en disant *Indulgentiam*. Il se retourne vers l’autel et fait la génuflexion.', fiche: 'Génuflexion ; **Misereatur vestri** ; **Indulgentiam**, signe de croix ; génuflexion', position: 'milieu-marchepied', texte: 'Misereatur vestri… — Indulgentiam, absolutionem et remissionem peccatorum vestrorum…', voix: 'haute', niveau: 'usage', note: 'Prières supprimées à cet endroit en 1960, mais maintenues par l’usage, notamment dans la plupart des paroisses de France.' },
            { moment: 'ecce', signal: 'Il a dit *Indulgentiam* et s’est retourné vers l’autel.', action: 'Il prend une hostie et la tient au-dessus du ciboire ; tourné vers le peuple, au milieu de l’autel, il dit *Ecce Agnus Dei*, puis trois fois *Domine, non sum dignus*.', fiche: '**Ecce Agnus Dei** ; **Domine, non sum dignus**, trois fois', position: 'milieu-marchepied', texte: 'Ecce Agnus Dei… — Domine, non sum dignus…', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'communion-servants', signal: 'Le servant est à genoux sur le bord du marchepied.', action: 'Il lui donne d’abord la communion, s’il communie, puis descend au [[rail-communion|rail de communion]] et la distribue en commençant du côté de l’Épître ; pour chacun, il trace avec l’hostie un signe de croix au-dessus du ciboire en disant la formule.', fiche: 'Communion du servant, puis des fidèles, depuis l’Épître', position: 'milieu-marchepied', texte: 'Corpus Domini nostri Jesu Christi custodiat animam tuam in vitam aeternam. Amen.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Le prêtre dit lui-même l’*Amen* final ; le communiant ne répond rien.', parcours: [{ moment: 'communion-fideles', position: 'rail-communion' }] },
            { moment: 'fin', signal: 'Communion distribuée.', action: 'Il remonte à l’autel, pose le ciboire sur le corporal et fait la génuflexion ; puis il fait tomber dans le calice les parcelles du [[plateau-communion|plateau de communion]] que lui présente le servant, couvre le ciboire, le remet au tabernacle, fait la génuflexion et ferme le tabernacle.', fiche: 'Ciboire posé, génuflexion ; ciboire au tabernacle, génuflexion', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'ablutions': {
          posture: 'Debout au milieu de l’autel, puis au coin de l’Épître.',
          position: 'milieu-marchepied',
          actions: [
            { moment: 'purification', signal: 'Communion achevée.', action: 'Restant au milieu de l’autel, il tend le calice vers le servant, monté à sa droite ; celui-ci y verse un peu de vin ; il dit la prière et prend cette [[purification]].', fiche: 'Au milieu : vin, purification', position: 'milieu-marchepied', texte: 'Quod ore sumpsimus…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'ablutions', signal: 'Purification prise.', action: 'Il va au coin de l’Épître et tient le pouce et l’index de chaque main au-dessus du calice ; le servant y verse le vin puis l’eau ; il dit la prière.', fiche: 'Coin de l’Épître : vin et eau sur les doigts', position: 'coin-epitre-marchepied', texte: 'Corpus tuum, Domine…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Ablutions versées.', action: 'Il revient au milieu, s’essuie les doigts avec le purificatoire, prend l’[[ablutions|ablution]], essuie la bouche et le calice, puis recouvre le calice : purificatoire, patène, pale, voile, et la bourse avec le corporal plié ; il le place au milieu de l’autel.', fiche: 'Au milieu : ablution ; calice essuyé et recouvert', position: 'milieu-marchepied', niveau: 'rubrique', note: 'Le servant vient à sa gauche lui donner le voile et la bourse.' }
          ]
        },

        'postcommunion': {
          posture: 'Debout au coin de l’Épître, puis au milieu de l’autel.',
          position: 'coin-epitre-marchepied',
          actions: [
            { signal: 'Calice recouvert et missel porté au coin de l’Épître.', action: 'Il va au coin de l’Épître et lit l’antienne de communion, mains jointes.', fiche: false, position: 'coin-epitre-marchepied', texte: 'Communion du jour', voix: 'haute', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { signal: 'Antienne lue.', action: 'Il revient au milieu, baise l’autel, se tourne et dit *Dominus vobiscum* ; revenu au missel, il dit *Oremus* et les postcommunions, mains étendues, comme les collectes.', fiche: 'Baiser de l’autel ; **Dominus vobiscum** ; postcommunions', position: 'coin-epitre-marchepied', texte: 'Dominus vobiscum. — Oremus. — Postcommunion du jour.', voix: 'haute', livre: 'Missel, Propre du jour', niveau: 'rubrique' },
            { signal: 'Postcommunions achevées.', action: 'Il ferme le missel et revient au milieu de l’autel.', fiche: 'Missel fermé', position: 'milieu-marchepied', niveau: 'rubrique' }
          ]
        },

        'renvoi-benediction': {
          posture: 'Debout au milieu de l’autel.',
          position: 'milieu-marchepied',
          actions: [
            { signal: 'Revenu au milieu.', action: 'Il baise l’autel, se tourne vers le peuple, dit *Dominus vobiscum* puis, mains jointes, *Ite, missa est*, et se retourne vers l’autel.', fiche: 'Baiser de l’autel ; **Dominus vobiscum** ; **Ite, missa est**', position: 'milieu-marchepied', texte: 'Dominus vobiscum. — Ite, missa est.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'On ne dit *Benedicamus Domino* (tourné vers l’autel) que si une autre action liturgique suit immédiatement la messe, par exemple une procession ; la bénédiction est alors omise.' },
            { signal: 'Le servant a répondu *Deo gratias*.', action: 'Incliné, les mains jointes posées sur l’autel, il dit la prière, puis baise l’autel.', fiche: '**Placeat**, incliné ; baiser de l’autel', position: 'milieu-marchepied', texte: 'Placeat tibi, sancta Trinitas…', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique' },
            { si: { eveque: false }, signal: 'Autel baisé, après *Ite, missa est*.', action: 'Il lève les yeux, étend, élève et joint les mains et incline la tête vers la croix en disant *Benedicat vos omnipotens Deus* ; il se tourne vers le peuple par sa droite et le bénit d’un seul signe de croix, la main gauche sous la poitrine, puis achève le tour et va au coin de l’Évangile.', fiche: '**Benedicat vos**, inclination de tête à la croix ; bénédiction, tour complet', position: 'milieu-marchepied', texte: 'Benedicat vos omnipotens Deus, Pater, et Filius, et Spiritus Sanctus.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Pas de bénédiction quand on a dit *Benedicamus Domino* : il va alors directement au coin de l’Évangile.' },
            { si: { eveque: true }, signal: 'Autel baisé, après *Ite, missa est*.', action: 'Il dit *Benedicat vos omnipotens Deus* en inclinant la tête vers la croix ; il se tourne alors vers l’évêque et lui fait une inclination profonde pour lui demander la permission de bénir ; sur un signe de l’évêque, il bénit le peuple du côté où l’évêque n’est pas (ici, du côté de l’Évangile), puis va au coin de l’Évangile.', fiche: '**Benedicat vos** ; inclination profonde à l’évêque ; bénédiction, sauf du côté de l’évêque', position: 'milieu-marchepied', texte: 'Benedicat vos omnipotens Deus, Pater, et Filius, et Spiritus Sanctus.', voix: 'haute', livre: 'Missel, Ordinaire de la messe', niveau: 'rubrique', note: 'Pas de bénédiction quand on a dit *Benedicamus Domino*.' }
          ]
        },

        'dernier-evangile': {
          posture: 'Debout au coin de l’Évangile ; génuflexion à *Et Verbum caro factum est*.',
          position: 'coin-evangile-marchepied',
          actions: [
            { signal: 'Arrivé au coin de l’Évangile.', action: 'Il dit *Dominus vobiscum* ; en annonçant l’évangile, il trace un signe de croix sur le [[canons-autel|canon d’autel]] (ou sur l’autel) puis sur son front, sa bouche et sa poitrine ; il lit le prologue de saint Jean, mains jointes.', fiche: '**Dominus vobiscum** ; signe de croix sur le canon d’autel, puis front, bouche, poitrine', position: 'coin-evangile-marchepied', texte: 'Dominus vobiscum. — Initium sancti Evangelii secundum Joannem. — In principio erat Verbum…', voix: 'haute', livre: 'Canon d’autel du côté de l’Évangile (Jn 1, 1-14)', niveau: 'rubrique' },
            { signal: 'Il arrive à *Et Verbum caro factum est*.', action: 'Il fait la génuflexion, les mains posées sur l’autel, puis achève la lecture.', fiche: 'Génuflexion à **Et Verbum caro factum est**', position: 'coin-evangile-marchepied', niveau: 'rubrique' },
            { signal: 'Le servant a répondu *Deo gratias*.', action: 'Il revient au milieu, incline la tête vers la croix, prend le calice de la main gauche, pose la droite sur la bourse et descend au bas des marches.', fiche: 'Inclination de tête à la croix ; calice en main, descente', position: 'bas-milieu', niveau: 'rubrique' }
          ]
        },

        'prieres-apres': {
          posture: 'À genoux sur la marche inférieure, au milieu, tête découverte.',
          position: 'bas-milieu',
          actions: [
            { signal: 'Arrivé au bas des marches.', action: 'Après la révérence à l’autel, il s’agenouille sur la marche inférieure et dit les [[prieres-leonines|prières après la messe]] avec les fidèles : trois *Ave Maria*, le *Salve Regina*, le verset *Ora pro nobis*, l’oraison et l’invocation à saint Michel.', fiche: 'Révérence ; prières, à genoux sur la marche inférieure', position: 'bas-milieu', texte: 'Ave Maria… — Salve Regina… — Ora pro nobis… — Deus, refugium nostrum… — Sancte Michael Archangele…', voix: 'haute', livre: 'Carton ou feuillet des prières après la messe basse', niveau: 'rubrique' },
            { signal: 'Invocation à saint Michel achevée.', action: 'Il dit trois fois *Cor Jesu sacratissimum* ; les fidèles répondent *Miserere nobis*.', fiche: false, position: 'bas-milieu', texte: 'Cor Jesu sacratissimum.', voix: 'haute', niveau: 'usage' },
            { signal: 'Pendant ces prières.', action: 'Le calice est tenu devant lui, ou posé là où c’est l’usage.', fiche: false, position: 'bas-milieu', niveau: 'usage' }
          ]
        },

        'retour-sacristie': {
          posture: 'Debout ; tête couverte de la barrette en marchant.',
          position: 'sacristie',
          actions: [
            { si: { eveque: true }, signal: 'Prières achevées.', action: 'Il se lève, se tourne vers l’évêque et lui fait une inclination profonde.', fiche: 'Inclination profonde à l’évêque', position: 'bas-milieu', niveau: 'rubrique', note: 'La révérence à l’évêque précède la révérence à l’autel au bas des degrés.' },
            { si: { eveque: true }, signal: 'Évêque salué.', action: 'Il attend, au bas des degrés, que l’évêque se soit retiré.', fiche: 'Attendre le départ de l’évêque', position: 'bas-milieu', niveau: 'usage' },
            { si: { eveque: false }, signal: 'Prières achevées.', action: 'Il se lève, fait la révérence à l’autel (génuflexion *in plano* si le Saint-Sacrement est présent, sinon inclination profonde), reçoit la barrette du servant, se couvre et suit le servant.', fiche: 'Révérence ; barrette', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Prières achevées ; l’évêque s’est retiré.', action: 'Il se lève, fait la révérence à l’autel (génuflexion *in plano* si le Saint-Sacrement est présent, sinon inclination profonde), reçoit la barrette du servant, se couvre et suit le servant.', fiche: 'Révérence ; barrette', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { rolePresent: 'servant-1' }, signal: 'Arrivé à la sacristie.', action: 'Il incline la tête vers la croix avec les servants, pose le calice et se découvre.', fiche: 'Salut de la croix ; calice posé', position: 'sacristie', niveau: 'rubrique' },
            { si: { roleAbsent: 'servant-1' }, signal: 'Arrivé à la sacristie.', action: 'Il incline la tête vers la croix avec le servant, pose le calice et se découvre.', fiche: 'Salut de la croix ; calice posé', position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Le servant dit *Jube, domne, benedicere*.', action: 'Il le bénit d’un signe de croix en disant la formule.', fiche: 'Bénédiction du servant', position: 'sacristie', texte: 'Benedictio Dei omnipotentis, Patris et Filii et Spiritus Sancti, descendat super vos et maneat semper.', voix: 'haute', niveau: 'usage' },
            { signal: 'Bénédiction donnée.', action: 'Il quitte les ornements dans l’ordre inverse : chasuble, étole, manipule, cordon, aube, amict ; puis il fait son action de grâces.', fiche: 'Action de grâces', position: 'sacristie', livre: 'Missel, action de grâces après la messe', niveau: 'rubrique' }
          ]
        }
      }
    },

    /* =====================================================================
       SERVANT (seul)
       ===================================================================== */
    'servant': {
      resume: 'Le servant de messe basse répond au célébrant au nom des fidèles, transporte le missel, présente les burettes et l’eau du lavabo, sonne la clochette et aide à la communion. Un seul servant est ce que suppose la rubrique de la messe basse.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Aucun en entrant. Il trouve à la [[credence|crédence]] les [[burettes]], le bassin du lavabo, le [[manuterge]], la [[clochette]] et la [[plateau-communion|plateau de communion]].',
      placeDebut: 'Sacristie, près de la porte, devant le célébrant.',
      attention: [
        'Règle de place : il se tient toujours du côté opposé au missel — côté Évangile jusqu’à l’épître, côté Épître de l’évangile aux ablutions, côté Évangile ensuite.',
        'Chaque fois qu’il passe devant le milieu de l’autel, il fait la [[genuflexion|génuflexion]] [[in-plano|*in plano*]], jamais sur les marches, même en portant le missel.',
        'Il ne répond qu’une fois la phrase du prêtre achevée ; à *Orate, fratres*, il attend que le célébrant se soit retourné vers l’autel.',
        'Aux burettes, toujours le vin d’abord, puis l’eau ; aux ablutions, le vin puis l’eau.',
        'Burettes : baiser la burette avant de la présenter au célébrant et quand on la reprend ; toujours la présenter de la main droite, et reprendre la burette de vin de la main gauche.',
        'Pas de Confiteor avant la communion des fidèles, sauf coutume locale connue à l’avance.',
        { si: { eveque: true, rolePresent: 'chapelain' }, texte: 'À la fin de la messe, l’évêque se retire avant le célébrant ; le servant attend à sa place.' },
        { si: { eveque: true, roleAbsent: 'chapelain' }, texte: 'À la fin de la messe, l’évêque se retire avant le célébrant ; le servant attend à sa place. C’est lui qui porte le livre et l’instrument de paix à l’évêque (voir « Fonctions cumulées »).' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.',
          position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée du célébrant.', action: 'Il revêt la soutane et le surplis.', fiche: false, position: 'sacristie', niveau: 'rubrique' },
            { signal: 'Habillé.', action: 'Il vérifie à la crédence les burettes de vin et d’eau, le bassin du lavabo et le manuterge, la clochette (souvent posée sur la marche inférieure, côté Épître) et le [[plateau-communion|plateau de communion]].', fiche: 'Crédence : burettes, bassin, manuterge, clochette, plateau', position: 'credence', niveau: 'usage', note: 'Là où le sacristain prépare tout, le servant vérifie seulement.' },
            { signal: 'Crédence prête.', action: 'Il allume les deux cierges de l’autel, d’abord celui du côté de l’Épître, puis celui du côté de l’Évangile, en faisant la génuflexion *in plano* au milieu en passant.', fiche: 'Cierges : côté Épître, puis côté Évangile', position: 'marche-inf-epitre', niveau: 'usage', note: 'Deux cierges à la messe basse : rubrique. Ordre d’allumage : usage.' },
            { si: { avec: ['aspersion'] }, signal: 'Cierges allumés.', action: 'Il pose sur la marche inférieure, au milieu, côté Épître, le [[benitier|bénitier]] rempli d’eau bénite avec l’aspersoir ; il dépose à la banquette la chasuble et le manipule du célébrant et l’aide à revêtir la chape.', fiche: 'Bénitier sur la marche inférieure, côté Épître ; chasuble et manipule à la banquette', position: 'marche-inf-epitre', niveau: 'usage', note: 'Bénitier posé sur les marches avant la messe.' },
            { signal: 'Cierges allumés.', action: 'Il vérifie que le missel est sur son pupitre au coin de l’Épître, fermé, et que les [[canons-autel|canons d’autel]] sont en place.', fiche: 'Missel et canons d’autel', position: 'coin-epitre-marches', niveau: 'usage' },
            { signal: 'Le célébrant a fini de s’habiller.', action: 'Il se tient près de la porte et s’incline vers la croix de la sacristie en même temps que le célébrant.', fiche: false, position: 'sacristie', niveau: 'usage' }
          ]
        },

        'entree': {
          posture: 'Debout ; mains jointes en marchant.',
          position: 'bas-epitre',
          actions: [
            { si: { sans: ['aspersion'] }, moment: 'depart', signal: 'Le célébrant a salué la croix de la sacristie.', action: 'Il marche devant lui jusqu’à l’autel, mains jointes, d’un pas mesuré.', fiche: 'Ouvrir la marche, mains jointes', position: 'bas-milieu', niveau: 'rubrique' },
            { si: { sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la droite du célébrant, reçoit la barrette (en baisant la barrette puis la main du célébrant là où c’est l’usage) et fait la génuflexion *in plano* pendant que le célébrant fait la révérence.', fiche: 'Barrette reçue, à droite ; génuflexion *in plano*', position: 'bas-epitre', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, moment: 'depart', signal: 'Le célébrant a salué la croix de la sacristie.', action: 'Il marche devant lui, mains jointes ; au bas des marches, il se place à sa droite, reçoit la barrette, fait la génuflexion *in plano* avec lui et va la poser sur la banquette ; puis il revient prendre le bénitier posé sur la marche et s’agenouille à la droite du célébrant pour l’aspersion.', fiche: 'Barrette reçue, génuflexion *in plano* ; barrette à la banquette ; bénitier, à genoux à sa droite', position: 'bas-epitre', niveau: 'usage' },
            { si: { eveque: true }, moment: 'reverence', signal: 'Génuflexion faite.', action: 'Il salue l’évêque d’une inclination de tête.', fiche: 'Inclination de tête à l’évêque', position: 'bas-epitre', niveau: 'usage' },
            { si: { sans: ['aspersion'] }, moment: 'calice', signal: 'Le célébrant monte à l’autel.', action: 'Il porte la barrette à la [[banquette]], revient au milieu (génuflexion *in plano*) et s’agenouille *in plano* du côté de l’Évangile, en attendant que le célébrant redescende.', fiche: 'Barrette à la banquette ; génuflexion au milieu ; à genoux côté Évangile', position: 'bas-evangile', niveau: 'rubrique' }
          ]
        },

        'prieres-bas': {
          posture: 'À genoux *in plano*, à gauche du célébrant et un peu en arrière, mains jointes.',
          position: 'bas-evangile',
          actions: [
            { signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'Il se signe avec lui, puis répond à l’antienne et au psaume ; il incline la tête au *Gloria Patri*.', fiche: 'Signe de croix ; inclination de tête au *Gloria Patri*', position: 'bas-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant dit *Adjutorium nostrum*.', action: 'Il se signe et répond *Qui fecit caelum et terram*.', fiche: 'Signe de croix ; **Qui fecit caelum et terram**', position: 'bas-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant achève son Confiteor (*… orare pro me ad Dominum Deum nostrum*).', action: 'Un peu incliné et tourné vers le célébrant, il dit *Misereatur tui*.', fiche: '**Misereatur tui**, tourné vers lui', position: 'bas-evangile', niveau: 'rubrique' },
            { si: { eveque: false }, signal: 'Le célébrant a répondu *Amen* et s’est redressé.', action: 'Profondément incliné, il dit le Confiteor ; il se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater* ; il se frappe trois fois la poitrine à *mea culpa, mea culpa, mea maxima culpa* ; il reste incliné pendant le *Misereatur vestri* et répond *Amen*.', fiche: '**Confiteor**, profondément incliné jusqu’à la fin du *Misereatur* ; vers lui à **tibi, pater** et **te, pater** ; **Amen**', position: 'bas-evangile', niveau: 'rubrique' },
            { si: { eveque: true }, signal: 'Le célébrant a répondu *Amen* et s’est redressé.', action: 'Profondément incliné, il dit le Confiteor ; il se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater* ; il se frappe trois fois la poitrine à *mea culpa, mea culpa, mea maxima culpa* ; il reste incliné pendant le *Misereatur vestri* et répond *Amen*.', fiche: '**Confiteor**, profondément incliné jusqu’à la fin du *Misereatur* ; vers lui à **tibi, pater** et **te, pater** ; **Amen**', position: 'bas-evangile', niveau: 'rubrique', note: 'Il se tourne vers le célébrant, non vers l’évêque.' },
            { signal: 'Le célébrant dit *Indulgentiam*.', action: 'Il se redresse, se signe et répond *Amen* ; il s’incline médiocrement pendant les versets *Deus, tu conversus…* et y répond.', fiche: 'Se redresser, signe de croix, **Amen** ; versets, médiocrement incliné', position: 'bas-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant dit *Oremus* et monte à l’autel.', action: 'Il soulève légèrement le bas de l’aube du célébrant à la première marche, puis s’agenouille sur la marche inférieure, côté Évangile.', fiche: 'Aube soulevée ; à genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },

        'introit-kyrie': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant commence l’introït et se signe.', action: 'Il se signe avec lui ; il incline la tête au *Gloria Patri*.', fiche: 'Signe de croix ; inclination de tête au *Gloria Patri*', position: 'marche-inf-evangile', niveau: 'usage' },
            { signal: 'Le célébrant, revenu au milieu, dit *Kyrie, eleison*.', action: 'Il répond en alternant : *Kyrie, eleison* ; *Christe, eleison* ; *Christe, eleison* ; *Kyrie, eleison*.', fiche: '**Kyrie, eleison**, en alternance', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },

        'gloria': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant récite le Gloria.', action: 'Il incline la tête quand le célébrant l’incline (*Deo*, *Adoramus te*, *Gratias agimus tibi*, *Jesu Christe*, *Suscipe deprecationem nostram*) et se signe à *Cum Sancto Spiritu*.', fiche: 'Inclinations avec lui ; signe de croix à *Cum Sancto Spiritu*', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },

        'collecte': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant, tourné vers le peuple, dit *Dominus vobiscum*.', action: 'Il répond *Et cum spiritu tuo*.', fiche: '**Et cum spiritu tuo**', position: 'marche-inf-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant conclut chaque oraison (*… per omnia saecula saeculorum*).', action: 'Il répond *Amen*.', fiche: '**Amen**', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },

        'epitre': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant s’arrête à la fin de l’épître.', action: 'Il répond *Deo gratias*.', fiche: '**Deo gratias**', position: 'marche-inf-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant lit le graduel.', action: 'Il se lève, va au milieu, fait la génuflexion *in plano*, puis se tient debout au bas des marches du côté de l’Épître, prêt à prendre le missel.', fiche: 'Génuflexion au milieu ; debout au bas des marches, côté Épître', position: 'bas-cote-epitre', niveau: 'rubrique' }
          ]
        },

        'evangile': {
          posture: 'Debout.',
          position: 'bas-cote-epitre',
          actions: [
            { moment: 'munda-cor', signal: 'Le célébrant quitte le coin de l’Épître pour aller au milieu (*Munda cor meum*).', action: 'Il monte au coin de l’Épître, prend le missel avec son pupitre, descend au bas des marches, fait la génuflexion au milieu, *in plano*, monte au coin de l’Évangile et pose le missel de biais, ouvert, tourné vers le milieu de l’autel.', fiche: 'Missel au coin de l’Évangile (génuflexion au milieu)', position: 'coin-evangile-marches', niveau: 'rubrique' },
            { moment: 'annonce', signal: 'Missel posé.', action: 'Il reste debout près du missel, sur la marche supérieure ; il répond *Et cum spiritu tuo*, puis *Gloria tibi, Domine*, en traçant du pouce un petit signe de croix sur son front, sa bouche et sa poitrine.', fiche: 'Près du missel : **Et cum spiritu tuo** ; trois petits signes de croix, **Gloria tibi, Domine**', position: 'coin-evangile-marches', niveau: 'rubrique' },
            { moment: 'lecture', signal: 'Le célébrant commence la lecture de l’évangile.', action: 'Il descend, passe au côté de l’Épître en faisant la génuflexion au milieu, *in plano*, et s’y tient debout au bas des marches, tourné vers le célébrant, jusqu’à la fin de l’évangile.', fiche: 'Génuflexion au milieu ; debout côté Épître, tourné vers lui', position: 'bas-cote-epitre', niveau: 'usage', note: 'Le servant se tient du côté opposé au missel ; il y répond *Laus tibi, Christe*.' },
            { moment: 'lecture', signal: 'Le célébrant prononce le saint nom de Jésus.', action: 'Il incline la tête.', fiche: false, position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'fin', signal: 'Fin de l’évangile.', action: 'Il répond *Laus tibi, Christe*, puis s’agenouille sur la marche inférieure, côté Épître.', fiche: '**Laus tibi, Christe** ; à genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },

        'credo': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant récite le Credo.', action: 'Il incline la tête quand le célébrant l’incline ; de *Et incarnatus est* à *homo factus est*, il s’incline profondément ; il se signe à la fin.', fiche: 'Inclinations avec lui, inclination profonde à *Et incarnatus est* ; signe de croix à la fin', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },

        'offertoire': {
          posture: 'À genoux, puis debout au coin de l’Épître.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'debut', signal: 'Le célébrant, tourné vers le peuple, dit *Dominus vobiscum*.', action: 'Il répond *Et cum spiritu tuo*.', fiche: '**Et cum spiritu tuo**', position: 'marche-inf-epitre', niveau: 'rubrique' },
            { moment: 'antienne', signal: 'Le célébrant lit l’antienne d’offertoire.', action: 'Il se lève et monte au coin de l’Épître.', fiche: 'Debout, au coin de l’Épître', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'suscipe', signal: 'Le célébrant découvre le calice et lui tend le voile.', action: 'Il reçoit le [[voile-calice|voile du calice]], le plie en trois et le pose sur l’autel, du côté de l’Épître, hors du corporal.', fiche: 'Voile plié, posé sur l’autel, côté Épître', position: 'coin-epitre-marches', niveau: 'usage', note: 'Le célébrant plie le voile, ou le donne à plier au servant, et le laisse sur l’autel du côté de l’Épître.' },
            { moment: 'suscipe', signal: 'Voile posé.', action: 'Il prend à la crédence la burette de vin de la main droite et celle d’eau de la main gauche, et monte se tenir au coin de l’Épître, face au célébrant.', fiche: 'Vin à droite, eau à gauche', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { moment: 'burettes', signal: 'Le célébrant arrive au coin de l’Épître avec le calice.', action: 'Il baise la burette de vin et la présente de la main droite, l’anse tournée vers le célébrant ; il passe aussitôt la burette d’eau dans la main droite.', fiche: 'Vin de la main droite, avec baiser', position: 'coin-epitre-marches', niveau: 'usage', note: 'Présenter le vin puis l’eau : rubrique. Baiser des burettes et main droite : usage courant.' },
            { moment: 'burettes', signal: 'Le célébrant lui rend la burette de vin.', action: 'Il la reprend de la main gauche et la baise ; puis il baise la burette d’eau et la présente de la main droite ; il incline la tête quand le célébrant bénit l’eau.', fiche: 'Vin repris ; eau de la main droite, avec baiser ; inclination de tête à la bénédiction', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'calice', signal: 'Le célébrant lui rend la burette d’eau.', action: 'Il la reprend et la baise, puis il reporte les burettes à la crédence, pose celle de vin, garde celle d’eau et prend le bassin du lavabo et le manuterge.', fiche: 'Burettes rapportées ; eau, bassin, manuterge', position: 'credence', niveau: 'usage' }
          ]
        },

        'lavabo': {
          posture: 'Debout au coin de l’Épître, puis à genoux sur la marche inférieure, côté Épître.',
          position: 'coin-epitre-marches',
          actions: [
            { moment: 'lavabo', signal: 'Le célébrant revient au coin de l’Épître après *Veni, sanctificator*.', action: 'Tenant le bassin de la main gauche, la burette d’eau de la main droite et le manuterge sur l’avant-bras gauche, il verse lentement l’eau sur l’extrémité des doigts du célébrant, puis lui présente le manuterge.', fiche: 'Eau sur les doigts, puis manuterge', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { moment: 'retour-milieu', signal: 'Le célébrant rend le manuterge.', action: 'Il incline la tête vers lui, rapporte le tout à la crédence et s’agenouille sur la marche inférieure, côté Épître.', fiche: 'Inclination de tête ; à genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' },
            { moment: 'suscipiat', signal: 'Le célébrant a dit *Orate, fratres* et s’est retourné vers l’autel.', action: 'Il répond *Suscipiat Dominus sacrificium…*', fiche: '**Suscipiat Dominus sacrificium…**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },

        'preface-sanctus': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant dit *Per omnia saecula saeculorum* à voix haute.', action: 'Il répond *Amen*, puis *Et cum spiritu tuo*, *Habemus ad Dominum*, *Dignum et justum est*.', fiche: '**Amen**, puis réponses de la préface', position: 'marche-inf-epitre', niveau: 'rubrique' },
            { signal: 'Le célébrant s’incline et dit *Sanctus*.', action: 'Il agite la [[clochette]], le plus souvent trois fois.', fiche: 'Trois coups de clochette', position: 'marche-inf-epitre', niveau: 'rubrique', note: 'Sonnerie au Sanctus : rubrique. Nombre de coups : usage.' }
          ]
        },

        'canon-avant': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant étend les mains au-dessus du calice (*Hanc igitur*).', action: 'Là où c’est l’usage, il donne un coup de clochette pour avertir les fidèles.', fiche: 'Un coup de clochette, si c’est l’usage', position: 'marche-inf-epitre', niveau: 'usage' },
            { signal: 'Le célébrant trace des signes de croix sur les oblats (*Quam oblationem*).', action: 'Il prend la clochette, monte et s’agenouille sur le bord du [[marchepied]], à droite du célébrant et un peu en arrière.', fiche: 'Clochette ; à genoux sur le bord du marchepied, à sa droite', position: 'marchepied-droite', niveau: 'rubrique' }
          ]
        },

        'consecration': {
          posture: 'À genoux sur le bord du marchepied, à droite du célébrant et un peu en arrière.',
          position: 'marchepied-droite',
          actions: [
            { signal: 'Le célébrant, ayant prononcé les paroles de la consécration sur l’hostie, fait la génuflexion.', action: 'Il donne un coup de clochette.', fiche: 'Un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique', note: 'La rubrique demande de sonner trois fois à chaque élévation, ou sans interruption ; la répartition génuflexion – élévation – génuflexion est l’usage le plus répandu.' },
            { signal: 'Le célébrant élève l’hostie.', action: 'De la main gauche, il soulève légèrement le bas de la chasuble ; de la main droite, il donne un coup de clochette. Il regarde l’hostie.', fiche: 'Chasuble soulevée ; un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Le célébrant repose l’hostie et fait la génuflexion.', action: 'Il lâche la chasuble et donne un coup de clochette.', fiche: 'Un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Le célébrant, ayant prononcé les paroles de la consécration sur le calice, fait la génuflexion.', action: 'Il donne un coup de clochette.', fiche: 'Un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Le célébrant élève le calice.', action: 'Il soulève de nouveau le bas de la chasuble et donne un coup de clochette.', fiche: 'Chasuble soulevée ; un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Le célébrant repose le calice, le couvre de la pale et fait la génuflexion.', action: 'Il lâche la chasuble et donne un coup de clochette.', fiche: 'Un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Le célébrant s’est relevé et poursuit le Canon (*Unde et memores*).', action: 'Il se lève, redescend, remet la clochette à sa place et s’agenouille sur la marche inférieure, côté Épître.', fiche: 'À genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },

        'canon-fin': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant dit *Per omnia saecula saeculorum* à voix haute.', action: 'Il répond *Amen*.', fiche: '**Amen**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },

        'pater-agnus': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant achève le Pater (*… Et ne nos inducas in tentationem*).', action: 'Il répond *Sed libera nos a malo*.', fiche: '**Sed libera nos a malo**', position: 'marche-inf-epitre', niveau: 'rubrique' },
            { signal: '*Per omnia saecula saeculorum* puis *Pax Domini sit semper vobiscum*.', action: 'Il répond *Amen*, puis *Et cum spiritu tuo*.', fiche: '**Amen** ; **Et cum spiritu tuo**', position: 'marche-inf-epitre', niveau: 'rubrique' },
            { signal: 'Le célébrant dit l’Agnus Dei.', action: 'Il se frappe la poitrine trois fois avec lui.', fiche: 'Se frapper la poitrine, trois fois', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },

        'communion-pretre': {
          posture: 'À genoux sur la marche inférieure, côté Épître.',
          position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant dit *Domine, non sum dignus* en se frappant la poitrine.', action: 'Il sonne la clochette une fois à chacun des trois *Domine, non sum dignus*.', fiche: 'Un coup de clochette, trois fois', position: 'marche-inf-epitre', niveau: 'usage' },
            { signal: 'Le célébrant communie à l’hostie, et le servant ou des fidèles vont communier.', action: 'Il se lève, va à la crédence, y pose la clochette si elle n’y est pas déjà, prend le [[plateau-communion|plateau de communion]] et revient s’agenouiller à sa place.', fiche: 'Plateau, s’il y a des communiants ; à genoux', position: 'credence', niveau: 'usage' },
            { signal: 'Le célébrant communie au précieux Sang, et des fidèles vont communier.', action: 'Profondément incliné, à sa place, il dit le Confiteor comme au début de la messe (avec *tibi, pater* et *te, pater*), en se frappant trois fois la poitrine ; il reste incliné.', fiche: '**Confiteor**, profondément incliné', position: 'marche-inf-epitre', niveau: 'usage', note: 'Supprimé à cet endroit en 1960, mais maintenu par l’usage, notamment dans la plupart des paroisses de France.' },
            { signal: 'Le célébrant communie au précieux Sang, et personne ne va communier.', action: 'Il se lève et va à la crédence prendre les burettes pour la purification (voir « Purification et ablutions »).', fiche: 'Burettes à la crédence', position: 'credence', niveau: 'rubrique', horsPlan: true }
          ]
        },

        'communion-fideles': {
          posture: 'À genoux ; puis à genoux sur le bord du marchepied pour communier ; debout au rail de communion.',
          position: 'marche-inf-epitre',
          actions: [
            { moment: 'misereatur', signal: 'Le célébrant, tourné vers le peuple, dit *Misereatur vestri*, puis *Indulgentiam*.', action: 'Toujours incliné, il répond *Amen* ; à *Indulgentiam*, il se redresse, se signe et répond *Amen*.', fiche: '**Amen** ; signe de croix, **Amen**', position: 'marche-inf-epitre', niveau: 'usage' },
            { moment: 'montee', signal: 'Il a répondu *Amen* à *Indulgentiam*.', action: 'Le plateau en main, il se lève, va au milieu, fait la génuflexion *in plano*, monte sur le marchepied et s’agenouille sur son bord, devant le célébrant ou du côté de l’Épître.', fiche: 'Plateau ; génuflexion au milieu ; à genoux sur le bord du marchepied', position: 'marchepied-droite', niveau: 'usage' },
            { moment: 'ecce', signal: 'Le célébrant, tourné vers le peuple, dit *Ecce Agnus Dei*, puis *Domine, non sum dignus*.', action: 'Il dit lui aussi trois fois, à voix basse, *Domine, non sum dignus…*, en se frappant la poitrine à chaque fois.', fiche: false, position: 'marchepied-droite', niveau: 'usage' },
            { moment: 'communion-servants', signal: 'Le célébrant lui présente l’hostie.', action: 'S’il communie, il tient le plateau bien droit sous son menton et reçoit la communion sur la langue, sans rien répondre.', fiche: 'Plateau sous le menton, sans répondre', position: 'marchepied-droite', niveau: 'usage' },
            { moment: 'communion-fideles', signal: 'Le célébrant descend vers le rail de communion.', action: 'Il se lève, l’accompagne à sa droite et tient le plateau sous le menton de chaque communiant.', fiche: 'À sa droite, plateau sous le menton des communiants', position: 'rail-communion', niveau: 'usage' },
            { moment: 'fin', signal: 'Le célébrant remonte à l’autel.', action: 'Il le suit, fait la génuflexion *in plano*, monte et lui présente le plateau pour qu’il en fasse tomber les parcelles dans le calice ; puis il remet le plateau à la crédence et prend les burettes.', fiche: 'Génuflexion ; plateau présenté, puis burettes', position: 'credence', niveau: 'usage' }
          ]
        },

        'ablutions': {
          posture: 'Debout, au milieu de l’autel à droite du célébrant, puis au coin de l’Épître ; enfin à la gauche du célébrant pour le voile et la bourse.',
          position: 'marchepied-droite',
          actions: [
            { moment: 'purification', signal: 'Le célébrant a communié (et remis le ciboire au tabernacle s’il y a eu communion des fidèles).', action: 'La burette de vin dans la main droite, celle d’eau dans la gauche, il monte sur le marchepied et se tient debout à la droite du célébrant, au milieu de l’autel.', fiche: 'À sa droite, au milieu : vin à droite, eau à gauche', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'purification', signal: 'Le célébrant lui tend le calice.', action: 'Il y verse un peu de vin pour la [[purification]] ; il s’arrête quand le célébrant relève le calice.', fiche: 'Un peu de vin', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'ablutions', signal: 'Le célébrant va au coin de l’Épître.', action: 'Il s’y rend aussi et se tient sur les marches, face à lui.', fiche: false, position: 'coin-epitre-marches', niveau: 'rubrique' },
            { moment: 'ablutions', signal: 'Le célébrant tient le pouce et l’index au-dessus du calice.', action: 'Il verse sur ses doigts un peu de vin, puis davantage d’eau ; il s’arrête quand le célébrant relève les doigts.', fiche: 'Sur les doigts : un peu de vin, puis l’eau', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { moment: 'retour', signal: 'Ablutions versées.', action: 'Il incline la tête vers le célébrant et rapporte les burettes à la crédence.', fiche: 'Inclination de tête ; burettes à la crédence', position: 'credence', niveau: 'usage' },
            { moment: 'missel', signal: 'Burettes posées.', action: 'Il va au coin de l’Évangile en faisant la génuflexion au milieu, *in plano*, prend le missel avec son pupitre, le porte au coin de l’Épître (génuflexion au milieu, *in plano*) et l’y pose droit.', fiche: 'Missel au coin de l’Épître (génuflexion au milieu)', position: 'coin-epitre-marches', niveau: 'rubrique' },
            { moment: 'voile', signal: 'Missel posé au coin de l’Épître.', action: 'Il prend sur l’autel, du côté de l’Épître, le voile plié, descend, fait la génuflexion au milieu, *in plano*, monte à la gauche du célébrant et pose le voile sur l’autel.', fiche: 'Voile, à sa gauche (génuflexion au milieu)', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'voile', signal: 'Voile posé.', action: 'Il prend la [[bourse]], l’ouvre et la repose ouverte sur l’autel, à portée du célébrant, pour qu’il y mette le corporal plié.', fiche: 'Bourse ouverte, puis voile, puis bourse', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'voile', signal: 'Le célébrant a mis le corporal dans la bourse.', action: 'Il lui donne le voile ; le célébrant en couvre le calice.', fiche: false, position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'voile', signal: 'Calice couvert du voile.', action: 'Il lui donne la bourse ; le célébrant la pose sur le voile.', fiche: false, position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'fin', signal: 'Bourse posée sur le calice.', action: 'Il descend et s’agenouille sur la marche inférieure, côté Évangile.', fiche: 'À genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },

        'postcommunion': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant, tourné vers le peuple, dit *Dominus vobiscum*.', action: 'Il répond *Et cum spiritu tuo*.', fiche: '**Et cum spiritu tuo**', position: 'marche-inf-evangile', niveau: 'rubrique' },
            { signal: 'Fin de chaque postcommunion.', action: 'Il répond *Amen*.', fiche: '**Amen**', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },

        'renvoi-benediction': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.',
          position: 'marche-inf-evangile',
          actions: [
            { signal: '*Ite, missa est* (ou *Benedicamus Domino*).', action: 'Il répond *Deo gratias*.', fiche: '**Deo gratias**', position: 'marche-inf-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant se tourne et bénit le peuple.', action: 'Il se signe et répond *Amen*.', fiche: 'Signe de croix ; **Amen**', position: 'marche-inf-evangile', niveau: 'rubrique', note: 'Pas de bénédiction quand le célébrant a dit *Benedicamus Domino* au lieu d’*Ite, missa est*.' }
          ]
        },

        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.',
          position: 'bas-cote-epitre',
          actions: [
            { signal: 'Le célébrant, au coin de l’Évangile, dit *Dominus vobiscum*.', action: 'Il se lève, se tient debout sur la marche supérieure, côté Évangile, et répond *Et cum spiritu tuo* puis *Gloria tibi, Domine*, en faisant les trois petits signes de croix.', fiche: 'Debout côté Évangile : **Et cum spiritu tuo** ; trois petits signes de croix, **Gloria tibi, Domine**', position: 'coin-evangile-marches', niveau: 'rubrique' },
            { signal: 'Le célébrant commence la lecture.', action: 'Il descend, passe au côté de l’Épître (génuflexion au milieu, *in plano*) et s’y tient debout au bas des marches, face au célébrant.', fiche: 'Génuflexion au milieu ; debout côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
            { signal: 'Le célébrant fait la génuflexion à *Et Verbum caro factum est*.', action: 'Il fait la génuflexion en même temps.', fiche: 'Génuflexion', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { signal: 'Fin du dernier évangile.', action: 'Il répond *Deo gratias*, va prendre la barrette à la banquette et se place au bas des marches, à droite du célébrant.', fiche: '**Deo gratias** ; barrette ; au bas des marches, à sa droite', position: 'bas-epitre', niveau: 'usage' }
          ]
        },

        'prieres-apres': {
          posture: 'À genoux *in plano*, à droite du célébrant.',
          position: 'bas-epitre',
          actions: [
            { signal: 'Le célébrant s’agenouille et commence l’*Ave Maria*.', action: 'Il répond *Sancta Maria…* aux trois *Ave Maria*, dit le *Salve Regina* avec le célébrant, répond *Ut digni efficiamur promissionibus Christi* et *Amen*, puis dit *Sancte Michael Archangele* avec lui.', fiche: 'Réponses, à genoux ; **Salve Regina** ; **Sancte Michael**', position: 'bas-epitre', niveau: 'rubrique' },
            { signal: 'Le célébrant dit *Cor Jesu sacratissimum*.', action: 'Il répond chaque fois *Miserere nobis*.', fiche: '**Miserere nobis**, trois fois', position: 'bas-epitre', niveau: 'usage' }
          ]
        },

        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.',
          position: 'bas-epitre',
          actions: [
            { si: { eveque: true }, signal: 'Le célébrant se relève et salue l’évêque.', action: 'Il se lève et reste debout à sa place jusqu’à ce que l’évêque se soit retiré.', fiche: 'Debout, jusqu’au départ de l’évêque', position: 'bas-epitre', niveau: 'usage', note: 'Le célébrant attend le départ de l’évêque.' },
            { signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il se lève (s’il ne l’est déjà), fait la génuflexion *in plano* en même temps, lui présente la barrette et le précède à la sacristie.', fiche: 'Génuflexion *in plano* ; barrette présentée ; ouvrir la marche', position: 'bas-epitre', niveau: 'rubrique' },
            { signal: 'Arrivés à la sacristie.', action: 'Il s’incline vers la croix avec le célébrant et dit aussitôt *Jube, domne, benedicere*. Le célébrant répond en le bénissant : *Benedictio Dei omnipotentis, Patris et Filii et Spiritus Sancti, descendat super vos et maneat semper* ; il se signe et répond *Amen*.', fiche: 'Salut de la croix ; **Jube, domne, benedicere** ; signe de croix, **Amen**', position: 'sacristie', niveau: 'usage' },
            { signal: 'Bénédiction reçue.', action: 'Il retourne éteindre les cierges (d’abord du côté de l’Évangile, puis du côté de l’Épître), range les burettes et quitte le surplis.', fiche: 'Cierges éteints : côté Évangile, puis côté Épître ; burettes rangées', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       PREMIER SERVANT (messe basse à deux servants)
       Répartition des tâches : Fortescue (le premier fait presque tout,
       le second transporte le missel) ; clochette au premier (Le Vavasseur).
       ===================================================================== */
    'servant-1': {
      resume: 'À la messe basse servie par deux servants, le premier se tient du [[cote-epitre|côté de l’Épître]]. Il fait presque tout : il reçoit la barrette, présente la burette de vin à l’offertoire, tient le manuterge au lavabo, sonne la clochette, tient le plateau de communion, verse le vin aux ablutions et transporte ensuite le missel. Les deux servants répondent ensemble.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Aucun en entrant ; burettes, bassin, manuterge, clochette et plateau de communion à la [[credence|crédence]].',
      placeDebut: 'Sacristie, à droite du second servant, devant le célébrant.',
      attention: [
        'Jusqu’à la communion, les deux servants se partagent les gestes comme indiqué ici ; après la communion, le premier verse le vin et transporte le missel, le second verse l’eau, porte le voile et présente la bourse. Suivre l’usage du lieu s’il diffère.',
        'Les deux servants répondent ensemble, d’une seule voix, sans devancer le prêtre.',
        'Génuflexion toujours *in plano*, ensemble quand les deux servants passent ou arrivent au milieu.',
        'Burettes : baiser la burette avant de la présenter au célébrant et quand on la reprend ; toujours la présenter de la main droite.',
        { si: { eveque: true }, texte: 'À la fin de la messe, l’évêque se retire avant le célébrant ; attendre à sa place.' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.', position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée du célébrant.', action: 'Il revêt la soutane et le surplis, vérifie la crédence (burettes, bassin, manuterge, clochette, plateau de communion) et allume les cierges avec le second servant.', fiche: 'Crédence ; cierges, avec le second servant', position: 'credence', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, signal: 'Crédence prête.', action: 'Il pose sur la marche inférieure, au milieu, côté Épître, le bénitier rempli d’eau bénite avec l’aspersoir ; il dépose à la banquette la chasuble et le manipule du célébrant et l’aide à revêtir la chape.', fiche: 'Bénitier sur la marche inférieure, côté Épître ; chasuble et manipule à la banquette', position: 'marche-inf-epitre', niveau: 'usage', note: 'Bénitier posé sur les marches avant la messe.' },
            { signal: 'Le célébrant a fini de s’habiller.', action: 'Il se place à la porte, à droite du second servant, et s’incline vers la croix avec le célébrant.', fiche: false, position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout ; mains jointes en marchant.', position: 'bas-epitre',
          actions: [
            { si: { sans: ['aspersion'] }, moment: 'depart', signal: 'Le célébrant a salué la croix de la sacristie.', action: 'Il marche devant le célébrant, à droite du second servant.', fiche: 'Ouvrir la marche, à droite du second servant', position: 'bas-milieu', niveau: 'usage' },
            { si: { sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la droite du célébrant, reçoit la barrette et fait la génuflexion *in plano* pendant la révérence du célébrant.', fiche: 'À sa droite : barrette reçue ; génuflexion *in plano*', position: 'bas-epitre', niveau: 'usage' },
            { si: { sans: ['aspersion'] }, moment: 'calice', signal: 'Le célébrant monte à l’autel.', action: 'Il porte la barrette à la banquette, puis s’agenouille *in plano*, à droite de la place du célébrant.', fiche: 'Barrette à la banquette ; à genoux *in plano*, à droite', position: 'bas-epitre', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, moment: 'depart', signal: 'Le célébrant a salué la croix de la sacristie.', action: 'Il marche devant le célébrant, à droite du second servant ; au bas des marches, il se place à la droite du célébrant, reçoit la barrette, fait la génuflexion *in plano* avec lui et va la poser sur la banquette ; puis il revient prendre le bénitier posé sur la marche et s’agenouille à la droite du célébrant pour l’aspersion.', fiche: 'Barrette reçue, génuflexion *in plano* ; barrette à la banquette ; bénitier, à genoux à sa droite', position: 'bas-epitre', niveau: 'usage' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux *in plano*, à droite du célébrant et un peu en arrière, mains jointes.', position: 'bas-epitre',
          actions: [
            { signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'Il se signe et répond avec le second servant à l’antienne, au psaume, au Confiteor et aux versets, en s’inclinant et en se frappant la poitrine comme un servant seul ; au Confiteor, il se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.', fiche: 'Réponses ; vers lui à **tibi, pater** et **te, pater**', position: 'bas-epitre', niveau: 'rubrique' },
            { signal: 'Le célébrant dit *Oremus* et monte à l’autel.', action: 'Il s’agenouille sur la marche inférieure, côté Épître.', fiche: 'À genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant commence l’introït.', action: 'Il se signe avec lui et incline la tête au *Gloria Patri*.', fiche: 'Signe de croix ; inclination de tête au *Gloria Patri*', position: 'marche-inf-epitre', niveau: 'usage' },
            { signal: 'Le célébrant dit *Kyrie, eleison*.', action: 'Il répond avec le second servant, en alternant.', fiche: '**Kyrie, eleison**, en alternance', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'gloria': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant récite le Gloria.', action: 'Il incline la tête aux mêmes endroits que le célébrant et se signe à *Cum Sancto Spiritu*.', fiche: 'Inclinations avec lui ; signe de croix à *Cum Sancto Spiritu*', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'collecte': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: '*Dominus vobiscum* ; fin de chaque oraison.', action: 'Il répond *Et cum spiritu tuo*, puis *Amen*.', fiche: '**Et cum spiritu tuo** ; **Amen**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'epitre': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: 'Fin de l’épître.', action: 'Il répond *Deo gratias* ; le second servant va transporter le missel.', fiche: '**Deo gratias**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'evangile': {
          posture: 'Debout pendant l’évangile, à sa place du côté de l’Épître.', position: 'bas-cote-epitre',
          actions: [
            { moment: 'annonce', signal: 'Le célébrant dit *Dominus vobiscum* au coin de l’Évangile.', action: 'Il se lève, répond *Et cum spiritu tuo* et *Gloria tibi, Domine* en faisant les trois petits signes de croix, et reste debout, tourné vers le célébrant.', fiche: 'Debout ; **Et cum spiritu tuo** ; trois petits signes de croix, **Gloria tibi, Domine**', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'fin', signal: 'Fin de l’évangile.', action: 'Il répond *Laus tibi, Christe* et s’agenouille sur la marche inférieure, côté Épître.', fiche: '**Laus tibi, Christe** ; à genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'credo': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant récite le Credo.', action: 'Il incline la tête quand le célébrant l’incline et s’incline profondément de *Et incarnatus est* à *homo factus est*.', fiche: 'Inclinations avec lui, inclination profonde à *Et incarnatus est*', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'À genoux, puis debout au coin de l’Épître.', position: 'coin-epitre-marches',
          actions: [
            { moment: 'debut', signal: '*Dominus vobiscum*.', action: 'Il répond *Et cum spiritu tuo*.', fiche: '**Et cum spiritu tuo**', position: 'marche-inf-epitre', niveau: 'rubrique' },
            { moment: 'suscipe', signal: 'Le célébrant découvre le calice et lui tend le voile.', action: 'Monté au coin de l’Épître pendant l’antienne d’offertoire, il reçoit le [[voile-calice|voile du calice]], le plie en trois et le pose sur l’autel, du côté de l’Épître, hors du corporal.', fiche: 'Au coin de l’Épître : voile plié, posé sur l’autel, côté Épître', position: 'coin-epitre-marches', niveau: 'usage', note: 'Le célébrant plie le voile, ou le donne à plier au servant, et le laisse sur l’autel du côté de l’Épître.' },
            { moment: 'suscipe', signal: 'Voile posé.', action: 'Il prend à la crédence la burette de vin et monte au coin de l’Épître ; le second servant l’y rejoint avec la burette d’eau.', fiche: 'Vin, au coin de l’Épître', position: 'burettes-premier', niveau: 'usage', note: 'Une burette à chacun des deux servants.' },
            { moment: 'burettes', signal: 'Le célébrant arrive au coin de l’Épître avec le calice.', action: 'Il baise la burette de vin et la présente de la main droite, l’anse tournée vers le célébrant ; le second servant présente ensuite la burette d’eau.', fiche: 'Vin de la main droite, avec baiser', position: 'burettes-premier', niveau: 'usage', note: 'Présenter le vin puis l’eau : rubrique. Baiser des burettes et main droite : usage courant.' },
            { moment: 'calice', signal: 'Le célébrant lui rend la burette de vin.', action: 'Il la reprend et la baise, puis la reporte à la crédence et prend le [[manuterge]].', fiche: 'Vin repris, avec baiser ; manuterge', position: 'credence', niveau: 'usage', note: 'Manuterge au premier, eau et bassin au second.' }
          ]
        },
        'lavabo': {
          posture: 'Debout au coin de l’Épître, puis à genoux.', position: 'coin-epitre-marches',
          actions: [
            { moment: 'lavabo', signal: 'Le célébrant revient au coin de l’Épître.', action: 'Debout à la droite du second servant, il présente le manuterge au célébrant quand le second servant a versé l’eau.', fiche: 'Manuterge, à droite du second servant', position: 'burettes-premier', niveau: 'usage' },
            { moment: 'retour-milieu', signal: 'Le célébrant rend le manuterge.', action: 'Il rapporte le manuterge à la crédence et s’agenouille sur la marche inférieure, côté Épître.', fiche: 'Manuterge à la crédence ; à genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' },
            { moment: 'suscipiat', signal: 'Le célébrant s’est retourné vers l’autel après *Orate, fratres*.', action: 'Il répond *Suscipiat Dominus…* avec le second servant.', fiche: '**Suscipiat Dominus sacrificium…**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'preface-sanctus': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: '*Per omnia saecula saeculorum* ; dialogue de la préface.', action: 'Il répond *Amen*, *Et cum spiritu tuo*, *Habemus ad Dominum*, *Dignum et justum est*.', fiche: 'Réponses', position: 'marche-inf-epitre', niveau: 'rubrique' },
            { signal: 'Le célébrant dit *Sanctus*.', action: 'Il agite la clochette, le plus souvent trois fois.', fiche: 'Trois coups de clochette', position: 'marche-inf-epitre', niveau: 'usage', note: 'Sonnerie au Sanctus : rubrique. Clochette au premier servant : usage.' }
          ]
        },
        'canon-avant': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: 'Le célébrant trace des signes de croix sur les oblats (*Quam oblationem*).', action: 'Il prend la clochette, monte et s’agenouille sur le bord du marchepied, à droite du célébrant et un peu en arrière ; le second servant fait de même à gauche.', fiche: 'Clochette ; à genoux sur le bord du marchepied, à sa droite', position: 'marchepied-droite', niveau: 'usage' }
          ]
        },
        'consecration': {
          posture: 'À genoux sur le bord du marchepied, à droite du célébrant.', position: 'marchepied-droite',
          actions: [
            { signal: 'Génuflexion du célébrant après la consécration de l’hostie.', action: 'Il donne un coup de clochette.', fiche: 'Un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique', note: 'La rubrique demande de sonner trois fois à chaque élévation, ou sans interruption ; la répartition génuflexion – élévation – génuflexion est l’usage le plus répandu.' },
            { signal: 'Le célébrant élève l’hostie.', action: 'De la main gauche, il soulève le côté droit de la chasuble ; de la droite, il donne un coup de clochette.', fiche: 'Chasuble soulevée ; un coup de clochette', position: 'marchepied-droite', niveau: 'usage' },
            { signal: 'Le célébrant repose l’hostie et fait la génuflexion.', action: 'Il lâche la chasuble et donne un coup de clochette.', fiche: 'Un coup de clochette', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Génuflexion, élévation et génuflexion pour le calice.', action: 'Il fait de même : un coup de clochette à chaque fois, la chasuble soulevée pendant l’élévation.', fiche: 'De même : clochette, chasuble soulevée', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Le célébrant poursuit le Canon (*Unde et memores*).', action: 'Il redescend, remet la clochette et s’agenouille sur la marche inférieure, côté Épître.', fiche: 'À genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'canon-fin': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: '*Per omnia saecula saeculorum* à voix haute.', action: 'Il répond *Amen*.', fiche: '**Amen**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'pater-agnus': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: 'Fin du Pater ; *Per omnia…* ; *Pax Domini…*', action: 'Il répond *Sed libera nos a malo*, *Amen*, *Et cum spiritu tuo* ; il se frappe la poitrine aux trois Agnus Dei.', fiche: 'Réponses ; se frapper la poitrine à l’*Agnus Dei*', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: '*Domine, non sum dignus*.', action: 'Il sonne la clochette une fois à chacun des trois.', fiche: 'Un coup de clochette, trois fois', position: 'marche-inf-epitre', niveau: 'usage' },
            { signal: 'Le célébrant communie à l’hostie, et les servants ou des fidèles vont communier.', action: 'Il va à la crédence, y pose la clochette si nécessaire, prend le [[plateau-communion|plateau de communion]] et revient s’agenouiller à sa place.', fiche: 'Plateau, s’il y a des communiants ; à genoux', position: 'credence', niveau: 'usage' },
            { signal: 'Le célébrant communie au précieux Sang, et des fidèles vont communier.', action: 'Profondément incliné, il dit le Confiteor avec le second servant.', fiche: '**Confiteor**, profondément incliné', position: 'marche-inf-epitre', niveau: 'usage', note: 'Supprimé à cet endroit en 1960, mais maintenu par l’usage, notamment dans la plupart des paroisses de France.' },
            { signal: 'Le célébrant communie au précieux Sang, et personne ne va communier.', action: 'Il va à la crédence prendre la burette de vin.', fiche: 'Vin à la crédence', position: 'credence', niveau: 'usage', horsPlan: true }
          ]
        },
        'communion-fideles': {
          posture: 'À genoux ; à genoux sur le bord du marchepied pour communier ; debout au rail de communion.', position: 'marche-inf-epitre',
          actions: [
            { moment: 'misereatur', signal: '*Misereatur vestri*, puis *Indulgentiam*.', action: 'Il répond *Amen* deux fois, en se signant à *Indulgentiam*.', fiche: '**Amen** ; signe de croix, **Amen**', position: 'marche-inf-epitre', niveau: 'usage' },
            { moment: 'montee', signal: 'Ils ont répondu *Amen* à *Indulgentiam*.', action: 'Le plateau en main, il va au milieu avec le second servant (génuflexion *in plano*), monte et s’agenouille sur le bord du marchepied, du côté de l’Épître.', fiche: 'Plateau ; génuflexion au milieu ; à genoux sur le bord du marchepied, côté Épître', position: 'marchepied-droite', niveau: 'usage' },
            { moment: 'ecce', signal: '*Ecce Agnus Dei* ; *Domine, non sum dignus*.', action: 'Il dit trois fois à voix basse *Domine, non sum dignus…* en se frappant la poitrine ; s’il communie, il reçoit la communion en tenant le plateau bien droit sous son menton.', fiche: 'Plateau sous le menton', position: 'marchepied-droite', niveau: 'usage' },
            { moment: 'communion-fideles', signal: 'Le célébrant descend vers le rail de communion.', action: 'Il l’accompagne à sa droite, en tenant le plateau sous le menton de chaque communiant.', fiche: 'À sa droite, plateau sous le menton des communiants', position: 'rail-communion', niveau: 'usage' },
            { moment: 'fin', signal: 'Le célébrant remonte à l’autel.', action: 'Il lui présente le plateau, puis va prendre la burette de vin à la crédence.', fiche: 'Plateau présenté ; vin à la crédence', position: 'credence', niveau: 'usage' }
          ]
        },
        'ablutions': {
          posture: 'Debout : au milieu à droite du célébrant, puis au coin de l’Épître ; puis pour transporter le missel.', position: 'marchepied-droite',
          actions: [
            { moment: 'purification', signal: 'Le célébrant a communié (et remis le ciboire au tabernacle).', action: 'Il monte avec la burette de vin et se tient debout à la droite du célébrant, au milieu de l’autel.', fiche: 'Vin, à sa droite, au milieu', position: 'marchepied-droite', niveau: 'usage', note: 'Le vin au premier servant, l’eau au second.' },
            { moment: 'purification', signal: 'Le célébrant lui tend le calice.', action: 'Il verse un peu de vin pour la purification.', fiche: 'Un peu de vin', position: 'marchepied-droite', niveau: 'rubrique' },
            { moment: 'ablutions', signal: 'Le célébrant va au coin de l’Épître et tient ses doigts au-dessus du calice.', action: 'Il s’y rend aussi et, côte à côte avec le second servant, verse le vin sur les doigts du célébrant ; le second servant verse ensuite l’eau.', fiche: 'Vin sur les doigts, avant l’eau du second servant', position: 'burettes-premier', niveau: 'usage' },
            { moment: 'retour', signal: 'Ablutions versées.', action: 'Il pose la burette de vin à la crédence, en même temps que le second servant pose la sienne.', fiche: 'Vin à la crédence', position: 'credence', niveau: 'usage' },
            { moment: 'missel', signal: 'Burettes posées.', action: 'Il va au milieu avec le second servant, à sa droite, et fait la génuflexion *in plano* avec lui ; puis il monte à l’autel du côté de l’Évangile en passant devant le second servant et prend le missel avec son pupitre.', fiche: 'Génuflexion au milieu, à droite du second servant ; missel pris côté Évangile', position: 'coin-evangile-marches', niveau: 'usage', note: 'Le partage de ces gestes entre deux servants varie d’une église à l’autre.' },
            { moment: 'missel', signal: 'Missel en main, le second servant ayant pris le voile.', action: 'Il descend de l’autel en même temps que le second servant et, au bas des marches, se retourne vers l’autel.', fiche: 'Descendre ensemble ; se tourner vers l’autel', position: 'bas-cote-evangile', niveau: 'usage' },
            { moment: 'voile', signal: 'Le second servant a décroisé les bras.', action: 'Il passe au milieu en croisant le second servant (il passe toujours le premier), fait la génuflexion *in plano* et remonte à l’autel du côté de l’Épître.', fiche: 'Passer le premier ; génuflexion *in plano* ; monter côté Épître', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'voile', signal: 'Arrivé au coin de l’Épître.', action: 'Il pose le missel et l’ouvre au temporal (ou au sanctoral), à la messe du jour.', fiche: 'Missel ouvert au coin de l’Épître', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'fin', signal: 'Missel posé.', action: 'Il salue le célébrant d’une inclination de tête, descend et s’agenouille sur la marche inférieure, côté Épître.', fiche: 'Inclination de tête ; à genoux sur la marche inférieure, côté Épître', position: 'marche-inf-epitre', niveau: 'usage' }
          ]
        },
        'postcommunion': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: '*Dominus vobiscum* ; fin de chaque postcommunion.', action: 'Il répond *Et cum spiritu tuo*, puis *Amen*.', fiche: '**Et cum spiritu tuo** ; **Amen**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'renvoi-benediction': {
          posture: 'À genoux sur la marche inférieure, côté Épître.', position: 'marche-inf-epitre',
          actions: [
            { signal: '*Ite, missa est* ; bénédiction.', action: 'Il répond *Deo gratias*, se signe à la bénédiction et répond *Amen*.', fiche: '**Deo gratias** ; signe de croix, **Amen**', position: 'marche-inf-epitre', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout, à sa place du côté de l’Épître ; génuflexion à *Et Verbum caro factum est*.', position: 'bas-cote-epitre',
          actions: [
            { signal: 'Le célébrant dit *Dominus vobiscum* au coin de l’Évangile.', action: 'Il se lève, répond *Et cum spiritu tuo* et *Gloria tibi, Domine* avec les trois petits signes de croix.', fiche: 'Debout ; **Et cum spiritu tuo** ; trois petits signes de croix, **Gloria tibi, Domine**', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { signal: '*Et Verbum caro factum est*.', action: 'Il fait la génuflexion avec le célébrant.', fiche: 'Génuflexion', position: 'bas-cote-epitre', niveau: 'rubrique' },
            { signal: 'Fin du dernier évangile.', action: 'Il répond *Deo gratias*, prend la barrette à la banquette et se place au bas des marches, à droite du célébrant.', fiche: '**Deo gratias** ; barrette ; au bas des marches, à sa droite', position: 'bas-epitre', niveau: 'usage' }
          ]
        },
        'prieres-apres': {
          posture: 'À genoux *in plano*, à droite du célébrant.', position: 'bas-epitre',
          actions: [
            { signal: 'Le célébrant commence l’*Ave Maria*.', action: 'Il répond aux prières avec le second servant et les fidèles.', fiche: 'Réponses, à genoux', position: 'bas-epitre', niveau: 'rubrique' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.', position: 'bas-epitre',
          actions: [
            { si: { eveque: true }, signal: 'Le célébrant se relève et salue l’évêque.', action: 'Il se lève et reste debout à sa place jusqu’à ce que l’évêque se soit retiré.', fiche: 'Debout, jusqu’au départ de l’évêque', position: 'bas-epitre', niveau: 'usage', note: 'Le célébrant attend le départ de l’évêque.' },
            { signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il se lève (s’il ne l’est déjà), fait la génuflexion avec le second servant, présente la barrette au célébrant et marche devant lui vers la sacristie, à droite du second servant.', fiche: 'Génuflexion ; barrette présentée ; ouvrir la marche, à droite', position: 'bas-epitre', niveau: 'usage' },
            { signal: 'Arrivés à la sacristie.', action: 'Il s’incline vers la croix avec le célébrant et, comme le plus digne des servants, dit *Jube, domne, benedicere* ; le célébrant les bénit : *Benedictio Dei omnipotentis, Patris et Filii et Spiritus Sancti, descendat super vos et maneat semper* ; ils se signent et répondent *Amen*. Il range ensuite les burettes et la crédence.', fiche: 'Salut de la croix ; **Jube, domne, benedicere** ; signe de croix, **Amen** ; crédence rangée', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       SECOND SERVANT (messe basse à deux servants)
       ===================================================================== */
    'servant-2': {
      resume: 'À la messe basse servie par deux servants, le second se tient du [[cote-evangile|côté de l’Évangile]]. Il répond, s’incline et fait la génuflexion avec le premier ; il présente la burette d’eau à l’offertoire, verse l’eau du lavabo et celle des ablutions ; il transporte le missel avant l’évangile et, après les ablutions, rapporte le voile et présente la bourse. Les deux servants répondent ensemble.',
      vetements: 'Soutane et [[surplis]].',
      objets: 'Aucun.',
      placeDebut: 'Sacristie, à gauche du premier servant, devant le célébrant.',
      attention: [
        'Les deux servants se partagent les gestes comme indiqué ici. Suivre l’usage du lieu s’il diffère.',
        'Quand il porte le missel, il fait la génuflexion au milieu, *in plano*, jamais sur les marches.',
        'Le missel se pose de biais au coin de l’Évangile, droit au coin de l’Épître.',
        'Burettes : baiser la burette avant de la présenter au célébrant et quand on la reprend ; toujours la présenter de la main droite.',
        { si: { eveque: true }, texte: 'À la fin de la messe, l’évêque se retire avant le célébrant ; attendre à sa place.' }
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.', position: 'sacristie',
          actions: [
            { signal: 'Avant l’arrivée du célébrant.', action: 'Il revêt la soutane et le surplis, vérifie que le missel est au coin de l’Épître et allume les cierges avec le premier servant.', fiche: 'Missel au coin de l’Épître ; cierges, avec le premier servant', position: 'sacristie', niveau: 'usage' },
            { signal: 'Le célébrant a fini de s’habiller.', action: 'Il se place à la porte, à gauche du premier servant, et s’incline vers la croix avec le célébrant.', fiche: 'À la porte, à gauche ; salut de la croix', position: 'sacristie', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'Debout ; mains jointes en marchant.', position: 'bas-evangile',
          actions: [
            { moment: 'depart', signal: 'Le célébrant a salué la croix de la sacristie.', action: 'Il marche devant le célébrant, à gauche du premier servant.', fiche: 'Ouvrir la marche, à gauche du premier servant', position: 'bas-milieu', niveau: 'usage' },
            { si: { sans: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la gauche du célébrant et fait la génuflexion *in plano* pendant la révérence du célébrant, puis s’agenouille à sa place.', fiche: 'À sa gauche : génuflexion *in plano* ; à genoux', position: 'bas-evangile', niveau: 'usage' },
            { si: { avec: ['aspersion'] }, moment: 'arrivee', signal: 'Arrivés au bas des marches.', action: 'Il se place à la gauche du célébrant, fait la génuflexion *in plano* avec lui et s’agenouille à sa gauche pour l’aspersion.', fiche: 'À sa gauche : génuflexion *in plano* ; à genoux pour l’aspersion', position: 'bas-evangile', niveau: 'usage' }
          ]
        },
        'prieres-bas': {
          posture: 'À genoux *in plano*, à gauche du célébrant et un peu en arrière, mains jointes.', position: 'bas-evangile',
          actions: [
            { signal: 'Le célébrant se signe : *In nomine Patris…*', action: 'Il se signe et répond avec le premier servant à l’antienne, au psaume, au Confiteor et aux versets ; au Confiteor, profondément incliné, il se tourne un peu vers le célébrant à *tibi, pater* et à *te, pater*.', fiche: 'Réponses ; vers lui à **tibi, pater** et **te, pater**', position: 'bas-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant dit *Oremus* et monte à l’autel.', action: 'Il s’agenouille sur la marche inférieure, côté Évangile.', fiche: 'À genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'introit-kyrie': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant commence l’introït.', action: 'Il se signe avec lui et incline la tête au *Gloria Patri*.', fiche: 'Signe de croix ; inclination de tête au *Gloria Patri*', position: 'marche-inf-evangile', niveau: 'usage' },
            { signal: 'Le célébrant dit *Kyrie, eleison*.', action: 'Il répond avec le premier servant, en alternant.', fiche: '**Kyrie, eleison**, en alternance', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'gloria': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant récite le Gloria.', action: 'Il incline la tête aux mêmes endroits que le célébrant et se signe à *Cum Sancto Spiritu*.', fiche: 'Inclinations avec lui ; signe de croix à *Cum Sancto Spiritu*', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'collecte': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: '*Dominus vobiscum* ; fin de chaque oraison.', action: 'Il répond *Et cum spiritu tuo*, puis *Amen*.', fiche: '**Et cum spiritu tuo** ; **Amen**', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'epitre': {
          posture: 'À genoux sur la marche inférieure, côté Évangile ; debout pour aller prendre le missel.', position: 'marche-inf-evangile',
          actions: [
            { signal: 'Fin de l’épître.', action: 'Il répond *Deo gratias*.', fiche: '**Deo gratias**', position: 'marche-inf-evangile', niveau: 'rubrique' },
            { signal: 'Le célébrant lit le graduel.', action: 'Il se lève, va au milieu (génuflexion *in plano*) et se tient au bas des marches du côté de l’Épître, prêt à prendre le missel.', fiche: 'Génuflexion au milieu ; debout au bas des marches, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' }
          ]
        },
        'evangile': {
          posture: 'Debout.', position: 'bas-cote-evangile',
          actions: [
            { moment: 'munda-cor', signal: 'Le célébrant va au milieu pour *Munda cor meum*.', action: 'Il monte au coin de l’Épître, prend le missel avec son pupitre, descend, fait la génuflexion au milieu, *in plano*, monte au coin de l’Évangile et pose le missel de biais, tourné vers le milieu.', fiche: 'Missel au coin de l’Évangile (génuflexion au milieu)', position: 'coin-evangile-marches', niveau: 'usage' },
            { moment: 'annonce', signal: 'Missel posé.', action: 'Il descend, se tient debout au bas des marches côté Évangile et répond *Et cum spiritu tuo* et *Gloria tibi, Domine* avec les trois petits signes de croix.', fiche: 'Debout côté Évangile : **Et cum spiritu tuo** ; trois petits signes de croix, **Gloria tibi, Domine**', position: 'bas-cote-evangile', niveau: 'usage' },
            { moment: 'fin', signal: 'Fin de l’évangile.', action: 'Il répond *Laus tibi, Christe* et s’agenouille sur la marche inférieure, côté Évangile.', fiche: '**Laus tibi, Christe** ; à genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'credo': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant récite le Credo.', action: 'Il incline la tête quand le célébrant l’incline et s’incline profondément de *Et incarnatus est* à *homo factus est*.', fiche: 'Inclinations avec lui, inclination profonde à *Et incarnatus est*', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'offertoire': {
          posture: 'À genoux sur la marche inférieure, côté Évangile ; puis debout au coin de l’Épître.', position: 'marche-inf-evangile',
          actions: [
            { moment: 'debut', signal: '*Dominus vobiscum*.', action: 'Il répond *Et cum spiritu tuo*.', fiche: '**Et cum spiritu tuo**', position: 'marche-inf-evangile', niveau: 'rubrique' },
            { moment: 'antienne', signal: 'Le célébrant lit l’antienne d’offertoire.', action: 'Il se lève, fait la génuflexion au milieu, *in plano*, prend à la crédence la burette d’eau et monte au coin de l’Épître, à côté du premier servant.', fiche: 'Génuflexion au milieu ; eau, au coin de l’Épître', position: 'burettes-second', niveau: 'usage', note: 'Une burette à chacun des deux servants.' },
            { moment: 'burettes', signal: 'Le premier servant a présenté la burette de vin.', action: 'Il baise la burette d’eau et la présente de la main droite, l’anse tournée vers le célébrant ; il incline la tête quand le célébrant bénit l’eau.', fiche: 'Eau de la main droite, avec baiser ; inclination de tête à la bénédiction', position: 'burettes-second', niveau: 'usage', note: 'Présenter le vin puis l’eau : rubrique. Baiser des burettes et main droite : usage courant.' },
            { moment: 'calice', signal: 'Le célébrant lui rend la burette d’eau.', action: 'Il la reprend et la baise, la garde et prend à la crédence le bassin du lavabo.', fiche: 'Eau reprise, avec baiser ; bassin', position: 'credence', niveau: 'usage', note: 'Eau et bassin au second, manuterge au premier.' }
          ]
        },
        'lavabo': {
          posture: 'Debout au coin de l’Épître, puis à genoux sur la marche inférieure, côté Évangile.', position: 'coin-epitre-marches',
          actions: [
            { moment: 'lavabo', signal: 'Le célébrant revient au coin de l’Épître.', action: 'À la gauche du premier servant, il verse l’eau sur les doigts du célébrant en tenant le bassin dessous.', fiche: 'Eau sur les doigts, bassin dessous', position: 'burettes-second', niveau: 'usage' },
            { moment: 'retour-milieu', signal: 'Le célébrant rend le manuterge au premier servant.', action: 'Il rapporte la burette et le bassin à la crédence, revient à sa place en faisant la génuflexion au milieu, *in plano*, et s’agenouille sur la marche inférieure, côté Évangile.', fiche: 'Burette et bassin à la crédence ; génuflexion au milieu ; à genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' },
            { moment: 'suscipiat', signal: 'Le célébrant s’est retourné vers l’autel après *Orate, fratres*.', action: 'Il répond *Suscipiat Dominus…* avec le premier servant.', fiche: '**Suscipiat Dominus sacrificium…**', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'preface-sanctus': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: '*Per omnia saecula saeculorum* ; dialogue de la préface.', action: 'Il répond avec le premier servant : *Amen*, *Et cum spiritu tuo*, *Habemus ad Dominum*, *Dignum et justum est*.', fiche: '**Amen** ; **Et cum spiritu tuo** ; **Habemus ad Dominum** ; **Dignum et justum est**', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'canon-avant': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant trace des signes de croix sur les oblats (*Quam oblationem*).', action: 'Il monte et s’agenouille sur le bord du marchepied, à gauche du célébrant et un peu en arrière.', fiche: 'À genoux sur le bord du marchepied, à sa gauche', position: 'marchepied-gauche', niveau: 'usage' }
          ]
        },
        'consecration': {
          posture: 'À genoux sur le bord du marchepied, à gauche du célébrant.', position: 'marchepied-gauche',
          actions: [
            { signal: 'Le célébrant élève l’hostie, puis le calice.', action: 'Il soulève de la main droite le côté gauche de la chasuble pendant chaque élévation ; il s’incline profondément aux génuflexions du célébrant.', fiche: 'Chasuble soulevée de la main droite ; inclination profonde aux génuflexions', position: 'marchepied-gauche', niveau: 'usage' },
            { signal: 'Calice reposé, génuflexion faite.', action: 'Il redescend et s’agenouille sur la marche inférieure, côté Évangile.', fiche: 'À genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'canon-fin': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: '*Per omnia saecula saeculorum* à voix haute.', action: 'Il répond *Amen*.', fiche: '**Amen**', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'pater-agnus': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: 'Fin du Pater ; *Per omnia…* ; *Pax Domini…*', action: 'Il répond *Sed libera nos a malo*, *Amen*, *Et cum spiritu tuo* ; il se frappe la poitrine aux trois Agnus Dei.', fiche: 'Réponses ; se frapper la poitrine à l’*Agnus Dei*', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'communion-pretre': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: 'Le célébrant communie.', action: 'Il reste à genoux, recueilli.', fiche: false, position: 'marche-inf-evangile', niveau: 'usage' },
            { signal: 'Le célébrant communie au précieux Sang, et personne ne va communier.', action: 'Il se lève, fait la génuflexion au milieu, *in plano*, et va prendre la burette d’eau à la crédence.', fiche: 'Génuflexion au milieu ; eau à la crédence', position: 'credence', niveau: 'usage', horsPlan: true },
            { signal: 'Le célébrant communie au précieux Sang, et des fidèles vont communier.', action: 'Profondément incliné, il dit le Confiteor avec le premier servant.', fiche: '**Confiteor**, profondément incliné', position: 'marche-inf-evangile', niveau: 'usage', note: 'Supprimé à cet endroit en 1960, mais maintenu par l’usage, notamment dans la plupart des paroisses de France.' }
          ]
        },
        'communion-fideles': {
          posture: 'À genoux ; à genoux sur le bord du marchepied pour communier.', position: 'marche-inf-evangile',
          actions: [
            { moment: 'misereatur', signal: '*Misereatur vestri*, puis *Indulgentiam*.', action: 'Il répond *Amen* deux fois, en se signant à *Indulgentiam*.', fiche: '**Amen** ; signe de croix, **Amen**', position: 'marche-inf-evangile', niveau: 'usage' },
            { moment: 'montee', signal: 'Ils ont répondu *Amen* à *Indulgentiam*.', action: 'S’il communie, il va au milieu avec le premier servant (génuflexion *in plano*), monte et s’agenouille sur le bord du marchepied, du côté de l’Évangile ; il dit trois fois *Domine, non sum dignus…* en se frappant la poitrine et reçoit la communion. Puis il retourne s’agenouiller à sa place.', fiche: 'S’il communie : génuflexion au milieu ; à genoux sur le bord du marchepied, côté Évangile ; puis retour à sa place', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'fin', signal: 'Le tabernacle est refermé.', action: 'Il se lève, fait la génuflexion au milieu, *in plano*, et va prendre la burette d’eau à la crédence.', fiche: 'Génuflexion au milieu ; eau à la crédence', position: 'credence', niveau: 'usage', note: 'On se relève une fois le tabernacle refermé (règle générale).' }
          ]
        },
        'ablutions': {
          posture: 'Debout : au coin de l’Épître avec la burette d’eau, puis pour porter le voile et présenter la bourse.', position: 'coin-epitre-marches',
          actions: [
            { moment: 'ablutions', signal: 'Le célébrant va au coin de l’Épître et tient ses doigts au-dessus du calice.', action: 'Il s’y tient côte à côte avec le premier servant ; quand celui-ci a versé le vin, il verse l’eau sur les doigts du célébrant et s’arrête quand le célébrant relève les doigts.', fiche: 'Eau sur les doigts, après le vin', position: 'burettes-second', niveau: 'usage', note: 'Le vin au premier servant, l’eau au second.' },
            { moment: 'retour', signal: 'Eau versée.', action: 'Il pose la burette d’eau à la crédence, en même temps que le premier servant pose la sienne.', fiche: 'Eau à la crédence', position: 'credence', niveau: 'usage' },
            { moment: 'missel', signal: 'Burettes posées.', action: 'Il va au milieu avec le premier servant, à sa gauche, et fait la génuflexion *in plano* avec lui. Le premier servant passe devant lui pour monter du côté de l’Évangile ; il monte ensuite à l’autel du côté de l’Épître.', fiche: 'Génuflexion au milieu, à gauche du premier servant ; monter côté Épître', position: 'coin-epitre-marches', niveau: 'usage', note: 'Le partage de ces gestes entre deux servants varie d’une église à l’autre.' },
            { moment: 'missel', signal: 'Arrivé au voile du calice, posé côté Épître.', action: 'Il prend le [[voile-calice|voile]] par les coins supérieurs et croise les bras, de sorte que la croix du voile reste tournée vers le peuple.', fiche: 'Voile pris par les coins, bras croisés', position: 'coin-epitre-marches', niveau: 'usage' },
            { moment: 'missel', signal: 'Voile en main, le premier servant ayant pris le missel.', action: 'Il descend de l’autel en même temps que le premier servant et, au bas des marches, se retourne vers l’autel ; il décroise alors les bras, pour que la croix du voile soit face au peuple.', fiche: 'Descendre ensemble ; se tourner vers l’autel ; décroiser les bras', position: 'bas-cote-epitre', niveau: 'usage' },
            { moment: 'voile', signal: 'Bras décroisés.', action: 'Il passe au milieu en croisant le premier servant, qui passe toujours devant lui, fait la génuflexion *in plano* et remonte à l’autel du côté de l’Évangile, à la gauche du célébrant.', fiche: 'Laisser passer le premier servant ; génuflexion *in plano* ; monter côté Évangile', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'voile', signal: 'Arrivé à la gauche du célébrant.', action: 'Il pose le voile à plat sur l’autel.', fiche: 'Voile sur l’autel', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'voile', signal: 'Voile posé.', action: 'Il prend la [[bourse]], l’ouvre et la repose ouverte sur l’autel, à portée du célébrant, pour qu’il y mette le corporal plié.', fiche: 'Bourse ouverte, puis voile, puis bourse', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'voile', signal: 'Le célébrant a mis le corporal dans la bourse.', action: 'Il lui donne le voile, puis, quand le calice est couvert, la bourse.', fiche: 'Voile, puis bourse', position: 'marchepied-gauche', niveau: 'usage' },
            { moment: 'fin', signal: 'Bourse posée sur le calice.', action: 'Il salue le célébrant d’une inclination de tête, descend et s’agenouille sur la marche inférieure, côté Évangile.', fiche: 'Inclination de tête ; à genoux sur la marche inférieure, côté Évangile', position: 'marche-inf-evangile', niveau: 'usage' }
          ]
        },
        'postcommunion': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: '*Dominus vobiscum* ; fin de chaque postcommunion.', action: 'Il répond *Et cum spiritu tuo*, puis *Amen*.', fiche: '**Et cum spiritu tuo** ; **Amen**', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'renvoi-benediction': {
          posture: 'À genoux sur la marche inférieure, côté Évangile.', position: 'marche-inf-evangile',
          actions: [
            { signal: '*Ite, missa est* ; bénédiction.', action: 'Il répond *Deo gratias*, se signe à la bénédiction et répond *Amen*.', fiche: '**Deo gratias** ; signe de croix, **Amen**', position: 'marche-inf-evangile', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout, à sa place du côté de l’Évangile ; génuflexion à *Et Verbum caro factum est*.', position: 'bas-cote-evangile',
          actions: [
            { signal: 'Le célébrant dit *Dominus vobiscum* au coin de l’Évangile.', action: 'Il se lève, répond *Et cum spiritu tuo* et *Gloria tibi, Domine* avec les trois petits signes de croix.', fiche: 'Debout ; **Et cum spiritu tuo** ; trois petits signes de croix, **Gloria tibi, Domine**', position: 'bas-cote-evangile', niveau: 'rubrique' },
            { signal: '*Et Verbum caro factum est*.', action: 'Il fait la génuflexion avec le célébrant.', fiche: 'Génuflexion', position: 'bas-cote-evangile', niveau: 'rubrique' },
            { signal: 'Fin du dernier évangile.', action: 'Il répond *Deo gratias* et se place au bas des marches, à gauche du célébrant.', fiche: '**Deo gratias** ; au bas des marches, à sa gauche', position: 'bas-evangile', niveau: 'usage' }
          ]
        },
        'prieres-apres': {
          posture: 'À genoux *in plano*, à gauche du célébrant.', position: 'bas-evangile',
          actions: [
            { signal: 'Le célébrant commence l’*Ave Maria*.', action: 'Il répond aux prières avec le premier servant et les fidèles.', fiche: 'Réponses, à genoux', position: 'bas-evangile', niveau: 'rubrique' }
          ]
        },
        'retour-sacristie': {
          posture: 'Debout, mains jointes en marchant.', position: 'bas-evangile',
          actions: [
            { si: { eveque: true }, signal: 'Le célébrant se relève et salue l’évêque.', action: 'Il se lève et reste debout à sa place jusqu’à ce que l’évêque se soit retiré.', fiche: 'Debout, jusqu’au départ de l’évêque', position: 'bas-evangile', niveau: 'usage', note: 'Le célébrant attend le départ de l’évêque.' },
            { signal: 'Le célébrant fait la révérence à l’autel.', action: 'Il se lève (s’il ne l’est déjà), fait la génuflexion avec le premier servant et marche devant le célébrant vers la sacristie, à gauche du premier servant.', fiche: 'Génuflexion ; ouvrir la marche, à gauche', position: 'bas-evangile', niveau: 'usage' },
            { signal: 'Arrivés à la sacristie.', action: 'Il s’incline vers la croix avec le célébrant ; le premier servant demande la bénédiction (*Jube, domne, benedicere*) ; il la reçoit en se signant et répond *Amen* avec lui. Il éteint ensuite les cierges (d’abord du côté de l’Évangile).', fiche: 'Salut de la croix ; signe de croix, **Amen** ; cierges éteints, d’abord côté Évangile', position: 'sacristie', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       CHAPELAIN DE L'ÉVÊQUE (messe basse avec évêque)
       ===================================================================== */
    'chapelain': {
      resume: 'Il assiste l’évêque diocésain présent à la messe basse. Il a deux gestes : porter le livre à baiser à l’évêque après l’évangile et lui présenter l’instrument de paix. Il est normalement clerc, en cotta.',
      vetements: 'Soutane et [[surplis]] (cotta).',
      objets: 'L’[[instrument-paix|instrument de paix]] et son voile, préparés à la crédence.',
      placeDebut: 'Auprès de l’évêque, qu’il accompagne au prie-Dieu.',
      attention: [
        'Pendant la messe, il est à genoux près du prie-Dieu, un peu en arrière.',
        'Il ne fait aucune révérence, ni à l’évêque ni à personne, avant d’avoir présenté le livre ou la paix au baiser ; après le baiser, il fait la génuflexion à l’évêque.',
        'En passant devant le milieu de l’autel, génuflexion *in plano*.',
        'Il présente le livre ouvert au début de l’évangile, sans le refermer avant que l’évêque l’ait baisé.',
        'La formule de la paix : il dit *Pax tecum* en présentant l’instrument ; on lui répond *Et cum spiritu tuo*.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout.', position: 'pres-prie-dieu',
          actions: [
            { signal: 'Avant la messe.', action: 'Il s’assure que l’instrument de paix et son voile sont à la crédence.', fiche: 'Instrument de paix et voile à la crédence', position: 'credence', niveau: 'usage' },
            { si: { rolePresent: 'chapelain' }, signal: 'L’évêque se rend à son prie-Dieu, avant l’entrée du célébrant.', action: 'Il l’accompagne et s’agenouille près du prie-Dieu, un peu en arrière.', fiche: 'L’accompagner ; à genoux près du prie-Dieu', position: 'pres-prie-dieu', niveau: 'usage' }
          ]
        },
        'entree': { posture: 'À genoux près du prie-Dieu, un peu en arrière.', position: 'pres-prie-dieu', actions: [] },
        'prieres-bas': { posture: 'À genoux près du prie-Dieu ; il s’incline et se frappe la poitrine au Confiteor comme les fidèles.', position: 'pres-prie-dieu', actions: [] },
        'introit-kyrie': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'gloria': { posture: 'À genoux près du prie-Dieu ; signe de croix à *Cum Sancto Spiritu*.', position: 'pres-prie-dieu', actions: [] },
        'collecte': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'epitre': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'evangile': {
          posture: 'Debout pendant l’évangile.', position: 'pres-prie-dieu',
          actions: [
            { si: { rolePresent: 'chapelain' }, signal: 'Le célébrant commence l’évangile.', action: 'Il se lève avec l’évêque et fait les trois petits signes de croix.', fiche: 'Debout ; trois petits signes de croix', position: 'pres-prie-dieu', niveau: 'rubrique' },
            { moment: 'fin', signal: 'Fin de l’évangile (le servant a répondu *Laus tibi, Christe*).', action: 'Il prend le missel au coin de l’Évangile et le porte ouvert à l’évêque, sans aucune révérence, en lui montrant le début de l’évangile ; l’évêque le baise.', fiche: 'Livre ouvert porté à l’évêque, sans révérence ; début du texte montré', position: 'prie-dieu', niveau: 'rubrique', note: 'Le livre est porté à baiser à l’évêque.' },
            { signal: 'L’évêque a baisé le livre en disant *Per evangelica dicta*.', action: 'Il ferme le livre, fait la génuflexion à l’évêque et rapporte le missel au coin de l’Évangile.', fiche: 'Livre fermé ; génuflexion à l’évêque ; missel au coin de l’Évangile', position: 'coin-evangile-marches', niveau: 'usage' }
          ]
        },
        'credo': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'offertoire': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'lavabo': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'preface-sanctus': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'canon-avant': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'consecration': { posture: 'À genoux près du prie-Dieu ; il s’incline profondément aux élévations.', position: 'pres-prie-dieu', actions: [] },
        'canon-fin': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'pater-agnus': {
          posture: 'À genoux ; puis debout pour porter la paix.', position: 'pres-prie-dieu',
          actions: [
            { signal: 'Le célébrant dit l’Agnus Dei.', action: 'Il prend à la crédence l’instrument de paix, couvert de son voile, avec un purificatoire, monte et s’agenouille sur le bord du marchepied, à droite du célébrant ; il découvre l’instrument.', fiche: 'Instrument de paix et purificatoire ; à genoux sur le bord du marchepied, à droite', position: 'marchepied-droite', niveau: 'usage', note: 'Le ministre de la paix se tient à la droite du célébrant.' },
            { signal: 'Le célébrant a dit la première oraison et baisé l’autel.', action: 'Il lui présente l’instrument de paix à baiser ; le célébrant dit *Pax tecum* ; il répond *Et cum spiritu tuo*.', fiche: 'Instrument à baiser ; **Et cum spiritu tuo**', position: 'marchepied-droite', niveau: 'rubrique' },
            { signal: 'Le célébrant a baisé l’instrument.', action: 'Il l’essuie avec le purificatoire, le porte à l’évêque sans aucune révérence et le lui présente en disant *Pax tecum* ; l’évêque répond *Et cum spiritu tuo* et le baise.', fiche: 'Essuyer ; à l’évêque, sans révérence : **Pax tecum**', position: 'prie-dieu', niveau: 'rubrique', note: 'Pas de révérence avant le baiser de l’évêque.' },
            { signal: 'L’évêque a baisé l’instrument.', action: 'Il fait la génuflexion à l’évêque, rapporte l’instrument à la crédence et revient à sa place, en faisant la génuflexion au milieu, *in plano*.', fiche: 'Génuflexion à l’évêque ; instrument à la crédence ; génuflexion au milieu', position: 'credence', niveau: 'usage', note: 'Génuflexion à l’évêque.' }
          ]
        },
        'communion-pretre': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'communion-fideles': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'ablutions': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'postcommunion': { posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu', actions: [] },
        'renvoi-benediction': {
          posture: 'À genoux près du prie-Dieu.', position: 'pres-prie-dieu',
          actions: [
            { si: { rolePresent: 'chapelain' }, signal: 'Le célébrant bénit le peuple.', action: 'Il se signe.', fiche: 'Signe de croix', position: 'pres-prie-dieu', niveau: 'usage' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout ; génuflexion à *Et Verbum caro factum est*.', position: 'pres-prie-dieu',
          actions: [
            { si: { rolePresent: 'chapelain' }, signal: 'Le célébrant commence le dernier évangile.', action: 'Il se lève avec l’évêque, fait les trois petits signes de croix et la génuflexion à *Et Verbum caro factum est*.', fiche: 'Debout ; trois petits signes de croix ; génuflexion à *Et Verbum caro factum est*', position: 'pres-prie-dieu', niveau: 'rubrique' }
          ]
        },
        'prieres-apres': { posture: 'À genoux près du prie-Dieu ; il répond aux prières avec les fidèles.', position: 'pres-prie-dieu', actions: [] },
        'retour-sacristie': {
          posture: 'À genoux, puis debout.', position: 'pres-prie-dieu',
          actions: [
            { si: { rolePresent: 'chapelain' }, signal: 'Le célébrant, à la fin des prières, salue l’évêque.', action: 'Il accompagne l’évêque, qui se retire avant le célébrant.', fiche: 'Accompagner l’évêque, qui sort le premier', position: 'pres-prie-dieu', niveau: 'usage' }
          ]
        }
      }
    },

    /* =====================================================================
       ÉVÊQUE DIOCÉSAIN (assistant à la messe basse)
       ===================================================================== */
    'eveque': {
      resume: 'L’évêque diocésain assiste à la messe basse d’un prêtre, à un prie-Dieu placé devant l’autel, légèrement du côté de l’Épître. Il reçoit le livre à baiser après l’évangile et la paix avec l’instrument ; le célébrant le salue et, avant la bénédiction, s’incline vers lui comme pour lui en demander la permission.',
      vetements: 'Soutane violette, [[rochet]], [[mozette]], croix pectorale, [[calotte]] et [[barrette]] violettes.',
      objets: 'Aucun.',
      placeDebut: '[[prie-dieu|Prie-Dieu]] garni d’un tapis et de coussins, devant l’autel, légèrement du côté de l’Épître.',
      attention: [
        'Il se tient à genoux pendant toute la messe basse, comme les assistants, sauf aux deux évangiles où il est debout.',
        'Il n’est pas béni : le célébrant bénit le peuple du côté où l’évêque n’est pas, après lui avoir demandé la permission par une inclination.',
        'L’évêque ôte la calotte à la préface et la reprend après la communion.',
        'À la fin de la messe, il se retire avant le célébrant, qui l’attend au bas de l’autel.'
      ],
      deroule: {
        'sacristie-avant': {
          posture: 'Debout, puis à genoux au prie-Dieu ; tête couverte de la calotte.', position: 'prie-dieu',
          actions: [
            { signal: 'Avant l’entrée du célébrant.', action: 'Il se rend au prie-Dieu, accompagné du chapelain, et s’y agenouille.', fiche: 'Au prie-Dieu, à genoux', position: 'prie-dieu', niveau: 'usage' }
          ]
        },
        'entree': {
          posture: 'À genoux au prie-Dieu ; calotte sur la tête.', position: 'prie-dieu',
          actions: [
            { signal: 'Le célébrant, arrivé au bas de l’autel, le salue par une inclination profonde et attend, tourné vers lui.', action: 'Il lui fait signe de commencer la messe.', fiche: 'Signe de commencer', position: 'prie-dieu', niveau: 'rubrique' }
          ]
        },
        'prieres-bas': { posture: 'À genoux au prie-Dieu ; il s’incline et se frappe la poitrine au Confiteor comme les assistants.', position: 'prie-dieu', actions: [] },
        'introit-kyrie': { posture: 'À genoux au prie-Dieu.', position: 'prie-dieu', actions: [] },
        'gloria': { posture: 'À genoux au prie-Dieu ; signe de croix à *Cum Sancto Spiritu*.', position: 'prie-dieu', actions: [] },
        'collecte': { posture: 'À genoux au prie-Dieu.', position: 'prie-dieu', actions: [] },
        'epitre': { posture: 'À genoux au prie-Dieu.', position: 'prie-dieu', actions: [] },
        'evangile': {
          posture: 'Debout au prie-Dieu pendant l’évangile ; à genoux pour baiser le livre.', position: 'prie-dieu',
          actions: [
            { signal: 'Le célébrant annonce l’évangile.', action: 'Il se lève et fait du pouce les trois petits signes de croix sur le front, la bouche et la poitrine.', fiche: 'Debout ; trois petits signes de croix', position: 'prie-dieu', niveau: 'rubrique' },
            { si: { rolePresent: 'chapelain' }, signal: 'Le chapelain lui présente le missel ouvert.', action: 'Il baise le début du texte de l’évangile en disant la formule.', fiche: 'Baiser du livre, **Per evangelica dicta**', position: 'prie-dieu', texte: 'Per evangelica dicta deleantur nostra delicta.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'usage', note: 'L’évêque dit la formule en baisant le livre.' },
            { si: { roleAbsent: 'chapelain' }, signal: 'Le servant lui présente le missel ouvert.', action: 'Il baise le début du texte de l’évangile en disant la formule.', fiche: 'Baiser du livre, **Per evangelica dicta**', position: 'prie-dieu', texte: 'Per evangelica dicta deleantur nostra delicta.', voix: 'secret', livre: 'Missel, Ordinaire de la messe', niveau: 'usage', note: 'L’évêque dit la formule en baisant le livre.' }
          ]
        },
        'credo': { posture: 'À genoux au prie-Dieu ; il s’incline à *Et incarnatus est*.', position: 'prie-dieu', actions: [] },
        'offertoire': { posture: 'À genoux au prie-Dieu.', position: 'prie-dieu', actions: [] },
        'lavabo': { posture: 'À genoux au prie-Dieu.', position: 'prie-dieu', actions: [] },
        'preface-sanctus': {
          posture: 'À genoux au prie-Dieu ; tête découverte à partir de la préface.', position: 'prie-dieu',
          actions: [
            { signal: 'Le célébrant commence la préface (*Per omnia saecula saeculorum*).', action: 'Il ôte la [[calotte]].', fiche: 'Calotte ôtée', position: 'prie-dieu', niveau: 'usage' }
          ]
        },
        'canon-avant': { posture: 'À genoux au prie-Dieu, tête découverte.', position: 'prie-dieu', actions: [] },
        'consecration': { posture: 'À genoux au prie-Dieu, tête découverte.', position: 'prie-dieu', actions: [] },
        'canon-fin': { posture: 'À genoux au prie-Dieu.', position: 'prie-dieu', actions: [] },
        'pater-agnus': {
          posture: 'À genoux au prie-Dieu.', position: 'prie-dieu',
          actions: [
            { si: { rolePresent: 'chapelain' }, signal: 'Le chapelain lui présente l’instrument de paix en disant *Pax tecum*.', action: 'Il répond *Et cum spiritu tuo* et baise l’instrument.', fiche: '**Et cum spiritu tuo** ; baiser de l’instrument', position: 'prie-dieu', niveau: 'rubrique' },
            { si: { roleAbsent: 'chapelain' }, signal: 'Le servant lui présente l’instrument de paix en disant *Pax tecum*.', action: 'Il répond *Et cum spiritu tuo* et baise l’instrument.', fiche: '**Et cum spiritu tuo** ; baiser de l’instrument', position: 'prie-dieu', niveau: 'rubrique' }
          ]
        },
        'communion-pretre': { posture: 'À genoux au prie-Dieu.', position: 'prie-dieu', actions: [] },
        'communion-fideles': { posture: 'À genoux au prie-Dieu.', position: 'prie-dieu', actions: [] },
        'ablutions': {
          posture: 'À genoux au prie-Dieu.', position: 'prie-dieu',
          actions: [
            { signal: 'La communion est achevée : le célébrant prend la purification.', action: 'Il reprend la calotte.', fiche: 'Calotte remise', position: 'prie-dieu', niveau: 'usage', note: 'Calotte ôtée jusqu’à la communion incluse.' }
          ]
        },
        'postcommunion': { posture: 'À genoux au prie-Dieu.', position: 'prie-dieu', actions: [] },
        'renvoi-benediction': {
          posture: 'À genoux au prie-Dieu.', position: 'prie-dieu',
          actions: [
            { signal: 'Le célébrant se tourne vers lui et s’incline profondément avant de bénir.', action: 'Il lui fait un signe de tête pour l’autoriser à bénir ; il n’est pas béni lui-même.', fiche: 'Signe de tête pour l’autoriser à bénir', position: 'prie-dieu', niveau: 'rubrique' }
          ]
        },
        'dernier-evangile': {
          posture: 'Debout au prie-Dieu ; génuflexion à *Et Verbum caro factum est*.', position: 'prie-dieu',
          actions: [
            { signal: 'Le célébrant annonce le dernier évangile.', action: 'Il se lève, fait les trois petits signes de croix et la génuflexion à *Et Verbum caro factum est*.', fiche: 'Debout ; trois petits signes de croix ; génuflexion à *Et Verbum caro factum est*', position: 'prie-dieu', niveau: 'rubrique' }
          ]
        },
        'prieres-apres': { posture: 'À genoux au prie-Dieu ; il dit les prières avec les fidèles.', position: 'prie-dieu', actions: [] },
        'retour-sacristie': {
          posture: 'À genoux au prie-Dieu.', position: 'prie-dieu',
          actions: [
            { signal: 'Le célébrant, au bas de l’autel, se tourne vers lui et le salue d’une inclination profonde.', action: 'Il se retire avec le chapelain ; le célébrant attend qu’il soit parti.', fiche: 'Sortir le premier, avec le chapelain', position: 'prie-dieu', niveau: 'usage' }
          ]
        }
      }
    }
  }
};
