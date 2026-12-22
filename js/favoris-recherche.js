/* =========================================================================
   favoris-recherche.js — Recherche et favoris des Chants et des Prières
   -------------------------------------------------------------------------
   Outils communs à js/chants.js et js/prieres.js, chargés avant eux.
   Définit la variable globale FavorisRecherche :

     normaliser(texte)       texte comparable : minuscules, sans accents,
                             æ → ae, œ → oe, j → i, ponctuation → espace
                             (« Salve Regína », « salve regina » et
                             « SALVE REGINA » donnent le même texte)
     correspond(requete, textes)
                             vrai si chaque mot de la requête se trouve dans
                             l'un des textes (titre latin, titre français…)
     Favoris(cle)            liste de favoris gardée sur l'appareil
                             (localStorage, toujours dans un try/catch) :
                             contient(id), basculer(id), retirer(id), liste()
     bouton(id, actif)       bouton « Ajouter aux favoris » ou « Retirer des
                             favoris », placé sous le titre d'une page
     libelle(bouton, actif)  met à jour le libellé de ce bouton

   Rien n'est envoyé : la recherche se fait dans la page, avec les données
   déjà chargées, et les favoris restent sur l'appareil du visiteur.
   ========================================================================= */

var FavorisRecherche = (function () {
  'use strict';

  /* Texte comparable. La décomposition NFD sépare chaque lettre de son
     accent (« á » → « a » + accent aigu) ; « ǽ » devient « æ » + accent, puis
     « ae ». Le j des livres liturgiques (« Jesu ») vaut le i du site. */
  function normaliser(texte) {
    return String(texte || '').toLowerCase()
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/j/g, 'i')
      .replace(/[^a-z0-9]+/g, ' ').trim();
  }

  /* Chaque mot de la requête doit apparaître (début, milieu ou fin d'un mot)
     dans l'ensemble des textes donnés */
  function correspond(requete, textes) {
    var mots = normaliser(requete).split(' ').filter(Boolean);
    if (!mots.length) return false;
    var botte = ' ' + textes.map(normaliser).join(' ') + ' ';
    return mots.every(function (mot) { return botte.indexOf(mot) !== -1; });
  }

  /* Favoris : liste d'ancres, dans l'ordre où ils ont été ajoutés (les pages
     les affichent dans l'ordre de leur sommaire) */
  function Favoris(cle) {
    var ids = [];
    try {
      var lu = JSON.parse(window.localStorage.getItem(cle) || '[]');
      if (Array.isArray(lu)) ids = lu.filter(function (id) { return typeof id === 'string'; });
    } catch (err) { /* stockage refusé ou illisible : aucun favori */ }

    function ecrire() {
      try { window.localStorage.setItem(cle, JSON.stringify(ids)); } catch (err) { /* ignoré */ }
    }
    return {
      contient: function (id) { return ids.indexOf(id) !== -1; },
      liste: function () { return ids.slice(); },
      basculer: function (id) {
        var i = ids.indexOf(id);
        if (i === -1) ids.push(id); else ids.splice(i, 1);
        ecrire();
        return i === -1;   // vrai : le favori vient d'être ajouté
      },
      retirer: function (id) {
        var i = ids.indexOf(id);
        if (i !== -1) { ids.splice(i, 1); ecrire(); }
      }
    };
  }

  /* Bouton sous le titre. Son libellé dit l'action (« Ajouter », « Retirer ») ;
     l'étoile pleine, en rouge, double le mot « Retirer » : l'état ne repose
     jamais sur la couleur ni sur le signe seuls. */
  function contenuBouton(actif) {
    return actif
      ? '<span class="etoile-favori" aria-hidden="true">★</span> Retirer des favoris'
      : 'Ajouter aux favoris';
  }
  function bouton(id, actif) {
    return '<p class="ligne-favori"><button type="button" class="bouton-favori" data-favori="' + id + '">' +
      contenuBouton(actif) + '</button></p>';
  }
  function libelle(element, actif) { element.innerHTML = contenuBouton(actif); }

  return { normaliser: normaliser, correspond: correspond, Favoris: Favoris, bouton: bouton, libelle: libelle };
})();
