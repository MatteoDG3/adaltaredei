/* =========================================================================
   missel.js — Affichage du Missel (missel.html)
   -------------------------------------------------------------------------
   Lit MISSEL_ORDINAIRE (js/donnees-missel/ordinaire.js) et MISSEL_PREFACES
   (js/donnees-missel/prefaces.js), puis :
     1. affiche l'Ordinaire selon la forme de messe choisie (basse, chantée,
        solennelle) : un élément qui ne s'applique pas à cette forme est
        masqué, pas grisé ;
     2. applique l'affichage choisi (latin et français, latin seul,
        français seul ; « Partition », dans la vue Propre, pour une messe
        dont des chants ont leur partition grégorienne : GREGORIEN_MISSEL,
        js/gregorien/missel.js, dessinée par js/gregorien.js) ;
     3. construit le sommaire (seulement les parties qui ont du contenu) ;
     4. gère les trois vues, « Ordinaire », « Propre » et « Messe du jour »,
        d'après l'adresse : missel.html#ordinaire, missel.html#propre,
        missel.html#messe, missel.html#ordinaire-kyrie ; la messe du jour est
        composée par js/messe-du-jour.js ;
     5. ouvre dans une fenêtre la pièce du propre demandée depuis
        l'Ordinaire (« Introït du jour ») ;
     6. mémorise les réglages (localStorage, dans un try/catch) ;
     7. donne à js/imprimer.js ce qui peut s'imprimer.
   Aucun texte liturgique ici : tout vient des fichiers de données.
   Les fonctions de mise en forme communes sont dans js/textes.js.
   ========================================================================= */

(function () {
  'use strict';

  var CLE_REGLAGES = 'ad-altare-dei-missel';
  var FORMES = ['basse', 'chantee', 'solennelle'];
  /* « Partition » (valeur gregorien) : le latin seul, plus la classe
     affichage-gregorien sur <body> ; js/gregorien.js met alors les
     partitions à la place du texte des chants (éléments data-element) */
  var AFFICHAGES = Textes.AFFICHAGES.concat('gregorien');

  /* Noms affichés */
  var NOMS_FORMES = { basse: 'Messe basse', chantee: 'Messe chantée', solennelle: 'Messe solennelle' };
  var NOMS_AFFICHAGES = { gregorien: 'partition' };
  Textes.AFFICHAGES.forEach(function (a) { NOMS_AFFICHAGES[a] = Textes.NOMS_AFFICHAGES[a]; });
  var NOMS_QUI = {
    pretre: 'Prêtre', diacre: 'Diacre', sous_diacre: 'Sous-diacre', servant: 'Servant',
    peuple: 'Peuple', choeur: 'Chœur', tous: 'Tous'
  };
  var NOMS_VOIX = { haute: 'à voix haute', basse: 'à voix basse', secret: 'en secret', chante: 'chanté' };

  function $(id) { return document.getElementById(id); }

  /* Mise en forme des textes, partagée avec les Prières (js/textes.js) */
  var echapper = Textes.echapper;
  var formaterTexte = Textes.formaterTexte;
  var formaterRubrique = Textes.formaterRubrique;
  var formaterPropre = Textes.formaterPropre;
  var marqueNiveau = Textes.marqueNiveau;
  var rendreTexte = Textes.rendreTexte;
  var rendreRubrique = Textes.rendreRubrique;
  var basculer = Textes.basculer;
  var estTelephone = Textes.estTelephone;

  /* ---------------------------------------------------------------------
     Réglages mémorisés
     --------------------------------------------------------------------- */
  var reglages = { forme: 'basse', affichage: 'bilingue', messe: '', jourMesse: '' };
  var vueCourante = 'ordinaire';
  var sommaireOrdinaire = '';

  function lireReglages() {
    try {
      var r = JSON.parse(window.localStorage.getItem(CLE_REGLAGES) || '{}');
      if (FORMES.indexOf(r.forme) !== -1) reglages.forme = r.forme;
      if (AFFICHAGES.indexOf(r.affichage) !== -1) reglages.affichage = r.affichage;
      /* Dernière messe du propre consultée, et le jour de la consultation */
      if (typeof r.messe === 'string') reglages.messe = r.messe;
      if (typeof r.jourMesse === 'string') reglages.jourMesse = r.jourMesse;
    } catch (err) { /* stockage refusé ou illisible : réglages par défaut */ }
  }
  function ecrireReglages() {
    try { window.localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages)); } catch (err) { /* ignoré */ }
  }

  /* Valeur d'un champ qui peut dépendre de la forme : { basse: …, chantee: … } */
  function selonForme(valeur, forme) {
    if (valeur && typeof valeur === 'object' && !Array.isArray(valeur)) return valeur[forme];
    return valeur;
  }

  function nomQui(qui) {
    var liste = Array.isArray(qui) ? qui : [qui];
    return liste.map(function (q) { return NOMS_QUI[q] || q; }).join(' et ');
  }

  function applicable(el, forme) { return !el.formes || el.formes.indexOf(forme) !== -1; }

  /* ---------------------------------------------------------------------
     Rendu d'un élément
     --------------------------------------------------------------------- */
  /* Ligne « Prêtre · à voix haute », affichée quand elle change */
  function ligneQui(el, forme) {
    var qui = selonForme(el.qui, forme);
    var voix = selonForme(el.voix, forme);
    if (!qui) return '';
    return nomQui(qui) + (voix ? ' · ' + (NOMS_VOIX[voix] || voix) : '');
  }

  /* Emplacement du propre dans l'Ordinaire (« Introït du jour ») : un lien
     vers la pièce de la messe choisie par cibleOrdinaire() ; l'adresse et la
     mention qui suit le lien sont posées par majLiensPropre(). Un clic ouvre
     la pièce dans une fenêtre (ouvrirPiece()) ; l'adresse sert à ouvrir le
     propre dans un nouvel onglet, ou si le navigateur n'a pas <dialog>. */
  function rendrePropre(el) {
    var cle = PIECE_DE_L_ORDINAIRE[el.fr] || '';
    return '<div class="element propre"><p><a class="rubrique lien-propre" href="#propre" data-piece="' + cle + '">' +
      echapper(el.fr) + '</a> <span class="discret">— vue « Propre »</span></p></div>';
  }

  function rendreElement(el, forme, etiquette) {
    if (el.type === 'texte' || el.type === 'renvoi') return rendreTexte(el, etiquette);
    if (el.type === 'rubrique') return rendreRubrique(el);
    if (PIECES_DU_JOUR[el.type]) return PIECES_DU_JOUR[el.type](el, forme);
    if (el.type === 'propre') return vueCourante === 'messe' ? rendreAbsent(el) : rendrePropre(el);
    return '';
  }

  /* ---------------------------------------------------------------------
     Préfaces (MISSEL_PREFACES), affichées à la suite de la partie « Préface ».
     Le choix de la préface du jour relève de l'Ordo : la page les donne
     toutes, chacune sous son ancre (#ordinaire-preface-commune).
     --------------------------------------------------------------------- */
  var PREFACE_DITE = { qui: 'pretre', voix: { basse: 'haute', chantee: 'chante', solennelle: 'chante' } };

  function rendrePrefaces(forme) {
    var prefaces = (typeof MISSEL_PREFACES !== 'undefined') ? MISSEL_PREFACES : [];
    if (!prefaces.length) return '';
    var etiquette = ligneQui(PREFACE_DITE, forme);
    var h = '<div class="prefaces">';
    if (prefaces.length > 1) {
      h += '<nav class="liste-prefaces" aria-label="Préfaces"><ul>' + prefaces.map(function (p) {
        return '<li><a href="#ordinaire-preface-' + p.id + '">' + echapper(p.fr) + '</a></li>';
      }).join('') + '</ul></nav>';
    }
    prefaces.forEach(function (p) { h += rendrePreface(p, etiquette, 'preface-' + p.id); });
    return h + '</div>';
  }

  /* Une préface ; repere : fin des identifiants, propre à chaque vue */
  function rendrePreface(p, etiquette, repere) {
    var h = '<section class="preface" id="ordinaire-' + repere + '" aria-labelledby="titre-' + repere + '">' +
      '<h4 class="titre-preface" id="titre-' + repere + '">' + echapper(p.fr) +
      ' <span class="reference" lang="la">' + echapper(p.la) + '</span></h4>';
    if (p.origine === 'propre_france') h += '<p class="marque-france">Propre à la France</p>';
    h += '<p class="qui-voix">' + echapper(etiquette) + '</p>';
    var la = p.texte_la.split('\n'), fr = p.texte_fr.split('\n');
    for (var i = 0; i < Math.max(la.length, fr.length); i++) {
      h += '<div class="bilingue">' +
        '<p lang="la">' + formaterTexte(la[i] || '') + '</p>' +
        '<p lang="fr">' + formaterTexte(fr[i] || '') + '</p></div>';
    }
    return h + marqueNiveau(p) + '</section>';
  }

  /* ---------------------------------------------------------------------
     Rendu de l'Ordinaire et du sommaire
     --------------------------------------------------------------------- */
  function rendreOrdinaire() {
    var forme = reglages.forme;
    /* Une fois, en tête : la page des réponses, faite pour la messe basse ;
       elle n'existe pas à côté du fichier unique (dist/) */
    var lien = forme === 'basse' && !Textes.FICHIER_UNIQUE
      ? '<p class="lien-reponses"><a href="reponses.html">Apprendre les réponses du servant</a></p>' : '';
    var rendu = rendreParties(MISSEL_ORDINAIRE.map(function (partie) {
      return { partie: partie, elements: partie.elements.filter(function (el) { return applicable(el, forme); }) };
    }), forme, function (partie) { return partie.id; }, function (partie) {
      return partie.id === 'ordinaire-preface' ? rendrePrefaces(forme) : '';
    });

    $('contenu-ordinaire').innerHTML = lien + rendu.html;
    sommaireOrdinaire = rendu.sommaire;
    if (vueCourante === 'ordinaire') $('sommaire').innerHTML = sommaireOrdinaire;
    majLiensPropre();
  }

  /* Parties de la messe et leur sommaire : { html, sommaire }.
       parties   [{ partie, elements }], dans l'ordre ; sans élément : omise
       idDe      identifiant (ancre) d'une partie dans cette vue
       apres     facultatif : HTML ajouté à la fin d'une partie */
  function rendreParties(parties, forme, idDe, apres) {
    var html = '';
    var sommaire = '';
    var sectionCourante = null;
    var listeOuverte = false;

    parties.forEach(function (x) {
      var partie = x.partie, elements = x.elements, id = idDe(partie);
      if (!elements.length) return;   // partie sans objet pour cette forme (ex. prières léonines)

      if (partie.section !== sectionCourante) {
        sectionCourante = partie.section;
        html += '<h2 class="section-missel">' + echapper(partie.section) + '</h2>';
        if (listeOuverte) sommaire += '</ol></li>';
        sommaire += '<li><span class="section-sommaire">' + echapper(partie.section) + '</span><ol>';
        listeOuverte = true;
      }

      html += '<section class="partie-missel" id="' + id + '" aria-labelledby="titre-' + id + '">';
      html += '<h3 class="titre-partie-messe" id="titre-' + id + '">' + echapper(partie.fr) +
        '<span class="reference" lang="la">' + echapper(partie.la) + '</span></h3>';

      var derniereEtiquette = '';
      elements.forEach(function (el, i) {
        var etiquette = '';
        if (el.type === 'texte' || el.type === 'renvoi') {
          var e = ligneQui(el, forme);
          if (e !== derniereEtiquette) etiquette = e;
          derniereEtiquette = e;
        } else if (PIECES_DU_JOUR[el.type]) derniereEtiquette = '';   // après un texte du propre, on redit qui parle
        /* Plusieurs éléments « usage courant » à la suite : la marque n'est
           affichée qu'une fois, après le dernier (copie de l'élément sans
           niveau pour les précédents ; les données ne changent pas). */
        var suivant = elements[i + 1];
        if (el.niveau === 'usage_courant' && !el.note && suivant && suivant.niveau === 'usage_courant') {
          el = Object.assign({}, el, { niveau: '' });
        }
        html += rendreElement(el, forme, etiquette);
      });
      if (apres) html += apres(partie);
      html += '</section>';

      sommaire += '<li><a href="#' + id + '">' + echapper(partie.fr) + '</a></li>';
    });
    if (listeOuverte) sommaire += '</ol></li>';
    return { html: html, sommaire: '<ol>' + sommaire + '</ol>' };
  }

  /* ---------------------------------------------------------------------
     Propre de la messe (MISSEL_PROPRE, js/donnees-missel/propre.js)
     Adresses : #propre (messe du jour, puis liste des messes en ligne) ;
     #propre-<code> (une messe) ; #propre-<code>-<pièce> (une pièce).
     Les codes sont ceux de l'Ordo, écrits dans les données.
     --------------------------------------------------------------------- */
  var PROPRE = (typeof MISSEL_PROPRE !== 'undefined') ? MISSEL_PROPRE : [];
  var CONCLUSIONS = (typeof MISSEL_CONCLUSIONS !== 'undefined') ? MISSEL_CONCLUSIONS : {};

  /* Code → { messe, groupe } */
  var MESSES = {};
  PROPRE.forEach(function (g) {
    g.messes.forEach(function (m) { MESSES[m.code] = { messe: m, groupe: g }; });
  });

  /* Pièces d'une messe, dans l'ordre du missel */
  var PIECES = [
    { cle: 'introit', fr: 'Introït', la: 'Introítus' },
    { cle: 'collecte', fr: 'Collecte', la: 'Orátio' },
    { cle: 'lectures', fr: 'Leçons', la: 'Lectiónes' },
    { cle: 'epitre', fr: 'Épître', la: 'Epístola' },
    { cle: 'graduel', fr: 'Graduel', la: 'Graduále' },
    { cle: 'alleluia', fr: 'Alléluia', la: 'Allelúia' },
    { cle: 'trait', fr: 'Trait', la: 'Tractus' },
    { cle: 'sequence', fr: 'Séquence', la: 'Sequéntia' },
    { cle: 'evangile', fr: 'Évangile', la: 'Evangélium' },
    { cle: 'offertoire', fr: 'Offertoire', la: 'Offertórium' },
    { cle: 'secrete', fr: 'Secrète', la: 'Secréta' },
    { cle: 'preface', fr: 'Préface', la: 'Præfátio' },
    { cle: 'communicantes', fr: 'Communicantes', la: 'Infra actiónem' },
    { cle: 'hanc_igitur', fr: 'Hanc igitur', la: 'Infra actiónem' },
    { cle: 'communion', fr: 'Communion', la: 'Commúnio' },
    { cle: 'postcommunion', fr: 'Postcommunion', la: 'Postcommúnio' },
    { cle: 'oraison_sur_peuple', fr: 'Oraison sur le peuple', la: 'Orátio super pópulum' }
  ];
  var ORDINAUX = ['Première', 'Deuxième', 'Troisième', 'Quatrième', 'Cinquième'];
  /* Pièces des leçons des Quatre-Temps */
  var PIECES_LECTURE = [
    { cle: 'lecon', fr: 'Leçon' },
    { cle: 'graduel', fr: 'Graduel' },
    { cle: 'hymne', fr: 'Hymne' },
    { cle: 'oraison', fr: 'Oraison' }
  ];
  /* Pièces du temps pascal remplaçant les chants entre l'épître et
     l'évangile : affichées après le trait ; les autres, après leur pièce. */
  var CHANTS = ['graduel', 'alleluia', 'trait'];
  /* Pièces chantées, qui peuvent avoir leur partition grégorienne */
  var PIECES_CHANTEES = ['introit', 'graduel', 'alleluia', 'trait', 'sequence', 'offertoire', 'communion'];
  /* Emplacement de l'Ordinaire → pièce du propre */
  var PIECE_DE_L_ORDINAIRE = {
    'Introït du jour': 'introit', 'Collecte du jour': 'collecte', 'Épître du jour': 'epitre',
    'Graduel du jour': 'graduel', 'Alléluia du jour': 'alleluia', 'Trait du jour': 'trait',
    'Évangile du jour': 'evangile', 'Offertoire du jour': 'offertoire', 'Secrète du jour': 'secrete',
    'Communion du jour': 'communion', 'Postcommunion du jour': 'postcommunion'
  };
  /* Pièce du propre → partie de l'Ordinaire où elle se dit */
  var PARTIE_DE_L_ORDINAIRE = {
    communicantes: 'ordinaire-communicantes', hanc_igitur: 'ordinaire-hanc-igitur'
  };

  function idPiece(code, cle) { return 'propre-' + code + '-' + cle.replace(/_/g, '-'); }

  /* Pièce d'une messe, en suivant les renvois (« comme à telle messe »).
     Renvoie { piece, source } ou null (renvoi vers une messe absente, boucle). */
  function resoudre(messe, cle) {
    var p = messe[cle], source = messe, vus = {};
    while (p && p.renvoi) {
      if (vus[p.renvoi] || !MESSES[p.renvoi]) return null;
      vus[p.renvoi] = true;
      source = MESSES[p.renvoi].messe;
      p = source[cle];
    }
    return p ? { piece: p, source: source } : null;
  }

  /* Latin et français en regard, ligne à ligne (« \n » sépare les lignes ;
     « | » sépare les vers d'une strophe, à la ligne dans la même case) ;
     la conclusion d'une oraison suit sa dernière ligne. */
  function rendreLignes(p) {
    var la = p.la.split('\n'), fr = p.fr.split('\n');
    var c = p.conclusion && CONCLUSIONS[p.conclusion];
    if (c) {
      la[la.length - 1] += ' ' + c.la;
      fr[fr.length - 1] += ' ' + c.fr;
    }
    var h = '';
    for (var i = 0; i < Math.max(la.length, fr.length); i++) {
      h += '<div class="bilingue">' +
        '<p lang="la">' + formaterPropre(la[i] || '').replace(/ \| /g, '<br>') + '</p>' +
        '<p lang="fr">' + formaterPropre(fr[i] || '').replace(/ \| /g, '<br>') + '</p></div>';
    }
    return h;
  }

  /* Contenu d'une pièce : rubrique, référence, titre de la lecture, texte,
     marque de niveau, puis les autres textes permis (« autres »), sauf pour
     une pièce reprise d'une autre messe : ils valent pour celle-ci seulement.
     chante : pièce chantée (introït, graduel…) ; son texte est l'élément 0
     de la pièce (data-element="0"), où js/gregorien.js place sa partition. */
  function rendreContenuPiece(p, sansAutres, chante) {
    var h = '';
    if (p.rubrique) h += '<p class="rubrique rubrique-propre">' + formaterRubrique(p.rubrique) + '</p>';
    if (p.reference) h += '<p class="reference-propre">' + echapper(p.reference) + '</p>';
    if (p.titre_la || p.titre_fr) {
      h += '<div class="bilingue titre-lecture"><p lang="la">' + formaterPropre(p.titre_la || '') + '</p>' +
        '<p lang="fr">' + formaterPropre(p.titre_fr || '') + '</p></div>';
    }
    h += chante ? '<div class="texte-chante" data-element="0">' + rendreLignes(p) + '</div>' : rendreLignes(p);
    h += marqueNiveau(p);
    (sansAutres ? [] : p.autres || []).forEach(function (a) {
      h += '<div class="autre-texte">' + rendreContenuPiece(a) + '</div>';
    });
    return h;
  }

  function titrePiece(fr, la, niveau) {
    return '<h' + niveau + ' class="titre-partie-messe">' + echapper(fr) +
      (la ? '<span class="reference" lang="la">' + echapper(la) + '</span>' : '') + '</h' + niveau + '>';
  }

  /* Lien vers une autre messe (texte simple si la messe est absente) */
  function lienMesse(code) {
    var m = MESSES[code];
    return m ? '<a href="#propre-' + code + '">' + echapper(m.messe.titre_fr) + '</a>' : '';
  }

  /* Texte d'une pièce, sans son titre ; r : résultat de resoudre() */
  function rendreCorpsPiece(messe, def, r) {
    var h = '';
    if (def.cle === 'lectures') {
      r.piece.forEach(function (lecture, i) {
        h += '<div class="lecture-propre">';
        PIECES_LECTURE.forEach(function (d) {
          if (!lecture[d.cle]) return;
          var nom = d.cle === 'lecon' ? (ORDINAUX[i] || (i + 1) + 'e') + ' leçon' : d.fr;
          h += '<div class="sous-piece">' + titrePiece(nom, '', 4) + rendreContenuPiece(lecture[d.cle]) + '</div>';
        });
        h += '</div>';
      });
    } else {
      h += rendreContenuPiece(r.piece, r.source !== messe, PIECES_CHANTEES.indexOf(def.cle) !== -1);
    }
    if (r.source !== messe) h += '<p class="renvoi-propre discret">Texte de la messe : ' + lienMesse(r.source.code) + '</p>';
    return h;
  }

  function rendrePiece(messe, def) {
    var r = resoudre(messe, def.cle);
    if (!r) return '';
    var h = '<section class="piece-propre" id="' + idPiece(messe.code, def.cle) + '">' + titrePiece(def.fr, def.la, 3) +
      rendreCorpsPiece(messe, def, r);
    if (PARTIE_DE_L_ORDINAIRE[def.cle]) {
      h += '<p class="renvoi-propre discret"><a href="#' + PARTIE_DE_L_ORDINAIRE[def.cle] + '">Suite à l’Ordinaire</a></p>';
    }
    return h + '</section>';
  }

  /* Pièces du temps pascal (champ temps_pascal) */
  function rendreTempsPascal(messe, cles) {
    var tp = messe.temps_pascal;
    if (!tp) return '';
    var h = '';
    PIECES.forEach(function (def) {
      if (cles.indexOf(def.cle) === -1 || !tp[def.cle]) return;
      h += '<section class="piece-propre" id="' + idPiece(messe.code, 'temps-pascal-' + def.cle) + '">' +
        titrePiece(def.fr + ' du temps pascal', '', 3) + rendreContenuPiece(tp[def.cle], false, PIECES_CHANTEES.indexOf(def.cle) !== -1) + '</section>';
    });
    return h;
  }

  /* Préface : nom et lien vers son texte, à l'Ordinaire. Une préface absente
     de MISSEL_PREFACES est seulement nommée. */
  function rendrePrefacePropre(messe) {
    if (!messe.preface) return '';
    var prefaces = (typeof MISSEL_PREFACES !== 'undefined') ? MISSEL_PREFACES : [];
    var connue = prefaces.filter(function (p) { return p.id === messe.preface; })[0];
    var nom = connue ? connue.fr
      : (typeof Ordo !== 'undefined' && Ordo.PREFACES[messe.preface] ? 'Préface ' + Ordo.PREFACES[messe.preface] : '');
    if (!nom) return '';
    var h = '<section class="piece-propre" id="' + idPiece(messe.code, 'preface') + '">' + titrePiece('Préface', 'Præfátio', 3) + '<p>';
    h += connue ? '<a href="#ordinaire-preface-' + connue.id + '">' + echapper(nom) + '</a>'
      : echapper(nom) + ' <span class="discret">(texte pas encore en ligne)</span>';
    if (connue && connue.origine === 'propre_france') h += ' <span class="discret">— propre à la France</span>';
    return h + '</p></section>';
  }

  function rendreMesse(messe) {
    var h = '<h2 id="titre-propre" class="titre-vue">' + echapper(messe.titre_fr) +
      '<small lang="la">' + echapper(messe.titre_la) + '</small></h2>';
    if (messe.station) h += '<p class="station-propre">Station ' + echapper(messe.station) + '</p>';
    h += AVIS_PROPRE;
    if (aPartition(messe.code)) h += AVIS_PARTITION;
    if (messe.rubrique) h += '<div class="element rubrique-missel"><p class="rubrique">' + formaterRubrique(messe.rubrique) + '</p></div>';
    PIECES.forEach(function (def) {
      if (def.cle === 'preface') { h += rendrePrefacePropre(messe); return; }
      h += rendrePiece(messe, def);
      if (def.cle === 'trait') h += rendreTempsPascal(messe, CHANTS);
      else if (CHANTS.indexOf(def.cle) === -1) h += rendreTempsPascal(messe, [def.cle]);
    });
    h += '<p class="liens-propre"><a href="#ordinaire">Ordinaire de la messe</a> · <a href="#propre-liste">Liste des messes</a></p>';
    return h;
  }

  /* Affichage « Partition » : mode d'emploi de la lecture, une fois sous le
     titre de la messe (css/missel.css masque celui que js/chant-player.js
     pose sur chaque pièce ; chaque pièce garde ses réglages de lecture) */
  var AVIS_PARTITION = '<p class="avis-partition-propre">Pour écouter une partition, touchez une note ou cliquez dessus : la lecture part de cette note et va jusqu’à la fin de la pièce. Un second toucher l’arrête.</p>';

  var AVIS_PROPRE = '<p class="avis-traduction discret">Texte latin du Missel romain de 1962. Épîtres et évangiles : traduction de l’abbé Fillion, ajustée au texte du Missel. Rubriques en rouge.</p>';

  /* Messes d'un jour (aujourd'hui par défaut) d'après l'Ordo
     (js/ordo/ordo.js), si la page le charge */
  function ordoDuJour(date) {
    if (typeof Ordo === 'undefined') return null;
    var d = date || new Date();
    return Ordo.jour(d.getFullYear(), d.getMonth() + 1, d.getDate());
  }

  /* Date choisie à côté de « Messe du jour » ; null : aujourd'hui. Gardée
     jusqu'au rechargement, pour retrouver ce jour en revenant d'une messe.
     L'Ordinaire (« Introït du jour ») n'en dépend pas. */
  var dateChoisie = null;

  /* Date au format du champ : AAAA-MM-JJ */
  function dateIso(d) {
    return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2);
  }

  /* Le jour choisi : date, nom, puis les messes en ligne */
  function rendreJour(r) {
    var h = '<p>' + echapper(r.dateTexte) + ' : ' + echapper(r.nom) + '.</p>';
    if (!r.messe) return h + '<p>Pas de messe ce jour.</p>';
    var enLigne = r.messes.filter(function (c) { return MESSES[c]; });
    if (enLigne.length) {
      h += '<ul class="liste-messes">' + enLigne.map(function (c) { return '<li>' + lienMesse(c) + '</li>'; }).join('') + '</ul>';
    }
    if (enLigne.length < r.messes.length) {
      h += '<p class="discret">' + (enLigne.length ? 'Les autres messes de ce jour ne sont' : 'La messe de ce jour n’est') + ' pas encore en ligne.</p>';
    }
    return h;
  }

  /* Change de jour sans reconstruire la liste : le champ garde le focus */
  function choisirDate(d) {
    dateChoisie = d && dateIso(d) !== dateIso(new Date()) ? d : null;
    $('jour-choisi').innerHTML = rendreJour(ordoDuJour(dateChoisie));
    $('retour-aujourdhui').hidden = !dateChoisie;
  }

  function brancherDate() {
    $('contenu-propre').addEventListener('change', function (e) {
      if (e.target.id !== 'choix-date-messe') return;
      if (!e.target.value) { choisirDate(null); return; }   // champ effacé
      var v = /^(\d{4})-(\d{2})-(\d{2})$/.exec(e.target.value);
      /* Année en cours de frappe (« 0002 ») ou d'avant le calendrier grégorien */
      if (!v || +v[1] < 1583) return;
      choisirDate(new Date(+v[1], +v[2] - 1, +v[3]));
    });
    $('contenu-propre').addEventListener('click', function (e) {
      if (e.target.id !== 'retour-aujourdhui') return;
      choisirDate(null);
      $('choix-date-messe').value = dateIso(new Date());
      $('choix-date-messe').focus();   // le bouton vient de disparaître
    });
  }

  function rendreListe(avis) {
    var h = '<h2 id="titre-propre" class="titre-vue">Propre de la messe<small lang="la">Próprium Missæ</small></h2>';
    if (avis) h += '<p class="avis-propre">' + avis + '</p>';
    var r = ordoDuJour(dateChoisie);
    if (r) {
      h += '<section class="messe-du-jour" aria-labelledby="titre-messe-du-jour">' +
        '<div class="tete-messe-du-jour"><h3 id="titre-messe-du-jour" class="titre-partie-messe">Messe du jour</h3>' +
        '<div class="choix-date-messe"><button type="button" id="retour-aujourdhui"' + (dateChoisie ? '' : ' hidden') + '>Aujourd’hui</button>' +
        '<input type="date" id="choix-date-messe" aria-label="Choisir une autre date" value="' + dateIso(dateChoisie || new Date()) + '"></div></div>' +
        '<div id="jour-choisi" aria-live="polite">' + rendreJour(r) + '</div></section>';
    }
    h += '<h3 class="titre-partie-messe" id="propre-liste">Messes en ligne</h3>';
    PROPRE.forEach(function (g) {
      if (!g.messes.length) return;
      h += '<section class="groupe-propre" id="propre-groupe-' + g.groupe + '" aria-labelledby="titre-groupe-' + g.groupe + '">' +
        '<h4 class="titre-groupe" id="titre-groupe-' + g.groupe + '">' + echapper(g.titre) +
        ' <span class="reference" lang="la">' + echapper(g.titre_la) + '</span></h4><ul class="liste-messes">' +
        g.messes.map(function (m) { return '<li>' + lienMesse(m.code) + '</li>'; }).join('') + '</ul></section>';
    });
    return h;
  }

  /* Ancre de la vue Propre → { messe, cle } (cle : pièce visée, ou '') */
  function lireAncrePropre(ancre) {
    var code = ancre.replace(/^propre-?/, '');
    if (MESSES[code]) return { messe: MESSES[code].messe, cle: '' };
    for (var c in MESSES) {
      if (code.indexOf(c + '-') === 0) return { messe: MESSES[c].messe, cle: code.slice(c.length + 1) };
    }
    return null;
  }

  /* Sommaire de la vue Propre : pièces de la messe, ou groupes de la liste */
  function sommairePropre(messe) {
    if (!messe) {
      return '<ol><li><a href="#propre">Messe du jour</a></li>' + PROPRE.filter(function (g) { return g.messes.length; }).map(function (g) {
        return '<li><a href="#propre-groupe-' + g.groupe + '">' + echapper(g.titre) + '</a></li>';
      }).join('') + '</ol>';
    }
    var h = '<ol><li><span class="section-sommaire">' + echapper(messe.titre_fr) + '</span><ol>';
    PIECES.forEach(function (def) {
      if (document.getElementById(idPiece(messe.code, def.cle))) {
        h += '<li><a href="#' + idPiece(messe.code, def.cle) + '">' + echapper(def.fr) + '</a></li>';
      }
    });
    return h + '</ol></li><li><a href="#propre-liste">Liste des messes</a></li></ol>';
  }

  var messeAffichee = null;   // code de la messe affichée, pour ne pas la reconstruire

  function afficherPropre(ancre) {
    var cible = (ancre === 'propre' || ancre === 'propre-liste' || /^propre-groupe-/.test(ancre)) ? null : lireAncrePropre(ancre);
    var inconnue = !cible && ancre !== 'propre' && ancre !== 'propre-liste' && !/^propre-groupe-/.test(ancre);
    var code = cible ? cible.messe.code : (inconnue ? '?inconnue' : '');
    if (code !== messeAffichee) {
      $('contenu-propre').innerHTML = cible ? rendreMesse(cible.messe)
        : rendreListe(inconnue ? 'La messe demandée n’est pas en ligne. Voici la messe du jour et les messes en ligne.' : '');
      messeAffichee = code;
    }
    $('sommaire').innerHTML = sommairePropre(cible ? cible.messe : null);
    if (cible) {
      reglages.messe = cible.messe.code;
      reglages.jourMesse = jourCourant();
      ecrireReglages();
    }
  }

  function jourCourant() {
    var d = new Date();
    return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate();
  }

  /* Messe ouverte depuis un emplacement de l'Ordinaire : la dernière messe
     consultée le jour même, sinon la première messe du jour en ligne. */
  function cibleOrdinaire() {
    if (reglages.messe && reglages.jourMesse === jourCourant() && MESSES[reglages.messe]) return reglages.messe;
    var r = ordoDuJour();
    var enLigne = r && r.messe ? r.messes.filter(function (c) { return MESSES[c]; }) : [];
    return enLigne[0] || '';
  }

  function majLiensPropre() {
    var code = cibleOrdinaire();
    Array.prototype.forEach.call(document.querySelectorAll('.lien-propre'), function (a) {
      var cle = a.getAttribute('data-piece');
      var messe = code && MESSES[code].messe;
      var existe = messe && cle && resoudre(messe, cle);
      a.setAttribute('href', messe ? '#' + (existe ? idPiece(code, cle) : 'propre-' + code) : '#propre');
      a.nextElementSibling.textContent = messe ? '— ' + messe.titre_fr : '— vue « Propre »';
    });
  }

  /* ---------------------------------------------------------------------
     Messe du jour : Ordinaire et propre réunis, dans l'ordre de la messe
     ---------------------------------------------------------------------
     Adresses : #messe (aujourd'hui) ; #messe-2027-01-17 ; suivie du code
     d'une messe quand le jour en a plusieurs (#messe-2026-12-25-noel-aurore).
     js/messe-du-jour.js choisit ce qui se dit ; ici, l'affichage. */

  /* Éléments que l'Ordinaire seul n'a pas */
  var PIECES_DU_JOUR = {
    piece: function (el) {
      var messe = MESSES[messeOuverte.code].messe;
      var def = PIECES.filter(function (d) { return d.cle === el.cle; })[0];
      var r = el.pascal ? { piece: messe.temps_pascal[el.cle], source: messe } : resoudre(messe, el.cle);
      /* Le titre de l'évangile est déjà dit : « Sequéntia sancti Evangélii… » */
      if (el.cle === 'evangile' && !messeOuverte.situation.recitPassion) r = { piece: Object.assign({}, r.piece, { titre_la: '', titre_fr: '' }), source: r.source };
      return '<div class="element piece-du-jour">' + (el.titre ? titrePiece(def.fr, def.la, 4) : '') + rendreCorpsPiece(messe, def, r) + '</div>';
    },
    preface: function (el, forme) {
      var p = MISSEL_PREFACES.filter(function (x) { return x.id === el.id; })[0];
      return p ? rendrePreface(p, ligneQui(PREFACE_DITE, forme), 'preface-du-jour') : '';
    },
    communicantes: function (el, forme) {
      var p = resoudre(MESSES[messeOuverte.code].messe, 'communicantes').piece;
      var suite = MesseDuJour.suiteDuCommunicantes(el.commun);
      return rendreTexte(Object.assign({}, el.commun, { note: '', la: p.la + ' ' + suite.la, fr: p.fr + ' ' + suite.fr }), ligneQui(el.commun, forme));
    }
  };

  /* Pièce d'une messe dont le propre n'est pas en ligne : son nom seul */
  function rendreAbsent(el) {
    return '<div class="element propre"><p class="rubrique">' + echapper(el.fr) + '</p></div>';
  }

  /* Jour affiché, messe choisie ce jour-là et sa situation */
  var messeOuverte = null;
  var sommaireMesse = '';

  /* « messe-2026-12-25-noel-aurore » → { date, code } ; date absente ou
     impossible : aujourd'hui */
  function lireAncreMesse(ancre) {
    var x = /^messe-(\d{4})-(\d{2})-(\d{2})(?:-(.+))?$/.exec(ancre);
    var d = x && new Date(+x[1], +x[2] - 1, +x[3]);
    if (!d || +x[1] < 1583 || dateIso(d) !== ancre.slice(6, 16)) return { date: new Date(), code: '' };
    return { date: d, code: x[4] || '' };
  }

  function propreDuJour(code) {
    var messe = MESSES[code] && MESSES[code].messe;
    var evangile = messe && resoudre(messe, 'evangile');
    return {
      enLigne: !!messe,
      a: function (cle, pascal) {
        if (!messe) return false;
        return pascal ? !!(messe.temps_pascal && messe.temps_pascal[cle]) : !!resoudre(messe, cle);
      },
      titreEvangile: evangile ? { la: evangile.piece.titre_la, fr: evangile.piece.titre_fr } : null
    };
  }

  function rendreMesseDuJour(ancre) {
    var a = lireAncreMesse(ancre), r = ordoDuJour(a.date), iso = dateIso(a.date);
    var code = r.messes.indexOf(a.code) !== -1 ? a.code : r.messes[0] || '';
    var h = '<p class="date-messe">' + echapper(r.dateTexte) + '</p><h3 class="nom-messe">' + echapper(r.nom) + '</h3>';
    messeOuverte = null;
    sommaireMesse = '';

    if (r.messes.length > 1) {
      h += '<nav class="messes-du-jour" aria-label="Messes de ce jour"><ul>' + r.messes.map(function (c) {
        return '<li><a href="#messe-' + iso + '-' + c + '"' + (c === code ? ' aria-current="true"' : '') + '>' +
          echapper(MESSES[c] ? MESSES[c].messe.titre_fr : c) + '</a></li>';
      }).join('') + '</ul></nav>';
    }
    if (!r.messe) {
      h += '<p>Pas de messe ce jour.</p>';
    } else {
      var s = MesseDuJour.situation(r, code), propre = propreDuJour(code);
      if (s.particuliere) {
        h += '<p>' + formaterRubrique(s.particuliere) + '. La messe de ce jour ne peut pas encore être suivie ici.</p>' +
          '<p><a href="#ordinaire">Ordinaire de la messe</a></p>';
      } else {
        h += propre.enLigne
          ? '<p class="liens-messe"><a href="#propre-' + code + '">Propre de cette messe</a></p>'
          : '<p class="avis-propre">Le propre de cette messe n’est pas encore en ligne : ses textes sont seulement nommés, à leur place.</p>';
        messeOuverte = { code: code, situation: s };
        var rendu = rendreParties(MesseDuJour.composer(MISSEL_ORDINAIRE, s, reglages.forme, propre, PIECE_DE_L_ORDINAIRE),
          reglages.forme, function (partie) { return partie.id.replace('ordinaire-', 'messe-partie-'); });
        h += rendu.html;
        sommaireMesse = rendu.sommaire;
      }
    }
    $('contenu-messe').innerHTML = h;
    $('date-messe').value = iso;
    $('messe-aujourdhui').hidden = iso === dateIso(new Date());
  }

  function brancherMesse() {
    $('date-messe').addEventListener('change', function () {
      var v = /^(\d{4})-\d{2}-\d{2}$/.exec(this.value);
      if (v && +v[1] >= 1583) window.location.hash = 'messe-' + this.value;
      else if (!v) window.location.hash = 'messe';
    });
    $('messe-aujourdhui').addEventListener('click', function () {
      window.location.hash = 'messe';
      $('date-messe').focus();   // le bouton vient de disparaître
    });
    /* Sommaire : l'adresse garde le jour choisi, on va seulement à la partie */
    $('sommaire').addEventListener('click', function (e) {
      var lien = e.target.closest('a[href^="#messe-partie-"]');
      if (!lien || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      allerA(lien.getAttribute('href').slice(1));
    });
  }

  /* Va à une partie et y porte le focus, comme le ferait un lien */
  function allerA(id) {
    var cible = $(id);
    if (!cible) return;
    cible.setAttribute('tabindex', '-1');
    cible.focus({ preventScroll: true });
    cible.scrollIntoView();
  }

  /* ---------------------------------------------------------------------
     Fenêtre d'une pièce du propre, ouverte depuis l'Ordinaire
     ---------------------------------------------------------------------
     Élément <dialog> : le navigateur garde lui-même le focus dans la
     fenêtre, la ferme avec Échap ou le geste « retour » d'Android, et rend
     le focus au lien. */
  var fenetrePiece = $('fenetre-piece');

  /* Textes voisins qui n'ont pas d'emplacement à l'Ordinaire : la fenêtre
     signale qu'ils existent, le propre les donne. */
  var VOISINS = {
    epitre: { cle: 'lectures', texte: 'Des leçons précèdent l’épître : elles sont dans le propre de cette messe.' },
    evangile: { cle: 'sequence', texte: 'Une séquence précède l’évangile : elle est dans le propre de cette messe.' },
    postcommunion: { cle: 'oraison_sur_peuple', texte: 'Une oraison sur le peuple suit la postcommunion : elle est dans le propre de cette messe.' }
  };

  function ouvrirPiece(cle) {
    var code = cibleOrdinaire();
    var messe = code && MESSES[code].messe;
    var def = PIECES.filter(function (d) { return d.cle === cle; })[0];
    var h = '';
    if (!messe) {
      h = '<p>Le propre de la messe de ce jour n’est pas en ligne.</p>';
    } else {
      h = '<p class="messe-piece">' + echapper(messe.titre_fr) + '</p>';
      var r = resoudre(messe, cle);
      var pascal = messe.temps_pascal && messe.temps_pascal[cle];
      if (r) h += rendreCorpsPiece(messe, def, r);
      if (pascal) h += titrePiece(def.fr + ' du temps pascal', '', 3) + rendreContenuPiece(pascal);
      if (!r && !pascal) h += '<p>Pas de texte à cet endroit dans cette messe.</p>';
      var voisin = VOISINS[cle];
      if (voisin && resoudre(messe, voisin.cle)) h += '<p class="note-commune">' + voisin.texte + '</p>';
    }
    $('titre-fenetre-piece').innerHTML = echapper(def.fr) + ' <span class="reference" lang="la">' + echapper(def.la) + '</span>';
    $('corps-piece').innerHTML = h;
    $('lien-tout-propre').textContent = messe ? 'Voir tout le propre' : 'Voir les messes en ligne';
    $('lien-tout-propre').setAttribute('href', messe ? '#propre-' + code : '#propre');
    fenetrePiece.showModal();
    $('corps-piece').scrollTop = 0;
  }

  function brancherFenetre() {
    if (!fenetrePiece.showModal) return;   // navigateur ancien : le lien mène au propre
    var partie = '';                       // partie de l'Ordinaire d'où l'on vient

    $('contenu-ordinaire').addEventListener('click', function (e) {
      var lien = e.target.closest('.lien-propre');
      if (!lien || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      partie = lien.closest('.partie-missel').id;
      ouvrirPiece(lien.getAttribute('data-piece'));
    });

    $('fermer-piece').addEventListener('click', function () { fenetrePiece.close(); });
    fenetrePiece.addEventListener('click', function (e) {
      if (e.target === fenetrePiece) { fenetrePiece.close(); return; }   // clic à côté
      /* Un lien quitte l'Ordinaire : le retour du navigateur ramènera à la
         partie d'où l'on vient, et non au début. */
      if (e.target.closest('a[href]') && !e.ctrlKey && !e.metaKey && !e.shiftKey) {
        fenetrePiece.close();
        try { window.history.replaceState(null, '', '#' + partie); } catch (err) { /* ignoré */ }
      }
    });
    window.addEventListener('hashchange', function () { if (fenetrePiece.open) fenetrePiece.close(); });
  }

  /* ---------------------------------------------------------------------
     Réglages : formulaire, résumé, affichage
     --------------------------------------------------------------------- */
  /* Une messe du propre a-t-elle des partitions ? (ancres propre-<code>-<pièce>) */
  function aPartition(code) {
    return !!code && typeof GREGORIEN_MISSEL !== 'undefined' && GREGORIEN_MISSEL.some(function (p) {
      return p.ancre.indexOf('propre-' + code + '-') === 0 && MESSES[code] && lireAncrePropre(p.ancre).messe.code === code;
    });
  }

  function appliquerAffichage() {
    /* « Partition » : seulement dans la vue Propre, pour une messe qui a des
       partitions ; ailleurs, le choix reste gardé et le texte s'affiche en
       latin et français */
    var avecPartition = vueCourante === 'propre' && aPartition(messeAffichee);
    var choix = avecPartition ? AFFICHAGES : Textes.AFFICHAGES;
    var affichage = choix.indexOf(reglages.affichage) !== -1 ? reglages.affichage : 'bilingue';
    var gregorien = affichage === 'gregorien';
    Array.prototype.forEach.call($('reglages').elements, function (champ) {
      if (champ.type !== 'radio' || champ.name !== 'affichage') return;
      champ.closest('label').hidden = choix.indexOf(champ.value) === -1;
      champ.checked = champ.value === affichage;
    });
    Textes.appliquerAffichage(gregorien ? 'la' : affichage);
    document.body.classList.toggle('affichage-gregorien', gregorien);
    /* La partition disparaît : sa lecture s'arrête */
    if (!gregorien && window.ChantPlayer) window.ChantPlayer.stop();
    /* La forme de la messe ne change rien au propre */
    var resume = vueCourante === 'propre' ? 'Affichage : ' + NOMS_AFFICHAGES[affichage]
      : NOMS_FORMES[reglages.forme] + ' · ' + NOMS_AFFICHAGES[affichage];
    $('resume-reglages').textContent = resume;
    $('resume-impression').textContent = resume;
  }

  function brancherReglages() {
    var form = $('reglages');
    Array.prototype.forEach.call(form.elements, function (champ) {
      if (champ.type !== 'radio') return;
      if (champ.name !== 'affichage') champ.checked = reglages[champ.name] === champ.value;
      champ.addEventListener('change', function () {
        if (!champ.checked) return;
        reglages[champ.name] = champ.value;
        ecrireReglages();
        if (champ.name === 'forme') {
          rendreOrdinaire();
          if (vueCourante === 'messe') afficherMesse(vueDepuisAdresse().ancre);
        }
        appliquerAffichage();
      });
    });

    /* Téléphone : panneau des réglages et sommaire repliables */
    basculer($('bouton-reglages'), $('reglages'));
    basculer($('bouton-sommaire'), $('sommaire'));
    /* Un lien du sommaire referme le sommaire sur téléphone */
    $('sommaire').addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && estTelephone()) {
        $('bouton-sommaire').setAttribute('aria-expanded', 'false');
        $('sommaire').classList.remove('ouvert');
      }
    });
  }

  /* ---------------------------------------------------------------------
     Vues Ordinaire / Propre / Messe du jour, d'après l'adresse
     --------------------------------------------------------------------- */
  function vueDepuisAdresse() {
    var ancre = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    var vue = /^propre(-|$)/.test(ancre) ? 'propre' : /^messe(-|$)/.test(ancre) ? 'messe' : 'ordinaire';
    return { vue: vue, ancre: ancre };
  }

  function afficherMesse(ancre) {
    rendreMesseDuJour(ancre);
    $('sommaire').innerHTML = sommaireMesse;
    $('bouton-sommaire').hidden = !sommaireMesse;
  }

  function afficherVue() {
    var a = vueDepuisAdresse();
    $('ordinaire').hidden = a.vue !== 'ordinaire';
    $('propre').hidden = a.vue !== 'propre';
    $('messe').hidden = a.vue !== 'messe';
    $('bouton-sommaire').hidden = false;
    vueCourante = a.vue;
    /* Réglages et sommaire dans les trois vues ; la forme de la messe ne
       change rien au propre. */
    $('choix-forme').hidden = a.vue === 'propre';
    $('sommaire').setAttribute('aria-label', { propre: 'Sommaire du propre', messe: 'Sommaire de la messe du jour' }[a.vue] || 'Sommaire de l’Ordinaire');
    if (a.vue === 'propre') afficherPropre(a.ancre);
    else if (a.vue === 'messe') afficherMesse(a.ancre);
    else { $('sommaire').innerHTML = sommaireOrdinaire; majLiensPropre(); }
    appliquerAffichage();
    ['ordinaire', 'propre', 'messe'].forEach(function (v) {
      var b = $('vue-' + v);
      if (v === a.vue) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    /* Ancre d'une vue (#ordinaire, #propre) : on garde le titre, le bouton et
       les réglages en vue. Ancre d'une partie : la cible n'était peut-être pas
       visible au moment du saut, on y va maintenant. */
    /* Une messe entière, une ancre inconnue : pas d'élément sous cette ancre,
       on montre le haut de la vue. */
    var messeSeule = a.vue === 'propre' && !document.getElementById(a.ancre);
    var messeEntiere = a.vue === 'messe' && !/^messe-partie-/.test(a.ancre);
    if (a.ancre === 'ordinaire' || a.ancre === 'propre' || messeSeule || messeEntiere) {
      document.querySelector('.tete-missel').scrollIntoView();
      return;
    }
    var cible = a.ancre && document.getElementById(a.ancre);
    if (cible) cible.scrollIntoView();
  }

  /* ---------------------------------------------------------------------
     Impression (js/imprimer.js) : l'Ordinaire, le propre d'une ou de
     plusieurs messes, ou la messe du jour ; la vue ouverte est proposée
     d'abord
     --------------------------------------------------------------------- */
  var PREFACES = (typeof MISSEL_PREFACES !== 'undefined') ? MISSEL_PREFACES : [];

  /* Parties de l'Ordinaire dites dans cette forme : [{ partie, elements }] */
  function partiesOrdinaire(forme) {
    return MISSEL_ORDINAIRE.map(function (partie) {
      return { partie: partie, elements: partie.elements.filter(function (el) { return applicable(el, forme); }) };
    }).filter(function (x) { return x.elements.length; });
  }

  /* Messe du jour ouverte, ou celle d'aujourd'hui : { jour, code, situation,
     parties } ; parties vide si elle ne peut pas être suivie */
  function messeAImprimer(forme) {
    var a = lireAncreMesse(vueCourante === 'messe' ? vueDepuisAdresse().ancre : 'messe'), r = ordoDuJour(a.date);
    var m = { jour: r, code: r.messes.indexOf(a.code) !== -1 ? a.code : r.messes[0] || '', situation: null, parties: [] };
    if (!r.messe) return m;
    m.situation = MesseDuJour.situation(r, m.code);
    if (!m.situation.particuliere) {
      m.parties = MesseDuJour.composer(MISSEL_ORDINAIRE, m.situation, forme, propreDuJour(m.code), PIECE_DE_L_ORDINAIRE)
        .filter(function (x) { return x.elements.length; });
    }
    return m;
  }

  /* Parties en groupes de cases, une section de la messe par groupe */
  function groupesDeParties(parties) {
    var groupes = [];
    parties.forEach(function (x) {
      var g = groupes[groupes.length - 1];
      if (!g || g.titre !== x.partie.section) groupes.push(g = { titre: x.partie.section, choix: [] });
      g.choix.push({ id: 'partie:' + x.partie.id, nom: x.partie.fr, coche: true });
    });
    return groupes;
  }

  function choisies(parties, ids) {
    return parties.filter(function (x) { return ids.indexOf('partie:' + x.partie.id) !== -1; });
  }
  function identite(partie) { return partie.id; }

  function imprimerOrdinaire(ids, options) {
    var forme = options.forme;
    var etiquette = ligneQui(PREFACE_DITE, forme);
    var prefaces = PREFACES.filter(function (p) { return ids.indexOf('preface:' + p.id) !== -1; }).map(function (p) {
      return rendrePreface(p, etiquette, 'preface-' + p.id);
    }).join('');
    var suivies = ids.indexOf('partie:ordinaire-preface') !== -1;   // les préfaces suivent leur dialogue
    var h = rendreParties(choisies(partiesOrdinaire(forme), ids), forme, identite, function (partie) {
      return suivies && partie.id === 'ordinaire-preface' ? prefaces : '';
    }).html;
    return h + (suivies ? '' : prefaces);
  }

  /* Propre d'une messe ; cles : pièces choisies (null : toutes). La préface
     est donnée en entier. */
  function imprimerPropre(messe, cles, options) {
    var h = '<h2 class="titre-morceau">' + echapper(messe.titre_fr) + '<small lang="la">' + echapper(messe.titre_la) + '</small></h2>';
    if (messe.station) h += '<p class="station-propre">Station ' + echapper(messe.station) + '</p>';
    if (messe.rubrique) h += '<div class="element rubrique-missel"><p class="rubrique">' + formaterRubrique(messe.rubrique) + '</p></div>';
    PIECES.forEach(function (def) {
      if (!cles || cles.indexOf(def.cle) !== -1) {
        var p = def.cle === 'preface' && PREFACES.filter(function (x) { return x.id === messe.preface; })[0];
        if (p) h += rendrePreface(p, ligneQui(PREFACE_DITE, reglages.forme), 'preface-' + p.id);
        else if (def.cle === 'preface') h += rendrePrefacePropre(messe);
        else h += rendrePiece(messe, def);
      }
      var pascales = (def.cle === 'trait' ? CHANTS : CHANTS.indexOf(def.cle) === -1 ? [def.cle] : []);
      h += rendreTempsPascal(messe, pascales.filter(function (c) { return !cles || cles.indexOf(c) !== -1; }));
    });
    var affichage = options.affichage === 'gregorien' && !aPartition(messe.code) ? 'bilingue' : options.affichage;
    var m = Impression.morceau(h, affichage);
    /* Renvois qui ne servent qu'à l'écran */
    Impression.chaque(m, '.renvoi-propre a[href^="#ordinaire"]', function (a) { a.parentNode.parentNode.removeChild(a.parentNode); });
    return m.outerHTML;
  }

  /* Pièces qu'une messe possède, au temps pascal compris */
  function piecesDe(messe) {
    return PIECES.filter(function (def) {
      return def.cle === 'preface' ? !!messe.preface : !!resoudre(messe, def.cle) || !!(messe.temps_pascal && messe.temps_pascal[def.cle]);
    });
  }

  function messePropreOuverte() {
    return vueCourante === 'propre' && MESSES[messeAffichee] ? MESSES[messeAffichee].messe : null;
  }

  var SORTES_IMPRIMEES = { ordinaire: 'Ordinaire de la messe', propre: 'Propre d’une ou de plusieurs messes', messe: 'Messe du jour : Ordinaire et propre réunis' };

  function brancherImpression() {
    if (typeof Impression === 'undefined') return;
    Impression.installer({
      place: document.querySelector('.tete-missel'),
      sortes: function () {
        return [vueCourante].concat(['ordinaire', 'propre', 'messe'].filter(function (v) { return v !== vueCourante; }))
          .map(function (v) { return { id: v, nom: SORTES_IMPRIMEES[v] }; });
      },
      options: function (sorte) {
        var affichages = Textes.AFFICHAGES.map(function (a) { return { id: a, nom: { bilingue: 'Latin et français', la: 'Latin seul', fr: 'Français seul' }[a] }; });
        if (sorte === 'propre' && typeof GREGORIEN_MISSEL !== 'undefined') affichages.push({ id: 'gregorien', nom: 'Partition des chants, le reste en latin' });
        var connu = affichages.some(function (a) { return a.id === reglages.affichage; });
        var o = [{ cle: 'affichage', titre: 'Affichage', choix: affichages, valeur: connu ? reglages.affichage : 'bilingue' }];
        if (sorte !== 'propre') {
          o.unshift({ cle: 'forme', titre: 'Forme de la messe', choix: FORMES.map(function (f) { return { id: f, nom: NOMS_FORMES[f] }; }), valeur: reglages.forme });
        }
        o.push(Impression.TAILLE);
        if (sorte === 'propre') o.push({ cle: 'saut', nom: 'Commencer chaque messe sur une nouvelle page', valeur: true });
        return o;
      },
      avis: function (sorte, options) {
        if (sorte === 'propre') {
          return messePropreOuverte() ? '' : 'Pour choisir pièce par pièce, ouvrez d’abord la messe sur la page.';
        }
        if (sorte !== 'messe') return '';
        var m = messeAImprimer(options.forme);
        return m.jour.dateTexte + ' : ' + m.jour.nom + '. ' + (m.parties.length ? 'Pour un autre jour, choisissez-le d’abord dans « Messe du jour ».'
          : m.jour.messe ? 'La messe de ce jour ne peut pas encore être suivie ici.' : 'Pas de messe ce jour.');
      },
      groupes: function (sorte, options) {
        if (sorte === 'messe') return groupesDeParties(messeAImprimer(options.forme).parties);
        if (sorte === 'ordinaire') {
          return groupesDeParties(partiesOrdinaire(options.forme)).concat({ titre: 'Préfaces', choix: PREFACES.map(function (p) {
            return { id: 'preface:' + p.id, nom: p.fr, coche: p.id === 'commune' };
          }) });
        }
        var ouverte = messePropreOuverte(), code = ouverte ? '' : cibleOrdinaire();
        return (ouverte ? [{ titre: ouverte.titre_fr, choix: piecesDe(ouverte).map(function (d) { return { id: 'piece:' + d.cle, nom: d.fr, coche: true }; }) }] : [])
          .concat(PROPRE.map(function (g) {
            return { titre: g.titre, choix: g.messes.filter(function (m) { return m !== ouverte; }).map(function (m) {
              return { id: 'messe:' + m.code, nom: m.titre_fr, coche: m.code === code };
            }) };
          }).filter(function (g) { return g.choix.length; }));
      },
      composer: function (sorte, ids, options) {
        var avant = { vue: vueCourante, messe: messeOuverte };
        var resultat = {};
        vueCourante = sorte;   // rendreElement en dépend
        try {
          if (sorte === 'ordinaire') {
            resultat.titre = 'Ordinaire de la messe';
            resultat.html = Impression.entete('Ordinaire de la messe, Missel romain de 1962 · ' + NOMS_FORMES[options.forme]) +
              Impression.morceau(imprimerOrdinaire(ids, options), options.affichage).outerHTML;
          } else if (sorte === 'messe') {
            vueCourante = avant.vue;   // messeAImprimer lit la vue ouverte
            var m = messeAImprimer(options.forme);
            vueCourante = 'messe';
            messeOuverte = { code: m.code, situation: m.situation };
            resultat.titre = m.jour.nom;
            resultat.html = Impression.entete('Missel romain de 1962 · ' + NOMS_FORMES[options.forme] + ' · ' + m.jour.dateTexte) +
              Impression.morceau('<h2 class="titre-morceau">' + echapper(m.jour.nom) + '</h2>' +
                rendreParties(choisies(m.parties, ids), options.forme, identite).html, options.affichage).outerHTML;
          } else {
            vueCourante = avant.vue;
            var ouverte = messePropreOuverte();
            var cles = ids.filter(function (i) { return /^piece:/.test(i); }).map(function (i) { return i.slice(6); });
            var messes = ids.filter(function (i) { return /^messe:/.test(i); }).map(function (i) { return MESSES[i.slice(6)].messe; });
            resultat.titre = !cles.length && messes.length === 1 ? messes[0].titre_fr : !messes.length ? ouverte.titre_fr : 'Propre de la messe';
            resultat.html = Impression.entete('Propre de la messe, Missel romain de 1962') +
              (cles.length ? imprimerPropre(ouverte, cles, options) : '') +
              messes.map(function (x) { return imprimerPropre(x, null, options); }).join('');
            resultat.apres = Impression.partitions;
          }
        } finally { vueCourante = avant.vue; messeOuverte = avant.messe; }
        return resultat;
      }
    });
  }

  /* ---------------------------------------------------------------------
     Démarrage
     --------------------------------------------------------------------- */
  /* Le contenu est construit par ce script : la position de défilement que
     le navigateur restaure au rechargement ne correspond à rien. On va
     nous-mêmes à l'ancre de l'adresse. */
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

  lireReglages();
  rendreOrdinaire();
  brancherReglages();
  brancherFenetre();
  brancherDate();
  brancherMesse();
  appliquerAffichage();
  afficherVue();
  brancherImpression();
  window.addEventListener('hashchange', afficherVue);

  /* Quand la police est chargée, le texte se recompose et la cible se
     déplace : on y retourne, sauf si le lecteur a déjà fait défiler la page. */
  if (document.fonts && document.fonts.ready) {
    var positionInitiale = window.scrollY;
    document.fonts.ready.then(function () {
      if (window.scrollY === positionInitiale) afficherVue();
    });
  }
})();
