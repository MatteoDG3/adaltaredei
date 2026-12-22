/* =========================================================================
   chants.js — Affichage des Chants (chants.html)
   -------------------------------------------------------------------------
   Lit CHANTS (js/chants/chants.js), puis :
     1. construit le sommaire, page d'accueil des Chants : les trois
        rubriques, leurs chants (titre, latin, usage), regroupés sous des
        intertitres ; une rubrique vide l'annonce en une phrase ;
     2. affiche un seul chant quand l'adresse porte son ancre
        (chants.html#messe-1) : fil d'Ariane, titre, usage, texte, chant
        précédent et suivant ; dans la colonne de gauche, les chants de sa
        rubrique. Le bouton « retour » du navigateur ramène au sommaire ;
     3. applique l'affichage choisi (latin et français, latin seul, français
        seul, grégorien) et le mémorise (localStorage, dans un try/catch).
        « Grégorien » : le latin seul, plus la classe affichage-gregorien sur
        <body> ; js/gregorien.js met alors les partitions à la place du texte
        des éléments qui en ont une (article data-chant="<ancre>", éléments
        marqués data-element="<numéro>").
   Aucun texte liturgique ici : tout vient des fichiers de données. La mise en
   forme des textes est dans js/textes.js, partagé avec le Missel et les
   Prières. Modèle : js/prieres.js.
   ========================================================================= */

(function () {
  'use strict';

  var CLE_REGLAGES = 'ad-altare-dei-chants';
  var reglages = { affichage: 'bilingue' };
  var echapper = Textes.echapper;

  /* Les trois affichages de Textes, plus « Grégorien » */
  var AFFICHAGES = Textes.AFFICHAGES.concat('gregorien');
  var NOMS_AFFICHAGES = { gregorien: 'grégorien' };
  Textes.AFFICHAGES.forEach(function (a) { NOMS_AFFICHAGES[a] = Textes.NOMS_AFFICHAGES[a]; });

  function $(id) { return document.getElementById(id); }

  /* Ancre → chant ; ordre de lecture, avec la rubrique de chaque chant */
  var PAR_ID = {}, ORDRE = [], RUBRIQUE_DE = {};
  CHANTS.forEach(function (r) {
    r.chants.forEach(function (c) { PAR_ID[c.id] = c; ORDRE.push(c); RUBRIQUE_DE[c.id] = r; });
  });

  /* ---------------------------------------------------------------------
     Réglages mémorisés
     --------------------------------------------------------------------- */
  function lireReglages() {
    try {
      var r = JSON.parse(window.localStorage.getItem(CLE_REGLAGES) || '{}');
      if (AFFICHAGES.indexOf(r.affichage) !== -1) reglages.affichage = r.affichage;
    } catch (err) { /* stockage refusé ou illisible : réglages par défaut */ }
  }
  function ecrireReglages() {
    try { window.localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages)); } catch (err) { /* ignoré */ }
  }

  /* ---------------------------------------------------------------------
     Titres
     --------------------------------------------------------------------- */
  function sansAccents(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  /* Titre latin distinct du titre français (sinon le latin seul) */
  function memeTitre(c) { return sansAccents(c.la) === sansAccents(c.fr); }
  function nomCourt(c) { return memeTitre(c) ? c.la : c.fr; }

  /* Ligne sous le titre : le latin (s'il diffère), puis l'usage */
  function sousTitre(c) {
    var parties = [];
    if (!memeTitre(c)) parties.push('<span lang="la">' + echapper(c.la) + '</span>');
    if (c.usage) parties.push(echapper(c.usage));
    return parties.join('<span aria-hidden="true"> · </span>');
  }

  /* ---------------------------------------------------------------------
     Rendu des éléments
     --------------------------------------------------------------------- */
  function rendreElement(el) {
    if (el.type === 'rubrique') return Textes.rendreRubrique(el);
    if (el.type === 'intertitre') return '<h2 class="intertitre-chants">' + echapper(el.fr) + '</h2>';
    return Textes.rendreTexte(el, '');
  }

  /* Chaque élément porte son numéro dans la liste, data-element="<numéro>" :
     js/gregorien.js y place la partition de l'élément. Un élément propre au
     grégorien (gregorien: true, par exemple le second ton d'une antienne)
     porte aussi data-gregorien-seul : css/chants.css le masque dans les
     autres affichages. */
  function rendreElements(chant) {
    return chant.elements.map(function (el, i) {
      var attributs = ' data-element="' + i + '"' + (el.gregorien ? ' data-gregorien-seul' : '');
      return rendreElement(el).replace(/^<([a-z0-9]+)/, function (t, balise) { return '<' + balise + attributs; });
    }).join('');
  }

  /* ---------------------------------------------------------------------
     Vue 1 : le sommaire, page d'accueil des Chants
     --------------------------------------------------------------------- */
  function rendreSommaire() {
    $('sommaire').innerHTML = CHANTS.map(function (r) {
      var h = '<section class="rubrique-sommaire" aria-labelledby="' + r.id + '">' +
        '<h2 class="titre-partie-messe" id="' + r.id + '">' + echapper(r.fr) + '</h2>';
      if (!r.chants.length) return h + '<p class="rubrique-vide">Aucun chant pour le moment.</p></section>';
      var groupe = null, liste = '';
      r.chants.forEach(function (c) {
        if (c.groupe && c.groupe !== groupe) {
          if (groupe !== null || liste) liste += '</ol>';
          liste += '<h3 class="groupe-sommaire">' + echapper(c.groupe) + '</h3><ol class="liste-sommaire">';
          groupe = c.groupe;
        } else if (!liste) {
          liste += '<ol class="liste-sommaire">';
        }
        liste += '<li><a id="lien-' + c.id + '" href="#' + c.id + '">' +
          '<span class="nom-chant"' + (memeTitre(c) ? ' lang="la"' : '') + '>' + echapper(nomCourt(c)) + '</span>' +
          '<span class="detail-chant">' + sousTitre(c) + '</span></a></li>';
      });
      return h + liste + '</ol></section>';
    }).join('');
  }

  /* ---------------------------------------------------------------------
     Vue 2 : un chant
     --------------------------------------------------------------------- */
  function lienVoisin(c, sens, classe) {
    if (!c) return '<span></span>';
    return '<a class="' + classe + '" href="#' + c.id + '"><span class="sens">' + sens + '</span>' +
      '<span class="nom">' + echapper(nomCourt(c)) + '</span></a>';
  }

  function rendreChant(c) {
    var r = RUBRIQUE_DE[c.id], i = ORDRE.indexOf(c);
    var titre = memeTitre(c)
      ? '<span lang="la">' + echapper(c.la) + '</span>'
      : echapper(c.fr) + '<small lang="la">' + echapper(c.la) + '</small>';
    $('contenu-chants').innerHTML =
      '<p class="fil-chants"><a href="#sommaire">Chants</a><span aria-hidden="true"> · </span>' +
        '<a href="#' + r.id + '">' + echapper(r.fr) + '</a></p>' +
      /* Pas d'id sur l'article : la page s'ouvre en haut */
      '<article class="partie-missel chant" data-chant="' + c.id + '" aria-labelledby="titre-' + c.id + '">' +
        '<h1 class="titre-chant" id="titre-' + c.id + '">' + titre + '</h1>' +
        (c.usage ? '<p class="usage-chant">' + echapper(c.usage) + '</p>' : '') +
        /* Affichage « Grégorien » d'un chant sans partition : cette phrase
           seule s'affiche en plus (css/chants.css) */
        '<p class="sans-partition">Pas de partition grégorienne pour ce chant : texte latin.</p>' +
        rendreElements(c) +
      '</article>' +
      '<nav class="suite-chants" aria-label="Chant précédent et suivant">' +
        lienVoisin(ORDRE[i - 1], 'Précédent', 'precedent') +
        lienVoisin(ORDRE[i + 1], 'Suivant', 'suivant') +
      '</nav>' +
      '<p class="tous-chants"><a href="#sommaire">Tous les chants</a></p>';
    /* Colonne de gauche : les chants de la même rubrique */
    $('sommaire-rubrique').innerHTML = '<p class="section-sommaire">' + echapper(r.fr) + '</p><ol>' +
      r.chants.map(function (d) {
        return '<li><a href="#' + d.id + '"' + (d === c ? ' aria-current="page"' : '') + '>' + echapper(nomCourt(d)) + '</a></li>';
      }).join('') + '</ol><p class="tous-chants-colonne"><a href="#sommaire">Tous les chants</a></p>';
  }

  /* ---------------------------------------------------------------------
     Choix de la vue d'après l'ancre de l'adresse
     --------------------------------------------------------------------- */
  var dernierChant = null;   // pour revenir à sa place dans le sommaire

  function afficherVue() {
    var id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    var c = PAR_ID[id];
    var vueChant = !!c;
    $('vue-sommaire').hidden = vueChant;
    $('vue-chant').hidden = !vueChant;
    $('colonne-chants').hidden = !vueChant;
    document.body.classList.toggle('vue-un-chant', vueChant);
    if (vueChant) {
      rendreChant(c);
      document.title = nomCourt(c) + ' — Chants — Ad altare Dei';
      dernierChant = id;
      window.scrollTo(0, 0);
      return;
    }
    document.title = 'Chants — Ad altare Dei';
    var cible = id && id !== 'sommaire' ? $(id) : null;
    var lien = dernierChant ? $('lien-' + dernierChant) : null;
    if (cible) cible.scrollIntoView();
    else if (lien) lien.scrollIntoView({ block: 'center' });
    else window.scrollTo(0, 0);
  }

  /* ---------------------------------------------------------------------
     Réglages : formulaire, résumé, affichage
     --------------------------------------------------------------------- */
  function appliquerAffichage() {
    var gregorien = reglages.affichage === 'gregorien';
    Textes.appliquerAffichage(gregorien ? 'la' : reglages.affichage);
    document.body.classList.toggle('affichage-gregorien', gregorien);
    $('resume-reglages').textContent = 'Affichage : ' + NOMS_AFFICHAGES[reglages.affichage];
    $('resume-impression').textContent = NOMS_AFFICHAGES[reglages.affichage];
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
  if ('scrollRestoration' in window.history && window.location.hash) window.history.scrollRestoration = 'manual';

  lireReglages();
  rendreSommaire();
  brancherReglages();
  appliquerAffichage();
  afficherVue();
  window.addEventListener('hashchange', afficherVue);

  /* Quand la police est chargée, le texte se recompose et la cible se
     déplace : on y retourne, sauf si le lecteur a déjà fait défiler la page. */
  if (document.fonts && document.fonts.ready) {
    var positionInitiale = window.scrollY;
    document.fonts.ready.then(function () {
      if (window.scrollY === positionInitiale && !PAR_ID[window.location.hash.slice(1)]) afficherVue();
    });
  }
})();
