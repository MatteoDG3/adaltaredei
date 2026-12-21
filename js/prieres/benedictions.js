/* =========================================================================
   benedictions.js — Bénédictions
   -------------------------------------------------------------------------
   Définit PRIERES_BENEDICTIONS, une rubrique de la page des Prières.
   Le format des données est décrit dans js/prieres/prieres.js.

   Sources : Missel romain de 1962 (eau bénite ; extraits du Rituel en
   appendice : toute chose, cierges, nourriture), relevés sur l'image des
   pages, accents compris ; Rituale Romanum, édition de 1925 conforme à la
   typique (maisons, lieu ou maison, véhicule), relevé sur l'image des pages,
   graphie en i. Chaque bénédiction commence par une rubrique qui dit qui
   peut la donner : ces bénédictions sont celles d'un prêtre.
   ========================================================================= */

var PRIERES_BENEDICTIONS = (function () {
  'use strict';

  /* ---- Écriture abrégée des éléments ---- */
  function rubrique(fr, lien) {
    var r = { type: 'rubrique', niveau: 'rubrique', fr: fr };
    if (lien) r.lien = lien;
    return r;
  }
  function texte(la, fr) { return { type: 'texte', la: la, fr: fr }; }
  function verset(la, fr) { return { type: 'texte', signe: 'versicule', la: la, fr: fr }; }
  function repons(la, fr) { return { type: 'texte', signe: 'repons', la: la, fr: fr }; }
  var AMEN = repons('Amen.', 'Ainsi soit-il.');
  var GLORIA = { type: 'renvoi', cible: 'gloria-patri', la: 'Glória Patri.', fr: 'Gloire au Père.' };

  /* Versets d'ouverture communs aux bénédictions du Rituel. */
  var ADIUTORIUM = [
    verset('Adiutórium nostrum in nómine Dómini.', 'Notre secours est dans le Nom du Seigneur.'),
    repons('Qui fecit cælum et terram.', 'Qui a fait le ciel et la terre.')
  ];
  var DOMINUS_VOBISCUM = [
    verset('Dóminus vobíscum.', 'Le Seigneur soit avec vous.'),
    repons('Et cum spíritu tuo.', 'Et avec votre esprit.')
  ];
  var OUVERTURE = ADIUTORIUM.concat(DOMINUS_VOBISCUM);

  var QUI_PEUT = 'Bénédiction donnée par un prêtre (Rituel romain).';

  var MISSEL_EAU = 'Missel romain de 1962, ordre pour faire l’eau bénite (relevé sur l’image de la page, accents compris)';
  var MISSEL_RITUEL = 'Missel romain de 1962, appendice : extraits du Rituel romain (relevé sur l’image de la page, accents compris)';
  var RITUEL = 'Rituale Romanum, édition de 1925 conforme à la typique (relevé sur l’image de la page ; graphie en i)';

  var ASPERGES = texte('Aspérges me, Dómine, hyssópo, et mundábor : lavábis me, et super nivem dealbábor.',
    'Vous m’aspergerez, Seigneur, avec l’hysope, et je serai purifié ; vous me laverez, et je deviendrai plus blanc que la neige.');

  return {
    id: 'benedictions',
    fr: 'Bénédictions',
    prieres: [
      {
        id: 'benediction-ad-omnia',
        la: 'Benedíctio ad ómnia',
        fr: 'Bénédiction de toute chose',
        origine: { la: MISSEL_RITUEL, fr: 'rédigé pour le site' },
        elements: [
          rubrique('Formule que tout prêtre peut employer pour toute chose dont le Rituel romain ne donne pas de bénédiction propre.')
        ].concat(OUVERTURE, [
          texte('Orémus.\nDeus, cuius verbo sanctificántur ómnia, bene + dictiónem tuam effúnde super creatúram istam (creatúras istas) : et præsta ; ut, quisquis ea (eis) secúndum legem et voluntátem tuam cum gratiárum actióne usus fúerit, per invocatiónem sanctíssimi nóminis tui, córporis sanitátem et ánimæ tutélam, te auctóre, percípiat. Per Christum Dóminum nostrum.',
            'Prions.\nÔ Dieu, dont la parole sanctifie toutes choses, répandez votre béné + diction sur cette créature (ces créatures) ; et accordez que quiconque en usera selon votre loi et votre volonté, avec action de grâces, obtienne de vous, par l’invocation de votre très saint nom, la santé du corps et la protection de l’âme. Par Jésus-Christ notre Seigneur.'),
          AMEN,
          rubrique('On asperge ensuite d’eau bénite ce qui a été béni.')
        ])
      },
      {
        id: 'benediction-de-l-eau',
        la: 'Benedíctio aquæ',
        fr: 'Bénédiction de l’eau',
        origine: { la: MISSEL_EAU, fr: 'rédigé pour le site ; antienne *Aspérges me* : celle du Missel (site)' },
        elements: [
          rubrique('Le prêtre bénit l’eau en surplis ou en aube, avec l’étole : le dimanche, à la sacristie, avant la messe, celui qui va la célébrer ou un autre prêtre désigné pour cela ; et en tout temps, quand il en est besoin. On a préparé du sel et de l’eau pure.')
        ].concat(ADIUTORIUM, [
          rubrique('Puis il commence aussitôt l’exorcisme du sel :'),
          texte('Exorcízo te, creatúra salis, per Deum + vivum, per Deum + verum, per Deum + sanctum : per Deum, qui te per Eliséum prophétam in aquam mitti iussit, ut sanarétur sterílitas aquæ : ut efficiáris sal exorcizátum in salútem credéntium : et sis ómnibus suméntibus te sánitas ánimæ et córporis : et effúgiat atque discédat a loco, in quo aspérsum fúeris, omnis phantásia et nequítia, vel versútia diabólicæ fraudis, omnísque spíritus immúndus, adiurátus per eum, qui ventúrus est iudicáre vivos et mórtuos, et sǽculum per ignem.',
            'Je t’exorcise, créature du sel, par le Dieu + vivant, par le Dieu + vrai, par le Dieu + saint, par le Dieu qui t’a fait jeter dans l’eau par le prophète Élisée pour en guérir la stérilité : afin que tu deviennes un sel exorcisé pour le salut des croyants ; que tu sois, pour tous ceux qui te prendront, la santé de l’âme et du corps ; et que du lieu où tu auras été répandu s’enfuient et s’éloignent toute illusion, toute malice et toute ruse de la fraude du démon, et tout esprit impur, conjuré par celui qui viendra juger les vivants et les morts, et le monde par le feu.'),
          AMEN,
          texte('Orémus.\nImménsam cleméntiam tuam, omnípotens ætérne Deus, humíliter implorámus : ut hanc creatúram salis, quam in usum géneris humáni tribuísti, bene + dícere tua pietáte dignéris ; ut sit ómnibus suméntibus salus mentis et córporis : et quidquid ex eo tactum vel respérsum fúerit, cáreat omni immundítia, omníque impugnatióne spiritális nequítiæ. Per Christum Dóminum nostrum.',
            'Prions.\nNous implorons humblement votre immense clémence, Dieu éternel et tout-puissant : daignez, dans votre bonté, bé + nir cette créature du sel, que vous avez donnée à l’usage du genre humain ; qu’elle soit, pour tous ceux qui en prendront, le salut de l’âme et du corps ; et que tout ce qu’elle aura touché ou sur quoi elle aura été répandue soit exempt de toute impureté et de toute attaque de l’esprit du mal. Par Jésus-Christ notre Seigneur.'),
          AMEN,
          rubrique('Exorcisme de l’eau, dit aussitôt :'),
          texte('Exorcízo te, creatúra aquæ, in nómine Dei + Patris omnipoténtis, et in nómine Iesu + Christi Fílii eius Dómini nostri, et in virtúte Spíritus + Sancti : ut fias aqua exorcizáta ad effugándam omnem potestátem inimíci, et ipsum inimícum eradicáre, et explantáre váleas cum ángelis suis apostáticis, per virtútem eiúsdem Dómini nostri Iesu Christi : qui ventúrus est iudicáre vivos et mórtuos, et sǽculum per ignem.',
            'Je t’exorcise, créature de l’eau, au nom de Dieu + le Père tout-puissant, au nom de Jésus-Christ + son Fils, notre Seigneur, et par la vertu de l’Esprit + Saint : afin que tu deviennes une eau exorcisée pour mettre en fuite toute la puissance de l’ennemi, et que tu puisses déraciner et rejeter l’ennemi lui-même avec ses anges apostats, par la vertu du même Jésus-Christ notre Seigneur, qui viendra juger les vivants et les morts, et le monde par le feu.'),
          AMEN,
          texte('Orémus.\nDeus, qui ad salútem humáni géneris, máxima quæque sacraménta in aquárum substántia condidísti : adésto propítius invocatiónibus nostris, et eleménto huic multímodis purificatiónibus præparáto, virtútem tuæ bene + dictiónis infúnde : ut creatúra tua, mystériis tuis sérviens, ad abigéndos dǽmones, morbósque pelléndos, divínæ grátiæ sumat efféctum ; ut, quidquid in dómibus, vel in locis fidélium hæc unda respérserit, cáreat omni immundítia, liberétur a noxa : non illic resídeat spíritus péstilens, non aura corrúmpens : discédant omnes insídiæ laténtis inimíci : et si quid est, quod aut incolumitáti habitántium ínvidet, aut quiéti, aspersióne huius aquæ effúgiat ; ut salúbritas per invocatiónem sancti tui nóminis expetíta ab ómnibus sit impugnatiónibus defénsa. Per Christum Dóminum nostrum.',
            'Prions.\nÔ Dieu, qui, pour le salut du genre humain, avez attaché à la substance de l’eau les plus grands de vos sacrements, soyez favorable à nos invocations, et répandez la vertu de votre béné + diction sur cet élément préparé par tant de purifications : afin que votre créature, servant à vos mystères, reçoive l’effet de la grâce divine pour chasser les démons et éloigner les maladies ; que tout ce que cette eau aura aspergé, dans les maisons ou dans les lieux des fidèles, soit exempt de toute impureté et délivré de tout mal ; que là ne demeure aucun esprit de peste, aucun souffle de corruption ; que s’éloignent toutes les embûches de l’ennemi caché ; et que, s’il est quelque chose qui menace la sécurité ou le repos des habitants, l’aspersion de cette eau le mette en fuite ; afin que la santé demandée par l’invocation de votre saint nom soit défendue contre toute attaque. Par Jésus-Christ notre Seigneur.'),
          AMEN,
          rubrique('Il met le sel dans l’eau en forme de croix, en disant :'),
          texte('Commíxtio salis et aquæ páriter fiat, in nómine Patris, et Fílii, + et Spíritus Sancti.',
            'Que le sel et l’eau soient mêlés ensemble, au nom du Père, et du Fils, + et du Saint-Esprit.'),
          AMEN
        ], DOMINUS_VOBISCUM, [
          texte('Orémus.\nDeus, invíctæ virtútis auctor, et insuperábilis impérii rex, ac semper magníficus triumphátor : qui advérsæ dominatiónis vires réprimis : qui inimíci rugiéntis sævítiam súperas : qui hostíles nequítias poténter expúgnas : te, Dómine, treméntes et súpplices deprecámur, ac pétimus : ut hanc creatúram salis et aquæ dignánter aspícias, benígnus illústres, pietátis tuæ rore sanctífices ; ut, ubicúmque fúerit aspérsa, per invocatiónem sancti nóminis tui, omnis infestátio immúndi spíritus abigátur, terrórque venenósi serpéntis procul pellátur : et præséntia Sancti Spíritus nobis, misericórdiam tuam poscéntibus, ubíque adésse dignétur. Per Christum Dóminum nostrum.',
            'Prions.\nÔ Dieu, auteur d’une puissance invincible, roi d’un empire que nul ne peut vaincre, triomphateur toujours magnifique, qui réprimez les forces de la domination adverse, qui surmontez la fureur de l’ennemi rugissant, qui terrassez avec puissance les malices hostiles : tremblants et suppliants, Seigneur, nous vous prions et vous demandons de regarder avec bonté cette créature du sel et de l’eau, de l’éclairer de votre bienveillance, de la sanctifier par la rosée de votre miséricorde ; afin que, partout où elle aura été répandue, par l’invocation de votre saint nom, toute attaque de l’esprit impur soit repoussée, que la terreur du serpent venimeux soit chassée au loin, et que la présence du Saint-Esprit daigne être partout avec nous, qui implorons votre miséricorde. Par Jésus-Christ notre Seigneur.'),
          AMEN,
          rubrique('Le dimanche, l’aspersion suit, avant la messe principale.',
            { href: 'missel.html#ordinaire-aspersion', texte: 'voir l’aspersion dans le Missel' })
        ])
      },
      {
        id: 'benediction-des-cierges',
        la: 'Benedíctio candelárum',
        fr: 'Bénédiction des cierges',
        origine: { la: MISSEL_RITUEL, fr: 'rédigé pour le site' },
        elements: [
          rubrique(QUI_PEUT + ' Elle sert pour des cierges ou des bougies en dehors de la fête de la Purification (2 février), dont la bénédiction des cierges a son rite propre dans le Missel.')
        ].concat(OUVERTURE, [
          texte('Orémus.\nDómine Iesu Christe, Fili Dei vivi, béne + dic candélas istas supplicatiónibus nostris : infúnde eis, Dómine, per virtútem sanctæ Cru + cis, benedictiónem cæléstem, qui eas ad repelléndas ténebras humáno géneri tribuísti : talémque benedictiónem signáculo sanctæ Cru + cis accípiant, ut, quibuscúmque locis accénsæ sive pósitæ fúerint, discédant príncipes tenebrárum, et contremíscant, et fúgiant pávidi cum ómnibus minístris suis ab habitatiónibus illis : nec præsúmant ámplius inquietáre, aut molestáre serviéntes tibi omnipoténti Deo : Qui vivis et regnas in sǽcula sæculórum.',
            'Prions.\nSeigneur Jésus-Christ, Fils du Dieu vivant, bé + nissez ces cierges à notre prière ; répandez sur eux, Seigneur, par la vertu de la sainte croix +, la bénédiction céleste, vous qui les avez donnés au genre humain pour dissiper les ténèbres ; qu’ils reçoivent par le signe de la sainte croix + une telle bénédiction que, en quelque lieu qu’ils soient allumés ou placés, les princes des ténèbres s’éloignent de ces demeures, tremblent et s’enfuient, épouvantés, avec tous leurs suppôts, et n’osent plus inquiéter ni molester ceux qui vous servent, vous, Dieu tout-puissant, qui vivez et régnez dans les siècles des siècles.'),
          AMEN,
          rubrique('On les asperge ensuite d’eau bénite.')
        ])
      },
      {
        id: 'benediction-de-toute-nourriture',
        la: 'Benedíctio ad quodcúmque comestíbile',
        fr: 'Bénédiction de toute nourriture',
        origine: { la: MISSEL_RITUEL, fr: 'rédigé pour le site' },
        elements: [
          rubrique(QUI_PEUT + ' On dit le nom de l’aliment à la place de N.')
        ].concat(OUVERTURE, [
          texte('Orémus.\nBéne + dic, Dómine, creatúram istam N., ut sit remédium salutáre géneri humáno : et præsta per invocatiónem sancti nóminis tui ; ut, quicúmque ex ea súmpserint, córporis sanitátem, et ánimæ tutélam percípiant. Per Christum Dóminum nostrum.',
            'Prions.\nBé + nissez, Seigneur, cette créature N., afin qu’elle soit un remède salutaire pour le genre humain ; et accordez, par l’invocation de votre saint nom, que tous ceux qui en prendront reçoivent la santé du corps et la protection de l’âme. Par Jésus-Christ notre Seigneur.'),
          AMEN,
          rubrique('On l’asperge ensuite d’eau bénite.')
        ])
      },
      {
        id: 'benediction-des-maisons',
        la: 'Benedíctio domórum extra Tempus Paschále',
        fr: 'Bénédiction des maisons, hors du temps pascal',
        origine: { la: RITUEL, fr: 'rédigé pour le site ; antienne, verset du psaume et oraison : ceux du Missel (site)' },
        elements: [
          rubrique('Le curé, ou un autre prêtre, qui veut asperger d’eau bénite une maison, ou les maisons des fidèles, hors du temps pascal, dit en entrant :'),
          verset('Pax huic dómui.', 'Paix à cette maison.'),
          repons('Et ómnibus habitántibus in ea.', 'Et à tous ceux qui l’habitent.'),
          rubrique('Puis, en aspergeant les principales pièces de la maison, il dit l’antienne :'),
          ASPERGES,
          rubrique('Psaume 50.'),
          texte('Miserére mei, Deus, secúndum magnam misericórdiam tuam.',
            'Ayez pitié de moi, ô Dieu, selon votre grande miséricorde.'),
          GLORIA,
          rubrique('On répète l’antienne.'),
          ASPERGES,
          verset('Dómine, exáudi oratiónem meam.', 'Seigneur, exaucez ma prière.'),
          repons('Et clamor meus ad te véniat.', 'Et que mon cri parvienne jusqu’à vous.')
        ].concat(DOMINUS_VOBISCUM, [
          texte('Orémus.\nExáudi nos, Dómine sancte, Pater omnípotens, ætérne Deus : et míttere dignéris sanctum Ángelum tuum de cælis, qui custódiat, fóveat, prótegat, vísitet, atque deféndat omnes habitántes in hoc habitáculo. Per Christum Dóminum nostrum.',
            'Prions.\nExaucez-nous, Seigneur saint, Père tout-puissant, Dieu éternel, et daignez envoyer du ciel votre saint Ange, pour qu’il garde, soutienne, protège, visite et défende tous ceux qui demeurent en cette maison. Par Jésus-Christ notre Seigneur.'),
          AMEN
        ])
      },
      {
        id: 'benediction-d-un-lieu-ou-d-une-maison',
        la: 'Benedíctio loci vel domus',
        fr: 'Bénédiction d’un lieu ou d’une maison',
        origine: { la: RITUEL, fr: 'rédigé pour le site' },
        elements: [
          rubrique(QUI_PEUT)
        ].concat(OUVERTURE, [
          texte('Orémus.\nBéne + dic, Dómine, Deus omnípotens, locum istum (vel domum istam) : ut sit in eo (ea) sánitas, cástitas, victória, virtus, humílitas, bónitas, et mansuetúdo, plenitúdo legis, et gratiárum áctio Deo Patri, et Fílio, et Spirítui Sancto ; et hæc benedíctio máneat super hunc locum (vel super hanc domum) et super habitántes in eo (ea) nunc et in ómnia sǽcula sæculórum.',
            'Prions.\nBé + nissez, Seigneur, Dieu tout-puissant, ce lieu (ou cette maison), afin qu’y règnent la santé, la chasteté, la victoire, la force, l’humilité, la bonté et la douceur, la plénitude de la loi et l’action de grâces envers Dieu le Père, et le Fils, et le Saint-Esprit ; et que cette bénédiction demeure sur ce lieu (ou sur cette maison) et sur ceux qui l’habitent, maintenant et dans tous les siècles des siècles.'),
          AMEN,
          rubrique('On asperge ensuite d’eau bénite.')
        ])
      },
      {
        id: 'benediction-d-un-vehicule',
        la: 'Benedíctio vehículi seu currus',
        fr: 'Bénédiction d’un véhicule',
        origine: { la: RITUEL, fr: 'rédigé pour le site' },
        elements: [
          rubrique(QUI_PEUT)
        ].concat(OUVERTURE, [
          texte('Orémus.\nPropitiáre, Dómine Deus, supplicatiónibus nostris, et béne + dic currum istum déxtera tua sancta : adiúnge ad ipsum sanctos Ángelos tuos, ut omnes, qui in eo vehéntur, líberent et custódiant semper a perículis univérsis : et quemádmodum viro Æthíopi super currum suum sedénti et sacra elóquia legénti, per Levítam tuum Philíppum fidem et grátiam contulísti ; ita fámulis tuis viam salútis osténde, qui tua grátia adiúti bonísque opéribus iúgiter inténti, post omnes viæ et vitæ huius varietátes, ætérna gáudia cónsequi mereántur. Per Christum Dóminum nostrum.',
            'Prions.\nSoyez favorable, Seigneur Dieu, à nos supplications, et bé + nissez ce véhicule de votre sainte main droite ; adjoignez-lui vos saints anges, pour qu’ils délivrent et gardent toujours de tout péril tous ceux qui y prendront place ; et de même que, par votre diacre Philippe, vous avez donné la foi et la grâce à l’Éthiopien assis sur son char et lisant les saintes Écritures, ainsi montrez le chemin du salut à vos serviteurs, afin que, soutenus par votre grâce et toujours appliqués aux bonnes œuvres, ils méritent d’obtenir les joies éternelles, après toutes les vicissitudes de la route et de cette vie. Par Jésus-Christ notre Seigneur.'),
          AMEN,
          rubrique('On l’asperge ensuite d’eau bénite.')
        ])
      }
    ]
  };
})();
