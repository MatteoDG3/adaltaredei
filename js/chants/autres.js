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
    }
  ]
};
