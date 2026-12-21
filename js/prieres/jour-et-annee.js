/* =========================================================================
   jour-et-annee.js — Prières au fil du jour et de l'année
   -------------------------------------------------------------------------
   Définit PRIERES_JOUR_ET_ANNEE, une rubrique de la page des Prières.
   Le format des données est décrit dans js/prieres/prieres.js.
   ========================================================================= */

var PRIERES_JOUR_ET_ANNEE = (function () {
  'use strict';

  /* L'Ave Maria se dit après chacun des trois premiers versets de l'Angélus */
  var AVE = { type: 'renvoi', cible: 'ave-maria', la: 'Ave María.', fr: 'Je vous salue, Marie.' };

  return {
    id: 'jour-et-annee',
    fr: 'Au fil du jour et de l’année',
    prieres: [
      {
        id: 'angelus',
        la: 'Ángelus Dómini',
        fr: 'Angélus',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents d’après le bréviaire',
          fr: 'version traditionnelle, Paroissien (1913) et Beringer, Les Indulgences (1905)'
        },
        elements: [
          { type: 'rubrique', niveau: 'usage_courant',
            fr: 'Le matin, à midi et le soir. On le dit à genoux ; debout du samedi soir au dimanche soir.' },
          { type: 'rubrique', niveau: 'rubrique',
            fr: 'Au temps pascal, le *Regína cæli* le remplace.',
            lien: { href: '#regina-caeli', texte: 'voir le Regina cæli' } },
          { type: 'texte', signe: 'versicule',
            la: 'Ángelus Dómini nuntiávit Maríæ.',
            fr: 'L’Ange du Seigneur annonça à Marie.' },
          { type: 'texte', signe: 'repons',
            la: 'Et concépit de Spíritu Sancto.',
            fr: 'Et elle conçut du Saint-Esprit.' },
          AVE,
          { type: 'texte', signe: 'versicule',
            la: 'Ecce ancílla Dómini.',
            fr: 'Voici la servante du Seigneur.' },
          { type: 'texte', signe: 'repons',
            la: 'Fiat mihi secúndum verbum tuum.',
            fr: 'Qu’il me soit fait selon votre parole.' },
          AVE,
          { type: 'texte', signe: 'versicule',
            la: 'Et Verbum caro factum est.',
            fr: 'Et le Verbe s’est fait chair.' },
          { type: 'texte', signe: 'repons',
            la: 'Et habitávit in nobis.',
            fr: 'Et il a habité parmi nous.' },
          AVE,
          { type: 'texte', signe: 'versicule',
            la: 'Ora pro nobis, sancta Dei Génitrix.',
            fr: 'Priez pour nous, sainte Mère de Dieu.' },
          { type: 'texte', signe: 'repons',
            la: 'Ut digni efficiámur promissiónibus Christi.',
            fr: 'Afin que nous devenions dignes des promesses de Jésus-Christ.' },
          { type: 'texte',
            la: 'Orémus.\nGrátiam tuam, quǽsumus, Dómine, méntibus nostris infúnde : ut qui, Ángelo nuntiánte, Christi Fílii tui incarnatiónem cognóvimus, per passiónem eius et crucem ad resurrectiónis glóriam perducámur. Per eúndem Christum Dóminum nostrum.',
            fr: 'Prions.\nSeigneur, nous vous supplions de répandre votre grâce dans nos âmes, afin qu’ayant connu, par la voix de l’Ange, l’incarnation de votre Fils Jésus-Christ, nous arrivions, par sa passion et par sa croix, à la gloire de sa résurrection. Par le même Jésus-Christ Notre-Seigneur.' },
          { type: 'texte', signe: 'repons', la: 'Amen.', fr: 'Ainsi soit-il.' }
        ]
      },
      {
        id: 'regina-caeli',
        la: 'Regína cæli',
        fr: 'Regina cæli',
        origine: {
          la: 'Enchiridion indulgentiarum (1952) ; accents d’après le bréviaire',
          fr: 'version traditionnelle, Beringer, Les Indulgences (1905)'
        },
        elements: [
          { type: 'rubrique', niveau: 'rubrique',
            fr: 'Il remplace l’*Ángelus* pendant tout le temps pascal : de la Vigile pascale au samedi qui précède la fête de la Sainte-Trinité, à midi.' },
          { type: 'rubrique', niveau: 'usage_courant',
            fr: 'Le matin, à midi et le soir. On le dit toujours debout.' },
          { type: 'texte',
            la: 'Regína cæli, lætáre, allelúia :',
            fr: 'Reine du ciel, réjouissez-vous, alléluia ;' },
          { type: 'texte',
            la: 'Quia quem meruísti portáre, allelúia,',
            fr: 'Parce que celui que vous avez mérité de porter dans votre sein, alléluia,' },
          { type: 'texte',
            la: 'Resurréxit, sicut dixit, allelúia.',
            fr: 'Est ressuscité comme il l’avait dit, alléluia.' },
          { type: 'texte',
            la: 'Ora pro nobis Deum, allelúia.',
            fr: 'Priez Dieu pour nous, alléluia.' },
          { type: 'texte', signe: 'versicule',
            la: 'Gaude et lætáre, Virgo María, allelúia.',
            fr: 'Soyez dans la joie et l’allégresse, ô Vierge Marie, alléluia.' },
          { type: 'texte', signe: 'repons',
            la: 'Quia surréxit Dóminus vere, allelúia.',
            fr: 'Parce que le Seigneur est vraiment ressuscité, alléluia.' },
          { type: 'texte',
            la: 'Orémus.\nDeus, qui per resurrectiónem Fílii tui, Dómini nostri Iesu Christi, mundum lætificáre dignátus es : præsta, quǽsumus, ut per eius Genitrícem Vírginem Maríam perpétuæ capiámus gáudia vitæ. Per eúndem Christum Dóminum nostrum.',
            fr: 'Prions.\nÔ Dieu, qui avez daigné réjouir le monde par la résurrection de votre Fils, Notre-Seigneur Jésus-Christ, faites, nous vous en prions, que, par le secours de sa Mère, la Vierge Marie, nous obtenions les joies de la vie éternelle. Par le même Jésus-Christ Notre-Seigneur.' },
          { type: 'texte', signe: 'repons', la: 'Amen.', fr: 'Ainsi soit-il.' }
        ]
      }
    ]
  };
})();
