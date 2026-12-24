/* =========================================================================
   prieres.js — Affichage des Prières (prieres.html)
   -------------------------------------------------------------------------
   Lit PRIERES (js/prieres/prieres.js), puis :
     1. construit le sommaire, page d'accueil des Prières : les favoris du
        visiteur, puis les rubriques et leurs prières, titre français et titre
        latin ; le champ de recherche (js/favoris-recherche.js) met ses
        résultats à la place du sommaire ;
     2. affiche une seule prière quand l'adresse porte son ancre
        (prieres.html#angelus) : fil d'Ariane, titre, bouton des favoris
        (localStorage, dans un try/catch), texte, prière précédente
        et suivante ; dans la colonne de gauche, les prières de sa rubrique.
        Le bouton « retour » du navigateur ramène au sommaire ;
     3. applique l'affichage choisi (latin et français, latin seul, français
        seul, partition) et le mémorise (localStorage, dans un try/catch).
        Une prière sans partition n'a pas la case « Partition » ; si c'est le
        choix gardé, elle s'affiche en latin et français, et le choix reste
        gardé pour les autres.
        « Partition » (valeur gregorien) : le latin seul, plus la classe affichage-gregorien sur
        <body> ; js/gregorien.js met alors les partitions à la place du texte
        des éléments qui en ont une (éléments de la prière marqués
        data-element="<numéro>") ;
     4. ouvre dans une fenêtre une prière appelée par une autre (l'Ave Maria
        de l'Angélus) ;
     5. rosaire : affiche le mystère choisi dans les deux menus (série du jour
        par défaut, d'après l'horloge de l'appareil) et sa dizaine.
   Aucun texte liturgique ici : tout vient des fichiers de données. La mise en
   forme des textes est dans js/textes.js, partagé avec le Missel.
   ========================================================================= */

(function () {
  'use strict';

  var CLE_REGLAGES = 'ad-altare-dei-prieres';
  var reglages = { affichage: 'bilingue' };
  var echapper = Textes.echapper;

  /* Les trois affichages de Textes, plus « Partition » */
  var AFFICHAGES = Textes.AFFICHAGES.concat('gregorien');
  var NOMS_AFFICHAGES = { gregorien: 'partition' };
  Textes.AFFICHAGES.forEach(function (a) { NOMS_AFFICHAGES[a] = Textes.NOMS_AFFICHAGES[a]; });

  function $(id) { return document.getElementById(id); }

  /* Ancre → prière. L'ancre d'un intertitre (champ ancre : ancienne adresse
     d'une page réunie à une autre, #rosaire-fin) ouvre la prière à cette
     partie (PARTIES). */
  var PAR_ID = {}, PARTIES = {};
  PRIERES.forEach(function (r) {
    r.prieres.forEach(function (p) {
      PAR_ID[p.id] = p;
      p.elements.forEach(function (el) {
        if (el.type === 'intertitre' && el.ancre) { PAR_ID[el.ancre] = p; PARTIES[el.ancre] = true; }
      });
    });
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

  /* ---------------------------------------------------------------------
     Rosaire : choix des mystères (élément « mysteres »)
     --------------------------------------------------------------------- */
  var MYSTERES = [];   // éléments « mysteres » de la page, par numéro

  /* Série proposée aujourd'hui (jours : 0 = dimanche), sinon la première */
  function serieDuJour(el) {
    var jour = new Date().getDay();
    for (var i = 0; i < el.series.length; i++) {
      if (el.series[i].jours.indexOf(jour) !== -1) return i;
    }
    return 0;
  }

  function optionsMysteres(serie, choisi) {
    return serie.mysteres.map(function (m, i) {
      return '<option value="' + i + '"' + (i === choisi ? ' selected' : '') + '>' + (i + 1) + '. ' + echapper(m[4]) + '</option>';
    }).join('');
  }

  /* Menu dont le choix s'écrit en entier, sur plusieurs lignes s'il le faut
     (css/commun.css, .menu-lisible) */
  function menuLisible(attributs, options, choisi) {
    return '<span class="menu-lisible"><span class="texte-menu" aria-hidden="true">' + choisi + '</span><select ' + attributs + '>' + options + '</select></span>';
  }
  function ecrireMenus(racine) {
    Array.prototype.forEach.call(racine.querySelectorAll('.menu-lisible'), function (m) {
      var choix = m.querySelector('select');
      m.querySelector('.texte-menu').textContent = choix.options[choix.selectedIndex].text;
    });
  }

  /* Annonce du mystère (formule des données), puis la dizaine ; au dernier
     mystère, un lien mène à la fin du rosaire */
  function rendreDizaine(el, s, m) {
    var serie = el.series[s], mystere = serie.mysteres[m];
    function annonce(langue, k) {
      return el.formule[langue]
        .replace('{ordinal}', el.ordinaux[langue][m])
        .replace('{serie}', serie.adjectif[langue])
        .replace('{mystere}', mystere[k])
        .replace('{fruit}', mystere[k + 2]);
    }
    var suite = m < serie.mysteres.length - 1
      ? '<button type="button" class="bouton" data-suivant>Mystère suivant</button>'
      : '<a class="bouton" href="#rosaire-fin">Fin du rosaire</a>';
    return Textes.rendreTexte({ type: 'texte', la: annonce('la', 0), fr: annonce('fr', 1) }, '') +
      rendreListe(el.dizaine) +
      '<p class="suite-mysteres">' + suite + '</p>';
  }

  function rendreMysteres(el) {
    var n = MYSTERES.length, s = serieDuJour(el);
    MYSTERES.push(el);
    var series = el.series.map(function (serie, i) {
      return '<option value="' + i + '"' + (i === s ? ' selected' : '') + '>' +
        echapper(serie.fr) + ' (' + echapper(serie.precision) + ')</option>';
    }).join('');
    return '<div class="element mysteres" data-mysteres="' + n + '">' +
      '<div class="choix-mysteres">' +
        '<p><label class="petites-capitales" for="choix-serie-' + n + '">Mystères</label>' +
        menuLisible('id="choix-serie-' + n + '" data-serie', series, echapper(el.series[s].fr + ' (' + el.series[s].precision + ')')) + '</p>' +
        '<p><label class="petites-capitales" for="choix-mystere-' + n + '">Mystère</label>' +
        menuLisible('id="choix-mystere-' + n + '" data-mystere', optionsMysteres(el.series[s], 0), '1. ' + echapper(el.series[s].mysteres[0][4])) + '</p>' +
      '</div>' +
      '<div class="dizaine">' + rendreDizaine(el, s, 0) + '</div></div>';
  }

  /* Un menu change, ou « Mystère suivant » : la dizaine est refaite */
  function brancherMysteres() {
    var contenu = $('contenu-prieres');
    function afficher(bloc, mystereSuivant) {
      var el = MYSTERES[+bloc.getAttribute('data-mysteres')];
      var choixSerie = bloc.querySelector('[data-serie]'), choixMystere = bloc.querySelector('[data-mystere]');
      var s = +choixSerie.value, m = +choixMystere.value;
      if (mystereSuivant === 'serie') {
        m = 0;
        choixMystere.innerHTML = optionsMysteres(el.series[s], 0);
      } else if (mystereSuivant) {
        m = Math.min(m + 1, el.series[s].mysteres.length - 1);
        choixMystere.value = String(m);
      }
      ecrireMenus(bloc);
      bloc.querySelector('.dizaine').innerHTML = rendreDizaine(el, s, m);
    }
    contenu.addEventListener('change', function (e) {
      var bloc = e.target.closest('[data-mysteres]');
      if (!bloc) return;
      afficher(bloc, e.target.hasAttribute('data-serie') ? 'serie' : false);
    });
    contenu.addEventListener('click', function (e) {
      var bouton = e.target.closest('[data-suivant]');
      if (!bouton) return;
      var bloc = bouton.closest('[data-mysteres]');
      afficher(bloc, true);
      bloc.scrollIntoView();
    });
  }

  /* Examen de conscience : intertitre, puis questions en liste (français
     seul, hors du texte en regard : visible dans les trois affichages).
     Une question peut commencer par un terme en gras : [terme, question]. */
  function rendreQuestions(el) {
    function ligne(l) {
      var h = Array.isArray(l) ? '<strong>' + echapper(l[0]) + '</strong> : ' + echapper(l[1]) : echapper(l);
      return '<li>' + h + '</li>';
    }
    return '<div class="element questions">' +
      (el.titre ? '<h5 class="titre-questions">' + echapper(el.titre) + '</h5>' : '') +
      '<ul>' + el.lignes.map(ligne).join('') + '</ul></div>';
  }

  /* Texte dont le français est une autre version que le latin (les actes) :
     un lien en rubrique, comme « Introït du jour » dans l'Ordinaire du
     Missel, ouvre la traduction du latin dans la fenêtre. Il porte le numéro
     du texte dans TEXTES_TRADUITS. */
  var TEXTES_TRADUITS = [], PRIERE_DU_TEXTE = [];
  PRIERES.forEach(function (r) {
    r.prieres.forEach(function (p) {
      p.elements.forEach(function (el) {
        if (el.traduction) { TEXTES_TRADUITS.push(el); PRIERE_DU_TEXTE.push(p); }
      });
    });
  });
  function boutonTraduction(el) {
    return '<p class="lien-traduction"><button type="button" class="rubrique lien-propre bouton-traduction" data-traduction="' +
      TEXTES_TRADUITS.indexOf(el) + '">Traduction du latin</button></p>';
  }

  function rendreElement(el) {
    if (el.traduction) return Textes.rendreTexte(el, '').replace(/<\/div>$/, boutonTraduction(el) + '</div>');
    if (el.type === 'rubrique') return Textes.rendreRubrique(el);
    if (el.type === 'renvoi') return rendreRenvoi(el);
    if (el.type === 'invocations') return rendreInvocations(el);
    if (el.type === 'mysteres') return rendreMysteres(el);
    if (el.type === 'intertitre') return '<h4 class="intertitre-prieres">' + echapper(el.fr) + '</h4>';
    if (el.type === 'questions') return rendreQuestions(el);
    return Textes.rendreTexte(el, '');
  }

  /* Hors de la vue seule (prière appelée par une autre), les éléments
     propres au grégorien (gregorien: true) ne paraissent pas */
  function rendreListe(elements) {
    return elements.filter(function (el) { return !el.gregorien; }).map(rendreElement).join('');
  }

  /* Éléments d'une prière. Dans sa vue seule (numeroter), chacun porte son
     numéro dans la liste, data-element="<numéro>" : js/gregorien.js y place
     la partition de l'élément. Un élément propre au grégorien (gregorien:
     true : Pater noster de la messe chantée) porte aussi data-gregorien-seul,
     que css/prieres.css masque hors de l'affichage « Partition ». */
  function rendreElements(priere, numeroter) {
    if (!numeroter) return rendreListe(priere.elements);
    /* Chaque intertitre ouvre une partie repliable (js/textes.js), repliée
       au départ (demande de l'utilisateur, 22/12) */
    return Textes.enParties(priere.elements, function (el, i) {
      var attributs = ' data-element="' + i + '"' + (el.gregorien ? ' data-gregorien-seul' : '');
      return rendreElement(el).replace(/^<([a-z0-9]+)/, function (t, balise) { return '<' + balise + attributs; });
    }, 'h4', true);
  }


  /* Titre français suivi du titre latin, sauf s'ils ne diffèrent que par les
     accents (« Regina cæli ») */
  function sansAccents(s) { return s.normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function rendreTitre(p) {
    if (sansAccents(p.la) === sansAccents(p.fr)) return '<span class="titre-latin" lang="la">' + echapper(p.la) + '</span>';
    return echapper(p.fr) + ' <span class="reference" lang="la">' + echapper(p.la) + '</span>';
  }

  /* Ordre de lecture : toutes les prières à la suite, avec leur rubrique */
  var ORDRE = [], RUBRIQUE_DE = {};
  PRIERES.forEach(function (r) {
    r.prieres.forEach(function (p) { ORDRE.push(p); RUBRIQUE_DE[p.id] = r; });
  });

  /* Titre latin distinct du titre français (sinon le latin seul) */
  function memeTitre(p) { return sansAccents(p.la) === sansAccents(p.fr); }

  /* ---------------------------------------------------------------------
     Vue 1 : le sommaire, page d'accueil des Prières
     --------------------------------------------------------------------- */
  /* Lien vers une prière : titre français, puis latin ; la rubrique en
     dessous si on la demande (recherche, favoris) */
  function lienPriere(p, avecRubrique, id) {
    var noms = memeTitre(p)
      ? '<span class="nom-priere" lang="la">' + echapper(p.la) + '</span>'
      : '<span class="nom-priere">' + echapper(p.fr) + '</span><span class="nom-latin" lang="la">' + echapper(p.la) + '</span>';
    if (avecRubrique) noms += '<span class="detail-rubrique">' + echapper(RUBRIQUE_DE[p.id].fr) + '</span>';
    return '<a' + (id ? ' id="' + id + '"' : '') + ' href="#' + p.id + '">' + noms + '</a>';
  }

  function rendreSommaire() {
    $('sommaire').innerHTML = PRIERES.map(function (r) {
      return '<section class="rubrique-sommaire" aria-labelledby="' + r.id + '">' +
        '<h2 class="titre-partie-messe" id="' + r.id + '">' + echapper(r.fr) + '</h2>' +
        '<ol class="liste-sommaire">' + r.prieres.map(function (p) {
          return '<li>' + lienPriere(p, false, 'lien-' + p.id) + '</li>';
        }).join('') + '</ol></section>';
    }).join('');
  }

  /* ---------------------------------------------------------------------
     Favoris : bouton sous le titre d'une prière, liste en tête du sommaire
     (js/favoris-recherche.js ; localStorage, dans un try/catch)
     --------------------------------------------------------------------- */
  var favoris = FavorisRecherche.Favoris('ad-altare-dei-favoris-prieres');

  function rendreFavoris() {
    var liste = ORDRE.filter(function (p) { return favoris.contient(p.id); });
    $('favoris').hidden = !liste.length;
    $('favoris').innerHTML = !liste.length ? '' :
      '<h2 class="titre-partie-messe" id="titre-favoris">Vos favoris</h2><ol class="liste-sommaire liste-favoris">' +
      liste.map(function (p) {
        return '<li>' + lienPriere(p, true) +
          '<button type="button" class="retirer-favori" data-retirer="' + p.id + '" aria-label="Retirer « ' +
          echapper(memeTitre(p) ? p.la : p.fr) + ' » des favoris">Retirer</button></li>';
      }).join('') + '</ol>';
  }

  function brancherFavoris() {
    $('contenu-prieres').addEventListener('click', function (e) {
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
     Recherche : titres latin et français et nom de la rubrique ; les
     résultats prennent la place du sommaire
     --------------------------------------------------------------------- */
  function rechercher() {
    var requete = ($('recherche').value || '').trim();
    var active = !!FavorisRecherche.normaliser(requete);
    $('resultats').hidden = !active;
    $('sommaire').hidden = active;
    rendreFavoris();
    if (active) $('favoris').hidden = true;
    if (!active) { $('resultats').innerHTML = ''; $('etat-recherche').textContent = ''; return; }
    var trouvees = ORDRE.filter(function (p) {
      return FavorisRecherche.correspond(requete, [p.la, p.fr, RUBRIQUE_DE[p.id].fr]);
    });
    $('etat-recherche').textContent = !trouvees.length
      ? 'Aucune prière ne correspond à « ' + requete + ' ».'
      : trouvees.length + (trouvees.length > 1 ? ' prières trouvées.' : ' prière trouvée.');
    $('resultats').innerHTML = !trouvees.length ? '' : '<ol class="liste-sommaire">' +
      trouvees.map(function (p) { return '<li>' + lienPriere(p, true) + '</li>'; }).join('') + '</ol>';
  }

  /* ---------------------------------------------------------------------
     Vue 2 : une prière
     --------------------------------------------------------------------- */
  function lienVoisine(p, sens, classe) {
    if (!p) return '<span></span>';
    return '<a class="' + classe + '" href="#' + p.id + '"><span class="sens">' + sens + '</span>' +
      '<span class="nom">' + echapper(memeTitre(p) ? p.la : p.fr) + '</span></a>';
  }

  function rendrePriere(p) {
    var r = RUBRIQUE_DE[p.id], i = ORDRE.indexOf(p);
    var titre = memeTitre(p)
      ? '<span lang="la">' + echapper(p.la) + '</span>'
      : echapper(p.fr) + '<small lang="la">' + echapper(p.la) + '</small>';
    MYSTERES = [];
    $('contenu-prieres').innerHTML =
      '<p class="fil-prieres"><a href="#sommaire">Prières</a><span aria-hidden="true"> · </span>' +
        '<a href="#' + r.id + '">' + echapper(r.fr) + '</a></p>' +
      /* Pas d'id sur l'article : le navigateur ne doit pas faire défiler la
         page jusqu'à lui ; elle s'ouvre en haut */
      '<article class="partie-missel priere" data-priere="' + p.id + '" aria-labelledby="titre-' + p.id + '">' +
        '<h1 class="titre-priere" id="titre-' + p.id + '">' + titre + '</h1>' +
        FavorisRecherche.bouton(p.id, favoris.contient(p.id)) +
        rendreElements(p, true) +
      '</article>' +
      '<nav class="suite-prieres" aria-label="Prière précédente et suivante">' +
        lienVoisine(ORDRE[i - 1], 'Précédente', 'precedente') +
        lienVoisine(ORDRE[i + 1], 'Suivante', 'suivante') +
      '</nav>' +
      '<p class="toutes-prieres"><a href="#sommaire">Toutes les prières</a></p>';
    /* Colonne de gauche : les prières de la même rubrique */
    $('sommaire-rubrique').innerHTML = '<p class="section-sommaire">' + echapper(r.fr) + '</p><ol>' +
      r.prieres.map(function (q) {
        return '<li><a href="#' + q.id + '"' + (q === p ? ' aria-current="page"' : '') + '>' + echapper(memeTitre(q) ? q.la : q.fr) + '</a></li>';
      }).join('') + '</ol><p class="toutes-prieres-colonne"><a href="#sommaire">Toutes les prières</a></p>';
  }

  /* ---------------------------------------------------------------------
     Choix de la vue d'après l'ancre de l'adresse
     --------------------------------------------------------------------- */
  var dernierePriere = null;   // pour revenir à sa place dans le sommaire
  var priereAffichee = null;   // prière de la vue seule, déjà construite

  function afficherVue() {
    var id = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    var p = PAR_ID[id];
    var vuePriere = !!p;
    $('vue-sommaire').hidden = vuePriere;
    $('vue-priere').hidden = !vuePriere;
    $('colonne-prieres').hidden = !vuePriere;
    document.body.classList.toggle('vue-une-priere', vuePriere);
    if (vuePriere) {
      /* Ancre d'une partie de la prière déjà affichée (« Fin du rosaire »
         sous la dernière dizaine) : la page n'est pas refaite, le mystère
         choisi reste ; on va à la partie, ouverte */
      if (!(PARTIES[id] && priereAffichee === p.id)) rendrePriere(p);
      priereAffichee = p.id;
      appliquerAffichage();
      document.title = (memeTitre(p) ? p.la : p.fr) + ' — Prières — Ad altare Dei';
      dernierePriere = p.id;
      var partie = PARTIES[id] && $('contenu-prieres').querySelector ? $('contenu-prieres').querySelector('[data-ancre="' + id + '"]') : null;
      if (partie) { partie.open = true; partie.scrollIntoView(); }
      else window.scrollTo(0, 0);
      return;
    }
    priereAffichee = null;
    document.title = 'Prières — Ad altare Dei';
    rechercher();
    var cible = id && id !== 'sommaire' ? $(id) : null;
    var lien = dernierePriere ? $('lien-' + dernierePriere) : null;
    if (cible) cible.scrollIntoView();
    else if (lien) lien.scrollIntoView({ block: 'center' });
    else window.scrollTo(0, 0);
  }

  /* ---------------------------------------------------------------------
     Fenêtre d'une prière appelée par une autre (élément <dialog>, comme
     celle des pièces du jour dans js/missel.js)
     --------------------------------------------------------------------- */
  function brancherFenetre() {
    var fenetre = $('fenetre-priere');
    if (!fenetre.showModal) return;

    document.body.classList.add('avec-fenetre');   // les boutons « Traduction du latin » ont besoin de la fenêtre

    /* Traduction du latin : la traduction seule, quel que soit l'affichage
       choisi ; en titre, comme pour une pièce du Missel, le nom et le latin */
    function ouvrirTraduction(e) {
      var bouton = e.target.closest('.bouton-traduction');
      if (!bouton) return;
      var n = Number(bouton.getAttribute('data-traduction'));
      var el = TEXTES_TRADUITS[n];
      var p = PRIERE_DU_TEXTE[n];
      $('titre-fenetre-priere').innerHTML = 'Traduction <span class="reference" lang="la">' + echapper(p.la) + '</span>';
      $('corps-priere').innerHTML = '<p class="messe-piece">' + echapper(p.fr) + ', traduit du latin</p>' +
        '<p class="traduction-latin" lang="fr">' + Textes.formaterTexte(el.traduction) + '</p>';
      if (!fenetre.open) fenetre.showModal();
      $('corps-priere').scrollTop = 0;
    }
    $('contenu-prieres').addEventListener('click', ouvrirTraduction);
    $('corps-priere').addEventListener('click', ouvrirTraduction);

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
  function aPartition(id) {
    return typeof GREGORIEN_PRIERES !== 'undefined' &&
      GREGORIEN_PRIERES.some(function (p) { return p.ancre === id; });
  }

  function appliquerAffichage() {
    if (!priereAffichee) return;   // le sommaire n'a pas de réglage
    var choix = aPartition(priereAffichee) ? AFFICHAGES : Textes.AFFICHAGES;
    var affichage = choix.indexOf(reglages.affichage) !== -1 ? reglages.affichage : 'bilingue';
    var gregorien = affichage === 'gregorien';
    Textes.proposerAffichages($('reglages'), choix, affichage);
    Textes.appliquerAffichage(gregorien ? 'la' : affichage);
    document.body.classList.toggle('affichage-gregorien', gregorien);
    // Hors du grégorien, une partie grégorienne (titre masqué) reste ouverte
    if (!gregorien) {
      Textes.ouvrirParties('.partie-gregorienne');
      // La partition disparaît : sa lecture s'arrête
      if (window.ChantPlayer) window.ChantPlayer.stop();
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
     Démarrage
     --------------------------------------------------------------------- */
  if ('scrollRestoration' in window.history && window.location.hash) window.history.scrollRestoration = 'manual';

  lireReglages();
  rendreSommaire();
  brancherReglages();
  brancherFavoris();
  $('recherche').addEventListener('input', rechercher);
  brancherFenetre();
  brancherMysteres();
  /* À l'impression, les parties repliées s'ouvrent : la page imprimée donne
     tout le texte */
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
