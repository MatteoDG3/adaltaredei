/* =========================================================================
   rosaire.js — Rosaire
   -------------------------------------------------------------------------
   Définit PRIERES_ROSAIRE, une rubrique de la page des Prières.
   Le format des données est décrit dans js/prieres/prieres.js ; l'élément
   « mysteres » (choix des mystères par deux menus) y est décrit aussi.

   Sources : document transmis par l'utilisateur, modifié et corrigé à sa
   demande (structure, intentions, énoncés des mystères, fruits, formule
   d'annonce, O Iesu, O María) ; mystères recoupés avec le Catechismus
   catholicus de Gasparri (1930) ; Deus, in adiutórium et Laus tibi :
   bréviaire romain ; oraison Deus, cuius Unigénitus : Missel de 1962, au
   7 octobre, relevée sur l'image de la page ; versets, Sancte Míchaël et
   Cor Iesu : prières après la messe basse (Ordinaire du Missel du site).
   Répartition des jours : celle d'avant 2002 ; mystères lumineux en option.
   ========================================================================= */

var PRIERES_ROSAIRE = (function () {
  'use strict';

  /* ---- Écriture abrégée des éléments ---- */
  function rubrique(fr, niveau) { return { type: 'rubrique', niveau: niveau || 'rubrique', fr: fr }; }
  function texte(la, fr) { return { type: 'texte', la: la, fr: fr }; }
  function verset(la, fr) { return { type: 'texte', signe: 'versicule', la: la, fr: fr }; }
  function repons(la, fr) { return { type: 'texte', signe: 'repons', la: la, fr: fr }; }
  function renvoi(cible, la, fr) { return { type: 'renvoi', cible: cible, la: la, fr: fr }; }

  var AMEN = repons('Amen.', 'Ainsi soit-il.');
  var PATER = renvoi('pater-noster', 'Pater noster.', 'Notre Père.');
  var GLORIA = renvoi('gloria-patri', 'Glória Patri.', 'Gloire au Père.');

  return {
    id: 'rosaire',
    fr: 'Rosaire',
    /* Une seule page (demande de l'utilisateur, 22/12) : début, mystères et
       fin en trois parties repliables. Les anciennes adresses des trois
       pages (#rosaire-debut, #rosaire-mysteres, #rosaire-fin), déjà
       publiées, restent valables : chacune est l'ancre (champ ancre) de
       l'intertitre de sa partie, et ouvre la page à cette partie. */
    prieres: [
      {
        id: 'saint-rosaire',
        la: 'Rosárium beátæ Maríæ Vírginis',
        fr: 'Le rosaire',
        origine: {
          la: 'début : versets du bréviaire romain (ordinaire de l’office), intentions du document transmis, corrigé ; mystères : énoncés, fruits, formule d’annonce et O Iesu du document transmis, corrigé (mystères recoupés avec le Catechismus de Gasparri, 1930) ; fin : O María du document transmis, accentué (invocation indulgenciée en 1884, donnée en italien par l’Enchiridion de 1952), oraison du Missel romain de 1962 au 7 octobre (relevée sur l’image de la page), versets, Sancte Míchaël et Cor Iesu des prières après la messe basse (Ordinaire du site), Fidélium ánimæ du Rituel (bénédiction de la table du site)',
          fr: 'versets du début : version traditionnelle ; O Marie : version traditionnelle ; versets, Sancte Míchaël, Cor Iesu, Fidélium : français du site ; le reste rédigé pour le site'
        },
        elements: [
          rubrique('Le rosaire compte quinze dizaines, en trois chapelets de cinq : mystères joyeux, douloureux et glorieux. On dit le plus souvent un chapelet, en commençant par les prières qui suivent.', 'usage_courant'),
          { type: 'intertitre', fr: 'Début du rosaire', ancre: 'rosaire-debut' },
          verset('+ Deus, in adiutórium meum inténde.', '+ Ô Dieu, venez à mon aide.'),
          repons('Dómine, ad adiuvándum me festína.', 'Seigneur, hâtez-vous de me secourir.'),
          GLORIA,
          texte('Allelúia.', 'Alléluia.'),
          rubrique('De la Septuagésime au Samedi saint, au lieu d’*Allelúia* :'),
          texte('Laus tibi, Dómine, Rex ætérnæ glóriæ.', 'Louange à vous, Seigneur, Roi de l’éternelle gloire.'),
          rubrique('Sur la croix du chapelet :', 'usage_courant'),
          renvoi('symbole-des-apotres', 'Credo in Deum.', 'Je crois en Dieu.'),
          renvoi('pater-noster', 'Ad mentem Summi Pontíficis : Pater noster.', 'Aux intentions du Souverain Pontife : Notre Père.'),
          renvoi('ave-maria', 'Pro fide fidélium : Ave María.', 'Pour la foi des fidèles : Je vous salue, Marie.'),
          renvoi('ave-maria', 'Pro spe fidélium : Ave María.', 'Pour l’espérance des fidèles : Je vous salue, Marie.'),
          renvoi('ave-maria', 'Pro caritáte fidélium : Ave María.', 'Pour la charité des fidèles : Je vous salue, Marie.'),
          GLORIA,
          { type: 'intertitre', fr: 'Les mystères', ancre: 'rosaire-mysteres' },
          rubrique('À chaque dizaine, on annonce le mystère, puis on dit un *Pater*, dix *Ave* et un *Glória Patri*, en méditant le mystère.'),
          { type: 'rubrique', niveau: 'usage_courant',
            fr: 'Mystères selon le jour : joyeux le lundi et le jeudi, douloureux le mardi et le vendredi, glorieux le mercredi, le samedi et le dimanche. La page propose ceux du jour, d’après la date de l’appareil ; les menus permettent d’en choisir d’autres. Les mystères lumineux, ajoutés en 2002, ne font pas partie du rosaire de 1962 : ils sont proposés en option. Le fruit de chaque mystère est celui que donne l’usage.',
            imprime: 'Mystères selon le jour : joyeux le lundi et le jeudi, douloureux le mardi et le vendredi, glorieux le mercredi, le samedi et le dimanche. Les mystères lumineux, ajoutés en 2002, ne font pas partie du rosaire de 1962. Le fruit de chaque mystère est celui que donne l’usage.' },
          {
            type: 'mysteres',
            formule: {
              la: 'In {ordinal} mystério {serie} considerátur {mystere} ; exorámus te, Dómine, per hoc mystérium, pro fructu {fruit}.',
              fr: 'Au {ordinal} mystère {serie}, nous contemplons {mystere} ; par ce mystère, Seigneur, nous vous demandons le fruit {fruit}.'
            },
            ordinaux: {
              la: ['primo', 'secúndo', 'tértio', 'quarto', 'quinto'],
              fr: ['premier', 'deuxième', 'troisième', 'quatrième', 'cinquième']
            },
            /* Chaque mystère : [énoncé latin, énoncé français, fruit latin
               (génitif), fruit français (avec « de »), nom court pour le menu] */
            series: [
              {
                id: 'joyeux', la: 'Mystéria gaudiósa', fr: 'Mystères joyeux', precision: 'lundi et jeudi', jours: [1, 4],
                adjectif: { la: 'gaudióso', fr: 'joyeux' },
                mysteres: [
                  ['Annuntiátio Archángeli Gabriélis beátæ Maríæ Vírgini', 'l’Annonciation de l’archange Gabriel à la bienheureuse Vierge Marie', 'humilitátis', 'de l’humilité', 'L’Annonciation'],
                  ['Visitátio beátæ Maríæ Vírginis', 'la Visitation de la bienheureuse Vierge Marie', 'caritátis erga próximum', 'de la charité envers le prochain', 'La Visitation'],
                  ['Natívitas Dómini nostri Iesu Christi', 'la Nativité de notre Seigneur Jésus-Christ', 'paupertátis spíritus', 'de la pauvreté d’esprit', 'La Nativité'],
                  ['Præsentátio Dómini nostri Iesu Christi in templo', 'la Présentation de notre Seigneur Jésus-Christ au Temple', 'obœdiéntiæ et puritátis', 'de l’obéissance et de la pureté', 'La Présentation au Temple'],
                  ['Invéntio Dómini nostri Iesu Christi in templo', 'le Recouvrement de notre Seigneur Jésus-Christ au Temple', 'quæréndi Deum in ómnibus', 'de la recherche de Dieu en toutes choses', 'Le Recouvrement au Temple']
                ]
              },
              {
                id: 'douloureux', la: 'Mystéria dolorósa', fr: 'Mystères douloureux', precision: 'mardi et vendredi', jours: [2, 5],
                adjectif: { la: 'doloróso', fr: 'douloureux' },
                mysteres: [
                  ['Agonía Dómini nostri Iesu Christi in horto Gethsémani', 'l’Agonie de notre Seigneur Jésus-Christ au jardin de Gethsémani', 'contritiónis peccatórum nostrórum', 'de la contrition de nos péchés', 'L’Agonie'],
                  ['Flagellátio Dómini nostri Iesu Christi', 'la Flagellation de notre Seigneur Jésus-Christ', 'mortificatiónis sénsuum', 'de la mortification des sens', 'La Flagellation'],
                  ['Coronátio spínea Dómini nostri Iesu Christi', 'le Couronnement d’épines de notre Seigneur Jésus-Christ', 'mortificatiónis amóris próprii', 'de la mortification de l’amour-propre', 'Le Couronnement d’épines'],
                  ['Via Crucis Dómini nostri Iesu Christi', 'le Chemin de croix de notre Seigneur Jésus-Christ', 'patiéntiæ in advérsis', 'de la patience dans les épreuves', 'Le Chemin de croix'],
                  ['Crucifíxio et mors Dómini nostri Iesu Christi', 'le Crucifiement et la mort de notre Seigneur Jésus-Christ', 'amóris sacratíssimi Cordis Iesu', 'de l’amour du très saint Cœur de Jésus', 'Le Crucifiement']
                ]
              },
              {
                id: 'glorieux', la: 'Mystéria gloriósa', fr: 'Mystères glorieux', precision: 'mercredi, samedi et dimanche', jours: [3, 6, 0],
                adjectif: { la: 'glorióso', fr: 'glorieux' },
                mysteres: [
                  ['Resurréctio Dómini nostri Iesu Christi', 'la Résurrection de notre Seigneur Jésus-Christ', 'fídei', 'de la foi', 'La Résurrection'],
                  ['Ascénsio Dómini nostri Iesu Christi in cælum', 'l’Ascension de notre Seigneur Jésus-Christ au ciel', 'desidérii cæli', 'du désir du ciel', 'L’Ascension'],
                  ['Descénsus Spíritus Sancti Parácliti', 'la Descente du Saint-Esprit Paraclet', 'donórum Spíritus Sancti', 'des dons du Saint-Esprit', 'La Descente du Saint-Esprit'],
                  ['Assúmptio beátæ Maríæ Vírginis in cælum', 'l’Assomption de la bienheureuse Vierge Marie au ciel', 'grátiæ bonæ mortis', 'de la grâce d’une bonne mort', 'L’Assomption'],
                  ['Coronátio beátæ Maríæ Vírginis in cælo', 'le Couronnement de la bienheureuse Vierge Marie au ciel', 'fidúciæ in María et devotiónis erga ipsam', 'de la confiance en Marie et de la dévotion envers elle', 'Le Couronnement de Marie']
                ]
              },
              {
                id: 'lumineux', la: 'Mystéria luminósa', fr: 'Mystères lumineux', precision: 'ajoutés en 2002', jours: [],
                adjectif: { la: 'luminóso', fr: 'lumineux' },
                mysteres: [
                  ['Baptísmus Dómini nostri Iesu Christi in Iordáne', 'le Baptême de notre Seigneur Jésus-Christ au Jourdain', 'grátiæ baptismális', 'de la grâce du baptême', 'Le Baptême de Jésus'],
                  ['Miráculum Dómini nostri Iesu Christi in núptiis Canæ', 'le Miracle de notre Seigneur Jésus-Christ aux noces de Cana', 'fidúciæ in Deo', 'de la confiance en Dieu', 'Les noces de Cana'],
                  ['Prædicátio regni Dei', 'la Prédication du royaume de Dieu', 'conversiónis', 'de la conversion', 'La Prédication du royaume'],
                  ['Transfigurátio Dómini nostri Iesu Christi', 'la Transfiguration de notre Seigneur Jésus-Christ', 'grátiæ vitæ interióris', 'de la grâce d’une vie intérieure', 'La Transfiguration'],
                  ['Institútio sanctíssimæ Eucharístiæ', 'l’Institution de la très sainte Eucharistie', 'amóris erga sanctíssimam Eucharístiam', 'de l’amour de la très sainte Eucharistie', 'L’Institution de l’Eucharistie']
                ]
              }
            ],
            /* Ce qui suit l'annonce, à chaque dizaine */
            dizaine: [
              PATER,
              rubrique('Dix fois :'),
              renvoi('ave-maria', 'Ave María.', 'Je vous salue, Marie.'),
              GLORIA,
              rubrique('On ajoute souvent la prière demandée à Fatima (1917) :', 'usage_courant'),
              texte('O Iesu, dimítte nobis débita nostra, líbera nos ab igne inférni, deduc in cælum omnes ánimas, præsértim illas quæ máxime índigent misericórdia tua.',
                'Ô Jésus, pardonnez-nous nos péchés, préservez-nous du feu de l’enfer, conduisez au ciel toutes les âmes, surtout celles qui ont le plus besoin de votre miséricorde.')
            ]
          },
          { type: 'intertitre', fr: 'Fin du rosaire', ancre: 'rosaire-fin' },
          rubrique('Après la dernière dizaine, trois fois :', 'usage_courant'),
          verset('O María, concépta sine peccáto.', 'Ô Marie, conçue sans péché.'),
          repons('Ora pro nobis, qui ad te confúgimus.', 'Priez pour nous qui avons recours à vous.'),
          renvoi('salve-regina', 'Salve, Regína.', 'Salut, ô notre Reine.'),
          verset('Ora pro nobis, sancta Dei Génitrix.', 'Priez pour nous, sainte Mère de Dieu.'),
          repons('Ut digni efficiámur promissiónibus Christi.', 'Afin que nous devenions dignes des promesses du Christ.'),
          texte('Orémus.\nDeus, cuius Unigénitus per vitam, mortem et resurrectiónem suam nobis salútis ætérnæ prǽmia comparávit : concéde, quǽsumus ; ut, hæc mystéria sacratíssimo beátæ Maríæ Vírginis Rosário recoléntes, et imitémur quod cóntinent, et quod promíttunt, assequámur. Per eúndem Christum Dóminum nostrum.',
            'Prions.\nÔ Dieu, dont le Fils unique, par sa vie, sa mort et sa résurrection, nous a acquis les récompenses du salut éternel, accordez-nous, nous vous en prions, qu’en honorant ces mystères par le très saint Rosaire de la bienheureuse Vierge Marie, nous imitions ce qu’ils contiennent et obtenions ce qu’ils promettent. Par le même Jésus-Christ notre Seigneur.'),
          AMEN,
          texte('Sancte Míchaël Archángele, defénde nos in prǽlio ; contra nequítiam et insídias diáboli esto præsídium. Ímperet illi Deus, súpplices deprecámur : tuque, Princeps milítiæ cæléstis, Sátanam aliósque spíritus malígnos, qui ad perditiónem animárum pervagántur in mundo, divína virtúte in inférnum detrúde. Amen.',
            'Saint Michel archange, défendez-nous dans le combat ; soyez notre secours contre la malice et les embûches du démon. Que Dieu lui commande, nous vous en supplions ; et vous, Prince de la milice céleste, par la puissance divine, repoussez en enfer Satan et les autres esprits mauvais qui rôdent dans le monde pour la perte des âmes. Ainsi soit-il.'),
          rubrique('Trois fois :', 'usage_courant'),
          verset('Cor Iesu sacratíssimum.', 'Cœur sacré de Jésus.'),
          repons('Miserére nobis.', 'Ayez pitié de nous.'),
          verset('Fidélium ánimæ per misericórdiam Dei requiéscant in pace.', 'Que les âmes des fidèles défunts, par la miséricorde de Dieu, reposent en paix.'),
          AMEN
        ]
      }
    ]
  };
})();
