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
      id: 'a-toi-la-gloire',
      groupe: 'Pâques',
      fr: 'À toi la gloire',
      elements: [
        { type: 'partition', piece: 'a-toi-la-gloire' }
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
      id: 'misericordias-domini',
      groupe: 'Saint-Sacrement',
      la: 'Misericordias Domini',
      fr: 'La miséricorde du Seigneur',
      elements: [
        { type: 'partition', piece: 'misericordias-domini' },
        { type: 'partition', piece: 'misericordias-domini-versets' }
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
    }
  ]
};
