/* =========================================================================
   pretre.js — Prières du prêtre
   -------------------------------------------------------------------------
   Définit PRIERES_PRETRE, une rubrique de la page des Prières.
   Le format des données est décrit dans js/prieres/prieres.js.

   Source : Missel romain de 1962, « Præparatio ad Missam pro opportunitate
   sacerdotis facienda » et « Orationes dicendæ cum sacerdos induitur »,
   relevés sur l'image des pages, accents compris. Les psaumes y sont dans
   la version latine publiée sous Pie XII (1945). Les prières propres à
   l'évêque sont omises (décision de l'utilisateur). L'action de grâces
   (« Gratiarum actio post Missam ») renvoie aux prières de la communion
   déjà sur la page (saint Thomas, Adoro te, Anima Christi, En ego).
   ========================================================================= */

var PRIERES_PRETRE = (function () {
  'use strict';

  /* ---- Écriture abrégée des éléments ---- */
  function rubrique(fr) { return { type: 'rubrique', niveau: 'rubrique', fr: fr }; }
  function texte(la, fr) { return { type: 'texte', la: la, fr: fr }; }
  function verset(la, fr) { return { type: 'texte', signe: 'versicule', la: la, fr: fr }; }
  function repons(la, fr) { return { type: 'texte', signe: 'repons', la: la, fr: fr }; }
  var AMEN = repons('Amen.', 'Ainsi soit-il.');
  var GLORIA = { type: 'renvoi', cible: 'gloria-patri', la: 'Glória Patri.', fr: 'Gloire au Père.' };

  /* Un psaume : son titre, un élément par verset, puis le Glória Patri. */
  function psaume(numero, versets) {
    var elements = [rubrique('Psaume ' + numero + '.')];
    for (var i = 0; i < versets.length; i++) elements.push(texte(versets[i][0], versets[i][1]));
    elements.push(GLORIA);
    return elements;
  }

  var MISSEL = 'Missel romain de 1962, préparation à la messe (relevé sur l’image de la page, accents compris)';
  var MISSEL_VETURE = 'Missel romain de 1962, prières à dire quand le prêtre se revêt des ornements (relevé sur l’image de la page) ; gestes : Ritus servandus du même Missel, préparation du prêtre';

  var ANTIENNE = texte('Ne reminiscáris, Dómine, delícta nostra vel paréntum nostrórum, neque vindíctam sumas de peccátis nostris.',
    'Ne vous souvenez pas, Seigneur, de nos fautes ni de celles de nos pères, et ne tirez pas vengeance de nos péchés.');

  var PREPARATION = [].concat(
    [
      rubrique('Le Missel propose au prêtre ces prières avant la messe, à son gré. Les psaumes y sont dans la version latine publiée sous Pie XII ; l’astérisque marque la pause du milieu de chaque verset.'),
      rubrique('Antienne. Au temps pascal, on ajoute *allelúia*.'),
      ANTIENNE
    ],
    psaume(83, [
      ['Quam dilécta habitátio tua, Dómine exercítuum ! * desíderat, languens concupíscit ánima mea átria Dómini ;',
        'Qu’elle est aimée, votre demeure, Seigneur des armées ! * Mon âme désire et languit après les parvis du Seigneur ;'],
      ['Cor meum et caro mea * exsúltant ad Deum vivum.',
        'mon cœur et ma chair * tressaillent de joie vers le Dieu vivant.'],
      ['Étiam passer invénit domum, * et hirúndo nidum sibi, ubi ponat pullos suos :',
        'Le passereau même trouve une maison, * et l’hirondelle un nid où poser ses petits :'],
      ['Altária tua, Dómine exercítuum, * rex meus et Deus meus !',
        'vos autels, Seigneur des armées, * mon roi et mon Dieu !'],
      ['Beáti qui hábitant in domo tua, Dómine, * perpétuo laudant te.',
        'Heureux ceux qui habitent dans votre maison, Seigneur : * ils vous louent sans fin.'],
      ['Beátus vir, cuius auxílium est a te, * cum sacra itínera in ánimo habet :',
        'Heureux l’homme dont le secours vient de vous, * quand il a au cœur les saints pèlerinages :'],
      ['Transeúntes per vallem áridam, fontem fácient eam, * ac benedictiónibus véstiet eam plúvia prima.',
        'passant par la vallée aride, ils en font une source, * et la première pluie la couvre de bénédictions.'],
      ['Procédent de róbore in robur ; * vidébunt Deum deórum in Sion.',
        'Ils iront de force en force ; * ils verront le Dieu des dieux dans Sion.'],
      ['Dómine exercítuum, audi oratiónem meam ; * áuribus pércipe, Deus Iacob.',
        'Seigneur des armées, écoutez ma prière ; * prêtez l’oreille, Dieu de Jacob.'],
      ['Clípeus noster, áspice, Deus, * et réspice fáciem uncti tui.',
        'Vous, notre bouclier, regardez, ô Dieu, * et considérez la face de votre oint.'],
      ['Vere, mélior est dies unus in átriis tuis * quam álii mille ;',
        'Vraiment, un seul jour dans vos parvis * vaut mieux que mille ailleurs ;'],
      ['Consístere malo in límine domus Dei mei, * quam morári in tabernáculis peccatórum.',
        'j’aime mieux me tenir au seuil de la maison de mon Dieu * que demeurer sous les tentes des pécheurs.'],
      ['Nam sol et clípeus est Dóminus Deus : * grátiam et glóriam largítur Dóminus,',
        'Car le Seigneur Dieu est soleil et bouclier : * le Seigneur donne la grâce et la gloire,'],
      ['Non negat bona eis * qui ámbulant in innocéntia.',
        'il ne refuse pas les biens * à ceux qui marchent dans l’innocence.'],
      ['Dómine exercítuum, * beátus homo qui confídit in te.',
        'Seigneur des armées, * heureux l’homme qui se confie en vous.']
    ]),
    psaume(84, [
      ['Propítius fuísti, Dómine, terræ tuæ ; * bene vertísti sortem Iacob.',
        'Vous avez été favorable, Seigneur, à votre terre ; * vous avez changé en bien le sort de Jacob.'],
      ['Dimisísti culpam pópuli tui ; * operuísti ómnia peccáta eórum.',
        'Vous avez pardonné la faute de votre peuple ; * vous avez couvert tous ses péchés.'],
      ['Continuísti omnem iracúndiam tuam, * destitísti a furóre iræ tuæ.',
        'Vous avez retenu toute votre colère, * vous avez renoncé à l’ardeur de votre courroux.'],
      ['Restítue nos, Deus Salvátor noster, * et depóne indignatiónem tuam advérsus nos.',
        'Rétablissez-nous, ô Dieu notre Sauveur, * et quittez votre indignation contre nous.'],
      ['Num in ætérnum irascéris nobis, * aut exténdes iram tuam in omnes generatiónes ?',
        'Serez-vous irrité contre nous pour toujours, * ou étendrez-vous votre colère sur toutes les générations ?'],
      ['Nonne tu vitam restítues nobis, * et pópulus tuus lætábitur in te ?',
        'Ne nous rendrez-vous pas la vie, * et votre peuple ne se réjouira-t-il pas en vous ?'],
      ['Osténde nobis, Dómine, misericórdiam tuam, * et salútem tuam da nobis.',
        'Montrez-nous, Seigneur, votre miséricorde, * et donnez-nous votre salut.'],
      ['Áudiam, quid loquátur Dóminus Deus : * profécto lóquitur pacem.',
        'J’écouterai ce que dit le Seigneur Dieu : * assurément, il parle de paix'],
      ['Pópulo suo et sanctis suis * et eis qui corde convertúntur ad eum.',
        'à son peuple, à ses saints, * et à ceux qui reviennent à lui de tout cœur.'],
      ['Certe propínqua est salus eius timéntibus eum, * ut hábitet glória in terra nostra.',
        'Oui, son salut est proche de ceux qui le craignent, * afin que la gloire habite sur notre terre.'],
      ['Misericórdia et fidélitas óbviam vénient sibi, * iustítia et pax inter se osculabúntur.',
        'La miséricorde et la fidélité se rencontreront, * la justice et la paix s’embrasseront.'],
      ['Fidélitas germinábit ex terra, * et iustítia de cælo prospíciet.',
        'La fidélité germera de la terre, * et la justice regardera du haut du ciel.'],
      ['Dóminus quoque dabit bonum, * et terra nostra dabit fructum suum.',
        'Le Seigneur aussi donnera le bien, * et notre terre donnera son fruit.'],
      ['Iustítia ante eum incédet, * et salus in via gréssuum eius.',
        'La justice marchera devant lui, * et le salut sur le chemin de ses pas.']
    ]),
    psaume(85, [
      ['Inclína, Dómine, aurem tuam, exáudi me, * quia miser et pauper sum ego.',
        'Inclinez, Seigneur, votre oreille, exaucez-moi, * car je suis malheureux et pauvre.'],
      ['Custódi ánimam meam, quia devótus sum tibi ; * salvum fac servum tuum sperántem in te.',
        'Gardez mon âme, car je vous suis dévoué ; * sauvez votre serviteur qui espère en vous.'],
      ['Deus meus es tu : miserére mei, Dómine, * quia assídue ad te clamo.',
        'Vous êtes mon Dieu : ayez pitié de moi, Seigneur, * car je crie vers vous sans cesse.'],
      ['Lætífica ánimam servi tui, * quia ad te, Dómine, ánimam meam attóllo.',
        'Réjouissez l’âme de votre serviteur, * car c’est vers vous, Seigneur, que j’élève mon âme.'],
      ['Tu enim, Dómine, es bonus et clemens, * plenus misericórdiæ in omnes qui ínvocant te.',
        'Car vous, Seigneur, vous êtes bon et clément, * plein de miséricorde pour tous ceux qui vous invoquent.'],
      ['Auscúlta, Dómine, oratiónem meam, * et atténde ad vocem obsecratiónis meæ.',
        'Écoutez, Seigneur, ma prière, * et soyez attentif à la voix de ma supplication.'],
      ['Die tribulatiónis meæ clamo ad te, * quia exáudies me.',
        'Au jour de ma détresse je crie vers vous, * car vous m’exaucerez.'],
      ['Non est tibi par inter deos, Dómine, * et non est opus símile óperi tuo :',
        'Nul n’est semblable à vous parmi les dieux, Seigneur, * et nulle œuvre n’égale la vôtre :'],
      ['Omnes gentes, quas fecísti, vénient et adorábunt te, Dómine, * et prædicábunt nomen tuum.',
        'toutes les nations que vous avez faites viendront vous adorer, Seigneur, * et publieront votre nom.'],
      ['Quia magnus es tu et facis mirabília : * tu solus es Deus.',
        'Car vous êtes grand et vous faites des merveilles : * vous seul êtes Dieu.'],
      ['Doce me, Dómine, viam tuam, ut ámbulem in veritáte tua ; * dírige cor meum, ut tímeat nomen tuum.',
        'Enseignez-moi, Seigneur, votre voie, afin que je marche dans votre vérité ; * dirigez mon cœur, afin qu’il craigne votre nom.'],
      ['Celebrábo te, Dómine, Deus meus, toto corde meo, * et prædicábo nomen tuum in ætérnum,',
        'Je vous célébrerai, Seigneur mon Dieu, de tout mon cœur, * et je publierai votre nom à jamais,'],
      ['Quia misericórdia tua magna fuit erga me, * et eripuísti ánimam meam de profúndis inférni.',
        'car votre miséricorde a été grande envers moi, * et vous avez arraché mon âme au fond de l’abîme.'],
      ['Deus, supérbi insurrexérunt contra me, et turba præpoténtium insidiátur vitæ meæ, * neque te ponunt ante óculos suos.',
        'Ô Dieu, les orgueilleux se sont levés contre moi, une troupe de puissants en veut à ma vie, * et ils ne vous ont pas devant les yeux.'],
      ['Sed tu, Dómine, Deus miséricors es et benígnus, * tardus ad iram, summe clemens et fidélis.',
        'Mais vous, Seigneur, vous êtes un Dieu miséricordieux et bienveillant, * lent à la colère, souverainement clément et fidèle.'],
      ['Réspice in me et miserére mei ; * da robur tuum servo tuo, et salvum fac fílium ancíllæ tuæ.',
        'Regardez-moi et ayez pitié de moi ; * donnez votre force à votre serviteur, et sauvez le fils de votre servante.'],
      ['Signum da mihi favóris tui, ut vídeant, qui odérunt me, et confundántur, * quod tu, Dómine, adiúveris me et consolátus sis me.',
        'Donnez-moi un signe de votre faveur : que ceux qui me haïssent le voient et soient confondus, * parce que vous, Seigneur, vous m’aurez aidé et consolé.']
    ]),
    psaume(115, [
      ['Confísus sum, étiam cum dixi : * « Ego afflíctus sum valde » ;',
        'J’ai eu confiance, même quand j’ai dit : * « Je suis très affligé » ;'],
      ['Ego dixi in pavóre meo : * « Omnis homo fallax ! »',
        'j’ai dit dans mon effroi : * « Tout homme est trompeur ! »'],
      ['Quid retríbuam Dómino * pro ómnibus quæ tríbuit mihi ?',
        'Que rendrai-je au Seigneur * pour tous les biens qu’il m’a donnés ?'],
      ['Cálicem salútis accípiam, * et nomen Dómini invocábo.',
        'Je prendrai la coupe du salut, * et j’invoquerai le nom du Seigneur.'],
      ['Vota mea Dómino reddam * coram omni pópulo eius.',
        'J’accomplirai mes vœux envers le Seigneur * devant tout son peuple.'],
      ['Pretiósa est in óculis Dómini * mors sanctórum eius.',
        'Elle est précieuse aux yeux du Seigneur, * la mort de ses saints.'],
      ['O Dómine, ego servus tuus sum, ego servus tuus, fílius ancíllæ tuæ : * solvísti víncula mea.',
        'Ô Seigneur, je suis votre serviteur, votre serviteur, le fils de votre servante : * vous avez brisé mes liens.'],
      ['Tibi sacrificábo sacrifícium laudis, * et nomen Dómini invocábo.',
        'Je vous offrirai un sacrifice de louange, * et j’invoquerai le nom du Seigneur.'],
      ['Vota mea Dómino reddam * coram omni pópulo eius,',
        'J’accomplirai mes vœux envers le Seigneur * devant tout son peuple,'],
      ['In átriis domus Dómini, * in médio tui, Ierúsalem.',
        'dans les parvis de la maison du Seigneur, * au milieu de toi, Jérusalem.']
    ]),
    psaume(129, [
      ['De profúndis clamo ad te, Dómine, * Dómine, audi vocem meam !',
        'Du fond de l’abîme je crie vers vous, Seigneur : * Seigneur, écoutez ma voix !'],
      ['Fiant aures tuæ inténtæ * ad vocem obsecratiónis meæ.',
        'Que vos oreilles soient attentives * à la voix de ma supplication.'],
      ['Si delictórum memóriam serváveris, Dómine, * Dómine, quis sustinébit ?',
        'Si vous gardez le souvenir des fautes, Seigneur, * Seigneur, qui subsistera ?'],
      ['Sed penes te est peccatórum vénia, * ut cum reveréntia serviátur tibi.',
        'Mais auprès de vous est le pardon des péchés, * afin qu’on vous serve avec respect.'],
      ['Spero in Dóminum, * sperat ánima mea in verbum eius ;',
        'J’espère dans le Seigneur, * mon âme espère en sa parole ;'],
      ['Exspéctat ánima mea Dóminum, * magis quam custódes auróram.',
        'mon âme attend le Seigneur, * plus que les veilleurs n’attendent l’aurore.'],
      ['Magis quam custódes auróram, * exspéctet Israël Dóminum,',
        'Plus que les veilleurs l’aurore, * qu’Israël attende le Seigneur,'],
      ['Quia penes Dóminum misericórdia * et copiósa penes eum redémptio :',
        'car auprès du Seigneur est la miséricorde, * et auprès de lui une rédemption abondante :'],
      ['Et ipse rédimet Israël * ex ómnibus iniquitátibus eius.',
        'c’est lui qui rachètera Israël * de toutes ses iniquités.']
    ]),
    [
      rubrique('On répète l’antienne.'),
      ANTIENNE,
      rubrique('Puis le prêtre dit :'),
      texte('Kýrie, eléison. Christe, eléison. Kýrie, eléison.',
        'Seigneur, ayez pitié de nous. Christ, ayez pitié de nous. Seigneur, ayez pitié de nous.'),
      { type: 'renvoi', cible: 'pater-noster', la: 'Pater noster.', fr: 'Notre Père.' },
      verset('Et ne nos indúcas in tentatiónem.', 'Et ne nous laissez pas succomber à la tentation.'),
      repons('Sed líbera nos a malo.', 'Mais délivrez-nous du mal.'),
      verset('Ego dixi : Dómine, miserére mei.', 'J’ai dit : Seigneur, ayez pitié de moi.'),
      repons('Sana ánimam meam, quia peccávi tibi.', 'Guérissez mon âme, car j’ai péché contre vous.'),
      verset('Convértere, Dómine, aliquántulum.', 'Revenez un peu vers nous, Seigneur.'),
      repons('Et deprecáre super servos tuos.', 'Et laissez-vous fléchir en faveur de vos serviteurs.'),
      verset('Fiat misericórdia tua, Dómine, super nos.', 'Que votre miséricorde, Seigneur, soit sur nous.'),
      repons('Quemádmodum sperávimus in te.', 'Selon l’espérance que nous avons mise en vous.'),
      verset('Sacerdótes tui induántur iustítiam.', 'Que vos prêtres soient revêtus de justice.'),
      repons('Et Sancti tui exsúltent.', 'Et que vos saints tressaillent de joie.'),
      verset('Ab occúltis meis munda me, Dómine.', 'Purifiez-moi, Seigneur, de mes fautes cachées.'),
      repons('Et ab aliénis parce servo tuo.', 'Et préservez votre serviteur des fautes d’autrui.'),
      verset('Dómine, exáudi oratiónem meam.', 'Seigneur, exaucez ma prière.'),
      repons('Et clamor meus ad te véniat.', 'Et que mon cri parvienne jusqu’à vous.'),
      rubrique('Les sept oraisons se disent à la suite, sous une seule conclusion.'),
      texte('Orémus.\nAures tuæ pietátis, mitíssime Deus, inclína précibus nostris, et grátia Sancti Spíritus illúmina cor nostrum : ut tuis mystériis digne ministráre, teque ætérna caritáte dilígere mereámur.',
        'Prions.\nÔ Dieu très doux, inclinez vers nos prières l’oreille de votre bonté, et éclairez notre cœur par la grâce du Saint-Esprit, afin que nous méritions de servir dignement vos mystères et de vous aimer d’une charité éternelle.'),
      texte('Deus, cui omne cor patet et omnis volúntas lóquitur, et quem nullum latet secrétum : purífica per infusiónem Sancti Spíritus cogitatiónes cordis nostri ; ut te perfécte dilígere, et digne laudáre mereámur.',
        'Ô Dieu, à qui tout cœur est ouvert, à qui toute volonté parle et à qui nul secret n’est caché, purifiez les pensées de notre cœur par l’infusion du Saint-Esprit, afin que nous méritions de vous aimer parfaitement et de vous louer dignement.'),
      texte('Ure igne Sancti Spíritus renes nostros et cor nostrum, Dómine : ut tibi casto córpore serviámus, et mundo corde placeámus.',
        'Embrasez, Seigneur, du feu du Saint-Esprit nos reins et notre cœur, afin que nous vous servions avec un corps chaste et que nous vous plaisions par un cœur pur.'),
      texte('Mentes nostras, quǽsumus, Dómine, Paráclitus, qui a te procédit, illúminet : et indúcat in omnem, sicut tuus promísit Fílius, veritátem.',
        'Que le Paraclet, qui procède de vous, éclaire nos âmes, Seigneur, nous vous en prions, et qu’il nous conduise en toute vérité, comme votre Fils l’a promis.'),
      texte('Adsit nobis, quǽsumus, Dómine, virtus Spíritus Sancti : quæ et corda nostra cleménter expúrget, et ab ómnibus tueátur advérsis.',
        'Que la puissance du Saint-Esprit soit avec nous, Seigneur, nous vous en prions : qu’elle purifie nos cœurs avec bonté et nous protège de toute adversité.'),
      texte('Deus, qui corda fidélium Sancti Spíritus illustratióne docuísti : da nobis in eódem Spíritu recta sápere ; et de eius semper consolatióne gaudére.',
        'Ô Dieu, qui avez instruit les cœurs de vos fidèles par la lumière du Saint-Esprit, donnez-nous, par ce même Esprit, la connaissance et l’amour de la justice, et faites qu’il nous remplisse toujours de ses divines consolations.'),
      texte('Consciéntias nostras, quǽsumus, Dómine, visitándo purífica : ut véniens Dóminus noster Iesus Christus, Fílius tuus, parátam sibi in nobis invéniat mansiónem : Qui tecum vivit et regnat in unitáte Spíritus Sancti Deus, per ómnia sǽcula sæculórum.',
        'Purifiez nos consciences, Seigneur, nous vous en prions, en les visitant, afin que notre Seigneur Jésus-Christ, votre Fils, trouve à sa venue une demeure préparée pour lui en nous. Lui qui vit et règne avec vous en l’unité du Saint-Esprit, Dieu, dans tous les siècles des siècles.'),
      AMEN
    ]
  );

  /* ---- Action de grâces après la messe ---- */
  var MISSEL_ACTION = 'Missel romain de 1962, action de grâces après la messe (relevé sur l’image de la page, accents compris)';

  var ANTIENNE_ENFANTS = texte('Trium puerórum cantémus hymnum, quem cantábant Sancti in camíno ignis, benedicéntes Dóminum.',
    'Chantons l’hymne des trois enfants, que chantaient les saints dans la fournaise ardente, en bénissant le Seigneur.');

  /* Un renvoi vers une prière de la page. */
  function renvoi(cible, la, fr) { return { type: 'renvoi', cible: cible, la: la, fr: fr }; }

  var ACTION_DE_GRACES = [].concat(
    [
      rubrique('Le Missel propose au prêtre ces prières après la messe, à son gré.'),
      rubrique('Antienne. Au temps pascal, on ajoute *allelúia*.'),
      ANTIENNE_ENFANTS,
      rubrique('Cantique des trois enfants (Daniel 3, 57-88 et 56).'),
      texte('Benedícite, ómnia ópera Dómini, Dómino ; * laudáte et superexaltáte eum in sǽcula.',
        'Toutes les œuvres du Seigneur, bénissez le Seigneur ; * louez-le et exaltez-le à jamais.'),
      texte('Benedícite, Ángeli Dómini, Dómino ; * benedícite, cæli, Dómino.',
        'Anges du Seigneur, bénissez le Seigneur ; * cieux, bénissez le Seigneur.'),
      texte('Benedícite, aquæ omnes quæ super cælos sunt, Dómino ; * benedícite, omnes exércitus Dómini, Dómino.',
        'Toutes les eaux qui sont au-dessus des cieux, bénissez le Seigneur ; * toutes les armées du Seigneur, bénissez le Seigneur.'),
      texte('Benedícite, sol et luna, Dómino ; * benedícite, stellæ cæli, Dómino.',
        'Soleil et lune, bénissez le Seigneur ; * étoiles du ciel, bénissez le Seigneur.'),
      texte('Benedícite, omnis imber et ros, Dómino ; * benedícite, omnes venti, Dómino.',
        'Pluie et rosée, bénissez le Seigneur ; * vents, bénissez tous le Seigneur.'),
      texte('Benedícite, ignis et æstus, Dómino ; * benedícite, frigus et algor, Dómino.',
        'Feu et chaleur, bénissez le Seigneur ; * froid et frimas, bénissez le Seigneur.'),
      texte('Benedícite, rores et plúviæ, Dómino ; * benedícite, glácies et gelu, Dómino.',
        'Rosées et ondées, bénissez le Seigneur ; * glace et gel, bénissez le Seigneur.'),
      texte('Benedícite, pruínæ et nives, Dómino ; * benedícite, noctes et dies, Dómino.',
        'Givres et neiges, bénissez le Seigneur ; * nuits et jours, bénissez le Seigneur.'),
      texte('Benedícite, lux et ténebræ, Dómino ; * benedícite, fúlgura et nubes, Dómino.',
        'Lumière et ténèbres, bénissez le Seigneur ; * éclairs et nuées, bénissez le Seigneur.'),
      texte('Benedícat terra Dómino, * laudet et superexáltet eum in sǽcula.',
        'Que la terre bénisse le Seigneur, * qu’elle le loue et l’exalte à jamais.'),
      texte('Benedícite, montes et colles, Dómino ; * benedícite, univérsa germinántia in terra, Dómino.',
        'Montagnes et collines, bénissez le Seigneur ; * tout ce qui germe sur la terre, bénissez le Seigneur.'),
      texte('Benedícite, fontes, Dómino ; * benedícite, mária et flúmina, Dómino.',
        'Sources, bénissez le Seigneur ; * mers et fleuves, bénissez le Seigneur.'),
      texte('Benedícite, cete, et ómnia quæ movéntur in aquis, Dómino ; * benedícite, omnes vólucres cæli, Dómino.',
        'Monstres marins et tout ce qui se meut dans les eaux, bénissez le Seigneur ; * oiseaux du ciel, bénissez tous le Seigneur.'),
      texte('Benedícite, omnes béstiæ et pécora, Dómino ; * laudáte et superexaltáte eum in sǽcula.',
        'Bêtes sauvages et troupeaux, bénissez tous le Seigneur ; * louez-le et exaltez-le à jamais.'),
      texte('Benedícite, fílii hóminum, Dómino ; * benedícite, Israël, Dómino.',
        'Enfants des hommes, bénissez le Seigneur ; * Israël, bénissez le Seigneur.'),
      texte('Benedícite, sacerdótes Dómini, Dómino ; * benedícite, servi Dómini, Dómino.',
        'Prêtres du Seigneur, bénissez le Seigneur ; * serviteurs du Seigneur, bénissez le Seigneur.'),
      texte('Benedícite, spíritus et ánimæ iustórum, Dómino ; * benedícite, sancti et húmiles corde, Dómino.',
        'Esprits et âmes des justes, bénissez le Seigneur ; * saints et humbles de cœur, bénissez le Seigneur.'),
      texte('Benedícite, Ananía, Azaría, Mísaël, Dómino ; * laudáte et superexaltáte eum in sǽcula.',
        'Ananias, Azarias, Misaël, bénissez le Seigneur ; * louez-le et exaltez-le à jamais.'),
      texte('Benedicámus Patrem et Fílium cum Sancto Spíritu : * laudémus et superexaltémus eum in sǽcula.',
        'Bénissons le Père et le Fils avec le Saint-Esprit : * louons-le et exaltons-le à jamais.'),
      texte('Benedíctus es, Dómine, in firmaménto cæli ; * et laudábilis, et superexaltátus in sǽcula.',
        'Vous êtes béni, Seigneur, au firmament du ciel ; * digne de louange et exalté à jamais.'),
      rubrique('On ne dit ni *Glória Patri* ni *Amen*.')
    ],
    psaume(150, [
      ['Laudáte Dóminum in sanctuário eius, * laudáte eum in augústo firmaménto eius.',
        'Louez le Seigneur dans son sanctuaire, * louez-le dans son majestueux firmament.'],
      ['Laudáte eum propter grándia ópera eius, * laudáte eum propter summam maiestátem eius.',
        'Louez-le pour ses œuvres grandioses, * louez-le pour sa souveraine majesté.'],
      ['Laudáte eum clangóre tubæ, * laudáte eum psaltério et cíthara.',
        'Louez-le au son de la trompette, * louez-le sur le psaltérion et la cithare.'],
      ['Laudáte eum týmpano et choro, * laudáte eum chordis et órgano.',
        'Louez-le avec le tambourin et les danses, * louez-le sur les cordes et l’orgue.'],
      ['Laudáte eum cýmbalis sonóris, laudáte eum cýmbalis crepitántibus : * omne quod spirat, laudet Dóminum !',
        'Louez-le avec les cymbales sonores, louez-le avec les cymbales retentissantes : * que tout ce qui respire loue le Seigneur !']
    ]),
    [
      rubrique('On répète l’antienne.'),
      ANTIENNE_ENFANTS,
      rubrique('Puis le prêtre dit :'),
      texte('Kýrie, eléison. Christe, eléison. Kýrie, eléison.',
        'Seigneur, ayez pitié de nous. Christ, ayez pitié de nous. Seigneur, ayez pitié de nous.'),
      renvoi('pater-noster', 'Pater noster.', 'Notre Père.'),
      verset('Et ne nos indúcas in tentatiónem.', 'Et ne nous laissez pas succomber à la tentation.'),
      repons('Sed líbera nos a malo.', 'Mais délivrez-nous du mal.'),
      verset('Confiteántur tibi, Dómine, ómnia ópera tua.', 'Que toutes vos œuvres vous louent, Seigneur.'),
      repons('Et Sancti tui benedícant tibi.', 'Et que vos saints vous bénissent.'),
      verset('Exsultábunt Sancti in glória.', 'Les saints tressailliront dans la gloire.'),
      repons('Lætabúntur in cubílibus suis.', 'Ils se réjouiront sur leurs couches.'),
      verset('Non nobis, Dómine, non nobis.', 'Non pas à nous, Seigneur, non pas à nous.'),
      repons('Sed nómini tuo da glóriam.', 'Mais à votre nom donnez la gloire.'),
      verset('Dómine, exáudi oratiónem meam.', 'Seigneur, exaucez ma prière.'),
      repons('Et clamor meus ad te véniat.', 'Et que mon cri parvienne jusqu’à vous.'),
      rubrique('Les trois oraisons se disent à la suite, sous une seule conclusion.'),
      texte('Orémus.\nDeus, qui tribus púeris mitigásti flammas ígnium : concéde propítius ; ut nos fámulos tuos non exúrat flamma vitiórum.',
        'Prions.\nÔ Dieu, qui avez adouci pour les trois enfants les flammes du feu, accordez-nous, dans votre bonté, que la flamme des vices ne nous consume pas, nous vos serviteurs.'),
      texte('Actiónes nostras, quǽsumus, Dómine, aspirándo prǽveni et adiuvándo proséquere : ut cuncta nostra orátio et operátio a te semper incípiat, et per te cœpta finiátur.',
        'Prévenez nos actions par votre inspiration, Seigneur, nous vous en prions, et soutenez-les par votre secours ; afin que toutes nos prières et toutes nos œuvres commencent toujours par vous, et que, commencées par vous, elles s’achèvent par vous.'),
      texte('Da nobis, quǽsumus, Dómine, vitiórum nostrórum flammas exstínguere : qui beáto Lauréntio tribuísti tormentórum suórum incéndia superáre. Per Christum Dóminum nostrum.',
        'Accordez-nous, Seigneur, nous vous en prions, d’éteindre les flammes de nos vices, vous qui avez donné au bienheureux Laurent de surmonter les feux de ses tourments. Par Jésus-Christ notre Seigneur.'),
      AMEN,
      rubrique('Le Missel donne ensuite les prières suivantes, dans cet ordre :'),
      renvoi('action-de-graces-saint-thomas', 'Grátias tibi ago', 'Action de grâces de saint Thomas d’Aquin'),
      renvoi('transfige', 'Transfíge, dulcíssime Dómine Iesu', 'Transpercez, très doux Seigneur Jésus'),
      renvoi('adoro-te', 'Adóro te devóte', 'Rythme de saint Thomas d’Aquin'),
      renvoi('anima-christi', 'Ánima Christi', 'Âme de Jésus-Christ'),
      renvoi('suscipe-domine', 'Súscipe, Dómine', 'Offrande de soi-même'),
      renvoi('en-ego', 'En ego, o bone et dulcíssime Iesu', 'Prière devant le crucifix'),
      renvoi('oratio-universalis', 'Orátio universális', 'Prière universelle'),
      renvoi('obsecro-te', 'Óbsecro te, dulcíssime Dómine Iesu Christe', 'Je vous en conjure, très doux Seigneur Jésus-Christ'),
      renvoi('o-maria-virgo-et-mater', 'O María, Virgo et Mater sanctíssima', 'Prière à la sainte Vierge'),
      renvoi('virginum-custos', 'Vírginum custos et pater', 'Prière à saint Joseph'),
      renvoi('sancte-n-apres-la-messe', 'Sancte N., in cuius honórem', 'Prière au saint en l’honneur duquel la messe a été célébrée')
    ]
  );

  return {
    id: 'pretre',
    fr: 'Prières du prêtre et du servant',
    prieres: [
      {
        /* Prières du servant (demande de l'utilisateur, 22/12 ; brouillon C
           approuvé, sources/prieres/brouillon-C-servant.md) : aucun livre ne
           donne de prière propre au servant ; versets de l'Ordinaire du
           Missel, oraisons rédigées pour le site, avec le pluriel entre
           parenthèses, (vel …) et (ou …), quand plusieurs servants les disent
           (demande de l'utilisateur, 22/12). Deux parties repliables. */
        id: 'priere-du-servant',
        la: 'Preces ministrántis',
        fr: 'Avant et après le service de la messe',
        origine: {
          la: 'versets : Ordinaire du Missel romain de 1962 ; oraisons rédigées pour le site',
          fr: 'rédigé pour le site'
        },
        elements: [
          { type: 'rubrique', niveau: 'usage_courant', fr: 'Dévotion privée du servant de messe. Ces prières ne sont pas dans les livres liturgiques. Oraisons, latin et français, rédigées pour le site.' },
          { type: 'intertitre', fr: 'Avant la messe' },
          verset('Introíbo ad altáre Dei.', 'Je m’approcherai de l’autel de Dieu.'),
          repons('Ad Deum qui lætíficat iuventútem meam.', 'De Dieu qui réjouit ma jeunesse.'),
          verset('Adiutórium nostrum in nómine Dómini.', 'Notre secours est dans le nom du Seigneur.'),
          repons('Qui fecit cælum et terram.', 'Qui a fait le ciel et la terre.'),
          texte('Orémus.\nOmnípotens sempitérne Deus, qui me (vel nos) ad ministérium altáris tui vocáre dignátus es : da mihi (vel nobis), quæso (vel quǽsumus), cor mundum et mentem atténtam, ut sanctíssimo Fílii tui sacrifício digne ac devóte ministráre, et te in ómnibus glorificáre váleam (vel valeámus). Per eúndem Christum Dóminum nostrum. Amen.',
            'Prions.\nDieu tout-puissant et éternel, qui avez daigné m’appeler (ou nous appeler) au service de votre autel, donnez-moi (ou donnez-nous), je vous en prie (ou nous vous en prions), un cœur pur et un esprit attentif, afin que je puisse (ou nous puissions) servir dignement et pieusement le très saint sacrifice de votre Fils, et vous glorifier en toutes choses. Par le même Jésus-Christ notre Seigneur. Ainsi soit-il.'),
          texte('Sancte Ioánnes Berchmans, ora pro me.', 'Saint Jean Berchmans, priez pour moi.'),
          { type: 'intertitre', fr: 'Après la messe' },
          texte('Grátias tibi ago (vel ágimus), Dómine Deus omnípotens, quod me, indígnum servum tuum (vel nos, indígnos servos tuos), sacrifício Fílii tui ministráre voluísti : concéde, quæso (vel quǽsumus), ut quod ad altáre tuum devóte gessi (vel géssimus), in tota vita mea (vel nostra) pura mente custódiam (vel custodiámus). Per eúndem Christum Dóminum nostrum. Amen.',
            'Je vous rends grâces (ou nous vous rendons grâces), Seigneur, Dieu tout-puissant, d’avoir voulu que moi, votre indigne serviteur, je serve (ou que nous, vos indignes serviteurs, nous servions) au sacrifice de votre Fils ; accordez-moi, je vous en prie (ou accordez-nous, nous vous en prions), de garder d’un cœur pur, toute ma vie (ou toute notre vie), ce que j’ai accompli (ou ce que nous avons accompli) avec piété à votre autel. Par le même Jésus-Christ notre Seigneur. Ainsi soit-il.'),
          { type: 'renvoi', cible: 'ave-maria', la: 'Ave María.', fr: 'Je vous salue, Marie.' },
          texte('Sancte Ioánnes Berchmans, ora pro me.', 'Saint Jean Berchmans, priez pour moi.')
        ]
      },
      {
        id: 'preparation-a-la-messe',
        la: 'Præparátio ad Missam',
        fr: 'Préparation à la messe',
        origine: {
          la: MISSEL,
          fr: 'rédigé pour le site ; oraison *Deus, qui corda* : celle du Veni Creator (site)'
        },
        elements: PREPARATION
      },
      {
        id: 'priere-avant-la-messe-selon-le-jour',
        la: 'Summe Sacérdos',
        fr: 'Prière avant la messe, selon le jour',
        origine: { la: MISSEL, fr: 'rédigé pour le site' },
        elements: [
          rubrique('Le Missel assigne une partie de cette prière à chaque jour de la semaine.'),
          rubrique('Le dimanche.'),
          texte('Summe Sacérdos et vere Póntifex, qui te obtulísti Deo Patri hóstiam puram et immaculátam in ara crucis pro nobis míseris peccatóribus, qui dedísti nobis carnem tuam ad manducándum et sánguinem tuum ad bibéndum, et posuísti mystérium istud in virtúte Spíritus Sancti tui, dicens : Hæc quotiescúmque fecéritis, in mei memóriam faciétis, rogo per Sánguinem tuum pretiósum, magnum salútis nostræ prétium, rogo per hanc miram et inenarrábilem caritátem, qua nos míseros et indígnos sic amáre dignátus es, ut laváres nos a peccátis nostris in Sánguine tuo.',
            'Souverain Prêtre et vrai Pontife, qui vous êtes offert à Dieu le Père en victime pure et immaculée sur l’autel de la croix pour nous, misérables pécheurs, qui nous avez donné votre chair à manger et votre sang à boire, et qui avez établi ce mystère par la vertu de votre Esprit-Saint, en disant : Toutes les fois que vous ferez ces choses, vous les ferez en mémoire de moi ; je vous prie par votre Sang précieux, grand prix de notre salut ; je vous prie par cette charité admirable et ineffable avec laquelle vous avez daigné nous aimer, nous misérables et indignes, au point de nous laver de nos péchés dans votre Sang.'),
          texte('Doce me, indígnum servum tuum, quem inter cétera dona tua étiam ad offícium sacerdotále vocáre dignátus es, nullis meis méritis, sed sola dignatióne misericórdiæ tuæ ; doce me, quæso, per Spíritum Sanctum tuum tantum tractáre mystérium ea reveréntia et honóre, ea devotióne et timóre, quibus opórtet et decet. Fac me per grátiam tuam semper illud de tanto mystério crédere et intellégere, sentíre et fírmiter retinére, dícere et cogitáre quod tibi placet et éxpedit ánimæ meæ. Intret Spíritus tuus bonus in cor meum, qui sonet ibi sine sono et sine strépitu verbórum ; loquátur omnem veritátem tantórum mysteriórum. Profúnda quippe sunt nimis et sacro tecta velámine.',
            'Enseignez-moi, votre indigne serviteur, que parmi vos autres dons vous avez daigné appeler aussi à l’office sacerdotal, sans aucun mérite de ma part, par la seule bonté de votre miséricorde ; enseignez-moi, je vous prie, par votre Esprit-Saint, à traiter un si grand mystère avec le respect et l’honneur, la dévotion et la crainte qui conviennent et qui sont dus. Faites que, par votre grâce, je croie et comprenne toujours, je sente et retienne fermement, je dise et pense de ce si grand mystère ce qui vous plaît et ce qui est utile à mon âme. Que votre bon Esprit entre dans mon cœur, qu’il y parle sans bruit et sans fracas de paroles ; qu’il dise toute la vérité de si grands mystères. Car ils sont très profonds et couverts d’un voile sacré.'),
          texte('Propter magnam cleméntiam tuam concéde mihi Missárum solémnia puro corde et munda mente celebráre. Líbera cor meum ab immúndis et nefándis, vanis et nóxiis cogitatiónibus. Muni me beatórum Angelórum pia et fida custódia atque fortíssima tutéla, ut hostes ómnium bonórum confúsi discédant. Per virtútem tanti mystérii, et per manum sancti Ángeli tui, repélle a me et a cunctis servis tuis duríssimum spíritum supérbiæ et cenodóxiæ, invídiæ et blasphémiæ, fornicatiónis et immundítiæ, dubietátis et diffidéntiæ. Confundántur qui nos persequúntur, péreant illi qui pérdere cuncta festínant.',
            'Par votre grande clémence, accordez-moi de célébrer les solennités de la messe d’un cœur pur et d’un esprit sans tache. Délivrez mon cœur des pensées impures et criminelles, vaines et nuisibles. Fortifiez-moi par la garde pieuse et fidèle et par la très puissante protection des bienheureux anges, afin que les ennemis de tout bien s’éloignent confondus. Par la vertu d’un si grand mystère et par la main de votre saint ange, repoussez loin de moi et de tous vos serviteurs le très dur esprit d’orgueil et de vaine gloire, d’envie et de blasphème, de fornication et d’impureté, de doute et de défiance. Qu’ils soient confondus, ceux qui nous persécutent ; qu’ils périssent, ceux qui ont hâte de tout perdre.'),
          rubrique('Le lundi.'),
          texte('Rex vírginum, amátor castitátis et integritátis, Deus, cælésti rore benedictiónis tuæ exstíngue in córpore meo totum fontem ardéntis libídinis, ut máneat in me tenor totíus castitátis córporis et ánimæ. Mortífica in membris meis carnis stímulos omnésque libidinósas commotiónes, et da mihi veram et perpétuam castitátem, cum céteris bonis tuis, quæ tibi placent in veritáte ; ut sacrifícium laudis casto córpore et mundo corde quotídie váleam tibi offérre.',
            'Roi des vierges, ami de la chasteté et de l’intégrité, ô Dieu, éteignez dans mon corps, par la rosée céleste de votre bénédiction, tout foyer de passion brûlante, afin que demeure en moi la constance d’une entière chasteté du corps et de l’âme. Mortifiez dans mes membres les aiguillons de la chair et tous les mouvements de la convoitise, et donnez-moi une chasteté véritable et perpétuelle, avec vos autres dons qui vous plaisent en vérité, afin que je puisse chaque jour vous offrir le sacrifice de louange avec un corps chaste et un cœur pur.'),
          texte('Quanta enim cordis contritióne et lacrimárum fonte, quanta reveréntia et tremóre, quanta córporis castitáte et ánimæ puritáte istud divínum et cæléste sacrifícium est celebrándum, Dómine, ubi caro tua in veritáte súmitur, ubi sanguis tuus in veritáte bíbitur, ubi ima summis coniungúntur, ubi adest sanctórum præséntia Angelórum, ubi tu es sacérdos et sacrifícium mirabíliter et ineffabíliter.',
            'Car avec quelle contrition du cœur et quelle abondance de larmes, avec quel respect et quel tremblement, avec quelle chasteté du corps et quelle pureté de l’âme faut-il célébrer ce divin et céleste sacrifice, Seigneur, où votre chair est vraiment mangée, où votre sang est vraiment bu, où les choses les plus basses sont unies aux plus hautes, où les saints anges sont présents, où vous êtes, d’une manière admirable et ineffable, le prêtre et le sacrifice !'),
          rubrique('Le mardi.'),
          texte('Quis digne hoc sacrifícium celebráre potest, nisi tu, omnípotens Deus, offeréntem féceris dignum ? Scio, Dómine, et vere scio, et idípsum bonitáti tuæ confíteor quod non sum dignus accédere ad tantum mystérium propter nímia peccáta et infinítas negligéntias meas. Sed scio, et veráciter credo, ex toto corde meo credo, et ore confíteor, quia tu potes me fácere dignum, qui solus potes fácere mundum de immúndo concéptum sémine, et de peccatóribus iustos facis et sanctos.',
            'Qui peut célébrer dignement ce sacrifice, si vous, Dieu tout-puissant, ne rendez digne celui qui l’offre ? Je sais, Seigneur, je sais vraiment, et je le confesse à votre bonté, que je ne suis pas digne d’approcher d’un si grand mystère, à cause de mes péchés sans nombre et de mes négligences infinies. Mais je sais, je crois vraiment, je crois de tout mon cœur et je confesse de bouche que vous pouvez me rendre digne, vous qui seul pouvez rendre pur ce qui a été conçu d’une semence impure, et qui des pécheurs faites des justes et des saints.'),
          texte('Per hanc omnipoténtiam tuam, te rogo, concéde mihi peccatóri hoc cæléste sacrifícium celebráre cum timóre et tremóre, cum cordis puritáte et lacrimárum fonte, cum lætítia spiritáli et cælésti gáudio. Séntiat mens mea dulcédinem beatíssimæ præséntiæ tuæ, et excúbias sanctórum Angelórum tuórum in circúitu meo.',
            'Par cette toute-puissance, je vous en prie, accordez-moi, pécheur, de célébrer ce céleste sacrifice avec crainte et tremblement, avec la pureté du cœur et l’abondance des larmes, avec une joie spirituelle et une allégresse céleste. Que mon âme sente la douceur de votre très bienheureuse présence, et la garde de vos saints anges autour de moi.'),
          rubrique('Le mercredi.'),
          texte('Ego enim, Dómine, memor venerándæ passiónis tuæ, accédo ad altáre tuum, licet peccátor, ut ófferam tibi sacrifícium quod tu instituísti et offérri præcepísti in commemoratióne tua pro salúte nostra. Súscipe ergo illud, quæso, summe Deus, pro Ecclésia tua sancta, pro pópulo tuo quem acquisísti sánguine tuo. Et quóniam me peccatórem inter te et eúndem pópulum tuum, médium esse voluísti, licet in me boni óperis testimónium non agnóscas, offícium saltem dispensatiónis créditæ non recúses ; nec, per me indígnum, eórum salútis péreat prétium, pro quibus víctima factus salutáris dignátus es esse redémptio.',
            'Car c’est en mémoire de votre vénérable passion, Seigneur, que je m’approche de votre autel, tout pécheur que je suis, pour vous offrir le sacrifice que vous avez institué et commandé d’offrir en mémoire de vous pour notre salut. Recevez-le donc, je vous prie, ô Dieu très haut, pour votre sainte Église, pour le peuple que vous avez acquis par votre sang. Et puisque vous avez voulu que moi, pécheur, je sois médiateur entre vous et ce même peuple, même si vous ne trouvez en moi le témoignage d’aucune bonne œuvre, ne rejetez pas du moins l’office de la charge qui m’a été confiée ; et que, par mon indignité, ne soit pas perdu le prix du salut de ceux dont vous avez daigné être la rédemption en vous faisant victime de salut.'),
          texte('Prófero ergo, Dómine, si dignéris propítius intuéri, tribulatiónes plébium, perícula populórum, captivórum gémitus, misérias orphanórum, necessitátes peregrinórum, inópiam debílium, desperatiónes languéntium, deféctus senum, suspíria iúvenum, vota vírginum, laménta viduárum.',
            'Je vous présente donc, Seigneur, si vous daignez les regarder avec bonté, les tribulations des nations, les périls des peuples, les gémissements des captifs, les misères des orphelins, les besoins des voyageurs, le dénuement des infirmes, le désespoir des malades, les défaillances des vieillards, les soupirs des jeunes gens, les vœux des vierges, les lamentations des veuves.'),
          rubrique('Le jeudi.'),
          texte('Tu enim miseréris ómnium, Dómine, et nihil odísti eórum quæ fecísti. Memoráre quæ sit nostra substántia, quia tu Pater noster es, quia tu Deus noster es, ne irascáris satis, neque multitúdinem víscerum tuórum super nos contíneas. Non enim in iustificatiónibus nostris prostérnimus preces ante fáciem tuam, sed in miseratiónibus tuis multis.',
            'Car vous avez pitié de tous, Seigneur, et vous ne haïssez rien de ce que vous avez fait. Souvenez-vous de quoi nous sommes faits : vous êtes notre Père, vous êtes notre Dieu ; ne vous irritez pas à l’excès et ne retenez pas loin de nous l’abondance de vos miséricordes. Car ce n’est pas en nous appuyant sur nos œuvres de justice que nous répandons nos prières devant votre face, mais sur vos nombreuses miséricordes.'),
          texte('Aufer a nobis, Dómine, iniquitátes nostras et ignem Sancti Spíritus in nobis cleménter accénde. Aufer cor lapídeum de carne nostra et da nobis cor cárneum, quod te tímeat, te amet, te díligat, te delectétur, te sequátur, te perfruátur. Orámus, Dómine, cleméntiam tuam, ut seréno famíliam tuam, sacri tui nóminis offícia præstolántem, aspícere dignéris vultu ; et, ut nullíus sit írritum votum, nullíus vácua supplicátio, tu nobis preces súggere, quas ipse audíre propítius et exaudíre delectéris.',
            'Ôtez de nous, Seigneur, nos iniquités, et allumez avec bonté en nous le feu du Saint-Esprit. Ôtez de notre chair le cœur de pierre et donnez-nous un cœur de chair, qui vous craigne, vous aime, vous chérisse, fasse ses délices de vous, vous suive et jouisse de vous. Nous prions, Seigneur, votre clémence de daigner regarder d’un visage serein votre famille, qui attend de célébrer les offices de votre saint nom ; et, afin que nul ne forme un vœu inutile ni ne présente une vaine supplication, inspirez-nous vous-même les prières qu’il vous plaira d’entendre avec bonté et d’exaucer.'),
          rubrique('Le vendredi.'),
          texte('Rogámus te étiam, Pater sancte, et pro spirítibus fidélium defunctórum, ut sit illis salus, sánitas, gáudium et refrigérium hoc magnum pietátis sacraméntum. Deus meus, sit illis hódie magnum et plenum convívium de te pane vivo, qui de cælo descendísti et das vitam mundo, de tua carne sancta et benedícta, Agni vidélicet immaculáti, qui tollit peccáta mundi, quæ de sancto et glorióso beátæ Vírginis Maríæ útero est assúmpta et de Spíritu Sancto concépta ; de illo inquam pietátis fonte, qui per lánceam mílitis ex tuo sanctíssimo látere emanávit : ut exínde satiáti, refrigeráti, refécti et consoláti exsúltent in laude et glória tua.',
            'Nous vous prions aussi, Père saint, pour les âmes des fidèles défunts : que ce grand sacrement de bonté soit pour elles salut, santé, joie et rafraîchissement. Mon Dieu, qu’elles aient aujourd’hui un grand et plein festin de vous, pain vivant, qui êtes descendu du ciel et qui donnez la vie au monde ; de votre chair sainte et bénie, celle de l’Agneau immaculé qui ôte les péchés du monde, prise du sein saint et glorieux de la bienheureuse Vierge Marie et conçue du Saint-Esprit ; de cette source de bonté, dis-je, qui a jailli de votre côté très saint par la lance du soldat : afin que, rassasiées, rafraîchies, restaurées et consolées, elles exultent dans votre louange et dans votre gloire.'),
          texte('Peto cleméntiam tuam, ut descéndat super panem et cálicem plenitúdo tuæ benedictiónis, et sanctificátio tuæ divinitátis. Descéndat étiam, Dómine, illa Sancti Spíritus tui invisíbilis incomprehensibilísque maiéstas, sicut quondam in patrum hóstiis descendébat ; qui et oblatiónes nostras Corpus et Sánguinem tuum effíciat, et me indígnum sacerdótem tuum dóceat tantum tractáre mystérium cum cordis puritáte et lacrimárum fonte, cum reveréntia et tremóre, ita ut plácide et benígne suscípias sacrifícium de mánibus meis, ad salútem ómnium tam vivórum quam et defunctórum.',
            'Je demande à votre clémence que descendent sur le pain et sur le calice la plénitude de votre bénédiction et la sanctification de votre divinité. Que descende aussi, Seigneur, votre Esprit-Saint dans son invisible et incompréhensible majesté, comme il descendait autrefois sur les victimes de nos pères ; qu’il fasse de nos oblations votre Corps et votre Sang, et qu’il m’apprenne, à moi, votre indigne prêtre, à traiter un si grand mystère avec la pureté du cœur et l’abondance des larmes, avec respect et tremblement, en sorte que vous receviez avec douceur et bienveillance le sacrifice de mes mains, pour le salut de tous, des vivants comme des défunts.'),
          rubrique('Le samedi.'),
          texte('Rogo te, Dómine, per ipsum sacrosánctum mystérium córporis et sánguinis tui, quo quotídie in Ecclésia tua páscimur et potámur, ablúimur et sanctificámur, atque uníus summæ divinitátis partícipes effícimur. Da mihi virtútes tuas sanctas, quibus replétus bona consciéntia ad altáre tuum accédam, ita ut hæc cæléstia sacraménta efficiántur mihi salus et vita. Tu enim dixísti ore tuo sancto et benedícto : Panis quem ego dabo, caro mea est pro mundi vita. Qui mandúcat me vivit propter me. Ipse manet in me et ego in eo. Ego sum panis vivus, qui de cælo descéndi. Si quis manducáverit ex hoc pane, vivet in ætérnum.',
            'Je vous prie, Seigneur, par ce très saint mystère de votre corps et de votre sang, dont nous sommes chaque jour nourris et abreuvés, purifiés et sanctifiés dans votre Église, et par lequel nous devenons participants de l’unique et souveraine divinité : donnez-moi vos saintes vertus, afin que, rempli d’une bonne conscience, je m’approche de votre autel, et que ces sacrements célestes deviennent pour moi salut et vie. Car vous avez dit de votre bouche sainte et bénie : Le pain que je donnerai, c’est ma chair pour la vie du monde. Celui qui me mange vit par moi. Il demeure en moi et moi en lui. Je suis le pain vivant descendu du ciel. Si quelqu’un mange de ce pain, il vivra éternellement.'),
          texte('Panis dulcíssime, sana palátum cordis mei, ut séntiam suavitátem amóris tui. Sana eum ab omni languóre, ut nullam præter te séntiam dulcédinem, nullum præter te quærat amórem, nullam præter te amet pulchritúdinem. Panis candidíssime, habens omne delectaméntum et omnem sapórem, qui nos semper réficis et in te numquam déficis, cómedat te cor meum, et dulcédine sapóris tui repleántur víscera ánimæ meæ. Mandúcat te Ángelus pleno ore : mandúcet te peregrínus homo pro módulo suo, ne defícere possit in via, tali recreátus viático.',
            'Pain très doux, guérissez le palais de mon cœur, afin que je goûte la suavité de votre amour. Guérissez-le de toute langueur, afin que je ne goûte d’autre douceur que vous, qu’il ne cherche d’autre amour que vous, qu’il n’aime d’autre beauté que vous. Pain très pur, qui avez toutes délices et toute saveur, qui nous restaurez toujours et ne vous épuisez jamais, que mon cœur se nourrisse de vous, et que le fond de mon âme soit rempli de la douceur de votre saveur. L’ange se nourrit de vous à pleine bouche : que l’homme voyageur se nourrisse de vous selon sa mesure, afin que, fortifié par un tel viatique, il ne défaille pas en chemin.'),
          texte('Panis sancte, panis vive, panis pulcher, panis munde, qui descendísti de cælo et das vitam mundo, veni in cor meum et munda me ab omni inquinaménto carnis et spíritus. Intra in ánimam meam. Sana et sanctífica me intérius et extérius. Esto tutámen et contínua salus ánimæ et córporis mei. Repélle a me insidiántes mihi hostes. Recédant procul a poténtia præséntiæ tuæ, ut foris et intus munítus per te recto trámite ad regnum tuum pervéniam, ubi non in mystériis, sicut in hoc témpore ágitur, sed fácie ad fáciem te vidébimus, cum tradíderis regnum Deo et Patri, et Deus eris ómnia in ómnibus. Tunc enim me de te satiábis satietáte mirífica, ita ut neque esúriam, neque sítiam in ætérnum. Amen.',
            'Pain saint, pain vivant, pain beau, pain pur, qui êtes descendu du ciel et qui donnez la vie au monde, venez dans mon cœur et purifiez-moi de toute souillure de la chair et de l’esprit. Entrez dans mon âme. Guérissez-moi et sanctifiez-moi au-dedans et au-dehors. Soyez la protection et le salut continuel de mon âme et de mon corps. Repoussez loin de moi les ennemis qui me tendent des pièges. Qu’ils s’éloignent devant la puissance de votre présence, afin que, protégé au-dehors et au-dedans, je parvienne par vous, d’un chemin droit, à votre royaume, où nous vous verrons, non plus dans des mystères comme en ce temps, mais face à face, quand vous aurez remis le royaume à Dieu le Père et que vous serez, ô Dieu, tout en tous. Alors vous me rassasierez de vous d’un rassasiement admirable, en sorte que je n’aurai plus jamais ni faim ni soif. Ainsi soit-il.')
        ]
      },
      {
        id: 'priere-de-saint-ambroise',
        la: 'Ad mensam dulcíssimi convívii',
        fr: 'Prière de saint Ambroise',
        origine: { la: MISSEL, fr: 'rédigé pour le site' },
        elements: [
          texte('Ad mensam dulcíssimi convívii tui, pie Dómine Iesu Christe, ego peccátor de própriis meis méritis nihil præsúmens, sed de tua confídens misericórdia et bonitáte, accédere véreor et contremísco. Nam cor et corpus hábeo multis crimínibus maculátum, mentem et linguam non caute custodítam. Ergo, o pia Déitas, o treménda maiéstas, ego miser, inter angústias deprehénsus, ad te fontem misericórdiæ recúrro, ad te festíno sanándus, sub tuam protectiónem fúgio ; et, quem iúdicem sustinére néqueo, salvatórem habére suspíro. Tibi, Dómine, plagas meas osténdo, tibi verecúndiam meam détego. Scio peccáta mea multa et magna, pro quibus tímeo : spero in misericórdias tuas, quarum non est númerus.',
            'Ô bon Seigneur Jésus-Christ, moi, pécheur, qui ne présume en rien de mes propres mérites, mais qui me confie en votre miséricorde et en votre bonté, je crains et je tremble de m’approcher de la table de votre très doux festin. Car j’ai le cœur et le corps souillés de nombreux crimes, l’esprit et la langue mal gardés. C’est pourquoi, ô Divinité pleine de bonté, ô Majesté redoutable, moi, misérable, pris dans l’angoisse, je recours à vous, source de miséricorde ; je me hâte vers vous pour être guéri, je me réfugie sous votre protection ; et celui que je ne puis soutenir comme juge, je soupire de l’avoir pour Sauveur. Je vous montre mes plaies, Seigneur, je vous découvre ma honte. Je sais que mes péchés sont nombreux et grands, et je les crains : j’espère en vos miséricordes, qui sont sans nombre.'),
          texte('Réspice ergo in me óculis misericórdiæ tuæ, Dómine Iesu Christe, Rex ætérne, Deus et homo, crucifíxus propter hóminem. Exáudi me sperántem in te : miserére mei pleni misériis et peccátis, tu qui fontem miseratiónis numquam manáre cessábis. Salve, salutáris víctima, pro me et omni humáno génere in patíbulo crucis obláta. Salve, nóbilis et pretióse Sanguis, de vulnéribus crucifíxi Dómini mei Iesu Christi prófluens, et peccáta totíus mundi ábluens. Recordáre, Dómine, creatúræ tuæ, quam tuo sánguine redemísti. Pǽnitet me peccásse, cúpio emendáre quod feci.',
            'Regardez-moi donc avec les yeux de votre miséricorde, Seigneur Jésus-Christ, Roi éternel, Dieu et homme, crucifié pour l’homme. Exaucez-moi, qui espère en vous : ayez pitié de moi, rempli de misères et de péchés, vous qui ne cesserez jamais de faire couler la source de la miséricorde. Salut, Victime salutaire, offerte pour moi et pour tout le genre humain sur le gibet de la croix. Salut, noble et précieux Sang, qui coulez des plaies de mon Seigneur Jésus-Christ crucifié et qui lavez les péchés du monde entier. Souvenez-vous, Seigneur, de votre créature, que vous avez rachetée par votre sang. Je me repens d’avoir péché, je désire réparer ce que j’ai fait.'),
          texte('Aufer ergo a me, clementíssime Pater, omnes iniquitátes et peccáta mea ; ut, purificátus mente et córpore, digne degustáre mérear Sancta sanctórum. Et concéde, ut hæc sancta prælibátio córporis et sánguinis tui, quam ego indígnus súmere inténdo, sit peccatórum meórum remíssio, sit delictórum perfécta purgátio, sit túrpium cogitatiónum effugátio ac bonórum sénsuum regenerátio, operúmque tibi placéntium salúbris efficácia, ánimæ quoque et córporis contra inimicórum meórum insídias firmíssima tuítio. Amen.',
            'Ôtez donc de moi, Père très clément, toutes mes iniquités et tous mes péchés, afin que, purifié dans l’âme et dans le corps, je mérite de goûter dignement le Saint des saints. Et accordez que cet avant-goût sacré de votre corps et de votre sang, que je me propose de recevoir, tout indigne que je suis, soit la rémission de mes péchés, la parfaite purification de mes fautes, la fuite des pensées honteuses et la renaissance des bons sentiments, l’efficacité salutaire des œuvres qui vous plaisent, et la très ferme protection de l’âme et du corps contre les embûches de mes ennemis. Ainsi soit-il.'),
          rubrique('Le Missel donne ensuite la prière de saint Thomas d’Aquin :'),
          { type: 'renvoi', cible: 'avant-la-communion', la: 'Omnípotens sempitérne Deus, ecce accédo.', fr: 'Avant la communion.' }
        ]
      },
      {
        id: 'o-mater-pietatis',
        la: 'O Mater pietátis',
        fr: 'Prière à la Vierge Marie avant la messe',
        origine: { la: MISSEL, fr: 'rédigé pour le site' },
        elements: [
          texte('O Mater pietátis et misericórdiæ, beatíssima Virgo María, ego miser et indígnus peccátor ad te confúgio toto corde et afféctu ; et precor pietátem tuam, ut, sicut dulcíssimo Fílio tuo in cruce pendénti astitísti, ita et mihi, mísero peccatóri, et sacerdótibus ómnibus, hic et in tota sancta Ecclésia hódie offeréntibus, cleménter assístere dignéris, ut, tua grátia adiúti, dignam et acceptábilem hóstiam in conspéctu summæ et indivíduæ Trinitátis offérre valeámus. Amen.',
            'Ô Mère de bonté et de miséricorde, très bienheureuse Vierge Marie, moi, misérable et indigne pécheur, je me réfugie auprès de vous de tout mon cœur et de toute mon affection ; et je prie votre bonté : de même que vous vous êtes tenue près de votre très doux Fils suspendu à la croix, daignez aussi assister avec clémence moi, misérable pécheur, et tous les prêtres qui offrent aujourd’hui le sacrifice, ici et dans toute la sainte Église, afin que, aidés de votre grâce, nous puissions offrir une victime digne et agréable en présence de la souveraine et indivisible Trinité. Ainsi soit-il.')
        ]
      },
      {
        id: 'o-felicem-virum',
        la: 'O felícem virum',
        fr: 'Prière à saint Joseph avant la messe',
        origine: { la: MISSEL, fr: 'rédigé pour le site' },
        elements: [
          texte('O felícem virum, beátum Ioseph, cui datum est Deum, quem multi reges voluérunt vidére et non vidérunt, audíre et non audiérunt, non solum vidére et audíre, sed portáre, deosculári, vestíre et custodíre !',
            'Ô homme heureux, bienheureux Joseph, à qui il a été donné non seulement de voir et d’entendre Dieu, que beaucoup de rois ont voulu voir et n’ont pas vu, entendre et n’ont pas entendu, mais encore de le porter, de l’embrasser, de le vêtir et de le garder !'),
          verset('Ora pro nobis, beáte Ioseph.', 'Priez pour nous, bienheureux Joseph.'),
          repons('Ut digni efficiámur promissiónibus Christi.', 'Afin que nous devenions dignes des promesses du Christ.'),
          texte('Orémus.\nDeus, qui dedísti nobis regále sacerdótium : præsta, quǽsumus ; ut, sicut beátus Ioseph unigénitum Fílium tuum, natum ex María Vírgine, suis mánibus reverénter tractáre méruit et portáre, ita nos fácias cum cordis mundítia et óperis innocéntia tuis sanctis altáribus deservíre, ut sacrosánctum Fílii tui corpus et sánguinem hódie digne sumámus, et in futúro sǽculo prǽmium habére mereámur ætérnum. Per eúndem Christum Dóminum nostrum.',
            'Prions.\nÔ Dieu, qui nous avez donné un sacerdoce royal, faites, nous vous en prions, que, de même que le bienheureux Joseph a mérité de toucher avec respect et de porter de ses mains votre Fils unique, né de la Vierge Marie, nous servions nous aussi à vos saints autels avec un cœur pur et des œuvres innocentes, afin que nous recevions dignement aujourd’hui le très saint corps et le sang de votre Fils, et que nous méritions d’obtenir la récompense éternelle dans le siècle à venir. Par le même Jésus-Christ notre Seigneur.'),
          AMEN
        ]
      },
      {
        id: 'angeli-archangeli',
        la: 'Ángeli, Archángeli',
        fr: 'Prière à tous les anges et à tous les saints',
        origine: { la: MISSEL, fr: 'rédigé pour le site' },
        elements: [
          texte('Ángeli, Archángeli, Throni, Dominatiónes, Principátus, Potestátes, Virtútes cælórum, Chérubim atque Séraphim, omnes Sancti et Sanctæ Dei, præsértim Patróni mei, intercédere dignémini pro me, ut hoc sacrifícium Deo omnipoténti digne váleam offérre, ad laudem et glóriam nóminis sui et ad utilitátem meam totiúsque Ecclésiæ suæ sanctæ. Amen.',
            'Anges, Archanges, Trônes, Dominations, Principautés, Puissances, Vertus des cieux, Chérubins et Séraphins, vous tous, saints et saintes de Dieu, et surtout mes patrons, daignez intercéder pour moi, afin que je puisse offrir dignement ce sacrifice au Dieu tout-puissant, à la louange et à la gloire de son nom, pour mon bien et pour celui de toute sa sainte Église. Ainsi soit-il.')
        ]
      },
      {
        id: 'o-sancte-avant-la-messe',
        la: 'O sancte N., ecce ego',
        fr: 'Prière au saint dont on célèbre la messe',
        origine: { la: MISSEL, fr: 'rédigé pour le site' },
        elements: [
          rubrique('Prière au saint en l’honneur duquel la messe est célébrée ; on dit son nom à la place de N.'),
          texte('O sancte N., ecce ego miser peccátor, de tuis méritis confísus, óffero nunc sacratíssimum sacraméntum córporis et sánguinis Dómini nostri Iesu Christi pro tuo honóre et glória. Precor te humíliter et devóte, ut pro me hódie intercédere dignéris, ut tantum sacrifícium digne et acceptabíliter offérre váleam, ut eum tecum et cum ómnibus eléctis eius æternáliter laudáre, atque cum eo regnáre váleam : Qui vivit et regnat in sǽcula sæculórum. Amen.',
            'Ô saint N., voici que moi, misérable pécheur, confiant en vos mérites, j’offre maintenant le très saint sacrement du corps et du sang de notre Seigneur Jésus-Christ pour votre honneur et votre gloire. Je vous prie humblement et dévotement de daigner intercéder aujourd’hui pour moi, afin que je puisse offrir ce si grand sacrifice dignement et d’une manière agréable, et que je puisse le louer éternellement avec vous et avec tous ses élus, et régner avec lui. Lui qui vit et règne dans les siècles des siècles. Ainsi soit-il.')
        ]
      },
      {
        id: 'formule-d-intention',
        la: 'Fórmula intentiónis',
        fr: 'Formule d’intention avant la messe',
        origine: { la: MISSEL, fr: 'rédigé pour le site' },
        elements: [
          texte('Ego volo celebráre Missam, et confícere corpus et sánguinem Dómini nostri Iesu Christi, iuxta ritum sanctæ Románæ Ecclésiæ, ad laudem omnipoténtis Dei totiúsque Cúriæ triumphántis, ad utilitátem meam totiúsque Cúriæ militántis, pro ómnibus qui se commendavérunt oratiónibus meis in génere et in spécie, et pro felíci statu sanctæ Románæ Ecclésiæ. Amen.',
            'Je veux célébrer la messe et consacrer le corps et le sang de notre Seigneur Jésus-Christ, selon le rite de la sainte Église romaine, à la louange de Dieu tout-puissant et de toute l’Église triomphante, pour mon bien et pour celui de toute l’Église militante, pour tous ceux qui se sont recommandés à mes prières, en général et en particulier, et pour l’heureux état de la sainte Église romaine. Ainsi soit-il.'),
          texte('Gáudium cum pace, emendatiónem vitæ, spátium veræ pæniténtiæ, grátiam et consolatiónem Sancti Spíritus, perseverántiam in bonis opéribus, tríbuat nobis omnípotens et miséricors Dóminus. Amen.',
            'Que le Seigneur tout-puissant et miséricordieux nous accorde la joie avec la paix, l’amendement de la vie, le temps d’une vraie pénitence, la grâce et la consolation du Saint-Esprit, et la persévérance dans les bonnes œuvres. Ainsi soit-il.')
        ]
      },
      {
        id: 'veture',
        la: 'Oratiónes cum sacérdos índuitur',
        fr: 'Prières de la vêture',
        origine: { la: MISSEL_VETURE, fr: 'rédigé pour le site' },
        elements: [
          rubrique('Après avoir lu dans le missel la messe qu’il va dire et en avoir disposé les signets, le prêtre se lave les mains en disant :'),
          texte('Da, Dómine, virtútem mánibus meis ad abstergéndam omnem máculam ; ut sine pollutióne mentis et córporis váleam tibi servíre.',
            'Donnez, Seigneur, à mes mains la vertu d’effacer toute tache, afin que je puisse vous servir sans souillure de l’âme et du corps.'),
          rubrique('Il prépare ensuite le calice, puis il va aux ornements et s’en revêt, en disant à chacun sa prière.'),
          rubrique('Il prend l’amict par les extrémités et les cordons, en baise la croix au milieu et le pose sur la tête, en disant :'),
          texte('Impóne, Dómine, cápiti meo gáleam salútis, ad expugnándos diabólicos incúrsus.',
            'Posez, Seigneur, sur ma tête le casque du salut, pour repousser les assauts du démon.'),
          rubrique('Il l’abaisse aussitôt sur le cou et en couvre le col des vêtements ; il passe les cordons sous les bras, les ramène par le dos devant la poitrine et les noue.'),
          rubrique('Il revêt l’aube, en y passant d’abord la tête, puis la manche droite au bras droit et la manche gauche au bras gauche, en disant :'),
          texte('Deálba me, Dómine, et munda cor meum ; ut, in sánguine Agni dealbátus, gáudiis pérfruar sempitérnis.',
            'Blanchissez-moi, Seigneur, et purifiez mon cœur, afin que, blanchi dans le sang de l’Agneau, je jouisse des joies éternelles.'),
          rubrique('Il ajuste l’aube au corps et la relève devant et sur les côtés.'),
          rubrique('Il se ceint du cordon, que le servant lui présente par derrière, en disant :'),
          texte('Præcínge me, Dómine, cíngulo puritátis, et exstíngue in lumbis meis humórem libídinis ; ut máneat in me virtus continéntiæ et castitátis.',
            'Ceignez-moi, Seigneur, du cordon de la pureté, et éteignez dans mes reins l’ardeur de la convoitise, afin que demeure en moi la vertu de continence et de chasteté.'),
          rubrique('Le servant relève l’aube tout autour au-dessus du cordon, afin qu’elle tombe convenablement et couvre les vêtements ; il en ajuste le bord, qui doit descendre également jusqu’à un doigt environ du sol.'),
          rubrique('Le prêtre prend le manipule, en baise la croix au milieu et le met au bras gauche, en disant :'),
          texte('Mérear, Dómine, portáre manípulum fletus et dolóris ; ut cum exsultatióne recípiam mercédem labóris.',
            'Que je mérite, Seigneur, de porter le manipule des pleurs et de la douleur, afin de recevoir avec allégresse la récompense de mon travail.'),
          rubrique('Il prend l’étole des deux mains, la baise de même et en pose le milieu sur le cou, en disant :'),
          texte('Redde mihi, Dómine, stolam immortalitátis, quam pérdidi in prævaricatióne primi paréntis : et, quamvis indígnus accédo ad tuum sacrum mystérium, mérear tamen gáudium sempitérnum.',
            'Rendez-moi, Seigneur, l’étole de l’immortalité, que j’ai perdue par la prévarication du premier père ; et, bien que je m’approche indigne de votre saint mystère, que je mérite cependant la joie éternelle.'),
          rubrique('Il croise l’étole sur la poitrine : la partie qui pend de l’épaule gauche passe à droite, celle qui pend de l’épaule droite passe à gauche ; de chaque côté, il en attache l’extrémité à celles du cordon.'),
          rubrique('Enfin il prend la chasuble, en disant :'),
          texte('Dómine, qui dixísti : Iugum meum suáve est et onus meum leve : fac, ut istud portáre sic váleam, quod cónsequar tuam grátiam. Amen.',
            'Seigneur, qui avez dit : Mon joug est doux et mon fardeau léger, faites que je puisse le porter de manière à obtenir votre grâce. Ainsi soit-il.'),
          rubrique('Puis il se couvre la tête, comme il convient.')
        ]
      },
      {
        id: 'action-de-graces-apres-la-messe',
        la: 'Gratiárum áctio post Missam',
        fr: 'Action de grâces après la messe',
        origine: {
          la: MISSEL_ACTION,
          fr: 'rédigé pour le site ; oraisons *Deus, qui tribus púeris* et *Actiónes nostras* : celles du Missel (samedi des Quatre-Temps de l’Avent) et des Litanies des Saints (site)'
        },
        elements: ACTION_DE_GRACES
      },
      {
        id: 'transfige',
        la: 'Transfíge, dulcíssime Dómine Iesu',
        fr: 'Transpercez, très doux Seigneur Jésus',
        origine: { la: MISSEL_ACTION, fr: 'rédigé pour le site' },
        elements: [
          texte('Transfíge, dulcíssime Dómine Iesu, medúllas et víscera ánimæ meæ suavíssimo ac salubérrimo amóris tui vúlnere, vera serenáque et apostólica sanctíssima caritáte, ut lángueat et liquefíat ánima mea solo semper amóre et desidério tui ; te concupíscat et defíciat in átria tua, cúpiat dissólvi et esse tecum.',
            'Transpercez, très doux Seigneur Jésus, la moelle et les entrailles de mon âme de la très suave et très salutaire blessure de votre amour, d’une charité vraie, sereine, apostolique et très sainte, afin que mon âme languisse et se fonde toujours du seul amour et du seul désir de vous ; qu’elle vous désire et défaille vers vos parvis, qu’elle souhaite d’être délivrée et d’être avec vous.'),
          texte('Da, ut ánima mea te esúriat, panem Angelórum, refectiónem animárum sanctárum ; panem nostrum quotidiánum, supersubstantiálem, habéntem omnem dulcédinem et sapórem, et omne delectaméntum suavitátis. Te, in quem desíderant Ángeli prospícere, semper esúriat et cómedat cor meum, et dulcédine sapóris tui repleántur víscera ánimæ meæ ; te semper sítiat fontem vitæ, fontem sapiéntiæ et sciéntiæ, fontem ætérni lúminis, torréntem voluptátis, ubertátem domus Dei.',
            'Donnez à mon âme d’avoir faim de vous, pain des anges, nourriture des âmes saintes, notre pain quotidien, supersubstantiel, qui avez toute douceur et toute saveur, et tout le charme de la suavité. Que mon cœur ait toujours faim de vous, que les anges désirent contempler, qu’il se nourrisse de vous, et que les entrailles de mon âme soient remplies de la douceur de votre saveur ; qu’il ait toujours soif de vous, source de vie, source de sagesse et de science, source de l’éternelle lumière, torrent de délices, abondance de la maison de Dieu.'),
          texte('Te semper ámbiat, te quærat, te invéniat, ad te tendat, ad te pervéniat, te meditétur, te loquátur, et ómnia operétur in laudem et glóriam nóminis tui, cum humilitáte et discretióne, cum dilectióne et delectatióne, cum facilitáte et afféctu, cum perseverántia usque in finem ; ut tu sis solus semper spes mea, tota fidúcia mea, divítiæ meæ, delectátio mea, iucúnditas mea, gáudium meum, quies et tranquíllitas mea, pax mea, suávitas mea, odor meus, dulcédo mea, cibus meus, reféctio mea, refúgium meum, auxílium meum, sapiéntia mea, pórtio mea, posséssio mea, thesáurus meus, in quo fixa et firma et immobíliter semper sit radicáta mens mea et cor meum. Amen.',
            'Qu’il vous recherche toujours, qu’il vous cherche, qu’il vous trouve, qu’il tende vers vous, qu’il parvienne jusqu’à vous, qu’il vous médite, qu’il parle de vous, et qu’il fasse tout pour la louange et la gloire de votre nom, avec humilité et discernement, avec amour et délectation, avec facilité et affection, avec persévérance jusqu’à la fin ; afin que vous seul soyez toujours mon espérance, toute ma confiance, mes richesses, mes délices, mon agrément, ma joie, mon repos et ma tranquillité, ma paix, ma suavité, mon parfum, ma douceur, ma nourriture, ma réfection, mon refuge, mon secours, ma sagesse, mon partage, mon bien, mon trésor, en qui mon esprit et mon cœur soient toujours fixés, affermis et enracinés de manière inébranlable. Ainsi soit-il.')
        ]
      },
      {
        id: 'suscipe-domine',
        la: 'Súscipe, Dómine, univérsam meam libertátem',
        fr: 'Offrande de soi-même',
        origine: { la: MISSEL_ACTION, fr: 'version traditionnelle, Beringer, Les Indulgences (1905)' },
        elements: [
          texte('Súscipe, Dómine, univérsam meam libertátem. Áccipe memóriam, intelléctum atque voluntátem omnem. Quidquid hábeo vel possídeo, mihi largítus es : id tibi totum restítuo, ac tuæ prorsus voluntáti trado gubernándum. Amórem tui solum cum grátia tua mihi dones, et dives sum satis, nec áliud quidquam ultra posco.',
            'Prenez, Seigneur, et recevez toute ma liberté, ma mémoire, mon entendement et toute ma volonté. Tout ce que j’ai et tout ce que je possède, vous me l’avez donné ; je vous le rends : tout est à vous, disposez-en selon votre bon plaisir. Donnez-moi seulement votre amour avec votre grâce, et je suis assez riche et ne vous demande rien de plus.')
        ]
      },
      {
        id: 'oratio-universalis',
        la: 'Orátio universális',
        fr: 'Prière universelle',
        origine: { la: MISSEL_ACTION, fr: 'rédigé pour le site' },
        elements: [
          rubrique('Prière répandue sous le nom du pape Clément XI.'),
          texte('Credo, Dómine, sed credam fírmius ; spero, Dómine, sed sperem secúrius ; amo, Dómine, sed amem ardéntius ; dóleo, Dómine, sed dóleam veheméntius.',
            'Je crois, Seigneur, mais que je croie plus fermement ; j’espère, Seigneur, mais que j’espère avec plus d’assurance ; j’aime, Seigneur, mais que j’aime plus ardemment ; je me repens, Seigneur, mais que je me repente plus vivement.'),
          texte('Adóro te ut primum princípium, desídero ut finem últimum, laudo ut benefactórem perpétuum, ínvoco ut defensórem propítium.',
            'Je vous adore comme mon premier principe, je vous désire comme ma fin dernière, je vous loue comme mon bienfaiteur perpétuel, je vous invoque comme mon défenseur favorable.'),
          texte('Tua me sapiéntia dírige, iustítia cóntine, cleméntia soláre, poténtia prótege.',
            'Dirigez-moi par votre sagesse, retenez-moi par votre justice, consolez-moi par votre clémence, protégez-moi par votre puissance.'),
          texte('Óffero tibi, Deus, cogitánda, ut sint ad te ; dicénda, ut sint de te ; faciénda, ut sint secúndum te ; feránda, ut sint propter te.',
            'Je vous offre, ô Dieu, mes pensées, pour qu’elles soient tournées vers vous ; mes paroles, pour qu’elles parlent de vous ; mes actions, pour qu’elles soient selon vous ; mes peines, pour qu’elles soient souffertes pour vous.'),
          texte('Volo quod vis ; volo, quia vis ; volo, quómodo vis ; volo, quámdiu vis.',
            'Je veux ce que vous voulez ; je le veux, parce que vous le voulez ; je le veux, comme vous le voulez ; je le veux, autant que vous le voulez.'),
          texte('Oro, Dómine, intelléctum illúmines, voluntátem inflámmes, corpus emúndes, ánimam sanctífices.',
            'Je vous prie, Seigneur, d’éclairer mon intelligence, d’embraser ma volonté, de purifier mon corps, de sanctifier mon âme.'),
          texte('Défleam prætéritas iniquitátes, repéllam futúras tentatiónes, córrigam vitiósas propensiónes, éxcolam idóneas virtútes.',
            'Que je pleure mes iniquités passées, que je repousse les tentations à venir, que je corrige mes penchants mauvais, que je cultive les vertus qui me conviennent.'),
          texte('Tríbue mihi, bone Deus, amórem tui, ódium mei, zelum próximi, contémptum mundi.',
            'Donnez-moi, ô bon Dieu, votre amour, la haine de moi-même, le zèle pour le prochain, le mépris du monde.'),
          texte('Stúdeam superióribus obedíre, inferióribus subveníre, amícis consúlere, inimícis párcere.',
            'Que je m’applique à obéir à mes supérieurs, à secourir mes inférieurs, à conseiller mes amis, à pardonner à mes ennemis.'),
          texte('Vincam voluptátem austeritáte, avarítiam largitáte, iracúndiam lenitáte, tepiditátem pietáte.',
            'Que je triomphe de la volupté par l’austérité, de l’avarice par la libéralité, de la colère par la douceur, de la tiédeur par la piété.'),
          texte('Redde me prudéntem in consíliis, constántem in perículis, patiéntem in advérsis, húmilem in prósperis.',
            'Rendez-moi prudent dans les conseils, constant dans les dangers, patient dans l’adversité, humble dans la prospérité.'),
          texte('Fac, Dómine, ut sim in oratióne atténtus, in épulis sóbrius, in múnere sédulus, in propósito firmus.',
            'Faites, Seigneur, que je sois attentif dans la prière, sobre dans les repas, diligent dans ma charge, ferme dans mes résolutions.'),
          texte('Curem habére innocéntiam interiórem, modéstiam exteriórem, conversatiónem exemplárem, vitam regulárem.',
            'Que j’aie soin de garder l’innocence intérieure, la modestie extérieure, une conduite exemplaire, une vie réglée.'),
          texte('Natúræ invígilem domándæ, grátiæ fovéndæ, legi servándæ, salúti promeréndæ.',
            'Que je veille à dompter la nature, à seconder la grâce, à observer la loi, à mériter le salut.'),
          texte('Discam a te quam ténue quod terrénum, quam grande quod divínum, quam breve quod temporáneum, quam durábile quod ætérnum.',
            'Que j’apprenne de vous combien est peu de chose ce qui est de la terre, combien est grand ce qui est de Dieu, combien est bref ce qui est du temps, combien est durable ce qui est éternel.'),
          texte('Da mortem prævéniam, iudícium pertímeam, inférnum effúgiam, paradísum obtíneam. Per Christum Dóminum nostrum.',
            'Donnez-moi de me préparer à la mort, de craindre le jugement, d’éviter l’enfer, d’obtenir le paradis. Par Jésus-Christ notre Seigneur.'),
          AMEN
        ]
      },
      {
        id: 'obsecro-te',
        la: 'Óbsecro te, dulcíssime Dómine Iesu Christe',
        fr: 'Je vous en conjure, très doux Seigneur Jésus-Christ',
        origine: { la: MISSEL_ACTION, fr: 'rédigé pour le site' },
        elements: [
          texte('Óbsecro te, dulcíssime Dómine Iesu Christe, ut pássio tua sit mihi virtus, qua múniar, prótegar atque deféndar ; vúlnera tua sint mihi cibus potúsque, quibus pascar, inébrier atque delécter ; aspérsio Sánguinis tui sit mihi ablútio ómnium delictórum meórum ; mors tua sit mihi vita indefíciens, crux tua sit mihi glória sempitérna. In his sit mihi reféctio, exsultátio, sánitas et dulcédo cordis mei : Qui vivis et regnas in sǽcula sæculórum. Amen.',
            'Je vous en conjure, très doux Seigneur Jésus-Christ : que votre passion soit pour moi la force qui me fortifie, me protège et me défende ; que vos plaies soient pour moi la nourriture et le breuvage qui me nourrissent, m’enivrent et me comblent de délices ; que l’aspersion de votre sang soit pour moi l’ablution de tous mes péchés ; que votre mort soit pour moi une vie qui ne défaille pas, que votre croix soit pour moi une gloire éternelle. Qu’en elles soient ma réfection, mon allégresse, ma santé et la douceur de mon cœur. Vous qui vivez et régnez dans les siècles des siècles. Ainsi soit-il.')
        ]
      },
      {
        id: 'o-maria-virgo-et-mater',
        la: 'O María, Virgo et Mater sanctíssima',
        fr: 'Prière à la sainte Vierge',
        origine: { la: MISSEL_ACTION, fr: 'rédigé pour le site' },
        elements: [
          texte('O María, Virgo et Mater sanctíssima, ecce suscépi dilectíssimum Fílium tuum, quem immaculáto útero tuo concepísti, genuísti, lactásti, atque suavíssimis ampléxibus strinxísti.',
            'Ô Marie, Vierge et Mère très sainte, voici que j’ai reçu votre Fils bien-aimé, que vous avez conçu dans votre sein immaculé, que vous avez enfanté, allaité et serré dans vos très doux embrassements.'),
          texte('Ecce, cuius aspéctu lætabáris et ómnibus delíciis replebáris, illum ipsum tibi humíliter et amánter repræsénto et óffero, tuis brácchiis constringéndum, tuo corde amándum, sanctissimǽque Trinitáti in suprémum latríæ cultum, pro tui ipsíus honóre et glória et pro meis totiúsque mundi necessitátibus, offeréndum.',
            'Voici celui dont la vue faisait votre joie et vous comblait de toutes délices : je vous le présente et vous l’offre humblement et avec amour, pour que vous le serriez dans vos bras, que vous l’aimiez de votre cœur, et que vous l’offriez à la très sainte Trinité en suprême culte d’adoration, pour votre honneur et votre gloire, et pour mes besoins et ceux du monde entier.'),
          texte('Rogo ergo te, piíssima Mater, ímpetra mihi véniam ómnium peccatórum meórum, uberémque grátiam ipsi deínceps fidélius serviéndi, ac dénique grátiam finálem, ut eum tecum laudáre possim per ómnia sǽcula sæculórum. Amen.',
            'Je vous en prie donc, très tendre Mère, obtenez-moi le pardon de tous mes péchés, une grâce abondante pour le servir désormais plus fidèlement, et enfin la grâce finale, afin que je puisse le louer avec vous dans tous les siècles des siècles. Ainsi soit-il.')
        ]
      },
      {
        id: 'virginum-custos',
        la: 'Vírginum custos et pater',
        fr: 'Prière à saint Joseph',
        origine: { la: MISSEL_ACTION, fr: 'rédigé pour le site' },
        elements: [
          texte('Vírginum custos et pater, sancte Ioseph, cuius fidéli custódiæ ipsa Innocéntia Christus Iesus et Virgo vírginum María commíssa fuit ; te per hoc utrúmque caríssimum pignus Iesum et Maríam óbsecro et obtéstor, ut me, ab omni immundítia præservátum, mente incontamináta, puro corde et casto córpore Iesu et Maríæ semper fácias castíssime famulári. Amen.',
            'Gardien et père des vierges, saint Joseph, à la garde fidèle de qui furent confiés l’Innocence même, le Christ Jésus, et la Vierge des vierges, Marie : par ce double gage qui vous fut si cher, Jésus et Marie, je vous supplie et vous conjure de faire que, préservé de toute impureté, l’esprit sans souillure, le cœur pur et le corps chaste, je serve toujours Jésus et Marie dans une parfaite chasteté. Ainsi soit-il.')
        ]
      },
      {
        id: 'sancte-n-apres-la-messe',
        la: 'Sancte N., in cuius honórem',
        fr: 'Prière au saint en l’honneur duquel la messe a été célébrée',
        origine: { la: MISSEL_ACTION, fr: 'rédigé pour le site' },
        elements: [
          rubrique('On dit le nom du saint à la place de N.'),
          texte('Sancte N., in cuius honórem incruéntum córporis et sánguinis Christi sacrifícium óbtuli, fac, tua poténti apud Deum intercessióne, ut, usu huius mystérii, passiónis et mortis eiúsdem Christi Salvatóris nostri mérita cónsequar, ac, cum illíus frequentatióne, contínuo crescat meæ salútis efféctus. Amen.',
            'Saint N., en l’honneur de qui j’ai offert le sacrifice non sanglant du corps et du sang du Christ, faites, par votre puissante intercession auprès de Dieu, que, par l’usage de ce mystère, j’obtienne les mérites de la passion et de la mort du même Christ, notre Sauveur, et que, à mesure que je m’en approche, l’effet de mon salut croisse sans cesse. Ainsi soit-il.')
        ]
      }
    ]
  };
})();
