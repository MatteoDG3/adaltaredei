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
        favoris (localStorage, dans un try/catch), liens « Écouter »
        (js/chants/ecoute.js), texte, chant
        précédent et suivant ; dans la colonne de gauche, les chants de sa
        rubrique. Le bouton « retour » du navigateur ramène au sommaire ;
     3. applique l'affichage choisi et le mémorise (localStorage, dans un
        try/catch). Chaque chant ne propose que les choix qui ont un sens
        (affichagesDe) : chant en latin : latin et français, latin seul,
        partition ; chant en français : texte, partition. Le choix gardé vaut
        pour toute la page ; s'il n'existe pas pour un chant, le plus proche
        le remplace, sans l'effacer (affichageEffectif).
        « Partition » (valeur gregorien) : le latin seul, plus la classe
        affichage-gregorien sur <body> ; js/gregorien.js met alors les
        partitions à la place du texte des éléments qui en ont une (article
        data-chant="<ancre>", éléments marqués data-element="<numéro>").
     Chant en français (sans champ la) : titre français seul. Élément
     « partition » : place d'une partition polyphonique, construite par
     js/polyphonie.js (data-polyphonie="<pièce>", pièce de
     js/polyphonie/chants.js), précédée de son compositeur. Élément
     « paroles » : couplet écrit sous la partition, en une seule langue. Ces
     deux éléments ne paraissent que dans l'affichage « Partition » ; dans
     les autres, le texte entier du chant (js/chants/paroles.js) les remplace.
   Aucun texte liturgique ici : tout vient des fichiers de données. La mise en
   forme des textes est dans js/textes.js, partagé avec le Missel et les
   Prières. Modèle : js/prieres.js.
   ========================================================================= */

(function () {
  'use strict';

  var CLE_REGLAGES = 'ad-altare-dei-chants';
  /* Au départ, la partition, pour tous les chants */
  var reglages = { affichage: 'gregorien' };
  var echapper = Textes.echapper;

  /* Les trois affichages de Textes, plus « Partition » ; le français seul
     n'existe que pour un chant en français : c'est son texte */
  var AFFICHAGES = Textes.AFFICHAGES.concat('gregorien');
  var NOMS_AFFICHAGES = { bilingue: 'latin et français', la: 'latin seul', fr: 'texte', gregorien: 'partition' };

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
     Choix proposés pour un chant
     --------------------------------------------------------------------- */
  var PAROLES = typeof PAROLES_CHANTS !== 'undefined' ? PAROLES_CHANTS : {};
  function estPolyphonique(c) { return c.elements.some(function (el) { return el.type === 'partition'; }); }
  function aPartition(c) {
    return estPolyphonique(c) || (typeof GREGORIEN_CHANTS !== 'undefined' &&
      GREGORIEN_CHANTS.some(function (p) { return p.ancre === c.id; }));
  }
  function affichagesDe(c) {
    var choix = [];
    if (!c.la) choix.push('fr');
    else {
      choix.push('bilingue');
      /* Chant latin dont des couplets sont en français : pas de latin seul */
      if (!(PAROLES[c.id] || []).some(function (s) { return !s.la; })) choix.push('la');
    }
    if (aPartition(c)) choix.push('gregorien');
    return choix;
  }
  function affichageEffectif(c) {
    var choix = affichagesDe(c);
    return choix.indexOf(reglages.affichage) !== -1 ? reglages.affichage : choix[0];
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

  /* Texte entier d'un chant à plusieurs voix (js/chants/paroles.js), caché
     dans l'affichage « Partition » (css/chants.css) */
  function rendreTexteDuChant(c) {
    if (!estPolyphonique(c) || !PAROLES[c.id]) return '';
    return '<div class="texte-chant">' + PAROLES[c.id].map(function (s) {
      var fr = s.fr;
      if (s.couplet) {
        fr = c.elements.filter(function (el) { return el.type === 'paroles' && el.numero === s.couplet; })[0].fr;
      }
      var numero = s.numero || s.couplet;
      function paragraphe(langue, texte) {
        return '<p lang="' + langue + '">' + (numero ? '<span class="numero-couplet">' + numero + '.</span> ' : '') +
          Textes.formaterTexte(texte) + '</p>';
      }
      return '<div class="element strophe-chant">' +
        (s.titre ? '<h2 class="titre-strophe">' + echapper(s.titre) + '</h2>' : '') +
        (s.la ? '<div class="bilingue">' + paragraphe('la', s.la) + paragraphe('fr', fr) + '</div>' : paragraphe('fr', fr)) +
        '</div>';
    }).join('') + '</div>';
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
       partie repliable (js/textes.js) ; en tête de la partie, ses liens
       « Écouter » (Kyriale et Chants grégoriens), propres au grégorien si
       l'intertitre l'est */
    return Textes.enParties(chant.elements, function (el, i) {
      var attributs = ' data-element="' + i + '"' + (el.gregorien ? ' data-gregorien-seul' : '');
      return rendreElement(el).replace(/^<([a-z0-9]+)/, function (t, balise) { return '<' + balise + attributs; });
    }, 'h2', false, function (el) {
      if (typeof ECOUTE_CHANTS === 'undefined') return '';
      var l = ECOUTE_CHANTS.liensPiece(chant, RUBRIQUE_DE[chant.id].id, el.fr);
      return l ? lignesEcoute(l, nomCourt(chant) + ', ' + el.fr, 'ecoute-chant ecoute-piece', el.gregorien) : '';
    });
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
  /* Liens « Écouter » (js/chants/ecoute.js) : simples liens vers les
     plateformes, ouverts dans un nouvel onglet, sans adresse de provenance ;
     le site ne contacte aucune d'elles */
  /* Une ligne de liens : « Écouter sur » les plateformes qui ont un
     enregistrement choisi, « Rechercher sur » les autres, chaque groupe dans
     l'ordre des plateformes */
  function lignesEcoute(liens, nom, classe, gregorienSeul) {
    function groupe(precis) {
      var l = liens.filter(function (x) { return x.precis === precis; });
      if (!l.length) return '';
      return '<span class="groupe-ecoute"><span class="titre-ecoute">' + (precis ? 'Écouter sur' : 'Rechercher sur') + '</span> ' +
        l.map(function (x) {
          var action = (precis ? 'Écouter « ' : 'Rechercher « ') + nom + ' » sur ';
          return '<a href="' + echapper(x.href) + '" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"' +
            ' aria-label="' + echapper(action + x.nom) + ' (nouvel onglet)">' + echapper(x.nom) + '</a>';
        }).join('<span class="separateur-ecoute" aria-hidden="true"> · </span>') + '</span>';
    }
    return '<p class="' + classe + '"' + (gregorienSeul ? ' data-gregorien-seul' : '') + '>' + groupe(true) + groupe(false) + '</p>';
  }

  function rendreEcoute(c) {
    if (typeof ECOUTE_CHANTS === 'undefined') return '';
    return lignesEcoute(ECOUTE_CHANTS.liens(c, RUBRIQUE_DE[c.id].id), nomCourt(c), 'ecoute-chant');
  }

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
        rendreEcoute(c) +
        rendreTexteDuChant(c) +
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
  var chantAffiche = null;   // chant de la vue 2, dont dépendent les choix proposés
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
      chantAffiche = c;
      rendreChant(c);
      appliquerAffichage();
      document.title = nomCourt(c) + ' — Chants — Ad altare Dei';
      dernierChant = id;
      window.scrollTo(0, 0);
      return;
    }
    chantAffiche = null;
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
    if (!chantAffiche) return;   // le sommaire n'a pas de réglage
    var affichage = affichageEffectif(chantAffiche);
    var gregorien = affichage === 'gregorien';
    Textes.proposerAffichages($('reglages'), affichagesDe(chantAffiche), affichage);
    Textes.appliquerAffichage(gregorien ? 'la' : affichage);
    document.body.classList.toggle('affichage-gregorien', gregorien);
    // Hors du grégorien, une partie grégorienne (titre masqué) reste ouverte
    if (!gregorien) {
      Textes.ouvrirParties('.partie-gregorienne');
      // La partition disparaît : sa lecture s'arrête
      if (window.ChantPlayer) window.ChantPlayer.stop();
      if (window.LecteurPolyphonique) window.LecteurPolyphonique.stop();
    }
    $('resume-reglages').textContent = 'Affichage : ' + NOMS_AFFICHAGES[affichage];
    $('resume-impression').textContent = NOMS_AFFICHAGES[affichage];
  }

  function brancherReglages() {
    Array.prototype.forEach.call($('reglages').elements, function (champ) {
      if (champ.type !== 'radio') return;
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
     Impression (js/imprimer.js) : un ou plusieurs chants ; celui qui est
     ouvert est coché. Sans liens « Écouter ».
     --------------------------------------------------------------------- */
  function imprimerChant(c, voulu) {
    var choix = affichagesDe(c);
    var titre = memeTitre(c)
      ? '<span lang="la">' + echapper(c.la) + '</span>'
      : echapper(c.fr) + (c.la ? '<small lang="la">' + echapper(c.la) + '</small>' : '');
    var m = Impression.morceau('<h2 class="titre-morceau">' + titre + '</h2>' +
      (c.usage ? '<p class="usage-chant">' + echapper(c.usage) + '</p>' : '') +
      rendreTexteDuChant(c) + rendreElements(c), choix.indexOf(voulu) !== -1 ? voulu : choix[0]);
    m.setAttribute('data-chant', c.id);
    Impression.chaque(m, '.ecoute-chant', function (el) { el.parentNode.removeChild(el); });
    return m.outerHTML;
  }

  function brancherImpression() {
    if (typeof Impression === 'undefined') return;
    Impression.installer({
      place: document.querySelector('.tete-missel'),
      sortes: function () { return [{ id: 'chants', nom: 'Chants' }]; },
      options: function () {
        return [
          { cle: 'affichage', titre: 'Affichage', choix: [
            { id: 'gregorien', nom: 'Partition' }, { id: 'bilingue', nom: 'Texte, avec le français' }, { id: 'la', nom: 'Texte latin seul' }
          ], valeur: reglages.affichage === 'fr' ? 'bilingue' : reglages.affichage },
          Impression.TAILLE,
          { cle: 'saut', nom: 'Commencer chaque chant sur une nouvelle page', valeur: false }
        ];
      },
      /* Un groupe par rubrique, ou par intertitre de rubrique */
      groupes: function () {
        var groupes = [];
        CHANTS.forEach(function (r) {
          var g = null;
          r.chants.forEach(function (c) {
            var titre = r.fr + (c.groupe ? ' : ' + c.groupe : '');
            if (!g || g.titre !== titre) groupes.push(g = { titre: titre, choix: [] });
            g.choix.push({ id: c.id, nom: nomCourt(c), langue: memeTitre(c) ? 'la' : '', coche: c === chantAffiche });
          });
        });
        return groupes;
      },
      composer: function (sorte, ids, options) {
        var choisis = ORDRE.filter(function (c) { return ids.indexOf(c.id) !== -1; });
        return {
          titre: choisis.length === 1 ? nomCourt(choisis[0]) : 'Chants',
          html: Impression.entete('Chants') + choisis.map(function (c) { return imprimerChant(c, options.affichage); }).join(''),
          apres: Impression.partitions
        };
      }
    });
  }

  /* ---------------------------------------------------------------------
     Démarrage
     --------------------------------------------------------------------- */
  if ('scrollRestoration' in window.history && window.location.hash) window.history.scrollRestoration = 'manual';

  lireReglages();
  brancherReglages();
  brancherFavoris();
  $('recherche').addEventListener('input', rechercher);
  brancherImpression();
  /* À l'impression, les parties repliées s'ouvrent */
  window.addEventListener('beforeprint', function () { Textes.ouvrirParties('details.partie-texte'); });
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
