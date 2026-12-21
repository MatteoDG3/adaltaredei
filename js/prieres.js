/* =========================================================================
   prieres.js — Affichage des Prières (prieres.html)
   -------------------------------------------------------------------------
   Lit PRIERES (js/prieres/prieres.js), puis :
     1. affiche les rubriques et leurs prières, chacune sous son ancre ;
     2. construit le sommaire ;
     3. applique l'affichage choisi (latin et français, latin seul, français
        seul) et le mémorise (localStorage, dans un try/catch) ;
     4. ouvre dans une fenêtre une prière appelée par une autre (l'Ave Maria
        de l'Angélus).
   Aucun texte liturgique ici : tout vient des fichiers de données. La mise en
   forme des textes est dans js/textes.js, partagé avec le Missel.
   ========================================================================= */

(function () {
  'use strict';

  var CLE_REGLAGES = 'ad-altare-dei-prieres';
  var reglages = { affichage: 'bilingue' };
  var echapper = Textes.echapper;

  function $(id) { return document.getElementById(id); }

  /* Ancre → prière */
  var PAR_ID = {};
  PRIERES.forEach(function (r) {
    r.prieres.forEach(function (p) { PAR_ID[p.id] = p; });
  });

  /* ---------------------------------------------------------------------
     Réglages mémorisés
     --------------------------------------------------------------------- */
  function lireReglages() {
    try {
      var r = JSON.parse(window.localStorage.getItem(CLE_REGLAGES) || '{}');
      if (Textes.AFFICHAGES.indexOf(r.affichage) !== -1) reglages.affichage = r.affichage;
    } catch (err) { /* stockage refusé ou illisible : réglages par défaut */ }
  }
  function ecrireReglages() {
    try { window.localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages)); } catch (err) { /* ignoré */ }
  }

  /* ---------------------------------------------------------------------
     Rendu
     --------------------------------------------------------------------- */
  /* Prière appelée par une autre : son début, en lien. Un clic l'ouvre dans
     une fenêtre ; sans <dialog>, le lien mène à son texte dans la page. */
  function rendreRenvoi(el) {
    function lien(langue) {
      return '<p lang="' + langue + '"><a class="lien-priere" href="#' + el.cible + '" data-priere="' + el.cible + '">' +
        Textes.formaterTexte(el[langue]) + '</a></p>';
    }
    return '<div class="element texte"><div class="bilingue">' + lien('la') + lien('fr') + '</div></div>';
  }

  /* Série d'invocations d'une litanie. Le répons n'est écrit qu'à la première
     ligne, et à une ligne qui en a un autre ; les suivantes finissent par une
     virgule. */
  function rendreInvocations(el) {
    return '<div class="element invocations">' + el.lignes.map(function (ligne, i) {
      var repons = ligne[2] || (i === 0 ? el.repons : null);
      function paragraphe(langue, texte) {
        var fin = el.repons ? ',' : '';
        if (repons) fin += ' <span class="signe-repons" aria-label="Répons">℟.</span> ' + Textes.formaterTexte(repons[langue]);
        return '<p lang="' + langue + '">' + Textes.formaterTexte(texte) + fin + '</p>';
      }
      return '<div class="bilingue">' + paragraphe('la', ligne[0]) + paragraphe('fr', ligne[1]) + '</div>';
    }).join('') + '</div>';
  }

  function rendreElements(priere) {
    return priere.elements.map(function (el) {
      if (el.type === 'rubrique') return Textes.rendreRubrique(el);
      if (el.type === 'renvoi') return rendreRenvoi(el);
      if (el.type === 'invocations') return rendreInvocations(el);
      return Textes.rendreTexte(el, '');
    }).join('');
  }

  /* Titre français suivi du titre latin, sauf s'ils ne diffèrent que par les
     accents (« Regina cæli ») */
  function sansAccents(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function rendreTitre(p) {
    if (sansAccents(p.la) === sansAccents(p.fr)) return '<span class="titre-latin" lang="la">' + echapper(p.la) + '</span>';
    return echapper(p.fr) + ' <span class="reference" lang="la">' + echapper(p.la) + '</span>';
  }

  function rendrePage() {
    var html = '', sommaire = '';
    PRIERES.forEach(function (r) {
      html += '<section class="rubrique-prieres" aria-labelledby="' + r.id + '">' +
        '<h2 class="section-missel" id="' + r.id + '">' + echapper(r.fr) + '</h2>';
      sommaire += '<li><span class="section-sommaire">' + echapper(r.fr) + '</span><ol>';
      r.prieres.forEach(function (p) {
        html += '<section class="partie-missel priere" id="' + p.id + '" aria-labelledby="titre-' + p.id + '">' +
          '<h3 class="titre-partie-messe" id="titre-' + p.id + '">' + rendreTitre(p) + '</h3>' +
          rendreElements(p) +
          '<p class="retour-sommaire"><a href="#sommaire">Sommaire</a></p></section>';
        sommaire += '<li><a href="#' + p.id + '">' + echapper(p.fr) + '</a></li>';
      });
      html += '</section>';
      sommaire += '</ol></li>';
    });
    $('contenu-prieres').innerHTML = html;
    $('sommaire').innerHTML = '<ol>' + sommaire + '</ol>';
  }

  /* ---------------------------------------------------------------------
     Fenêtre d'une prière appelée par une autre (élément <dialog>, comme
     celle des pièces du jour dans js/missel.js)
     --------------------------------------------------------------------- */
  function brancherFenetre() {
    var fenetre = $('fenetre-priere');
    if (!fenetre.showModal) return;

    $('contenu-prieres').addEventListener('click', function (e) {
      var lien = e.target.closest('.lien-priere');
      if (!lien || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      var p = PAR_ID[lien.getAttribute('data-priere')];
      $('titre-fenetre-priere').innerHTML = rendreTitre(p);
      $('corps-priere').innerHTML = rendreElements(p);
      fenetre.showModal();
      $('corps-priere').scrollTop = 0;
    });
    $('fermer-priere').addEventListener('click', function () { fenetre.close(); });
    fenetre.addEventListener('click', function (e) {
      if (e.target === fenetre) fenetre.close();   // clic à côté
    });
    window.addEventListener('hashchange', function () { if (fenetre.open) fenetre.close(); });
  }

  /* ---------------------------------------------------------------------
     Réglages : formulaire, résumé, affichage
     --------------------------------------------------------------------- */
  function appliquerAffichage() {
    Textes.appliquerAffichage(reglages.affichage);
    $('resume-reglages').textContent = 'Affichage : ' + Textes.NOMS_AFFICHAGES[reglages.affichage];
    $('resume-impression').textContent = Textes.NOMS_AFFICHAGES[reglages.affichage];
  }

  function brancherReglages() {
    Array.prototype.forEach.call($('reglages').elements, function (champ) {
      if (champ.type !== 'radio') return;
      champ.checked = reglages.affichage === champ.value;
      champ.addEventListener('change', function () {
        if (!champ.checked) return;
        reglages.affichage = champ.value;
        ecrireReglages();
        appliquerAffichage();
      });
    });
    Textes.basculer($('bouton-reglages'), $('reglages'));
  }

  /* ---------------------------------------------------------------------
     Démarrage
     --------------------------------------------------------------------- */
  /* Le contenu est construit par ce script : l'ancre de l'adresse n'existait
     pas encore quand le navigateur l'a cherchée. */
  function allerALAncre() {
    var cible = $(decodeURIComponent(window.location.hash.replace(/^#/, '')));
    if (cible) cible.scrollIntoView();
  }

  if ('scrollRestoration' in window.history && window.location.hash) window.history.scrollRestoration = 'manual';

  lireReglages();
  rendrePage();
  brancherReglages();
  brancherFenetre();
  appliquerAffichage();
  allerALAncre();

  /* Quand la police est chargée, le texte se recompose et la cible se
     déplace : on y retourne, sauf si le lecteur a déjà fait défiler la page. */
  if (document.fonts && document.fonts.ready) {
    var positionInitiale = window.scrollY;
    document.fonts.ready.then(function () {
      if (window.scrollY === positionInitiale) allerALAncre();
    });
  }
})();
