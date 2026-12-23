/* =========================================================================
   autres.js — Rubrique « Autres chants » de la page des Chants
   -------------------------------------------------------------------------
   Chants à plusieurs voix ou en français, repris des partitions des
   dossiers de chorale de l’utilisateur (accord des ayants droit, CLAUDE.md,
   droits sur les contenus). Chacun montre sa partition (élément « partition », pièce de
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
    }
  ]
};
