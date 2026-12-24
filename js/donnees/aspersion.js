/* =========================================================================
   aspersion.js — Partie facultative : aspersion de l'eau bénite
   (Asperges me, ou Vidi aquam au temps pascal), avant la messe principale
   du dimanche.
   -------------------------------------------------------------------------
   Une partie facultative est enregistrée dans PARTIES_FACULTATIVES.
   Le moteur l'insère avant la partie « insererAvant » quand la case est
   cochée et que la configuration la propose (champ « facultatives » de la
   configuration dans basse.js, chantee.js…). D'autres parties facultatives
   pourront être ajoutées de la même façon, dans leur propre fichier.

   Champs :
     libelle      : texte de la case à cocher ;
     libelleCourt : mot affiché dans le résumé du panneau ;
     insererAvant : identifiant de la partie devant laquelle s'insérer ;
     parties      : parties ajoutées ({ id, titre, note }) ;
     types        : contenu par type de messe :
                    types.basse = { redige: true/false ou { sansEveque, avecEveque },
                                    roles: { idRole: { deroule: { idPartie: { posture, position, actions } } } } }
   Les changements de vêtements du célébrant hors de la partie
   « aspersion » (sacristie, entrée) se saisissent dans le fichier du type
   de messe, avec la condition si: { avec: ['aspersion'] }.

   Sources : Missel de 1962 (rite de l'aspersion, en tête de l'Ordinaire ;
   Code des rubriques pour la chape) ; réponses de l’utilisateur V42 et V43
   (bénitier, chape, barrette, carton des versets) ; V01 et V08 (sources/).
   Phase 2a : messe basse et messe chantée sans évêque ; phase 2b : évêque
   présent (V03, rite de Stehle) : le célébrant lui présente l’aspersoir,
   l’évêque se signe, asperge le célébrant et ceux qui l’accompagnent.
   ========================================================================= */

var PARTIES_FACULTATIVES = PARTIES_FACULTATIVES || {};

PARTIES_FACULTATIVES.aspersion = {
  libelle: 'Aspersion avant la messe (Asperges me, ou Vidi aquam au temps pascal)',
  libelleCourt: 'aspersion',
  insererAvant: 'prieres-bas',
  parties: [
    { id: 'aspersion', titre: 'Aspersion de l’eau bénite', note: 'Le dimanche, avant la messe principale, une seule fois dans la même église. *Asperges me* hors du temps pascal ; *Vidi aquam* de Pâques à la Pentecôte ; *Gloria Patri* omis au temps de la Passion. L’eau a été bénite auparavant, à la sacristie ou à l’autel.' }
  ],

  types: {


    /* =====================================================================
       MESSE BASSE (V01, V42, V43) : le bénitier est posé sur les marches
       avant la messe ; le servant à la droite du célébrant reçoit la
       barrette, la pose sur la banquette, puis porte le bénitier ; on lit
       l'antienne et son verset, et l'on reprend l'antienne au retour.
       ===================================================================== */
    basse: {
      redige: true,
      roles: {
        'celebrant': {
          deroule: {
            'aspersion': {
              posture: 'À genoux sur la marche inférieure pour commencer ; debout pour asperger ; debout au bas des marches pour les versets et l’oraison. En chape (ou en aube et étole), sans manipule.',
              position: 'bas-milieu',
              actions: [
                { signal: 'Agenouillé sur la marche inférieure, au milieu.', action: 'Il reçoit l’[[goupillon|aspersoir]] du servant agenouillé à sa droite (baisers d’usage : l’aspersoir, puis la main) ; il lit l’antienne et son verset et, pendant ce temps, asperge l’autel trois fois : au milieu, du côté de l’Évangile, du côté de l’Épître.', fiche: 'Antienne entonnée ; autel aspergé : milieu, côté Évangile, côté Épître', position: 'bas-milieu', texte: 'Asperges me, Domine, hyssopo… — Miserere mei, Deus… — Gloria Patri… (au temps pascal : Vidi aquam… — Confitemini Domino…)', voix: 'haute', livre: 'Missel, en tête de l’Ordinaire (aspersion de l’eau bénite)', niveau: 'rubrique', note: 'À la messe basse, il lit ce qui serait chanté : l’antienne et son verset au début, l’antienne reprise au retour.' },
                { si: { eveque: false, rolePresent: 'servant-2' }, signal: 'Autel aspergé.', action: 'Il s’asperge lui-même en se touchant le front avec l’aspersoir, se lève et asperge les servants, à genoux près de lui.', fiche: 'S’asperger au front ; asperger les servants', position: 'bas-milieu', niveau: 'rubrique' },
                { si: { eveque: false, roleAbsent: 'servant-2' }, signal: 'Autel aspergé.', action: 'Il s’asperge lui-même en se touchant le front avec l’aspersoir, se lève et asperge le servant, à genoux près de lui.', fiche: 'S’asperger au front ; asperger le servant', position: 'bas-milieu', niveau: 'rubrique' },
                { si: { eveque: true, rolePresent: 'servant-2' }, signal: 'Autel aspergé.', action: 'Sans s’asperger lui-même, il se lève et, accompagné des servants, va devant le prie-Dieu de l’évêque ; il lui fait une inclination profonde et lui présente l’aspersoir (baisers d’usage : l’aspersoir, puis la main de l’évêque).', fiche: 'Inclination profonde à l’évêque ; aspersoir présenté', position: 'prie-dieu', niveau: 'usage' },
                { si: { eveque: true, roleAbsent: 'servant-2' }, signal: 'Autel aspergé.', action: 'Sans s’asperger lui-même, il se lève et, accompagné du servant, va devant le prie-Dieu de l’évêque ; il lui fait une inclination profonde et lui présente l’aspersoir (baisers d’usage : l’aspersoir, puis la main de l’évêque).', fiche: 'Inclination profonde à l’évêque ; aspersoir présenté', position: 'prie-dieu', niveau: 'usage' },
                { si: { eveque: true }, signal: 'L’évêque s’est signé et l’a aspergé, ainsi que ceux qui l’accompagnent.', action: 'Il reçoit l’aspersoir (baisers d’usage : la main, puis l’aspersoir) et s’incline profondément devant l’évêque.', fiche: 'Aspersoir repris ; inclination profonde à l’évêque', position: 'prie-dieu', niveau: 'usage' },
                { si: { eveque: false, rolePresent: 'servant-2' }, signal: 'Servants aspergés.', action: 'Il va asperger les fidèles en parcourant l’allée de la nef (ou depuis l’entrée du chœur : au milieu, à sa gauche, à sa droite), le premier servant à sa droite portant le bénitier et soulevant le bord droit de la chape, le second servant soulevant le bord gauche.', fiche: 'Aspersion des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.' },
                { si: { eveque: false, roleAbsent: 'servant-2' }, signal: 'Servants aspergés.', action: 'Il va asperger les fidèles en parcourant l’allée de la nef (ou depuis l’entrée du chœur : au milieu, à sa gauche, à sa droite), le servant à sa droite portant le bénitier et soulevant le bord droit de la chape.', fiche: 'Aspersion des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.' },
                { si: { eveque: true, rolePresent: 'servant-2' }, signal: 'Aspersoir rendu par l’évêque.', action: 'Il va asperger les fidèles en parcourant l’allée de la nef (ou depuis l’entrée du chœur : au milieu, à sa gauche, à sa droite), le premier servant à sa droite portant le bénitier et soulevant le bord droit de la chape, le second servant soulevant le bord gauche.', fiche: 'Aspersion des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.' },
                { si: { eveque: true, roleAbsent: 'servant-2' }, signal: 'Aspersoir rendu par l’évêque.', action: 'Il va asperger les fidèles en parcourant l’allée de la nef (ou depuis l’entrée du chœur : au milieu, à sa gauche, à sa droite), le servant à sa droite portant le bénitier et soulevant le bord droit de la chape.', fiche: 'Aspersion des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.' },
                { signal: 'Revenu au bas des marches, au milieu.', action: 'Il rend l’aspersoir (baisers d’usage : la main, puis l’aspersoir), fait la révérence à l’autel et, debout, mains jointes, reprend l’antienne.', fiche: 'Révérence ; antienne reprise, debout', position: 'bas-milieu', texte: 'Asperges me… (au temps pascal : Vidi aquam…)', voix: 'haute', livre: 'Missel, en tête de l’Ordinaire', niveau: 'usage' },
                { si: { rolePresent: 'servant-2' }, signal: 'Antienne reprise.', action: 'Mains jointes, il lit les versets sur le carton que lui présente le second servant.', fiche: 'Versets et oraison', position: 'bas-milieu', texte: 'Ostende nobis, Domine, misericordiam tuam. — Domine, exaudi orationem meam. — Dominus vobiscum.', voix: 'haute', livre: 'Missel, en tête de l’Ordinaire', niveau: 'rubrique', note: 'Au temps pascal, *Alleluia* s’ajoute au premier verset et à sa réponse.' },
                { si: { roleAbsent: 'servant-2' }, signal: 'Antienne reprise.', action: 'Mains jointes, il lit les versets sur le carton que lui présente le servant.', fiche: 'Versets et oraison', position: 'bas-milieu', texte: 'Ostende nobis, Domine, misericordiam tuam. — Domine, exaudi orationem meam. — Dominus vobiscum.', voix: 'haute', livre: 'Missel, en tête de l’Ordinaire', niveau: 'rubrique', note: 'Au temps pascal, *Alleluia* s’ajoute au premier verset et à sa réponse.' },
                { signal: 'Le servant a répondu *Et cum spiritu tuo*.', action: 'Mains jointes, il dit *Oremus* et l’oraison.', fiche: false, position: 'bas-milieu', texte: 'Oremus. Exaudi nos, Domine sancte, Pater omnipotens, aeterne Deus…', voix: 'haute', livre: 'Missel, en tête de l’Ordinaire', niveau: 'rubrique' },
                { signal: 'Le servant a répondu *Amen*.', action: 'Il fait la révérence à l’autel et va à la banquette ; il y quitte la chape, prend le manipule et la chasuble, avec l’aide du servant.', fiche: 'Révérence ; banquette : manipule et chasuble', position: 'banquette', niveau: 'rubrique', note: 'Après l’aspersion, le célébrant quitte la chape et prend le manipule et la chasuble.' },
                { signal: 'Vêtu de la chasuble.', action: 'Il revient au bas des marches, au milieu, fait la révérence et commence les prières au bas de l’autel.', fiche: false, position: 'bas-milieu', niveau: 'rubrique' }
              ]
            }
          }
        },
        'servant': {
          deroule: {
            'aspersion': {
              posture: 'À genoux sur la marche inférieure, à droite du célébrant, le bénitier à la main ; puis debout à sa droite.',
              position: 'bas-epitre',
              actions: [
                { signal: 'Le célébrant s’est agenouillé.', action: 'À genoux à sa droite, le bénitier à la main, il lui présente l’aspersoir en baisant d’abord l’aspersoir, puis la main du célébrant.', fiche: 'À sa droite, bénitier en main ; aspersoir présenté', position: 'bas-epitre', niveau: 'rubrique', note: 'Baisers d’usage (*solita oscula*).' },
                { signal: 'Le célébrant lit l’antienne et asperge l’autel.', action: 'Il reste à genoux, le bénitier tenu à portée de l’aspersoir.', fiche: false, position: 'bas-epitre', niveau: 'rubrique' },
                { si: { eveque: false }, signal: 'Le célébrant se lève et l’asperge.', action: 'Il se signe, puis se lève.', fiche: 'Signe de croix ; debout', position: 'bas-epitre', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Le célébrant se lève pour aller présenter l’aspersoir à l’évêque.', action: 'Il se lève et l’accompagne devant le prie-Dieu de l’évêque, à sa droite, avec le bénitier ; quand l’évêque les asperge, il se signe ; puis il suit le célébrant vers les fidèles.', fiche: 'À sa droite, bénitier en main ; signe de croix à l’aspersion', position: 'prie-dieu', niveau: 'usage' },
                { signal: 'Le célébrant va asperger les fidèles.', action: 'Il l’accompagne à sa droite, le bénitier dans la main droite, en soulevant de la main gauche le bord droit de la chape.', fiche: 'À sa droite, bénitier en main ; chape soulevée', position: 'nef', niveau: 'usage' },
                { signal: 'Revenus au bas des marches.', action: 'Il reçoit l’aspersoir (baisers d’usage : la main, puis l’aspersoir), fait la génuflexion *in plano* avec le célébrant, pose le bénitier sur la crédence et revient à sa droite avec le carton des versets, qu’il lui présente.', fiche: 'Aspersoir repris ; génuflexion *in plano* ; carton des versets', position: 'bas-epitre', niveau: 'usage' },
                { signal: 'Le célébrant lit les versets et l’oraison.', action: 'Il répond.', fiche: 'Réponses', position: 'bas-epitre', niveau: 'rubrique' },
                { signal: 'Le célébrant va à la banquette après l’oraison.', action: 'Il l’accompagne, l’aide à quitter la chape et à revêtir le manipule et la chasuble ; puis il revient au milieu (génuflexion *in plano*) et s’agenouille à gauche de la place du célébrant, pour les prières au bas de l’autel.', fiche: 'Aide au changement d’ornements ; à genoux au bas des marches, à gauche', position: 'bas-evangile', niveau: 'usage' }
              ]
            }
          }
        },
        'servant-1': {
          deroule: {
            'aspersion': {
              posture: 'À genoux sur la marche inférieure, à droite du célébrant, le bénitier à la main ; puis debout à sa droite.',
              position: 'bas-epitre',
              actions: [
                { signal: 'Le célébrant s’est agenouillé.', action: 'À genoux à sa droite, le bénitier à la main, il lui présente l’aspersoir (baisers d’usage : l’aspersoir, puis la main).', fiche: 'À sa droite, bénitier en main ; aspersoir présenté', position: 'bas-epitre', niveau: 'usage' },
                { si: { eveque: false }, signal: 'Le célébrant se lève et asperge les servants.', action: 'Il se signe, puis se lève.', fiche: 'Signe de croix ; debout', position: 'bas-epitre', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Le célébrant se lève pour aller présenter l’aspersoir à l’évêque.', action: 'Il se lève et l’accompagne devant le prie-Dieu de l’évêque, à sa droite, avec le bénitier ; quand l’évêque les asperge, il se signe ; puis il suit le célébrant vers les fidèles.', fiche: 'À sa droite, bénitier en main ; signe de croix à l’aspersion', position: 'prie-dieu', niveau: 'usage' },
                { signal: 'Le célébrant va asperger les fidèles.', action: 'Il l’accompagne à sa droite, le bénitier dans la main droite, en soulevant de la main gauche le bord droit de la chape.', fiche: 'À sa droite, bénitier en main ; chape soulevée', position: 'nef', niveau: 'usage' },
                { signal: 'Revenus au bas des marches.', action: 'Il reçoit l’aspersoir (baisers d’usage : la main, puis l’aspersoir), fait la génuflexion *in plano* avec le célébrant, pose le bénitier sur la crédence et revient à sa droite ; il répond aux versets et à l’oraison avec le second servant.', fiche: 'Aspersoir repris ; génuflexion *in plano* ; bénitier à la crédence ; réponses', position: 'bas-epitre', niveau: 'usage' },
                { signal: 'Le célébrant va à la banquette après l’oraison.', action: 'Il l’accompagne et l’aide, avec le second servant, à quitter la chape et à revêtir le manipule et la chasuble ; puis il revient s’agenouiller *in plano* à droite de la place du célébrant.', fiche: 'Aide au changement d’ornements ; à genoux au bas des marches, à droite', position: 'bas-epitre', niveau: 'usage' }
              ]
            }
          }
        },
        'servant-2': {
          deroule: {
            'aspersion': {
              posture: 'À genoux sur la marche inférieure, à gauche du célébrant ; puis debout à sa gauche.',
              position: 'bas-evangile',
              actions: [
                { si: { eveque: false }, signal: 'Le célébrant se lève et asperge les servants.', action: 'Il se signe, puis se lève.', fiche: 'Signe de croix ; debout', position: 'bas-evangile', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Le célébrant se lève pour aller présenter l’aspersoir à l’évêque.', action: 'Il se lève et l’accompagne devant le prie-Dieu de l’évêque, à sa gauche ; quand l’évêque les asperge, il se signe ; puis il suit le célébrant vers les fidèles.', fiche: 'À sa gauche ; signe de croix à l’aspersion', position: 'prie-dieu', niveau: 'usage' },
                { signal: 'Le célébrant va asperger les fidèles.', action: 'Il l’accompagne à sa gauche, en soulevant le bord gauche de la chape.', fiche: 'À sa gauche, chape soulevée', position: 'nef', niveau: 'usage' },
                { signal: 'Revenus au bas des marches.', action: 'Il fait la génuflexion *in plano* avec le célébrant, prend le carton des versets et le tient devant lui pendant qu’il reprend l’antienne, lit les versets et l’oraison ; il y répond avec le premier servant.', fiche: 'Génuflexion *in plano* ; carton des versets devant lui ; réponses', position: 'bas-evangile', niveau: 'usage' },
                { signal: 'Le célébrant va à la banquette après l’oraison.', action: 'Il remet le carton à sa place, aide le célébrant à changer de vêtements, puis revient s’agenouiller *in plano* à gauche de la place du célébrant.', fiche: 'Aide au changement d’ornements ; à genoux *in plano*, à gauche', position: 'bas-evangile', niveau: 'usage' }
              ]
            }
          }
        },
        'chapelain': {
          deroule: {
            'aspersion': {
              posture: 'Près de l’évêque, un peu en arrière ; il en suit les postures.',
              position: 'pres-prie-dieu',
              actions: [
                { si: { rolePresent: 'chapelain' }, signal: 'Le célébrant présente l’aspersoir à l’évêque.', action: 'Il se tient près de l’évêque, un peu en arrière, et se signe quand l’eau bénite l’atteint.', fiche: 'Près de l’évêque ; signe de croix', position: 'pres-prie-dieu', niveau: 'usage' }
              ]
            }
          }
        },
        'eveque': {
          deroule: {
            'aspersion': {
              posture: 'À genoux au prie-Dieu ; debout pour recevoir l’aspersoir.',
              position: 'prie-dieu',
              actions: [
                { signal: 'Le célébrant, devant lui, s’incline profondément et lui présente l’aspersoir.', action: 'Debout, il prend l’aspersoir, se signe, asperge le célébrant puis ceux qui l’accompagnent, et lui rend l’aspersoir.', fiche: 'Debout ; signe de croix ; asperger le célébrant et sa suite ; aspersoir rendu', position: 'prie-dieu', niveau: 'usage' },
                { signal: 'Le célébrant s’est incliné et va asperger les fidèles.', action: 'Il reprend sa posture pour la suite de l’aspersion.', fiche: false, position: 'prie-dieu', niveau: 'usage' }
              ]
            }
          }
        }
      }
    },

    /* =====================================================================
       MESSE CHANTÉE : le célébrant entonne l’antienne, le chœur poursuit.
       Le thuriféraire porte le bénitier dans la procession et le tient
       pendant l’aspersion, à droite du célébrant, en soulevant le bord droit
       de la chape ; le cérémoniaire soulève le bord gauche ; les acolytes
       attendent à leur place (V41, V42, V47). Sans thuriféraire, le bénitier
       est posé d’avance sur les marches et le premier acolyte (ou le
       servant) le porte ; le second acolyte soulève le bord gauche.
       ===================================================================== */
    chantee: {
      redige: true,
      roles: {
        'celebrant': {
          deroule: {
            'aspersion': {
              posture: 'À genoux sur la marche inférieure pour l’intonation ; debout pour asperger ; debout au bas des marches pour les versets et l’oraison. En chape, sans manipule.',
              position: 'bas-milieu',
              actions: [
                { si: { rolePresent: 'thuriferaire' }, signal: 'Agenouillé sur la marche inférieure, au milieu.', action: 'Il reçoit l’[[goupillon|aspersoir]] de celui qui tient le bénitier, agenouillé à sa droite (le thuriféraire) (baisers d’usage : l’aspersoir, puis la main), entonne l’antienne et, pendant que le chœur la poursuit, asperge l’autel trois fois : au milieu, du côté de l’Évangile, du côté de l’Épître.', fiche: 'Antienne entonnée ; autel aspergé : milieu, côté Évangile, côté Épître', position: 'bas-milieu', texte: 'Asperges me, Domine (au temps pascal : Vidi aquam)', voix: 'chante', livre: 'Missel, en tête de l’Ordinaire (aspersion de l’eau bénite) ; Graduel', niveau: 'rubrique' },
                { si: { roleAbsent: 'thuriferaire', rolePresent: 'acolyte-1' }, signal: 'Agenouillé sur la marche inférieure, au milieu.', action: 'Il reçoit l’[[goupillon|aspersoir]] de celui qui tient le bénitier, agenouillé à sa droite (le premier acolyte) (baisers d’usage : l’aspersoir, puis la main), entonne l’antienne et, pendant que le chœur la poursuit, asperge l’autel trois fois : au milieu, du côté de l’Évangile, du côté de l’Épître.', fiche: 'Antienne entonnée ; autel aspergé : milieu, côté Évangile, côté Épître', position: 'bas-milieu', texte: 'Asperges me, Domine (au temps pascal : Vidi aquam)', voix: 'chante', livre: 'Missel, en tête de l’Ordinaire (aspersion de l’eau bénite) ; Graduel', niveau: 'rubrique' },
                { si: { roleAbsent: 'acolyte-1' }, signal: 'Agenouillé sur la marche inférieure, au milieu.', action: 'Il reçoit l’[[goupillon|aspersoir]] de celui qui tient le bénitier, agenouillé à sa droite (le servant) (baisers d’usage : l’aspersoir, puis la main), entonne l’antienne et, pendant que le chœur la poursuit, asperge l’autel trois fois : au milieu, du côté de l’Évangile, du côté de l’Épître.', fiche: 'Antienne entonnée ; autel aspergé : milieu, côté Évangile, côté Épître', position: 'bas-milieu', texte: 'Asperges me, Domine (au temps pascal : Vidi aquam)', voix: 'chante', livre: 'Missel, en tête de l’Ordinaire (aspersion de l’eau bénite) ; Graduel', niveau: 'rubrique' },
                { si: { eveque: false }, signal: 'Autel aspergé.', action: 'Il s’asperge lui-même en se touchant le front avec l’aspersoir, se lève et asperge les servants agenouillés près de lui.', fiche: 'S’asperger au front ; asperger les servants', position: 'bas-milieu', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Autel aspergé.', action: 'Sans s’asperger lui-même, il se lève et, accompagné du porte-bénitier et de celui qui tient l’autre bord de la chape, va devant l’évêque, à son siège ; il lui fait une inclination profonde et lui présente l’aspersoir (baisers d’usage : l’aspersoir, puis la main de l’évêque).', fiche: 'Inclination profonde à l’évêque ; aspersoir présenté', position: 'siege-eveque', niveau: 'usage' },
                { si: { eveque: true }, signal: 'L’évêque s’est signé et l’a aspergé, ainsi que ceux qui l’accompagnent.', action: 'Il reçoit l’aspersoir (baisers d’usage : la main, puis l’aspersoir) et s’incline profondément devant l’évêque.', fiche: 'Aspersoir repris ; inclination profonde à l’évêque', position: 'siege-eveque', niveau: 'usage' },
                { si: { eveque: false, rolePresent: 'ceremoniaire' }, signal: 'Servants aspergés.', action: 'Il asperge le clergé du chœur s’il y en a, puis va asperger les fidèles en parcourant l’allée de la nef, le thuriféraire à sa droite avec le bénitier, soulevant le bord droit de la chape, et à sa gauche le cérémoniaire, soulevant l’autre bord, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'Aspersion du chœur, puis des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.', moment: 'nef' },
                { si: { eveque: false, rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, signal: 'Servants aspergés.', action: 'Il asperge le clergé du chœur s’il y en a, puis va asperger les fidèles en parcourant l’allée de la nef, le thuriféraire à sa droite avec le bénitier, soulevant le bord droit de la chape, et à sa gauche le premier acolyte, soulevant l’autre bord, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'Aspersion du chœur, puis des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.', moment: 'nef' },
                { si: { eveque: false, roleAbsent: 'thuriferaire', rolePresent: 'acolyte-1' }, signal: 'Servants aspergés.', action: 'Il asperge le clergé du chœur s’il y en a, puis va asperger les fidèles en parcourant l’allée de la nef, le premier acolyte à sa droite avec le bénitier, soulevant le bord droit de la chape, et à sa gauche le second acolyte, soulevant l’autre bord, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'Aspersion du chœur, puis des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.', moment: 'nef' },
                { si: { eveque: false, roleAbsent: 'acolyte-1' }, signal: 'Servants aspergés.', action: 'Il asperge le clergé du chœur s’il y en a, puis va asperger les fidèles en parcourant l’allée de la nef, le servant à sa droite avec le bénitier, soulevant le bord droit de la chape, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'Aspersion du chœur, puis des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.', moment: 'nef' },
                { si: { eveque: true, rolePresent: 'ceremoniaire' }, signal: 'Aspersoir rendu par l’évêque.', action: 'Il asperge le clergé du chœur s’il y en a, puis va asperger les fidèles en parcourant l’allée de la nef, le thuriféraire à sa droite avec le bénitier, soulevant le bord droit de la chape, et à sa gauche le cérémoniaire, soulevant l’autre bord, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'Aspersion du chœur, puis des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.', moment: 'nef' },
                { si: { eveque: true, rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, signal: 'Aspersoir rendu par l’évêque.', action: 'Il asperge le clergé du chœur s’il y en a, puis va asperger les fidèles en parcourant l’allée de la nef, le thuriféraire à sa droite avec le bénitier, soulevant le bord droit de la chape, et à sa gauche le premier acolyte, soulevant l’autre bord, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'Aspersion du chœur, puis des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.', moment: 'nef' },
                { si: { eveque: true, roleAbsent: 'thuriferaire', rolePresent: 'acolyte-1' }, signal: 'Aspersoir rendu par l’évêque.', action: 'Il asperge le clergé du chœur s’il y en a, puis va asperger les fidèles en parcourant l’allée de la nef, le premier acolyte à sa droite avec le bénitier, soulevant le bord droit de la chape, et à sa gauche le second acolyte, soulevant l’autre bord, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'Aspersion du chœur, puis des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.', moment: 'nef' },
                { si: { eveque: true, roleAbsent: 'acolyte-1' }, signal: 'Aspersoir rendu par l’évêque.', action: 'Il asperge le clergé du chœur s’il y en a, puis va asperger les fidèles en parcourant l’allée de la nef, le servant à sa droite avec le bénitier, soulevant le bord droit de la chape, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'Aspersion du chœur, puis des fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.', moment: 'nef' },
                { signal: 'Le chœur chante le *Gloria Patri*.', action: 'Il se retourne vers l’autel et s’incline avec ceux qui l’accompagnent, puis poursuit l’aspersion.', fiche: 'Vers l’autel, incliné ; puis poursuivre', position: 'nef', niveau: 'usage', moment: 'gloria-patri' },
                { signal: 'Revenu au bas des marches, au milieu.', action: 'Il rend l’aspersoir (baisers d’usage : la main, puis l’aspersoir), fait la révérence à l’autel et attend debout, mains jointes, que le chœur ait achevé l’antienne.', fiche: 'Révérence ; debout jusqu’à la fin de l’antienne', position: 'bas-milieu', niveau: 'rubrique', moment: 'retour' },
                { si: { rolePresent: 'ceremoniaire' }, signal: 'Le chœur a achevé l’antienne.', action: 'Mains jointes, il chante les versets, puis *Dominus vobiscum*, *Oremus* et l’oraison, sur le livre que lui présente le cérémoniaire, passé à sa droite.', fiche: 'Versets et oraison', position: 'bas-milieu', texte: 'Ostende nobis, Domine, misericordiam tuam. — Domine, exaudi orationem meam. — Dominus vobiscum. — Oremus. Exaudi nos, Domine sancte…', voix: 'chante', livre: 'Missel, en tête de l’Ordinaire', niveau: 'rubrique', note: 'Au temps pascal, *Alleluia* s’ajoute au premier verset et à sa réponse.' },
                { si: { roleAbsent: 'ceremoniaire', rolePresent: 'acolyte-1' }, signal: 'Le chœur a achevé l’antienne.', action: 'Mains jointes, il chante les versets, puis *Dominus vobiscum*, *Oremus* et l’oraison, sur le livre que lui présente celui qui se tient à sa gauche (un acolyte).', fiche: 'Versets et oraison', position: 'bas-milieu', texte: 'Ostende nobis, Domine, misericordiam tuam. — Domine, exaudi orationem meam. — Dominus vobiscum. — Oremus. Exaudi nos, Domine sancte…', voix: 'chante', livre: 'Missel, en tête de l’Ordinaire', niveau: 'rubrique', note: 'Au temps pascal, *Alleluia* s’ajoute au premier verset et à sa réponse.' },
                { si: { roleAbsent: 'acolyte-1' }, signal: 'Le chœur a achevé l’antienne.', action: 'Mains jointes, il chante les versets, puis *Dominus vobiscum*, *Oremus* et l’oraison, sur le livre que lui présente celui qui se tient à sa gauche (le servant).', fiche: 'Versets et oraison', position: 'bas-milieu', texte: 'Ostende nobis, Domine, misericordiam tuam. — Domine, exaudi orationem meam. — Dominus vobiscum. — Oremus. Exaudi nos, Domine sancte…', voix: 'chante', livre: 'Missel, en tête de l’Ordinaire', niveau: 'rubrique', note: 'Au temps pascal, *Alleluia* s’ajoute au premier verset et à sa réponse.' },
                { si: { rolePresent: 'ceremoniaire' }, signal: 'Le chœur a répondu *Amen*.', action: 'Il fait la révérence à l’autel et va à la banquette ; il y quitte la chape, prend le manipule et la chasuble, avec l’aide du cérémoniaire.', fiche: 'Banquette : manipule et chasuble', position: 'banquette', niveau: 'rubrique' },
                { si: { roleAbsent: 'ceremoniaire', rolePresent: 'acolyte-1' }, signal: 'Le chœur a répondu *Amen*.', action: 'Il fait la révérence à l’autel et va à la banquette ; il y quitte la chape, prend le manipule et la chasuble, avec l’aide du premier acolyte.', fiche: 'Banquette : manipule et chasuble', position: 'banquette', niveau: 'rubrique' },
                { si: { roleAbsent: 'acolyte-1' }, signal: 'Le chœur a répondu *Amen*.', action: 'Il fait la révérence à l’autel et va à la banquette ; il y quitte la chape, prend le manipule et la chasuble, avec l’aide du servant.', fiche: 'Révérence ; banquette : manipule et chasuble', position: 'banquette', niveau: 'rubrique' },
                { signal: 'Vêtu de la chasuble.', action: 'Il revient au bas des marches, au milieu, par le chemin le plus long, fait la révérence et commence les prières au bas de l’autel, pendant que le chœur commence l’introït.', fiche: false, position: 'bas-milieu', niveau: 'rubrique' }
              ]
            }
          }
        },
        'servant': {
          deroule: {
            'aspersion': {
              posture: 'À genoux sur la marche inférieure, à droite du célébrant, le bénitier à la main ; puis debout à sa droite.',
              position: 'bas-epitre',
              actions: [
                { signal: 'Le célébrant s’est agenouillé.', action: 'Il lui présente l’aspersoir en baisant d’abord l’aspersoir, puis la main du célébrant ; il tient le bénitier à sa portée.', fiche: 'Aspersoir présenté, bénitier à portée', position: 'bas-epitre', niveau: 'rubrique' },
                { si: { eveque: false }, signal: 'Le célébrant se lève et l’asperge.', action: 'Il se signe, puis se lève.', fiche: 'Signe de croix ; debout', position: 'bas-epitre', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Le célébrant se lève pour aller présenter l’aspersoir à l’évêque.', action: 'Il se lève et l’accompagne devant l’évêque, à son siège, à sa droite, avec le bénitier ; quand l’évêque les asperge, il se signe ; puis il suit le célébrant vers le chœur et les fidèles.', fiche: 'À sa droite, bénitier en main ; signe de croix à l’aspersion', position: 'siege-eveque', niveau: 'usage' },
                { signal: 'Le célébrant va asperger les fidèles.', action: 'Il l’accompagne à sa droite, le bénitier dans la main droite, en soulevant de la main gauche le bord droit de la chape.', fiche: 'À sa droite, bénitier en main ; chape soulevée', position: 'nef-droite-celebrant', niveau: 'usage', moment: 'nef' },
                { signal: 'Le chœur chante le *Gloria Patri*.', action: 'Il se retourne vers l’autel avec le célébrant et s’incline.', fiche: 'Vers l’autel, incliné', position: 'nef-droite-celebrant', niveau: 'usage', moment: 'gloria-patri' },
                { signal: 'Revenus au bas des marches.', action: 'Il reçoit l’aspersoir (baisers d’usage : la main, puis l’aspersoir), fait la génuflexion *in plano*, pose le bénitier sur la crédence et présente au célébrant le livre (ou le carton) des versets et de l’oraison.', fiche: 'Aspersoir repris ; génuflexion *in plano* ; livre des versets', position: 'bas-epitre', niveau: 'usage', moment: 'retour' },
                { signal: 'Le chœur a répondu *Amen* à l’oraison.', action: 'Il remet le livre à sa place, accompagne le célébrant à la banquette, l’aide à quitter la chape et à revêtir le manipule et la chasuble ; puis il revient s’agenouiller à gauche de la place du célébrant, au bas des marches.', fiche: 'Aide au changement d’ornements ; à genoux au bas des marches, à gauche', position: 'bas-evangile', niveau: 'usage' }
              ]
            }
          }
        },
        'acolyte-1': {
          deroule: {
            'aspersion': {
              posture: [{ si: { roleAbsent: 'thuriferaire' }, texte: 'À droite du célébrant, avec le bénitier.' }, { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, texte: 'À gauche du célébrant.' }, { si: { rolePresent: 'ceremoniaire' }, texte: 'À genoux à sa place, près de la banquette.' }],
              position: [{ si: { roleAbsent: 'thuriferaire' }, texte: 'bas-epitre' }, { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, texte: 'bas-evangile' }, { si: { rolePresent: 'ceremoniaire' }, texte: 'banquette-acolyte-1' }],
              actions: [
                { si: { eveque: true, roleAbsent: 'ceremoniaire' }, signal: 'Le célébrant, ayant aspergé l’autel, va présenter l’aspersoir à l’évêque.', action: 'Il l’accompagne devant l’évêque, à son siège, à la place qu’il occupe auprès de lui (à droite avec le bénitier, ou à gauche) ; quand l’évêque les asperge, il se signe ; puis il suit le célébrant vers le chœur et les fidèles.', fiche: 'L’accompagner ; signe de croix à l’aspersion ; puis vers les fidèles', position: 'siege-eveque', niveau: 'usage' },
                { si: { roleAbsent: 'thuriferaire' }, signal: 'Le célébrant s’est agenouillé.', action: 'À genoux à sa droite, le bénitier à la main, il lui présente l’aspersoir (baisers d’usage : l’aspersoir, puis la main).', fiche: 'À sa droite, bénitier en main ; aspersoir présenté', position: 'bas-epitre', niveau: 'usage' },
                { si: { roleAbsent: 'thuriferaire' }, signal: 'Le célébrant va asperger le chœur et les fidèles.', action: 'Après avoir reçu l’eau bénite (il se signe), il se lève et l’accompagne à sa droite, le bénitier dans la main droite, en soulevant de la main gauche le bord droit de la chape.', fiche: 'Signe de croix ; à sa droite : bénitier, chape soulevée', position: 'nef-droite-celebrant', niveau: 'usage', moment: 'nef' },
                { si: { roleAbsent: 'thuriferaire' }, signal: 'Le chœur chante le *Gloria Patri*.', action: 'Il se retourne vers l’autel avec le célébrant et s’incline.', fiche: 'Vers l’autel, incliné', position: 'nef-droite-celebrant', niveau: 'usage', moment: 'gloria-patri' },
                { si: { roleAbsent: 'thuriferaire' }, signal: 'Revenus au bas des marches.', action: 'Il reçoit l’aspersoir (baisers d’usage : la main, puis l’aspersoir), fait la génuflexion *in plano* avec le célébrant et pose le bénitier sur la crédence.', fiche: 'Aspersoir repris ; génuflexion *in plano* ; bénitier à la crédence', position: 'credence', niveau: 'usage', moment: 'retour' },
                { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, signal: 'Le célébrant s’est agenouillé.', action: 'À genoux à sa gauche, il se signe quand le célébrant l’asperge ; puis il l’accompagne à sa gauche dans le chœur et la nef, en soulevant le bord gauche de la chape ; au retour, il fait la génuflexion *in plano* et présente au célébrant le livre (ou le carton) des versets et de l’oraison.', fiche: 'Signe de croix ; à sa gauche, chape soulevée ; au retour, génuflexion *in plano*, livre des versets', position: 'bas-evangile', niveau: 'usage' },
                { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, signal: 'Le chœur chante le *Gloria Patri*.', action: 'Dans la nef, il se retourne vers l’autel avec le célébrant et s’incline.', fiche: 'Vers l’autel, incliné', position: 'nef-gauche-celebrant', niveau: 'usage', moment: 'gloria-patri' },
                { si: { rolePresent: 'ceremoniaire' }, signal: 'Le célébrant s’agenouille pour l’aspersion.', action: 'Il attend à genoux à sa place, près de la banquette, et se signe quand l’eau bénite l’atteint.', fiche: 'À genoux à sa place ; signe de croix', position: 'banquette-acolyte-1', niveau: 'usage', note: 'Les acolytes attendent à leur place.' },
                { si: { roleAbsent: 'thuriferaire' }, signal: 'Le chœur a répondu *Amen* à l’oraison.', action: 'Il remet le bénitier à sa place, accompagne le célébrant à la banquette et l’aide à changer de vêtements.', fiche: 'Bénitier rangé ; aide au changement d’ornements', position: 'banquette-acolyte-1', niveau: 'usage' },
                { si: { rolePresent: 'thuriferaire', roleAbsent: 'ceremoniaire' }, signal: 'Le chœur a répondu *Amen* à l’oraison.', action: 'Il remet le livre à sa place, accompagne le célébrant à la banquette et l’aide à changer de vêtements.', fiche: 'Livre rangé ; aide au changement d’ornements', position: 'banquette-acolyte-1', niveau: 'usage' },
                { si: { rolePresent: 'ceremoniaire' }, signal: 'Le chœur a répondu *Amen* à l’oraison.', action: 'Il reste à sa place.', fiche: false, position: 'banquette-acolyte-1', niveau: 'usage' },
                { si: { roleAbsent: 'ceremoniaire' }, signal: 'Le célébrant revient au bas des marches pour les prières.', action: 'Il prend sa place pour les prières au bas de l’autel, à genoux à droite du célébrant.', fiche: 'À genoux à sa droite', position: 'banquette-acolyte-1', niveau: 'usage' },
                { si: { rolePresent: 'ceremoniaire' }, signal: 'Le célébrant revient au bas des marches pour les prières.', action: 'Il prend sa place pour les prières au bas de l’autel, à genoux près de la banquette.', fiche: 'À genoux près de la banquette', position: 'banquette-acolyte-1', niveau: 'usage' }
              ]
            }
          }
        },
        'acolyte-2': {
          deroule: {
            'aspersion': {
              posture: [{ si: { roleAbsent: 'thuriferaire' }, texte: 'À gauche du célébrant.' }, { si: { rolePresent: 'thuriferaire' }, texte: 'À genoux à sa place, près de la banquette.' }],
              position: [{ si: { roleAbsent: 'thuriferaire' }, texte: 'bas-evangile' }, { si: { rolePresent: 'thuriferaire' }, texte: 'banquette-acolyte-2' }],
              actions: [
                { si: { eveque: true, roleAbsent: 'thuriferaire' }, signal: 'Le célébrant, ayant aspergé l’autel, va présenter l’aspersoir à l’évêque.', action: 'Il l’accompagne devant l’évêque, à son siège, à sa gauche ; quand l’évêque les asperge, il se signe ; puis il suit le célébrant vers le chœur et les fidèles.', fiche: 'À sa gauche ; signe de croix à l’aspersion ; puis vers les fidèles', position: 'siege-eveque', niveau: 'usage' },
                { si: { roleAbsent: 'thuriferaire' }, signal: 'Le célébrant se lève et asperge les servants.', action: 'À genoux à sa gauche, il se signe, puis se lève ; il l’accompagne à sa gauche dans le chœur et la nef, en soulevant le bord gauche de la chape.', fiche: 'Signe de croix ; à sa gauche, chape soulevée', position: 'bas-evangile', niveau: 'usage' },
                { si: { roleAbsent: 'thuriferaire' }, signal: 'Le chœur chante le *Gloria Patri*.', action: 'Il se retourne vers l’autel avec le célébrant et s’incline.', fiche: 'Vers l’autel, incliné', position: 'nef-gauche-celebrant', niveau: 'usage', moment: 'gloria-patri' },
                { si: { roleAbsent: 'thuriferaire' }, signal: 'Revenus au bas des marches.', action: 'Il fait la génuflexion *in plano* avec le célébrant, prend le livre (ou le carton) des versets et le présente au célébrant pour les versets et l’oraison.', fiche: 'Génuflexion *in plano* ; livre des versets devant lui', position: 'bas-evangile', niveau: 'usage', note: 'Carton tenu par le second acolyte.', moment: 'retour' },
                { si: { rolePresent: 'thuriferaire' }, signal: 'Le célébrant s’agenouille pour l’aspersion.', action: 'Il attend à genoux à sa place, près de la banquette, et se signe quand l’eau bénite l’atteint.', fiche: 'À genoux à sa place ; signe de croix', position: 'banquette-acolyte-2', niveau: 'usage', note: 'Les acolytes attendent à leur place.' },
                { si: { roleAbsent: 'ceremoniaire' }, signal: 'Le célébrant revient au bas des marches pour les prières.', action: 'Il prend sa place pour les prières au bas de l’autel, à genoux à gauche du célébrant.', fiche: 'À genoux à sa gauche', position: 'banquette-acolyte-2', niveau: 'usage' },
                { si: { rolePresent: 'ceremoniaire' }, signal: 'Le célébrant revient au bas des marches pour les prières.', action: 'Il prend sa place pour les prières au bas de l’autel, à genoux près de la banquette.', fiche: 'À genoux près de la banquette', position: 'banquette-acolyte-2', niveau: 'usage' }
              ]
            }
          }
        },
        'ceremoniaire': {
          deroule: {
            'aspersion': {
              posture: 'À genoux sur la marche inférieure, à gauche du célébrant ; puis debout à sa gauche, tenant le bord gauche de la chape ; au retour, à sa droite.',
              position: 'bas-evangile',
              actions: [
                { si: { eveque: false }, signal: 'Le célébrant asperge les servants.', action: 'Il se signe en recevant l’eau bénite, puis se lève.', fiche: 'Signe de croix ; debout', position: 'bas-evangile', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Le célébrant se lève pour aller présenter l’aspersoir à l’évêque.', action: 'Il se lève et l’accompagne devant l’évêque, à son siège, à sa gauche ; quand l’évêque les asperge, il se signe ; puis il suit le célébrant vers le chœur et les fidèles.', fiche: 'À sa gauche ; signe de croix à l’aspersion ; puis vers les fidèles', position: 'siege-eveque', niveau: 'usage' },
                { signal: 'Le célébrant va asperger le chœur et les fidèles.', action: 'Il l’accompagne à sa gauche en soulevant le bord gauche de la chape, le thuriféraire étant à sa droite avec le bénitier.', fiche: 'À sa gauche, chape soulevée', position: 'nef-gauche-celebrant', niveau: 'usage', moment: 'nef' },
                { signal: 'Le chœur chante le *Gloria Patri*.', action: 'Il se retourne vers l’autel avec le célébrant et s’incline.', fiche: 'Vers l’autel, incliné', position: 'nef-gauche-celebrant', niveau: 'usage', moment: 'gloria-patri' },
                { signal: 'Revenus au bas des marches.', action: 'Il fait la génuflexion *in plano* avec le célébrant et passe à sa droite pendant que le thuriféraire va poser le bénitier sur la crédence ; il prend le livre (ou le carton) et le présente ouvert au célébrant pour les versets et l’oraison.', fiche: 'Génuflexion *in plano* ; à sa droite : livre des versets', position: 'bas-epitre', niveau: 'usage', moment: 'retour' },
                { signal: 'Le chœur a répondu *Amen* à l’oraison.', action: 'Il remet le livre à sa place, accompagne le célébrant à la banquette et l’aide à quitter la chape et à revêtir le manipule et la chasuble.', fiche: 'Aide au changement d’ornements', position: 'pres-banquette', niveau: 'usage' },
                { signal: 'Le célébrant revient au bas des marches.', action: 'Il l’accompagne par le chemin le plus long et s’agenouille *in plano* à sa droite pour les prières au bas de l’autel.', fiche: 'L’accompagner ; à genoux à sa droite', position: 'bas-epitre', niveau: 'usage' }
              ]
            }
          }
        },
        'thuriferaire': {
          deroule: {
            'aspersion': {
              posture: 'À genoux sur la marche inférieure, à droite du célébrant, le bénitier à la main ; puis debout à sa droite. Après l’oraison, il reprend la chape du célébrant et la porte à la sacristie.',
              position: 'bas-epitre',
              actions: [
                { signal: 'Le célébrant s’est agenouillé.', action: 'À genoux à sa droite, le bénitier à la main, il lui présente l’aspersoir (baisers d’usage : l’aspersoir, puis la main).', fiche: 'À sa droite, bénitier en main ; aspersoir présenté', position: 'bas-epitre', niveau: 'usage', note: 'Le thuriféraire, qui a porté le bénitier dans la procession, le tient pour l’aspersion.' },
                { si: { eveque: false }, signal: 'Le célébrant se lève et asperge les servants.', action: 'Il se signe, puis se lève.', fiche: 'Signe de croix ; debout', position: 'bas-epitre', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Le célébrant se lève pour aller présenter l’aspersoir à l’évêque.', action: 'Il se lève et l’accompagne devant l’évêque, à son siège, à sa droite, avec le bénitier ; quand l’évêque les asperge, il se signe ; puis il suit le célébrant vers le chœur et les fidèles.', fiche: 'À sa droite, bénitier en main ; signe de croix à l’aspersion', position: 'siege-eveque', niveau: 'usage' },
                { signal: 'Le célébrant va asperger le chœur et les fidèles.', action: 'Il l’accompagne à sa droite, le bénitier dans la main droite, en soulevant de la main gauche le bord droit de la chape.', fiche: 'À sa droite, bénitier en main ; chape soulevée', position: 'nef-droite-celebrant', niveau: 'usage', moment: 'nef' },
                { signal: 'Le chœur chante le *Gloria Patri*.', action: 'Il se retourne vers l’autel avec le célébrant et s’incline.', fiche: 'Vers l’autel, incliné', position: 'nef-droite-celebrant', niveau: 'usage', moment: 'gloria-patri' },
                { signal: 'Revenus au bas des marches.', action: 'Il reçoit l’aspersoir (baisers d’usage : la main, puis l’aspersoir), fait la génuflexion *in plano* avec le célébrant, pose le bénitier sur la crédence et s’agenouille près d’elle.', fiche: 'Aspersoir repris, avec baisers ; génuflexion *in plano* ; bénitier à la crédence ; à genoux', position: 'credence', niveau: 'usage', moment: 'retour' },
                { signal: 'Le chœur a répondu *Amen* à l’oraison.', action: 'Il va à la banquette, reçoit la chape que le célébrant vient de quitter et la porte à la sacristie ; il revient ensuite s’agenouiller près de la crédence, et ira chercher l’encensoir une fois les prières au bas de l’autel terminées.', fiche: 'Chape à la sacristie ; à genoux près de la crédence', position: 'pres-banquette', niveau: 'usage' }
              ]
            }
          }
        },
        'naviculaire': {
          deroule: {
            'aspersion': {
              posture: 'À genoux près de la crédence.',
              position: 'credence',
              actions: [
                { signal: 'Le célébrant asperge les servants.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'credence', niveau: 'usage' }
              ]
            }
          }
        },
        'porte-flambeau-1': {
          deroule: {
            'aspersion': { posture: 'À genoux au banc des servants ; il se signe quand l’eau bénite l’atteint.', position: 'banc-servants', actions: [] }
          }
        },
        'porte-flambeau-2': {
          deroule: {
            'aspersion': { posture: 'À genoux au banc des servants ; il se signe quand l’eau bénite l’atteint.', position: 'banc-servants', actions: [] }
          }
        },
        'crucifere': {
          deroule: {
            'aspersion': { posture: 'À genoux au banc des servants, la croix placée dans son support ; il se signe quand l’eau bénite l’atteint.', position: 'banc-servants', actions: [] }
          }
        },
        'chapelain': {
          deroule: {
            'aspersion': {
              posture: 'Près de l’évêque, un peu en arrière ; il en suit les postures.',
              position: 'pres-siege-eveque',
              actions: [
                { si: { rolePresent: 'chapelain' }, signal: 'Le célébrant présente l’aspersoir à l’évêque.', action: 'Il se tient près de l’évêque, un peu en arrière, et se signe quand l’eau bénite l’atteint.', fiche: 'Près de l’évêque ; signe de croix', position: 'pres-siege-eveque', niveau: 'usage' }
              ]
            }
          }
        },
        'eveque': {
          deroule: {
            'aspersion': {
              posture: 'À son siège, au chœur ; debout pour recevoir l’aspersoir.',
              position: 'siege-eveque',
              actions: [
                { signal: 'Le célébrant, devant lui, s’incline profondément et lui présente l’aspersoir.', action: 'Debout, il prend l’aspersoir, se signe, asperge le célébrant puis ceux qui l’accompagnent, et lui rend l’aspersoir.', fiche: 'Debout ; signe de croix ; asperger le célébrant et sa suite ; aspersoir rendu', position: 'siege-eveque', niveau: 'usage' },
                { signal: 'Le célébrant s’est incliné et va asperger les fidèles.', action: 'Il reprend sa posture pour la suite de l’aspersion.', fiche: false, position: 'siege-eveque', niveau: 'usage' }
              ]
            }
          }
        }
      }
    },

    /* =====================================================================
       MESSE SOLENNELLE (phase 3a : clergé ; servants en phase 3b). Les
       ministres, sans manipule, soulèvent les bords de la chape ; le
       thuriféraire porte le bénitier ; le diacre présente l'aspersoir (V08).
       Évêque présent au trône (phase 4a, rubrique : RECAPITULATIF 3.6) : le
       célébrant asperge l’autel, va au trône présenter l’aspersoir à l’évêque,
       qui s’asperge, asperge le célébrant puis ses assistants ; le célébrant
       revient asperger le diacre, le sous-diacre, le chœur et le peuple.
       ===================================================================== */
    solennelle: {
      redige: { sansEveque: true, avecEveque: true },
      roles: {
        'celebrant': {
          deroule: {
            'aspersion': {
              posture: {
                sansEveque: 'À genoux sur la marche inférieure entre ses ministres pour l’intonation ; debout pour asperger ; debout au bas des marches pour les versets et l’oraison. En chape, sans manipule.',
                avecEveque: 'À genoux sur la marche inférieure entre ses ministres pour l’intonation ; debout pour asperger et pour aller au trône ; debout au bas des marches pour les versets et l’oraison. En chape, sans manipule.'
              },
              position: 'bas-milieu',
              actions: [
                { si: { eveque: false }, signal: 'Agenouillé sur la marche inférieure, au milieu ; le diacre lui présente l’aspersoir (baisers d’usage : l’aspersoir, puis la main).', action: 'Il entonne l’antienne et, pendant que le chœur la poursuit, asperge l’autel trois fois : au milieu, du côté de l’Évangile, du côté de l’Épître.', fiche: 'Antienne entonnée ; autel aspergé : milieu, côté Évangile, côté Épître', position: 'bas-milieu', texte: 'Asperges me, Domine (au temps pascal : Vidi aquam)', voix: 'chante', livre: 'Missel, en tête de l’Ordinaire (aspersion de l’eau bénite) ; Graduel', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Agenouillé sur la marche inférieure, au milieu ; le diacre lui présente l’aspersoir, sans les baisers d’usage.', action: 'Il entonne l’antienne et, pendant que le chœur la poursuit, asperge l’autel trois fois : au milieu, du côté de l’Évangile, du côté de l’Épître.', fiche: 'Antienne entonnée ; autel aspergé : milieu, côté Évangile, côté Épître', position: 'bas-milieu', texte: 'Asperges me, Domine (au temps pascal : Vidi aquam)', voix: 'chante', livre: 'Missel, en tête de l’Ordinaire (aspersion de l’eau bénite) ; Graduel', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Autel aspergé.', action: 'Sans s’asperger lui-même, il se lève et va au trône, précédé du second cérémoniaire et accompagné du thuriféraire qui porte le bénitier ; le diacre et le sous-diacre restent à genoux au bas de l’autel.', fiche: 'Au trône, sans s’asperger, avec le thuriféraire', position: 'devant-trone', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Arrivé devant le trône ; l’évêque s’est levé et découvert.', action: 'Il s’incline profondément et présente l’aspersoir à l’évêque en baisant l’aspersoir, puis la main de l’évêque.', fiche: 'Inclination profonde ; aspersoir présenté', position: 'devant-trone', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'L’évêque s’est aspergé et l’asperge.', action: 'Incliné, il se signe ; quand l’évêque a aspergé ses assistants et les servants du trône, il reprend l’aspersoir en baisant la main de l’évêque puis l’aspersoir, s’incline profondément et retourne au bas de l’autel.', fiche: 'Signe de croix ; aspersoir repris ; inclination profonde ; retour au bas de l’autel', position: 'devant-trone', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Revenu au bas des marches, au milieu.', action: 'Il asperge le diacre et le sous-diacre, qui se lèvent ; puis, debout entre eux, il asperge les servants et le clergé du chœur et parcourt la nef pour asperger les fidèles, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*) ; il salue l’évêque en passant devant le trône.', fiche: 'Asperger ses ministres, puis servants, chœur, fidèles ; salut de l’évêque au passage', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.' },
                { si: { eveque: false }, signal: 'Autel aspergé.', action: 'Il s’asperge lui-même en se touchant le front avec l’aspersoir, puis asperge le diacre et le sous-diacre ; il se lève avec eux.', fiche: 'S’asperger au front ; asperger ses ministres ; debout', position: 'bas-milieu', niveau: 'rubrique' },
                { si: { eveque: false }, signal: 'Debout entre ses ministres.', action: 'Il asperge les servants et le clergé du chœur, puis parcourt la nef pour asperger les fidèles, le diacre à sa droite et le sous-diacre à sa gauche soulevant les bords de la chape, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'Asperger servants, chœur, fidèles', position: 'nef', niveau: 'rubrique', note: 'La manière de parcourir la nef varie d’une église à l’autre.' },
                { si: { eveque: false }, signal: 'Revenu au bas des marches, au milieu.', action: 'Il rend l’aspersoir au diacre (baisers d’usage : la main, puis l’aspersoir), fait la révérence à l’autel avec ses ministres et attend debout, mains jointes, que le chœur ait achevé l’antienne.', fiche: 'Aspersoir au diacre ; révérence ; debout jusqu’à la fin de l’antienne', position: 'bas-milieu', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Revenu au bas des marches, au milieu, après l’aspersion du peuple.', action: 'Il rend l’aspersoir au diacre, sans les baisers d’usage, fait la révérence à l’autel avec ses ministres et attend debout, mains jointes, que le chœur ait achevé l’antienne.', fiche: 'Aspersoir au diacre ; révérence ; debout jusqu’à la fin de l’antienne', position: 'bas-milieu', niveau: 'rubrique' },
                { signal: 'Le chœur a achevé l’antienne.', action: 'Mains jointes, il chante les versets, puis *Dominus vobiscum*, *Oremus* et l’oraison, sur le livre (ou le carton) que le cérémoniaire a remis aux ministres et que le diacre et le sous-diacre tiennent devant lui.', fiche: 'Versets et oraison', position: 'bas-milieu', texte: 'Ostende nobis, Domine, misericordiam tuam. — Domine, exaudi orationem meam. — Dominus vobiscum. — Oremus. Exaudi nos, Domine sancte…', voix: 'chante', livre: 'Missel, en tête de l’Ordinaire', niveau: 'rubrique' },
                { signal: 'Le chœur a répondu *Amen*.', action: 'Il fait la révérence à l’autel et va à la banquette par le chemin le plus court ; il y quitte la chape, prend le manipule et la chasuble.', fiche: 'Révérence ; banquette : manipule et chasuble', position: 'banquette', niveau: 'rubrique' },
                { si: { eveque: false }, signal: 'Vêtu de la chasuble, les ministres ayant pris leur manipule.', action: 'Il revient au bas des marches, au milieu, par le chemin le plus long, fait la révérence et commence les prières au bas de l’autel, pendant que le chœur commence l’introït.', fiche: false, position: 'bas-milieu', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Vêtu de la chasuble, les ministres ayant pris leur manipule.', action: 'Il revient au bas des marches par le chemin le plus long, salue l’évêque en passant, fait la révérence à l’autel et attend que l’évêque descende du trône pour dire avec lui les prières au bas de l’autel.', fiche: 'Retour par le plus long ; salut de l’évêque ; révérence', position: 'bas-gauche-eveque', niveau: 'rubrique', note: 'Prières dites par l’évêque avec le célébrant : voir la partie suivante.' }
              ]
            }
          }
        },
        'diacre': {
          deroule: {
            'aspersion': {
              posture: {
                sansEveque: 'À genoux sur la marche inférieure, à la droite du célébrant ; debout à sa droite pendant l’aspersion du peuple et l’oraison. Sans manipule.',
                avecEveque: 'À genoux sur la marche inférieure jusqu’au retour du célébrant, qui est allé au trône ; debout à sa droite pendant l’aspersion du peuple et l’oraison. Sans manipule.'
              },
              position: 'bas-epitre',
              actions: [
                { si: { eveque: false }, signal: 'Agenouillé ; le thuriféraire, agenouillé à sa droite, lui tend l’aspersoir.', action: 'Il le reçoit et le présente au célébrant, en baisant l’aspersoir puis la main du célébrant.', fiche: 'Aspersoir présenté', position: 'bas-epitre', niveau: 'rubrique', note: 'Le diacre présente l’aspersoir.' },
                { si: { eveque: true }, signal: 'Agenouillé ; le thuriféraire, agenouillé à sa droite, lui tend l’aspersoir.', action: 'Il le présente au célébrant sans les baisers d’usage.', fiche: 'Aspersoir présenté', position: 'bas-epitre', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Le célébrant a aspergé l’autel et va au trône.', action: 'Il reste à genoux sur la marche inférieure, mains jointes, avec le sous-diacre, jusqu’au retour du célébrant.', fiche: false, position: 'bas-epitre', niveau: 'rubrique' },
                { si: { eveque: false }, signal: 'Le célébrant l’asperge.', action: 'Il se signe, incliné, puis se lève avec le célébrant.', fiche: 'Signe de croix, incliné ; debout avec lui', position: 'bas-epitre', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Revenu du trône, le célébrant l’asperge.', action: 'Il se signe, incliné, puis se lève.', fiche: 'Signe de croix, incliné ; debout', position: 'bas-epitre', niveau: 'rubrique' },
                { signal: 'Le célébrant va asperger le chœur et les fidèles.', action: 'Il marche à sa droite, soulevant de la main gauche le bord droit de la chape, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'À sa droite, chape soulevée', position: 'nef', niveau: 'rubrique' },
                { si: { eveque: false }, signal: 'Revenus au bas des marches.', action: 'Il reçoit l’aspersoir du célébrant (baisers d’usage : la main, puis l’aspersoir), le rend au thuriféraire et fait la génuflexion avec le sous-diacre.', fiche: 'Aspersoir rendu au thuriféraire ; génuflexion', position: 'bas-epitre', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Revenus au bas des marches.', action: 'Il reçoit l’aspersoir du célébrant sans les baisers d’usage, le rend au thuriféraire et fait la génuflexion avec le sous-diacre.', fiche: 'Aspersoir rendu au thuriféraire ; génuflexion', position: 'bas-epitre', niveau: 'rubrique' },
                { signal: 'Le chœur achève l’antienne ; le cérémoniaire apporte le livre (ou le carton) des versets et de l’oraison.', action: 'Avec le sous-diacre, il tient le livre ouvert devant le célébrant pendant les versets et l’oraison, et incline la tête à *Oremus*.', fiche: 'Livre tenu devant lui, avec le sous-diacre', position: 'bas-epitre', niveau: 'rubrique' },
                { signal: 'Le chœur a répondu *Amen*.', action: 'Il fait la génuflexion, accompagne le célébrant à la banquette, l’aide à quitter la chape et à revêtir le manipule et la chasuble, puis prend lui-même son manipule.', fiche: 'Génuflexion ; aide au changement d’ornements ; manipule', position: 'banquette-droite', niveau: 'usage', note: 'Le cérémoniaire et les acolytes y prennent part.' },
                { signal: 'Le célébrant revient à l’autel.', action: 'Il l’accompagne par le chemin le plus long et se place à sa droite au bas des marches pour les prières.', fiche: 'Par le plus long ; à sa droite', position: 'bas-epitre', niveau: 'rubrique' }
              ]
            }
          }
        },
        'sous-diacre': {
          deroule: {
            'aspersion': {
              posture: {
                sansEveque: 'À genoux sur la marche inférieure, à la gauche du célébrant ; debout à sa gauche pendant l’aspersion du peuple et l’oraison. Sans manipule.',
                avecEveque: 'À genoux sur la marche inférieure jusqu’au retour du célébrant, qui est allé au trône ; debout à sa gauche pendant l’aspersion du peuple et l’oraison. Sans manipule.'
              },
              position: 'bas-evangile',
              actions: [
                { si: { eveque: false }, signal: 'Le célébrant asperge l’autel, puis lui-même.', action: 'Il reste à genoux, mains jointes ; quand le célébrant l’asperge, il se signe, incliné, puis se lève avec lui.', fiche: 'À genoux ; signe de croix ; debout avec lui', position: 'bas-evangile', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Le célébrant asperge l’autel, puis va au trône.', action: 'Il reste à genoux, mains jointes, avec le diacre ; quand le célébrant, revenu du trône, l’asperge, il se signe, incliné, puis se lève.', fiche: 'À genoux jusqu’à son retour ; signe de croix ; debout', position: 'bas-evangile', niveau: 'rubrique' },
                { signal: 'Le célébrant va asperger le chœur et les fidèles.', action: 'Il marche à sa gauche, soulevant de la main droite le bord gauche de la chape, pendant que le chœur chante le psaume *Miserere* (au temps pascal, *Confitemini*).', fiche: 'À sa gauche, chape soulevée', position: 'nef', niveau: 'rubrique' },
                { signal: 'Revenus au bas des marches.', action: 'Il fait la génuflexion avec le diacre ; quand le cérémoniaire apporte le livre (ou le carton) des versets et de l’oraison, il le tient avec le diacre devant le célébrant, et incline la tête à *Oremus*.', fiche: 'Génuflexion ; livre tenu devant lui, avec le diacre', position: 'bas-evangile', niveau: 'rubrique' },
                { signal: 'Le chœur a répondu *Amen*.', action: 'Il fait la génuflexion, accompagne le célébrant à la banquette, l’aide à changer de vêtements et prend lui-même son manipule.', fiche: 'Génuflexion ; aide au changement d’ornements ; manipule', position: 'banquette-gauche', niveau: 'usage' },
                { signal: 'Le célébrant revient à l’autel.', action: 'Il l’accompagne par le chemin le plus long et se place à sa gauche au bas des marches pour les prières.', fiche: 'Par le plus long ; à sa gauche', position: 'bas-evangile', niveau: 'rubrique' }
              ]
            }
          }
        },
        'eveque': {
          deroule: {
            'aspersion': {
              posture: 'Debout au trône, découvert, de l’intonation de l’antienne à l’oraison.',
              position: 'trone',
              actions: [
                { signal: 'Le célébrant entonne *Asperges me* (ou *Vidi aquam*).', action: 'Il se lève, ôte sa barrette et la confie au premier diacre assistant.', fiche: 'Debout ; barrette au premier diacre assistant', position: 'trone', niveau: 'rubrique' },
                { signal: 'Le célébrant, venu devant le trône, s’incline profondément et lui présente l’aspersoir en baisant l’aspersoir puis sa main.', action: 'Il prend l’aspersoir, s’asperge en se touchant le front, asperge le célébrant, puis ses assistants et les servants du trône, et rend l’aspersoir au célébrant, qui lui baise la main.', fiche: 'S’asperger au front ; asperger le célébrant, puis assistants et servants ; aspersoir rendu', position: 'trone', niveau: 'rubrique' },
                { signal: 'Le célébrant est retourné à l’autel.', action: 'Il reste debout au trône pendant l’aspersion du peuple, les versets et l’oraison ; il s’assied et se couvre quand le célébrant va à la banquette changer de vêtements.', fiche: 'Debout pendant les versets et l’oraison ; puis assis, couvert', position: 'trone', niveau: 'usage' }
              ]
            }
          }
        },
        'pretre-assistant': {
          deroule: {
            'aspersion': {
              posture: 'Debout près du trône, découvert.',
              position: 'trone-pretre-assistant',
              actions: [
                { signal: 'L’évêque, ayant reçu l’aspersoir du célébrant, asperge ses assistants.', action: 'Incliné, il se signe en recevant l’eau bénite.', fiche: 'Signe de croix, incliné', position: 'trone-pretre-assistant', niveau: 'rubrique' }
              ]
            }
          }
        },
        'diacre-assistant-1': {
          deroule: {
            'aspersion': {
              posture: 'Debout au trône, à la droite de l’évêque, découvert.',
              position: 'trone-diacre-1',
              actions: [
                { signal: 'L’évêque, ayant reçu l’aspersoir du célébrant, asperge ses assistants.', action: 'Incliné, il se signe en recevant l’eau bénite.', fiche: 'Signe de croix, incliné', position: 'trone-diacre-1', niveau: 'rubrique' }
              ]
            }
          }
        },
        'diacre-assistant-2': {
          deroule: {
            'aspersion': {
              posture: 'Debout au trône, à la gauche de l’évêque, découvert.',
              position: 'trone-diacre-2',
              actions: [
                { signal: 'L’évêque, ayant reçu l’aspersoir du célébrant, asperge ses assistants.', action: 'Incliné, il se signe en recevant l’eau bénite.', fiche: 'Signe de croix, incliné', position: 'trone-diacre-2', niveau: 'rubrique' }
              ]
            }
          }
        },
        'ceremoniaire': {
          deroule: {
            'aspersion': {
              posture: { sansEveque: 'À genoux *in plano*, du côté de l’Épître, pendant l’aspersion de l’autel ; puis debout.', avecEveque: 'Debout près du trône, de l’intonation de l’antienne à l’oraison.' },
              position: { sansEveque: 'bas-cote-epitre', avecEveque: 'pres-trone' },
              actions: [
                { si: { eveque: false }, signal: 'Le célébrant asperge les servants.', action: 'Il se signe en recevant l’eau bénite et se lève.', fiche: 'Signe de croix ; debout', position: 'bas-cote-epitre', niveau: 'rubrique' },
                { si: { eveque: false }, signal: 'Le célébrant va asperger le chœur et les fidèles.', action: 'Il conduit le célébrant et ses ministres à travers l’église pendant l’aspersion du peuple, puis les ramène au bas des marches.', fiche: 'Conduire le célébrant et ses ministres ; les ramener au bas des marches', position: 'nef', niveau: 'rubrique' },
                { si: { eveque: false }, signal: 'Le chœur achève l’antienne ; le célébrant est revenu au bas des marches.', action: 'Il prend le livre (ou le carton) des versets et de l’oraison et le passe ouvert au diacre et au sous-diacre, qui le tiennent devant le célébrant pour les versets et l’oraison ; il le reprend ensuite.', fiche: 'Livre des versets aux ministres ; le reprendre', position: 'bas-milieu', niveau: 'rubrique' },
                { si: { eveque: false }, signal: 'Le chœur a répondu *Amen* à l’oraison.', action: 'Il remet le livre à sa place et précède le clergé à la banquette par le chemin le plus court ; il aide le célébrant à quitter la chape et à revêtir le manipule et la chasuble, et présente leurs manipules aux ministres.', fiche: 'Précéder le clergé ; aide au changement d’ornements ; manipules aux ministres', position: 'pres-banquette', niveau: 'usage' },
                { si: { eveque: false }, signal: 'Le clergé revient au bas des marches par le chemin le plus long.', action: 'Il le précède, fait la génuflexion *in plano* avec lui et s’agenouille du côté de l’Épître pour les prières au bas de l’autel.', fiche: 'Précéder le clergé ; génuflexion *in plano* ; à genoux, côté Épître', position: 'bas-cote-epitre', niveau: 'usage' },
                { si: { eveque: true }, signal: 'Le célébrant entonne *Asperges me* (ou *Vidi aquam*).', action: 'Il avertit l’évêque de se lever ; l’évêque ôte sa barrette et la confie au premier diacre assistant.', fiche: 'Avertir l’évêque de se lever', position: 'pres-trone', niveau: 'usage' },
                { si: { eveque: true }, signal: 'Le célébrant arrive devant le trône avec le second cérémoniaire et le thuriféraire.', action: 'Il se tient de côté pendant que le célébrant présente l’aspersoir à l’évêque ; il se signe quand l’évêque asperge les servants du trône.', fiche: 'Se tenir de côté ; signe de croix', position: 'pres-trone', niveau: 'rubrique' },
                { si: { eveque: true }, signal: 'Après l’oraison, le célébrant va à la banquette changer de vêtements.', action: 'Il avertit l’évêque et ses assistants de s’asseoir.', fiche: 'Avertir l’évêque et ses assistants de s’asseoir', position: 'pres-trone', niveau: 'usage' }
              ]
            }
          }
        },
        'thuriferaire': {
          deroule: {
            'aspersion': {
              posture: 'À genoux sur la marche inférieure, à la droite du diacre, le bénitier à la main ; puis debout. Après l’oraison, il reprend la chape du célébrant et la porte à la sacristie.',
              position: 'bas-cote-epitre',
              actions: [
                { si: { eveque: false }, signal: 'Le clergé s’est agenouillé sur la marche inférieure.', action: 'À genoux à la droite du diacre, il tend l’[[goupillon|aspersoir]] au diacre, qui le présente au célébrant, et tient le bénitier pendant que le célébrant asperge l’autel, lui-même et ses ministres.', fiche: 'À droite du diacre : aspersoir remis, bénitier en main', position: 'bas-cote-epitre', niveau: 'rubrique', note: 'Le thuriféraire porte le bénitier.' },
                { si: { eveque: true }, signal: 'Le clergé s’est agenouillé sur la marche inférieure.', action: 'À genoux à la droite du diacre, il tend l’[[goupillon|aspersoir]] au diacre, qui le présente au célébrant, et tient le bénitier pendant que le célébrant asperge l’autel.', fiche: 'À droite du diacre : aspersoir remis, bénitier en main', position: 'bas-cote-epitre', niveau: 'rubrique', note: 'Le thuriféraire porte le bénitier.' },
                { si: { eveque: true }, signal: 'Le célébrant, ayant aspergé l’autel, se lève pour aller au trône.', action: 'Il se lève et l’accompagne au trône avec le bénitier, derrière le second cérémoniaire (génuflexion *in plano* au milieu en passant) ; il tient le bénitier pendant que l’évêque s’asperge et asperge le célébrant, ses assistants et les servants du trône ; puis il revient avec le célébrant au bas de l’autel.', fiche: 'Au trône, avec le bénitier (génuflexion au milieu) ; revenir avec lui', position: 'devant-trone', niveau: 'rubrique', note: 'Le célébrant va au trône avec le second cérémoniaire et le porte-bénitier.' },
                { signal: 'Le célébrant asperge les servants.', action: 'Il se signe en recevant l’eau bénite et se lève.', fiche: 'Signe de croix ; debout', position: 'bas-cote-epitre', niveau: 'rubrique' },
                { signal: 'Le célébrant va asperger le chœur et les fidèles.', action: 'Il accompagne le diacre à sa droite (ou marche devant lui) dans l’église, en portant le bénitier, pour que le célébrant puisse y tremper l’aspersoir.', fiche: 'À droite du diacre, bénitier en main', position: 'nef', niveau: 'rubrique' },
                { signal: 'Revenus au bas des marches.', action: 'Il reçoit du diacre l’aspersoir, fait la génuflexion *in plano* avec le clergé, pose le bénitier sur la crédence et s’agenouille près d’elle.', fiche: 'Aspersoir repris ; génuflexion *in plano* ; bénitier à la crédence ; à genoux', position: 'credence', niveau: 'usage' },
                { signal: 'Le chœur a répondu *Amen* à l’oraison.', action: 'Il va à la banquette, reçoit la chape que le célébrant vient de quitter et la porte à la sacristie ; il revient ensuite s’agenouiller près de la crédence, et ira chercher l’encensoir une fois les prières au bas de l’autel terminées.', fiche: 'Chape à la sacristie ; à genoux près de la crédence', position: 'pres-banquette', niveau: 'usage' }
              ]
            }
          }
        },
        'naviculaire': {
          deroule: {
            'aspersion': {
              posture: 'À genoux près de la crédence pendant l’aspersion ; debout pendant les versets et l’oraison.',
              position: 'credence',
              actions: [
                { signal: 'Le célébrant asperge les servants.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'credence', niveau: 'usage' }
              ]
            }
          }
        },
        'acolyte-1': {
          deroule: {
            'aspersion': {
              posture: 'À genoux à la crédence pendant l’aspersion ; debout pendant les versets et l’oraison.',
              position: 'credence',
              actions: [
                { signal: 'Le célébrant asperge les servants.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'credence', niveau: 'usage', note: 'Les acolytes attendent à leur place.' }
              ]
            }
          }
        },
        'acolyte-2': {
          deroule: {
            'aspersion': {
              posture: 'À genoux à la crédence pendant l’aspersion ; debout pendant les versets et l’oraison.',
              position: 'credence',
              actions: [
                { signal: 'Le célébrant asperge les servants.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'credence', niveau: 'usage', note: 'Les acolytes attendent à leur place.' }
              ]
            }
          }
        },
        'crucifere': {
          deroule: {
            'aspersion': {
              posture: 'À genoux au banc des servants pendant l’aspersion ; debout pendant les versets et l’oraison.',
              position: 'banc-servants',
              actions: [
                { signal: 'Le célébrant passe devant les servants en les aspergeant.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'banc-servants', niveau: 'usage' }
              ]
            }
          }
        },
        'porte-flambeau-1': {
          deroule: {
            'aspersion': {
              posture: 'À genoux au banc des servants pendant l’aspersion ; debout pendant les versets et l’oraison.',
              position: 'banc-servants',
              actions: [
                { signal: 'Le célébrant passe devant les servants en les aspergeant.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'banc-servants', niveau: 'usage' }
              ]
            }
          }
        },
        'porte-flambeau-2': {
          deroule: {
            'aspersion': {
              posture: 'À genoux au banc des servants pendant l’aspersion ; debout pendant les versets et l’oraison.',
              position: 'banc-servants',
              actions: [
                { signal: 'Le célébrant passe devant les servants en les aspergeant.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'banc-servants', niveau: 'usage' }
              ]
            }
          }
        },
        'porte-flambeau-3': {
          deroule: {
            'aspersion': {
              posture: 'À genoux au banc des servants pendant l’aspersion ; debout pendant les versets et l’oraison.',
              position: 'banc-servants',
              actions: [
                { signal: 'Le célébrant passe devant les servants en les aspergeant.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'banc-servants', niveau: 'usage' }
              ]
            }
          }
        },
        'porte-flambeau-4': {
          deroule: {
            'aspersion': {
              posture: 'À genoux au banc des servants pendant l’aspersion ; debout pendant les versets et l’oraison.',
              position: 'banc-servants',
              actions: [
                { signal: 'Le célébrant passe devant les servants en les aspergeant.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'banc-servants', niveau: 'usage' }
              ]
            }
          }
        },
        'porte-flambeau-5': {
          deroule: {
            'aspersion': {
              posture: 'À genoux au banc des servants pendant l’aspersion ; debout pendant les versets et l’oraison.',
              position: 'banc-servants',
              actions: [
                { signal: 'Le célébrant passe devant les servants en les aspergeant.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'banc-servants', niveau: 'usage' }
              ]
            }
          }
        },
        'porte-flambeau-6': {
          deroule: {
            'aspersion': {
              posture: 'À genoux au banc des servants pendant l’aspersion ; debout pendant les versets et l’oraison.',
              position: 'banc-servants',
              actions: [
                { signal: 'Le célébrant passe devant les servants en les aspergeant.', action: 'Il se signe quand l’eau bénite l’atteint.', fiche: 'Signe de croix', position: 'banc-servants', niveau: 'usage' }
              ]
            }
          }
        },
        'ceremoniaire-2': {
          deroule: {
            'aspersion': {
              posture: 'À genoux *in plano*, du côté de l’Évangile, pendant l’aspersion de l’autel ; puis debout, avec le célébrant.',
              position: 'bas-cote-evangile',
              actions: [
                { signal: 'Le célébrant a aspergé l’autel et se lève.', action: 'Il le précède au trône (génuflexion *in plano* au milieu), fait la génuflexion à l’évêque et se tient de côté pendant que le célébrant présente l’aspersoir à l’évêque ; il se signe quand l’évêque asperge les servants du trône.', fiche: 'Précéder le célébrant au trône (génuflexion au milieu) ; génuflexion à l’évêque ; se tenir de côté', position: 'devant-trone', niveau: 'rubrique', note: 'Le célébrant va au trône avec le second cérémoniaire et le porte-bénitier.' },
                { signal: 'Le célébrant a repris l’aspersoir et salué l’évêque.', action: 'Il fait la génuflexion à l’évêque et reconduit le célébrant au bas de l’autel (génuflexion *in plano* au milieu).', fiche: 'Génuflexion à l’évêque ; reconduire le célébrant au bas de l’autel, génuflexion', position: 'bas-milieu', niveau: 'usage' },
                { signal: 'Le célébrant va asperger le chœur et les fidèles.', action: 'Il conduit le célébrant et ses ministres à travers l’église pendant l’aspersion du peuple, puis les ramène au bas des marches.', fiche: 'Conduire le célébrant et ses ministres ; les ramener au bas des marches', position: 'nef', niveau: 'rubrique' },
                { signal: 'Le chœur achève l’antienne ; le célébrant est revenu au bas des marches.', action: 'Il prend le livre (ou le carton) des versets et de l’oraison et le passe ouvert au diacre et au sous-diacre, qui le tiennent devant le célébrant pour les versets et l’oraison ; il le reprend ensuite.', fiche: 'Livre des versets aux ministres ; le reprendre', position: 'bas-milieu', niveau: 'rubrique' },
                { signal: 'Le chœur a répondu *Amen* à l’oraison.', action: 'Il remet le livre à sa place et précède le clergé à la banquette par le chemin le plus court ; il aide le célébrant à quitter la chape et à revêtir le manipule et la chasuble, et présente leurs manipules aux ministres.', fiche: 'Précéder le clergé ; aide au changement d’ornements ; manipules aux ministres', position: 'pres-banquette', niveau: 'usage' },
                { signal: 'Le clergé revient au bas des marches par le chemin le plus long.', action: 'Il le précède, fait la génuflexion *in plano* avec lui et s’agenouille du côté de l’Évangile pour les prières au bas de l’autel.', fiche: 'Précéder le clergé ; génuflexion *in plano* ; à genoux, côté Évangile', position: 'bas-cote-evangile', niveau: 'usage', note: 'Second cérémoniaire du côté de l’Évangile.' }
              ]
            }
          }
        },
        'porte-livre': {
          deroule: {
            'aspersion': {
              posture: 'Debout à la gauche du trône, de l’intonation de l’antienne à l’oraison.',
              position: 'pres-trone-gauche',
              actions: [
                { signal: 'L’évêque, ayant reçu l’aspersoir du célébrant, asperge ses assistants et les servants du trône.', action: 'Incliné, il se signe en recevant l’eau bénite.', fiche: 'Signe de croix, incliné', position: 'pres-trone-gauche', niveau: 'rubrique' }
              ]
            }
          }
        },
        'porte-bougeoir': {
          deroule: {
            'aspersion': {
              posture: 'Debout à la droite du trône, de l’intonation de l’antienne à l’oraison.',
              position: 'pres-trone-droite',
              actions: [
                { signal: 'L’évêque, ayant reçu l’aspersoir du célébrant, asperge ses assistants et les servants du trône.', action: 'Incliné, il se signe en recevant l’eau bénite.', fiche: 'Signe de croix, incliné', position: 'pres-trone-droite', niveau: 'rubrique' }
              ]
            }
          }
        },
        'caudataire': {
          deroule: {
            'aspersion': {
              posture: 'Debout à l’écart, près du trône, du côté de l’autel, de l’intonation de l’antienne à l’oraison.',
              position: 'pres-trone-est',
              actions: [
                { signal: 'Le célébrant entonne *Asperges me* ; l’évêque se lève.', action: 'Il se lève.', fiche: false, position: 'pres-trone-est', niveau: 'usage' },
                { signal: 'L’évêque, ayant reçu l’aspersoir du célébrant, asperge ses assistants et les servants du trône.', action: 'Incliné, il se signe en recevant l’eau bénite.', fiche: 'Signe de croix, incliné', position: 'pres-trone-est', niveau: 'rubrique' }
              ]
            }
          }
        }
      }
    }
  }
};
