/* =========================================================================
   usuelles.js — Prières usuelles
   -------------------------------------------------------------------------
   Définit PRIERES_USUELLES, une rubrique de la page des Prières.
   Le format des données est décrit dans js/prieres/prieres.js.
   ========================================================================= */

var PRIERES_USUELLES = (function () {
  'use strict';

  var GASPARRI = 'Catechismus catholicus de Gasparri (1930)';

  /* Les actes : le français récité en France a son texte propre, qui ne suit
     pas mot à mot le latin du catéchisme. */
  var ACTE = { type: 'rubrique', niveau: 'usage_courant',
    fr: 'Le français est l’acte récité en France ; il ne traduit pas mot à mot le latin, dont la traduction s’ouvre par le lien « Traduction du latin ».' };

  /* Écriture abrégée des éléments */
  function RUB(fr) { return { type: 'rubrique', niveau: 'rubrique', fr: fr }; }
  function VERSET(la, fr) { return { type: 'texte', signe: 'versicule', la: la, fr: fr }; }
  function REPONS(la, fr) { return { type: 'texte', signe: 'repons', la: la, fr: fr }; }
  var AMEN = REPONS('Amen.', 'Ainsi soit-il.');
  /* Sous-intertitre : titre dans une partie repliable, sans en ouvrir une
     autre (Avant le repas, Après le repas ; demande de l'utilisateur, 25/12) */
  function SOUS(fr) { return { type: 'intertitre', sous: true, fr: fr }; }

  /* Clé d'un élément de base que remplace une variante selon le temps
     (bénédiction de la table ; demande de l'utilisateur, 25/12) */
  function CLE(cle, el) { el.cle = cle; return el; }

  /* ---------------------------------------------------------------------
     Bénédiction de la table selon le temps (demande de l'utilisateur,
     25/12) : la forme entière se lit toujours ; au temps présent, d'après la
     date de l'appareil et le repas (js/prieres.js, tempsDeLaTable), les
     éléments nommés dans remplace cèdent la place aux éléments de par.
     Une clé d'intertitre (midi, soir) remplace tout le contenu de la partie.
     Sources : Weller ; Samedi saint et Omnes de Saba d'après le document de
     Nursie, conforme à la Semaine sainte de 1955 (Q04 à Q06). Les éléments
     de base gardent leurs numéros (partitions).
     --------------------------------------------------------------------- */
  var GLORIA = { type: 'renvoi', cible: 'gloria-patri', la: 'Glória Patri.', fr: 'Gloire au Père.' };
  var PATER = { type: 'renvoi', cible: 'pater-noster', la: 'Pater noster.', fr: 'Notre Père.' };

  /* Temps où seuls changent les versets (et le psaume du Rituel), aux deux repas */
  function versets(temps, quand, avant, apres, psaume) {
    var liste = [];
    /* Repères des versets (data-element="<repas>-<repère>", où se place la
       partition de js/gregorien/prieres.js) : « <temps>-verset-avant »… */
    function reperer(els, quand2) {
      els[0].repere = temps[0] + '-verset-' + quand2;
      els[1].repere = temps[0] + '-repons-' + quand2;
      return els.concat([{ type: 'renvoi', cible: 'gloria-patri', la: 'Glória Patri.', fr: 'Gloire au Père.',
        repere: temps[0] + '-gloria-' + quand2 }]);
    }
    avant = reperer(avant, 'avant');
    apres = reperer(apres, 'apres');
    ['midi', 'soir'].forEach(function (repas) {
      liste.push({ temps: temps, repas: repas, remplace: ['conduit-' + repas, 'verset-avant-' + repas, 'gloria-avant-' + repas],
        par: [RUB(quand + ' : celui qui conduit commence, et tous continuent :')].concat(avant) });
      liste.push({ temps: temps, repas: repas, remplace: ['verset-apres-' + repas, 'repons-apres-' + repas, 'gloria-apres-' + repas],
        par: apres });
      liste.push({ temps: temps, repas: repas, remplace: ['psaume-' + repas],
        par: [RUB('Le Rituel ajoute ici ' + psaume + ', le *Kýrie*, le *Pater noster* et des versets ; cette forme courte les omet.')] });
    });
    return liste;
  }

  /* Jeudi, Vendredi et Samedi saints : forme propre, la même aux deux repas */
  function triduum(temps, jour, verset, oraison, apresOraison) {
    var par = [
      SOUS('Avant le repas'),
      RUB(jour + ' : on dit aussitôt, sans *Benedícite* et sans chant :'),
      verset,
      RUB('Puis le *Pater noster*, tout entier en secret.'),
      PATER,
      RUB('Le prêtre bénit alors la table d’un signe de croix, sans rien dire.'),
      SOUS('Après le repas'),
      RUB('On redit le verset :'),
      verset,
      RUB('Puis le psaume 50, *Miserére mei, Deus*, sans *Glória Patri*. Le *Pater noster* se dit tout entier en secret.'),
      PATER,
      RUB('Le prêtre dit ensuite l’oraison, sans *Orémus* :'),
      oraison
    ].concat(apresOraison);
    return [{ temps: temps, repas: 'midi', remplace: ['midi'], par: par },
            { temps: temps, repas: 'soir', remplace: ['soir'], par: par }];
  }

  var RESPICE = { type: 'texte',
    la: 'Réspice, quǽsumus, Dómine, super hanc famíliam tuam, pro qua Dóminus noster Iesus Christus non dubitávit mánibus tradi nocéntium, et crucis subíre torméntum.',
    fr: 'Regardez, Seigneur, nous vous en prions, cette famille qui est la vôtre, pour laquelle notre Seigneur Jésus-Christ n’a pas hésité à être livré aux mains des méchants et à subir le supplice de la croix.' };
  var APRES_RESPICE = [
    RUB('Sans conclusion ; on ne dit ni *Fidélium ánimæ* ni *Deus det nobis suam pacem* : seulement le *Pater noster*, tout entier en secret.'),
    PATER
  ];

  var VARIANTES_TABLE = [].concat(
    versets(['noel'], 'Temps de Noël, jusqu’au repas de midi du 5 janvier',
      [VERSET('Verbum caro factum est, allelúia.', 'Le Verbe s’est fait chair, alléluia.'),
       REPONS('Et habitávit in nobis, allelúia.', 'Et il a habité parmi nous, alléluia.')],
      [VERSET('Notum fecit Dóminus, allelúia.', 'Le Seigneur a fait connaître, alléluia.'),
       REPONS('Salutáre suum, allelúia.', 'Son salut, alléluia.')],
      'le psaume 97, *Cantáte Dómino*, ou le psaume 116'),
    versets(['epiphanie'], 'Épiphanie, du repas du soir du 5 janvier au 13 janvier',
      [VERSET('Reges Tharsis et ínsulæ múnera ófferent, allelúia.', 'Les rois de Tharsis et des îles offriront des présents, alléluia.'),
       REPONS('Reges Árabum et Saba dona addúcent, allelúia.', 'Les rois d’Arabie et de Saba apporteront des dons, alléluia.')],
      [VERSET('Omnes de Saba vénient, allelúia.', 'Tous viendront de Saba, alléluia.'),
       REPONS('Aurum et thus deferéntes, allelúia.', 'Apportant l’or et l’encens, alléluia.')],
      'le psaume 71, *Deus, iudícium tuum*, ou le psaume 116'),
    triduum(['jeudi-saint'], 'Jeudi saint',
      VERSET('Christus factus est pro nobis obœ́diens usque ad mortem.', 'Le Christ s’est fait pour nous obéissant jusqu’à la mort.'),
      RESPICE, APRES_RESPICE),
    triduum(['vendredi-saint'], 'Vendredi saint',
      VERSET('Christus factus est pro nobis obœ́diens usque ad mortem, mortem autem crucis.', 'Le Christ s’est fait pour nous obéissant jusqu’à la mort, et à la mort de la croix.'),
      RESPICE, APRES_RESPICE),
    triduum(['samedi-saint'], 'Samedi saint',
      VERSET('Príncipes sacerdótum et pharisǽi muniérunt sepúlcrum, signántes lápidem, cum custódibus.', 'Les princes des prêtres et les pharisiens firent garder le sépulcre, en scellant la pierre et en y mettant des gardes.'),
      { type: 'texte',
        la: 'Concéde, quǽsumus, omnípotens Deus : ut, qui Fílii tui resurrectiónem devóta exspectatióne prævenímus ; eiúsdem resurrectiónis glóriam consequámur.',
        fr: 'Accordez-nous, Dieu tout-puissant, nous vous en prions, qu’ayant devancé dans une pieuse attente la résurrection de votre Fils, nous obtenions la gloire de cette même résurrection.' },
      [RUB('La conclusion, *Per Christum Dóminum nostrum*, se dit en secret.')]),
    versets(['paques'], 'Octave de Pâques, jusqu’au repas de midi du samedi suivant',
      [VERSET('Hæc dies, quam fecit Dóminus, allelúia.', 'Voici le jour que le Seigneur a fait, alléluia.'),
       REPONS('Exsultémus, et lætémur in ea, allelúia.', 'Exultons et réjouissons-nous en ce jour, alléluia.')],
      [VERSET('Hæc dies, quam fecit Dóminus, allelúia.', 'Voici le jour que le Seigneur a fait, alléluia.'),
       REPONS('Exsultémus, et lætémur in ea, allelúia.', 'Exultons et réjouissons-nous en ce jour, alléluia.')],
      'le psaume 117, *Confitémini Dómino*, ou le psaume 116'),
    [{ temps: ['temps-pascal'], repas: 'midi', remplace: ['psaume-midi'],
       par: [RUB('Au temps pascal, jusqu’à l’Ascension, le Rituel ajoute ici le psaume 117, *Confitémini Dómino*, au lieu du psaume 50, ou le psaume 116, puis le *Kýrie*, le *Pater noster* et des versets ; cette forme courte les omet.')] }],
    versets(['ascension'], 'De l’Ascension à la vigile de la Pentecôte, exclue',
      [VERSET('Ascéndit Deus in iubilatióne, allelúia.', 'Dieu est monté dans l’allégresse, alléluia.'),
       REPONS('Et Dóminus in voce tubæ, allelúia.', 'Et le Seigneur au son de la trompette, alléluia.')],
      [VERSET('Ascéndens Christus in altum, allelúia.', 'Le Christ, montant dans les hauteurs, alléluia.'),
       REPONS('Captívam duxit captivitátem, allelúia.', 'A emmené la captivité captive, alléluia.')],
      'le psaume 46, *Omnes gentes, pláudite*, ou le psaume 116'),
    versets(['pentecote'], 'De la vigile de la Pentecôte au repas de midi du samedi suivant',
      [VERSET('Spíritus Dómini replévit orbem terrárum, allelúia.', 'L’Esprit du Seigneur a rempli l’univers, alléluia.'),
       REPONS('Et hoc quod cóntinet ómnia, sciéntiam habet vocis, allelúia.', 'Et lui qui contient toutes choses connaît toute parole, alléluia.')],
      [VERSET('Repléti sunt omnes Spíritu Sancto, allelúia.', 'Tous furent remplis de l’Esprit Saint, alléluia.'),
       REPONS('Et cœpérunt loqui, allelúia.', 'Et ils commencèrent à parler, alléluia.')],
      'le psaume 47, *Magnus Dóminus*, ou le psaume 116')
  );

  return {
    id: 'usuelles',
    fr: 'Prières usuelles',
    prieres: [
      {
        id: 'signe-de-croix',
        la: 'Signum crucis',
        fr: 'Signe de croix',
        origine: {
          la: GASPARRI,
          fr: 'version traditionnelle, celle de l’Ordinaire de la messe (Missel du site)'
        },
        elements: [
          { type: 'rubrique', niveau: 'usage_courant',
            fr: 'De la main droite, on touche le front, la poitrine, l’épaule gauche, puis l’épaule droite.' },
          { type: 'texte',
            la: 'In nómine Patris, et Fílii, et Spíritus Sancti. Amen.',
            fr: 'Au nom du Père et du Fils, et du Saint-Esprit. Ainsi soit-il.' }
        ]
      },
      {
        id: 'pater-noster',
        la: 'Pater noster',
        fr: 'Notre Père',
        origine: {
          la: GASPARRI + ' ; accents d’après le bréviaire',
          fr: 'version traditionnelle, celle de l’Ordinaire de la messe (Missel du site)'
        },
        elements: [
          { type: 'texte',
            la: 'Pater noster, qui es in cælis, sanctificétur nomen tuum, advéniat regnum tuum, fiat volúntas tua, sicut in cælo et in terra.',
            fr: 'Notre Père, qui êtes aux cieux, que votre Nom soit sanctifié, que votre règne arrive, que votre volonté soit faite, sur la terre comme au ciel.' },
          { type: 'texte',
            la: 'Panem nostrum quotidiánum da nobis hódie ; et dimítte nobis débita nostra, sicut et nos dimíttimus debitóribus nostris ; et ne nos indúcas in tentatiónem, sed líbera nos a malo. Amen.',
            fr: 'Donnez-nous aujourd’hui notre pain de chaque jour ; pardonnez-nous nos offenses, comme nous pardonnons à ceux qui nous ont offensés ; et ne nous laissez pas succomber à la tentation, mais délivrez-nous du mal. Ainsi soit-il.' },
          /* Affichage « Partition » seul (gregorien: true) : le Pater de la
             messe chantée, ton solennel du Missel de 1962, à partir de Pater
             noster (demande de l'utilisateur, 22/12) ; textes et
             français de l'Ordinaire du Missel (demande de l'utilisateur,
             22/12/2026) */
          { type: 'intertitre', fr: 'À la messe chantée, ton solennel', gregorien: true },
          { type: 'texte', gregorien: true,
            la: 'Pater noster, qui es in cælis : Sanctificétur nomen tuum : Advéniat regnum tuum : Fiat volúntas tua, sicut in cælo, et in terra. Panem nostrum quotidiánum da nobis hódie : Et dimítte nobis débita nostra, sicut et nos dimíttimus debitóribus nostris. Et ne nos indúcas in tentatiónem.',
            fr: 'Notre Père, qui êtes aux cieux, que votre Nom soit sanctifié, que votre règne arrive, que votre volonté soit faite, sur la terre comme au ciel. Donnez-nous aujourd’hui notre pain de chaque jour, pardonnez-nous nos offenses, comme nous pardonnons à ceux qui nous ont offensés, et ne nous laissez pas succomber à la tentation.' },
          { type: 'texte', signe: 'repons', gregorien: true,
            la: 'Sed líbera nos a malo.',
            fr: 'Mais délivrez-nous du mal.' }
        ]
      },
      {
        id: 'ave-maria',
        la: 'Ave María',
        fr: 'Je vous salue, Marie',
        origine: {
          la: GASPARRI,
          fr: 'version traditionnelle, Paroissien romain (1901)'
        },
        elements: [
          { type: 'texte',
            la: 'Ave María, grátia plena, Dóminus tecum ; benedícta tu in muliéribus, et benedíctus fructus ventris tui, Iesus.',
            fr: 'Je vous salue, Marie, pleine de grâce ; le Seigneur est avec vous ; vous êtes bénie entre toutes les femmes, et Jésus, le fruit de vos entrailles, est béni.' },
          { type: 'texte',
            la: 'Sancta María, Mater Dei, ora pro nobis peccatóribus, nunc et in hora mortis nostræ. Amen.',
            fr: 'Sainte Marie, Mère de Dieu, priez pour nous, pauvres pécheurs, maintenant et à l’heure de notre mort. Ainsi soit-il.' }
        ]
      },
      {
        id: 'gloria-patri',
        la: 'Glória Patri',
        fr: 'Gloire au Père',
        origine: {
          la: GASPARRI + ' ; accents d’après le bréviaire',
          fr: 'version traditionnelle, celle de l’Ordinaire de la messe (Missel du site)'
        },
        elements: [
          { type: 'texte', signe: 'versicule',
            la: 'Glória Patri, et Fílio, et Spirítui Sancto.',
            fr: 'Gloire au Père et au Fils, et au Saint-Esprit.' },
          { type: 'texte', signe: 'repons',
            la: 'Sicut erat in princípio, et nunc, et semper : et in sǽcula sæculórum. Amen.',
            fr: 'Comme il était au commencement, maintenant et toujours, et dans les siècles des siècles. Ainsi soit-il.' }
        ]
      },
      {
        id: 'symbole-des-apotres',
        la: 'Sýmbolum Apostolórum',
        fr: 'Symbole des Apôtres',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents d’après le bréviaire',
          fr: 'version traditionnelle, Paroissien romain (1901)'
        },
        elements: [
          { type: 'texte',
            la: 'Credo in Deum, Patrem omnipoténtem, Creatórem cæli et terræ.',
            fr: 'Je crois en Dieu, le Père tout-puissant, Créateur du ciel et de la terre ;' },
          { type: 'texte',
            la: 'Et in Iesum Christum, Fílium eius únicum, Dóminum nostrum : qui concéptus est de Spíritu Sancto, natus ex María Vírgine, passus sub Póntio Piláto, crucifíxus, mórtuus et sepúltus ; descéndit ad ínferos ; tértia die resurréxit a mórtuis ; ascéndit ad cælos ; sedet ad déxteram Dei Patris omnipoténtis ; inde ventúrus est iudicáre vivos et mórtuos.',
            fr: 'Et en Jésus-Christ, son Fils unique, notre Seigneur, qui a été conçu du Saint-Esprit, est né de la Vierge Marie, a souffert sous Ponce Pilate, a été crucifié, est mort et a été enseveli, est descendu aux enfers, le troisième jour est ressuscité d’entre les morts, est monté aux cieux, est assis à la droite de Dieu le Père tout-puissant, d’où il viendra juger les vivants et les morts.' },
          { type: 'texte',
            la: 'Credo in Spíritum Sanctum, sanctam Ecclésiam cathólicam, Sanctórum communiónem, remissiónem peccatórum, carnis resurrectiónem, vitam ætérnam. Amen.',
            fr: 'Je crois au Saint-Esprit, la sainte Église catholique, la communion des saints, la rémission des péchés, la résurrection de la chair, la vie éternelle. Ainsi soit-il.' }
        ]
      },
      {
        id: 'acte-de-foi',
        la: 'Actus fídei',
        fr: 'Acte de foi',
        origine: {
          la: GASPARRI + ' ; accents posés pour le site',
          fr: 'version traditionnelle, Paroissiens romains (1893 et 1913)'
        },
        elements: [
          ACTE,
          { type: 'texte',
            la: 'Deus meus, fírmiter credo te esse unum Deum in tribus distínctis Persónis, Patre, Fílio et Spíritu Sancto ; et Fílium propter nostram salútem incarnátum, passum et mórtuum esse, resurrexísse a mórtuis, et unicuíque pro méritis retribúere aut prǽmium in Paradíso aut pœnam in Inférno. Hæc ceteráque ómnia quæ credit et docet cathólica Ecclésia, credo quia tu ea revelásti, qui nec ipse falli nec nos fállere potes.',
            fr: 'Mon Dieu, je crois fermement tout ce que vous avez révélé et que la sainte Église nous propose à croire, parce que vous êtes la suprême et infaillible vérité. Dans cette foi, je veux vivre et mourir.',
            traduction: 'Mon Dieu, je crois fermement que vous êtes un seul Dieu en trois Personnes distinctes, le Père, le Fils et le Saint-Esprit ; que le Fils, pour notre salut, s’est incarné, a souffert et est mort, qu’il est ressuscité des morts, et qu’il rend à chacun selon ses mérites soit la récompense dans le paradis, soit la peine dans l’enfer. Ces vérités et toutes les autres que croit et enseigne l’Église catholique, je les crois parce que vous les avez révélées, vous qui ne pouvez ni vous tromper ni nous tromper.' }
        ]
      },
      {
        id: 'acte-d-esperance',
        la: 'Actus spei',
        fr: 'Acte d’espérance',
        origine: {
          la: GASPARRI + ' ; accents posés pour le site',
          fr: 'version traditionnelle, Paroissiens romains (1893 et 1913)'
        },
        elements: [
          ACTE,
          { type: 'texte',
            la: 'Deus meus, cum sis omnípotens, infiníte miséricors et fidélis, spero te mihi datúrum, ob mérita Iesu Christi, vitam ætérnam et grátias necessárias ad eam consequéndam, quam tu promisísti iis qui bona ópera fácient, quemádmodum, te adiuvánte, fácere constítuo.',
            fr: 'Mon Dieu, j’espère avec une ferme confiance que vous me donnerez, par les mérites de Jésus-Christ, la vie éternelle et tout ce qui peut m’aider à l’obtenir, parce que vous êtes infiniment bon envers nous, tout-puissant et fidèle dans vos promesses. Dans cette espérance, je veux vivre et mourir.',
            traduction: 'Mon Dieu, parce que vous êtes tout-puissant, infiniment miséricordieux et fidèle, j’espère que vous me donnerez, par les mérites de Jésus-Christ, la vie éternelle et les grâces nécessaires pour l’obtenir : vous l’avez promise à ceux qui feront de bonnes œuvres, et c’est ce que je suis résolu à faire, avec votre aide.' }
        ]
      },
      {
        id: 'acte-de-charite',
        la: 'Actus caritátis',
        fr: 'Acte de charité',
        origine: {
          la: GASPARRI + ' ; accents posés pour le site',
          fr: 'version traditionnelle, Paroissiens romains (1893 et 1913)'
        },
        elements: [
          ACTE,
          { type: 'texte',
            la: 'Deus meus, ex toto corde amo te super ómnia, quia es infiníte bonus et infiníte amábilis ; et ob amórem tui próximum meum díligo sicut meípsum, eíque, si quid in me offéndit, ignósco.',
            fr: 'Mon Dieu, je vous aime par-dessus toutes choses, de tout mon cœur, de toute mon âme et de toutes mes forces, parce que vous êtes infiniment bon en vous-même et infiniment aimable ; j’aime aussi mon prochain comme moi-même, pour l’amour de vous. Dans cette charité, je veux vivre et mourir.',
            traduction: 'Mon Dieu, je vous aime de tout mon cœur et par-dessus toutes choses, parce que vous êtes infiniment bon et infiniment aimable ; et pour l’amour de vous, j’aime mon prochain comme moi-même, et s’il m’a offensé en quelque chose, je lui pardonne.' }
        ]
      },
      {
        id: 'acte-de-contrition',
        la: 'Actus contritiónis',
        fr: 'Acte de contrition',
        origine: {
          la: GASPARRI + ' ; accents posés pour le site',
          fr: 'version traditionnelle, Catéchisme de Québec (1888) et manuel de prières (1897)'
        },
        elements: [
          ACTE,
          { type: 'texte',
            la: 'Deus meus, ex toto corde pǽnitet me ómnium meórum peccatórum, eáque detéstor, quia peccándo, non solum pœnas a te iuste statútas proméritus sum, sed præsértim quia offéndi te, summum bonum, ac dignum qui super ómnia diligáris. Ídeo fírmiter propóno, adiuvánte grátia tua, de cétero me non peccatúrum peccandíque occasiónes próximas fugitúrum.',
            fr: 'Mon Dieu, j’ai un extrême regret de vous avoir offensé, parce que vous êtes infiniment bon et infiniment aimable, et que le péché vous déplaît ; pardonnez-moi par les mérites de Jésus-Christ, mon Sauveur ; je me propose, moyennant votre sainte grâce, de ne plus vous offenser et de faire pénitence.',
            traduction: 'Mon Dieu, je me repens de tout mon cœur de tous mes péchés, et je les déteste, non seulement parce qu’en péchant j’ai mérité les peines que vous avez justement établies, mais surtout parce que je vous ai offensé, vous, le souverain bien, digne d’être aimé par-dessus toutes choses. C’est pourquoi je prends la ferme résolution, avec le secours de votre grâce, de ne plus pécher à l’avenir et de fuir les occasions prochaines de péché.' }
        ]
      },
      {
        /* Confíteor du pénitent, ouvert depuis la manière de se confesser
           (demande de l'utilisateur, 22/12) : texte et français du Confíteor
           des ministres dans l'Ordinaire du Missel du site (« et tibi,
           pater ») ; une correction se fait des deux côtés */
        id: 'confiteor',
        la: 'Confíteor',
        fr: 'Je confesse à Dieu',
        origine: {
          la: 'Missel romain de 1962, Ordinaire (Confíteor des ministres) ; même texte que le Missel du site',
          fr: 'Missel du site (Ordinaire, Confíteor du servant)'
        },
        elements: [
          { type: 'texte',
            la: 'Confíteor Deo omnipoténti, beátæ Maríæ semper Vírgini, beáto Michaéli Archángelo, beáto Ioánni Baptístæ, sanctis Apóstolis Petro et Paulo, ómnibus Sanctis, et tibi, pater : quia peccávi nimis cogitatióne, verbo et ópere :\nmea culpa, mea culpa, mea máxima culpa.\nÍdeo precor beátam Maríam semper Vírginem, beátum Michaélem Archángelum, beátum Ioánnem Baptístam, sanctos Apóstolos Petrum et Paulum, omnes Sanctos, et te, pater, oráre pro me ad Dóminum Deum nostrum.',
            fr: 'Je confesse à Dieu tout-puissant, à la bienheureuse Marie toujours Vierge, à saint Michel archange, à saint Jean-Baptiste, aux saints apôtres Pierre et Paul, à tous les saints, et à vous, mon Père, que j’ai beaucoup péché, par pensées, par paroles et par actions :\nC’est ma faute, c’est ma faute, c’est ma très grande faute.\nC’est pourquoi je supplie la bienheureuse Marie toujours Vierge, saint Michel archange, saint Jean-Baptiste, les saints apôtres Pierre et Paul, tous les saints et vous, mon Père, de prier pour moi le Seigneur notre Dieu.' }
        ]
      },
      {
        id: 'angele-dei',
        la: 'Ángele Dei',
        fr: 'Prière à l’Ange gardien',
        origine: {
          la: GASPARRI + ' ; accents posés pour le site',
          fr: 'version traditionnelle, Beringer, Les Indulgences (1905) ; « dirigez-moi » d’après le Catéchisme de Québec (1888)'
        },
        elements: [
          { type: 'texte',
            la: 'Ángele Dei, qui custos es mei, me, tibi commíssum pietáte supérna, illúmina, custódi, rege et gubérna. Amen.',
            fr: 'Ange de Dieu, qui êtes mon gardien par un bienfait de la divine charité, éclairez-moi, protégez-moi, dirigez-moi et gouvernez-moi. Ainsi soit-il.' }
        ]
      },
      {
        id: 'sub-tuum',
        la: 'Sub tuum',
        fr: 'Sub tuum',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents d’après le bréviaire',
          fr: 'version traditionnelle, Beringer, Les Indulgences (1905)'
        },
        elements: [
          { type: 'texte',
            la: 'Sub tuum præsídium confúgimus, sancta Dei Génitrix ; nostras deprecatiónes ne despícias in necessitátibus nostris, sed a perículis cunctis líbera nos semper, Virgo gloriósa et benedícta.',
            fr: 'Nous nous réfugions sous votre protection, sainte Mère de Dieu ; ne méprisez pas les prières que nous vous adressons dans nos besoins, mais délivrez-nous toujours de tous les périls, Vierge comblée de gloire et de bénédiction.' }
        ]
      },
      {
        id: 'memorare',
        la: 'Memoráre',
        fr: 'Souvenez-vous',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents posés pour le site',
          fr: 'version traditionnelle, Beringer, Les Indulgences (1905) ; « très miséricordieuse » d’après un manuel de prières de 1897'
        },
        elements: [
          { type: 'texte',
            la: 'Memoráre, o piíssima Virgo María, non esse audítum a sǽculo, quemquam ad tua curréntem præsídia, tua implorántem auxília, tua peténtem suffrágia, esse derelíctum.',
            fr: 'Souvenez-vous, ô très miséricordieuse Vierge Marie, qu’on n’a jamais entendu dire qu’aucun de ceux qui ont eu recours à votre protection, imploré votre assistance et réclamé vos suffrages, ait été abandonné.' },
          { type: 'texte',
            la: 'Ego tali animátus confidéntia ad te, Virgo Vírginum, Mater, curro ; ad te vénio ; coram te gemens peccátor assísto. Noli, Mater Verbi, verba mea despícere, sed audi propítia et exáudi. Amen.',
            fr: 'Animé d’une pareille confiance, ô Vierge des vierges, ô ma Mère, je cours vers vous, je viens à vous, et, gémissant sous le poids de mes fautes, je me prosterne à vos pieds. Veuillez, ô Mère du Verbe, ne point mépriser mes prières, mais écoutez-les favorablement et daignez les exaucer. Ainsi soit-il.' }
        ]
      },
      {
        id: 'salve-regina',
        la: 'Salve Regína',
        fr: 'Salve Regina',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents d’après le bréviaire',
          fr: 'version traditionnelle, Beringer, Les Indulgences (1905)'
        },
        elements: [
          { type: 'texte',
            la: 'Salve, Regína, mater misericórdiæ, vita, dulcédo et spes nostra, salve.',
            fr: 'Salut, ô notre Reine, Mère de miséricorde, notre vie, notre douceur et notre espérance, salut.' },
          { type: 'texte',
            la: 'Ad te clamámus, éxsules fílii Hevæ ; ad te suspirámus, geméntes et flentes in hac lacrimárum valle.',
            fr: 'Nous élevons nos cris vers vous, pauvres exilés, malheureux enfants d’Ève ; nous soupirons vers vous, gémissants et pleurants dans cette vallée de larmes.' },
          { type: 'texte',
            la: 'Éia ergo, advocáta nostra, illos tuos misericórdes óculos ad nos convérte. Et Iesum, benedíctum fructum ventris tui, nobis post hoc exsílium osténde.',
            fr: 'Allons donc, ô notre avocate, tournez vers nous vos yeux compatissants, et, après cet exil, montrez-nous Jésus, le fruit béni de votre sein,' },
          { type: 'texte',
            la: 'O clemens, o pia, o dulcis Virgo María.',
            fr: 'Ô clémente, ô miséricordieuse, ô douce Vierge Marie.' }
        ]
      },
      {
        /* Lot 2 de la liste de l'utilisateur (23/12) */
        id: 'crux-sacra',
        la: 'Crux sacra',
        fr: 'Prière de la médaille de saint Benoît',
        origine: {
          la: 'Beringer, Les Indulgences (1905), médaille de saint Benoît ; accents posés pour le site',
          fr: 'version traditionnelle, Beringer, Les Indulgences (1905)'
        },
        elements: [
          { type: 'rubrique', niveau: 'usage_courant',
            fr: 'Ces paroles sont gravées au revers de la médaille de saint Benoît, par leurs seules lettres initiales : aux angles de la croix, sur la croix, puis autour d’elle.' },
          { type: 'texte',
            la: 'Crux Sancti Patris Benedícti.',
            fr: 'Croix du saint Père Benoît.' },
          { type: 'texte',
            la: 'Crux sacra sit mihi lux,\nNon draco sit mihi dux.',
            fr: 'Que la sainte Croix soit ma lumière ;\nQue le dragon ne soit pas mon guide.' },
          { type: 'texte',
            la: 'Vade retro, Sátana,\nNunquam suáde mihi vana :\nSunt mala quæ libas,\nIpse venéna bibas.',
            fr: 'Retire-toi, Satan ;\nNe me conseille jamais des choses vaines ;\nCe que tu donnes à boire est mauvais ;\nBois toi-même le poison.' }
        ]
      },
      {
        id: 'de-profundis',
        la: 'De profúndis',
        fr: 'Prière pour les défunts',
        origine: {
          la: 'psaume 129 de la Vulgate, bréviaire ; versets et oraison Fidélium : Enchiridion indulgentiarum (1952), accents d’après le Rituel romain (Weller)',
          fr: 'psaume : version traditionnelle, Paroissiens romains (1866, 1872 et 1890) ; oraison : celle des litanies des Saints (site) ; versets rédigés pour le site'
        },
        elements: [
          { type: 'rubrique', niveau: 'rubrique',
            fr: 'Psaume 129, puis les versets et l’oraison pour les défunts. Le verset *Réquiem ætérnam* remplace le *Glória Patri*.' },
          { type: 'texte',
            la: 'De profúndis clamávi ad te, Dómine : * Dómine, exáudi vocem meam.',
            fr: 'Du fond de l’abîme j’ai crié vers vous, Seigneur : * Seigneur, écoutez ma voix.' },
          { type: 'texte',
            la: 'Fiant aures tuæ intendéntes, * in vocem deprecatiónis meæ.',
            fr: 'Que vos oreilles soient attentives * à la voix de ma prière.' },
          { type: 'texte',
            la: 'Si iniquitátes observáveris, Dómine : * Dómine, quis sustinébit ?',
            fr: 'Si vous exigez, Seigneur, un compte sévère de nos iniquités, * qui pourra subsister devant vous, ô mon Dieu ?' },
          { type: 'texte',
            la: 'Quia apud te propitiátio est : * et propter legem tuam sustínui te, Dómine.',
            fr: 'Mais vous aimez à pardonner ; * aussi, appuyé sur votre loi, j’attends, Seigneur, votre secours.' },
          { type: 'texte',
            la: 'Sustínuit ánima mea in verbo eius : * sperávit ánima mea in Dómino.',
            fr: 'Mon âme l’attend, fondée sur vos promesses ; * mon âme se confie dans le Seigneur.' },
          { type: 'texte',
            la: 'A custódia matutína usque ad noctem, * speret Israël in Dómino.',
            fr: 'Depuis le matin jusqu’au soir, * qu’Israël espère dans le Seigneur.' },
          { type: 'texte',
            la: 'Quia apud Dóminum misericórdia, * et copiósa apud eum redémptio.',
            fr: 'Car le Seigneur est plein de miséricorde, * et l’on trouve en lui une abondante rédemption.' },
          { type: 'texte',
            la: 'Et ipse rédimet Israël * ex ómnibus iniquitátibus eius.',
            fr: 'C’est lui qui rachètera Israël * de toutes ses iniquités.' },
          { type: 'texte', signe: 'versicule',
            la: 'Réquiem ætérnam dona eis, Dómine.',
            fr: 'Donnez-leur, Seigneur, le repos éternel.' },
          { type: 'texte', signe: 'repons',
            la: 'Et lux perpétua lúceat eis.',
            fr: 'Et que la lumière éternelle les éclaire.' },
          VERSET('A porta ínferi.', 'Des portes de l’enfer.'),
          REPONS('Érue, Dómine, ánimas eórum.', 'Délivrez, Seigneur, leurs âmes.'),
          { type: 'texte', signe: 'versicule',
            la: 'Requiéscant in pace.',
            fr: 'Qu’ils reposent en paix.' },
          { type: 'texte', signe: 'repons', la: 'Amen.', fr: 'Ainsi soit-il.' },
          VERSET('Dómine, exáudi oratiónem meam.', 'Seigneur, exaucez ma prière.'),
          REPONS('Et clamor meus ad te véniat.', 'Et que mon cri parvienne jusqu’à vous.'),
          { type: 'texte',
            la: 'Orémus.\nFidélium, Deus, ómnium Cónditor et Redémptor, animábus famulórum famularúmque tuárum remissiónem cunctórum tríbue peccatórum : ut indulgéntiam, quam semper optavérunt, piis supplicatiónibus consequántur. Qui vivis et regnas in sǽcula sæculórum.',
            fr: 'Prions.\nÔ Dieu, Créateur et Rédempteur de tous les fidèles, accordez aux âmes de vos serviteurs et de vos servantes la rémission de tous leurs péchés ; afin qu’elles obtiennent, par nos pieuses supplications, le pardon qu’elles ont toujours désiré. Vous qui vivez et régnez dans les siècles des siècles.' },
          AMEN
        ]
      },
      {
        /* Demande de l'utilisateur, 24/12 (brouillon D) */
        id: 'priere-pour-le-pape',
        la: 'Pro Summo Pontífice',
        fr: 'Prière pour le pape',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) : verset et répons « ex Breviario Romano », Pater et Ave ; oraison « ex Missali Romano » ; accents posés pour le site',
          fr: 'verset et répons : français des litanies des Saints du site ; oraison : rédigé pour le site'
        },
        elements: [
          VERSET('Orémus pro Pontífice nostro N.', 'Prions pour notre Pontife N.'),
          REPONS('Dóminus consérvet eum, et vivíficet eum, et beátum fáciat eum in terra, et non tradat eum in ánimam inimicórum eius.',
            'Que le Seigneur le conserve et le fasse vivre, qu’il le rende heureux sur la terre, et qu’il ne le livre pas au pouvoir de ses ennemis.'),
          { type: 'renvoi', cible: 'pater-noster', la: 'Pater noster.', fr: 'Notre Père.' },
          { type: 'renvoi', cible: 'ave-maria', la: 'Ave María.', fr: 'Je vous salue, Marie.' },
          { type: 'texte',
            la: 'Orémus.\nDeus, ómnium fidélium pastor et rector, fámulum tuum N., quem pastórem Ecclésiæ tuæ præésse voluísti, propítius réspice : da ei, quǽsumus, verbo et exémplo, quibus præest, profícere ; ut ad vitam, una cum grege sibi crédito, pervéniat sempitérnam. Per Christum Dóminum nostrum.',
            fr: 'Prions.\nÔ Dieu, pasteur et guide de tous les fidèles, regardez avec bonté votre serviteur N., que vous avez voulu mettre à la tête de votre Église comme pasteur ; accordez-lui, nous vous en prions, de faire avancer par sa parole et par son exemple ceux qu’il gouverne, afin qu’il parvienne à la vie éternelle avec le troupeau qui lui est confié. Par Jésus-Christ notre Seigneur.' },
          AMEN
        ]
      },
      {
        id: 'avant-le-repas',
        la: 'Bénedic, Dómine, nos',
        fr: 'Avant le repas',
        origine: {
          la: 'bénédiction de la table du Rituel romain, édition de Weller (1950-1952)',
          fr: 'version traditionnelle, Paroissien romain (1866)'
        },
        elements: [
          { type: 'texte',
            la: 'Bénedic, Dómine, nos, et hæc tua dona, quæ de tua largitáte sumus sumptúri. Per Christum Dóminum nostrum. Amen.',
            fr: 'Bénissez-nous, Seigneur, et bénissez en même temps les aliments que votre libéralité nous accorde. Par Jésus-Christ Notre-Seigneur. Ainsi soit-il.' }
        ]
      },
      {
        id: 'apres-le-repas',
        la: 'Ágimus tibi grátias',
        fr: 'Après le repas',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents d’après la bénédiction de la table du Rituel romain',
          fr: 'version traditionnelle, Paroissien romain (1866)'
        },
        elements: [
          { type: 'texte',
            la: 'Ágimus tibi grátias, omnípotens Deus, pro univérsis benefíciis tuis : qui vivis et regnas in sǽcula sæculórum. Amen.',
            fr: 'Nous vous rendons grâces de tous vos bienfaits, Dieu tout-puissant, qui vivez et régnez dans les siècles des siècles. Ainsi soit-il.' }
        ]
      },
      {
        /* Forme du Rituel romain pour le repas de midi et pour le repas du
           soir, sans ce qui est propre aux communautés : demande du lecteur
           (Iube, domne), Tu autem, psaumes et versets ajoutés après le repas.
           Les numéros des éléments servent aux partitions
           (js/gregorien/prieres.js) : un élément ajouté ou retiré se reporte
           dans ce fichier. */
        id: 'benediction-de-la-table',
        la: 'Benedíctio mensæ',
        fr: 'Bénédiction de la table',
        origine: {
          la: 'bénédiction de la table du Rituel romain, édition de Weller (1950-1952) ; recoupée avec les Benedictiones mensæ du monastère de Nursie (2008) ; variantes selon les temps : Weller, sauf le Samedi saint et la fin du repas à l’Épiphanie, d’après le document de Nursie (Semaine sainte de 1955)',
          fr: 'Bénédic et Ágimus : version traditionnelle, Paroissien romain (1866) ; Retribúere : celle des litanies des Saints (site) ; le reste rédigé pour le site'
        },
        elements: [
          RUB('Forme du Rituel romain, où le prêtre conduit la prière et les autres répondent. Elle se garde toute l’année ; à certains temps, des versets changent : ceux du jour, d’après la date de l’appareil, sont donnés à leur place.'),
          { type: 'rubrique', niveau: 'usage_courant',
            fr: 'En famille, celui qui préside le repas dit la part du prêtre.' },
          { cle: 'midi', type: 'intertitre', fr: 'Repas de midi' },
          SOUS('Avant le repas'),
          VERSET('Benedícite.', 'Bénissez.'),
          REPONS('Benedícite.', 'Bénissez.'),
          CLE('conduit-midi', RUB('Celui qui conduit commence, et tous continuent :')),
          { cle: 'verset-avant-midi', type: 'texte',
            la: 'Óculi ómnium in te sperant, Dómine, et tu das escam illórum in témpore opportúno.\nÁperis tu manum tuam, et imples omne ánimal benedictióne.',
            fr: 'Les yeux de tous espèrent en vous, Seigneur, et vous leur donnez leur nourriture au temps voulu.\nVous ouvrez votre main, et vous comblez de bénédiction tout être vivant.' },
          { cle: 'gloria-avant-midi', type: 'renvoi', cible: 'gloria-patri', la: 'Glória Patri.', fr: 'Gloire au Père.' },
          { type: 'texte',
            la: 'Kýrie, eléison. Christe, eléison. Kýrie, eléison.',
            fr: 'Seigneur, ayez pitié de nous. Christ, ayez pitié de nous. Seigneur, ayez pitié de nous.' },
          RUB('Le *Pater noster* se dit en secret jusqu’à *Et ne nos indúcas in tentatiónem*.'),
          { type: 'renvoi', cible: 'pater-noster', la: 'Pater noster.', fr: 'Notre Père.' },
          VERSET('Et ne nos indúcas in tentatiónem.', 'Et ne nous laissez pas succomber à la tentation.'),
          REPONS('Sed líbera nos a malo.', 'Mais délivrez-nous du mal.'),
          { type: 'texte',
            la: 'Orémus.\nBénedic, Dómine, nos, et hæc tua dona, quæ de tua largitáte sumus sumptúri. Per Christum Dóminum nostrum.',
            fr: 'Prions.\nBénissez-nous, Seigneur, et bénissez en même temps les aliments que votre libéralité nous accorde. Par Jésus-Christ Notre-Seigneur.' },
          AMEN,
          RUB('Bénédiction :'),
          { type: 'texte',
            la: 'Mensæ cæléstis partícipes fáciat nos Rex ætérnæ glóriæ.',
            fr: 'Que le Roi de l’éternelle gloire nous fasse prendre part à la table du ciel.' },
          AMEN,
          SOUS('Après le repas'),
          CLE('verset-apres-midi', VERSET('Confiteántur tibi, Dómine, ómnia ópera tua.', 'Que toutes vos œuvres vous louent, Seigneur.')),
          CLE('repons-apres-midi', REPONS('Et sancti tui benedícant tibi.', 'Et que vos saints vous bénissent.')),
          { cle: 'gloria-apres-midi', type: 'renvoi', cible: 'gloria-patri', la: 'Glória Patri.', fr: 'Gloire au Père.' },
          { type: 'texte',
            la: 'Ágimus tibi grátias, omnípotens Deus, pro univérsis benefíciis tuis : qui vivis et regnas in sǽcula sæculórum.',
            fr: 'Nous vous rendons grâces de tous vos bienfaits, Dieu tout-puissant, qui vivez et régnez dans les siècles des siècles.' },
          AMEN,
          CLE('psaume-midi', RUB('Le Rituel ajoute ici le psaume 50 ou le psaume 116, le *Kýrie*, le *Pater noster* et des versets ; cette forme courte les omet.')),
          { type: 'texte',
            la: 'Retribúere dignáre, Dómine, ómnibus nobis bona faciéntibus propter nomen tuum, vitam ætérnam.',
            fr: 'Daignez, Seigneur, pour la gloire de votre nom, donner en récompense la vie éternelle à tous ceux qui nous font du bien.' },
          AMEN,
          VERSET('Benedicámus Dómino.', 'Bénissons le Seigneur.'),
          REPONS('Deo grátias.', 'Nous rendons grâces à Dieu.'),
          VERSET('Fidélium ánimæ per misericórdiam Dei requiéscant in pace.', 'Que les âmes des fidèles défunts, par la miséricorde de Dieu, reposent en paix.'),
          AMEN,
          RUB('Le *Pater noster* se dit tout entier en secret.'),
          { type: 'renvoi', cible: 'pater-noster', la: 'Pater noster.', fr: 'Notre Père.' },
          VERSET('Deus det nobis suam pacem.', 'Que Dieu nous donne sa paix.'),
          AMEN,
          { cle: 'soir', type: 'intertitre', fr: 'Repas du soir' },
          RUB('Quand on ne prend qu’un seul repas dans la journée, on dit cette forme.'),
          SOUS('Avant le repas'),
          VERSET('Benedícite.', 'Bénissez.'),
          REPONS('Benedícite.', 'Bénissez.'),
          CLE('conduit-soir', RUB('Celui qui conduit commence, et tous continuent :')),
          { cle: 'verset-avant-soir', type: 'texte',
            la: 'Edent páuperes, et saturabúntur, et laudábunt Dóminum qui requírunt eum : vivent corda eórum in sǽculum sǽculi.',
            fr: 'Les pauvres mangeront et seront rassasiés, et ceux qui cherchent le Seigneur le loueront : leurs cœurs vivront dans les siècles des siècles.' },
          { cle: 'gloria-avant-soir', type: 'renvoi', cible: 'gloria-patri', la: 'Glória Patri.', fr: 'Gloire au Père.' },
          { type: 'texte',
            la: 'Kýrie, eléison. Christe, eléison. Kýrie, eléison.',
            fr: 'Seigneur, ayez pitié de nous. Christ, ayez pitié de nous. Seigneur, ayez pitié de nous.' },
          RUB('Le *Pater noster* se dit en secret jusqu’à *Et ne nos indúcas in tentatiónem*.'),
          { type: 'renvoi', cible: 'pater-noster', la: 'Pater noster.', fr: 'Notre Père.' },
          VERSET('Et ne nos indúcas in tentatiónem.', 'Et ne nous laissez pas succomber à la tentation.'),
          REPONS('Sed líbera nos a malo.', 'Mais délivrez-nous du mal.'),
          { type: 'texte',
            la: 'Orémus.\nBénedic, Dómine, nos, et hæc tua dona, quæ de tua largitáte sumus sumptúri. Per Christum Dóminum nostrum.',
            fr: 'Prions.\nBénissez-nous, Seigneur, et bénissez en même temps les aliments que votre libéralité nous accorde. Par Jésus-Christ Notre-Seigneur.' },
          AMEN,
          RUB('Bénédiction :'),
          { type: 'texte',
            la: 'Ad cœnam vitæ ætérnæ perdúcat nos Rex ætérnæ glóriæ.',
            fr: 'Que le Roi de l’éternelle gloire nous conduise au repas de la vie éternelle.' },
          AMEN,
          SOUS('Après le repas'),
          CLE('verset-apres-soir', VERSET('Memóriam fecit mirabílium suórum miséricors et miserátor Dóminus.', 'Le Seigneur, miséricordieux et compatissant, a laissé le souvenir de ses merveilles.')),
          CLE('repons-apres-soir', REPONS('Escam dedit timéntibus se.', 'Il a donné la nourriture à ceux qui le craignent.')),
          { cle: 'gloria-apres-soir', type: 'renvoi', cible: 'gloria-patri', la: 'Glória Patri.', fr: 'Gloire au Père.' },
          { type: 'texte',
            la: 'Benedíctus Deus in donis suis, et sanctus in ómnibus opéribus suis : qui vivit et regnat in sǽcula sæculórum.',
            fr: 'Béni soit Dieu dans ses dons, et saint dans toutes ses œuvres, lui qui vit et règne dans les siècles des siècles.' },
          AMEN,
          CLE('psaume-soir', RUB('Le Rituel ajoute ici le psaume 116, le *Kýrie*, le *Pater noster* et des versets ; cette forme courte les omet.')),
          { type: 'texte',
            la: 'Retribúere dignáre, Dómine, ómnibus nobis bona faciéntibus propter nomen tuum, vitam ætérnam.',
            fr: 'Daignez, Seigneur, pour la gloire de votre nom, donner en récompense la vie éternelle à tous ceux qui nous font du bien.' },
          AMEN,
          VERSET('Benedicámus Dómino.', 'Bénissons le Seigneur.'),
          REPONS('Deo grátias.', 'Nous rendons grâces à Dieu.'),
          VERSET('Fidélium ánimæ per misericórdiam Dei requiéscant in pace.', 'Que les âmes des fidèles défunts, par la miséricorde de Dieu, reposent en paix.'),
          AMEN,
          RUB('Le *Pater noster* se dit tout entier en secret.'),
          { type: 'renvoi', cible: 'pater-noster', la: 'Pater noster.', fr: 'Notre Père.' },
          VERSET('Deus det nobis suam pacem.', 'Que Dieu nous donne sa paix.'),
          AMEN
        ],
        variantes: VARIANTES_TABLE
      }
    ]
  };
})();
