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

  'misericordias-domini': [
    { titre: 'Refrain',
      la: 'Misericórdias Dómini in ætérnum cantábo.',
      fr: 'Je chanterai à jamais les miséricordes du Seigneur.' },
    { titre: 'Versets en latin', numero: 1,
      la: 'In generatiónem et generatiónem\nannuntiábo veritátem tuam.',
      fr: 'D’âge en âge\nj’annoncerai votre vérité.' },
    { numero: 2,
      la: 'Dómine, Deus virtútum,\nquis símilis tibi ?',
      fr: 'Seigneur, Dieu des armées,\nqui est semblable à vous ?' },
    { numero: 3,
      la: 'Benedíctus Dóminus in ætérnum :\nfiat, fiat.',
      fr: 'Béni soit le Seigneur à jamais :\nainsi soit-il, ainsi soit-il.' },
    { titre: 'Versets en français', numero: 1, fr: 'L’amour du Seigneur à jamais je le chante.' },
    { numero: 2, fr: 'D’âge en âge ma parole annonce ta fidélité.' },
    { numero: 3, fr: 'J’ai dit : l’amour est bâti à jamais.\nTu as aux cieux fondé ta vérité.' },
    { numero: 4, fr: 'Le Christ est mon amour.\nIl est toute ma vie.' }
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
  ]
};
