/* =========================================================================
   gregoriens.js — Rubrique « Chants grégoriens » de la page des Chants
   -------------------------------------------------------------------------
   Antiennes à la Sainte Vierge (phase 6) ; chants au Saint-Sacrement et de
   la Fête-Dieu (phase 7) ; chants à la Sainte Vierge, chants des temps
   liturgiques, de l'office et prières chantées (phase 8). Format :
   js/chants/chants.js.

   Antiennes : texte latin du Liber Usualis de 1961 (graphies du site : æ,
   i pour j). Français : Salve Regína et Regína cæli, version traditionnelle
   (Beringer, Les Indulgences, 1905), comme dans les Prières ; Alma
   Redemptóris Mater et Ave Regína cælórum, traduction rédigée pour le site.
   Chaque antienne a ses deux mélodies du livre, ton solennel puis ton simple
   (choix de l'utilisateur, 22/12/2026). Les intertitres des deux tons et le
   texte répété sous le second ne paraissent que dans l'affichage « Partition »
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

  /* ---------------------------------------------------------------------
     Phase 8 (demande de l'utilisateur du 22/12) : autres chants grégoriens,
     une mélodie chacun (la plus répandue, choix de l'utilisateur). Latin
     des fichiers sources (Liber Usualis de 1961, sauf mention), graphies du
     site ; français rédigé pour le site, sauf Veni, Creátor (Prières),
     prière à saint Michel (Ordinaire du Missel) et Glória Patri (Prières).
     --------------------------------------------------------------------- */
  var MARIE = 'Chants à la Sainte Vierge';
  var AVENT = 'Avent';
  var CAREME = 'Carême et Passion';
  var PAQUES = 'Temps pascal et Pentecôte';
  var OFFICE = 'Office divin';
  var PRIERES = 'Prières chantées';
  var AMEN_ALLELUIA = { la: ' Amen. Allelúia.', fr: ' Ainsi soit-il. Alléluia.' };

  /* Reprise d'un refrain : écrite en entier, la partition n'en note que le
     début (reprise: true, contrôlé) */
  function reprise(s) { return { type: 'texte', reprise: true, la: s.la, fr: s.fr }; }
  /* Refrain, repris après lui-même et après chaque strophe ou verset */
  function refrainEtStrophes(refrain, liste) {
    var e = [texte(refrain)];
    liste.forEach(function (s) { e.push(reprise(refrain), texte(s)); });
    e.push(reprise(refrain));
    return e;
  }
  /* Liste de strophes en éléments, l'Amen (ou autre fin) au dernier */
  function strophes(liste, fin) {
    return liste.map(function (s, i) { return texte(s, i === liste.length - 1 ? fin : null); });
  }

  var AVE_MARIS_STELLA = [
    strophe(['Ave, maris stella,', 'Dei Mater alma,', 'Atque semper Virgo,', 'Felix cæli porta.'],
      ['Salut, étoile de la mer,', 'Mère nourricière de Dieu,', 'Et toujours vierge,', 'Heureuse porte du ciel.']),
    strophe(['Sumens illud Ave', 'Gabriélis ore,', 'Funda nos in pace,', 'Mutans Hevæ nomen.'],
      ['Vous qui avez reçu cet Ave', 'De la bouche de Gabriel,', 'Établissez-nous dans la paix,', 'En changeant le nom d’Ève.']),
    strophe(['Solve vincla reis,', 'Profer lumen cæcis :', 'Mala nostra pelle,', 'Bona cuncta posce.'],
      ['Brisez les liens des coupables,', 'Rendez la lumière aux aveugles,', 'Chassez nos maux,', 'Obtenez-nous tous les biens.']),
    strophe(['Monstra te esse matrem :', 'Sumat per te preces,', 'Qui pro nobis natus,', 'Tulit esse tuus.'],
      ['Montrez que vous êtes mère :', 'Qu’il reçoive par vous nos prières,', 'Celui qui, né pour nous,', 'A voulu être votre Fils.']),
    strophe(['Virgo singuláris,', 'Inter omnes mitis,', 'Nos culpis solútos,', 'Mites fac et castos.'],
      ['Vierge sans égale,', 'Douce entre toutes,', 'Délivrez-nous de nos fautes,', 'Rendez-nous doux et chastes.']),
    strophe(['Vitam præsta puram,', 'Iter para tutum :', 'Ut vidéntes Iesum,', 'Semper collætémur.'],
      ['Accordez-nous une vie pure,', 'Préparez-nous un chemin sûr,', 'Afin que, voyant Jésus,', 'Nous nous réjouissions avec vous à jamais.']),
    strophe(['Sit laus Deo Patri,', 'Summo Christo decus,', 'Spirítui Sancto,', 'Tribus honor unus.'],
      ['Louange à Dieu le Père,', 'Gloire au Christ souverain', 'Et au Saint-Esprit,', 'Aux trois un même honneur.'])
  ];

  var INVIOLATA = [
    strophe(['Invioláta, íntegra, et casta es, María :', 'Quæ es effécta fúlgida cæli porta.'],
      ['Vous êtes inviolée, intacte et chaste, ô Marie,', 'Vous qui êtes devenue la porte éclatante du ciel.']),
    strophe(['O Mater alma Christi caríssima :', 'Súscipe pia laudum præcónia.'],
      ['Ô Mère très chère, qui avez nourri le Christ,', 'Recevez nos pieuses louanges.']),
    strophe(['Te nunc flágitant devóta corda et ora :', 'Nostra ut pura péctora sint et córpora.'],
      ['Les cœurs et les lèvres dévotes vous supplient maintenant', 'Que nos âmes et nos corps soient purs.']),
    strophe(['Tua per precáta dulcísona :', 'Nobis concédas véniam per sǽcula.'],
      ['Par vos prières si douces,', 'Obtenez-nous le pardon pour les siècles.']),
    strophe(['O benígna !', 'O Regína !', 'O María !', 'Quæ sola invioláta permansísti.'],
      ['Ô bienveillante !', 'Ô Reine !', 'Ô Marie !', 'Vous qui seule êtes demeurée inviolée.'])
  ];

  var MARIA_MATER = [
    strophe(['María, Mater grátiæ,', 'Dulcis Parens cleméntiæ,', 'Tu nos ab hoste prótege,', 'Et mortis hora súscipe.'],
      ['Marie, Mère de la grâce,', 'Douce Mère de la clémence,', 'Protégez-nous contre l’ennemi', 'Et recevez-nous à l’heure de la mort.']),
    strophe(['Iesu, tibi sit glória,', 'Qui natus es de Vírgine,', 'Cum Patre et almo Spíritu,', 'In sempitérna sǽcula.'],
      ['Gloire à vous, Jésus,', 'Qui êtes né de la Vierge,', 'Avec le Père et l’Esprit qui donne la vie,', 'Dans les siècles éternels.'])
  ];

  /* Salve, Mater misericórdiæ : refrain, puis six strophes, chacune suivie
     du refrain (le livre n'en note que le début) */
  var SALVE_MATER = strophe(
    ['Salve, Mater misericórdiæ,', 'Mater Dei et Mater véniæ,', 'Mater spei et Mater grátiæ,', 'Mater plena sanctæ lætítiæ,', 'O María.'],
    ['Salut, Mère de miséricorde,', 'Mère de Dieu et Mère du pardon,', 'Mère de l’espérance et Mère de la grâce,', 'Mère pleine d’une sainte joie,', 'Ô Marie.']);
  var SALVE_MATER_STROPHES = [
    strophe(['Salve, decus humáni géneris,', 'Salve, Virgo dígnior cæteris,', 'Quæ vírgines omnes transgréderis,', 'Et áltius sedes in súperis,', 'O María.'],
      ['Salut, honneur du genre humain,', 'Salut, Vierge plus digne que toutes les autres,', 'Vous qui surpassez toutes les vierges', 'Et siégez plus haut dans les cieux,', 'Ô Marie.']),
    strophe(['Salve, felix Virgo puérpera :', 'Nam qui sedet in Patris déxtera,', 'Cælum regens, terram et æthera,', 'Intra tua se clausit víscera,', 'O María.'],
      ['Salut, heureuse Vierge mère :', 'Car celui qui siège à la droite du Père', 'Et gouverne le ciel, la terre et les airs', 'S’est enfermé dans votre sein,', 'Ô Marie.']),
    strophe(['Te creávit Pater ingénitus,', 'Obumbrávit te Unigénitus,', 'Fecundávit te Sanctus Spíritus,', 'Tu es facta tota divínitus,', 'O María.'],
      ['Le Père non engendré vous a créée,', 'Le Fils unique vous a couverte de son ombre,', 'L’Esprit-Saint vous a rendue féconde :', 'Vous êtes tout entière l’œuvre de Dieu,', 'Ô Marie.']),
    strophe(['Te creávit Deus mirábilem,', 'Te respéxit ancíllam húmilem,', 'Te quæsívit sponsam amábilem,', 'Tibi nunquam fecit consímilem,', 'O María.'],
      ['Dieu vous a créée admirable,', 'Il a regardé son humble servante,', 'Il vous a recherchée comme une épouse aimable,', 'Il n’a jamais rien fait de semblable à vous,', 'Ô Marie.']),
    strophe(['Te beátam laudáre cúpiunt', 'Omnes iusti, sed non suffíciunt ;', 'Multas laudes de te concípiunt,', 'Sed in illis prorsus defíciunt,', 'O María.'],
      ['Tous les justes désirent vous louer, ô bienheureuse,', 'Mais ils n’y suffisent pas ;', 'Ils conçoivent pour vous bien des louanges,', 'Mais toutes restent en deçà,', 'Ô Marie.']),
    strophe(['Esto, Mater, nostrum solátium ;', 'Nostrum esto, tu Virgo, gáudium ;', 'Et nos tandem post hoc exsílium', 'Lætos iunge choris cæléstium,', 'O María.'],
      ['Soyez, ô Mère, notre consolation ;', 'Soyez, ô Vierge, notre joie ;', 'Et, après cet exil,', 'Unissez-nous, joyeux, aux chœurs du ciel,', 'Ô Marie.'])
  ];

  var GAUDE = strophe(
    ['Gaude, Dei Génitrix, Virgo immaculáta ;', 'gaude, quæ gáudium ab Angelo suscepísti ;', 'gaude, quæ genuísti ætérni lúminis claritátem ;', 'gaude, Mater ; gaude, sancta Dei Génitrix Virgo :', 'tu sola mater innúpta ;', 'te laudat omnis factúra Genitrícem lucis :', 'sis pro nobis, quǽsumus, perpétua intervéntrix.'],
    ['Réjouissez-vous, Mère de Dieu, Vierge immaculée ;', 'réjouissez-vous, vous qui avez reçu la joie de l’Ange ;', 'réjouissez-vous, vous qui avez enfanté la splendeur de la lumière éternelle ;', 'réjouissez-vous, ô Mère ; réjouissez-vous, sainte Vierge Mère de Dieu :', 'vous seule êtes mère sans avoir connu d’époux ;', 'toute créature vous loue, Mère de la lumière :', 'soyez à jamais, nous vous en prions, notre avocate.']);

  var STABAT_MATER = [
    strophe(['Stabat Mater dolorósa', 'Iuxta crucem lacrimósa,', 'Dum pendébat Fílius.'],
      ['Debout, la Mère douloureuse', 'Se tenait en larmes près de la croix', 'Où pendait son Fils.']),
    strophe(['Cuius ánimam geméntem,', 'Contristátam et doléntem,', 'Pertransívit gládius.'],
      ['Son âme gémissante,', 'Accablée et souffrante,', 'Un glaive l’a transpercée.']),
    strophe(['O quam tristis et afflícta', 'Fuit illa benedícta', 'Mater Unigéniti !'],
      ['Oh ! combien triste et affligée', 'Fut cette femme bénie,', 'La Mère du Fils unique !']),
    strophe(['Quæ mærébat et dolébat,', 'Pia Mater, dum vidébat', 'Nati pœnas ínclyti.'],
      ['Elle s’affligeait et souffrait,', 'La tendre Mère, en voyant', 'Les tourments de son Fils glorieux.']),
    strophe(['Quis est homo qui non fleret,', 'Matrem Christi si vidéret', 'In tanto supplício ?'],
      ['Quel homme ne pleurerait pas', 'S’il voyait la Mère du Christ', 'Dans un si grand supplice ?']),
    strophe(['Quis non posset contristári,', 'Christi Matrem contemplári', 'Doléntem cum Fílio ?'],
      ['Qui pourrait, sans s’attrister,', 'Contempler la Mère du Christ', 'Souffrant avec son Fils ?']),
    strophe(['Pro peccátis suæ gentis', 'Vidit Iesum in torméntis,', 'Et flagéllis súbditum.'],
      ['Pour les péchés de son peuple,', 'Elle vit Jésus dans les tourments', 'Et livré aux fouets.']),
    strophe(['Vidit suum dulcem natum', 'Moriéndo desolátum,', 'Dum emísit spíritum.'],
      ['Elle vit son doux Fils', 'Mourir abandonné,', 'Quand il rendit l’esprit.']),
    strophe(['Eia, Mater, fons amóris,', 'Me sentíre vim dolóris', 'Fac, ut tecum lúgeam.'],
      ['Ô Mère, source d’amour,', 'Faites-moi sentir la violence de votre douleur,', 'Afin que je pleure avec vous.']),
    strophe(['Fac ut árdeat cor meum', 'In amándo Christum Deum,', 'Ut sibi compláceam.'],
      ['Faites que mon cœur brûle', 'D’amour pour le Christ, mon Dieu,', 'Afin que je lui plaise.']),
    strophe(['Sancta Mater, istud agas,', 'Crucifíxi fige plagas', 'Cordi meo válide.'],
      ['Sainte Mère, faites ceci :', 'Gravez les plaies du Crucifié', 'Profondément dans mon cœur.']),
    strophe(['Tui nati vulneráti,', 'Tam dignáti pro me pati,', 'Pœnas mecum dívide.'],
      ['De votre Fils couvert de blessures,', 'Qui a daigné tant souffrir pour moi,', 'Partagez avec moi les souffrances.']),
    strophe(['Fac me tecum pie flere,', 'Crucifíxo condolére,', 'Donec ego víxero.'],
      ['Faites que je pleure pieusement avec vous,', 'Que je compatisse au Crucifié', 'Tant que je vivrai.']),
    strophe(['Iuxta crucem tecum stare,', 'Et me tibi sociáre', 'In planctu desídero.'],
      ['Me tenir avec vous près de la croix', 'Et m’unir à vous', 'Dans vos pleurs, voilà mon désir.']),
    strophe(['Virgo vírginum præclára,', 'Mihi iam non sis amára :', 'Fac me tecum plángere.'],
      ['Vierge illustre entre les vierges,', 'Ne me soyez pas amère :', 'Faites que je pleure avec vous.']),
    strophe(['Fac ut portem Christi mortem,', 'Passiónis fac consórtem,', 'Et plagas recólere.'],
      ['Faites que je porte la mort du Christ,', 'Que je partage sa Passion', 'Et que je médite ses plaies.']),
    strophe(['Fac me plagis vulnerári,', 'Fac me cruce inebriári,', 'Et cruóre Fílii.'],
      ['Faites que ses plaies me blessent,', 'Que je m’enivre de la croix', 'Et du sang de votre Fils.']),
    strophe(['Flammis ne urar succénsus,', 'Per te, Virgo, sim defénsus', 'In die iudícii.'],
      ['Pour que je ne brûle pas dans les flammes,', 'Soyez, ô Vierge, ma défense', 'Au jour du jugement.']),
    strophe(['Christe, cum sit hinc exíre,', 'Da per Matrem me veníre', 'Ad palmam victóriæ.'],
      ['Ô Christ, quand il faudra quitter ce monde,', 'Accordez-moi, par votre Mère,', 'De parvenir à la palme de la victoire.']),
    strophe(['Quando corpus moriétur,', 'Fac ut ánimæ donétur', 'Paradísi glória.'],
      ['Quand mon corps mourra,', 'Faites qu’à mon âme soit donnée', 'La gloire du paradis.'])
  ];

  var O_PANIS = [
    strophe(['O panis dulcíssime,', 'O fidélis ánimæ', 'Vitális reféctio !'],
      ['Ô pain très doux,', 'De l’âme fidèle', 'Nourriture de vie !']),
    strophe(['O Paschális víctimæ', 'Agne mansuetíssime,', 'Legális oblátio !'],
      ['Ô Agneau très doux', 'De la victime pascale,', 'Offrande annoncée par la Loi !']),
    strophe(['Iesu dilectíssime,', 'Quæ sub panis spécie', 'Veláris divínitus !'],
      ['Ô Jésus bien-aimé,', 'Qui sous l’apparence du pain', 'Êtes voilé par la puissance divine !']),
    strophe(['Victu multifárie', 'Récrea nos grátiæ', 'Septifórmis Spíritus !'],
      ['Par cette nourriture,', 'Ranimez-nous de toutes manières par la grâce', 'De l’Esprit aux sept dons !']),
    strophe(['Suméntem, cum súmeris,', 'Quia non consúmeris,', 'Ætérne vivíficas.'],
      ['Quand on vous reçoit,', 'Comme vous n’êtes pas consumé,', 'Vous donnez à jamais la vie à qui vous reçoit.']),
    strophe(['Nam reátum scéleris', 'Dono tanti múneris', 'Cleménter puríficas.'],
      ['Car la faute du péché,', 'Par le don d’un si grand bienfait,', 'Vous l’effacez avec bonté.']),
    strophe(['In te nos ut únias,', 'Et virtúte múnias,', 'Da te digne súmere.'],
      ['Pour nous unir à vous', 'Et nous fortifier de votre force,', 'Donnez-nous de vous recevoir dignement.']),
    strophe(['Ut carnáles fúrias', 'Propéllens, nos fácias', 'Tecum pie vívere.'],
      ['Afin que, repoussant', 'Les fureurs de la chair, vous nous fassiez', 'Vivre saintement avec vous.']),
    strophe(['Sic refécti póculis', 'Sánguinis, et épulis', 'Tuæ carnis óptimis,'],
      ['Ainsi nourris du breuvage', 'De votre sang et du festin', 'Excellent de votre chair,']),
    strophe(['Sæculórum sǽculis', 'Epulémur sédulis', 'Invitáti ázymis.'],
      ['Puissions-nous, conviés pour les siècles des siècles,', 'Prendre part sans fin', 'Au festin des pains sans levain.'])
  ];

  var RORATE = { la: 'Roráte, cæli, désuper, et nubes pluant iustum.',
    fr: 'Cieux, répandez d’en haut votre rosée, et que les nuées fassent pleuvoir le Juste.' };
  var RORATE_VERSETS = [
    { la: 'Ne irascáris, Dómine, ne ultra memíneris iniquitátis : ecce cívitas Sancti facta est desérta : Sion desérta facta est : Ierúsalem desoláta est : domus sanctificatiónis tuæ et glóriæ tuæ, ubi laudavérunt te patres nostri.',
      fr: 'Ne vous irritez pas, Seigneur, ne vous souvenez plus de notre iniquité : voici que la cité du Saint est devenue déserte ; Sion est devenue un désert, Jérusalem est désolée, la maison de votre sanctification et de votre gloire, où nos pères vous ont loué.' },
    { la: 'Peccávimus, et facti sumus tamquam immúndus nos, et cecídimus quasi fólium univérsi : et iniquitátes nostræ quasi ventus abstulérunt nos : abscondísti fáciem tuam a nobis, et allisísti nos in manu iniquitátis nostræ.',
      fr: 'Nous avons péché, et nous sommes devenus comme un homme impur ; nous sommes tous tombés comme la feuille, et nos iniquités nous ont emportés comme le vent ; vous nous avez caché votre face, et vous nous avez brisés sous le poids de notre iniquité.' },
    { la: 'Vide, Dómine, afflictiónem pópuli tui, et mitte quem missúrus es : emítte Agnum dominatórem terræ, de petra desérti ad montem fíliæ Sion : ut áuferat ipse iugum captivitátis nostræ.',
      fr: 'Voyez, Seigneur, l’affliction de votre peuple, et envoyez celui que vous devez envoyer ; envoyez l’Agneau, dominateur de la terre, de la pierre du désert à la montagne de la fille de Sion, afin qu’il ôte lui-même le joug de notre captivité.' },
    { la: 'Consolámini, consolámini, pópule meus : cito véniet salus tua : quare mœróre consúmeris, quia innovávit te dolor ? Salvábo te, noli timére : ego enim sum Dóminus Deus tuus, Sanctus Israël, Redémptor tuus.',
      fr: 'Consolez-vous, consolez-vous, mon peuple : bientôt viendra votre salut. Pourquoi vous consumer dans la tristesse, parce que la douleur s’est renouvelée en vous ? Je vous sauverai, ne craignez pas : car je suis le Seigneur votre Dieu, le Saint d’Israël, votre Rédempteur.' }
  ];

  var EMMANUEL_REFRAIN = { la: '\nGaude, gaude : Emmánuel\nNascétur pro te, Israel.', fr: '\nRéjouis-toi, réjouis-toi : Emmanuel\nNaîtra pour toi, Israël.' };
  var EMMANUEL = [
    strophe(['Veni, veni, Emmánuel,', 'Captívum solve Israel,', 'Qui gemit in exsílio', 'Privátus Dei Fílio.'],
      ['Venez, venez, Emmanuel,', 'Délivrez Israël captif,', 'Qui gémit en exil,', 'Privé du Fils de Dieu.']),
    strophe(['Veni, veni, Rex géntium,', 'Veni, Redémptor ómnium :', 'Ut salves tuos fámulos', 'Peccáti sibi cónscios.'],
      ['Venez, venez, Roi des nations,', 'Venez, Rédempteur de tous,', 'Sauver vos serviteurs', 'Qui se savent pécheurs.']),
    strophe(['Veni, veni, O Oriens,', 'Soláre nos advéniens :', 'Noctis depélle nébulas,', 'Dirásque noctis ténebras.'],
      ['Venez, venez, ô Orient,', 'Consolez-nous par votre venue ;', 'Dissipez les nuées de la nuit', 'Et ses sombres ténèbres.']),
    strophe(['Veni, Clavis Davídica,', 'Regna reclúde cǽlica ;', 'Fac iter tutum súperum,', 'Et claude vias ínferum.'],
      ['Venez, Clef de David,', 'Ouvrez le royaume des cieux ;', 'Rendez sûr le chemin d’en haut', 'Et fermez les voies de l’enfer.']),
    strophe(['Veni, O Iesse Vírgula :', 'Ex hostis tuos úngula,', 'De specu tuos tártari', 'Educ, et antro bárathri.'],
      ['Venez, ô Rejeton de Jessé :', 'Arrachez les vôtres aux griffes de l’ennemi,', 'Tirez-les de la caverne de l’enfer', 'Et du gouffre de l’abîme.']),
    strophe(['Veni, veni, Adonái,', 'Qui pópulo in Sínai', 'Legem dedísti vértice,', 'In maiestáte glóriæ.'],
      ['Venez, venez, Adonaï,', 'Qui, au sommet du Sinaï,', 'Avez donné la Loi à votre peuple', 'Dans la majesté de la gloire.']),
    strophe(['Veni, O Sapiéntia,', 'Quæ hic dispónis ómnia :', 'Veni, viam prudéntiæ', 'Ut dóceas et glóriæ.'],
      ['Venez, ô Sagesse,', 'Qui disposez ici toutes choses ;', 'Venez nous enseigner le chemin', 'De la prudence et de la gloire.'])
  ];

  var ATTENDE = { la: 'Atténde, Dómine, et miserére, quia peccávimus tibi.',
    fr: 'Regardez, Seigneur, et ayez pitié, car nous avons péché contre vous.' };
  var ATTENDE_VERSETS = [
    strophe(['Ad te, Rex summe, ómnium Redémptor,', 'óculos nostros sublevámus flentes :', 'exáudi, Christe, supplicántum preces.'],
      ['Vers vous, Roi suprême, Rédempteur de tous,', 'nous levons nos yeux en pleurant :', 'exaucez, ô Christ, les prières des suppliants.']),
    strophe(['Déxtera Patris, lapis anguláris,', 'via salútis, iánua cæléstis,', 'áblue nostri máculas delícti.'],
      ['Droite du Père, pierre angulaire,', 'chemin du salut, porte du ciel,', 'lavez les taches de notre péché.']),
    strophe(['Rogámus, Deus, tuam maiestátem :', 'áuribus sacris gémitus exáudi :', 'crímina nostra plácidus indúlge.'],
      ['Nous implorons, ô Dieu, votre majesté :', 'prêtez votre oreille sainte à nos gémissements,', 'pardonnez avec bonté nos crimes.']),
    strophe(['Tibi fatémur crímina admíssa :', 'contríto corde pándimus occúlta :', 'tua, Redémptor, píetas ignóscat.'],
      ['Nous vous avouons les fautes commises ;', 'd’un cœur brisé, nous découvrons ce qui était caché :', 'que votre bonté, ô Rédempteur, nous pardonne.']),
    strophe(['Innocens captus, nec repúgnans ductus,', 'téstibus falsis pro ímpiis damnátus :', 'quos redemísti, tu consérva, Christe.'],
      ['Saisi, vous l’innocent, emmené sans résistance,', 'condamné pour les impies sur de faux témoignages,', 'gardez, ô Christ, ceux que vous avez rachetés.'])
  ];

  /* Lot 2 de la liste de l'utilisateur (23/12) : Media vita (Cantus selecti,
     1957) et O Redémptor (Liber Usualis, 1961) ; français rédigé pour le site */
  var MEDIA_VITA_REPRISE = {
    la: 'Sancte Deus, Sancte fortis, Sancte miséricors Salvátor, amáræ morti ne tradas nos.',
    fr: 'Dieu saint, Dieu fort, Sauveur saint et miséricordieux, ne nous livrez pas à la mort amère.' };
  var O_REDEMPTOR = strophe(['O Redémptor, sume carmen', 'Temet concinéntium.'],
    ['Ô Rédempteur, recevez le chant', 'De ceux qui vous célèbrent.']);
  var O_REDEMPTOR_STROPHES = [
    strophe(['Audi, iudex mortuórum,', 'Una spes mortálium,', 'Audi voces proferéntum', 'Donum pacis prǽvium.'],
      ['Écoutez, juge des morts,', 'Unique espérance des mortels,', 'Écoutez la voix de ceux qui apportent', 'Le don qui annonce la paix.']),
    strophe(['Arbor fœta alma luce', 'Hoc sacrándum prótulit,', 'Fert hoc prona præsens turba', 'Salvatóri sǽculi.'],
      ['L’arbre fécondé par la douce lumière', 'A produit ce qui doit être consacré ;', 'La foule ici présente, prosternée, l’offre', 'Au Sauveur du monde.']),
    strophe(['Stans ad aram imo supplex', 'Infulátus Póntifex', 'Débitum persólvit omne', 'Consecráto Chrísmate.'],
      ['Debout à l’autel, profondément incliné, suppliant,', 'Le Pontife revêtu de la mitre', 'Accomplit tout son office', 'En consacrant le chrême.']),
    strophe(['Consecráre tu dignáre,', 'Rex perénnis pátriæ,', 'Hoc olívum, signum vivum,', 'Iura contra dǽmonum.'],
      ['Daignez consacrer,', 'Roi de l’éternelle patrie,', 'Cette huile, signe vivant', 'Contre le pouvoir des démons.']),
    strophe(['Ut novétur sexus omnis', 'Unctióne Chrísmatis :', 'Ut sanétur sauciáta', 'Dignitátis glória.'],
      ['Afin que l’un et l’autre sexe soient renouvelés', 'Par l’onction du chrême,', 'Afin que soit guérie', 'La gloire blessée de notre dignité.']),
    strophe(['Lota mente sacro fonte', 'Aufugántur crímina,', 'Uncta fronte sacrosáncta', 'Ínfluunt charísmata.'],
      ['L’âme lavée à la source sacrée,', 'Les fautes s’enfuient ;', 'Sur le front oint descendent', 'Les dons très saints de la grâce.']),
    strophe(['Corde natus ex Paréntis,', 'Alvum implens Vírginis,', 'Præsta lucem, claude mortem', 'Chrísmatis consórtibus.'],
      ['Vous qui êtes né du cœur du Père', 'Et avez rempli le sein de la Vierge,', 'Donnez la lumière, fermez la porte à la mort', 'À ceux qui ont part au chrême.']),
    strophe(['Sit hæc dies festa nobis', 'Sæculórum sǽculis,', 'Sit sacráta digna laude,', 'Nec senéscat témpore.'],
      ['Que ce jour soit pour nous une fête', 'Dans les siècles des siècles ;', 'Qu’il soit consacré par une digne louange', 'Et ne vieillisse jamais.'])
  ];

  var UBI_CARITAS = { la:'Ubi cáritas et amor, Deus ibi est.', fr: 'Là où sont la charité et l’amour, Dieu est présent.' };
  var UBI_CARITAS_VERSETS = [
    strophe(['Congregávit nos in unum Christi amor.', 'Exsultémus, et in ipso iucundémur.', 'Timeámus, et amémus Deum vivum.', 'Et ex corde diligámus nos sincéro.'],
      ['L’amour du Christ nous a rassemblés.', 'Exultons, et réjouissons-nous en lui.', 'Craignons et aimons le Dieu vivant,', 'Et aimons-nous d’un cœur sincère.']),
    strophe(['Simul ergo cum in unum congregámur :', 'Ne nos mente dividámur, caveámus.', 'Cessent iúrgia malígna, cessent lites.', 'Et in médio nostri sit Christus Deus.'],
      ['Lors donc que nous sommes rassemblés,', 'Prenons garde de nous diviser en esprit.', 'Cessent les querelles mauvaises, cessent les disputes,', 'Et qu’au milieu de nous soit le Christ, notre Dieu.']),
    strophe(['Simul quoque cum beátis videámus', 'Gloriánter vultum tuum, Christe Deus :', 'Gáudium, quod est imménsum, atque probum,', 'Sǽcula per infiníta sæculórum.'],
      ['Puissions-nous aussi voir avec les bienheureux', 'Votre visage dans la gloire, ô Christ notre Dieu :', 'Joie immense et parfaite,', 'Pour les siècles des siècles sans fin.'])
  ];

  var VEXILLA_REGIS = [
    strophe(['Vexílla Regis pródeunt :', 'Fulget Crucis mystérium,', 'Qua vita mortem pértulit,', 'Et morte vitam prótulit.'],
      ['Les étendards du Roi s’avancent ;', 'Le mystère de la Croix resplendit,', 'Où la Vie a souffert la mort', 'Et, par la mort, a donné la vie.']),
    strophe(['Quæ vulneráta lánceæ', 'Mucróne diro, críminum', 'Ut nos laváret sórdibus,', 'Manávit unda et sánguine.'],
      ['Blessée par la pointe cruelle', 'De la lance, pour nous laver', 'De la souillure de nos crimes,', 'Elle laissa couler l’eau et le sang.']),
    strophe(['Impléta sunt quæ cóncinit', 'David fidéli cármine,', 'Dicéndo natiónibus :', 'Regnávit a ligno Deus.'],
      ['Ils sont accomplis, les oracles', 'Que chanta David en son poème fidèle,', 'Quand il disait aux nations :', 'Dieu a régné par le bois.']),
    strophe(['Arbor decóra et fúlgida,', 'Ornáta Regis púrpura,', 'Elécta digno stípite', 'Tam sancta membra tángere.'],
      ['Arbre beau et resplendissant,', 'Orné de la pourpre du Roi,', 'Tronc choisi et digne', 'De toucher des membres si saints.']),
    strophe(['Beáta, cuius bráchiis', 'Prétium pepéndit sǽculi :', 'Statéra facta córporis,', 'Tulítque prædam tártari.'],
      ['Arbre bienheureux, à tes bras', 'Fut suspendue la rançon du monde :', 'Tu devins la balance de ce corps', 'Et tu arrachas à l’enfer sa proie.']),
    strophe(['O Crux, ave, spes única,', 'Hoc Passiónis témpore', 'Piis adáuge grátiam,', 'Reísque dele crímina.'],
      ['Salut, ô Croix, unique espérance !', 'En ce temps de la Passion,', 'Accrois la grâce dans les justes', 'Et efface les crimes des coupables.']),
    strophe(['Te, fons salútis, Trínitas,', 'Colláudet omnis spíritus :', 'Quibus Crucis victóriam', 'Largíris, adde prǽmium.'],
      ['Ô Trinité, source du salut,', 'Que tout esprit vous loue :', 'À ceux à qui vous donnez la victoire de la Croix,', 'Ajoutez la récompense.'])
  ];

  var VICTIMAE = [
    { la: 'Víctimæ pascháli laudes ímmolent Christiáni.', fr: 'À la victime pascale, que les chrétiens offrent le sacrifice de louange.' },
    { la: 'Agnus redémit oves : Christus ínnocens Patri reconciliávit peccatóres.', fr: 'L’Agneau a racheté les brebis ; le Christ innocent a réconcilié les pécheurs avec le Père.' },
    { la: 'Mors et vita duéllo conflixére mirándo : dux vitæ mórtuus, regnat vivus.', fr: 'La mort et la vie se sont affrontées en un duel prodigieux : le Maître de la vie était mort ; vivant, il règne.' },
    { la: 'Dic nobis, María, quid vidísti in via ?', fr: 'Dites-nous, Marie, qu’avez-vous vu en chemin ?' },
    { la: 'Sepúlcrum Christi vivéntis, et glóriam vidi resurgéntis :', fr: 'J’ai vu le sépulcre du Christ vivant, et la gloire du Ressuscité,' },
    { la: 'Angélicos testes, sudárium, et vestes.', fr: 'les anges, ses témoins, le suaire et les linges.' },
    { la: 'Surréxit Christus spes mea : præcédet suos in Galilǽam.', fr: 'Le Christ, mon espérance, est ressuscité : il précédera les siens en Galilée.' },
    { la: 'Scimus Christum surrexísse a mórtuis vere : tu nobis, victor Rex, miserére.', fr: 'Nous le savons : le Christ est vraiment ressuscité des morts. Ô vous, Roi vainqueur, ayez pitié de nous.' }
  ];

  /* Veni, Creátor : texte et français des Prières (Paroissiens romains,
     1869 et 1893), dont la partition a déjà été comparée au livre */
  var VENI_CREATOR = [
    strophe(['Veni, Creátor Spíritus,', 'Mentes tuórum vísita,', 'Imple supérna grátia', 'Quæ tu creásti péctora.'],
      ['Venez, Esprit créateur,', 'Visitez les âmes de ceux qui sont à vous,', 'Et remplissez de votre grâce céleste', 'Les cœurs que vous avez créés.']),
    strophe(['Qui díceris Paráclitus,', 'Altíssimi donum Dei,', 'Fons vivus, ignis, cáritas,', 'Et spiritális únctio.'],
      ['Vous êtes notre consolateur,', 'Le don du Dieu très-haut,', 'La fontaine de vie, le feu sacré de la charité,', 'Et l’onction spirituelle de nos âmes.']),
    strophe(['Tu septifórmis múnere,', 'Dígitus patérnæ déxteræ,', 'Tu rite promíssum Patris,', 'Sermóne ditans gúttura.'],
      ['C’est vous qui répandez sur nous vos sept dons ;', 'Vous êtes le doigt de Dieu,', 'L’objet par excellence de la promesse du Père ;', 'Vous mettez sa parole sur nos lèvres.']),
    strophe(['Accénde lumen sénsibus,', 'Infúnde amórem córdibus,', 'Infírma nostri córporis', 'Virtúte firmans pérpeti.'],
      ['Faites briller votre lumière dans nos âmes,', 'Versez votre amour dans nos cœurs,', 'Et fortifiez à tous les instants', 'Notre chair infirme et défaillante.']),
    strophe(['Hostem repéllas lóngius,', 'Pacémque dones prótinus ;', 'Ductóre sic te prǽvio', 'Vitémus omne nóxium.'],
      ['Éloignez de nous l’esprit tentateur,', 'Accordez-nous une paix durable,', 'Et que, sous votre conduite,', 'Nous évitions tout ce qui serait nuisible à notre salut.']),
    strophe(['Per te sciámus da Patrem,', 'Noscámus atque Fílium,', 'Teque utriúsque Spíritum', 'Credámus omni témpore.'],
      ['Apprenez-nous à connaître le Père,', 'Apprenez-nous à connaître le Fils ;', 'Et vous, Esprit du Père et du Fils,', 'Soyez à jamais l’objet de notre foi.']),
    strophe(['Deo Patri sit glória,', 'Et Fílio, qui a mórtuis', 'Surréxit, ac Paráclito,', 'In sæculórum sǽcula.'],
      ['Gloire à Dieu le Père,', 'Et au Fils ressuscité d’entre les morts,', 'Et au Saint-Esprit,', 'Dans tous les siècles.'])
  ];

  var CONFIRMA = { la: 'Confírma hoc, Deus, quod operátus es in nobis, a templo sancto tuo, quod est in Ierúsalem.',
    fr: 'Affermissez, ô Dieu, ce que vous avez opéré en nous, depuis votre saint temple, qui est à Jérusalem.' };
  /* Glória Patri : texte et français des Prières */
  var GLORIA_PATRI = { la: 'Glória Patri, et Fílio, et Spirítui Sancto.', fr: 'Gloire au Père, et au Fils, et au Saint-Esprit.' };
  var SICUT_ERAT = { la: 'Sicut erat in princípio, et nunc, et semper, et in sǽcula sæculórum. Amen.',
    fr: 'Comme il était au commencement, maintenant et toujours, et dans les siècles des siècles. Ainsi soit-il.' };

  var LUCIS_CREATOR = [
    strophe(['Lucis Creátor óptime,', 'Lucem diérum próferens,', 'Primórdiis lucis novæ', 'Mundi parans oríginem :'],
      ['Ô très bon Créateur de la lumière,', 'Qui faites paraître la lumière des jours', 'Et qui, par les débuts d’une lumière nouvelle,', 'Avez préparé l’origine du monde ;']),
    strophe(['Qui mane iunctum vésperi', 'Diem vocári prǽcipis :', 'Illábitur tetrum chaos,', 'Audi preces cum flétibus.'],
      ['Vous qui voulez que le matin joint au soir', 'Porte le nom de jour :', 'Voici que tombe la nuit obscure ;', 'Écoutez nos prières et nos larmes.']),
    strophe(['Ne mens graváta crímine,', 'Vitæ sit exsul múnere,', 'Dum nil perénne cógitat,', 'Seséque culpis ílligat.'],
      ['Que notre âme, chargée de fautes,', 'Ne soit pas exilée du don de la vie,', 'Elle qui ne pense à rien d’éternel', 'Et s’enchaîne au péché.']),
    strophe(['Cæléste pulset óstium,', 'Vitále tollat prǽmium :', 'Vitémus omne nóxium,', 'Purgémus omne péssimum.'],
      ['Qu’elle frappe à la porte du ciel,', 'Qu’elle remporte le prix de la vie ;', 'Évitons tout ce qui nuit,', 'Purifions-nous de tout mal.']),
    strophe(['Præsta, Pater piíssime,', 'Patríque compar Unice,', 'Cum Spíritu Paráclito', 'Regnans per omne sǽculum.'],
      ['Exaucez-nous, Père très bon,', 'Et vous, Fils unique égal au Père,', 'Qui, avec l’Esprit consolateur,', 'Régnez dans tous les siècles.'])
  ];

  var IAM_SOL = [
    strophe(['Iam sol recédit ígneus :', 'Tu lux perénnis Unitas,', 'Nostris, beáta Trínitas,', 'Infúnde lumen córdibus.'],
      ['Déjà le soleil de feu se retire :', 'Ô Unité, lumière éternelle,', 'Ô bienheureuse Trinité,', 'Répandez la lumière dans nos cœurs.']),
    strophe(['Te mane laudum cármine,', 'Te deprecámur véspere :', 'Dignéris ut te súpplices', 'Laudémus inter cǽlites.'],
      ['Le matin par nos chants de louange,', 'Le soir, nous vous supplions :', 'Daignez nous accorder de vous louer humblement', 'Parmi les habitants du ciel.']),
    strophe(['Patri simúlque Fílio,', 'Tibíque, Sancte Spíritus,', 'Sicut fuit, sit iúgiter', 'Sæclum per omne glória.'],
      ['Au Père et au Fils,', 'Et à vous, Esprit-Saint,', 'Gloire, comme elle fut, soit sans cesse', 'Dans tous les siècles.'])
  ];

  var IESU_DECUS = [
    strophe(['Iesu, decus angélicum,', 'In aure dulce cánticum,', 'In ore mel miríficum,', 'In corde nectar cǽlicum.'],
      ['Jésus, gloire des anges,', 'Doux cantique à l’oreille,', 'Miel merveilleux à la bouche,', 'Nectar céleste au cœur.']),
    strophe(['Qui te gustant, esúriunt ;', 'Qui bibunt, adhuc sítiunt ;', 'Desideráre nésciunt,', 'Nisi Iesum, quem díligunt.'],
      ['Ceux qui vous goûtent ont encore faim ;', 'Ceux qui boivent ont encore soif ;', 'Ils ne savent désirer', 'Que Jésus, qu’ils aiment.']),
    strophe(['O Iesu mi dulcíssime,', 'Spes suspirántis ánimæ :', 'Te quærunt piæ lácrimæ,', 'Te clamor mentis íntimæ.'],
      ['Ô mon très doux Jésus,', 'Espérance de l’âme qui soupire,', 'Les larmes pieuses vous cherchent,', 'Et le cri du fond de l’âme.']),
    strophe(['Mane nobíscum, Dómine,', 'Et nos illústra lúmine :', 'Pulsa mentis calígine,', 'Mundum reple dulcédine.'],
      ['Restez avec nous, Seigneur,', 'Et éclairez-nous de votre lumière ;', 'Chassez les ténèbres de l’âme,', 'Remplissez le monde de douceur.']),
    strophe(['Iesu, flos Matris Vírginis,', 'Amor nostræ dulcédinis,', 'Tibi laus, honor nóminis,', 'Regnum beatitúdinis.'],
      ['Jésus, fleur de la Vierge Mère,', 'Amour qui fait notre douceur,', 'À vous la louange, l’honneur de votre nom', 'Et le royaume de la béatitude.'])
  ];

  /* Magníficat : les deux premiers versets sont notés dans la source ; les
     autres restent en texte */
  var MAGNIFICAT = [
    { la: 'Magníficat ánima mea Dóminum.', fr: 'Mon âme glorifie le Seigneur,' },
    { la: 'Et exsultávit spíritus meus in Deo salutári meo.', fr: 'Et mon esprit tressaille de joie en Dieu, mon Sauveur.' },
    { la: 'Quia respéxit humilitátem ancíllæ suæ : ecce enim ex hoc beátam me dicent omnes generatiónes.', fr: 'Parce qu’il a regardé la bassesse de sa servante : voici que désormais toutes les générations me diront bienheureuse.' },
    { la: 'Quia fecit mihi magna qui potens est : et sanctum nomen eius.', fr: 'Parce que le Tout-Puissant a fait pour moi de grandes choses, et son nom est saint.' },
    { la: 'Et misericórdia eius a progénie in progénies timéntibus eum.', fr: 'Et sa miséricorde s’étend d’âge en âge sur ceux qui le craignent.' },
    { la: 'Fecit poténtiam in bráchio suo : dispérsit supérbos mente cordis sui.', fr: 'Il a déployé la force de son bras ; il a dispersé les orgueilleux dans les pensées de leur cœur.' },
    { la: 'Depósuit poténtes de sede, et exaltávit húmiles.', fr: 'Il a renversé les puissants de leur trône, et il a élevé les humbles.' },
    { la: 'Esuriéntes implévit bonis : et dívites dimísit inánes.', fr: 'Il a rassasié de biens les affamés, et renvoyé les riches les mains vides.' },
    { la: 'Suscépit Israël púerum suum, recordátus misericórdiæ suæ.', fr: 'Il a pris soin d’Israël, son serviteur, se souvenant de sa miséricorde,' },
    { la: 'Sicut locútus est ad patres nostros, Abraham et sémini eius in sǽcula.', fr: 'selon qu’il l’avait promis à nos pères, à Abraham et à sa descendance pour toujours.' },
    GLORIA_PATRI,
    { la: 'Sicut erat in princípio, et nunc, et semper, et in sǽcula sæculórum. Amen.', fr: SICUT_ERAT.fr }
  ];

  var SANCTE_MICHAEL = { la: 'Sancte Míchael Archángele, defénde nos in prǽlio ; contra nequítiam et insídias diáboli esto præsídium. Ímperet illi Deus, súpplices deprecámur : tuque, Princeps milítiæ cœléstis, Sátanam aliósque spíritus malígnos, qui ad perditiónem animárum pervagántur in mundo, divína virtúte in inférnum detrúde.',
    fr: 'Saint Michel archange, défendez-nous dans le combat ; soyez notre secours contre la malice et les embûches du démon. Que Dieu lui commande, nous vous en supplions ; et vous, Prince de la milice céleste, par la puissance divine, repoussez en enfer Satan et les autres esprits mauvais qui rôdent dans le monde pour la perte des âmes.' };

  var DA_PACEM = { la: 'Da pacem, Dómine, in diébus nostris : quia non est álius qui pugnet pro nobis, nisi tu, Deus noster.',
    fr: 'Donnez la paix, Seigneur, en nos jours, car il n’en est pas d’autre qui combatte pour nous, sinon vous, notre Dieu.' };

  return {
    id: 'chants-gregoriens',
    description: 'Antiennes et chants à la Sainte Vierge, chants au Saint-Sacrement, chants de l’Avent, du Carême et du temps pascal, office divin, prières chantées.',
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

      /* ---------------- Chants à la Sainte Vierge (phase 8) ---------------- */
      chant('ave-maris-stella', MARIE, 'Ave, maris stella', 'Ave, maris stella',
        'Fêtes de la Sainte Vierge, hymne des vêpres',
        strophes(AVE_MARIS_STELLA, AMEN)),
      chant('inviolata', MARIE, 'Invioláta', 'Inviolata',
        'Séquence à la Sainte Vierge ; salut du Saint-Sacrement',
        strophes(INVIOLATA)),
      chant('maria-mater-gratiae', MARIE, 'María, Mater grátiæ', 'Maria, Mater gratiæ',
        'Hymne à la Sainte Vierge ; salut du Saint-Sacrement',
        strophes(MARIA_MATER, AMEN)),
      chant('salve-mater-misericordiae', MARIE, 'Salve, Mater misericórdiæ', 'Salve, Mater misericordiæ',
        'Cantique à la Sainte Vierge',
        refrainEtStrophes(SALVE_MATER, SALVE_MATER_STROPHES)),
      chant('gaude-dei-genitrix', MARIE, 'Gaude, Dei Génitrix', 'Gaude, Dei Genitrix',
        'Antienne à la Sainte Vierge',
        [texte(GAUDE)]),
      chant('stabat-mater', MARIE, 'Stabat Mater', 'Stabat Mater',
        'Notre-Dame des Sept Douleurs (15 septembre), séquence de la messe',
        strophes(STABAT_MATER).concat([
          { type: 'rubrique', niveau: 'rubrique', fr: 'À la messe, la séquence s’achève par *Amen. Allelúia.*' },
          texte({ la: 'Amen. Allelúia.', fr: 'Ainsi soit-il. Alléluia.' })
        ])),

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
      chant('o-panis-dulcissime', SALUT, 'O panis dulcíssime', 'O panis dulcissime',
        'Séquence au Saint-Sacrement ; salut du Saint-Sacrement',
        strophes(O_PANIS, AMEN)),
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
        ])),

      /* ---------------- Avent (phase 8) ---------------- */
      chant('rorate-caeli', AVENT, 'Roráte, cæli', 'Rorate, cæli',
        'Avent ; salut du Saint-Sacrement',
        [{ type: 'rubrique', niveau: 'rubrique', fr: 'Le chœur reprend le refrain, puis le chante après chaque verset.' }]
          .concat(refrainEtStrophes(RORATE, RORATE_VERSETS))),
      chant('veni-veni-emmanuel', AVENT, 'Veni, veni, Emmánuel', 'Veni, veni, Emmanuel',
        'Avent',
        [{ type: 'rubrique', niveau: 'usage_courant',
           fr: 'Cantique latin de l’Avent, chanté hors de la liturgie, qui paraphrase les grandes antiennes « Ô » du Magnificat.' }]
          .concat(EMMANUEL.map(function (s) { return texte(s, EMMANUEL_REFRAIN); }))),

      /* ---------------- Carême et Passion (phase 8) ---------------- */
      chant('attende-domine', CAREME, 'Atténde, Dómine', 'Attende, Domine',
        'Carême ; salut du Saint-Sacrement',
        refrainEtStrophes(ATTENDE, ATTENDE_VERSETS)),
      chant('media-vita', CAREME, 'Média vita', 'Media vita',
        'Carême',
        [{ type: 'rubrique', niveau: 'usage_courant',
           fr: 'Répons ancien du temps du Carême ; le Missel et le Bréviaire romains ne le prescrivent pas.' },
         texte({ la: 'Média vita in morte sumus : quem quǽrimus adiutórem, nisi te, Dómine ? qui pro peccátis nostris iuste irásceris : Sancte Deus, Sancte fortis, Sancte miséricors Salvátor, amáræ morti ne tradas nos.',
                 fr: 'Au milieu de la vie, nous sommes dans la mort : quel secours chercherons-nous, sinon vous, Seigneur, qui êtes justement irrité à cause de nos péchés ? Dieu saint, Dieu fort, Sauveur saint et miséricordieux, ne nous livrez pas à la mort amère.' }),
         { type: 'texte', signe: 'versicule', la: 'In te speravérunt patres nostri ; speravérunt, et liberásti eos.',
           fr: 'En vous nos pères ont espéré ; ils ont espéré, et vous les avez délivrés.' },
         reprise(MEDIA_VITA_REPRISE),
         { type: 'texte', signe: 'versicule', la: 'Ad te clamavérunt patres nostri ; clamavérunt, et non sunt confúsi.',
           fr: 'Vers vous nos pères ont crié ; ils ont crié, et ils n’ont pas été confondus.' },
         reprise(MEDIA_VITA_REPRISE),
         { type: 'texte', la: 'Glória Patri, et Fílio, et Spirítui Sancto.',
           fr: 'Gloire au Père, et au Fils, et au Saint-Esprit.' },
         reprise(MEDIA_VITA_REPRISE)]),
      chant('ubi-caritas', CAREME, 'Ubi cáritas', 'Ubi caritas',
        'Jeudi saint, au lavement des pieds',
        [texte(UBI_CARITAS), texte(UBI_CARITAS_VERSETS[0]), reprise(UBI_CARITAS),
         texte(UBI_CARITAS_VERSETS[1]), reprise(UBI_CARITAS), texte(UBI_CARITAS_VERSETS[2], AMEN)]),
      chant('o-redemptor', CAREME, 'O Redémptor', 'O Redemptor',
        'Jeudi saint, messe chrismale, procession des saintes huiles',
        refrainEtStrophes(O_REDEMPTOR, O_REDEMPTOR_STROPHES)),
      chant('vexilla-regis', CAREME, 'Vexílla Regis', 'Vexilla Regis',
        'Temps de la Passion, hymne des vêpres',
        strophes(VEXILLA_REGIS, AMEN)),
      chant('o-vos-omnes', CAREME, 'O vos omnes', 'O vos omnes',
        'Samedi saint, répons de l’office des Ténèbres',
        [texte({ la: 'O vos omnes, qui transítis per viam, atténdite, et vidéte : Si est dolor símilis sicut dolor meus.',
                 fr: 'Ô vous tous qui passez par le chemin, regardez et voyez s’il est une douleur semblable à ma douleur.' }),
         { type: 'texte', signe: 'versicule', la: 'Atténdite, univérsi pópuli, et vidéte dolórem meum.', fr: 'Regardez, vous tous, peuples, et voyez ma douleur.' },
         reprise({ la: 'Si est dolor símilis sicut dolor meus.', fr: 'S’il est une douleur semblable à ma douleur.' })]),

      /* ---------------- Temps pascal et Pentecôte (phase 8) ---------------- */
      chant('victimae-paschali', PAQUES, 'Víctimæ pascháli laudes', 'Victimæ paschali laudes',
        'Pâques et son octave, séquence de la messe',
        strophes(VICTIMAE, AMEN_ALLELUIA)),
      chant('veni-creator', PAQUES, 'Veni, Creátor', 'Veni, Creator',
        'Pentecôte, vêpres et tierce',
        [{ type: 'rubrique', niveau: 'rubrique', fr: 'On se met à genoux pendant la première strophe.' }]
          .concat(strophes(VENI_CREATOR, AMEN))),
      chant('confirma-hoc', PAQUES, 'Confírma hoc, Deus', 'Confirma hoc, Deus',
        'Confirmation, après l’onction du saint chrême',
        [texte(CONFIRMA), texte(GLORIA_PATRI), texte(SICUT_ERAT), reprise(CONFIRMA)]),

      /* ---------------- Office divin (phase 8) ---------------- */
      chant('magnificat', OFFICE, 'Magníficat', 'Magnificat',
        'Vêpres, cantique de la Sainte Vierge ; huitième ton, terminaison G',
        [{ type: 'rubrique', niveau: 'rubrique',
           fr: 'On le chante debout, entre l’antienne du jour et sa reprise, et l’on se signe au premier verset. Les deux premiers versets sont notés ; les autres se chantent sur la mélodie du second.' }]
          .concat(MAGNIFICAT.map(function (s) { return texte(s); }))),
      chant('lucis-creator', OFFICE, 'Lucis Creátor óptime', 'Lucis Creator optime',
        'Dimanche, hymne des vêpres',
        strophes(LUCIS_CREATOR, AMEN)),
      chant('iam-sol-recedit', OFFICE, 'Iam sol recédit ígneus', 'Iam sol recedit igneus',
        'Samedi, hymne des vêpres',
        strophes(IAM_SOL, AMEN)),
      chant('iesu-decus-angelicum', OFFICE, 'Iesu, decus angélicum', 'Iesu, decus angelicum',
        'Saint Nom de Jésus, hymne des laudes',
        strophes(IESU_DECUS, AMEN)),

      /* ---------------- Prières chantées (phase 8) ---------------- */
      chant('sancte-michael', PRIERES, 'Sancte Míchael Archángele', 'Sancte Michael Archangele',
        'Prière de Léon XIII, dite après la messe basse ; mélodie des Cantus varii franciscains (1902)',
        [texte(SANCTE_MICHAEL)]),
      chant('da-pacem', PRIERES, 'Da pacem, Dómine', 'Da pacem, Domine',
        'Pour la paix ; salut du Saint-Sacrement',
        [texte(DA_PACEM)])
    ]
  };
})();
