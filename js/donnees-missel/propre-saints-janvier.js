/* =========================================================================
   propre-saints-janvier.js — Propre de la messe : fêtes des saints de janvier
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_SAINTS_JANVIER = [
  {
    code: '01-14-saint-hilaire',
    titre_la: 'S. Hilárii Epíscopi, Confessóris et Ecclésiæ Doctóris',
    titre_fr: 'Saint Hilaire, évêque, confesseur et docteur de l’Église',
    preface: 'saints',
    introit: { renvoi: 'commun-docteurs' },
    collecte: {
      la: 'Deus, qui pópulo tuo ætérnæ salútis beátum Hilárium minístrum tribuísti : præsta, quǽsumus ; ut, quem Doctórem vitæ habúimus in terris, intercessórem habére mereámur in cælis.',
      fr: 'Ô Dieu, qui avez donné à votre peuple le bienheureux Hilaire pour ministre du salut éternel, faites, nous vous en prions, que nous méritions d’avoir pour intercesseur dans les cieux celui que nous avons eu sur la terre pour docteur de la vie.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: { renvoi: 'commun-docteurs' },
    graduel: { renvoi: 'commun-docteurs' },
    alleluia: { renvoi: 'commun-docteurs' },
    evangile: { renvoi: 'commun-docteurs' },
    offertoire: { renvoi: 'commun-docteurs' },
    secrete: {
      la: 'Sancti Hilárii Pontíficis tui atque Doctóris nobis, Dómine, pia non desit orátio : quæ et múnera nostra concíliet ; et tuam nobis indulgéntiam semper obtíneat.',
      fr: 'Que la pieuse prière de saint Hilaire, votre Pontife et Docteur, ne nous manque pas, Seigneur : qu’elle rende nos dons agréables, et qu’elle nous obtienne toujours votre indulgence.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: { renvoi: 'commun-docteurs' },
    postcommunion: {
      la: 'Ut nobis, Dómine, tua sacrifícia dent salútem : beátus Hilárius Póntifex tuus et Doctor egrégius, quǽsumus, precátor accédat.',
      fr: 'Afin que votre sacrifice nous donne le salut, Seigneur, que le bienheureux Hilaire, votre Pontife et éminent Docteur, nous vous en prions, intercède pour nous.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
