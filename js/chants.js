/* =========================================================================
   chants.js — Affichage des Chants (chants.html)
   -------------------------------------------------------------------------
   Lit CHANTS (js/chants/chants.js), puis :
     1. construit l'accueil des Chants : les favoris du visiteur, puis les
        trois rubriques (nom, description, nombre de chants) ; chaque
        rubrique (chants.html#kyriale) a sa liste, chants regroupés sous des
        intertitres ; une rubrique vide l'annonce en une phrase. Le champ de
        recherche cherche dans tous les chants (js/favoris-recherche.js) :
        ses résultats prennent la place de la liste ;
     2. affiche un seul chant quand l'adresse porte son ancre
        (chants.html#messe-1) : fil d'Ariane, titre, usage, bouton des
        favoris (localStorage, dans un try/catch), texte, chant
        précédent et suivant ; dans la colonne de gauche, les chants de sa
        rubrique. Le bouton « retour » du navigateur ramène au sommaire ;
     3. applique l'affichage choisi (latin et français, latin seul, français
        seul, grégorien) et le mémorise (localStorage, dans un try/catch).
        « Grégorien » : le latin seul, plus la classe affichage-gregorien sur
        <body> ; js/gregorien.js met alors les partitions à la place du texte
        des éléments qui en ont une (article data-chant="<ancre>", éléments
        marqués data-element="<numéro>").
     Chant en français (sans champ la) : titre français seul. Élément
     « partition » : place d'une partition polyphonique, construite par
     js/polyphonie.js (data-polyphonie="<pièce>", pièce de
     js/polyphonie/chants.js), précédée de son compositeur. Élément
     « paroles » : couplet écrit sous la partition, en une seule langue.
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
  var PAR_ID = {}, ORDRE = [], RUBRIQUE_DE = {}, RUBRIQUE_PAR_ID = {};
  CHANTS.forEach(function (r) {
    RUBRIQUE_PAR_ID[r.id] = r;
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
  /* Titre latin distinct du titre français (sinon le latin seul) ; un
     chant en français n'a pas de titre latin */
  function memeTitre(c) { return !!c.la && sansAccents(c.la) === sansAccents(c.fr); }
  function aTitreLatin(c) { return !!c.la && !memeTitre(c); }
  function nomCourt(c) { return memeTitre(c) ? c.la : c.fr; }

  /* Ligne sous le titre : le latin (s'il diffère), puis l'usage */
  function sousTitre(c) {
    var parties = [];
    if (aTitreLatin(c)) parties.push('<span lang="la">' + echapper(c.la) + '</span>');
    if (c.usage) parties.push(echapper(c.usage));
    return parties.join('<span aria-hidden="true"> · </span>');
  }

  /* ---------------------------------------------------------------------
     Rendu des éléments
     --------------------------------------------------------------------- */
  /* Partition polyphonique : compositeur (pièce de js/polyphonie/chants.js,
     chargé avant ce fichier), puis la place de la partition */
  function rendrePartition(el) {
    var p = (typeof POLYPHONIE_CHANTS !== 'undefined' ? POLYPHONIE_CHANTS : [])
      .filter(function (x) { return x.id === el.piece; })[0];
    return '<div class="element partition-chant">' +
      (p && p.compositeur ? '<p class="auteur-chant">' + Textes.formaterRubrique(p.compositeur) + '</p>' : '') +
      '<div data-polyphonie="' + echapper(el.piece) + '"></div></div>';
  }

  /* Couplet écrit sous la partition : une langue, numéro en tête */
  function rendreParoles(el) {
    var langue = el.la ? 'la' : 'fr';
    return '<div class="element paroles-chant"><p lang="' + langue + '">' +
      (el.numero ? '<span class="numero-couplet">' + el.numero + '.</span> ' : '') +
      Textes.formaterTexte(el[langue]) + '</p></div>';
  }

  function rendreElement(el) {
    if (el.type === 'partition') return rendrePartition(el);
    if (el.type === 'paroles') return rendreParoles(el);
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
    /* Chaque intertitre (Kyrie, Gloria…, Ton solennel, Ton simple) ouvre une
       partie repliable (js/textes.js) */
    return Textes.enParties(chant.elements, function (el, i) {
      var attributs = ' data-element="' + i + '"' + (el.gregorien ? ' data-gregorien-seul' : '');
      return rendreElement(el).replace(/^<([a-z0-9]+)/, function (t, balise) { return '<' + balise + attributs; });
    }, 'h2');
  }

  /* ---------------------------------------------------------------------
     Vue 1 : le sommaire, page d'accueil des Chants
     --------------------------------------------------------------------- */
  var VIDE = '<p class="rubrique-vide">Aucun chant pour le moment.</p>';
  var CHIFFRES = ['i', 'ii', 'iii', 'iv', 'v', 'vi'];

  /* Lien vers un chant, dans une liste du sommaire : titre, puis le latin et
     l'usage ; avant eux, la rubrique, si on la demande (recherche, favoris) */
  function lienChant(c, avecRubrique, id) {
    var detail = sousTitre(c);
    if (avecRubrique) detail = echapper(RUBRIQUE_DE[c.id].fr) + (detail ? '<span aria-hidden="true"> · </span>' + detail : '');
    return '<a' + (id ? ' id="' + id + '"' : '') + ' href="#' + c.id + '">' +
      '<span class="nom-chant"' + (memeTitre(c) ? ' lang="la"' : '') + '>' + echapper(nomCourt(c)) + '</span>' +
      '<span class="detail-chant">' + detail + '</span></a>';
  }

  /* Accueil : les trois rubriques, comme la liste des sections de l'accueil
     du site (chiffre romain, nom, description, nombre de chants) */
  function rendreAccueil() {
    $('sommaire').innerHTML = '<ol class="categories-chants">' + CHANTS.map(function (r, i) {
      var nombre = r.chants.length
        ? '<p class="nombre-chants">' + r.chants.length + (r.chants.length > 1 ? ' chants' : ' chant') + '</p>'
        : VIDE;
      return '<li class="categorie-chants">' +
        '<span class="numero-categorie" aria-hidden="true">' + CHIFFRES[i] + '</span>' +
        '<div><h2 class="nom-categorie"><a href="#' + r.id + '">' + echapper(r.fr) + '</a></h2>' +
        (r.description ? '<p class="description-categorie">' + echapper(r.description) + '</p>' : '') +
        nombre + '</div></li>';
    }).join('') + '</ol>';
  }

  /* Une rubrique : ses chants, regroupés sous des intertitres */
  function rendreRubrique(r) {
    var h = '<p class="fil-chants"><a href="#sommaire">Chants</a></p>' +
      '<section class="rubrique-sommaire" aria-labelledby="titre-rubrique">' +
      '<h2 class="titre-partie-messe" id="titre-rubrique">' + echapper(r.fr) + '</h2>';
    if (!r.chants.length) { $('sommaire').innerHTML = h + VIDE + '</section>'; return; }
    var groupe = null, liste = '';
    r.chants.forEach(function (c) {
      if (c.groupe && c.groupe !== groupe) {
        if (groupe !== null || liste) liste += '</ol>';
        liste += '<h3 class="groupe-sommaire">' + echapper(c.groupe) + '</h3><ol class="liste-sommaire">';
        groupe = c.groupe;
      } else if (!liste) {
        liste += '<ol class="liste-sommaire">';
      }
      liste += '<li>' + lienChant(c, false, 'lien-' + c.id) + '</li>';
    });
    $('sommaire').innerHTML = h + liste + '</ol></section>';
  }

  /* ---------------------------------------------------------------------
     Favoris : bouton sous le titre d'un chant, liste en tête de l'accueil
     --------------------------------------------------------------------- */
  var favoris = FavorisRecherche.Favoris('ad-altare-dei-favoris-chants');

  function rendreFavoris() {
    var liste = ORDRE.filter(function (c) { return favoris.contient(c.id); });
    $('favoris').hidden = !liste.length;
    $('favoris').innerHTML = !liste.length ? '' :
      '<h2 class="titre-partie-messe" id="titre-favoris">Vos favoris</h2><ol class="liste-sommaire liste-favoris">' +
      liste.map(function (c) {
        return '<li>' + lienChant(c, true) +
          '<button type="button" class="retirer-favori" data-retirer="' + c.id + '" aria-label="Retirer « ' +
          echapper(nomCourt(c)) + ' » des favoris">Retirer</button></li>';
      }).join('') + '</ol>';
  }

  function brancherFavoris() {
    $('contenu-chants').addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-favori]');
      if (!b) return;
      FavorisRecherche.libelle(b, favoris.basculer(b.getAttribute('data-favori')));
    });
    $('favoris').addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-retirer]');
      if (!b) return;
      favoris.retirer(b.getAttribute('data-retirer'));
      rechercher();
      if (!$('favoris').hidden) $('favoris').querySelector('a').focus();   // le focus ne se perd pas
      else $('recherche').focus();
    });
  }

  /* ---------------------------------------------------------------------
     Recherche : titres latin et français, usage et intertitre du chant ;
     les résultats prennent la place du sommaire
     --------------------------------------------------------------------- */
  function rechercher() {
    var requete = ($('recherche').value || '').trim();
    var active = !!FavorisRecherche.normaliser(requete);
    $('resultats').hidden = !active;
    $('sommaire').hidden = active;
    /* Les favoris : sur l'accueil seulement, hors recherche */
    rendreFavoris();
    if (active || rubriqueAffichee) $('favoris').hidden = true;
    if (!active) { $('resultats').innerHTML = ''; $('etat-recherche').textContent = ''; return; }
    var trouves = ORDRE.filter(function (c) {
      return FavorisRecherche.correspond(requete, [c.la, c.fr, c.usage, c.groupe]);
    });
    $('etat-recherche').textContent = !trouves.length
      ? 'Aucun chant ne correspond à « ' + requete + ' ».'
      : trouves.length + (trouves.length > 1 ? ' chants trouvés.' : ' chant trouvé.');
    $('resultats').innerHTML = !trouves.length ? '' : '<ol class="liste-sommaire">' +
      trouves.map(function (c) { return '<li>' + lienChant(c, true) + '</li>'; }).join('') + '</ol>';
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
      : echapper(c.fr) + (c.la ? '<small lang="la">' + echapper(c.la) + '</small>' : '');
    $('contenu-chants').innerHTML =
      '<p class="fil-chants"><a href="#sommaire">Chants</a><span aria-hidden="true"> · </span>' +
        '<a href="#' + r.id + '">' + echapper(r.fr) + '</a></p>' +
      /* Pas d'id sur l'article : la page s'ouvre en haut */
      '<article class="partie-missel chant" data-chant="' + c.id + '" aria-labelledby="titre-' + c.id + '">' +
        '<h1 class="titre-chant" id="titre-' + c.id + '">' + titre + '</h1>' +
        (c.usage ? '<p class="usage-chant">' + echapper(c.usage) + '</p>' : '') +
        FavorisRecherche.bouton(c.id, favoris.contient(c.id)) +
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
  var rubriqueAffichee = false;   // vrai : liste d'une rubrique, sans les favoris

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
    /* Une rubrique (chants.html#kyriale), ou l'accueil ; on revient au
       chant d'où l'on vient, s'il est dans la liste affichée */
    var r = RUBRIQUE_PAR_ID[id];
    rubriqueAffichee = !!r;
    document.body.classList.toggle('vue-une-rubrique', !!r);
    if (r) rendreRubrique(r); else rendreAccueil();
    document.title = (r ? r.fr + ' — ' : '') + 'Chants — Ad altare Dei';
    rechercher();
    var lien = dernierChant ? $('lien-' + dernierChant) : null;
    if (lien && lien.scrollIntoView) lien.scrollIntoView({ block: 'center' });
    else window.scrollTo(0, 0);
  }

  /* ---------------------------------------------------------------------
     Réglages : formulaire, résumé, affichage
     --------------------------------------------------------------------- */
  function appliquerAffichage() {
    var gregorien = reglages.affichage === 'gregorien';
    Textes.appliquerAffichage(gregorien ? 'la' : reglages.affichage);
    document.body.classList.toggle('affichage-gregorien', gregorien);
    // Hors du grégorien, une partie grégorienne (titre masqué) reste ouverte
    if (!gregorien) Textes.ouvrirParties('.partie-gregorienne');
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
  brancherReglages();
  brancherFavoris();
  $('recherche').addEventListener('input', rechercher);
  /* À l'impression, les parties repliées s'ouvrent */
  window.addEventListener('beforeprint', function () { Textes.ouvrirParties('details.partie-texte'); });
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
