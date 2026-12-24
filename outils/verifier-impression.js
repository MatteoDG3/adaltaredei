/* =========================================================================
   verifier-impression.js — Contrôles de l'outil « Imprimer »
   (js/imprimer.js, css/imprimer.css, js/fiche-messe.js)
   -------------------------------------------------------------------------
   Appelé par outils/verifier.js, qui lui passe les données du Cérémonial
   déjà chargées. Contrôle :
     1. les pages : chaque page de PAGES charge css/imprimer.css après sa
        feuille et js/imprimer.js avant son script ; aucune autre page ;
     2. l'impression n'est lancée que par js/imprimer.js ;
     3. la fiche pour la messe : champ « fiche » d'une action (false, ou un
        texte propre au papier, en style bref), signaux abrégés tous
        utilisés ;
     4. la place : pour chaque fonction de chaque configuration, la fiche
        doit tenir sur une feuille A4 recto verso au plus petit corps
        permis. La hauteur est estimée d'après le nombre de signes ; le
        plafond a été étalonné dans le navigateur, où toutes les fiches
        différentes tiennent. Une fiche qui le dépasse est à mesurer dans la
        page (FicheMesse.remplir donne « tient »), ou à raccourcir.
   ========================================================================= */

'use strict';

/* Page → script qui installe le bouton */
var PAGES = {
  'index.html': 'js/ordo/ordo.js',
  'ceremonial.html': 'js/fiche-messe.js',
  'missel.html': 'js/missel.js',
  'prieres.html': 'js/prieres.js',
  'chants.html': 'js/chants.js',
  'reponses.html': 'js/reponses.js'
};

/* Estimation au corps de 11 points, en points : colonne de 92 mm, environ
   SIGNES signes par ligne, interligne de 12,65 points */
var SIGNES = 54, INTERLIGNE = 12.65;
var PLACE = 4 * 262 * 72 / 25.4;   // quatre colonnes de 262 mm
var PLAFOND = 1;

module.exports = function (erreur, contexte, lire, pagesRacine) {
  var FicheMesse = contexte.FicheMesse, C = contexte.DONNEES_COMMUN;
  var bilan = { pages: 0, feuilles: 0, pleine: 0, laPlusPleine: '' };
  var signaux = {}, vues = {};

  /* 1. Pages */
  pagesRacine.forEach(function (page) {
    var html = lire(page), script = PAGES[page];
    var css = html.indexOf('href="css/imprimer.css"'), js = html.indexOf('src="js/imprimer.js"');
    if (!script) {
      if (css !== -1 || js !== -1) erreur(page + ' : outil d’impression chargé, page absente de PAGES (outils/verifier-impression.js)');
      return;
    }
    bilan.pages++;
    if (css === -1 || js === -1) { erreur(page + ' : css/imprimer.css ou js/imprimer.js n’est pas chargé'); return; }
    if (html.indexOf('rel="stylesheet"', css) !== -1) erreur(page + ' : css/imprimer.css doit être la dernière feuille de style');
    if (js > html.indexOf('src="' + script + '"')) erreur(page + ' : js/imprimer.js doit être chargé avant ' + script);
    if (lire(script).indexOf('Impression.installer(') === -1) erreur(script + ' : bouton « Imprimer » non installé');
  });

  /* 2. Une seule porte */
  Object.keys(PAGES).forEach(function (page) {
    lire(page).replace(/<script[^>]*src="([^"]+)"/g, function (tout, src) {
      if (src !== 'js/imprimer.js' && !/\.min\.js$|abcjs/.test(src) && /window\.print\(/.test(lire(src))) erreur(src + ' : window.print() est réservé à js/imprimer.js');
      return tout;
    });
  });

  /* 3. Une action du Cérémonial */
  function action(a, ou) {
    if (a.signal in C.signauxCourts) signaux[a.signal] = true;
    if (!('fiche' in a) || a.fiche === false) return;
    if (typeof a.fiche !== 'string' || !a.fiche.trim()) { erreur(ou + ' : « fiche » vaut false ou un texte'); return; }
    if (a.fiche === a.action) erreur(ou + ' : « fiche » identique au geste, à retirer');
    if (/^(Il|Elle|Ils|Le célébrant|L’évêque) /.test(a.fiche)) erreur(ou + ' : « fiche » en style bref, sans « ' + a.fiche.split(' ')[0] + '… »');
    if ((a.fiche.match(/\*\*/g) || []).length % 2) erreur(ou + ' : « fiche », ** non refermé');
  }

  /* 4. Une fiche : la feuille d'une fonction dans une configuration */
  function nu(html) { return html.replace(/<[^>]*>/g, '').length; }
  function feuille(etat, role, lieu) {
    var blocs = FicheMesse.blocs(etat, role), cle = JSON.stringify(blocs);
    if (!blocs.length || vues[cle]) return;
    vues[cle] = true;
    bilan.feuilles++;
    if (!blocs.some(function (b) { return b.type === 'geste'; })) erreur(lieu + ' : fiche pour la messe sans aucun geste');
    var hauteur = blocs.reduce(function (h, b) {
      return h + Math.ceil(nu(b.html) / SIGNES) * INTERLIGNE + (b.type === 'partie' ? 8 : 1.5);
    }, 0) / PLACE;
    if (hauteur > bilan.pleine) { bilan.pleine = hauteur; bilan.laPlusPleine = lieu; }
    if (hauteur > PLAFOND) erreur(lieu + ' : la fiche pour la messe risque de dépasser une feuille recto verso (' + Math.round(hauteur * 100) + ' % de la place) : mesurer dans la page, ou raccourcir');
  }

  function conclure() {
    Object.keys(C.signauxCourts).forEach(function (s) {
      if (!signaux[s]) erreur('signauxCourts : « ' + s + ' » n’est le signal d’aucune action');
      if (C.signauxCourts[s] !== false && !(C.signauxCourts[s] && typeof C.signauxCourts[s] === 'string')) erreur('signauxCourts : « ' + s + ' » vaut false ou un texte');
    });
    return bilan;
  }

  return { action: action, feuille: feuille, conclure: conclure };
};
