/* =========================================================================
   propre-temps-septuagesime.js — Propre de la messe : temps de la Septuagésime
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_TEMPS_SEPTUAGESIME = [
  {
    code: 'septuagesime',
    titre_la: 'Domínica in Septuagésima',
    titre_fr: 'Dimanche de la Septuagésime',
    station: 'à Saint-Laurent-hors-les-Murs',
    preface: 'trinite',
    rubrique: 'De ce dimanche au Mercredi saint inclus, on ne dit pas le *Glória* aux messes du temps, ni les dimanches ni les féries.',
    introit: {
      reference: 'Psaume 17, 5-7 ; Psaume 17, 2-3',
      la: 'Circumdedérunt me gémitus mortis, dolóres inférni circumdedérunt me : et in tribulatióne mea invocávi Dóminum, et exaudívit de templo sancto suo vocem meam.\nPs. Díligam te, Dómine, fortitúdo mea : Dóminus firmaméntum meum, et refúgium meum, et liberátor meus.\n℣. Glória Patri.',
      fr: 'Les gémissements de la mort m’ont environné, les douleurs de l’enfer m’ont environné ; et dans ma tribulation j’ai invoqué le Seigneur, et de son saint temple il a exaucé ma voix.\nPs. Je vous aimerai, Seigneur, ma force : le Seigneur est mon appui, et mon refuge, et mon libérateur.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Preces pópuli tui, quǽsumus, Dómine, cleménter exáudi : ut, qui iuste pro peccátis nostris afflígimur, pro tui nóminis glória misericórditer liberémur.',
      fr: 'Exaucez avec clémence, nous vous en prions, Seigneur, les prières de votre peuple, afin que, justement affligés pour nos péchés, nous soyons, pour la gloire de votre nom, miséricordieusement délivrés.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '1 Corinthiens 9, 24-27 ; 10, 1-5',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Corínthios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Corinthiens.',
      la: 'Fratres : Nescítis quod ii qui in stádio currunt, omnes quidem currunt, sed unus áccipit bravíum ? Sic cúrrite, ut comprehendátis. Omnis autem qui in agóne conténdit, ab ómnibus se ábstinet : et illi quidem ut corruptíbilem corónam accípiant ; nos autem incorrúptam. Ego ígitur sic curro, non quasi in incértum : sic pugno, non quasi áërem vérberans : sed castígo corpus meum, et in servitútem rédigo : ne forte cum áliis prædicáverim, ipse réprobus effíciar. Nolo enim vos ignoráre, fratres, quóniam patres nostri omnes sub nube fuérunt, et omnes mare transiérunt, et omnes in Móyse baptizáti sunt in nube, et in mari : et omnes eámdem escam spiritálem manducavérunt, et omnes eúndem potum spiritálem bibérunt : (bibébant autem de spiritáli, consequénte eos, petra : petra autem erat Christus) : sed non in plúribus eórum beneplácitum est Deo.',
      fr: 'Mes frères, ne savez-vous pas que ceux qui courent dans le stade courent tous, mais qu’un seul remporte le prix ? Courez de manière à le remporter. Or, tous ceux qui combattent dans l’arène s’abstiennent de tout ; et ils le font pour obtenir une couronne corruptible ; mais nous, pour une incorruptible. Moi donc, je cours, et non comme au hasard. Je combats, et non comme frappant l’air ; mais je châtie mon corps, et je le réduis en servitude, de peur qu’après avoir prêché aux autres, je ne sois moi-même réprouvé. Car je ne veux pas que vous ignoriez, mes frères, que nos pères ont tous été sous la nuée, qu’ils ont tous passé à travers la mer, qu’ils ont tous été baptisés en Moïse, dans la nuée et dans la mer, qu’ils ont tous mangé le même aliment spirituel, et qu’ils ont tous bu le même breuvage spirituel (car ils buvaient au rocher spirituel qui les suivait, et ce rocher était le Christ). Cependant la plupart d’entre eux ne furent point agréables à Dieu.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 9, 10-11 et 19-20',
      la: 'Adiútor in opportunitátibus, in tribulatióne : sperent in te, qui novérunt te : quóniam non derelínquis quæréntes te, Dómine.\n℣. Quóniam non in finem oblívio erit páuperis : patiéntia páuperum non períbit in ætérnum : exsúrge, Dómine, non præváleat homo.',
      fr: 'Vous êtes notre secours au temps du besoin, dans la tribulation : qu’ils espèrent en vous, ceux qui vous connaissent, car vous n’abandonnez pas ceux qui vous cherchent, Seigneur.\n℣. Car le pauvre ne sera pas oublié à jamais ; la patience des pauvres ne périra pas pour toujours : levez-vous, Seigneur, que l’homme ne l’emporte pas.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Aux féries où l’on reprend cette messe, jusqu’au mardi après la Quinquagésime inclus, on omet le trait, et l’on dit seulement le graduel.',
      reference: 'Psaume 129, 1-4',
      la: 'De profúndis clamávi ad te, Dómine : Dómine, exáudi vocem meam.\n℣. Fiant aures tuæ intendéntes in oratiónem servi tui.\n℣. Si iniquitátes observáveris, Dómine : Dómine, quis sustinébit ?\n℣. Quia apud te propitiátio est, et propter legem tuam sustínui te, Dómine.',
      fr: 'Des profondeurs, j’ai crié vers vous, Seigneur ; Seigneur, exaucez ma voix.\n℣. Que vos oreilles soient attentives à la prière de votre serviteur.\n℣. Si vous considérez les iniquités, Seigneur, Seigneur, qui subsistera ?\n℣. Car auprès de vous est la miséricorde, et à cause de votre loi j’ai mis en vous mon attente, Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 20, 1-16',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Iesus discípulis suis parábolam hanc : Símile est regnum cælórum hómini patrifamílias, qui éxiit primo mane condúcere operários in víneam suam. Conventióne autem facta cum operáriis ex denário diúrno, misit eos in víneam suam. Et egréssus circa horam tértiam, vidit álios stantes in foro otiósos, et dixit illis : Ite et vos in víneam meam, et quod iustum fúerit, dabo vobis. Illi autem abiérunt. Íterum autem éxiit circa sextam et nonam horam : et fecit simíliter. Circa undécimam vero éxiit, et invénit álios stantes, et dicit illis : Quid hic statis tota die otiósi ? Dicunt ei : Quia nemo nos condúxit. Dicit illis : Ite et vos in víneam meam. Cum sero autem factum esset, dicit dóminus víneæ procuratóri suo : Voca operários, et redde illis mercédem, incípiens a novíssimis usque ad primos. Cum veníssent ergo qui circa undécimam horam vénerant, accepérunt síngulos denários. Veniéntes autem et primi, arbitráti sunt quod plus essent acceptúri : accepérunt autem et ipsi síngulos denários. Et accipiéntes murmurábant advérsus patremfamílias, dicéntes : Hi novíssimi una hora fecérunt, et pares illos nobis fecísti, qui portávimus pondus diéi, et æstus. At ille respóndens uni eórum, dixit : Amíce, non fácio tibi iniúriam : nonne ex denário convenísti mecum ? Tolle quod tuum est, et vade : volo autem et huic novíssimo dare sicut et tibi. Aut non licet mihi, quod volo, fácere ? an óculus tuus nequam est, quia ego bonus sum ? Sic erunt novíssimi primi, et primi novíssimi. Multi enim sunt vocáti, pauci vero elécti.',
      fr: 'En ce temps-là, Jésus dit à ses disciples cette parabole : Le royaume des cieux est semblable à un père de famille, qui sortit de grand matin afin de louer des ouvriers pour sa vigne. Et étant convenu avec les ouvriers d’un denier par jour, il les envoya à sa vigne. En sortant vers la troisième heure, il en vit d’autres qui se tenaient oisifs sur la place publique. Et il leur dit : Allez, vous aussi, à ma vigne, et je vous donnerai ce qui sera juste. Et ils y allèrent. Il sortit encore vers la sixième et vers la neuvième heure, et il fit de même. Et étant sorti vers la onzième heure, il en trouva d’autres qui se tenaient là, et il leur dit : Pourquoi vous tenez-vous ici tout le jour sans rien faire ? Ils lui dirent : Parce que personne ne nous a loués. Il leur dit : Allez, vous aussi, à ma vigne. Lorsque le soir fut venu, le maître de la vigne dit à son intendant : Appelle les ouvriers, et paye-leur le salaire, en commençant par les derniers, et en finissant par les premiers. Ceux qui étaient venus vers la onzième heure vinrent donc, et reçurent chacun un denier. Les premiers, venant ensuite, crurent qu’ils recevraient davantage ; mais ils reçurent, eux aussi, chacun un denier. Et en le recevant, ils murmuraient contre le père de famille, disant : Ces derniers n’ont travaillé qu’une heure, et vous les avez traités comme nous, qui avons porté le poids du jour et de la chaleur. Mais il répondit à l’un d’eux : Mon ami, je ne te fais point de tort ; n’es-tu pas convenu avec moi d’un denier ? Prends ce qui t’appartient, et va-t-en ; je veux donner à ce dernier autant qu’à toi. Ne m’est-il pas permis de faire ce que je veux ? ou ton œil est-il méchant parce que je suis bon ? Ainsi les derniers seront les premiers, et les premiers seront les derniers ; car il y en a beaucoup d’appelés, mais peu d’élus.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 91, 2',
      la: 'Bonum est confitéri Dómino, et psállere nómini tuo, Altíssime.',
      fr: 'Il est bon de louer le Seigneur, et de chanter votre nom, ô Très-Haut.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Munéribus nostris, quǽsumus, Dómine, precibúsque suscéptis : et cæléstibus nos munda mystériis, et cleménter exáudi.',
      fr: 'Après avoir reçu, nous vous en prions, Seigneur, nos dons et nos prières, purifiez-nous par les mystères célestes, et exaucez-nous avec clémence.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 30, 17-18',
      la: 'Illúmina fáciem tuam super servum tuum, et salvum me fac in tua misericórdia : Dómine, non confúndar, quóniam invocávi te.',
      fr: 'Faites briller votre visage sur votre serviteur, et sauvez-moi dans votre miséricorde ; Seigneur, que je ne sois pas confondu, car je vous ai invoqué.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Fidéles tui, Deus, per tua dona firméntur : ut éadem et percipiéndo requírant, et quæréndo sine fine percípiant.',
      fr: 'Que vos fidèles, ô Dieu, soient affermis par vos dons, afin qu’en les recevant ils les recherchent encore, et qu’en les recherchant ils les reçoivent sans fin.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
