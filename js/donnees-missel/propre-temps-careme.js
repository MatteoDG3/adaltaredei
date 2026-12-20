/* =========================================================================
   propre-temps-careme.js — Propre de la messe : temps du Carême
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_TEMPS_CAREME = [
  {
    code: 'careme-1-lundi',
    titre_la: 'Féria secúnda post Domínicam primam Quadragésimæ',
    titre_fr: 'Lundi de la première semaine de Carême',
    station: 'à Saint-Pierre-aux-Liens',
    preface: 'careme',
    introit: {
      reference: 'Psaume 122, 2 et 1',
      la: 'Sicut óculi servórum in mánibus dominórum suórum : ita óculi nostri ad Dóminum Deum nostrum, donec misereátur nobis : miserére nobis, Dómine, miserére nobis.\nPs. Ad te levávi óculos meos : qui hábitas in cælis.\n℣. Glória Patri.',
      fr: 'Comme les yeux des serviteurs sont fixés sur les mains de leurs maîtres, ainsi nos yeux sont tournés vers le Seigneur notre Dieu, jusqu’à ce qu’il ait pitié de nous. Ayez pitié de nous, Seigneur, ayez pitié de nous.\nPs. J’ai levé les yeux vers vous, qui habitez dans les cieux.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Convérte nos, Deus salutáris noster : et, ut nobis ieiúnium quadragesimále profíciat, mentes nostras cæléstibus ínstrue disciplínis.',
      fr: 'Convertissez-nous, Dieu notre Sauveur, et, pour que le jeûne du Carême nous soit profitable, instruisez nos âmes par les enseignements célestes.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Ézéchiel 34, 11-16',
      titre_la: 'Léctio Ezechiélis Prophétæ.',
      titre_fr: 'Lecture du prophète Ézéchiel.',
      la: 'Hæc dicit Dóminus Deus : Ecce, ego ipse requíram oves meas, et visitábo eas. Sicut vísitat pastor gregem suum in die, quando fúerit in médio óvium suárum dissipatárum : sic visitábo oves meas, et liberábo eas de ómnibus locis, in quibus dispérsæ fúerant in die nubis et calíginis. Et edúcam eas de pópulis, et congregábo eas de terris, et indúcam eas in terram suam : et pascam eas in móntibus Israël, in rivis, et in cunctis sédibus terræ. In páscuis ubérrimis pascam eas, et in móntibus excélsis Israël erunt páscua eárum : ibi requiéscent in herbis viréntibus, et in páscuis pínguibus pascéntur super montes Israël. Ego pascam oves meas, et ego eas accubáre fáciam, dicit Dóminus Deus. Quod períerat, requíram ; et quod abiéctum erat, redúcam ; et quod confráctum fúerat, alligábo ; et quod infírmum fúerat, consolidábo ; et quod pingue et forte, custódiam : et pascam illas in iudício, dicit Dóminus omnípotens.',
      fr: 'Ainsi parle le Seigneur Dieu : Voici, je chercherai moi-même mes brebis, et je les visiterai. Comme un pasteur visite son troupeau lorsqu’il se trouve au milieu de ses brebis dispersées, ainsi je visiterai mes brebis, et je les délivrerai de tous les lieux où elles avaient été dispersées au jour du nuage et de l’obscurité. Je les retirerai d’entre les peuples, je les rassemblerai de divers pays, et je les ferai revenir dans leur propre pays, et je les ferai paître sur les montagnes d’Israël, le long des ruisseaux et dans tous les lieux habités du pays. Je les ferai paître dans les pâturages les plus fertiles ; les hautes montagnes d’Israël seront le lieu de leur pâture ; elles s’y reposeront sur les herbes verdoyantes, et elles paîtront sur les montagnes d’Israël en de gras pâturages. Je ferai moi-même paître mes brebis, et je les ferai moi-même reposer, dit le Seigneur Dieu. Je chercherai ce qui était perdu, je ramènerai ce qui était égaré, je panserai ce qui était blessé, je fortifierai ce qui était faible, et je conserverai ce qui était gras et fort, et je les ferai paître avec justice, dit le Seigneur tout-puissant.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 83, 10 et 9',
      la: 'Protéctor noster, áspice, Deus, et réspice super servos tuos.\n℣. Dómine Deus virtútum, exáudi preces servórum tuórum.',
      fr: 'Ô Dieu, notre protecteur, regardez, et jetez les yeux sur vos serviteurs.\n℣. Seigneur, Dieu des armées, exaucez les prières de vos serviteurs.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      reference: 'Psaume 102, 10 ; Psaume 78, 8-9',
      la: 'Dómine, non secúndum peccáta nostra, quæ fécimus nos : neque secúndum iniquitátes nostras retríbuas nobis.\n℣. Dómine, ne memíneris iniquitátum nostrárum antiquárum : cito antícipent nos misericórdiæ tuæ, quia páuperes facti sumus nimis. ({Hic genuflectitur})\n℣. Ádiuva nos, Deus salutáris noster : et propter glóriam nóminis tui, Dómine, líbera nos : et propítius esto peccátis nostris, propter nomen tuum.',
      fr: 'Seigneur, ne nous rendez pas selon les péchés que nous avons commis, ni selon nos iniquités.\n℣. Seigneur, ne vous souvenez pas de nos anciennes iniquités ; que vos miséricordes nous préviennent sans tarder, car nous sommes devenus bien pauvres. ({On fléchit le genou})\n℣. Aidez-nous, ô Dieu notre Sauveur ; et pour la gloire de votre nom, Seigneur, délivrez-nous ; et soyez propice à nos péchés, à cause de votre nom.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 25, 31-46',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Cum vénerit Fílius hóminis in maiestáte sua, et omnes Ángeli cum eo, tunc sedébit super sedem maiestátis suæ : et congregabúntur ante eum omnes gentes, et separábit eos ab ínvicem, sicut pastor ségregat oves ab hædis : et státuet oves quidem a dextris suis, hædos autem a sinístris. Tunc dicet Rex his, qui a dextris eius erunt : Veníte, benedícti Patris mei, possidéte parátum vobis regnum a constitutióne mundi. Esurívi enim, et dedístis mihi manducáre : sitívi, et dedístis mihi bíbere : hospes eram, et collegístis me : nudus, et cooperuístis me : infírmus, et visitástis me : in cárcere eram, et venístis ad me. Tunc respondébunt ei iusti, dicéntes : Dómine, quando te vídimus esuriéntem, et pávimus te : sitiéntem, et dédimus tibi potum ? quando autem te vídimus hóspitem, et collégimus te : aut nudum, et cooperúimus te ? aut quando te vídimus infírmum, aut in cárcere, et vénimus ad te ? Et respóndens Rex, dicet illis : Amen dico vobis : quámdiu fecístis uni ex his frátribus meis mínimis, mihi fecístis. Tunc dicet et his, qui a sinístris erunt : Discédite a me, maledícti, in ignem ætérnum, qui parátus est diábolo, et ángelis eius. Esurívi enim, et non dedístis mihi manducáre : sitívi, et non dedístis mihi potum : hospes eram, et non collegístis me : nudus, et non cooperuístis me : infírmus, et in cárcere, et non visitástis me. Tunc respondébunt ei et ipsi, dicéntes : Dómine, quando te vídimus esuriéntem, aut sitiéntem, aut hóspitem, aut nudum, aut infírmum, aut in cárcere, et non ministrávimus tibi ? Tunc respondébit illis, dicens : Amen dico vobis : Quámdiu non fecístis uni de minóribus his, nec mihi fecístis. Et ibunt hi in supplícium ætérnum : iusti autem in vitam ætérnam.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Lorsque le Fils de l’homme viendra dans sa majesté, avec tous les anges, il s’assiéra sur le trône de sa majesté. Toutes les nations seront assemblées devant lui ; et il séparera les uns d’avec les autres, comme le berger sépare les brebis d’avec les boucs ; et il placera les brebis à sa droite, et les boucs à sa gauche. Alors le Roi dira à ceux qui seront à sa droite : Venez, les bénis de mon Père, possédez le royaume qui vous a été préparé dès l’établissement du monde. Car j’ai eu faim, et vous m’avez donné à manger ; j’ai eu soif, et vous m’avez donné à boire ; j’étais sans asile, et vous m’avez recueilli ; j’étais nu, et vous m’avez vêtu ; j’étais malade, et vous m’avez visité ; j’étais en prison, et vous êtes venus à moi. Alors les justes lui répondront : Seigneur, quand est-ce que nous vous avons vu avoir faim, et que nous vous avons donné à manger ; avoir soif, et que nous vous avons donné à boire ? Quand est-ce que nous vous avons vu sans asile, et que nous vous avons recueilli ; ou nu, et que nous vous avons vêtu ? Ou quand est-ce que nous vous avons vu malade ou en prison, et que nous sommes venus à vous ? Et le Roi leur dira : En vérité, je vous le dis, toutes les fois que vous l’avez fait à l’un de ces plus petits d’entre mes frères, c’est à moi que vous l’avez fait. Il dira ensuite à ceux qui seront à gauche : Retirez-vous de moi, maudits, allez au feu éternel, qui a été préparé pour le diable et pour ses anges. Car j’ai eu faim, et vous ne m’avez pas donné à manger ; j’ai eu soif, et vous ne m’avez pas donné à boire ; j’étais sans asile, et vous ne m’avez pas recueilli ; j’étais nu, et vous ne m’avez pas vêtu ; j’étais malade et en prison, et vous ne m’avez pas visité. Alors ils lui répondront, eux aussi : Seigneur, quand est-ce que nous vous avons vu avoir faim, ou avoir soif, ou sans asile, ou nu, ou malade, ou en prison, et que nous ne vous avons pas assisté ? Alors il leur répondra : En vérité, je vous le dis, toutes les fois que vous ne l’avez pas fait à l’un de ces plus petits, c’est à moi que vous ne l’avez pas fait. Et ceux-ci iront au supplice éternel, mais les justes à la vie éternelle.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 118, 18, 26 et 73',
      la: 'Levábo óculos meos, et considerábo mirabília tua, Dómine, ut dóceas me iustítias tuas : da mihi intelléctum, et discam mandáta tua.',
      fr: 'Je lèverai les yeux, et je considérerai vos merveilles, Seigneur, afin que vous m’enseigniez vos justices ; donnez-moi l’intelligence, et j’apprendrai vos commandements.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Múnera tibi, Dómine, obláta sanctífica : nosque a peccatórum nostrórum máculis emúnda.',
      fr: 'Sanctifiez, Seigneur, les dons qui vous sont offerts, et purifiez-nous des souillures de nos péchés.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Matthieu 25, 40 et 34',
      la: 'Amen dico vobis : quod uni ex mínimis meis fecístis, mihi fecístis : veníte, benedícti Patris mei, possidéte parátum vobis regnum ab inítio sǽculi.',
      fr: 'En vérité, je vous le dis : ce que vous avez fait à l’un des plus petits d’entre les miens, c’est à moi que vous l’avez fait ; venez, les bénis de mon Père, possédez le royaume qui vous a été préparé dès le commencement du monde.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Salutáris tui, Dómine, múnere satiáti, súpplices exorámus : ut, cuius lætámur gustu, renovémur efféctu.',
      fr: 'Rassasiés du don de votre salut, Seigneur, nous vous supplions humblement de nous renouveler par l’effet de ce dont le goût nous réjouit.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    oraison_sur_peuple: {
      rubrique: 'Le prêtre dit : *Orémus. Humiliáte cápita vestra Deo.*',
      la: 'Absólve, quǽsumus, Dómine, nostrórum víncula peccatórum : et, quidquid pro eis merémur, propitiátus avérte.',
      fr: 'Rompez, nous vous en prions, Seigneur, les liens de nos péchés, et, dans votre miséricorde, détournez de nous tout ce que nous méritons pour eux.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
