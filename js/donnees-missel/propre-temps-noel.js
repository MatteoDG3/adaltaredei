/* =========================================================================
   propre-temps-noel.js — Propre de la messe : temps de Noël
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
      la: 'In illo témpore : Éxiit edíctum a Cǽsare Augústo, ut describerétur univérsus orbis. Hæc descríptio prima facta est a prǽside Sýriæ Cyríno : et ibant omnes ut profiteréntur sínguli in suam civitátem. Ascéndit autem et Ioseph a Galilǽa de civitáte Názareth, in Iudǽam in civitátem David, quæ vocátur Béthlehem : eo quod esset de domo et família David, ut profiterétur cum María desponsáta sibi uxóre prægnánte. Factum est autem, cum essent ibi, impléti sunt dies ut páreret. Et péperit fílium suum primogénitum, et pannis eum invólvit, et reclinávit eum in præsépio : quia non erat eis locus in diversório. Et pastóres erant in regióne eádem vigilántes, et custodiéntes vigílias noctis super gregem suum. Et ecce, Ángelus Dómini stetit iuxta illos, et cláritas Dei circumfúlsit illos, et timuérunt timóre magno. Et dixit illis Ángelus : Nolíte timére : ecce enim, evangelízo vobis gáudium magnum, quod erit omni pópulo : quia natus est vobis hódie Salvátor, qui est Christus Dóminus, in civitáte David. Et hoc vobis signum : Inveniétis infántem pannis involútum, et pósitum in præsépio. Et súbito facta est cum Ángelo multitúdo milítiæ cæléstis, laudántium Deum, et dicéntium : Glória in altíssimis Deo, et in terra pax hóminibus bonæ voluntátis.',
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
  }
];
