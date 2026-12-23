/* =========================================================================
   propre-saints-novembre.js — Propre de la messe : fêtes des saints de novembre
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_SAINTS_NOVEMBRE = [
  {
    code: '11-02-defunts-1',
    titre_la: 'In Commemoratióne ómnium Fidélium Defunctórum, ad primam Missam',
    titre_fr: 'Commémoraison de tous les fidèles défunts, première messe',
    preface: 'defunts',
    rubrique: 'Le 2 novembre, ou le 3 si le 2 est un dimanche. Tout prêtre peut célébrer ce jour-là trois messes ; celui qui n’en célèbre qu’une dit la première, et c’est aussi elle que l’on prend pour la messe chantée. Le prêtre qui célèbre les trois messes à la suite n’est tenu de dire la séquence qu’à la messe principale ou, à défaut, à la première ; il peut l’omettre aux autres, si elles ne sont pas chantées. Cette première messe se dit aussi pour un Pape, un cardinal, un évêque ou un prêtre défunt, avec les oraisons propres données à la messe quotidienne des défunts.',
    introit: {
      rubrique: 'On ne dit pas le *Glória Patri* ; après le verset du psaume, on reprend l’antienne *Réquiem ætérnam*.',
      reference: '4 Esdras 2, 34 et 35 ; Psaume 64, 2-3',
      la: 'Réquiem ætérnam dona eis, Dómine : et lux perpétua lúceat eis.\nPs. Te decet hymnus, Deus, in Sion, et tibi reddétur votum in Ierúsalem : exáudi oratiónem meam, ad te omnis caro véniet.',
      fr: 'Donnez-leur, Seigneur, le repos éternel, et que la lumière éternelle les éclaire.\nPs. À vous, ô Dieu, convient la louange dans Sion ; à vous on rendra des vœux dans Jérusalem : exaucez ma prière ; toute chair viendra à vous.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Fidélium, Deus, ómnium cónditor et redémptor : animábus famulórum, famularúmque tuárum remissiónem cunctórum tríbue peccatórum ; ut indulgéntiam, quam semper optavérunt, piis supplicatiónibus consequántur :',
      fr: 'Ô Dieu, Créateur et Rédempteur de tous les fidèles, accordez aux âmes de vos serviteurs et de vos servantes la rémission de tous leurs péchés ; afin qu’elles obtiennent, par nos pieuses supplications, le pardon qu’elles ont toujours désiré.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '1 Corinthiens 15, 51-57',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Corínthios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Corinthiens.',
      la: 'Fratres : Ecce, mystérium vobis dico : Omnes quidem resurgémus, sed non omnes immutábimur. In moménto, in ictu óculi, in novíssima tuba : canet enim tuba, et mórtui resúrgent incorrúpti : et nos immutábimur. Opórtet enim corruptíbile hoc indúere incorruptiónem : et mortále hoc indúere immortalitátem. Cum autem mortále hoc indúerit immortalitátem, tunc fiet sermo, qui scriptus est : Absórpta est mors in victória. Ubi est, mors, victória tua ? ubi est, mors, stímulus tuus ? Stímulus autem mortis peccátum est : virtus vero peccáti lex. Deo autem grátias, qui dedit nobis victóriam per Dóminum nostrum Iesum Christum.',
      fr: 'Mes frères, voici un mystère que je vais vous dire : Nous ressusciterons tous, mais nous ne serons pas tous transformés. En un moment, en un clin d’œil, au son de la dernière trompette (car la trompette sonnera), les morts ressusciteront incorruptibles, et nous serons transformés. Car il faut que ce corps corruptible revête l’incorruptibilité, et que ce corps mortel revête l’immortalité. Et quand ce corps mortel aura revêtu l’immortalité, alors s’accomplira cette parole de l’Écriture : La mort a été absorbée dans la victoire. Où est, ô mort, ta victoire ? où est, ô mort, ton aiguillon ? Or l’aiguillon de la mort, c’est le péché ; et la force du péché, c’est la loi. Mais grâces soient rendues à Dieu, qui nous a donné la victoire par notre Seigneur Jésus-Christ.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: '4 Esdras 2, 34 et 35 ; Psaume 111, 7',
      la: 'Réquiem ætérnam dona eis, Dómine : et lux perpétua lúceat eis.\n℣. In memória ætérna erit iustus : ab auditióne mala non timébit.',
      fr: 'Donnez-leur, Seigneur, le repos éternel, et que la lumière éternelle les éclaire.\n℣. La mémoire du juste sera éternelle : il ne craindra pas d’entendre une parole mauvaise.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      la: 'Absólve, Dómine, ánimas ómnium Fidélium defunctórum ab omni vínculo delictórum.\n℣. Et grátia tua illis succurrénte, mereántur evádere iudícium ultiónis.\n℣. Et lucis ætérnæ beatitúdine pérfrui.',
      fr: 'Délivrez, Seigneur, les âmes de tous les fidèles défunts de tous les liens de leurs péchés.\n℣. Et, avec le secours de votre grâce, qu’elles méritent d’échapper au jugement de votre vengeance.\n℣. Et de jouir de la béatitude de la lumière éternelle.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    sequence: {
      la: 'Dies iræ, dies illa, | Solvet sæclum in favílla : | Teste David cum Sibýlla.\nQuantus tremor est futúrus, | Quando iudex est ventúrus, | Cuncta stricte discussúrus !\nTuba mirum spargens sonum | Per sepúlcra regiónum, | Coget omnes ante thronum.\nMors stupébit, et natúra, | Cum resúrget creatúra, | Iudicánti responsúra.\nLiber scriptus proferétur, | In quo totum continétur, | Unde mundus iudicétur.\nIudex ergo cum sedébit, | Quidquid latet, apparébit : | Nil inúltum remanébit.\nQuid sum miser tunc dictúrus ? | Quem patrónum rogatúrus, | Cum vix iustus sit secúrus ?\nRex treméndæ maiestátis, | Qui salvándos salvas gratis, | Salva me, fons pietátis.\nRecordáre, Iesu pie, | Quod sum causa tuæ viæ : | Ne me perdas illa die.\nQuærens me, sedísti lassus : | Redemísti Crucem passus : | Tantus labor non sit cassus.\nIuste iudex ultiónis, | Donum fac remissiónis | Ante diem ratiónis.\nIngemísco, tamquam reus : | Culpa rubet vultus meus : | Supplicánti parce, Deus.\nQui Maríam absolvísti, | Et latrónem exaudísti, | Mihi quoque spem dedísti.\nPreces meæ non sunt dignæ : | Sed tu bonus fac benígne, | Ne perénni cremer igne.\nInter oves locum præsta, | Et ab hædis me sequéstra, | Státuens in parte dextra.\nConfutátis maledíctis, | Flammis ácribus addíctis : | Voca me cum benedíctis.\nOro supplex, et acclínis, | Cor contrítum quasi cinis : | Gere curam mei finis.\nLacrimósa dies illa, | Qua resúrget ex favílla, | Iudicándus homo reus.\nHuic ergo parce, Deus : | Pie Iesu Dómine, | Dona eis réquiem. Amen.',
      fr: 'Jour de colère que ce jour-là, | Où le monde sera réduit en cendres, | Selon le témoignage de David et de la Sibylle.\nQuelle terreur alors, | Quand le juge viendra | Tout examiner avec rigueur !\nLa trompette, répandant son appel merveilleux | Sur les tombeaux de toutes les contrées, | Rassemblera tous les hommes devant le trône.\nLa mort et la nature seront dans la stupeur, | Quand la créature ressuscitera | Pour répondre à son juge.\nLe livre écrit sera apporté, | Où tout est contenu, | D’après quoi le monde sera jugé.\nQuand donc le juge siégera, | Tout ce qui est caché paraîtra, | Rien ne demeurera impuni.\nQue dirai-je alors, misérable que je suis ? | Quel protecteur invoquerai-je, | Quand le juste lui-même sera à peine en sûreté ?\nRoi d’une majesté redoutable, | Qui sauvez par grâce ceux qui doivent être sauvés, | Sauvez-moi, source de bonté.\nSouvenez-vous, ô bon Jésus, | Que je suis la cause de votre venue : | Ne me perdez pas en ce jour.\nEn me cherchant, vous vous êtes assis de fatigue, | Vous m’avez racheté en souffrant la Croix : | Que tant de peine ne soit pas perdue.\nJuste juge des châtiments, | Accordez-moi le don du pardon | Avant le jour des comptes.\nJe gémis comme un coupable, | La honte de ma faute colore mon visage : | Épargnez, ô Dieu, celui qui vous supplie.\nVous qui avez absous Marie | Et exaucé le larron, | À moi aussi vous avez donné l’espérance.\nMes prières ne sont pas dignes d’être exaucées, | Mais vous, qui êtes bon, faites dans votre bonté | Que je ne brûle pas dans le feu éternel.\nDonnez-moi une place parmi les brebis, | Séparez-moi des boucs, | En me plaçant à votre droite.\nQuand les maudits seront confondus | Et livrés aux flammes dévorantes, | Appelez-moi avec les bénis.\nSuppliant et prosterné, je vous prie, | Le cœur broyé comme de la cendre : | Prenez soin de ma fin.\nJour de larmes que ce jour-là, | Où, de la cendre, ressuscitera, | Pour être jugé, l’homme coupable.\nÉpargnez-le donc, ô Dieu : | Doux Jésus, Seigneur, | Donnez-leur le repos. Ainsi soit-il.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Jean 5, 25-29',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Dixit Iesus turbis Iudæórum : Amen, amen dico vobis, quia venit hora, et nunc est, quando mórtui áudient vocem Fílii Dei : et qui audíerint, vivent. Sicut enim Pater habet vitam in semetípso, sic dedit et Fílio habére vitam in semetípso : et potestátem dedit ei iudícium fácere, quia Fílius hóminis est. Nolíte mirári hoc, quia venit hora, in qua omnes, qui in monuméntis sunt, áudient vocem Fílii Dei : et procédent, qui bona fecérunt, in resurrectiónem vitæ : qui vero mala egérunt, in resurrectiónem iudícii.',
      fr: 'En ce temps-là, Jésus dit aux foules des Juifs : En vérité, en vérité, je vous le dis, l’heure vient, et elle est déjà venue, où les morts entendront la voix du Fils de Dieu, et ceux qui l’auront entendue vivront. Car, comme le Père a la vie en lui-même, ainsi il a donné également au Fils d’avoir la vie en lui-même ; et il lui a donné le pouvoir d’exercer un jugement, parce qu’il est le Fils de l’homme. Ne vous étonnez pas de cela ; car l’heure vient où tous ceux qui sont dans les sépulcres entendront la voix du Fils de Dieu ; et ceux qui auront fait le bien en sortiront pour la résurrection de la vie ; mais ceux qui auront fait le mal en sortiront pour la résurrection du jugement.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      la: 'Dómine Iesu Christe, Rex glóriæ, líbera ánimas ómnium Fidélium defunctórum de pænis inférni, et de profúndo lacu : líbera eas de ore leónis, ne absórbeat eas tártarus, ne cadant in obscúrum : sed sígnifer sanctus Míchaël repræséntet eas in lucem sanctam : Quam olim Abrahæ promisísti, et sémini eius.\n℣. Hóstias et preces tibi, Dómine, laudis offérimus : tu súscipe pro animábus illis, quarum hódie memóriam fácimus : fac eas, Dómine, de morte transíre ad vitam.\nQuam olim Abrahæ promisísti, et sémini eius.',
      fr: 'Seigneur Jésus-Christ, Roi de gloire, délivrez les âmes de tous les fidèles défunts des peines de l’enfer et de l’abîme sans fond ; délivrez-les de la gueule du lion, que l’enfer ne les engloutisse pas, qu’elles ne tombent pas dans les ténèbres ; mais que saint Michel, le porte-étendard, les introduise dans la sainte lumière, que vous avez promise autrefois à Abraham et à sa descendance.\n℣. Nous vous offrons, Seigneur, le sacrifice et les prières de notre louange : recevez-les pour les âmes dont nous faisons mémoire aujourd’hui ; faites-les, Seigneur, passer de la mort à la vie,\nQue vous avez promise autrefois à Abraham et à sa descendance.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Hóstias, quǽsumus, Dómine, quas tibi pro animábus famulórum, famularúmque tuárum offérimus, propitiátus inténde : ut, quibus fídei christiánæ méritum contulísti, dones et prǽmium.',
      fr: 'Regardez avec bonté, nous vous en prions, Seigneur, les hosties que nous vous offrons pour les âmes de vos serviteurs et de vos servantes ; et, leur ayant donné le mérite de la foi chrétienne, donnez-leur-en aussi la récompense.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: '4 Esdras 2, 35 et 34',
      la: 'Lux ætérna lúceat eis, Dómine : Cum Sanctis tuis in ætérnum : quia pius es.\n℣. Réquiem ætérnam dona eis, Dómine : et lux perpétua lúceat eis.\nCum Sanctis tuis in ætérnum : quia pius es.',
      fr: 'Que la lumière éternelle les éclaire, Seigneur, avec vos Saints, à jamais, car vous êtes bon.\n℣. Donnez-leur, Seigneur, le repos éternel, et que la lumière éternelle les éclaire.\nAvec vos Saints, à jamais, car vous êtes bon.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Animábus, quǽsumus, Dómine, famulórum, famularúmque tuárum orátio profíciat supplicántium : ut eas et a peccátis ómnibus éxuas, et tuæ redemptiónis fácias esse partícipes :',
      fr: 'Que la prière de ceux qui vous supplient profite, nous vous en prions, Seigneur, aux âmes de vos serviteurs et de vos servantes ; délivrez-les de tous leurs péchés, et faites qu’elles aient part à votre rédemption.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '11-02-defunts-2',
    titre_la: 'In Commemoratióne ómnium Fidélium Defunctórum, ad secúndam Missam',
    titre_fr: 'Commémoraison de tous les fidèles défunts, deuxième messe',
    preface: 'defunts',
    rubrique: 'Le 2 novembre, ou le 3 si le 2 est un dimanche.',
    introit: {
      rubrique: 'On ne dit pas le *Glória Patri* ; après le verset du psaume, on reprend l’antienne *Réquiem ætérnam*.',
      reference: '4 Esdras 2, 34 et 35 ; Psaume 64, 2-3',
      la: 'Réquiem ætérnam dona eis, Dómine : et lux perpétua lúceat eis.\nPs. Te decet hymnus, Deus, in Sion, et tibi reddétur votum in Ierúsalem : exáudi oratiónem meam, ad te omnis caro véniet.',
      fr: 'Donnez-leur, Seigneur, le repos éternel, et que la lumière éternelle les éclaire.\nPs. À vous, ô Dieu, convient la louange dans Sion ; à vous on rendra des vœux dans Jérusalem : exaucez ma prière ; toute chair viendra à vous.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, indulgentiárum Dómine : da animábus famulórum, famularúmque tuárum refrigérii sedem, quiétis beatitúdinem, et lúminis claritátem.',
      fr: 'Ô Dieu, Seigneur du pardon, donnez aux âmes de vos serviteurs et de vos servantes le séjour du rafraîchissement, la béatitude du repos et la clarté de la lumière.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '2 Machabées 12, 43-46',
      titre_la: 'Léctio libri Machabæórum.',
      titre_fr: 'Lecture du livre des Machabées.',
      la: 'In diébus illis : Vir fortíssimus Iudas, facta collatióne, duódecim mília drachmas argénti misit Ierosólymam, offérri pro peccátis mortuórum sacrifícium, bene et religióse de resurrectióne cógitans (nisi enim eos, qui cecíderant, resurrectúros speráret, supérfluum viderétur, et vanum oráre pro mórtuis) : et quia considerábat quod hi, qui cum pietáte dormitiónem accéperant, óptimam habérent repósitam grátiam. Sancta ergo, et salúbris est cogitátio pro defúnctis exoráre, ut a peccátis solvántur.',
      fr: 'En ces jours-là, le très vaillant Judas, après avoir fait une collecte, envoya douze mille drachmes d’argent à Jérusalem, afin qu’un sacrifice fût offert pour les péchés des morts, ayant de bonnes et de religieuses pensées touchant la résurrection (car s’il n’avait pas espéré que ceux qui avaient été tués ressusciteraient, il eût regardé comme une chose vaine et superflue de prier pour les morts) ; et il considérait qu’une grande miséricorde était réservée à ceux qui étaient morts avec piété. C’est donc une sainte et salutaire pensée de prier pour les morts, afin qu’ils soient délivrés de leurs péchés.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: '4 Esdras 2, 34 et 35 ; Psaume 111, 7',
      la: 'Réquiem ætérnam dona eis, Dómine : et lux perpétua lúceat eis.\n℣. In memória ætérna erit iustus : ab auditióne mala non timébit.',
      fr: 'Donnez-leur, Seigneur, le repos éternel, et que la lumière éternelle les éclaire.\n℣. La mémoire du juste sera éternelle : il ne craindra pas d’entendre une parole mauvaise.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      la: 'Absólve, Dómine, ánimas ómnium Fidélium defunctórum ab omni vínculo delictórum.\n℣. Et grátia tua illis succurrénte, mereántur evádere iudícium ultiónis.\n℣. Et lucis ætérnæ beatitúdine pérfrui.',
      fr: 'Délivrez, Seigneur, les âmes de tous les fidèles défunts de tous les liens de leurs péchés.\n℣. Et, avec le secours de votre grâce, qu’elles méritent d’échapper au jugement de votre vengeance.\n℣. Et de jouir de la béatitude de la lumière éternelle.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    sequence: { renvoi: '11-02-defunts-1' },
    evangile: {
      reference: 'Jean 6, 37-40',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Dixit Iesus turbis Iudæórum : Omne, quod dat mihi Pater, ad me véniet : et eum, qui venit ad me, non eíciam foras : quia descéndi de cælo, non ut fáciam voluntátem meam, sed voluntátem eius, qui misit me. Hæc est autem volúntas eius, qui misit me, Patris : ut omne, quod dedit mihi, non perdam ex eo, sed resúscitem illud in novíssimo die. Hæc est autem volúntas Patris mei, qui misit me : ut omnis, qui videt Fílium, et credit in eum, hábeat vitam ætérnam, et ego resuscitábo eum in novíssimo die.',
      fr: 'En ce temps-là, Jésus dit aux foules des Juifs : Tout ce que le Père me donne viendra à moi, et celui qui vient à moi, je ne le jetterai pas dehors. Car je suis descendu du ciel, pour faire, non ma volonté, mais la volonté de celui qui m’a envoyé. Or la volonté du Père qui m’a envoyé, c’est que je ne perde rien de ce qu’il m’a donné, mais que je le ressuscite au dernier jour. La volonté de mon Père qui m’a envoyé, c’est que quiconque voit le Fils, et croit en lui, ait la vie éternelle ; et moi-même je le ressusciterai au dernier jour.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      la: 'Dómine Iesu Christe, Rex glóriæ, líbera ánimas ómnium Fidélium defunctórum de pænis inférni, et de profúndo lacu : líbera eas de ore leónis, ne absórbeat eas tártarus, ne cadant in obscúrum : sed sígnifer sanctus Míchaël repræséntet eas in lucem sanctam : Quam olim Abrahæ promisísti, et sémini eius.\n℣. Hóstias et preces tibi, Dómine, laudis offérimus : tu súscipe pro animábus illis, quarum hódie memóriam fácimus : fac eas, Dómine, de morte transíre ad vitam.\nQuam olim Abrahæ promisísti, et sémini eius.',
      fr: 'Seigneur Jésus-Christ, Roi de gloire, délivrez les âmes de tous les fidèles défunts des peines de l’enfer et de l’abîme sans fond ; délivrez-les de la gueule du lion, que l’enfer ne les engloutisse pas, qu’elles ne tombent pas dans les ténèbres ; mais que saint Michel, le porte-étendard, les introduise dans la sainte lumière, que vous avez promise autrefois à Abraham et à sa descendance.\n℣. Nous vous offrons, Seigneur, le sacrifice et les prières de notre louange : recevez-les pour les âmes dont nous faisons mémoire aujourd’hui ; faites-les, Seigneur, passer de la mort à la vie,\nQue vous avez promise autrefois à Abraham et à sa descendance.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Propitiáre, Dómine, supplicatiónibus nostris, pro animábus famulórum, famularúmque tuárum, pro quibus tibi offérimus sacrifícium laudis : ut eas Sanctórum tuórum consórtio sociáre dignéris.',
      fr: 'Soyez propice, Seigneur, à nos supplications pour les âmes de vos serviteurs et de vos servantes, pour lesquelles nous vous offrons un sacrifice de louange ; et daignez les unir à la société de vos Saints.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: '4 Esdras 2, 35 et 34',
      la: 'Lux ætérna lúceat eis, Dómine : Cum Sanctis tuis in ætérnum : quia pius es.\n℣. Réquiem ætérnam dona eis, Dómine : et lux perpétua lúceat eis.\nCum Sanctis tuis in ætérnum : quia pius es.',
      fr: 'Que la lumière éternelle les éclaire, Seigneur, avec vos Saints, à jamais, car vous êtes bon.\n℣. Donnez-leur, Seigneur, le repos éternel, et que la lumière éternelle les éclaire.\nAvec vos Saints, à jamais, car vous êtes bon.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Præsta, quǽsumus, Dómine : ut ánimæ famulórum, famularúmque tuárum, his purgátæ sacrifíciis, indulgéntiam páriter et réquiem cápiant sempitérnam.',
      fr: 'Faites, nous vous en prions, Seigneur, que les âmes de vos serviteurs et de vos servantes, purifiées par ces sacrifices, obtiennent à la fois le pardon et le repos éternel.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '11-02-defunts-3',
    titre_la: 'In Commemoratióne ómnium Fidélium Defunctórum, ad tértiam Missam',
    titre_fr: 'Commémoraison de tous les fidèles défunts, troisième messe',
    preface: 'defunts',
    rubrique: 'Le 2 novembre, ou le 3 si le 2 est un dimanche.',
    introit: {
      rubrique: 'On ne dit pas le *Glória Patri* ; après le verset du psaume, on reprend l’antienne *Réquiem ætérnam*.',
      reference: '4 Esdras 2, 34 et 35 ; Psaume 64, 2-3',
      la: 'Réquiem ætérnam dona eis, Dómine : et lux perpétua lúceat eis.\nPs. Te decet hymnus, Deus, in Sion, et tibi reddétur votum in Ierúsalem : exáudi oratiónem meam, ad te omnis caro véniet.',
      fr: 'Donnez-leur, Seigneur, le repos éternel, et que la lumière éternelle les éclaire.\nPs. À vous, ô Dieu, convient la louange dans Sion ; à vous on rendra des vœux dans Jérusalem : exaucez ma prière ; toute chair viendra à vous.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, véniæ largítor, et humánæ salútis amátor : quǽsumus cleméntiam tuam ; ut ánimas famulórum, famularúmque tuárum, quæ ex hoc sǽculo transiérunt, beáta María semper Vírgine intercedénte cum ómnibus Sanctis tuis, ad perpétuæ beatitúdinis consórtium perveníre concédas.',
      fr: 'Ô Dieu, qui accordez le pardon et qui aimez le salut des hommes, nous implorons votre clémence : par l’intercession de la bienheureuse Marie toujours Vierge, avec tous vos Saints, accordez aux âmes de vos serviteurs et de vos servantes, qui ont quitté ce monde, de parvenir à la société de l’éternelle béatitude.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Apocalypse 14, 13',
      titre_la: 'Léctio libri Apocalýpsis beáti Ioánnis Apóstoli.',
      titre_fr: 'Lecture du livre de l’Apocalypse du bienheureux apôtre Jean.',
      la: 'In diébus illis : Audívi vocem de cælo, dicéntem mihi : Scribe : Beáti mórtui, qui in Dómino moriúntur. Ámodo iam dicit Spíritus, ut requiéscant a labóribus suis : ópera enim illórum sequúntur illos.',
      fr: 'En ces jours-là, j’entendis une voix venant du ciel, qui me disait : Écris : Heureux les morts qui meurent dans le Seigneur. Dès maintenant, dit l’Esprit, ils se reposeront de leurs travaux, car leurs œuvres les suivent.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: '4 Esdras 2, 34 et 35 ; Psaume 111, 7',
      la: 'Réquiem ætérnam dona eis, Dómine : et lux perpétua lúceat eis.\n℣. In memória ætérna erit iustus : ab auditióne mala non timébit.',
      fr: 'Donnez-leur, Seigneur, le repos éternel, et que la lumière éternelle les éclaire.\n℣. La mémoire du juste sera éternelle : il ne craindra pas d’entendre une parole mauvaise.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      la: 'Absólve, Dómine, ánimas ómnium Fidélium defunctórum ab omni vínculo delictórum.\n℣. Et grátia tua illis succurrénte, mereántur evádere iudícium ultiónis.\n℣. Et lucis ætérnæ beatitúdine pérfrui.',
      fr: 'Délivrez, Seigneur, les âmes de tous les fidèles défunts de tous les liens de leurs péchés.\n℣. Et, avec le secours de votre grâce, qu’elles méritent d’échapper au jugement de votre vengeance.\n℣. Et de jouir de la béatitude de la lumière éternelle.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    sequence: { renvoi: '11-02-defunts-1' },
    evangile: {
      reference: 'Jean 6, 51-55',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Dixit Iesus turbis Iudæórum : Ego sum panis vivus, qui de cælo descéndi. Si quis manducáverit ex hoc pane, vivet in ætérnum : et panis, quem ego dabo, caro mea est pro mundi vita. Litigábant ergo Iudǽi ad ínvicem, dicéntes : Quómodo potest hic nobis carnem suam dare ad manducándum ? Dixit ergo eis Iesus : Amen, amen dico vobis : nisi manducavéritis carnem Fílii hóminis, et bibéritis eius sánguinem, non habébitis vitam in vobis. Qui mandúcat meam carnem, et bibit meum sánguinem, habet vitam ætérnam : et ego resuscitábo eum in novíssimo die.',
      fr: 'En ce temps-là, Jésus dit aux foules des Juifs : Je suis le pain vivant, qui suis descendu du ciel. Si quelqu’un mange de ce pain, il vivra éternellement ; et le pain que je donnerai, c’est ma chair, pour la vie du monde. Les Juifs disputaient donc entre eux, en disant : Comment celui-ci peut-il nous donner sa chair à manger ? Jésus leur dit donc : En vérité, en vérité, je vous le dis, si vous ne mangez la chair du Fils de l’homme, et si vous ne buvez son sang, vous n’aurez pas la vie en vous. Celui qui mange ma chair, et boit mon sang, a la vie éternelle, et je le ressusciterai au dernier jour.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      la: 'Dómine Iesu Christe, Rex glóriæ, líbera ánimas ómnium Fidélium defunctórum de pænis inférni, et de profúndo lacu : líbera eas de ore leónis, ne absórbeat eas tártarus, ne cadant in obscúrum : sed sígnifer sanctus Míchaël repræséntet eas in lucem sanctam : Quam olim Abrahæ promisísti, et sémini eius.\n℣. Hóstias et preces tibi, Dómine, laudis offérimus : tu súscipe pro animábus illis, quarum hódie memóriam fácimus : fac eas, Dómine, de morte transíre ad vitam.\nQuam olim Abrahæ promisísti, et sémini eius.',
      fr: 'Seigneur Jésus-Christ, Roi de gloire, délivrez les âmes de tous les fidèles défunts des peines de l’enfer et de l’abîme sans fond ; délivrez-les de la gueule du lion, que l’enfer ne les engloutisse pas, qu’elles ne tombent pas dans les ténèbres ; mais que saint Michel, le porte-étendard, les introduise dans la sainte lumière, que vous avez promise autrefois à Abraham et à sa descendance.\n℣. Nous vous offrons, Seigneur, le sacrifice et les prières de notre louange : recevez-les pour les âmes dont nous faisons mémoire aujourd’hui ; faites-les, Seigneur, passer de la mort à la vie,\nQue vous avez promise autrefois à Abraham et à sa descendance.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Deus, cuius misericórdiæ non est númerus, súscipe propítius preces humilitátis nostræ : et animábus ómnium Fidélium defunctórum, quibus tui nóminis dedísti confessiónem, per hæc sacraménta salútis nostræ, cunctórum remissiónem tríbue peccatórum.',
      fr: 'Ô Dieu, dont la miséricorde est sans mesure, recevez avec bonté les prières de notre humilité ; et, par ces sacrements de notre salut, accordez la rémission de tous leurs péchés aux âmes de tous les fidèles défunts, à qui vous avez donné de confesser votre nom.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: '4 Esdras 2, 35 et 34',
      la: 'Lux ætérna lúceat eis, Dómine : Cum Sanctis tuis in ætérnum : quia pius es.\n℣. Réquiem ætérnam dona eis, Dómine : et lux perpétua lúceat eis.\nCum Sanctis tuis in ætérnum : quia pius es.',
      fr: 'Que la lumière éternelle les éclaire, Seigneur, avec vos Saints, à jamais, car vous êtes bon.\n℣. Donnez-leur, Seigneur, le repos éternel, et que la lumière éternelle les éclaire.\nAvec vos Saints, à jamais, car vous êtes bon.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Præsta, quǽsumus, omnípotens et miséricors Deus : ut ánimæ famulórum, famularúmque tuárum, pro quibus hoc sacrifícium laudis tuæ obtúlimus maiestáti ; per huius virtútem sacraménti a peccátis ómnibus expiátæ, lucis perpétuæ, te miseránte, recípiant beatitúdinem.',
      fr: 'Faites, nous vous en prions, Dieu tout-puissant et miséricordieux, que les âmes de vos serviteurs et de vos servantes, pour lesquelles nous avons offert à votre majesté ce sacrifice de louange, purifiées de tous leurs péchés par la vertu de ce sacrement, reçoivent de votre miséricorde la béatitude de la lumière éternelle.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
