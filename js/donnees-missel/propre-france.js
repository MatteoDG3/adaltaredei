/* =========================================================================
   propre-france.js — Propre de la messe : propre de France
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. L'Ordo ne
   propose jamais ces messes. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_FRANCE = [
  {
    code: 'france-sainte-jeanne-d-arc',
    titre_la: 'S. Ioánnæ de Arc Vírginis',
    titre_fr: 'Sainte Jeanne d’Arc, vierge',
    preface: 'saints',
    rubrique: 'En France, le 30 mai. Sainte Jeanne d’Arc est patronne secondaire de la France.',
    introit: {
      reference: 'Exode 15, 1 et 2 ; Psaume 97, 1',
      la: 'Cantémus Dómino : glorióse enim magnificátus est. Fortitúdo mea et laus mea Dóminus, et factus est mihi in salútem. ({T. P.} Allelúia, allelúia.)\nPs. Cantáte Dómino cánticum novum, quia mirabília fecit.\n℣. Glória Patri.',
      fr: 'Chantons au Seigneur, car il a fait éclater sa gloire. Le Seigneur est ma force et ma louange, et il est devenu mon salut. ({T. P.} Alléluia, alléluia.)\nPs. Chantez au Seigneur un cantique nouveau, car il a fait des merveilles.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui beátam Ioánnam Vírginem ad fidem ac pátriam tuéndam mirabíliter suscitásti : da, quǽsumus, eius intercessióne ; ut Ecclésia tua, hóstium superátis insídiis, perpétua pace fruátur.',
      fr: 'Ô Dieu, qui avez suscité merveilleusement la bienheureuse Vierge Jeanne pour défendre la foi et la patrie, faites, nous vous en prions, par son intercession, que votre Église, triomphant des embûches de ses ennemis, jouisse d’une paix perpétuelle.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Sagesse 8, 9-15',
      titre_la: 'Léctio libri Sapiéntiæ.',
      titre_fr: 'Lecture du livre de la Sagesse.',
      la: 'Propósui sapiéntiam addúcere mihi ad convivéndum : sciens quóniam mecum communicábit de bonis, et erit allocútio cogitatiónis et tǽdii mei. Habébo, propter hanc, claritátem ad turbas, et honórem apud senióres iúvenis : et acútus invéniar in iudício, et in conspéctu poténtium admirábilis ero, et fácies príncipum mirabúntur me : tacéntem me sustinébunt, et loquéntem me respícient, et sermocinánte me plura, manus ori suo impónent. Prætérea habébo, per hanc, immortalitátem : et memóriam ætérnam his, qui post me futúri sunt, relínquam. Dispónam pópulos : et natiónes mihi erunt súbditæ. Timébunt me audiéntes reges horréndi : in multitúdine vidébor bonus, et in bello fortis.',
      fr: 'J’ai résolu de la prendre avec moi pour compagne de ma vie, sachant qu’elle me fera part de ses biens, et qu’elle sera ma consolation dans mes peines et dans mes ennuis. J’aurai, grâce à elle, de la gloire auprès des foules, et, quoique jeune, de l’honneur auprès des vieillards ; on reconnaîtra ma pénétration dans les jugements, je paraîtrai admirable en présence des puissants, et les princes témoigneront leur étonnement sur leurs visages. Quand je me tairai, ils attendront que je parle ; quand je parlerai, ils me regarderont attentivement, et si je prolonge mes discours, ils mettront la main sur leur bouche. C’est par elle aussi que j’aurai l’immortalité, et que je laisserai un souvenir à ceux qui vivront après moi. Je gouvernerai les peuples, et les nations me seront soumises. Les rois redoutables craindront lorsqu’ils entendront parler de moi. Je me montrerai bon pour mon peuple, et vaillant à la guerre.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Juges 5, 8-11',
      la: 'Nova bella elégit Dóminus, et portas hóstium ipse subvértit.\n℣. Ubi collísi sunt currus, et hóstium suffocátus est exércitus, ibi narréntur iustítiæ Dómini, et cleméntia eius in fortes Israël.',
      fr: 'Le Seigneur a choisi des combats nouveaux, et lui-même a renversé les portes des ennemis.\n℣. Là où les chars ont été brisés, et où l’armée des ennemis a été étouffée, que l’on raconte les justices du Seigneur, et sa clémence envers les braves d’Israël.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Judith 13, 17-18',
      la: 'Allelúia, allelúia.\n℣. Laudáte Dóminum Deum nostrum, qui non deséruit sperántes in se, et in me ancílla sua adimplévit misericórdiam suam, quam promísit dómui Israël. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Louez le Seigneur notre Dieu, qui n’a pas abandonné ceux qui espéraient en lui, et qui a accompli en moi, sa servante, la miséricorde qu’il avait promise à la maison d’Israël. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Aux messes votives, après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Judith 6, 15 ; 2 Machabées 1, 5 ; Judith 15, 11 ; 8, 29',
      la: 'Benedíctus es, Dómine, qui non derelínquis præsuméntes de te : et præsuméntes de se, et de sua virtúte gloriántes, humílias.\n℣. Exaudívit Dóminus oratiónem puéllæ suæ, qua orávit pro nobis, ut reconciliétur nobíscum Deus.\n℣. Fecísti viríliter, et confortátum est cor tuum : manus Dómini confortávit te, et ídeo eris benedícta in ætérnum.\n℣. Nunc ergo ora pro nobis, quóniam múlier sancta es, et timens Deum.',
      fr: 'Vous êtes béni, Seigneur, vous qui n’abandonnez pas ceux qui comptent sur vous, et qui humiliez ceux qui comptent sur eux-mêmes et se glorifient de leur force.\n℣. Le Seigneur a exaucé la prière de sa servante, par laquelle elle a prié pour nous, afin que Dieu se réconcilie avec nous.\n℣. Vous avez agi avec un courage viril, et votre cœur s’est affermi ; la main du Seigneur vous a fortifiée, et c’est pourquoi vous serez bénie éternellement.\n℣. Maintenant donc, priez pour nous, car vous êtes une femme sainte et craignant Dieu.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Judith 15, 11 ; 8, 29',
        la: 'Allelúia, allelúia.\n℣. Fecísti viríliter, et confortátum est cor tuum : manus Dómini confortávit te, et ídeo eris benedícta in ætérnum. Allelúia.\n℣. Nunc ergo ora pro nobis, quóniam múlier sancta es, et timens Deum. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Vous avez agi avec un courage viril, et votre cœur s’est affermi ; la main du Seigneur vous a fortifiée, et c’est pourquoi vous serez bénie éternellement. Alléluia.\n℣. Maintenant donc, priez pour nous, car vous êtes une femme sainte et craignant Dieu. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 16, 24-27',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Si quis vult post me veníre, ábneget semetípsum, et tollat crucem suam, et sequátur me. Qui enim volúerit ánimam suam salvam fácere, perdet eam : qui autem perdíderit ánimam suam propter me, invéniet eam. Quid enim prodest hómini, si mundum univérsum lucrétur, ánimæ vero suæ detriméntum patiátur ? Aut quam dabit homo commutatiónem pro ánima sua ? Fílius enim hóminis ventúrus est in glória Patris sui cum Ángelis suis : et tunc reddet unicuíque secúndum ópera eius.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Si quelqu’un veut venir après moi, qu’il renonce à lui-même, et qu’il porte sa croix, et qu’il me suive. Car celui qui voudra sauver sa vie, la perdra ; mais celui qui perdra sa vie à cause de moi, la trouvera. Que sert à l’homme de gagner le monde entier, s’il perd son âme ? ou qu’est-ce que l’homme donnera en échange de son âme ? Car le Fils de l’homme viendra dans la gloire de son Père avec ses anges, et alors il rendra à chacun selon ses œuvres.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Judith 15, 10',
      la: 'Benedixérunt eam omnes una voce, dicéntes : Tu glória Ierúsalem, tu lætítia Israël, tu honorificéntia pópuli nostri. ({T. P.} Allelúia.)',
      fr: 'Tous la bénirent d’une seule voix, en disant : Vous êtes la gloire de Jérusalem, vous êtes la joie d’Israël, vous êtes l’honneur de notre peuple. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Hæc hóstia salutáris, Dómine, illam nobis in rebus árduis cónferat fortitúdinem, cuius beáta Ioánna, sub tanta discríminum varietáte, tam insígnia prǽbuit exémpla : ut, ad inimícos repelléndos, étiam belli perícula subíre non dubitáverit.',
      fr: 'Que cette hostie salutaire, Seigneur, nous donne dans les difficultés cette force dont la bienheureuse Jeanne, au milieu de tant de périls divers, a donné de si éclatants exemples, au point que, pour repousser les ennemis, elle n’hésita pas à affronter même les dangers de la guerre.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 22, 4',
      la: 'Si ambulávero in médio umbræ mortis, non timébo mala, quóniam tu mecum es, Dómine Iesu. ({T. P.} Allelúia.)',
      fr: 'Quand je marcherais au milieu de l’ombre de la mort, je ne craindrai aucun mal, car vous êtes avec moi, Seigneur Jésus. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Cælésti pane reféctos, qui tóties beátam Ioánnam áluit ad victóriam : præsta, quǽsumus, omnípotens Deus ; ut hoc salútis aliméntum de inimícis nostris victóres nos effíciat.',
      fr: 'Refaits par le pain céleste, qui tant de fois a nourri la bienheureuse Jeanne pour la victoire, nous vous en prions, Dieu tout-puissant : faites que cet aliment du salut nous rende vainqueurs de nos ennemis.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'france-saint-vincent-de-paul',
    titre_la: 'S. Vincéntii a Paulo Confessóris',
    titre_fr: 'Saint Vincent de Paul, confesseur (messe propre à certains lieux)',
    preface: 'saints',
    rubrique: 'Le 19 juillet, dans les lieux où cette messe est accordée ; elle est distincte de celle du calendrier général, le même jour.',
    introit: {
      reference: 'Psaume 131, 15-16 et 1',
      la: 'Páuperes Sion saturábo pánibus : sacerdótes eius índuam salutári, et sancti eius exsultatióne exsultábunt.\nPs. Meménto, Dómine, David : et omnis mansuetúdinis eius.\n℣. Glória Patri.',
      fr: 'Je rassasierai de pain les pauvres de Sion ; je revêtirai ses prêtres de salut, et ses saints tressailliront d’allégresse.\nPs. Souvenez-vous, Seigneur, de David et de toute sa douceur.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui, ad salútem páuperum et cleri disciplínam, novam in Ecclésia tua per beátum Vincéntium famíliam congregásti : da, quǽsumus ; ut, eódem nos quoque spíritu fervéntes, et amémus quod amávit, et quod dócuit operémur.',
      fr: 'Ô Dieu, qui, pour le salut des pauvres et la discipline du clergé, avez rassemblé dans votre Église, par le bienheureux Vincent, une famille nouvelle, faites, nous vous en prions, que, brûlant nous aussi du même esprit, nous aimions ce qu’il a aimé, et pratiquions ce qu’il a enseigné.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '1 Corinthiens 1, 26-31 ; 2, 1-2',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Corínthios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Corinthiens.',
      la: 'Vidéte enim vocatiónem vestram, fratres ; quia non multi sapiéntes secúndum carnem, non multi poténtes, non multi nóbiles. Sed quæ stulta sunt mundi elégit Deus, ut confúndat sapiéntes ; et infírma mundi elégit Deus, ut confúndat fórtia, et ignobília mundi et contemptibília elégit Deus et ea quæ non sunt, ut ea quæ sunt destrúeret, ut non gloriétur omnis caro in conspéctu eius. Ex ipso autem vos estis in Christo Iesu, qui factus est nobis sapiéntia a Deo et iustítia et sanctificátio et redémptio ; ut, quemádmodum scriptum est, Qui gloriátur, in Dómino gloriétur. Et ego, cum veníssem ad vos, fratres, veni non in sublimitáte sermónis aut sapiéntiæ annúntians vobis testimónium Christi. Non enim iudicávi me scire áliquid inter vos, nisi Iesum Christum et hunc crucifíxum.',
      fr: 'Voyez, mes frères, quels sont parmi vous ceux qui ont été appelés : il n’y a ni beaucoup de sages selon la chair, ni beaucoup de puissants, ni beaucoup de nobles. Mais Dieu a choisi les choses folles du monde, pour confondre les sages ; et Dieu a choisi les choses faibles du monde, pour confondre les forts ; et Dieu a choisi les choses viles du monde et les choses méprisables, et celles qui ne sont rien, pour détruire celles qui sont, afin que nulle chair ne se glorifie devant lui. C’est par lui que vous êtes dans le Christ Jésus, qui est devenu pour nous, de la part de Dieu, sagesse, justice, sanctification et rédemption ; afin que, selon qu’il est écrit, celui qui se glorifie se glorifie dans le Seigneur. Pour moi, frères, lorsque je suis venu à vous, je ne suis pas venu vous annoncer le témoignage du Christ avec la sublimité du discours ou de la sagesse. Car je n’ai pas jugé savoir autre chose parmi vous que Jésus-Christ, et Jésus-Christ crucifié.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Luc 4, 18 ; Psaume 67, 11-12',
      la: 'Evangelizáre paupéribus misit me, sanáre contrítos corde.\n℣. Parásti in dulcédine tua páuperi, Deus : Dóminus dabit verbum evangelizántibus, virtúte multa.',
      fr: 'Il m’a envoyé évangéliser les pauvres, guérir ceux qui ont le cœur brisé.\n℣. Dans votre douceur, ô Dieu, vous avez pourvu aux besoins du pauvre ; le Seigneur donnera la parole à ceux qui évangélisent, avec une grande puissance.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Isaïe 52, 7',
      la: 'Allelúia, allelúia.\n℣. Quam pulchri super montes pedes annuntiántis et prædicántis pacem, annuntiántis bonum, prædicántis salútem ! Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Qu’ils sont beaux sur les montagnes, les pieds de celui qui annonce et qui prêche la paix, qui annonce le bonheur, qui prêche le salut ! Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Aux messes votives, après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Proverbes 31, 20 ; Psaume 40, 2 ; 111, 5-6',
      la: 'Manum suam apéruit ínopi, et palmas suas exténdit ad páuperem.\n℣. Beátus qui intéllegit super egénum et páuperem : in die mala liberábit eum Dóminus.\n℣. Iucúndus homo qui miserétur et cómmodat : dispónet sermónes suos in iudício, quia in ætérnum non commovébitur.',
      fr: 'Il a ouvert sa main à l’indigent, et il a étendu ses bras vers le pauvre.\n℣. Heureux celui qui est attentif au malheureux et au pauvre ; au jour mauvais, le Seigneur le délivrera.\n℣. Heureux l’homme qui a pitié et qui prête ; il réglera ses discours avec jugement, car il ne sera jamais ébranlé.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Aux messes votives, au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Isaïe 52, 7 et 11',
        la: 'Allelúia, allelúia.\n℣. Quam pulchri super montes pedes annuntiántis et prædicántis pacem, annuntiántis bonum, prædicántis salútem ! Allelúia.\n℣. Exíte de médio Babylónis : mundámini, qui fertis vasa Dómini. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Qu’ils sont beaux sur les montagnes, les pieds de celui qui annonce et qui prêche la paix, qui annonce le bonheur, qui prêche le salut ! Alléluia.\n℣. Sortez du milieu de Babylone ; purifiez-vous, vous qui portez les vases du Seigneur. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 9, 35-38',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Circuíbat Iesus omnes civitátes, et castélla, docens in synagógis eórum, et prǽdicans Evangélium regni, et curans omnem languórem, et omnem infirmitátem. Videns autem turbas, misértus est eis : quia erant vexáti, et iacéntes sicut oves non habéntes pastórem. Tunc dicit discípulis suis : Messis quidem multa, operárii autem pauci. Rogáte ergo Dóminum messis, ut mittat operários in messem suam.',
      fr: 'En ce temps-là, Jésus parcourait toutes les villes et les villages, enseignant dans leurs synagogues, et prêchant l’Évangile du royaume, et guérissant toute langueur et toute infirmité. Et voyant les foules, il en eut compassion ; car elles étaient accablées, et gisaient comme des brebis qui n’ont point de pasteur. Alors il dit à ses disciples : La moisson est grande, mais il y a peu d’ouvriers. Priez donc le Maître de la moisson d’envoyer des ouvriers dans sa moisson.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: '3 Rois 8, 58',
      la: 'Inclínet Dóminus Deus noster corda nostra ad se, ut ambulémus in univérsis viis eius, et custodiámus mandáta eius et cæremónias eius, et iudícia quæcúmque mandávit pátribus nostris.',
      fr: 'Que le Seigneur notre Dieu incline vers lui nos cœurs, afin que nous marchions dans toutes ses voies, et que nous gardions ses commandements, ses cérémonies et toutes les ordonnances qu’il a prescrites à nos pères.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Deus, qui beáto Vincéntio, divína quotídie celebránti mystéria, tribuísti quod tractábat imitári : eius nobis précibus indúlge ; ut, immaculátam hóstiam offeréntes, ipsi quoque in holocáustum tibi accéptum transeámus.',
      fr: 'Ô Dieu, qui avez donné au bienheureux Vincent, célébrant chaque jour les divins mystères, d’imiter ce qu’il accomplissait, accordez-nous, par ses prières, qu’en offrant l’hostie immaculée, nous devenions nous aussi un holocauste qui vous soit agréable.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 106, 8-9',
      la: 'Confiteántur Dómino misericórdiæ eius, et mirabília eius fíliis hóminum : quia satiávit ánimam inánem, et ánimam esuriéntem satiávit bonis.',
      fr: 'Que les miséricordes du Seigneur le louent, et ses merveilles envers les enfants des hommes ; car il a rassasié l’âme vide, et il a comblé de biens l’âme affamée.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Cæléstibus, Dómine, refécti sacraméntis : quǽsumus ; ut, ad evangelizántem paupéribus Fílium tuum imitándum, beáti Vincéntii, sicut exémplis provocámur, ita et patrocíniis adiuvémur.',
      fr: 'Refaits par les sacrements célestes, nous vous en prions, Seigneur : pour imiter votre Fils évangélisant les pauvres, que nous soyons aidés par la protection du bienheureux Vincent, comme nous sommes stimulés par ses exemples.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'france-saint-jean-marie-vianney',
    titre_la: 'S. Ioánnis Maríæ Vianney Confessóris',
    titre_fr: 'Saint Jean-Marie Vianney, confesseur (messe propre à certains lieux)',
    preface: 'saints',
    rubrique: 'Le 8 août, dans les lieux où cette messe est accordée ; elle est distincte de celle du calendrier général, le même jour.',
    introit: {
      reference: 'Galates 6, 14 ; Psaume 30, 2',
      la: 'Mihi autem absit gloriári, nisi in cruce Dómini nostri Iesu Christi, per quem mihi mundus crucifíxus est, et ego mundo.\nPs. In te, Dómine, sperávi, non confúndar in ætérnum : in iustítia tua líbera me.\n℣. Glória Patri.',
      fr: 'Pour moi, loin de moi la pensée de me glorifier, si ce n’est dans la croix de notre Seigneur Jésus-Christ, par qui le monde est crucifié pour moi, et moi pour le monde.\nPs. En vous, Seigneur, j’ai espéré ; que je ne sois pas confondu à jamais ; dans votre justice, délivrez-moi.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Omnípotens et miséricors Deus, qui sanctum Ioánnem Maríam pastoráli stúdio et iugi oratiónis ac pæniténtiæ ardóre mirábilem effecísti : da, quǽsumus, ut eius exémplo et intercessióne, ánimas fratrum lucrári Christo, et cum eis ætérnam glóriam cónsequi valeámus.',
      fr: 'Dieu tout-puissant et miséricordieux, qui avez rendu saint Jean-Marie admirable par son zèle pastoral et par son ardeur continuelle à la prière et à la pénitence, faites, nous vous en prions, que, par son exemple et son intercession, nous puissions gagner au Christ les âmes de nos frères, et obtenir avec eux la gloire éternelle.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Ézéchiel 33, 7 et 10-12',
      titre_la: 'Léctio Ezechiélis Prophétæ.',
      titre_fr: 'Lecture du prophète Ézéchiel.',
      la: 'Et tu, fili hóminis, speculatórem dedi te dómui Israël ; áudiens ergo ex ore meo sermónem annuntiábis eis ex me. Tu ergo, fili hóminis, dic ad domum Israël : Sic locúti estis dicéntes : Iniquitátes nostræ et peccáta nostra super nos sunt, et in ipsis nos tabéscimus : quómodo ergo vívere potérimus ? Dic ad eos : Vivo ego, dicit Dóminus Deus, nolo mortem ímpii, sed ut convertátur ímpius a via sua et vivat. Convertímini, convertímini a viis vestris péssimis et quare moriémini, domus Israël ? Tu ítaque, fili hóminis, dic ad fílios pópuli tui : Impíetas ímpii non nocébit ei in quacúmque die convérsus fúerit ab impietáte sua.',
      fr: 'Et toi, fils de l’homme, je t’ai établi comme sentinelle pour la maison d’Israël. Tu écouteras donc les paroles de ma bouche, et tu les leur annonceras de ma part. Toi donc, fils de l’homme, dis à la maison d’Israël : Voici le langage que vous avez tenu : Nos iniquités et nos péchés sont sur nous, et par eux nous languissons ; comment donc pourrons-nous vivre ? Dis-leur : Par ma vie, dit le Seigneur Dieu, je ne veux pas la mort de l’impie, mais que l’impie se détourne de sa voie et qu’il vive. Détournez-vous, détournez-vous de vos voies très mauvaises ; et pourquoi mourriez-vous, maison d’Israël ? Toi donc, fils de l’homme, dis aux enfants de ton peuple : L’impiété de l’impie, le jour où il se convertira de son impiété, ne lui nuira point.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 44, 2 ; 38, 4',
      la: 'Eructávit cor meum verbum bonum, dico ego ópera mea regi.\n℣. Concáluit cor meum intra me, et in meditatióne mea exardéscet ignis.',
      fr: 'De mon cœur a jailli une bonne parole ; je dis mes œuvres au roi.\n℣. Mon cœur s’est échauffé au-dedans de moi, et dans ma méditation un feu s’embrasera.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Ecclésiastique 48, 1',
      la: 'Allelúia, allelúia.\n℣. Surréxit quasi ignis, et verbum ipsíus quasi fácula ardébat. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Il s’est levé comme un feu, et sa parole brûlait comme une torche. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Aux messes votives, après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Ézéchiel 34, 15-16',
      la: 'Ego pascam oves meas.\n℣. Quod períerat requíram, et quod abiéctum erat redúcam.\n℣. Quod confráctum fúerat alligábo, et quod infírmum fúerat consolidábo.\n℣. Et quod pingue et forte custódiam.\n℣. Et pascam illas in iudício.',
      fr: 'Moi-même, je ferai paître mes brebis.\n℣. Ce qui était perdu, je le chercherai ; et ce qui était égaré, je le ramènerai.\n℣. Ce qui était brisé, je le panserai ; et ce qui était faible, je le fortifierai.\n℣. Et ce qui est gras et fort, je le garderai.\n℣. Et je les ferai paître avec justice.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Aux messes votives, au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Luc 4, 18 ; 1 Corinthiens 9, 22',
        la: 'Allelúia, allelúia.\n℣. Evangelizáre paupéribus misit me, sanáre contrítos corde. Allelúia.\n℣. Ómnibus ómnia factus sum, ut omnes fácerem salvos. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Il m’a envoyé évangéliser les pauvres, guérir ceux qui ont le cœur brisé. Alléluia.\n℣. Je me suis fait tout à tous, pour les sauver tous. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 9, 35-38 ; 10, 1',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Circuíbat Iesus omnes civitátes et castélla docens in synagógis eórum et prǽdicans evangélium regni et curans omnem languórem et omnem infirmitátem. Videns autem turbas, misértus est eis, quia erant vexáti et iacéntes sicut oves non habéntes pastórem. Tunc dicit discípulis suis : Messis quidem multa, operárii autem pauci ; rogáte ergo Dóminum messis, ut mittat operários in messem suam. Et, convocátis duódecim discípulis suis, dedit illis potestátem spirítuum immundórum, ut eícerent eos et curárent omnem languórem et omnem infirmitátem.',
      fr: 'En ce temps-là, Jésus parcourait toutes les villes et les villages, enseignant dans leurs synagogues, et prêchant l’Évangile du royaume, et guérissant toute langueur et toute infirmité. Et voyant les foules, il en eut compassion ; car elles étaient accablées, et gisaient comme des brebis qui n’ont point de pasteur. Alors il dit à ses disciples : La moisson est grande, mais il y a peu d’ouvriers. Priez donc le Maître de la moisson d’envoyer des ouvriers dans sa moisson. Et ayant appelé ses douze disciples, il leur donna puissance sur les esprits impurs, pour les chasser et pour guérir toute langueur et toute infirmité.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Colossiens 1, 24-25',
      la: 'Gáudeo in passiónibus, et adímpleo ea quæ desunt passiónum Christi in carne mea, pro córpore eius quod est Ecclésia, cuius factus sum ego miníster.',
      fr: 'Je me réjouis dans les souffrances, et j’accomplis dans ma chair ce qui manque aux souffrances du Christ, pour son corps, qui est l’Église, dont j’ai été fait le ministre.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Super hanc illibátam hóstiam, omnípotens sempitérne Deus, descéndat invisíbilis plenitúdo Spíritus Sancti : et præsta, ut, intercedénte beáto Ioánne María, casto córpore et mundo corde ad tantum semper mystérium accedámus.',
      fr: 'Que l’invisible plénitude du Saint-Esprit descende sur cette hostie sans tache, Dieu tout-puissant et éternel ; et faites que, par l’intercession du bienheureux Jean-Marie, nous approchions toujours d’un si grand mystère avec un corps chaste et un cœur pur.',
      conclusion: 'per-dominum-eiusdem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Luc 6, 18, 19',
      la: 'Multitúdo languéntium, et qui vexabántur a spirítibus immúndis veniébant ad Iesum ; quia virtus de illo exíbat, et sanábat omnes.',
      fr: 'Une multitude de malades, et ceux que tourmentaient des esprits impurs, venaient à Jésus ; car une vertu sortait de lui, et il les guérissait tous.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Angelórum dape refécti, te, Dómine, deprecámur : ut sicut in fortitúdine huius panis beátus Ioánnes María advérsa ómnia invícta constántia tolerávit ; ita nos eius méritis et imitatióne, de virtúte in virtútem eúntes, ad te felíciter perducámur.',
      fr: 'Refaits par l’aliment des Anges, nous vous prions, Seigneur : de même que le bienheureux Jean-Marie, dans la force de ce pain, a supporté toutes les adversités avec une constance invincible, faites aussi que, par ses mérites et à son imitation, avançant de vertu en vertu, nous parvenions heureusement jusqu’à vous.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
