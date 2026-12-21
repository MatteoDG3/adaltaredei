/* =========================================================================
   propre-communs.js — Propre de la messe : communs des saints, et messe de la Sainte Vierge le samedi
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_COMMUNS = [
  {
    code: 'commun-souverains-pontifes',
    titre_la: 'Commúne uníus aut plúrium Summórum Pontíficum',
    titre_fr: 'Commun d’un ou de plusieurs souverains pontifes',
    introit: {
      reference: 'Jean 21, 15-17 ; Psaume 29, 2',
      la: 'Si díligis me, Simon Petre, pasce agnos meos, pasce oves meas. ({T. P.} Allelúia, allelúia.)\nPs. Exaltábo te, Dómine, quóniam suscepísti me, nec delectásti inimícos meos super me.\n℣. Glória Patri.',
      fr: 'Si tu m’aimes, Simon Pierre, pais mes agneaux, pais mes brebis. ({T. P.} Alléluia, alléluia.)\nPs. Je vous exalterai, Seigneur, car vous m’avez relevé, et vous n’avez pas réjoui mes ennemis à mon sujet.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Gregem tuum, Pastor ætérne, placátus inténde : et per beátum N. (Mártyrem tuum atque) Summum Pontíficem, perpétua protectióne custódi ; quem totíus Ecclésiæ præstitísti esse pastórem.',
      fr: 'Pasteur éternel, regardez votre troupeau avec bienveillance, et gardez-le sous une protection perpétuelle par le bienheureux N., (votre Martyr et) Souverain Pontife, que vous avez établi pasteur de toute l’Église.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '1 Pierre 5, 1-4 et 10-11',
      titre_la: 'Léctio Epístolæ beáti Petri Apóstoli.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Pierre.',
      la: 'Caríssimi : Senióres, qui in vobis sunt, óbsecro consénior et testis Christi passiónum, qui et eius, quæ in futúro revelánda est, glóriæ communicátor : páscite qui in vobis est gregem Dei, providéntes non coácte, sed spontánee secúndum Deum, neque turpis lucri grátia, sed voluntárie ; neque ut dominántes in cleris, sed forma facti gregis ex ánimo. Et, cum apparúerit princeps pastórum, percipiétis immarcescíbilem glóriæ corónam. Deus autem omnis grátiæ, qui vocávit nos in ætérnam suam glóriam in Christo Iesu, módicum passos ipse perfíciet, confirmábit solidabítque. Ipsi glória et impérium in sǽcula sæculórum. Amen.',
      fr: 'Mes bien-aimés, je prie les anciens qui sont parmi vous, moi qui suis ancien comme eux et témoin des souffrances du Christ, moi qui aurai aussi ma part à cette gloire qui doit être manifestée dans l’avenir : paissez le troupeau de Dieu qui vous est confié, veillez sur lui, non par contrainte, mais de bon gré, selon Dieu ; non pour un gain honteux, mais par dévouement ; non en dominant sur ceux qui sont votre partage, mais devenant les modèles du troupeau, du fond du cœur. Et lorsque le prince des pasteurs paraîtra, vous remporterez la couronne incorruptible de gloire. Le Dieu de toute grâce, qui nous a appelés dans le Christ Jésus à son éternelle gloire, lui-même vous perfectionnera, vous affermira et vous fortifiera, après que vous aurez un peu souffert. À lui soit la gloire et l’empire dans les siècles des siècles. Amen.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 106, 32 et 31',
      la: 'Exáltent eum in Ecclésia plebis : et in cáthedra seniórum laudent eum.\n℣. Confiteántur Dómino misericórdiæ eius ; et mirabília eius fíliis hóminum.',
      fr: 'Qu’on l’exalte dans l’assemblée du peuple, et qu’on le loue dans la chaire des anciens.\n℣. Que les miséricordes du Seigneur le louent, et ses merveilles envers les enfants des hommes.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Matthieu 16, 18',
      la: 'Allelúia, allelúia.\n℣. Tu es Petrus, et super hanc petram ædificábo Ecclésiam meam. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Tu es Pierre, et sur cette pierre je bâtirai mon Église. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 39, 10-11',
      la: 'Annuntiávi iustítiam tuam in ecclésia magna, ecce, lábia mea non prohibébo : Dómine, tu scisti.\n℣. Iustítiam tuam non abscóndi in corde meo : veritátem tuam et salutáre tuum dixi.\n℣. Non abscóndi misericórdiam tuam, et veritátem tuam a concílio multo.',
      fr: 'J’ai annoncé votre justice dans la grande assemblée ; voici que je ne fermerai pas mes lèvres : Seigneur, vous le savez.\n℣. Je n’ai pas caché votre justice dans mon cœur ; j’ai proclamé votre vérité et votre salut.\n℣. Je n’ai pas caché votre miséricorde et votre vérité à la grande assemblée.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Matthieu 16, 18 ; Psaume 44, 17-18',
        la: 'Allelúia, allelúia.\n℣. Tu es Petrus, et super hanc petram ædificábo Ecclésiam meam. Allelúia.\n℣. Constítues eos príncipes super omnem terram : mémores erunt nóminis tui, Dómine. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Tu es Pierre, et sur cette pierre je bâtirai mon Église. Alléluia.\n℣. Vous les établirez princes sur toute la terre ; ils se souviendront de votre nom, Seigneur. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 16, 13-19',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Venit Iesus in partes Cæsaréæ Philíppi, et interrogábat discípulos suos, dicens : Quem dicunt hómines esse Fílium hóminis ? At illi dixérunt : Álii Ioánnem Baptístam, álii autem Elíam, álii vero Ieremíam, aut unum ex prophétis. Dicit illis Iesus : Vos autem quem me esse dícitis ? Respóndens Simon Petrus, dixit : Tu es Christus, Fílius Dei vivi. Respóndens autem Iesus, dixit ei : Beátus es, Simon Bar Iona : quia caro et sanguis non revelávit tibi, sed Pater meus, qui in cælis est. Et ego dico tibi, quia tu es Petrus, et super hanc petram ædificábo Ecclésiam meam, et portæ ínferi non prævalébunt advérsus eam. Et tibi dabo claves regni cælórum. Et quodcúmque ligáveris super terram, erit ligátum et in cælis : et quodcúmque sólveris super terram, erit solútum et in cælis.',
      fr: 'En ce temps-là, Jésus vint aux environs de Césarée de Philippe, et il interrogeait ses disciples, en disant : Que disent les hommes touchant le Fils de l’homme ? Ils lui répondirent : Les uns, qu’il est Jean-Baptiste ; les autres, Élie ; les autres, Jérémie, ou quelqu’un des prophètes. Jésus leur dit : Et vous, qui dites-vous que je suis ? Simon Pierre, prenant la parole, dit : Vous êtes le Christ, le Fils du Dieu vivant. Jésus lui répondit : Tu es bienheureux, Simon, fils de Jonas, parce que ce n’est pas la chair et le sang qui t’ont révélé cela, mais mon Père qui est dans les cieux. Et moi, je te dis que tu es Pierre, et que sur cette pierre je bâtirai mon Église, et les portes de l’enfer ne prévaudront point contre elle. Et je te donnerai les clefs du royaume des cieux ; et tout ce que tu lieras sur la terre sera lié aussi dans les cieux, et tout ce que tu délieras sur la terre sera délié aussi dans les cieux.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Jérémie 1, 9-10',
      la: 'Ecce, dedi verba mea in ore tuo : ecce, constítui te super gentes et super regna, ut evéllas et déstruas, et ædífices et plantes. ({T. P.} Allelúia.)',
      fr: 'Voici que j’ai mis mes paroles dans ta bouche ; voici que je t’ai établi sur les nations et sur les royaumes, pour arracher et détruire, pour bâtir et planter. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Oblátis munéribus, quǽsumus, Dómine, Ecclésiam tuam benígnus illúmina : ut, et gregis tui profíciat ubíque succéssus, et grati fiant nómini tuo, te gubernánte, pastóres.',
      fr: 'Par les dons qui vous sont offerts, nous vous en prions, Seigneur, éclairez avec bonté votre Église, afin que votre troupeau progresse partout avec succès, et que, sous votre gouvernement, les pasteurs soient agréables à votre nom.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Matthieu 16, 18',
      la: 'Tu es Petrus, et super hanc petram ædificábo Ecclésiam meam. ({T. P.} Allelúia.)',
      fr: 'Tu es Pierre, et sur cette pierre je bâtirai mon Église. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Refectióne sancta enutrítam gubérna, quǽsumus, Dómine, tuam placátus Ecclésiam : ut poténti moderatióne dirécta, et increménta libertátis accípiat ; et in religiónis integritáte persístat.',
      fr: 'Gouvernez avec bienveillance, nous vous en prions, Seigneur, votre Église nourrie par la sainte réfection, afin que, conduite par votre puissante direction, elle reçoive un accroissement de liberté, et qu’elle demeure dans l’intégrité de la religion.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'commun-plusieurs-martyrs-intret',
    titre_la: 'Commúne plurimórum Mártyrum extra tempus paschále, Missa Intret',
    titre_fr: 'Commun de plusieurs martyrs hors du temps pascal, messe Intret',
    introit: {
      reference: 'Psaume 78, 11-12 et 10 ; Psaume 78, 1',
      la: 'Intret in conspéctu tuo, Dómine, gémitus compeditórum : redde vicínis nostris séptuplum in sinu eórum : víndica sánguinem sanctórum tuórum, qui effúsus est.\nPs. Deus, venérunt gentes in hereditátem tuam, polluérunt templum sanctum tuum : posuérunt Ierúsalem in pomórum custódiam.\n℣. Glória Patri.',
      fr: 'Que monte en votre présence, Seigneur, le gémissement des captifs ; rendez à nos voisins, dans leur sein, sept fois autant ; vengez le sang de vos saints, qui a été répandu.\nPs. Ô Dieu, les nations sont venues dans votre héritage ; elles ont profané votre saint temple ; elles ont fait de Jérusalem une cabane à garder les fruits.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      rubrique: 'Si les martyrs ne sont pas pontifes, on dit l’oraison de la messe suivante du même commun.',
      la: 'Beatórum Mártyrum paritérque Pontíficum N. et N. nos, quǽsumus, Dómine, festa tueántur : et eórum comméndet orátio veneránda.',
      fr: 'Que la fête des bienheureux Martyrs et Pontifes N. et N. nous protège, nous vous en prions, Seigneur, et que leur prière vénérable nous recommande.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Sagesse 3, 1-8',
      titre_la: 'Léctio libri Sapiéntiæ.',
      titre_fr: 'Lecture du livre de la Sagesse.',
      la: 'Iustórum ánimæ in manu Dei sunt, et non tanget illos torméntum mortis. Visi sunt óculis insipiéntium mori : et æstimáta est afflíctio éxitus illórum : et quod a nobis est iter, extermínium : illi autem sunt in pace. Et si coram homínibus torménta passi sunt, spes illórum immortalitáte plena est. In paucis vexáti, in multis bene disponéntur : quóniam Deus tentávit eos, et invénit illos dignos se. Tamquam aurum in fornáce probávit illos, et quasi holocáusti hóstiam accépit illos, et in témpore erit respéctus illórum. Fulgébunt iusti, et tamquam scintíllæ in arundinéto discúrrent. Iudicábunt natiónes, et dominabúntur pópulis, et regnábit Dóminus illórum in perpétuum.',
      fr: 'Les âmes des justes sont dans la main de Dieu, et le tourment de la mort ne les touchera pas. Aux yeux des insensés ils ont paru mourir, et leur sortie de ce monde a été regardée comme une affliction, et leur séparation d’avec nous comme un anéantissement, et cependant ils sont en paix ; et s’ils ont souffert des tourments devant les hommes, leur espérance est pleine d’immortalité. Leur tribulation a été légère, et leur récompense sera grande, car Dieu les a éprouvés, et les a trouvés dignes de lui. Il les a mis à l’épreuve comme l’or dans la fournaise, il les a agréés comme une hostie d’holocauste, et quand leur temps sera venu, il les regardera favorablement. Les justes brilleront, et ils étincelleront comme les feux qui courent à travers les roseaux. Ils jugeront les nations, et ils domineront les peuples, et leur Seigneur régnera éternellement.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Exode 15, 11 et 6',
      la: 'Gloriósus Deus in sanctis suis : mirábilis in maiestáte, fáciens prodígia.\n℣. Déxtera tua, Dómine, glorificáta est in virtúte : déxtera manus tua confrégit inimícos.',
      fr: 'Dieu est glorieux dans ses saints ; admirable dans sa majesté, il fait des prodiges.\n℣. Votre droite, Seigneur, s’est glorifiée par sa force ; votre main droite a brisé les ennemis.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Ecclésiastique 44, 14',
      la: 'Allelúia, allelúia.\n℣. Córpora sanctórum in pace sepúlta sunt, et nómina eórum vivent in generatiónem et generatiónem. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Les corps des saints ont été ensevelis dans la paix, et leurs noms vivront de génération en génération. Alléluia.',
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
      reference: 'Luc 21, 9-19',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Cum audiéritis prǽlia et seditiónes, nolíte terréri : opórtet primum hæc fíeri, sed nondum statim finis. Tunc dicébat illis : Surget gens contra gentem, et regnum advérsus regnum. Et terræmótus magni erunt per loca, et pestiléntiæ, et fames, terrorésque de cælo, et signa magna erunt. Sed ante hæc ómnia inícient vobis manus suas, et persequéntur, tradéntes in synagógas et custódias, trahéntes ad reges et prǽsides propter nomen meum : contínget autem vobis in testimónium. Pónite ergo in córdibus vestris non præmeditári quemádmodum respondeátis. Ego enim dabo vobis os, et sapiéntiam, cui non póterunt resístere, et contradícere omnes adversárii vestri. Tradémini autem a paréntibus, et frátribus, et cognátis, et amícis, et morte affícient ex vobis : et éritis ódio ómnibus propter nomen meum : et capíllus de cápite vestro non períbit. In patiéntia vestra possidébitis ánimas vestras.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Lorsque vous entendrez parler de guerres et de séditions, ne soyez pas effrayés ; car il faut que ces choses arrivent d’abord, mais ce ne sera pas encore aussitôt la fin. Alors il leur dit : Nation se soulèvera contre nation, et royaume contre royaume. Et il y aura de grands tremblements de terre en divers lieux, et des pestes, et des famines, et des choses effrayantes dans le ciel, et de grands signes. Mais, avant tout cela, on mettra les mains sur vous, et on vous persécutera, vous livrant aux synagogues et aux prisons, vous traînant devant les rois et les gouverneurs, à cause de mon nom ; et cela vous arrivera pour que vous rendiez témoignage. Mettez donc dans vos cœurs que vous n’aurez pas à méditer d’avance comment vous répondrez ; car je vous donnerai une bouche et une sagesse auxquelles tous vos adversaires ne pourront résister et contredire. Vous serez livrés par vos parents, et par vos frères, et par vos proches, et par vos amis, et l’on fera mourir plusieurs d’entre vous ; et vous serez haïs de tous à cause de mon nom. Mais pas un cheveu de votre tête ne périra. C’est par votre patience que vous sauverez vos vies.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* à la fin de l’antienne.',
      reference: 'Psaume 67, 36',
      la: 'Mirábilis Deus in sanctis suis : Deus Israël, ipse dabit virtútem, et fortitúdinem plebi suæ : benedíctus Deus, allelúia.',
      fr: 'Dieu est admirable dans ses saints ; le Dieu d’Israël donnera lui-même la puissance et la force à son peuple ; béni soit Dieu, alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Adésto, Dómine, supplicatiónibus nostris, quas in Sanctórum tuórum commemoratióne deférimus : ut, qui nostræ iustítiæ fidúciam non habémus, eórum qui tibi placuérunt, méritis adiuvémur.',
      fr: 'Soyez attentif, Seigneur, aux supplications que nous vous présentons en mémoire de vos Saints, afin que nous, qui n’avons pas confiance en notre justice, nous soyons aidés par les mérites de ceux qui vous ont plu.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Sagesse 3, 4-6',
      la: 'Et si coram homínibus torménta passi sunt, Deus tentávit eos : tamquam aurum in fornáce probávit eos, et quasi holocáusta accépit eos.',
      fr: 'Et s’ils ont souffert des tourments devant les hommes, Dieu les a éprouvés ; il les a mis à l’épreuve comme l’or dans la fournaise, et il les a agréés comme des holocaustes.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Quǽsumus, Dómine, salutáribus repléti mystériis : ut, quorum solémnia celebrámus, eórum oratiónibus adiuvémur.',
      fr: 'Nous vous en prions, Seigneur, nous qui sommes remplis des mystères du salut : que nous soyons aidés par les prières de ceux dont nous célébrons la solennité.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'commun-docteurs',
    titre_la: 'Commúne Doctórum',
    titre_fr: 'Commun des docteurs',
    introit: {
      reference: 'Ecclésiastique 15, 5 ; Psaume 91, 2',
      la: 'In médio Ecclésiæ apéruit os eius : et implévit eum Dóminus spíritu sapiéntiæ et intelléctus : stolam glóriæ índuit eum. ({T. P.} Allelúia, allelúia.)\nPs. Bonum est confitéri Dómino : et psállere nómini tuo, Altíssime.\n℣. Glória Patri.',
      fr: 'Au milieu de l’Église, le Seigneur lui a ouvert la bouche, et il l’a rempli de l’esprit de sagesse et d’intelligence ; il l’a revêtu de la robe de gloire. ({T. P.} Alléluia, alléluia.)\nPs. Il est bon de louer le Seigneur, et de chanter votre nom, ô Très-Haut.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui pópulo tuo ætérnæ salútis beátum N. minístrum tribuísti : præsta, quǽsumus ; ut, quem Doctórem vitæ habúimus in terris, intercessórem habére mereámur in cælis.',
      fr: 'Ô Dieu, qui avez donné à votre peuple le bienheureux N. pour ministre du salut éternel, faites, nous vous en prions, que nous méritions d’avoir pour intercesseur dans les cieux celui que nous avons eu sur la terre pour docteur de la vie.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '2 Timothée 4, 1-8',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Timótheum.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul à Timothée.',
      la: 'Caríssime : Testíficor coram Deo, et Iesu Christo, qui iudicatúrus est vivos et mórtuos, per advéntum ipsíus, et regnum eius : prǽdica verbum, insta opportúne, importúne : árgue, óbsecra, íncrepa in omni patiéntia, et doctrína. Erit enim tempus, cum sanam doctrínam non sustinébunt, sed ad sua desidéria coacervábunt sibi magístros, pruriéntes áuribus, et a veritáte quidem audítum avértent, ad fábulas autem converténtur. Tu vero vígila, in ómnibus labóra, opus fac Evangelístæ, ministérium tuum imple. Sóbrius esto. Ego enim iam delíbor, et tempus resolutiónis meæ instat. Bonum certámen certávi, cursum consummávi, fidem servávi. In réliquo repósita est mihi coróna iustítiæ, quam reddet mihi Dóminus in illa die, iustus iudex : non solum autem mihi, sed et iis, qui díligunt advéntum eius.',
      fr: 'Mon bien-aimé, je t’adjure, devant Dieu et Jésus-Christ, qui doit juger les vivants et les morts, par son avènement et par son règne, prêche la parole, insiste à temps et à contretemps, reprends, supplie, menace, en toute patience et toujours en instruisant. Car il viendra un temps où les hommes ne supporteront plus la saine doctrine ; mais ils amasseront autour d’eux des docteurs selon leurs désirs ; et éprouvant aux oreilles une vive démangeaison, ils détourneront l’ouïe de la vérité, et ils la tourneront vers des fables. Mais toi, sois vigilant, travaille constamment, fais l’œuvre d’un évangéliste, acquitte-toi pleinement de ton ministère ; sois sobre. Car pour moi, je vais être immolé, et le temps de ma dissolution approche. J’ai combattu le bon combat, j’ai achevé ma course, j’ai gardé la foi. Reste la couronne de justice qui m’est réservée, que le Seigneur, le juste juge, me rendra en ce jour-là ; et non seulement à moi, mais aussi à ceux qui aiment son avènement.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Autre épître, à certaines fêtes de docteurs.',
          reference: 'Ecclésiastique 39, 6-14',
          titre_la: 'Léctio libri Sapiéntiæ.',
          titre_fr: 'Lecture du livre de la Sagesse.',
          la: 'Iustus cor suum tradet ad vigilándum dilúculo ad Dóminum, qui fecit illum, et in conspéctu Altíssimi deprecábitur. Apériet os suum in oratióne, et pro delíctis suis deprecábitur. Si enim Dóminus magnus volúerit, spíritu intellegéntiæ replébit illum : et ipse tamquam imbres mittet elóquia sapiéntiæ suæ, et in oratióne confitébitur Dómino : et ipse díriget consílium eius et disciplínam, et in abscónditis suis consiliábitur. Ipse palam fáciet disciplínam doctrínæ suæ, et in lege testaménti Dómini gloriábitur. Collaudábunt multi sapiéntiam eius, et usque in sǽculum non delébitur. Non recédet memória eius, et nomen eius requirétur a generatióne in generatiónem. Sapiéntiam eius enarrábunt gentes, et laudem eius enuntiábit ecclésia.',
          fr: 'Le juste appliquera son cœur à veiller dès le matin auprès du Seigneur qui l’a créé, et il priera en présence du Très-Haut. Il ouvrira sa bouche pour la prière, et il demandera pardon pour ses péchés. Car si le souverain Seigneur le veut, il le remplira de l’esprit d’intelligence, et alors il répandra comme la pluie les paroles de sa sagesse, et il glorifiera le Seigneur dans la prière. Il réglera ses conseils et sa doctrine, et il méditera les secrets de Dieu. Il publiera les instructions de sa doctrine, et il mettra sa gloire dans la loi de l’alliance du Seigneur. Beaucoup loueront sa sagesse, et il ne sera jamais oublié. Sa mémoire ne s’effacera point, et son nom sera honoré de génération en génération. Les nations publieront sa sagesse, et l’assemblée célébrera ses louanges.',
          origine_texte: 'source',
          origine_fr: 'fillion',
          revise: true,
          niveau: 'rubrique'
        }
      ]
    },
    graduel: {
      reference: 'Psaume 36, 30-31',
      la: 'Os iusti meditábitur sapiéntiam, et lingua eius loquétur iudícium.\n℣. Lex Dei eius in corde ipsíus : et non supplantabúntur gressus eius.',
      fr: 'La bouche du juste méditera la sagesse, et sa langue énoncera le jugement.\n℣. La loi de son Dieu est dans son cœur, et ses pas ne chancelleront point.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Ecclésiastique 45, 9',
      la: 'Allelúia, allelúia.\n℣. Amávit eum Dóminus, et ornávit eum : stolam glóriæ índuit eum. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Le Seigneur l’a aimé, et il l’a orné ; il l’a revêtu de la robe de gloire. Alléluia.',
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
        reference: 'Ecclésiastique 45, 9 ; Osée 14, 6',
        la: 'Allelúia, allelúia.\n℣. Amávit eum Dóminus, et ornávit eum : stolam glóriæ índuit eum. Allelúia.\n℣. Iustus germinábit sicut lílium : et florébit in ætérnum ante Dóminum. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Le Seigneur l’a aimé, et il l’a orné ; il l’a revêtu de la robe de gloire. Alléluia.\n℣. Le juste germera comme le lis, et il fleurira éternellement devant le Seigneur. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Matthieu 5, 13-19',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Vos estis sal terræ. Quod si sal evanúerit, in quo saliétur ? Ad níhilum valet ultra, nisi ut mittátur foras, et conculcétur ab homínibus. Vos estis lux mundi. Non potest cívitas abscóndi supra montem pósita. Neque accéndunt lucérnam, et ponunt eam sub módio, sed super candelábrum, ut lúceat ómnibus qui in domo sunt. Sic lúceat lux vestra coram homínibus, ut vídeant ópera vestra bona, et gloríficent Patrem vestrum, qui in cælis est. Nolíte putáre, quóniam veni sólvere legem, aut prophétas : non veni sólvere, sed adimplére. Amen quippe dico vobis, donec tránseat cælum et terra, ióta unum, aut unus apex non præteríbit a lege, donec ómnia fiant. Qui ergo sólverit unum de mandátis istis mínimis, et docúerit sic hómines, mínimus vocábitur in regno cælórum : qui autem fécerit, et docúerit, hic magnus vocábitur in regno cælórum.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Vous êtes le sel de la terre. Mais si le sel s’affadit, avec quoi le salera-t-on ? Il n’est plus bon qu’à être jeté dehors, et foulé aux pieds par les hommes. Vous êtes la lumière du monde. Une ville située sur une montagne ne peut être cachée ; et on n’allume pas une lampe pour la mettre sous le boisseau, mais on la met sur le candélabre, afin qu’elle éclaire tous ceux qui sont dans la maison. Que votre lumière luise ainsi devant les hommes, afin qu’ils voient vos bonnes œuvres, et qu’ils glorifient votre Père qui est dans les cieux. Ne pensez pas que je sois venu abolir la loi ou les prophètes ; je ne suis pas venu les abolir, mais les accomplir. Car en vérité, je vous le dis, jusqu’à ce que passent le ciel et la terre, un seul iota ou un seul trait ne disparaîtra pas de la loi, que tout ne soit accompli. Celui donc qui violera l’un de ces plus petits commandements, et qui enseignera les hommes à le faire, sera appelé le plus petit dans le royaume des cieux ; mais celui qui fera et enseignera, celui-là sera appelé grand dans le royaume des cieux.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 91, 13',
      la: 'Iustus ut palma florébit : sicut cedrus, quæ in Líbano est, multiplicábitur. ({T. P.} Allelúia.)',
      fr: 'Le juste fleurira comme le palmier ; il se multipliera comme le cèdre du Liban. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      rubrique: 'Pour un docteur pontife :',
      la: 'Sancti N. Pontíficis tui atque Doctóris nobis, Dómine, pia non desit orátio : quæ et múnera nostra concíliet ; et tuam nobis indulgéntiam semper obtíneat.',
      fr: 'Que la pieuse prière de saint N., votre Pontife et Docteur, ne nous manque pas, Seigneur : qu’elle rende nos dons agréables, et qu’elle nous obtienne toujours votre indulgence.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour un docteur non pontife :',
          la: 'Sancti N. Confessóris tui atque Doctóris nobis, Dómine, pia non desit orátio : quæ et múnera nostra concíliet ; et tuam nobis indulgéntiam semper obtíneat.',
          fr: 'Que la pieuse prière de saint N., votre Confesseur et Docteur, ne nous manque pas, Seigneur : qu’elle rende nos dons agréables, et qu’elle nous obtienne toujours votre indulgence.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    },
    communion: {
      reference: 'Luc 12, 42',
      la: 'Fidélis servus, et prudens, quem constítuit Dóminus super famíliam suam : ut det illis in témpore trítici mensúram. ({T. P.} Allelúia.)',
      fr: 'Voici le serviteur fidèle et prudent que le Seigneur a établi sur sa famille, pour leur donner en son temps leur mesure de blé. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      rubrique: 'Pour un docteur pontife :',
      la: 'Ut nobis, Dómine, tua sacrifícia dent salútem : beátus N. Póntifex tuus et Doctor egrégius, quǽsumus, precátor accédat.',
      fr: 'Afin que votre sacrifice nous donne le salut, Seigneur, que le bienheureux N., votre Pontife et éminent Docteur, nous vous en prions, intercède pour nous.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique',
      autres: [
        {
          rubrique: 'Pour un docteur non pontife :',
          la: 'Ut nobis, Dómine, tua sacrifícia dent salútem : beátus N. Conféssor tuus et Doctor egrégius, quǽsumus, precátor accédat.',
          fr: 'Afin que votre sacrifice nous donne le salut, Seigneur, que le bienheureux N., votre Confesseur et éminent Docteur, nous vous en prions, intercède pour nous.',
          conclusion: 'per-dominum',
          origine_texte: 'source',
          origine_fr: 'claude',
          niveau: 'rubrique'
        }
      ]
    }
  },
  {
    code: 'commun-confesseur-non-pontife-os-iusti',
    titre_la: 'Commúne Confessóris non Pontíficis, Missa Os iusti',
    titre_fr: 'Commun d’un confesseur non pontife, messe Os iusti',
    introit: {
      reference: 'Psaume 36, 30-31 ; Psaume 36, 1',
      la: 'Os iusti meditábitur sapiéntiam, et lingua eius loquétur iudícium : lex Dei eius in corde ipsíus. ({T. P.} Allelúia, allelúia.)\nPs. Noli æmulári in malignántibus : neque zeláveris faciéntes iniquitátem.\n℣. Glória Patri.',
      fr: 'La bouche du juste méditera la sagesse, et sa langue énoncera le jugement ; la loi de son Dieu est dans son cœur. ({T. P.} Alléluia, alléluia.)\nPs. Ne porte pas envie aux méchants, et ne sois pas jaloux de ceux qui commettent l’iniquité.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui nos beáti N. Confessóris tui ánnua solemnitáte lætíficas : concéde propítius ; ut, cuius natalícia cólimus, étiam actiónes imitémur.',
      fr: 'Ô Dieu, qui nous réjouissez par la solennité annuelle du bienheureux N., votre Confesseur, accordez-nous, dans votre bonté, d’imiter aussi les actions de celui dont nous célébrons la naissance au ciel.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Ecclésiastique 31, 8-11',
      titre_la: 'Léctio libri Sapiéntiæ.',
      titre_fr: 'Lecture du livre de la Sagesse.',
      la: 'Beátus vir, qui invéntus est sine mácula : et qui post aurum non ábiit, nec sperávit in pecúnia et thesáuris. Quis est hic, et laudábimus eum ? fecit enim mirabília in vita sua. Qui probátus est in illo, et perféctus est, erit illi glória ætérna : qui pótuit tránsgredi, et non est transgréssus : fácere mala, et non fecit : ídeo stabilíta sunt bona illíus in Dómino, et eleemósynas illíus enarrábit omnis ecclésia sanctórum.',
      fr: 'Heureux l’homme qui a été trouvé sans tache, qui n’a pas couru après l’or, et qui n’a pas mis son espérance dans l’argent et dans les trésors. Qui est-il ? et nous le louerons, car il a fait des choses merveilleuses durant sa vie. Il a été éprouvé par l’or et trouvé parfait, il aura une gloire éternelle ; il a pu violer la loi, et il ne l’a point violée ; il a pu faire le mal, et il ne l’a pas fait. C’est pourquoi ses biens ont été affermis dans le Seigneur, et toute l’assemblée des saints publiera ses aumônes.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 91, 13-14 ; Psaume 91, 3',
      la: 'Iustus ut palma florébit : sicut cedrus Líbani multiplicábitur in domo Dómini.\n℣. Ad annuntiándum mane misericórdiam tuam, et veritátem tuam per noctem.',
      fr: 'Le juste fleurira comme le palmier ; il se multipliera comme le cèdre du Liban dans la maison du Seigneur.\n℣. Pour annoncer le matin votre miséricorde, et votre vérité durant la nuit.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Jacques 1, 12',
      la: 'Allelúia, allelúia.\n℣. Beátus vir, qui suffert tentatiónem : quóniam cum probátus fúerit, accípiet corónam vitæ. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Heureux l’homme qui supporte la tentation ; car, lorsqu’il aura été éprouvé, il recevra la couronne de vie. Alléluia.',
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
        reference: 'Jacques 1, 12 ; Ecclésiastique 45, 9',
        la: 'Allelúia, allelúia.\n℣. Beátus vir, qui suffert tentatiónem : quóniam cum probátus fúerit, accípiet corónam vitæ. Allelúia.\n℣. Amávit eum Dóminus, et ornávit eum : stolam glóriæ índuit eum. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Heureux l’homme qui supporte la tentation ; car, lorsqu’il aura été éprouvé, il recevra la couronne de vie. Alléluia.\n℣. Le Seigneur l’a aimé, et il l’a orné ; il l’a revêtu de la robe de gloire. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Luc 12, 35-40',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Sint lumbi vestri præcíncti, et lucérnæ ardéntes in mánibus vestris, et vos símiles homínibus exspectántibus dóminum suum, quando revertátur a núptiis : ut, cum vénerit, et pulsáverit, conféstim apériant ei. Beáti servi illi, quos, cum vénerit dóminus, invénerit vigilántes : amen dico vobis, quod præcínget se, et fáciet illos discúmbere, et tránsiens ministrábit illis. Et si vénerit in secúnda vigília, et si in tértia vigília vénerit, et ita invénerit, beáti sunt servi illi. Hoc autem scitóte, quóniam si sciret paterfamílias, qua hora fur veníret, vigiláret útique, et non síneret pérfodi domum suam. Et vos estóte paráti : quia qua hora non putátis, Fílius hóminis véniet.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Que vos reins soient ceints, et les lampes allumées dans vos mains. Et vous, soyez semblables à des hommes qui attendent que leur maître revienne des noces, afin que, lorsqu’il arrivera et frappera, ils lui ouvrent aussitôt. Heureux ces serviteurs que le maître, à son arrivée, trouvera veillant ; en vérité, je vous le dis, il se ceindra, les fera asseoir à table, et passant devant eux, il les servira. Et, s’il vient à la seconde veille, s’il vient à la troisième veille, et qu’il les trouve en cet état, heureux sont ces serviteurs ! Or sachez que, si le père de famille savait à quelle heure le voleur doit venir, il veillerait certainement, et ne laisserait pas percer sa maison. Vous aussi, soyez prêts ; car, à l’heure que vous ne pensez pas, le Fils de l’homme viendra.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 88, 25',
      la: 'Véritas mea, et misericórdia mea cum ipso : et in nómine meo exaltábitur cornu eius. ({T. P.} Allelúia.)',
      fr: 'Ma vérité et ma miséricorde sont avec lui ; et en mon nom sa puissance s’élèvera. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Laudis tibi, Dómine, hóstias immolámus in tuórum commemoratióne Sanctórum : quibus nos et præséntibus éxui malis confídimus, et futúris.',
      fr: 'Nous vous immolons, Seigneur, des hosties de louange en mémoire de vos Saints ; par elles, nous avons confiance d’être délivrés des maux présents et futurs.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Matthieu 24, 46-47',
      la: 'Beátus servus, quem, cum vénerit Dóminus, invénerit vigilántem : amen dico vobis, super ómnia bona sua constítuet eum. ({T. P.} Allelúia.)',
      fr: 'Heureux le serviteur que le Seigneur, à son arrivée, trouvera veillant ; en vérité, je vous le dis, il l’établira sur tous ses biens. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Refécti cibo potúque cælésti, Deus noster, te súpplices exorámus : ut, in cuius hæc commemoratióne percépimus, eius muniámur et précibus.',
      fr: 'Refaits par la nourriture et le breuvage célestes, nous vous supplions humblement, notre Dieu, que nous soyons fortifiés aussi par les prières de celui en mémoire duquel nous les avons reçus.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'commun-confesseur-non-pontife-iustus',
    titre_la: 'Commúne Confessóris non Pontíficis, Missa Iustus',
    titre_fr: 'Commun d’un confesseur non pontife, messe Iustus',
    introit: {
      reference: 'Psaume 91, 13-14 ; Psaume 91, 2',
      la: 'Iustus ut palma florébit : sicut cedrus Líbani multiplicábitur : plantátus in domo Dómini : in átriis domus Dei nostri. ({T. P.} Allelúia, allelúia.)\nPs. Bonum est confitéri Dómino : et psállere nómini tuo, Altíssime.\n℣. Glória Patri.',
      fr: 'Le juste fleurira comme le palmier ; il se multipliera comme le cèdre du Liban ; planté dans la maison du Seigneur, dans les parvis de la maison de notre Dieu. ({T. P.} Alléluia, alléluia.)\nPs. Il est bon de louer le Seigneur, et de chanter votre nom, ô Très-Haut.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Adésto, Dómine, supplicatiónibus nostris, quas in beáti N. Confessóris tui solemnitáte deférimus : ut, qui nostræ iustítiæ fidúciam non habémus, eius, qui tibi plácuit, précibus adiuvémur.',
      fr: 'Soyez attentif, Seigneur, aux supplications que nous vous présentons en la solennité du bienheureux N., votre Confesseur, afin que nous, qui n’avons pas confiance en notre justice, nous soyons aidés par les prières de celui qui vous a plu.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '1 Corinthiens 4, 9-14',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Corínthios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Corinthiens.',
      la: 'Fratres : Spectáculum facti sumus mundo, et Ángelis, et homínibus. Nos stulti propter Christum, vos autem prudéntes in Christo : nos infírmi, vos autem fortes : vos nóbiles, nos autem ignóbiles. Usque in hanc horam et esurímus, et sitímus, et nudi sumus, et cólaphis cǽdimur, et instábiles sumus, et laborámus operántes mánibus nostris : maledícimur, et benedícimus : persecutiónem pátimur, et sustinémus : blasphemámur, et obsecrámus : tamquam purgaménta huius mundi facti sumus, ómnium peripséma usque adhuc. Non ut confúndam vos, hæc scribo, sed ut fílios meos caríssimos móneo : in Christo Iesu Dómino nostro.',
      fr: 'Mes frères, nous sommes donnés en spectacle au monde, et aux anges, et aux hommes. Nous, nous sommes fous à cause du Christ, mais vous, vous êtes sages dans le Christ ; nous sommes faibles, et vous êtes forts ; vous êtes honorés, et nous sommes méprisés. Jusqu’à cette heure nous souffrons la faim, la soif, la nudité ; on nous frappe au visage, nous n’avons pas de demeure stable ; nous nous fatiguons à travailler de nos mains ; on nous maudit, et nous bénissons ; on nous persécute, et nous le supportons ; on nous blasphème, et nous prions ; nous sommes devenus comme les ordures du monde, comme les balayures de tous jusqu’à présent. Ce n’est pas pour vous faire honte que je vous écris cela, mais je vous avertis comme mes enfants bien-aimés, dans le Christ Jésus notre Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 36, 30-31',
      la: 'Os iusti meditábitur sapiéntiam, et lingua eius loquétur iudícium.\n℣. Lex Dei eius in corde ipsíus : et non supplantabúntur gressus eius.',
      fr: 'La bouche du juste méditera la sagesse, et sa langue énoncera le jugement.\n℣. La loi de son Dieu est dans son cœur, et ses pas ne chancelleront point.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 111, 1',
      la: 'Allelúia, allelúia.\n℣. Beátus vir, qui timet Dóminum : in mandátis eius cupit nimis. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Heureux l’homme qui craint le Seigneur ; il mettra toutes ses délices dans ses commandements. Alléluia.',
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
        reference: 'Psaume 111, 1 ; Osée 14, 6',
        la: 'Allelúia, allelúia.\n℣. Beátus vir, qui timet Dóminum : in mandátis eius cupit nimis. Allelúia.\n℣. Iustus germinábit sicut lílium : et florébit in ætérnum ante Dóminum. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Heureux l’homme qui craint le Seigneur ; il mettra toutes ses délices dans ses commandements. Alléluia.\n℣. Le juste germera comme le lis, et il fleurira éternellement devant le Seigneur. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Luc 12, 32-34',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Nolíte timére, pusíllus grex, quia complácuit Patri vestro dare vobis regnum. Véndite quæ possidétis, et date eleemósynam. Fácite vobis sácculos, qui non veteráscunt, thesáurum non deficiéntem in cælis : quo fur non apprópiat, neque tínea corrúmpit. Ubi enim thesáurus vester est, ibi et cor vestrum erit.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Ne craignez point, petit troupeau ; car il a plu à votre Père de vous donner le royaume. Vendez ce que vous possédez et donnez-le en aumônes ; faites-vous des bourses qui ne s’usent point, un trésor inépuisable dans les cieux, dont le voleur n’approche pas et que le ver ne détruit pas. Car où est votre trésor, là sera aussi votre cœur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 20, 2-3',
      la: 'In virtúte tua, Dómine, lætábitur iustus, et super salutáre tuum exsultábit veheménter : desidérium ánimæ eius tribuísti ei. ({T. P.} Allelúia.)',
      fr: 'Seigneur, le juste se réjouira dans votre force, et il tressaillira vivement d’allégresse à cause de votre salut ; vous lui avez accordé le désir de son âme. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Præsta nobis, quǽsumus, omnípotens Deus : ut nostræ humilitátis oblátio, et pro tuórum tibi grata sit honóre Sanctórum, et nos córpore páriter et mente puríficet.',
      fr: 'Accordez-nous, nous vous en prions, Dieu tout-puissant, que l’offrande de notre humilité vous soit agréable pour l’honneur de vos Saints, et qu’elle nous purifie à la fois de corps et d’esprit.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Matthieu 19, 28-29',
      la: 'Amen dico vobis, quod vos, qui reliquístis ómnia, et secúti estis me, céntuplum accipiétis, et vitam ætérnam possidébitis. ({T. P.} Allelúia.)',
      fr: 'En vérité, je vous le dis : vous qui avez tout quitté et qui m’avez suivi, vous recevrez le centuple, et vous posséderez la vie éternelle. ({T. P.} Alléluia.)',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Quǽsumus, omnípotens Deus : ut, qui cæléstia aliménta percépimus ; intercedénte beáto N. Confessóre tuo, per hæc contra ómnia advérsa muniámur.',
      fr: 'Nous vous en prions, Dieu tout-puissant : que nous, qui avons reçu les aliments célestes, nous soyons fortifiés par eux contre toute adversité, par l’intercession du bienheureux N., votre Confesseur.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'sainte-marie-samedi-noel',
    titre_la: 'Missa de S. María in Sábbato, a Nativitáte Dómini usque ad Purificatiónem',
    titre_fr: 'Messe de la Sainte Vierge le samedi, de Noël à la Purification',
    preface: 'vierge',
    introit: {
      reference: 'Psaume 44, 13 et 15-16 ; Psaume 44, 2',
      la: 'Vultum tuum deprecabúntur omnes dívites plebis : adducéntur Regi vírgines post eam : próximæ eius adducéntur tibi in lætítia et exsultatióne.\nPs. Eructávit cor meum verbum bonum : dico ego ópera mea Regi.\n℣. Glória Patri.',
      fr: 'Tous les riches du peuple imploreront votre visage ; des vierges seront amenées au Roi à sa suite ; ses compagnes vous seront amenées dans la joie et l’allégresse.\nPs. De mon cœur a jailli une bonne parole ; je dis mes œuvres au Roi.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui salútis ætérnæ, beátæ Maríæ virginitáte fecúnda, humáno géneri prǽmia præstitísti : tríbue, quǽsumus ; ut ipsam pro nobis intercédere sentiámus, per quam merúimus auctórem vitæ suscípere, Dóminum nostrum Iesum Christum Fílium tuum :',
      fr: 'Ô Dieu, qui, par la virginité féconde de la bienheureuse Marie, avez procuré au genre humain les récompenses du salut éternel, accordez-nous, nous vous en prions, de sentir qu’elle intercède pour nous, elle par qui nous avons mérité de recevoir l’auteur de la vie, Notre-Seigneur Jésus-Christ, votre Fils.',
      conclusion: 'qui-tecum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: { renvoi: 'noel-aurore' },
    graduel: {
      reference: 'Psaume 44, 3 et 2',
      la: 'Speciósus forma præ fíliis hóminum : diffúsa est grátia in lábiis tuis.\n℣. Eructávit cor meum verbum bonum : dico ego ópera mea Regi : lingua mea cálamus scribæ velóciter scribéntis.',
      fr: 'Vous êtes le plus beau des enfants des hommes ; la grâce est répandue sur vos lèvres.\n℣. De mon cœur a jailli une bonne parole ; je dis mes œuvres au Roi ; ma langue est le roseau du scribe qui écrit rapidement.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      la: 'Allelúia, allelúia.\n℣. Post partum, Virgo, invioláta permansísti : Dei Génetrix, intercéde pro nobis. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Après l’enfantement, ô Vierge, vous êtes demeurée sans tache ; Mère de Dieu, intercédez pour nous. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      la: 'Gaude, María Virgo, cunctas hǽreses sola interemísti.\n℣. Quæ Gabriélis Archángeli dictis credidísti.\n℣. Dum Virgo Deum et hóminem genuísti : et post partum, Virgo, invioláta permansísti.\n℣. Dei Génetrix, intercéde pro nobis.',
      fr: 'Réjouissez-vous, Vierge Marie : vous seule avez détruit toutes les hérésies.\n℣. Vous avez cru aux paroles de l’Archange Gabriel.\n℣. Demeurant Vierge, vous avez enfanté celui qui est Dieu et homme ; et après l’enfantement, ô Vierge, vous êtes demeurée sans tache.\n℣. Mère de Dieu, intercédez pour nous.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Luc 2, 15-20',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Pastóres loquebántur ad ínvicem : Transeámus usque Béthlehem, et videámus hoc verbum, quod factum est, quod Dóminus osténdit nobis. Et venérunt festinántes : et invenérunt Maríam, et Ioseph, et infántem pósitum in præsépio. Vidéntes autem cognovérunt de verbo, quod dictum erat illis de púero hoc. Et omnes, qui audiérunt, miráti sunt : et de his, quæ dicta erant a pastóribus ad ipsos. María autem conservábat ómnia verba hæc, cónferens in corde suo. Et revérsi sunt pastóres glorificántes, et laudántes Deum in ómnibus, quæ audíerant, et víderant, sicut dictum est ad illos.',
      fr: 'En ce temps-là, les bergers se disaient l’un à l’autre : Passons jusqu’à Bethléem, et voyons ce qui est arrivé, ce que le Seigneur nous a fait connaître. Et ils y allèrent en grande hâte, et ils trouvèrent Marie et Joseph, et l’enfant couché dans une crèche. Et en le voyant, ils reconnurent la vérité de ce qui leur avait été dit au sujet de cet enfant. Et tous ceux qui l’entendirent admirèrent ce qui leur avait été raconté par les bergers. Or Marie conservait toutes ces choses, les repassant dans son cœur. Et les bergers s’en retournèrent, glorifiant et louant Dieu de tout ce qu’ils avaient entendu et vu, selon ce qu’il leur avait été dit.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      la: 'Felix namque es, sacra Virgo María, et omni laude digníssima : quia ex te ortus est sol iustítiæ, Christus Deus noster.',
      fr: 'Vous êtes heureuse, sainte Vierge Marie, et très digne de toute louange ; car de vous s’est levé le soleil de justice, le Christ notre Dieu.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Tua, Dómine, propitiatióne, et beátæ Maríæ semper Vírginis intercessióne, ad perpétuam atque præséntem hæc oblátio nobis profíciat prosperitátem et pacem.',
      fr: 'Par votre miséricorde, Seigneur, et par l’intercession de la bienheureuse Marie toujours Vierge, que cette offrande nous procure la prospérité et la paix, pour toujours et dans le présent.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      la: 'Beáta víscera Maríæ Vírginis, quæ portavérunt ætérni Patris Fílium.',
      fr: 'Heureuses les entrailles de la Vierge Marie, qui ont porté le Fils du Père éternel.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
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
    code: 'sainte-marie-samedi-septuagesime',
    titre_la: 'Missa de S. María in Sábbato, a die 3 Februárii usque ad fériam IV Hebdómadæ sanctæ',
    titre_fr: 'Messe de la Sainte Vierge le samedi, du 3 février au Mercredi saint',
    preface: 'vierge',
    rubrique: 'Le samedi, on dit le *Glória*.',
    introit: {
      reference: 'Psaume 44, 2',
      la: 'Salve, sancta parens, eníxa puérpera Regem : qui cælum terrámque regit in sǽcula sæculórum.\nPs. Eructávit cor meum verbum bonum : dico ego ópera mea Regi.\n℣. Glória Patri.',
      fr: 'Salut, sainte Mère, qui avez mis au monde le Roi qui régit le ciel et la terre dans les siècles des siècles.\nPs. De mon cœur a jailli une bonne parole ; je dis mes œuvres au Roi.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Concéde nos fámulos tuos, quǽsumus, Dómine Deus, perpétua mentis et córporis sanitáte gaudére : et, gloriósa beátæ Maríæ semper Vírginis intercessióne, a præsénti liberári tristítia, et ætérna pérfrui lætítia.',
      fr: 'Accordez-nous, nous vous en prions, Seigneur Dieu, à nous vos serviteurs, de jouir d’une perpétuelle santé de l’âme et du corps ; et, par la glorieuse intercession de la bienheureuse Marie toujours Vierge, d’être délivrés de la tristesse présente, et de goûter pleinement l’éternelle joie.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Ecclésiastique 24, 14-16',
      titre_la: 'Léctio libri Sapiéntiæ.',
      titre_fr: 'Lecture du livre de la Sagesse.',
      la: 'Ab inítio, et ante sǽcula creáta sum, et usque ad futúrum sǽculum non désinam, et in habitatióne sancta coram ipso ministrávi. Et sic in Sion firmáta sum, et in civitáte sanctificáta simíliter requiévi, et in Ierúsalem potéstas mea. Et radicávi in pópulo honorificáto, et in parte Dei mei heréditas illíus, et in plenitúdine sanctórum deténtio mea.',
      fr: 'J’ai été créée dès le commencement et avant les siècles, et je ne cesserai point d’être dans la suite des âges ; et j’ai exercé devant lui mon ministère dans la maison sainte. J’ai été ainsi affermie dans Sion ; j’ai trouvé mon repos dans la cité sainte, et ma puissance est établie dans Jérusalem. J’ai pris racine au milieu du peuple glorifié, dont l’héritage est le partage de mon Dieu, et j’ai établi ma demeure dans l’assemblée des saints.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      la: 'Benedícta et venerábilis es, Virgo María : quæ sine tactu pudóris invénta es mater Salvatóris.\n℣. Virgo Dei Génetrix, quem totus non capit orbis, in tua se clausit víscera factus homo.',
      fr: 'Vous êtes bénie et digne de vénération, Vierge Marie, vous qui, sans atteinte à votre pureté, avez été trouvée mère du Sauveur.\n℣. Vierge, Mère de Dieu, celui que le monde entier ne contient pas s’est enfermé dans vos entrailles, en se faisant homme.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Nombres 17, 8',
      la: 'Allelúia, allelúia.\n℣. Virga Iesse flóruit : Virgo Deum et hóminem génuit : pacem Deus réddidit, in se reconcílians ima summis. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. La tige de Jessé a fleuri ; une Vierge a enfanté celui qui est Dieu et homme ; Dieu a rendu la paix, réconciliant en lui-même le plus bas avec le plus haut. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      la: 'Gaude, María Virgo, cunctas hǽreses sola interemísti.\n℣. Quæ Gabriélis Archángeli dictis credidísti.\n℣. Dum Virgo Deum et hóminem genuísti : et post partum, Virgo, invioláta permansísti.\n℣. Dei Génetrix, intercéde pro nobis.',
      fr: 'Réjouissez-vous, Vierge Marie : vous seule avez détruit toutes les hérésies.\n℣. Vous avez cru aux paroles de l’Archange Gabriel.\n℣. Demeurant Vierge, vous avez enfanté celui qui est Dieu et homme ; et après l’enfantement, ô Vierge, vous êtes demeurée sans tache.\n℣. Mère de Dieu, intercédez pour nous.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Luc 11, 27-28',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Loquénte Iesu ad turbas, extóllens vocem quædam múlier de turba, dixit illi : Beátus venter, qui te portávit, et úbera, quæ suxísti. At ille dixit : Quinímmo beáti, qui áudiunt verbum Dei, et custódiunt illud.',
      fr: 'En ce temps-là, tandis que Jésus parlait aux foules, une femme, élevant la voix du milieu de la foule, lui dit : Heureux le sein qui vous a porté, et les mamelles qui vous ont allaité. Mais il dit : Heureux plutôt ceux qui écoutent la parole de Dieu et qui la gardent.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      la: 'Felix namque es, sacra Virgo María, et omni laude digníssima : quia ex te ortus est sol iustítiæ, Christus Deus noster.',
      fr: 'Vous êtes heureuse, sainte Vierge Marie, et très digne de toute louange ; car de vous s’est levé le soleil de justice, le Christ notre Dieu.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Tua, Dómine, propitiatióne, et beátæ Maríæ semper Vírginis intercessióne, ad perpétuam atque præséntem hæc oblátio nobis profíciat prosperitátem et pacem.',
      fr: 'Par votre miséricorde, Seigneur, et par l’intercession de la bienheureuse Marie toujours Vierge, que cette offrande nous procure la prospérité et la paix, pour toujours et dans le présent.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      la: 'Beáta víscera Maríæ Vírginis, quæ portavérunt ætérni Patris Fílium.',
      fr: 'Heureuses les entrailles de la Vierge Marie, qui ont porté le Fils du Père éternel.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Sumptis, Dómine, salútis nostræ subsídiis : da, quǽsumus, beátæ Maríæ semper Vírginis patrocíniis nos ubíque prótegi ; in cuius veneratióne hæc tuæ obtúlimus maiestáti.',
      fr: 'Après avoir reçu, Seigneur, les secours de notre salut, accordez-nous, nous vous en prions, d’être protégés en tout lieu par le patronage de la bienheureuse Marie toujours Vierge, en l’honneur de laquelle nous avons présenté ces offrandes à votre majesté.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'sainte-marie-samedi-pascal',
    titre_la: 'Missa de S. María in Sábbato, témpore pascháli',
    titre_fr: 'Messe de la Sainte Vierge le samedi, au temps pascal',
    preface: 'vierge',
    rubrique: 'Le samedi, on dit le *Glória*.',
    introit: {
      reference: 'Psaume 44, 2',
      la: 'Salve, sancta parens, eníxa puérpera Regem : qui cælum, terrámque regit in sǽcula sæculórum, allelúia, allelúia.\nPs. Eructávit cor meum verbum bonum : dico ego ópera mea Regi.\n℣. Glória Patri.',
      fr: 'Salut, sainte Mère, qui avez mis au monde le Roi qui régit le ciel et la terre dans les siècles des siècles, alléluia, alléluia.\nPs. De mon cœur a jailli une bonne parole ; je dis mes œuvres au Roi.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Concéde nos fámulos tuos, quǽsumus, Dómine Deus, perpétua mentis et córporis sanitáte gaudére : et, gloriósa beátæ Maríæ semper Vírginis intercessióne, a præsénti liberári tristítia, et ætérna pérfrui lætítia.',
      fr: 'Accordez-nous, nous vous en prions, Seigneur Dieu, à nous vos serviteurs, de jouir d’une perpétuelle santé de l’âme et du corps ; et, par la glorieuse intercession de la bienheureuse Marie toujours Vierge, d’être délivrés de la tristesse présente, et de goûter pleinement l’éternelle joie.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Ecclésiastique 24, 14-16',
      titre_la: 'Léctio libri Sapiéntiæ.',
      titre_fr: 'Lecture du livre de la Sagesse.',
      la: 'Ab inítio, et ante sǽcula creáta sum, et usque ad futúrum sǽculum non désinam, et in habitatióne sancta coram ipso ministrávi. Et sic in Sion firmáta sum, et in civitáte sanctificáta simíliter requiévi, et in Ierúsalem potéstas mea. Et radicávi in pópulo honorificáto, et in parte Dei mei heréditas illíus, et in plenitúdine sanctórum deténtio mea.',
      fr: 'J’ai été créée dès le commencement et avant les siècles, et je ne cesserai point d’être dans la suite des âges ; et j’ai exercé devant lui mon ministère dans la maison sainte. J’ai été ainsi affermie dans Sion ; j’ai trouvé mon repos dans la cité sainte, et ma puissance est établie dans Jérusalem. J’ai pris racine au milieu du peuple glorifié, dont l’héritage est le partage de mon Dieu, et j’ai établi ma demeure dans l’assemblée des saints.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Nombres 17, 8 ; Luc 1, 28',
      la: 'Allelúia, allelúia.\n℣. Virga Iesse flóruit : Virgo Deum et hóminem génuit : pacem Deus réddidit, in se reconcílians ima summis. Allelúia.\n℣. Ave, María, grátia plena : Dóminus tecum : benedícta tu in muliéribus. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. La tige de Jessé a fleuri ; une Vierge a enfanté celui qui est Dieu et homme ; Dieu a rendu la paix, réconciliant en lui-même le plus bas avec le plus haut. Alléluia.\n℣. Je vous salue, Marie, pleine de grâce : le Seigneur est avec vous ; vous êtes bénie entre les femmes. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Jean 19, 25-27',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Stabant iuxta crucem Iesu mater eius, et soror matris eius María Cléophæ, et María Magdaléne. Cum vidísset ergo Iesus matrem, et discípulum stantem, quem diligébat, dicit matri suæ : Múlier, ecce fílius tuus. Deínde dicit discípulo : Ecce mater tua. Et ex illa hora accépit eam discípulus in sua.',
      fr: 'En ce temps-là, près de la croix de Jésus se tenaient sa mère, et la sœur de sa mère, Marie, femme de Cléophas, et Marie-Madeleine. Ayant donc vu sa mère, et, auprès d’elle, le disciple qu’il aimait, Jésus dit à sa mère : Femme, voilà votre fils. Puis il dit au disciple : Voilà ta mère. Et, à partir de cette heure, le disciple la prit chez lui.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      la: 'Beáta es, Virgo María, quæ ómnium portásti Creatórem : genuísti qui te fecit, et in ætérnum pérmanes Virgo, allelúia.',
      fr: 'Vous êtes bienheureuse, Vierge Marie, vous qui avez porté le Créateur de toutes choses ; vous avez enfanté celui qui vous a faite, et vous demeurez Vierge éternellement, alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Tua, Dómine, propitiatióne, et beátæ Maríæ semper Vírginis intercessióne, ad perpétuam atque præséntem hæc oblátio nobis profíciat prosperitátem et pacem.',
      fr: 'Par votre miséricorde, Seigneur, et par l’intercession de la bienheureuse Marie toujours Vierge, que cette offrande nous procure la prospérité et la paix, pour toujours et dans le présent.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      la: 'Beáta víscera Maríæ Vírginis, quæ portavérunt ætérni Patris Fílium, allelúia.',
      fr: 'Heureuses les entrailles de la Vierge Marie, qui ont porté le Fils du Père éternel, alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Sumptis, Dómine, salútis nostræ subsídiis : da, quǽsumus, beátæ Maríæ semper Vírginis patrocíniis nos ubíque prótegi ; in cuius veneratióne hæc tuæ obtúlimus maiestáti.',
      fr: 'Après avoir reçu, Seigneur, les secours de notre salut, accordez-nous, nous vous en prions, d’être protégés en tout lieu par le patronage de la bienheureuse Marie toujours Vierge, en l’honneur de laquelle nous avons présenté ces offrandes à votre majesté.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: 'sainte-marie-samedi-pentecote',
    titre_la: 'Missa de S. María in Sábbato, a festo sanctíssimæ Trinitátis usque ad sábbatum ante Domínicam primam Advéntus',
    titre_fr: 'Messe de la Sainte Vierge le samedi, de la Trinité à l’Avent',
    preface: 'vierge',
    rubrique: 'Le samedi, on dit le *Glória*.',
    introit: {
      reference: 'Psaume 44, 2',
      la: 'Salve, sancta parens, eníxa puérpera Regem : qui cælum, terrámque regit in sǽcula sæculórum.\nPs. Eructávit cor meum verbum bonum : dico ego ópera mea Regi.\n℣. Glória Patri.',
      fr: 'Salut, sainte Mère, qui avez mis au monde le Roi qui régit le ciel et la terre dans les siècles des siècles.\nPs. De mon cœur a jailli une bonne parole ; je dis mes œuvres au Roi.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Concéde nos fámulos tuos, quǽsumus, Dómine Deus, perpétua mentis et córporis sanitáte gaudére : et, gloriósa beátæ Maríæ semper Vírginis intercessióne, a præsénti liberári tristítia, et ætérna pérfrui lætítia.',
      fr: 'Accordez-nous, nous vous en prions, Seigneur Dieu, à nous vos serviteurs, de jouir d’une perpétuelle santé de l’âme et du corps ; et, par la glorieuse intercession de la bienheureuse Marie toujours Vierge, d’être délivrés de la tristesse présente, et de goûter pleinement l’éternelle joie.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Ecclésiastique 24, 14-16',
      titre_la: 'Léctio libri Sapiéntiæ.',
      titre_fr: 'Lecture du livre de la Sagesse.',
      la: 'Ab inítio, et ante sǽcula creáta sum, et usque ad futúrum sǽculum non désinam, et in habitatióne sancta coram ipso ministrávi. Et sic in Sion firmáta sum, et in civitáte sanctificáta simíliter requiévi, et in Ierúsalem potéstas mea. Et radicávi in pópulo honorificáto, et in parte Dei mei heréditas illíus, et in plenitúdine sanctórum deténtio mea.',
      fr: 'J’ai été créée dès le commencement et avant les siècles, et je ne cesserai point d’être dans la suite des âges ; et j’ai exercé devant lui mon ministère dans la maison sainte. J’ai été ainsi affermie dans Sion ; j’ai trouvé mon repos dans la cité sainte, et ma puissance est établie dans Jérusalem. J’ai pris racine au milieu du peuple glorifié, dont l’héritage est le partage de mon Dieu, et j’ai établi ma demeure dans l’assemblée des saints.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      la: 'Benedícta et venerábilis es, Virgo María : quæ sine tactu pudóris invénta es mater Salvatóris.\n℣. Virgo Dei Génetrix, quem totus non capit orbis, in tua se clausit víscera factus homo.',
      fr: 'Vous êtes bénie et digne de vénération, Vierge Marie, vous qui, sans atteinte à votre pureté, avez été trouvée mère du Sauveur.\n℣. Vierge, Mère de Dieu, celui que le monde entier ne contient pas s’est enfermé dans vos entrailles, en se faisant homme.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      la: 'Allelúia, allelúia.\n℣. Post partum, Virgo, invioláta permansísti : Dei Génetrix, intercéde pro nobis. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Après l’enfantement, ô Vierge, vous êtes demeurée sans tache ; Mère de Dieu, intercédez pour nous. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Luc 11, 27-28',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Loquénte Iesu ad turbas, extóllens vocem quædam múlier de turba, dixit illi : Beátus venter, qui te portávit, et úbera, quæ suxísti. At ille dixit : Quinímmo beáti, qui áudiunt verbum Dei, et custódiunt illud.',
      fr: 'En ce temps-là, tandis que Jésus parlait aux foules, une femme, élevant la voix du milieu de la foule, lui dit : Heureux le sein qui vous a porté, et les mamelles qui vous ont allaité. Mais il dit : Heureux plutôt ceux qui écoutent la parole de Dieu et qui la gardent.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Luc 1, 28 et 42',
      la: 'Ave, María, grátia plena : Dóminus tecum : benedícta tu in muliéribus, et benedíctus fructus ventris tui.',
      fr: 'Je vous salue, Marie, pleine de grâce : le Seigneur est avec vous ; vous êtes bénie entre les femmes, et le fruit de vos entrailles est béni.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Tua, Dómine, propitiatióne, et beátæ Maríæ semper Vírginis intercessióne, ad perpétuam atque præséntem hæc oblátio nobis profíciat prosperitátem et pacem.',
      fr: 'Par votre miséricorde, Seigneur, et par l’intercession de la bienheureuse Marie toujours Vierge, que cette offrande nous procure la prospérité et la paix, pour toujours et dans le présent.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      la: 'Beáta víscera Maríæ Vírginis, quæ portavérunt ætérni Patris Fílium.',
      fr: 'Heureuses les entrailles de la Vierge Marie, qui ont porté le Fils du Père éternel.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Sumptis, Dómine, salútis nostræ subsídiis : da, quǽsumus, beátæ Maríæ semper Vírginis patrocíniis nos ubíque prótegi ; in cuius veneratióne hæc tuæ obtúlimus maiestáti.',
      fr: 'Après avoir reçu, Seigneur, les secours de notre salut, accordez-nous, nous vous en prions, d’être protégés en tout lieu par le patronage de la bienheureuse Marie toujours Vierge, en l’honneur de laquelle nous avons présenté ces offrandes à votre majesté.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
