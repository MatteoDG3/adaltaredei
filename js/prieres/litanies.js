/* =========================================================================
   litanies.js — Litanies
   -------------------------------------------------------------------------
   Définit PRIERES_LITANIES, une rubrique de la page des Prières.
   Le format des données est décrit dans js/prieres/prieres.js.

   Une série d'invocations est un élément « invocations » : une ligne par
   invocation, et le répons de la série. La page n'écrit ce répons qu'à la
   première ligne ; la rubrique REPETER dit qu'il se répète après chacune.
   ========================================================================= */

var PRIERES_LITANIES = (function () {
  'use strict';

  /* ---- Écriture abrégée des éléments ---- */
  function verset(la, fr) { return { type: 'texte', signe: 'versicule', la: la, fr: fr }; }
  function repons(la, fr) { return { type: 'texte', signe: 'repons', la: la, fr: fr }; }
  function texte(la, fr) { return { type: 'texte', la: la, fr: fr }; }
  function rubrique(fr, lien) {
    var r = { type: 'rubrique', niveau: 'rubrique', fr: fr };
    if (lien) r.lien = lien;
    return r;
  }
  function invocations(lignes, rep) {
    var el = { type: 'invocations', lignes: lignes };
    if (rep) el.repons = rep;
    return el;
  }
  /* Invocations qui commencent toutes par le même nom (Iesu, Cor Iesu…) */
  function nommer(la, fr, lignes) {
    return lignes.map(function (l) { return [la + ', ' + l[0], fr + ', ' + l[1]]; });
  }

  /* ---- Répons ---- */
  var PITIE = { la: 'miserére nobis.', fr: 'ayez pitié de nous.' };
  var PRIEZ = { la: 'ora pro nobis.', fr: 'priez pour nous.' };
  var PRIEZ_TOUS = { la: 'oráte pro nobis.', fr: 'priez pour nous.' };

  /* ---- Éléments communs ---- */
  var REPETER = rubrique('Le répons (℟.) est écrit à la première invocation de chaque série ; il se répète après chacune.');

  var KYRIE = invocations([
    ['Kýrie, eléison.', 'Seigneur, ayez pitié de nous.'],
    ['Christe, eléison.', 'Christ, ayez pitié de nous.'],
    ['Kýrie, eléison.', 'Seigneur, ayez pitié de nous.']
  ]);

  var ECOUTEZ = invocations([
    ['Christe, audi nos.', 'Christ, écoutez-nous.'],
    ['Christe, exáudi nos.', 'Christ, exaucez-nous.']
  ]);

  var ECOUTEZ_JESUS = invocations([
    ['Iesu, audi nos.', 'Jésus, écoutez-nous.'],
    ['Iesu, exáudi nos.', 'Jésus, exaucez-nous.']
  ]);

  var TRINITE = invocations([
    ['Pater de cælis, Deus', 'Père du ciel, qui êtes Dieu'],
    ['Fili, Redémptor mundi, Deus', 'Fils, Rédempteur du monde, qui êtes Dieu'],
    ['Spíritus Sancte, Deus', 'Esprit-Saint, qui êtes Dieu'],
    ['Sancta Trínitas, unus Deus', 'Trinité sainte, qui êtes un seul Dieu']
  ], PITIE);

  var AGNUS = invocations([
    ['Agnus Dei, qui tollis peccáta mundi, parce nobis, Dómine.', 'Agneau de Dieu, qui effacez les péchés du monde, pardonnez-nous, Seigneur.'],
    ['Agnus Dei, qui tollis peccáta mundi, exáudi nos, Dómine.', 'Agneau de Dieu, qui effacez les péchés du monde, exaucez-nous, Seigneur.'],
    ['Agnus Dei, qui tollis peccáta mundi, miserére nobis.', 'Agneau de Dieu, qui effacez les péchés du monde, ayez pitié de nous.']
  ]);

  var DIGNES = repons('Ut digni efficiámur promissiónibus Christi.', 'Afin que nous devenions dignes des promesses de Jésus-Christ.');
  var AMEN = repons('Amen.', 'Ainsi soit-il.');

  return {
    id: 'litanies',
    fr: 'Litanies',
    prieres: [
      /* ================= Saint Nom de Jésus ================= */
      {
        id: 'litanies-saint-nom-de-jesus',
        la: 'Litániæ sanctíssimi Nóminis Iesu',
        fr: 'Litanies du saint Nom de Jésus',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents d’après le Rituel romain, édition de Weller (1950-1952)',
          fr: 'version traditionnelle, Paroissiens romains (1890 et 1913)'
        },
        elements: [
          REPETER,
          KYRIE,
          ECOUTEZ_JESUS,
          TRINITE,
          invocations(nommer('Iesu', 'Jésus', [
            ['Fili Dei vivi', 'Fils du Dieu vivant'],
            ['splendor Patris', 'splendeur du Père'],
            ['candor lucis ætérnæ', 'éclat de la lumière éternelle'],
            ['rex glóriæ', 'roi de gloire'],
            ['sol iustítiæ', 'soleil de justice'],
            ['Fili Maríæ Vírginis', 'Fils de la Vierge Marie'],
            ['amábilis', 'aimable'],
            ['admirábilis', 'admirable'],
            ['Deus fortis', 'Dieu fort'],
            ['pater futúri sǽculi', 'père du siècle à venir'],
            ['magni consílii Ángele', 'Ange du grand conseil'],
            ['potentíssime', 'très puissant'],
            ['patientíssime', 'très patient'],
            ['obedientíssime', 'très obéissant'],
            ['mitis et húmilis corde', 'doux et humble de cœur'],
            ['amátor castitátis', 'qui aimez la chasteté'],
            ['amátor noster', 'qui nous aimez'],
            ['Deus pacis', 'Dieu de paix'],
            ['auctor vitæ', 'auteur de la vie'],
            ['exémplar virtútum', 'modèle des vertus'],
            ['zelátor animárum', 'zélateur des âmes'],
            ['Deus noster', 'notre Dieu'],
            ['refúgium nostrum', 'notre refuge'],
            ['pater páuperum', 'père des pauvres'],
            ['thesáure fidélium', 'trésor des fidèles'],
            ['bone pastor', 'bon pasteur'],
            ['lux vera', 'vraie lumière'],
            ['sapiéntia ætérna', 'sagesse éternelle'],
            ['bónitas infiníta', 'bonté infinie'],
            ['via et vita nostra', 'notre voie et notre vie'],
            ['gáudium Angelórum', 'joie des Anges'],
            ['rex Patriarchárum', 'roi des Patriarches'],
            ['magíster Apostolórum', 'maître des Apôtres'],
            ['doctor Evangelistárum', 'docteur des Évangélistes'],
            ['fortitúdo Mártyrum', 'force des Martyrs'],
            ['lumen Confessórum', 'lumière des Confesseurs'],
            ['púritas Vírginum', 'pureté des Vierges'],
            ['coróna Sanctórum ómnium', 'couronne de tous les Saints']
          ]), PITIE),
          invocations([
            ['Propítius esto, parce nobis, Iesu.', 'Soyez-nous propice, pardonnez-nous, Jésus.'],
            ['Propítius esto, exáudi nos, Iesu.', 'Soyez-nous propice, exaucez-nous, Jésus.']
          ]),
          invocations([
            ['Ab omni malo', 'De tout mal'],
            ['Ab omni peccáto', 'De tout péché'],
            ['Ab ira tua', 'De votre colère'],
            ['Ab insídiis diáboli', 'Des embûches du démon'],
            ['A spíritu fornicatiónis', 'De l’esprit d’impureté'],
            ['A morte perpétua', 'De la mort éternelle'],
            ['A negléctu inspiratiónum tuárum', 'Du mépris de vos inspirations'],
            ['Per mystérium sanctæ Incarnatiónis tuæ', 'Par le mystère de votre sainte Incarnation'],
            ['Per nativitátem tuam', 'Par votre naissance'],
            ['Per infántiam tuam', 'Par votre enfance'],
            ['Per diviníssimam vitam tuam', 'Par votre vie toute divine'],
            ['Per labóres tuos', 'Par vos travaux'],
            ['Per agoníam et passiónem tuam', 'Par votre agonie et votre passion'],
            ['Per crucem et derelictiónem tuam', 'Par votre croix et votre délaissement'],
            ['Per languóres tuos', 'Par vos langueurs'],
            ['Per mortem et sepultúram tuam', 'Par votre mort et votre sépulture'],
            ['Per resurrectiónem tuam', 'Par votre résurrection'],
            ['Per ascensiónem tuam', 'Par votre ascension'],
            ['Per sanctíssimæ Eucharístiæ institutiónem tuam', 'Par l’institution que vous avez faite de la très sainte Eucharistie'],
            ['Per gáudia tua', 'Par vos joies'],
            ['Per glóriam tuam', 'Par votre gloire']
          ], { la: 'líbera nos, Iesu.', fr: 'délivrez-nous, Jésus.' }),
          invocations([
            ['Agnus Dei, qui tollis peccáta mundi, parce nobis, Iesu.', 'Agneau de Dieu, qui effacez les péchés du monde, pardonnez-nous, Jésus.'],
            ['Agnus Dei, qui tollis peccáta mundi, exáudi nos, Iesu.', 'Agneau de Dieu, qui effacez les péchés du monde, exaucez-nous, Jésus.'],
            ['Agnus Dei, qui tollis peccáta mundi, miserére nobis, Iesu.', 'Agneau de Dieu, qui effacez les péchés du monde, ayez pitié de nous, Jésus.']
          ]),
          ECOUTEZ_JESUS,
          texte('Orémus.\nDómine Iesu Christe, qui dixísti : Pétite, et accipiétis ; quǽrite, et inveniétis ; pulsáte, et aperiétur vobis : quǽsumus, da nobis, peténtibus, diviníssimi tui amóris afféctum, ut te toto corde, ore et ópere diligámus, et a tua numquam laude cessémus.',
            'Prions.\nSeigneur Jésus-Christ, qui avez dit : Demandez, et vous recevrez ; cherchez, et vous trouverez ; frappez, et l’on vous ouvrira ; donnez-nous, nous vous en supplions, d’être embrasés de votre amour tout divin, afin que nous vous aimions de tout notre cœur, en paroles et en actions, et que jamais nous ne cessions de vous louer.'),
          texte('Sancti Nóminis tui, Dómine, timórem páriter et amórem fac nos habére perpétuum : quia numquam tua gubernatióne destítuis, quos in soliditáte tuæ dilectiónis instítuis. Qui vivis et regnas in sǽcula sæculórum.',
            'Donnez-nous pour toujours, Seigneur, la crainte et l’amour de votre saint Nom, parce que vous ne cessez jamais de gouverner ceux que vous établissez dans la solidité de votre affection. Vous qui vivez et régnez dans les siècles des siècles.'),
          AMEN
        ]
      },

      /* ================= Sacré-Cœur de Jésus ================= */
      {
        id: 'litanies-sacre-coeur',
        la: 'Litániæ sacratíssimi Cordis Iesu',
        fr: 'Litanies du Sacré-Cœur de Jésus',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents d’après le Rituel romain, édition de Weller (1950-1952)',
          fr: 'version traditionnelle, Beringer, Les Indulgences (1905), et recueil de 1917'
        },
        elements: [
          REPETER,
          KYRIE,
          ECOUTEZ,
          TRINITE,
          invocations(nommer('Cor Iesu', 'Cœur de Jésus', [
            ['Fílii Patris ætérni', 'Fils du Père éternel'],
            ['in sinu Vírginis Matris a Spíritu Sancto formátum', 'formé par le Saint-Esprit dans le sein de la Vierge Mère'],
            ['Verbo Dei substantiáliter unítum', 'uni substantiellement au Verbe de Dieu'],
            ['maiestátis infinítæ', 'd’une infinie majesté'],
            ['templum Dei sanctum', 'temple saint de Dieu'],
            ['tabernáculum Altíssimi', 'tabernacle du Très-Haut'],
            ['domus Dei et porta cæli', 'maison de Dieu et porte du ciel'],
            ['fornax ardens caritátis', 'fournaise ardente de charité'],
            ['iustítiæ et amóris receptáculum', 'sanctuaire de la justice et de l’amour'],
            ['bonitáte et amóre plenum', 'plein de bonté et d’amour'],
            ['virtútum ómnium abýssus', 'abîme de toutes les vertus'],
            ['omni laude digníssimum', 'très digne de toutes louanges'],
            ['rex et centrum ómnium córdium', 'roi et centre de tous les cœurs'],
            ['in quo sunt omnes thesáuri sapiéntiæ et sciéntiæ', 'dans lequel sont tous les trésors de la sagesse et de la science'],
            ['in quo hábitat omnis plenitúdo divinitátis', 'dans lequel réside toute la plénitude de la divinité'],
            ['in quo Pater sibi bene complácuit', 'objet des complaisances du Père'],
            ['de cuius plenitúdine omnes nos accépimus', 'dont la plénitude se répand sur nous tous'],
            ['desidérium cóllium æternórum', 'désiré des collines éternelles'],
            ['pátiens et multæ misericórdiæ', 'patient et très miséricordieux'],
            ['dives in omnes qui ínvocant te', 'libéral pour tous ceux qui vous invoquent'],
            ['fons vitæ et sanctitátis', 'source de vie et de sainteté'],
            ['propitiátio pro peccátis nostris', 'propitiation pour nos péchés'],
            ['saturátum oppróbriis', 'rassasié d’opprobres'],
            ['attrítum propter scélera nostra', 'broyé à cause de nos péchés'],
            ['usque ad mortem obédiens factum', 'obéissant jusqu’à la mort'],
            ['láncea perforátum', 'percé par la lance'],
            ['fons totíus consolatiónis', 'source de toute consolation'],
            ['vita et resurréctio nostra', 'notre vie et notre résurrection'],
            ['pax et reconciliátio nostra', 'notre paix et notre réconciliation'],
            ['víctima peccatórum', 'victime des pécheurs'],
            ['salus in te sperántium', 'salut de ceux qui espèrent en vous'],
            ['spes in te moriéntium', 'espérance de ceux qui meurent en vous'],
            ['delíciæ Sanctórum ómnium', 'délices de tous les Saints']
          ]), PITIE),
          AGNUS,
          verset('Iesu, mitis et húmilis Corde.', 'Jésus, doux et humble de cœur.'),
          repons('Fac cor nostrum secúndum Cor tuum.', 'Rendez notre cœur semblable au vôtre.'),
          texte('Orémus.\nOmnípotens sempitérne Deus, réspice in Cor dilectíssimi Fílii tui, et in laudes et satisfactiónes, quas in nómine peccatórum tibi persólvit, iísque misericórdiam tuam peténtibus tu véniam concéde placátus, in nómine eiúsdem Fílii tui Iesu Christi : Qui tecum vivit et regnat in sǽcula sæculórum.',
            'Prions.\nDieu tout-puissant et éternel, regardez le Cœur de votre Fils bien-aimé ; soyez attentif aux louanges et aux satisfactions qu’il vous rend au nom des pécheurs ; apaisé par ces hommages, pardonnez à ceux qui implorent votre miséricorde, au nom de ce même Jésus-Christ, votre Fils, qui vit et règne avec vous dans les siècles des siècles.'),
          AMEN
        ]
      },

      /* ================= Précieux Sang ================= */
      {
        id: 'litanies-precieux-sang',
        la: 'Litániæ pretiosíssimi Sánguinis',
        fr: 'Litanies du Précieux Sang',
        origine: {
          la: 'Acta Apostolicæ Sedis (1960), texte approuvé pour le Rituel romain ; accents posés pour le site',
          fr: 'rédigé pour le site'
        },
        elements: [
          REPETER,
          KYRIE,
          ECOUTEZ,
          TRINITE,
          invocations(nommer('Sanguis Christi', 'Sang du Christ', [
            ['Unigéniti Patris ætérni', 'Fils unique du Père éternel'],
            ['Verbi Dei incarnáti', 'Verbe de Dieu incarné'],
            ['Novi et ætérni Testaménti', 'sang du Testament nouveau et éternel'],
            ['in agonía decúrrens in terram', 'coulant jusqu’à terre dans l’agonie'],
            ['in flagellatióne prófluens', 'ruisselant dans la flagellation'],
            ['in coronatióne spinárum emánans', 'jaillissant sous la couronne d’épines'],
            ['in Cruce effúsus', 'répandu sur la Croix'],
            ['prétium nostræ salútis', 'prix de notre salut'],
            ['sine quo non fit remíssio', 'sans lequel il n’est pas de pardon'],
            ['in Eucharístia potus et lavácrum animárum', 'breuvage et bain des âmes dans l’Eucharistie'],
            ['flumen misericórdiæ', 'fleuve de miséricorde'],
            ['victor dǽmonum', 'vainqueur des démons'],
            ['fortitúdo mártyrum', 'force des martyrs'],
            ['virtus confessórum', 'vertu des confesseurs'],
            ['gérminans vírgines', 'qui faites germer les vierges'],
            ['robur periclitántium', 'appui de ceux qui sont en péril'],
            ['levámen laborántium', 'soulagement de ceux qui peinent'],
            ['in fletu solátium', 'consolation dans les larmes'],
            ['spes pœniténtium', 'espérance des pénitents'],
            ['solámen moriéntium', 'réconfort des mourants'],
            ['pax et dulcédo córdium', 'paix et douceur des cœurs'],
            ['pignus vitæ ætérnæ', 'gage de la vie éternelle'],
            ['ánimas líberans de lacu Purgatórii', 'qui délivrez les âmes de l’abîme du purgatoire'],
            ['omni glória et honóre digníssimus', 'très digne de toute gloire et de tout honneur']
          ]), { la: 'salva nos.', fr: 'sauvez-nous.' }),
          AGNUS,
          verset('Redemísti nos, Dómine, in sánguine tuo.', 'Vous nous avez rachetés, Seigneur, par votre sang.'),
          repons('Et fecísti nos Deo nostro regnum.', 'Et vous avez fait de nous un royaume pour notre Dieu.'),
          texte('Orémus.\nOmnípotens sempitérne Deus, qui unigénitum Fílium tuum mundi Redemptórem constituísti, ac eius sánguine placári voluísti : concéde, quǽsumus, salútis nostræ prétium ita venerári, atque a præséntis vitæ malis eius virtúte deféndi in terris, ut fructu perpétuo lætémur in cælis. Per eúndem Christum Dóminum nostrum.',
            'Prions.\nDieu éternel et tout-puissant, qui avez établi votre Fils unique Rédempteur du monde, et qui avez voulu être apaisé par son sang, accordez-nous, nous vous en prions, de vénérer le prix de notre salut et d’être défendus par sa vertu, sur la terre, contre les maux de la vie présente, de telle sorte que nous jouissions à jamais de son fruit dans les cieux. Par le même Jésus-Christ Notre-Seigneur.'),
          AMEN
        ]
      },

      /* ================= Sainte Vierge ================= */
      {
        id: 'litanies-sainte-vierge',
        la: 'Litániæ Lauretánæ',
        fr: 'Litanies de la sainte Vierge',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents, versets et oraisons selon le temps d’après le Rituel romain, édition de Weller (1950-1952)',
          fr: 'version traditionnelle, Paroissiens romains (1866, 1890 et 1913) ; « Reine élevée au ciel » et oraisons : rédigé pour le site'
        },
        elements: [
          rubrique('Dites aussi « litanies de Lorette ».'),
          REPETER,
          KYRIE,
          ECOUTEZ,
          TRINITE,
          invocations([
            ['Sancta María', 'Sainte Marie'],
            ['Sancta Dei Génitrix', 'Sainte Mère de Dieu'],
            ['Sancta Virgo vírginum', 'Sainte Vierge des vierges'],
            ['Mater Christi', 'Mère du Christ'],
            ['Mater divínæ grátiæ', 'Mère de la divine grâce'],
            ['Mater puríssima', 'Mère très pure'],
            ['Mater castíssima', 'Mère très chaste'],
            ['Mater invioláta', 'Mère toujours vierge'],
            ['Mater intemeráta', 'Mère sans tache'],
            ['Mater amábilis', 'Mère aimable'],
            ['Mater admirábilis', 'Mère admirable'],
            ['Mater boni consílii', 'Mère du bon conseil'],
            ['Mater Creatóris', 'Mère du Créateur'],
            ['Mater Salvatóris', 'Mère du Sauveur'],
            ['Virgo prudentíssima', 'Vierge très prudente'],
            ['Virgo veneránda', 'Vierge vénérable'],
            ['Virgo prædicánda', 'Vierge digne de louange'],
            ['Virgo potens', 'Vierge puissante'],
            ['Virgo clemens', 'Vierge clémente'],
            ['Virgo fidélis', 'Vierge fidèle'],
            ['Spéculum iustítiæ', 'Miroir de justice'],
            ['Sedes sapiéntiæ', 'Trône de la sagesse'],
            ['Causa nostræ lætítiæ', 'Cause de notre joie'],
            ['Vas spirituále', 'Vase spirituel'],
            ['Vas honorábile', 'Vase d’honneur'],
            ['Vas insígne devotiónis', 'Vase insigne de dévotion'],
            ['Rosa mýstica', 'Rose mystique'],
            ['Turris Davídica', 'Tour de David'],
            ['Turris ebúrnea', 'Tour d’ivoire'],
            ['Domus áurea', 'Maison d’or'],
            ['Fœ́deris arca', 'Arche d’alliance'],
            ['Iánua cæli', 'Porte du ciel'],
            ['Stella matutína', 'Étoile du matin'],
            ['Salus infirmórum', 'Salut des infirmes'],
            ['Refúgium peccatórum', 'Refuge des pécheurs'],
            ['Consolátrix afflictórum', 'Consolatrice des affligés'],
            ['Auxílium Christianórum', 'Secours des chrétiens'],
            ['Regína Angelórum', 'Reine des Anges'],
            ['Regína Patriarchárum', 'Reine des Patriarches'],
            ['Regína Prophetárum', 'Reine des Prophètes'],
            ['Regína Apostolórum', 'Reine des Apôtres'],
            ['Regína Mártyrum', 'Reine des Martyrs'],
            ['Regína Confessórum', 'Reine des Confesseurs'],
            ['Regína Vírginum', 'Reine des Vierges'],
            ['Regína Sanctórum ómnium', 'Reine de tous les Saints'],
            ['Regína sine labe origináli concépta', 'Reine conçue sans le péché originel'],
            ['Regína in cælum assúmpta', 'Reine élevée au ciel'],
            ['Regína sacratíssimi Rosárii', 'Reine du très saint Rosaire'],
            ['Regína pacis', 'Reine de la paix']
          ], PRIEZ),
          AGNUS,
          rubrique('De la Purification à Pâques, et de la fin du temps pascal à l’Avent :'),
          verset('Ora pro nobis, sancta Dei Génitrix.', 'Priez pour nous, sainte Mère de Dieu.'),
          DIGNES,
          texte('Orémus.\nConcéde nos fámulos tuos, quǽsumus, Dómine Deus, perpétua mentis et córporis sanitáte gaudére : et, gloriósa beátæ Maríæ semper Vírginis intercessióne, a præsénti liberári tristítia, et ætérna pérfrui lætítia. Per Christum Dóminum nostrum.',
            'Prions.\nAccordez-nous, nous vous en prions, Seigneur Dieu, à nous vos serviteurs, de jouir d’une perpétuelle santé de l’âme et du corps ; et, par la glorieuse intercession de la bienheureuse Marie toujours Vierge, d’être délivrés de la tristesse présente, et de goûter pleinement l’éternelle joie. Par Jésus-Christ Notre-Seigneur.'),
          AMEN,
          rubrique('De l’Avent à Noël :'),
          verset('Ángelus Dómini nuntiávit Maríæ.', 'L’Ange du Seigneur annonça à Marie.'),
          repons('Et concépit de Spíritu Sancto.', 'Et elle conçut du Saint-Esprit.'),
          texte('Orémus.\nDeus, qui de beátæ Maríæ Vírginis útero Verbum tuum, Ángelo nuntiánte, carnem suscípere voluísti : præsta supplícibus tuis ; ut, qui vere eam Genitrícem Dei crédimus, eius apud te intercessiónibus adiuvémur. Per eúndem Christum Dóminum nostrum.',
            'Prions.\nÔ Dieu, qui avez voulu qu’à la parole de l’Ange votre Verbe prît chair dans le sein de la bienheureuse Vierge Marie, accordez à nos supplications que, la croyant vraiment Mère de Dieu, nous soyons aidés auprès de vous par son intercession. Par le même Jésus-Christ Notre-Seigneur.'),
          AMEN,
          rubrique('De Noël à la Purification :'),
          verset('Post partum, Virgo, invioláta permansísti.', 'Après l’enfantement, ô Vierge, vous êtes demeurée sans tache.'),
          repons('Dei Génitrix, intercéde pro nobis.', 'Mère de Dieu, intercédez pour nous.'),
          texte('Orémus.\nDeus, qui salútis ætérnæ, beátæ Maríæ virginitáte fecúnda, humáno géneri prǽmia præstitísti : tríbue, quǽsumus ; ut ipsam pro nobis intercédere sentiámus, per quam merúimus auctórem vitæ suscípere, Dóminum nostrum Iesum Christum Fílium tuum.',
            'Prions.\nÔ Dieu, qui, par la virginité féconde de la bienheureuse Marie, avez procuré au genre humain les récompenses du salut éternel, accordez-nous, nous vous en prions, de sentir qu’elle intercède pour nous, elle par qui nous avons mérité de recevoir l’auteur de la vie, Notre-Seigneur Jésus-Christ, votre Fils.'),
          AMEN,
          rubrique('Au temps pascal : le verset *Gaude et lætáre*, son répons et l’oraison du *Regína cæli*.',
            { href: '#regina-caeli', texte: 'voir le Regina cæli' })
        ]
      },

      /* ================= Saint Michel ================= */
      {
        id: 'litanies-saint-michel',
        la: 'Litániæ sancti Michaélis Archángeli',
        fr: 'Litanies de saint Michel archange',
        origine: {
          la: 'rédigé pour le site, d’après la liturgie des fêtes de saint Michel',
          fr: 'rédigé pour le site, traduit du latin'
        },
        elements: [
          rubrique('Dévotion privée. Ces litanies ne sont pas dans les livres liturgiques. Latin et français rédigés pour le site.'),
          REPETER,
          KYRIE,
          ECOUTEZ,
          TRINITE,
          invocations([
            ['Sancta María, Regína Angelórum', 'Sainte Marie, Reine des Anges'],
            ['Sancte Míchaël Archángele', 'Saint Michel archange']
          ].concat(nommer('Sancte Míchaël', 'Saint Michel', [
            ['princeps gloriosíssime', 'prince très glorieux'],
            ['fortis in prǽlio', 'vaillant dans le combat'],
            ['victor Sátanæ', 'vainqueur de Satan'],
            ['terror dǽmonum', 'terreur des démons'],
            ['princeps milítiæ cæléstis', 'prince de la milice du ciel'],
            ['præco divínæ glóriæ', 'héraut de la gloire de Dieu'],
            ['gáudium Angelórum', 'joie des Anges'],
            ['quem honoríficant cæli cives', 'honoré par les citoyens du ciel'],
            ['qui oratiónes nostras Altíssimo offers', 'qui offrez nos prières au Très-Haut'],
            ['defénsor animárum iustárum', 'défenseur des âmes des justes'],
            ['núntie Dei', 'messager de Dieu'],
            ['cuius orátio perdúcit ad regna cælórum', 'dont la prière mène au royaume des cieux'],
            ['adiútor pópuli Dei', 'secours du peuple de Dieu'],
            ['custos et patróne Ecclésiæ', 'gardien et patron de l’Église'],
            ['cuius honor præstat benefícia populórum', 'dont le culte obtient des bienfaits aux peuples'],
            ['salútis sígnifer', 'porte-étendard du salut'],
            ['defénsor noster in prǽlio', 'notre défenseur dans le combat'],
            ['Ángele pacis', 'Ange de la paix'],
            ['qui ánimas in lucem sanctam repræséntas', 'qui introduisez les âmes dans la lumière sainte'],
            ['præpósite paradísi', 'gardien du paradis']
          ])), PRIEZ),
          AGNUS,
          verset('Ora pro nobis, sancte Míchaël Archángele.', 'Priez pour nous, saint Michel archange.'),
          DIGNES,
          texte('Orémus.\nOmnípotens sempitérne Deus, qui sanctum Michaélem Archángelum Ecclésiæ tuæ custódem et paradísi præpósitum constituísti : concéde propítius, ipso intercedénte, Ecclésiæ prosperitátem et pacem, nobis vero grátiam in hac vita et glóriam in ætérna. Per Christum Dóminum nostrum.',
            'Prions.\nDieu éternel et tout-puissant, qui avez établi saint Michel archange gardien de votre Église et du paradis, accordez dans votre bonté, par son intercession, à l’Église la prospérité et la paix, et à nous la grâce en cette vie et la gloire dans l’éternité. Par Jésus-Christ Notre-Seigneur.'),
          AMEN
        ]
      },

      /* ================= Saint Joseph ================= */
      {
        id: 'litanies-saint-joseph',
        la: 'Litániæ sancti Ioseph',
        fr: 'Litanies de saint Joseph',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents d’après le Rituel romain, édition de Weller (1950-1952)',
          fr: 'version traditionnelle, recueil de 1917 ; oraison : celle du Missel du site'
        },
        elements: [
          REPETER,
          KYRIE,
          ECOUTEZ,
          TRINITE,
          invocations([
            ['Sancta María', 'Sainte Marie'],
            ['Sancte Ioseph', 'Saint Joseph'],
            ['Proles David ínclyta', 'Illustre descendant de David'],
            ['Lumen Patriarchárum', 'Lumière des Patriarches'],
            ['Dei Genitrícis Sponse', 'Époux de la Mère de Dieu'],
            ['Custos pudíce Vírginis', 'Chaste gardien de la Vierge'],
            ['Fílii Dei nutrície', 'Nourricier du Fils de Dieu'],
            ['Christi defénsor sédule', 'Zélé défenseur du Christ'],
            ['Almæ Famíliæ præses', 'Chef de la sainte Famille'],
            ['Ioseph iustíssime', 'Joseph très juste'],
            ['Ioseph castíssime', 'Joseph très chaste'],
            ['Ioseph prudentíssime', 'Joseph très prudent'],
            ['Ioseph fortíssime', 'Joseph très courageux'],
            ['Ioseph obedientíssime', 'Joseph très obéissant'],
            ['Ioseph fidelíssime', 'Joseph très fidèle'],
            ['Spéculum patiéntiæ', 'Miroir de patience'],
            ['Amátor paupertátis', 'Ami de la pauvreté'],
            ['Exémplar opíficum', 'Modèle des travailleurs'],
            ['Domésticæ vitæ decus', 'Gloire de la vie de famille'],
            ['Custos vírginum', 'Gardien des vierges'],
            ['Familiárum cólumen', 'Soutien des familles'],
            ['Solátium miserórum', 'Consolation des malheureux'],
            ['Spes ægrotántium', 'Espérance des malades'],
            ['Patróne moriéntium', 'Patron des mourants'],
            ['Terror dǽmonum', 'Terreur des démons'],
            ['Protéctor sanctæ Ecclésiæ', 'Protecteur de la sainte Église']
          ], PRIEZ),
          AGNUS,
          verset('Constítuit eum dóminum domus suæ.', 'Il l’a établi maître de sa maison.'),
          repons('Et príncipem omnis possessiónis suæ.', 'Et prince de tous ses biens.'),
          texte('Orémus.\nDeus, qui ineffábili providéntia beátum Ioseph sanctíssimæ Genitrícis tuæ sponsum elígere dignátus es : præsta, quǽsumus ; ut, quem protectórem venerámur in terris, intercessórem habére mereámur in cælis : Qui vivis et regnas in sǽcula sæculórum.',
            'Prions.\nÔ Dieu, qui, par une providence ineffable, avez daigné choisir le bienheureux Joseph pour époux de votre très sainte Mère, faites, nous vous en prions, que, le vénérant comme protecteur sur la terre, nous méritions de l’avoir pour intercesseur dans les cieux. Vous qui vivez et régnez dans les siècles des siècles.'),
          AMEN
        ]
      },

      /* ================= Tous les Saints ================= */
      {
        id: 'litanies-des-saints',
        la: 'Litániæ Sanctórum',
        fr: 'Litanies des Saints',
        origine: {
          la: 'Rituel romain, édition de 1925 et édition de Weller (1950-1952), qui donne les accents',
          fr: 'invocations : version traditionnelle, Paroissiens romains (1890 et 1895), revue sur le latin ; psaume, versets et oraisons : rédigé pour le site'
        },
        elements: [
          rubrique('On les dit à la procession des Litanies majeures, le 25 avril, et à celles des Rogations ; à la Vigile pascale, sous une forme plus courte.'),
          REPETER,
          KYRIE,
          ECOUTEZ,
          TRINITE,
          rubrique('Quand l’invocation s’adresse à plusieurs, on répond *oráte pro nobis*.'),
          invocations([
            ['Sancta María', 'Sainte Marie'],
            ['Sancta Dei Génitrix', 'Sainte Mère de Dieu'],
            ['Sancta Virgo vírginum', 'Sainte Vierge des vierges'],
            ['Sancte Míchaël', 'Saint Michel'],
            ['Sancte Gábriel', 'Saint Gabriel'],
            ['Sancte Ráphaël', 'Saint Raphaël'],
            ['Omnes sancti Ángeli et Archángeli', 'Tous les saints Anges et Archanges', PRIEZ_TOUS],
            ['Omnes sancti beatórum Spirítuum órdines', 'Tous les saints ordres des Esprits bienheureux'],
            ['Sancte Ioánnes Baptísta', 'Saint Jean-Baptiste'],
            ['Sancte Ioseph', 'Saint Joseph'],
            ['Omnes sancti Patriárchæ et Prophétæ', 'Tous les saints Patriarches et Prophètes'],
            ['Sancte Petre', 'Saint Pierre'],
            ['Sancte Paule', 'Saint Paul'],
            ['Sancte Andréa', 'Saint André'],
            ['Sancte Iacóbe', 'Saint Jacques'],
            ['Sancte Ioánnes', 'Saint Jean'],
            ['Sancte Thoma', 'Saint Thomas'],
            ['Sancte Iacóbe', 'Saint Jacques'],
            ['Sancte Philíppe', 'Saint Philippe'],
            ['Sancte Bartholomǽe', 'Saint Barthélemy'],
            ['Sancte Matthǽe', 'Saint Matthieu'],
            ['Sancte Simon', 'Saint Simon'],
            ['Sancte Thaddǽe', 'Saint Thaddée'],
            ['Sancte Matthía', 'Saint Matthias'],
            ['Sancte Bárnaba', 'Saint Barnabé'],
            ['Sancte Luca', 'Saint Luc'],
            ['Sancte Marce', 'Saint Marc'],
            ['Omnes sancti Apóstoli et Evangelístæ', 'Tous les saints Apôtres et Évangélistes'],
            ['Omnes sancti Discípuli Dómini', 'Tous les saints Disciples du Seigneur'],
            ['Omnes sancti Innocéntes', 'Tous les saints Innocents'],
            ['Sancte Stéphane', 'Saint Étienne'],
            ['Sancte Laurénti', 'Saint Laurent'],
            ['Sancte Vincénti', 'Saint Vincent'],
            ['Sancti Fabiáne et Sebastiáne', 'Saints Fabien et Sébastien'],
            ['Sancti Ioánnes et Paule', 'Saints Jean et Paul'],
            ['Sancti Cosma et Damiáne', 'Saints Côme et Damien'],
            ['Sancti Gervási et Protási', 'Saints Gervais et Protais'],
            ['Omnes sancti Mártyres', 'Tous les saints Martyrs'],
            ['Sancte Silvéster', 'Saint Silvestre'],
            ['Sancte Gregóri', 'Saint Grégoire'],
            ['Sancte Ambrósi', 'Saint Ambroise'],
            ['Sancte Augustíne', 'Saint Augustin'],
            ['Sancte Hierónyme', 'Saint Jérôme'],
            ['Sancte Martíne', 'Saint Martin'],
            ['Sancte Nicoláe', 'Saint Nicolas'],
            ['Omnes sancti Pontífices et Confessóres', 'Tous les saints Pontifes et Confesseurs'],
            ['Omnes sancti Doctóres', 'Tous les saints Docteurs'],
            ['Sancte Antóni', 'Saint Antoine'],
            ['Sancte Benedícte', 'Saint Benoît'],
            ['Sancte Bernárde', 'Saint Bernard'],
            ['Sancte Domínice', 'Saint Dominique'],
            ['Sancte Francísce', 'Saint François'],
            ['Omnes sancti Sacerdótes et Levítæ', 'Tous les saints Prêtres et Lévites'],
            ['Omnes sancti Mónachi et Eremítæ', 'Tous les saints Moines et Ermites'],
            ['Sancta María Magdaléna', 'Sainte Marie-Madeleine'],
            ['Sancta Ágatha', 'Sainte Agathe'],
            ['Sancta Lúcia', 'Sainte Lucie'],
            ['Sancta Agnes', 'Sainte Agnès'],
            ['Sancta Cæcília', 'Sainte Cécile'],
            ['Sancta Catharína', 'Sainte Catherine'],
            ['Sancta Anastásia', 'Sainte Anastasie'],
            ['Omnes sanctæ Vírgines et Víduæ', 'Toutes les saintes Vierges et Veuves'],
            ['Omnes Sancti et Sanctæ Dei', 'Tous les Saints et Saintes de Dieu', { la: 'intercédite pro nobis.', fr: 'intercédez pour nous.' }]
          ], PRIEZ),
          invocations([
            ['Propítius esto, parce nobis, Dómine.', 'Soyez-nous propice, pardonnez-nous, Seigneur.'],
            ['Propítius esto, exáudi nos, Dómine.', 'Soyez-nous propice, exaucez-nous, Seigneur.']
          ]),
          invocations([
            ['Ab omni malo', 'De tout mal'],
            ['Ab omni peccáto', 'De tout péché'],
            ['Ab ira tua', 'De votre colère'],
            ['A subitánea et improvísa morte', 'De la mort subite et imprévue'],
            ['Ab insídiis diáboli', 'Des embûches du démon'],
            ['Ab ira, et ódio, et omni mala voluntáte', 'De la colère, de la haine et de toute mauvaise volonté'],
            ['A spíritu fornicatiónis', 'De l’esprit d’impureté'],
            ['A fúlgure et tempestáte', 'De la foudre et de la tempête'],
            ['A flagéllo terræmótus', 'Du fléau des tremblements de terre'],
            ['A peste, fame et bello', 'De la peste, de la famine et de la guerre'],
            ['A morte perpétua', 'De la mort éternelle'],
            ['Per mystérium sanctæ Incarnatiónis tuæ', 'Par le mystère de votre sainte Incarnation'],
            ['Per advéntum tuum', 'Par votre avènement'],
            ['Per nativitátem tuam', 'Par votre naissance'],
            ['Per baptísmum et sanctum ieiúnium tuum', 'Par votre baptême et votre saint jeûne'],
            ['Per crucem et passiónem tuam', 'Par votre croix et votre passion'],
            ['Per mortem et sepultúram tuam', 'Par votre mort et votre sépulture'],
            ['Per sanctam resurrectiónem tuam', 'Par votre sainte résurrection'],
            ['Per admirábilem ascensiónem tuam', 'Par votre admirable ascension'],
            ['Per advéntum Spíritus Sancti Parácliti', 'Par la venue du Saint-Esprit consolateur'],
            ['In die iudícii', 'Au jour du jugement']
          ], { la: 'líbera nos, Dómine.', fr: 'délivrez-nous, Seigneur.' }),
          invocations([
            ['Peccatóres', 'Pécheurs que nous sommes'],
            ['Ut nobis parcas', 'Daignez nous pardonner'],
            ['Ut nobis indúlgeas', 'Daignez nous faire grâce'],
            ['Ut ad veram pœniténtiam nos perdúcere dignéris', 'Daignez nous conduire à une véritable pénitence'],
            ['Ut Ecclésiam tuam sanctam régere et conserváre dignéris', 'Daignez gouverner et conserver votre sainte Église'],
            ['Ut domnum Apostólicum et omnes ecclesiásticos órdines in sancta religióne conserváre dignéris', 'Daignez maintenir dans la sainte religion le Souverain Pontife et tous les ordres de la hiérarchie ecclésiastique'],
            ['Ut inimícos sanctæ Ecclésiæ humiliáre dignéris', 'Daignez humilier les ennemis de la sainte Église'],
            ['Ut régibus et princípibus christiánis pacem et veram concórdiam donáre dignéris', 'Daignez donner aux rois et aux princes chrétiens la paix et une vraie concorde'],
            ['Ut cuncto pópulo christiáno pacem et unitátem largíri dignéris', 'Daignez accorder à tout le peuple chrétien la paix et l’unité'],
            ['Ut omnes errántes ad unitátem Ecclésiæ revocáre, et infidéles univérsos ad Evangélii lumen perdúcere dignéris', 'Daignez rappeler à l’unité de l’Église tous ceux qui s’égarent, et conduire tous les infidèles à la lumière de l’Évangile'],
            ['Ut nosmetípsos in tuo sancto servítio confortáre et conserváre dignéris', 'Daignez nous fortifier et nous conserver nous-mêmes dans votre saint service'],
            ['Ut mentes nostras ad cæléstia desidéria érigas', 'Daignez élever nos esprits aux désirs du ciel'],
            ['Ut ómnibus benefactóribus nostris sempitérna bona retríbuas', 'Daignez récompenser tous nos bienfaiteurs en leur donnant les biens éternels'],
            ['Ut ánimas nostras, fratrum, propinquórum et benefactórum nostrórum ab ætérna damnatióne erípias', 'Daignez délivrer de la damnation éternelle nos âmes, celles de nos frères, de nos proches et de nos bienfaiteurs'],
            ['Ut fructus terræ dare et conserváre dignéris', 'Daignez nous donner et nous conserver les fruits de la terre'],
            ['Ut ómnibus fidélibus defúnctis réquiem ætérnam donáre dignéris', 'Daignez accorder à tous les fidèles défunts le repos éternel'],
            ['Ut nos exaudíre dignéris', 'Daignez nous exaucer'],
            ['Fili Dei', 'Fils de Dieu']
          ], { la: 'te rogámus, audi nos.', fr: 'nous vous en supplions, exaucez-nous.' }),
          rubrique('Quand le Siège apostolique est vacant, on dit seulement : *Ut omnes ecclesiásticos órdines in sancta religióne conserváre dignéris* ; on omet aussi, plus bas, le verset et l’oraison pour le Pape.'),
          AGNUS,
          ECOUTEZ,
          KYRIE,
          rubrique('Le *Pater noster* se dit en secret jusqu’à *Et ne nos indúcas in tentatiónem*.'),
          { type: 'renvoi', cible: 'pater-noster', la: 'Pater noster.', fr: 'Notre Père.' },
          verset('Et ne nos indúcas in tentatiónem.', 'Et ne nous laissez pas succomber à la tentation.'),
          repons('Sed líbera nos a malo.', 'Mais délivrez-nous du mal.'),
          rubrique('Psaume 69.'),
          texte('Deus, in adiutórium meum inténde : Dómine, ad adiuvándum me festína.', 'Ô Dieu, venez à mon aide ; Seigneur, hâtez-vous de me secourir.'),
          texte('Confundántur et revereántur, qui quærunt ánimam meam.', 'Qu’ils soient confondus et couverts de honte, ceux qui cherchent à m’ôter la vie.'),
          texte('Avertántur retrórsum et erubéscant, qui volunt mihi mala.', 'Qu’ils reculent et qu’ils rougissent, ceux qui me veulent du mal.'),
          texte('Avertántur statim erubescéntes, qui dicunt mihi : Euge, euge.', 'Qu’ils se retirent aussitôt, rougissant de honte, ceux qui me disent : C’est bien fait, c’est bien fait !'),
          texte('Exsúltent et læténtur in te omnes qui quærunt te, et dicant semper : Magnificétur Dóminus : qui díligunt salutáre tuum.', 'Qu’ils exultent et se réjouissent en vous, tous ceux qui vous cherchent ; et que ceux qui aiment votre salut disent sans cesse : Que le Seigneur soit glorifié !'),
          texte('Ego vero egénus et pauper sum : Deus, ádiuva me.', 'Pour moi, je suis pauvre et dans le besoin : ô Dieu, aidez-moi.'),
          texte('Adiútor meus et liberátor meus es tu : Dómine, ne moréris.', 'Vous êtes mon secours et mon libérateur : Seigneur, ne tardez pas.'),
          { type: 'renvoi', cible: 'gloria-patri', la: 'Glória Patri.', fr: 'Gloire au Père.' },
          verset('Salvos fac servos tuos.', 'Sauvez vos serviteurs.'),
          repons('Deus meus, sperántes in te.', 'Ils espèrent en vous, ô mon Dieu.'),
          verset('Esto nobis, Dómine, turris fortitúdinis.', 'Soyez pour nous, Seigneur, une tour fortifiée.'),
          repons('A fácie inimíci.', 'En face de l’ennemi.'),
          verset('Nihil profíciat inimícus in nobis.', 'Que l’ennemi ne puisse rien contre nous.'),
          repons('Et fílius iniquitátis non appónat nocére nobis.', 'Et que le fils d’iniquité ne parvienne pas à nous nuire.'),
          verset('Dómine, non secúndum peccáta nostra fácias nobis.', 'Seigneur, ne nous traitez pas selon nos péchés.'),
          repons('Neque secúndum iniquitátes nostras retríbuas nobis.', 'Et ne nous rendez pas selon nos iniquités.'),
          verset('Orémus pro Pontífice nostro N.', 'Prions pour notre Pontife N.'),
          repons('Dóminus consérvet eum, et vivíficet eum, et beátum fáciat eum in terra, et non tradat eum in ánimam inimicórum eius.', 'Que le Seigneur le conserve et le fasse vivre, qu’il le rende heureux sur la terre, et qu’il ne le livre pas au pouvoir de ses ennemis.'),
          verset('Orémus pro benefactóribus nostris.', 'Prions pour nos bienfaiteurs.'),
          repons('Retribúere dignáre, Dómine, ómnibus nobis bona faciéntibus propter nomen tuum, vitam ætérnam. Amen.', 'Daignez, Seigneur, pour la gloire de votre nom, donner en récompense la vie éternelle à tous ceux qui nous font du bien. Ainsi soit-il.'),
          verset('Orémus pro fidélibus defúnctis.', 'Prions pour les fidèles défunts.'),
          repons('Réquiem ætérnam dona eis, Dómine, et lux perpétua lúceat eis.', 'Donnez-leur, Seigneur, le repos éternel, et que la lumière éternelle les éclaire.'),
          verset('Requiéscant in pace.', 'Qu’ils reposent en paix.'),
          AMEN,
          verset('Pro frátribus nostris abséntibus.', 'Pour nos frères absents.'),
          repons('Salvos fac servos tuos, Deus meus, sperántes in te.', 'Sauvez vos serviteurs, ô mon Dieu, eux qui espèrent en vous.'),
          verset('Mitte eis, Dómine, auxílium de sancto.', 'Envoyez-leur, Seigneur, du secours de votre sanctuaire.'),
          repons('Et de Sion tuére eos.', 'Et de Sion protégez-les.'),
          verset('Dómine, exáudi oratiónem meam.', 'Seigneur, exaucez ma prière.'),
          repons('Et clamor meus ad te véniat.', 'Et que mon cri parvienne jusqu’à vous.'),
          rubrique('Seul un prêtre ou un diacre dit *Dóminus vobíscum*, ici et à la fin.'),
          verset('Dóminus vobíscum.', 'Le Seigneur soit avec vous.'),
          repons('Et cum spíritu tuo.', 'Et avec votre esprit.'),
          texte('Orémus.\nDeus, cui próprium est miseréri semper et párcere : súscipe deprecatiónem nostram ; ut nos, et omnes fámulos tuos, quos delictórum caténa constríngit, miserátio tuæ pietátis cleménter absólvat.',
            'Prions.\nÔ Dieu, dont le propre est d’avoir toujours pitié et de pardonner, recevez notre supplication ; et que votre tendre miséricorde nous délivre avec clémence, nous et tous vos serviteurs que lie la chaîne du péché.'),
          texte('Exáudi, quǽsumus, Dómine, súpplicum preces, et confiténtium tibi parce peccátis : ut páriter nobis indulgéntiam tríbuas benígnus et pacem.',
            'Exaucez, nous vous en prions, Seigneur, les prières de ceux qui vous supplient, et pardonnez les péchés de ceux qui vous les confessent ; afin que, dans votre bonté, vous nous accordiez à la fois le pardon et la paix.'),
          texte('Ineffábilem nobis, Dómine, misericórdiam tuam cleménter osténde : ut simul nos et a peccátis ómnibus éxuas, et a pœnis, quas pro his merémur, erípias.',
            'Montrez-nous avec clémence, Seigneur, votre ineffable miséricorde ; afin que, tout ensemble, vous nous dépouilliez de tous nos péchés, et que vous nous arrachiez aux peines que nous méritons pour eux.'),
          texte('Deus, qui culpa offénderis, pœniténtia placáris : preces pópuli tui supplicántis propítius réspice ; et flagélla tuæ iracúndiæ, quæ pro peccátis nostris merémur, avérte.',
            'Ô Dieu, que la faute offense et que la pénitence apaise, regardez avec bonté les prières de votre peuple qui vous supplie, et détournez les fléaux de votre colère, que nous méritons pour nos péchés.'),
          texte('Omnípotens sempitérne Deus, miserére fámulo tuo Pontífici nostro N., et dírige eum secúndum tuam cleméntiam in viam salútis ætérnæ : ut, te donánte, tibi plácita cúpiat, et tota virtúte perfíciat.',
            'Dieu éternel et tout-puissant, ayez pitié de votre serviteur notre Pontife N., et conduisez-le, selon votre clémence, dans la voie du salut éternel ; afin que, par votre grâce, il désire ce qui vous plaît, et l’accomplisse de toute sa force.'),
          texte('Deus, a quo sancta desidéria, recta consília et iusta sunt ópera : da servis tuis illam, quam mundus dare non potest, pacem ; ut et corda nostra mandátis tuis dédita, et, hóstium subláta formídine, témpora sint, tua protectióne, tranquílla.',
            'Ô Dieu, de qui viennent les saints désirs, les droits conseils et les œuvres justes, donnez à vos serviteurs cette paix que le monde ne peut donner ; afin que nos cœurs soient attachés à vos commandements, et que, la crainte des ennemis étant écartée, nos jours soient tranquilles sous votre protection.'),
          texte('Ure igne Sancti Spíritus renes nostros et cor nostrum, Dómine : ut tibi casto córpore serviámus, et mundo corde placeámus.',
            'Brûlez du feu de l’Esprit-Saint nos reins et notre cœur, Seigneur, afin que nous vous servions avec un corps chaste, et que nous vous plaisions par un cœur pur.'),
          texte('Fidélium, Deus, ómnium Cónditor et Redémptor, animábus famulórum famularúmque tuárum remissiónem cunctórum tríbue peccatórum : ut indulgéntiam, quam semper optavérunt, piis supplicatiónibus consequántur.',
            'Ô Dieu, Créateur et Rédempteur de tous les fidèles, accordez aux âmes de vos serviteurs et de vos servantes la rémission de tous leurs péchés ; afin qu’elles obtiennent, par nos pieuses supplications, le pardon qu’elles ont toujours désiré.'),
          texte('Actiónes nostras, quǽsumus, Dómine, aspirándo prǽveni et adiuvándo proséquere : ut cuncta nostra orátio et operátio a te semper incípiat, et per te cœpta finiátur.',
            'Prévenez nos actions par votre inspiration, Seigneur, nous vous en prions, et soutenez-les par votre secours ; afin que toutes nos prières et toutes nos œuvres commencent toujours par vous, et que, commencées par vous, elles s’achèvent par vous.'),
          texte('Omnípotens sempitérne Deus, qui vivórum domináris simul et mortuórum, omniúmque miseréris, quos tuos fide et ópere futúros esse prænóscis : te súpplices exorámus ; ut, pro quibus effúndere preces decrévimus, quosque vel præsens sǽculum adhuc in carne rétinet, vel futúrum iam exútos córpore suscépit, intercedéntibus ómnibus Sanctis tuis, pietátis tuæ cleméntia, ómnium delictórum suórum véniam consequántur. Per Dóminum nostrum Iesum Christum Fílium tuum, qui tecum vivit et regnat in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum.',
            'Dieu éternel et tout-puissant, souverain des vivants et des morts, qui faites miséricorde à tous ceux que vous savez d’avance devoir être à vous par la foi et par les œuvres, nous vous en supplions humblement : que tous ceux pour qui nous avons résolu de répandre nos prières, soit que le siècle présent les retienne encore dans la chair, soit que le siècle à venir les ait déjà reçus, dépouillés de leur corps, obtiennent de votre bonté et de votre clémence, par l’intercession de tous vos Saints, le pardon de tous leurs péchés. Par Jésus-Christ, votre Fils, notre Seigneur, qui, étant Dieu, vit et règne avec vous dans l’unité du Saint-Esprit, dans tous les siècles des siècles.'),
          AMEN,
          verset('Dóminus vobíscum.', 'Le Seigneur soit avec vous.'),
          repons('Et cum spíritu tuo.', 'Et avec votre esprit.'),
          verset('Exáudiat nos omnípotens et miséricors Dóminus.', 'Que le Seigneur tout-puissant et miséricordieux nous exauce.'),
          AMEN,
          verset('Et fidélium ánimæ per misericórdiam Dei requiéscant in pace.', 'Et que les âmes des fidèles, par la miséricorde de Dieu, reposent en paix.'),
          AMEN
        ]
      }
    ]
  };
})();
