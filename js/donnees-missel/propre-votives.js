/* =========================================================================
   propre-votives.js — Propre de la messe : messes votives
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. L'Ordo ne
   propose jamais ces messes. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_VOTIVES = [
  {
    code: 'votive-trinite',
    titre_la: 'Missa de sanctíssima Trinitáte',
    titre_fr: 'Messe votive de la Très Sainte Trinité',
    preface: 'trinite',
    rubrique: 'Le Missel propose cette messe votive le lundi.',
    introit: {
      reference: 'Tobie 12, 6 ; Psaume 8, 2',
      la: 'Benedícta sit sancta Trínitas, atque indivísa únitas : confitébimur ei, quia fecit nobíscum misericórdiam suam. ({T. P.} Allelúia, allelúia.)\nPs. Dómine Dóminus noster : quam admirábile est nomen tuum in univérsa terra !\n℣. Glória Patri.',
      fr: 'Bénie soit la sainte Trinité et l’indivisible unité ; nous lui rendrons gloire, parce qu’elle a usé envers nous de sa miséricorde. ({T. P.} Alléluia, alléluia.)\nPs. Seigneur, notre Seigneur, que votre nom est admirable dans toute la terre !\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Omnípotens sempitérne Deus, qui dedísti fámulis tuis in confessióne veræ fídei, ætérnæ Trinitátis glóriam agnóscere, et in poténtia maiestátis adoráre unitátem : quǽsumus ; ut eiúsdem fídei firmitáte, ab ómnibus semper muniámur advérsis.',
      fr: 'Dieu tout-puissant et éternel, qui avez donné à vos serviteurs, dans la confession de la vraie foi, de reconnaître la gloire de l’éternelle Trinité, et d’adorer l’unité dans la puissance de la majesté, faites, nous vous en prions, que, par la fermeté de cette même foi, nous soyons toujours protégés contre toutes les adversités.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '2 Corinthiens 13, 11-13',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Corínthios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Corinthiens.',
      la: 'Fratres : Gaudéte, perfécti estóte, exhortámini, idem sápite, pacem habéte, et Deus pacis et dilectiónis erit vobíscum. Grátia Dómini nostri Iesu Christi, et cáritas Dei, et communicátio Sancti Spíritus sit cum ómnibus vobis. Amen.',
      fr: 'Mes frères, réjouissez-vous, soyez parfaits, exhortez-vous mutuellement, ayez un même sentiment, vivez en paix, et le Dieu de paix et d’amour sera avec vous. Que la grâce de Notre-Seigneur Jésus-Christ, l’amour de Dieu et la communication du Saint-Esprit soient avec vous tous. Amen.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Daniel 3, 55-56',
      la: 'Benedíctus es, Dómine, qui intuéris abýssos, et sedes super Chérubim.\n℣. Benedíctus es, Dómine, in firmaménto cæli, et laudábilis in sǽcula.',
      fr: 'Vous êtes béni, Seigneur, vous qui regardez au fond des abîmes, et qui êtes assis sur les Chérubins.\n℣. Vous êtes béni, Seigneur, dans le firmament du ciel, et digne de louange dans les siècles.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Daniel 3, 52',
      la: 'Allelúia, allelúia.\n℣. Benedíctus es, Dómine Deus patrum nostrórum, et laudábilis in sǽcula. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Vous êtes béni, Seigneur, Dieu de nos pères, et digne de louange dans les siècles. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      la: 'Te Deum Patrem ingénitum, te Fílium unigénitum, te Spíritum Sanctum Paráclitum, sanctam et indivíduam Trinitátem, toto corde confitémur, laudámus, atque benedícimus.\n℣. Quóniam magnus es tu, et fáciens mirabília : tu es Deus solus.\n℣. Tibi laus, tibi glória, tibi gratiárum áctio in sǽcula sempitérna, o beáta Trínitas.',
      fr: 'Vous, Dieu, Père non engendré, vous, Fils unique, vous, Saint-Esprit consolateur, sainte et indivisible Trinité, de tout notre cœur nous vous confessons, nous vous louons et nous vous bénissons.\n℣. Car vous êtes grand, et vous faites des merveilles ; vous seul êtes Dieu.\n℣. À vous la louange, à vous la gloire, à vous l’action de grâces dans les siècles éternels, ô bienheureuse Trinité.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Daniel 3, 52',
        la: 'Allelúia, allelúia.\n℣. Benedíctus es, Dómine Deus patrum nostrórum, et laudábilis in sǽcula. Allelúia.\n℣. Benedicámus Patrem, et Fílium, cum Sancto Spíritu. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Vous êtes béni, Seigneur, Dieu de nos pères, et digne de louange dans les siècles. Alléluia.\n℣. Bénissons le Père et le Fils, avec le Saint-Esprit. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Jean 15, 26-27 ; 16, 1-4',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Cum vénerit Paráclitus, quem ego mittam vobis a Patre, Spíritum veritátis, qui a Patre procédit, ille testimónium perhibébit de me et vos testimónium perhibébitis, quia ab inítio mecum estis. Hæc locútus sum vobis, ut non scandalizémini. Absque synagógis fácient vos : sed venit hora, ut omnis, qui intérficit vos, arbitrétur obséquium se præstáre Deo. Et hæc fácient vobis, quia non novérunt Patrem neque me. Sed hæc locútus sum vobis, ut, cum vénerit hora eórum, reminiscámini, quia ego dixi vobis.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Lorsque le Paraclet que je vous enverrai de la part du Père, l’Esprit de vérité qui procède du Père, sera venu, il rendra témoignage de moi. Et vous aussi vous rendrez témoignage, parce que vous êtes avec moi depuis le commencement. Je vous ai dit ces choses, afin que vous ne soyez pas scandalisés. Ils vous chasseront des synagogues, et l’heure vient où quiconque vous fera mourir croira rendre hommage à Dieu. Et ils vous traiteront ainsi parce qu’ils ne connaissent ni le Père ni moi. Je vous ai dit ces choses afin que, lorsque l’heure en sera venue, vous vous souveniez que je vous les ai dites.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Tobie 12, 6',
      la: 'Benedíctus sit Deus Pater, unigenitúsque Dei Fílius, Sanctus quoque Spíritus : quia fecit nobíscum misericórdiam suam. ({T. P.} Allelúia.)',
      fr: 'Béni soit Dieu le Père, et le Fils unique de Dieu, et aussi le Saint-Esprit ; parce qu’il a usé envers nous de sa miséricorde. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Sanctífica, quǽsumus, Dómine Deus noster, per tui sancti nóminis invocatiónem, huius oblatiónis hóstiam : et per eam nosmetípsos tibi pérfice munus ætérnum.',
      fr: 'Sanctifiez, nous vous en prions, Seigneur notre Dieu, par l’invocation de votre saint nom, l’hostie de cette oblation ; et, par elle, faites de nous-mêmes un don éternel pour vous.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Tobie 12, 6',
      la: 'Benedícimus Deum cæli, et coram ómnibus vivéntibus confitébimur ei : quia fecit nobíscum misericórdiam suam. ({T. P.} Allelúia.)',
      fr: 'Nous bénissons le Dieu du ciel, et, devant tous les vivants, nous lui rendrons gloire ; parce qu’il a usé envers nous de sa miséricorde. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Profíciat nobis ad salútem córporis et ánimæ, Dómine Deus noster, huius sacraménti suscéptio : et sempitérnæ sanctæ Trinitátis, eiusdémque indivíduæ unitátis conféssio.',
      fr: 'Que la réception de ce sacrement, Seigneur notre Dieu, et la confession de la sainte et éternelle Trinité, et de son indivisible unité, nous profitent pour le salut du corps et de l’âme.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-anges',
    titre_la: 'Missa de Ángelis',
    titre_fr: 'Messe votive des saints Anges',
    preface: 'commune',
    rubrique: 'Le Missel propose cette messe votive le mardi ; on y dit toujours le *Glória*.',
    introit: {
      reference: 'Psaume 102, 20 ; Psaume 102, 1',
      la: 'Benedícite Dóminum, omnes Ángeli eius : poténtes virtúte, qui fácitis verbum eius, ad audiéndam vocem sermónum eius. ({T. P.} Allelúia, allelúia.)\nPs. Bénedic, ánima mea, Dómino : et ómnia, quæ intra me sunt, nómini sancto eius.\n℣. Glória Patri.',
      fr: 'Bénissez le Seigneur, vous tous, ses Anges, puissants en force, qui accomplissez sa parole, pour obéir à la voix de ses ordres. ({T. P.} Alléluia, alléluia.)\nPs. Mon âme, bénissez le Seigneur, et que tout ce qui est en moi bénisse son saint nom.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui, miro órdine, Angelórum ministéria hominúmque dispénsas : concéde propítius ; ut, a quibus tibi ministrántibus in cælo semper assístitur, ab his in terra vita nostra muniátur.',
      fr: 'Ô Dieu, qui, dans un ordre admirable, répartissez les ministères des Anges et des hommes, accordez-nous, dans votre bonté, que ceux qui vous servent et se tiennent toujours devant vous dans le ciel protègent notre vie sur la terre.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Apocalypse 5, 11-14',
      titre_la: 'Léctio libri Apocalýpsis beáti Ioánnis Apóstoli.',
      titre_fr: 'Lecture du livre de l’Apocalypse du bienheureux apôtre Jean.',
      la: 'In diébus illis : Audívi vocem Angelórum multórum in circúitu throni, et animálium, et seniórum : et erat númerus eórum mília mílium, dicéntium voce magna : Dignus est Agnus, qui occísus est, accípere virtútem, et divinitátem, et sapiéntiam, et fortitúdinem, et honórem, et glóriam, et benedictiónem. Et omnem creatúram, quæ in cælo est, et super terram, et sub terra, et quæ sunt in mari, et quæ in eo : omnes audívi dicéntes : Sedénti in throno, et Agno : benedíctio, et honor, et glória, et potéstas in sǽcula sæculórum. Et quátuor animália dicébant : Amen. Et vigintiquátuor senióres cecidérunt in fácies suas : et adoravérunt vivéntem in sǽcula sæculórum.',
      fr: 'En ces jours-là, j’entendis la voix d’anges nombreux autour du trône, et des animaux et des vieillards ; et il y en avait des milliers de milliers, qui disaient d’une voix forte : L’Agneau qui a été égorgé est digne de recevoir la puissance, la divinité, la sagesse, la force, l’honneur, la gloire et la bénédiction. Et toutes les créatures qui sont dans le ciel, et sur la terre, et sous la terre, et dans la mer, et tout ce qui s’y trouve, je les entendis toutes, qui disaient : À celui qui est assis sur le trône et à l’Agneau, bénédiction, honneur, gloire et puissance dans les siècles des siècles. Et les quatre animaux disaient : Amen. Et les vingt-quatre vieillards se prosternèrent, et adorèrent celui qui vit dans les siècles des siècles.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 148, 1-2',
      la: 'Laudáte Dóminum de cælis : laudáte eum in excélsis.\n℣. Laudáte eum, omnes Ángeli eius : laudáte eum, omnes virtútes eius.',
      fr: 'Louez le Seigneur du haut des cieux ; louez-le dans les hauteurs.\n℣. Louez-le, vous tous, ses Anges ; louez-le, vous toutes, ses puissances.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 137, 1-2',
      la: 'Allelúia, allelúia.\n℣. In conspéctu Angelórum psallam tibi : adorábo ad templum sanctum tuum, et confitébor nómini tuo. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. En présence des Anges, je vous chanterai des psaumes ; je vous adorerai dans votre saint temple, et je rendrai gloire à votre nom. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 102, 20-22',
      la: 'Benedícite Dóminum, omnes Ángeli eius : poténtes virtúte, qui fácitis verbum eius.\n℣. Benedícite Dómino, omnes virtútes eius : minístri eius qui fácitis voluntátem eius.\n℣. Benedícite Dómino, ómnia ópera eius : in omni loco dominatiónis eius, bénedic, ánima mea, Dómino.',
      fr: 'Bénissez le Seigneur, vous tous, ses Anges, puissants en force, qui accomplissez sa parole.\n℣. Bénissez le Seigneur, vous toutes, ses puissances, vous, ses ministres, qui faites sa volonté.\n℣. Bénissez le Seigneur, vous toutes, ses œuvres ; en tout lieu de son empire, mon âme, bénissez le Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 137, 1-2 ; Matthieu 28, 2',
        la: 'Allelúia, allelúia.\n℣. In conspéctu Angelórum psallam tibi : adorábo ad templum sanctum tuum, et confitébor nómini tuo. Allelúia.\n℣. Ángelus Dómini descéndit de cælo, et accédens revólvit lápidem, et sedébat super eum. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. En présence des Anges, je vous chanterai des psaumes ; je vous adorerai dans votre saint temple, et je rendrai gloire à votre nom. Alléluia.\n℣. L’Ange du Seigneur descendit du ciel, et, s’approchant, il roula la pierre, et il s’assit dessus. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Jean 1, 47-51',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Vidit Iesus Nathánaël veniéntem ad se, et dicit de eo : Ecce vere Israëlíta, in quo dolus non est. Dicit ei Nathánaël : Unde me nosti ? Respóndit Iesus, et dixit ei : Priúsquam te Philíppus vocáret, cum esses sub ficu, vidi te. Respóndit ei Nathánaël, et ait : Rabbi, tu es Fílius Dei, tu es Rex Israël. Respóndit Iesus, et dixit ei : Quia dixi tibi : Vidi te sub ficu, credis : maius his vidébis. Et dicit ei : Amen, amen dico vobis, vidébitis cælum apértum, et Ángelos Dei ascendéntes, et descendéntes supra Fílium hóminis.',
      fr: 'En ce temps-là, Jésus vit Nathanaël qui venait à lui, et il dit de lui : Voici un véritable Israélite, en qui il n’y a pas de fraude. Nathanaël lui dit : D’où me connaissez-vous ? Jésus lui répondit : Avant que Philippe t’appelât, lorsque tu étais sous le figuier, je t’ai vu. Nathanaël lui répondit : Rabbi, vous êtes le Fils de Dieu, vous êtes le roi d’Israël. Jésus lui répondit : Parce que je t’ai dit : Je t’ai vu sous le figuier, tu crois ; tu verras des choses plus grandes que celles-là. Et il lui dit : En vérité, en vérité, je vous le dis, vous verrez le ciel ouvert, et les anges de Dieu monter et descendre sur le Fils de l’homme.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Apocalypse 8, 3-4',
      la: 'Stetit Ángelus iuxta aram templi, habens thuríbulum áureum in manu sua : et data sunt ei incénsa multa : et ascéndit fumus arómatum in conspéctu Dei. ({T. P.} Allelúia.)',
      fr: 'Un Ange se tint près de l’autel du temple, ayant à la main un encensoir d’or ; et beaucoup d’encens lui fut donné ; et la fumée des parfums monta devant Dieu. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Hóstias tibi, Dómine, laudis offérimus, supplíciter deprecántes : ut eásdem, angélico pro nobis interveniénte suffrágio, et placátus accípias, et ad salútem nostram proveníre concédas.',
      fr: 'Nous vous offrons, Seigneur, des hosties de louange, vous suppliant humblement que, par l’intervention des Anges qui prient pour nous, vous les receviez avec bienveillance, et fassiez qu’elles servent à notre salut.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      la: 'Ángeli, Archángeli, Throni, et Dominatiónes, Principátus, et Potestátes, Virtútes cælórum, Chérubim, atque Séraphim, Dóminum benedícite in ætérnum. ({T. P.} Allelúia.)',
      fr: 'Anges, Archanges, Trônes et Dominations, Principautés et Puissances, Vertus des cieux, Chérubins et Séraphins, bénissez le Seigneur éternellement. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Repléti, Dómine, benedictióne cælésti, supplíciter implorámus : ut, quod frágili celebrámus offício, sanctórum Angelórum atque Archangelórum nobis pródesse sentiámus auxílio.',
      fr: 'Comblés, Seigneur, de la bénédiction céleste, nous vous supplions humblement que, ce que nous célébrons par notre fragile ministère, nous en sentions le profit par le secours des saints Anges et Archanges.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-saint-joseph',
    titre_la: 'Missa de S. Ioseph',
    titre_fr: 'Messe votive de saint Joseph',
    preface: 'joseph',
    rubrique: 'Le Missel propose cette messe votive le mercredi.',
    introit: {
      reference: 'Psaume 32, 20-21 ; Psaume 79, 2',
      la: 'Adiútor, et protéctor noster est Dóminus : in eo lætábitur cor nostrum, et in nómine sancto eius sperávimus. ({T. P.} Allelúia, allelúia.)\nPs. Qui regis Israël, inténde : qui dedúcis, velut ovem, Ioseph.\n℣. Glória Patri.',
      fr: 'Le Seigneur est notre secours et notre protecteur ; en lui notre cœur se réjouira, et en son saint nom nous avons espéré. ({T. P.} Alléluia, alléluia.)\nPs. Vous qui gouvernez Israël, soyez attentif, vous qui conduisez Joseph comme une brebis.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui ineffábili providéntia beátum Ioseph sanctíssimæ Genetrícis tuæ sponsum elígere dignátus es : præsta, quǽsumus ; ut, quem protectórem venerámur in terris, intercessórem habére mereámur in cælis :',
      fr: 'Ô Dieu, qui, par une providence ineffable, avez daigné choisir le bienheureux Joseph pour époux de votre très sainte Mère, faites, nous vous en prions, que, le vénérant comme protecteur sur la terre, nous méritions de l’avoir pour intercesseur dans les cieux.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Genèse 49, 22-26',
      titre_la: 'Léctio libri Génesis.',
      titre_fr: 'Lecture du livre de la Genèse.',
      la: 'Fílius accréscens Ioseph, fílius accréscens, et decórus aspéctu : fíliæ discurrérunt super murum. Sed exasperavérunt eum, et iurgáti sunt, inviderúntque illi habéntes iácula. Sedit in forti arcus eius, et dissolúta sunt víncula bracchiórum, et mánuum illíus per manus poténtis Iacob : inde pastor egréssus est, lapis Israël. Deus patris tui erit adiútor tuus, et Omnípotens benedícet tibi benedictiónibus cæli désuper, benedictiónibus abýssi iacéntis deórsum, benedictiónibus úberum et vulvæ. Benedictiónes patris tui confortátæ sunt benedictiónibus patrum eius, donec veníret desidérium cóllium æternórum : fiant in cápite Ioseph, et in vértice Nazarǽi inter fratres suos.',
      fr: 'Joseph croîtra et se multipliera de plus en plus. Il est agréable à contempler ; ses rameaux courent le long de la muraille. Mais ceux qui étaient armés de dards l’ont exaspéré, l’ont querellé, et lui ont porté envie. Il a mis son arc et sa confiance dans le Très Fort, et les chaînes de ses mains et de ses bras ont été rompues par la main du Tout-Puissant de Jacob. De là est sorti le pasteur et le rocher d’Israël. Le Dieu de ton père sera ton protecteur, et le Tout-Puissant te comblera des bénédictions du haut du ciel, des bénédictions de l’abîme des eaux d’en bas, des bénédictions du lait des mamelles et du fruit des entrailles. Les bénédictions que te donne ton père surpassent celles qu’il a reçues de ses pères ; et elles dureront, jusqu’à ce que le désir des collines éternelles soit accompli. Que ces bénédictions se répandent sur la tête de Joseph, et sur le haut de la tête de celui qui est un nazaréen entre ses frères.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 20, 4-5',
      la: 'Dómine, prævenísti eum in benedictiónibus dulcédinis : posuísti in cápite eius corónam de lápide pretióso.\n℣. Vitam pétiit a te, et tribuísti ei longitúdinem diérum in sǽculum sǽculi.',
      fr: 'Seigneur, vous l’avez prévenu des plus douces bénédictions ; vous avez mis sur sa tête une couronne de pierres précieuses.\n℣. Il vous a demandé la vie, et vous lui avez accordé de longs jours dans les siècles des siècles.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      la: 'Allelúia, allelúia.\n℣. Fac nos innócuam, Ioseph, decúrrere vitam : sitque tuo semper tuta patrocínio. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Faites, Joseph, que nous parcourions une vie innocente, et que votre patronage la garde toujours en sûreté. Alléluia.',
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
        la: 'Allelúia, allelúia.\n℣. De quacúmque tribulatióne clamáverint ad me, exáudiam eos, et ero protéctor eórum semper. Allelúia.\n℣. Fac nos innócuam, Ioseph, decúrrere vitam : sitque tuo semper tuta patrocínio. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. En quelque tribulation qu’ils crient vers moi, je les exaucerai, et je serai toujours leur protecteur. Alléluia.\n℣. Faites, Joseph, que nous parcourions une vie innocente, et que votre patronage la garde toujours en sûreté. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Luc 3, 21-23',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Factum est autem cum baptizarétur omnis pópulus, et Iesu baptizáto, et oránte, apértum est cælum : et descéndit Spíritus Sanctus corporáli spécie sicut colúmba in ipsum : et vox de cælo facta est : Tu es Fílius meus diléctus, in te complácui mihi. Et ipse Iesus erat incípiens quasi annórum trigínta, ut putabátur, fílius Ioseph.',
      fr: 'En ce temps-là, il arriva que, tout le peuple recevant le baptême, Jésus ayant aussi été baptisé, comme il priait, le ciel s’ouvrit, et le Saint-Esprit descendit sur lui sous une forme corporelle, comme une colombe ; et une voix se fit entendre du ciel : Tu es mon Fils bien-aimé ; en toi je me suis complu. Or Jésus avait environ trente ans lorsqu’il commença son ministère, étant, comme on le croyait, fils de Joseph.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 147, 12-13',
      la: 'Lauda, Ierúsalem, Dóminum : quóniam confortávit seras portárum tuárum, benedíxit fíliis tuis in te. ({T. P.} Allelúia.)',
      fr: 'Jérusalem, louez le Seigneur ; car il a affermi les verrous de vos portes, il a béni vos fils au milieu de vous. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Sanctíssimæ Genetrícis tuæ sponsi patrocínio suffúlti, rogámus, Dómine, cleméntiam tuam : ut corda nostra fácias terréna cuncta despícere, ac te verum Deum perfécta caritáte dilígere :',
      fr: 'Soutenus par le patronage de l’Époux de votre très sainte Mère, nous implorons, Seigneur, votre clémence : faites que nos cœurs méprisent toutes les choses terrestres, et qu’ils vous aiment, vous, le vrai Dieu, d’une charité parfaite.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Matthieu 1, 16',
      la: 'Iacob autem génuit Ioseph virum Maríæ, de qua natus est Iesus, qui vocátur Christus. ({T. P.} Allelúia.)',
      fr: 'Or Jacob engendra Joseph, l’époux de Marie, de laquelle est né Jésus, qui est appelé le Christ. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Divíni múneris fonte refécti, quǽsumus, Dómine Deus noster : ut, sicut nos facis beáti Ioseph protectióne gaudére ; ita, eius méritis et intercessióne, cæléstis glóriæ fácias esse partícipes.',
      fr: 'Refaits à la source du don divin, nous vous en prions, Seigneur notre Dieu : de même que vous nous donnez de nous réjouir de la protection du bienheureux Joseph, ainsi, par ses mérites et son intercession, faites-nous participer à la gloire céleste.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-saints-pierre-et-paul',
    titre_la: 'Missa de Ss. Petro et Paulo',
    titre_fr: 'Messe votive des saints apôtres Pierre et Paul',
    preface: 'apotres',
    rubrique: 'Le Missel propose cette messe votive le mercredi.',
    introit: {
      reference: 'Psaume 138, 17 ; Psaume 138, 1-2',
      la: 'Mihi autem nimis honoráti sunt amíci tui, Deus : nimis confortátus est principátus eórum.\nPs. Dómine, probásti me, et cognovísti me : tu cognovísti sessiónem meam, et resurrectiónem meam.\n℣. Glória Patri.',
      fr: 'À mes yeux, ô Dieu, vos amis sont honorés au plus haut point ; leur puissance s’est affermie au plus haut point.\nPs. Seigneur, vous m’avez éprouvé, et vous m’avez connu ; vous avez connu mon repos et mon lever.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, cuius déxtera beátum Petrum ambulántem in flúctibus, ne mergerétur, eréxit, et coapóstolum eius Paulum, tértio naufragántem, de profúndo pélagi liberávit : exáudi nos propítius, et concéde ; ut, ambórum méritis, æternitátis glóriam consequámur :',
      fr: 'Ô Dieu, dont la droite a relevé le bienheureux Pierre marchant sur les flots, pour qu’il ne fût pas englouti, et a délivré des profondeurs de la mer Paul, apôtre avec lui, trois fois naufragé, exaucez-nous dans votre bonté, et accordez-nous d’obtenir, par les mérites de l’un et de l’autre, la gloire éternelle.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Actes des Apôtres 5, 12-16',
      titre_la: 'Léctio Actuum Apostolórum.',
      titre_fr: 'Lecture des Actes des Apôtres.',
      la: 'In diébus illis : Per manus Apostolórum fiébant signa, et prodígia multa in plebe. Et erant unanímiter omnes in pórticu Salomónis. Ceterórum autem nemo audébat se coniúngere illis : sed magnificábat eos pópulus. Magis autem augebátur credéntium in Dómino multitúdo virórum, ac mulíerum, ita ut in platéas eícerent infírmos, et pónerent in léctulis ac grabátis, ut, veniénte Petro, saltem umbra illíus obumbráret quemquam illórum, et liberaréntur ab infirmitátibus suis. Concurrébat autem et multitúdo vicinárum civitátum Ierúsalem, afferéntes ægros, et vexátos a spirítibus immúndis : qui curabántur omnes.',
      fr: 'En ces jours-là, par les mains des apôtres il se faisait beaucoup de miracles et de prodiges parmi le peuple ; et ils se tenaient tous ensemble dans le portique de Salomon. Aucun des autres n’osait se joindre à eux ; mais le peuple faisait d’eux de grands éloges. Et la multitude de ceux qui croyaient au Seigneur, hommes et femmes, s’augmentait de plus en plus ; au point qu’on apportait les malades dans les rues, et qu’on les mettait sur des lits et des grabats, afin que, Pierre venant à passer, son ombre au moins couvrît quelqu’un d’eux, et qu’ils fussent délivrés de leurs infirmités. Une foule nombreuse accourait aussi à Jérusalem des villes voisines, amenant des malades, et ceux que tourmentaient des esprits impurs ; et ils étaient tous guéris.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 44, 17-18',
      la: 'Constítues eos príncipes super omnem terram : mémores erunt nóminis tui, Dómine.\n℣. Pro pátribus tuis nati sunt tibi fílii : proptérea pópuli confitebúntur tibi.',
      fr: 'Vous les établirez princes sur toute la terre ; ils se souviendront de votre nom, Seigneur.\n℣. À la place de vos pères, des fils vous sont nés ; c’est pourquoi les peuples vous rendront gloire.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 138, 17',
      la: 'Allelúia, allelúia.\n℣. Nimis honoráti sunt amíci tui, Deus : nimis confortátus est principátus eórum. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Vos amis, ô Dieu, sont honorés au plus haut point ; leur puissance s’est affermie au plus haut point. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 125, 5-6',
      la: 'Qui séminant in lácrimis, in gáudio metent.\n℣. Eúntes ibant et flebant, mitténtes sémina sua.\n℣. Veniéntes autem vénient cum exsultatióne, portántes manípulos suos.',
      fr: 'Ceux qui sèment dans les larmes moissonneront dans la joie.\n℣. Ils s’en allaient, et ils pleuraient, jetant leurs semences.\n℣. Mais ils viendront, ils viendront avec allégresse, portant leurs gerbes.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 19, 27-29',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Petrus ad Iesum : Ecce, nos relíquimus ómnia et secúti sumus te : quid ergo erit nobis ? Iesus autem dixit illis : Amen dico vobis, quod vos, qui secúti estis me, in regeneratióne, cum séderit Fílius hóminis in sede maiestátis suæ, sedébitis et vos super sedes duódecim, iudicántes duódecim tribus Israël. Et omnis, qui relíquerit domum, vel fratres, aut soróres, aut patrem, aut matrem, aut uxórem, aut fílios, aut agros, propter nomen meum, céntuplum accípiet, et vitam ætérnam possidébit.',
      fr: 'En ce temps-là, Pierre dit à Jésus : Voici que nous avons tout quitté, et que nous vous avons suivi ; qu’y aura-t-il donc pour nous ? Jésus leur dit : En vérité, je vous le dis, vous qui m’avez suivi, lorsque, au temps de la régénération, le Fils de l’homme siégera sur le trône de sa gloire, vous siégerez, vous aussi, sur douze trônes, et vous jugerez les douze tribus d’Israël. Et quiconque aura quitté sa maison, ou ses frères, ou ses sœurs, ou son père, ou sa mère, ou sa femme, ou ses enfants, ou ses champs, à cause de mon nom, recevra le centuple, et possédera la vie éternelle.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 18, 5',
      la: 'In omnem terram exívit sonus eórum : et in fines orbis terræ verba eórum.',
      fr: 'Leur voix s’est répandue dans toute la terre, et leurs paroles jusqu’aux extrémités du monde.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Offérimus tibi, Dómine, preces et múnera : quæ ut tuo sint digna conspéctu, Apostolórum tuórum Petri et Pauli précibus adiuvémur.',
      fr: 'Nous vous offrons, Seigneur, nos prières et nos dons ; pour qu’ils soient dignes de votre regard, que les prières de vos Apôtres Pierre et Paul nous viennent en aide.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Matthieu 19, 28',
      la: 'Vos, qui secúti estis me, sedébitis super sedes, iudicántes duódecim tribus Israël.',
      fr: 'Vous qui m’avez suivi, vous siégerez sur des trônes, et vous jugerez les douze tribus d’Israël.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Prótege, Dómine, pópulum tuum : et Apostolórum tuórum Petri et Pauli patrocínio confidéntem, perpétua defensióne consérva.',
      fr: 'Protégez, Seigneur, votre peuple, et, puisqu’il met sa confiance dans le patronage de vos Apôtres Pierre et Paul, gardez-le par une perpétuelle défense.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      introit: {
        rubrique: 'Au temps pascal :',
        reference: 'Psaume 63, 3 ; Psaume 63, 2',
        la: 'Protexísti me, Deus, a convéntu malignántium, allelúia : a multitúdine operántium iniquitátem, allelúia, allelúia.\nPs. Exáudi, Deus, oratiónem meam cum déprecor : a timóre inimíci éripe ánimam meam.\n℣. Glória Patri.',
        fr: 'Vous m’avez protégé, ô Dieu, contre l’assemblée des méchants, alléluia ; contre la multitude de ceux qui commettent l’iniquité, alléluia, alléluia.\nPs. Exaucez, ô Dieu, ma prière quand je vous supplie ; délivrez mon âme de la crainte de l’ennemi.\n℣. Gloire au Père.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      },
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 88, 6 ; Psaume 20, 4',
        la: 'Allelúia, allelúia.\n℣. Confitebúntur cæli mirabília tua, Dómine : étenim veritátem tuam in ecclésia sanctórum. Allelúia.\n℣. Posuísti, Dómine, super caput eius corónam de lápide pretióso. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Les cieux publieront vos merveilles, Seigneur, et votre vérité dans l’assemblée des saints. Alléluia.\n℣. Vous avez mis, Seigneur, sur sa tête une couronne de pierres précieuses. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      },
      offertoire: {
        rubrique: 'Au temps pascal :',
        reference: 'Psaume 88, 6',
        la: 'Confitebúntur cæli mirabília tua, Dómine : et veritátem tuam in ecclésia sanctórum, allelúia, allelúia.',
        fr: 'Les cieux publieront vos merveilles, Seigneur, et votre vérité dans l’assemblée des saints, alléluia, alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      },
      communion: {
        rubrique: 'Au temps pascal :',
        reference: 'Psaume 63, 11',
        la: 'Lætábitur iustus in Dómino, et sperábit in eo : et laudabúntur omnes recti corde, allelúia, allelúia.',
        fr: 'Le juste se réjouira dans le Seigneur, et il espérera en lui ; et tous ceux qui ont le cœur droit seront loués, alléluia, alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    }
  },
  {
    code: 'votive-apotres',
    titre_la: 'Missa de ómnibus Ss. Apóstolis',
    titre_fr: 'Messe votive de tous les saints Apôtres',
    preface: 'apotres',
    rubrique: 'Le Missel propose cette messe votive le mercredi ; elle sert aussi de messe votive d’un Apôtre qui n’a pas de messe propre au Missel, avec les oraisons données ici pour un seul Apôtre.',
    introit: {
      reference: 'Psaume 138, 17 ; Psaume 138, 1-2',
      la: 'Mihi autem nimis honoráti sunt amíci tui, Deus : nimis confortátus est principátus eórum.\nPs. Dómine, probásti me, et cognovísti me : tu cognovísti sessiónem meam, et resurrectiónem meam.\n℣. Glória Patri.',
      fr: 'À mes yeux, ô Dieu, vos amis sont honorés au plus haut point ; leur puissance s’est affermie au plus haut point.\nPs. Seigneur, vous m’avez éprouvé, et vous m’avez connu ; vous avez connu mon repos et mon lever.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui nos per beátos Apóstolos tuos ad agnitiónem tui nóminis veníre tribuísti : da nobis eórum glóriam sempitérnam et proficiéndo celebráre, et celebrándo profícere.',
      fr: 'Ô Dieu, qui nous avez donné de venir, par vos bienheureux Apôtres, à la connaissance de votre nom, accordez-nous de célébrer leur gloire éternelle en progressant, et de progresser en la célébrant.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour un seul Apôtre :',
          la: 'Maiestátem tuam, Dómine, supplíciter exorámus : ut, sicut Ecclésiæ tuæ beátus {N.} Apóstolus éxstitit prædicátor et rector ; ita apud te sit pro nobis perpétuus intercéssor.',
          fr: 'Nous supplions humblement votre majesté, Seigneur : de même que le bienheureux Apôtre {N.} a été le prédicateur et le guide de votre Église, qu’il soit aussi auprès de vous notre perpétuel intercesseur.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    epitre: {
      reference: 'Éphésiens 4, 7-13',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Ephésios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Éphésiens.',
      la: 'Fratres : Unicuíque nostrum data est grátia secúndum mensúram donatiónis Christi. Propter quod dicit : Ascéndens in altum captívam duxit captivitátem : dedit dona homínibus. Quod autem ascéndit, quid est, nisi quia et descéndit primum in inferióres partes terræ ? Qui descéndit, ipse est et qui ascéndit super omnes cælos, ut impléret ómnia. Et ipse dedit quosdam quidem apóstolos, quosdam autem prophétas, álios vero evangelístas, álios autem pastóres, et doctóres ad consummatiónem sanctórum in opus ministérii, in ædificatiónem córporis Christi : donec occurrámus omnes in unitátem fídei, et agnitiónis Fílii Dei, in virum perféctum, in mensúram ætátis plenitúdinis Christi.',
      fr: 'Mes frères, à chacun de nous la grâce a été donnée selon la mesure du don du Christ. C’est pourquoi l’Écriture dit : Étant monté en haut, il a emmené des captifs, il a donné des dons aux hommes. Or, que signifie : Il est monté, sinon qu’il était descendu d’abord dans les parties inférieures de la terre ? Celui qui est descendu est le même que celui qui est monté au-dessus de tous les cieux, afin de remplir toutes choses. Et c’est lui qui a donné les uns comme apôtres, d’autres comme prophètes, d’autres comme évangélistes, d’autres comme pasteurs et docteurs, pour le perfectionnement des saints, pour l’œuvre du ministère, pour l’édification du corps du Christ, jusqu’à ce que nous parvenions tous à l’unité de la foi et de la connaissance du Fils de Dieu, à l’état d’homme parfait, à la mesure de l’âge de la plénitude du Christ.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 44, 17-18',
      la: 'Constítues eos príncipes super omnem terram : mémores erunt nóminis tui, Dómine.\n℣. Pro pátribus tuis nati sunt tibi fílii : proptérea pópuli confitebúntur tibi.',
      fr: 'Vous les établirez princes sur toute la terre ; ils se souviendront de votre nom, Seigneur.\n℣. À la place de vos pères, des fils vous sont nés ; c’est pourquoi les peuples vous rendront gloire.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 138, 17',
      la: 'Allelúia, allelúia.\n℣. Nimis honoráti sunt amíci tui, Deus : nimis confortátus est principátus eórum. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Vos amis, ô Dieu, sont honorés au plus haut point ; leur puissance s’est affermie au plus haut point. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 125, 5-6',
      la: 'Qui séminant in lácrimis, in gáudio metent.\n℣. Eúntes ibant, et flebant, mitténtes sémina sua.\n℣. Veniéntes autem vénient cum exsultatióne, portántes manípulos suos.',
      fr: 'Ceux qui sèment dans les larmes moissonneront dans la joie.\n℣. Ils s’en allaient, et ils pleuraient, jetant leurs semences.\n℣. Mais ils viendront, ils viendront avec allégresse, portant leurs gerbes.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 19, 27-29',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Petrus ad Iesum : Ecce, nos relíquimus ómnia, et secúti sumus te : quid ergo erit nobis ? Iesus autem dixit illis : Amen dico vobis, quod vos, qui secúti estis me, in regeneratióne, cum séderit Fílius hóminis in sede maiestátis suæ, sedébitis et vos super sedes duódecim, iudicántes duódecim tribus Israël. Et omnis, qui relíquerit domum, vel fratres, aut soróres, aut patrem, aut matrem, aut uxórem, aut fílios, aut agros propter nomen meum, céntuplum accípiet, et vitam ætérnam possidébit.',
      fr: 'En ce temps-là, Pierre dit à Jésus : Voici que nous avons tout quitté, et que nous vous avons suivi ; qu’y aura-t-il donc pour nous ? Jésus leur dit : En vérité, je vous le dis, vous qui m’avez suivi, lorsque, au temps de la régénération, le Fils de l’homme siégera sur le trône de sa gloire, vous siégerez, vous aussi, sur douze trônes, et vous jugerez les douze tribus d’Israël. Et quiconque aura quitté sa maison, ou ses frères, ou ses sœurs, ou son père, ou sa mère, ou sa femme, ou ses enfants, ou ses champs, à cause de mon nom, recevra le centuple, et possédera la vie éternelle.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 18, 5',
      la: 'In omnem terram exívit sonus eórum : et in fines orbis terræ verba eórum.',
      fr: 'Leur voix s’est répandue dans toute la terre, et leurs paroles jusqu’aux extrémités du monde.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Glóriam, Dómine, sanctórum Apostolórum tuórum perpétuam venerántes : quǽsumus ; ut eam, sacris mystériis expiáti, dígnius celebrémus.',
      fr: 'Nous vénérons, Seigneur, la gloire perpétuelle de vos saints Apôtres : purifiés par les mystères sacrés, puissions-nous, nous vous en prions, la célébrer plus dignement.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour un seul Apôtre :',
          la: 'Sacrifícium nostrum tibi, Dómine, quǽsumus, beáti {N.} Apóstoli precátio sancta concíliet : ut, in cuius honóre solémniter exhibétur, eius méritis efficiátur accéptum.',
          fr: 'Que la sainte prière du bienheureux Apôtre {N.} vous rende favorable notre sacrifice, nous vous en prions, Seigneur ; afin que, présenté solennellement en son honneur, il devienne agréable par ses mérites.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    communion: {
      reference: 'Matthieu 19, 28',
      la: 'Vos, qui secúti estis me, sedébitis super sedes, iudicántes duódecim tribus Israël.',
      fr: 'Vous qui m’avez suivi, vous siégerez sur des trônes, et vous jugerez les douze tribus d’Israël.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Percéptis, Dómine, sacraméntis, supplíciter exorámus : ut, intercedéntibus beátis Apóstolis tuis ; quæ pro illórum veneránda gérimus passióne, nobis profíciant ad medélam.',
      fr: 'Après avoir reçu vos sacrements, Seigneur, nous vous supplions humblement que, par l’intercession de vos bienheureux Apôtres, ce que nous accomplissons en l’honneur de leur passion vénérable nous serve de remède.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour un seul Apôtre :',
          la: 'Súmpsimus, Dómine, divína mystéria, beáti {N.} Apóstoli memória lætántes : quæ, sicut tuis Sanctis ad glóriam, ita nobis, quǽsumus, ad véniam prodésse perfícias.',
          fr: 'Nous avons reçu, Seigneur, les divins mystères, dans la joie de la mémoire du bienheureux Apôtre {N.} : comme ils servent à la gloire de vos Saints, faites, nous vous en prions, qu’ils servent aussi à notre pardon.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    temps_pascal: {
      introit: {
        rubrique: 'Au temps pascal :',
        reference: 'Psaume 63, 3 ; Psaume 63, 2',
        la: 'Protexísti me, Deus, a convéntu malignántium, allelúia : a multitúdine operántium iniquitátem, allelúia, allelúia.\nPs. Exáudi, Deus, oratiónem meam cum déprecor : a timóre inimíci éripe ánimam meam.\n℣. Glória Patri.',
        fr: 'Vous m’avez protégé, ô Dieu, contre l’assemblée des méchants, alléluia ; contre la multitude de ceux qui commettent l’iniquité, alléluia, alléluia.\nPs. Exaucez, ô Dieu, ma prière quand je vous supplie ; délivrez mon âme de la crainte de l’ennemi.\n℣. Gloire au Père.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      },
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 88, 6 ; Jean 15, 16',
        la: 'Allelúia, allelúia.\n℣. Confitebúntur cæli mirabília tua, Dómine : étenim veritátem tuam in ecclésia sanctórum. Allelúia.\n℣. Ego vos elégi de mundo, ut eátis, et fructum afferátis, et fructus vester máneat. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Les cieux publieront vos merveilles, Seigneur, et votre vérité dans l’assemblée des saints. Alléluia.\n℣. C’est moi qui vous ai choisis du milieu du monde, afin que vous alliez, et que vous portiez du fruit, et que votre fruit demeure. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      },
      offertoire: {
        rubrique: 'Au temps pascal :',
        reference: 'Psaume 44, 17-18',
        la: 'Constítues eos príncipes super omnem terram : mémores erunt nóminis tui, Dómine, in omni progénie et generatióne, allelúia, allelúia.',
        fr: 'Vous les établirez princes sur toute la terre ; ils se souviendront de votre nom, Seigneur, de génération en génération, alléluia, alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      },
      communion: {
        rubrique: 'Au temps pascal :',
        reference: 'Psaume 18, 5',
        la: 'In omnem terram exívit sonus eórum : et in fines orbis terræ verba eórum, allelúia, allelúia.',
        fr: 'Leur voix s’est répandue dans toute la terre, et leurs paroles jusqu’aux extrémités du monde, alléluia, alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    }
  },
  {
    code: 'votive-saint-esprit',
    titre_la: 'Missa de Spíritu Sancto',
    titre_fr: 'Messe votive du Saint-Esprit',
    preface: 'pentecote',
    rubrique: 'Le Missel propose cette messe votive le jeudi.',
    introit: {
      reference: 'Sagesse 1, 7 ; Psaume 67, 2',
      la: 'Spíritus Dómini replévit orbem terrárum : et hoc, quod cóntinet ómnia, sciéntiam habet vocis. ({T. P.} Allelúia, allelúia.)\nPs. Exsúrgat Deus, et dissipéntur inimíci eius : et fúgiant, qui odérunt eum, a fácie eius.\n℣. Glória Patri.',
      fr: 'L’Esprit du Seigneur a rempli toute la terre ; et lui qui contient toutes choses connaît tout ce qui se dit. ({T. P.} Alléluia, alléluia.)\nPs. Que Dieu se lève, et que ses ennemis soient dissipés ; et que ceux qui le haïssent fuient devant sa face.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui corda fidélium Sancti Spíritus illustratióne docuísti : da nobis in eódem Spíritu recta sápere ; et de eius semper consolatióne gaudére.',
      fr: 'Ô Dieu, qui avez instruit les cœurs des fidèles par la lumière du Saint-Esprit, donnez-nous, dans ce même Esprit, de goûter ce qui est droit, et de nous réjouir toujours de sa consolation.',
      conclusion: 'per-dominum-eiusdem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour demander la grâce du Saint-Esprit :',
          la: 'Deus, cui omne cor patet, et omnis volúntas lóquitur, et quem nullum latet secrétum : purífica per infusiónem Sancti Spíritus cogitatiónes cordis nostri ; ut te perfécte dilígere, et digne laudáre mereámur.',
          fr: 'Ô Dieu, à qui tout cœur est ouvert, à qui toute volonté parle, et pour qui rien de secret n’est caché, purifiez, par l’effusion du Saint-Esprit, les pensées de notre cœur, afin que nous méritions de vous aimer parfaitement et de vous louer dignement.',
          conclusion: 'per-dominum-eiusdem',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    epitre: {
      reference: 'Actes des Apôtres 8, 14-17',
      titre_la: 'Léctio Actuum Apostolórum.',
      titre_fr: 'Lecture des Actes des Apôtres.',
      la: 'In diébus illis : Cum audíssent Apóstoli, qui erant Ierosólymis, quod recepísset Samaría verbum Dei, misérunt ad eos Petrum, et Ioánnem. Qui cum veníssent, oravérunt pro ipsis ut accíperent Spíritum Sanctum : nondum enim in quemquam illórum vénerat, sed baptizáti tantum erant in nómine Dómini Iesu. Tunc imponébant manus super illos, et accipiébant Spíritum Sanctum.',
      fr: 'En ces jours-là, quand les apôtres, qui étaient à Jérusalem, eurent appris que les habitants de Samarie avaient reçu la parole de Dieu, ils leur envoyèrent Pierre et Jean, qui, étant venus, prièrent pour eux, afin qu’ils reçussent le Saint-Esprit : car il n’était encore descendu sur aucun d’eux, mais ils avaient été seulement baptisés au nom du Seigneur Jésus. Alors ils leur imposaient les mains, et ils recevaient le Saint-Esprit.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 32, 12 et 6',
      la: 'Beáta gens, cuius est Dóminus Deus eórum : pópulus, quem elégit Dóminus in hereditátem sibi.\n℣. Verbo Dómini cæli firmáti sunt : et Spíritu oris eius omnis virtus eórum.',
      fr: 'Heureuse la nation qui a le Seigneur pour Dieu, le peuple que le Seigneur a choisi pour son héritage.\n℣. Par la parole du Seigneur les cieux ont été affermis, et par le souffle de sa bouche, toute leur puissance.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      la: 'Allelúia, allelúia.\n℣. ({Hic genuflectitur}) Veni, Sancte Spíritus, reple tuórum corda fidélium : et tui amóris in eis ignem accénde. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. ({On fléchit le genou}) Venez, Saint-Esprit, remplissez les cœurs de vos fidèles, et allumez en eux le feu de votre amour. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 103, 30',
      la: 'Emítte Spíritum tuum, et creabúntur : et renovábis fáciem terræ.\n℣. O quam bonus et suávis est, Dómine, Spíritus tuus in nobis !\n℣. ({Hic genuflectitur}) Veni, Sancte Spíritus, reple tuórum corda fidélium : et tui amóris in eis ignem accénde.',
      fr: 'Envoyez votre Esprit, et ils seront créés ; et vous renouvellerez la face de la terre.\n℣. Ô Seigneur, que votre Esprit est bon et doux en nous !\n℣. ({On fléchit le genou}) Venez, Saint-Esprit, remplissez les cœurs de vos fidèles, et allumez en eux le feu de votre amour.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 103, 30',
        la: 'Allelúia, allelúia.\n℣. Emítte Spíritum tuum, et creabúntur : et renovábis fáciem terræ. Allelúia.\n℣. ({Hic genuflectitur}) Veni, Sancte Spíritus, reple tuórum corda fidélium : et tui amóris in eis ignem accénde. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Envoyez votre Esprit, et ils seront créés ; et vous renouvellerez la face de la terre. Alléluia.\n℣. ({On fléchit le genou}) Venez, Saint-Esprit, remplissez les cœurs de vos fidèles, et allumez en eux le feu de votre amour. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Jean 14, 23-31',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Si quis díligit me, sermónem meum servábit, et Pater meus díliget eum, et ad eum veniémus, et mansiónem apud eum faciémus. Qui non díligit me, sermónes meos non servat. Et sermónem quem audístis, non est meus : sed eius, qui misit me, Patris. Hæc locútus sum vobis, apud vos manens. Paráclitus autem Spíritus Sanctus, quem mittet Pater in nómine meo, ille vos docébit ómnia, et súggeret vobis ómnia, quæcúmque díxero vobis. Pacem relínquo vobis, pacem meam do vobis : non quómodo mundus dat, ego do vobis. Non turbétur cor vestrum, neque formídet. Audístis quia ego dixi vobis : Vado, et vénio ad vos. Si diligerétis me, gauderétis útique, quia vado ad Patrem : quia Pater maior me est. Et nunc dixi vobis priúsquam fiat : ut cum factum fúerit, credátis. Iam non multa loquar vobíscum. Venit enim princeps mundi huius, et in me non habet quidquam. Sed ut cognóscat mundus, quia díligo Patrem, et sicut mandátum dedit mihi Pater, sic fácio.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Si quelqu’un m’aime, il gardera ma parole, et mon Père l’aimera, et nous viendrons à lui, et nous ferons chez lui notre demeure. Celui qui ne m’aime point ne garde pas mes paroles ; et la parole que vous avez entendue n’est pas de moi, mais de celui qui m’a envoyé, du Père. Je vous ai dit ces choses pendant que je demeurais avec vous. Mais le Paraclet, le Saint-Esprit, que le Père enverra en mon nom, vous enseignera toutes choses, et vous rappellera tout ce que je vous ai dit. Je vous laisse la paix, je vous donne ma paix ; ce n’est pas comme le monde la donne que je vous la donne. Que votre cœur ne se trouble pas, et qu’il ne s’effraye pas. Vous avez entendu que je vous ai dit : Je m’en vais, et je reviens à vous. Si vous m’aimiez, vous vous réjouiriez de ce que je vais auprès du Père, parce que le Père est plus grand que moi. Et je vous ai dit ces choses maintenant, avant qu’elles n’arrivent, afin que, lorsqu’elles seront arrivées, vous croyiez. Je ne vous parlerai plus guère désormais ; car le prince de ce monde vient, et il n’a aucun droit sur moi ; mais il vient afin que le monde connaisse que j’aime le Père, et que je fais ce que le Père m’a ordonné.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* à la fin de l’antienne.',
      reference: 'Psaume 67, 29-30',
      la: 'Confírma hoc, Deus, quod operátus es in nobis : a templo tuo, quod est in Ierúsalem, tibi ófferent reges múnera, allelúia.',
      fr: 'Affermissez, ô Dieu, ce que vous avez opéré en nous ; de votre temple, qui est à Jérusalem, les rois vous offriront des présents, alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Múnera, quǽsumus, Dómine, obláta sanctífica : et corda nostra Sancti Spíritus illustratióne emúnda.',
      fr: 'Sanctifiez, nous vous en prions, Seigneur, les dons qui vous sont offerts, et purifiez nos cœurs par la lumière du Saint-Esprit.',
      conclusion: 'per-dominum-eiusdem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour demander la grâce du Saint-Esprit :',
          la: 'Hæc oblátio, quǽsumus, Dómine, cordis nostri máculas emúndet : ut Sancti Spíritus digna efficiátur habitátio.',
          fr: 'Que cette oblation, nous vous en prions, Seigneur, purifie notre cœur de ses taches, afin qu’il devienne une digne demeure du Saint-Esprit.',
          conclusion: 'per-dominum-eiusdem',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    communion: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* à la fin de l’antienne.',
      reference: 'Actes des Apôtres 2, 2 et 4',
      la: 'Factus est repénte de cælo sonus, tamquam adveniéntis spíritus veheméntis, ubi erant sedéntes : et repléti sunt omnes Spíritu Sancto, loquéntes magnália Dei, allelúia.',
      fr: 'Soudain il vint du ciel un bruit, comme celui d’un souffle violent, là où ils étaient assis ; et ils furent tous remplis du Saint-Esprit, publiant les grandeurs de Dieu, alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Sancti Spíritus, Dómine, corda nostra mundet infúsio : et sui roris íntima aspersióne fecúndet.',
      fr: 'Que l’effusion du Saint-Esprit, Seigneur, purifie nos cœurs, et qu’elle les féconde en y répandant sa rosée jusqu’au plus intime.',
      conclusion: 'per-dominum-eiusdem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour demander la grâce du Saint-Esprit :',
          la: 'Concéde, quǽsumus, omnípotens Deus, Sanctum nos Spíritum votis promeréri sédulis : quátenus, eius grátia, et ab ómnibus liberémur tentatiónibus, et peccatórum nostrórum indulgéntiam percípere mereámur.',
          fr: 'Accordez-nous, nous vous en prions, Dieu tout-puissant, de mériter le Saint-Esprit par nos vœux empressés ; afin que, par sa grâce, nous soyons délivrés de toutes les tentations, et que nous méritions de recevoir le pardon de nos péchés.',
          conclusion: 'per-dominum-eiusdem',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    }
  },
  {
    code: 'votive-saint-sacrement',
    titre_la: 'Missa de sanctíssimo Eucharístiæ Sacraménto',
    titre_fr: 'Messe votive du Très Saint Sacrement',
    preface: 'saint-sacrement',
    rubrique: 'Le Missel propose cette messe votive le jeudi.',
    introit: {
      reference: 'Psaume 80, 17 ; Psaume 80, 2',
      la: 'Cibávit eos ex ádipe fruménti : et de petra, melle saturávit eos. ({T. P.} Allelúia, allelúia.)\nPs. Exsultáte Deo adiutóri nostro : iubiláte Deo Iacob.\n℣. Glória Patri.',
      fr: 'Il les a nourris de la fleur du froment, et il les a rassasiés du miel sorti du rocher. ({T. P.} Alléluia, alléluia.)\nPs. Tressaillez d’allégresse en Dieu, notre secours ; acclamez le Dieu de Jacob.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui nobis sub Sacraménto mirábili passiónis tuæ memóriam reliquísti : tríbue, quǽsumus, ita nos Córporis et Sánguinis tui sacra mystéria venerári ; ut redemptiónis tuæ fructum in nobis iúgiter sentiámus :',
      fr: 'Ô Dieu, qui, sous un Sacrement admirable, nous avez laissé la mémoire de votre passion, accordez-nous, nous vous en prions, de vénérer si bien les mystères sacrés de votre Corps et de votre Sang, que nous sentions sans cesse en nous le fruit de votre rédemption.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '1 Corinthiens 11, 23-29',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Corínthios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Corinthiens.',
      la: 'Fratres : Ego enim accépi a Dómino quod et trádidi vobis, quóniam Dóminus Iesus in qua nocte tradebátur, accépit panem, et grátias agens fregit, et dixit : Accípite, et manducáte : hoc est corpus meum, quod pro vobis tradétur : hoc fácite in meam commemoratiónem. Simíliter et cálicem, postquam cenávit, dicens : Hic calix novum testaméntum est in meo sánguine. Hoc fácite, quotiescúmque bibétis, in meam commemoratiónem. Quotiescúmque enim manducábitis panem hunc, et cálicem bibétis, mortem Dómini annuntiábitis, donec véniat. Ítaque quicúmque manducáverit panem hunc, vel bíberit cálicem Dómini indígne, reus erit córporis et sánguinis Dómini. Probet autem seípsum homo : et sic de pane illo edat, et de cálice bibat. Qui enim mandúcat, et bibit indígne, iudícium sibi mandúcat, et bibit : non diiúdicans corpus Dómini.',
      fr: 'Mes frères, j’ai appris du Seigneur ce que je vous ai moi-même transmis : que le Seigneur Jésus, la nuit où il était livré, prit du pain, et après avoir rendu grâces, le rompit, et dit : Prenez et mangez ; ceci est mon corps, qui sera livré pour vous ; faites ceci en mémoire de moi. Il prit de même le calice après avoir soupé, en disant : Ce calice est la nouvelle alliance en mon sang ; faites ceci en mémoire de moi, toutes les fois que vous en boirez. Car toutes les fois que vous mangerez ce pain, et que vous boirez ce calice, vous annoncerez la mort du Seigneur, jusqu’à ce qu’il vienne. C’est pourquoi quiconque mangera ce pain ou boira le calice du Seigneur indignement, sera coupable envers le corps et le sang du Seigneur. Que l’homme s’éprouve donc lui-même, et qu’ainsi il mange de ce pain et boive de ce calice. Car celui qui mange et boit indignement, mange et boit sa condamnation, ne discernant pas le corps du Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 144, 15-16',
      la: 'Óculi ómnium in te sperant, Dómine : et tu das illis escam in témpore opportúno.\n℣. Áperis tu manum tuam : et imples omne ánimal benedictióne.',
      fr: 'Les yeux de tous espèrent en vous, Seigneur ; et vous leur donnez la nourriture au temps favorable.\n℣. Vous ouvrez votre main, et vous comblez de bénédiction tout être vivant.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Jean 6, 56-57',
      la: 'Allelúia, allelúia.\n℣. Caro mea vere est cibus, et sanguis meus vere est potus : qui mandúcat meam carnem, et bibit meum sánguinem, in me manet, et ego in eo. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Ma chair est vraiment une nourriture, et mon sang est vraiment un breuvage ; celui qui mange ma chair et boit mon sang demeure en moi, et moi en lui. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Malachie 1, 11 ; Proverbes 9, 5',
      la: 'Ab ortu solis usque ad occásum, magnum est nomen meum in géntibus.\n℣. Et in omni loco sacrificátur, et offértur nómini meo oblátio munda : quia magnum est nomen meum in géntibus.\n℣. Veníte, comédite panem meum : et bíbite vinum, quod míscui vobis.',
      fr: 'Du lever du soleil à son couchant, mon nom est grand parmi les nations.\n℣. Et en tout lieu on sacrifie, et l’on offre à mon nom une oblation pure ; car mon nom est grand parmi les nations.\n℣. Venez, mangez mon pain, et buvez le vin que j’ai mêlé pour vous.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Luc 24, 35 ; Jean 6, 56-57',
        la: 'Allelúia, allelúia.\n℣. Cognovérunt discípuli Dóminum Iesum in fractióne panis. Allelúia.\n℣. Caro mea vere est cibus, et sanguis meus vere est potus : qui mandúcat meam carnem, et bibit meum sánguinem, in me manet, et ego in eo. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Les disciples reconnurent le Seigneur Jésus à la fraction du pain. Alléluia.\n℣. Ma chair est vraiment une nourriture, et mon sang est vraiment un breuvage ; celui qui mange ma chair et boit mon sang demeure en moi, et moi en lui. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Jean 6, 56-59',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Dixit Iesus turbis Iudæórum : Caro mea vere est cibus, et sanguis meus vere est potus. Qui mandúcat meam carnem, et bibit meum sánguinem, in me manet, et ego in illo. Sicut misit me vivens Pater, et ego vivo propter Patrem : et qui mandúcat me, et ipse vivet propter me. Hic est panis, qui de cælo descéndit. Non sicut manducavérunt patres vestri manna, et mórtui sunt. Qui mandúcat hunc panem, vivet in ætérnum.',
      fr: 'En ce temps-là, Jésus dit aux foules des Juifs : Ma chair est vraiment une nourriture, et mon sang est vraiment un breuvage. Celui qui mange ma chair et boit mon sang demeure en moi, et moi en lui. Comme le Père qui m’a envoyé est vivant, et que, moi, je vis par le Père, de même celui qui me mange vivra aussi par moi. C’est ici le pain qui est descendu du ciel. Ce n’est pas comme la manne, que vos pères ont mangée, après quoi ils sont morts. Celui qui mange ce pain vivra éternellement.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Lévitique 21, 6',
      la: 'Sacerdótes Dómini incénsum et panes ófferunt Deo : et ídeo sancti erunt Deo suo, et non pólluent nomen eius. ({T. P.} Allelúia.)',
      fr: 'Les prêtres du Seigneur offrent à Dieu l’encens et les pains ; c’est pourquoi ils seront saints pour leur Dieu, et ils ne souilleront pas son nom. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Ecclésiæ tuæ, quǽsumus, Dómine, unitátis et pacis propítius dona concéde : quæ sub oblátis munéribus mýstice designántur.',
      fr: 'Accordez avec bonté à votre Église, nous vous en prions, Seigneur, les dons de l’unité et de la paix, mystiquement signifiés sous les présents que nous offrons.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: '1 Corinthiens 11, 26-27',
      la: 'Quotiescúmque manducábitis panem hunc, et cálicem bibétis, mortem Dómini annuntiábitis, donec véniat : ítaque quicúmque manducáverit panem, vel bíberit cálicem Dómini indígne, reus erit córporis et sánguinis Dómini. ({T. P.} Allelúia.)',
      fr: 'Toutes les fois que vous mangerez ce pain et que vous boirez ce calice, vous annoncerez la mort du Seigneur, jusqu’à ce qu’il vienne ; c’est pourquoi quiconque mangera le pain ou boira le calice du Seigneur indignement sera coupable envers le corps et le sang du Seigneur. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Fac nos, quǽsumus, Dómine, divinitátis tuæ sempitérna fruitióne repléri : quam pretiósi córporis et sánguinis tui temporális percéptio præfigúrat :',
      fr: 'Faites, nous vous en prions, Seigneur, que nous soyons rassasiés de l’éternelle jouissance de votre divinité, que préfigure la réception temporelle de votre corps et de votre sang précieux.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-jesus-christ-pretre',
    titre_la: 'Missa de D. N. Iesu Christo summo et ætérno Sacerdóte',
    titre_fr: 'Messe votive de Notre-Seigneur Jésus-Christ, souverain et éternel Prêtre',
    preface: 'commune',
    rubrique: 'Le Missel propose cette messe votive le jeudi.',
    introit: {
      reference: 'Psaume 109, 4 ; Psaume 109, 1',
      la: 'Iurávit Dóminus, et non pænitébit eum : Tu es sacérdos in ætérnum secúndum órdinem Melchísedech. ({T. P.} Allelúia, allelúia.)\nPs. Dixit Dóminus Dómino meo : Sede a dextris meis.\n℣. Glória Patri.',
      fr: 'Le Seigneur l’a juré, et il ne s’en repentira pas : Tu es prêtre pour l’éternité, selon l’ordre de Melchisédech. ({T. P.} Alléluia, alléluia.)\nPs. Le Seigneur a dit à mon Seigneur : Assieds-toi à ma droite.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui ad maiestátis tuæ glóriam et géneris humáni salútem, Unigénitum tuum summum atque ætérnum constituísti Sacerdótem : præsta ; ut, quos minístros et mysteriórum suórum dispensatóres elégit, in accépto ministério adimpléndo fidéles inveniántur.',
      fr: 'Ô Dieu, qui, pour la gloire de votre majesté et le salut du genre humain, avez établi votre Fils unique souverain et éternel Prêtre, faites que ceux qu’il a choisis pour ministres et dispensateurs de ses mystères soient trouvés fidèles dans l’accomplissement du ministère qu’ils ont reçu.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Hébreux 5, 1-11',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Hebrǽos.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Hébreux.',
      la: 'Fratres : Omnis póntifex ex homínibus assúmptus, pro homínibus constitúitur in iis, quæ sunt ad Deum, ut ófferat dona, et sacrifícia pro peccátis : qui condolére possit iis, qui ígnorant, et errant : quóniam et ipse circúmdatus est infirmitáte : et proptérea debet, quemádmodum pro pópulo, ita étiam et pro semetípso offérre pro peccátis. Nec quisquam sumit sibi honórem, sed qui vocátur a Deo, tamquam Aaron. Sic et Christus non semetípsum clarificávit ut póntifex fíeret, sed qui locútus est ad eum : Fílius meus es tu ; ego hódie génui te. Quemádmodum et in álio loco dicit : Tu es sacérdos in ætérnum secúndum órdinem Melchísedech. Qui in diébus carnis suæ preces supplicationésque ad eum, qui possit illum salvum fácere a morte, cum clamóre válido et lácrimis ófferens, exaudítus est pro sua reveréntia. Et quidem, cum esset Fílius Dei, dídicit ex iis, quæ passus est, obediéntiam : et consummátus, factus est ómnibus obtemperántibus sibi, causa salútis ætérnæ, appellátus a Deo póntifex iuxta órdinem Melchísedech. De quo nobis grandis sermo, et ininterpretábilis ad dicéndum.',
      fr: 'Mes frères, tout pontife pris d’entre les hommes est établi pour les hommes en ce qui regarde le culte de Dieu, afin qu’il offre des dons et des sacrifices pour les péchés ; il peut compatir à ceux qui sont dans l’ignorance et dans l’erreur, puisqu’il est lui-même environné de faiblesse, et c’est pour cela qu’il doit offrir, pour lui-même aussi bien que pour le peuple, des sacrifices pour les péchés. Et nul ne s’attribue à lui-même cet honneur ; mais on y est appelé de Dieu, comme Aaron. Et ainsi le Christ ne s’est point arrogé à lui-même la dignité de pontife, mais il l’a reçue de celui qui lui a dit : Tu es mon Fils, je t’ai engendré aujourd’hui. Comme il dit aussi dans un autre endroit : Tu es prêtre pour l’éternité, selon l’ordre de Melchisédech. Durant les jours de sa chair, ayant offert des prières et des supplications, avec un grand cri et avec des larmes, à celui qui voulait le préserver de la mort, il a été exaucé, à cause de son respect. Et, quoiqu’il fût le Fils de Dieu, il a appris l’obéissance, par ce qu’il a souffert ; et ayant été élevé à la perfection, il est devenu, pour tous ceux qui lui obéissent, la cause du salut éternel, Dieu l’ayant déclaré pontife selon l’ordre de Melchisédech. Sur ce sujet, nous avons à dire beaucoup, et des choses difficiles à expliquer, parce que vous êtes devenus lents pour entendre.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Luc 4, 18',
      la: 'Spíritus Dómini super me, propter quod unxit me.\n℣. Evangelizáre paupéribus misit me, sanáre contrítos corde.',
      fr: 'L’Esprit du Seigneur est sur moi, parce qu’il m’a consacré par son onction.\n℣. Il m’a envoyé évangéliser les pauvres, guérir ceux qui ont le cœur brisé.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Hébreux 7, 24',
      la: 'Allelúia, allelúia.\n℣. Iesus autem eo quod máneat in ætérnum, sempitérnum habet sacerdótium. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Mais Jésus, parce qu’il demeure éternellement, possède un sacerdoce éternel. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 9, 34-36',
      la: 'Exsúrge, Dómine Deus, exaltétur manus tua : ne obliviscáris páuperum.\n℣. Vide quóniam tu labórem et dolórem consíderas.\n℣. Tibi derelíctus est pauper : órphano tu eris adiútor.',
      fr: 'Levez-vous, Seigneur Dieu, que votre main s’élève ; n’oubliez pas les pauvres.\n℣. Voyez, car vous considérez la peine et la douleur.\n℣. C’est à vous que le pauvre s’abandonne ; vous serez le secours de l’orphelin.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Hébreux 7, 24 ; Luc 4, 18',
        la: 'Allelúia, allelúia.\n℣. Iesus autem eo quod máneat in ætérnum, sempitérnum habet sacerdótium. Allelúia.\n℣. Spíritus Dómini super me ; propter quod unxit me, evangelizáre paupéribus misit me, sanáre contrítos corde. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Mais Jésus, parce qu’il demeure éternellement, possède un sacerdoce éternel. Alléluia.\n℣. L’Esprit du Seigneur est sur moi, parce qu’il m’a consacré par son onction ; il m’a envoyé évangéliser les pauvres, guérir ceux qui ont le cœur brisé. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Luc 22, 14-20',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Discúbuit Iesus, et duódecim Apóstoli cum eo. Et ait illis : Desidério desiderávi hoc Pascha manducáre vobíscum, ántequam pátiar. Dico enim vobis, quia ex hoc non manducábo illud, donec impleátur in regno Dei. Et accépto cálice, grátias egit, et dixit : Accípite, et divídite inter vos. Dico enim vobis quod non bibam de generatióne vitis, donec regnum Dei véniat. Et accépto pane, grátias egit, et fregit, et dedit eis, dicens : Hoc est Corpus meum, quod pro vobis datur : hoc fácite in meam commemoratiónem. Simíliter et cálicem, postquam cenávit, dicens : Hic est calix novum testaméntum in sánguine meo, qui pro vobis fundétur.',
      fr: 'En ce temps-là, Jésus se mit à table, et les douze apôtres avec lui. Et il leur dit : J’ai désiré d’un grand désir de manger cette pâque avec vous, avant de souffrir. Car, je vous le dis, désormais je ne la mangerai plus, jusqu’à ce qu’elle soit accomplie dans le royaume de Dieu. Et ayant pris le calice, il rendit grâces, et dit : Prenez, et partagez entre vous. Car, je vous le dis, je ne boirai plus du fruit de la vigne, jusqu’à ce que le règne de Dieu soit arrivé. Puis, ayant pris du pain, il rendit grâces, le rompit, et le leur donna, en disant : Ceci est mon corps, qui est donné pour vous ; faites ceci en mémoire de moi. Il prit de même le calice, après qu’il eut soupé, en disant : Ce calice est la nouvelle alliance en mon sang, qui sera répandu pour vous.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Hébreux 10, 12-14',
      la: 'Christus unam pro peccátis ófferens hóstiam, in sempitérnum sedet in déxtera Dei : una enim oblatióne consummávit in ætérnum sanctificátos. ({T. P.} Allelúia.)',
      fr: 'Le Christ, offrant une seule hostie pour les péchés, est assis pour toujours à la droite de Dieu ; car, par une seule oblation, il a rendu parfaits pour l’éternité ceux qui sont sanctifiés. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Hæc múnera, Dómine, mediátor noster Iesus Christus tibi reddat accépta : et nos, una secum, hóstias tibi gratas exhíbeat :',
      fr: 'Que Jésus-Christ, notre médiateur, vous rende ces dons agréables, Seigneur ; et qu’avec lui il nous présente nous-mêmes à vous comme des hosties qui vous plaisent.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: '1 Corinthiens 11, 24-25',
      la: 'Hoc corpus, quod pro vobis tradétur : hic calix novi testaménti est in meo sánguine, dicit Dóminus : hoc fácite, quotiescúmque súmitis, in meam commemoratiónem. ({T. P.} Allelúia.)',
      fr: 'Ceci est le corps qui sera livré pour vous ; ce calice est celui du nouveau Testament, en mon sang, dit le Seigneur ; toutes les fois que vous les prendrez, faites ceci en mémoire de moi. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Vivíficet nos, quǽsumus, Dómine, divína quam obtúlimus et súmpsimus hóstia : ut perpétua tibi caritáte coniúncti, fructum, qui semper máneat, afferámus.',
      fr: 'Que l’hostie divine que nous avons offerte et reçue nous vivifie, nous vous en prions, Seigneur ; afin qu’unis à vous par une charité perpétuelle, nous portions un fruit qui demeure toujours.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-sainte-croix',
    titre_la: 'Missa de sancta Cruce',
    titre_fr: 'Messe votive de la sainte Croix',
    preface: 'croix',
    rubrique: 'Le Missel propose cette messe votive le vendredi.',
    introit: {
      reference: 'Galates 6, 14 ; Psaume 66, 2',
      la: 'Nos autem gloriári opórtet in Cruce Dómini nostri Iesu Christi : in quo est salus, vita, et resurréctio nostra : per quem salváti, et liberáti sumus. ({T. P.} Allelúia, allelúia.)\nPs. Deus misereátur nostri, et benedícat nobis : illúminet vultum suum super nos, et misereátur nostri.\n℣. Glória Patri.',
      fr: 'Pour nous, il faut nous glorifier dans la Croix de Notre-Seigneur Jésus-Christ, en qui est notre salut, notre vie et notre résurrection, et par qui nous avons été sauvés et délivrés. ({T. P.} Alléluia, alléluia.)\nPs. Que Dieu ait pitié de nous, et qu’il nous bénisse ; qu’il fasse briller sur nous son visage, et qu’il ait pitié de nous.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      rubrique: 'Hors du temps pascal :',
      la: 'Deus, qui unigéniti Fílii tui pretióso sánguine, vivíficæ Crucis vexíllum sanctificáre voluísti : concéde, quǽsumus ; eos, qui eiúsdem sanctæ Crucis gaudent honóre, tua quoque ubíque protectióne gaudére.',
      fr: 'Ô Dieu, qui avez voulu sanctifier l’étendard de la Croix vivifiante par le sang précieux de votre Fils unique, accordez, nous vous en prions, à ceux qui se réjouissent d’honorer cette même sainte Croix, de se réjouir aussi partout de votre protection.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Au temps pascal :',
          la: 'Deus, qui pro nobis Fílium tuum Crucis patíbulum subíre voluísti, ut inimíci a nobis expélleres potestátem : concéde nobis, fámulis tuis ; ut resurrectiónis grátiam consequámur.',
          fr: 'Ô Dieu, qui avez voulu que votre Fils subît pour nous le gibet de la Croix, afin de chasser loin de nous la puissance de l’ennemi, accordez-nous, à nous vos serviteurs, d’obtenir la grâce de la résurrection.',
          conclusion: 'per-eundem',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    epitre: {
      reference: 'Philippiens 2, 8-11',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Philippénses.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Philippiens.',
      la: 'Fratres : Christus factus est pro nobis obédiens usque ad mortem, mortem autem crucis. Propter quod et Deus exaltávit illum, et donávit illi nomen, quod est super omne nomen : ({Hic genuflectitur}) ut in nómine Iesu omne genu flectátur cæléstium, terréstrium, et infernórum, et omnis lingua confiteátur, quia Dóminus Iesus Christus in glória est Dei Patris.',
      fr: 'Mes frères, le Christ s’est fait pour nous obéissant jusqu’à la mort, et la mort de la croix. C’est pourquoi Dieu l’a exalté, et lui a donné un nom qui est au-dessus de tout nom, ({On fléchit le genou}) afin qu’au nom de Jésus tout genou fléchisse dans le ciel, sur la terre et dans les enfers, et que toute langue confesse que le Seigneur Jésus-Christ est dans la gloire de Dieu le Père.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Philippiens 2, 8-9',
      la: 'Christus factus est pro nobis obédiens usque ad mortem, mortem autem crucis.\n℣. Propter quod et Deus exaltávit illum, et dedit illi nomen, quod est super omne nomen.',
      fr: 'Le Christ s’est fait pour nous obéissant jusqu’à la mort, et la mort de la croix.\n℣. C’est pourquoi Dieu l’a exalté, et lui a donné un nom qui est au-dessus de tout nom.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      la: 'Allelúia, allelúia.\n℣. Dulce lignum, dulces clavos, dúlcia ferens póndera : quæ sola fuísti digna sustinére Regem cælórum, et Dóminum. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Doux bois, doux clous, qui portez un doux fardeau ; vous seule, ô Croix, avez été digne de soutenir le Roi des cieux et le Seigneur. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      la: 'Adorámus te, Christe, et benedícimus tibi : quia per Crucem tuam redemísti mundum.\n℣. Tuam Crucem adorámus, Dómine, tuam gloriósam recólimus passiónem : miserére nostri, qui passus es pro nobis.\n℣. O Crux benedícta, quæ sola fuísti digna portáre Regem cælórum, et Dóminum.',
      fr: 'Nous vous adorons, ô Christ, et nous vous bénissons, parce que vous avez racheté le monde par votre Croix.\n℣. Nous adorons votre Croix, Seigneur, nous rappelons votre glorieuse passion ; ayez pitié de nous, vous qui avez souffert pour nous.\n℣. Ô Croix bénie, qui seule avez été digne de porter le Roi des cieux et le Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 95, 10',
        la: 'Allelúia, allelúia.\n℣. Dícite in géntibus, quia Dóminus regnávit a ligno. Allelúia.\n℣. Dulce lignum, dulces clavos, dúlcia ferens póndera : quæ sola fuísti digna sustinére Regem cælórum, et Dóminum. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Dites parmi les nations que le Seigneur a régné par le bois. Alléluia.\n℣. Doux bois, doux clous, qui portez un doux fardeau ; vous seule, ô Croix, avez été digne de soutenir le Roi des cieux et le Seigneur. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 20, 17-19',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Assúmpsit Iesus duódecim discípulos secréto, et ait illis : Ecce, ascéndimus Ierosólymam, et Fílius hóminis tradétur princípibus sacerdótum, et scribis, et condemnábunt eum morte, et tradent eum géntibus ad illudéndum, et flagellándum, et crucifigéndum, et tértia die resúrget.',
      fr: 'En ce temps-là, Jésus prit à part les douze disciples, et leur dit : Voici que nous montons à Jérusalem, et le Fils de l’homme sera livré aux princes des prêtres et aux scribes, et ils le condamneront à mort ; et ils le livreront aux gentils, pour qu’ils se moquent de lui, le flagellent et le crucifient ; et il ressuscitera le troisième jour.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      la: 'Prótege, Dómine, plebem tuam, per signum sanctæ Crucis ab ómnibus insídiis inimicórum ómnium : ut tibi gratam exhibeámus servitútem, et acceptábile fiat sacrifícium nostrum. ({T. P.} Allelúia.)',
      fr: 'Protégez, Seigneur, votre peuple, par le signe de la sainte Croix, contre toutes les embûches de tous ses ennemis ; afin que nous vous rendions un service qui vous plaise, et que notre sacrifice soit agréé. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Hæc oblátio, Dómine, quǽsumus, ab ómnibus nos purget offénsis : quæ in ara Crucis étiam totíus mundi tulit offénsam.',
      fr: 'Que cette oblation, nous vous en prions, Seigneur, nous purifie de toutes nos offenses, elle qui, sur l’autel de la Croix, a même enlevé l’offense du monde entier.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      la: 'Per signum Crucis de inimícis nostris líbera nos, Deus noster. ({T. P.} Allelúia.)',
      fr: 'Par le signe de la Croix, délivrez-nous de nos ennemis, ô notre Dieu. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Adésto nobis, Dómine Deus noster, et quos sanctæ Crucis lætári facis honóre, eius quoque perpétuis defénde subsídiis.',
      fr: 'Assistez-nous, Seigneur notre Dieu, et, puisque vous nous donnez de nous réjouir en l’honneur de la sainte Croix, défendez-nous aussi par ses perpétuels secours.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-passion',
    titre_la: 'Missa de Passióne Dómini',
    titre_fr: 'Messe votive de la Passion de Notre-Seigneur',
    preface: 'croix',
    rubrique: 'Le Missel propose cette messe votive le vendredi.',
    introit: {
      reference: 'Philippiens 2, 8-9 ; Psaume 88, 2',
      la: 'Humiliávit semetípsum Dóminus Iesus Christus usque ad mortem, mortem autem Crucis : propter quod et Deus exaltávit illum, et donávit illi nomen, quod est super omne nomen. ({T. P.} Allelúia, allelúia.)\nPs. Misericórdias Dómini in ætérnum cantábo : in generatiónem et generatiónem.\n℣. Glória Patri.',
      fr: 'Le Seigneur Jésus-Christ s’est humilié lui-même jusqu’à la mort, et la mort de la Croix ; c’est pourquoi Dieu l’a exalté, et lui a donné un nom qui est au-dessus de tout nom. ({T. P.} Alléluia, alléluia.)\nPs. Je chanterai éternellement les miséricordes du Seigneur, de génération en génération.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Dómine Iesu Christe, qui de cælis ad terram de sinu Patris descendísti, et sánguinem tuum pretiósum in remissiónem peccatórum nostrórum fudísti : te humíliter deprecámur ; ut in die iudícii, ad déxteram tuam audíre mereámur : Veníte, benedícti :',
      fr: 'Seigneur Jésus-Christ, qui êtes descendu des cieux sur la terre, du sein du Père, et qui avez versé votre sang précieux pour la rémission de nos péchés, nous vous prions humblement qu’au jour du jugement, nous méritions d’entendre à votre droite : Venez, les bénis.',
      conclusion: 'passion',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Zacharie 12, 10-11 ; 13, 6-7',
      titre_la: 'Léctio Zacharíæ Prophétæ.',
      titre_fr: 'Lecture du prophète Zacharie.',
      la: 'Hæc dicit Dóminus : Effúndam super domum David, et super habitatóres Ierúsalem spíritum grátiæ et precum : et aspícient ad me, quem confixérunt : et plangent eum planctu quasi super unigénitum, et dolébunt super eum, ut doléri solet in morte primogéniti. In die illa magnus erit planctus in Ierúsalem, et dicétur : Quid sunt plagæ istæ in médio mánuum tuárum ? Et dicet : His plagátus sum in domo eórum, qui diligébant me. Frámea, suscitáre super pastórem meum, et super virum cohæréntem mihi, dicit Dóminus exercítuum : pércute pastórem, et dispergéntur oves : ait Dóminus omnípotens.',
      fr: 'Voici ce que dit le Seigneur : Je répandrai sur la maison de David et sur les habitants de Jérusalem un esprit de grâce et de prières ; et ils jetteront les yeux sur moi qu’ils ont percé ; ils pleureront sur lui avec larmes, comme sur un fils unique, et ils seront dans la douleur à son sujet, comme on est dans la douleur à la mort d’un premier-né. En ce jour-là il y aura un grand deuil dans Jérusalem, et l’on dira : Que sont ces plaies au milieu de tes mains ? Et il répondra : J’ai été percé de ces plaies dans la maison de ceux qui m’aimaient. Épée, éveille-toi contre mon pasteur et contre l’homme qui adhère à moi, dit le Seigneur des armées ; frappe le pasteur, et les brebis seront dispersées, dit le Seigneur tout-puissant.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 68, 21-22',
      la: 'Impropérium exspectávit cor meum, et misériam : et sustínui, qui simul mecum contristarétur, et non fuit : consolántem me quæsívi, et non invéni.\n℣. Dedérunt in escam meam fel, et in siti mea potavérunt me acéto.',
      fr: 'Mon cœur n’a attendu que l’opprobre et la misère ; et j’ai attendu quelqu’un qui s’affligeât avec moi, et il n’y en a pas eu ; quelqu’un qui me consolât, et je n’en ai pas trouvé.\n℣. Ils m’ont donné du fiel pour nourriture, et, dans ma soif, ils m’ont fait boire du vinaigre.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      la: 'Allelúia, allelúia.\n℣. Ave, Rex noster : tu solus nostros es miserátus erróres : Patri obédiens, ductus es ad crucifigéndum, ut agnus mansuétus ad occisiónem. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Salut, notre Roi : vous seul avez eu pitié de nos égarements ; obéissant au Père, vous avez été conduit au crucifiement, comme un doux agneau à l’immolation. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Isaïe 53, 4-5',
      la: 'Vere languóres nostros ipse tulit, et dolóres nostros ipse portávit.\n℣. Et nos putávimus eum quasi leprósum, et percússum a Deo, et humiliátum.\n℣. Ipse autem vulnerátus est propter iniquitátes nostras, attrítus est propter scélera nostra.\n℣. Disciplína pacis nostræ super eum : et livóre eius sanáti sumus.',
      fr: 'Vraiment il a pris lui-même nos langueurs, et il a porté lui-même nos douleurs.\n℣. Et nous l’avons regardé comme un lépreux, comme un homme frappé de Dieu et humilié.\n℣. Mais lui, il a été blessé à cause de nos iniquités, il a été broyé à cause de nos crimes.\n℣. Le châtiment qui nous donne la paix est tombé sur lui, et par ses meurtrissures nous avons été guéris.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        la: 'Allelúia, allelúia.\n℣. Ave, Rex noster : tu solus nostros es miserátus erróres : Patri obédiens, ductus es ad crucifigéndum, ut agnus mansuétus ad occisiónem. Allelúia.\n℣. Tibi glória, hosánna : tibi triúmphus et victória : tibi summæ laudis et honóris coróna. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Salut, notre Roi : vous seul avez eu pitié de nos égarements ; obéissant au Père, vous avez été conduit au crucifiement, comme un doux agneau à l’immolation. Alléluia.\n℣. À vous la gloire, hosanna ; à vous le triomphe et la victoire ; à vous la couronne de la plus haute louange et du plus grand honneur. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Jean 19, 28-35',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Sciens Iesus quia ómnia consummáta sunt, ut consummarétur Scriptúra, dixit : Sítio. Vas ergo erat pósitum acéto plenum. Illi autem spóngiam plenam acéto, hyssópo circumponéntes, obtulérunt ori eius. Cum ergo accepísset Iesus acétum, dixit : Consummátum est. Et inclináto cápite trádidit spíritum. Iudǽi ergo (quóniam Parascéve erat) ut non remanérent in cruce córpora sábbato (erat enim magnus dies ille sábbati) rogavérunt Pilátum, ut frangeréntur eórum crura, et tolleréntur. Venérunt ergo mílites : et primi quidem fregérunt crura, et altérius, qui crucifíxus est cum eo. Ad Iesum autem cum veníssent, ut vidérunt eum iam mórtuum, non fregérunt eius crura, sed unus mílitum láncea latus eius apéruit, et contínuo exívit sanguis, et aqua. Et qui vidit, testimónium perhíbuit : et verum est testimónium eius.',
      fr: 'En ce temps-là, Jésus, sachant que tout était accompli, afin que l’Écriture fût accomplie, dit : J’ai soif. Il y avait là un vase plein de vinaigre. Les soldats en remplirent une éponge, et, la fixant à un rameau d’hysope, l’approchèrent de sa bouche. Quand Jésus eut pris le vinaigre, il dit : Tout est accompli. Et inclinant la tête, il rendit l’esprit. Or comme c’était la préparation, de peur que les corps ne restassent sur la croix pendant le sabbat, car ce jour de sabbat était solennel, les Juifs demandèrent à Pilate qu’on rompît les jambes des suppliciés, et qu’on les enlevât. Les soldats vinrent donc, et rompirent les jambes au premier, puis à l’autre qui avait été crucifié avec lui. Étant ensuite venus à Jésus, et le voyant déjà mort, ils ne lui rompirent pas les jambes ; mais un des soldats lui ouvrit le côté avec une lance, et aussitôt il en sortit du sang et de l’eau. Celui qui l’a vu en a rendu témoignage, et son témoignage est véridique.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      la: 'Insurrexérunt in me viri iníqui : absque misericórdia quæsiérunt me interfícere : et non pepercérunt in fáciem meam spúere : lánceis suis vulneravérunt me, et concússa sunt ómnia ossa mea. ({T. P.} Allelúia.)',
      fr: 'Des hommes iniques se sont levés contre moi ; sans miséricorde, ils ont cherché à me faire mourir ; et ils n’ont pas craint de me cracher au visage ; de leurs lances, ils m’ont blessé, et tous mes os ont été ébranlés. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Oblátum tibi, Dómine, sacrifícium intercedénte unigéniti Fílii tui passióne, vivíficet nos semper, et múniat :',
      fr: 'Que le sacrifice qui vous est offert, Seigneur, par l’intercession de la passion de votre Fils unique, nous vivifie toujours et nous protège.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 21, 17-18',
      la: 'Fodérunt manus meas, et pedes meos : dinumeravérunt ómnia ossa mea. ({T. P.} Allelúia.)',
      fr: 'Ils ont percé mes mains et mes pieds ; ils ont compté tous mes os. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Dómine Iesu Christe, Fili Dei vivi, qui hora sexta pro redemptióne mundi Crucis patíbulum ascendísti, et sánguinem tuum pretiósum in remissiónem peccatórum nostrórum fudísti : te humíliter deprecámur ; ut post óbitum nostrum, paradísi iánuas nos gaudénter introíre concédas :',
      fr: 'Seigneur Jésus-Christ, Fils du Dieu vivant, qui, à la sixième heure, êtes monté sur le gibet de la Croix pour la rédemption du monde, et qui avez versé votre sang précieux pour la rémission de nos péchés, nous vous prions humblement de nous accorder, après notre mort, d’entrer avec joie par les portes du paradis.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-sacre-coeur',
    titre_la: 'Missa de sacratíssimo Corde Iesu',
    titre_fr: 'Messe votive du Sacré-Cœur de Jésus',
    preface: 'sacre-coeur',
    rubrique: 'Le Missel propose cette messe votive le vendredi.',
    introit: {
      reference: 'Psaume 32, 11 et 19 ; Psaume 32, 1',
      la: 'Cogitatiónes Cordis eius in generatióne et generatiónem : ut éruat a morte ánimas eórum et alat eos in fame.\nPs. Exsultáte, iusti, in Dómino, rectos decet collaudátio.\n℣. Glória Patri.',
      fr: 'Les pensées de son Cœur subsistent de génération en génération : pour arracher leurs âmes à la mort, et les nourrir au temps de la famine.\nPs. Justes, tressaillez d’allégresse dans le Seigneur ; aux hommes droits convient la louange.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui nobis in Corde Fílii tui, nostris vulneráto peccátis, infinítos dilectiónis thesáuros misericórditer largíri dignáris : concéde, quǽsumus ; ut illi devótum pietátis nostræ præstántes obséquium, dignæ quoque satisfactiónis exhibeámus offícium.',
      fr: 'Ô Dieu, qui, dans le Cœur de votre Fils, blessé par nos péchés, daignez nous prodiguer avec miséricorde les trésors infinis de votre amour, faites, nous vous en prions, qu’en lui rendant l’hommage dévoué de notre piété, nous nous acquittions aussi envers lui du devoir d’une digne réparation.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Éphésiens 3, 8-12 et 14-19',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Ephésios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Éphésiens.',
      la: 'Fratres : Mihi ómnium sanctórum mínimo data est grátia hæc, in géntibus evangelizáre investigábiles divítias Christi : et illumináre omnes, quæ sit dispensátio sacraménti abscónditi a sǽculis in Deo qui ómnia creávit : ut innotéscat principátibus et potestátibus in cæléstibus per Ecclésiam multifórmis sapiéntia Dei : secúndum præfinitiónem sæculórum quam fecit in Christo Iesu Dómino nostro, in quo habémus fidúciam et accéssum in confidéntia per fidem eius. Huius rei grátia flecto génua mea ad Patrem Dómini nostri Iesu Christi, ex quo omnis patérnitas in cælis et in terra nominátur : ut det vobis secúndum divítias glóriæ suæ, virtúte corroborári per Spíritum eius in interiórem hóminem : Christum habitáre per fidem in córdibus vestris : in caritáte radicáti et fundáti : ut possítis comprehéndere, cum ómnibus sanctis, quæ sit latitúdo, et longitúdo, et sublímitas, et profúndum : scire étiam supereminéntem sciéntiæ caritátem Christi, ut impleámini in omnem plenitúdinem Dei.',
      fr: 'Mes frères, à moi, le plus petit de tous les saints, a été accordée cette grâce d’annoncer parmi les Gentils les richesses incommensurables du Christ, et de mettre en lumière devant tous quelle est l’économie du mystère caché dès l’origine des siècles en Dieu, qui a créé toutes choses ; afin que les principautés et les puissances, dans les cieux, connaissent par l’Église la sagesse infiniment variée de Dieu, selon le dessein éternel qu’il a formé en Jésus-Christ Notre-Seigneur, en qui nous avons la liberté de nous approcher de Dieu avec confiance, par la foi en lui. À cause de cela je fléchis les genoux devant le Père de notre Seigneur Jésus-Christ, duquel toute paternité dans les cieux et sur la terre tire son nom, pour qu’il vous donne, selon les richesses de sa gloire, d’être puissamment fortifiés par son Esprit dans l’homme intérieur ; qu’il fasse que le Christ habite par la foi dans vos cœurs, afin qu’étant enracinés et fondés dans la charité, vous puissiez comprendre, avec tous les saints, quelle est la largeur, et la longueur, et la hauteur, et la profondeur, et connaître l’amour du Christ, qui surpasse toute connaissance, de sorte que vous soyez remplis de toute la plénitude de Dieu.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 24, 8-9',
      la: 'Dulcis et rectus Dóminus, propter hoc legem dabit delinquéntibus in via.\n℣. Díriget mansuétos in iudício, docébit mites vias suas.',
      fr: 'Le Seigneur est doux et droit ; c’est pourquoi il donnera sa loi à ceux qui s’égarent dans la voie.\n℣. Il dirigera les doux dans la justice, il enseignera ses voies aux humbles.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Matthieu 11, 29',
      la: 'Allelúia, allelúia.\n℣. Tóllite iugum meum super vos et díscite a me, quia mitis sum et húmilis Corde, et inveniétis réquiem animábus vestris. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Prenez mon joug sur vous, et apprenez de moi que je suis doux et humble de Cœur, et vous trouverez le repos pour vos âmes. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 102, 8-10',
      la: 'Miséricors et miserátor Dóminus, longánimis et multum miséricors.\n℣. Non in perpétuum irascétur, neque in ætérnum comminábitur.\n℣. Non secúndum peccáta nostra fecit nobis, neque secúndum iniquitátes nostras retríbuit nobis.',
      fr: 'Le Seigneur est miséricordieux et compatissant, patient et plein de miséricorde.\n℣. Il ne s’irritera pas à jamais, et il ne menacera pas éternellement.\n℣. Il ne nous a pas traités selon nos péchés, et il ne nous a pas rendu selon nos iniquités.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Matthieu 11, 29 et 28',
        la: 'Allelúia, allelúia.\n℣. Tóllite iugum meum super vos et díscite a me, quia mitis sum et húmilis Corde, et inveniétis réquiem animábus vestris. Allelúia.\n℣. Veníte ad me, omnes qui laborátis et oneráti estis, et ego refíciam vos. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Prenez mon joug sur vous, et apprenez de moi que je suis doux et humble de Cœur, et vous trouverez le repos pour vos âmes. Alléluia.\n℣. Venez à moi, vous tous qui êtes fatigués et qui êtes chargés, et je vous soulagerai. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      },
      offertoire: {
        rubrique: 'Au temps pascal :',
        reference: 'Psaume 39, 7-9',
        la: 'Holocáustum et pro peccáto non postulásti ; tunc dixi : Ecce, vénio. In cápite libri scriptum est de me ut fácerem voluntátem tuam : Deus meus, vólui et legem tuam in médio Cordis mei. Allelúia.',
        fr: 'Vous n’avez pas demandé d’holocauste ni de sacrifice pour le péché ; alors j’ai dit : Voici, je viens. En tête du livre, il est écrit de moi que je dois faire votre volonté ; mon Dieu, je l’ai voulu, et votre loi est au milieu de mon Cœur. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      },
      communion: {
        rubrique: 'Au temps pascal :',
        reference: 'Jean 7, 37',
        la: 'Si quis sitit, véniat ad me et bibat. Allelúia, allelúia.',
        fr: 'Si quelqu’un a soif, qu’il vienne à moi, et qu’il boive. Alléluia, alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Jean 19, 31-37',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Iudǽi, quóniam Parascéve erat, ut non remanérent in cruce córpora sábbato, erat enim magnus dies ille sábbati, rogavérunt Pilátum ut frangeréntur eórum crura et tolleréntur. Venérunt ergo mílites, et primi quidem fregérunt crura et altérius qui crucifíxus est cum eo. Ad Iesum autem cum veníssent, ut vidérunt eum iam mórtuum, non fregérunt eius crura : sed unus mílitum láncea latus eius apéruit, et contínuo exívit sanguis et aqua. Et qui vidit testimónium perhíbuit : et verum est testimónium eius. Et ille scit quia vera dicit, ut et vos credátis. Facta sunt enim hæc ut Scriptúra implerétur : Os non comminuétis ex eo. Et íterum ália Scriptúra dicit : Vidébunt in quem transfixérunt.',
      fr: 'En ce temps-là, comme c’était la préparation, de peur que les corps ne restassent sur la croix pendant le sabbat, car ce jour de sabbat était solennel, les Juifs demandèrent à Pilate qu’on rompît les jambes des suppliciés, et qu’on les enlevât. Les soldats vinrent donc, et rompirent les jambes au premier, puis à l’autre qui avait été crucifié avec lui. Étant ensuite venus à Jésus, et le voyant déjà mort, ils ne lui rompirent pas les jambes ; mais un des soldats lui ouvrit le côté avec une lance, et aussitôt il en sortit du sang et de l’eau. Celui qui l’a vu en a rendu témoignage, et son témoignage est véridique. Et il sait qu’il est vrai, afin que, vous aussi, vous croyiez. Car ces choses ont été faites, afin que l’Écriture fût accomplie : Vous ne briserez aucun de ses os. Et ailleurs, l’Écriture dit encore : Ils contempleront celui qu’ils ont percé.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 68, 21',
      la: 'Impropérium exspectávit Cor meum et misériam, et sustínui qui simul mecum contristarétur et non fuit ; consolántem me quæsívi et non invéni.',
      fr: 'Mon Cœur n’a attendu que l’opprobre et la misère ; et j’ai attendu quelqu’un qui s’affligeât avec moi, et il n’y en a pas eu ; quelqu’un qui me consolât, et je n’en ai pas trouvé.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Réspice, quǽsumus, Dómine, ad ineffábilem Cordis dilécti Fílii tui caritátem : ut quod offérimus sit tibi munus accéptum et nostrórum expiátio delictórum.',
      fr: 'Regardez, nous vous en prions, Seigneur, l’ineffable charité du Cœur de votre Fils bien-aimé, afin que ce que nous offrons soit pour vous un don agréable, et l’expiation de nos fautes.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Jean 19, 34',
      la: 'Unus mílitum láncea latus eius apéruit, et contínuo exívit sanguis et aqua.',
      fr: 'Un des soldats lui ouvrit le côté avec une lance, et aussitôt il en sortit du sang et de l’eau.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Prǽbeant nobis, Dómine Iesu, divínum tua sancta fervórem ; quo dulcíssimi Cordis tui suavitáte percépta, discámus terréna despícere, et amáre cæléstia :',
      fr: 'Que vos saints mystères, Seigneur Jésus, nous donnent une ferveur divine, par laquelle, ayant goûté la suavité de votre Cœur très doux, nous apprenions à mépriser les choses de la terre et à aimer celles du ciel.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-epoux',
    titre_la: 'Pro sponsis',
    titre_fr: 'Messe votive pour les époux',
    preface: 'commune',
    rubrique: 'On dit le *Glória*. Un dimanche ou un jour de Ire classe, on dit la messe du jour, avec la commémoraison de cette messe, et l’on y donne la bénédiction nuptiale.',
    introit: {
      reference: 'Tobie 7, 15 ; 8, 19 ; Psaume 127, 1',
      la: 'Deus Israël coniúngat vos : et ipse sit vobíscum, qui misértus est duóbus únicis : et nunc, Dómine, fac eos plénius benedícere te. ({T. P.} Allelúia, allelúia.)\nPs. Beáti omnes qui timent Dóminum : qui ámbulant in viis eius.\n℣. Glória Patri.',
      fr: 'Que le Dieu d’Israël vous unisse, et qu’il soit lui-même avec vous, lui qui a eu pitié de deux enfants uniques ; et maintenant, Seigneur, faites qu’ils vous bénissent plus pleinement. ({T. P.} Alléluia, alléluia.)\nPs. Heureux tous ceux qui craignent le Seigneur, qui marchent dans ses voies.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Exáudi nos, omnípotens et miséricors Deus : ut, quod nostro ministrátur offício, tua benedictióne pótius impleátur.',
      fr: 'Exaucez-nous, Dieu tout-puissant et miséricordieux, afin que ce qu’accomplit notre ministère soit plutôt achevé par votre bénédiction.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Éphésiens 5, 22-33',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Ephésios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Éphésiens.',
      la: 'Fratres : Mulíeres viris suis súbditæ sint, sicut Dómino : quóniam vir caput est mulíeris : sicut Christus caput est Ecclésiæ : Ipse, salvátor córporis eius. Sed sicut Ecclésia subiécta est Christo, ita et mulíeres viris suis in ómnibus. Viri, dilígite uxóres vestras, sicut et Christus diléxit Ecclésiam, et seípsum trádidit pro ea, ut illam sanctificáret, mundans lavácro aquæ in verbo vitæ, ut exhibéret ipse sibi gloriósam Ecclésiam, non habéntem máculam, aut rugam, aut áliquid huiúsmodi, sed ut sit sancta et immaculáta. Ita et viri debent dilígere uxóres suas, ut córpora sua. Qui suam uxórem díligit, seípsum díligit. Nemo enim umquam carnem suam ódio hábuit : sed nutrit, et fovet eam, sicut et Christus Ecclésiam : quia membra sumus córporis eius, de carne eius, et de óssibus eius. Propter hoc relínquet homo patrem et matrem suam, et adhærébit uxóri suæ : et erunt duo in carne una. Sacraméntum hoc magnum est, ego autem dico in Christo, et in Ecclésia. Verúmtamen et vos sínguli, unusquísque uxórem suam, sicut seípsum díligat : uxor autem tímeat virum suum.',
      fr: 'Mes frères, que les femmes soient soumises à leurs maris, comme au Seigneur ; car le mari est le chef de la femme, comme le Christ est le chef de l’Église, qui est son corps, et dont il est le Sauveur. Or, de même que l’Église est soumise au Christ, de même aussi les femmes doivent être soumises à leurs maris en toutes choses. Vous, maris, aimez vos femmes, comme le Christ aussi a aimé l’Église, et s’est livré lui-même pour elle, afin de la sanctifier, après l’avoir purifiée dans le baptême d’eau par la parole de vie, pour se la présenter lui-même comme une Église glorieuse, n’ayant ni tache, ni ride, ni rien de semblable, mais sainte et immaculée. De même les maris aussi doivent aimer leurs femmes comme leurs propres corps. Celui qui aime sa femme s’aime lui-même. Car jamais personne n’a haï sa propre chair ; mais il la nourrit et la soigne, comme le Christ le fait pour l’Église, parce que nous sommes les membres de son corps, formés de sa chair et de ses os. C’est pourquoi l’homme abandonnera son père et sa mère, et s’attachera à sa femme, et les deux seront une seule chair. Ce mystère est grand : Je dis cela par rapport au Christ et à l’Église. Ainsi, que chacun de vous individuellement aime sa femme comme lui-même, et que la femme respecte son mari.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 127, 3',
      la: 'Uxor tua sicut vitis abúndans in latéribus domus tuæ.\n℣. Fílii tui sicut novéllæ olivárum in circúitu mensæ tuæ.',
      fr: 'Votre épouse sera comme une vigne féconde aux côtés de votre maison.\n℣. Vos fils seront comme de jeunes plants d’olivier autour de votre table.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 19, 3',
      la: 'Allelúia, allelúia.\n℣. Mittat vobis Dóminus auxílium de sancto : et de Sion tueátur vos. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Que le Seigneur vous envoie son secours du lieu saint, et que de Sion il vous protège. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 127, 4-6',
      la: 'Ecce, sic benedicétur omnis homo, qui timet Dóminum.\n℣. Benedícat tibi Dóminus ex Sion : et vídeas bona Ierúsalem ómnibus diébus vitæ tuæ.\n℣. Et vídeas fílios filiórum tuórum : pax super Israël.',
      fr: 'C’est ainsi que sera béni tout homme qui craint le Seigneur.\n℣. Que le Seigneur vous bénisse de Sion, et puissiez-vous voir les biens de Jérusalem tous les jours de votre vie.\n℣. Et puissiez-vous voir les fils de vos fils ; paix sur Israël.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 19, 3 ; Psaume 133, 3',
        la: 'Allelúia, allelúia.\n℣. Mittat vobis Dóminus auxílium de sancto : et de Sion tueátur vos. Allelúia.\n℣. Benedícat vobis Dóminus ex Sion : qui fecit cælum et terram. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Que le Seigneur vous envoie son secours du lieu saint, et que de Sion il vous protège. Alléluia.\n℣. Que le Seigneur vous bénisse de Sion, lui qui a fait le ciel et la terre. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 19, 3-6',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Accessérunt ad Iesum pharisǽi tentántes eum, et dicéntes : Si licet hómini dimíttere uxórem suam quacúmque ex causa ? Qui respóndens, ait eis : Non legístis, quia qui fecit hóminem ab inítio, másculum et féminam fecit eos ? et dixit : Propter hoc dimíttet homo patrem, et matrem, et adhærébit uxóri suæ, et erunt duo in carne una. Ítaque iam non sunt duo, sed una caro. Quod ergo Deus coniúnxit, homo non séparet.',
      fr: 'En ce temps-là, les pharisiens s’approchèrent de Jésus pour le tenter ; et ils lui dirent : Est-il permis à un homme de répudier sa femme pour quelque cause que ce soit ? Il leur répondit : N’avez-vous pas lu que celui qui créa l’homme dès le commencement, créa un homme et une femme, et qu’il dit : À cause de cela, l’homme quittera son père et sa mère, et il s’attachera à sa femme, et ils seront deux dans une seule chair ? Ainsi, ils ne sont plus deux, mais une seule chair. Que l’homme ne sépare donc pas ce que Dieu a uni.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 30, 15-16',
      la: 'In te sperávi, Dómine : dixi : Tu es Deus meus : in mánibus tuis témpora mea. ({T. P.} Allelúia.)',
      fr: 'En vous j’ai espéré, Seigneur ; j’ai dit : Vous êtes mon Dieu ; mes jours sont entre vos mains. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Súscipe, quǽsumus, Dómine, pro sacra connúbii lege munus oblátum : et, cuius largítor es óperis, esto dispósitor.',
      fr: 'Recevez, nous vous en prions, Seigneur, le don offert pour la loi sacrée du mariage ; et, de cette œuvre dont vous êtes l’auteur, soyez aussi l’ordonnateur.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      rubrique: 'Après le *Pater noster*, avant *Líbera nos, quǽsumus, Dómine*, le prêtre donne la bénédiction nuptiale aux époux, puis, après *Ite, Missa est*, une seconde bénédiction ; leurs textes ne sont pas donnés ici.',
      reference: 'Psaume 127, 4 et 6',
      la: 'Ecce, sic benedicétur omnis homo, qui timet Dóminum : et vídeas fílios filiórum tuórum : pax super Israël. ({T. P.} Allelúia.)',
      fr: 'C’est ainsi que sera béni tout homme qui craint le Seigneur ; et puissiez-vous voir les fils de vos fils ; paix sur Israël. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Quǽsumus, omnípotens Deus : institúta providéntiæ tuæ pio favóre comitáre ; ut, quos legítima societáte connéctis, longǽva pace custódias.',
      fr: 'Nous vous en prions, Dieu tout-puissant, accompagnez de votre tendre faveur les institutions de votre providence ; et ceux que vous unissez par une société légitime, gardez-les dans une longue paix.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-vocations',
    titre_la: 'Ad vocatiónes ecclesiásticas peténdas',
    titre_fr: 'Messe votive pour demander des vocations ecclésiastiques',
    preface: 'commune',
    rubrique: 'La couleur de cette messe est le blanc.',
    introit: {
      reference: 'Matthieu 4, 18-19 ; Psaume 18, 2',
      la: 'Dóminus secus mare Galilǽæ vidit duos fratres, Petrum et Andréam, et vocávit eos : Veníte post me : fáciam vos fíeri piscatóres hóminum. ({T. P.} Allelúia, allelúia.)\nPs. Cæli enárrant glóriam Dei : et ópera mánuum eius annúntiat firmaméntum.\n℣. Glória Patri.',
      fr: 'Le Seigneur, au bord de la mer de Galilée, vit deux frères, Pierre et André, et il les appela : Venez à ma suite, et je ferai de vous des pêcheurs d’hommes. ({T. P.} Alléluia, alléluia.)\nPs. Les cieux racontent la gloire de Dieu, et le firmament annonce l’ouvrage de ses mains.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Mitte, quǽsumus, Dómine, operários in messem tuam ; ut Unigéniti Fílii tui et præcépta iúgiter servéntur et ubíque sacrifícium innovétur :',
      fr: 'Envoyez, nous vous en prions, Seigneur, des ouvriers dans votre moisson ; afin que les préceptes de votre Fils unique soient sans cesse gardés, et que partout son sacrifice soit renouvelé.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '1 Rois 3, 1-10',
      titre_la: 'Léctio libri Regum.',
      titre_fr: 'Lecture du livre des Rois.',
      la: 'In diébus illis : Ministrábat puer Sámuel Dómino coram Heli, et sermo Dómini erat pretiósus in diébus illis : non erat vísio manifésta. Factum est ergo in die quadam, Heli iacébat in loco suo, et óculi eius caligáverant, nec póterat vidére : lucérna Dei ántequam exstinguerétur, Sámuel dormiébat in templo Dómini, ubi erat arca Dei. Et vocávit Dóminus Sámuel. Qui respóndens, ait : Ecce ego. Et cucúrrit ad Heli, et dixit : Ecce ego ; vocásti enim me. Qui dixit : Non vocávi ; revértere, et dormi. Et ábiit, et dormívit. Et adiécit Dóminus rursum vocáre Samuélem. Consurgénsque Sámuel, ábiit ad Heli, et dixit : Ecce ego, quia vocásti me. Qui respóndit : Non vocávi te, fili mi ; revértere, et dormi. Porro Sámuel necdum sciébat Dóminum, neque revelátus fúerat ei sermo Dómini. Et adiécit Dóminus, et vocávit adhuc Samuélem tértio. Qui consúrgens, ábiit ad Heli, et ait : Ecce ego, quia vocásti me. Intelléxit ergo Heli quia Dóminus vocáret púerum, et ait ad Samuélem : Vade, et dormi ; et si deínceps vocáverit te, dices : Lóquere, Dómine, quia audit servus tuus. Ábiit ergo Sámuel, et dormívit in loco suo. Et venit Dóminus, et stetit ; et vocávit, sicut vocáverat secúndo : Sámuel, Sámuel ! Et ait Sámuel : Lóquere, Dómine, quia audit servus tuus.',
      fr: 'En ces jours-là, le jeune Samuel servait le Seigneur en présence d’Héli. La parole du Seigneur était alors rare et précieuse, et Dieu ne se découvrait point clairement. Il arriva donc un jour qu’Héli était couché en son lieu ordinaire ; ses yeux s’étaient obscurcis et il ne pouvait voir. La lampe de Dieu n’était pas encore éteinte, et Samuel dormait dans le temple du Seigneur, où était l’arche de Dieu. Et le Seigneur appela Samuel, qui répondit et dit : Me voici. Il courut aussitôt à Héli, et lui dit : Me voici, car vous m’avez appelé. Héli lui dit : Je ne vous ai point appelé ; retournez et dormez. Et il s’en alla, et il dormit. Le Seigneur appela encore Samuel. Et Samuel, s’étant levé, alla auprès d’Héli, et lui dit : Me voici, car vous m’avez appelé. Héli lui répondit : Mon fils, je ne vous ai pas appelé ; retournez, et dormez. Or Samuel ne connaissait pas encore le Seigneur, et la parole du Seigneur ne lui avait pas été révélée. Le Seigneur appela donc encore pour la troisième fois Samuel, lequel, se levant, alla auprès d’Héli, et lui dit : Me voici, car vous m’avez appelé. Héli reconnut alors que le Seigneur appelait l’enfant ; et il dit à Samuel : Allez, et dormez ; et si l’on vous appelle encore une fois, répondez : Parlez, Seigneur, parce que votre serviteur écoute. Samuel s’en retourna donc en son lieu et s’endormit. Le Seigneur vint encore, et se présenta, et il appela comme il avait fait, en le nommant par deux fois : Samuel, Samuel. Samuel lui répondit : Parlez, Seigneur, parce que votre serviteur vous écoute.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 26, 4',
      la: 'Unam pétii a Dómino, hanc requíram, ut inhábitem in domo Dómini ómnibus diébus vitæ meæ.\n℣. Ut vídeam voluptátem Dómini, et vísitem templum eius.',
      fr: 'J’ai demandé une seule chose au Seigneur, et je la rechercherai : habiter dans la maison du Seigneur tous les jours de ma vie.\n℣. Pour contempler les délices du Seigneur, et visiter son temple.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 83, 5',
      la: 'Allelúia, allelúia.\n℣. Beáti qui hábitant in domo tua, Dómine : in sǽcula sæculórum laudábunt te. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Heureux ceux qui habitent dans votre maison, Seigneur ; ils vous loueront dans les siècles des siècles. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 83, 2-4',
      la: 'Quam dilécta tabernácula tua, Dómine virtútum ! Concupíscit et déficit ánima mea in átria Dómini.\n℣. Cor meum et caro mea exsultavérunt in Deum vivum.\n℣. Étenim passer invénit sibi domum, et turtur nidum sibi, ubi ponat pullos suos : altária tua, Dómine virtútum, rex meus et Deus meus.',
      fr: 'Que vos tabernacles sont aimables, Seigneur des armées ! Mon âme désire, et elle défaille, après les parvis du Seigneur.\n℣. Mon cœur et ma chair ont tressailli d’allégresse vers le Dieu vivant.\n℣. Car le passereau trouve pour lui une demeure, et la tourterelle un nid où déposer ses petits : vos autels, Seigneur des armées, mon Roi et mon Dieu.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 83, 5 ; Ecclésiastique 39, 19',
        la: 'Allelúia, allelúia.\n℣. Beáti qui hábitant in domo tua, Dómine : in sǽcula sæculórum laudábunt te. Allelúia.\n℣. Floréte flores quasi lílium, et date odórem et frondéte in grátiam, collaudáte cánticum, et benedícite Dóminum in opéribus suis. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Heureux ceux qui habitent dans votre maison, Seigneur ; ils vous loueront dans les siècles des siècles. Alléluia.\n℣. Fleurissez comme le lis, et répandez votre parfum, et couvrez-vous d’un gracieux feuillage ; chantez ensemble un cantique, et bénissez le Seigneur dans ses œuvres. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Jean 1, 35-51',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Stabat Ioánnes, et ex discípulis eius duo. Et respíciens Iesum ambulántem, dicit : Ecce Agnus Dei. Et audiérunt eum duo discípuli loquéntem, et secúti sunt Iesum. Convérsus autem Iesus, et videns eos sequéntes se, dicit eis : Quid quǽritis ? Qui dixérunt ei : Rabbi (quod dícitur interpretátum Magíster), ubi hábitas ? Dicit eis : Veníte, et vidéte. Venérunt, et vidérunt ubi manéret, et apud eum mansérunt die illo ; hora autem erat quasi décima. Erat autem Andréas frater Simónis Petri unus ex duóbus, qui audíerant a Ioánne, et secúti fúerant eum. Invénit hic primum fratrem suum Simónem, et dicit ei : Invénimus Messíam (quod est interpretátum Christus). Et addúxit eum ad Iesum. Intúitus autem eum Iesus, dixit : Tu es Simon, fílius Iona ; tu vocáberis Cephas, quod interpretátur Petrus. In crástinum vóluit exíre in Galilǽam, et invénit Philíppum. Et dicit ei Iesus : Séquere me. Erat autem Philíppus a Bethsáida, civitáte Andréæ et Petri. Invénit Philíppus Nathánaël, et dicit ei : Quem scripsit Móyses in lege, et prophétæ, invénimus Iesum fílium Ioseph a Názareth. Et dixit ei Nathánaël : A Názareth potest áliquid boni esse ? Dicit ei Philíppus : Veni, et vide. Vidit Iesus Nathánaël veniéntem ad se, et dicit de eo : Ecce vere Israëlíta, in quo dolus non est. Dicit ei Nathánaël : Unde me nosti ? Respóndit Iesus, et dixit ei : Priúsquam te Philíppus vocáret, cum esses sub ficu, vidi te. Respóndit ei Nathánaël, et ait : Rabbi, tu es Fílius Dei, tu es Rex Israël. Respóndit Iesus, et dixit ei : Quia dixi tibi : Vidi te sub ficu, credis : maius his vidébis. Et dicit ei : Amen, amen dico vobis, vidébitis cælum apértum, et Ángelos Dei ascendéntes, et descendéntes supra Fílium hóminis.',
      fr: 'En ce temps-là, Jean était encore là, avec deux de ses disciples. Et regardant Jésus qui passait, il dit : Voici l’Agneau de Dieu. Les deux disciples l’entendirent parler ainsi, et ils suivirent Jésus. Jésus, s’étant retourné, et voyant qu’ils le suivaient, leur dit : Que cherchez-vous ? Ils lui dirent : Rabbi (ce qui signifie Maître), où demeurez-vous ? Il leur dit : Venez et voyez. Ils vinrent et virent où il demeurait, et ils restèrent chez lui ce jour-là. Il était environ la dixième heure. Or André, frère de Simon-Pierre, était l’un des deux qui avaient entendu les paroles de Jean, et qui avaient suivi Jésus. Il trouva le premier son frère Simon, et lui dit : Nous avons trouvé le Messie (ce qui signifie le Christ). Et il l’amena à Jésus. Jésus, l’ayant regardé, dit : Tu es Simon, fils de Jona ; tu seras appelé Céphas (ce qui signifie Pierre). Le lendemain, Jésus voulut aller en Galilée, et il rencontra Philippe. Et il lui dit : Suis-moi. Or Philippe était de Bethsaïda, la ville d’André et de Pierre. Philippe rencontra Nathanaël, et lui dit : Celui de qui Moïse a écrit dans la loi, et qu’ont annoncé les prophètes, nous l’avons trouvé ; c’est Jésus de Nazareth, fils de Joseph. Et Nathanaël lui dit : De Nazareth peut-il venir quelque chose de bon ? Philippe lui dit : Viens et vois. Jésus vit Nathanaël qui venait à lui, et il dit de lui : Voici un véritable Israélite, en qui il n’y a pas de fraude. Nathanaël lui dit : D’où me connaissez-vous ? Jésus lui répondit : Avant que Philippe t’appelât, lorsque tu étais sous le figuier, je t’ai vu. Nathanaël lui répondit : Rabbi, vous êtes le Fils de Dieu, vous êtes le roi d’Israël. Jésus lui répondit : Parce que je t’ai dit : Je t’ai vu sous le figuier, tu crois ; tu verras des choses plus grandes que celles-là. Et il lui dit : En vérité, en vérité, je vous le dis, vous verrez le ciel ouvert, et les anges de Dieu monter et descendre sur le Fils de l’homme.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 15, 5',
      la: 'Dóminus pars hereditátis meæ et cálicis mei : tu es qui restítues hereditátem meam mihi. ({T. P.} Allelúia.)',
      fr: 'Le Seigneur est la part de mon héritage et de mon calice ; c’est vous qui me rendrez mon héritage. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Munus quod offérimus, Dómine, vitále pópulo tuo pérfice sacraméntum ; ut in circúitu mensæ tuæ preces et hóstias multiplicáti tibi minístri commíttant.',
      fr: 'Faites, Seigneur, du don que nous offrons un sacrement de vie pour votre peuple ; afin qu’autour de votre table, des ministres devenus plus nombreux vous présentent prières et hosties.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 65, 16',
      la: 'Veníte, audíte, et narrábo, omnes qui timétis Deum, quanta fecit ánimæ meæ. ({T. P.} Allelúia.)',
      fr: 'Venez, écoutez, vous tous qui craignez Dieu, et je raconterai quelles grandes choses il a faites à mon âme. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Cæléstibus repléti mystériis, quǽsumus, omnípotens Deus ; ut minístros tuos et número áugeas et caritáte sanctífices.',
      fr: 'Comblés des mystères célestes, nous vous prions, Dieu tout-puissant, d’accroître le nombre de vos ministres et de les sanctifier par la charité.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-propagation-de-la-foi',
    titre_la: 'Pro fídei propagatióne',
    titre_fr: 'Messe votive pour la propagation de la foi',
    preface: 'commune',
    introit: {
      reference: 'Psaume 66, 2-3 ; Psaume 66, 4',
      la: 'Deus misereátur nostri, et benedícat nobis : illúminet vultum suum super nos, et misereátur nostri : ut cognoscámus in terra viam tuam, in ómnibus géntibus salutáre tuum. ({T. P.} Allelúia, allelúia.)\nPs. Confiteántur tibi pópuli, Deus : confiteántur tibi pópuli omnes.\n℣. Glória Patri.',
      fr: 'Que Dieu ait pitié de nous, et qu’il nous bénisse ; qu’il fasse briller sur nous son visage, et qu’il ait pitié de nous ; afin que nous connaissions votre voie sur la terre, et votre salut parmi toutes les nations. ({T. P.} Alléluia, alléluia.)\nPs. Que les peuples vous glorifient, ô Dieu ; que tous les peuples vous glorifient.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui omnes hómines vis salvos fíeri, et ad agnitiónem veritátis veníre : mitte, quǽsumus, operários in messem tuam, et da eis cum omni fidúcia loqui verbum tuum ; ut sermo tuus currat et clarificétur, et omnes gentes cognóscant te solum Deum verum, et quem misísti Iesum Christum Fílium tuum, Dóminum nostrum :',
      fr: 'Ô Dieu, qui voulez que tous les hommes soient sauvés, et qu’ils viennent à la connaissance de la vérité, envoyez, nous vous en prions, des ouvriers dans votre moisson, et donnez-leur de dire votre parole avec une pleine assurance ; afin que votre parole se répande et soit glorifiée, et que toutes les nations vous connaissent, vous, le seul vrai Dieu, et celui que vous avez envoyé, Jésus-Christ, votre Fils, notre Seigneur.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Ecclésiastique 36, 1-10 et 17-19',
      titre_la: 'Léctio libri Sapiéntiæ.',
      titre_fr: 'Lecture du livre de la Sagesse.',
      la: 'Miserére nostri, Deus ómnium, et réspice nos, et osténde nobis lucem miseratiónum tuárum : et immítte timórem tuum super gentes, quæ non exquisiérunt te, ut cognóscant quia non est Deus nisi tu, et enárrent magnália tua. Alleva manum tuam super gentes aliénas, ut vídeant poténtiam tuam. Sicut enim in conspéctu eórum sanctificátus es in nobis, sic in conspéctu nostro magnificáberis in eis, ut cognóscant te, sicut et nos cognóvimus, quóniam non est Deus præter te, Dómine. Ínnova signa, et immúta mirabília. Glorífica manum, et brácchium dextrum. Éxcita furórem, et effúnde iram. Tolle adversárium, et afflíge inimícum. Festína tempus, et meménto finis, ut enárrent mirabília tua. Da testimónium his, qui ab inítio creatúræ tuæ sunt, et súscita prædicatiónes, quas locúti sunt in nómine tuo prophétæ prióres. Da mercédem sustinéntibus te, ut prophétæ tui fidéles inveniántur : et exáudi oratiónes servórum tuórum, secúndum benedictiónem Aaron de pópulo tuo, et dírige nos in viam iustítiæ, et sciant omnes, qui hábitant terram, quia tu es Deus conspéctor sæculórum.',
      fr: 'Ayez pitié de nous, ô Dieu de toutes choses ; regardez-nous favorablement, et montrez-nous la lumière de vos miséricordes ; et répandez votre terreur sur les nations qui ne vous ont pas recherché, afin qu’elles reconnaissent qu’il n’y a pas d’autre Dieu que vous, et qu’elles proclament vos grandeurs. Levez votre main sur les peuples étrangers, afin qu’ils voient votre puissance. De même qu’à leurs yeux vous avez manifesté votre sainteté parmi nous, de même, à nos yeux, manifestez votre grandeur parmi eux, afin qu’ils vous connaissent, comme nous connaissons nous-mêmes qu’il n’y a pas d’autre Dieu que vous, Seigneur. Renouvelez vos prodiges, et faites des miracles nouveaux. Glorifiez votre main et votre bras droit. Excitez votre fureur, et répandez votre colère. Détruisez l’adversaire, et châtiez l’ennemi. Pressez le temps, et hâtez la fin, afin qu’ils proclament vos grandeurs. Rendez témoignage à ceux qui sont vos créatures depuis le commencement, et vérifiez les prédictions que les anciens prophètes ont prononcées en votre nom. Récompensez ceux qui vous attendent, afin que vos prophètes soient trouvés fidèles, et exaucez les prières de vos serviteurs, selon la bénédiction d’Aaron à votre peuple, et conduisez-nous dans la voie de la justice, afin que tous ceux qui habitent la terre sachent que vous êtes le Dieu qui contemple les siècles.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Autre épître, au choix :',
          reference: '1 Timothée 2, 1-7',
          titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Timótheum.',
          titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul à Timothée.',
          la: 'Óbsecro primum ómnium fíeri obsecratiónes, oratiónes, postulatiónes, gratiárum actiónes, pro ómnibus homínibus : pro régibus et ómnibus qui in sublimitáte sunt, ut quiétam et tranquíllam vitam agámus, in omni pietáte, et castitáte ; hoc enim bonum est, et accéptum coram Salvatóre nostro Deo, qui omnes hómines vult salvos fíeri, et ad agnitiónem veritátis veníre. Unus enim Deus, unus et mediátor Dei et hóminum, homo Christus Iesus : qui dedit redemptiónem semetípsum pro ómnibus, testimónium tempóribus suis : in quo pósitus sum ego prædicátor et apóstolus (veritátem dico, non méntior), doctor géntium in fide et veritáte.',
          fr: 'Je demande avant toutes choses que l’on fasse des supplications, des prières, des intercessions et des actions de grâces pour tous les hommes, pour les rois, et pour tous ceux qui sont élevés en dignité, afin que nous menions une vie paisible et tranquille, en toute piété et honnêteté. Car cela est bon et agréable devant Dieu notre Sauveur, qui veut que tous les hommes soient sauvés, et qu’ils parviennent à la connaissance de la vérité. Car il y a un seul Dieu, et un seul médiateur entre Dieu et les hommes, l’homme Jésus-Christ, qui s’est donné lui-même pour la rédemption de tous : c’est là un témoignage rendu en son temps, et pour lequel j’ai été établi prédicateur et apôtre (je dis la vérité, je ne mens pas), docteur des Gentils dans la foi et la vérité.',
          origine_texte: 'source',
          origine_fr: 'fillion',
          revise: true,
          niveau: 'rubrique'
        }
      ]
    },
    graduel: {
      reference: 'Psaume 66, 6-8',
      la: 'Confiteántur tibi pópuli, Deus : confiteántur tibi pópuli omnes : terra dedit fructum suum.\n℣. Benedícat nos Deus, Deus noster, benedícat nos Deus : et métuant eum omnes fines terræ.',
      fr: 'Que les peuples vous glorifient, ô Dieu ; que tous les peuples vous glorifient ; la terre a donné son fruit.\n℣. Que Dieu, notre Dieu, nous bénisse, que Dieu nous bénisse, et que toutes les extrémités de la terre le craignent.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 99, 1',
      la: 'Allelúia, allelúia.\n℣. Iubiláte Deo, omnis terra : servíte Dómino in lætítia : introíte in conspéctu eius, in exsultatióne. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Acclamez Dieu, toute la terre ; servez le Seigneur dans la joie ; entrez en sa présence avec allégresse. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 95, 3-5',
      la: 'Annuntiáte inter gentes glóriam Dómini, in ómnibus pópulis mirabília eius.\n℣. Quóniam magnus Dóminus, et laudábilis nimis : terríbilis est super omnes deos.\n℣. Quóniam omnes dii géntium dæmónia : Dóminus autem cælos fecit.',
      fr: 'Annoncez parmi les nations la gloire du Seigneur, et ses merveilles parmi tous les peuples.\n℣. Car le Seigneur est grand, et très digne de louange ; il est redoutable au-dessus de tous les dieux.\n℣. Car tous les dieux des nations sont des démons ; mais le Seigneur a fait les cieux.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 99, 1-2',
        la: 'Allelúia, allelúia.\n℣. Iubiláte Deo, omnis terra : servíte Dómino in lætítia : introíte in conspéctu eius, in exsultatióne. Allelúia.\n℣. Scitóte quóniam Dóminus ipse est Deus : ipse fecit nos, et non ipsi nos. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Acclamez Dieu, toute la terre ; servez le Seigneur dans la joie ; entrez en sa présence avec allégresse. Alléluia.\n℣. Sachez que le Seigneur lui-même est Dieu ; c’est lui qui nous a faits, et non pas nous. Alléluia.',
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
      reference: 'Psaume 95, 7-9',
      la: 'Afférte Dómino, pátriæ géntium, afférte Dómino glóriam et honórem, afférte Dómino glóriam nómini eius : tóllite hóstias, et introíte in átria eius : adoráte Dóminum in átrio sancto eius. ({T. P.} Allelúia.)',
      fr: 'Offrez au Seigneur, familles des nations, offrez au Seigneur la gloire et l’honneur, offrez au Seigneur la gloire due à son nom ; prenez des hosties, et entrez dans ses parvis ; adorez le Seigneur dans son saint parvis. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Protéctor noster áspice, Deus, et réspice in fáciem Christi tui, qui dedit redemptiónem semetípsum pro ómnibus : et fac ; ut ab ortu solis usque ad occásum magnificétur nomen tuum in géntibus, ac in omni loco sacrificétur et offerátur nómini tuo oblátio munda.',
      fr: 'Ô Dieu, notre protecteur, regardez, et jetez les yeux sur le visage de votre Christ, qui s’est livré lui-même en rédemption pour tous ; et faites que, du lever du soleil à son couchant, votre nom soit glorifié parmi les nations, et qu’en tout lieu soit sacrifiée et offerte à votre nom une oblation pure.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 116, 1-2',
      la: 'Laudáte Dóminum, omnes gentes : laudáte eum, omnes pópuli : quóniam confirmáta est super nos misericórdia eius, et véritas Dómini manet in ætérnum. ({T. P.} Allelúia.)',
      fr: 'Louez le Seigneur, toutes les nations ; louez-le, tous les peuples ; car sa miséricorde s’est affermie sur nous, et la vérité du Seigneur demeure éternellement. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Redemptiónis nostræ múnere vegetáti : quǽsumus, Dómine ; ut, hoc perpétuæ salútis auxílio, fides semper vera profíciat.',
      fr: 'Fortifiés par le don de notre rédemption, nous vous en prions, Seigneur : que, par ce secours du salut éternel, la vraie foi progresse toujours.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-unite-de-l-eglise',
    titre_la: 'Pro Ecclésiæ unitáte',
    titre_fr: 'Messe votive pour l’unité de l’Église',
    preface: 'commune',
    introit: {
      reference: 'Psaume 105, 47 ; Psaume 105, 1',
      la: 'Salvos nos fac, Dómine Deus noster, et cóngrega nos de natiónibus : ut confiteámur nómini sancto tuo, et gloriémur in laude tua. ({T. P.} Allelúia, allelúia.)\nPs. Confitémini Dómino, quóniam bonus : quóniam in sǽculum misericórdia eius.\n℣. Glória Patri.',
      fr: 'Sauvez-nous, Seigneur notre Dieu, et rassemblez-nous du milieu des nations, afin que nous rendions gloire à votre saint nom, et que nous nous glorifiions dans votre louange. ({T. P.} Alléluia, alléluia.)\nPs. Rendez gloire au Seigneur, car il est bon, car sa miséricorde est éternelle.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui erráta córrigis, et dispérsa cóngregas, et congregáta consérvas : quǽsumus, super pópulum christiánum tuæ uniónis grátiam cleménter infúnde ; ut, divisióne reiécta, vero pastóri Ecclésiæ tuæ se úniens, tibi digne váleat famulári.',
      fr: 'Ô Dieu, qui redressez ce qui est égaré, qui rassemblez ce qui est dispersé, et qui conservez ce qui est rassemblé, répandez avec clémence, nous vous en prions, sur le peuple chrétien la grâce de votre union ; afin que, rejetant la division et s’unissant au vrai pasteur de votre Église, il puisse vous servir dignement.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Éphésiens 4, 1-7 et 13-21',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Ephésios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Éphésiens.',
      la: 'Fratres : Óbsecro vos, ut digne ambulétis vocatióne qua vocáti estis, cum omni humilitáte, et mansuetúdine, cum patiéntia, supportántes ínvicem in caritáte, sollíciti serváre unitátem spíritus in vínculo pacis. Unum corpus, et unus spíritus, sicut vocáti estis in una spe vocatiónis vestræ. Unus Dóminus, una fides, unum baptísma. Unus Deus, et Pater ómnium, qui est super omnes, et per ómnia, et in ómnibus nobis. Unicuíque autem nostrum data est grátia secúndum mensúram donatiónis Christi : donec occurrámus omnes in unitátem fídei, et agnitiónis Fílii Dei, in virum perféctum, in mensúram ætátis plenitúdinis Christi : ut iam non simus párvuli fluctuántes, et circumferámur omni vento doctrínæ in nequítia hóminum, in astútia ad circumventiónem erróris. Veritátem autem faciéntes in caritáte, crescámus in illo per ómnia, qui est caput Christus : ex quo totum corpus compáctum et connéxum per omnem iunctúram subministratiónis, secúndum operatiónem in mensúram uniuscuiúsque membri, augméntum córporis facit in ædificatiónem sui in caritáte. Hoc ígitur dico, et testíficor in Dómino, ut iam non ambulétis, sicut et gentes ámbulant in vanitáte sensus sui, ténebris obscurátum habéntes intelléctum, alienáti a vita Dei per ignorántiam quæ est in illis, propter cæcitátem cordis ipsórum, qui desperántes, semetípsos tradidérunt impudicítiæ, in operatiónem immundítiæ omnis, in avarítiam. Vos autem non ita didicístis Christum : si tamen illum audístis, et in ipso edócti estis, sicut est véritas in Christo Iesu Dómino nostro.',
      fr: 'Mes frères, je vous conjure de marcher d’une manière digne de la vocation à laquelle vous avez été appelés : en toute humilité et douceur, avec patience, vous supportant les uns les autres avec charité, vous efforçant de conserver l’unité de l’esprit dans le lien de la paix. Il y a un seul corps et un seul esprit, comme vous avez été appelés à une seule espérance par votre vocation. Il y a un seul Seigneur, une seule foi, un seul baptême. Il y a un seul Dieu et Père de tous, qui est au-dessus de tous, qui agit par tous, et qui réside en nous tous. Mais à chacun de nous la grâce a été donnée selon la mesure du don du Christ, jusqu’à ce que nous parvenions tous à l’unité de la foi et de la connaissance du Fils de Dieu, à l’état d’homme parfait, à la mesure de l’âge de la plénitude du Christ ; afin que nous ne soyons plus des enfants ballottés et que nous ne soyons plus emportés à tout vent de doctrine, par la malice des hommes, par les artifices séduisants de l’erreur, mais que, pratiquant la vérité dans la charité, nous croissions à tout égard en celui qui est le chef, le Christ. C’est de lui que le corps entier, bien harmonisé et bien assemblé, par toutes les jointures qui s’assistent mutuellement, suivant une opération bien mesurée pour chaque membre, tire son accroissement et s’édifie lui-même dans la charité. Voici donc ce que je dis et ce que je vous atteste dans le Seigneur : c’est que vous ne marchiez plus comme les païens, qui marchent selon la vanité de leurs pensées, qui ont l’intelligence obscurcie, qui sont étrangers à la vie de Dieu, à cause de l’ignorance où ils sont, et de l’aveuglement de leur cœur. Ayant perdu tout sentiment, ils se sont livrés à l’impudicité, à la pratique de toute espèce d’impureté et à l’avarice. Mais vous, ce n’est pas ainsi que vous avez appris le Christ, si du moins vous l’avez entendu, si vous avez été instruits à son égard, conformément à ce qui est la vérité dans le Christ Jésus, notre Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 121, 6-7',
      la: 'Rogáte quæ ad pacem sunt Ierúsalem : et abundántia diligéntibus te.\n℣. Fiat pax in virtúte tua : et abundántia in túrribus tuis.',
      fr: 'Demandez ce qui est pour la paix de Jérusalem ; et que l’abondance soit à ceux qui vous aiment.\n℣. Que la paix soit dans votre force, et l’abondance dans vos tours.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 147, 12',
      la: 'Allelúia, allelúia.\n℣. Lauda, Ierúsalem, Dóminum : lauda Deum tuum, Sion. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Jérusalem, louez le Seigneur ; louez votre Dieu, Sion. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 75, 2-4',
      la: 'Notus in Iudǽa Deus, in Israël magnum nomen eius.\n℣. Et factus est in pace locus eius, et habitátio eius in Sion.\n℣. Ibi confrégit poténtias árcuum, scutum, gládium, et bellum.',
      fr: 'Dieu est connu en Judée ; en Israël, son nom est grand.\n℣. Et il a établi son séjour dans la paix, et sa demeure dans Sion.\n℣. C’est là qu’il a brisé la puissance des arcs, le bouclier, le glaive et la guerre.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 147, 12 et 14',
        la: 'Allelúia, allelúia.\n℣. Lauda, Ierúsalem, Dóminum : lauda Deum tuum, Sion. Allelúia.\n℣. Qui pósuit fines tuos pacem, et ádipe fruménti sátiat te. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Jérusalem, louez le Seigneur ; louez votre Dieu, Sion. Alléluia.\n℣. Lui qui a établi la paix sur vos frontières, et qui vous rassasie de la fleur du froment. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Jean 17, 1 et 11-23',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Sublevátis Iesus óculis in cælum, dixit : Pater sancte, serva eos in nómine tuo, quos dedísti mihi : ut sint unum, sicut et nos. Cum essem cum eis, ego servábam eos in nómine tuo. Quos dedísti mihi, custodívi : et nemo ex eis périit, nisi fílius perditiónis, ut Scriptúra impleátur. Nunc autem ad te vénio : et hæc loquor in mundo, ut hábeant gáudium meum implétum in semetípsis. Ego dedi eis sermónem tuum, et mundus eos ódio hábuit, quia non sunt de mundo, sicut et ego non sum de mundo. Non rogo, ut tollas eos de mundo, sed ut serves eos a malo. De mundo non sunt, sicut et ego non sum de mundo. Sanctífica eos in veritáte. Sermo tuus véritas est. Sicut tu me misísti in mundum, et ego misi eos in mundum. Et pro eis ego sanctífico meípsum, ut sint et ipsi sanctificáti in veritáte. Non pro eis autem rogo tantum, sed et pro eis, qui creditúri sunt per verbum eórum in me : ut omnes unum sint, sicut tu, Pater, in me, et ego in te, ut et ipsi in nobis unum sint : ut credat mundus, quia tu me misísti. Et ego claritátem, quam dedísti mihi, dedi eis, ut sint unum, sicut et nos unum sumus. Ego in eis, et tu in me, ut sint consummáti in unum.',
      fr: 'En ce temps-là, Jésus, levant les yeux au ciel, dit : Père saint, gardez en votre nom ceux que vous m’avez donnés, afin qu’ils soient un comme nous. Lorsque j’étais avec eux, je les gardais en votre nom. Ceux que vous m’avez donnés, je les ai gardés, et aucun d’eux ne s’est perdu, si ce n’est le fils de perdition, afin que l’Écriture fût accomplie. Mais maintenant je viens à vous, et je dis ces choses dans le monde, afin qu’ils aient ma joie complète en eux-mêmes. Je leur ai donné votre parole, et le monde les a haïs, parce qu’ils ne sont pas du monde, comme moi non plus, je ne suis pas du monde. Je ne vous prie pas de les ôter du monde, mais de les préserver du mal. Ils ne sont pas du monde, comme moi non plus, je ne suis pas du monde. Sanctifiez-les dans la vérité. Votre parole est vérité. Comme vous m’avez envoyé dans le monde, moi aussi je les ai envoyés dans le monde. Et je me sanctifie moi-même pour eux, afin qu’ils soient, eux aussi, sanctifiés dans la vérité. Ce n’est pas seulement pour eux que je prie, mais aussi pour ceux qui doivent croire en moi par leur parole, afin que tous soient un, comme vous, Père, êtes en moi, et moi en vous, afin qu’ils soient, eux aussi, un en nous, pour que le monde croie que vous m’avez envoyé. Et la gloire que vous m’avez donnée, je la leur ai donnée, afin qu’ils soient un, comme nous sommes un, nous aussi. Moi en eux, et vous en moi, afin qu’ils soient consommés dans l’unité.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Romains 15, 5-6',
      la: 'Det vobis Deus idípsum sápere in altérutrum : ut unánimes uno ore honorificétis Deum nostrum. ({T. P.} Allelúia.)',
      fr: 'Que Dieu vous donne d’avoir les uns envers les autres les mêmes sentiments ; afin que, d’un même cœur et d’une seule bouche, vous glorifiiez notre Dieu. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Múnera hæc pro unióne pópuli christiáni tibi, Dómine, obláta sanctífica : per quæ unitátis et pacis in Ecclésia tua nobis dona concédas.',
      fr: 'Sanctifiez, Seigneur, ces dons qui vous sont offerts pour l’union du peuple chrétien ; et accordez-nous par eux, dans votre Église, les dons de l’unité et de la paix.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: '1 Corinthiens 10, 17',
      la: 'Unus panis, et unum corpus multi sumus, omnes qui de uno pane, et de uno cálice participámus. ({T. P.} Allelúia.)',
      fr: 'Il y a un seul pain, et, bien que nombreux, nous sommes un seul corps, nous tous qui participons à un seul pain et à un seul calice. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Hæc tua, Dómine, sumpta sacra commúnio : sicut fidélium in te uniónem præsígnat ; sic in tua Ecclésia unitátis, quǽsumus, operétur efféctum.',
      fr: 'Que cette communion sacrée que nous avons reçue de vous, Seigneur, comme elle signifie d’avance l’union des fidèles en vous, ainsi opère dans votre Église, nous vous en prions, l’effet de l’unité.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-paix',
    titre_la: 'Pro pace',
    titre_fr: 'Messe votive pour la paix',
    preface: 'commune',
    introit: {
      reference: 'Ecclésiastique 36, 18 ; Psaume 121, 1',
      la: 'Da pacem, Dómine, sustinéntibus te, ut prophétæ tui fidéles inveniántur : exáudi preces servi tui, et plebis tuæ Israël. ({T. P.} Allelúia, allelúia.)\nPs. Lætátus sum in his, quæ dicta sunt mihi : in domum Dómini íbimus.\n℣. Glória Patri.',
      fr: 'Donnez la paix, Seigneur, à ceux qui vous attendent, afin que vos prophètes soient trouvés fidèles ; exaucez les prières de votre serviteur et de votre peuple d’Israël. ({T. P.} Alléluia, alléluia.)\nPs. Je me suis réjoui de ce qui m’a été dit : Nous irons dans la maison du Seigneur.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, a quo sancta desidéria, recta consília et iusta sunt ópera : da servis tuis illam, quam mundus dare non potest, pacem ; ut et corda nostra mandátis tuis dédita, et, hóstium subláta formídine, témpora sint, tua protectióne, tranquílla.',
      fr: 'Ô Dieu, de qui viennent les saints désirs, les droits conseils et les œuvres justes, donnez à vos serviteurs cette paix que le monde ne peut donner ; afin que nos cœurs soient attachés à vos commandements, et que, la crainte des ennemis étant écartée, nos jours soient tranquilles sous votre protection.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '2 Machabées 1, 1-5',
      titre_la: 'Léctio libri Machabæórum.',
      titre_fr: 'Lecture du livre des Machabées.',
      la: 'Frátribus, qui sunt per Ægýptum, Iudǽis, salútem dicunt fratres, qui sunt in Ierosólymis, Iudǽi et qui in regióne Iudǽæ, et pacem bonam. Benefáciat vobis Deus, et memínerit testaménti sui, quod locútus est ad Abraham, et Isaac, et Iacob, servórum suórum fidélium : et det vobis cor ómnibus ut colátis eum, et faciátis eius voluntátem, corde magno, et ánimo volénti. Adapériat cor vestrum in lege sua, et in præcéptis suis, et fáciat pacem. Exáudiat oratiónes vestras, et reconciliétur vobis, nec vos déserat in témpore malo, Dóminus Deus noster.',
      fr: 'Les Juifs qui sont dans Jérusalem et dans le pays de Judée, aux Juifs leurs frères qui sont en Égypte, salut et heureuse paix. Que Dieu vous comble de biens, et qu’il se souvienne de l’alliance qu’il a faite avec Abraham, Isaac et Jacob, ses fidèles serviteurs ; qu’il vous donne à tous du cœur, afin que vous le serviez, et que vous accomplissiez sa volonté de grand cœur et de plein gré ! Qu’il ouvre votre cœur à sa loi et à ses préceptes, et qu’il établisse la paix ; qu’il exauce vos prières, qu’il se réconcilie avec vous, et qu’il ne vous abandonne pas au temps mauvais, le Seigneur notre Dieu !',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 121, 6-7',
      la: 'Rogáte quæ ad pacem sunt Ierúsalem : et abundántia diligéntibus te.\n℣. Fiat pax in virtúte tua, et abundántia in túrribus tuis.',
      fr: 'Demandez ce qui est pour la paix de Jérusalem ; et que l’abondance soit à ceux qui vous aiment.\n℣. Que la paix soit dans votre force, et l’abondance dans vos tours.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 147, 12',
      la: 'Allelúia, allelúia.\n℣. Lauda, Ierúsalem, Dóminum : lauda Deum tuum, Sion. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Jérusalem, louez le Seigneur ; louez votre Dieu, Sion. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 75, 2-4',
      la: 'Notus in Iudǽa Deus, in Israël magnum nomen eius.\n℣. Et factus est in pace locus eius, et habitátio eius in Sion.\n℣. Ibi confrégit poténtias árcuum, scutum, gládium, et bellum.',
      fr: 'Dieu est connu en Judée ; en Israël, son nom est grand.\n℣. Et il a établi son séjour dans la paix, et sa demeure dans Sion.\n℣. C’est là qu’il a brisé la puissance des arcs, le bouclier, le glaive et la guerre.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 147, 12 et 14',
        la: 'Allelúia, allelúia.\n℣. Lauda, Ierúsalem, Dóminum : lauda Deum tuum, Sion. Allelúia.\n℣. Qui pósuit fines tuos pacem, et ádipe fruménti sátiat te. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Jérusalem, louez le Seigneur ; louez votre Dieu, Sion. Alléluia.\n℣. Lui qui a établi la paix sur vos frontières, et qui vous rassasie de la fleur du froment. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Jean 20, 19-23',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Cum sero esset die illo, una sabbatórum, et fores essent clausæ, ubi erant discípuli congregáti propter metum Iudæórum : venit Iesus, et stetit in médio, et dixit eis : Pax vobis. Et cum hoc dixísset, osténdit eis manus, et latus. Gavísi sunt ergo discípuli, viso Dómino. Dixit ergo eis íterum : Pax vobis. Sicut misit me Pater, et ego mitto vos. Hæc cum dixísset, insufflávit, et dixit eis : Accípite Spíritum Sanctum : quorum remiséritis peccáta, remittúntur eis : et quorum retinuéritis, reténta sunt.',
      fr: 'En ce temps-là, le soir de ce jour, qui était le premier de la semaine, comme les portes du lieu où les disciples étaient assemblés étaient fermées, par crainte des Juifs, Jésus vint, et se tint au milieu d’eux, et leur dit : La paix soit avec vous ! Et après avoir dit cela, il leur montra ses mains et son côté. Les disciples se réjouirent donc, en voyant le Seigneur. Et il leur dit de nouveau : La paix soit avec vous ! Comme mon Père m’a envoyé, moi aussi je vous envoie. Ayant dit ces mots, il souffla sur eux, et leur dit : Recevez le Saint-Esprit. Les péchés seront remis à ceux auxquels vous les remettrez, et ils seront retenus à ceux auxquels vous les retiendrez.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 134, 3 et 6',
      la: 'Laudáte Dóminum, quia benígnus est : psállite nómini eius, quóniam suávis est : ómnia quæcúmque vóluit, fecit in cælo et in terra. ({T. P.} Allelúia.)',
      fr: 'Louez le Seigneur, car il est bienveillant ; chantez à son nom, car il est doux ; tout ce qu’il a voulu, il l’a fait, au ciel et sur la terre. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Deus, qui credéntes in te pópulos nullis sinis cóncuti terróribus : dignáre preces et hóstias dicátæ tibi plebis suscípere ; ut pax a tua pietáte concéssa, christianórum fines ab omni hoste fáciat esse secúros.',
      fr: 'Ô Dieu, qui ne permettez pas que les peuples qui croient en vous soient ébranlés par aucune terreur, daignez recevoir les prières et les hosties du peuple qui vous est consacré ; afin que la paix, accordée par votre bonté, mette les frontières des chrétiens en sûreté contre tout ennemi.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Jean 14, 27',
      la: 'Pacem relínquo vobis : pacem meam do vobis, dicit Dóminus. ({T. P.} Allelúia.)',
      fr: 'Je vous laisse la paix, je vous donne ma paix, dit le Seigneur. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Deus, auctor pacis et amátor, quem nosse vívere, cui servíre regnáre est : prótege ab ómnibus impugnatiónibus súpplices tuos ; ut, qui in defensióne tua confídimus, nullíus hostilitátis arma timeámus.',
      fr: 'Ô Dieu, auteur et ami de la paix, vous que connaître, c’est vivre, et que servir, c’est régner, protégez contre toutes les attaques ceux qui vous supplient ; afin que, mettant notre confiance dans votre défense, nous ne craignions les armes d’aucun ennemi.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-remission-des-peches',
    titre_la: 'Pro remissióne peccatórum',
    titre_fr: 'Messe votive pour la rémission des péchés',
    preface: 'commune',
    introit: {
      reference: 'Sagesse 11, 24-25 et 27 ; Psaume 56, 2',
      la: 'Miseréris ómnium, Dómine, et nihil odísti eórum, quæ fecísti : dissímulans peccáta hóminum propter pæniténtiam, et parcens illis : quia tu es Dóminus Deus noster. ({T. P.} Allelúia, allelúia.)\nPs. Miserére mei, Deus, miserére mei : quóniam in te confídit ánima mea.\n℣. Glória Patri.',
      fr: 'Vous avez pitié de tous, Seigneur, et vous ne haïssez rien de ce que vous avez fait ; vous fermez les yeux sur les péchés des hommes à cause de leur pénitence, et vous leur pardonnez ; car vous êtes le Seigneur notre Dieu. ({T. P.} Alléluia, alléluia.)\nPs. Ayez pitié de moi, ô Dieu, ayez pitié de moi ; car mon âme met en vous sa confiance.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Exáudi, quǽsumus, Dómine, súpplicum preces, et confiténtium tibi parce peccátis : ut páriter nobis indulgéntiam tríbuas benígnus, et pacem.',
      fr: 'Exaucez, nous vous en prions, Seigneur, les prières de ceux qui vous supplient, et pardonnez les péchés de ceux qui vous les confessent ; afin que, dans votre bonté, vous nous accordiez à la fois le pardon et la paix.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Romains 7, 22-25',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Romános.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Romains.',
      la: 'Fratres : Condeléctor legi Dei secúndum interiórem hóminem : vídeo autem áliam legem in membris meis, repugnántem legi mentis meæ, et captivántem me in lege peccáti, quæ est in membris meis. Infélix ego homo, quis me liberábit de córpore mortis huius ? Grátia Dei per Iesum Christum Dóminum nostrum.',
      fr: 'Mes frères, je me complais dans la loi de Dieu, selon l’homme intérieur ; mais je vois dans mes membres une autre loi, qui lutte contre la loi de mon esprit, et qui me rend captif sous la loi du péché qui est dans mes membres. Malheureux homme que je suis ! qui me délivrera de ce corps de mort ? La grâce de Dieu, par Jésus-Christ notre Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 78, 9-10',
      la: 'Propítius esto, Dómine, peccátis nostris, ne quando dicant gentes : Ubi est Deus eórum ?\n℣. Ádiuva nos, Deus salutáris noster : et propter honórem nóminis tui, Dómine, líbera nos.',
      fr: 'Soyez propice à nos péchés, Seigneur, de peur que les nations ne disent : Où est leur Dieu ?\n℣. Aidez-nous, ô Dieu, notre Sauveur ; et pour l’honneur de votre nom, Seigneur, délivrez-nous.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 7, 12',
      la: 'Allelúia, allelúia.\n℣. Deus iudex iustus, fortis et pátiens : numquid irascétur per síngulos dies ? Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Dieu est un juge équitable, fort et patient ; s’irrite-t-il chaque jour ? Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 129, 1-4',
      la: 'De profúndis clamávi ad te, Dómine : Dómine, exáudi vocem meam.\n℣. Fiant aures tuæ intendéntes in oratiónem servi tui.\n℣. Si iniquitátes observáveris, Dómine : Dómine, quis sustinébit ?\n℣. Quia apud te propitiátio est : et propter legem tuam sustínui te, Dómine.',
      fr: 'Des profondeurs, j’ai crié vers vous, Seigneur ; Seigneur, exaucez ma voix.\n℣. Que vos oreilles soient attentives à la prière de votre serviteur.\n℣. Si vous considérez les iniquités, Seigneur, Seigneur, qui subsistera ?\n℣. Car auprès de vous est la miséricorde, et à cause de votre loi j’ai mis en vous mon attente, Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 7, 12 ; Psaume 50, 10',
        la: 'Allelúia, allelúia.\n℣. Deus iudex iustus, fortis et pátiens : numquid irascétur per síngulos dies ? Allelúia.\n℣. Audítui meo dabis gáudium, et lætítiam : et exsultábunt ossa humiliáta. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Dieu est un juge équitable, fort et patient ; s’irrite-t-il chaque jour ? Alléluia.\n℣. Vous me ferez entendre la joie et l’allégresse, et mes os humiliés tressailliront. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Luc 11, 9-13',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Pétite, et dábitur vobis : quǽrite, et inveniétis : pulsáte, et aperiétur vobis. Omnis enim qui petit, áccipit : et qui quærit, ínvenit : et pulsánti aperiétur. Quis autem ex vobis patrem petit panem : numquid lápidem dabit illi ? Aut piscem : numquid pro pisce serpéntem dabit illi ? Aut si petíerit ovum : numquid pórriget illi scorpiónem ? Si ergo vos cum sitis mali, nostis bona data dare fíliis vestris : quanto magis Pater vester de cælo dabit spíritum bonum peténtibus se ?',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Demandez, et on vous donnera ; cherchez, et vous trouverez ; frappez à la porte, et on vous ouvrira. Car quiconque demande, reçoit ; et qui cherche, trouve ; et à celui qui frappe à la porte, on ouvrira. Si l’un de vous demande du pain à son père, celui-ci lui donnera-t-il une pierre ? Ou, s’il demande un poisson, lui donnera-t-il un serpent au lieu du poisson ? Ou, s’il demande un œuf, lui donnera-t-il un scorpion ? Si donc vous, qui êtes méchants, vous savez donner de bonnes choses à vos enfants, à combien plus forte raison votre Père qui est dans le ciel donnera-t-il l’Esprit bon à ceux qui le lui demandent !',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 101, 2',
      la: 'Dómine, exáudi oratiónem meam : et clamor meus ad te pervéniat. ({T. P.} Allelúia.)',
      fr: 'Seigneur, exaucez ma prière, et que mon cri parvienne jusqu’à vous. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Hóstias tibi, Dómine, placatiónis et laudis offérimus : ut et delícta nostra miserátus absólvas, et nutántia corda tu dírigas.',
      fr: 'Nous vous offrons, Seigneur, des hosties d’apaisement et de louange ; dans votre miséricorde, absolvez nos fautes, et dirigez vous-même nos cœurs chancelants.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Luc 11, 9-10',
      la: 'Pétite, et accipiétis : quǽrite, et inveniétis : pulsáte, et aperiétur vobis. Omnis enim qui petit, áccipit : et qui quærit, ínvenit : et pulsánti aperiétur. ({T. P.} Allelúia.)',
      fr: 'Demandez, et vous recevrez ; cherchez, et vous trouverez ; frappez, et l’on vous ouvrira. Car quiconque demande, reçoit ; et qui cherche, trouve ; et à celui qui frappe, on ouvrira. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Præsta nobis, ætérne Salvátor : ut percipiéntes hoc múnere véniam peccatórum, deínceps peccáta vitémus.',
      fr: 'Accordez-nous, Sauveur éternel, que, recevant par ce don le pardon de nos péchés, nous évitions désormais le péché.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-voyageurs',
    titre_la: 'Pro peregrinántibus, iter agéntibus et prófugis',
    titre_fr: 'Messe votive pour les pèlerins, les voyageurs et les réfugiés',
    preface: 'commune',
    introit: {
      reference: 'Psaume 25, 11-12 ; Psaume 25, 1',
      la: 'Rédime me, Dómine, et miserére mei : pes enim meus stetit in via recta : in ecclésiis benedícam Dóminum. ({T. P.} Allelúia, allelúia.)\nPs. Iúdica me, Dómine, quóniam ego in innocéntia mea ingréssus sum : et in Dómino sperans non infirmábor.\n℣. Glória Patri.',
      fr: 'Rachetez-moi, Seigneur, et ayez pitié de moi ; car mon pied s’est tenu dans la voie droite ; je bénirai le Seigneur dans les assemblées. ({T. P.} Alléluia, alléluia.)\nPs. Jugez-moi, Seigneur, car j’ai marché dans mon innocence ; et, espérant dans le Seigneur, je ne faiblirai pas.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Adésto, Dómine, supplicatiónibus nostris : et viam famulórum tuórum in salútis tuæ prosperitáte dispóne ; ut inter omnes viæ et vitæ huius varietátes, tuo semper protegántur auxílio.',
      fr: 'Soyez attentif, Seigneur, à nos supplications, et disposez la voie de vos serviteurs dans la prospérité de votre salut ; afin que, parmi toutes les vicissitudes du chemin et de cette vie, ils soient toujours protégés par votre secours.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Genèse 28, 10-15, 18 et 20-22',
      titre_la: 'Léctio libri Génesis.',
      titre_fr: 'Lecture du livre de la Genèse.',
      la: 'In diébus illis : Egréssus Iacob de Bersabée, pergébat Haran. Cumque venísset ad quendam locum, et vellet in eo requiéscere post solis occúbitum, tulit de lapídibus qui iacébant, et suppónens cápiti suo, dormívit in eódem loco. Vidítque in somnis Dóminum dicéntem sibi : Ego sum Dóminus Deus Abraham patris tui, et Deus Isaac : terram, in qua dormis, tibi dabo et sémini tuo. Erítque semen tuum quasi pulvis terræ : dilatáberis ad Occidéntem, et Oriéntem, et Septentriónem, et Merídiem : et benedicéntur in te, et in sémine tuo cunctæ tribus terræ. Et ero custos tuus quocúmque perréxeris, et redúcam te in terram hanc ; nec dimíttam nisi complévero univérsa quæ dixi. Surgens ergo Iacob mane, tulit lápidem, quem supposúerat cápiti suo, et eréxit in títulum, fundens óleum désuper. Vovit étiam votum, dicens : Si fúerit Deus mecum, et custodíerit me in via, per quam ego ámbulo, et déderit mihi panem ad vescéndum, et vestiméntum ad induéndum, reversúsque fúero próspere ad domum patris mei : erit mihi Dóminus in Deum, et lapis iste, quem eréxi in títulum, vocábitur domus Dei : cunctorúmque, quæ déderis mihi, décimas ófferam tibi.',
      fr: 'En ces jours-là, Jacob, étant sorti de Bersabée, allait à Haran ; et étant venu en un certain lieu, comme il voulait s’y reposer après le coucher du soleil, il prit une des pierres qui étaient là, et la mit sous sa tête ; et il s’endormit au même lieu. Et il vit en songe le Seigneur, qui lui disait : Je suis le Seigneur, le Dieu d’Abraham votre père, et le Dieu d’Isaac. Je vous donnerai et à votre race la terre où vous dormez. Votre postérité sera comme la poussière de la terre : vous vous étendrez à l’orient et à l’occident, au septentrion et au midi ; et toutes les nations de la terre seront bénies en vous, et dans celui qui sortira de vous. Je serai votre protecteur partout où vous irez, je vous ramènerai dans ce pays, et ne vous quitterai point que je n’aie accompli tout ce que j’ai dit. Jacob, se levant donc le matin, prit la pierre qu’il avait mise sous sa tête, et l’érigea comme un monument, répandant de l’huile dessus. Et il fit en même temps ce vœu, en disant : Si Dieu demeure avec moi, s’il me protège dans le chemin par lequel je marche, et me donne du pain pour me nourrir, et des vêtements pour me vêtir ; et si je retourne heureusement en la maison de mon père, le Seigneur sera mon Dieu ; et cette pierre que j’ai dressée comme un monument s’appellera la maison de Dieu ; et je vous offrirai, Seigneur, la dîme de tout ce que vous m’aurez donné.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 22, 4',
      la: 'Si ámbulem in médio umbræ mortis, non timébo mala, quóniam tu mecum es, Dómine.\n℣. Virga tua, et báculus tuus ipsa me consoláta sunt.',
      fr: 'Quand je marcherais au milieu de l’ombre de la mort, je ne craindrai aucun mal, car vous êtes avec moi, Seigneur.\n℣. Votre verge et votre bâton m’ont eux-mêmes consolé.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 118, 133',
      la: 'Allelúia, allelúia.\n℣. Gressus meos dírige secúndum elóquium tuum : ut non dominétur mei omnis iniustítia. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Dirigez mes pas selon votre parole, et qu’aucune injustice ne domine sur moi. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 90, 11-13',
      la: 'Ángelis suis Deus mandávit de te, ut custódiant te in ómnibus viis tuis.\n℣. In mánibus portábunt te, ne umquam offéndas ad lápidem pedem tuum.\n℣. Super áspidem et basilíscum ambulábis, et conculcábis leónem et dracónem.',
      fr: 'Dieu a donné pour vous des ordres à ses Anges, afin qu’ils vous gardent dans toutes vos voies.\n℣. Ils vous porteront dans leurs mains, de peur que votre pied ne heurte contre la pierre.\n℣. Vous marcherez sur l’aspic et le basilic, et vous foulerez aux pieds le lion et le dragon.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 118, 133 ; Psaume 121, 1',
        la: 'Allelúia, allelúia.\n℣. Gressus meos dírige secúndum elóquium tuum : ut non dominétur mei omnis iniustítia. Allelúia.\n℣. Lætátus sum in his, quæ dicta sunt mihi : in domum Dómini íbimus. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Dirigez mes pas selon votre parole, et qu’aucune injustice ne domine sur moi. Alléluia.\n℣. Je me suis réjoui de ce qui m’a été dit : Nous irons dans la maison du Seigneur. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 10, 7-14',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Eúntes, prædicáte, dicéntes : Quia appropinquávit regnum cælórum. Infírmos curáte, mórtuos suscitáte, leprósos mundáte, dǽmones eícite : gratis accepístis, gratis date. Nolíte possidére aurum, neque argéntum, neque pecúniam in zonis vestris : non peram in via, neque duas túnicas, neque calceaménta, neque virgam : dignus enim est operárius cibo suo. In quamcúmque autem civitátem, aut castéllum intravéritis, interrogáte quis in ea dignus sit : et ibi manéte donec exeátis. Intrántes autem in domum, salutáte eam, dicéntes : Pax huic dómui. Et si quidem fúerit domus illa digna, véniet pax vestra super eam : si autem non fúerit digna, pax vestra revertétur ad vos. Et quicúmque non recéperit vos, neque audíerit sermónes vestros : exeúntes foras de domo, vel civitáte, excútite púlverem de pédibus vestris.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : En allant, prêchez, et dites : Le royaume des cieux est proche. Guérissez les malades, ressuscitez les morts, purifiez les lépreux, chassez les démons ; vous avez reçu gratuitement, donnez gratuitement. Ne possédez ni or, ni argent, ni monnaie dans vos ceintures ; ni sac pour le chemin, ni deux tuniques, ni souliers, ni bâton : car l’ouvrier est digne de sa nourriture. En quelque ville ou en quelque village que vous entriez, demandez qui y est digne, et demeurez chez lui jusqu’à ce que vous partiez. En entrant dans la maison, saluez-la, en disant : Paix à cette maison. Et si cette maison en est digne, votre paix viendra sur elle ; et si elle n’en est pas digne, votre paix reviendra à vous. Et si quelqu’un ne vous reçoit pas et n’écoute pas vos paroles, en sortant de cette maison ou de cette ville, secouez la poussière de vos pieds.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 16, 5 et 6-7',
      la: 'Pérfice gressus meos in sémitis tuis, ut non moveántur vestígia mea : inclína aurem tuam mihi, et exáudi verba mea : mirífica misericórdias tuas, qui salvos facis sperántes in te, Dómine. ({T. P.} Allelúia.)',
      fr: 'Affermissez mes pas dans vos sentiers, afin que mes pieds ne chancellent pas ; inclinez vers moi votre oreille, et exaucez mes paroles ; faites éclater vos miséricordes, vous qui sauvez ceux qui espèrent en vous, Seigneur. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Propitiáre, Dómine, supplicatiónibus nostris, et has oblatiónes, quas tibi offérimus pro fámulis tuis, benígnus assúme : ut viam illórum et præcedénte grátia tua dírigas, et subsequénte comitári dignéris ; ut de actu atque incolumitáte eórum, secúndum misericórdiæ tuæ præsídia gaudeámus.',
      fr: 'Soyez propice, Seigneur, à nos supplications, et recevez avec bienveillance ces oblations que nous vous offrons pour vos serviteurs ; afin que vous dirigiez leur voie par votre grâce qui les précède, et que vous daigniez les accompagner par votre grâce qui les suit ; et que nous nous réjouissions de leurs actions et de leur sauvegarde, grâce au secours de votre miséricorde.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 118, 4-5',
      la: 'Tu mandásti mandáta tua custodíri nimis : útinam dirigántur viæ meæ, ad custodiéndas iustificatiónes tuas. ({T. P.} Allelúia.)',
      fr: 'Vous avez ordonné que vos commandements soient très fidèlement gardés ; puissent mes voies être dirigées vers la garde de vos préceptes. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Tua, Dómine, sacraménta quæ súmpsimus, fámulos tuos in te sperántes custódiant : et contra omnes advérsos tueántur incúrsus.',
      fr: 'Que vos sacrements que nous avons reçus, Seigneur, gardent vos serviteurs qui espèrent en vous, et qu’ils les protègent contre toutes les attaques ennemies.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'votive-malades',
    titre_la: 'Pro infírmis',
    titre_fr: 'Messe votive pour les malades',
    preface: 'commune',
    introit: {
      reference: 'Psaume 54, 2-3 ; Psaume 54, 3-4',
      la: 'Exáudi, Deus, oratiónem meam, et ne despéxeris deprecatiónem meam : inténde in me, et exáudi me. ({T. P.} Allelúia, allelúia.)\nPs. Contristátus sum in exercitatióne mea : et conturbátus sum a voce inimíci, et a tribulatióne peccatóris.\n℣. Glória Patri.',
      fr: 'Exaucez, ô Dieu, ma prière, et ne méprisez pas ma supplication ; soyez attentif à moi, et exaucez-moi. ({T. P.} Alléluia, alléluia.)\nPs. J’ai été accablé de tristesse dans mon épreuve, et j’ai été troublé par la voix de l’ennemi et par l’oppression du pécheur.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      rubrique: 'Pour plusieurs malades :',
      la: 'Omnípotens sempitérne Deus, salus ætérna credéntium : exáudi nos pro fámulis tuis infírmis, pro quibus misericórdiæ tuæ implorámus auxílium ; ut, réddita sibi sanitáte, gratiárum tibi in Ecclésia tua réferant actiónes.',
      fr: 'Dieu tout-puissant et éternel, salut éternel de ceux qui croient, exaucez-nous pour vos serviteurs malades, pour lesquels nous implorons le secours de votre miséricorde ; afin que, la santé leur étant rendue, ils vous rendent des actions de grâces dans votre Église.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour un malade ou une malade :',
          la: 'Omnípotens sempitérne Deus, salus ætérna credéntium : exáudi nos pro fámulo tuo infírmo (fámula tua infírma) pro quo (qua) misericórdiæ tuæ implorámus auxílium ; ut, réddita sibi sanitáte, gratiárum tibi in Ecclésia tua réferat actiónes.',
          fr: 'Dieu tout-puissant et éternel, salut éternel de ceux qui croient, exaucez-nous pour votre serviteur malade (votre servante malade), pour lequel (laquelle) nous implorons le secours de votre miséricorde ; afin que, la santé lui étant rendue, il (elle) vous rende des actions de grâces dans votre Église.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: 'Pour un malade ou une malade proche de la mort :',
          la: 'Omnípotens et miséricors Deus, qui humáno géneri et salútis remédia, et vitæ ætérnæ múnera contulísti : réspice propítius fámulum tuum (fámulam tuam) infirmitáte córporis laborántem, et ánimam réfove, quam creásti ; ut in hora éxitus illíus, absque peccáti mácula tibi Creatóri suo per manus sanctórum Angelórum repræsentári mereátur.',
          fr: 'Dieu tout-puissant et miséricordieux, qui avez donné au genre humain les remèdes du salut et les dons de la vie éternelle, regardez avec bonté votre serviteur (votre servante) que travaille l’infirmité du corps, et ranimez l’âme que vous avez créée ; afin qu’à l’heure de son départ, elle mérite d’être présentée sans tache de péché, par les mains des saints Anges, à vous, son Créateur.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: 'Pour plusieurs malades proches de la mort :',
          la: 'Omnípotens et miséricors Deus, qui humáno géneri et salútis remédia, et vitæ ætérnæ múnera contulísti : réspice propítius fámulos tuos (fámulas tuas) infirmitáte córporis laborántes, et ánimas réfove, quas creásti ; ut in hora éxitus illórum, absque peccáti mácula tibi Creatóri suo per manus sanctórum Angelórum repræsentári mereántur.',
          fr: 'Dieu tout-puissant et miséricordieux, qui avez donné au genre humain les remèdes du salut et les dons de la vie éternelle, regardez avec bonté vos serviteurs (vos servantes) que travaille l’infirmité du corps, et ranimez les âmes que vous avez créées ; afin qu’à l’heure de leur départ, elles méritent d’être présentées sans tache de péché, par les mains des saints Anges, à vous, leur Créateur.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    epitre: {
      reference: 'Jacques 5, 13-16',
      titre_la: 'Léctio Epístolæ beáti Iacóbi Apóstoli.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Jacques.',
      la: 'Caríssimi : Tristátur áliquis vestrum ? oret. Æquo ánimo est ? psallat. Infirmátur quis in vobis ? indúcat presbýteros Ecclésiæ, et orent super eum, ungéntes eum óleo in nómine Dómini : et orátio fídei salvábit infírmum, et alleviábit eum Dóminus : et si in peccátis sit, remitténtur ei. Confitémini ergo altérutrum peccáta vestra, et oráte pro ínvicem, ut salvémini.',
      fr: 'Mes bien-aimés, quelqu’un parmi vous est-il dans la tristesse ? Qu’il prie. Est-il dans la joie ? Qu’il chante des cantiques. Quelqu’un parmi vous est-il malade ? Qu’il appelle les prêtres de l’église, et qu’ils prient sur lui, l’oignant d’huile au nom du Seigneur. Et la prière de la foi sauvera le malade, et le Seigneur le soulagera ; et s’il a commis des péchés, ils lui seront remis. Confessez-vous donc réciproquement vos péchés, et priez les uns pour les autres, afin que vous soyez guéris.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 6, 3-4',
      la: 'Miserére mihi, Dómine, quóniam infírmus sum : sana me, Dómine.\n℣. Conturbáta sunt ómnia ossa mea : et ánima mea turbáta est valde.',
      fr: 'Ayez pitié de moi, Seigneur, car je suis sans force ; guérissez-moi, Seigneur.\n℣. Tous mes os sont ébranlés, et mon âme est toute troublée.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 101, 2',
      la: 'Allelúia, allelúia.\n℣. Dómine, exáudi oratiónem meam : et clamor meus ad te pervéniat. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Seigneur, exaucez ma prière, et que mon cri parvienne jusqu’à vous. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 30, 10-11',
      la: 'Miserére mei, Dómine, quóniam tríbulor : conturbátus est in ira óculus meus, ánima mea, et venter meus.\n℣. Quóniam defécit in dolóre vita mea, et anni mei in gemítibus.\n℣. Infirmáta est in paupertáte virtus mea : et ossa mea conturbáta sunt.',
      fr: 'Ayez pitié de moi, Seigneur, car je suis dans la tribulation ; mon œil est troublé par la colère, ainsi que mon âme et mes entrailles.\n℣. Car ma vie s’est consumée dans la douleur, et mes années dans les gémissements.\n℣. Ma force s’est affaiblie dans la pauvreté, et mes os sont ébranlés.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 101, 2 ; Psaume 27, 7',
        la: 'Allelúia, allelúia.\n℣. Dómine, exáudi oratiónem meam : et clamor meus ad te pervéniat. Allelúia.\n℣. In Deo sperávit cor meum, et adiútus sum : et reflóruit caro mea, et ex voluntáte mea confitébor ei. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Seigneur, exaucez ma prière, et que mon cri parvienne jusqu’à vous. Alléluia.\n℣. Mon cœur a espéré en Dieu, et j’ai été secouru ; et ma chair a refleuri, et de tout mon cœur je lui rendrai gloire. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 8, 5-13',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Cum introísset Iesus Caphárnaum, accéssit ad eum centúrio, rogans eum, et dicens : Dómine, puer meus iacet in domo paralýticus, et male torquétur. Et ait illi Iesus : Ego véniam, et curábo eum. Et respóndens centúrio, ait : Dómine, non sum dignus, ut intres sub tectum meum : sed tantum dic verbo, et sanábitur puer meus. Nam et ego homo sum sub potestáte constitútus, habens sub me mílites, et dico huic : Vade, et vadit ; et álii : Veni, et venit ; et servo meo : Fac hoc, et facit. Áudiens autem Iesus, mirátus est, et sequéntibus se dixit : Amen dico vobis, non invéni tantam fidem in Israël. Dico autem vobis, quod multi ab Oriénte et Occidénte vénient, et recúmbent cum Abraham, et Isaac, et Iacob in regno cælórum : fílii autem regni eiciéntur in ténebras exterióres : ibi erit fletus, et stridor déntium. Et dixit Iesus centurióni : Vade, et sicut credidísti, fiat tibi. Et sanátus est puer in illa hora.',
      fr: 'En ce temps-là, lorsque Jésus fut entré dans Capharnaüm, un centurion s’approcha de lui, le priant, et disant : Seigneur, mon serviteur est couché dans ma maison, atteint de paralysie, et il souffre extrêmement. Jésus lui dit : J’irai et je le guérirai. Mais le centurion répondit : Seigneur, je ne suis pas digne que vous entriez sous mon toit ; mais dites seulement une parole, et mon serviteur sera guéri. Car moi, qui suis un homme soumis à la puissance d’un autre, ayant sous moi des soldats, je dis à l’un : Va, et il va ; et à l’autre : Viens, et il vient ; et à mon serviteur : Fais cela, et il le fait. En l’entendant, Jésus fut dans l’admiration, et dit à ceux qui le suivaient : En vérité, je vous le dis, je n’ai pas trouvé une si grande foi dans Israël. Aussi je vous dis que beaucoup viendront de l’orient et de l’occident, et auront place au festin avec Abraham, Isaac et Jacob, dans le royaume des cieux ; mais les enfants du royaume seront jetés dans les ténèbres extérieures. Là il y aura des pleurs et des grincements de dents. Alors Jésus dit au centurion : Va, et qu’il te soit fait selon que tu as cru. Et le serviteur fut guéri à l’heure même.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 54, 2-3',
      la: 'Exáudi, Deus, oratiónem meam, et ne despéxeris deprecatiónem meam : inténde in me, et exáudi me. ({T. P.} Allelúia.)',
      fr: 'Exaucez, ô Dieu, ma prière, et ne méprisez pas ma supplication ; soyez attentif à moi, et exaucez-moi. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      rubrique: 'Pour plusieurs malades :',
      la: 'Deus, cuius nútibus vitæ nostræ moménta decúrrunt : súscipe preces et hóstias famulórum tuórum, pro quibus ægrotántibus misericórdiam tuam implorámus ; ut, de quorum perículo metúimus, de eórum salúte lætémur.',
      fr: 'Ô Dieu, dont la volonté règle le cours des instants de notre vie, recevez les prières et les hosties de vos serviteurs, pour lesquels nous implorons votre miséricorde dans leur maladie ; afin que nous nous réjouissions du salut de ceux dont le péril nous inquiète.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour un malade ou une malade :',
          la: 'Deus, cuius nútibus vitæ nostræ moménta decúrrunt : súscipe preces et hóstias fámuli tui (fámulæ tuæ) pro quo (qua) ægrotánte misericórdiam tuam implorámus ; ut, de cuius perículo metúimus, de eius salúte lætémur.',
          fr: 'Ô Dieu, dont la volonté règle le cours des instants de notre vie, recevez les prières et les hosties de votre serviteur (de votre servante), pour lequel (laquelle) nous implorons votre miséricorde dans sa maladie ; afin que nous nous réjouissions du salut de celui (celle) dont le péril nous inquiète.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: 'Pour un malade ou une malade proche de la mort :',
          la: 'Súscipe, quǽsumus, Dómine, hóstiam, quam tibi offérimus pro fámulo tuo (fámula tua) in extrémo vitæ constitúto (constitúta) : et concéde, ut per eam univérsa illíus purgéntur delícta ; ut, qui (quæ) tuæ dispositiónis flagéllis in hac vita attéritur, in futúra réquiem consequátur ætérnam.',
          fr: 'Recevez, nous vous en prions, Seigneur, l’hostie que nous vous offrons pour votre serviteur (votre servante) parvenu (parvenue) au terme de sa vie ; et faites que, par elle, toutes ses fautes soient purifiées ; afin que, frappé (frappée) en cette vie par les coups que vous disposez, il (elle) obtienne dans la vie future le repos éternel.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: 'Pour plusieurs malades proches de la mort :',
          la: 'Súscipe, quǽsumus, Dómine, hóstiam, quam tibi offérimus pro fámulis (famulábus) tuis in extrémo vitæ constitútis : et concéde, ut per eam univérsa illórum (illárum) purgéntur delícta ; ut, qui (quæ) tuæ dispositiónis flagéllis in hac vita atterúntur, in futúra réquiem consequántur ætérnam.',
          fr: 'Recevez, nous vous en prions, Seigneur, l’hostie que nous vous offrons pour vos serviteurs (vos servantes) parvenus (parvenues) au terme de leur vie ; et faites que, par elle, toutes leurs fautes soient purifiées ; afin que, frappés (frappées) en cette vie par les coups que vous disposez, ils (elles) obtiennent dans la vie future le repos éternel.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    communion: {
      reference: 'Psaume 30, 17-18',
      la: 'Illúmina fáciem tuam super servum tuum, et salvum me fac in tua misericórdia : Dómine, non confúndar, quóniam invocávi te. ({T. P.} Allelúia.)',
      fr: 'Faites briller votre visage sur votre serviteur, et sauvez-moi dans votre miséricorde ; Seigneur, que je ne sois pas confondu, car je vous ai invoqué. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      rubrique: 'Pour plusieurs malades :',
      la: 'Deus, infirmitátis humánæ singuláre præsídium : auxílii tui super infírmos fámulos tuos osténde virtútem ; ut, ope misericórdiæ tuæ adiúti, Ecclésiæ tuæ sanctæ incólumes repræsentári mereántur.',
      fr: 'Ô Dieu, unique soutien de la faiblesse humaine, montrez la puissance de votre secours sur vos serviteurs malades ; afin qu’aidés par votre miséricorde, ils méritent d’être rendus en bonne santé à votre sainte Église.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour un malade ou une malade :',
          la: 'Deus, infirmitátis humánæ singuláre præsídium : auxílii tui super infírmum fámulum tuum (infírmam fámulam tuam) osténde virtútem ; ut, ope misericórdiæ tuæ adiútus (adiúta) Ecclésiæ tuæ sanctæ incólumis repræsentári mereátur.',
          fr: 'Ô Dieu, unique soutien de la faiblesse humaine, montrez la puissance de votre secours sur votre serviteur malade (votre servante malade) ; afin qu’aidé (aidée) par votre miséricorde, il (elle) mérite d’être rendu (rendue) en bonne santé à votre sainte Église.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: 'Pour un malade ou une malade proche de la mort :',
          la: 'Quǽsumus cleméntiam tuam, omnípotens Deus, ut per huius virtútem sacraménti fámulum tuum (fámulam tuam) grátia tua confirmáre dignéris : ut in hora mortis eius non præváleat contra eum (eam) adversárius ; sed cum Ángelis tuis tránsitum habére mereátur ad vitam.',
          fr: 'Nous implorons votre clémence, Dieu tout-puissant : par la vertu de ce sacrement, daignez affermir votre serviteur (votre servante) par votre grâce ; qu’à l’heure de sa mort, l’adversaire ne l’emporte pas sur lui (elle), mais qu’il (elle) mérite de passer à la vie avec vos Anges.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        },
        {
          rubrique: 'Pour plusieurs malades proches de la mort :',
          la: 'Quǽsumus cleméntiam tuam, omnípotens Deus, ut per huius virtútem sacraménti fámulos tuos (fámulas tuas) grátia tua confirmáre dignéris : ut in hora mortis eórum non præváleat contra eos (eas) adversárius ; sed cum Ángelis tuis tránsitum habére mereántur ad vitam.',
          fr: 'Nous implorons votre clémence, Dieu tout-puissant : par la vertu de ce sacrement, daignez affermir vos serviteurs (vos servantes) par votre grâce ; qu’à l’heure de leur mort, l’adversaire ne l’emporte pas sur eux (elles), mais qu’ils (elles) méritent de passer à la vie avec vos Anges.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    }
  },
  {
    code: 'votive-toute-necessite',
    titre_la: 'Pro quacúmque necessitáte',
    titre_fr: 'Messe votive pour toute nécessité',
    preface: 'commune',
    introit: {
      reference: 'Psaume 77, 1',
      la: 'Salus pópuli ego sum, dicit Dóminus : de quacúmque tribulatióne clamáverint ad me, exáudiam eos : et ero illórum Dóminus in perpétuum. ({T. P.} Allelúia, allelúia.)\nPs. Atténdite, pópule meus, legem meam : inclináte aurem vestram in verba oris mei.\n℣. Glória Patri.',
      fr: 'Je suis le salut du peuple, dit le Seigneur ; en quelque tribulation qu’ils crient vers moi, je les exaucerai, et je serai leur Seigneur à jamais. ({T. P.} Alléluia, alléluia.)\nPs. Soyez attentif, mon peuple, à ma loi ; prêtez l’oreille aux paroles de ma bouche.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Ineffábilem misericórdiam tuam, Dómine, nobis cleménter osténde : ut simul nos et a peccátis ómnibus éxuas ; et a pænis, quas pro his merémur, erípias.',
      fr: 'Montrez-nous avec clémence, Seigneur, votre ineffable miséricorde ; afin que, tout ensemble, vous nous dépouilliez de tous nos péchés, et que vous nous arrachiez aux peines que nous méritons pour eux.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Jérémie 14, 7-9',
      titre_la: 'Léctio Ieremíæ Prophétæ.',
      titre_fr: 'Lecture du prophète Jérémie.',
      la: 'Si iniquitátes nostræ respónderint nobis : Dómine, fac propter nomen tuum, quóniam multæ sunt aversiónes nostræ, tibi peccávimus. Exspectátio Israël, salvátor eius in témpore tribulatiónis. Tu autem in nobis es, Dómine, et nomen tuum invocátum est super nos, ne derelínquas nos, Dómine Deus noster.',
      fr: 'Si nos iniquités témoignent contre nous, Seigneur, agissez à cause de votre nom ; car nos révoltes sont nombreuses, nous avons péché contre vous. Attente d’Israël, son Sauveur au temps de la tribulation. Mais vous, Seigneur, vous êtes parmi nous, et votre nom a été invoqué sur nous ; ne nous abandonnez pas, Seigneur notre Dieu.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 43, 8-9',
      la: 'Liberásti nos, Dómine, ex affligéntibus nos : et eos, qui nos odérunt, confudísti.\n℣. In Deo laudábimur tota die : et in nómine tuo confitébimur in sǽcula.',
      fr: 'Vous nous avez délivrés, Seigneur, de ceux qui nous affligent, et vous avez confondu ceux qui nous haïssent.\n℣. En Dieu nous nous glorifierons tout le jour, et nous rendrons gloire à votre nom dans les siècles.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 78, 9-10',
      la: 'Allelúia, allelúia.\n℣. Propítius esto, Dómine, peccátis nostris, nequándo dicant gentes : Ubi est Deus eórum ? Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Soyez propice à nos péchés, Seigneur, de peur que les nations ne disent : Où est leur Dieu ? Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 24, 17-18 et 1-4',
      la: 'De necessitátibus meis éripe me, Dómine : vide humilitátem meam, et labórem meum : et dimítte ómnia peccáta mea.\n℣. Ad te, Dómine, levávi ánimam meam : Deus meus, in te confído, non erubéscam : neque irrídeant me inimíci mei.\n℣. Étenim univérsi, qui te exspéctant, non confundéntur : confundántur omnes faciéntes vana.',
      fr: 'Arrachez-moi, Seigneur, à mes nécessités ; voyez mon humiliation et ma peine, et remettez tous mes péchés.\n℣. Vers vous, Seigneur, j’ai élevé mon âme ; mon Dieu, en vous je mets ma confiance, je n’aurai pas à rougir ; et que mes ennemis ne se rient pas de moi.\n℣. Car tous ceux qui vous attendent ne seront pas confondus ; que soient confondus tous ceux qui font des choses vaines.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Psaume 78, 9-10 ; Psaume 30, 8',
        la: 'Allelúia, allelúia.\n℣. Propítius esto, Dómine, peccátis nostris : nequándo dicant gentes : Ubi est Deus eórum ? Allelúia.\n℣. Exsultábo et lætábor in misericórdia tua, quóniam respexísti humilitátem meam : salvásti de necessitátibus ánimam meam. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Soyez propice à nos péchés, Seigneur, de peur que les nations ne disent : Où est leur Dieu ? Alléluia.\n℣. Je tressaillirai et je me réjouirai dans votre miséricorde, car vous avez regardé mon humiliation ; vous avez sauvé mon âme de ses nécessités. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Marc 11, 22-26',
      titre_la: 'Sequéntia sancti Evangélii secúndum Marcum.',
      titre_fr: 'Suite du saint Évangile selon saint Marc.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Habéte fidem Dei. Amen dico vobis, quia quicúmque díxerit huic monti : Tóllere, et míttere in mare, et non hæsitáverit in corde suo, sed credíderit quia quodcúmque díxerit fiat, fiet ei. Proptérea dico vobis : Ómnia quæcúmque orántes pétitis, crédite quia accipiétis, et evénient vobis. Et cum stábitis ad orándum, dimíttite, si quid habétis advérsus áliquem : ut et Pater vester, qui in cælis est, dimíttat vobis peccáta vestra. Quod si vos non dimiséritis : nec Pater vester, qui in cælis est, dimíttet vobis peccáta vestra.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Ayez foi en Dieu. En vérité, je vous le dis, quiconque dira à cette montagne : Ôte-toi de là, et jette-toi dans la mer, s’il n’hésite pas dans son cœur, mais s’il croit que tout ce qu’il aura dit arrivera, il le verra arriver. C’est pourquoi je vous dis : Quoi que ce soit que vous demandiez en priant, croyez que vous le recevrez, et cela vous arrivera. Et lorsque vous vous tiendrez debout pour prier, si vous avez quelque chose contre quelqu’un, pardonnez-lui, afin que votre Père qui est dans les cieux vous pardonne aussi vos péchés. Si vous ne pardonnez point, votre Père qui est dans les cieux ne vous pardonnera pas non plus vos péchés.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 137, 7',
      la: 'Si ambulávero in médio tribulatiónis, vivificábis me, Dómine : et super iram inimicórum meórum exténdes manum tuam, et salvum me fáciet déxtera tua. ({T. P.} Allelúia.)',
      fr: 'Si je marche au milieu de la tribulation, vous me rendrez la vie, Seigneur ; et vous étendrez votre main sur la colère de mes ennemis, et votre droite me sauvera. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Puríficet nos, Dómine, quǽsumus, múneris præséntis oblátio : et dignos sacra participatióne perfíciat.',
      fr: 'Que l’oblation du présent don nous purifie, nous vous en prions, Seigneur, et qu’elle nous rende dignes de la sainte participation.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 118, 49-50',
      la: 'Meménto verbi tui servo tuo, Dómine, in quo mihi spem dedísti : hæc me consoláta est in humilitáte mea. ({T. P.} Allelúia.)',
      fr: 'Souvenez-vous de la parole que vous avez dite à votre serviteur, Seigneur, et par laquelle vous m’avez donné l’espérance ; c’est elle qui m’a consolé dans mon humiliation. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Præsta, quǽsumus, Dómine : ut, terrénis afféctibus expiáti, ad supérni plenitúdinem sacraménti, cuius libávimus sancta, tendámus.',
      fr: 'Faites, nous vous en prions, Seigneur, que, purifiés des affections terrestres, nous tendions à la plénitude du sacrement céleste, dont nous avons goûté les choses saintes.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
