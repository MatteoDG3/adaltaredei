/* =========================================================================
   gregoriens.js — Rubrique « Chants grégoriens » de la page des Chants
   -------------------------------------------------------------------------
   Antiennes à la Sainte Vierge (phase 6) ; chants au Saint-Sacrement : à
   venir (phase 7). Format : js/chants/chants.js.

   Antiennes : texte latin du Liber Usualis de 1961 (graphies du site : æ,
   i pour j). Français : Salve Regína et Regína cæli, version traditionnelle
   (Beringer, Les Indulgences, 1905), comme dans les Prières ; Alma
   Redemptóris Mater et Ave Regína cælórum, traduction rédigée pour le site.
   Chaque antienne a ses deux mélodies du livre, ton solennel puis ton simple
   (choix de l'utilisateur, 22/12/2026). Les intertitres des deux tons et le
   texte répété sous le second ne paraissent que dans l'affichage « Grégorien »
   (gregorien: true) : ailleurs, le texte se lit une fois.
   ========================================================================= */

var CHANTS_GREGORIENS = (function () {
  'use strict';

  /* Rubrique commune, d'après le Liber Usualis de 1961 */
  var RUBRIQUE = {
    type: 'rubrique', niveau: 'rubrique',
    fr: 'Antienne à la Sainte Vierge selon le temps : elle conclut l’office du jour, après Complies, sauf aux trois derniers jours de la Semaine sainte et à l’office des morts.'
  };

  /* Une antienne : rubrique, puis le même texte sous ses deux tons */
  function antienne(id, la, fr, usage, texte) {
    return {
      id: id,
      groupe: 'Antiennes à la Sainte Vierge',
      la: la,
      fr: fr,
      usage: usage,
      elements: [
        RUBRIQUE,
        { type: 'intertitre', fr: 'Ton solennel', gregorien: true },
        { type: 'texte', la: texte.la, fr: texte.fr },
        { type: 'intertitre', fr: 'Ton simple', gregorien: true },
        { type: 'texte', la: texte.la, fr: texte.fr, gregorien: true }
      ]
    };
  }

  /* ---------------------------------------------------------------------
     Chants au Saint-Sacrement (phase 7, choix de l'utilisateur du 22/12) :
     une mélodie par pièce. Latin du Liber Usualis de 1961 (Ecce panis :
     Chants of the Church, 1956), graphies du site. Français : O salutáris,
     Tantum ergo (avec le Genitóri) et Adóro te, version traditionnelle
     reprise des Prières (Paroissiens romains, 1864 et 1891 ; Beringer,
     1905) ; les autres, traduction rédigée pour le site.
     Une strophe : { la, fr }, une ligne par vers. Une strophe partagée par
     deux chants (O salutáris dans le Verbum supérnum…) n'est écrite qu'une
     fois ; l'Amen final s'ajoute au dernier vers (texte(…, AMEN)).
     --------------------------------------------------------------------- */
  var SALUT = 'Chants au Saint-Sacrement';
  var FETE_DIEU = 'Hymnes et séquence de la Fête-Dieu';
  var AMEN = { la: ' Amen.', fr: ' Ainsi soit-il.' };
  /* Reprise de l'antienne Adorémus, écrite en entier ; le livre n'en note
     que le début (reprise: true, contrôlé) */
  var REPRISE = { type: 'texte', reprise: true,
    la: 'Adorémus in ætérnum sanctíssimum Sacraméntum.', fr: 'Adorons à jamais le très saint Sacrement.' };

  function chant(id, groupe, la, fr, usage, elements) {
    return { id: id, groupe: groupe, la: la, fr: fr, usage: usage, elements: elements };
  }
  /* Élément de texte d'une strophe, avec l'Amen final s'il y a lieu */
  function texte(s, fin) {
    return { type: 'texte', la: s.la + (fin ? fin.la : ''), fr: s.fr + (fin ? fin.fr : '') };
  }
  function strophe(la, fr) { return { la: la.join('\n'), fr: fr.join('\n') }; }

  var O_SALUTARIS = strophe(
    ['O salutáris Hóstia,', 'Quæ cæli pandis óstium :', 'Bella premunt hostília,', 'Da robur, fer auxílium.'],
    ['Victime salutaire,', 'Qui nous ouvrez le ciel,', 'L’ennemi nous livre de rudes combats :', 'Fortifiez-nous contre ses attaques, prêtez-nous votre secours.']);
  var UNI_TRINOQUE = strophe(
    ['Uni trinóque Dómino', 'Sit sempitérna glória,', 'Qui vitam sine término', 'Nobis donet in pátria.'],
    ['Gloire éternelle', 'Au Dieu unique en trois personnes ;', 'Qu’il daigne nous donner la vie éternelle', 'Dans la céleste patrie.']);
  var TANTUM_ERGO = strophe(
    ['Tantum ergo Sacraméntum', 'Venerémur cérnui :', 'Et antíquum documéntum', 'Novo cedat rítui :', 'Præstet fides suppleméntum', 'Sénsuum deféctui.'],
    ['Adorons avec un profond respect', 'Un Sacrement si digne de nos hommages ;', 'Que l’ancien précepte', 'Cède au nouveau,', 'Et que la foi supplée', 'À la faiblesse de nos sens.']);
  var GENITORI = strophe(
    ['Genitóri, Genitóque', 'Laus et iubilátio,', 'Salus, honor, virtus quoque', 'Sit et benedíctio :', 'Procedénti ab utróque', 'Compar sit laudátio.'],
    ['Gloire, louange,', 'Salut, honneur,', 'Actions de grâces', 'Au Père et au Fils unique ;', 'Gloire égale à l’Esprit-Saint,', 'Qui procède de l’un et de l’autre.']);
  var PANIS_ANGELICUS = strophe(
    ['Panis angélicus fit panis hóminum ;', 'Dat panis cǽlicus figúris términum :', 'O res mirábilis ! mandúcat Dóminum', 'Pauper, servus et húmilis.'],
    ['Le pain des anges devient le pain des hommes ;', 'le pain du ciel met fin aux figures.', 'Ô merveille ! Il se nourrit de son Seigneur,', 'le pauvre, le serviteur, le petit.']);
  var TE_TRINA = strophe(
    ['Te trina Déitas únaque póscimus :', 'Sic nos tu vísita, sicut te cólimus ;', 'Per tuas sémitas duc nos quo téndimus,', 'Ad lucem quam inhábitas.'],
    ['Dieu unique en trois personnes, nous vous en supplions :', 'visitez-nous, comme nous vous honorons ;', 'par vos sentiers, conduisez-nous où nous tendons,', 'vers la lumière où vous habitez.']);

  var ADORO_TE = [
    strophe(['Adóro te devóte, latens Déitas,', 'Quæ sub his figúris vere látitas :', 'Tibi se cor meum totum súbicit,', 'Quia te contémplans totum déficit.'],
      ['Prosterné devant vous, je vous adore,', 'Ô Dieu vraiment caché sous ces figures.', 'Mon cœur se livre entièrement à vous,', 'Puisque, en votre divine présence, il se perd dans son néant.']),
    strophe(['Visus, tactus, gustus in te fállitur,', 'Sed audítu solo tuto créditur :', 'Credo quidquid dixit Dei Fílius :', 'Nil hoc verbo Veritátis vérius.'],
      ['Les yeux, le toucher et le goût sont ici trompés ;', 'L’ouïe seule, qui entend la parole de la foi, ne trompe point ;', 'Je crois tout ce qu’a dit le Fils de Dieu :', 'Il n’y a rien de plus vrai que la parole de la Vérité même.']),
    strophe(['In cruce latébat sola Déitas,', 'At hic latet simul et humánitas :', 'Ambo tamen credens atque cónfitens,', 'Peto quod petívit latro pǽnitens.'],
      ['La divinité seule était cachée sur la croix ;', 'Ici, la divinité et l’humanité le sont également.', 'Reconnaissant et confessant l’une et l’autre en cet auguste mystère,', 'Je vous demande, Seigneur, ce que vous demanda le larron pénitent.']),
    strophe(['Plagas, sicut Thomas, non intúeor,', 'Deum tamen meum te confíteor :', 'Fac me tibi semper magis crédere,', 'In te spem habére, te dilígere.'],
      ['Je ne vois pas vos plaies comme Thomas les a vues ;', 'Néanmoins, je vous proclame mon Seigneur et mon Dieu.', 'Faites que ma foi croisse de plus en plus ;', 'Faites que je n’espère qu’en vous et que je n’aime que vous.']),
    strophe(['O memoriále mortis Dómini,', 'Panis vivus, vitam præstans hómini :', 'Præsta meæ menti de te vívere,', 'Et te illi semper dulce sápere.'],
      ['Pain qui renouvelez la mémoire de la mort du Seigneur,', 'Pain vivant qui donnez la vie à l’homme,', 'Faites à mon âme la grâce de ne vivre que de vous,', 'Et de trouver toujours en vous sa joie et ses délices.']),
    strophe(['Pie pellicáne, Iesu Dómine,', 'Me immúndum munda tuo sánguine :', 'Cuius una stilla salvum fácere', 'Totum mundum quit ab omni scélere.'],
      ['Ô pieux pélican, Seigneur Jésus !', 'Que mon âme souillée par le péché soit purifiée dans votre sang,', 'Dont une seule goutte suffit', 'Pour effacer tous les crimes de la terre.']),
    strophe(['Iesu, quem velátum nunc aspício,', 'Oro, fiat illud quod tam sítio :', 'Ut te reveláta cernens fácie,', 'Visu sim beátus tuæ glóriæ.'],
      ['Ô Jésus, que j’aperçois maintenant sous ces voiles,', 'Accordez, je vous prie, à l’ardeur de mes désirs,', 'Le bonheur de vous voir un jour à découvert', 'Et de contempler votre gloire ineffable.'])
  ];

  var AVE_VERUM = strophe(
    ['Ave verum Corpus, natum de María Vírgine :', 'Vere passum, immolátum in cruce pro hómine :', 'Cuius latus perforátum fluxit aqua et sánguine :', 'Esto nobis prægustátum mortis in exámine.', 'O Iesu dulcis !', 'O Iesu pie !', 'O Iesu, fili Maríæ.'],
    ['Salut, vrai Corps, né de la Vierge Marie,', 'qui avez vraiment souffert et avez été immolé sur la croix pour l’homme,', 'dont le côté transpercé a laissé couler l’eau et le sang :', 'soyez goûté par nous à l’avance, dans l’épreuve de la mort.', 'Ô doux Jésus !', 'Ô bon Jésus !', 'Ô Jésus, fils de Marie.']);

  var O_SACRUM = strophe(
    ['O sacrum convívium, in quo Christus súmitur : recólitur memória passiónis eius : mens implétur grátia : et futúræ glóriæ nobis pignus datur, allelúia.'],
    ['Ô banquet sacré, où le Christ est reçu en nourriture, où l’on renouvelle la mémoire de sa Passion, où l’âme est remplie de grâce, et où nous est donné le gage de la gloire future, alléluia.']);

  /* Ecce panis (Chants of the Church) : mêmes strophes que la fin du Lauda
     Sion, à la graphie près (cohærédes, coherédes) ; écrites à part */
  var ECCE_PANIS = [
    strophe(['Ecce panis Angelórum,', 'Factus cibus viatórum :', 'Vere panis filiórum,', 'Non mitténdus cánibus.'],
      ['Voici le pain des anges,', 'devenu la nourriture des voyageurs :', 'vraiment le pain des enfants,', 'qu’on ne doit pas jeter aux chiens.']),
    strophe(['In figúris præsignátur,', 'Cum Isaac immolátur,', 'Agnus Paschæ deputátur,', 'Datur manna pátribus.'],
      ['Il est annoncé par des figures :', 'quand Isaac est immolé,', 'quand l’agneau pascal est désigné,', 'quand la manne est donnée à nos pères.']),
    strophe(['Bone Pastor, panis vere,', 'Iesu, nostri miserére :', 'Tu nos pasce, nos tuére,', 'Tu nos bona fac vidére', 'In terra vivéntium.'],
      ['Bon pasteur, pain véritable,', 'Jésus, ayez pitié de nous :', 'nourrissez-nous, protégez-nous,', 'faites-nous voir les vrais biens', 'dans la terre des vivants.']),
    strophe(['Tu, qui cuncta scis et vales,', 'Qui nos pascis hic mortáles :', 'Tuos ibi commensáles,', 'Cohærédes et sodáles', 'Fac sanctórum cívium.'],
      ['Vous qui savez tout et pouvez tout,', 'qui nous nourrissez ici-bas, mortels que nous sommes,', 'faites de nous là-haut vos convives,', 'les cohéritiers et les compagnons', 'des saints citoyens du ciel.'])
  ];

  var PANGE_LINGUA = [
    strophe(['Pange, lingua, gloriósi', 'Córporis mystérium,', 'Sanguinísque pretiósi,', 'Quem in mundi prétium', 'Fructus ventris generósi', 'Rex effúdit géntium.'],
      ['Chante, ô ma langue, le mystère', 'du Corps glorieux', 'et du Sang précieux', 'que, pour la rançon du monde,', 'le fruit d’un sein généreux,', 'le Roi des nations, a répandu.']),
    strophe(['Nobis datus, nobis natus', 'Ex intácta Vírgine,', 'Et in mundo conversátus,', 'Sparso verbi sémine,', 'Sui moras incolátus', 'Miro clausit órdine.'],
      ['Donné à nous, né pour nous', 'd’une Vierge sans tache,', 'ayant vécu dans le monde', 'où il répandit la semence de sa parole,', 'il acheva le temps de son séjour', 'par un geste admirable.']),
    strophe(['In suprémæ nocte cœnæ', 'Recúmbens cum frátribus,', 'Observáta lege plene', 'Cibis in legálibus,', 'Cibum turbæ duodénæ', 'Se dat suis mánibus.'],
      ['La nuit de la dernière cène,', 'à table avec ses frères,', 'après avoir pleinement observé la loi', 'dans les aliments qu’elle prescrit,', 'en nourriture aux douze', 'il se donne de ses propres mains.']),
    strophe(['Verbum caro, panem verum', 'Verbo carnem éfficit :', 'Fitque sanguis Christi merum,', 'Et si sensus déficit,', 'Ad firmándum cor sincérum', 'Sola fides súfficit.'],
      ['Le Verbe fait chair, d’un mot,', 'change le vrai pain en sa chair,', 'et le vin devient le sang du Christ ;', 'et si les sens défaillent,', 'pour affermir un cœur sincère', 'la foi seule suffit.'])
  ];

  var SACRIS_SOLEMNIIS = [
    strophe(['Sacris solémniis iuncta sint gáudia,', 'Et ex præcórdiis sonent præcónia :', 'Recédant vétera, nova sint ómnia,', 'Corda, voces et ópera.'],
      ['Qu’à ces solennités sacrées s’unisse notre joie,', 'et que du fond des cœurs éclatent nos louanges :', 'que l’ancien s’en aille, que tout soit nouveau,', 'les cœurs, les voix et les œuvres.']),
    strophe(['Noctis recólitur cœna novíssima,', 'Qua Christus créditur agnum et ázyma', 'Dedísse frátribus, iuxta legítima', 'Priscis indúlta pátribus.'],
      ['Nous rappelons la dernière cène, en cette nuit', 'où le Christ, nous le croyons, donna l’agneau et les azymes', 'à ses frères, selon les prescriptions', 'accordées aux anciens pères.']),
    strophe(['Post agnum týpicum, explétis épulis,', 'Corpus Domínicum datum discípulis,', 'Sic totum ómnibus, quod totum síngulis,', 'Eius fatémur mánibus.'],
      ['Après l’agneau figuratif, le repas achevé,', 'le Corps du Seigneur fut donné aux disciples,', 'tout entier à tous comme tout entier à chacun,', 'de ses mains, nous le confessons.']),
    strophe(['Dedit fragílibus córporis férculum,', 'Dedit et trístibus sánguinis póculum,', 'Dicens : Accípite quod trado vásculum,', 'Omnes ex eo bíbite.'],
      ['Aux faibles il donna son corps en nourriture,', 'aux affligés il donna la coupe de son sang,', 'en disant : Recevez la coupe que je vous donne,', 'buvez-en tous.']),
    strophe(['Sic sacrifícium istud instítuit,', 'Cuius offícium commítti vóluit', 'Solis presbýteris, quibus sic cóngruit,', 'Ut sumant, et dent céteris.'],
      ['Ainsi institua-t-il ce sacrifice,', 'dont il voulut confier le ministère', 'aux seuls prêtres, à qui il revient', 'de le recevoir et de le donner aux autres.'])
  ];

  var VERBUM_SUPERNUM = [
    strophe(['Verbum supérnum pródiens,', 'Nec Patris linquens déxteram,', 'Ad opus suum éxiens,', 'Venit ad vitæ vésperam.'],
      ['Le Verbe d’en haut, sorti du Père', 'sans quitter la droite du Père,', 'venu accomplir son œuvre,', 'parvint au soir de sa vie.']),
    strophe(['In mortem a discípulo', 'Suis tradéndus ǽmulis,', 'Prius in vitæ férculo', 'Se trádidit discípulis.'],
      ['Sur le point d’être livré par un disciple', 'à ses ennemis pour la mort,', 'il se livra d’abord, en aliment de vie,', 'à ses disciples.']),
    strophe(['Quibus sub bina spécie', 'Carnem dedit et sánguinem :', 'Ut dúplicis substántiæ', 'Totum cibáret hóminem.'],
      ['Sous une double espèce', 'il leur donna sa chair et son sang,', 'afin que l’homme, fait d’une double substance,', 'fût nourri tout entier.']),
    strophe(['Se nascens dedit sócium,', 'Convéscens in edúlium,', 'Se móriens in prétium,', 'Se regnans dat in prǽmium.'],
      ['En naissant, il s’est fait notre compagnon ;', 'à la cène, notre nourriture ;', 'en mourant, notre rançon ;', 'régnant, il se donne en récompense.'])
  ];

  var LAUDA_SION = [
    strophe(['Lauda, Sion, Salvatórem,', 'Lauda ducem et pastórem', 'In hymnis et cánticis.'],
      ['Sion, loue ton Sauveur,', 'loue ton chef et ton pasteur', 'par des hymnes et des cantiques.']),
    strophe(['Quantum potes, tantum aude :', 'Quia maior omni laude,', 'Nec laudáre súfficis.'],
      ['Ose autant que tu le peux :', 'car il est au-dessus de toute louange,', 'et tu ne saurais assez le louer.']),
    strophe(['Laudis thema speciális,', 'Panis vivus et vitális', 'Hódie propónitur.'],
      ['Un sujet de louange tout particulier,', 'le pain vivant et qui donne la vie,', 'nous est aujourd’hui proposé.']),
    strophe(['Quem in sacræ mensa cœnæ', 'Turbæ fratrum duodénæ', 'Datum non ambígitur.'],
      ['À la table de la sainte cène,', 'au groupe des douze frères,', 'il fut donné, on n’en peut douter.']),
    strophe(['Sit laus plena, sit sonóra,', 'Sit iucúnda, sit decóra', 'Mentis iubilátio.'],
      ['Que la louange soit pleine, qu’elle soit sonore,', 'qu’elle soit joyeuse, qu’elle soit belle,', 'l’allégresse de l’âme.']),
    strophe(['Dies enim solémnis ágitur,', 'In qua mensæ prima recólitur', 'Huius institútio.'],
      ['Car nous célébrons le jour solennel', 'où l’on rappelle la première', 'institution de cette table.']),
    strophe(['In hac mensa novi Regis,', 'Novum Pascha novæ legis', 'Phase vetus términat.'],
      ['À cette table du nouveau Roi,', 'la Pâque nouvelle de la loi nouvelle', 'met fin à l’ancienne Pâque.']),
    strophe(['Vetustátem nóvitas,', 'Umbram fugat véritas,', 'Noctem lux elíminat.'],
      ['La nouveauté chasse l’ancien,', 'la vérité chasse l’ombre,', 'la lumière dissipe la nuit.']),
    strophe(['Quod in cœna Christus gessit,', 'Faciéndum hoc expréssit', 'In sui memóriam.'],
      ['Ce que le Christ a fait à la cène,', 'il a ordonné de le faire', 'en mémoire de lui.']),
    strophe(['Docti sacris institútis,', 'Panem, vinum in salútis', 'Consecrámus hóstiam.'],
      ['Instruits par ses saints commandements,', 'nous consacrons le pain et le vin', 'en victime de salut.']),
    strophe(['Dogma datur christiánis,', 'Quod in carnem transit panis,', 'Et vinum in sánguinem.'],
      ['C’est un dogme donné aux chrétiens', 'que le pain se change en chair', 'et le vin en sang.']),
    strophe(['Quod non capis, quod non vides,', 'Animósa firmat fides,', 'Præter rerum órdinem.'],
      ['Ce que tu ne comprends pas, ce que tu ne vois pas,', 'une foi vive l’affirme,', 'au-delà de l’ordre des choses.']),
    strophe(['Sub divérsis speciébus,', 'Signis tantum, et non rebus,', 'Latent res exímiæ.'],
      ['Sous des espèces différentes,', 'signes seulement et non réalités,', 'se cachent des réalités sublimes.']),
    strophe(['Caro cibus, sanguis potus :', 'Manet tamen Christus totus', 'Sub utráque spécie.'],
      ['La chair est nourriture, le sang breuvage :', 'mais le Christ demeure tout entier', 'sous l’une et l’autre espèce.']),
    strophe(['A suménte non concísus,', 'Non confráctus, non divísus :', 'Integer accípitur.'],
      ['Celui qui le reçoit ne le coupe pas,', 'ne le brise pas, ne le divise pas :', 'il le reçoit tout entier.']),
    strophe(['Sumit unus, sumunt mille :', 'Quantum isti, tantum ille :', 'Nec sumptus consúmitur.'],
      ['Qu’un seul le reçoive, ou mille :', 'celui-ci reçoit autant que ceux-là,', 'et, reçu, il n’est pas consumé.']),
    strophe(['Sumunt boni, sumunt mali :', 'Sorte tamen inæquáli,', 'Vitæ vel intéritus.'],
      ['Les bons le reçoivent, les méchants aussi,', 'mais pour un sort bien inégal :', 'la vie ou la mort.']),
    strophe(['Mors est malis, vita bonis :', 'Vide paris sumptiónis', 'Quam sit dispar éxitus.'],
      ['Mort pour les méchants, vie pour les bons :', 'vois combien, d’une même communion,', 'l’issue est différente.']),
    strophe(['Fracto demum Sacraménto,', 'Ne vacílles, sed meménto', 'Tantum esse sub fragménto,', 'Quantum toto tégitur.'],
      ['Quand enfin le Sacrement est rompu,', 'ne chancelle pas, mais souviens-toi', 'qu’il y a autant sous un fragment', 'que sous le tout.']),
    strophe(['Nulla rei fit scissúra :', 'Signi tantum fit fractúra,', 'Qua nec status, nec statúra', 'Signáti minúitur.'],
      ['La réalité n’est nullement divisée :', 'seul le signe est rompu,', 'et ni l’état ni la grandeur', 'de ce qu’il signifie n’en sont diminués.']),
    strophe(['Ecce panis Angelórum,', 'Factus cibus viatórum :', 'Vere panis filiórum,', 'Non mitténdus cánibus.'],
      ['Voici le pain des anges,', 'devenu la nourriture des voyageurs :', 'vraiment le pain des enfants,', 'qu’on ne doit pas jeter aux chiens.']),
    strophe(['In figúris præsignátur,', 'Cum Isaac immolátur,', 'Agnus Paschæ deputátur,', 'Datur manna pátribus.'],
      ['Il est annoncé par des figures :', 'quand Isaac est immolé,', 'quand l’agneau pascal est désigné,', 'quand la manne est donnée à nos pères.']),
    strophe(['Bone pastor, panis vere,', 'Iesu, nostri miserére :', 'Tu nos pasce, nos tuére,', 'Tu nos bona fac vidére', 'In terra vivéntium.'],
      ['Bon pasteur, pain véritable,', 'Jésus, ayez pitié de nous :', 'nourrissez-nous, protégez-nous,', 'faites-nous voir les vrais biens', 'dans la terre des vivants.']),
    strophe(['Tu, qui cuncta scis et vales,', 'Qui nos pascis hic mortáles :', 'Tuos ibi commensáles,', 'Coherédes et sodáles', 'Fac sanctórum cívium.'],
      ['Vous qui savez tout et pouvez tout,', 'qui nous nourrissez ici-bas, mortels que nous sommes,', 'faites de nous là-haut vos convives,', 'les cohéritiers et les compagnons', 'des saints citoyens du ciel.'])
  ];

  return {
    id: 'chants-gregoriens',
    fr: 'Chants grégoriens',
    chants: [
      antienne('alma-redemptoris-mater', 'Alma Redemptóris Mater', 'Alma Redemptoris Mater',
        'Des vêpres du samedi avant le premier dimanche de l’Avent aux secondes vêpres de la Purification (2 février)',
        {
          la: 'Alma Redemptóris Mater, quæ pérvia cæli porta manes,\n' +
              'et stella maris, succúrre cadénti, súrgere qui curat, pópulo :\n' +
              'tu quæ genuísti, natúra miránte, tuum sanctum Genitórem,\n' +
              'Virgo prius ac postérius, Gabriélis ab ore sumens illud Ave, peccatórum miserére.',
          fr: 'Sainte Mère du Rédempteur, porte du ciel toujours ouverte,\n' +
              'étoile de la mer, venez au secours du peuple qui tombe et qui cherche à se relever ;\n' +
              'vous qui avez enfanté, à l’émerveillement de la nature, votre saint Créateur,\n' +
              'Vierge avant comme après, vous qui avez reçu de la bouche de Gabriel cet Ave, ayez pitié des pécheurs.'
        }),
      antienne('ave-regina-caelorum', 'Ave Regína cælórum', 'Ave Regina cælorum',
        'Des complies du 2 février aux complies du mercredi saint',
        {
          la: 'Ave, Regína cælórum, ave, Dómina Angelórum :\n' +
              'salve, radix, salve, porta, ex qua mundo lux est orta :\n' +
              'gaude, Virgo gloriósa, super omnes speciósa :\n' +
              'vale, o valde decóra, et pro nobis Christum exóra.',
          fr: 'Salut, Reine des cieux ; salut, Souveraine des anges ;\n' +
              'salut, racine ; salut, porte par qui la lumière s’est levée sur le monde.\n' +
              'Réjouissez-vous, Vierge glorieuse, belle entre toutes ;\n' +
              'salut, ô toute belle, et priez le Christ pour nous.'
        }),
      antienne('regina-caeli', 'Regína cæli', 'Regina cæli',
        'Des complies du dimanche de Pâques aux complies du vendredi après la Pentecôte',
        {
          la: 'Regína cæli, lætáre, allelúia :\n' +
              'quia quem meruísti portáre, allelúia,\n' +
              'resurréxit, sicut dixit, allelúia.\n' +
              'Ora pro nobis Deum, allelúia.',
          fr: 'Reine du ciel, réjouissez-vous, alléluia ;\n' +
              'parce que celui que vous avez mérité de porter dans votre sein, alléluia,\n' +
              'est ressuscité comme il l’avait dit, alléluia.\n' +
              'Priez Dieu pour nous, alléluia.'
        }),
      antienne('salve-regina', 'Salve Regína', 'Salve Regina',
        'Des premières vêpres de la Sainte-Trinité à none du samedi avant le premier dimanche de l’Avent',
        {
          la: 'Salve, Regína, mater misericórdiæ, vita, dulcédo et spes nostra, salve.\n' +
              'Ad te clamámus, éxsules fílii Hevæ ; ad te suspirámus, geméntes et flentes in hac lacrimárum valle.\n' +
              'Éia ergo, advocáta nostra, illos tuos misericórdes óculos ad nos convérte. Et Iesum, benedíctum fructum ventris tui, nobis post hoc exsílium osténde.\n' +
              'O clemens, o pia, o dulcis Virgo María.',
          fr: 'Salut, ô notre Reine, Mère de miséricorde, notre vie, notre douceur et notre espérance, salut.\n' +
              'Nous élevons nos cris vers vous, pauvres exilés, malheureux enfants d’Ève ; nous soupirons vers vous, gémissants et pleurants dans cette vallée de larmes.\n' +
              'Allons donc, ô notre avocate, tournez vers nous vos yeux compatissants, et, après cet exil, montrez-nous Jésus, le fruit béni de votre sein,\n' +
              'Ô clémente, ô miséricordieuse, ô douce Vierge Marie.'
        }),

      /* ---------------- Chants au Saint-Sacrement (phase 7) ---------------- */
      chant('o-salutaris', SALUT, 'O salutáris Hóstia', 'O salutaris Hostia',
        'Salut du Saint-Sacrement ; deux dernières strophes de l’hymne Verbum supérnum',
        [texte(O_SALUTARIS), texte(UNI_TRINOQUE, AMEN)]),
      chant('adoro-te', SALUT, 'Adóro te devóte', 'Adoro te devote',
        'Hymne de saint Thomas d’Aquin ; salut du Saint-Sacrement',
        ADORO_TE.map(function (s, i) { return texte(s, i === ADORO_TE.length - 1 ? AMEN : null); })),
      chant('ave-verum', SALUT, 'Ave verum', 'Ave verum',
        'Salut du Saint-Sacrement',
        [texte(AVE_VERUM)]),
      chant('o-sacrum-convivium', SALUT, 'O sacrum convívium', 'O sacrum convivium',
        'Fête-Dieu, antienne du Magnificat des secondes vêpres ; salut du Saint-Sacrement',
        [texte(O_SACRUM)]),
      chant('panis-angelicus', SALUT, 'Panis angélicus', 'Panis angelicus',
        'Deux dernières strophes de l’hymne Sacris solémniis ; salut du Saint-Sacrement',
        [texte(PANIS_ANGELICUS), texte(TE_TRINA, AMEN)]),
      chant('ecce-panis', SALUT, 'Ecce panis Angelórum', 'Ecce panis Angelorum',
        'Quatre dernières strophes de la séquence Lauda Sion ; salut du Saint-Sacrement',
        ECCE_PANIS.map(function (s, i) { return texte(s, i === ECCE_PANIS.length - 1 ? AMEN : null); })),
      chant('tantum-ergo', SALUT, 'Tantum ergo', 'Tantum ergo',
        'Salut du Saint-Sacrement, avant la bénédiction ; deux dernières strophes de l’hymne Pange lingua',
        [texte(TANTUM_ERGO), texte(GENITORI, AMEN)]),
      chant('adoremus-in-aeternum', SALUT, 'Adorémus in ætérnum', 'Adoremus in æternum',
        'Salut du Saint-Sacrement, après la bénédiction, là où c’est la coutume',
        [
          texte({ la: 'Adorémus in ætérnum sanctíssimum Sacraméntum.', fr: 'Adorons à jamais le très saint Sacrement.' }),
          { type: 'rubrique', niveau: 'rubrique', fr: 'Psaume 116 ; l’antienne se reprend après le psaume et après le *Glória Patri*.' },
          texte({ la: 'Laudáte Dóminum, omnes gentes : laudáte eum, omnes pópuli.',
                  fr: 'Louez le Seigneur, toutes les nations ; louez-le, tous les peuples.' }),
          texte({ la: 'Quóniam confirmáta est super nos misericórdia eius : et véritas Dómini manet in ætérnum.',
                  fr: 'Car sa miséricorde s’est affermie sur nous, et la vérité du Seigneur demeure à jamais.' }),
          REPRISE,
          texte({ la: 'Glória Patri, et Fílio, et Spirítui Sancto.', fr: 'Gloire au Père, et au Fils, et au Saint-Esprit.' }),
          texte({ la: 'Sicut erat in princípio, et nunc, et semper : et in sǽcula sæculórum. Amen.',
                  fr: 'Comme il était au commencement, maintenant et toujours, et dans les siècles des siècles. Ainsi soit-il.' }),
          REPRISE
        ]),
      chant('pange-lingua', FETE_DIEU, 'Pange lingua', 'Pange lingua',
        'Fête-Dieu, vêpres et procession ; Jeudi saint, translation du Saint-Sacrement au reposoir',
        PANGE_LINGUA.concat([TANTUM_ERGO, GENITORI]).map(function (s, i, liste) { return texte(s, i === liste.length - 1 ? AMEN : null); })),
      chant('sacris-solemniis', FETE_DIEU, 'Sacris solémniis', 'Sacris solemniis',
        'Fête-Dieu, matines',
        SACRIS_SOLEMNIIS.concat([PANIS_ANGELICUS, TE_TRINA]).map(function (s, i, liste) { return texte(s, i === liste.length - 1 ? AMEN : null); })),
      chant('verbum-supernum', FETE_DIEU, 'Verbum supérnum', 'Verbum supernum',
        'Fête-Dieu, laudes',
        VERBUM_SUPERNUM.concat([O_SALUTARIS, UNI_TRINOQUE]).map(function (s, i, liste) { return texte(s, i === liste.length - 1 ? AMEN : null); })),
      chant('lauda-sion', FETE_DIEU, 'Lauda Sion', 'Lauda Sion',
        'Fête-Dieu, séquence de la messe',
        LAUDA_SION.map(function (s) { return texte(s); }).concat([
          { type: 'rubrique', niveau: 'rubrique', fr: 'À la messe seulement, la séquence s’achève par *Amen. Allelúia.*' },
          texte({ la: 'Amen. Allelúia.', fr: 'Ainsi soit-il. Alléluia.' })
        ]))
    ]
  };
})();
