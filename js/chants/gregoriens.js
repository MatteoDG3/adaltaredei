/* =========================================================================
   gregoriens.js — Rubrique « Chants grégoriens » de la page des Chants
   -------------------------------------------------------------------------
   Antiennes à la Sainte Vierge (phase 6) ; chants au Saint-Sacrement : à
   venir (phase 7). Format : js/chants/chants.js.

   Antiennes : texte latin du Liber Usualis de 1961 (graphies du site : æ,
   i pour j). Français : Salve Regína et Regína cæli, version traditionnelle
   (Beringer, Les Indulgences, 1905), comme dans les Prières ; Alma
   Redemptóris Mater et Ave Regína cælórum, traduction rédigée pour le site.
   Chaque antienne a ses deux mélodies du livre, ton solennel puis ton simple
   (choix de l'utilisateur, 22/12/2026). Les intertitres des deux tons et le
   texte répété sous le second ne paraissent que dans l'affichage « Grégorien »
   (gregorien: true) : ailleurs, le texte se lit une fois.
   ========================================================================= */

var CHANTS_GREGORIENS = (function () {
  'use strict';

  /* Rubrique commune, d'après le Liber Usualis de 1961 */
  var RUBRIQUE = {
    type: 'rubrique', niveau: 'rubrique',
    fr: 'Antienne à la Sainte Vierge selon le temps : elle conclut l’office du jour, après Complies, sauf aux trois derniers jours de la Semaine sainte et à l’office des morts.'
  };

  /* Une antienne : rubrique, puis le même texte sous ses deux tons */
  function antienne(id, la, fr, usage, texte) {
    return {
      id: id,
      groupe: 'Antiennes à la Sainte Vierge',
      la: la,
      fr: fr,
      usage: usage,
      elements: [
        RUBRIQUE,
        { type: 'intertitre', fr: 'Ton solennel', gregorien: true },
        { type: 'texte', la: texte.la, fr: texte.fr },
        { type: 'intertitre', fr: 'Ton simple', gregorien: true },
        { type: 'texte', la: texte.la, fr: texte.fr, gregorien: true }
      ]
    };
  }

  return {
    id: 'chants-gregoriens',
    fr: 'Chants grégoriens',
    chants: [
      antienne('alma-redemptoris-mater', 'Alma Redemptóris Mater', 'Alma Redemptoris Mater',
        'Des vêpres du samedi avant le premier dimanche de l’Avent aux secondes vêpres de la Purification (2 février)',
        {
          la: 'Alma Redemptóris Mater, quæ pérvia cæli porta manes,\n' +
              'et stella maris, succúrre cadénti, súrgere qui curat, pópulo :\n' +
              'tu quæ genuísti, natúra miránte, tuum sanctum Genitórem,\n' +
              'Virgo prius ac postérius, Gabriélis ab ore sumens illud Ave, peccatórum miserére.',
          fr: 'Sainte Mère du Rédempteur, porte du ciel toujours ouverte,\n' +
              'étoile de la mer, venez au secours du peuple qui tombe et qui cherche à se relever ;\n' +
              'vous qui avez enfanté, à l’émerveillement de la nature, votre saint Créateur,\n' +
              'Vierge avant comme après, vous qui avez reçu de la bouche de Gabriel cet Ave, ayez pitié des pécheurs.'
        }),
      antienne('ave-regina-caelorum', 'Ave Regína cælórum', 'Ave Regina cælorum',
        'Des complies du 2 février aux complies du mercredi saint',
        {
          la: 'Ave, Regína cælórum, ave, Dómina Angelórum :\n' +
              'salve, radix, salve, porta, ex qua mundo lux est orta :\n' +
              'gaude, Virgo gloriósa, super omnes speciósa :\n' +
              'vale, o valde decóra, et pro nobis Christum exóra.',
          fr: 'Salut, Reine des cieux ; salut, Souveraine des anges ;\n' +
              'salut, racine ; salut, porte par qui la lumière s’est levée sur le monde.\n' +
              'Réjouissez-vous, Vierge glorieuse, belle entre toutes ;\n' +
              'salut, ô toute belle, et priez le Christ pour nous.'
        }),
      antienne('regina-caeli', 'Regína cæli', 'Regina cæli',
        'Des complies du dimanche de Pâques aux complies du vendredi après la Pentecôte',
        {
          la: 'Regína cæli, lætáre, allelúia :\n' +
              'quia quem meruísti portáre, allelúia,\n' +
              'resurréxit, sicut dixit, allelúia.\n' +
              'Ora pro nobis Deum, allelúia.',
          fr: 'Reine du ciel, réjouissez-vous, alléluia ;\n' +
              'parce que celui que vous avez mérité de porter dans votre sein, alléluia,\n' +
              'est ressuscité comme il l’avait dit, alléluia.\n' +
              'Priez Dieu pour nous, alléluia.'
        }),
      antienne('salve-regina', 'Salve Regína', 'Salve Regina',
        'Des premières vêpres de la Sainte-Trinité à none du samedi avant le premier dimanche de l’Avent',
        {
          la: 'Salve, Regína, mater misericórdiæ, vita, dulcédo et spes nostra, salve.\n' +
              'Ad te clamámus, éxsules fílii Hevæ ; ad te suspirámus, geméntes et flentes in hac lacrimárum valle.\n' +
              'Éia ergo, advocáta nostra, illos tuos misericórdes óculos ad nos convérte. Et Iesum, benedíctum fructum ventris tui, nobis post hoc exsílium osténde.\n' +
              'O clemens, o pia, o dulcis Virgo María.',
          fr: 'Salut, ô notre Reine, Mère de miséricorde, notre vie, notre douceur et notre espérance, salut.\n' +
              'Nous élevons nos cris vers vous, pauvres exilés, malheureux enfants d’Ève ; nous soupirons vers vous, gémissants et pleurants dans cette vallée de larmes.\n' +
              'Allons donc, ô notre avocate, tournez vers nous vos yeux compatissants, et, après cet exil, montrez-nous Jésus, le fruit béni de votre sein,\n' +
              'Ô clémente, ô miséricordieuse, ô douce Vierge Marie.'
        })
    ]
  };
})();
