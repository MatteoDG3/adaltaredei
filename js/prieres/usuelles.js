/* =========================================================================
   usuelles.js — Prières usuelles
   -------------------------------------------------------------------------
   Définit PRIERES_USUELLES, une rubrique de la page des Prières.
   Le format des données est décrit dans js/prieres/prieres.js.
   ========================================================================= */

var PRIERES_USUELLES = {
  id: 'usuelles',
  fr: 'Prières usuelles',
  prieres: [
    {
      id: 'ave-maria',
      la: 'Ave María',
      fr: 'Je vous salue, Marie',
      origine: {
        la: 'Catechismus catholicus de Gasparri (1930)',
        fr: 'version traditionnelle, Paroissien romain (1901)'
      },
      elements: [
        { type: 'texte',
          la: 'Ave María, grátia plena, Dóminus tecum ; benedícta tu in muliéribus, et benedíctus fructus ventris tui, Iesus.',
          fr: 'Je vous salue, Marie, pleine de grâce ; le Seigneur est avec vous ; vous êtes bénie entre toutes les femmes, et Jésus, le fruit de vos entrailles, est béni.' },
        { type: 'texte',
          la: 'Sancta María, Mater Dei, ora pro nobis peccatóribus, nunc et in hora mortis nostræ. Amen.',
          fr: 'Sainte Marie, Mère de Dieu, priez pour nous, pauvres pécheurs, maintenant et à l’heure de notre mort. Ainsi soit-il.' }
      ]
    }
  ]
};
