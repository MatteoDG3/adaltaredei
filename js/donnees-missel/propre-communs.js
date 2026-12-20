/* =========================================================================
   propre-communs.js — Propre de la messe : communs des saints
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_COMMUNS = [
  {
    code: 'commun-docteurs',
    titre_la: 'Commúne Doctórum',
    titre_fr: 'Commun des docteurs',
    introit: {
      reference: 'Ecclésiastique 15, 5 ; Psaume 91, 2',
      la: 'In médio Ecclésiæ apéruit os eius : et implévit eum Dóminus spíritu sapiéntiæ et intelléctus : stolam glóriæ índuit eum. ({T. P.} Allelúia, allelúia.)\nPs. Bonum est confitéri Dómino : et psállere nómini tuo, Altíssime.\n℣. Glória Patri.',
      fr: 'Au milieu de l’Église, le Seigneur lui a ouvert la bouche, et il l’a rempli de l’esprit de sagesse et d’intelligence ; il l’a revêtu de la robe de gloire. ({T. P.} Alléluia, alléluia.)\nPs. Il est bon de louer le Seigneur, et de chanter votre nom, ô Très-Haut.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui pópulo tuo ætérnæ salútis beátum N. minístrum tribuísti : præsta, quǽsumus ; ut, quem Doctórem vitæ habúimus in terris, intercessórem habére mereámur in cælis.',
      fr: 'Ô Dieu, qui avez donné à votre peuple le bienheureux N. pour ministre du salut éternel, faites, nous vous en prions, que nous méritions d’avoir pour intercesseur dans les cieux celui que nous avons eu sur la terre pour docteur de la vie.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '2 Timothée 4, 1-8',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Timótheum.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul à Timothée.',
      la: 'Caríssime : Testíficor coram Deo, et Iesu Christo, qui iudicatúrus est vivos et mórtuos, per advéntum ipsíus, et regnum eius : prǽdica verbum, insta opportúne, importúne : árgue, óbsecra, íncrepa in omni patiéntia, et doctrína. Erit enim tempus, cum sanam doctrínam non sustinébunt, sed ad sua desidéria coacervábunt sibi magístros, pruriéntes áuribus, et a veritáte quidem audítum avértent, ad fábulas autem converténtur. Tu vero vígila, in ómnibus labóra, opus fac Evangelístæ, ministérium tuum imple. Sóbrius esto. Ego enim iam delíbor, et tempus resolutiónis meæ instat. Bonum certámen certávi, cursum consummávi, fidem servávi. In réliquo repósita est mihi coróna iustítiæ, quam reddet mihi Dóminus in illa die, iustus iudex : non solum autem mihi, sed et iis, qui díligunt advéntum eius.',
      fr: 'Mon bien-aimé, je t’adjure, devant Dieu et Jésus-Christ, qui doit juger les vivants et les morts, par son avènement et par son règne, prêche la parole, insiste à temps et à contretemps, reprends, supplie, menace, en toute patience et toujours en instruisant. Car il viendra un temps où les hommes ne supporteront plus la saine doctrine ; mais ils amasseront autour d’eux des docteurs selon leurs désirs ; et éprouvant aux oreilles une vive démangeaison, ils détourneront l’ouïe de la vérité, et ils la tourneront vers des fables. Mais toi, sois vigilant, travaille constamment, fais l’œuvre d’un évangéliste, acquitte-toi pleinement de ton ministère ; sois sobre. Car pour moi, je vais être immolé, et le temps de ma dissolution approche. J’ai combattu le bon combat, j’ai achevé ma course, j’ai gardé la foi. Reste la couronne de justice qui m’est réservée, que le Seigneur, le juste juge, me rendra en ce jour-là ; et non seulement à moi, mais aussi à ceux qui aiment son avènement.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Autre épître, à certaines fêtes de docteurs.',
          reference: 'Ecclésiastique 39, 6-14',
          titre_la: 'Léctio libri Sapiéntiæ.',
          titre_fr: 'Lecture du livre de la Sagesse.',
          la: 'Iustus cor suum tradet ad vigilándum dilúculo ad Dóminum, qui fecit illum, et in conspéctu Altíssimi deprecábitur. Apériet os suum in oratióne, et pro delíctis suis deprecábitur. Si enim Dóminus magnus volúerit, spíritu intellegéntiæ replébit illum : et ipse tamquam imbres mittet elóquia sapiéntiæ suæ, et in oratióne confitébitur Dómino : et ipse díriget consílium eius et disciplínam, et in abscónditis suis consiliábitur. Ipse palam fáciet disciplínam doctrínæ suæ, et in lege testaménti Dómini gloriábitur. Collaudábunt multi sapiéntiam eius, et usque in sǽculum non delébitur. Non recédet memória eius, et nomen eius requirétur a generatióne in generatiónem. Sapiéntiam eius enarrábunt gentes, et laudem eius enuntiábit ecclésia.',
          fr: 'Le juste appliquera son cœur à veiller dès le matin auprès du Seigneur qui l’a créé, et il priera en présence du Très-Haut. Il ouvrira sa bouche pour la prière, et il demandera pardon pour ses péchés. Car si le souverain Seigneur le veut, il le remplira de l’esprit d’intelligence, et alors il répandra comme la pluie les paroles de sa sagesse, et il glorifiera le Seigneur dans la prière. Il réglera ses conseils et sa doctrine, et il méditera les secrets de Dieu. Il publiera les instructions de sa doctrine, et il mettra sa gloire dans la loi de l’alliance du Seigneur. Beaucoup loueront sa sagesse, et il ne sera jamais oublié. Sa mémoire ne s’effacera point, et son nom sera honoré de génération en génération. Les nations publieront sa sagesse, et l’assemblée célébrera ses louanges.',
          origine_texte: 'source',
          origine_fr: 'fillion',
          revise: true,
          niveau: 'rubrique'
        }
      ]
    },
    graduel: {
      reference: 'Psaume 36, 30-31',
      la: 'Os iusti meditábitur sapiéntiam, et lingua eius loquétur iudícium.\n℣. Lex Dei eius in corde ipsíus : et non supplantabúntur gressus eius.',
      fr: 'La bouche du juste méditera la sagesse, et sa langue énoncera le jugement.\n℣. La loi de son Dieu est dans son cœur, et ses pas ne chancelleront point.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Ecclésiastique 45, 9',
      la: 'Allelúia, allelúia.\n℣. Amávit eum Dóminus, et ornávit eum : stolam glóriæ índuit eum. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Le Seigneur l’a aimé, et il l’a orné ; il l’a revêtu de la robe de gloire. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 111, 1-3',
      la: 'Beátus vir, qui timet Dóminum : in mandátis eius cupit nimis.\n℣. Potens in terra erit semen eius : generátio rectórum benedicétur.\n℣. Glória et divítiæ in domo eius : et iustítia eius manet in sǽculum sǽculi.',
      fr: 'Heureux l’homme qui craint le Seigneur ; il mettra toutes ses délices dans ses commandements.\n℣. Sa postérité sera puissante sur la terre ; la race des justes sera bénie.\n℣. La gloire et les richesses sont dans sa maison, et sa justice demeure dans les siècles des siècles.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Ecclésiastique 45, 9 ; Osée 14, 6',
        la: 'Allelúia, allelúia.\n℣. Amávit eum Dóminus, et ornávit eum : stolam glóriæ índuit eum. Allelúia.\n℣. Iustus germinábit sicut lílium : et florébit in ætérnum ante Dóminum. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Le Seigneur l’a aimé, et il l’a orné ; il l’a revêtu de la robe de gloire. Alléluia.\n℣. Le juste germera comme le lis, et il fleurira éternellement devant le Seigneur. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 5, 13-19',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Vos estis sal terræ. Quod si sal evanúerit, in quo saliétur ? Ad níhilum valet ultra, nisi ut mittátur foras, et conculcétur ab homínibus. Vos estis lux mundi. Non potest cívitas abscóndi supra montem pósita. Neque accéndunt lucérnam, et ponunt eam sub módio, sed super candelábrum, ut lúceat ómnibus qui in domo sunt. Sic lúceat lux vestra coram homínibus, ut vídeant ópera vestra bona, et gloríficent Patrem vestrum, qui in cælis est. Nolíte putáre, quóniam veni sólvere legem, aut prophétas : non veni sólvere, sed adimplére. Amen quippe dico vobis, donec tránseat cælum et terra, ióta unum, aut unus apex non præteríbit a lege, donec ómnia fiant. Qui ergo sólverit unum de mandátis istis mínimis, et docúerit sic hómines, mínimus vocábitur in regno cælórum : qui autem fécerit, et docúerit, hic magnus vocábitur in regno cælórum.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Vous êtes le sel de la terre. Mais si le sel s’affadit, avec quoi le salera-t-on ? Il n’est plus bon qu’à être jeté dehors, et foulé aux pieds par les hommes. Vous êtes la lumière du monde. Une ville située sur une montagne ne peut être cachée ; et on n’allume pas une lampe pour la mettre sous le boisseau, mais on la met sur le candélabre, afin qu’elle éclaire tous ceux qui sont dans la maison. Que votre lumière luise ainsi devant les hommes, afin qu’ils voient vos bonnes œuvres, et qu’ils glorifient votre Père qui est dans les cieux. Ne pensez pas que je sois venu abolir la loi ou les prophètes ; je ne suis pas venu les abolir, mais les accomplir. Car en vérité, je vous le dis, jusqu’à ce que passent le ciel et la terre, un seul iota ou un seul trait ne disparaîtra pas de la loi, que tout ne soit accompli. Celui donc qui violera l’un de ces plus petits commandements, et qui enseignera les hommes à le faire, sera appelé le plus petit dans le royaume des cieux ; mais celui qui fera et enseignera, celui-là sera appelé grand dans le royaume des cieux.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 91, 13',
      la: 'Iustus ut palma florébit : sicut cedrus, quæ in Líbano est, multiplicábitur. ({T. P.} Allelúia.)',
      fr: 'Le juste fleurira comme le palmier ; il se multipliera comme le cèdre du Liban. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      rubrique: 'Pour un docteur pontife :',
      la: 'Sancti N. Pontíficis tui atque Doctóris nobis, Dómine, pia non desit orátio : quæ et múnera nostra concíliet ; et tuam nobis indulgéntiam semper obtíneat.',
      fr: 'Que la pieuse prière de saint N., votre Pontife et Docteur, ne nous manque pas, Seigneur : qu’elle rende nos dons agréables, et qu’elle nous obtienne toujours votre indulgence.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour un docteur non pontife :',
          la: 'Sancti N. Confessóris tui atque Doctóris nobis, Dómine, pia non desit orátio : quæ et múnera nostra concíliet ; et tuam nobis indulgéntiam semper obtíneat.',
          fr: 'Que la pieuse prière de saint N., votre Confesseur et Docteur, ne nous manque pas, Seigneur : qu’elle rende nos dons agréables, et qu’elle nous obtienne toujours votre indulgence.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    communion: {
      reference: 'Luc 12, 42',
      la: 'Fidélis servus, et prudens, quem constítuit Dóminus super famíliam suam : ut det illis in témpore trítici mensúram. ({T. P.} Allelúia.)',
      fr: 'Voici le serviteur fidèle et prudent que le Seigneur a établi sur sa famille, pour leur donner en son temps leur mesure de blé. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      rubrique: 'Pour un docteur pontife :',
      la: 'Ut nobis, Dómine, tua sacrifícia dent salútem : beátus N. Póntifex tuus et Doctor egrégius, quǽsumus, precátor accédat.',
      fr: 'Afin que votre sacrifice nous donne le salut, Seigneur, que le bienheureux N., votre Pontife et éminent Docteur, nous vous en prions, intercède pour nous.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour un docteur non pontife :',
          la: 'Ut nobis, Dómine, tua sacrifícia dent salútem : beátus N. Conféssor tuus et Doctor egrégius, quǽsumus, precátor accédat.',
          fr: 'Afin que votre sacrifice nous donne le salut, Seigneur, que le bienheureux N., votre Confesseur et éminent Docteur, nous vous en prions, intercède pour nous.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    }
  }
];
