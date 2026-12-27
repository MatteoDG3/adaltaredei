/* =========================================================================
   paroles.js — Paroles des chants à plusieurs voix, à lire sans la partition
   -------------------------------------------------------------------------
   Définit PAROLES_CHANTS : pour chaque chant de js/chants/autres.js qui a une
   partition à plusieurs voix, son texte entier, strophe par strophe, montré
   par les affichages « Texte », « Latin et français » et « Latin seul »
   (js/chants.js). La partition garde les paroles écrites sous ses notes
   (js/polyphonie/chants.js, lignes w:) : une correction se fait des deux
   côtés ; outils/verifier-chants.js signale un mot absent de la partition.

   Une strophe :
     titre    facultatif : ligne au-dessus de la strophe (« Refrain »)
     numero   facultatif : numéro du couplet
     fr       chant en français : le texte
     la, fr   chant en latin : le texte et sa traduction, ligne pour ligne
     couplet  à la place de fr : numéro d'un couplet déjà écrit sous la
              partition (élément « paroles » de js/chants/autres.js), repris ici

   Le latin suit l'orthographe du site (i, accents), les reprises d'un même
   vers sont notées (bis). Vouvoiement dans les traductions.
   ========================================================================= */

var PAROLES_CHANTS = {

  'venez-divin-messie': [
    { titre: 'Refrain', fr: 'Venez, divin Messie,\nNous rendre espoir et nous sauver !\nVous êtes notre vie !\nVenez, venez, venez !' },
    { numero: 1, fr: 'Ô Fils de Dieu, ne tardez pas,\nPar votre Corps donnez la joie\nÀ notre monde en désarroi.\nRedites-nous encore\nDe quel amour vous nous aimez ;\nTant d’hommes vous ignorent !\nVenez, venez, venez !' },
    { couplet: 2 },
    { couplet: 3 }
  ],

  'venez-tous-accourez': [
    { numero: 1, fr: 'Tout le ciel s’emplit d’une joie nouvelle ;\nOn entend la nuit dire la merveille.\nFête sans pareille ;\nLe Sauveur est né ;\nL’Enfant Dieu nous est donné !' },
    { titre: 'Refrain', fr: 'Venez tous, accourez, à la crèche, venez adorer,\nCar l’enfant qui y est couché est le Roi du Ciel.\nIl vient pour nous sauver de la mort et du péché,\nCar Il vient pour nous emmener vers la Vie éternelle !' },
    { numero: 2, fr: 'Le Seigneur paraît, Verbe de lumière ;\nL’univers connaît la bonté du Père.\nDieu sur notre terre\nVient tracer la voie\nOù chemineront nos pas !' },
    { numero: 3, fr: 'Avec les bergers, avec tous les sages,\nC’est le monde entier qui vers Lui s’engage\nPour voir le visage\nDe l’Amour vivant\nQui pour nous s’est fait enfant !' },
    { numero: 4, fr: 'Gloire à Jésus Christ, Gloire au Fils du Père ;\nGloire à son Esprit dont l’Amour éclaire\nL’éclatant mystère\nQui remplit le Ciel ;\nGloire à l’Homme Dieu, Noël !' }
  ],

  'la-marche-des-rois': [
    { fr: 'De bon matin, j’ai rencontré le train\nDe trois grands rois qui allaient en voyage,\nDe bon matin, j’ai rencontré le train\nDe trois grands rois dessus le grand chemin.\nVenaient d’abord des gardes du corps,\nDes gens armés avec trente petits pages,\nVenaient d’abord des gardes du corps,\nDes gens armés dessus leurs justaucorps.' },
    { fr: 'Puis sur un char doré de toutes parts,\nOn voit trois rois modestes comme d’anges,\nPuis sur un char doré de toutes parts,\nTrois rois debout parmi les étendards.\nL’étoile luit et les rois conduit\nPar longs chemins devant une pauvre étable,\nL’étoile luit et les rois conduit\nPar longs chemins devant l’humble réduit.' },
    { fr: 'Au fils de Dieu qui naquit en ce lieu,\nIls viennent tous présenter leurs hommages,\nAu fils de Dieu qui naquit en ce lieu,\nIls viennent tous présenter leurs doux vœux.\nDe beaux présents, or, myrrhe et encens,\nIls vont offrir au Maître tant admirable,\nDe beaux présents, or, myrrhe et encens,\nIls vont offrir au bienheureux Enfant.' }
  ],

  'gaudete': [
    { titre: 'Refrain',
      la: 'Gaudéte, gaudéte, Christus est natus\nex María Vírgine, gaudéte.',
      fr: 'Réjouissez-vous, réjouissez-vous, le Christ\nest né de la Vierge Marie, réjouissez-vous.' },
    { numero: 1,
      la: 'Tempus adest grátiæ,\nhoc quod optabámus,\ncármina lætítiæ\ndevóte reddámus.',
      fr: 'Voici venu le temps de la grâce,\ncelui que nous désirions ;\nnos chants de joie,\noffrons-les avec dévotion.' },
    { numero: 2,
      la: 'Deus homo factus est\nnatúra miránte,\nmundus renovátus est\na Christo regnánte.',
      fr: 'Dieu s’est fait homme,\nà l’étonnement de la nature ;\nle monde a été renouvelé\npar le Christ qui règne.' },
    { numero: 3,
      la: 'Ezechiélis porta\nclausa pertransítur,\nunde lux est orta,\nsalus invenítur.',
      fr: 'La porte close d’Ézéchiel\nest franchie ;\nlà d’où s’est levée la lumière,\non trouve le salut.' },
    { numero: 4,
      la: 'Ergo nostra cóntio\npsallat iam in lustro,\nbenedícat Dómino,\nsalus Regi nostro.',
      fr: 'Que notre assemblée chante donc\nmaintenant dans la clarté ;\nqu’elle bénisse le Seigneur ;\nsalut à notre Roi !' }
  ],

  'minuit-chretiens': [
    { numero: 1, fr: 'Minuit, chrétiens, c’est l’heure solennelle\nOù l’Homme-Dieu descendit jusqu’à nous,\nPour effacer la tache originelle\nEt de son Père arrêter le courroux.\nLe monde entier tressaille d’espérance\nÀ cette nuit qui lui donne un Sauveur.\nPeuple, à genoux, attends ta délivrance.\nNoël ! Noël ! voici le Rédempteur ! (bis)' },
    { numero: 2, fr: 'De notre foi que la lumière ardente\nNous guide tous au berceau de l’enfant,\nComme autrefois une étoile brillante\nY conduisit les chefs de l’Orient.\nLe Roi des rois naît dans une humble crèche ;\nPuissants du jour, fiers de votre grandeur,\nÀ votre orgueil c’est de là qu’un Dieu prêche.\nCourbez vos fronts devant le Rédempteur ! (bis)' },
    { numero: 3, fr: 'Le Rédempteur a brisé toute entrave,\nLa terre est libre et le ciel est ouvert.\nIl voit un frère où n’était qu’un esclave ;\nL’amour unit ceux qu’enchaînait le fer.\nQui lui dira notre reconnaissance ?\nC’est pour nous tous qu’il naît, qu’il souffre et meurt.\nPeuple, debout ! Chante ta délivrance.\nNoël ! Noël ! chantons le Rédempteur ! (bis)' }
  ],

  'joseph-est-bien-marie': [
    { numero: 1, fr: 'Joseph est bien marié, (bis)\nÀ la fille de Jessé. (bis)\nC’était chose bien nouvelle\nQue d’être mère et pucelle,\nDieu y a bien opéré,\nJoseph est bien marié !' },
    { numero: 2, fr: 'Et quand ce vint au premier, (bis)\nQue Dieu nous voulut sauver, (bis)\nIl fit en terre descendre\nSon cher fils Jésus pour prendre\nEn Marie humanité,\nJoseph est bien marié !' },
    { numero: 3, fr: 'Quand Joseph eut aperçu (bis)\nQue Marie avoit conçu, (bis)\nIl lui dit : ma douce amie,\nCertes digne ne suis, mie,\nD’être à vous apparié,\nJoseph est bien marié !' },
    { numero: 4, fr: 'Mais Gabriel lui a dit : (bis)\nJoseph, tu es en crédit, (bis)\nCar ton épouse Marie\nEst grosse du fruit de vie,\nPar prophètes publié,\nJoseph est bien marié !' },
    { numero: 5, fr: 'Change donc ton pensement (bis)\nEt l’approches hardiment, (bis)\nCar par divine puissance\nTu es, durant son enfance,\nÀ le servir dédié,\nJoseph est bien marié !' },
    { numero: 6, fr: 'À Noël, sur la minuit, (bis)\nLa Vierge enfanta son fruit, (bis)\nSans lit, traversin ni couche,\nDe ce lieu elle ne bouge,\nOù son âme était lié,\nJoseph est bien marié !' }
  ],

  'entre-le-boeuf': [
    { numero: 1, fr: 'Entre le bœuf et l’âne gris\nDort, dort, dort le tout petit ;\nMille anges divins, mille séraphins\nVolent à l’entour de ce grand Dieu d’amour.' },
    { numero: 2, fr: 'Entre les pastoureaux jolis\nDort, dort, dort le tout petit ;\nMille anges divins, mille séraphins\nVolent à l’entour de ce grand Dieu d’amour.' },
    { numero: 3, fr: 'Entre les roses et les lys\nDort, dort, dort le tout petit ;\nMille anges divins, mille séraphins\nVolent à l’entour de ce grand Dieu d’amour.' },
    { numero: 4, fr: 'Entre les deux bras de Marie\nDort, dort, dort le tout petit ;\nMille anges divins, mille séraphins\nVolent à l’entour de ce grand Dieu d’amour.\nRoi des anges dort.' }
  ],

  'peuple-fidele': [
    { numero: 1, fr: 'Peuple fidèle,\nLe Seigneur t’appelle :\nC’est fête sur terre,\nLe Christ est né.\nViens à la crèche\nVoir le roi du monde.' },
    { titre: 'Refrain', fr: 'En lui viens reconnaître, (ter)\nTon Dieu, ton Sauveur.' },
    { numero: 2, fr: 'Verbe, Lumière,\nEt Splendeur du Père,\nIl naît d’une mère,\nPetit enfant.\nDieu véritable,\nLe Seigneur fait homme.' },
    { numero: 3, fr: 'Peuple, acclame,\nAvec tous les anges\nLe Maître des hommes\nQui vient chez toi.\nDieu qui se donne\nÀ tous ceux qu’il aime !' },
    { numero: 4, fr: 'Peuple fidèle,\nEn ce jour de fête,\nProclame la gloire\nDe ton Seigneur.\nDieu se fait homme\nPour montrer qu’il t’aime.' }
  ],

  'les-anges-dans-nos-campagnes': [
    { numero: 1, fr: 'Les anges dans nos campagnes\nOnt entonné l’hymne des cieux,\nEt l’écho de nos montagnes\nRedit ce chant mélodieux :' },
    { titre: 'Refrain', fr: 'Gloria in excelsis Deo !\nGloria in excelsis Deo !' },
    { numero: 2, fr: 'Bergers, quittez vos retraites,\nUnissez-vous à leurs concerts,\nEt que vos tendres musettes\nFassent retentir les airs !' }
  ],

  'douce-nuit': [
    { numero: 1, fr: 'Douce nuit, sainte nuit !\nDans les cieux, l’astre luit.\nLe mystère annoncé s’accomplit.\nCet enfant, sur la paille endormi,\nC’est l’amour infini !\nC’est l’amour infini !' },
    { numero: 2, fr: 'Saint enfant, doux agneau !\nQu’il est grand ! Qu’il est beau !\nEntendez résonner les pipeaux\nDes bergers conduisant leurs troupeaux\nVers son humble berceau !\nVers son humble berceau !' },
    { numero: 3, fr: 'C’est vers nous qu’il accourt,\nEn un don sans retour !\nDe ce monde ignorant de l’amour,\nOù commence aujourd’hui son séjour,\nQu’il soit Roi pour toujours !\nQu’il soit Roi pour toujours !' },
    { numero: 4, fr: 'Quel accueil pour un roi !\nPoint d’abri, point de toit !\nDans sa crèche il grelotte de froid.\nÔ pécheur, sans attendre la croix,\nJésus souffre pour toi !\nJésus souffre pour toi !' },
    { numero: 5, fr: 'Paix à tous ! Gloire au ciel !\nGloire au sein maternel,\nQui, pour nous, en ce jour de Noël,\nEnfanta le Sauveur éternel,\nQu’attendait Israël !\nQu’attendait Israël !' }
  ],

  'dans-une-etable-obscure': [
    { numero: 1, fr: 'Dans une étable obscure,\nSous le ciel étoilé,\nEt d’une Vierge pure,\nUn doux Sauveur est né :\nLe Seigneur Jésus-Christ est né dans une crèche\nQuand a sonné minuit.' },
    { numero: 2, fr: 'Tandis que les Rois mages,\nTandis que les bergers\nLui portent leurs hommages,\nOffrons-Lui nos baisers :\nLe Seigneur Jésus-Christ saura bien nous sourire\nEn cette heureuse nuit.' },
    { numero: 3, fr: 'Plein d’une foi profonde,\nLe monde est à genoux !\nFrêle Majesté blonde,\nÉtends les mains sur nous.\nÔ Jésus tout petit, Le monde entier T’acclame\nDans l’adorable nuit.' }
  ],

  'chanson-joyeuse-de-noel': [
    { numero: 1, fr: 'Le petit Jésus,\nSauveur adorable,\nLa nuit de Noël,\nNaquit dans l’étable ;\nDes bergers vinrent bientôt\nL’adorer dans son berceau,\nEt l’on vit trois mages\nOffrir pour hommages\nLa myrrhe, l’or et l’encens,\nAh ! quels beaux présents !\nCar Jésus, à leurs yeux,\nEst vraiment le roi des cieux !' },
    { titre: 'Refrain', fr: 'Les chœurs angéliques\nOnt chanté Noël !\nMêlons nos cantiques\nAux accents du ciel !\nNoël ! Noël ! Noël !\nChantons tous Noël !\nNoël ! Noël !\nChantons tous Noël !' },
    { fr: 'Le Dieu tout aimable\nEst né dans l’étable.\nGracieux et beau,\nGracieux et beau !\nSur la paille humide,\nCharmant et candide\nComme un doux agneau,\nComme un doux agneau.' },
    { numero: 2, fr: 'Le petit Jésus\nDisait le rosaire,\nPenché sur le cœur\nDe sa tendre mère ;\nC’est lui qui fit le Pater,\nLe divin Pater noster,\nEt sa voix bénie,\nSaluant Marie,\nDisait : Ave Maria,\nEt puis Gloria.\nIl faut donc chaque jour\nImiter ce Dieu d’amour.' },
    { titre: 'Refrain', fr: 'Les chœurs angéliques\nOnt chanté Noël !\nMêlons nos cantiques\nAux accents du ciel !\nNoël ! Noël ! Noël !\nChantons tous Noël !\nNoël ! Noël !\nChantons tous Noël !' },
    { fr: 'Allons, ma pauvre âme,\nQue l’amour t’enflamme,\nEt ne pleure plus,\nEt ne pleure plus !\nMarie est ta mère,\nEt ton nouveau père\nS’appelle Jésus,\nS’appelle Jésus.' },
    { titre: 'Refrain', fr: 'Les chœurs angéliques\nOnt chanté Noël !\nMêlons nos cantiques\nAux accents du ciel !\nNoël ! Noël ! Noël !\nChantons tous Noël !\nNoël ! Noël !\nChantons tous Noël !' }
  ],

  'iesu-salvator-mundi': [
    { la: 'Iesu, Salvátor mundi,\ntuis fámulis súbveni,\nquos pretióso sánguine redemísti.',
      fr: 'Jésus, Sauveur du monde,\nsecourez vos serviteurs,\nque vous avez rachetés par votre précieux sang.' }
  ],

  'iesu-rex-admirabilis': [
    { numero: 1,
      la: 'Iesu, Rex admirábilis\net triumphátor nóbilis,\ndulcédo ineffábilis,\ntotus desiderábilis.',
      fr: 'Jésus, Roi admirable\net noble vainqueur,\ndouceur ineffable,\ntout entier désirable.' },
    { numero: 2,
      la: 'Quando cor nostrum vísitas,\ntunc lucet ei véritas,\nmundi viléscit vánitas,\net intus fervet cáritas.',
      fr: 'Quand vous visitez notre cœur,\nalors la vérité brille pour lui,\nla vanité du monde perd son prix\net la charité brûle au-dedans.' },
    { numero: 3,
      la: 'Mane nobíscum, Dómine,\net nos illústra lúmine,\npulsa mentis calígine,\nmundum reple dulcédine.',
      fr: 'Demeurez avec nous, Seigneur,\net éclairez-nous de votre lumière ;\ndissipant les ténèbres de l’esprit,\nremplissez le monde de douceur.' },
    { numero: 4,
      la: 'Iesu, dulcédo córdium,\nfons vivus, lumen méntium,\nexcédens omne gáudium\net omne desidérium.',
      fr: 'Jésus, douceur des cœurs,\nsource vive, lumière des esprits,\nqui surpassez toute joie\net tout désir.' },
    { numero: 5,
      la: 'Iesum omnes agnóscite,\namórem eius póscite ;\nIesum ardénter quǽrite,\nquæréndo inardéscite.',
      fr: 'Reconnaissez tous Jésus,\ndemandez son amour ;\ncherchez Jésus avec ardeur,\nen le cherchant, enflammez-vous.' },
    { numero: 6,
      la: 'Te nostra, Iesu, vox sonet,\nnostri te mores éxprimant,\nte corda nostra díligant\net nunc et in perpétuum.',
      fr: 'Que notre voix vous chante, Jésus,\nque nos mœurs soient à votre image,\nque nos cœurs vous aiment\nmaintenant et à jamais.' }
  ],

  'a-toi-la-gloire': [
    { numero: 1, fr: 'À toi la gloire,\nÔ Ressuscité !\nÀ toi la victoire\nPour l’éternité !\nBrillant de lumière,\nL’ange est descendu,\nIl roule la pierre\nDu tombeau vaincu.' },
    { titre: 'Refrain', fr: 'À toi la gloire,\nÔ Ressuscité !\nÀ toi la victoire\nPour l’éternité !' },
    { numero: 2, fr: 'Vois-le paraître :\nC’est lui, c’est Jésus,\nTon Sauveur, ton Maître !\nOh ! ne doute plus ;\nSois dans l’allégresse,\nPeuple du Seigneur,\nEt redis sans cesse\nQue Christ est vainqueur !' },
    { numero: 3, fr: 'Craindrais-je encore ?\nIl vit à jamais,\nCelui que j’adore,\nLe Prince de paix ;\nIl est ma victoire,\nMon puissant soutien,\nMa vie et ma gloire ;\nNon, je ne crains rien !' }
  ],

  'vous-etes-dans-mon-ame': [
    { numero: 1, fr: 'Vous êtes dans mon âme,\nJésus, ô Roi des Cieux !\nMon cœur d’amour s’enflamme,\nAu comble de mes vœux !' },
    { titre: 'Refrain', fr: 'Jésus Eucharistie,\nÔ Fils de l’Éternel !\nPour moi dans l’humble hostie\nVous descendez du Ciel !' },
    { numero: 2, fr: 'Doux maître, je Vous donne\nMa foi, mon humble amour ;\nQue Votre main si bonne\nMe guide chaque jour.' },
    { numero: 3, fr: 'Mon âme est triste et lasse\nSans Votre bon secours,\nJ’implore Votre Grâce,\nRestez en moi toujours !' },
    { numero: 4, fr: 'Jésus, mon cœur Vous aime,\nGardez-lui sa ferveur,\nJésus, Bonté suprême,\nJésus, divin Sauveur !' }
  ],

  'dieu-seul-suffit': [
    { numero: 1, fr: 'Que rien ne te trouble, ô mon âme,\nQue rien ne t’épouvante, ô mon âme :\nDieu seul suffit.' },
    { numero: 2, fr: 'Dieu ne change pas, ô mon âme,\nLa patience obtient tout, ô mon âme :\nDieu seul suffit.' },
    { numero: 3, fr: 'Qui possède Dieu, ô mon âme,\nNe manque de rien, ô mon âme :\nDieu seul suffit.' }
  ],

  'anima-christi': [
    { titre: 'Refrain',
      la: 'Ánima Christi, sanctífica me.\nCorpus Christi, salva me.\nSanguis Christi, inébria me.\nAqua láteris Christi, lava me.',
      fr: 'Âme de Jésus-Christ, sanctifiez-moi.\nCorps de Jésus-Christ, sauvez-moi.\nSang de Jésus-Christ, enivrez-moi.\nEau du côté de Jésus, purifiez-moi.' },
    { numero: 1,
      la: 'Pássio Christi, confórta me.\nO bone Iesu, exáudi me.\nIntra vúlnera tua abscónde me.',
      fr: 'Passion de Jésus, fortifiez-moi.\nÔ bon Jésus, exaucez-moi.\nDans vos saintes plaies, cachez-moi.' },
    { numero: 2,
      la: 'Ne permíttas a te me separári.\nAb hoste malígno defénde me.\nIn hora mortis meæ voca me.',
      fr: 'D’être séparé de vous, préservez-moi.\nDu malin esprit, défendez-moi.\nÀ l’heure de ma mort, appelez-moi.' },
    { numero: 3,
      la: 'Et iube me veníre ad te,\nut cum Sanctis tuis laudem te\nper infiníta sǽcula sæculórum. Amen.',
      fr: 'De venir à vous, commandez-moi,\nparmi vos saints admettez-moi, afin que je vous loue\ndans les siècles sans fin. Ainsi soit-il.' }
  ],

  'hymne-des-cherubins': [
    { numero: 1, fr: 'Nous qui dans ce mystère\nReprésentons les chérubins, (bis)' },
    { numero: 2, fr: 'Chantons l’hymne trois fois sainte\nÀ la bienheureuse Trinité, (bis)' },
    { numero: 3, fr: 'Déposons tout souci du monde. (ter)' },
    { numero: 4, fr: 'Allons à la rencontre\nDe notre Roi de gloire. (bis)' }
  ],

  'je-n-ai-d-autre-desir': [
    { numero: 1, fr: 'Je n’ai d’autre désir\nQue de t’appartenir,\nÊtre à toi pour toujours\nEt livré à l’amour.\nJe n’ai d’autre désir\nQue de t’appartenir.' },
    { couplet: 2 },
    { couplet: 3 },
    { couplet: 4 }
  ],

  'chez-nous-soyez-reine': [
    { titre: 'Refrain', fr: 'Chez nous, soyez Reine, nous sommes à vous,\nRégnez en souveraine chez nous, chez nous.\nSoyez la Madone qu’on prie à genoux,\nQui sourit et pardonne, chez nous, chez nous.' },
    { numero: 1, fr: 'Salut, brillante étoile\nQui nous montrez les cieux ;\nPar vous Dieu se dévoile,\nJetez sur nous les yeux.' },
    { numero: 2, fr: 'Brisez, Reine bénie,\nLes chaînes du pécheur ;\nPortez lumière et vie\nDans l’ombre de son cœur.' },
    { numero: 3, fr: 'Vous êtes notre Mère :\nDaignez à votre Fils\nOffrir l’humble prière\nDe vos enfants chéris.' },
    { numero: 4, fr: 'Gardez, ô Vierge pure,\nÔ cœur doux entre tous,\nNos âmes sans souillure,\nNos cœurs vaillants et doux.' },
    { numero: 5, fr: 'Que notre chaste vie\nSoit digne des élus.\nNotre âme un jour ravie\nAu ciel verra Jésus.' }
  ],

  'je-mets-ma-confiance': [
    { numero: 1, fr: 'Je mets ma confiance, Vierge, en votre secours,\nServez-moi de défense, prenez soin de mes jours :\nEt quand ma dernière heure viendra fixer mon sort,\nObtenez que je meure de la plus sainte mort.' },
    { couplet: 2 },
    { couplet: 3 },
    { couplet: 4 }
  ],

  'o-mere-bien-aimee': [
    { fr: 'Ô Mère bien-aimée, malgré ma petitesse,\nComme toi, je possède en moi le Tout-Puissant.\nEt je ne tremble pas en voyant ma faiblesse :\nLe trésor de la mère appartient à l’enfant.' },
    { fr: 'Et je suis ton enfant, ô ma mère chérie,\nTes vertus, ton amour, ne sont-ils pas à moi ?\nAussi lorsqu’en mon cœur descend la blanche hostie,\nJésus, ton doux Agneau, croit reposer en toi.' }
  ],

  'o-clemens-maria': [
    { titre: 'Refrain',
      la: 'O clemens, o pia, o dulcis Virgo María,\nvita, dulcédo et spes nostra, salve !',
      fr: 'Ô clémente, ô miséricordieuse, ô douce Vierge Marie,\nnotre vie, notre douceur et notre espérance, salut !' },
    { numero: 1, fr: 'Salut, ô Reine des anges,\nÔ toi l’Épouse immaculée,\nSalut, sainte Mère de Dieu,\nÔ Marie, terre sainte où fleurit la promesse.\nEn ton sein, le Seigneur a pris chair.\nSainte Vierge Marie, intercède pour nous,\nToi qui es le secours et l’abri des pécheurs.' },
    { numero: 2, fr: 'Réjouis-toi, ô Marie,\nPar toi le salut est venu,\nExulte de joie dans l’Esprit,\nToi la tour de David et la porte du ciel\nD’où jaillit la lumière du Christ.\nIllumine nos vies, toi l’étoile qui brille\nAu-dessus de la mer, au milieu des tempêtes.' },
    { numero: 3, fr: 'Ô Cœur de Marie doux et humble,\nÔ Cœur transpercé de douleur,\nÔ Cœur exalté dans les cieux,\nObtiens-nous cette grâce d’aimer sans retour,\nDe savoir nous donner pour toujours.\nQue sans fin, nous ayons Dieu au cœur.\nÔ Marie, voici notre désir, le souhait de nos âmes.' },
    { numero: 4, fr: 'Ô Vierge vêtue de soleil,\nÔ Vierge couronnée d’étoiles,\nÔ Vierge élevée dans la gloire,\nÀ genoux, je t’implore, ô Marie,\nAide-moi à servir mon Sauveur comme toi.\nCar je t’aime, ô Jésus, mon Seigneur et mon roi,\nEt je veux par Marie te faire don de ma vie.' },
    { titre: 'Conclusion',
      la: 'O clemens, o pia, o dulcis, María !',
      fr: 'Ô clémente, ô miséricordieuse, ô douce, Marie !' }
  ],

  'dieu-nous-te-louons': [
    { titre: 'Refrain', fr: 'Dieu, nous te louons,\nSeigneur, nous t’acclamons\nDans l’immense cortège de tous les saints !' },
    { numero: 1, fr: 'Par les apôtres qui portèrent ta parole de vérité,\nPar les martyrs emplis de force dont la foi n’a pas chancelé.' },
    { couplet: 2 },
    { couplet: 3 },
    { couplet: 4 },
    { couplet: 5 },
    { couplet: 6 },
    { couplet: 7 }
  ],

  'aujourd-hui-est-jour-de-fete': [
    { titre: 'Refrain', fr: 'Aujourd’hui est jour de fête,\nGrande joie au cœur de Dieu !\nAvançons pleins d’allégresse,\nAcclamons le Roi des cieux !' },
    { numero: 1, fr: 'Tous les saints de notre Église\nRendent gloire au Dieu vivant :\nLeurs louanges, leurs musiques,\nPortent jusqu’à lui nos chants.' },
    { numero: 2, fr: 'L’univers exulte et danse\nEn l’honneur du Dieu Très-Haut,\nQuand il voit la foule immense\nProsternée devant l’Agneau.' }
  ],

  'mystere-du-calvaire': [
    { numero: 1, fr: 'Mystère du Calvaire,\nScandale de la Croix :\nLe Maître de la terre,\nEsclave sur ce bois !\nVictime dérisoire,\nToi seul es le Sauveur,\nToi seul, le Roi de gloire,\nAu rang des malfaiteurs.' },
    { numero: 2, fr: 'Tu sais combien les hommes\nIgnorent ce qu’ils font.\nTu n’as jugé personne,\nTu donnes ton pardon,\nPartout des pauvres pleurent,\nPartout on fait souffrir,\nPitié pour ceux qui meurent\nEt ceux qui font mourir.' },
    { numero: 3, fr: 'Afin que vienne l’heure\nPromise à toute chair,\nSeigneur, ta Croix demeure\nDressée sur l’univers,\nSommet de notre terre\nOù meurt la mort vaincue,\nOù Dieu se montre Père\nEn nous donnant Jésus.' }
  ],

  'viens-remplir-de-ton-feu': [
    { titre: 'Refrain', fr: 'Viens, Esprit Saint, t’emparer de mon cœur,\nViens remplir de ton feu mon âme, ô mon Dieu.\nFais descendre du ciel un rayon de ta grâce\nEt que brille sur moi la lumière de ta gloire.' },
    { titre: 'Contre-chant 1', fr: 'Viens, Esprit Saint, au profond de nos âmes,\nFais de nous la demeure du Père et du Fils,\nÔ puissance éternelle et sagesse de Dieu,\nViens guérir nos blessures et répandre ton amour.' },
    { titre: 'Contre-chant 2', fr: 'Viens combler nos cœurs de ta joie,\nToi le don du Père et du Fils.\nGarde-nous, Seigneur, à l’ombre de tes ailes,\nEsprit Saint Paraclet, sanctifie ton Église,\nOuvre-nous le chemin du Royaume des cieux.' }
  ],

  'le-royaume-est-proche': [
    { titre: 'Refrain', fr: 'Le Royaume est proche,\nQue l’Esprit descende,\nEt que se répande\nL’amour dans le monde.' },
    { numero: 1, fr: 'Le monde a soif du Dieu vivant.\nIl trouvera sa paix\nDans les plaies de son Seigneur.\nLaissez-vous plonger dans la mort\nEt la résurrection du Christ.\nLui seul est votre Dieu et votre Roi.\nAdorez-Le !\nVeni, Sancte Spiritus,\nVeni, veni, Sancte Spiritus !' },
    { numero: 2, fr: 'Que vienne ici l’Esprit de vie\nEt qu’il répande en vous\nSes dons en plénitude !\nNul ne peut entrer dans le Royaume\nS’il ne renaît de l’eau et de l’Esprit\nEt s’il ne croit en Jésus Christ.' },
    { numero: 3, fr: 'Soyez marqués du don de Dieu,\nLe Saint-Esprit,\nSagesse et puissance de Dieu.\nIl est votre Force, votre Science\nEt votre Intelligence.\nPar lui vous recevrez Conseil et Piété\nEt le don de Crainte !' },
    { numero: 4, fr: 'Ouvrez vos cœurs aux Écritures\nEt qu’à jamais la voix du Père\nEn vous résonne :\n« Je suis ton Seigneur et ton Dieu.\nEn toi, je mets tout mon amour.\nN’éteins pas la flamme de l’Esprit\nDont je te marque. »' },
    { numero: 5, fr: '« Approche-toi, ô mon enfant.\nNe crains pas !\nJe vais oindre ton front de l’huile sainte.\nComme une colombe, mon Esprit\nDéploie sur toi ses ailes.\nPar lui, je te consacre\nPrêtre, prophète et roi. »' },
    { numero: 6, fr: '« Il vous faut naître de l’Esprit\nPour devenir des Fils de la Lumière.\nAllez maintenant dire par le monde\nQue je suis vivant.\nAllez et proclamez l’Évangile\nParmi les nations ! »' }
  ],

  'la-sagesse-a-dresse-une-table': [
    { titre: 'Refrain', fr: 'La Sagesse a dressé une table,\nElle invite les hommes au festin.\nVenez au banquet du Fils de l’Homme,\nMangez et buvez la Pâque de Dieu.' },
    { numero: 1, fr: 'Je bénirai le Seigneur en tout temps,\nSa louange est sans cesse à mes lèvres.\nEn Dieu mon âme trouve sa gloire,\nQue les pauvres m’entendent et soient en fête !' },
    { numero: 2, fr: 'Proclamez avec moi que le Seigneur est grand,\nExaltons tous ensemble son Nom !\nJ’ai cherché le Seigneur et il m’a répondu,\nDe toutes mes terreurs Il m’a délivré.' },
    { numero: 3, fr: 'Tournez-vous vers le Seigneur et vous serez illuminés,\nVotre visage ne sera pas couvert de honte.\nUn pauvre a crié, et Dieu a entendu,\nLe Seigneur l’a sauvé de toutes ses angoisses.' },
    { numero: 4, fr: 'L’ange du Seigneur a établi son camp,\nIl entoure et délivre ceux qui le craignent.\nGoûtez et voyez que le Seigneur est doux,\nBienheureux l’homme qui trouve en Lui son abri !' },
    { couplet: 5 },
    { couplet: 6 },
    { couplet: 7 },
    { couplet: 8 },
    { couplet: 9 },
    { couplet: 10 },
    { couplet: 11 },
    { couplet: 12 }
  ],

  'transformation': [
    { titre: 'Refrain', fr: 'Par amour, ô Jésus, tu te donnes tout entier ;\nDans cet amour, tu viens me transformer.\nMême la mort fait place à la vie ;\nEn moi se lève ta Résurrection.' },
    { titre: 'Contre-chant 1', fr: 'Fais-nous devenir, Seigneur, des hommes de la vérité et du droit,\nDes hommes de bonté, des hommes du pardon,\nRayonnants de ta miséricorde.' },
    { titre: 'Contre-chant 2', fr: 'Qui pourrait bien nous sauver, Seigneur ?\nQui pourrait bien nous sauver, sinon l’amour ?\nSinon toi, mon Dieu qui es Amour ?' }
  ],

  'dieu-eternel-et-bon': [
    { numero: 1, fr: 'Dieu éternel et bon, nous nous approchons\nDe tes saints mystères,\nSacrement de la nouvelle Alliance\nScellée par Jésus, ton Fils,\nSauveur de tous les hommes,\nOffert sur la Croix en sacrifice.' },
    { numero: 2, fr: 'Toi, médecin de vie, garde-nous du mal,\nGuéris nos blessures.\nNe nous juge pas selon nos fautes.\nMais dis seulement un mot\nAux serviteurs indignes,\nInsuffle en eux ton Esprit de Vie.' },
    { numero: 3, fr: 'Toi, source de l’amour, purifie nos cœurs,\nAbreuve nos âmes\nAu torrent de la vie éternelle.\nApaise nos soifs, Seigneur,\nConsole nos tristesses :\nVoici l’heure où tu répands ta grâce.' },
    { numero: 4, fr: 'Toi, l’astre sur nos routes, illumine nos yeux,\nSois notre guide\nPour que nous soyons de vrais disciples.\nLumière du monde, éclaire-nous\nDans nos ténèbres,\nConduis tes enfants jusqu’au Royaume.' },
    { numero: 5, fr: 'Ô Roi de tous les rois, Père tendre\nQui accueille les pauvres,\nRevêts-nous du Christ ton Fils unique.\nNous t’en supplions, Seigneur,\nPour le Festin de Noces\nVêts-nous d’une robe de lumière.' },
    { numero: 6, fr: 'Ô Père très aimant, à toi la louange\nDans tous les siècles,\nPour l’Agneau vainqueur qui ressuscite.\nSon Corps immolé sur ton autel\nVa prendre place :\nMystère de foi pour ton Église.' },
    { numero: 7, fr: 'Que cette communion à ton Corps, ton Sang\nNourrisse ma vie,\nÔ Seigneur Jésus né de Marie.\nFais-moi membre de ton Corps,\nDécouvre-moi le Père,\nSous le voile saint du pain des anges.' }
  ],

  'chercher-avec-toi-marie': [
    { titre: 'Refrain', fr: 'Chercher avec toi dans nos vies\nLes pas de Dieu, Vierge Marie.\nPar toi accueillir aujourd’hui\nLe don de Dieu, Vierge Marie.' },
    { numero: 1, fr: 'Puisque tu chantes avec nous\nMagnificat, Vierge Marie,\nPermets la Pâque sur nos pas,\nNous ferons tout ce qu’il dira.' },
    { numero: 2, fr: 'Puisque tu souffres avec nous\nGethsémani, Vierge Marie,\nSoutiens nos croix de l’aujourd’hui,\nEntre tes mains voici ma vie.' },
    { numero: 3, fr: 'Puisque tu demeures avec nous\nPour l’Angélus, Vierge Marie,\nGuide nos pas dans l’inconnu,\nCar tu es celle qui a cru.' }
  ],

  'ave-maria-de-fatima': [
    { numero: 1, fr: 'Dans la lande claire\nSous un arbrisseau\nLa Dame en lumière\nParle aux pastoureaux.' },
    { titre: 'Refrain', fr: 'Ave, ave, ave Maria !\nAve, ave, ave Maria !' },
    { couplet: 2 },
    { couplet: 3 },
    { couplet: 4 },
    { couplet: 5 },
    { couplet: 6 },
    { couplet: 7 },
    { couplet: 8 },
    { couplet: 9 }
  ],

  'peuple-de-dieu': [
    { titre: 'Refrain', fr: 'Peuple de Dieu, cité de l’Emmanuel,\nPeuple de Dieu, sauvé dans le sang du Christ,\nPeuple de baptisés, Église du Seigneur,\nLouange à toi !' },
    { numero: 1, fr: 'Peuple choisi pour être ami de Dieu,\nRappelle-toi l’alliance avec Moïse,\nEt la promesse faite à ceux qui croient\nDans le Seigneur.' },
    { numero: 2, fr: 'Peuple choisi pour être ami de Dieu,\nRappelle-toi l’annonce du Baptiste :\n« Dieu va venir, prépare le chemin,\nChange ton cœur ! »' },
    { numero: 3, fr: 'Peuple choisi pour être ami de Dieu,\nRappelle-toi Marie comblée de grâce,\nHumble servante nous montrant sa foi\nDans l’Éternel.' },
    { numero: 4, fr: 'Peuple choisi pour être ami de Dieu,\nRappelle-toi le temps de sa visite,\nChez les plus pauvres vient le Fils de Dieu\nPour te sauver.' },
    { numero: 5, fr: 'Peuple choisi pour être ami de Dieu,\nRappelle-toi la croix du Fils unique :\nDans sa tendresse Dieu nous a sauvés\nEn Jésus Christ.' },
    { numero: 6, fr: 'Peuple choisi pour être ami de Dieu,\nRappelle-toi le Christ et l’Évangile :\n« Restez en moi, vivez de mon amour ! »\nDit le Seigneur.' },
    { numero: 7, fr: 'Peuple choisi pour être ami de Dieu,\nRappelle-toi l’Église du silence :\nÀ son exemple, fortifie ta foi\nDans le Seigneur !' },
    { numero: 8, fr: 'Peuple choisi pour être ami de Dieu,\nRappelle-toi l’effort de ceux qui luttent\nPour plus d’amour, de paix, de charité\nDans l’univers.' },
    { couplet: 9 }
  ],

  'dieu-est-a-l-oeuvre': [
    { numero: 1, fr: 'Dieu est à l’œuvre en cet âge,\nCes temps sont les derniers.\nDieu est à l’œuvre en cet âge,\nSon jour va se lever.\nNe doutons pas du Jour qui vient,\nLa nuit touche à sa fin,\nEt l’éclat du Seigneur remplira l’univers\nMieux que l’eau ne couvre les mers !' },
    { numero: 2, fr: 'Quelle est la tâche des hommes\nQue Dieu vient rassembler,\nAfin de bâtir le Royaume\nDu prince de la Paix ?\nQue peut-on faire\nPour hâter ce jour tant espéré,\nOù l’éclat du Seigneur remplira l’univers\nMieux que l’eau ne couvre les mers !' },
    { numero: 3, fr: 'Pour que ce jour ne nous perde,\nCe jour comme un voleur,\nNe dormons pas aux ténèbres,\nVeillons dans le Seigneur.\nComme l’éclair part du Levant\nEt va jusqu’au couchant,\nIl viendra dans sa gloire au-dessus des nuées,\nLe Seigneur qui est Dieu d’amour.' },
    { numero: 4, fr: 'Que notre marche s’éclaire\nAu signe de Jésus !\nLui seul peut sauver notre terre\nOù l’homme n’aime plus.\nIl faut défendre l’exploité,\nOuvrir au prisonnier,\nEt l’éclat du Seigneur remplira l’univers\nMieux que l’eau ne couvre les mers !' },
    { numero: 5, fr: 'Dieu est amour pour son peuple,\nIl aime pardonner.\nDieu est amour pour son peuple,\nIl veut sa liberté.\nNe doutons pas du Jour qui vient,\nLa nuit touche à sa fin.\nDéchirons notre cœur, revenons au Seigneur,\nCar il est le Dieu qui revient !' }
  ],

  'ecoute-la-voix-du-seigneur': [
    { numero: 1, fr: 'Écoute la voix du Seigneur,\nPrête l’oreille de ton cœur.\nQui que tu sois, ton Dieu t’appelle,\nQui que tu sois, il est ton père.' },
    { titre: 'Refrain', fr: 'Toi qui aimes la vie,\nÔ toi qui veux le bonheur,\nRéponds en fidèle ouvrier\nDe sa très douce volonté.\nRéponds en fidèle ouvrier\nDe l’Évangile et de sa paix.' },
    { couplet: 2 },
    { couplet: 3 },
    { couplet: 4 },
    { couplet: 5 }
  ],

  'mon-chant-d-aujourd-hui': [
    { numero: 1, fr: 'Ma vie n’est qu’un instant,\nUne heure passagère.\nMa vie n’est qu’un seul jour\nQui m’échappe et qui fuit.\nTu le sais, ô mon Dieu !\nPour t’aimer sur la terre,\nJe n’ai rien qu’aujourd’hui !\nJe n’ai rien qu’aujourd’hui !\nRien qu’aujourd’hui ! Rien qu’aujourd’hui !' },
    { numero: 2, fr: 'Oh ! Je t’aime, Jésus !\nVers Toi, mon âme aspire.\nPour un jour seulement\nReste mon doux appui.\nViens régner dans mon cœur,\nDonne-moi ton sourire,\nRien que pour aujourd’hui !\nRien que pour aujourd’hui !\nRien qu’aujourd’hui ! Rien qu’aujourd’hui !' },
    { numero: 3, fr: 'Que m’importe, Seigneur,\nSi l’avenir est sombre ?\nTe prier pour demain,\nOh non, je ne le puis !…\nConserve mon cœur pur,\nCouvre-moi de ton ombre,\nRien que pour aujourd’hui !\nRien que pour aujourd’hui !\nRien qu’aujourd’hui ! Rien qu’aujourd’hui !' },
    { numero: 4, fr: 'Si je songe à demain,\nJe crains mon inconstance.\nJe sens naître en mon cœur\nLa tristesse et l’ennui.\nMais je veux bien, mon Dieu,\nL’épreuve, la souffrance,\nRien que pour aujourd’hui !\nRien que pour aujourd’hui !\nRien qu’aujourd’hui ! Rien qu’aujourd’hui !' }
  ],

  'la-voix-du-bien-aime': [
    { numero: 1, fr: 'Le voici, Il se tient derrière la fenêtre,\nIl regarde, me fait entrer dans la maison du vin,\nSa bannière sur moi, c’est l’Amour !\nCar l’hiver est passé, la pluie déjà s’en est allée !\nLes grenadiers et les vignes en fleurs exhalent leurs parfums !' },
    { numero: 2, fr: 'Dans la nuit, j’ai cherché Celui que mon cœur a choisi,\nJe l’ai saisi et ne l’ai pas lâché,\nJe sais que mon bonheur, c’est Lui !\nDans les lieux escarpés, toujours du regard Il me suit !\nIl est pour moi une branche d’henné des vignes d’Enguédi !' },
    { numero: 3, fr: 'Dans la nuit je dormais, mais mon cœur était réveillé :\nC’est la voix du Bien-aimé qui heurte,\nDu désert mon âme tressaille…\nÀ mon ombre regarde les sources coulant du Liban,\nDans ce jardin de myrrhe et de safran, céleste Jérusalem !' }
  ],

  'j-espere-en-silence': [
    { titre: 'Refrain', fr: 'J’espère en silence ton salut, Seigneur.\nJ’élève mon âme vers Toi, mon Dieu,\nSans fin je Te cherche.' },
    { numero: 1, fr: 'Quand tu te cachais au jardin, je t’ai cherché : « Où es-tu ? »\nTu avais peur de moi parce que tu étais nu.\nAlors je fis une tunique et t’en revêtis,\nEt à la descendance de la femme je confie ton salut.' },
    { numero: 2, fr: '« En Égypte j’ai vu ta misère, oh mon peuple !\nJ’ai entendu ton cri devant tes oppresseurs.\nJe suis descendu te délivrer de leur main. »\nJ’ai fendu la mer en deux et t’ai libéré.' },
    { numero: 3, fr: '« Que pourrais-je faire encore pour ma vigne ? »\nJe l’ai bêchée, j’en ai ôté les pierres, j’y ai planté du raisin de choix.\nJ’y ai bâti une tour de garde et creusé un pressoir.\nMaison d’Israël, c’est toi ma vigne, le plant que j’ai aimé.' },
    { numero: 4, fr: 'Tu m’étais infidèle, aussi je te conduirai au désert\nPour parler à ton cœur.\nJe te fiancerai à Moi pour toujours\nDans la tendresse et la miséricorde.' }
  ]

};
