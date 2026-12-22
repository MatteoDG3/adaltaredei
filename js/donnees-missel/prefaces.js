/* =========================================================================
   prefaces.js — Préfaces (Missel romain de 1962, et préfaces propres à la France)
   -------------------------------------------------------------------------
   Définit la variable globale MISSEL_PREFACES : la liste des préfaces.
   Chaque préface :
     id             code employé par l'Ordo (avent, nativite, commune…) ;
                    ancre : missel.html#ordinaire-preface-<id>
     la, fr         titre latin et titre français
     origine        missel_1962 ou propre_france
     origine_texte  source (fichier de l'utilisateur) ou claude (rédigé)
     niveau         rubrique ou a_verifier (avec ref : point M) ;
                    une préface propre à la France est a_verifier tant que
                    son point M n'est pas résolu dans A_VERIFIER.md
     revise         true si la traduction de la source a été révisée
     note           facultative
     texte_la, texte_fr  « \n » = nouveau paragraphe

   Les règles d'emploi des préfaces relèvent de l'Ordo, pas du Missel.
   Préface commune : texte de la source. Les autres : textes rédigés pour le
   site (latin de l'édition typique de 1962 ou du propre de France,
   traduction du site), listés dans SOURCES-MISSEL.md. Préface de la Dédicace :
   latin et français de l'utilisateur (M12).

   Pour ne pas répéter les mêmes phrases, le début et les conclusions
   communes sont des constantes (DEBUT_LA, FIN_ANGES_LA…).
   ========================================================================= */

var MISSEL_PREFACES = (function () {
  'use strict';

  /* Début ordinaire : « Il est vraiment digne et juste… » */
  var DEBUT_LA = 'Vere dignum et iustum est, æquum et salutáre, nos tibi semper, et ubíque grátias ágere : Dómine, sancte Pater, omnípotens ætérne Deus : ';
  var DEBUT_FR = 'Il est vraiment digne et juste, équitable et salutaire, de vous rendre grâces toujours et partout, Seigneur, Père saint, Dieu tout-puissant et éternel : ';

  /* Conclusion « Et ídeo cum Ángelis… » */
  var FIN_ANGES_LA = 'Et ídeo cum Ángelis et Archángelis, cum Thronis et Dominatiónibus, cumque omni milítia cæléstis exércitus, hymnum glóriæ tuæ cánimus, sine fine dicéntes :';
  var FIN_ANGES_FR = 'C’est pourquoi, avec les Anges et les Archanges, avec les Trônes et les Dominations, et avec toute la milice de l’armée céleste, nous chantons l’hymne de votre gloire, disant sans fin :';

  /* Conclusion « Per quem maiestátem tuam… » (celle de la préface commune) */
  var FIN_MAJESTE_LA = 'Per quem maiestátem tuam laudant Ángeli, adórant Dominatiónes, tremunt Potestátes. Cæli, cælorúmque Virtútes, ac beáta Séraphim, sócia exsultatióne concélebrant. Cum quibus et nostras voces, ut admítti iúbeas, deprecámur, súpplici confessióne dicéntes :';
  var FIN_MAJESTE_FR = 'C’est par lui que les Anges louent votre majesté, que les Dominations l’adorent, que les Puissances tremblent devant elle ; que les Cieux, les Vertus des cieux et les bienheureux Séraphins la célèbrent dans une même allégresse. Avec eux, nous vous prions d’ordonner que nos voix aussi soient admises, tandis que nous disons dans une humble louange :';

  /* Préface de 1962 rédigée pour le site */
  function rediges(id, la, fr, texteLa, texteFr, note) {
    var p = { id: id, la: la, fr: fr, origine: 'missel_1962', origine_texte: 'claude', niveau: 'rubrique',
      texte_la: texteLa, texte_fr: texteFr };
    if (note) p.note = note;
    return p;
  }

  return [

  {
    id: 'commune',
    la: 'Præfátio commúnis',
    fr: 'Préface commune',
    origine: 'missel_1962',
    origine_texte: 'source',
    niveau: 'rubrique',
    revise: true,
    texte_la: 'Vere dignum et iustum est, æquum et salutáre, nos tibi semper, et ubíque grátias ágere : Dómine, sancte Pater, omnípotens ætérne Deus : per Christum Dóminum nostrum.\nPer quem maiestátem tuam laudant Ángeli, adórant Dominatiónes, tremunt Potestátes. Cæli, cælorúmque Virtútes, ac beáta Séraphim, sócia exsultatióne concélebrant. Cum quibus et nostras voces, ut admítti iúbeas, deprecámur, súpplici confessióne dicéntes :',
    texte_fr: 'Il est vraiment digne et juste, équitable et salutaire, de vous rendre grâces toujours et partout, Seigneur, Père saint, Dieu tout-puissant et éternel, par le Christ notre Seigneur.\nC’est par lui que les Anges louent votre majesté, que les Dominations l’adorent, que les Puissances tremblent devant elle ; que les Cieux, les Vertus des cieux et les bienheureux Séraphins la célèbrent dans une même allégresse. Avec eux, nous vous prions d’ordonner que nos voix aussi soient admises, tandis que nous disons dans une humble louange :'
  },

  rediges('nativite', 'Præfátio de Nativitáte Dómini', 'Préface de la Nativité',
    DEBUT_LA + 'Quia, per incarnáti Verbi mystérium, nova mentis nostræ óculis lux tuæ claritátis infúlsit : ut dum visibíliter Deum cognóscimus, per hunc in invisibílium amórem rapiámur.\n' + FIN_ANGES_LA,
    DEBUT_FR + 'car, par le mystère du Verbe incarné, la lumière nouvelle de votre clarté a brillé aux yeux de notre âme, afin que, connaissant Dieu sous une forme visible, nous soyons par lui ravis à l’amour des choses invisibles.\n' + FIN_ANGES_FR),

  rediges('epiphanie', 'Præfátio de Epiphanía Dómini', 'Préface de l’Épiphanie',
    DEBUT_LA + 'Quia, cum Unigénitus tuus in substántia nostræ mortalitátis appáruit, nova nos immortalitátis suæ luce reparávit.\n' + FIN_ANGES_LA,
    DEBUT_FR + 'car, lorsque votre Fils unique est apparu dans la substance de notre nature mortelle, il nous a restaurés par la lumière nouvelle de son immortalité.\n' + FIN_ANGES_FR),

  rediges('careme', 'Præfátio de Quadragésima', 'Préface du Carême',
    DEBUT_LA + 'Qui corporáli ieiúnio vítia cómprimis, mentem élevas, virtútem largíris, et prǽmia : per Christum Dóminum nostrum.\n' + FIN_MAJESTE_LA,
    DEBUT_FR + 'vous qui, par le jeûne corporel, réprimez les vices, élevez l’âme, donnez la force et la récompense, par le Christ notre Seigneur.\n' + FIN_MAJESTE_FR),

  rediges('croix', 'Præfátio de sancta Cruce', 'Préface de la Sainte Croix',
    DEBUT_LA + 'Qui salútem humáni géneris in ligno Crucis constituísti : ut unde mors oriebátur, inde vita resúrgeret : et qui in ligno vincébat, in ligno quoque vincerétur : per Christum Dóminum nostrum.\n' + FIN_MAJESTE_LA,
    DEBUT_FR + 'vous qui avez établi le salut du genre humain sur le bois de la Croix, afin que la vie ressuscitât d’où la mort était venue, et que celui qui avait vaincu par le bois fût aussi vaincu par le bois, par le Christ notre Seigneur.\n' + FIN_MAJESTE_FR),

  /* Latin relu sur l'image du Missel de 1962 (M14). */
  rediges('chrismale', 'Præfátio ad Missam Chrísmatis', 'Préface de la messe chrismale',
    'Vere dignum et iustum est, æquum et salutáre, cleméntiam tuam supplíciter obsecráre, ut spirituális lavácri baptísmo renovándis creatúram chrísmatis in sacraméntum perféctæ salútis vitǽque confírmes ; ut sanctificatióne unctiónis infúsa, corruptióne primæ nativitátis absórpta, sanctum uniuscuiúsque templum acceptábilis vitæ innocéntiæ odóre redoléscat ; ut secúndum constitutiónis tuæ sacraméntum, régio et sacerdotáli propheticóque honóre perfúsi, vestiménto incorrúpti múneris induántur : per Christum Dóminum nostrum.\n' + FIN_MAJESTE_LA,
    'Il est vraiment digne et juste, équitable et salutaire, d’implorer humblement votre clémence, afin que, pour ceux qui doivent être renouvelés par le baptême du bain spirituel, vous confirmiez cette créature du chrême en sacrement du salut et de la vie parfaits ; afin que, la sanctification de l’onction étant répandue en eux et la corruption de la première naissance engloutie, le saint temple de chacun exhale le parfum de l’innocence d’une vie agréable ; afin que, selon le mystère de votre institution, inondés de l’honneur royal, sacerdotal et prophétique, ils soient revêtus du vêtement d’un don incorruptible, par le Christ notre Seigneur.\n' + FIN_MAJESTE_FR),

  rediges('paques', 'Præfátio Paschális', 'Préface de Pâques',
    'Vere dignum et iustum est, æquum et salutáre : Te quidem, Dómine, omni témpore, sed in hac potíssimum die gloriósius prædicáre, cum Pascha nostrum immolátus est Christus. Ipse enim verus est Agnus, qui ábstulit peccáta mundi. Qui mortem nostram moriéndo destrúxit, et vitam resurgéndo reparávit.\n' + FIN_ANGES_LA,
    'Il est vraiment digne et juste, équitable et salutaire, de vous glorifier, Seigneur, en tout temps, mais plus solennellement en ce jour, où le Christ, notre Pâque, a été immolé. Car il est le véritable Agneau, qui a effacé les péchés du monde ; qui, en mourant, a détruit notre mort, et, en ressuscitant, a restauré la vie.\n' + FIN_ANGES_FR,
    '*In hac potíssimum die* (« en ce jour ») le jour de Pâques et pendant l’octave ; *in hac potíssimum nocte* (« en cette nuit ») à la Vigile pascale ; *in hoc potíssimum* (« en ce temps ») le reste du temps pascal.'),

  rediges('ascension', 'Præfátio de Ascensióne Dómini', 'Préface de l’Ascension',
    DEBUT_LA + 'per Christum Dóminum nostrum. Qui post resurrectiónem suam ómnibus discípulis suis maniféstus appáruit, et ipsis cernéntibus est elevátus in cælum, ut nos divinitátis suæ tribúeret esse partícipes.\n' + FIN_ANGES_LA,
    DEBUT_FR + 'par le Christ notre Seigneur, qui, après sa résurrection, s’est montré à tous ses disciples et, sous leurs yeux, s’est élevé au ciel, pour nous rendre participants de sa divinité.\n' + FIN_ANGES_FR),

  rediges('sacre-coeur', 'Præfátio de sacratíssimo Corde Iesu', 'Préface du Sacré-Cœur',
    DEBUT_LA + 'Qui Unigénitum tuum in cruce pendéntem láncea mílitis transfígi voluísti, ut apértum Cor, divínæ largitátis sacrárium, torréntes nobis fúnderet miseratiónis et grátiæ, et quod amóre nostri flagráre numquam déstitit, piis esset réquies et pæniténtibus patéret salútis refúgium.\n' + FIN_ANGES_LA,
    DEBUT_FR + 'vous qui avez voulu que votre Fils unique, suspendu à la Croix, fût transpercé par la lance du soldat, afin que son Cœur ouvert, sanctuaire de la divine libéralité, répandît sur nous des torrents de miséricorde et de grâce, et que ce Cœur, qui n’a jamais cessé de brûler d’amour pour nous, fût le repos des âmes pieuses et le refuge de salut ouvert aux pénitents.\n' + FIN_ANGES_FR),

  rediges('christ-roi', 'Præfátio de D. N. Iesu Christo Rege', 'Préface du Christ-Roi',
    DEBUT_LA + 'Qui unigénitum Fílium tuum Dóminum nostrum Iesum Christum, Sacerdótem ætérnum et universórum Regem, óleo exsultatiónis unxísti : ut, seípsum in ara crucis, hóstiam immaculátam et pacíficam ófferens, redemptiónis humánæ sacraménta perágeret : et suo subiéctis império ómnibus creatúris, ætérnum et universále regnum imménsæ tuæ tráderet Maiestáti : regnum veritátis et vitæ ; regnum sanctitátis et grátiæ ; regnum iustítiæ, amóris et pacis.\n' + FIN_ANGES_LA,
    DEBUT_FR + 'vous qui avez oint de l’huile d’allégresse votre Fils unique, notre Seigneur Jésus-Christ, Prêtre éternel et Roi de l’univers, afin que, s’offrant lui-même sur l’autel de la croix comme une hostie immaculée et pacifique, il accomplît les mystères de la rédemption humaine, et que, toutes les créatures étant soumises à son empire, il remît à votre immense Majesté un royaume éternel et universel : royaume de vérité et de vie, royaume de sainteté et de grâce, royaume de justice, d’amour et de paix.\n' + FIN_ANGES_FR),

  rediges('pentecote', 'Præfátio de Spíritu Sancto', 'Préface du Saint-Esprit (Pentecôte)',
    DEBUT_LA + 'per Christum Dóminum nostrum. Qui ascéndens super omnes cælos, sedénsque ad déxteram tuam, promíssum Spíritum Sanctum hodiérna die in fílios adoptiónis effúdit. Quaprópter profúsis gáudiis, totus in orbe terrárum mundus exsúltat. Sed et supérnæ Virtútes, atque angélicæ Potestátes, hymnum glóriæ tuæ cóncinunt, sine fine dicéntes :',
    DEBUT_FR + 'par le Christ notre Seigneur, qui, montant au-dessus de tous les cieux et assis à votre droite, a répandu en ce jour sur les fils d’adoption le Saint-Esprit promis. C’est pourquoi, dans une joie débordante, le monde entier exulte par toute la terre. Et les Vertus d’en haut et les Puissances angéliques chantent aussi l’hymne de votre gloire, disant sans fin :',
    '*Hodiérna die* (« en ce jour ») se dit le jour de la Pentecôte et pendant l’octave.'),

  rediges('trinite', 'Præfátio de sanctíssima Trinitáte', 'Préface de la Très Sainte Trinité',
    DEBUT_LA + 'Qui cum unigénito Fílio tuo, et Spíritu Sancto, unus es Deus, unus es Dóminus : non in uníus singularitáte persónæ, sed in uníus Trinitáte substántiæ. Quod enim de tua glória, revelánte te, crédimus, hoc de Fílio tuo, hoc de Spíritu Sancto, sine differéntia discretiónis sentímus. Ut in confessióne veræ sempiternǽque Deitátis, et in persónis propríetas, et in esséntia únitas, et in maiestáte adorétur æquálitas.\nQuam laudant Ángeli atque Archángeli, Chérubim quoque ac Séraphim : qui non cessant clamáre quotídie, una voce dicéntes :',
    DEBUT_FR + 'vous qui, avec votre Fils unique et le Saint-Esprit, êtes un seul Dieu, un seul Seigneur, non dans l’unité d’une seule personne, mais dans la Trinité d’une seule substance. Car ce que nous croyons de votre gloire, sur votre révélation, nous le croyons aussi de votre Fils et du Saint-Esprit, sans différence ni distinction ; en sorte que, confessant la vraie et éternelle Divinité, nous adorons la propriété dans les personnes, l’unité dans l’essence et l’égalité dans la majesté.\nC’est elle que louent les Anges et les Archanges, les Chérubins aussi et les Séraphins, qui ne cessent de chanter chaque jour, disant d’une seule voix :'),

  rediges('vierge', 'Præfátio de beáta María Vírgine', 'Préface de la Sainte Vierge',
    DEBUT_LA + 'Et te in N. beátæ Maríæ semper Vírginis collaudáre, benedícere et prædicáre. Quæ et Unigénitum tuum Sancti Spíritus obumbratióne concépit : et virginitátis glória permanénte, lumen ætérnum mundo effúdit, Iesum Christum Dóminum nostrum.\n' + FIN_MAJESTE_LA,
    DEBUT_FR + 'et de vous louer, bénir et glorifier en la N. de la bienheureuse Marie toujours Vierge, qui a conçu votre Fils unique sous l’ombre du Saint-Esprit, et qui, gardant la gloire de sa virginité, a répandu sur le monde la lumière éternelle, Jésus-Christ notre Seigneur.\n' + FIN_MAJESTE_FR,
    'À *N.*, le nom du mystère fêté (*Annuntiatióne*, *Assumptióne*, *Nativitáte*…) ; *Veneratióne* aux messes votives.'),

  rediges('joseph', 'Præfátio de sancto Ioseph', 'Préface de saint Joseph',
    DEBUT_LA + 'Et te in Festivitáte beáti Ioseph débitis magnificáre præcóniis, benedícere et prædicáre. Qui et vir iustus, a te Deíparæ Vírgini Sponsus est datus : et fidélis servus ac prudens, super Famíliam tuam est constitútus : ut Unigénitum tuum, Sancti Spíritus obumbratióne concéptum, patérna vice custodíret, Iesum Christum Dóminum nostrum.\n' + FIN_MAJESTE_LA,
    DEBUT_FR + 'et de vous magnifier par de justes louanges, de vous bénir et de vous glorifier en la fête du bienheureux Joseph, qui, homme juste, a été donné par vous pour époux à la Vierge Mère de Dieu, et qui, serviteur fidèle et prudent, a été établi sur votre Famille, pour garder, à la place d’un père, votre Fils unique conçu sous l’ombre du Saint-Esprit, Jésus-Christ notre Seigneur.\n' + FIN_MAJESTE_FR),

  rediges('apotres', 'Præfátio de Apóstolis', 'Préface des Apôtres',
    'Vere dignum et iustum est, æquum et salutáre : Te, Dómine, supplíciter exoráre, ut gregem tuum, pastor ætérne, non déseras : sed per beátos Apóstolos tuos, contínua protectióne custódias : Ut iísdem rectóribus gubernétur, quos óperis tui vicários eídem contulísti præésse pastóres.\n' + FIN_ANGES_LA,
    'Il est vraiment digne et juste, équitable et salutaire, de vous supplier humblement, Seigneur, de ne pas abandonner votre troupeau, ô Pasteur éternel, mais de le garder, par vos bienheureux apôtres, d’une protection continuelle ; afin qu’il soit gouverné par ces mêmes chefs que vous avez établis à sa tête comme pasteurs et vicaires de votre œuvre.\n' + FIN_ANGES_FR),

  rediges('defunts', 'Præfátio Defunctórum', 'Préface des Défunts',
    DEBUT_LA + 'per Christum Dóminum nostrum. In quo nobis spes beátæ resurrectiónis effúlsit, ut quos contrístat certa moriéndi condítio, eósdem consolétur futúræ immortalitátis promíssio. Tuis enim fidélibus, Dómine, vita mutátur, non tóllitur, et dissolúta terréstris huius incolátus domo, ætérna in cælis habitátio comparátur.\n' + FIN_ANGES_LA,
    DEBUT_FR + 'par le Christ notre Seigneur, en qui a brillé pour nous l’espérance de la bienheureuse résurrection, afin que ceux que la certitude de mourir attriste soient consolés par la promesse de l’immortalité future. Car pour vos fidèles, Seigneur, la vie est changée, non enlevée ; et quand se dissout la maison de ce séjour terrestre, une demeure éternelle leur est préparée dans les cieux.\n' + FIN_ANGES_FR),

  /* ----- Préfaces propres à la France ----- */

  { id: 'avent', la: 'Præfátio de Advéntu', fr: 'Préface de l’Avent',
    origine: 'propre_france', origine_texte: 'claude', niveau: 'rubrique',
    note: 'En usage en France ; absente du Missel de 1962 pour l’Église universelle.',
    texte_la: DEBUT_LA + 'per Christum Dóminum nostrum. Quem pérdito hóminum géneri Salvatórem miséricors et fidélis promisísti : cuius véritas instrúeret ínscios, sánctitas iustificáret ímpios, virtus adiuváret infírmos. Dum ergo prope est ut véniat quem missúrus es, et dies affúlget liberatiónis nostræ, in hac promissiónum tuárum fide, piis gáudiis exsultámus.\n' + FIN_ANGES_LA,
    texte_fr: DEBUT_FR + 'par le Christ notre Seigneur, que, dans votre miséricorde et votre fidélité, vous avez promis comme Sauveur au genre humain perdu, afin que sa vérité instruise les ignorants, que sa sainteté justifie les impies, que sa force secoure les faibles. Maintenant donc que s’approche la venue de celui que vous allez envoyer, et que luit le jour de notre délivrance, dans la foi en vos promesses, nous exultons de saintes joies.\n' + FIN_ANGES_FR },

  /* Latin retenu par l'utilisateur (M11, 20/12), début compris : il ne suit
     pas la ponctuation de DEBUT_LA. Traduction du site. */
  { id: 'saint-sacrement', la: 'Præfátio de sanctíssimo Sacraménto', fr: 'Préface du Très Saint Sacrement',
    origine: 'propre_france', origine_texte: 'claude', niveau: 'rubrique',
    note: 'En usage en France (texte d’un missel Mame de 1963) ; absente du Missel de 1962 pour l’Église universelle.',
    texte_la: 'Vere dignum et iustum est, æquum et salutáre, nos tibi semper et ubíque grátias ágere : Dómine, sancte Pater, omnípotens ætérne Deus : per Christum Dóminum nostrum, verum æternúmque Pontíficem, et solum sine peccáti mácula Sacerdótem. Qui in novíssima cena formam sacrifícii perénnis instítuens, hóstiam se tibi primus óbtulit, et primus dócuit offérri. Cuius carne pro nobis immoláta dum páscimur, roborámur, et fuso sánguine dum potámur, ablúimur.\n' + FIN_ANGES_LA,
    texte_fr: DEBUT_FR + 'par le Christ notre Seigneur, Pontife véritable et éternel, et seul Prêtre exempt de la tache du péché. À la dernière Cène, instituant la forme du sacrifice perpétuel, il s’est le premier offert à vous comme victime, et le premier il a enseigné à l’offrir. Quand nous mangeons sa chair immolée pour nous, nous sommes fortifiés ; et quand nous buvons son sang répandu, nous sommes purifiés.\n' + FIN_ANGES_FR },

  /* Latin d'un missel de 1962 imprimé en France, transmis par l'utilisateur
     (M13, 22/12), tel qu'il est imprimé, conclusion comprise : il ne suit
     pas la ponctuation de DEBUT_LA ni de FIN_MAJESTE_LA. Traduction du site. */
  { id: 'saints', la: 'Præfátio de Sanctis', fr: 'Préface des Saints',
    origine: 'propre_france', origine_texte: 'claude', niveau: 'rubrique',
    note: 'En usage en France (texte d’un missel de 1962, imprimatur de Tours) ; absente du Missel de 1962 pour l’Église universelle.',
    texte_la: 'Vere dignum et iustum est, æquum et salutáre, nos tibi semper et ubíque grátias ágere : Dómine, sancte Pater, omnípotens ætérne Deus : Qui glorificáris in concílio Sanctórum, et eórum coronándo mérita corónas dona tua. Qui nobis in eórum præbes, et conversatióne exémplum, et communióne consórtium, et intercessióne subsídium. Ut tantam habéntes impósitam nubem téstium, per patiéntiam currámus ad propósitum nobis certámen, et cum eis percipiámus immarcescíbilem glóriæ corónam ; per Christum Dóminum nostrum.\nPer quem maiestátem tuam laudant Ángeli, adórant Dominatiónes, tremunt Potestátes. Cæli cælorúmque Virtútes, ac beáta Séraphim sócia exsultatióne concélebrant. Cum quibus et nostras voces, ut admítti iúbeas, deprecámur, súpplici confessióne dicéntes :',
    texte_fr: DEBUT_FR + 'vous qui êtes glorifié dans l’assemblée des Saints, et qui, en couronnant leurs mérites, couronnez vos propres dons ; qui nous donnez en eux un modèle dans leur vie, une société dans leur communion, un secours dans leur intercession ; afin qu’entourés d’une si grande nuée de témoins, nous courions avec patience au combat qui nous est proposé, et que nous recevions avec eux la couronne de gloire qui ne se flétrit pas, par le Christ notre Seigneur.\n' + FIN_MAJESTE_FR },

  /* Latin et français transmis par l'utilisateur (M12, réponse du 22/12),
     texte continu de l'usage de France (choix du 20/12), début et
     conclusion compris : il ne suit pas la ponctuation de DEBUT_LA ni de
     DEBUT_FR. */
  { id: 'dedicace', la: 'Præfátio in Dedicatióne Ecclésiæ', fr: 'Préface de la Dédicace',
    origine: 'propre_france', origine_texte: 'claude', niveau: 'rubrique',
    note: 'En usage en France ; absente du Missel de 1962 pour l’Église universelle.',
    texte_la: 'Vere dignum et iustum est, æquum et salutáre, nos tibi semper et ubíque grátias ágere : Dómine, sancte Pater, omnípotens ætérne Deus : Qui hanc oratiónis domum, quam ædificávimus, bonórum ómnium largítor inhábitas, et Ecclésiam, quam ipse fundásti, incessábili operatióne sanctíficas. Hæc est enim vere domus oratiónis, visibílibus ædifíciis adumbráta, templum habitatiónis glóriæ tuæ, sedes incommutábilis veritátis, sanctuárium ætérnæ caritátis. Hæc est arca quæ nos a mundi eréptos dilúvio, in portum salútis indúcit. Hæc est dilécta et única sponsa, quam acquisívit Christus sánguine suo, quam vivíficat Spíritu suo, cuius in sinu renáti per grátiam tuam, lacte verbi páscimur, pane vitæ roborámur, misericórdiæ tuæ subsídiis confovémur. Hæc fidelíter in terris, Sponso adiuvánte, mílitat, et perénniter in cælis, ipso coronánte, triúmphat. Et ídeo cum Angelis et Archángelis, cum Thronis et Dominatiónibus, cumque omni milítia cæléstis exércitus, hymnum glóriæ tuæ cánimus, sine fine dicéntes :',
    texte_fr: 'Il est vraiment juste et nécessaire, c’est notre devoir et notre salut de vous rendre grâces toujours et partout : Seigneur, Père saint, Dieu tout-puissant et éternel : vous qui, dispensateur de tous les biens, habitez cette maison de pierre que nous avons élevée, et ne cessez de sanctifier l’Église que vous avez fondée. Celle-ci, en effet, est vraiment la maison de prière, figurée par les édifices matériels ; elle est le temple de votre gloire, le siège de l’inaltérable vérité, le sanctuaire de l’éternelle charité. Elle est l’arche qui, nous sauvant du déluge du monde, nous conduit au port du salut. Elle est cette épouse unique et bien-aimée que le Christ s’est acquise par son sang et qu’il vivifie par son Esprit ; c’est dans son sein que nous sommes régénérés par votre grâce, nourris du lait de la parole, fortifiés par le pain de vie et ranimés par les secours de votre miséricorde. Aidée par son Époux, elle combat fidèlement sur la terre et, couronnée par lui, triomphe éternellement dans les cieux. C’est pourquoi, avec les Anges et les Archanges, avec les Trônes et les Dominations, avec toute la milice de l’armée céleste, nous chantons l’hymne de votre gloire, disant sans cesse :' }
  ];
})();
