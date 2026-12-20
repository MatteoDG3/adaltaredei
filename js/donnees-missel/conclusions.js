/* =========================================================================
   conclusions.js — Conclusions des oraisons du propre
   -------------------------------------------------------------------------
   Une oraison du propre (collecte, secrète, postcommunion, oraison sur le
   peuple) porte un code de conclusion (champ « conclusion ») ; le texte
   n'est écrit qu'ici. Latin : Code des rubriques de 1960 (Missel de 1962),
   accents ajoutés. Français : traduction du site, sur le modèle
   du *Per eúndem* de l'Ordinaire (après le Pater).
   L'oraison se termine, en latin, par « : » ou par « . », en français par
   un point ; la conclusion suit, avec une majuscule.
   ========================================================================= */

var MISSEL_CONCLUSIONS = {
  'per-dominum': {
    la: 'Per Dóminum nostrum Iesum Christum Fílium tuum, qui tecum vivit et regnat in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. Amen.',
    fr: 'Par Jésus-Christ, votre Fils, notre Seigneur, qui, étant Dieu, vit et règne avec vous dans l’unité du Saint-Esprit, dans tous les siècles des siècles. Ainsi soit-il.'
  },
  'per-eundem': {
    la: 'Per eúndem Dóminum nostrum Iesum Christum Fílium tuum, qui tecum vivit et regnat in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. Amen.',
    fr: 'Par le même Jésus-Christ, votre Fils, notre Seigneur, qui, étant Dieu, vit et règne avec vous dans l’unité du Saint-Esprit, dans tous les siècles des siècles. Ainsi soit-il.'
  },
  'qui-tecum': {
    la: 'Qui tecum vivit et regnat in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. Amen.',
    fr: 'Lui qui, étant Dieu, vit et règne avec vous dans l’unité du Saint-Esprit, dans tous les siècles des siècles. Ainsi soit-il.'
  },
  'qui-vivis': {
    la: 'Qui vivis et regnas cum Deo Patre in unitáte Spíritus Sancti, Deus, per ómnia sǽcula sæculórum. Amen.',
    fr: 'Vous qui, étant Dieu, vivez et régnez avec Dieu le Père dans l’unité du Saint-Esprit, dans tous les siècles des siècles. Ainsi soit-il.'
  }
};
