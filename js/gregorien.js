/* =========================================================================
   gregorien.js — Partitions grégoriennes repliables, rendues par exsurge
   -------------------------------------------------------------------------
   Règles : .claude/rules/gregorien.md. Contrôles : outils/verifier-gregorien.js.

   Chargé seulement sur une page qui a des partitions, à la fin de <body>,
   après le script de la page, dans cet ordre :
     js/exsurge/exsurge.min.js   la bibliothèque (GABC → SVG) : variable exsurge
     js/gregorien/<section>.js   les données : variable GREGORIEN_<SECTION>
     js/gregorien.js             ce fichier
   et css/gregorien.css dans <head>, après la feuille de la page.

   Chaque partition des données est placée à la fin de l'élément du contenu
   principal (<main>) qui porte l'ancre du passage : id="<ancre>" (Missel :
   partie, préface, messe ou pièce du propre) ou data-priere="<ancre>" (une
   prière). Les pages construisent leur contenu en JavaScript et le
   reconstruisent quand on change de vue ou de réglage : un MutationObserver
   remet alors les blocs en place.

   Un bloc : un bouton « Grégorien » (aria-expanded), replié à l'ouverture de
   la page. La partition est calculée à la première ouverture, recalculée
   quand la largeur de sa colonne change ; le même bouton la replie.

   Couleurs : exsurge écrit des couleurs fixes dans le SVG. On lui donne des
   couleurs « repères » que css/gregorien.css remplace par l'encre, le rouge
   et le papier du thème : la partition suit le thème sans être recalculée,
   et s'imprime toujours en thème clair.
   ========================================================================= */

(function () {
  'use strict';

  /* Variables de données connues, une par section */
  var DONNEES = ['GREGORIEN_MISSEL', 'GREGORIEN_PRIERES', 'GREGORIEN_CEREMONIAL'];

  /* Couleurs repères (voir css/gregorien.css) ; le texte et le rouge passent
     par la feuille de style interne du SVG, qui accepte les variables CSS */
  var REPERE_ENCRE = '#010101';
  var REPERE_PAPIER = '#030303';

  /* Hauteur de la portée (quatre lignes) par rapport au corps du texte :
     l'intervalle entre deux lignes vaut alors un peu moins d'un demi-corps */
  var PORTEE_PAR_CORPS = 2.85;

  /* Attente avant de recalculer quand la largeur change (ms) */
  var DELAI_LARGEUR = 150;

  var partitions = [];
  DONNEES.forEach(function (nom) {
    if (Array.isArray(window[nom])) partitions = partitions.concat(window[nom]);
  });
  var main = document.querySelector('main');
  if (!partitions.length || !main || typeof exsurge === 'undefined') return;

  /* État de chaque partition, gardé quand la page reconstruit son contenu */
  var etats = {};
  partitions.forEach(function (p) {
    etats[p.ancre] = { ouverte: false, score: null, corps: 0, largeur: 0, minuterie: 0 };
  });

  /* ---------------------------------------------------------------------
     Contexte exsurge, commun à toutes les partitions de la page
     --------------------------------------------------------------------- */
  var ctxt = null;
  var corpsDuContexte = 0;

  function contexte(zone) {
    var corps = parseFloat(getComputedStyle(zone).fontSize) || 18;
    if (!ctxt) {
      ctxt = new exsurge.ChantContext();
      ctxt.neumeLineColor = ctxt.staffLineColor = ctxt.dividerLineColor = REPERE_ENCRE;
      ctxt.negativeFillColor = REPERE_PAPIER;
    }
    if (corps !== corpsDuContexte) {
      // Police du site (celle du texte qui entoure la partition), au corps du texte
      ctxt.textColor = 'var(--encre)';
      ctxt.setFont(getComputedStyle(zone).fontFamily, corps);
      ctxt.setRubricColor('var(--rouge)');
      ctxt.setStaffHeight(corps * PORTEE_PAR_CORPS);
      corpsDuContexte = corps;
    }
    return corps;
  }

  /* Partition exsurge d'après le GABC des données (en-tête compris :
     mode, initiale, nombre de lignes de la portée) */
  function creerScore(p) {
    var mappings = exsurge.Gabc.createMappingsFromSource(ctxt, p.gabc);
    var score = new exsurge.ChantScore(ctxt, mappings, true);
    exsurge.Gabc.applyHeader(score, ctxt, new exsurge.GabcHeader(p.gabc), { legacy: true });
    return score;
  }

  /* ---------------------------------------------------------------------
     File d'attente : une seule mise en page à la fois (le contexte est
     commun, et la mise en page d'exsurge est asynchrone)
     --------------------------------------------------------------------- */
  var file = [];
  var occupe = false;

  function demanderRendu(p) {
    if (file.indexOf(p) === -1) file.push(p);
    suivant();
  }

  function suivant() {
    if (occupe || !file.length) return;
    occupe = true;
    var p = file.shift();
    rendre(p, function () { occupe = false; suivant(); });
  }

  function rendre(p, fin) {
    var bloc = blocDe(p.ancre);
    var e = etats[p.ancre];
    var zone = bloc && bloc.querySelector('.partition-gregorienne');
    if (!zone || !e.ouverte) { fin(); return; }
    var largeur = Math.floor(zone.clientWidth);
    if (!largeur) { fin(); return; }
    try {
      var corps = contexte(zone);
      if (!e.score || e.corps !== corps) { e.score = creerScore(p); e.corps = corps; }
      e.score.performLayoutAsync(ctxt, function () {
        try {
          e.score.layoutChantLines(ctxt, largeur, function () {
            // Un SVG par ligne de portée : à l'impression, la page peut se
            // couper entre deux lignes
            zone.innerHTML = e.score.createSvgForEachLine(ctxt);
            Array.prototype.forEach.call(zone.querySelectorAll('svg'), function (s) {
              s.setAttribute('aria-hidden', 'true');
              s.setAttribute('focusable', 'false');
            });
            e.largeur = largeur;
            fin();
          });
        } catch (err) { echec(zone, err); fin(); }
      });
    } catch (err) { echec(zone, err); fin(); }
  }

  function echec(zone, err) {
    zone.innerHTML = '<p class="echec-gregorien">La partition n’a pas pu être affichée.</p>';
    if (window.console) console.error('Grégorien :', err);
  }

  /* ---------------------------------------------------------------------
     Blocs : création, place dans la page, ouverture et fermeture
     --------------------------------------------------------------------- */
  function echapper(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Élément du contenu principal qui porte l'ancre (les fenêtres <dialog>
     sont hors de <main> : aucune partition n'y est placée) */
  function cibleDe(ancre) {
    var el = document.getElementById(ancre);
    if (el && main.contains(el)) return el;
    return main.querySelector('[data-priere="' + ancre + '"]');
  }

  function blocDe(ancre) {
    return main.querySelector('.gregorien[data-ancre="' + ancre + '"]');
  }

  function creerBloc(p) {
    var id = 'gregorien-' + p.ancre;
    var bloc = document.createElement('div');
    bloc.className = 'gregorien';
    bloc.setAttribute('data-ancre', p.ancre);
    bloc.innerHTML =
      '<button type="button" class="bouton-gregorien" aria-expanded="false" aria-controls="' + id + '">' +
        '<span class="intitule-gregorien">Grégorien</span></button>' +
      '<div class="corps-gregorien" id="' + id + '" hidden>' +
        '<p class="legende-gregorien">' + echapper(p.titre) + '</p>' +
        '<div class="partition-gregorienne" role="img" aria-label="' +
          echapper('Partition grégorienne : ' + p.titre) + '"></div>' +
      '</div>';
    bloc.querySelector('button').addEventListener('click', function () {
      basculer(p, !etats[p.ancre].ouverte);
    });
    return bloc;
  }

  function basculer(p, ouvrir) {
    var bloc = blocDe(p.ancre);
    if (!bloc) return;
    var e = etats[p.ancre];
    e.ouverte = ouvrir;
    bloc.querySelector('.bouton-gregorien').setAttribute('aria-expanded', ouvrir ? 'true' : 'false');
    bloc.querySelector('.corps-gregorien').hidden = !ouvrir;
    var zone = bloc.querySelector('.partition-gregorienne');
    if (ouvrir) {
      surveillerLargeur(zone);
      // Déjà dessinée à cette largeur : rien à refaire
      if (!zone.firstChild || Math.floor(zone.clientWidth) !== e.largeur) demanderRendu(p);
    }
  }

  /* Place les blocs manquants ; un bloc qui était ouvert est rouvert (la
     page a reconstruit son contenu, par exemple après un changement de
     réglage) */
  function placerTout() {
    partitions.forEach(function (p) {
      var cible = cibleDe(p.ancre);
      if (!cible || blocDe(p.ancre)) return;
      cible.appendChild(creerBloc(p));
      if (etats[p.ancre].ouverte) {
        etats[p.ancre].largeur = 0;
        basculer(p, true);
      }
    });
  }

  /* ---------------------------------------------------------------------
     Largeur : recalcul quand la colonne change de largeur
     --------------------------------------------------------------------- */
  var observateurLargeur = window.ResizeObserver ? new ResizeObserver(function (entrees) {
    entrees.forEach(function (entree) { largeurChangee(entree.target); });
  }) : null;

  function surveillerLargeur(zone) {
    if (observateurLargeur) observateurLargeur.observe(zone);
  }

  function largeurChangee(zone) {
    var bloc = zone.closest('.gregorien');
    if (!bloc) return;
    var ancre = bloc.getAttribute('data-ancre');
    var e = etats[ancre];
    if (!e || !e.ouverte) return;
    var largeur = Math.floor(zone.clientWidth);
    if (!largeur || largeur === e.largeur) return;
    clearTimeout(e.minuterie);
    e.minuterie = setTimeout(function () {
      // Entre-temps, un rendu a pu se faire à cette largeur
      if (Math.floor(zone.clientWidth) === e.largeur) return;
      partitions.forEach(function (p) { if (p.ancre === ancre) demanderRendu(p); });
    }, DELAI_LARGEUR);
  }

  // Navigateur sans ResizeObserver : on suit la largeur de la fenêtre
  if (!observateurLargeur) {
    window.addEventListener('resize', function () {
      Array.prototype.forEach.call(main.querySelectorAll('.partition-gregorienne'), largeurChangee);
    });
  }

  /* ---------------------------------------------------------------------
     Démarrage
     --------------------------------------------------------------------- */
  var prevu = false;
  function planifier() {
    if (prevu) return;
    prevu = true;
    window.requestAnimationFrame(function () { prevu = false; placerTout(); });
  }
  new MutationObserver(planifier).observe(main, { childList: true, subtree: true });
  placerTout();
})();
