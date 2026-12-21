/* =========================================================================
   propre-temps-avent.js — Propre de la messe : temps de l’Avent
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_TEMPS_AVENT = [
  {
    code: 'quatre-temps-avent-samedi',
    titre_la: 'Sábbato Quátuor Témporum Advéntus',
    titre_fr: 'Samedi des Quatre-Temps de l’Avent',
    station: 'à Saint-Pierre',
    preface: 'avent',
    rubrique: 'Hors de la messe conventuelle et de la messe d’ordination, la forme brève est permise : la collecte, la première leçon avec son graduel, puis, après *Dóminus vobíscum* et sans *Flectámus génua*, l’oraison qui la suit, l’épître, le trait et l’évangile.',
    introit: {
      reference: 'Psaume 79, 4 et 2',
      la: 'Veni, et osténde nobis fáciem tuam, Dómine, qui sedes super Chérubim : et salvi érimus.\nPs. Qui regis Israël, inténde : qui dedúcis, velut ovem, Ioseph.\n℣. Glória Patri.',
      fr: 'Venez, et montrez-nous votre visage, Seigneur, vous qui siégez sur les Chérubins, et nous serons sauvés.\nPs. Vous qui gouvernez Israël, soyez attentif, vous qui conduisez Joseph comme une brebis.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      rubrique: 'Avant l’oraison : *Orémus. Flectámus génua. Leváte.*',
      la: 'Deus, qui cónspicis, quia ex nostra pravitáte afflígimur : concéde propítius ; ut ex tua visitatióne consolémur :',
      fr: 'Ô Dieu, qui voyez combien nous sommes affligés par notre propre malice, accordez-nous, dans votre bonté, d’être consolés par votre visite.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    lectures: [
      {
        lecon: {
          reference: 'Isaïe 19, 20-22',
          titre_la: 'Léctio Isaíæ Prophétæ.',
          titre_fr: 'Lecture du prophète Isaïe.',
          la: 'In diébus illis : Clamábunt ad Dóminum a fácie tribulántis, et mittet eis salvatórem, et propugnatórem, qui líberet eos. Et cognoscétur Dóminus ab Ægýpto, et cognóscent Ægýptii Dóminum in die illa : et colent eum in hóstiis, et in munéribus : et vota vovébunt Dómino, et solvent. Et percútiet Dóminus Ægýptum plaga, et sanábit eam : et reverténtur ad Dóminum, et placábitur eis, et sanábit eos Dóminus Deus noster.',
          fr: 'En ces jours-là, ils crieront au Seigneur en face de l’oppresseur, et il leur enverra un sauveur et un défenseur qui les délivrera. Alors le Seigneur sera connu de l’Égypte, et les Égyptiens connaîtront le Seigneur en ce jour-là ; ils l’honoreront par des sacrifices et des oblations ; ils feront des vœux au Seigneur, et ils les accompliront. Le Seigneur frappera l’Égypte d’une plaie, et il la guérira ; et ils reviendront au Seigneur, et il leur deviendra favorable, et le Seigneur notre Dieu les guérira.',
          origine_texte: 'source',
          origine_fr: 'fillion',
          revise: true,
          niveau: 'rubrique'
        },
        graduel: {
          reference: 'Psaume 18, 7 et 2',
          la: 'A summo cælo egréssio eius : et occúrsus eius usque ad summum eius.\n℣. Cæli enárrant glóriam Dei : et ópera mánuum eius annúntiat firmaméntum.',
          fr: 'Il part du plus haut du ciel, et sa course s’achève à l’autre sommet.\n℣. Les cieux racontent la gloire de Dieu, et le firmament annonce l’ouvrage de ses mains.',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        oraison: {
          rubrique: 'Avant l’oraison : *Orémus. Flectámus génua. Leváte.*',
          la: 'Concéde, quǽsumus, omnípotens Deus : ut, qui sub peccáti iugo ex vetústa servitúte deprímimur ; exspectáta unigéniti Fílii tui nova nativitáte liberémur :',
          fr: 'Accordez, nous vous en prions, Dieu tout-puissant, que nous, qui sommes accablés sous le joug du péché par une ancienne servitude, nous soyons délivrés par la nouvelle naissance, si attendue, de votre Fils unique.',
          conclusion: 'qui-tecum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      },
      {
        lecon: {
          reference: 'Isaïe 35, 1-7',
          titre_la: 'Léctio Isaíæ Prophétæ.',
          titre_fr: 'Lecture du prophète Isaïe.',
          la: 'Hæc dicit Dóminus : Lætábitur desérta et ínvia, et exsultábit solitúdo, et florébit quasi lílium. Gérminans germinábit, et exsultábit lætabúnda et laudans : glória Líbani data est ei : decor Carméli, et Saron, ipsi vidébunt glóriam Dómini, et decórem Dei nostri. Confortáte manus dissolútas, et génua debília roboráte. Dícite pusillánimis : Confortámini, et nolíte timére : ecce, Deus vester ultiónem addúcet retributiónis : Deus ipse véniet, et salvábit vos. Tunc aperiéntur óculi cæcórum, et aures surdórum patébunt. Tunc sáliet sicut cervus claudus, et apérta erit lingua mutórum : quia scissæ sunt in desérto aquæ, et torréntes in solitúdine. Et quæ erat árida, erit in stagnum, et sítiens in fontes aquárum : ait Dóminus omnípotens.',
          fr: 'Voici ce que dit le Seigneur : Le pays désert et sans chemin se réjouira, la solitude sera dans l’allégresse et fleurira comme un lis. Elle poussera et germera, elle tressaillira de joie et de louanges ; la gloire du Liban lui sera donnée, la beauté du Carmel et de Saron ; ils verront eux-mêmes la gloire du Seigneur, et la beauté de notre Dieu. Fortifiez les mains languissantes, et affermissez les genoux qui chancellent. Dites aux pusillanimes : Prenez courage et ne craignez point ; voici votre Dieu qui apporte la vengeance et les représailles ; Dieu lui-même viendra, et il vous sauvera. Alors les yeux des aveugles verront, et les oreilles des sourds seront ouvertes. Alors le boiteux bondira comme un cerf, et la langue des muets sera déliée ; car des eaux jailliront dans le désert, et des torrents dans la solitude. La terre aride se changera en étang, et la terre desséchée, en fontaines d’eaux, dit le Seigneur tout-puissant.',
          origine_texte: 'source',
          origine_fr: 'fillion',
          revise: true,
          niveau: 'rubrique'
        },
        graduel: {
          reference: 'Psaume 18, 6 et 7',
          la: 'In sole pósuit tabernáculum suum : et ipse tamquam sponsus procédens de thálamo suo.\n℣. A summo cælo egréssio eius : et occúrsus eius usque ad summum eius.',
          fr: 'Dans le soleil il a établi sa tente, et il est lui-même comme l’époux qui sort de sa chambre nuptiale.\n℣. Il part du plus haut du ciel, et sa course s’achève à l’autre sommet.',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        oraison: {
          rubrique: 'Avant l’oraison : *Orémus. Flectámus génua. Leváte.*',
          la: 'Indígnos nos, quǽsumus, Dómine, fámulos tuos, quos actiónis própriæ culpa contrístat, unigéniti Fílii tui advéntu lætífica :',
          fr: 'Nous, vos indignes serviteurs, que contriste la faute de nos propres actions, réjouissez-nous, nous vous en prions, Seigneur, par l’avènement de votre Fils unique.',
          conclusion: 'qui-tecum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      },
      {
        lecon: {
          reference: 'Isaïe 40, 9-11',
          titre_la: 'Léctio Isaíæ Prophétæ.',
          titre_fr: 'Lecture du prophète Isaïe.',
          la: 'Hæc dicit Dóminus : Super montem excélsum ascénde tu, qui evangelízas Sion : exálta in fortitúdine vocem tuam, qui evangelízas Ierúsalem : exálta, noli timére. Dic civitátibus Iuda : Ecce Deus vester : ecce, Dóminus Deus in fortitúdine véniet, et brácchium eius dominábitur : ecce, merces eius cum eo, et opus illíus coram illo. Sicut pastor gregem suum pascet : in brácchio suo congregábit agnos, et in sinu suo levábit, Dóminus Deus noster.',
          fr: 'Voici ce que dit le Seigneur : Monte sur une haute montagne, toi qui annonces la bonne nouvelle à Sion ; élève ta voix avec force, toi qui annonces la bonne nouvelle à Jérusalem ; élève-la, ne crains point. Dis aux villes de Juda : Voici votre Dieu, voici que le Seigneur Dieu vient avec puissance, et son bras dominera ; sa récompense est avec lui, et son œuvre est devant lui. Comme un pasteur il fera paître son troupeau ; il réunira les agneaux dans ses bras, et il les prendra dans son sein, le Seigneur notre Dieu.',
          origine_texte: 'source',
          origine_fr: 'fillion',
          revise: true,
          niveau: 'rubrique'
        },
        graduel: {
          reference: 'Psaume 79, 20 et 3',
          la: 'Dómine Deus virtútum, convérte nos : et osténde fáciem tuam, et salvi érimus.\n℣. Éxcita, Dómine, poténtiam tuam, et veni, ut salvos fácias nos.',
          fr: 'Seigneur, Dieu des armées, convertissez-nous ; montrez votre visage, et nous serons sauvés.\n℣. Réveillez, Seigneur, votre puissance, et venez, pour nous sauver.',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        oraison: {
          rubrique: 'Avant l’oraison : *Orémus. Flectámus génua. Leváte.*',
          la: 'Præsta, quǽsumus, omnípotens Deus : ut Fílii tui ventúra solémnitas, et præséntis nobis vitæ remédia cónferat, et prǽmia ætérna concédat.',
          fr: 'Faites, nous vous en prions, Dieu tout-puissant, que la solennité prochaine de votre Fils nous apporte les remèdes de la vie présente et nous accorde les récompenses éternelles.',
          conclusion: 'per-eundem',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      },
      {
        lecon: {
          reference: 'Isaïe 45, 1-8',
          titre_la: 'Léctio Isaíæ Prophétæ.',
          titre_fr: 'Lecture du prophète Isaïe.',
          la: 'Hæc dicit Dóminus christo meo Cyro, cuius apprehéndi déxteram, ut subíciam ante fáciem eius gentes, et dorsa regum vertam, et apériam coram eo iánuas, et portæ non claudéntur. Ego ante te ibo : et gloriósos terræ humiliábo : portas ǽreas cónteram, et vectes férreos confríngam. Et dabo tibi thesáuros abscónditos, et arcána secretórum : ut scias quia ego Dóminus, qui voco nomen tuum, Deus Israël. Propter servum meum Iacob, et Israël eléctum meum, et vocávi te nómine tuo : assimilávi te, et non cognovísti me. Ego Dóminus, et non est ámplius : extra me non est Deus : accínxi te, et non cognovísti me : ut sciant hi, qui ab ortu solis, et qui ab occidénte, quóniam absque me non est. Ego Dóminus, et non est alter, formans lucem, et creans ténebras, fáciens pacem, et creans malum : ego Dóminus fáciens ómnia hæc. Roráte, cæli, désuper, et nubes pluant iustum : aperiátur terra, et gérminet salvatórem : et iustítia oriátur simul : ego Dóminus creávi eum.',
          fr: 'Voici ce que dit le Seigneur à mon christ Cyrus, que j’ai pris par la main pour lui assujettir les nations, pour mettre les rois en fuite, pour ouvrir devant lui les portes sans qu’aucune lui soit fermée : J’irai devant toi, et j’humilierai les grands de la terre ; je romprai les portes d’airain, et je briserai les gonds de fer ; et je te donnerai des trésors cachés et des richesses enfouies dans le secret, afin que tu saches que je suis le Seigneur, qui t’ai appelé par ton nom, le Dieu d’Israël ; à cause de Jacob mon serviteur, et d’Israël mon élu, je t’ai appelé par ton nom ; j’ai tracé ton portrait, et tu ne m’as pas connu. Je suis le Seigneur, et il n’y en a pas d’autre ; hors de moi il n’y a pas de Dieu. Je t’ai ceint, et tu ne m’as pas connu ; afin que l’on sache, du lever du soleil au couchant, qu’il n’y a pas de Dieu hors de moi. Je suis le Seigneur, et il n’y en a pas d’autre. Je forme la lumière et je crée les ténèbres, je fais la paix et je crée les maux : je suis le Seigneur qui fais toutes ces choses. Cieux, répandez d’en haut votre rosée, et que les nuées fassent pleuvoir le juste ; que la terre s’ouvre, et qu’elle germe le sauveur, et que la justice naisse en même temps. Moi, le Seigneur, je l’ai créé.',
          origine_texte: 'source',
          origine_fr: 'fillion',
          niveau: 'rubrique'
        },
        graduel: {
          reference: 'Psaume 79, 3, 2 et 3',
          la: 'Éxcita, Dómine, poténtiam tuam, et veni, ut salvos fácias nos.\n℣. Qui regis Israël, inténde : qui dedúcis, velut ovem, Ioseph : qui sedes super Chérubim, appáre coram Ephraïm, Béniamin, et Manásse.',
          fr: 'Réveillez, Seigneur, votre puissance, et venez, pour nous sauver.\n℣. Vous qui gouvernez Israël, soyez attentif, vous qui conduisez Joseph comme une brebis ; vous qui siégez sur les Chérubins, paraissez devant Éphraïm, Benjamin et Manassé.',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        oraison: {
          rubrique: 'Avant l’oraison : *Orémus. Flectámus génua. Leváte.*',
          la: 'Preces pópuli tui, quǽsumus, Dómine, cleménter exáudi : ut, qui iuste pro peccátis nostris afflígimur, pietátis tuæ visitatióne consolémur :',
          fr: 'Exaucez avec clémence, nous vous en prions, Seigneur, les prières de votre peuple, afin que, justement affligés pour nos péchés, nous soyons consolés par la visite de votre bonté.',
          conclusion: 'qui-vivis',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      },
      {
        lecon: {
          rubrique: 'À la fin de cette leçon, on ne répond pas *Deo grátias* : l’hymne suit aussitôt.',
          reference: 'Daniel 3, 47-51',
          titre_la: 'Léctio Daniélis Prophétæ.',
          titre_fr: 'Lecture du prophète Daniel.',
          la: 'In diébus illis : Ángelus Dómini descéndit cum Azaría, et sóciis eius in fornácem : et excússit flammam ignis de fornáce, et fecit médium fornácis quasi ventum roris flantem. Flamma autem effundebátur super fornácem cúbitis quadragínta novem : et erúpit, et incéndit quos réperit iuxta fornácem de Chaldǽis minístros regis, qui eam incendébant. Et non tétigit eos omníno ignis, neque contristávit, nec quidquam moléstiæ íntulit. Tunc hi tres quasi ex uno ore laudábant, et glorificábant, et benedicébant Deum in fornáce, dicéntes :',
          fr: 'En ces jours-là, l’ange du Seigneur descendit auprès d’Azarias et de ses compagnons dans la fournaise, et il écarta les flammes et le feu de la fournaise, et il fit au milieu de la fournaise comme un vent de rosée qui soufflait. Or la flamme s’élevait quarante-neuf coudées de haut au-dessus de la fournaise ; et elle s’élança et brûla ceux des Chaldéens qu’elle trouva près de la fournaise, les serviteurs du roi qui l’attisaient. Et le feu ne les toucha nullement ; il ne les incommoda pas et ne leur causa aucune peine. Alors ces trois hommes, comme d’une seule bouche, louaient, glorifiaient et bénissaient Dieu dans la fournaise, en disant :',
          origine_texte: 'source',
          origine_fr: 'fillion',
          revise: true,
          niveau: 'rubrique'
        },
        hymne: {
          reference: 'Daniel 3, 52-56',
          la: 'Benedíctus es, Dómine Deus patrum nostrórum. Et laudábilis, et gloriósus in sǽcula.\nEt benedíctum nomen glóriæ tuæ, quod est sanctum. Et laudábile, et gloriósum in sǽcula.\nBenedíctus es in templo sancto glóriæ tuæ. Et laudábilis, et gloriósus in sǽcula.\nBenedíctus es super thronum sanctum regni tui. Et laudábilis, et gloriósus in sǽcula.\nBenedíctus es super sceptrum divinitátis tuæ. Et laudábilis, et gloriósus in sǽcula.\nBenedíctus es, qui sedes super Chérubim, íntuens abýssos. Et laudábilis, et gloriósus in sǽcula.\nBenedíctus es, qui ámbulas super pennas ventórum, et super undas maris. Et laudábilis, et gloriósus in sǽcula.\nBenedícant te omnes Ángeli, et Sancti tui. Et laudent te, et gloríficent in sǽcula.\nBenedícant te cæli, terra, mare, et ómnia quæ in eis sunt. Et laudent te et gloríficent in sǽcula.\nGlória Patri, et Fílio, et Spirítui Sancto. Et laudábili, et glorióso in sǽcula.\nSicut erat in princípio, et nunc, et semper : et in sǽcula sæculórum. Amen. Et laudábili, et glorióso in sǽcula.\nBenedíctus es, Dómine Deus patrum nostrórum. Et laudábilis, et gloriósus in sǽcula.',
          fr: 'Vous êtes béni, Seigneur, Dieu de nos pères. Et digne de louange, et glorieux dans les siècles.\nEt béni est le saint nom de votre gloire. Et digne de louange, et glorieux dans les siècles.\nVous êtes béni dans le saint temple de votre gloire. Et digne de louange, et glorieux dans les siècles.\nVous êtes béni sur le trône saint de votre royaume. Et digne de louange, et glorieux dans les siècles.\nVous êtes béni sur le sceptre de votre divinité. Et digne de louange, et glorieux dans les siècles.\nVous êtes béni, vous qui siégez sur les Chérubins et dont le regard pénètre les abîmes. Et digne de louange, et glorieux dans les siècles.\nVous êtes béni, vous qui marchez sur les ailes des vents et sur les flots de la mer. Et digne de louange, et glorieux dans les siècles.\nQue tous vos anges et vos saints vous bénissent. Et qu’ils vous louent et vous glorifient dans les siècles.\nQue les cieux, la terre, la mer et tout ce qu’ils renferment vous bénissent. Et qu’ils vous louent et vous glorifient dans les siècles.\nGloire au Père et au Fils, et au Saint-Esprit. Au Dieu digne de louange, et glorieux dans les siècles.\nComme il était au commencement, maintenant et toujours, et dans les siècles des siècles. Ainsi soit-il. Au Dieu digne de louange, et glorieux dans les siècles.\nVous êtes béni, Seigneur, Dieu de nos pères. Et digne de louange, et glorieux dans les siècles.',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        oraison: {
          rubrique: 'Avant l’oraison, *Dóminus vobíscum* et *Orémus*, sans *Flectámus génua*.',
          la: 'Deus, qui tribus púeris mitigásti flammas ígnium : concéde propítius ; ut nos fámulos tuos non exúrat flamma vitiórum.',
          fr: 'Ô Dieu, qui avez adouci pour les trois enfants les flammes du feu, accordez-nous, dans votre bonté, que la flamme des vices ne nous consume pas, nous vos serviteurs.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      }
    ],
    epitre: {
      reference: '2 Thessaloniciens 2, 1-8',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Thessalonicénses.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Thessaloniciens.',
      la: 'Fratres : Rogámus vos per advéntum Dómini nostri Iesu Christi, et nostræ congregatiónis in ipsum : ut non cito moveámini a vestro sensu, neque terreámini, neque per spíritum, neque per sermónem, neque per epístolam tamquam per nos missam, quasi instet dies Dómini. Ne quis vos sedúcat ullo modo : quóniam nisi vénerit discéssio primum, et revelátus fúerit homo peccáti, fílius perditiónis, qui adversátur, et extóllitur supra omne quod dícitur Deus, aut quod cólitur, ita ut in templo Dei sédeat osténdens se tamquam sit Deus. Non retinétis, quod cum adhuc essem apud vos, hæc dicébam vobis ? Et nunc quid detíneat scitis, ut revelétur in suo témpore. Nam mystérium iam operátur iniquitátis : tantum ut qui tenet nunc, téneat, donec de médio fiat. Et tunc revelábitur ille iníquus, quem Dóminus Iesus interfíciet spíritu oris sui, et déstruet illustratióne advéntus sui.',
      fr: 'Mes frères, nous vous conjurons, par l’avènement de Notre-Seigneur Jésus-Christ, et par notre réunion avec lui, de ne pas vous laisser facilement ébranler dans votre bon sens, et que vous ne soyez pas épouvantés, soit par quelque prophétie, soit par quelque parole ou quelque lettre qu’on prétendrait venir de nous, comme si le jour du Seigneur était proche. Que personne ne vous séduise en aucune manière ; car il faut que l’apostasie arrive auparavant, et qu’on ait vu paraître l’homme de péché, le fils de la perdition, l’adversaire qui s’élève au-dessus de tout ce qui est appelé Dieu, ou qui est adoré, jusqu’à s’asseoir dans le temple de Dieu, se faisant lui-même passer pour Dieu. Ne vous souvenez-vous pas que je vous ai dit ces choses, lorsque j’étais encore auprès de vous ? Et maintenant vous savez ce qui le retient, afin qu’il ne paraisse qu’en son temps. Car le mystère d’iniquité est actif déjà ; seulement il faut que celui qui le retient encore soit mis de côté. Et alors se manifestera cet impie, que le Seigneur Jésus tuera par le souffle de sa bouche, et qu’il détruira par l’éclat de son avènement.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    trait: {
      reference: 'Psaume 79, 2-3',
      la: 'Qui regis Israël, inténde : qui dedúcis, velut ovem, Ioseph.\n℣. Qui sedes super Chérubim, appáre coram Ephraïm, Béniamin, et Manásse.\n℣. Éxcita, Dómine, poténtiam tuam, et veni : ut salvos fácias nos.',
      fr: 'Vous qui gouvernez Israël, soyez attentif, vous qui conduisez Joseph comme une brebis.\n℣. Vous qui siégez sur les Chérubins, paraissez devant Éphraïm, Benjamin et Manassé.\n℣. Réveillez, Seigneur, votre puissance, et venez, pour nous sauver.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Luc 3, 1-6',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'Anno quintodécimo impérii Tibérii Cǽsaris, procuránte Póntio Piláto Iudǽam, tetrárcha autem Galilǽæ Heróde, Philíppo autem fratre eius tetrárcha Iturǽæ, et Trachonítidis regiónis, et Lysánia Abilínæ tetrárcha, sub princípibus sacerdótum Anna et Cáipha : factum est verbum Dómini super Ioánnem, Zacharíæ fílium, in desérto. Et venit in omnem regiónem Iordánis, prǽdicans baptísmum pæniténtiæ in remissiónem peccatórum, sicut scriptum est in libro sermónum Isaíæ prophétæ : Vox clamántis in desérto : Paráte viam Dómini : rectas fácite sémitas eius : omnis vallis implébitur : et omnis mons, et collis humiliábitur : et erunt prava in dirécta, et áspera in vias planas : et vidébit omnis caro salutáre Dei.',
      fr: 'La quinzième année du règne de Tibère César, Ponce Pilate étant gouverneur de la Judée ; Hérode, tétrarque de la Galilée ; Philippe, son frère, tétrarque de l’Iturée et de la province de Trachonite, et Lysanias, tétrarque de l’Abilène ; sous les grands prêtres Anne et Caïphe, la parole du Seigneur se fit entendre à Jean, fils de Zacharie, dans le désert. Et il vint dans toute la région du Jourdain, prêchant le baptême de pénitence pour la rémission des péchés, ainsi qu’il est écrit au livre des discours du prophète Isaïe : Voix de celui qui crie dans le désert : Préparez le chemin du Seigneur, rendez droits ses sentiers ; toute vallée sera comblée, et toute montagne et toute colline seront abaissées, ce qui est tortueux sera redressé, et ce qui est raboteux sera aplani ; et toute chair verra le salut de Dieu.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Zacharie 9, 9',
      la: 'Exsúlta satis, fília Sion, prǽdica, fília Ierúsalem : ecce, Rex tuus venit tibi sanctus, et salvátor.',
      fr: 'Réjouis-toi grandement, fille de Sion ; publie ta joie, fille de Jérusalem : voici que ton Roi vient à toi, saint et sauveur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Sacrifíciis præséntibus, quǽsumus, Dómine, placátus inténde : ut et devotióni nostræ profíciant, et salúti.',
      fr: 'Regardez favorablement, nous vous en prions, Seigneur, les sacrifices ici présents, afin qu’ils servent à notre dévotion et à notre salut.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 18, 6-7',
      la: 'Exsultávit ut gigas ad curréndam viam : a summo cælo egréssio eius, et occúrsus eius usque ad summum eius.',
      fr: 'Il s’est élancé comme un géant pour parcourir sa carrière : il part du plus haut du ciel, et sa course s’achève à l’autre sommet.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Quǽsumus, Dómine Deus noster : ut sacrosáncta mystéria, quæ pro reparatiónis nostræ munímine contulísti ; et præsens nobis remédium esse fácias, et futúrum.',
      fr: 'Nous vous en prions, Seigneur notre Dieu : les saints mystères que vous nous avez donnés pour protéger l’œuvre de notre rétablissement, faites qu’ils soient pour nous un remède dans le présent et dans l’avenir.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'dimanche-4-avent',
    titre_la: 'Domínica quarta Advéntus',
    titre_fr: 'Quatrième dimanche de l’Avent',
    station: 'aux Douze-Apôtres',
    preface: 'avent',
    introit: {
      reference: 'Isaïe 45, 8 ; Psaume 18, 2',
      la: 'Roráte, cæli, désuper, et nubes pluant iustum : aperiátur terra, et gérminet Salvatórem.\nPs. Cæli enárrant glóriam Dei : et ópera mánuum eius annúntiat firmaméntum.\n℣. Glória Patri.',
      fr: 'Cieux, répandez d’en haut votre rosée, et que les nuées fassent pleuvoir le juste ; que la terre s’ouvre, et qu’elle germe le Sauveur.\nPs. Les cieux racontent la gloire de Dieu, et le firmament annonce l’ouvrage de ses mains.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Éxcita, quǽsumus, Dómine, poténtiam tuam, et veni : et magna nobis virtúte succúrre ; ut per auxílium grátiæ tuæ, quod nostra peccáta præpédiunt, indulgéntia tuæ propitiatiónis accéleret :',
      fr: 'Réveillez, nous vous en prions, Seigneur, votre puissance, et venez ; secourez-nous par votre grande force, afin que, par l’aide de votre grâce, ce que retardent nos péchés, l’indulgence de votre miséricorde le hâte.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '1 Corinthiens 4, 1-5',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Corínthios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Corinthiens.',
      la: 'Fratres : Sic nos exístimet homo ut minístros Christi, et dispensatóres mysteriórum Dei. Hic iam quǽritur inter dispensatóres, ut fidélis quis inveniátur. Mihi autem pro mínimo est, ut a vobis iúdicer, aut ab humáno die : sed neque meípsum iúdico. Nihil enim mihi cónscius sum : sed non in hoc iustificátus sum : qui autem iúdicat me, Dóminus est. Ítaque nolíte ante tempus iudicáre, quoadúsque véniat Dóminus : qui et illuminábit abscóndita tenebrárum, et manifestábit consília córdium : et tunc laus erit unicuíque a Deo.',
      fr: 'Mes frères, que les hommes nous regardent comme les ministres du Christ et les dispensateurs des mystères de Dieu. Or ce qu’on demande des dispensateurs, c’est qu’ils soient trouvés fidèles. Pour moi, je me mets fort peu en peine d’être jugé par vous, ou par un tribunal humain ; mais je ne me juge pas non plus moi-même. Car ma conscience ne me reproche rien, mais je ne suis pas justifié pour cela ; celui qui me juge, c’est le Seigneur. C’est pourquoi ne jugez point avant le temps, jusqu’à ce que vienne le Seigneur, qui mettra en lumière les choses cachées dans les ténèbres, et qui manifestera les desseins des cœurs ; et alors chacun recevra de Dieu la louange qui lui sera due.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 144, 18 et 21',
      la: 'Prope est Dóminus ómnibus invocántibus eum : ómnibus qui ínvocant eum in veritáte.\n℣. Laudem Dómini loquétur os meum : et benedícat omnis caro nomen sanctum eius.',
      fr: 'Le Seigneur est proche de tous ceux qui l’invoquent, de tous ceux qui l’invoquent en vérité.\n℣. Ma bouche dira la louange du Seigneur ; et que toute chair bénisse son saint nom.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      rubrique: 'Aux féries de l’Avent où l’on reprend cette messe, on dit le graduel seul, sans l’*Allelúia* ni son verset.',
      la: 'Allelúia, allelúia.\n℣. Veni, Dómine, et noli tardáre : reláxa facínora plebis tuæ Israël. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Venez, Seigneur, et ne tardez pas ; remettez les fautes d’Israël, votre peuple. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: { renvoi: 'quatre-temps-avent-samedi' },
    offertoire: {
      reference: 'Luc 1, 28',
      la: 'Ave, María, grátia plena : Dóminus tecum : benedícta tu in muliéribus, et benedíctus fructus ventris tui.',
      fr: 'Je vous salue, Marie, pleine de grâce : le Seigneur est avec vous ; vous êtes bénie entre les femmes, et le fruit de vos entrailles est béni.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: { renvoi: 'quatre-temps-avent-samedi' },
    communion: {
      reference: 'Isaïe 7, 14',
      la: 'Ecce, Virgo concípiet et páriet fílium : et vocábitur nomen eius Emmánuel.',
      fr: 'Voici que la Vierge concevra et enfantera un fils, et son nom sera Emmanuel.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Sumptis munéribus, quǽsumus, Dómine : ut cum frequentatióne mystérii, crescat nostræ salútis efféctus.',
      fr: 'Après avoir reçu vos dons, nous vous prions, Seigneur, qu’avec la fréquentation de ce mystère croisse l’effet de notre salut.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'vigile-noel',
    titre_la: 'In Vigília Nativitátis Dómini',
    titre_fr: 'Vigile de Noël',
    station: 'à Sainte-Marie-Majeure',
    preface: 'avent',
    rubrique: 'Si la vigile tombe un dimanche, toute la messe est de la vigile, et l’on dit le *Credo*.',
    introit: {
      reference: 'Exode 16, 6-7 ; Psaume 23, 1',
      la: 'Hódie sciétis, quia véniet Dóminus, et salvábit nos : et mane vidébitis glóriam eius.\nPs. Dómini est terra, et plenitúdo eius : orbis terrárum, et univérsi, qui hábitant in eo.\n℣. Glória Patri.',
      fr: 'Aujourd’hui vous saurez que le Seigneur viendra, et qu’il nous sauvera ; et au matin vous verrez sa gloire.\nPs. Au Seigneur est la terre, et tout ce qu’elle renferme ; le globe de la terre, et tous ceux qui l’habitent.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui nos redemptiónis nostræ ánnua exspectatióne lætíficas : præsta ; ut Unigénitum tuum, quem Redemptórem læti suscípimus, veniéntem quoque iúdicem secúri videámus, Dóminum nostrum Iesum Christum Fílium tuum :',
      fr: 'Ô Dieu, qui nous réjouissez par l’attente annuelle de notre rédemption, faites que, recevant avec joie votre Fils unique comme Rédempteur, nous le voyions aussi sans crainte venir comme juge, Notre-Seigneur Jésus-Christ, votre Fils.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Romains 1, 1-6',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Romános.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Romains.',
      la: 'Paulus, servus Iesu Christi, vocátus Apóstolus, segregátus in Evangélium Dei, quod ante promíserat per prophétas suos in Scriptúris sanctis de Fílio suo, qui factus est ei ex sémine David secúndum carnem : qui prædestinátus est Fílius Dei in virtúte secúndum spíritum sanctificatiónis ex resurrectióne mortuórum Iesu Christi Dómini nostri : per quem accépimus grátiam, et apostolátum ad obediéndum fídei in ómnibus géntibus pro nómine eius, in quibus estis et vos vocáti Iesu Christi Dómini nostri.',
      fr: 'Paul, serviteur de Jésus-Christ, appelé apôtre, mis à part pour l’Évangile de Dieu, que Dieu avait promis auparavant par ses prophètes dans les saintes Écritures touchant son Fils, qui lui est né de la race de David, selon la chair ; qui a été prédestiné comme Fils de Dieu avec puissance, selon l’esprit de sainteté, par sa résurrection d’entre les morts ; Jésus-Christ notre Seigneur ; par qui nous avons reçu la grâce et l’apostolat, pour faire obéir à la foi toutes les nations, en son nom ; au rang desquelles vous êtes aussi, ayant été appelés par Jésus-Christ notre Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Exode 16, 6-7 ; Psaume 79, 2-3',
      la: 'Hódie sciétis, quia véniet Dóminus, et salvábit nos : et mane vidébitis glóriam eius.\n℣. Qui regis Israël, inténde : qui dedúcis, velut ovem, Ioseph : qui sedes super Chérubim, appáre coram Ephraïm, Béniamin, et Manásse.',
      fr: 'Aujourd’hui vous saurez que le Seigneur viendra, et qu’il nous sauvera ; et au matin vous verrez sa gloire.\n℣. Vous qui gouvernez Israël, soyez attentif, vous qui conduisez Joseph comme une brebis ; vous qui siégez sur les Chérubins, paraissez devant Éphraïm, Benjamin et Manassé.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      rubrique: 'On ne dit l’*Allelúia* et son verset que si la vigile tombe un dimanche.',
      la: 'Allelúia, allelúia.\n℣. Crástina die delébitur iníquitas terræ : et regnábit super nos Salvátor mundi. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Demain l’iniquité de la terre sera effacée, et le Sauveur du monde régnera sur nous. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 1, 18-21',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'Cum esset desponsáta mater Iesu María Ioseph, ántequam convenírent, invénta est in útero habens de Spíritu Sancto. Ioseph autem vir eius, cum esset iustus, et nollet eam tradúcere, vóluit occúlte dimíttere eam. Hæc autem eo cogitánte, ecce, Ángelus Dómini appáruit in somnis ei, dicens : Ioseph, fili David, noli timére accípere Maríam cóniugem tuam : quod enim in ea natum est, de Spíritu Sancto est. Páriet autem fílium, et vocábis nomen eius Iesum : ipse enim salvum fáciet pópulum suum a peccátis eórum.',
      fr: 'Marie, mère de Jésus, étant fiancée à Joseph, avant qu’ils habitassent ensemble, il se trouva qu’elle avait conçu du Saint-Esprit. Mais Joseph, son époux, étant un homme juste, et ne voulant pas la diffamer, résolut de la renvoyer secrètement. Et comme il y pensait, voici qu’un ange du Seigneur lui apparut en songe, disant : Joseph, fils de David, ne crains pas de prendre avec toi Marie, ton épouse ; car ce qui est né en elle vient du Saint-Esprit. Elle enfantera un fils, et tu lui donneras le nom de Jésus ; car il sauvera son peuple de ses péchés.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 23, 7',
      la: 'Tóllite portas, príncipes, vestras : et elevámini, portæ æternáles, et introíbit Rex glóriæ.',
      fr: 'Levez vos portes, ô princes ; et vous, portes éternelles, élevez-vous, et le Roi de gloire entrera.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Da nobis, quǽsumus, omnípotens Deus : ut, sicut adoránda Fílii tui natalícia prævenímus, sic eius múnera capiámus sempitérna gaudéntes :',
      fr: 'Accordez-nous, nous vous en prions, Dieu tout-puissant, que, de même que nous devançons la naissance adorable de votre Fils, ainsi nous recevions dans la joie ses dons éternels.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Isaïe 40, 5',
      la: 'Revelábitur glória Dómini : et vidébit omnis caro salutáre Dei nostri.',
      fr: 'La gloire du Seigneur se révélera, et toute chair verra le salut de notre Dieu.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Da nobis, quǽsumus, Dómine : unigéniti Fílii tui recensíta nativitáte respiráre ; cuius cælésti mystério páscimur et potámur.',
      fr: 'Accordez-nous, nous vous en prions, Seigneur, de respirer en célébrant de nouveau la naissance de votre Fils unique, dont le mystère céleste est notre nourriture et notre breuvage.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
