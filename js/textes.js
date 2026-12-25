/* =========================================================================
   textes.js — Mise en forme des textes latins et français
   -------------------------------------------------------------------------
   Fonctions partagées par le Missel (js/missel.js) et les Prières
   (js/prieres.js) : typographie, signes ℣ ℟ et croix, rubriques, latin et
   français en regard, réglage d'affichage, panneaux repliables, parties
   repliables des Prières et des Chants.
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
    // Un point « à vérifier » ne s'affiche jamais sur le site, ni sa note
    // (règle de CLAUDE.md) : il est suivi dans A_VERIFIER.md seulement.
    if (el.niveau === 'a_verifier') return '';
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

  /* Choix proposés par une page (Prières et Chants) : les seules cases de
     « disponibles » restent dans le formulaire, celle de l'affichage en cours
     cochée ; une seule possibilité : pas de choix */
  function proposerAffichages(formulaire, disponibles, enCours) {
    Array.prototype.forEach.call(formulaire.elements, function (champ) {
      if (champ.type !== 'radio') return;
      champ.closest('label').hidden = disponibles.indexOf(champ.value) === -1;
      champ.checked = champ.value === enCours;
    });
  }

  function estTelephone() { return !window.matchMedia('(min-width: 1024px)').matches; }

  function basculer(bouton, zone) {
    bouton.addEventListener('click', function () {
      var ouvert = bouton.getAttribute('aria-expanded') !== 'true';
      bouton.setAttribute('aria-expanded', String(ouvert));
      zone.classList.toggle('ouvert', ouvert);
    });
  }

  /* ---------------------------------------------------------------------
     Parties repliables (Prières et Chants ; demande de l'utilisateur,
     22/12) : chaque intertitre d'une prière ou d'un chant ouvre une partie
     <details>, ouverte au départ dans les Chants, repliée dans les Prières
     (repliees ; demande de l'utilisateur, 22/12), qui va jusqu'à
     l'intertitre suivant,
     comme les parties du Cérémonial : titre en petites capitales, signe
     + ou − à droite (css/prieres.css, css/chants.css). Le navigateur la
     replie ou la rouvre d'un clic ou au clavier.
       elements   éléments de la prière ou du chant
       rendreUn   function (el, i) : HTML d'un élément, avec ses attributs
       balise     balise du titre de partie (h2, h4…)
       repliees   true : parties repliées au départ (Prières)
       apresTitre facultatif, function (intertitre, i) : HTML placé en tête
                  de la partie (liens « Écouter » d'une pièce, Chants)
       numeros    facultatif : numéro de chaque élément dans les données
                  (Prières selon le temps), sinon sa place dans la liste
     La partie porte le numéro de son intertitre (data-element) et, s'il en
     a une, son ancre (data-ancre : ancienne adresse d'une page réunie à
     une autre, rosaire). Intertitre propre au grégorien (gregorien: true) :
     si toute la partie l'est aussi, elle porte data-gregorien-seul (masquée
     hors de l'affichage « Partition ») ; sinon elle reçoit la classe
     partie-gregorienne : hors de cet affichage, son titre est masqué et
     elle reste ouverte (ouvrirParties), car son texte se lit partout.
     --------------------------------------------------------------------- */
  /* Un intertitre ouvre une partie ; un sous-intertitre (sous: true :
     « Avant le repas », Prières, 25/12) est un titre dans la partie */
  function ouvrePartie(el) { return el.type === 'intertitre' && !el.sous; }

  function enParties(elements, rendreUn, balise, repliees, apresTitre, numeros) {
    var html = '', ouverte = false;
    elements.forEach(function (el, i) {
      if (!ouvrePartie(el)) { html += rendreUn(el, i); return; }
      if (ouverte) html += '</div></details>';
      var suite = [];
      for (var j = i + 1; j < elements.length && !ouvrePartie(elements[j]); j++) suite.push(elements[j]);
      var toutGregorien = el.gregorien && suite.every(function (e) { return e.gregorien; });
      html += '<details class="partie-texte' + (el.gregorien && !toutGregorien ? ' partie-gregorienne' : '') + '"' + (repliees ? '' : ' open') +
        ' data-element="' + (numeros ? numeros[i] : i) + '"' + (toutGregorien ? ' data-gregorien-seul' : '') +
        (el.ancre ? ' data-ancre="' + echapper(el.ancre) + '"' : '') + '>' +
        '<summary><' + balise + ' class="titre-partie-texte">' + echapper(el.fr) + '</' + balise + '></summary>' +
        '<div class="corps-partie-texte">' + (apresTitre ? apresTitre(el, i) : '');
      ouverte = true;
    });
    return html + (ouverte ? '</div></details>' : '');
  }

  /* Ouvre les parties choisies par le sélecteur (toutes à l'impression ;
     parties grégoriennes hors de l'affichage « Partition ») */
  function ouvrirParties(selecteur) {
    if (!document.querySelectorAll) return;   // document factice des contrôles
    Array.prototype.forEach.call(document.querySelectorAll(selecteur), function (d) { d.open = true; });
  }

  return {
    AFFICHAGES: AFFICHAGES,
    enParties: enParties,
    ouvrirParties: ouvrirParties,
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
    proposerAffichages: proposerAffichages,
    estTelephone: estTelephone,
    basculer: basculer
  };
})();
