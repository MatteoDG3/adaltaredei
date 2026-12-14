/* =========================================================================
   theme.js — Thème clair ou sombre, commun à toutes les pages
   -------------------------------------------------------------------------
   À charger dans <head>, AVANT les feuilles de style, par une balise script
   classique (sans defer) : le thème choisi est posé sur <html> avant le
   premier affichage, ce qui évite tout clignotement de l'autre thème.

   Par défaut, rien n'est posé : la feuille de style suit le réglage de
   l'appareil (prefers-color-scheme). Le bouton .bouton-theme enregistre
   un choix explicite (« clair » ou « sombre ») dans localStorage.
   ========================================================================= */

(function () {
  'use strict';

  var CLE_THEME = 'ad-altare-dei-theme';
  var racine = document.documentElement;

  /* Lecture et écriture protégées : certains navigateurs refusent
     localStorage pour les fichiers ouverts depuis le disque. */
  function lireChoix() {
    try {
      var t = window.localStorage.getItem(CLE_THEME);
      return (t === 'clair' || t === 'sombre') ? t : null;
    } catch (err) { return null; }
  }
  function ecrireChoix(t) {
    try { window.localStorage.setItem(CLE_THEME, t); } catch (err) { /* ignoré */ }
  }

  /* 1. Tout de suite : appliquer le choix mémorisé */
  var choix = lireChoix();
  if (choix) racine.setAttribute('data-theme', choix);

  /* Thème réellement affiché : choix explicite, sinon réglage de l'appareil */
  function themeAffiche() {
    var t = racine.getAttribute('data-theme');
    if (t) return t;
    return (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'sombre' : 'clair';
  }

  /* Le bouton dit ce qu'il fera, en toutes lettres */
  function mettreAJourBouton(bouton) {
    var autre = themeAffiche() === 'sombre' ? 'clair' : 'sombre';
    bouton.textContent = 'Thème ' + autre;
    bouton.setAttribute('aria-label', 'Passer au thème ' + autre);
  }

  /* 2. Une fois la page lue : brancher le ou les boutons */
  function brancher() {
    var boutons = document.querySelectorAll('.bouton-theme');
    Array.prototype.forEach.call(boutons, function (b) {
      mettreAJourBouton(b);
      b.addEventListener('click', function () {
        var nouveau = themeAffiche() === 'sombre' ? 'clair' : 'sombre';
        racine.setAttribute('data-theme', nouveau);
        ecrireChoix(nouveau);
        Array.prototype.forEach.call(boutons, mettreAJourBouton);
        // Les pages qui dessinent elles-mêmes (plan du chœur) peuvent écouter cet événement.
        document.dispatchEvent(new CustomEvent('changement-theme', { detail: nouveau }));
      });
    });
    // Réglage de l'appareil modifié pendant la visite, sans choix explicite
    if (window.matchMedia) {
      var mq = window.matchMedia('(prefers-color-scheme: dark)');
      var surChangement = function () { Array.prototype.forEach.call(boutons, mettreAJourBouton); };
      if (mq.addEventListener) mq.addEventListener('change', surChangement);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', brancher);
  } else {
    brancher();
  }
})();
