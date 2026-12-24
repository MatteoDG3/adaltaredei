/* =========================================================================
   communion.js — Sainte communion
   -------------------------------------------------------------------------
   Définit PRIERES_COMMUNION, une rubrique de la page des Prières.
   Le format des données est décrit dans js/prieres/prieres.js.

   Les prières de saint Thomas, l'Ánima Christi et l'Adoro te sont aussi
   celles de l'action de grâces du prêtre (Missel de 1962) : les prières du
   prêtre y renverront.
   ========================================================================= */

var PRIERES_COMMUNION = (function () {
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

  var MISSEL_ACTION = 'Missel romain de 1962, action de grâces après la messe ; recoupé avec l’Enchiridion indulgentiarum (1952)';

  /* Reprise de l'antienne Adorémus, écrite en entier ; le livre n'en note
     que le début (reprise: true, comme dans les Chants ; contrôlé) */
  var REPRISE_ADOREMUS = { type: 'texte', reprise: true,
    la: 'Adorémus in ætérnum sanctíssimum Sacraméntum.', fr: 'Adorons à jamais le très saint Sacrement.' };

  /* Tantum ergo, verset et oraison : dans la prière « Tantum ergo » et dans
     la dépose du Saint-Sacrement */
  var TANTUM_ERGO = [
    texte('Tantum ergo Sacraméntum\nVenerémur cérnui :\nEt antíquum documéntum\nNovo cedat rítui :\nPræstet fides suppleméntum\nSénsuum deféctui.',
      'Adorons avec un profond respect\nUn Sacrement si digne de nos hommages ;\nQue l’ancien précepte\nCède au nouveau,\nEt que la foi supplée\nÀ la faiblesse de nos sens.'),
    texte('Genitóri, Genitóque\nLaus et iubilátio,\nSalus, honor, virtus quoque\nSit et benedíctio :\nProcedénti ab utróque\nCompar sit laudátio. Amen.',
      'Gloire, louange,\nSalut, honneur,\nActions de grâces\nAu Père et au Fils unique ;\nGloire égale à l’Esprit-Saint,\nQui procède de l’un et de l’autre. Ainsi soit-il.'),
    verset('Panem de cælo præstitísti eis.', 'Vous leur avez donné un pain descendu du ciel.'),
    repons('Omne delectaméntum in se habéntem.', 'Un pain délicieux.'),
    rubrique('Au temps pascal, on ajoute *allelúia* au verset et au répons.'),
    texte('Orémus.\nDeus, qui nobis sub Sacraménto mirábili passiónis tuæ memóriam reliquísti : tríbue, quǽsumus, ita nos Córporis et Sánguinis tui sacra mystéria venerári ; ut redemptiónis tuæ fructum in nobis iúgiter sentiámus : Qui vivis et regnas in sǽcula sæculórum.',
      'Prions.\nÔ Dieu, qui nous avez laissé dans un admirable Sacrement le mémorial de votre Passion, faites que nous honorions les mystères sacrés de votre Corps et de votre Sang, de manière à éprouver toujours en nous le fruit de votre Rédemption. Vous qui, étant Dieu, vivez et régnez dans les siècles des siècles.')
  ];

  return {
    id: 'communion',
    fr: 'Sainte communion',
    prieres: [
      {
        id: 'avant-la-communion',
        la: 'Omnípotens sempitérne Deus, ecce accédo',
        fr: 'Avant la communion',
        origine: {
          la: 'Missel romain de 1962, préparation à la messe (prière de saint Thomas d’Aquin) ; recoupé avec l’Enchiridion indulgentiarum (1952)',
          fr: 'rédigé pour le site'
        },
        elements: [
          rubrique('Prière de saint Thomas d’Aquin. Les paroles de la communion des fidèles (*Ecce Agnus Dei*, *Dómine, non sum dignus*) sont dans l’Ordinaire de la messe.',
            { href: 'missel.html#ordinaire-communion-fideles', texte: 'voir la communion des fidèles dans le Missel' }),
          texte('Omnípotens sempitérne Deus, ecce accédo ad sacraméntum unigéniti Fílii tui, Dómini nostri Iesu Christi : accédo tamquam infírmus ad médicum vitæ, immúndus ad fontem misericórdiæ, cæcus ad lumen claritátis ætérnæ, pauper et egénus ad Dóminum cæli et terræ.',
            'Dieu tout-puissant et éternel, voici que je m’approche du sacrement de votre Fils unique, notre Seigneur Jésus-Christ : je m’en approche comme un malade du médecin de la vie, comme un impur de la source de la miséricorde, comme un aveugle de la lumière de la clarté éternelle, comme un pauvre et un indigent du Seigneur du ciel et de la terre.'),
          texte('Rogo ergo imménsæ largitátis tuæ abundántiam, quaténus meam curáre dignéris infirmitátem, laváre fœditátem, illumináre cæcitátem, ditáre paupertátem, vestíre nuditátem ; ut panem Angelórum, Regem regum et Dóminum dominántium, tanta suscípiam reveréntia et humilitáte, tanta contritióne et devotióne, tanta puritáte et fide, tali propósito et intentióne, sicut éxpedit salúti ánimæ meæ.',
            'Je supplie donc l’abondance de votre immense largesse de daigner guérir mon infirmité, laver ma souillure, éclairer mon aveuglement, enrichir ma pauvreté, vêtir ma nudité, afin que je reçoive le pain des anges, le Roi des rois et le Seigneur des seigneurs, avec autant de respect et d’humilité, de contrition et de dévotion, de pureté et de foi, avec le propos et l’intention qui conviennent au salut de mon âme.'),
          texte('Da mihi, quæso, Domínici córporis et sánguinis non solum suscípere sacraméntum, sed étiam rem et virtútem sacraménti. O mitíssime Deus, da mihi corpus unigéniti Fílii tui, Dómini nostri Iesu Christi, quod traxit de Vírgine María, sic suscípere, ut córpori suo mýstico mérear incorporári, et inter eius membra connumerári.',
            'Donnez-moi, je vous prie, de recevoir non seulement le sacrement du corps et du sang du Seigneur, mais aussi la réalité et la vertu du sacrement. Ô Dieu très doux, donnez-moi de recevoir le corps de votre Fils unique, notre Seigneur Jésus-Christ, qu’il a pris de la Vierge Marie, de telle sorte que je mérite d’être incorporé à son corps mystique et compté parmi ses membres.'),
          texte('O amantíssime Pater, concéde mihi diléctum Fílium tuum, quem nunc velátum in via suscípere propóno, reveláta tandem fácie perpétuo contemplári : Qui tecum vivit et regnat in unitáte Spíritus Sancti Deus, per ómnia sǽcula sæculórum. Amen.',
            'Ô Père très aimant, accordez-moi de contempler enfin à visage découvert, pour toujours, votre Fils bien-aimé, que je me propose de recevoir maintenant sous un voile, pendant le voyage de cette vie. Lui qui vit et règne avec vous, en l’unité du Saint-Esprit, Dieu, dans tous les siècles des siècles. Ainsi soit-il.')
        ]
      },
      {
        id: 'action-de-graces-saint-thomas',
        la: 'Grátias tibi ago',
        fr: 'Action de grâces de saint Thomas d’Aquin',
        origine: { la: MISSEL_ACTION, fr: 'rédigé pour le site' },
        elements: [
          texte('Grátias tibi ago, Dómine sancte, Pater omnípotens, ætérne Deus, qui me peccatórem, indígnum fámulum tuum, nullis meis méritis, sed sola dignatióne misericórdiæ tuæ satiáre dignátus es pretióso córpore et sánguine Fílii tui, Dómini nostri, Iesu Christi. Et precor, ut hæc sancta commúnio non sit mihi reátus ad pœnam, sed intercéssio salutáris ad véniam.',
            'Je vous rends grâces, Seigneur saint, Père tout-puissant, Dieu éternel, qui avez daigné me rassasier, moi pécheur, votre indigne serviteur, sans aucun mérite de ma part, mais par la seule bonté de votre miséricorde, du corps et du sang précieux de votre Fils, notre Seigneur Jésus-Christ. Et je vous prie que cette sainte communion ne soit pas pour moi un motif de châtiment, mais une intercession salutaire pour obtenir le pardon.'),
          texte('Sit mihi armatúra fídei, et scutum bonæ voluntátis. Sit vitiórum meórum evacuátio, concupiscéntiæ et libídinis exterminátio, caritátis et patiéntiæ, humilitátis et obediéntiæ, omniúmque virtútum augmentátio : contra insídias inimicórum ómnium, tam visibílium quam invisibílium, firma defénsio : mótuum meórum, tam carnálium quam spirituálium, perfécta quietátio : in te uno ac vero Deo firma adhǽsio ; atque finis mei felix consummátio.',
            'Qu’elle soit pour moi l’armure de la foi et le bouclier de la bonne volonté. Qu’elle soit la destruction de mes vices, l’extinction de la concupiscence et des désirs de la chair, l’accroissement de la charité et de la patience, de l’humilité et de l’obéissance, et de toutes les vertus ; une ferme défense contre les embûches de tous mes ennemis, visibles et invisibles ; l’apaisement parfait de tous mes mouvements, de la chair comme de l’esprit ; un ferme attachement à vous, seul vrai Dieu, et l’heureux accomplissement de ma fin.'),
          texte('Et precor te, ut ad illud ineffábile convívium me peccatórem perdúcere dignéris, ubi tu, cum Fílio tuo et Spíritu Sancto, Sanctis tuis es lux vera, satíetas plena, gáudium sempitérnum, iucúnditas consummáta et felícitas perfécta. Per eúndem Christum Dóminum nostrum. Amen.',
            'Et je vous prie de daigner me conduire, moi pécheur, à cet ineffable festin où, avec votre Fils et le Saint-Esprit, vous êtes pour vos saints la vraie lumière, le plein rassasiement, la joie éternelle, l’allégresse achevée et le bonheur parfait. Par le même Jésus-Christ notre Seigneur. Ainsi soit-il.')
        ]
      },
      {
        id: 'anima-christi',
        la: 'Ánima Christi',
        fr: 'Âme de Jésus-Christ',
        origine: {
          la: MISSEL_ACTION,
          fr: 'version traditionnelle, Beringer, Les Indulgences (1905)'
        },
        elements: [
          texte('Ánima Christi, sanctífica me.\nCorpus Christi, salva me.\nSanguis Christi, inébria me.\nAqua láteris Christi, lava me.\nPássio Christi, confórta me.\nO bone Iesu, exáudi me.\nIntra tua vúlnera abscónde me.\nNe permíttas me separári a te.\nAb hoste malígno defénde me.\nIn hora mortis meæ voca me.\nEt iube me veníre ad te,\nUt cum Sanctis tuis laudem te\nIn sǽcula sæculórum. Amen.',
            'Âme de Jésus-Christ, sanctifiez-moi.\nCorps de Jésus-Christ, sauvez-moi.\nSang de Jésus-Christ, enivrez-moi.\nEau du côté de Jésus, purifiez-moi.\nPassion de Jésus, fortifiez-moi.\nÔ bon Jésus, exaucez-moi.\nDans vos saintes plaies, cachez-moi.\nD’être séparé de vous, préservez-moi.\nDu malin esprit, défendez-moi.\nÀ l’heure de ma mort, appelez-moi.\nDe venir à vous, commandez-moi,\nParmi vos saints admettez-moi, afin que je vous loue\nDans les siècles des siècles. Ainsi soit-il.')
        ]
      },
      {
        id: 'en-ego',
        la: 'En ego, o bone et dulcíssime Iesu',
        fr: 'Prière devant le crucifix',
        origine: {
          la: 'Enchiridion indulgentiarum (1952)',
          fr: 'version traditionnelle, Manuel de cantiques et chants religieux (Canada, XIXe siècle ; Canadiana, CIHM 62962), orthographe modernisée'
        },
        elements: [
          rubrique('Se dit à genoux devant une image de Jésus crucifié, en particulier après la communion.'),
          texte('En ego, o bone et dulcíssime Iesu, ante conspéctum tuum génibus me provólvo, ac máximo ánimi ardóre te oro atque obtéstor, ut meum in cor vívidos fídei, spei et caritátis sensus, atque veram peccatórum meórum pæniténtiam, eáque emendándi firmíssimam voluntátem velis imprímere :',
            'Ô bon et très doux Jésus, je me prosterne à genoux en votre présence ; et je vous prie et conjure avec toute la ferveur de mon âme de daigner graver dans mon cœur de vifs sentiments de foi, d’espérance et de charité, un vrai repentir de mes égarements et une volonté très ferme de m’en corriger,'),
          texte('dum magno ánimi afféctu et dolóre tua quinque vúlnera mecum ipse consídero, ac mente contémplor, illud præ óculis habens, quod iam in ore ponébat tuo David prophéta de te, o bone Iesu : Fodérunt manus meas et pedes meos : dinumeravérunt ómnia ossa mea.',
            'pendant que je considère en moi-même et que je contemple en esprit vos cinq plaies, avec une grande affection et une grande douleur, ayant devant les yeux ces paroles prophétiques que déjà David prononçait de vous, ô bon Jésus : Ils ont percé mes mains et mes pieds ; ils ont compté tous mes os.')
        ]
      },
      {
        id: 'adoro-te',
        la: 'Adóro te devóte',
        fr: 'Adoro te devote',
        origine: {
          la: MISSEL_ACTION,
          fr: 'version traditionnelle, Beringer, Les Indulgences (1905)'
        },
        elements: [
          rubrique('Hymne de saint Thomas d’Aquin.'),
          texte('Adóro te devóte, latens Déitas,\nQuæ sub his figúris vere látitas :\nTibi se cor meum totum súbicit,\nQuia te contémplans totum déficit.',
            'Prosterné devant vous, je vous adore,\nÔ Dieu vraiment caché sous ces figures.\nMon cœur se livre entièrement à vous,\nPuisque, en votre divine présence, il se perd dans son néant.'),
          texte('Visus, tactus, gustus in te fállitur,\nSed audítu solo tuto créditur :\nCredo quidquid dixit Dei Fílius :\nNil hoc verbo Veritátis vérius.',
            'Les yeux, le toucher et le goût sont ici trompés ;\nL’ouïe seule, qui entend la parole de la foi, ne trompe point ;\nJe crois tout ce qu’a dit le Fils de Dieu :\nIl n’y a rien de plus vrai que la parole de la Vérité même.'),
          texte('In cruce latébat sola Déitas,\nAt hic latet simul et humánitas :\nAmbo tamen credens atque cónfitens,\nPeto quod petívit latro pǽnitens.',
            'La divinité seule était cachée sur la croix ;\nIci, la divinité et l’humanité le sont également.\nReconnaissant et confessant l’une et l’autre en cet auguste mystère,\nJe vous demande, Seigneur, ce que vous demanda le larron pénitent.'),
          texte('Plagas, sicut Thomas, non intúeor,\nDeum tamen meum te confíteor :\nFac me tibi semper magis crédere,\nIn te spem habére, te dilígere.',
            'Je ne vois pas vos plaies comme Thomas les a vues ;\nNéanmoins, je vous proclame mon Seigneur et mon Dieu.\nFaites que ma foi croisse de plus en plus ;\nFaites que je n’espère qu’en vous et que je n’aime que vous.'),
          texte('O memoriále mortis Dómini,\nPanis vivus, vitam præstans hómini :\nPræsta meæ menti de te vívere,\nEt te illi semper dulce sápere.',
            'Pain qui renouvelez la mémoire de la mort du Seigneur,\nPain vivant qui donnez la vie à l’homme,\nFaites à mon âme la grâce de ne vivre que de vous,\nEt de trouver toujours en vous sa joie et ses délices.'),
          texte('Pie pellicáne, Iesu Dómine,\nMe immúndum munda tuo sánguine :\nCuius una stilla salvum fácere\nTotum mundum quit ab omni scélere.',
            'Ô pieux pélican, Seigneur Jésus !\nQue mon âme souillée par le péché soit purifiée dans votre sang,\nDont une seule goutte suffit\nPour effacer tous les crimes de la terre.'),
          texte('Iesu, quem velátum nunc aspício,\nOro, fiat illud quod tam sítio :\nUt te reveláta cernens fácie,\nVisu sim beátus tuæ glóriæ. Amen.',
            'Ô Jésus, que j’aperçois maintenant sous ces voiles,\nAccordez, je vous prie, à l’ardeur de mes désirs,\nLe bonheur de vous voir un jour à découvert\nEt de contempler votre gloire ineffable. Ainsi soit-il.')
        ]
      },
      {
        id: 'o-salutaris',
        la: 'O salutáris Hóstia',
        fr: 'O salutaris',
        origine: {
          la: 'Enchiridion indulgentiarum (1952), « ex Breviario Romano »',
          fr: 'version traditionnelle, Paroissiens romains (1864 et 1891)'
        },
        elements: [
          rubrique('Deux dernières strophes de l’hymne *Verbum supérnum*, des laudes de la Fête-Dieu.'),
          texte('O salutáris Hóstia,\nQuæ cæli pandis óstium :\nBella premunt hostília,\nDa robur, fer auxílium.',
            'Victime salutaire,\nQui nous ouvrez le ciel,\nL’ennemi nous livre de rudes combats :\nFortifiez-nous contre ses attaques, prêtez-nous votre secours.'),
          texte('Uni trinóque Dómino\nSit sempitérna glória,\nQui vitam sine término\nNobis donet in pátria. Amen.',
            'Gloire éternelle\nAu Dieu unique en trois personnes ;\nQu’il daigne nous donner la vie éternelle\nDans la céleste patrie. Ainsi soit-il.')
        ]
      },
      {
        id: 'tantum-ergo',
        la: 'Tantum ergo',
        fr: 'Tantum ergo',
        origine: {
          la: 'Enchiridion indulgentiarum (1952), « ex Breviario Romano »',
          fr: 'hymne, verset et répons : version traditionnelle, Paroissiens romains (1864 et 1891) ; oraison : paroissien canadien du XIXe siècle (Canadiana, CIHM 61531)'
        },
        elements: [
          rubrique('Deux dernières strophes de l’hymne *Pange, lingua*, des vêpres de la Fête-Dieu, avec le verset et l’oraison du Saint-Sacrement.'),
        ].concat(TANTUM_ERGO, [
          repons('Amen.', 'Ainsi soit-il.')
        ])
      },
      {
        /* Demande de l'utilisateur, 24/12 (brouillon D approuvé) : ordre du
           salut d'après un paroissien français du XIXe siècle (Le Pèlerin de
           Notre-Dame du Chêne) ; louanges : latin usuel (l'Enchiridion de
           1952 les donne en italien), avec le Précieux Sang (AAS 1960) et
           l'Assomption (décision de l'utilisateur) ; Adorémus et psaume 116 :
           texte des Chants. Trois parties repliables. */
        id: 'depose-du-saint-sacrement',
        la: 'Benedíctio cum Sanctíssimo Sacraménto',
        fr: 'Dépose du Saint-Sacrement',
        origine: {
          la: 'Tantum ergo, verset et oraison : Enchiridion (1952) ; louanges : latin usuel, traduit de l’italien de l’Enchiridion (1952), Précieux Sang : AAS 52 (1960) ; Adorémus et psaume 116 : Chants du site',
          fr: 'Tantum ergo : version traditionnelle ; louanges : Manuel de prières et de cantiques, Québec (1897), complété pour le site ; le reste : français du site'
        },
        elements: [
          { type: 'intertitre', fr: 'Avant la bénédiction' },
          { type: 'rubrique', niveau: 'usage_courant', fr: 'En France, on prie souvent pour le pape avant le *Tantum ergo*.' },
          { type: 'renvoi', cible: 'priere-pour-le-pape', la: 'Orémus pro Pontífice nostro N.', fr: 'Prions pour notre Pontife N.' },
          { type: 'rubrique', niveau: 'usage_courant', fr: 'Tous s’inclinent profondément aux mots *Tantum ergo Sacraméntum venerémur cérnui*.' }
        ].concat(TANTUM_ERGO, [
          repons('Amen.', 'Ainsi soit-il.'),
          { type: 'intertitre', fr: 'Bénédiction' },
          rubrique('Le prêtre, couvert du voile huméral, prend l’ostensoir et bénit les fidèles en traçant sur eux un signe de croix, sans rien dire. Tous sont à genoux et s’inclinent.'),
          { type: 'intertitre', fr: 'Après la bénédiction' },
          { type: 'rubrique', niveau: 'usage_courant', fr: 'Là où c’est l’usage, on dit les louanges en réparation des blasphèmes.' },
          texte('Benedíctus Deus.\nBenedíctum Nomen sanctum eius.\nBenedíctus Iesus Christus, verus Deus et verus homo.\nBenedíctum Nomen Iesu.\nBenedíctum Cor eius sacratíssimum.\nBenedíctus Sanguis eius pretiosíssimus.\nBenedíctus Iesus in sanctíssimo altáris Sacraménto.\nBenedícta excélsa Mater Dei, María sanctíssima.\nBenedícta sancta eius et immaculáta Concéptio.\nBenedícta eius gloriósa Assúmptio.\nBenedíctum nomen Maríæ, Vírginis et Matris.\nBenedíctus sanctus Ioseph, eius castíssimus Sponsus.\nBenedíctus Deus in Ángelis suis, et in Sanctis suis.',
            'Dieu soit béni.\nBéni soit son saint Nom.\nBéni soit Jésus-Christ, véritablement Dieu et véritablement homme.\nBéni soit le saint nom de Jésus.\nBéni soit son Cœur sacré.\nBéni soit son très précieux Sang.\nBéni soit Jésus dans le très saint Sacrement de l’autel.\nBénie soit l’auguste Mère de Dieu, la très sainte Vierge Marie.\nBénie soit sa sainte et immaculée Conception.\nBénie soit sa glorieuse Assomption.\nBéni soit le nom de Marie, Vierge et Mère.\nBéni soit saint Joseph, son très chaste Époux.\nBéni soit Dieu dans ses anges et dans ses saints.'),
          { type: 'rubrique', niveau: 'usage_courant', fr: 'Pendant que le prêtre replace le Saint-Sacrement dans le tabernacle, on chante l’antienne *Adorémus in ætérnum* et le psaume 116 ; l’antienne se reprend après le psaume et après le *Glória Patri*.' },
          texte('Adorémus in ætérnum sanctíssimum Sacraméntum.', 'Adorons à jamais le très saint Sacrement.'),
          texte('Laudáte Dóminum, omnes gentes : laudáte eum, omnes pópuli.', 'Louez le Seigneur, toutes les nations ; louez-le, tous les peuples.'),
          texte('Quóniam confirmáta est super nos misericórdia eius : et véritas Dómini manet in ætérnum.', 'Car sa miséricorde s’est affermie sur nous, et la vérité du Seigneur demeure à jamais.'),
          REPRISE_ADOREMUS,
          { type: 'renvoi', cible: 'gloria-patri', la: 'Glória Patri.', fr: 'Gloire au Père.' },
          REPRISE_ADOREMUS
        ])
      }
    ]
  };
})();
