/* =========================================================================
   pontificale.js — Messe pontificale au trône (l'évêque diocésain célèbre)
   -------------------------------------------------------------------------
   Phase 1 : configuration seulement (voir RECAPITULATIF.md). Fiches à
   rédiger en phase 5. L'aspersion n'est pas proposée : le Cérémonial des
   évêques l'omet quand l'évêque célèbre solennellement.
   Structure : voir l'en-tête de basse.js. « evequeObligatoire » : la case
   « Évêque diocésain présent » est cochée et grisée.
   ========================================================================= */

var DONNEES_TYPES = DONNEES_TYPES || {};

DONNEES_TYPES.pontificale = {
  nom: 'Messe pontificale au trône',
  nomCourt: 'Pontificale',
  redige: false,
  evequeObligatoire: true,
  explicationEveque: 'À la messe pontificale au trône, c’est l’évêque diocésain qui célèbre.',

  parties: [
    'sacristie-avant', 'entree', 'prieres-bas', 'introit-kyrie', 'gloria',
    'collecte', 'epitre', 'evangile', 'credo', 'offertoire', 'lavabo',
    'preface-sanctus', 'canon-avant', 'consecration', 'canon-fin',
    'pater-agnus', 'communion-pretre', 'communion-fideles', 'ablutions',
    'postcommunion', 'renvoi-benediction', 'dernier-evangile',
    'retour-sacristie'
  ],

  configurations: {
    avecEveque: {
      clerge: ['eveque', 'pretre-assistant', 'diacre-assistant-1', 'diacre-assistant-2', 'diacre', 'sous-diacre', 'sous-diacre-porte-croix'],
      placeEveque: 'L’évêque diocésain célèbre au trône, du côté de l’Évangile, jusqu’à l’offertoire, puis à l’autel.',
      facultatives: [],
      servantsMin: 13,
      servantsMax: 21,
      compositions: [
        { n: 13, roles: ['ceremoniaire', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4'], cumuls: { 'ceremoniaire': ['ceremoniaire-2'], 'thuriferaire': ['naviculaire'], 'caudataire': ['porte-gremial'], 'acolyte-1': ['lavabo'], 'acolyte-2': ['lavabo'] } },
        { n: 14, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4'], cumuls: { 'thuriferaire': ['naviculaire'], 'caudataire': ['porte-gremial'], 'acolyte-1': ['lavabo'], 'acolyte-2': ['lavabo'] } },
        { n: 15, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4'], cumuls: { 'thuriferaire': ['naviculaire'], 'caudataire': ['porte-gremial'] } },
        { n: 16, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4'], cumuls: { 'caudataire': ['porte-gremial'] } },
        { n: 17, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-gremial', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4'], cumuls: {} },
        { n: 18, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-gremial', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6'], cumuls: { 'thuriferaire': ['naviculaire'] } },
        { n: 19, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-gremial', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6'], cumuls: {} },
        { n: 20, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-gremial', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6', 'porte-flambeau-7', 'porte-flambeau-8'], cumuls: { 'thuriferaire': ['naviculaire'] } },
        { n: 21, roles: ['ceremoniaire', 'ceremoniaire-2', 'thuriferaire', 'naviculaire', 'acolyte-1', 'acolyte-2', 'porte-mitre', 'porte-crosse', 'porte-livre', 'porte-bougeoir', 'caudataire', 'porte-gremial', 'lavabo', 'porte-flambeau-1', 'porte-flambeau-2', 'porte-flambeau-3', 'porte-flambeau-4', 'porte-flambeau-5', 'porte-flambeau-6', 'porte-flambeau-7', 'porte-flambeau-8'], cumuls: {} }
      ],
      elementsPlan: ['trone']
    }
  },

  remplacements: {},

  roles: {}
};
