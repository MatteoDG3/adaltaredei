/* =========================================================================
   propre-saints-septembre.js — Propre de la messe : fêtes des saints de septembre
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_SAINTS_SEPTEMBRE = [
  {
    code: '09-29-saint-michel',
    titre_la: 'In Dedicatióne S. Michaélis Archángeli',
    titre_fr: 'Dédicace de saint Michel Archange',
    preface: 'commune',
    introit: {
      reference: 'Psaume 102, 20 ; Psaume 102, 1',
      la: 'Benedícite Dóminum, omnes Ángeli eius : poténtes virtúte, qui fácitis verbum eius, ad audiéndam vocem sermónum eius. ({T. P.} Allelúia, allelúia.)\nPs. Bénedic, ánima mea, Dómino : et ómnia, quæ intra me sunt, nómini sancto eius.\n℣. Glória Patri.',
      fr: 'Bénissez le Seigneur, vous tous, ses Anges, puissants en force, qui accomplissez sa parole, pour obéir à la voix de ses ordres. ({T. P.} Alléluia, alléluia.)\nPs. Mon âme, bénissez le Seigneur, et que tout ce qui est en moi bénisse son saint nom.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui miro órdine Angelórum ministéria hominúmque dispénsas : concéde propítius ; ut, a quibus tibi ministrántibus in cælo semper assístitur, ab his in terra vita nostra muniátur.',
      fr: 'Ô Dieu, qui, dans un ordre admirable, répartissez les ministères des Anges et des hommes, accordez-nous, dans votre bonté, que ceux qui vous servent et se tiennent toujours devant vous dans le ciel protègent notre vie sur la terre.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Apocalypse 1, 1-5',
      titre_la: 'Léctio libri Apocalýpsis beáti Ioánnis Apóstoli.',
      titre_fr: 'Lecture du livre de l’Apocalypse du bienheureux apôtre Jean.',
      la: 'In diébus illis : Significávit Deus quæ opórtet fíeri cito, mittens per Ángelum suum servo suo Ioánni, qui testimónium perhíbuit verbo Dei, et testimónium Iesu Christi, quæcúmque vidit. Beátus qui legit, et audit verba prophetíæ huius : et servat ea, quæ in ea scripta sunt : tempus enim prope est. Ioánnes septem ecclésiis, quæ sunt in Ásia. Grátia vobis, et pax ab eo, qui est, et qui erat, et qui ventúrus est : et a septem spirítibus, qui in conspéctu throni eius sunt : et a Iesu Christo, qui est testis fidélis, primogénitus mortuórum, et princeps regum terræ, qui diléxit nos, et lavit nos a peccátis nostris in sánguine suo.',
      fr: 'En ces jours-là, Dieu a signifié les choses qui doivent arriver bientôt, en envoyant son ange à son serviteur Jean ; lequel a attesté la parole de Dieu et le témoignage de Jésus-Christ, tout ce qu’il a vu. Heureux celui qui lit et qui entend les paroles de cette prophétie, et qui garde les choses qui y sont écrites ; car le temps est proche. Jean aux sept églises qui sont en Asie. Que la grâce et la paix vous soient données par celui qui est, et qui était, et qui viendra, et par les sept esprits qui sont en face de son trône, et par Jésus-Christ, qui est le témoin fidèle, le premier-né d’entre les morts, et le prince des rois de la terre, qui nous a aimés et nous a lavés de nos péchés dans son sang.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 102, 20 et 1',
      la: 'Benedícite Dóminum, omnes Ángeli eius : poténtes virtúte, qui fácitis verbum eius.\n℣. Bénedic, ánima mea, Dóminum, et ómnia interióra mea, nomen sanctum eius.',
      fr: 'Bénissez le Seigneur, vous tous, ses Anges, puissants en force, qui accomplissez sa parole.\n℣. Mon âme, bénissez le Seigneur, et que tout ce qui est au-dedans de moi bénisse son saint nom.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Aux messes votives, après la Septuagésime :',
          reference: 'Psaume 148, 1-2',
          la: 'Laudáte Dóminum de cælis : laudáte eum in excélsis.\n℣. Laudáte eum, omnes Ángeli eius : laudáte eum, omnes virtútes eius.',
          fr: 'Louez le Seigneur du haut des cieux ; louez-le dans les hauteurs.\n℣. Louez-le, vous tous, ses Anges ; louez-le, vous toutes, ses puissances.',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    alleluia: {
      la: 'Allelúia, allelúia.\n℣. Sancte Míchaël Archángele, defénde nos in prǽlio : ut non pereámus in treméndo iudício. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Saint Michel Archange, défendez-nous dans le combat, afin que nous ne périssions pas au jour du redoutable jugement. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Aux messes votives, après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 102, 20-22',
      la: 'Benedícite Dóminum, omnes Ángeli eius : poténtes virtúte, qui fácitis verbum eius.\n℣. Benedícite Dómino, omnes virtútes eius : minístri eius qui fácitis voluntátem eius.\n℣. Benedícite Dómino, ómnia ópera eius : in omni loco dominatiónis eius, bénedic, ánima mea, Dómino.',
      fr: 'Bénissez le Seigneur, vous tous, ses Anges, puissants en force, qui accomplissez sa parole.\n℣. Bénissez le Seigneur, vous toutes, ses puissances, vous, ses ministres, qui faites sa volonté.\n℣. Bénissez le Seigneur, vous toutes, ses œuvres ; en tout lieu de son empire, mon âme, bénissez le Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Aux messes votives, au temps pascal, on omet le graduel, et l’on dit à sa place :',
        la: 'Allelúia, allelúia.\n℣. Sancte Míchaël Archángele, defénde nos in prǽlio : ut non pereámus in treméndo iudício. Allelúia.\n℣. Concússum est mare, et contrémuit terra, ubi Archángelus Míchaël descéndit de cælo. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Saint Michel Archange, défendez-nous dans le combat, afin que nous ne périssions pas au jour du redoutable jugement. Alléluia.\n℣. La mer fut ébranlée, et la terre trembla, lorsque l’Archange Michel descendit du ciel. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 18, 1-10',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Accessérunt discípuli ad Iesum, dicéntes : Quis, putas, maior est in regno cælórum ? Et ádvocans Iesus párvulum, státuit eum in médio eórum, et dixit : Amen dico vobis, nisi convérsi fuéritis, et efficiámini sicut párvuli, non intrábitis in regnum cælórum. Quicúmque ergo humiliáverit se sicut párvulus iste, hic est maior in regno cælórum. Et qui suscéperit unum párvulum talem in nómine meo, me súscipit. Qui autem scandalizáverit unum de pusíllis istis, qui in me credunt, expédit ei, ut suspendátur mola asinária in collo eius, et demergátur in profúndum maris. Væ mundo a scándalis. Necésse est enim ut véniant scándala : verúmtamen væ hómini illi, per quem scándalum venit. Si autem manus tua, vel pes tuus scandalízat te, abscíde eum, et próice abs te : bonum tibi est ad vitam íngredi débilem, vel claudum, quam duas manus, vel duos pedes habéntem mitti in ignem ætérnum. Et si óculus tuus scandalízat te, érue eum, et próice abs te : bonum tibi est cum uno óculo in vitam intráre, quam duos óculos habéntem mitti in gehénnam ignis. Vidéte ne contemnátis unum ex his pusíllis : dico enim vobis, quia Ángeli eórum in cælis semper vident fáciem Patris mei, qui in cælis est.',
      fr: 'En ce temps-là, les disciples s’approchèrent de Jésus, et lui dirent : Qui donc est le plus grand dans le royaume des cieux ? Jésus ayant appelé un petit enfant, le plaça au milieu d’eux, et dit : En vérité, je vous le dis, à moins que vous ne vous convertissiez, et que vous ne deveniez comme de petits enfants, vous n’entrerez pas dans le royaume des cieux. C’est pourquoi, quiconque se rendra humble comme cet enfant, sera le plus grand dans le royaume des cieux. Et quiconque reçoit en mon nom un enfant comme celui-ci, me reçoit moi-même. Mais si quelqu’un scandalise un de ces petits qui croient en moi, il vaudrait mieux pour lui qu’on suspendît à son cou une de ces meules qu’un âne tourne, et qu’on le plongeât au fond de la mer. Malheur au monde à cause des scandales ! Car il est nécessaire qu’il arrive des scandales ; mais malheur à l’homme par qui le scandale arrive ! Si ta main ou ton pied te scandalise, coupe-le, et jette-le loin de toi ; il vaut mieux pour toi entrer dans la vie manchot ou boiteux, que d’avoir deux mains ou deux pieds, et d’être jeté dans le feu éternel. Et si ton œil te scandalise, arrache-le, et jette-le loin de toi ; il vaut mieux pour toi entrer dans la vie n’ayant qu’un œil, que d’avoir deux yeux et d’être jeté dans la géhenne de feu. Gardez-vous de mépriser aucun de ces petits ; car je vous dis que leurs anges dans le ciel voient sans cesse la face de mon Père qui est dans les cieux.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      rubrique: 'Aux messes votives, après la Septuagésime, on omet l’*Allelúia* à la fin de l’antienne.',
      reference: 'Apocalypse 8, 3-4',
      la: 'Stetit Ángelus iuxta aram templi, habens thuríbulum áureum in manu sua, et data sunt ei incénsa multa : et ascéndit fumus arómatum in conspéctu Dei, allelúia.',
      fr: 'Un Ange se tint près de l’autel du temple, ayant à la main un encensoir d’or ; et beaucoup d’encens lui fut donné ; et la fumée des parfums monta devant Dieu, alléluia.',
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
      reference: 'Daniel 3, 58',
      la: 'Benedícite, omnes Ángeli Dómini, Dóminum : hymnum dícite, et superexaltáte eum in sǽcula. ({T. P.} Allelúia.)',
      fr: 'Bénissez le Seigneur, vous tous, Anges du Seigneur ; chantez un hymne, et exaltez-le par-dessus tout dans les siècles. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Beáti Archángeli tui Michaélis intercessióne suffúlti : súpplices te, Dómine, deprecámur ; ut, quod ore proséquimur, contingámus et mente.',
      fr: 'Soutenus par l’intercession de votre bienheureux Archange Michel, nous vous prions en suppliant, Seigneur, que ce que notre bouche vous rend en hommage, notre esprit aussi l’atteigne.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
