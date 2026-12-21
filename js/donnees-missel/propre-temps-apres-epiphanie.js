/* =========================================================================
   propre-temps-apres-epiphanie.js — Propre de la messe : temps après l’Épiphanie
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_TEMPS_APRES_EPIPHANIE = [
  {
    code: 'dimanche-2-epiphanie',
    titre_la: 'Domínica secúnda post Epiphaníam',
    titre_fr: 'Deuxième dimanche après l’Épiphanie',
    preface: 'trinite',
    rubrique: 'On dit le *Glória* tous les dimanches avant la Septuagésime, mais non aux féries où l’on reprend la messe du dimanche.',
    introit: {
      reference: 'Psaume 65, 4 ; Psaume 65, 1-2',
      la: 'Omnis terra adóret te, Deus, et psallat tibi : psalmum dicat nómini tuo, Altíssime.\nPs. Iubiláte Deo, omnis terra, psalmum dícite nómini eius : date glóriam laudi eius.\n℣. Glória Patri.',
      fr: 'Que toute la terre vous adore, ô Dieu, et qu’elle vous chante ; qu’elle dise un psaume à votre nom, ô Très-Haut.\nPs. Acclamez Dieu, toute la terre, dites un psaume à son nom ; rendez gloire à sa louange.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Omnípotens sempitérne Deus, qui cæléstia simul et terréna moderáris : supplicatiónes pópuli tui cleménter exáudi ; et pacem tuam nostris concéde tempóribus.',
      fr: 'Dieu tout-puissant et éternel, qui gouvernez à la fois les choses du ciel et celles de la terre, exaucez avec clémence les supplications de votre peuple, et accordez votre paix à nos temps.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Romains 12, 6-16',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Romános.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Romains.',
      la: 'Fratres : Habéntes donatiónes secúndum grátiam, quæ data est nobis, differéntes : sive prophetíam secúndum ratiónem fídei, sive ministérium in ministrándo, sive qui docet in doctrína, qui exhortátur in exhortándo, qui tríbuit in simplicitáte, qui præest in sollicitúdine, qui miserétur in hilaritáte. Diléctio sine simulatióne. Odiéntes malum, adhæréntes bono : Caritáte fraternitátis ínvicem diligéntes : Honóre ínvicem præveniéntes : Sollicitúdine non pigri : Spíritu fervéntes : Dómino serviéntes : Spe gaudéntes : In tribulatióne patiéntes : Oratióni instántes : Necessitátibus sanctórum communicántes : Hospitalitátem sectántes. Benedícite persequéntibus vos : benedícite, et nolíte maledícere. Gaudére cum gaudéntibus, flere cum fléntibus : Idípsum ínvicem sentiéntes : Non alta sapiéntes, sed humílibus consentiéntes.',
      fr: 'Mes frères, nous avons des dons différents, selon la grâce qui nous a été accordée : soit le don de prophétie, selon l’analogie de la foi ; soit le ministère, pour s’exercer au ministère ; soit l’enseignement, pour celui qui enseigne ; l’exhortation, pour celui qui exhorte ; la simplicité, pour celui qui distribue ; la sollicitude, pour celui qui préside ; la joie, pour celui qui exerce la miséricorde. Que la charité soit sans déguisement ; ayez le mal en horreur, attachez-vous fortement au bien. Aimez-vous mutuellement d’une affection fraternelle ; prévenez-vous par des égards réciproques. Ayez du zèle, et non de la paresse ; soyez fervents d’esprit, servez le Seigneur. Soyez joyeux dans l’espérance, patients dans l’affliction, persévérants dans la prière. Prenez part aux nécessités des saints, exercez l’hospitalité avec empressement. Bénissez ceux qui vous persécutent ; bénissez, et ne maudissez pas. Réjouissez-vous avec ceux qui se réjouissent, pleurez avec ceux qui pleurent. Ayez les mêmes sentiments les uns envers les autres ; n’aspirez pas à ce qui est élevé, mais accommodez-vous à ce qui est plus humble.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 106, 20-21',
      la: 'Misit Dóminus verbum suum, et sanávit eos : et erípuit eos de intéritu eórum.\n℣. Confiteántur Dómino misericórdiæ eius : et mirabília eius fíliis hóminum.',
      fr: 'Le Seigneur a envoyé sa parole, et il les a guéris ; et il les a arrachés à leur perte.\n℣. Que les miséricordes du Seigneur le louent, et ses merveilles envers les enfants des hommes.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      rubrique: 'On dit ainsi l’*Allelúia* et son verset après le graduel tous les dimanches après l’Épiphanie, même quand on reprend la messe du dimanche dans la semaine.',
      reference: 'Psaume 148, 2',
      la: 'Allelúia, allelúia.\n℣. Laudáte Dóminum, omnes Ángeli eius : laudáte eum, omnes virtútes eius. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Louez le Seigneur, vous tous, ses Anges ; louez-le, vous toutes, ses puissances. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Jean 2, 1-11',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Núptiæ factæ sunt in Cana Galilǽæ : et erat mater Iesu ibi. Vocátus est autem et Iesus, et discípuli eius ad núptias. Et deficiénte vino, dicit mater Iesu ad eum : Vinum non habent. Et dicit ei Iesus : Quid mihi et tibi est, múlier ? nondum venit hora mea. Dicit mater eius minístris : Quodcúmque díxerit vobis, fácite. Erant autem ibi lapídeæ hýdriæ sex pósitæ secúndum purificatiónem Iudæórum, capiéntes síngulæ metrétas binas vel ternas. Dicit eis Iesus : Impléte hýdrias aqua. Et implevérunt eas usque ad summum. Et dicit eis Iesus : Hauríte nunc, et ferte architriclíno. Et tulérunt. Ut autem gustávit architriclínus aquam vinum factam, et non sciébat unde esset, minístri autem sciébant, qui háuserant aquam : vocat sponsum architriclínus, et dicit ei : Omnis homo primum bonum vinum ponit : et cum inebriáti fúerint, tunc id, quod detérius est. Tu autem servásti bonum vinum usque adhuc. Hoc fecit inítium signórum Iesus in Cana Galilǽæ : et manifestávit glóriam suam, et credidérunt in eum discípuli eius.',
      fr: 'En ce temps-là, il se fit des noces à Cana en Galilée, et la mère de Jésus y était. Et Jésus fut aussi invité aux noces, avec ses disciples. Et le vin venant à manquer, la mère de Jésus lui dit : Ils n’ont pas de vin. Jésus lui dit : Femme, qu’y a-t-il entre moi et vous ? Mon heure n’est pas encore venue. Sa mère dit aux serviteurs : Faites tout ce qu’il vous dira. Or il y avait là six urnes de pierre, pour servir aux purifications des Juifs, et contenant chacune deux ou trois mesures. Jésus leur dit : Remplissez d’eau ces urnes. Et ils les remplirent jusqu’au bord. Alors Jésus leur dit : Puisez maintenant, et portez-en au maître d’hôtel. Et ils lui en portèrent. Dès que le maître d’hôtel eut goûté l’eau changée en vin, ne sachant d’où venait ce vin, quoique les serviteurs qui avaient puisé l’eau le sussent bien, il appela l’époux, et lui dit : Tout homme sert d’abord le bon vin ; puis, après qu’on a beaucoup bu, il en sert du moins bon ; mais toi, tu as réservé le bon vin jusqu’à maintenant. Jésus fit là le premier de ses miracles, à Cana en Galilée ; et il manifesta sa gloire, et ses disciples crurent en lui.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 65, 1-2 et 16',
      la: 'Iubiláte Deo, univérsa terra : psalmum dícite nómini eius : veníte, et audíte, et narrábo vobis, omnes qui timétis Deum, quanta fecit Dóminus ánimæ meæ, allelúia.',
      fr: 'Acclamez Dieu, toute la terre ; dites un psaume à son nom ; venez et écoutez, et je vous raconterai, vous tous qui craignez Dieu, combien le Seigneur a fait de grandes choses à mon âme, alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Obláta, Dómine, múnera sanctífica : nosque a peccatórum nostrórum máculis emúnda.',
      fr: 'Sanctifiez, Seigneur, les dons qui vous sont offerts, et purifiez-nous des souillures de nos péchés.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Jean 2, 7-11',
      la: 'Dicit Dóminus : Impléte hýdrias aqua, et ferte architriclíno. Cum gustásset architriclínus aquam vinum factam, dicit sponso : Servásti bonum vinum usque adhuc. Hoc signum fecit Iesus primum coram discípulis suis.',
      fr: 'Le Seigneur dit : Remplissez d’eau les urnes, et portez-en au maître d’hôtel. Quand le maître d’hôtel eut goûté l’eau changée en vin, il dit à l’époux : Tu as gardé le bon vin jusqu’à maintenant. Jésus fit ce premier miracle devant ses disciples.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Augeátur in nobis, quǽsumus, Dómine, tuæ virtútis operátio : ut divínis vegetáti sacraméntis, ad eórum promíssa capiénda, tuo múnere præparémur.',
      fr: 'Que l’action de votre puissance s’accroisse en nous, nous vous en prions, Seigneur, afin que, vivifiés par les divins sacrements, nous soyons préparés par votre grâce à recevoir ce qu’ils promettent.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
