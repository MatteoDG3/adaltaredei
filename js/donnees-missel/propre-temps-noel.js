/* =========================================================================
   propre-temps-noel.js — Propre de la messe : temps de Noël et de l’Épiphanie, jusqu’au 13 janvier
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_TEMPS_NOEL = [
  {
    code: 'noel-nuit',
    titre_la: 'In Nativitáte Dómini, ad primam Missam in nocte',
    titre_fr: 'Noël, messe de la nuit',
    station: 'à Sainte-Marie-Majeure, à la Crèche',
    preface: 'nativite',
    introit: {
      reference: 'Psaume 2, 7 et 1',
      la: 'Dóminus dixit ad me : Fílius meus es tu, ego hódie génui te.\nPs. Quare fremuérunt gentes : et pópuli meditáti sunt inánia ?\n℣. Glória Patri.',
      fr: 'Le Seigneur m’a dit : Tu es mon Fils, je t’ai engendré aujourd’hui.\nPs. Pourquoi les nations ont-elles frémi, et les peuples ont-ils formé de vains projets ?\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui hanc sacratíssimam noctem veri lúminis fecísti illustratióne claréscere : da, quǽsumus ; ut, cuius lucis mystéria in terra cognóvimus, eius quoque gáudiis in cælo perfruámur :',
      fr: 'Ô Dieu, qui avez fait resplendir cette nuit très sainte de l’éclat de la vraie lumière, accordez-nous, nous vous en prions, après avoir connu sur la terre les mystères de cette lumière, de goûter aussi ses joies dans le ciel.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Tite 2, 11-15',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Titum.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul à Tite.',
      la: 'Caríssime : Appáruit grátia Dei Salvatóris nostri ómnibus homínibus, erúdiens nos, ut abnegántes impietátem, et sæculária desidéria, sóbrie, et iuste, et pie vivámus in hoc sǽculo, exspectántes beátam spem, et advéntum glóriæ magni Dei et Salvatóris nostri Iesu Christi : qui dedit semetípsum pro nobis : ut nos redímeret ab omni iniquitáte, et mundáret sibi pópulum acceptábilem, sectatórem bonórum óperum. Hæc lóquere, et exhortáre : in Christo Iesu Dómino nostro.',
      fr: 'Mon bien-aimé, la grâce de Dieu notre sauveur s’est manifestée à tous les hommes ; nous enseignant à renoncer à l’impiété et aux convoitises mondaines, pour que nous vivions sobrement, et justement, et pieusement dans ce siècle, attendant la bienheureuse espérance et l’avènement de la gloire du grand Dieu et de notre Sauveur Jésus-Christ, qui s’est livré lui-même pour nous, afin de nous racheter de toute iniquité, et de se faire de nous un peuple purifié, agréable, et zélé pour les bonnes œuvres. Dis ces choses, et exhorte, en Jésus-Christ notre Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 109, 3 et 1',
      la: 'Tecum princípium in die virtútis tuæ : in splendóribus sanctórum, ex útero ante lucíferum génui te.\n℣. Dixit Dóminus Dómino meo : Sede a dextris meis : donec ponam inimícos tuos, scabéllum pedum tuórum.',
      fr: 'Avec toi est la souveraineté au jour de ta puissance, dans les splendeurs des saints ; de mon sein, avant l’astre du matin, je t’ai engendré.\n℣. Le Seigneur a dit à mon Seigneur : Assieds-toi à ma droite, jusqu’à ce que je fasse de tes ennemis l’escabeau de tes pieds.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 2, 7',
      la: 'Allelúia, allelúia.\n℣. Dóminus dixit ad me : Fílius meus es tu, ego hódie génui te. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Le Seigneur m’a dit : Tu es mon Fils, je t’ai engendré aujourd’hui. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Luc 2, 1-14',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Éxiit edíctum a Cǽsare Augústo, ut describerétur univérsus orbis. Hæc descríptio prima facta est a prǽside Sýriæ Cyríno : et ibant omnes ut profiteréntur sínguli in suam civitátem. Ascéndit autem et Ioseph a Galilǽa de civitáte Názareth, in Iudǽam in civitátem David, quæ vocátur Béthlehem : eo quod esset de domo et família David, ut profiterétur cum María desponsáta sibi uxóre prægnánte. Factum est autem, cum essent ibi, impléti sunt dies ut páreret. Et péperit fílium suum primogénitum, et pannis eum invólvit, et reclinávit eum in præsépio : quia non erat eis locus in diversório. Et pastóres erant in regióne eádem vigilántes, et custodiéntes vigílias noctis super gregem suum. Et ecce, Ángelus Dómini stetit iuxta illos, et cláritas Dei circumfúlsit illos, et timuérunt timóre magno. Et dixit illis Ángelus : Nolíte timére : ecce enim, evangelízo vobis gáudium magnum, quod erit omni pópulo : quia natus est vobis hódie Salvátor, qui est Christus Dóminus, in civitáte David. Et hoc vobis signum : Inveniétis infántem pannis involútum, et pósitum in præsépio. Et súbito facta est cum Ángelo multitúdo milítiæ cæléstis, laudántium Deum, et dicéntium : Glória in altíssimis Deo, et in terra pax homínibus bonæ voluntátis.',
      fr: 'En ce temps-là, il parut un édit de César Auguste, ordonnant un recensement de toute la terre. Ce premier recensement fut fait par Cyrinus, gouverneur de Syrie. Et tous allaient se faire enregistrer, chacun dans sa ville. Joseph aussi monta de Nazareth, ville de Galilée, en Judée, dans la ville de David, appelée Bethléem, parce qu’il était de la maison et de la famille de David, pour se faire enregistrer avec Marie son épouse, qui était enceinte. Or il arriva, pendant qu’ils étaient là, que les jours où elle devait enfanter furent accomplis. Et elle enfanta son fils premier-né, et elle l’enveloppa de langes, et le coucha dans une crèche, parce qu’il n’y avait pas de place pour eux dans l’hôtellerie. Et il y avait, dans la même contrée, des bergers qui passaient les veilles de la nuit à la garde de leur troupeau. Et voici qu’un ange du Seigneur leur apparut, et qu’une lumière divine resplendit autour d’eux ; et ils furent saisis d’une grande crainte. Et l’ange leur dit : Ne craignez point ; car voici que je vous annonce une grande joie qui sera pour tout le peuple : c’est qu’il vous est né aujourd’hui, dans la ville de David, un Sauveur, qui est le Christ, le Seigneur. Et vous le reconnaîtrez à ce signe : Vous trouverez un enfant enveloppé de langes, et couché dans une crèche. Au même instant, il se joignit à l’ange une troupe de l’armée céleste, louant Dieu, et disant : Gloire à Dieu au plus haut des cieux, et, sur la terre, paix aux hommes de bonne volonté.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 95, 11 et 13',
      la: 'Læténtur cæli, et exsúltet terra ante fáciem Dómini : quóniam venit.',
      fr: 'Que les cieux se réjouissent, et que la terre exulte devant la face du Seigneur, car il vient.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Accépta tibi sit, Dómine, quǽsumus, hodiérnæ festivitátis oblátio : ut, tua grátia largiénte, per hæc sacrosáncta commércia, in illíus inveniámur forma, in quo tecum est nostra substántia :',
      fr: 'Que l’oblation de la fête de ce jour vous soit agréable, Seigneur, nous vous en prions, afin que, par la largesse de votre grâce et par ces échanges sacrés, nous soyons trouvés conformes à celui en qui notre nature est unie à vous.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communicantes: {
      rubrique: 'À cette messe, *noctem sacratíssimam… qua* ; aux autres messes de Noël et de l’octave, *diem sacratíssimum… quo*. Le prêtre continue comme à l’Ordinaire, à partir de *sed et beáti Ioseph*.',
      la: 'Communicántes, et noctem sacratíssimam celebrántes, qua beátæ Maríæ intemeráta virgínitas huic mundo édidit Salvatórem : sed et memóriam venerántes, in primis eiúsdem gloriósæ semper Vírginis Maríæ, Genetrícis eiúsdem Dei et Dómini nostri Iesu Christi :',
      fr: 'Unis dans une même communion, et célébrant la nuit très sainte où la virginité sans tache de la bienheureuse Marie a donné au monde le Sauveur, nous vénérons d’abord la mémoire de cette même glorieuse Marie toujours Vierge, Mère de ce même Jésus-Christ, notre Dieu et Seigneur,',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 109, 3',
      la: 'In splendóribus sanctórum, ex útero ante lucíferum génui te.',
      fr: 'Dans les splendeurs des saints, de mon sein, avant l’astre du matin, je t’ai engendré.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Da nobis, quǽsumus, Dómine Deus noster : ut, qui Nativitátem Dómini nostri Iesu Christi mystériis nos frequentáre gaudémus ; dignis conversatiónibus ad eius mereámur perveníre consórtium :',
      fr: 'Accordez-nous, nous vous en prions, Seigneur notre Dieu, qu’ayant la joie de célébrer par ces mystères la Nativité de notre Seigneur Jésus-Christ, nous méritions, par une vie digne de lui, de parvenir à partager sa gloire.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'noel-aurore',
    titre_la: 'In Nativitáte Dómini, ad secúndam Missam in auróra',
    titre_fr: 'Noël, messe de l’aurore',
    station: 'à Sainte-Anastasie',
    preface: 'nativite',
    introit: {
      reference: 'Isaïe 9, 2 et 6 ; Psaume 92, 1',
      la: 'Lux fulgébit hódie super nos : quia natus est nobis Dóminus : et vocábitur Admirábilis, Deus, Princeps pacis, Pater futúri sǽculi : cuius regni non erit finis.\nPs. Dóminus regnávit, decórem indútus est : indútus est Dóminus fortitúdinem, et præcínxit se.\n℣. Glória Patri.',
      fr: 'La lumière brillera aujourd’hui sur nous, car le Seigneur nous est né ; et il sera appelé Admirable, Dieu, Prince de la paix, Père du siècle à venir, lui dont le règne n’aura pas de fin.\nPs. Le Seigneur règne, il s’est revêtu de beauté ; le Seigneur s’est revêtu de force, et il s’est ceint.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Da nobis, quǽsumus, omnípotens Deus : ut, qui nova incarnáti Verbi tui luce perfúndimur ; hoc in nostro respléndeat ópere, quod per fidem fulget in mente.',
      fr: 'Accordez-nous, nous vous en prions, Dieu tout-puissant, à nous qui sommes inondés de la lumière nouvelle de votre Verbe incarné, de faire resplendir dans nos œuvres ce qui, par la foi, brille dans notre âme.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Tite 3, 4-7',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Titum.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul à Tite.',
      la: 'Caríssime : Appáruit benígnitas et humánitas Salvatóris nostri Dei : non ex opéribus iustítiæ, quæ fécimus nos, sed secúndum suam misericórdiam salvos nos fecit per lavácrum regeneratiónis et renovatiónis Spíritus Sancti, quem effúdit in nos abúnde per Iesum Christum Salvatórem nostrum : ut iustificáti grátia ipsíus, herédes simus secúndum spem vitæ ætérnæ : in Christo Iesu Dómino nostro.',
      fr: 'Mon bien-aimé, la bonté de Dieu, notre Sauveur, et son amour pour les hommes ont paru ; il nous a sauvés, non à cause des œuvres de justice que nous aurions faites, mais en vertu de sa miséricorde, par le bain de la régénération et du renouvellement du Saint-Esprit, qu’il a répandu sur nous abondamment par Jésus-Christ notre Sauveur, afin que, justifiés par sa grâce, nous devinssions héritiers, conformément à l’espérance de la vie éternelle, en Jésus-Christ notre Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 117, 26, 27 et 23',
      la: 'Benedíctus qui venit in nómine Dómini : Deus Dóminus, et illúxit nobis.\n℣. A Dómino factum est istud : et est mirábile in óculis nostris.',
      fr: 'Béni soit celui qui vient au nom du Seigneur ; le Seigneur est Dieu, et il a fait briller sur nous sa lumière.\n℣. C’est le Seigneur qui a fait cela, et c’est admirable à nos yeux.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 92, 1',
      la: 'Allelúia, allelúia.\n℣. Dóminus regnávit, decórem índuit : índuit Dóminus fortitúdinem, et præcínxit se virtúte. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Le Seigneur règne, il s’est revêtu de beauté ; le Seigneur s’est revêtu de force, et il s’est ceint de puissance. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Luc 2, 15-20',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Pastóres loquebántur ad ínvicem : Transeámus usque Béthlehem, et videámus hoc verbum, quod factum est, quod Dóminus osténdit nobis. Et venérunt festinántes : et invenérunt Maríam et Ioseph, et infántem pósitum in præsépio. Vidéntes autem cognovérunt de verbo, quod dictum erat illis de púero hoc. Et omnes, qui audiérunt, miráti sunt : et de his, quæ dicta erant a pastóribus ad ipsos. María autem conservábat ómnia verba hæc, cónferens in corde suo. Et revérsi sunt pastóres glorificántes, et laudántes Deum in ómnibus, quæ audíerant, et víderant, sicut dictum est ad illos.',
      fr: 'En ce temps-là, les bergers se disaient l’un à l’autre : Passons jusqu’à Bethléem, et voyons ce qui est arrivé, ce que le Seigneur nous a fait connaître. Et ils y allèrent en grande hâte, et ils trouvèrent Marie et Joseph, et l’enfant couché dans une crèche. Et en le voyant, ils reconnurent la vérité de ce qui leur avait été dit au sujet de cet enfant. Et tous ceux qui l’entendirent admirèrent ce qui leur avait été raconté par les bergers. Or Marie conservait toutes ces choses, les repassant dans son cœur. Et les bergers s’en retournèrent, glorifiant et louant Dieu de tout ce qu’ils avaient entendu et vu, selon ce qu’il leur avait été dit.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 92, 1-2',
      la: 'Deus firmávit orbem terræ, qui non commovébitur : paráta sedes tua, Deus, ex tunc, a sǽculo tu es.',
      fr: 'Dieu a affermi le globe de la terre, qui ne sera point ébranlé ; votre trône, ô Dieu, est établi dès l’origine ; vous êtes de toute éternité.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Múnera nostra, quǽsumus, Dómine, Nativitátis hodiérnæ mystériis apta provéniant, et pacem nobis semper infúndant : ut, sicut homo génitus idem refúlsit et Deus, sic nobis hæc terréna substántia cónferat, quod divínum est.',
      fr: 'Que nos dons, nous vous en prions, Seigneur, soient dignes des mystères de la Nativité de ce jour, et qu’ils répandent toujours en nous la paix ; afin que, comme celui qui est né homme a resplendi aussi comme Dieu, de même cette substance terrestre nous confère ce qui est divin.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communicantes: { renvoi: 'noel-jour' },
    communion: {
      reference: 'Zacharie 9, 9',
      la: 'Exsúlta, fília Sion, lauda, fília Ierúsalem : ecce, Rex tuus venit sanctus, et salvátor mundi.',
      fr: 'Réjouis-toi, fille de Sion ; chante des louanges, fille de Jérusalem : voici que ton Roi vient, saint et sauveur du monde.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Huius nos, Dómine, sacraménti semper nóvitas natális instáuret : cuius Natívitas singuláris humánam répulit vetustátem.',
      fr: 'Que la nouveauté de ce sacrement de la Nativité nous renouvelle toujours, Seigneur, par celui dont la naissance unique a chassé la vétusté de l’homme.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'noel-jour',
    titre_la: 'In Nativitáte Dómini, ad tértiam Missam in die',
    titre_fr: 'Noël, messe du jour',
    station: 'à Sainte-Marie-Majeure',
    preface: 'nativite',
    rubrique: 'À cette messe, on omet le dernier évangile.',
    introit: {
      reference: 'Isaïe 9, 6 ; Psaume 97, 1',
      la: 'Puer natus est nobis, et fílius datus est nobis : cuius impérium super húmerum eius : et vocábitur nomen eius, magni consílii Ángelus.\nPs. Cantáte Dómino cánticum novum, quia mirabília fecit.\n℣. Glória Patri.',
      fr: 'Un enfant nous est né, et un fils nous a été donné ; l’empire est sur son épaule, et son nom sera : l’Ange du grand conseil.\nPs. Chantez au Seigneur un cantique nouveau, car il a fait des merveilles.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Concéde, quǽsumus, omnípotens Deus : ut nos Unigéniti tui nova per carnem Natívitas líberet ; quos sub peccáti iugo vetústa sérvitus tenet.',
      fr: 'Accordez, nous vous en prions, Dieu tout-puissant, que la nouvelle naissance de votre Fils unique dans la chair nous délivre, nous qu’une ancienne servitude tient sous le joug du péché.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Hébreux 1, 1-12',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Hebrǽos.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Hébreux.',
      la: 'Multifáriam, multísque modis olim Deus loquens pátribus in prophétis : novíssime diébus istis locútus est nobis in Fílio, quem constítuit herédem universórum, per quem fecit et sǽcula : qui cum sit splendor glóriæ, et figúra substántiæ eius, portánsque ómnia verbo virtútis suæ, purgatiónem peccatórum fáciens, sedet ad déxteram maiestátis in excélsis : tanto mélior Ángelis efféctus, quanto differéntius præ illis nomen hereditávit. Cui enim dixit aliquándo Angelórum : Fílius meus es tu, ego hódie génui te ? Et rursum : Ego ero illi in patrem, et ipse erit mihi in fílium ? Et cum íterum introdúcit primogénitum in orbem terræ, dicit : Et adórent eum omnes Ángeli Dei. Et ad Ángelos quidem dicit : Qui facit Ángelos suos spíritus, et minístros suos flammam ignis. Ad Fílium autem : Thronus tuus, Deus, in sǽculum sǽculi : virga æquitátis, virga regni tui. Dilexísti iustítiam, et odísti iniquitátem : proptérea unxit te Deus, Deus tuus, óleo exsultatiónis præ particípibus tuis. Et : Tu in princípio, Dómine, terram fundásti : et ópera mánuum tuárum sunt cæli. Ipsi períbunt, tu autem permanébis ; et omnes ut vestiméntum veteráscent : et velut amíctum mutábis eos, et mutabúntur : tu autem idem ipse es, et anni tui non defícient.',
      fr: 'Après avoir, à bien des reprises et de bien des manières, parlé autrefois à nos pères par les prophètes, Dieu, dans ces derniers temps, nous a parlé par le Fils, qu’il a établi héritier de toutes choses, par lequel aussi il a fait les mondes ; et qui, étant la splendeur de sa gloire, et l’empreinte de sa substance, et soutenant toutes choses par la parole de sa puissance, après avoir opéré la purification des péchés, s’est assis à la droite de la Majesté, au plus haut des cieux ; devenu d’autant supérieur aux anges, qu’il a hérité d’un nom plus excellent que le leur. Car auquel des anges a-t-il jamais dit : Tu es mon Fils, je t’ai engendré aujourd’hui ? Et encore : Je serai son Père et il sera mon Fils ? Et de nouveau, lorsqu’il introduit son premier-né dans le monde, il dit : Que tous les anges de Dieu l’adorent. À la vérité, quant aux anges, il dit : Celui qui fait de ses anges des vents, et de ses ministres une flamme de feu ; mais, quant au Fils : Ton trône, ô Dieu, est dans les siècles des siècles ; le sceptre de ton règne est un sceptre d’équité. Tu as aimé la justice, et tu as haï l’injustice ; c’est pourquoi, ô Dieu, ton Dieu t’a oint d’une huile d’allégresse, de préférence à tes compagnons. Et encore : C’est vous, Seigneur, qui, au commencement, avez fondé la terre, et les cieux sont l’ouvrage de vos mains. Ils périront, mais vous demeurerez ; et tous ils vieilliront comme un vêtement, et vous les changerez comme un manteau, et ils seront changés ; mais vous, vous êtes le même, et vos années ne finiront pas.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 97, 3-4 et 2',
      la: 'Vidérunt omnes fines terræ salutáre Dei nostri : iubiláte Deo, omnis terra.\n℣. Notum fecit Dóminus salutáre suum : ante conspéctum géntium revelávit iustítiam suam.',
      fr: 'Toutes les extrémités de la terre ont vu le salut de notre Dieu ; acclamez Dieu, toute la terre.\n℣. Le Seigneur a fait connaître son salut ; aux yeux des nations il a révélé sa justice.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      la: 'Allelúia, allelúia.\n℣. Dies sanctificátus illúxit nobis : veníte, gentes, et adoráte Dóminum : quia hódie descéndit lux magna super terram. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Un jour sanctifié a brillé pour nous ; venez, nations, et adorez le Seigneur, car aujourd’hui une grande lumière est descendue sur la terre. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Jean 1, 1-14',
      titre_la: 'Inítium sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Commencement du saint Évangile selon saint Jean.',
      la: 'In princípio erat Verbum, et Verbum erat apud Deum, et Deus erat Verbum. Hoc erat in princípio apud Deum. Ómnia per ipsum facta sunt : et sine ipso factum est nihil, quod factum est : in ipso vita erat, et vita erat lux hóminum : et lux in ténebris lucet, et ténebræ eam non comprehendérunt. Fuit homo missus a Deo, cui nomen erat Ioánnes. Hic venit in testimónium, ut testimónium perhibéret de lúmine, ut omnes créderent per illum. Non erat ille lux, sed ut testimónium perhibéret de lúmine. Erat lux vera, quæ illúminat omnem hóminem veniéntem in hunc mundum. In mundo erat, et mundus per ipsum factus est, et mundus eum non cognóvit. In própria venit, et sui eum non recepérunt. Quotquot autem recepérunt eum, dedit eis potestátem fílios Dei fíeri, his, qui credunt in nómine eius : qui non ex sanguínibus, neque ex voluntáte carnis, neque ex voluntáte viri, sed ex Deo nati sunt. ({Hic genuflectitur}) Et Verbum caro factum est, et habitávit in nobis : et vídimus glóriam eius, glóriam quasi Unigéniti a Patre, plenum grátiæ et veritátis.',
      fr: 'Au commencement était le Verbe, et le Verbe était avec Dieu, et le Verbe était Dieu. Il était au commencement avec Dieu. Toutes choses ont été faites par lui, et rien de ce qui a été fait n’a été fait sans lui. En lui était la vie, et la vie était la lumière des hommes ; et la lumière luit dans les ténèbres, et les ténèbres ne l’ont pas saisie. Il y eut un homme envoyé de Dieu, dont le nom était Jean. Il vint pour servir de témoin, pour rendre témoignage à la lumière, afin que tous crussent par lui. Il n’était pas la lumière, mais il vint pour rendre témoignage à la lumière. C’était la vraie lumière, qui éclaire tout homme venant en ce monde. Il était dans le monde, et le monde a été fait par lui, et le monde ne l’a pas connu. Il est venu chez lui, et les siens ne l’ont pas reçu. Mais, à tous ceux qui l’ont reçu, il a donné le pouvoir de devenir enfants de Dieu ; à ceux qui croient en son nom, qui ne sont pas nés du sang, ni de la volonté de la chair, ni de la volonté de l’homme, mais de Dieu. ({On fléchit le genou}) Et le Verbe a été fait chair, et il a habité parmi nous ; et nous avons vu sa gloire, gloire comme du Fils unique venu du Père, plein de grâce et de vérité.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 88, 12 et 15',
      la: 'Tui sunt cæli, et tua est terra : orbem terrárum, et plenitúdinem eius tu fundásti : iustítia et iudícium præparátio sedis tuæ.',
      fr: 'À vous sont les cieux, et à vous est la terre ; le globe de la terre et tout ce qu’il contient, c’est vous qui l’avez fondé ; la justice et le jugement sont l’appui de votre trône.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Obláta, Dómine, múnera, nova Unigéniti tui Nativitáte sanctífica : nosque a peccatórum nostrórum máculis emúnda.',
      fr: 'Sanctifiez, Seigneur, par la nouvelle Nativité de votre Fils unique, les dons qui vous sont offerts, et purifiez-nous des souillures de nos péchés.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communicantes: {
      rubrique: 'Le prêtre continue comme à l’Ordinaire, à partir de *sed et beáti Ioseph*.',
      la: 'Communicántes, et diem sacratíssimum celebrántes, quo beátæ Maríæ intemeráta virgínitas huic mundo édidit Salvatórem : sed et memóriam venerántes, in primis eiúsdem gloriósæ semper Vírginis Maríæ, Genetrícis eiúsdem Dei et Dómini nostri Iesu Christi :',
      fr: 'Unis dans une même communion, et célébrant le jour très saint où la virginité sans tache de la bienheureuse Marie a donné au monde le Sauveur, nous vénérons d’abord la mémoire de cette même glorieuse Marie toujours Vierge, Mère de ce même Jésus-Christ, notre Dieu et Seigneur,',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 97, 3',
      la: 'Vidérunt omnes fines terræ salutáre Dei nostri.',
      fr: 'Toutes les extrémités de la terre ont vu le salut de notre Dieu.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Præsta, quǽsumus, omnípotens Deus : ut natus hódie Salvátor mundi, sicut divínæ nobis generatiónis est auctor ; ita et immortalitátis sit ipse largítor :',
      fr: 'Faites, nous vous en prions, Dieu tout-puissant, que le Sauveur du monde, né aujourd’hui, qui est pour nous l’auteur d’une naissance divine, nous accorde aussi lui-même l’immortalité.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'dimanche-octave-noel',
    titre_la: 'Domínica infra octávam Nativitátis Dómini',
    titre_fr: 'Dimanche dans l’octave de Noël',
    preface: 'nativite',
    introit: {
      reference: 'Sagesse 18, 14-15 ; Psaume 92, 1',
      la: 'Dum médium siléntium tenérent ómnia, et nox in suo cursu médium iter habéret, omnípotens sermo tuus, Dómine, de cælis a regálibus sédibus venit.\nPs. Dóminus regnávit, decórem indútus est : indútus est Dóminus fortitúdinem, et præcínxit se.\n℣. Glória Patri.',
      fr: 'Tandis qu’un profond silence enveloppait toutes choses, et que la nuit, dans sa course, était au milieu de son chemin, votre parole toute-puissante, Seigneur, vint des cieux, du trône royal.\nPs. Le Seigneur règne, il s’est revêtu de beauté ; le Seigneur s’est revêtu de force, et il s’est ceint.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Omnípotens sempitérne Deus, dírige actus nostros in beneplácito tuo : ut in nómine dilécti Fílii tui mereámur bonis opéribus abundáre :',
      fr: 'Dieu tout-puissant et éternel, dirigez nos actions selon votre bon plaisir, afin qu’au nom de votre Fils bien-aimé nous méritions d’abonder en bonnes œuvres.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Galates 4, 1-7',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Gálatas.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Galates.',
      la: 'Fratres : Quanto témpore heres párvulus est, nihil differt a servo, cum sit dóminus ómnium : sed sub tutóribus et actóribus est usque ad præfinítum tempus a patre : ita et nos cum essémus párvuli, sub eleméntis mundi erámus serviéntes. At ubi venit plenitúdo témporis, misit Deus Fílium suum, factum ex mulíere, factum sub lege, ut eos, qui sub lege erant, redímeret, ut adoptiónem filiórum reciperémus. Quóniam autem estis fílii, misit Deus Spíritum Fílii sui in corda vestra, clamántem : Abba, Pater. Ítaque iam non est servus, sed fílius : quod si fílius, et heres per Deum.',
      fr: 'Mes frères, tant que l’héritier est enfant, il ne diffère en rien d’un esclave, quoiqu’il soit le maître de tout ; mais il est sous des tuteurs et des curateurs, jusqu’au temps marqué par le père. Ainsi nous-mêmes, lorsque nous étions enfants, nous étions sous l’esclavage des rudiments du monde. Mais, lorsque fut venue la plénitude des temps, Dieu a envoyé son Fils, formé d’une femme, assujetti à la loi, pour qu’il rachetât ceux qui étaient sous la loi, pour que nous reçussions l’adoption des fils. Et parce que vous êtes fils, Dieu a envoyé dans vos cœurs l’Esprit de son Fils, qui crie : Abba, Père ! Ainsi, nul n’est plus esclave, mais fils. S’il est fils, il est aussi héritier par la grâce de Dieu.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 44, 3 et 2',
      la: 'Speciósus forma præ fíliis hóminum : diffúsa est grátia in lábiis tuis.\n℣. Eructávit cor meum verbum bonum, dico ego ópera mea Regi : lingua mea cálamus scribæ, velóciter scribéntis.',
      fr: 'Vous êtes le plus beau des enfants des hommes ; la grâce est répandue sur vos lèvres.\n℣. De mon cœur a jailli une bonne parole ; je dis mes œuvres au Roi ; ma langue est le roseau du scribe qui écrit rapidement.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: { renvoi: 'noel-aurore' },
    evangile: {
      reference: 'Luc 2, 33-40',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Erat Ioseph et María mater Iesu, mirántes super his quæ dicebántur de illo. Et benedíxit illis Símeon, et dixit ad Maríam matrem eius : Ecce, pósitus est hic in ruínam, et in resurrectiónem multórum in Israël : et in signum cui contradicétur : et tuam ipsíus ánimam pertransíbit gládius, ut reveléntur ex multis córdibus cogitatiónes. Et erat Anna prophetíssa, fília Phánuel, de tribu Aser : hæc procésserat in diébus multis, et víxerat cum viro suo annis septem a virginitáte sua. Et hæc vídua usque ad annos octogínta quátuor : quæ non discedébat de templo, ieiúniis et obsecratiónibus sérviens nocte ac die. Et hæc, ipsa hora supervéniens, confitebátur Dómino, et loquebátur de illo ómnibus, qui exspectábant redemptiónem Israël. Et ut perfecérunt ómnia secúndum legem Dómini, revérsi sunt in Galilǽam in civitátem suam Názareth. Puer autem crescébat, et confortabátur, plenus sapiéntia : et grátia Dei erat in illo.',
      fr: 'En ce temps-là, Joseph et Marie, mère de Jésus, étaient dans l’admiration des choses qu’on disait de lui. Et Siméon les bénit, et dit à Marie sa mère : Voici que cet enfant est établi pour la ruine et pour la résurrection d’un grand nombre en Israël, et comme un signe qui excitera la contradiction, et, à vous-même, un glaive vous percera l’âme, afin que les pensées de cœurs nombreux soient dévoilées. Il y avait aussi une prophétesse, Anne, fille de Phanuel, de la tribu d’Aser ; elle était très avancée en âge, et elle avait vécu sept ans avec son mari depuis sa virginité. Elle était veuve alors, et âgée de quatre-vingt-quatre ans ; elle ne s’éloignait pas du temple, servant Dieu jour et nuit dans les jeûnes et les prières. Elle aussi, étant survenue à cette même heure, elle louait le Seigneur, et parlait de lui à tous ceux qui attendaient la rédemption d’Israël. Après qu’ils eurent tout accompli selon la loi du Seigneur, ils retournèrent en Galilée, à Nazareth, leur ville. Cependant l’enfant croissait et se fortifiait, rempli de sagesse, et la grâce de Dieu était en lui.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: { renvoi: 'noel-aurore' },
    secrete: {
      la: 'Concéde, quǽsumus, omnípotens Deus : ut óculis tuæ maiestátis munus oblátum, et grátiam nobis piæ devotiónis obtíneat, et efféctum beátæ perennitátis acquírat.',
      fr: 'Accordez, nous vous en prions, Dieu tout-puissant, que le don offert aux yeux de votre majesté nous obtienne la grâce d’une pieuse dévotion et nous acquière la possession de l’éternité bienheureuse.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communicantes: { renvoi: 'noel-jour' },
    communion: {
      reference: 'Matthieu 2, 20',
      la: 'Tolle púerum, et matrem eius, et vade in terram Israël : defúncti sunt enim, qui quærébant ánimam púeri.',
      fr: 'Prends l’enfant et sa mère, et va dans la terre d’Israël, car ceux qui en voulaient à la vie de l’enfant sont morts.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Per huius, Dómine, operatiónem mystérii, et vítia nostra purgéntur, et iusta desidéria compleántur.',
      fr: 'Par l’action de ce mystère, Seigneur, que nos vices soient purifiés et nos justes désirs accomplis.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '12-26-saint-etienne',
    titre_la: 'S. Stéphani Protomártyris',
    titre_fr: 'Saint Étienne, premier martyr',
    station: 'à Saint-Étienne, sur le Célius',
    preface: 'nativite',
    introit: {
      reference: 'Psaume 118, 23, 86 et 23 ; Psaume 118, 1',
      la: 'Sedérunt príncipes, et advérsum me loquebántur : et iníqui persecúti sunt me : ádiuva me, Dómine Deus meus, quia servus tuus exercebátur in tuis iustificatiónibus.\nPs. Beáti immaculáti in via, qui ámbulant in lege Dómini.\n℣. Glória Patri.',
      fr: 'Les princes se sont assis, et ils parlaient contre moi ; et les méchants m’ont persécuté : aidez-moi, Seigneur mon Dieu, car votre serviteur s’exerçait dans vos préceptes.\nPs. Heureux ceux qui sont sans tache dans leur voie, qui marchent dans la loi du Seigneur.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Da nobis, quǽsumus, Dómine, imitári quod cólimus : ut discámus et inimícos dilígere ; quia eius natalítia celebrámus, qui novit étiam pro persecutóribus exoráre Dóminum nostrum Iesum Christum Fílium tuum :',
      fr: 'Accordez-nous, nous vous en prions, Seigneur, d’imiter ce que nous honorons, afin que nous apprenions à aimer même nos ennemis, puisque nous célébrons la naissance au ciel de celui qui sut implorer, pour ses persécuteurs mêmes, Notre-Seigneur Jésus-Christ, votre Fils.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Actes des Apôtres 6, 8-10 ; 7, 54-59',
      titre_la: 'Léctio Actuum Apostolórum.',
      titre_fr: 'Lecture des Actes des Apôtres.',
      la: 'In diébus illis : Stéphanus, plenus grátia et fortitúdine, faciébat prodígia et signa magna in pópulo. Surrexérunt autem quidam de synagóga, quæ appellátur Libertinórum, et Cyrenénsium, et Alexandrinórum, et eórum qui erant a Cilícia, et Ásia, disputántes cum Stéphano : et non póterant resístere sapiéntiæ et Spirítui, qui loquebátur. Audiéntes autem hæc, dissecabántur córdibus suis, et stridébant déntibus in eum. Cum autem esset Stéphanus plenus Spíritu Sancto, inténdens in cælum, vidit glóriam Dei, et Iesum stantem a dextris Dei. Et ait : Ecce, vídeo cælos apértos, et Fílium hóminis stantem a dextris Dei. Exclamántes autem voce magna continuérunt aures suas, et ímpetum fecérunt unanímiter in eum. Et eiciéntes eum extra civitátem, lapidábant : et testes deposuérunt vestiménta sua secus pedes adulescéntis, qui vocabátur Saulus. Et lapidábant Stéphanum invocántem, et dicéntem : Dómine Iesu, súscipe spíritum meum. Pósitis autem génibus clamávit voce magna, dicens : Dómine, ne státuas illis hoc peccátum. Et cum hoc dixísset, obdormívit in Dómino.',
      fr: 'En ces jours-là, Étienne, plein de grâce et de force, faisait de grands prodiges et de grands miracles parmi le peuple. Mais quelques-uns de la synagogue dite des Affranchis, des Cyrénéens, des Alexandrins, et de ceux qui étaient de Cilicie et d’Asie, se levèrent contre Étienne, et disputaient avec lui ; et ils ne pouvaient résister à la sagesse, et à l’Esprit qui parlait en lui. En entendant ces paroles, ils frémissaient de rage dans leurs cœurs, et ils grinçaient des dents contre lui. Mais comme il était plein du Saint-Esprit, levant les yeux au ciel, il vit la gloire de Dieu, et Jésus qui était debout à la droite de Dieu ; et il dit : Voici que je vois les cieux ouverts, et le Fils de l’homme debout à la droite de Dieu. Alors, poussant de grands cris, ils se bouchèrent les oreilles, et se précipitèrent tous ensemble sur lui. Et l’ayant entraîné hors de la ville, ils le lapidaient ; et les témoins déposèrent leurs vêtements aux pieds d’un jeune homme appelé Saul. Et ils lapidaient Étienne, qui priait et disait : Seigneur Jésus, recevez mon esprit. Et s’étant mis à genoux, il cria à haute voix : Seigneur, ne leur imputez pas ce péché. Et quand il eut dit cela, il s’endormit dans le Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 118, 23 et 86 ; Psaume 6, 5',
      la: 'Sedérunt príncipes, et advérsum me loquebántur : et iníqui persecúti sunt me.\n℣. Ádiuva me, Dómine Deus meus : salvum me fac propter misericórdiam tuam.',
      fr: 'Les princes se sont assis, et ils parlaient contre moi ; et les méchants m’ont persécuté.\n℣. Aidez-moi, Seigneur mon Dieu ; sauvez-moi à cause de votre miséricorde.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Actes des Apôtres 7, 56',
      la: 'Allelúia, allelúia.\n℣. Vídeo cælos apértos, et Iesum stantem a dextris virtútis Dei. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Je vois les cieux ouverts, et Jésus debout à la droite de la puissance de Dieu. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 23, 34-39',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dicébat Iesus scribis et pharisǽis : Ecce, ego mitto ad vos prophétas, et sapiéntes, et scribas, et ex illis occidétis et crucifigétis, et ex eis flagellábitis in synagógis vestris, et persequémini de civitáte in civitátem : ut véniat super vos omnis sanguis iustus, qui effúsus est super terram, a sánguine Abel iusti usque ad sánguinem Zacharíæ, fílii Barachíæ, quem occidístis inter templum et altáre. Amen dico vobis, vénient hæc ómnia super generatiónem istam. Ierúsalem, Ierúsalem, quæ occídis prophétas, et lápidas eos, qui ad te missi sunt, quóties vólui congregáre fílios tuos, quemádmodum gallína cóngregat pullos suos sub alas, et noluísti ? Ecce, relinquétur vobis domus vestra desérta. Dico enim vobis, non me vidébitis ámodo, donec dicátis : Benedíctus, qui venit in nómine Dómini.',
      fr: 'En ce temps-là, Jésus disait aux scribes et aux pharisiens : Voici que je vous envoie des prophètes, et des sages, et des scribes ; et vous tuerez et crucifierez les uns, et vous flagellerez les autres dans vos synagogues, et vous les persécuterez de ville en ville, afin que retombe sur vous tout le sang innocent qui a été répandu sur la terre, depuis le sang d’Abel le juste, jusqu’au sang de Zacharie, fils de Barachie, que vous avez tué entre le temple et l’autel. En vérité, je vous le dis, toutes ces choses retomberont sur cette génération. Jérusalem, Jérusalem, qui tues les prophètes, et qui lapides ceux qui te sont envoyés, combien de fois ai-je voulu rassembler tes enfants, comme une poule rassemble ses petits sous ses ailes, et tu ne l’as pas voulu ! Voici que votre maison vous sera laissée déserte. Car je vous le dis, vous ne me verrez plus désormais, jusqu’à ce que vous disiez : Béni soit celui qui vient au nom du Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Actes des Apôtres 6, 5 ; 7, 59',
      la: 'Elegérunt Apóstoli Stéphanum Levítam, plenum fide et Spíritu Sancto : quem lapidavérunt Iudǽi orántem, et dicéntem : Dómine Iesu, áccipe spíritum meum, allelúia.',
      fr: 'Les Apôtres choisirent Étienne, lévite, plein de foi et du Saint-Esprit ; les Juifs le lapidèrent, tandis qu’il priait et disait : Seigneur Jésus, recevez mon esprit, alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Súscipe, Dómine, múnera pro tuórum commemoratióne Sanctórum : ut, sicut illos pássio gloriósos effécit ; ita nos devótio reddat innócuos.',
      fr: 'Recevez, Seigneur, ces dons en mémoire de vos Saints ; afin que, de même que leur passion les a rendus glorieux, ainsi notre dévotion nous rende innocents.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communicantes: { renvoi: 'noel-jour' },
    communion: {
      reference: 'Actes des Apôtres 7, 56 et 59-60',
      la: 'Vídeo cælos apértos, et Iesum stantem a dextris virtútis Dei : Dómine Iesu, áccipe spíritum meum, et ne státuas illis hoc peccátum.',
      fr: 'Je vois les cieux ouverts, et Jésus debout à la droite de la puissance de Dieu : Seigneur Jésus, recevez mon esprit, et ne leur imputez pas ce péché.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Auxiliéntur nobis, Dómine, sumpta mystéria : et, intercedénte beáto Stéphano Mártyre tuo, sempitérna protectióne confírment.',
      fr: 'Que les mystères que nous avons reçus nous soient en aide, Seigneur ; et que, par l’intercession du bienheureux Étienne, votre Martyr, ils nous affermissent par une protection éternelle.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '12-28-saints-innocents',
    titre_la: 'Ss. Innocéntium Mártyrum',
    titre_fr: 'Saints Innocents, martyrs',
    station: 'à Saint-Paul',
    preface: 'nativite',
    introit: {
      reference: 'Psaume 8, 3 ; Psaume 8, 2',
      la: 'Ex ore infántium, Deus, et lacténtium perfecísti laudem propter inimícos tuos.\nPs. Dómine Dóminus noster : quam admirábile est nomen tuum in univérsa terra !\n℣. Glória Patri.',
      fr: 'De la bouche des petits enfants et de ceux qui sont à la mamelle, ô Dieu, vous avez tiré une louange parfaite, à cause de vos ennemis.\nPs. Seigneur, notre Seigneur, que votre nom est admirable dans toute la terre !\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, cuius hodiérna die præcónium Innocéntes Mártyres non loquéndo, sed moriéndo conféssi sunt : ómnia in nobis vitiórum mala mortífica ; ut fidem tuam, quam lingua nostra lóquitur, étiam móribus vita fateátur.',
      fr: 'Ô Dieu, dont les Innocents Martyrs ont en ce jour proclamé la louange, non par leurs paroles, mais par leur mort, faites mourir en nous tous les maux des vices, afin que notre vie confesse aussi par ses mœurs votre foi, que notre langue proclame.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Apocalypse 14, 1-5',
      titre_la: 'Léctio libri Apocalýpsis beáti Ioánnis Apóstoli.',
      titre_fr: 'Lecture du livre de l’Apocalypse du bienheureux apôtre Jean.',
      la: 'In diébus illis : Vidi supra montem Sion Agnum stantem, et cum eo centum quadragínta quátuor mília, habéntes nomen eius, et nomen Patris eius scriptum in fróntibus suis. Et audívi vocem de cælo, tamquam vocem aquárum multárum, et tamquam vocem tonítrui magni : et vocem, quam audívi, sicut citharœdórum citharizántium in cítharis suis. Et cantábant quasi cánticum novum ante sedem, et ante quátuor animália, et senióres : et nemo póterat dícere cánticum, nisi illa centum quadragínta quátuor mília, qui empti sunt de terra. Hi sunt, qui cum muliéribus non sunt coinquináti : vírgines enim sunt. Hi sequúntur Agnum, quocúmque íerit. Hi empti sunt ex homínibus primítiæ Deo, et Agno : et in ore eórum non est invéntum mendácium : sine mácula enim sunt ante thronum Dei.',
      fr: 'En ces jours-là, je regardai, et voici, l’Agneau se tenait sur la montagne de Sion, et avec lui cent quarante-quatre mille personnes, qui avaient son nom et le nom de son Père écrit sur leur front. Et j’entendis une voix qui venait du ciel semblable au bruit de grandes eaux, et semblable au bruit d’un grand tonnerre ; et la voix que j’entendis était comme celle de harpistes qui jouent de leurs harpes. Ils chantaient comme un cantique nouveau devant le trône, et devant les quatre animaux et les vieillards ; et personne ne pouvait chanter ce cantique, si ce n’est ces cent quarante-quatre mille qui ont été rachetés de la terre. Ceux-là ne se sont pas souillés avec des femmes, car ils sont vierges. Ceux-là suivent l’Agneau partout où il va. Ceux-là ont été rachetés d’entre les hommes comme prémices pour Dieu et pour l’Agneau, et dans leur bouche il ne s’est pas trouvé de mensonge, car ils sont sans tache devant le trône de Dieu.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 123, 7-8',
      la: 'Ánima nostra, sicut passer, erépta est de láqueo venántium.\n℣. Láqueus contrítus est, et nos liberáti sumus : adiutórium nostrum in nómine Dómini, qui fecit cælum et terram.',
      fr: 'Notre âme, comme un passereau, a été arrachée au filet des chasseurs.\n℣. Le filet a été rompu, et nous avons été délivrés ; notre secours est dans le nom du Seigneur, qui a fait le ciel et la terre.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 112, 1',
      la: 'Allelúia, allelúia.\n℣. Laudáte, púeri, Dóminum, laudáte nomen Dómini. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Louez le Seigneur, enfants, louez le nom du Seigneur. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 2, 13-18',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Ángelus Dómini appáruit in somnis Ioseph, dicens : Surge, et áccipe púerum, et matrem eius, et fuge in Ægýptum, et esto ibi usque dum dicam tibi. Futúrum est enim, ut Heródes quærat púerum ad perdéndum eum. Qui consúrgens accépit púerum, et matrem eius nocte, et secéssit in Ægýptum : et erat ibi usque ad óbitum Heródis : ut adimplerétur quod dictum est a Dómino per Prophétam dicéntem : Ex Ægýpto vocávi Fílium meum. Tunc Heródes videns quóniam illúsus esset a Magis, irátus est valde, et mittens occídit omnes púeros, qui erant in Béthlehem, et in ómnibus fínibus eius, a bimátu et infra, secúndum tempus quod exquisíerat a Magis. Tunc adimplétum est quod dictum est per Ieremíam prophétam dicéntem : Vox in Rama audíta est, plorátus, et ululátus multus : Rachel plorans fílios suos, et nóluit consolári, quia non sunt.',
      fr: 'En ce temps-là, un ange du Seigneur apparut en songe à Joseph, disant : Lève-toi, prends l’enfant et sa mère, et fuis en Égypte, et restes-y jusqu’à ce que je te parle ; car il arrivera qu’Hérode cherchera l’enfant pour le faire mourir. Joseph s’étant levé, prit l’enfant et sa mère durant la nuit, et se retira en Égypte. Et il y resta jusqu’à la mort d’Hérode, afin que s’accomplît ce que le Seigneur avait dit par le prophète, en ces termes : J’ai rappelé mon fils d’Égypte. Alors Hérode, voyant qu’il avait été joué par les Mages, entra dans une grande colère ; et il envoya tuer tous les enfants qui étaient à Bethléem et dans tous ses environs, depuis l’âge de deux ans et au-dessous, selon le temps dont il s’était enquis auprès des Mages. Alors s’accomplit ce qui avait été dit par le prophète Jérémie, en ces termes : Une voix a été entendue à Rama, des pleurs et de grandes lamentations ; c’est Rachel pleurant ses enfants, et elle n’a pas voulu être consolée, parce qu’ils ne sont plus.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 123, 7',
      la: 'Ánima nostra, sicut passer, erépta est de láqueo venántium : láqueus contrítus est, et nos liberáti sumus.',
      fr: 'Notre âme, comme un passereau, a été arrachée au filet des chasseurs ; le filet a été rompu, et nous avons été délivrés.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Sanctórum tuórum, Dómine, nobis pia non desit orátio : quæ et múnera nostra concíliet, et tuam nobis indulgéntiam semper obtíneat.',
      fr: 'Que la pieuse prière de vos Saints ne nous manque pas, Seigneur : qu’elle rende nos dons agréables, et qu’elle nous obtienne toujours votre indulgence.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communicantes: { renvoi: 'noel-jour' },
    communion: {
      reference: 'Matthieu 2, 18',
      la: 'Vox in Rama audíta est, plorátus, et ululátus : Rachel plorans fílios suos, et nóluit consolári, quia non sunt.',
      fr: 'Une voix a été entendue à Rama, des pleurs et des lamentations : c’est Rachel qui pleure ses fils, et elle n’a pas voulu être consolée, parce qu’ils ne sont plus.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Votíva, Dómine, dona percépimus : quæ Sanctórum nobis précibus, et præséntis, quǽsumus, vitæ páriter et ætérnæ tríbue conférre subsídium.',
      fr: 'Nous avons reçu, Seigneur, les dons offerts selon nos vœux ; faites, nous vous en prions, que, par les prières des Saints, ils nous procurent un secours pour la vie présente et pour la vie éternelle.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'jours-octave-noel',
    titre_la: 'Diébus infra octávam Nativitátis Dómini',
    titre_fr: 'Jours dans l’octave de Noël',
    preface: 'nativite',
    introit: { renvoi: 'noel-jour' },
    collecte: { renvoi: 'noel-jour' },
    epitre: { renvoi: 'noel-aurore' },
    graduel: { renvoi: 'noel-jour' },
    alleluia: { renvoi: 'noel-jour' },
    evangile: { renvoi: 'noel-aurore' },
    offertoire: { renvoi: 'noel-jour' },
    secrete: { renvoi: 'noel-jour' },
    communicantes: { renvoi: 'noel-jour' },
    communion: { renvoi: 'noel-jour' },
    postcommunion: { renvoi: 'noel-jour' }
  },
  {
    code: 'octave-noel',
    titre_la: 'In Octáva Nativitátis Dómini',
    titre_fr: 'Octave de Noël (1er janvier)',
    station: 'à Sainte-Marie-du-Transtévère',
    preface: 'nativite',
    rubrique: 'Aux féries du 2 au 5 janvier, on dit la messe comme le 1er janvier, avec le *Glória* et la préface de la Nativité, sans le *Credo* ni le *Communicántes* propre.',
    introit: { renvoi: 'noel-jour' },
    collecte: {
      la: 'Deus, qui salútis ætérnæ beátæ Maríæ Virginitáte fecúnda, humáno géneri prǽmia præstitísti : tríbue, quǽsumus ; ut ipsam pro nobis intercédere sentiámus, per quam merúimus auctórem vitæ suscípere, Dóminum nostrum Iesum Christum Fílium tuum :',
      fr: 'Ô Dieu, qui, par la virginité féconde de la bienheureuse Marie, avez procuré au genre humain les récompenses du salut éternel, accordez-nous, nous vous en prions, de sentir qu’elle intercède pour nous, elle par qui nous avons mérité de recevoir l’auteur de la vie, Notre-Seigneur Jésus-Christ, votre Fils.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: { renvoi: 'noel-nuit' },
    graduel: { renvoi: 'noel-jour' },
    alleluia: {
      reference: 'Hébreux 1, 1-2',
      la: 'Allelúia, allelúia.\n℣. Multifárie olim Deus loquens pátribus in prophétis, novíssime diébus istis locútus est nobis in Fílio. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Après avoir autrefois, de bien des manières, parlé à nos pères par les prophètes, Dieu, en ces derniers jours, nous a parlé par son Fils. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Luc 2, 21',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Postquam consummáti sunt dies octo, ut circumciderétur puer : vocátum est nomen eius Iesus, quod vocátum est ab Ángelo priúsquam in útero conciperétur.',
      fr: 'En ce temps-là, le huitième jour, auquel l’enfant devait être circoncis, étant arrivé, on lui donna le nom de Jésus, que l’ange avait indiqué avant qu’il fût conçu dans le sein de sa mère.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: { renvoi: 'noel-jour' },
    secrete: {
      la: 'Munéribus nostris, quǽsumus, Dómine, precibúsque suscéptis : et cæléstibus nos munda mystériis, et cleménter exáudi.',
      fr: 'Après avoir reçu, nous vous en prions, Seigneur, nos dons et nos prières, purifiez-nous par les mystères célestes, et exaucez-nous avec clémence.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communicantes: { renvoi: 'noel-jour' },
    communion: { renvoi: 'noel-jour' },
    postcommunion: {
      la: 'Hæc nos commúnio, Dómine, purget a crímine : et, intercedénte beáta Vírgine Dei Genetríce María, cæléstis remédii fáciat esse consórtes.',
      fr: 'Que cette communion, Seigneur, nous purifie de nos fautes ; et que, par l’intercession de la bienheureuse Vierge Marie, Mère de Dieu, elle nous fasse participer au remède céleste.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'nom-de-jesus',
    titre_la: 'Sanctíssimi Nóminis Iesu',
    titre_fr: 'Très Saint Nom de Jésus',
    preface: 'nativite',
    rubrique: 'Cette fête se célèbre le dimanche qui tombe du 2 au 5 janvier ou, à défaut de ce dimanche, le 2 janvier.',
    introit: {
      reference: 'Philippiens 2, 10-11 ; Psaume 8, 2',
      la: 'In nómine Iesu omne genu flectátur, cæléstium, terréstrium, et infernórum : et omnis lingua confiteátur, quia Dóminus Iesus Christus in glória est Dei Patris.\nPs. Dómine Dóminus noster, quam admirábile est nomen tuum in univérsa terra !\n℣. Glória Patri.',
      fr: 'Qu’au nom de Jésus tout genou fléchisse, au ciel, sur la terre et dans les enfers ; et que toute langue confesse que le Seigneur Jésus-Christ est dans la gloire de Dieu le Père.\nPs. Seigneur, notre Seigneur, que votre nom est admirable dans toute la terre !\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui unigénitum Fílium tuum constituísti humáni géneris Salvatórem, et Iesum vocári iussísti : concéde propítius ; ut, cuius sanctum nomen venerámur in terris, eius quoque aspéctu perfruámur in cælis.',
      fr: 'Ô Dieu, qui avez établi votre Fils unique Sauveur du genre humain, et avez ordonné qu’il fût appelé Jésus, accordez-nous, dans votre bonté, qu’en vénérant son saint nom sur la terre, nous jouissions aussi de sa vue dans les cieux.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Actes des Apôtres 4, 8-12',
      titre_la: 'Léctio Actuum Apostolórum.',
      titre_fr: 'Lecture des Actes des Apôtres.',
      la: 'In diébus illis : Petrus replétus Spíritu Sancto, dixit : Príncipes pópuli, et senióres, audíte : Si nos hódie diiudicámur in benefácto hóminis infírmi, in quo iste salvus factus est, notum sit ómnibus vobis, et omni plebi Israël : quia in nómine Dómini nostri Iesu Christi Nazaréni, quem vos crucifixístis, quem Deus suscitávit a mórtuis, in hoc iste astat coram vobis sanus. Hic est lapis, qui reprobátus est a vobis ædificántibus : qui factus est in caput ánguli : et non est in álio áliquo salus. Nec enim áliud nomen est sub cælo datum homínibus, in quo opórteat nos salvos fíeri.',
      fr: 'En ces jours-là, Pierre, rempli du Saint-Esprit, leur dit : Princes du peuple et anciens, écoutez. Puisque aujourd’hui nous sommes jugés pour avoir fait du bien à un homme infirme, et qu’on nous demande comment il a été guéri, qu’il soit connu de vous tous, et de tout le peuple d’Israël, que c’est par le nom de notre Seigneur Jésus-Christ de Nazareth, que vous avez crucifié, et que Dieu a ressuscité des morts ; c’est par lui que cet homme se tient guéri devant vous. C’est lui qui est la pierre rejetée par vous les constructeurs, et qui est devenue la pierre de l’angle, et il n’y a de salut en aucun autre : car aucun autre nom sous le ciel n’a été donné aux hommes, par lequel nous devions être sauvés.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 105, 47 ; Isaïe 63, 16',
      la: 'Salvos fac nos, Dómine Deus noster, et cóngrega nos de natiónibus : ut confiteámur nómini sancto tuo, et gloriémur in glória tua.\n℣. Tu, Dómine, pater noster, et redémptor noster : a sǽculo nomen tuum.',
      fr: 'Sauvez-nous, Seigneur notre Dieu, et rassemblez-nous du milieu des nations, afin que nous rendions gloire à votre saint nom, et que nous nous glorifiions dans votre gloire.\n℣. Vous êtes, Seigneur, notre père et notre rédempteur : votre nom est de toute éternité.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 144, 21',
      la: 'Allelúia, allelúia.\n℣. Laudem Dómini loquétur os meum, et benedícat omnis caro nomen sanctum eius. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Ma bouche dira la louange du Seigneur, et que toute chair bénisse son saint nom. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: { renvoi: 'octave-noel' },
    offertoire: {
      reference: 'Psaume 85, 12 et 5',
      la: 'Confitébor tibi, Dómine Deus meus, in toto corde meo, et glorificábo nomen tuum in ætérnum : quóniam tu, Dómine, suávis et mitis es : et multæ misericórdiæ ómnibus invocántibus te, allelúia.',
      fr: 'Je vous louerai, Seigneur mon Dieu, de tout mon cœur, et je glorifierai votre nom éternellement ; car vous êtes, Seigneur, suave et doux, et d’une grande miséricorde pour tous ceux qui vous invoquent, alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Benedíctio tua, clementíssime Deus, qua omnis viget creatúra, sanctíficet, quǽsumus, hoc sacrifícium nostrum, quod ad glóriam nóminis Fílii tui, Dómini nostri Iesu Christi, offérimus tibi : ut maiestáti tuæ placére possit ad laudem, et nobis profícere ad salútem.',
      fr: 'Que votre bénédiction, Dieu très clément, par laquelle vit toute créature, sanctifie, nous vous en prions, notre sacrifice, que nous vous offrons pour la gloire du nom de votre Fils, Notre-Seigneur Jésus-Christ ; afin qu’il puisse plaire à votre majesté pour sa louange, et nous être utile pour notre salut.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 85, 9-10',
      la: 'Omnes gentes, quascúmque fecísti, vénient, et adorábunt coram te, Dómine, et glorificábunt nomen tuum : quóniam magnus es tu, et fáciens mirabília : tu es Deus solus. Allelúia.',
      fr: 'Toutes les nations que vous avez faites viendront, et elles adoreront devant vous, Seigneur, et elles glorifieront votre nom ; car vous êtes grand, et vous faites des merveilles ; vous seul êtes Dieu. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Omnípotens ætérne Deus, qui creásti et redemísti nos, réspice propítius vota nostra : et sacrifícium salutáris hóstiæ, quod in honórem nóminis Fílii tui, Dómini nostri Iesu Christi, maiestáti tuæ obtúlimus, plácido et benígno vultu suscípere dignéris ; ut grátia tua nobis infúsa, sub glorióso nómine Iesu, ætérnæ prædestinatiónis título gaudeámus nómina nostra scripta esse in cælis.',
      fr: 'Dieu tout-puissant et éternel, qui nous avez créés et rachetés, regardez avec bonté nos vœux ; et ce sacrifice de l’hostie salutaire, que nous avons offert à votre majesté en l’honneur du nom de votre Fils, Notre-Seigneur Jésus-Christ, daignez le recevoir d’un visage favorable et bienveillant ; afin que, votre grâce étant répandue en nous, nous nous réjouissions de voir nos noms inscrits dans les cieux, sous le glorieux nom de Jésus, au titre de la prédestination éternelle.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'epiphanie',
    titre_la: 'In Epiphanía Dómini',
    titre_fr: 'Épiphanie de Notre-Seigneur',
    station: 'à Saint-Pierre',
    preface: 'epiphanie',
    rubrique: 'Aux féries du 7 au 12 janvier qui précèdent le premier dimanche après l’Épiphanie, on dit la messe de l’Épiphanie ; après ce dimanche, on dit la messe du dimanche, *In excélso throno*, avec le *Glória* et la préface de l’Épiphanie, sans le *Credo* ni le *Communicántes* propre.',
    introit: {
      reference: 'Malachie 3, 1 ; 1 Paralipomènes 29, 12 ; Psaume 71, 1',
      la: 'Ecce, advénit dominátor Dóminus : et regnum in manu eius, et potéstas, et impérium.\nPs. Deus, iudícium tuum Regi da : et iustítiam tuam Fílio Regis.\n℣. Glória Patri.',
      fr: 'Voici qu’est venu le souverain Seigneur ; et la royauté est dans sa main, et la puissance, et l’empire.\nPs. Ô Dieu, donnez votre jugement au Roi, et votre justice au Fils du Roi.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui hodiérna die Unigénitum tuum géntibus stella duce revelásti : concéde propítius ; ut, qui iam te ex fide cognóvimus, usque ad contemplándam spéciem tuæ celsitúdinis perducámur.',
      fr: 'Ô Dieu, qui avez en ce jour révélé votre Fils unique aux nations par la conduite d’une étoile, accordez-nous, dans votre bonté, à nous qui vous connaissons déjà par la foi, d’être conduits jusqu’à contempler l’éclat de votre majesté.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Isaïe 60, 1-6',
      titre_la: 'Léctio Isaíæ Prophétæ.',
      titre_fr: 'Lecture du prophète Isaïe.',
      la: 'Surge, illumináre, Ierúsalem : quia venit lumen tuum, et glória Dómini super te orta est. Quia ecce, ténebræ opérient terram, et calígo pópulos : super te autem oriétur Dóminus, et glória eius in te vidébitur. Et ambulábunt gentes in lúmine tuo, et reges in splendóre ortus tui. Leva in circúitu óculos tuos, et vide : omnes isti congregáti sunt, venérunt tibi : fílii tui de longe vénient, et fíliæ tuæ de látere surgent. Tunc vidébis, et áfflues, mirábitur et dilatábitur cor tuum, quando convérsa fúerit ad te multitúdo maris, fortitúdo géntium vénerit tibi. Inundátio camelórum opériet te, dromedárii Mádian et Epha : omnes de Saba vénient, aurum et thus deferéntes, et laudem Dómino annuntiántes.',
      fr: 'Lève-toi, sois éclairée, Jérusalem, car ta lumière est venue, et la gloire du Seigneur s’est levée sur toi. Car les ténèbres couvriront la terre, et l’obscurité les peuples ; mais sur toi se lèvera le Seigneur, et l’on verra sa gloire en toi. Les nations marcheront à ta lumière, et les rois à la splendeur de ton aurore. Lève les yeux et regarde autour de toi : tous ceux-ci sont assemblés, ils viennent à toi ; tes fils viendront de loin, et tes filles surgiront de tous côtés. Alors tu verras et tu seras dans l’abondance, ton cœur s’étonnera et se dilatera, lorsque les richesses de la mer se tourneront vers toi, et que la force des nations viendra à toi. Tu seras couverte d’une foule de chameaux, des dromadaires de Madian et d’Epha ; tous viendront de Saba, apportant de l’or et de l’encens, et publiant les louanges du Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Isaïe 60, 6 et 1',
      la: 'Omnes de Saba vénient, aurum et thus deferéntes, et laudem Dómino annuntiántes.\n℣. Surge, et illumináre, Ierúsalem : quia glória Dómini super te orta est.',
      fr: 'Tous viendront de Saba, apportant l’or et l’encens, et publiant la louange du Seigneur.\n℣. Lève-toi, et sois éclairée, Jérusalem, car la gloire du Seigneur s’est levée sur toi.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Matthieu 2, 2',
      la: 'Allelúia, allelúia.\n℣. Vídimus stellam eius in Oriénte, et vénimus cum munéribus adoráre Dóminum. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Nous avons vu son étoile en Orient, et nous sommes venus avec des présents adorer le Seigneur. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 2, 1-12',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'Cum natus esset Iesus in Béthlehem Iuda in diébus Heródis regis, ecce, Magi ab Oriénte venérunt Ierosólymam, dicéntes : Ubi est qui natus est rex Iudæórum ? Vídimus enim stellam eius in Oriénte, et vénimus adoráre eum. Áudiens autem Heródes rex, turbátus est, et omnis Ierosólyma cum illo. Et cóngregans omnes príncipes sacerdótum, et scribas pópuli, sciscitabátur ab eis, ubi Christus nascerétur. At illi dixérunt ei : In Béthlehem Iudæ : sic enim scriptum est per Prophétam : Et tu, Béthlehem, terra Iuda, nequáquam mínima es in princípibus Iuda : ex te enim éxiet dux, qui regat pópulum meum Israël. Tunc Heródes, clam vocátis Magis, diligénter dídicit ab eis tempus stellæ, quæ appáruit eis : et mittens illos in Béthlehem, dixit : Ite, et interrogáte diligénter de púero : et cum invenéritis, renuntiáte mihi, ut et ego véniens adórem eum. Qui cum audíssent regem, abiérunt. Et ecce, stella, quam víderant in Oriénte, antecedébat eos, usque dum véniens, staret supra, ubi erat puer. Vidéntes autem stellam, gavísi sunt gáudio magno valde. Et intrántes domum, invenérunt púerum cum María matre eius, ({hic genuflectitur}) et procidéntes adoravérunt eum. Et apértis thesáuris suis, obtulérunt ei múnera, aurum, thus, et myrrham. Et respónso accépto in somnis, ne redírent ad Heródem, per áliam viam revérsi sunt in regiónem suam.',
      fr: 'Jésus étant né à Bethléem de Juda, aux jours du roi Hérode, voici que des Mages d’Orient vinrent à Jérusalem, disant : Où est le roi des Juifs, qui vient de naître ? car nous avons vu son étoile en Orient, et nous sommes venus l’adorer. Or le roi Hérode, l’apprenant, fut troublé, et tout Jérusalem avec lui. Et rassemblant tous les princes des prêtres et les scribes du peuple, il s’enquit d’eux où devait naître le Christ. Et ils lui dirent : À Bethléem de Juda ; car il a été ainsi écrit par le prophète : Et toi, Bethléem, terre de Juda, tu n’es certainement pas le plus petit des chefs-lieux de Juda, car c’est de toi que sortira le chef qui régira Israël, mon peuple. Alors Hérode, ayant appelé secrètement les Mages, s’informa d’eux avec soin du temps où l’étoile leur était apparue. Puis, les envoyant à Bethléem, il dit : Allez, informez-vous avec soin de l’enfant ; et lorsque vous l’aurez trouvé, faites-le-moi savoir, afin que moi aussi j’aille l’adorer. Lorsqu’ils eurent entendu le roi, ils partirent. Et voici que l’étoile qu’ils avaient vue en Orient allait devant eux, jusqu’à ce que, arrivée au-dessus du lieu où était l’enfant, elle s’arrêta. Or, en voyant l’étoile, ils se réjouirent d’une très grande joie. Et, entrant dans la maison, ils trouvèrent l’enfant, avec Marie sa mère, ({On fléchit le genou}) et, se prosternant, ils l’adorèrent ; puis, ayant ouvert leurs trésors, ils lui offrirent pour présents de l’or, de l’encens et de la myrrhe. Et ayant reçu en songe l’avertissement de ne pas retourner auprès d’Hérode, ils revinrent par un autre chemin dans leur pays.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 71, 10-11',
      la: 'Reges Tharsis, et ínsulæ múnera ófferent : reges Árabum et Saba dona addúcent : et adorábunt eum omnes reges terræ, omnes gentes sérvient ei.',
      fr: 'Les rois de Tharsis et les îles offriront des présents ; les rois d’Arabie et de Saba apporteront des dons ; et tous les rois de la terre l’adoreront, toutes les nations le serviront.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Ecclésiæ tuæ, quǽsumus, Dómine, dona propítius intuére : quibus non iam aurum, thus, et myrrha profértur ; sed quod eísdem munéribus declarátur, immolátur, et súmitur, Iesus Christus Fílius tuus Dóminus noster :',
      fr: 'Regardez avec bonté, nous vous en prions, Seigneur, les dons de votre Église, où l’on ne présente plus l’or, l’encens et la myrrhe, mais celui que ces mêmes présents signifient, qui est immolé et reçu en nourriture, Jésus-Christ, votre Fils, Notre-Seigneur.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communicantes: {
      rubrique: 'Ce *Communicántes* propre ne se dit que le jour même de l’Épiphanie. Le prêtre continue comme à l’Ordinaire, à partir de *sed et beáti Ioseph*.',
      la: 'Communicántes, et diem sacratíssimum celebrántes, quo Unigénitus tuus in tua tecum glória coætérnus, in veritáte carnis nostræ visibíliter corporális appáruit : sed et memóriam venerántes, in primis gloriósæ semper Vírginis Maríæ, Genetrícis eiúsdem Dei et Dómini nostri Iesu Christi :',
      fr: 'Unis dans une même communion, et célébrant le jour très saint où votre Fils unique, coéternel avec vous dans votre gloire, est apparu visiblement avec un corps dans la vérité de notre chair, nous vénérons aussi d’abord la mémoire de la glorieuse Marie toujours Vierge, Mère de ce même Jésus-Christ, notre Dieu et Seigneur,',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Matthieu 2, 2',
      la: 'Vídimus stellam eius in Oriénte, et vénimus cum munéribus adoráre Dóminum.',
      fr: 'Nous avons vu son étoile en Orient, et nous sommes venus avec des présents adorer le Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Præsta, quǽsumus, omnípotens Deus : ut quæ solémni celebrámus offício, purificátæ mentis intellegéntia consequámur.',
      fr: 'Faites, nous vous en prions, Dieu tout-puissant, que les mystères que nous célébrons par un office solennel, nous les saisissions par l’intelligence d’une âme purifiée.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'sainte-famille',
    titre_la: 'Sanctæ Famíliæ Iesu, Maríæ, Ioseph',
    titre_fr: 'Sainte Famille de Jésus, Marie, Joseph',
    preface: 'epiphanie',
    rubrique: 'Cette fête tient la place du premier dimanche après l’Épiphanie, dont on ne fait rien ce jour-là. Si elle tombe le 13 janvier, on dit la messe de la Sainte Famille, et non celle du Baptême de Notre-Seigneur.',
    introit: {
      reference: 'Proverbes 23, 24-25 ; Psaume 83, 2-3',
      la: 'Exsúltat gáudio pater Iusti, gáudeat Pater tuus et Mater tua, et exsúltet quæ génuit te.\nPs. Quam dilécta tabernácula tua, Dómine virtútum ! concupíscit, et déficit ánima mea in átria Dómini.\n℣. Glória Patri.',
      fr: 'Le père du Juste tressaille d’allégresse ; que votre Père et votre Mère se réjouissent, et que celle qui vous a enfanté tressaille d’allégresse.\nPs. Que vos tabernacles sont aimables, Seigneur des armées ! Mon âme désire, et elle défaille, après les parvis du Seigneur.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Dómine Iesu Christe, qui Maríæ et Ioseph súbditus, domésticam vitam ineffabílibus virtútibus consecrásti : fac nos, utriúsque auxílio, Famíliæ sanctæ tuæ exémplis ínstrui ; et consórtium cónsequi sempitérnum :',
      fr: 'Seigneur Jésus-Christ, qui, soumis à Marie et à Joseph, avez consacré la vie de famille par des vertus ineffables, faites que, par le secours de l’un et de l’autre, nous soyons instruits par les exemples de votre sainte Famille, et que nous obtenions de partager son bonheur éternel.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Colossiens 3, 12-17',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Colossénses.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Colossiens.',
      la: 'Fratres : Indúite vos sicut elécti Dei, sancti, et dilécti, víscera misericórdiæ, benignitátem, humilitátem, modéstiam, patiéntiam : supportántes ínvicem, et donántes vobismetípsis si quis advérsus áliquem habet querélam : sicut et Dóminus donávit vobis, ita et vos. Super ómnia autem hæc, caritátem habéte, quod est vínculum perfectiónis : et pax Christi exsúltet in córdibus vestris, in qua et vocáti estis in uno córpore : et grati estóte. Verbum Christi hábitet in vobis abundánter, in omni sapiéntia, docéntes, et commonéntes vosmetípsos, psalmis, hymnis, et cánticis spirituálibus, in grátia cantántes in córdibus vestris Deo. Omne, quodcúmque fácitis in verbo, aut in ópere, ómnia in nómine Dómini Iesu Christi, grátias agéntes Deo et Patri per ipsum.',
      fr: 'Mes frères, revêtez-vous, comme des élus de Dieu, saints et bien-aimés, d’entrailles de miséricorde, de bonté, d’humilité, de modestie, de patience ; vous supportant les uns les autres, et vous pardonnant mutuellement, si quelqu’un a un sujet de plainte contre un autre ; comme le Seigneur vous a pardonné, pardonnez-vous aussi. Mais, par-dessus tout cela, ayez la charité, qui est le lien de la perfection. Et que la paix du Christ, à laquelle vous avez été appelés pour former un seul corps, règne dans vos cœurs ; et soyez reconnaissants. Que la parole du Christ habite en vous abondamment, en toute sagesse ; instruisez-vous et exhortez-vous les uns les autres par des psaumes, des hymnes et des cantiques spirituels, chantant à Dieu dans vos cœurs, par l’action de la grâce. Quelque chose que vous fassiez, en parole, ou en œuvre, faites tout au nom du Seigneur Jésus-Christ, rendant grâces par lui à Dieu le Père.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 26, 4 ; Psaume 83, 5',
      la: 'Unam pétii a Dómino, hanc requíram, ut inhábitem in domo Dómini ómnibus diébus vitæ meæ.\n℣. Beáti, qui hábitant in domo tua, Dómine : in sǽcula sæculórum laudábunt te.',
      fr: 'J’ai demandé une seule chose au Seigneur, et je la rechercherai : habiter dans la maison du Seigneur tous les jours de ma vie.\n℣. Heureux ceux qui habitent dans votre maison, Seigneur ; ils vous loueront dans les siècles des siècles.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Isaïe 45, 15',
      la: 'Allelúia, allelúia.\n℣. Vere tu es Rex abscónditus, Deus Israël Salvátor. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Vous êtes vraiment un Roi caché, Dieu d’Israël, Sauveur. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Luc 2, 42-52',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'Cum factus esset Iesus annórum duódecim, ascendéntibus illis Ierosólymam secúndum consuetúdinem diéi festi, consummatísque diébus, cum redírent, remánsit puer Iesus in Ierúsalem, et non cognovérunt paréntes eius. Existimántes autem illum esse in comitátu, venérunt iter diéi, et requirébant eum inter cognátos, et notos. Et non inveniéntes, regréssi sunt in Ierúsalem, requiréntes eum. Et factum est, post tríduum invenérunt illum in templo sedéntem in médio doctórum, audiéntem illos, et interrogántem eos. Stupébant autem omnes, qui eum audiébant, super prudéntia, et respónsis eius. Et vidéntes admiráti sunt. Et dixit mater eius ad illum : Fili, quid fecísti nobis sic ? ecce, pater tuus, et ego doléntes quærebámus te. Et ait ad illos : Quid est quod me quærebátis ? nesciebátis quia in his, quæ Patris mei sunt, opórtet me esse ? Et ipsi non intellexérunt verbum quod locútus est ad eos. Et descéndit cum eis, et venit Názareth : et erat súbditus illis. Et mater eius conservábat ómnia verba hæc in corde suo. Et Iesus proficiébat sapiéntia, et ætáte, et grátia apud Deum, et hómines.',
      fr: 'Lorsque Jésus fut âgé de douze ans, ils montèrent à Jérusalem, selon la coutume de la fête ; puis, les jours de la fête étant passés, lorsqu’ils s’en retournèrent, l’enfant Jésus resta à Jérusalem, et ses parents ne s’en aperçurent pas. Et pensant qu’il était avec ceux de leur compagnie, ils marchèrent durant un jour, et ils le cherchaient parmi leurs parents et leurs connaissances. Mais ne le trouvant pas, ils revinrent à Jérusalem, en le cherchant. Et il arriva qu’après trois jours ils le trouvèrent dans le temple, assis au milieu des docteurs, les écoutant et les interrogeant. Et tous ceux qui l’entendaient étaient ravis de sa sagesse et de ses réponses. En le voyant, ils furent étonnés. Et sa mère lui dit : Mon fils, pourquoi as-tu agi ainsi avec nous ? Voici que ton père et moi nous te cherchions, tout affligés. Il leur dit : Pourquoi me cherchiez-vous ? Ne saviez-vous pas qu’il faut que je sois aux affaires de mon Père ? Mais ils ne comprirent pas ce qu’il leur disait. Et il descendit avec eux, et vint à Nazareth ; et il leur était soumis. Sa mère conservait toutes ces choses dans son cœur. Et Jésus croissait en sagesse, et en âge, et en grâce, devant Dieu et devant les hommes.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Luc 2, 22',
      la: 'Tulérunt Iesum paréntes eius in Ierúsalem, ut sísterent eum Dómino.',
      fr: 'Les parents de Jésus le portèrent à Jérusalem, pour le présenter au Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Placatiónis hóstiam offérimus tibi, Dómine, supplíciter deprecántes : ut, per intercessiónem Deíparæ Vírginis cum beáto Ioseph, famílias nostras in pace et grátia tua fírmiter constítuas.',
      fr: 'Nous vous offrons, Seigneur, l’hostie d’apaisement, vous priant humblement, par l’intercession de la Vierge Mère de Dieu et du bienheureux Joseph, d’établir solidement nos familles dans votre paix et votre grâce.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Luc 2, 51',
      la: 'Descéndit Iesus cum eis, et venit Názareth, et erat súbditus illis.',
      fr: 'Jésus descendit avec eux, et vint à Nazareth, et il leur était soumis.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Quos cæléstibus réficis sacraméntis, fac, Dómine Iesu, sanctæ Famíliæ tuæ exémpla iúgiter imitári : ut, in hora mortis nostræ, occurrénte gloriósa Vírgine Matre tua cum beáto Ioseph ; per te in ætérna tabernácula récipi mereámur :',
      fr: 'Faites, Seigneur Jésus, que ceux que vous refaites par vos sacrements célestes imitent sans cesse les exemples de votre sainte Famille ; afin qu’à l’heure de notre mort, la glorieuse Vierge votre Mère venant à notre rencontre avec le bienheureux Joseph, nous méritions d’être reçus par vous dans les tabernacles éternels.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'dimanche-1-epiphanie',
    titre_la: 'Domínica prima post Epiphaníam',
    titre_fr: 'Premier dimanche après l’Épiphanie (messe des féries)',
    preface: 'epiphanie',
    rubrique: 'La fête de la Sainte Famille tient la place du dimanche ; cette messe se dit aux féries qui le suivent. On dit le *Glória* et la préface de l’Épiphanie aux féries du temps de l’Épiphanie ; après le 13 janvier, on omet le *Glória*, et l’on dit la préface commune.',
    introit: {
      reference: 'Psaume 99, 1-2',
      la: 'In excélso throno vidi sedére virum, quem adórat multitúdo Angelórum, psalléntes in unum : ecce cuius impérii nomen est in ætérnum.\nPs. Iubiláte Deo, omnis terra : servíte Dómino in lætítia.\n℣. Glória Patri.',
      fr: 'Sur un trône élevé, je vis siéger un homme qu’adore la multitude des Anges, chantant d’une seule voix : voici celui dont l’empire porte un nom éternel.\nPs. Acclamez Dieu, toute la terre ; servez le Seigneur dans la joie.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Vota, quǽsumus, Dómine, supplicántis pópuli cælésti pietáte proséquere : ut et quæ agénda sunt, vídeant, et ad implénda quæ víderint, convaléscant.',
      fr: 'Accueillez, nous vous en prions, Seigneur, avec une céleste bonté les vœux de votre peuple suppliant, afin que tous voient ce qu’ils doivent faire, et qu’ils aient la force d’accomplir ce qu’ils auront vu.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Romains 12, 1-5',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Romános.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Romains.',
      la: 'Fratres : Óbsecro vos per misericórdiam Dei, ut exhibeátis córpora vestra hóstiam vivéntem, sanctam, Deo placéntem, rationábile obséquium vestrum. Et nolíte conformári huic sǽculo, sed reformámini in novitáte sensus vestri : ut probétis, quæ sit volúntas Dei bona, et benéplacens, et perfécta. Dico enim per grátiam, quæ data est mihi, ómnibus qui sunt inter vos : Non plus sápere, quam opórtet sápere, sed sápere ad sobrietátem : et unicuíque sicut Deus divísit mensúram fídei. Sicut enim in uno córpore multa membra habémus, ómnia autem membra non eúndem actum habent : ita multi unum corpus sumus in Christo, sínguli autem alter alteríus membra : in Christo Iesu Dómino nostro.',
      fr: 'Mes frères, je vous conjure, par la miséricorde de Dieu, d’offrir vos corps comme une hostie vivante, sainte, agréable à Dieu ; ce sera votre culte raisonnable. Ne vous conformez pas à ce siècle ; mais transformez-vous par le renouvellement de votre esprit, afin que vous reconnaissiez quelle est la volonté de Dieu, volonté qui est bonne, agréable et parfaite. Car je dis par la grâce qui m’a été donnée, à tous ceux qui sont parmi vous, de n’avoir pas d’eux-mêmes une meilleure opinion qu’ils ne doivent, mais d’avoir des sentiments modestes, selon la mesure de la foi que Dieu a départie à chacun. Car, comme dans un seul corps nous avons plusieurs membres, et que tous les membres n’ont pas la même fonction, ainsi, quoique nombreux, nous sommes un seul corps dans le Christ, étant tous en particulier les membres les uns des autres, dans le Christ Jésus notre Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 71, 18 et 3',
      la: 'Benedíctus Dóminus Deus Israël, qui facit mirabília magna solus a sǽculo.\n℣. Suscípiant montes pacem pópulo tuo, et colles iustítiam.',
      fr: 'Béni soit le Seigneur, le Dieu d’Israël, qui seul fait de grandes merveilles depuis l’éternité.\n℣. Que les montagnes reçoivent la paix pour votre peuple, et les collines la justice.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 99, 1-2',
      la: 'Allelúia, allelúia.\n℣. Iubiláte Deo, omnis terra : servíte Dómino in lætítia. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Acclamez Dieu, toute la terre ; servez le Seigneur dans la joie. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Luc 2, 42-52',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'Cum factus esset Iesus annórum duódecim, ascendéntibus illis Ierosólymam secúndum consuetúdinem diéi festi, consummatísque diébus, cum redírent, remánsit puer Iesus in Ierúsalem, et non cognovérunt paréntes eius. Existimántes autem illum esse in comitátu, venérunt iter diéi, et requirébant eum inter cognátos, et notos. Et non inveniéntes, regréssi sunt in Ierúsalem, requiréntes eum. Et factum est, post tríduum invenérunt illum in templo, sedéntem in médio doctórum, audiéntem illos, et interrogántem eos. Stupébant autem omnes, qui eum audiébant, super prudéntia et respónsis eius. Et vidéntes admiráti sunt. Et dixit Mater eius ad illum : Fili, quid fecísti nobis sic ? Ecce, pater tuus, et ego doléntes quærebámus te. Et ait ad illos : Quid est quod me quærebátis ? nesciebátis quia in his, quæ Patris mei sunt, opórtet me esse ? Et ipsi non intellexérunt verbum, quod locútus est ad eos. Et descéndit cum eis, et venit Názareth : et erat súbditus illis. Et Mater eius conservábat ómnia verba hæc in corde suo. Et Iesus proficiébat sapiéntia, et ætáte, et grátia apud Deum, et hómines.',
      fr: 'Lorsque Jésus fut âgé de douze ans, ils montèrent à Jérusalem, selon la coutume de la fête ; puis, les jours de la fête étant passés, lorsqu’ils s’en retournèrent, l’enfant Jésus resta à Jérusalem, et ses parents ne s’en aperçurent pas. Et pensant qu’il était avec ceux de leur compagnie, ils marchèrent durant un jour, et ils le cherchaient parmi leurs parents et leurs connaissances. Mais ne le trouvant pas, ils revinrent à Jérusalem, en le cherchant. Et il arriva qu’après trois jours ils le trouvèrent dans le temple, assis au milieu des docteurs, les écoutant et les interrogeant. Et tous ceux qui l’entendaient étaient ravis de sa sagesse et de ses réponses. En le voyant, ils furent étonnés. Et sa mère lui dit : Mon fils, pourquoi as-tu agi ainsi avec nous ? Voici que ton père et moi nous te cherchions, tout affligés. Il leur dit : Pourquoi me cherchiez-vous ? Ne saviez-vous pas qu’il faut que je sois aux affaires de mon Père ? Mais ils ne comprirent pas ce qu’il leur disait. Et il descendit avec eux, et vint à Nazareth ; et il leur était soumis. Sa mère conservait toutes ces choses dans son cœur. Et Jésus croissait en sagesse, et en âge, et en grâce, devant Dieu et devant les hommes.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 99, 1-3',
      la: 'Iubiláte Deo, omnis terra, servíte Dómino in lætítia : intráte in conspéctu eius in exsultatióne : quia Dóminus ipse est Deus.',
      fr: 'Acclamez Dieu, toute la terre, servez le Seigneur dans la joie ; entrez en sa présence avec allégresse, car le Seigneur lui-même est Dieu.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Oblátum tibi, Dómine, sacrifícium vivíficet nos semper, et múniat.',
      fr: 'Que le sacrifice qui vous est offert, Seigneur, nous vivifie toujours et nous protège.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Luc 2, 48-49',
      la: 'Fili, quid fecísti nobis sic ? ego, et pater tuus doléntes quærebámus te. Et quid est, quod me quærebátis ? nesciebátis, quia in his, quæ Patris mei sunt, opórtet me esse ?',
      fr: 'Mon fils, pourquoi as-tu agi ainsi avec nous ? Ton père et moi, nous te cherchions, tout affligés. Et pourquoi me cherchiez-vous ? Ne saviez-vous pas qu’il faut que je sois aux affaires de mon Père ?',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Súpplices te rogámus, omnípotens Deus : ut quos tuis réficis sacraméntis, tibi étiam plácitis móribus dignánter deservíre concédas.',
      fr: 'Nous vous en supplions humblement, Dieu tout-puissant : à ceux que vous refaites par vos sacrements, accordez aussi, dans votre bonté, de vous servir par des mœurs qui vous plaisent.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'bapteme-de-notre-seigneur',
    titre_la: 'In Commemoratióne Baptísmatis Dómini nostri Iesu Christi',
    titre_fr: 'Commémoraison du Baptême de Notre-Seigneur Jésus-Christ',
    preface: 'epiphanie',
    rubrique: 'Si le premier dimanche après l’Épiphanie tombe ce jour, on dit la messe de la Sainte Famille.',
    introit: { renvoi: 'epiphanie' },
    collecte: {
      la: 'Deus, cuius Unigénitus in substántia nostræ carnis appáruit : præsta, quǽsumus ; ut per eum, quem símilem nobis foris agnóvimus, intus reformári mereámur :',
      fr: 'Ô Dieu, dont le Fils unique est apparu dans la substance de notre chair, faites, nous vous en prions, que nous méritions d’être réformés au-dedans par celui que nous avons reconnu semblable à nous au-dehors.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: { renvoi: 'epiphanie' },
    graduel: { renvoi: 'epiphanie' },
    alleluia: { renvoi: 'epiphanie' },
    evangile: {
      reference: 'Jean 1, 29-34',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Vidit Ioánnes Iesum veniéntem ad se, et ait : Ecce Agnus Dei, ecce qui tollit peccátum mundi. Hic est, de quo dixi : Post me venit vir, qui ante me factus est : quia prior me erat. Et ego nesciébam eum, sed ut manifestétur in Israël, proptérea veni ego in aqua baptízans. Et testimónium perhíbuit Ioánnes, dicens : Quia vidi Spíritum descendéntem quasi colúmbam de cælo, et mansit super eum. Et ego nesciébam eum : sed qui misit me baptizáre in aqua, ille mihi dixit : Super quem víderis Spíritum descendéntem, et manéntem super eum, hic est, qui baptízat in Spíritu Sancto. Et ego vidi : et testimónium perhíbui, quia hic est Fílius Dei.',
      fr: 'En ce temps-là, Jean vit Jésus qui venait à lui, et il dit : Voici l’Agneau de Dieu, voici celui qui enlève le péché du monde. C’est celui dont j’ai dit : Après moi vient un homme qui a été placé au-dessus de moi, parce qu’il était avant moi. Et moi, je ne le connaissais pas ; mais c’est pour qu’il soit manifesté en Israël que je suis venu baptiser dans l’eau. Et Jean rendit témoignage, en disant : J’ai vu l’Esprit descendre du ciel comme une colombe, et se reposer sur lui. Et moi, je ne le connaissais pas ; mais celui qui m’a envoyé baptiser dans l’eau m’a dit : Celui sur qui tu verras l’Esprit descendre et se reposer, c’est celui qui baptise dans le Saint-Esprit. Et j’ai vu, et j’ai rendu témoignage qu’il est le Fils de Dieu.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: { renvoi: 'epiphanie' },
    secrete: {
      la: 'Hóstias tibi, Dómine, pro nati Fílii tui apparitióne deférimus, supplíciter exorántes : ut, sicut ipse nostrórum auctor est múnerum, ita sit ipse miséricors et suscéptor, Iesus Christus Dóminus noster :',
      fr: 'Nous vous apportons des hosties, Seigneur, pour l’apparition de votre Fils né pour nous, vous suppliant humblement que, de même qu’il est l’auteur de nos dons, il les reçoive aussi avec miséricorde, lui, Jésus-Christ, Notre-Seigneur.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: { renvoi: 'epiphanie' },
    postcommunion: {
      la: 'Cælésti lúmine, quǽsumus, Dómine, semper et ubíque nos prǽveni : ut mystérium, cuius nos partícipes esse voluísti, et puro cernámus intúitu, et digno percipiámus afféctu.',
      fr: 'Prévenez-nous, nous vous en prions, Seigneur, toujours et partout, de votre lumière céleste, afin que nous contemplions d’un regard pur et recevions avec un digne amour le mystère auquel vous avez voulu que nous ayons part.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
