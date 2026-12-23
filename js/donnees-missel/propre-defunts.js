/* =========================================================================
   propre-defunts.js — Propre de la messe : messes des défunts
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. L'Ordo ne
   propose jamais ces messes. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_DEFUNTS = [
  {
    code: 'defunts-obseques',
    titre_la: 'In die óbitus seu depositiónis defúncti',
    titre_fr: 'Messe des obsèques, ou du jour de la mort',
    preface: 'defunts',
    rubrique: 'Pour un défunt qui n’était pas prêtre : aux obsèques, le jour de la mort, après l’annonce de la mort, le jour de la sépulture définitive ; les 3e, 7e et 30e jours, on prend les oraisons propres à ces jours. Pour un prêtre, on dit la première messe du 2 novembre, avec les oraisons propres données à la messe quotidienne des défunts. La séquence est obligatoire à la messe des obsèques. Les prières de l’absoute, qui suit cette messe, ne sont pas données ici.',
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
      la: 'Deus, cui próprium est miseréri semper et párcere, te súpplices exorámus pro ánima fámuli tui N. (fámulæ tuæ N.), quam hódie de hoc sǽculo migráre iussísti : ut non tradas eam in manus inimíci, neque obliviscáris in finem, sed iúbeas eam a sanctis Ángelis súscipi, et ad pátriam paradísi perdúci ; ut, quia in te sperávit et crédidit, non pænas inférni sustíneat, sed gáudia ætérna possídeat.',
      fr: 'Ô Dieu, dont le propre est d’avoir toujours pitié et de pardonner, nous vous supplions humblement pour l’âme de votre serviteur N. (de votre servante N.), que vous avez fait sortir aujourd’hui de ce monde : ne la livrez pas aux mains de l’ennemi, et ne l’oubliez pas à jamais, mais ordonnez qu’elle soit reçue par les saints Anges et conduite dans la patrie du paradis ; afin qu’ayant espéré et cru en vous, elle ne souffre pas les peines de l’enfer, mais possède les joies éternelles.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Les 3e, 7e et 30e jours :',
          la: 'Quǽsumus, Dómine, ut ánimæ fámuli tui N. (fámulæ tuæ N.), cuius depositiónis diem tértium ({vel} séptimum, {vel} trigésimum) commemorámus, Sanctórum atque electórum tuórum largíri dignéris consórtium : et rorem misericórdiæ tuæ perénnem infúndas.',
          fr: 'Nous vous en prions, Seigneur, daignez accorder à l’âme de votre serviteur N. (de votre servante N.), dont nous rappelons le troisième ({ou} septième, {ou} trentième) jour de la sépulture, la société de vos Saints et de vos élus ; et répandez sur elle la rosée perpétuelle de votre miséricorde.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    epitre: {
      reference: '1 Thessaloniciens 4, 13-18',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Thessalonicénses.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Thessaloniciens.',
      la: 'Fratres : Nólumus vos ignoráre de dormiéntibus, ut non contristémini, sicut et céteri, qui spem non habent. Si enim crédimus quod Iesus mórtuus est, et resurréxit : ita et Deus eos, qui dormiérunt per Iesum, addúcet cum eo. Hoc enim vobis dícimus in verbo Dómini, quia nos, qui vívimus, qui resídui sumus in advéntum Dómini, non præveniémus eos, qui dormiérunt. Quóniam ipse Dóminus in iussu, et in voce Archángeli, et in tuba Dei descéndet de cælo : et mórtui, qui in Christo sunt, resúrgent primi. Deínde nos, qui vívimus, qui relínquimur, simul rapiémur cum illis in núbibus óbviam Christo in áëra, et sic semper cum Dómino érimus. Ítaque consolámini ínvicem in verbis istis.',
      fr: 'Mes frères, nous ne voulons pas que vous soyez dans l’ignorance au sujet de ceux qui se sont endormis, afin que vous ne vous attristiez pas, comme les autres qui n’ont pas d’espérance. Car si nous croyons que Jésus est mort et ressuscité, croyons aussi que Dieu amènera avec Jésus ceux qui se sont endormis en lui. Car voici ce que nous vous déclarons, d’après la parole du Seigneur : nous les vivants, qui sommes réservés pour l’avènement du Seigneur, nous ne devancerons pas ceux qui se sont endormis. Car le Seigneur lui-même, au signal donné, à la voix d’un archange et au son de la trompette de Dieu, descendra du ciel, et ceux qui seront morts dans le Christ ressusciteront d’abord. Ensuite nous, les vivants, qui aurons été laissés, nous serons enlevés ensemble avec eux dans les nuées, pour aller à la rencontre du Seigneur dans les airs ; et ainsi nous serons pour toujours avec le Seigneur. Consolez-vous donc les uns les autres par ces paroles.',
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
      reference: 'Jean 11, 21-27',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Dixit Martha ad Iesum : Dómine, si fuísses hic, frater meus non fuísset mórtuus : sed et nunc scio, quia quǽcumque popósceris a Deo, dabit tibi Deus. Dicit illi Iesus : Resúrget frater tuus. Dicit ei Martha : Scio quia resúrget in resurrectióne in novíssimo die. Dixit ei Iesus : Ego sum resurréctio, et vita : qui credit in me, étiam si mórtuus fúerit, vivet : et omnis qui vivit, et credit in me, non moriétur in ætérnum. Credis hoc ? Ait illi : Útique, Dómine, ego crédidi, quia tu es Christus Fílius Dei vivi, qui in hunc mundum venísti.',
      fr: 'En ce temps-là, Marthe dit à Jésus : Seigneur, si vous aviez été ici, mon frère ne serait pas mort. Mais je sais que, maintenant encore, tout ce que vous demanderez à Dieu, Dieu vous l’accordera. Jésus lui dit : Ton frère ressuscitera. Marthe lui dit : Je sais qu’il ressuscitera à la résurrection, au dernier jour. Jésus lui dit : Je suis la résurrection et la vie ; celui qui croit en moi, quand même il serait mort, vivra, et quiconque vit et croit en moi, ne mourra jamais. Crois-tu cela ? Elle lui dit : Oui, Seigneur, je crois que vous êtes le Christ, le Fils du Dieu vivant, qui êtes venu dans ce monde.',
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
      la: 'Propitiáre, quǽsumus, Dómine, ánimæ fámuli tui N. (fámulæ tuæ N.), pro qua hóstiam laudis tibi immolámus, maiestátem tuam supplíciter deprecántes : ut per hæc piæ placatiónis offícia, perveníre mereátur ad réquiem sempitérnam.',
      fr: 'Soyez propice, nous vous en prions, Seigneur, à l’âme de votre serviteur N. (de votre servante N.), pour laquelle nous vous immolons une hostie de louange, en suppliant humblement votre majesté ; afin que, par ces pieux offices d’expiation, elle mérite de parvenir au repos éternel.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Les 3e, 7e et 30e jours :',
          la: 'Múnera, quǽsumus, Dómine, quæ tibi pro ánima fámuli tui N. (fámulæ tuæ N.) offérimus, placátus inténde : ut remédiis purgáta cæléstibus, in tua pietáte requiéscat.',
          fr: 'Regardez avec faveur, nous vous en prions, Seigneur, les dons que nous vous offrons pour l’âme de votre serviteur N. (de votre servante N.) ; afin que, purifiée par les remèdes célestes, elle repose dans votre bonté.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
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
      la: 'Præsta, quǽsumus, omnípotens Deus, ut ánima fámuli tui N. (fámulæ tuæ N.), quæ hódie de hoc sǽculo migrávit, his sacrifíciis purgáta, et a peccátis expedíta, indulgéntiam páriter et réquiem cápiat sempitérnam.',
      fr: 'Faites, nous vous en prions, Dieu tout-puissant, que l’âme de votre serviteur N. (de votre servante N.), qui a quitté aujourd’hui ce monde, purifiée par ces sacrifices et délivrée de ses péchés, obtienne à la fois le pardon et le repos éternel.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Les 3e, 7e et 30e jours :',
          la: 'Súscipe, Dómine, preces nostras pro ánima fámuli tui N. (fámulæ tuæ N.) : ut, si quæ ei máculæ de terrénis contágiis adhæsérunt, remissiónis tuæ misericórdia deleántur.',
          fr: 'Recevez, Seigneur, nos prières pour l’âme de votre serviteur N. (de votre servante N.) ; et, si quelques taches des souillures de la terre se sont attachées à elle, que la miséricorde de votre pardon les efface.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    }
  },
  {
    code: 'defunts-anniversaire',
    titre_la: 'In anniversário defunctórum',
    titre_fr: 'Messe d’anniversaire des défunts',
    preface: 'defunts',
    rubrique: 'À l’anniversaire de défunts qui n’étaient pas prêtres.',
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
      rubrique: 'Pour un défunt ou une défunte :',
      la: 'Deus, indulgentiárum Dómine : da ánimæ fámuli tui N. (fámulæ tuæ N.), cuius anniversárium depositiónis diem commemorámus, refrigérii sedem, quiétis beatitúdinem, et lúminis claritátem.',
      fr: 'Ô Dieu, Seigneur du pardon, donnez à l’âme de votre serviteur N. (de votre servante N.), dont nous rappelons le jour anniversaire de la sépulture, le séjour du rafraîchissement, la béatitude du repos et la clarté de la lumière.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour plusieurs défunts :',
          la: 'Deus, indulgentiárum Dómine : da animábus famulórum, famularúmque tuárum, quorum anniversárium depositiónis diem commemorámus, refrigérii sedem, quiétis beatitúdinem, et lúminis claritátem.',
          fr: 'Ô Dieu, Seigneur du pardon, donnez aux âmes de vos serviteurs et de vos servantes, dont nous rappelons le jour anniversaire de la sépulture, le séjour du rafraîchissement, la béatitude du repos et la clarté de la lumière.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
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
      la: 'In illo témpore : Dixit Iesus turbis Iudæórum : Omne, quod dat mihi Pater, ad me véniet : et eum, qui venit ad me, non eíciam foras : quia descéndi de cælo, non ut fáciam voluntátem meam, sed voluntátem eius, qui misit me. Hæc est autem volúntas eius, qui misit me, Patris : ut omne, quod dedit mihi, non perdam ex eo, sed resúscitem illud in novíssimo die. Hæc est autem volúntas Patris mei, qui misit me : ut omnis, qui videt Fílium, et credit in eum, hábeat vitam ætérnam et ego resuscitábo eum in novíssimo die.',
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
      rubrique: 'Pour un défunt ou une défunte :',
      la: 'Propitiáre, Dómine, supplicatiónibus nostris, pro ánima fámuli tui N. (fámulæ tuæ N.), cuius hódie ánnua dies ágitur : pro qua tibi offérimus sacrifícium laudis ; ut eam Sanctórum tuórum consórtio sociáre dignéris.',
      fr: 'Soyez propice, Seigneur, à nos supplications pour l’âme de votre serviteur N. (de votre servante N.), dont c’est aujourd’hui le jour anniversaire, et pour laquelle nous vous offrons un sacrifice de louange ; et daignez l’unir à la société de vos Saints.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour plusieurs défunts :',
          la: 'Propitiáre, Dómine, supplicatiónibus nostris, pro animábus famulórum, famularúmque tuárum, quorum hódie ánnua dies ágitur : pro quibus tibi offérimus sacrifícium laudis ; ut eas Sanctórum tuórum consórtio sociáre dignéris.',
          fr: 'Soyez propice, Seigneur, à nos supplications pour les âmes de vos serviteurs et de vos servantes, dont c’est aujourd’hui le jour anniversaire, et pour lesquelles nous vous offrons un sacrifice de louange ; et daignez les unir à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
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
      rubrique: 'Pour un défunt ou une défunte :',
      la: 'Præsta, quǽsumus, Dómine : ut ánima fámuli tui N. (fámulæ tuæ N.), cuius anniversárium depositiónis diem commemorámus ; his purgáta sacrifíciis, indulgéntiam páriter et réquiem cápiat sempitérnam.',
      fr: 'Faites, nous vous en prions, Seigneur, que l’âme de votre serviteur N. (de votre servante N.), dont nous rappelons le jour anniversaire de la sépulture, purifiée par ces sacrifices, obtienne à la fois le pardon et le repos éternel.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour plusieurs défunts :',
          la: 'Præsta, quǽsumus, Dómine : ut ánimæ famulórum, famularúmque tuárum, quorum anniversárium depositiónis diem commemorámus ; his purgátæ sacrifíciis, indulgéntiam páriter et réquiem cápiant sempitérnam.',
          fr: 'Faites, nous vous en prions, Seigneur, que les âmes de vos serviteurs et de vos servantes, dont nous rappelons le jour anniversaire de la sépulture, purifiées par ces sacrifices, obtiennent à la fois le pardon et le repos éternel.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    }
  },
  {
    code: 'defunts-quotidienne',
    titre_la: 'In Missis quotidiánis defunctórum',
    titre_fr: 'Messe quotidienne des défunts',
    preface: 'defunts',
    rubrique: 'Si la messe est appliquée à des défunts déterminés, on dit l’oraison qui leur convient, avec la secrète et la postcommunion du même numéro ; si elle est appliquée aux défunts en général, ou si l’on ignore pour qui, on dit les oraisons pour tous les fidèles défunts.',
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
      rubrique: 'Pour tous les fidèles défunts :',
      la: 'Fidélium, Deus, ómnium cónditor et redémptor : animábus famulórum, famularúmque tuárum remissiónem cunctórum tríbue peccatórum ; ut indulgéntiam, quam semper optavérunt, piis supplicatiónibus consequántur :',
      fr: 'Ô Dieu, Créateur et Rédempteur de tous les fidèles, accordez aux âmes de vos serviteurs et de vos servantes la rémission de tous leurs péchés ; afin qu’elles obtiennent, par nos pieuses supplications, le pardon qu’elles ont toujours désiré.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: '1. Pour un souverain Pontife défunt :',
          la: 'Deus, qui inter summos Sacerdótes fámulum tuum N. ineffábili tua dispositióne connumerári voluísti : præsta, quǽsumus ; ut, qui Unigéniti Fílii tui vices in terris gerébat, sanctórum tuórum Pontíficum consórtio perpétuo aggregétur.',
          fr: 'Ô Dieu, qui, par votre ineffable disposition, avez voulu compter votre serviteur N. au nombre des souverains Pontifes, faites, nous vous en prions, que celui qui tenait sur la terre la place de votre Fils unique soit réuni pour toujours à la société de vos saints Pontifes.',
          conclusion: 'per-eundem',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '2. Pour des évêques et des prêtres défunts :',
          la: 'Deus, qui inter apostólicos Sacerdótes fámulos tuos pontificáli, seu sacerdotáli fecísti dignitáte vigére : præsta, quǽsumus ; ut eórum quoque perpétuo aggregéntur consórtio.',
          fr: 'Ô Dieu, qui, parmi les prêtres apostoliques, avez honoré vos serviteurs de la dignité pontificale ou sacerdotale, faites, nous vous en prions, qu’ils soient aussi réunis pour toujours à leur société.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '3. Pour un cardinal évêque, ou pour un cardinal prêtre revêtu de la dignité épiscopale :',
          la: 'Deus, qui inter apostólicos Sacerdótes fámulum tuum N. Epíscopum (Presbýterum) Cardinálem, pontificáli fecísti dignitáte vigére : præsta, quǽsumus ; ut eórum quoque perpétuo aggregétur consórtio.',
          fr: 'Ô Dieu, qui, parmi les prêtres apostoliques, avez honoré votre serviteur N., Cardinal Évêque (Prêtre), de la dignité pontificale, faites, nous vous en prions, qu’il soit aussi réuni pour toujours à leur société.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '4. Pour un cardinal prêtre sans la dignité épiscopale, ou pour un cardinal diacre :',
          la: 'Deus, qui inter apostólicos Sacerdótes fámulum tuum N. Presbýterum (Diáconum) Cardinálem, sacerdotáli fecísti dignitáte vigére : præsta, quǽsumus ; ut eórum quoque perpétuo aggregétur consórtio.',
          fr: 'Ô Dieu, qui, parmi les prêtres apostoliques, avez honoré votre serviteur N., Cardinal Prêtre (Diacre), de la dignité sacerdotale, faites, nous vous en prions, qu’il soit aussi réuni pour toujours à leur société.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '5. Pour un évêque défunt :',
          la: 'Deus, qui inter apostólicos Sacerdótes fámulum tuum N. pontificáli fecísti dignitáte vigére : præsta, quǽsumus ; ut eórum quoque perpétuo aggregétur consórtio.',
          fr: 'Ô Dieu, qui, parmi les prêtres apostoliques, avez honoré votre serviteur N. de la dignité pontificale, faites, nous vous en prions, qu’il soit aussi réuni pour toujours à leur société.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '5. Pour plusieurs évêques défunts :',
          la: 'Deus, qui inter apostólicos Sacerdótes fámulos tuos N. et N. pontificáli fecísti dignitáte vigére : præsta, quǽsumus ; ut eórum quoque perpétuo aggregéntur consórtio.',
          fr: 'Ô Dieu, qui, parmi les prêtres apostoliques, avez honoré vos serviteurs N. et N. de la dignité pontificale, faites, nous vous en prions, qu’ils soient aussi réunis pour toujours à leur société.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '6. Autre oraison pour un évêque défunt :',
          la: 'Da nobis, Dómine, ut ánimam fámuli tui N. Epíscopi, quam de huius sǽculi eduxísti laborióso certámine, Sanctórum tuórum tríbuas esse consórtem.',
          fr: 'Accordez-nous, Seigneur, que l’âme de votre serviteur N., Évêque, que vous avez retirée du laborieux combat de ce monde, ait part à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '6. Autre oraison pour plusieurs évêques défunts :',
          la: 'Da nobis, Dómine, ut ánimas famulórum tuórum N. et N. Pontíficum, quas de huius sǽculi eduxísti laborióso certámine, Sanctórum tuórum tríbuas esse consórtes.',
          fr: 'Accordez-nous, Seigneur, que les âmes de vos serviteurs N. et N., Évêques, que vous avez retirées du laborieux combat de ce monde, aient part à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '7. Pour un prêtre défunt :',
          la: 'Deus, qui inter apostólicos Sacerdótes fámulum tuum N. sacerdotáli fecísti dignitáte vigére : præsta, quǽsumus ; ut eórum quoque perpétuo aggregétur consórtio.',
          fr: 'Ô Dieu, qui, parmi les prêtres apostoliques, avez honoré votre serviteur N. de la dignité sacerdotale, faites, nous vous en prions, qu’il soit aussi réuni pour toujours à leur société.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '7. Pour plusieurs prêtres défunts :',
          la: 'Deus, qui inter apostólicos Sacerdótes fámulos tuos N. et N. sacerdotáli fecísti dignitáte vigére : præsta, quǽsumus ; ut eórum quoque perpétuo aggregéntur consórtio.',
          fr: 'Ô Dieu, qui, parmi les prêtres apostoliques, avez honoré vos serviteurs N. et N. de la dignité sacerdotale, faites, nous vous en prions, qu’ils soient aussi réunis pour toujours à leur société.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '8. Autre oraison pour un prêtre défunt :',
          la: 'Præsta, quǽsumus, Dómine : ut ánima fámuli tui N. Sacerdótis, quem, in hoc sǽculo commorántem, sacris munéribus decorásti ; in cælésti sede gloriósa semper exsúltet.',
          fr: 'Faites, nous vous en prions, Seigneur, que l’âme de votre serviteur N., Prêtre, que vous avez honoré des fonctions sacrées pendant son séjour en ce monde, se réjouisse à jamais, glorieuse, dans la demeure céleste.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '8. Autre oraison pour plusieurs prêtres défunts :',
          la: 'Præsta, quǽsumus, Dómine : ut ánimæ famulórum tuórum N. et N. Sacerdótum, quos, in hoc sǽculo commorántes, sacris munéribus decorásti ; in cælésti sede gloriósæ semper exsúltent.',
          fr: 'Faites, nous vous en prions, Seigneur, que les âmes de vos serviteurs N. et N., Prêtres, que vous avez honorés des fonctions sacrées pendant leur séjour en ce monde, se réjouissent à jamais, glorieuses, dans la demeure céleste.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '9. Pour un défunt (s’il faut une autre oraison pour lui, on dit celle d’une défunte, plus bas, en changeant le genre) :',
          la: 'Inclína, Dómine, aurem tuam ad preces nostras, quibus misericórdiam tuam súpplices deprecámur : ut ánimam fámuli tui N., quam de hoc sǽculo migráre iussísti ; in pacis ac lucis regióne constítuas, et Sanctórum tuórum iúbeas esse consórtem.',
          fr: 'Inclinez, Seigneur, votre oreille vers nos prières, par lesquelles nous implorons humblement votre miséricorde : établissez dans la région de la paix et de la lumière l’âme de votre serviteur N., que vous avez fait sortir de ce monde, et ordonnez qu’elle ait part à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '9. Pour plusieurs défunts, même hommes et femmes (pour un défunt et une défunte dont on ignore les noms, on dit *fámuli* et *fámulæ tuæ*) :',
          la: 'Inclína, Dómine, aurem tuam ad preces nostras, quibus misericórdiam tuam súpplices deprecámur : ut ánimas famulórum tuórum N. et N., quas de hoc sǽculo migráre iussísti ; in pacis ac lucis regióne constítuas, et Sanctórum tuórum iúbeas esse consórtes.',
          fr: 'Inclinez, Seigneur, votre oreille vers nos prières, par lesquelles nous implorons humblement votre miséricorde : établissez dans la région de la paix et de la lumière les âmes de vos serviteurs N. et N., que vous avez fait sortir de ce monde, et ordonnez qu’elles aient part à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '10. Pour une défunte (s’il faut une autre oraison pour elle, on dit celle d’un défunt, plus haut, en changeant le genre) :',
          la: 'Quǽsumus, Dómine, pro tua pietáte miserére ánimæ fámulæ tuæ N. : et a contágiis mortalitátis exútam, in ætérnæ salvatiónis partem restítue.',
          fr: 'Nous vous en prions, Seigneur, dans votre bonté, ayez pitié de l’âme de votre servante N. ; et, l’ayant dépouillée des souillures de la vie mortelle, rendez-lui sa part du salut éternel.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '10. Pour plusieurs défuntes :',
          la: 'Quǽsumus, Dómine, pro tua pietáte miserére animábus famulárum tuárum N. et N. et a contágiis mortalitátis exútas, in ætérnæ salvatiónis partem restítue.',
          fr: 'Nous vous en prions, Seigneur, dans votre bonté, ayez pitié des âmes de vos servantes N. et N. ; et, les ayant dépouillées des souillures de la vie mortelle, rendez-leur leur part du salut éternel.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '11. Pour le père et la mère :',
          la: 'Deus, qui nos patrem et matrem honoráre præcepísti : miserére cleménter animábus patris et matris meæ (paréntum nostrórum), eorúmque peccáta dimítte ; meque (nosque) eos in ætérnæ claritátis gáudio fac vidére.',
          fr: 'Ô Dieu, qui nous avez commandé d’honorer notre père et notre mère, ayez pitié, dans votre clémence, des âmes de mon père et de ma mère (de nos parents), et remettez-leur leurs péchés ; et faites que je les voie (que nous les voyions) dans la joie de la clarté éternelle.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '12. Pour le père seul :',
          la: 'Deus, qui nos patrem et matrem honoráre præcepísti : miserére cleménter ánimæ patris mei (nostri), eiúsque peccáta dimítte ; meque (nosque) eum in ætérnæ claritátis gáudio fac vidére.',
          fr: 'Ô Dieu, qui nous avez commandé d’honorer notre père et notre mère, ayez pitié, dans votre clémence, de l’âme de mon père (de notre père), et remettez-lui ses péchés ; et faites que je le voie (que nous le voyions) dans la joie de la clarté éternelle.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '13. Pour la mère seule :',
          la: 'Deus, qui nos patrem et matrem honoráre præcepísti : miserére cleménter ánimæ matris meæ (nostræ), eiúsque peccáta dimítte ; meque (nosque) eam in ætérnæ claritátis gáudio fac vidére.',
          fr: 'Ô Dieu, qui nous avez commandé d’honorer notre père et notre mère, ayez pitié, dans votre clémence, de l’âme de ma mère (de notre mère), et remettez-lui ses péchés ; et faites que je la voie (que nous la voyions) dans la joie de la clarté éternelle.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '14. Pour les frères, les proches et les bienfaiteurs défunts :',
          la: 'Deus, véniæ largítor, et humánæ salútis amátor : quǽsumus cleméntiam tuam ; ut nostræ congregatiónis fratres, propínquos et benefactóres, qui ex hoc sǽculo transiérunt, beáta María semper Vírgine intercedénte cum ómnibus Sanctis tuis, ad perpétuæ beatitúdinis consórtium perveníre concédas.',
          fr: 'Ô Dieu, qui accordez le pardon et qui aimez le salut des hommes, nous implorons votre clémence : par l’intercession de la bienheureuse Marie toujours Vierge, avec tous vos Saints, accordez aux frères, aux proches et aux bienfaiteurs de notre congrégation, qui ont quitté ce monde, de parvenir à la société de l’éternelle béatitude.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '15. Pour ceux qui reposent dans le cimetière :',
          la: 'Deus, cuius miseratióne ánimæ fidélium requiéscunt : fámulis et famulábus tuis, et ómnibus hic et ubíque in Christo quiescéntibus, da propítius véniam peccatórum ; ut a cunctis reátibus absolúti, tecum sine fine læténtur.',
          fr: 'Ô Dieu, par la miséricorde de qui reposent les âmes des fidèles, accordez avec bonté le pardon de leurs péchés à vos serviteurs et à vos servantes, et à tous ceux qui reposent dans le Christ, ici et en tout lieu ; afin que, délivrés de toutes leurs fautes, ils se réjouissent sans fin avec vous.',
          conclusion: 'per-eundem',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '16. Pour plusieurs défunts :',
          la: 'Deus, cui próprium est miseréri semper et párcere : propitiáre animábus famulórum, famularúmque tuárum, et ómnia eórum peccáta dimítte ; ut mortalitátis vínculis absolútæ, transíre mereántur ad vitam.',
          fr: 'Ô Dieu, dont le propre est d’avoir toujours pitié et de pardonner, soyez propice aux âmes de vos serviteurs et de vos servantes, et remettez-leur tous leurs péchés ; afin que, délivrées des liens de la condition mortelle, elles méritent de passer à la vie.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '17. Autres oraisons pour plusieurs défunts :',
          la: 'Animábus, quǽsumus, Dómine, famulórum, famularúmque tuárum misericórdiam concéde perpétuam : ut eis profíciat in ætérnum, quod in te speravérunt, et credidérunt.',
          fr: 'Accordez, nous vous en prions, Seigneur, aux âmes de vos serviteurs et de vos servantes une miséricorde éternelle ; et qu’il leur profite pour l’éternité d’avoir espéré et cru en vous.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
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
      rubrique: 'Pour tous les fidèles défunts :',
      la: 'Hóstias, quǽsumus, Dómine, quas tibi pro animábus famulórum, famularúmque tuárum offérimus, propitiátus inténde : ut, quibus fídei christiánæ méritum contulísti, dones et prǽmium.',
      fr: 'Regardez avec bonté, nous vous en prions, Seigneur, les hosties que nous vous offrons pour les âmes de vos serviteurs et de vos servantes ; et, leur ayant donné le mérite de la foi chrétienne, donnez-leur-en aussi la récompense.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: '1. Pour un souverain Pontife défunt :',
          la: 'Súscipe, Dómine, quǽsumus, pro ánima fámuli tui N. Summi Pontíficis, quas offérimus hóstias : ut, cui in hoc sǽculo pontificále donásti méritum, in cælésti regno Sanctórum tuórum iúbeas iungi consórtio.',
          fr: 'Recevez, Seigneur, nous vous en prions, les hosties que nous vous offrons pour l’âme de votre serviteur N., souverain Pontife ; et, puisque vous lui avez donné en ce monde l’honneur du pontificat, ordonnez qu’il soit uni, dans le royaume céleste, à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '2. Pour des évêques et des prêtres défunts :',
          la: 'Súscipe, Dómine, quǽsumus, pro animábus famulórum tuórum Pontíficum, seu sacerdótum, quas offérimus hóstias : ut, quibus in hoc sǽculo pontificále seu sacerdotále donásti méritum, in cælésti regno Sanctórum tuórum iúbeas iungi consórtio.',
          fr: 'Recevez, Seigneur, nous vous en prions, les hosties que nous vous offrons pour les âmes de vos serviteurs, Évêques ou Prêtres ; et, puisque vous leur avez donné en ce monde l’honneur du pontificat ou du sacerdoce, ordonnez qu’ils soient unis, dans le royaume céleste, à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '3. Pour un cardinal évêque, ou pour un cardinal prêtre revêtu de la dignité épiscopale :',
          la: 'Súscipe, Dómine, quǽsumus, pro ánima fámuli tui N. Epíscopi (Presbýteri) Cardinális, quas offérimus hóstias : ut, cui in hoc sǽculo pontificále donásti méritum, in cælésti regno Sanctórum tuórum iúbeas iungi consórtio.',
          fr: 'Recevez, Seigneur, nous vous en prions, les hosties que nous vous offrons pour l’âme de votre serviteur N., Cardinal Évêque (Prêtre) ; et, puisque vous lui avez donné en ce monde l’honneur du pontificat, ordonnez qu’il soit uni, dans le royaume céleste, à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '4. Pour un cardinal prêtre sans la dignité épiscopale, ou pour un cardinal diacre :',
          la: 'Súscipe, Dómine, quǽsumus, pro ánima fámuli tui N. Presbýteri (Diáconi) Cardinális, quas offérimus hóstias : ut, cui in hoc sǽculo sacerdotále donásti méritum, in cælésti regno Sanctórum tuórum iúbeas iungi consórtio.',
          fr: 'Recevez, Seigneur, nous vous en prions, les hosties que nous vous offrons pour l’âme de votre serviteur N., Cardinal Prêtre (Diacre) ; et, puisque vous lui avez donné en ce monde l’honneur du sacerdoce, ordonnez qu’il soit uni, dans le royaume céleste, à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '5. Pour un évêque défunt :',
          la: 'Súscipe, Dómine, quǽsumus, pro ánima fámuli tui N. Pontíficis, quas offérimus hóstias : ut, cui in hoc sǽculo pontificále donásti méritum, in cælésti regno Sanctórum tuórum iúbeas iungi consórtio.',
          fr: 'Recevez, Seigneur, nous vous en prions, les hosties que nous vous offrons pour l’âme de votre serviteur N., Évêque ; et, puisque vous lui avez donné en ce monde l’honneur du pontificat, ordonnez qu’il soit uni, dans le royaume céleste, à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '5. Pour plusieurs évêques défunts :',
          la: 'Súscipe, Dómine, quǽsumus, pro animábus famulórum tuórum N. et N. Pontíficum, quas offérimus hóstias : ut, quibus in hoc sǽculo pontificále donásti méritum, in cælésti regno Sanctórum tuórum iúbeas iungi consórtio.',
          fr: 'Recevez, Seigneur, nous vous en prions, les hosties que nous vous offrons pour les âmes de vos serviteurs N. et N., Évêques ; et, puisque vous leur avez donné en ce monde l’honneur du pontificat, ordonnez qu’ils soient unis, dans le royaume céleste, à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '6. Autre oraison pour un évêque défunt :',
          la: 'Ánnue nobis, quǽsumus, Dómine, ut ánimæ fámuli tui N. Epíscopi hæc prosit oblátio : quam immolándo, totíus mundi tribuísti relaxári delícta.',
          fr: 'Accordez-nous, nous vous en prions, Seigneur, que cette oblation soit utile à l’âme de votre serviteur N., Évêque, puisque, par son immolation, vous avez donné au monde entier la rémission de ses péchés.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '6. Autre oraison pour plusieurs évêques défunts :',
          la: 'Ánnue nobis, quǽsumus, Dómine, ut animábus famulórum tuórum N. et N. Pontíficum hæc prosit oblátio : quam immolándo, totíus mundi tribuísti relaxári delícta.',
          fr: 'Accordez-nous, nous vous en prions, Seigneur, que cette oblation soit utile aux âmes de vos serviteurs N. et N., Évêques, puisque, par son immolation, vous avez donné au monde entier la rémission de ses péchés.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '7. Pour un prêtre défunt :',
          la: 'Súscipe, Dómine, quǽsumus, pro ánima fámuli tui N. Sacerdótis, quas offérimus hóstias : ut, cui in hoc sǽculo sacerdotále donásti méritum, in cælésti regno Sanctórum tuórum iúbeas iungi consórtio.',
          fr: 'Recevez, Seigneur, nous vous en prions, les hosties que nous vous offrons pour l’âme de votre serviteur N., Prêtre ; et, puisque vous lui avez donné en ce monde l’honneur du sacerdoce, ordonnez qu’il soit uni, dans le royaume céleste, à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '7. Pour plusieurs prêtres défunts :',
          la: 'Súscipe, Dómine, quǽsumus, pro animábus famulórum tuórum N. et N. Sacerdótum, quas offérimus hóstias : ut, quibus in hoc sǽculo sacerdotále donásti méritum, in cælésti regno Sanctórum tuórum iúbeas iungi consórtio.',
          fr: 'Recevez, Seigneur, nous vous en prions, les hosties que nous vous offrons pour les âmes de vos serviteurs N. et N., Prêtres ; et, puisque vous leur avez donné en ce monde l’honneur du sacerdoce, ordonnez qu’ils soient unis, dans le royaume céleste, à la société de vos Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '8. Autre oraison pour un prêtre défunt :',
          la: 'Súscipe, Dómine, quǽsumus, pro ánima fámuli tui N. Sacerdótis, quas offérimus hóstias : ut, cui sacerdotále donásti méritum, dones et prǽmium.',
          fr: 'Recevez, Seigneur, nous vous en prions, les hosties que nous vous offrons pour l’âme de votre serviteur N., Prêtre ; et, lui ayant donné l’honneur du sacerdoce, donnez-lui-en aussi la récompense.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '8. Autre oraison pour plusieurs prêtres défunts :',
          la: 'Súscipe, Dómine, quǽsumus, pro animábus famulórum tuórum N. et N. Sacerdótum, quas offérimus hóstias : ut, quibus sacerdotále donásti méritum, dones et prǽmium.',
          fr: 'Recevez, Seigneur, nous vous en prions, les hosties que nous vous offrons pour les âmes de vos serviteurs N. et N., Prêtres ; et, leur ayant donné l’honneur du sacerdoce, donnez-leur-en aussi la récompense.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '9. Pour un défunt (s’il faut une autre oraison pour lui, on dit celle d’une défunte, plus bas, en changeant le genre) :',
          la: 'Ánnue nobis, quǽsumus, Dómine, ut ánimæ fámuli tui N. hæc prosit oblátio : quam immolándo, totíus mundi tribuísti relaxári delícta.',
          fr: 'Accordez-nous, nous vous en prions, Seigneur, que cette oblation soit utile à l’âme de votre serviteur N., puisque, par son immolation, vous avez donné au monde entier la rémission de ses péchés.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '9. Pour plusieurs défunts, même hommes et femmes (pour un défunt et une défunte dont on ignore les noms, on dit *fámuli* et *fámulæ tuæ*) :',
          la: 'Ánnue nobis, quǽsumus, Dómine, ut animábus famulórum tuórum N. et N. hæc prosit oblátio : quam immolándo, totíus mundi tribuísti relaxári delícta.',
          fr: 'Accordez-nous, nous vous en prions, Seigneur, que cette oblation soit utile aux âmes de vos serviteurs N. et N., puisque, par son immolation, vous avez donné au monde entier la rémission de ses péchés.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '10. Pour une défunte (s’il faut une autre oraison pour elle, on dit celle d’un défunt, plus haut, en changeant le genre) :',
          la: 'His sacrifíciis, quǽsumus, Dómine, ánima fámulæ tuæ N. a peccátis ómnibus exuátur, sine quibus a culpa nemo liber éxstitit : ut, per hæc piæ placatiónis offícia, perpétuam misericórdiam consequátur.',
          fr: 'Par ces sacrifices, sans lesquels nul n’a jamais été libre de faute, que l’âme de votre servante N. soit, nous vous en prions, Seigneur, dépouillée de tous ses péchés ; afin que, par ces pieux offices d’expiation, elle obtienne une miséricorde éternelle.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '10. Pour plusieurs défuntes :',
          la: 'His sacrifíciis, quǽsumus, Dómine, ánimæ famulárum tuárum N. et N. a peccátis ómnibus exuántur, sine quibus a culpa nemo liber éxstitit : ut, per hæc piæ placatiónis offícia, perpétuam misericórdiam consequántur.',
          fr: 'Par ces sacrifices, sans lesquels nul n’a jamais été libre de faute, que les âmes de vos servantes N. et N. soient, nous vous en prions, Seigneur, dépouillées de tous leurs péchés ; afin que, par ces pieux offices d’expiation, elles obtiennent une miséricorde éternelle.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '11. Pour le père et la mère :',
          la: 'Súscipe sacrifícium, Dómine, quod tibi pro animábus patris et matris meæ (paréntum nostrórum) óffero : eísque gáudium sempitérnum in regióne vivórum concéde ; meque (nosque) cum illis felicitáti Sanctórum coniúnge.',
          fr: 'Recevez, Seigneur, le sacrifice que je vous offre pour les âmes de mon père et de ma mère (de nos parents) ; accordez-leur la joie éternelle dans la terre des vivants, et unissez-moi (unissez-nous) avec eux à la félicité des Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '12. Pour le père seul :',
          la: 'Súscipe sacrifícium, Dómine, quod tibi pro ánima patris mei (nostri) óffero : eíque gáudium sempitérnum in regióne vivórum concéde ; meque (nosque) cum illo felicitáti Sanctórum coniúnge.',
          fr: 'Recevez, Seigneur, le sacrifice que je vous offre pour l’âme de mon père (de notre père) ; accordez-lui la joie éternelle dans la terre des vivants, et unissez-moi (unissez-nous) avec lui à la félicité des Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '13. Pour la mère seule :',
          la: 'Súscipe sacrifícium, Dómine, quod tibi pro ánima matris meæ (nostræ) óffero : eíque gáudium sempitérnum in regióne vivórum concéde ; meque (nosque) cum illa felicitáti Sanctórum coniúnge.',
          fr: 'Recevez, Seigneur, le sacrifice que je vous offre pour l’âme de ma mère (de notre mère) ; accordez-lui la joie éternelle dans la terre des vivants, et unissez-moi (unissez-nous) avec elle à la félicité des Saints.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '14. Pour les frères, les proches et les bienfaiteurs défunts :',
          la: 'Deus, cuius misericórdiæ non est númerus, súscipe propítius preces humilitátis nostræ : et animábus fratrum, propinquórum, et benefactórum nostrórum, quibus tui nóminis dedísti confessiónem, per hæc sacraménta salútis nostræ, cunctórum remissiónem tríbue peccatórum.',
          fr: 'Ô Dieu, dont la miséricorde est sans mesure, recevez avec bonté les prières de notre humilité ; et, par ces sacrements de notre salut, accordez la rémission de tous leurs péchés aux âmes de nos frères, de nos proches et de nos bienfaiteurs, à qui vous avez donné de confesser votre nom.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '15. Pour ceux qui reposent dans le cimetière :',
          la: 'Pro animábus famulórum, famularúmque tuárum, et ómnium catholicórum hic et ubíque in Christo dormiéntium, hóstiam, Dómine, súscipe benígnus oblátam : ut hoc sacrifício singulári, vínculis horréndæ mortis exúti, vitam mereántur ætérnam.',
          fr: 'Recevez avec bienveillance, Seigneur, l’hostie offerte pour les âmes de vos serviteurs et de vos servantes, et de tous les catholiques qui dorment dans le Christ, ici et en tout lieu ; afin que, délivrés par ce sacrifice unique des liens de l’horrible mort, ils méritent la vie éternelle.',
          conclusion: 'per-eundem',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '16. Pour plusieurs défunts :',
          la: 'Ánnue nobis, quǽsumus, Dómine, ut animábus famulórum, famularúmque tuárum hæc prosit oblátio : quam immolándo, totíus mundi tribuísti relaxári delícta.',
          fr: 'Accordez-nous, nous vous en prions, Seigneur, que cette oblation soit utile aux âmes de vos serviteurs et de vos servantes, puisque, par son immolation, vous avez donné au monde entier la rémission de ses péchés.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '17. Autres oraisons pour plusieurs défunts :',
          la: 'His, Dómine, quǽsumus, placátus inténde munéribus : et, quod ad laudem tui nóminis supplicántes offérimus, ad indulgéntiam profíciat defunctórum.',
          fr: 'Regardez avec faveur, nous vous en prions, Seigneur, ces dons ; et que ce que nous vous offrons en suppliant, pour la louange de votre nom, serve au pardon des défunts.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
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
      rubrique: 'Pour tous les fidèles défunts :',
      la: 'Animábus, quǽsumus, Dómine, famulórum, famularúmque tuárum orátio profíciat supplicántium : ut eas et a peccátis ómnibus éxuas, et tuæ redemptiónis fácias esse partícipes :',
      fr: 'Que la prière de ceux qui vous supplient profite, nous vous en prions, Seigneur, aux âmes de vos serviteurs et de vos servantes ; délivrez-les de tous leurs péchés, et faites qu’elles aient part à votre rédemption.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: '1. Pour un souverain Pontife défunt :',
          la: 'Prosit, quǽsumus, Dómine, ánimæ fámuli tui N. Summi Pontíficis, misericórdiæ tuæ imploráta cleméntia : ut eius, in quo sperávit et crédidit, ætérnum cápiat, te miseránte, consórtium.',
          fr: 'Que la clémence de votre miséricorde, que nous avons implorée, soit utile, nous vous en prions, Seigneur, à l’âme de votre serviteur N., souverain Pontife ; afin que, par votre miséricorde, il jouisse éternellement de la société de celui en qui il a espéré et cru.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '2. Pour des évêques et des prêtres défunts :',
          la: 'Prosit, quǽsumus, Dómine, animábus famulórum tuórum Pontíficum, seu sacerdótum, misericórdiæ tuæ imploráta cleméntia : ut eius, in quo speravérunt et credidérunt, ætérnum cápiant, te miseránte, consórtium.',
          fr: 'Que la clémence de votre miséricorde, que nous avons implorée, soit utile, nous vous en prions, Seigneur, aux âmes de vos serviteurs, Évêques ou Prêtres ; afin que, par votre miséricorde, ils jouissent éternellement de la société de celui en qui ils ont espéré et cru.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '3. Pour un cardinal évêque, ou pour un cardinal prêtre revêtu de la dignité épiscopale :',
          la: 'Prosit, quǽsumus, Dómine, ánimæ fámuli tui N. Epíscopi (Presbýteri) Cardinális, misericórdiæ tuæ imploráta cleméntia : ut eius, in quo sperávit et crédidit, ætérnum cápiat, te miseránte, consórtium.',
          fr: 'Que la clémence de votre miséricorde, que nous avons implorée, soit utile, nous vous en prions, Seigneur, à l’âme de votre serviteur N., Cardinal Évêque (Prêtre) ; afin que, par votre miséricorde, il jouisse éternellement de la société de celui en qui il a espéré et cru.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '4. Pour un cardinal prêtre sans la dignité épiscopale, ou pour un cardinal diacre :',
          la: 'Prosit, quǽsumus, Dómine, ánimæ fámuli tui N. Presbýteri (Diáconi) Cardinális, misericórdiæ tuæ imploráta cleméntia : ut eius, in quo sperávit et crédidit, ætérnum cápiat, te miseránte, consórtium.',
          fr: 'Que la clémence de votre miséricorde, que nous avons implorée, soit utile, nous vous en prions, Seigneur, à l’âme de votre serviteur N., Cardinal Prêtre (Diacre) ; afin que, par votre miséricorde, il jouisse éternellement de la société de celui en qui il a espéré et cru.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '5. Pour un évêque défunt :',
          la: 'Prosit, quǽsumus, Dómine, ánimæ fámuli tui N. Pontíficis, misericórdiæ tuæ imploráta cleméntia : ut eius, in quo sperávit et crédidit, ætérnum cápiat, te miseránte, consórtium.',
          fr: 'Que la clémence de votre miséricorde, que nous avons implorée, soit utile, nous vous en prions, Seigneur, à l’âme de votre serviteur N., Évêque ; afin que, par votre miséricorde, il jouisse éternellement de la société de celui en qui il a espéré et cru.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '5. Pour plusieurs évêques défunts :',
          la: 'Prosit, quǽsumus, Dómine, animábus famulórum tuórum N. et N. Pontíficum, misericórdiæ tuæ imploráta cleméntia : ut eius, in quo speravérunt et credidérunt, ætérnum cápiant, te miseránte, consórtium.',
          fr: 'Que la clémence de votre miséricorde, que nous avons implorée, soit utile, nous vous en prions, Seigneur, aux âmes de vos serviteurs N. et N., Évêques ; afin que, par votre miséricorde, ils jouissent éternellement de la société de celui en qui ils ont espéré et cru.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '6. Autre oraison pour un évêque défunt :',
          la: 'His sacrifíciis, quǽsumus, omnípotens Deus, purgáta ánima fámuli tui N. Epíscopi, ad indulgéntiam et refrigérium sempitérnum perveníre mereátur.',
          fr: 'Que l’âme de votre serviteur N., Évêque, purifiée par ces sacrifices, nous vous en prions, Dieu tout-puissant, mérite de parvenir au pardon et au rafraîchissement éternel.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '6. Autre oraison pour plusieurs évêques défunts :',
          la: 'His sacrifíciis, quǽsumus, omnípotens Deus, purgátæ ánimæ famulórum tuórum N. et N. Pontíficum, ad indulgéntiam et refrigérium sempitérnum perveníre mereántur.',
          fr: 'Que les âmes de vos serviteurs N. et N., Évêques, purifiées par ces sacrifices, nous vous en prions, Dieu tout-puissant, méritent de parvenir au pardon et au rafraîchissement éternel.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '7. Pour un prêtre défunt :',
          la: 'Prosit, quǽsumus, Dómine, ánimæ fámuli tui N. Sacerdótis, misericórdiæ tuæ imploráta cleméntia : ut eius, in quo sperávit et crédidit, ætérnum cápiat, te miseránte, consórtium.',
          fr: 'Que la clémence de votre miséricorde, que nous avons implorée, soit utile, nous vous en prions, Seigneur, à l’âme de votre serviteur N., Prêtre ; afin que, par votre miséricorde, il jouisse éternellement de la société de celui en qui il a espéré et cru.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '7. Pour plusieurs prêtres défunts :',
          la: 'Prosit, quǽsumus, Dómine, animábus famulórum tuórum N. et N. Sacerdótum, misericórdiæ tuæ imploráta cleméntia : ut eius, in quo speravérunt et credidérunt, ætérnum cápiant, te miseránte, consórtium.',
          fr: 'Que la clémence de votre miséricorde, que nous avons implorée, soit utile, nous vous en prions, Seigneur, aux âmes de vos serviteurs N. et N., Prêtres ; afin que, par votre miséricorde, ils jouissent éternellement de la société de celui en qui ils ont espéré et cru.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '8. Autre oraison pour un prêtre défunt :',
          la: 'Præsta, quǽsumus, omnípotens Deus : ut ánimam fámuli tui N. Sacerdótis in congregatióne iustórum ætérnæ beatitúdinis iúbeas esse consórtem.',
          fr: 'Faites, nous vous en prions, Dieu tout-puissant, que l’âme de votre serviteur N., Prêtre, ait part, dans l’assemblée des justes, à la béatitude éternelle.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '8. Autre oraison pour plusieurs prêtres défunts :',
          la: 'Præsta, quǽsumus, omnípotens Deus : ut ánimas famulórum tuórum N. et N. Sacerdótum in congregatióne iustórum ætérnæ beatitúdinis iúbeas esse consórtes.',
          fr: 'Faites, nous vous en prions, Dieu tout-puissant, que les âmes de vos serviteurs N. et N., Prêtres, aient part, dans l’assemblée des justes, à la béatitude éternelle.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '9. Pour un défunt (s’il faut une autre oraison pour lui, on dit celle d’une défunte, plus bas, en changeant le genre) :',
          la: 'Absólve, quǽsumus, Dómine, ánimam fámuli tui N. ab omni vínculo delictórum : ut in resurrectiónis glória inter Sanctos et eléctos tuos resuscitátus respíret.',
          fr: 'Délivrez, nous vous en prions, Seigneur, l’âme de votre serviteur N. de tous les liens de ses péchés ; afin que, ressuscité dans la gloire de la résurrection, il revive parmi vos Saints et vos élus.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '9. Pour plusieurs défunts, même hommes et femmes (pour un défunt et une défunte dont on ignore les noms, on dit *fámuli* et *fámulæ tuæ*) :',
          la: 'Absólve, quǽsumus, Dómine, ánimas famulórum tuórum N. et N. ab omni vínculo delictórum : ut in resurrectiónis glória inter Sanctos et eléctos tuos resuscitáti respírent.',
          fr: 'Délivrez, nous vous en prions, Seigneur, les âmes de vos serviteurs N. et N. de tous les liens de leurs péchés ; afin que, ressuscités dans la gloire de la résurrection, ils revivent parmi vos Saints et vos élus.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '10. Pour une défunte (s’il faut une autre oraison pour elle, on dit celle d’un défunt, plus haut, en changeant le genre) :',
          la: 'Invéniat, quǽsumus, Dómine, ánima fámulæ tuæ N. lucis ætérnæ consórtium : cuius perpétuæ misericórdiæ consecúta est sacraméntum.',
          fr: 'Que l’âme de votre servante N., nous vous en prions, Seigneur, ait part à la lumière éternelle, elle qui a reçu le sacrement de votre éternelle miséricorde.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '10. Pour plusieurs défuntes :',
          la: 'Invéniant, quǽsumus, Dómine, ánimæ famulárum tuárum N. et N. lucis ætérnæ consórtium : cuius perpétuæ misericórdiæ consecútæ sunt sacraméntum.',
          fr: 'Que les âmes de vos servantes N. et N., nous vous en prions, Seigneur, aient part à la lumière éternelle, elles qui ont reçu le sacrement de votre éternelle miséricorde.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '11. Pour le père et la mère :',
          la: 'Cæléstis participátio sacraménti, quǽsumus, Dómine, animábus patris et matris meæ (paréntum nostrórum) réquiem et lucem obtíneat perpétuam : meque (nosque) cum illis grátia tua corónet ætérna.',
          fr: 'Que la participation à ce sacrement céleste, nous vous en prions, Seigneur, obtienne aux âmes de mon père et de ma mère (de nos parents) le repos et la lumière éternelle ; et que votre grâce éternelle me couronne (nous couronne) avec eux.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '12. Pour le père seul :',
          la: 'Cæléstis participátio sacraménti, quǽsumus, Dómine, ánimæ patris mei (nostri) réquiem et lucem obtíneat perpétuam : meque (nosque) cum illo grátia tua corónet ætérna.',
          fr: 'Que la participation à ce sacrement céleste, nous vous en prions, Seigneur, obtienne à l’âme de mon père (de notre père) le repos et la lumière éternelle ; et que votre grâce éternelle me couronne (nous couronne) avec lui.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '13. Pour la mère seule :',
          la: 'Cæléstis participátio sacraménti, quǽsumus, Dómine, ánimæ matris meæ (nostræ) réquiem et lucem obtíneat perpétuam : meque (nosque) cum illa grátia tua corónet ætérna.',
          fr: 'Que la participation à ce sacrement céleste, nous vous en prions, Seigneur, obtienne à l’âme de ma mère (de notre mère) le repos et la lumière éternelle ; et que votre grâce éternelle me couronne (nous couronne) avec elle.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '14. Pour les frères, les proches et les bienfaiteurs défunts :',
          la: 'Præsta, quǽsumus, omnípotens et miséricors Deus : ut ánimæ fratrum, propinquórum, et benefactórum nostrórum, pro quibus hoc sacrifícium laudis tuæ obtúlimus maiestáti ; per huius virtútem sacraménti a peccátis ómnibus expiátæ, lucis perpétuæ, te miseránte, recípiant beatitúdinem.',
          fr: 'Faites, nous vous en prions, Dieu tout-puissant et miséricordieux, que les âmes de nos frères, de nos proches et de nos bienfaiteurs, pour lesquelles nous avons offert à votre majesté ce sacrifice de louange, purifiées de tous leurs péchés par la vertu de ce sacrement, reçoivent de votre miséricorde la béatitude de la lumière éternelle.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '15. Pour ceux qui reposent dans le cimetière :',
          la: 'Deus, fidélium lumen animárum, adésto supplicatiónibus nostris : et da fámulis et famulábus tuis, quorum córpora hic et ubíque in Christo requiéscunt, refrigérii sedem, quiétis beatitúdinem, et lúminis claritátem.',
          fr: 'Ô Dieu, lumière des âmes fidèles, soyez attentif à nos supplications ; et donnez à vos serviteurs et à vos servantes, dont les corps reposent dans le Christ, ici et en tout lieu, le séjour du rafraîchissement, la béatitude du repos et la clarté de la lumière.',
          conclusion: 'per-eundem',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '16. Pour plusieurs défunts :',
          la: 'Deus, cui soli cómpetit medicínam præstáre post mortem : præsta, quǽsumus ; ut ánimæ famulórum, famularúmque tuárum, terrénis exútæ contágiis, in tuæ redemptiónis parte numeréntur :',
          fr: 'Ô Dieu, à qui seul il appartient de donner un remède après la mort, faites, nous vous en prions, que les âmes de vos serviteurs et de vos servantes, dépouillées des souillures de la terre, soient comptées parmi ceux que vous avez rachetés.',
          conclusion: 'qui-vivis',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: '17. Autres oraisons pour plusieurs défunts :',
          la: 'Súpplices, Dómine, pro animábus famulórum, famularúmque tuárum preces effúndimus : obsecrántes ; ut, quidquid conversatióne contraxérunt humána, cleménter indúlgeas, et eas in tuórum sede lætántium constítuas redemptórum.',
          fr: 'Suppliants, Seigneur, nous répandons nos prières pour les âmes de vos serviteurs et de vos servantes, vous conjurant de leur pardonner avec clémence toutes les fautes contractées dans leur vie parmi les hommes, et de les établir dans la demeure où vos rachetés se réjouissent.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    }
  }
];
