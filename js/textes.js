/* =========================================================================
   textes.js — Mise en forme des textes latins et français
   -------------------------------------------------------------------------
   Fonctions partagées par le Missel (js/missel.js) et les Prières
   (js/prieres.js) : typographie, signes ℣ ℟ et croix, rubriques, latin et
   français en regard, réglage d'affichage, panneaux repliables.
   Définit la variable globale Textes. À charger avant le script de la page.
   Aucun texte liturgique ici. Les classes produites sont celles de
   css/commun.css et de css/missel.css.
   ========================================================================= */

var Textes = (function () {
  'use strict';

  /* Les trois affichages, et leur nom dans le résumé des réglages */
  var AFFICHAGES = ['bilingue', 'la', 'fr'];
  var NOMS_AFFICHAGES = { bilingue: 'latin et français', la: 'latin seul', fr: 'français seul' };

  /* Fichier unique hors ligne (dist/missel.html, outils/assembler.js) : les
     autres pages du site n'y existent pas ; un lien vers l'une d'elles est
     affiché comme du texte simple. */
  var FICHIER_UNIQUE = document.documentElement.hasAttribute('data-fichier-unique');

  /* ---------------------------------------------------------------------
     Mise en forme des textes
     --------------------------------------------------------------------- */
  function echapper(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Espace fine insécable (U+202F) avant ; : ! ? » et après «.
     Les données gardent des espaces ordinaires. */
  function typographie(s) {
    return s.replace(/ ([;:!?»])/g, ' $1').replace(/« /g, '« ');
  }

  /* Texte d'une prière : croix « + » en rouge, retours à la ligne */
  function formaterTexte(s) {
    var h = typographie(echapper(s));
    h = h.replace(/\+/g, '<span class="signe-croix" aria-hidden="true">+</span>');
    return h.replace(/\n/g, '<br>');
  }

  /* Rubrique : *mots latins* en italique */
  function formaterRubrique(s) {
    var h = typographie(echapper(s));
    return h.replace(/\*([^*]+)\*/g, '<i lang="la">$1</i>');
  }

  /* Texte du propre : { } = rubrique ; « Ps. », ℣ et ℟ en tête de ligne en
     rouge ; croix « + » en rouge. */
  function formaterPropre(s) {
    var h = typographie(echapper(s));
    h = h.replace(/\{([^}]*)\}/g, '<span class="rubrique">$1</span>');
    h = h.replace(/^Ps\. /, '<span class="signe-psaume" aria-label="Psaume">Ps.</span> ');
    h = h.replace(/^℣\. /, '<span class="signe-versicule" aria-label="Verset">℣.</span> ');
    h = h.replace(/^℟\. /, '<span class="signe-repons" aria-label="Répons">℟.</span> ');
    return h.replace(/\+/g, '<span class="signe-croix" aria-hidden="true">+</span>');
  }

  /* ---------------------------------------------------------------------
     Rendu d'un élément
     --------------------------------------------------------------------- */
  function marqueNiveau(el) {
    if (el.niveau === 'a_verifier') {
      return '<p class="marque-verifier"><span aria-hidden="true">‡</span> À vérifier (' + echapper(el.ref || '') + ')' +
        (el.note ? ' : ' + formaterRubrique(el.note) : '') + '</p>';
    }
    var h = '';
    if (el.niveau === 'usage_courant') h += '<p class="marque-usage">Usage courant</p>';
    if (el.note) h += '<p class="note-commune">' + formaterRubrique(el.note) + '</p>';
    return h;
  }

  /* Texte et sa traduction ; etiquette : ligne facultative « qui · voix » */
  function rendreTexte(el, etiquette) {
    var signe = '';
    if (el.signe === 'versicule') signe = '<span class="signe-versicule" aria-label="Verset">℣.</span> ';
    if (el.signe === 'repons') signe = '<span class="signe-repons" aria-label="Répons">℟.</span> ';
    var classes = 'element texte' + (el.signe === 'repons' ? ' reponse' : '');
    var h = '<div class="' + classes + '">';
    if (etiquette) h += '<p class="qui-voix">' + echapper(etiquette) + '</p>';
    h += '<div class="bilingue">' +
      '<p lang="la">' + signe + formaterTexte(el.la) + '</p>' +
      '<p lang="fr">' + signe + formaterTexte(el.fr) + '</p>' +
      '</div>';
    return h + marqueNiveau(el) + '</div>';
  }

  function rendreRubrique(el) {
    var h = '<div class="element rubrique-missel"><p class="rubrique">' + formaterRubrique(el.fr);
    if (el.lien && FICHIER_UNIQUE && el.lien.href.charAt(0) !== '#') h += ' <span class="lien-rubrique">(' + echapper(el.lien.texte) + ')</span>';
    else if (el.lien) h += ' <a class="lien-rubrique" href="' + echapper(el.lien.href) + '">(' + echapper(el.lien.texte) + ')</a>';
    return h + '</p>' + marqueNiveau(el) + '</div>';
  }

  /* ---------------------------------------------------------------------
     Affichage et panneaux
     --------------------------------------------------------------------- */
  /* Classe du <body> : affichage-bilingue, affichage-la ou affichage-fr */
  function appliquerAffichage(affichage) {
    AFFICHAGES.forEach(function (a) { document.body.classList.toggle('affichage-' + a, affichage === a); });
  }

  function estTelephone() { return !window.matchMedia('(min-width: 1024px)').matches; }

  function basculer(bouton, zone) {
    bouton.addEventListener('click', function () {
      var ouvert = bouton.getAttribute('aria-expanded') !== 'true';
      bouton.setAttribute('aria-expanded', String(ouvert));
      zone.classList.toggle('ouvert', ouvert);
    });
  }

  return {
    AFFICHAGES: AFFICHAGES,
    NOMS_AFFICHAGES: NOMS_AFFICHAGES,
    FICHIER_UNIQUE: FICHIER_UNIQUE,
    echapper: echapper,
    formaterTexte: formaterTexte,
    formaterRubrique: formaterRubrique,
    formaterPropre: formaterPropre,
    marqueNiveau: marqueNiveau,
    rendreTexte: rendreTexte,
    rendreRubrique: rendreRubrique,
    appliquerAffichage: appliquerAffichage,
    estTelephone: estTelephone,
    basculer: basculer
  };
})();
