/* =========================================================================
   autres.js — Rubrique « Autres chants » de la page des Chants
   -------------------------------------------------------------------------
   Chants à plusieurs voix ou en français, repris des partitions des
   dossiers de chorale de l’utilisateur (accord des ayants droit, CLAUDE.md,
   droits sur les contenus) ou d’éditions libres de CPDL. Chacun montre sa partition (élément « partition », pièce de
   js/polyphonie/chants.js) ; un couplet écrit sous la partition est un
   élément « paroles ». Format : js/chants/chants.js.
   ========================================================================= */

var CHANTS_AUTRES = {
  id: 'autres-chants',
  fr: 'Autres chants',
  chants: [
    {
      id: 'venez-divin-messie',
      groupe: 'Avent',
      fr: 'Venez, divin Messie',
      elements: [
        { type: 'partition', piece: 'venez-divin-messie' },
        { type: 'paroles', numero: 2, fr: "À Bethléem, les cieux chantaient\nQue le meilleur de vos bienfaits\nC’était le don de votre paix.\nLe monde la dédaigne :\nPartout les cœurs sont divisés !\nQu’arrive votre règne !\nVenez, venez, venez !" },
        { type: 'paroles', numero: 3, fr: "Vous êtes né pour les pécheurs,\nQue votre grâce, ô Dieu Sauveur,\nDissipe en nous la nuit, la peur !\nSeigneur, que votre enfance\nNous fasse vivre en la clarté,\nSoyez la délivrance,\nVenez, venez, venez !" }
      ]
    },    {
      id: 'venez-tous-accourez',
      groupe: 'Noël',
      fr: 'Venez tous, accourez',
      elements: [
        { type: 'partition', piece: 'venez-tous-accourez' }
      ]
    },
    {
      id: 'la-marche-des-rois',
      groupe: 'Noël',
      fr: 'La marche des rois',
      elements: [
        { type: 'partition', piece: 'la-marche-des-rois' }
      ]
    },
    {
      id: 'gaudete',
      groupe: 'Noël',
      la: 'Gaudéte',
      fr: 'Réjouissez-vous',
      elements: [
        { type: 'partition', piece: 'gaudete' }
      ]
    },
    {
      id: 'minuit-chretiens',
      groupe: 'Noël',
      fr: 'Minuit, chrétiens',
      elements: [
        { type: 'partition', piece: 'minuit-chretiens' }
      ]
    },
    {
      id: 'joseph-est-bien-marie',
      groupe: 'Noël',
      fr: 'Joseph est bien marié',
      elements: [
        { type: 'partition', piece: 'joseph-est-bien-marie' }
      ]
    },
    {
      id: 'entre-le-boeuf',
      groupe: 'Noël',
      fr: 'Entre le bœuf et l’âne gris',
      elements: [
        { type: 'partition', piece: 'entre-le-boeuf' }
      ]
    },
    {
      id: 'peuple-fidele',
      groupe: 'Noël',
      fr: 'Peuple fidèle',
      elements: [
        { type: 'partition', piece: 'peuple-fidele' }
      ]
    },
    {
      id: 'les-anges-dans-nos-campagnes',
      groupe: 'Noël',
      fr: 'Les anges dans nos campagnes',
      elements: [
        { type: 'partition', piece: 'les-anges-dans-nos-campagnes' }
      ]
    },
    {
      id: 'douce-nuit',
      groupe: 'Noël',
      fr: 'Douce nuit',
      elements: [
        { type: 'partition', piece: 'douce-nuit' }
      ]
    },
    {
      id: 'dans-une-etable-obscure',
      groupe: 'Noël',
      fr: 'Dans une étable obscure',
      elements: [
        { type: 'partition', piece: 'dans-une-etable-obscure' }
      ]
    },
    {
      id: 'chanson-joyeuse-de-noel',
      groupe: 'Noël',
      fr: 'Chanson joyeuse de Noël',
      elements: [
        { type: 'partition', piece: 'chanson-joyeuse-de-noel' }
      ]
    },
    {
      id: 'iesu-salvator-mundi',
      groupe: 'Saint Nom de Jésus',
      la: 'Iesu, Salvátor mundi',
      fr: 'Jésus, Sauveur du monde',
      elements: [
        { type: 'partition', piece: 'iesu-salvator-mundi' }
      ]
    },
    {
      id: 'iesu-rex-admirabilis',
      groupe: 'Saint Nom de Jésus',
      la: 'Iesu, Rex admirábilis',
      fr: 'Jésus, Roi admirable',
      elements: [
        { type: 'partition', piece: 'iesu-rex-admirabilis' },
        { type: 'paroles', numero: 4, la: "Jésu, dulcédo córdium,\nFons vívus, lúmen méntium,\nExcédens ómne gáudium,\nEt ómne desidérium. (bis)" },
        { type: 'paroles', numero: 5, la: "Jésum ómnes agnóscite,\nAmórem éjus póscite:\nJésum ardénter quǽrite,\nQuæréndo inardéscite. (bis)" },
        { type: 'paroles', numero: 6, la: "Te nóstra, Jésu, vox sónet,\nNóstri te móres exprímant,\nTe córda nóstra dilígant,\nEt nunc et in perpétuum. (bis)" }
      ]
    },
    {
      id: 'mystere-du-calvaire',
      groupe: 'Carême et Passion',
      fr: 'Mystère du Calvaire',
      elements: [
        { type: 'partition', piece: 'mystere-du-calvaire' }
      ]
    },

    {
      id: 'a-toi-la-gloire',
      groupe: 'Pâques',
      fr: 'À toi la gloire',
      elements: [
        { type: 'partition', piece: 'a-toi-la-gloire' }
      ]
    },
    {
      id: 'viens-remplir-de-ton-feu',
      groupe: 'Pentecôte',
      fr: 'Viens remplir de ton feu',
      elements: [
        { type: 'partition', piece: 'viens-remplir-de-ton-feu' },
        { type: 'intertitre', fr: 'Contre-chant 1', gregorien: true },
        { type: 'partition', piece: 'viens-remplir-de-ton-feu-contre-chant-1' },
        { type: 'intertitre', fr: 'Contre-chant 2', gregorien: true },
        { type: 'partition', piece: 'viens-remplir-de-ton-feu-contre-chant-2' }
      ]
    },
    {
      id: 'le-royaume-est-proche',
      groupe: 'Pentecôte',
      fr: 'Le Royaume est proche',
      elements: [
        { type: 'partition', piece: 'le-royaume-est-proche' },
        { type: 'intertitre', fr: 'Couplets', gregorien: true },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Les couplets sont chantés par un soliste, en contre-chant au-dessus du refrain, chanté alors trois fois ; on ralentit légèrement la troisième partie du couplet, en latin, chantée à chaque fois.' },
        { type: 'partition', piece: 'le-royaume-est-proche-couplets' }
      ]
    },
    {
      id: 'vous-etes-dans-mon-ame',
      groupe: 'Saint-Sacrement',
      fr: 'Vous êtes dans mon âme',
      elements: [
        { type: 'partition', piece: 'vous-etes-dans-mon-ame' }
      ]
    },
    {
      id: 'dieu-seul-suffit',
      groupe: 'Saint-Sacrement',
      fr: 'Dieu seul suffit',
      elements: [
        { type: 'partition', piece: 'dieu-seul-suffit' }
      ]
    },
    {
      id: 'anima-christi',
      groupe: 'Saint-Sacrement',
      la: 'Anima Christi',
      fr: 'Âme du Christ',
      elements: [
        { type: 'partition', piece: 'anima-christi' }
      ]
    },
    {
      id: 'hymne-des-cherubins',
      groupe: 'Saint-Sacrement',
      fr: 'Hymne des chérubins',
      elements: [
        { type: 'partition', piece: 'hymne-des-cherubins' }
      ]
    },    {
      id: 'je-n-ai-d-autre-desir',
      groupe: 'Saint-Sacrement',
      fr: 'Je n’ai d’autre désir',
      elements: [
        { type: 'partition', piece: 'je-n-ai-d-autre-desir' },
        { type: 'paroles', numero: 2, fr: "Je n’ai d’autre secours\nQue renaître à l’amour\nEt soumettre ma vie (soumettre ma vie)\nAu souffle de l’Esprit.\nJe n’ai d’autre secours\nQue renaître à l’amour." },
        { type: 'paroles', numero: 3, fr: "Je n’ai d’autre espérance\nQue m’offrir en silence\nAu don de ton amour (au don de l’amour)\nM’offrir jour après jour.\nJe n’ai d’autre espérance\nQue m’offrir en silence." },
        { type: 'paroles', numero: 4, fr: "Je n’ai d’autre raison\nQue l’amour de ton nom\nMon bonheur est de vivre (mon bonheur : te suivre)\nÔ Jésus pour te suivre.\nJe n’ai d’autre raison\nQue l’amour de ton nom." }
      ]
    },
    {
      id: 'la-sagesse-a-dresse-une-table',
      groupe: 'Saint-Sacrement',
      fr: 'La Sagesse a dressé une table',
      elements: [
        { type: 'partition', piece: 'la-sagesse-a-dresse-une-table' },
        { type: 'intertitre', fr: 'Versets', gregorien: true },
        { type: 'partition', piece: 'la-sagesse-a-dresse-une-table-versets' },
        { type: 'paroles', numero: 5, fr: "Saints du Seigneur, craignez le Seigneur.\nCeux qui le craignent n’auront jamais faim.\nLes riches s’appauvrissent et ils ont faim,\nMais ceux qui cherchent le Seigneur ne manquent de rien." },
        { type: 'paroles', numero: 6, fr: "Saints du Seigneur, adorez le Seigneur,\nCeux qui le craignent ne manquent de rien.\nLes riches s’appauvrissent et ils ont faim,\nMais ceux qui cherchent le Seigneur sont comblés de tout bien." },
        { type: 'paroles', numero: 7, fr: "Venez, mes fils, écoutez-moi,\nJe vous enseignerai la crainte du Seigneur ;\nQuel est l’homme qui désire la vie,\nQui aime la paix, et poursuis-la toujours." },
        { type: 'paroles', numero: 8, fr: "Que ta langue se garde du mal\nEt tes lèvres du mensonge.\nÉcarte-toi du mal et fais le bien,\nRecherche la paix et poursuis-la toujours." },
        { type: 'paroles', numero: 9, fr: "Le Seigneur tourne sa face contre ceux qui font le mal\nPour effacer de la terre leur souvenir,\nMais ses yeux regardent ceux qui l’aiment,\nIl tend l’oreille vers ceux qui l’appellent." },
        { type: 'paroles', numero: 10, fr: "Ils ont crié, et le Seigneur a entendu,\nDe la détresse, il les a délivrés.\nIl est proche de ceux qui ont le cœur déchiré,\nIl vient sauver ceux dont la vie est déchirée." },
        { type: 'paroles', numero: 11, fr: "Tant de fois, le malheur a éprouvé le juste,\nMais toujours, le Seigneur l’a délivré,\nIl veille sur lui, il garde tous ses os,\nPas un seul ne sera brisé." },
        { type: 'paroles', numero: 12, fr: "Le mal fera mourir le méchant,\nLui qui avait pris en haine le juste, il sera condamné.\nLe Seigneur rachète la vie de ses serviteurs,\nEn lui, ils ont cherché refuge, ils ne seront pas condamnés." }
      ]
    },
    {
      id: 'transformation',
      groupe: 'Saint-Sacrement',
      fr: 'Transformation',
      elements: [
        { type: 'partition', piece: 'transformation' },
        { type: 'intertitre', fr: 'Contre-chant 1', gregorien: true },
        { type: 'partition', piece: 'transformation-contre-chant-1' },
        { type: 'intertitre', fr: 'Contre-chant 2', gregorien: true },
        { type: 'partition', piece: 'transformation-contre-chant-2' }
      ]
    },
    {
      id: 'dieu-eternel-et-bon',
      groupe: 'Saint-Sacrement',
      fr: 'Dieu éternel et bon',
      elements: [
        { type: 'partition', piece: 'dieu-eternel-et-bon' }
      ]
    },

    {
      id: 'chez-nous-soyez-reine',
      groupe: 'Sainte Vierge',
      fr: 'Chez nous soyez Reine',
      elements: [
        { type: 'partition', piece: 'chez-nous-soyez-reine' }
      ]
    },
    {
      id: 'je-mets-ma-confiance',
      groupe: 'Sainte Vierge',
      fr: 'Je mets ma confiance',
      elements: [
        { type: 'partition', piece: 'je-mets-ma-confiance' },
        { type: 'paroles', numero: 2, fr: "Sainte Vierge Marie, asile des pécheurs,\nPrenez ma part, je vous prie, à mes justes frayeurs :\nVous êtes mon refuge, votre Fils et mon Roi,\nMais Il sera mon juge, intercédez pour moi." },
        { type: 'paroles', numero: 3, fr: "Ah ! Soyez-moi propice avant que de mourir,\nApaisez sa justice, je crains de la subir :\nMère pleine de zèle, protégez votre enfant,\nJe vous serai fidèle jusqu’au dernier instant." },
        { type: 'paroles', numero: 4, fr: "À dessein de vous plaire, ô Reine de mon cœur !\nJe promets de rien faire qui blesse votre honneur :\nJe veux que, par hommage, ceux qui me sont sujets,\nEn tous lieux, à tous âges prennent vos intérêts." }
      ]
    },
    {
      id: 'o-mere-bien-aimee',
      groupe: 'Sainte Vierge',
      fr: 'Ô Mère bien-aimée',
      elements: [
        { type: 'partition', piece: 'o-mere-bien-aimee' }
      ]
    },
    {
      id: 'o-clemens-maria',
      groupe: 'Sainte Vierge',
      la: 'O clemens María',
      fr: 'Ô clémente Marie',
      elements: [
        { type: 'partition', piece: 'o-clemens-maria' }
      ]
    },
    {
      id: 'chercher-avec-toi-marie',
      groupe: 'Sainte Vierge',
      fr: 'Chercher avec toi, Marie',
      elements: [
        { type: 'partition', piece: 'chercher-avec-toi-marie' }
      ]
    },
    {
      id: 'ave-maria-de-fatima',
      groupe: 'Sainte Vierge',
      fr: 'Ave Maria de Fatima',
      elements: [
        { type: 'partition', piece: 'ave-maria-de-fatima' },
        { type: 'paroles', numero: 2, fr: "C’est la Vierge Mère\nQui pour nous sauver\nDescend sur la terre\nEt vient nous parler." },
        { type: 'paroles', numero: 3, fr: "Des maux de la guerre\nLe monde souffrait\nEt l’Europe entière\nEn sang se mourait." },
        { type: 'paroles', numero: 4, fr: "Le mal à combattre,\nCe sont nos péchés.\nAux trois petits pâtres\nMarie dit : « Priez. »" },
        { type: 'paroles', numero: 5, fr: "Priez pour le monde\nRempli de pécheurs ;\nQue la grâce abonde\nDans leurs pauvres cœurs." },
        { type: 'paroles', numero: 6, fr: "Par vos sacrifices\nPayez leur tribut,\nSoyez les prémices\nDe l’humain salut." },
        { type: 'paroles', numero: 7, fr: "Disons le Rosaire,\nConvertissons-nous,\nAu Ciel notre Mère\nNous conduira tous." },
        { type: 'paroles', numero: 8, fr: "Suivons notre Mère,\nPortons notre croix,\nAfin que la terre\nRevienne à la foi." },
        { type: 'paroles', numero: 9, fr: "À tous ceux qui l’aiment\nElle a fait le don\nDe son cœur lui-même,\nGage de pardon." }
      ]
    },
    {
      id: 'dieu-nous-te-louons',
      groupe: 'Toussaint',
      fr: 'Dieu, nous te louons',
      elements: [
        { type: 'partition', piece: 'dieu-nous-te-louons' },
        { type: 'paroles', numero: 2, fr: "Par les Pontifes qui gardèrent ton Église dans l’unité,\nEt par la grâce de tes Vierges, qui révèle ta sainteté." },
        { type: 'paroles', numero: 3, fr: "Par les Docteurs en qui rayonne la lumière de ton Esprit,\nPar les Abbés aux ruches pleines célébrant ton nom jour et nuit." },
        { type: 'paroles', numero: 4, fr: "Avec les saints de tous les âges, comme autant de frères aînés,\nEn qui sans trêve se répandent tous les dons de ta charité." },
        { type: 'paroles', numero: 5, fr: "Pour tant de mains pansant les plaies en mémoire de tes douleurs,\nPour l’amitié donnée aux pauvres, comme étant plus près de ton Cœur." },
        { type: 'paroles', numero: 6, fr: "Pour tant de pas aux plaines longues, à la quête des égarés,\nPour tant de mains lavant les âmes aux fontaines du Sang versé." },
        { type: 'paroles', numero: 7, fr: "Pour tant d’espoir et tant de joie, plus tenaces que nos méfaits,\nPour tant d’élans vers ta justice, tant d’efforts tendus vers ta paix." }
      ]
    },
    {
      id: 'aujourd-hui-est-jour-de-fete',
      groupe: 'Toussaint',
      fr: 'Aujourd’hui est jour de fête',
      elements: [
        { type: 'partition', piece: 'aujourd-hui-est-jour-de-fete' }
      ]
    },
    {
      id: 'peuple-de-dieu',
      groupe: 'Pour tous les temps',
      fr: 'Peuple de Dieu, cité de l’Emmanuel',
      elements: [
        { type: 'partition', piece: 'peuple-de-dieu' },
        { type: 'paroles', numero: 9, fr: "Peuple choisi pour être ami de Dieu,\nRappelle-toi ta marche d’espérance\nVers le Royaume où cesse toute peur,\nPrès du Seigneur." }
      ]
    },
    {
      id: 'dieu-est-a-l-oeuvre',
      groupe: 'Pour tous les temps',
      fr: 'Dieu est à l’œuvre en cet âge',
      elements: [
        { type: 'rubrique', niveau: 'rubrique', fr: 'L’alternance du soliste et de l’assemblée est facultative.' },
        { type: 'partition', piece: 'dieu-est-a-l-oeuvre' }
      ]
    },
    {
      id: 'ecoute-la-voix-du-seigneur',
      groupe: 'Pour tous les temps',
      fr: 'Écoute la voix du Seigneur',
      elements: [
        { type: 'partition', piece: 'ecoute-la-voix-du-seigneur' },
        { type: 'paroles', numero: 2, fr: "Écoute la voix du Seigneur,\nPrête l’oreille de ton cœur.\nTu entendras\nQue Dieu fait grâce,\nTu entendras\nL’Esprit d’audace." },
        { type: 'paroles', numero: 3, fr: "Écoute la voix du Seigneur,\nPrête l’oreille de ton cœur.\nTu entendras\nCrier les pauvres,\nTu entendras\nGémir ce monde." },
        { type: 'paroles', numero: 4, fr: "Écoute la voix du Seigneur,\nPrête l’oreille de ton cœur.\nTu entendras\nGrandir l’Église,\nTu entendras\nSa paix promise." },
        { type: 'paroles', numero: 5, fr: "Écoute la voix du Seigneur,\nPrête l’oreille de ton cœur.\nQui que tu sois,\nFais-toi violence,\nQui que tu sois,\nRejoins ton frère." }
      ]
    },
    {
      id: 'mon-chant-d-aujourd-hui',
      groupe: 'Pour tous les temps',
      fr: 'Mon chant d’aujourd’hui',
      elements: [
        { type: 'partition', piece: 'mon-chant-d-aujourd-hui' }
      ]
    },
    {
      id: 'la-voix-du-bien-aime',
      groupe: 'Pour tous les temps',
      fr: 'La voix du Bien-aimé',
      elements: [
        { type: 'partition', piece: 'la-voix-du-bien-aime' }
      ]
    },
    {
      id: 'j-espere-en-silence',
      groupe: 'Pour tous les temps',
      fr: 'J’espère en silence',
      elements: [
        { type: 'partition', piece: 'j-espere-en-silence' },
        { type: 'intertitre', fr: 'Versets', gregorien: true },
        { type: 'partition', piece: 'j-espere-en-silence-versets' },
        { type: 'intertitre', fr: 'Verset 4, en contre-chant', gregorien: true },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Le soliste chante le verset 4 au-dessus du refrain.' },
        { type: 'partition', piece: 'j-espere-en-silence-contre-chant' }
      ]
    }
  ]
};
