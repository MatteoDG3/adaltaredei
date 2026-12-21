/* =========================================================================
   menu.js — Menu plein écran du téléphone, commun à toutes les pages
   -------------------------------------------------------------------------
   À charger dans <head>, juste après js/theme.js, par une balise script
   classique : la classe « menu-actif » est posée sur <html> avant le premier
   affichage. C'est elle qui, sous 768 px, remplace la ligne de navigation
   par le bouton aux trois traits (css/commun.css, bloc 4). Sans JavaScript,
   la classe manque et la navigation reste visible sous le nom du site.

   Ouvert, l'en-tête (.entete-site) couvre tout l'écran : classe
   « menu-ouvert » sur <html>. Le reste de la page devient inerte (ni clic,
   ni focus, ni lecture d'écran) et ne défile plus.

   Le menu se ferme : avec le même bouton, avec la touche Échap, avec le
   geste « retour » d'Android (si le navigateur a CloseWatcher), quand on
   quitte la page, ou quand la fenêtre devient large.
   ========================================================================= */

(function () {
  'use strict';

  var racine = document.documentElement;
  racine.classList.add('menu-actif');

  function brancher() {
    var entete = document.querySelector('.entete-site');
    var bouton = entete && entete.querySelector('.bouton-menu');
    if (!bouton) return;

    var ouvert = false;
    var gardien = null;   // CloseWatcher : geste « retour » du système

    /* Rend inerte, ou de nouveau actif, tout ce qui n'est pas l'en-tête */
    function figerPage(oui) {
      Array.prototype.forEach.call(document.body.children, function (e) {
        if (e !== entete && e.tagName !== 'SCRIPT') e.inert = oui;
      });
    }

    function ouvrir() {
      if (ouvert) return;
      ouvert = true;
      racine.classList.add('menu-ouvert');
      bouton.setAttribute('aria-expanded', 'true');
      figerPage(true);
      if ('CloseWatcher' in window) {
        gardien = new window.CloseWatcher();
        gardien.onclose = fermer;
      }
    }

    function fermer() {
      if (!ouvert) return;
      ouvert = false;
      racine.classList.remove('menu-ouvert');
      bouton.setAttribute('aria-expanded', 'false');
      figerPage(false);
      if (gardien) { gardien.destroy(); gardien = null; }
    }

    bouton.addEventListener('click', function () {
      if (ouvert) fermer(); else ouvrir();
    });

    document.addEventListener('keydown', function (ev) {
      if (ev.key !== 'Escape' || !ouvert) return;
      fermer();
      bouton.focus();
    });

    /* Lien vers un endroit de la même page (« # » du fichier unique) : la
       page ne change pas, il faut fermer ici. */
    entete.addEventListener('click', function (ev) {
      var lien = ev.target.closest('a[href]');
      if (lien && lien.getAttribute('href').charAt(0) === '#') fermer();
    });

    /* Page quittée : au retour par l'historique, le menu est fermé */
    window.addEventListener('pagehide', fermer);

    /* Fenêtre élargie (téléphone tourné, tablette) : la navigation reprend
       sa ligne, le menu n'a plus lieu d'être */
    var large = window.matchMedia('(min-width: 768px)');
    if (large.addEventListener) {
      large.addEventListener('change', function () { if (large.matches) fermer(); });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', brancher);
  } else {
    brancher();
  }
})();
