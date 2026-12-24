/* =========================================================================
   gregorien.js — Partitions grégoriennes, rendues par exsurge
   -------------------------------------------------------------------------
   Règles : .claude/rules/gregorien.md. Contrôles : outils/verifier-gregorien.js.

   Chargé seulement sur une page qui a des partitions, à la fin de <body>,
   après le script de la page, dans cet ordre :
     js/exsurge/exsurge.min.js   la bibliothèque (GABC → SVG) : variable exsurge
     js/gregorien/<section>.js   les données : variable GREGORIEN_<SECTION>
     js/chant-player.js          la lecture audio : variable ChantPlayer
     js/gregorien.js             ce fichier
   et css/gregorien.css dans <head>, après la feuille de la page.

   Une partition est découpée en pièces. Chaque pièce est la mélodie d'un
   élément du texte : dans l'élément du contenu principal (<main>) qui porte
   l'ancre de la partition (id="<ancre>", data-priere="<ancre>" pour une
   prière, data-chant="<ancre>" pour un chant), l'élément marqué data-element="<numéro>" par le script de la
   page. La zone de la pièce est ajoutée à la fin de cet élément.
   Une pièce « modèle » (modele: true) ne note que quelques invocations
   d'une série de litanies : sa zone se place en tête de l'élément, sous une
   courte légende, et le texte de la série reste visible. Plusieurs fichiers
   sources peuvent donner chacun une partition sous la même ancre.

   L'affichage « Partition » est un réglage de la page : elle met alors la
   classe affichage-gregorien sur <body>. css/gregorien.css montre les zones
   et masque à l'œil le texte des éléments qui ont une pièce (les lecteurs
   d'écran le lisent toujours) ; les rubriques restent entre les pièces.
   Une zone n'est dessinée que lorsqu'elle est visible : un ResizeObserver
   voit sa largeur passer de 0 à la largeur de la colonne, au choix du
   réglage, puis à chaque changement de largeur. Les pages reconstruisent
   leur contenu (autre prière, autre vue) : un MutationObserver remet les
   zones en place.

   Couleurs : exsurge écrit des couleurs fixes dans le SVG. On lui donne des
   couleurs « repères » que css/gregorien.css remplace par l'encre, le rouge
   et le papier du thème : la partition suit le thème sans être recalculée,
   et s'imprime toujours en thème clair.
   ========================================================================= */

(function () {
  'use strict';

  /* Variables de données connues, une par section */
  var DONNEES = ['GREGORIEN_MISSEL', 'GREGORIEN_PRIERES', 'GREGORIEN_CHANTS', 'GREGORIEN_CEREMONIAL'];

  /* Couleurs repères (voir css/gregorien.css) ; le texte et le rouge passent
     par la feuille de style interne du SVG, qui accepte les variables CSS */
  var REPERE_ENCRE = '#010101';
  var REPERE_PAPIER = '#030303';

  /* Hauteur de la portée (quatre lignes) par rapport au corps du texte :
     l'intervalle entre deux lignes vaut alors un peu moins d'un demi-corps */
  var PORTEE_PAR_CORPS = 2.85;

  /* Attente avant de dessiner quand la largeur change (ms) */
  var DELAI_LARGEUR = 150;

  var partitions = [];
  DONNEES.forEach(function (nom) {
    if (Array.isArray(window[nom])) partitions = partitions.concat(window[nom]);
  });
  var main = document.querySelector('main');
  if (!partitions.length || !main || typeof exsurge === 'undefined') return;

  /* Les pièces, chacune avec son GABC complet et son état (gardé quand la
     page reconstruit son contenu) */
  var pieces = {};
  var modeles = {};   // nombre de pièces modèles déjà vues par élément
  partitions.forEach(function (p) {
    p.pieces.forEach(function (piece) {
      var cle = p.ancre + '/' + piece.element;
      if (piece.modele) {
        modeles[cle] = (modeles[cle] || 0) + 1;
        cle += '/modele-' + modeles[cle];
      }
      pieces[cle] = {
        cle: cle, ancre: p.ancre, element: piece.element, titre: p.titre,
        modele: !!piece.modele,
        adaptation: !!(p.origine && p.origine.type === 'adaptation'),
        // Lecture audio : pièces distinctes, note du do imposée
        lectureSeparee: p.lecture === 'separee',
        hauteurDo: p.hauteurDo || '',
        gabc: gabcDeLaPiece(p, piece),
        score: null, corps: 0, largeur: 0, minuterie: 0
      };
    });
  });

  /* GABC d'une pièce : l'en-tête de la partition, sans grande initiale (une
     pièce se lit comme le texte qu'elle remplace), puis la clé et les notes */
  function gabcDeLaPiece(p, piece) {
    var entete = p.entete.replace(/initial-style:\s*\d+\s*;/, 'initial-style: 0;');
    if (!/initial-style:/.test(entete)) entete += '\ninitial-style: 0;';
    return entete + '\n%%\n(' + p.cle + ') ' + piece.gabc;
  }

  /* ---------------------------------------------------------------------
     Contexte exsurge, commun à toutes les pièces de la page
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

  function creerScore(piece) {
    var mappings = exsurge.Gabc.createMappingsFromSource(ctxt, piece.gabc);
    var score = new exsurge.ChantScore(ctxt, mappings, true);
    exsurge.Gabc.applyHeader(score, ctxt, new exsurge.GabcHeader(piece.gabc), { legacy: true });
    return score;
  }

  /* ---------------------------------------------------------------------
     File d'attente : une seule mise en page à la fois (le contexte est
     commun, et la mise en page d'exsurge est asynchrone)
     --------------------------------------------------------------------- */
  var file = [];
  var occupe = false;

  function demanderRendu(piece) {
    if (file.indexOf(piece) === -1) file.push(piece);
    suivant();
  }

  function suivant() {
    if (occupe || !file.length) return;
    occupe = true;
    var piece = file.shift();
    rendre(piece, function () { occupe = false; if (piece.fini) piece.fini(); suivant(); });
  }

  function rendre(piece, fin) {
    var zone = piece.zone || zoneDe(piece.cle);   // zone imprimée, ou celle de la page
    var largeur = zone ? Math.floor(zone.clientWidth) : 0;
    // Zone retirée ou masquée (autre affichage) : rien à dessiner
    if (!largeur || largeur === piece.largeur && zone.firstChild) { fin(); return; }
    try {
      var corps = contexte(zone);
      if (!piece.score || piece.corps !== corps) { piece.score = creerScore(piece); piece.corps = corps; }
      piece.score.performLayoutAsync(ctxt, function () {
        try {
          piece.score.layoutChantLines(ctxt, largeur, function () {
            // Un SVG par ligne de portée : à l'impression, la page peut se
            // couper entre deux lignes
            zone.innerHTML = piece.score.createSvgForEachLine(ctxt);
            Array.prototype.forEach.call(zone.querySelectorAll('svg'), function (s) {
              s.setAttribute('aria-hidden', 'true');
              s.setAttribute('focusable', 'false');
            });
            // Creux des notes (note creuse, punctum cavum) : les glyphes sont
            // réutilisés par <use>, dont les copies ne voient pas les règles
            // de css/gregorien.css ; le style écrit sur l'original, lui, est
            // copié, et la variable du thème s'y résout
            Array.prototype.forEach.call(zone.querySelectorAll('[fill="' + REPERE_PAPIER + '"]'), function (e) {
              e.style.fill = 'var(--papier)';
            });
            piece.largeur = largeur;
            // Lecture audio (js/chant-player.js) : notes et toucher de la zone
            if (window.ChantPlayer && !piece.zone) ChantPlayer.brancher(zone, piece.score, { ancre: piece.ancre, separee: piece.lectureSeparee, hauteurDo: piece.hauteurDo });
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
     Zones : place dans la page
     --------------------------------------------------------------------- */
  /* Élément du contenu principal qui porte l'ancre (les fenêtres <dialog>
     sont hors de <main> : aucune partition n'y est placée) */
  function cibleDe(ancre) {
    var el = document.getElementById(ancre);
    if (el && main.contains(el)) return el;
    return main.querySelector('[data-priere="' + ancre + '"], [data-chant="' + ancre + '"]');
  }

  function zoneDe(cle) {
    return main.querySelector('.piece-gregorienne[data-piece="' + cle + '"]');
  }

  function placerTout() {
    Object.keys(pieces).forEach(function (cle) {
      var piece = pieces[cle];
      if (zoneDe(cle)) return;
      var cible = cibleDe(piece.ancre);
      var element = cible && cible.querySelector('[data-element="' + piece.element + '"]');
      if (!element) return;
      var zone = document.createElement('div');
      zone.className = 'piece-gregorienne';
      zone.setAttribute('data-piece', cle);
      zone.setAttribute('role', 'img');
      zone.setAttribute('aria-label', 'Partition grégorienne');
      if (piece.adaptation) signalerAdaptation(cible);
      if (piece.modele) placerModele(element, zone);
      else {
        element.classList.add('a-piece-gregorienne');
        element.appendChild(zone);
      }
      piece.largeur = 0;   // nouvelle zone, vide : à dessiner
      surveillerLargeur(zone);
    });
  }

  /* Mélodie adaptée (litanies sans mélodie propre) : la page le dit une
     fois, sous le titre de la prière (et sous le bouton des favoris) */
  function signalerAdaptation(cible) {
    if (cible.querySelector('.avis-adaptation-gregorienne')) return;
    var avis = document.createElement('p');
    avis.className = 'avis-adaptation-gregorienne';
    avis.textContent = 'Mélodie des litanies des Saints, adaptée à ce texte.';
    var titre = cible.querySelector('.ligne-favori') || cible.querySelector('h1, h2');
    if (titre) titre.parentNode.insertBefore(avis, titre.nextSibling);
    else cible.insertBefore(avis, cible.firstChild);
  }

  /* Pièce modèle : en tête de l'élément, sous la légende (posée une fois),
     après les modèles déjà placés ; le texte de la série reste visible */
  function placerModele(element, zone) {
    zone.classList.add('modele-gregorien');
    element.classList.add('a-modele-gregorien');
    var legende = element.querySelector(':scope > .legende-modele-gregorien');
    if (!legende) {
      legende = document.createElement('p');
      legende.className = 'legende-modele-gregorien';
      legende.textContent = 'Seules ces invocations sont notées ; la série suit en texte.';
      element.insertBefore(legende, element.firstChild);
    }
    var derniers = element.querySelectorAll(':scope > .modele-gregorien');
    var apres = derniers.length ? derniers[derniers.length - 1] : legende;
    element.insertBefore(zone, apres.nextSibling);
  }

  /* ---------------------------------------------------------------------
     Impression (js/imprimer.js) : dessine les partitions des passages que
     contient « racine », hors de la page, à la largeur de racine. fini() est
     appelé quand toutes le sont. Le script de la page a marqué les éléments
     (data-element) ; une ancre y est un data-id, un data-priere ou un
     data-chant. Ni lecture audio, ni recalcul.
     --------------------------------------------------------------------- */
  function dessinerDans(racine, fini) {
    var restent = 1;
    function une() { if (!--restent) fini(); }
    Object.keys(pieces).forEach(function (cle) {
      var piece = pieces[cle], a = '="' + piece.ancre + '"]';
      Array.prototype.forEach.call(racine.querySelectorAll('[data-id' + a + ', [data-priere' + a + ', [data-chant' + a), function (cible) {
        var element = cible.querySelector('[data-element="' + piece.element + '"]');
        if (!element) return;
        // Seulement dans un morceau imprimé avec ses partitions
        var morceau = cible.closest('.affichage-gregorien');
        if (!morceau || !racine.contains(morceau)) return;
        var zone = document.createElement('div');
        zone.className = 'piece-gregorienne';
        if (piece.adaptation) signalerAdaptation(cible);
        if (piece.modele) placerModele(element, zone);
        else {
          element.classList.add('a-piece-gregorienne');
          element.appendChild(zone);
        }
        restent++;
        // Copie de la pièce : l'état de celle de la page ne change pas
        file.push({ zone: zone, gabc: piece.gabc, score: null, corps: 0, largeur: 0, fini: une });
      });
    });
    suivant();
    une();
  }
  window.Gregorien = { dessinerDans: dessinerDans };

  /* ---------------------------------------------------------------------
     Largeur : dessin quand la zone devient visible ou change de largeur
     --------------------------------------------------------------------- */
  var observateurLargeur = window.ResizeObserver ? new ResizeObserver(function (entrees) {
    entrees.forEach(function (entree) { largeurChangee(entree.target); });
  }) : null;

  function surveillerLargeur(zone) {
    if (observateurLargeur) observateurLargeur.observe(zone);
    else largeurChangee(zone);
  }

  function largeurChangee(zone) {
    var piece = pieces[zone.getAttribute('data-piece')];
    if (!piece) return;
    var largeur = Math.floor(zone.clientWidth);
    if (!largeur || largeur === piece.largeur && zone.firstChild) return;
    clearTimeout(piece.minuterie);
    // Première fois : tout de suite ; ensuite, quand la largeur ne bouge plus
    piece.minuterie = setTimeout(function () { demanderRendu(piece); }, zone.firstChild ? DELAI_LARGEUR : 0);
  }

  // Navigateur sans ResizeObserver : on suit la fenêtre et le réglage
  if (!observateurLargeur) {
    var toutes = function () {
      Array.prototype.forEach.call(main.querySelectorAll('.piece-gregorienne'), largeurChangee);
    };
    window.addEventListener('resize', toutes);
    new MutationObserver(toutes).observe(document.body, { attributes: true, attributeFilter: ['class'] });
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
