/* =========================================================================
   propre-saints-janvier.js — Propre de la messe : fêtes des saints de janvier
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_SAINTS_JANVIER = [
  {
    code: '01-14-saint-hilaire',
    titre_la: 'S. Hilárii Epíscopi, Confessóris et Ecclésiæ Doctóris',
    titre_fr: 'Saint Hilaire, évêque, confesseur et docteur de l’Église',
    preface: 'saints',
    introit: { renvoi: 'commun-docteurs' },
    collecte: {
      la: 'Deus, qui pópulo tuo ætérnæ salútis beátum Hilárium minístrum tribuísti : præsta, quǽsumus ; ut, quem Doctórem vitæ habúimus in terris, intercessórem habére mereámur in cælis.',
      fr: 'Ô Dieu, qui avez donné à votre peuple le bienheureux Hilaire pour ministre du salut éternel, faites, nous vous en prions, que nous méritions d’avoir pour intercesseur dans les cieux celui que nous avons eu sur la terre pour docteur de la vie.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: { renvoi: 'commun-docteurs' },
    graduel: { renvoi: 'commun-docteurs' },
    alleluia: { renvoi: 'commun-docteurs' },
    evangile: { renvoi: 'commun-docteurs' },
    offertoire: { renvoi: 'commun-docteurs' },
    secrete: {
      la: 'Sancti Hilárii Pontíficis tui atque Doctóris nobis, Dómine, pia non desit orátio : quæ et múnera nostra concíliet ; et tuam nobis indulgéntiam semper obtíneat.',
      fr: 'Que la pieuse prière de saint Hilaire, votre Pontife et Docteur, ne nous manque pas, Seigneur : qu’elle rende nos dons agréables, et qu’elle nous obtienne toujours votre indulgence.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: { renvoi: 'commun-docteurs' },
    postcommunion: {
      la: 'Ut nobis, Dómine, tua sacrifícia dent salútem : beátus Hilárius Póntifex tuus et Doctor egrégius, quǽsumus, precátor accédat.',
      fr: 'Afin que votre sacrifice nous donne le salut, Seigneur, que le bienheureux Hilaire, votre Pontife et éminent Docteur, nous vous en prions, intercède pour nous.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '01-15-saint-paul-ermite',
    titre_la: 'S. Pauli primi Eremítæ, Confessóris',
    titre_fr: 'Saint Paul, premier ermite, confesseur',
    preface: 'saints',
    introit: {
      reference: 'Psaume 91, 13-14 ; Psaume 91, 2',
      la: 'Iustus ut palma florébit : sicut cedrus Líbani multiplicábitur : plantátus in domo Dómini : in átriis domus Dei nostri.\nPs. Bonum est confitéri Dómino : et psállere nómini tuo, Altíssime.\n℣. Glória Patri.',
      fr: 'Le juste fleurira comme le palmier ; il se multipliera comme le cèdre du Liban ; planté dans la maison du Seigneur, dans les parvis de la maison de notre Dieu.\nPs. Il est bon de louer le Seigneur, et de chanter votre nom, ô Très-Haut.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui nos beáti Pauli Confessóris tui ánnua solemnitáte lætíficas : concéde propítius ; ut, cuius natalícia cólimus, étiam actiónes imitémur.',
      fr: 'Ô Dieu, qui nous réjouissez par la solennité annuelle du bienheureux Paul, votre Confesseur, accordez-nous, dans votre bonté, d’imiter aussi les actions de celui dont nous célébrons la naissance au ciel.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Philippiens 3, 7-12',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Philippénses.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Philippiens.',
      la: 'Fratres : Quæ mihi fuérunt lucra, hæc arbitrátus sum propter Christum detriménta. Verúmtamen exístimo ómnia detriméntum esse, propter eminéntem sciéntiam Iesu Christi Dómini mei : propter quem ómnia detriméntum feci, et árbitror ut stércora, ut Christum lucrifáciam, et invéniar in illo, non habens meam iustítiam, quæ ex lege est, sed illam, quæ ex fide est Christi Iesu : quæ ex Deo est iustítia in fide, ad cognoscéndum illum, et virtútem resurrectiónis eius, et societátem passiónum illíus : configurátus morti eius : si quo modo occúrram ad resurrectiónem, quæ est ex mórtuis. Non quod iam accéperim, aut iam perféctus sim : sequor autem, si quo modo comprehéndam, in quo et comprehénsus sum a Christo Iesu.',
      fr: 'Mes frères, les choses qui avaient été pour moi des gains, je les ai regardées comme une perte à cause du Christ. Et même je regarde toutes choses comme une perte, à cause de l’excellence de la connaissance de Jésus-Christ mon Seigneur, pour lequel j’ai renoncé à toutes choses, les regardant comme des ordures, afin de gagner le Christ, et d’être trouvé en lui, ayant, non pas ma justice, celle qui vient de la loi, mais celle qui naît de la foi au Christ Jésus, la justice qui vient de Dieu moyennant la foi, afin de le connaître, lui et la vertu de sa résurrection, et la participation à ses souffrances, en devenant conforme à sa mort, pour parvenir, si je le puis, à la résurrection d’entre les morts. Ce n’est pas que j’aie déjà reçu le prix, ou que je sois déjà parfait ; mais je le poursuis pour tâcher de le saisir, puisque j’ai été saisi moi-même par le Christ Jésus.',
      origine_texte: 'source',
      origine_fr: 'fillion',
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
      reference: 'Osée 14, 6',
      la: 'Allelúia, allelúia.\n℣. Iustus germinábit sicut lílium : et florébit in ætérnum ante Dóminum. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Le juste germera comme le lis, et il fleurira éternellement devant le Seigneur. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 11, 25-30',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Respóndens Iesus, dixit : Confíteor tibi, Pater, Dómine cæli et terræ, quia abscondísti hæc a sapiéntibus et prudéntibus, et revelásti ea párvulis. Ita Pater : quóniam sic fuit plácitum ante te. Ómnia mihi trádita sunt a Patre meo. Et nemo novit Fílium, nisi Pater : neque Patrem quis novit, nisi Fílius, et cui volúerit Fílius reveláre. Veníte ad me, omnes, qui laborátis, et oneráti estis, et ego refíciam vos. Tóllite iugum meum super vos, et díscite a me, quia mitis sum, et húmilis corde : et inveniétis réquiem animábus vestris. Iugum enim meum suáve est, et onus meum leve.',
      fr: 'En ce temps-là, Jésus prit la parole et dit : Je vous rends grâce, Père, Seigneur du ciel et de la terre, de ce que vous avez caché ces choses aux sages et aux prudents, et de ce que vous les avez révélées aux petits. Oui, Père, je vous rends grâce parce qu’il vous a plu ainsi. Toutes choses m’ont été données par mon Père. Et personne ne connaît le Fils, si ce n’est le Père ; personne non plus ne connaît le Père, si ce n’est le Fils, et celui à qui le Fils aura voulu le révéler. Venez à moi, vous tous qui êtes fatigués et qui êtes chargés, et je vous soulagerai. Prenez mon joug sur vous, et recevez mes leçons, parce que je suis doux et humble de cœur, et vous trouverez le repos pour vos âmes. Car mon joug est doux, et mon fardeau léger.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 20, 2-3',
      la: 'In virtúte tua, Dómine, lætábitur iustus, et super salutáre tuum exsultábit veheménter : desidérium ánimæ eius tribuísti ei.',
      fr: 'Seigneur, le juste se réjouira dans votre force, et il tressaillira vivement d’allégresse à cause de votre salut ; vous lui avez accordé le désir de son âme.',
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
      reference: 'Psaume 63, 11',
      la: 'Lætábitur iustus in Dómino, et sperábit in eo : et laudabúntur omnes recti corde.',
      fr: 'Le juste se réjouira dans le Seigneur, et il espérera en lui ; et tous ceux qui ont le cœur droit seront loués.',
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
    code: '01-16-saint-marcel',
    titre_la: 'S. Marcélli I Papæ et Mártyris',
    titre_fr: 'Saint Marcel Ier, pape et martyr',
    preface: 'saints',
    introit: { renvoi: 'commun-souverains-pontifes' },
    collecte: {
      la: 'Preces pópuli tui, quǽsumus, Dómine, cleménter exáudi : ut beáti Marcélli Mártyris tui atque Pontíficis méritis adiuvémur, cuius passióne lætámur.',
      fr: 'Exaucez avec clémence, nous vous en prions, Seigneur, les prières de votre peuple, afin que nous soyons aidés par les mérites du bienheureux Marcel, votre Martyr et Pontife, dont la passion fait notre joie.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: { renvoi: 'commun-souverains-pontifes' },
    graduel: { renvoi: 'commun-souverains-pontifes' },
    alleluia: { renvoi: 'commun-souverains-pontifes' },
    trait: { renvoi: 'commun-souverains-pontifes' },
    evangile: { renvoi: 'commun-souverains-pontifes' },
    offertoire: { renvoi: 'commun-souverains-pontifes' },
    secrete: { renvoi: 'commun-souverains-pontifes' },
    communion: { renvoi: 'commun-souverains-pontifes' },
    postcommunion: { renvoi: 'commun-souverains-pontifes' }
  },
  {
    code: '01-20-saints-fabien-et-sebastien',
    titre_la: 'Ss. Fabiáni Papæ et Sebastiáni Mártyrum',
    titre_fr: 'Saints Fabien, pape, et Sébastien, martyrs',
    preface: 'saints',
    introit: {
      reference: 'Psaume 78, 11-12 et 10 ; Psaume 78, 1',
      la: 'Intret in conspéctu tuo, Dómine, gémitus compeditórum : redde vicínis nostris séptuplum in sinu eórum : víndica sánguinem sanctórum tuórum, qui effúsus est.\nPs. Deus, venérunt gentes in hereditátem tuam : polluérunt templum sanctum tuum : posuérunt Ierúsalem in pomórum custódiam.\n℣. Glória Patri.',
      fr: 'Que monte en votre présence, Seigneur, le gémissement des captifs ; rendez à nos voisins, dans leur sein, sept fois autant ; vengez le sang de vos saints, qui a été répandu.\nPs. Ô Dieu, les nations sont venues dans votre héritage ; elles ont profané votre saint temple ; elles ont fait de Jérusalem une cabane à garder les fruits.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Infirmitátem nostram réspice, omnípotens Deus : et, quia pondus própriæ actiónis gravat, beatórum Mártyrum tuórum Fabiáni et Sebastiáni intercéssio gloriósa nos prótegat.',
      fr: 'Regardez notre faiblesse, Dieu tout-puissant ; et, puisque le poids de nos propres actions nous accable, que la glorieuse intercession de vos bienheureux Martyrs Fabien et Sébastien nous protège.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Hébreux 11, 33-39',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Hebrǽos.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Hébreux.',
      la: 'Fratres : Sancti per fidem vicérunt regna, operáti sunt iustítiam, adépti sunt repromissiónes, obturavérunt ora leónum, exstinxérunt ímpetum ignis, effugérunt áciem gládii, convaluérunt de infirmitáte, fortes facti sunt in bello, castra vertérunt exterórum : accepérunt mulíeres de resurrectióne mórtuos suos : álii autem disténti sunt, non suscipiéntes redemptiónem, ut meliórem invenírent resurrectiónem : álii vero ludíbria, et vérbera expérti, ínsuper et víncula, et cárceres : lapidáti sunt, secti sunt, tentáti sunt, in occisióne gládii mórtui sunt : circuiérunt in melótis, in péllibus caprínis, egéntes, angustiáti, afflícti : quibus dignus non erat mundus : in solitudínibus errántes, in móntibus, et spelúncis, et in cavérnis terræ. Et hi omnes testimónio fídei probáti, invénti sunt in Christo Iesu Dómino nostro.',
      fr: 'Mes frères, les saints, par la foi, ont conquis les royaumes, ont exercé la justice et ont obtenu des promesses, ont fermé la gueule des lions, ont éteint la violence du feu, ont échappé au tranchant du glaive, ont été guéris de leurs maladies, ont été vaillants à la guerre, ont mis en fuite les armées ennemies, des femmes ont recouvré leurs morts par la résurrection. D’autres ont été cruellement tourmentés, n’acceptant pas d’être délivrés, afin de trouver une meilleure résurrection. D’autres ont souffert les moqueries et les fouets, les chaînes et les prisons ; ils ont été lapidés, ils ont été sciés, ils ont été éprouvés, ils ont été tués à coups d’épée ; ils ont été errants, couverts de peaux de brebis et de peaux de chèvres, manquant de tout, persécutés, affligés, eux dont le monde n’était pas digne, errant dans les déserts, les montagnes, les cavernes et les antres de la terre. Et tous ceux-là, qui ont obtenu un bon témoignage à cause de leur foi, ont été trouvés dans le Christ Jésus notre Seigneur.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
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
      reference: 'Psaume 144, 10-11',
      la: 'Allelúia, allelúia.\n℣. Sancti tui, Dómine, benedícent te : glóriam regni tui dicent. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Vos saints, Seigneur, vous béniront ; ils publieront la gloire de votre règne. Alléluia.',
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
      reference: 'Luc 6, 17-23',
      titre_la: 'Sequéntia sancti Evangélii secúndum Lucam.',
      titre_fr: 'Suite du saint Évangile selon saint Luc.',
      la: 'In illo témpore : Descéndens Iesus de monte, stetit in loco campéstri, et turba discipulórum eius, et multitúdo copiósa plebis ab omni Iudǽa, et Ierúsalem, et marítima, et Tyri, et Sidónis, qui vénerant ut audírent eum, et sanaréntur a languóribus suis. Et qui vexabántur a spirítibus immúndis, curabántur. Et omnis turba quærébat eum tángere : quia virtus de illo exíbat, et sanábat omnes. Et ipse elevátis óculis in discípulos suos, dicébat : Beáti páuperes : quia vestrum est regnum Dei. Beáti, qui nunc esurítis : quia saturabímini. Beáti, qui nunc fletis : quia ridébitis. Beáti éritis cum vos óderint hómines, et cum separáverint vos, et exprobráverint, et eiécerint nomen vestrum tamquam malum propter Fílium hóminis. Gaudéte in illa die, et exsultáte : ecce enim, merces vestra multa est in cælo.',
      fr: 'En ce temps-là, Jésus, descendant de la montagne, s’arrêta dans une plaine, avec la troupe de ses disciples et une grande multitude de peuple de toute la Judée, et de Jérusalem, et de la contrée maritime, et de Tyr, et de Sidon ; ils étaient venus pour l’entendre et pour être guéris de leurs maladies. Et ceux qui étaient tourmentés par des esprits impurs étaient guéris. Et toute la foule cherchait à le toucher, parce qu’une vertu sortait de lui et les guérissait tous. Et lui, levant les yeux sur ses disciples, disait : Bienheureux, vous qui êtes pauvres, parce que le royaume de Dieu est à vous. Bienheureux, vous qui avez faim maintenant, parce que vous serez rassasiés. Bienheureux, vous qui pleurez maintenant, parce que vous rirez. Bienheureux serez-vous lorsque les hommes vous haïront, et vous repousseront, et vous outrageront, et lorsqu’ils rejetteront votre nom comme infâme, à cause du Fils de l’homme. Réjouissez-vous en ce jour-là et soyez dans l’allégresse, parce que votre récompense est grande dans le ciel.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 31, 11',
      la: 'Lætámini in Dómino, et exsultáte, iusti : et gloriámini, omnes recti corde.',
      fr: 'Réjouissez-vous dans le Seigneur, et tressaillez d’allégresse, ô justes ; et glorifiez-vous, vous tous qui avez le cœur droit.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Hóstias tibi, Dómine, beatórum Mártyrum tuórum Fabiáni et Sebastiáni dicátas méritis, benígnus assúme : et ad perpétuum nobis tríbue proveníre subsídium.',
      fr: 'Recevez avec bienveillance, Seigneur, les hosties qui vous sont consacrées par les mérites de vos bienheureux Martyrs Fabien et Sébastien, et accordez-nous qu’elles nous deviennent un secours perpétuel.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Luc 6, 18-19',
      la: 'Multitúdo languéntium, et qui vexabántur a spirítibus immúndis, veniébant ad eum : quia virtus de illo exíbat, et sanábat omnes.',
      fr: 'Une multitude de malades, et ceux que tourmentaient des esprits impurs, venaient à lui ; car une vertu sortait de lui, et il les guérissait tous.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Refécti participatióne múneris sacri, quǽsumus, Dómine Deus noster : ut, cuius exséquimur cultum, intercedéntibus sanctis Martýribus tuis Fabiáno et Sebastiáno, sentiámus efféctum.',
      fr: 'Refaits par la participation au don sacré, nous vous en prions, Seigneur notre Dieu : que, par l’intercession de vos saints Martyrs Fabien et Sébastien, nous ressentions l’effet du mystère que nous célébrons.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '01-21-sainte-agnes',
    titre_la: 'S. Agnétis Vírginis et Mártyris',
    titre_fr: 'Sainte Agnès, vierge et martyre',
    preface: 'saints',
    introit: {
      reference: 'Psaume 118, 95-96 ; Psaume 118, 1',
      la: 'Me exspectavérunt peccatóres, ut pérderent me : testimónia tua, Dómine, intelléxi : omnis consummatiónis vidi finem : latum mandátum tuum nimis.\nPs. Beáti immaculáti in via : qui ámbulant in lege Dómini.\n℣. Glória Patri.',
      fr: 'Les pécheurs m’ont attendue pour me perdre ; j’ai compris vos témoignages, Seigneur ; j’ai vu la fin de toute perfection ; votre commandement est d’une étendue infinie.\nPs. Heureux ceux qui sont sans tache dans leur voie, qui marchent dans la loi du Seigneur.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Omnípotens sempitérne Deus, qui infírma mundi éligis, ut fórtia quæque confúndas : concéde propítius ; ut, qui beátæ Agnétis Vírginis et Mártyris tuæ solémnia cólimus, eius apud te patrocínia sentiámus.',
      fr: 'Dieu tout-puissant et éternel, qui choisissez ce qu’il y a de faible dans le monde pour confondre tout ce qui est fort, accordez-nous, dans votre bonté, à nous qui célébrons la solennité de la bienheureuse Agnès, votre Vierge et Martyre, de ressentir sa protection auprès de vous.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Ecclésiastique 51, 1-8 et 12',
      titre_la: 'Léctio libri Sapiéntiæ.',
      titre_fr: 'Lecture du livre de la Sagesse.',
      la: 'Confitébor tibi, Dómine rex, et collaudábo te Deum salvatórem meum. Confitébor nómini tuo : quóniam adiútor, et protéctor factus es mihi, et liberásti corpus meum a perditióne, a láqueo linguæ iníquæ, et a lábiis operántium mendácium, et in conspéctu astántium factus es mihi adiútor. Et liberásti me secúndum multitúdinem misericórdiæ nóminis tui a rugiéntibus, præparátis ad escam, de mánibus quæréntium ánimam meam, et de portis tribulatiónum, quæ circumdedérunt me : a pressúra flammæ, quæ circúmdedit me, et in médio ignis non sum æstuáta : de altitúdine ventris ínferi, et a lingua coinquináta, et a verbo mendácii, a rege iníquo, et a lingua iniústa : laudábit usque ad mortem ánima mea Dóminum : quóniam éruis sustinéntes te, et líberas eos de mánibus géntium, Dómine Deus noster.',
      fr: 'Je vous rendrai grâces, ô Seigneur roi, et je vous louerai, Dieu mon sauveur. Je rendrai gloire à votre nom, parce que vous avez été mon aide et mon protecteur. Vous avez délivré mon corps de la perdition, des pièges de la langue injuste, et des lèvres des ouvriers du mensonge, et en face de mes adversaires vous vous êtes fait mon défenseur. Vous m’avez délivrée, selon la multitude de vos miséricordes, de ceux qui rugissaient, prêts à me dévorer, des mains de ceux qui cherchaient à m’ôter la vie, et de la puissance des tribulations qui m’environnaient ; de la violence de la flamme qui m’entourait, et au milieu du feu je n’ai point senti la chaleur ; de la profondeur des entrailles de l’enfer, de la langue souillée et des paroles de mensonge, du roi inique et de la langue injuste. Mon âme louera le Seigneur jusqu’à la mort, car vous tirez du péril ceux qui vous attendent, et vous les délivrez des mains des nations, Seigneur notre Dieu.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 44, 3 et 5',
      la: 'Diffúsa est grátia in lábiis tuis : proptérea benedíxit te Deus in ætérnum.\n℣. Propter veritátem, et mansuetúdinem, et iustítiam : et dedúcet te mirabíliter déxtera tua.',
      fr: 'La grâce est répandue sur tes lèvres ; c’est pourquoi Dieu t’a bénie pour l’éternité.\n℣. Pour la vérité, la douceur et la justice ; et ta droite te conduira merveilleusement.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Matthieu 25, 4 et 6',
      la: 'Allelúia, allelúia.\n℣. Quinque prudéntes vírgines accepérunt óleum in vasis suis cum lampádibus : média autem nocte clamor factus est : Ecce, sponsus venit : exíte óbviam Christo Dómino. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Les cinq vierges sages prirent de l’huile dans leurs vases avec leurs lampes ; mais, au milieu de la nuit, un cri se fit entendre : Voici l’époux qui vient ; allez au-devant du Christ Seigneur. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Psaume 44, 8 et 5',
      la: 'Veni, sponsa Christi, áccipe corónam, quam tibi Dóminus præparávit in ætérnum : pro cuius amóre sánguinem tuum fudísti.\n℣. Dilexísti iustítiam, et odísti iniquitátem, proptérea unxit te Deus, Deus tuus, óleo lætítiæ præ consórtibus tuis.\n℣. Spécie tua, et pulchritúdine tua inténde, próspere procéde, et regna.',
      fr: 'Viens, épouse du Christ, reçois la couronne que le Seigneur t’a préparée pour l’éternité, lui pour l’amour de qui tu as répandu ton sang.\n℣. Tu as aimé la justice, et tu as haï l’iniquité ; c’est pourquoi Dieu, ton Dieu, t’a ointe d’une huile de joie, de préférence à tes compagnes.\n℣. Dans ton éclat et ta beauté, avance, marche avec succès, et règne.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 25, 1-13',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Iesus discípulis suis parábolam hanc : Símile erit regnum cælórum decem virgínibus : quæ accipiéntes lámpades suas, exiérunt óbviam sponso et sponsæ. Quinque autem ex eis erant fátuæ, et quinque prudéntes : sed quinque fátuæ, accéptis lampádibus, non sumpsérunt óleum secum : prudéntes vero accepérunt óleum in vasis suis cum lampádibus. Moram autem faciénte sponso, dormitavérunt omnes, et dormiérunt. Média autem nocte clamor factus est : Ecce, sponsus venit, exíte óbviam ei. Tunc surrexérunt omnes vírgines illæ, et ornavérunt lámpades suas. Fátuæ autem sapiéntibus dixérunt : Date nobis de óleo vestro : quia lámpades nostræ exstinguúntur. Respondérunt prudéntes, dicéntes : Ne forte non suffíciat nobis, et vobis, ite pótius ad vendéntes, et émite vobis. Dum autem irent émere, venit sponsus : et quæ parátæ erant, intravérunt cum eo ad núptias, et clausa est iánua. Novíssime vero véniunt et réliquæ vírgines, dicéntes : Dómine, Dómine, áperi nobis. At ille respóndens, ait : Amen dico vobis, néscio vos. Vigiláte ítaque, quia nescítis diem, neque horam.',
      fr: 'En ce temps-là, Jésus dit à ses disciples cette parabole : Le royaume des cieux sera semblable à dix vierges qui, ayant pris leurs lampes, allèrent au-devant de l’époux et de l’épouse. Or, cinq d’entre elles étaient folles, et cinq étaient sages. Les cinq folles, ayant pris leurs lampes, ne prirent pas d’huile avec elles ; mais les sages prirent de l’huile dans leurs vases avec leurs lampes. L’époux tardant à venir, elles s’assoupirent toutes, et s’endormirent. Mais, au milieu de la nuit, un cri se fit entendre : Voici l’époux qui vient ; allez au-devant de lui. Alors toutes ces vierges se levèrent, et préparèrent leurs lampes. Mais les folles dirent aux sages : Donnez-nous de votre huile, car nos lampes s’éteignent. Les sages leur répondirent : De peur qu’il n’y en ait pas assez pour nous et pour vous, allez plutôt chez ceux qui en vendent, et achetez-en pour vous. Mais pendant qu’elles allaient en acheter, l’époux vint, et celles qui étaient prêtes entrèrent avec lui aux noces, et la porte fut fermée. Enfin les autres vierges viennent aussi, en disant : Seigneur, Seigneur, ouvrez-nous. Mais il leur répondit : En vérité, je vous le dis, je ne vous connais point. Veillez donc, parce que vous ne savez ni le jour ni l’heure.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 44, 15-16',
      la: 'Afferéntur Regi vírgines post eam : próximæ eius afferéntur tibi in lætítia, et exsultatióne : adducéntur in templum Regi Dómino.',
      fr: 'Des vierges seront amenées au Roi à sa suite ; ses compagnes vous seront présentées dans la joie et l’allégresse ; elles seront conduites au temple, au Roi Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Hóstias, Dómine, quas tibi offérimus, propítius súscipe : et intercedénte beáta Agnéte Vírgine et Mártyre tua, víncula peccatórum nostrórum absólve.',
      fr: 'Recevez avec bonté, Seigneur, les hosties que nous vous offrons ; et, par l’intercession de la bienheureuse Agnès, votre Vierge et Martyre, déliez les liens de nos péchés.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Matthieu 25, 4 et 6',
      la: 'Quinque prudéntes vírgines accepérunt óleum in vasis suis cum lampádibus : média autem nocte clamor factus est : Ecce, sponsus venit : exíte óbviam Christo Dómino.',
      fr: 'Les cinq vierges sages prirent de l’huile dans leurs vases avec leurs lampes ; mais, au milieu de la nuit, un cri se fit entendre : Voici l’époux qui vient ; allez au-devant du Christ Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Refécti cibo potúque cælésti, Deus noster, te súpplices exorámus : ut, in cuius hæc commemoratióne percépimus, eius muniámur et précibus.',
      fr: 'Refaits par la nourriture et le breuvage célestes, nous vous supplions humblement, notre Dieu, que nous soyons fortifiés aussi par les prières de celle en mémoire de laquelle nous les avons reçus.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '01-22-saints-vincent-et-anastase',
    titre_la: 'Ss. Vincéntii et Anastásii Mártyrum',
    titre_fr: 'Saints Vincent et Anastase, martyrs',
    preface: 'saints',
    introit: { renvoi: 'commun-plusieurs-martyrs-intret' },
    collecte: {
      la: 'Adésto, Dómine, supplicatiónibus nostris : ut, qui ex iniquitáte nostra reos nos esse cognóscimus, beatórum Mártyrum tuórum Vincéntii et Anastásii intercessióne liberémur.',
      fr: 'Soyez attentif, Seigneur, à nos supplications, afin que nous, qui nous reconnaissons coupables par notre iniquité, nous soyons délivrés par l’intercession de vos bienheureux Martyrs Vincent et Anastase.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: { renvoi: 'commun-plusieurs-martyrs-intret' },
    graduel: { renvoi: 'commun-plusieurs-martyrs-intret' },
    alleluia: { renvoi: 'commun-plusieurs-martyrs-intret' },
    trait: { renvoi: 'commun-plusieurs-martyrs-intret' },
    evangile: { renvoi: 'commun-plusieurs-martyrs-intret' },
    offertoire: { renvoi: 'commun-plusieurs-martyrs-intret' },
    secrete: {
      la: 'Múnera tibi, Dómine, nostræ devotiónis offérimus : quæ et pro tuórum tibi grata sint honóre iustórum, et nobis salutária, te miseránte, reddántur.',
      fr: 'Nous vous offrons, Seigneur, les dons de notre dévotion ; qu’ils vous soient agréables pour l’honneur de vos justes, et que, par votre miséricorde, ils nous deviennent salutaires.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: { renvoi: 'commun-plusieurs-martyrs-intret' },
    postcommunion: {
      la: 'Quǽsumus, omnípotens Deus : ut, qui cæléstia aliménta percépimus, intercedéntibus beátis Martýribus tuis Vincéntio et Anastásio, per hæc contra ómnia advérsa muniámur.',
      fr: 'Nous vous en prions, Dieu tout-puissant : que nous, qui avons reçu les aliments célestes, nous soyons fortifiés par eux contre toute adversité, par l’intercession de vos bienheureux Martyrs Vincent et Anastase.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '01-23-saint-raymond-de-penafort',
    titre_la: 'S. Raymúndi de Penafort Confessóris',
    titre_fr: 'Saint Raymond de Peñafort, confesseur',
    preface: 'saints',
    introit: { renvoi: 'commun-confesseur-non-pontife-os-iusti' },
    collecte: {
      la: 'Deus, qui beátum Raymúndum pæniténtiæ sacraménti insígnem minístrum elegísti, et per maris undas mirabíliter traduxísti : concéde ; ut eius intercessióne dignos pæniténtiæ fructus fácere, et ad ætérnæ salútis portum perveníre valeámus.',
      fr: 'Ô Dieu, qui avez choisi le bienheureux Raymond comme ministre insigne du sacrement de pénitence, et l’avez merveilleusement conduit à travers les flots de la mer, accordez-nous, par son intercession, de pouvoir produire de dignes fruits de pénitence, et parvenir au port du salut éternel.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: { renvoi: 'commun-confesseur-non-pontife-os-iusti' },
    graduel: { renvoi: 'commun-confesseur-non-pontife-os-iusti' },
    alleluia: { renvoi: 'commun-confesseur-non-pontife-os-iusti' },
    trait: { renvoi: 'commun-confesseur-non-pontife-os-iusti' },
    evangile: { renvoi: 'commun-confesseur-non-pontife-os-iusti' },
    offertoire: { renvoi: 'commun-confesseur-non-pontife-os-iusti' },
    secrete: { renvoi: 'commun-confesseur-non-pontife-os-iusti' },
    communion: { renvoi: 'commun-confesseur-non-pontife-os-iusti' },
    postcommunion: { renvoi: 'commun-confesseur-non-pontife-os-iusti' }
  },
  {
    code: '01-25-conversion-saint-paul',
    titre_la: 'In Conversióne S. Pauli Apóstoli',
    titre_fr: 'Conversion de saint Paul, apôtre',
    preface: 'apotres',
    introit: {
      reference: '2 Timothée 1, 12 ; Psaume 138, 1-2',
      la: 'Scio cui crédidi, et certus sum, quia potens est depósitum meum serváre in illum diem, iustus iudex.\nPs. Dómine, probásti me, et cognovísti me : tu cognovísti sessiónem meam, et resurrectiónem meam.\n℣. Glória Patri.',
      fr: 'Je sais en qui j’ai cru, et je suis certain qu’il a le pouvoir de garder mon dépôt jusqu’à ce jour-là, lui, le juste juge.\nPs. Seigneur, vous m’avez éprouvé, et vous m’avez connu ; vous avez connu mon repos et mon lever.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      rubrique: 'À l’oraison de saint Paul on joint, sous une seule conclusion, celle de saint Pierre.',
      la: 'Deus, qui univérsum mundum beáti Pauli Apóstoli prædicatióne docuísti : da nobis, quǽsumus ; ut, qui eius hódie Conversiónem cólimus, per eius ad te exémpla gradiámur.\nDeus, qui beáto Petro Apóstolo tuo, collátis clávibus regni cæléstis, ligándi atque solvéndi pontifícium tradidísti : concéde ; ut, intercessiónis eius auxílio, a peccatórum nostrórum néxibus liberémur.',
      fr: 'Ô Dieu, qui avez instruit le monde entier par la prédication du bienheureux Paul, Apôtre, donnez-nous, nous vous en prions, à nous qui célébrons aujourd’hui sa Conversion, de marcher vers vous en suivant ses exemples.\nÔ Dieu, qui, en remettant à votre bienheureux Apôtre Pierre les clefs du royaume des cieux, lui avez confié le pontificat de lier et de délier, accordez-nous d’être délivrés, par le secours de son intercession, des liens de nos péchés.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Actes des Apôtres 9, 1-22',
      titre_la: 'Léctio Actuum Apostolórum.',
      titre_fr: 'Lecture des Actes des Apôtres.',
      la: 'In diébus illis : Saulus adhuc spirans minárum, et cædis in discípulos Dómini, accéssit ad príncipem sacerdótum, et pétiit ab eo epístolas in Damáscum ad synagógas : ut si quos invenísset huius viæ viros, ac mulíeres, vinctos perdúceret in Ierúsalem. Et cum iter fáceret, cóntigit, ut appropinquáret Damásco : et súbito circumfúlsit eum lux de cælo. Et cadens in terram, audívit vocem dicéntem sibi : Saule, Saule, quid me perséqueris ? Qui dixit : Quis es, Dómine ? Et ille : Ego sum Iesus, quem tu perséqueris : durum est tibi contra stímulum calcitráre. Et tremens, ac stupens, dixit : Dómine, quid me vis fácere ? Et Dóminus ad eum : Surge, et ingrédere civitátem, et ibi dicétur tibi quid te opórteat fácere. Viri autem illi, qui comitabántur cum eo, stabant stupefácti, audiéntes quidem vocem, néminem autem vidéntes. Surréxit autem Saulus de terra, apertísque óculis nihil vidébat. Ad manus autem illum trahéntes, introduxérunt Damáscum. Et erat ibi tribus diébus non videns, et non manducávit, neque bibit. Erat autem quidam discípulus Damásci, nómine Ananías : et dixit ad illum in visu Dóminus : Ananía. At ille ait : Ecce ego, Dómine. Et Dóminus ad eum : Surge, et vade in vicum qui vocátur Rectus : et quære in domo Iudæ Saulum nómine Tarsénsem : ecce enim, orat. (Et vidit virum, Ananíam nómine, introëúntem, et imponéntem sibi manus, ut visum recípiat). Respóndit autem Ananías : Dómine, audívi a multis de viro hoc, quanta mala fécerit sanctis tuis in Ierúsalem : et hic habet potestátem a princípibus sacerdótum alligándi omnes, qui ínvocant nomen tuum. Dixit autem ad eum Dóminus : Vade, quóniam vas electiónis est mihi iste, ut portet nomen meum coram géntibus, et régibus, et fíliis Israël. Ego enim osténdam illi, quanta opórteat eum pro nómine meo pati. Et ábiit Ananías, et introívit in domum : et impónens ei manus, dixit : Saule frater, Dóminus misit me Iesus, qui appáruit tibi in via, qua veniébas, ut vídeas, et impleáris Spíritu Sancto. Et conféstim cecidérunt ab óculis eius tamquam squamæ, et visum recépit : et surgens baptizátus est. Et cum accepísset cibum, confortátus est. Fuit autem cum discípulis, qui erant Damásci, per dies áliquot. Et contínuo in synagógis prædicábat Iesum, quóniam hic est Fílius Dei. Stupébant autem omnes, qui audiébant, et dicébant : Nonne hic est, qui expugnábat in Ierúsalem eos, qui invocábant nomen istud : et huc ad hoc venit, ut vinctos illos dúceret ad príncipes sacerdótum ? Saulus autem multo magis convalescébat, et confundébat Iudǽos, qui habitábant Damásci, affírmans quóniam hic est Christus.',
      fr: 'En ces jours-là, Saul, ne respirant encore que menaces et carnage contre les disciples du Seigneur, alla trouver le prince des prêtres, et lui demanda des lettres pour les synagogues de Damas, afin que, s’il trouvait des hommes ou des femmes engagés dans cette voie, il les amenât enchaînés à Jérusalem. Mais comme il était en chemin et qu’il approchait de Damas, il arriva que tout à coup une lumière du ciel brilla autour de lui. Et, tombant à terre, il entendit une voix qui lui dit : Saul, Saul, pourquoi me persécutes-tu ? Il répondit : Qui êtes-vous, Seigneur ? Et le Seigneur : Je suis Jésus, que tu persécutes ; il t’est dur de regimber contre l’aiguillon. Alors, tremblant et stupéfait, il dit : Seigneur, que voulez-vous que je fasse ? Le Seigneur lui dit : Lève-toi et entre dans la ville, et là on te dira ce qu’il faut que tu fasses. Or les hommes qui l’accompagnaient s’étaient arrêtés stupéfaits, entendant la voix, et ne voyant personne. Saul se leva donc de terre, et ayant les yeux ouverts, il ne voyait rien. Le conduisant par la main, on le fit entrer à Damas, et il y resta trois jours sans voir, et il ne mangea et ne but quoi que ce soit. Or il y avait à Damas un disciple, nommé Ananie ; et le Seigneur lui dit dans une vision : Ananie. Et il répondit : Me voici, Seigneur. Le Seigneur lui dit : Lève-toi, et va dans la rue qui est appelée Droite, et cherche dans la maison de Judas un nommé Saul, de Tarse ; car voici, il prie. (Et Saul vit un homme, nommé Ananie, qui entrait et lui imposait les mains, afin qu’il recouvrât la vue.) Mais Ananie répondit : Seigneur, j’ai entendu dire à bien des personnes quels maux cet homme a faits à vos saints dans Jérusalem ; et ici il a des princes des prêtres le pouvoir d’enchaîner tous ceux qui invoquent votre nom. Le Seigneur lui dit : Va, car il est un instrument que je me suis choisi pour porter mon nom devant les nations, et les rois, et les fils d’Israël ; et je lui montrerai combien il lui faudra souffrir pour mon nom. Alors Ananie alla, et entra dans la maison ; et lui imposant les mains, il dit : Saul, mon frère, le Seigneur Jésus, qui t’a apparu dans le chemin par où tu venais, m’a envoyé pour que tu voies, et que tu sois rempli du Saint-Esprit. Et aussitôt il tomba de ses yeux comme des écailles, et il recouvra la vue ; et s’étant levé, il fut baptisé. Et lorsqu’il eut pris de la nourriture, il reprit des forces. Il demeura pendant quelques jours avec les disciples qui étaient à Damas. Et aussitôt il prêcha Jésus dans les synagogues, disant qu’il est le Fils de Dieu. Tous ceux qui l’écoutaient étaient frappés d’étonnement, et disaient : N’est-ce pas là celui qui persécutait à Jérusalem ceux qui invoquaient ce nom, et qui est venu ici pour les conduire enchaînés aux princes des prêtres ? Mais Saul se fortifiait de plus en plus, et confondait les Juifs qui résidaient à Damas, affirmant que Jésus est le Christ.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Galates 2, 8-9',
      la: 'Qui operátus est Petro in apostolátum, operátus est et mihi inter gentes : et cognovérunt grátiam Dei, quæ data est mihi.\n℣. Grátia Dei in me vácua non fuit : sed grátia eius semper in me manet.',
      fr: 'Celui qui a agi en Pierre pour l’apostolat a agi aussi en moi parmi les nations ; et ils ont reconnu la grâce de Dieu qui m’a été donnée.\n℣. La grâce de Dieu n’a pas été vaine en moi, mais sa grâce demeure toujours en moi.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      la: 'Allelúia, allelúia.\n℣. Magnus sanctus Paulus, vas electiónis, vere digne est glorificándus, qui et méruit thronum duodécimum possidére. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Grand est saint Paul, le vase d’élection ; il est vraiment digne d’être glorifié, lui qui a mérité aussi de posséder le douzième trône. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      la: 'Tu es vas electiónis, sancte Paule Apóstole : vere digne es glorificándus.\n℣. Prædicátor veritátis, et doctor géntium in fide et veritáte.\n℣. Per te omnes gentes cognovérunt grátiam Dei.\n℣. Intercéde pro nobis ad Deum, qui te elégit.',
      fr: 'Vous êtes le vase d’élection, saint Paul, Apôtre ; vous êtes vraiment digne d’être glorifié.\n℣. Prédicateur de la vérité, et docteur des nations dans la foi et la vérité.\n℣. Par vous toutes les nations ont connu la grâce de Dieu.\n℣. Intercédez pour nous auprès de Dieu, qui vous a élu.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Matthieu 19, 27-29',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Petrus ad Iesum : Ecce, nos relíquimus ómnia, et secúti sumus te : quid ergo erit nobis ? Iesus autem dixit illis : Amen dico vobis, quod vos, qui secúti estis me, in regeneratióne, cum séderit Fílius hóminis in sede maiestátis suæ, sedébitis et vos super sedes duódecim, iudicántes duódecim tribus Israël. Et omnis, qui relíquerit domum, vel fratres, aut soróres, aut patrem, aut matrem, aut uxórem, aut fílios, aut agros, propter nomen meum, céntuplum accípiet, et vitam ætérnam possidébit.',
      fr: 'En ce temps-là, Pierre dit à Jésus : Voici que nous avons tout quitté, et que nous vous avons suivi ; qu’y aura-t-il donc pour nous ? Jésus leur dit : En vérité, je vous le dis, vous qui m’avez suivi, lorsque, au temps de la régénération, le Fils de l’homme siégera sur le trône de sa gloire, vous siégerez, vous aussi, sur douze trônes, et vous jugerez les douze tribus d’Israël. Et quiconque aura quitté sa maison, ou ses frères, ou ses sœurs, ou son père, ou sa mère, ou sa femme, ou ses enfants, ou ses champs, à cause de mon nom, recevra le centuple, et possédera la vie éternelle.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 138, 17',
      la: 'Mihi autem nimis honoráti sunt amíci tui, Deus : nimis confortátus est principátus eórum.',
      fr: 'À mes yeux, ô Dieu, vos amis sont honorés au plus haut point ; leur puissance s’est affermie au plus haut point.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      rubrique: 'À l’oraison de saint Paul on joint, sous une seule conclusion, celle de saint Pierre.',
      la: 'Apóstoli tui Pauli précibus, Dómine, plebis tuæ dona sanctífica : ut, quæ tibi tuo grata sunt institúto, gratióra fiant patrocínio supplicántis.\nEcclésiæ tuæ, quǽsumus, Dómine, preces et hóstias beáti Petri Apóstoli comméndet orátio : ut, quod pro illíus glória celebrámus, nobis prosit ad véniam.',
      fr: 'Par les prières de votre Apôtre Paul, Seigneur, sanctifiez les dons de votre peuple, afin que ce qui vous est agréable parce que vous l’avez institué vous le devienne davantage par le patronage de celui qui vous supplie.\nQue la prière du bienheureux Pierre, Apôtre, recommande, nous vous en prions, Seigneur, les prières et les hosties de votre Église, afin que ce que nous célébrons pour sa gloire nous serve pour le pardon.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Matthieu 19, 28-29',
      la: 'Amen dico vobis : quod vos, qui reliquístis ómnia, et secúti estis me, céntuplum accipiétis, et vitam ætérnam possidébitis.',
      fr: 'En vérité, je vous le dis : vous qui avez tout quitté et qui m’avez suivi, vous recevrez le centuple, et vous posséderez la vie éternelle.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      rubrique: 'À l’oraison de saint Paul on joint, sous une seule conclusion, celle de saint Pierre.',
      la: 'Sanctificáti, Dómine, salutári mystério : quǽsumus ; ut nobis eius non desit orátio, cuius nos donásti patrocínio gubernári.\nLætíficet nos, Dómine, munus oblátum : ut, sicut in Apóstolo tuo Petro te mirábilem prædicámus ; sic per illum tuæ sumámus indulgéntiæ largitátem.',
      fr: 'Sanctifiés, Seigneur, par le mystère du salut, nous vous en prions : que ne nous manque pas la prière de celui dont vous nous avez donné le patronage pour nous gouverner.\nQue le don offert, Seigneur, nous réjouisse, afin que, de même que nous vous proclamons admirable en votre Apôtre Pierre, ainsi nous recevions par lui l’abondance de votre indulgence.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '01-26-saint-polycarpe',
    titre_la: 'S. Polycárpi Epíscopi et Mártyris',
    titre_fr: 'Saint Polycarpe, évêque et martyr',
    preface: 'saints',
    introit: {
      reference: 'Daniel 3, 84 et 87 ; Daniel 3, 57',
      la: 'Sacerdótes Dei, benedícite Dóminum : sancti, et húmiles corde, laudáte Deum.\nPs. Benedícite, ómnia ópera Dómini, Dómino : laudáte et superexaltáte eum in sǽcula.\n℣. Glória Patri.',
      fr: 'Prêtres de Dieu, bénissez le Seigneur ; saints et humbles de cœur, louez Dieu.\nPs. Ouvrages du Seigneur, bénissez tous le Seigneur ; louez-le et exaltez-le dans tous les siècles.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Deus, qui nos beáti Polycárpi Mártyris tui atque Pontíficis ánnua solemnitáte lætíficas : concéde propítius ; ut, cuius natalícia cólimus, de eiúsdem étiam protectióne gaudeámus.',
      fr: 'Ô Dieu, qui nous réjouissez par la solennité annuelle du bienheureux Polycarpe, votre Martyr et Pontife, accordez-nous, dans votre bonté, de nous réjouir aussi de la protection de celui dont nous célébrons la naissance au ciel.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '1 Jean 3, 10-16',
      titre_la: 'Léctio Epístolæ beáti Ioánnis Apóstoli.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Jean.',
      la: 'Caríssimi : Omnis qui non est iustus, non est ex Deo, et qui non díligit fratrem suum : quóniam hæc est annuntiátio, quam audístis ab inítio, ut diligátis altérutrum. Non sicut Cain, qui ex malígno erat, et occídit fratrem suum. Et propter quid occídit eum ? Quóniam ópera eius malígna erant : fratris autem eius iusta. Nolíte mirári, fratres, si odit vos mundus. Nos scimus quóniam transláti sumus de morte ad vitam, quóniam dilígimus fratres. Qui non díligit, manet in morte : omnis qui odit fratrem suum, homicída est. Et scitis, quóniam omnis homicída non habet vitam ætérnam in semetípso manéntem. In hoc cognóvimus caritátem Dei, quóniam ille ánimam suam pro nobis pósuit : et nos debémus pro frátribus ánimas pónere.',
      fr: 'Mes bien-aimés, quiconque n’est pas juste, n’est pas de Dieu, non plus que celui qui n’aime pas son frère. Car voici le message que vous avez entendu dès le commencement : c’est que vous vous aimiez les uns les autres ; loin de faire comme Caïn, qui était enfant du malin, et qui tua son frère. Et pourquoi le tua-t-il ? Parce que ses œuvres étaient mauvaises, et celles de son frère justes. Ne vous étonnez pas, frères, si le monde vous hait. Nous, nous savons que nous sommes passés de la mort à la vie, parce que nous aimons nos frères. Celui qui n’aime pas demeure dans la mort. Quiconque hait son frère est un homicide ; et vous savez qu’aucun homicide n’a la vie éternelle demeurant en lui. À ceci nous avons connu l’amour de Dieu : c’est qu’il a donné sa vie pour nous ; et nous devons aussi donner notre vie pour nos frères.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 8, 6-7',
      la: 'Glória et honóre coronásti eum.\n℣. Et constituísti eum super ópera mánuum tuárum, Dómine.',
      fr: 'Vous l’avez couronné de gloire et d’honneur.\n℣. Et vous l’avez établi sur les ouvrages de vos mains, Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      la: 'Allelúia, allelúia.\n℣. Hic est sacérdos, quem coronávit Dóminus. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Voici le prêtre que le Seigneur a couronné. Alléluia.',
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
    evangile: {
      reference: 'Matthieu 10, 26-32',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Nihil est opértum, quod non revelábitur ; et occúltum, quod non sciétur. Quod dico vobis in ténebris, dícite in lúmine : et quod in aure audítis, prædicáte super tecta. Et nolíte timére eos, qui occídunt corpus, ánimam autem non possunt occídere ; sed pótius timéte eum, qui potest et ánimam et corpus pérdere in gehénnam. Nonne duo pásseres asse véneunt : et unus ex illis non cadet super terram sine Patre vestro ? Vestri autem capílli cápitis omnes numeráti sunt. Nolíte ergo timére : multis passéribus melióres estis vos. Omnis ergo, qui confitébitur me coram homínibus, confitébor et ego eum coram Patre meo, qui in cælis est.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Il n’y a rien de caché qui ne doive être découvert, ni rien de secret qui ne doive être connu. Ce que je vous dis dans les ténèbres, dites-le dans la lumière, et ce qui vous est dit à l’oreille, prêchez-le sur les toits. Ne craignez pas ceux qui tuent le corps, et qui ne peuvent tuer l’âme ; mais craignez plutôt celui qui peut perdre et l’âme et le corps dans la géhenne. Deux passereaux ne se vendent-ils pas un as ? Cependant il n’en tombe pas un à terre sans la volonté de votre Père. Les cheveux mêmes de votre tête sont tous comptés. Ne craignez donc point ; vous valez mieux que beaucoup de passereaux. C’est pourquoi, quiconque me confessera devant les hommes, je le confesserai aussi moi-même devant mon Père qui est dans les cieux.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 88, 21-22',
      la: 'Invéni David servum meum, óleo sancto meo unxi eum : manus enim mea auxiliábitur ei, et brácchium meum confortábit eum.',
      fr: 'J’ai trouvé David, mon serviteur, je l’ai oint de mon huile sainte ; car ma main l’assistera, et mon bras le fortifiera.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Múnera tibi, Dómine, dicáta sanctífica : et, intercedénte beáto Polycárpo Mártyre tuo atque Pontífice, per éadem nos placátus inténde.',
      fr: 'Sanctifiez, Seigneur, les dons qui vous sont consacrés ; et, par l’intercession du bienheureux Polycarpe, votre Martyr et Pontife, regardez-nous par eux avec bienveillance.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Psaume 20, 4',
      la: 'Posuísti, Dómine, in cápite eius corónam de lápide pretióso.',
      fr: 'Vous avez posé sur sa tête, Seigneur, une couronne de pierres précieuses.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Refécti participatióne múneris sacri, quǽsumus, Dómine Deus noster : ut, cuius exséquimur cultum, intercedénte beáto Polycárpo Mártyre tuo atque Pontífice, sentiámus efféctum.',
      fr: 'Refaits par la participation au don sacré, nous vous en prions, Seigneur notre Dieu : que, par l’intercession du bienheureux Polycarpe, votre Martyr et Pontife, nous ressentions l’effet du mystère que nous célébrons.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '01-27-saint-jean-chrysostome',
    titre_la: 'S. Ioánnis Chrysóstomi Epíscopi, Confessóris et Ecclésiæ Doctóris',
    titre_fr: 'Saint Jean Chrysostome, évêque, confesseur et docteur de l’Église',
    preface: 'saints',
    introit: {
      reference: 'Ecclésiastique 15, 5 ; Psaume 91, 2',
      la: 'In médio Ecclésiæ apéruit os eius : et implévit eum Dóminus spíritu sapiéntiæ et intelléctus : stolam glóriæ índuit eum.\nPs. Bonum est confitéri Dómino : et psállere nómini tuo, Altíssime.\n℣. Glória Patri.',
      fr: 'Au milieu de l’Église, le Seigneur lui a ouvert la bouche, et il l’a rempli de l’esprit de sagesse et d’intelligence ; il l’a revêtu de la robe de gloire.\nPs. Il est bon de louer le Seigneur, et de chanter votre nom, ô Très-Haut.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Ecclésiam tuam, quǽsumus, Dómine, grátia cæléstis amplíficet : quam beáti Ioánnis Chrysóstomi Confessóris tui atque Pontíficis illustráre voluísti gloriósis méritis, et doctrínis.',
      fr: 'Que la grâce céleste, nous vous en prions, Seigneur, fasse grandir votre Église, que vous avez voulu illustrer par les glorieux mérites et la doctrine du bienheureux Jean Chrysostome, votre Confesseur et Pontife.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: '2 Timothée 4, 1-8',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Timótheum.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul à Timothée.',
      la: 'Caríssime : Testíficor coram Deo, et Iesu Christo, qui iudicatúrus est vivos et mórtuos, per advéntum ipsíus, et regnum eius : prǽdica verbum, insta opportúne, importúne : árgue, óbsecra, íncrepa in omni patiéntia, et doctrína. Erit enim tempus, cum sanam doctrínam non sustinébunt, sed ad sua desidéria coacervábunt sibi magístros, pruriéntes áuribus, et a veritáte quidem audítum avértent, ad fábulas autem converténtur. Tu vero vígila, in ómnibus labóra, opus fac Evangelístæ, ministérium tuum imple. Sóbrius esto. Ego enim iam delíbor et tempus resolutiónis meæ instat. Bonum certámen certávi, cursum consummávi, fidem servávi. In réliquo repósita est mihi coróna iustítiæ, quam reddet mihi Dóminus in illa die, iustus iudex : non solum autem mihi, sed et iis, qui díligunt advéntum eius.',
      fr: 'Mon bien-aimé, je t’adjure, devant Dieu et Jésus-Christ, qui doit juger les vivants et les morts, par son avènement et par son règne, prêche la parole, insiste à temps et à contretemps, reprends, supplie, menace, en toute patience et toujours en instruisant. Car il viendra un temps où les hommes ne supporteront plus la saine doctrine ; mais ils amasseront autour d’eux des docteurs selon leurs désirs ; et éprouvant aux oreilles une vive démangeaison, ils détourneront l’ouïe de la vérité, et ils la tourneront vers des fables. Mais toi, sois vigilant, travaille constamment, fais l’œuvre d’un évangéliste, acquitte-toi pleinement de ton ministère ; sois sobre. Car pour moi, je vais être immolé, et le temps de ma dissolution approche. J’ai combattu le bon combat, j’ai achevé ma course, j’ai gardé la foi. Reste la couronne de justice qui m’est réservée, que le Seigneur, le juste juge, me rendra en ce jour-là ; et non seulement à moi, mais aussi à ceux qui aiment son avènement.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Ecclésiastique 44, 16 et 20',
      la: 'Ecce sacérdos magnus, qui in diébus suis plácuit Deo.\n℣. Non est invéntus símilis illi, qui conserváret legem Excélsi.',
      fr: 'Voici le grand prêtre qui, durant ses jours, a plu à Dieu.\n℣. Il ne s’en est pas trouvé de semblable à lui pour garder la loi du Très-Haut.',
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
    evangile: {
      reference: 'Matthieu 5, 13-19',
      titre_la: 'Sequéntia sancti Evangélii secúndum Matthǽum.',
      titre_fr: 'Suite du saint Évangile selon saint Matthieu.',
      la: 'In illo témpore : Dixit Iesus discípulis suis : Vos estis sal terræ. Quod si sal evanúerit, in quo saliétur ? Ad níhilum valet ultra, nisi ut mittátur foras, et conculcétur ab homínibus. Vos estis lux mundi. Non potest cívitas abscóndi supra montem pósita. Neque accéndunt lucérnam, et ponunt eam sub módio, sed super candelábrum, ut lúceat ómnibus qui in domo sunt. Sic lúceat lux vestra coram homínibus, ut vídeant ópera vestra bona, et gloríficent Patrem vestrum, qui in cælis est. Nolíte putáre, quóniam veni sólvere legem, aut prophétas : non veni sólvere, sed adimplére. Amen quippe dico vobis, donec tránseat cælum et terra, iota unum, aut unus apex non præteríbit a lege, donec ómnia fiant. Qui ergo sólverit unum de mandátis istis mínimis, et docúerit sic hómines, mínimus vocábitur in regno cælórum : qui autem fécerit, et docúerit, hic magnus vocábitur in regno cælórum.',
      fr: 'En ce temps-là, Jésus dit à ses disciples : Vous êtes le sel de la terre. Mais si le sel s’affadit, avec quoi le salera-t-on ? Il n’est plus bon qu’à être jeté dehors, et foulé aux pieds par les hommes. Vous êtes la lumière du monde. Une ville située sur une montagne ne peut être cachée ; et on n’allume pas une lampe pour la mettre sous le boisseau, mais on la met sur le candélabre, afin qu’elle éclaire tous ceux qui sont dans la maison. Que votre lumière luise ainsi devant les hommes, afin qu’ils voient vos bonnes œuvres, et qu’ils glorifient votre Père qui est dans les cieux. Ne pensez pas que je sois venu abolir la loi ou les prophètes ; je ne suis pas venu les abolir, mais les accomplir. Car en vérité, je vous le dis, jusqu’à ce que passent le ciel et la terre, un seul iota ou un seul trait ne disparaîtra pas de la loi, que tout ne soit accompli. Celui donc qui violera l’un de ces plus petits commandements, et qui enseignera les hommes à le faire, sera appelé le plus petit dans le royaume des cieux ; mais celui qui fera et enseignera, celui-là sera appelé grand dans le royaume des cieux.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 91, 13',
      la: 'Iustus ut palma florébit : sicut cedrus, quæ in Líbano est, multiplicábitur.',
      fr: 'Le juste fleurira comme le palmier ; il se multipliera comme le cèdre du Liban.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Sancti Ioánnis Chrysóstomi Pontíficis tui atque Doctóris nobis, Dómine, pia non desit orátio : quæ et múnera nostra concíliet ; et tuam nobis indulgéntiam semper obtíneat.',
      fr: 'Que la pieuse prière de saint Jean Chrysostome, votre Pontife et Docteur, ne nous manque pas, Seigneur : qu’elle rende nos dons agréables, et qu’elle nous obtienne toujours votre indulgence.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Luc 12, 42',
      la: 'Fidélis servus, et prudens, quem constítuit dóminus super famíliam suam : ut det illis in témpore trítici mensúram.',
      fr: 'Voici le serviteur fidèle et prudent que le Seigneur a établi sur sa famille, pour leur donner en son temps leur mesure de blé.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Ut nobis, Dómine, tua sacrifícia dent salútem : beátus Ioánnes Chrysóstomus Póntifex tuus et Doctor egrégius, quǽsumus, precátor accédat.',
      fr: 'Afin que votre sacrifice nous donne le salut, Seigneur, que le bienheureux Jean Chrysostome, votre Pontife et éminent Docteur, nous vous en prions, intercède pour nous.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  },
  {
    code: '01-28-saint-pierre-nolasque',
    titre_la: 'S. Petri Nolásci Confessóris',
    titre_fr: 'Saint Pierre Nolasque, confesseur',
    preface: 'saints',
    introit: { renvoi: 'commun-confesseur-non-pontife-iustus' },
    collecte: {
      la: 'Deus, qui in tuæ caritátis exémplum, ad fidélium redemptiónem sanctum Petrum Ecclésiam tuam nova prole fecundáre divínitus docuísti : ipsíus nobis intercessióne concéde ; a peccáti servitúte solútis, in cælésti pátria perpétua libertáte gaudére :',
      fr: 'Ô Dieu, qui, à l’exemple de votre charité, avez divinement enseigné à saint Pierre à enrichir votre Église d’une nouvelle famille pour le rachat des fidèles, accordez-nous, par son intercession, délivrés de la servitude du péché, de jouir dans la patrie céleste d’une liberté perpétuelle.',
      conclusion: 'qui-vivis',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: { renvoi: 'commun-confesseur-non-pontife-iustus' },
    graduel: { renvoi: 'commun-confesseur-non-pontife-iustus' },
    alleluia: { renvoi: 'commun-confesseur-non-pontife-iustus' },
    trait: { renvoi: 'commun-confesseur-non-pontife-iustus' },
    evangile: { renvoi: 'commun-confesseur-non-pontife-iustus' },
    offertoire: { renvoi: 'commun-confesseur-non-pontife-iustus' },
    secrete: { renvoi: 'commun-confesseur-non-pontife-os-iusti' },
    communion: { renvoi: 'commun-confesseur-non-pontife-iustus' },
    postcommunion: { renvoi: 'commun-confesseur-non-pontife-os-iusti' }
  },
  {
    code: '01-29-saint-francois-de-sales',
    titre_la: 'S. Francísci Salésii Epíscopi, Confessóris et Ecclésiæ Doctóris',
    titre_fr: 'Saint François de Sales, évêque, confesseur et docteur de l’Église',
    preface: 'saints',
    introit: { renvoi: 'commun-docteurs' },
    collecte: {
      la: 'Deus, qui ad animárum salútem beátum Francíscum Confessórem tuum atque Pontíficem ómnibus ómnia factum esse voluísti : concéde propítius ; ut caritátis tuæ dulcédine perfúsi, eius dirigéntibus mónitis ac suffragántibus méritis, ætérna gáudia consequámur.',
      fr: 'Ô Dieu, qui avez voulu que le bienheureux François, votre Confesseur et Pontife, se fît tout à tous pour le salut des âmes, accordez-nous, dans votre bonté, que, pénétrés de la douceur de votre charité, guidés par ses enseignements et soutenus par ses mérites, nous obtenions les joies éternelles.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: { renvoi: 'commun-docteurs' },
    graduel: { renvoi: 'commun-docteurs' },
    alleluia: { renvoi: 'commun-docteurs' },
    trait: { renvoi: 'commun-docteurs' },
    evangile: { renvoi: 'commun-docteurs' },
    offertoire: { renvoi: 'commun-docteurs' },
    secrete: {
      la: 'Sancti Francísci Pontíficis tui atque Doctóris nobis, Dómine, pia non desit orátio : quæ et múnera nostra concíliet ; et tuam nobis indulgéntiam semper obtíneat.',
      fr: 'Que la pieuse prière de saint François, votre Pontife et Docteur, ne nous manque pas, Seigneur : qu’elle rende nos dons agréables, et qu’elle nous obtienne toujours votre indulgence.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: { renvoi: 'commun-docteurs' },
    postcommunion: {
      la: 'Ut nobis, Dómine, tua sacrifícia dent salútem : beátus Francíscus Póntifex tuus et Doctor egrégius, quǽsumus, precátor accédat.',
      fr: 'Afin que votre sacrifice nous donne le salut, Seigneur, que le bienheureux François, votre Pontife et éminent Docteur, nous vous en prions, intercède pour nous.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
