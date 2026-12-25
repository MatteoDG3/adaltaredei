/* =========================================================================
   verifier-gregorien.js — Contrôles des partitions grégoriennes
   -------------------------------------------------------------------------
   Appelé par outils/verifier.js ; peut aussi se lancer seul :
       node outils/verifier-gregorien.js
   Règles : .claude/rules/gregorien.md.

   Contrôle :
     1. la bibliothèque js/exsurge/exsurge.min.js : identique au fichier du
        commit d'origine (empreinte SHA-256), licences et provenance à côté ;
     2. les fichiers de données js/gregorien/<section>.js : une variable
        GREGORIEN_<SECTION> par fichier, connue de js/gregorien.js, chargée
        par la page de sa section et par elle seule ;
     3. les pages : une page charge exsurge si et seulement si elle a des
        partitions ; ordre des balises (données, script de la page, exsurge,
        js/chant-player.js, js/gregorien.js) et feuille css/gregorien.css ;
     4. chaque partition : champs permis, ancre existante dans sa page et
        unique (aucune partition orpheline), origine complète (GregoBase :
        numéro et livre ; photo : livre, photo et date de validation ;
        document : livre, fichier du document, pages et date de validation),
        livre de 1962 au plus (sauf document accordé par l'utilisateur, liste
        DOCUMENTS_ACCORDES, ou transcription GregoBase sans livre accordée,
        liste GREGOBASE_ACCORDES), périmètre (ni oraison, ni préface hors photo),
        point G existant ; pièces : chacune sur un élément existant du texte
        (ni rubrique, ni intertitre), dans l'ordre, une seule fois, et son
        texte chanté est celui de l'élément, sauf écart accordé (liste
        ECARTS_ACCORDES, dit dans note) (accents, ponctuation, casse et
        graphie i/j, æ/ae mis à part ; un renvoi : son début) ;
     5. les notes : en-tête, clé et pièces mises bout à bout redonnent le
        fichier de sources/gregorien/, groupe par groupe ; le texte chanté ne
        diffère que par la graphie i pour j (et les blancs) ;
     6. chaque pièce s'analyse avec exsurge, sous Node, sans erreur.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');
var crypto = require('crypto');

/* Bibliothèque embarquée : bbloomf/exsurge, version 2.8.7, fichier
   dist/exsurge.min.js du commit ci-dessous, non modifié (objet git
   faf7f2c78862c86c424169d7515d0562a85de086) ; empreinte SHA-256 en LF */
var EXSURGE = 'js/exsurge/exsurge.min.js';
var EMPREINTE_EXSURGE = 'bad3530c2be572cff57428b3a715c6cd45bbf2387ebaa57aa97d64240590385c';
var COMMIT_EXSURGE = '40a2f0188c3fcec956c5e74916899068df1b0f35';
var FICHIERS_EXSURGE = ['js/exsurge/LICENSE', 'js/exsurge/LICENSE-OFL.txt', 'js/exsurge/PROVENANCE.txt'];

/* Sections prises en charge : fichier de données, variable, page */
var SECTIONS = {
  missel: { fichier: 'js/gregorien/missel.js', variable: 'GREGORIEN_MISSEL', page: 'missel.html' },
  prieres: { fichier: 'js/gregorien/prieres.js', variable: 'GREGORIEN_PRIERES', page: 'prieres.html' },
  chants: { fichier: 'js/gregorien/chants.js', variable: 'GREGORIEN_CHANTS', page: 'chants.html' }
};

var CHAMPS_PARTITION = ['ancre', 'titre', 'origine', 'entete', 'cle', 'pieces', 'ref', 'note', 'lecture', 'hauteurDo', 'omis'];
/* Début du fichier source omis (champ omis : recopié pour la comparaison,
   jamais affiché), accordé ancre par ancre par l'utilisateur, avec la date */
var OMISSIONS_ACCORDEES = {
  // Pater noster du Missel : sans Per ómnia… audémus dícere (demande du 22/12)
  'pater-noster': '2026-12-22'
};
/* Lecture audio (js/chant-player.js) : note du do imposée, et pièces lues
   séparément ; même valeur pour toutes les partitions d'une ancre */
var NOMS_DO = ['do', 'ré♭', 'ré', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'la♭', 'la', 'si♭', 'si'];
var LECTURES = ['separee'];
var CHAMPS_ORIGINE = {
  gregobase: ['type', 'numero', 'livre', 'fichier'],
  photo: ['type', 'livre', 'photo', 'fichier', 'validation'],
  document: ['type', 'livre', 'document', 'pages', 'fichier', 'validation'],
  // Mélodie d'une autre pièce adaptée à ce texte : exception accordée par
  // l'utilisateur le 22/12, litanies seules, mélodie des litanies des Saints
  adaptation: ['type', 'livre', 'melodie', 'fichier', 'validation']
};
var ADAPTATIONS_PERMISES = { 'lu1961-litanies-saints.gabc': /^litanies-/ };
/* Documents postérieurs à 1962 accordés un par un par l'utilisateur, avec la
   date de son accord ; aucun autre n'échappe à la règle « 1962 au plus » */
var DOCUMENTS_ACCORDES = {
  'benedictiones-mensae.pdf': '2026-12-22',  // Benedictiones mensæ, Nursie, 2008 : bénédiction de la table
  'tantum-ergo-dmv-776.pdf': '2026-12-24'    // Tantum ergo, DMV 776 : tous les Tantum ergo du site (demande de l'utilisateur)
};
/* Transcriptions GregoBase sans livre vérifiable de 1962 au plus, accordées
   une par une par l'utilisateur, avec la date de son accord : leur
   origine.livre le dit (« sans livre vérifié ») et n'a pas d'année */
var GREGOBASE_ACCORDES = {
  // Messe royale de Henry Du Mont, série de Joanna M. Kaczor (choix de l'utilisateur)
  7921: '2026-12-22', 7936: '2026-12-22', 7917: '2026-12-22', 7945: '2026-12-22', 7937: '2026-12-22', 7916: '2026-12-22',
  // Veni, veni, Emmánuel (demande de l'utilisateur : « ne limite pas tes sources »)
  7426: '2026-12-22'
};
/* Fichiers dont le texte chanté diffère du texte du Missel, publiés tels quels
   (choix de l'utilisateur, 23/12 : le chant garde le texte de son livre, l'écart
   est dit dans note ; G13, G16, G17), avec la date de l'accord */
var ECARTS_ACCORDES = {
  // Propre du Missel : Graduale Romanum, 1961 (1908 pour les alléluias 1454 et 1645)
  'gregobase-1454.gabc': '2026-12-23', 'gregobase-217.gabc': '2026-12-23', 'gregobase-1321.gabc': '2026-12-23',
  'gregobase-920.gabc': '2026-12-23', 'gregobase-136.gabc': '2026-12-23', 'gregobase-1645.gabc': '2026-12-23',
  'gregobase-718.gabc': '2026-12-23', 'gregobase-937.gabc': '2026-12-23', 'gregobase-538.gabc': '2026-12-23',
  'gregobase-230.gabc': '2026-12-23', 'gregobase-979.gabc': '2026-12-23', 'gregobase-336.gabc': '2026-12-23',
  // Impropères du Vendredi saint : Liber Usualis, 1961
  'gregobase-7808.gabc': '2026-12-23', 'gregobase-7809.gabc': '2026-12-23', 'gregobase-8749-2.gabc': '2026-12-23',
  // Orémus pro Pontífice : Liber Usualis, 1961, « Leóne » pour « N. » (prière pour le pape et dépose du Saint-Sacrement)
  'gregobase-3033.gabc': '2026-12-24'
};
/* Livres refusés : éditions postérieures à 1962 */
var LIVRES_REFUSES = /triplex|novum|gregorian missal|liber cantualis|graduale simplex|1974|ordo cantus missae/i;
/* Ancres hors périmètre : oraisons (exclues pour le moment) */
var ORAISONS = /(^ordinaire-(collecte|secrete|postcommunion)$)|(-(collecte|secrete|postcommunion|oraison-sur-peuple)$)/;
/* Préfaces : seulement d'après une photo validée */
var PREFACES = /(^ordinaire-preface(-|$))|(-preface$)/;

module.exports = function (erreur, avertir) {
  avertir = avertir || function () {};
  var RACINE = path.join(__dirname, '..');
  function existe(rel) { return fs.existsSync(path.join(RACINE, rel)); }
  function lire(rel) { return fs.readFileSync(path.join(RACINE, rel), 'utf8').replace(/\r\n/g, '\n'); }
  var bilan = { partitions: 0, pages: 0 };

  /* ---------- 1. Bibliothèque ---------- */
  if (!existe(EXSURGE)) { erreur(EXSURGE + ' absent'); return bilan; }
  // Empreinte calculée en LF, comme le fichier enregistré par git (la copie de
  // travail peut être en CRLF sous Windows)
  var empreinte = crypto.createHash('sha256').update(lire(EXSURGE), 'utf8').digest('hex');
  if (empreinte !== EMPREINTE_EXSURGE) {
    erreur(EXSURGE + ' : empreinte différente de celle du commit d’origine (le fichier ne se modifie jamais ; une nouvelle version se décide avec l’utilisateur)');
  }
  FICHIERS_EXSURGE.forEach(function (f) { if (!existe(f)) erreur(f + ' absent (licence ou provenance de la bibliothèque)'); });
  if (existe('js/exsurge/PROVENANCE.txt') && lire('js/exsurge/PROVENANCE.txt').indexOf(COMMIT_EXSURGE) === -1) {
    erreur('js/exsurge/PROVENANCE.txt : numéro du commit d’origine absent');
  }
  var autres = fs.readdirSync(path.join(RACINE, 'js/exsurge')).filter(function (n) {
    return FICHIERS_EXSURGE.concat(EXSURGE).indexOf('js/exsurge/' + n) === -1;
  });
  if (autres.length) erreur('js/exsurge/ : fichier en trop (' + autres.join(', ') + ') : seul exsurge.min.js est embarqué');

  /* exsurge sous Node, pour analyser les GABC (sans document : pas de mise en page) */
  var ex = null;
  try {
    var bac = vm.createContext({ console: { log: function () {}, warn: function () {}, error: function () {} } });
    vm.runInContext(lire(EXSURGE), bac, { filename: EXSURGE });
    ex = bac.exsurge;
  } catch (e) { erreur(EXSURGE + ' : ne se charge pas sous Node (' + e.message + ')'); }

  /* ---------- 2. Fichiers de données ---------- */
  var codeAffichage = existe('js/gregorien.js') ? lire('js/gregorien.js') : '';
  if (!codeAffichage) erreur('js/gregorien.js absent');
  if (!existe('css/gregorien.css')) erreur('css/gregorien.css absent');

  var fichiersDonnees = existe('js/gregorien')
    ? fs.readdirSync(path.join(RACINE, 'js/gregorien')).filter(function (n) { return /\.js$/.test(n); }).map(function (n) { return 'js/gregorien/' + n; })
    : [];
  var donneesParSection = {};
  fichiersDonnees.forEach(function (f) {
    var section = Object.keys(SECTIONS).filter(function (s) { return SECTIONS[s].fichier === f; })[0];
    if (!section) { erreur(f + ' : section non prise en charge (ajouter sa page et la recherche de ses ancres à verifier-gregorien.js et à .claude/rules/gregorien.md)'); return; }
    var def = SECTIONS[section];
    var bac = vm.createContext({});
    try { vm.runInContext(lire(f), bac, { filename: f }); } catch (e) { erreur(f + ' : ' + e.message); return; }
    var noms = Object.keys(bac);
    if (noms.length !== 1 || noms[0] !== def.variable) erreur(f + ' : une seule variable globale attendue, ' + def.variable + ' (trouvé : ' + noms.join(', ') + ')');
    if (!Array.isArray(bac[def.variable])) { erreur(f + ' : ' + def.variable + ' doit être une liste de partitions'); return; }
    if (codeAffichage.indexOf("'" + def.variable + "'") === -1) erreur('js/gregorien.js : variable ' + def.variable + ' absente de la liste DONNEES');
    donneesParSection[section] = bac[def.variable];
  });

  /* ---------- 3. Pages ---------- */
  var pages = fs.readdirSync(RACINE).filter(function (n) { return /\.html$/.test(n); });
  pages.forEach(function (page) {
    var html = lire(page);
    var scripts = [];
    html.replace(/<script\s+src="([^"]+)"[^>]*><\/script>/g, function (t, s) { scripts.push(s); return t; });
    var chargeExsurge = scripts.indexOf(EXSURGE) !== -1;
    var sectionsDeLaPage = Object.keys(SECTIONS).filter(function (s) { return SECTIONS[s].page === page; });
    var donneesChargees = scripts.filter(function (s) { return /^js\/gregorien\//.test(s); });
    var nbPartitions = 0;
    donneesChargees.forEach(function (s) {
      var section = Object.keys(SECTIONS).filter(function (k) { return SECTIONS[k].fichier === s; })[0];
      if (!section || sectionsDeLaPage.indexOf(section) === -1) erreur(page + ' : charge ' + s + ', qui n’est pas le fichier de sa section');
      else nbPartitions += (donneesParSection[section] || []).length;
    });
    if (!chargeExsurge && (donneesChargees.length || scripts.indexOf('js/gregorien.js') !== -1 || scripts.indexOf('js/chant-player.js') !== -1 || /css\/gregorien\.css/.test(html))) {
      erreur(page + ' : partitions ou js/gregorien.js chargés sans ' + EXSURGE);
    }
    if (chargeExsurge) {
      bilan.pages++;
      if (!nbPartitions) erreur(page + ' : charge ' + EXSURGE + ' sans aucune partition (la bibliothèque ne se charge que sur les pages qui en ont)');
      // Ordre : exsurge, la lecture audio et js/gregorien.js, en dernier ; les
      // données avant le script de la page, qui y cherche les partitions
      var attendu = [EXSURGE, 'js/chant-player.js', 'js/gregorien.js'];
      var scriptPage = 'js/' + page.replace(/\.html$/, '.js');
      donneesChargees.forEach(function (s) {
        if (scripts.indexOf(s) > scripts.indexOf(scriptPage)) erreur(page + ' : ' + s + ' doit être chargé avant ' + scriptPage);
      });
      var fin = scripts.slice(scripts.length - attendu.length);
      if (fin.join(' ') !== attendu.join(' ')) erreur(page + ' : les dernières balises <script> doivent être, dans l’ordre : ' + attendu.join(', '));
      if (!/<link rel="stylesheet" href="css\/gregorien\.css">/.test(html)) erreur(page + ' : feuille css/gregorien.css absente');
    }
    sectionsDeLaPage.forEach(function (s) {
      if ((donneesParSection[s] || []).length && donneesChargees.indexOf(SECTIONS[s].fichier) === -1) {
        erreur(SECTIONS[s].fichier + ' : non chargé par ' + page + ' (partitions orphelines)');
      }
    });
  });

  /* ---------- 4. Ancres de chaque section ---------- */
  function charger(page, filtre) {
    var bac = vm.createContext({ console: console });
    lire(page).replace(/<script\s+src="([^"]+)"[^>]*><\/script>/g, function (t, s) {
      if (filtre.test(s)) vm.runInContext(lire(s), bac, { filename: s });
      return t;
    });
    return bac;
  }
  var ANCRES = {};
  if (donneesParSection.missel) {
    var M = charger('missel.html', /^js\/donnees-missel\//);
    var a = ANCRES.missel = {};
    (M.MISSEL_ORDINAIRE || []).forEach(function (p) { a[p.id] = p; });
    (M.MISSEL_PREFACES || []).forEach(function (p) { a['ordinaire-preface-' + p.id] = true; });
    var CLES = ['introit', 'collecte', 'lectures', 'epitre', 'graduel', 'alleluia', 'trait', 'sequence', 'evangile',
      'offertoire', 'secrete', 'preface', 'communicantes', 'hanc_igitur', 'communion', 'postcommunion', 'oraison_sur_peuple'];
    /* Pièce du propre : son texte est l'élément 0 (js/missel.js, data-element),
       pièce reprise d'une autre messe (renvoi) résolue comme dans js/missel.js */
    var MESSES_PROPRE = {};
    (M.MISSEL_PROPRE || []).forEach(function (g) { g.messes.forEach(function (m) { MESSES_PROPRE[m.code] = m; }); });
    function pieceDuPropre(m, c) {
      var p = m[c], vus = {};
      while (p && p.renvoi) {
        if (vus[p.renvoi] || !MESSES_PROPRE[p.renvoi]) return null;
        vus[p.renvoi] = true;
        p = MESSES_PROPRE[p.renvoi][c];
      }
      return p;
    }
    function ancrePropre(p, c) {
      return p && typeof p.la === 'string' ? { elements: [{ la: p.la, propre: c }] } : true;
    }
    (M.MISSEL_PROPRE || []).forEach(function (g) {
      g.messes.forEach(function (m) {
        CLES.forEach(function (c) { if (m[c]) a['propre-' + m.code + '-' + c.replace(/_/g, '-')] = ancrePropre(pieceDuPropre(m, c), c); });
        Object.keys(m.temps_pascal || {}).forEach(function (c) { a['propre-' + m.code + '-temps-pascal-' + c.replace(/_/g, '-')] = ancrePropre(m.temps_pascal[c], c); });
      });
    });
  }
  if (donneesParSection.prieres) {
    var P = charger('prieres.html', /^js\/prieres\//);
    var b = ANCRES.prieres = {};
    (P.PRIERES || []).forEach(function (r) { (r.prieres || []).forEach(function (p) { b[p.id] = p; }); });
  }
  if (donneesParSection.chants) {
    // L'Ordinaire du Missel d'abord : js/chants/chants.js y reprend les textes chantés
    var C = charger('chants.html', /^js\/(chants\/|donnees-missel\/ordinaire\.js$)/);
    var d = ANCRES.chants = {};
    (C.CHANTS || []).forEach(function (r) { (r.chants || []).forEach(function (c) { d[c.id] = c; }); });
  }

  /* Éléments du texte sous une ancre (Prières : la prière ; Missel : une
     partie de l'Ordinaire), et texte latin d'une prière appelée par renvoi */
  function elementsDe(section, ancre) {
    var x = (ANCRES[section] || {})[ancre];
    return x && Array.isArray(x.elements) ? x.elements : null;
  }
  /* Éléments de variante d'une prière (bénédiction de la table selon le
     temps) qui portent un repère : « <repas>-<repère> » → élément, avec son
     rang (ordre des variantes, puis des éléments) */
  function reperesDe(section, ancre) {
    var x = (ANCRES[section] || {})[ancre], r = {}, rang = 0;
    if (!x || !Array.isArray(x.variantes)) return r;
    x.variantes.forEach(function (v) {
      (v.par || []).forEach(function (e) {
        if (e.repere && !r[v.repas + '-' + e.repere]) r[v.repas + '-' + e.repere] = { el: e, rang: rang++ };
      });
    });
    return r;
  }
  function latinDeLaPriere(id) {
    var p = (ANCRES.prieres || {})[id];
    if (!p) return '';
    return p.elements.filter(function (e) { return e.la; }).map(function (e) { return e.la; }).join(' ');
  }
  /* Comparaison des paroles : lettres seules, sans accents ni casse, i pour j */
  /* Lettres comparées : sans accents ni ponctuation ; j vaut i, et ji vaut i
     (súbjicit du Liber Usualis, súbicit du site) */
  function lettres(s) {
    return String(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/ji/g, 'i').replace(/j/g, 'i').replace(/[^a-z]/g, '');
  }
  /* Paroles d'une pièce GABC : sans les notes, les signes ℣ ℟, les mentions
     en italique (« secreto », « ij. » : italique suivi d'un groupe sans note,
     vide ou barre), l'astérisque et la croix. Une syllabe en italique qui
     porte une note (formule des litanies : « o<i>ra</i> ») reste une parole.
     Un texte au-dessus de la portée (<alt>…</alt>), du code LaTeX (<v>…</v>)
     et une seconde ligne de paroles entre crochets ([De-], Ite XII) ne sont
     pas des paroles. */
  function paroles(gabc) {
    return gabc.replace(/<sp>'?([ao]e|[æœaeiouy])<\/sp>/gi, '$1')   // voyelle spéciale (<sp>'ae</sp> : ǽ), qu'exsurge affiche
      .replace(/<alt>[^<]*<\/alt>/g, '')
      .replace(/(^|\s)[ARV]\/\.?(?=\s|\()/g, '$1')   // signe « R/. » écrit en clair (Pater du Missel), qu'exsurge rend ℟
      .replace(/<eu>[\s\S]*?<\/eu>/g, '')        // terminaison du ton psalmodique (E u o u a e de l'O sacrum) : pas une parole
      .replace(/<v>[^<]*<\/v>/g, '')          // code LaTeX (espacement), sans texte
      .replace(/\[[^\]]*\](?=[^(]*\()/g, '')   // [texte] avant les notes : seconde ligne de paroles (Deo grátias de l'Ite XII)
      .replace(/<i>[^<]*<\/i>(?=\s*\((?:[^)a-mA-M]*)\))/g, '')
      .replace(/<i>[^<]*<\/i>(?=\s)/g, '')   // mention isolée devant le texte (« Ps. 50. »)
      .replace(/\([^)]*\)/g, '').replace(/<sp>[^<]*<\/sp>/g, '').replace(/<[^>]+>/g, '');
  }
  /* Pièce du propre du Missel : paroles comparées au latin du Missel sans
     les signes « Ps. », ℣ et ℟ en tête de ligne ni les rubriques { } ; le
     livre note « ij. » après le premier Allelúia (redit), ne note pas
     l'Allelúia final de l'alléluia (reprise du premier, que le Missel
     écrit) et ajoute aux pièces l'Allelúia du temps pascal (« T. P. »),
     que le Missel donne à part ; à l'introït de la messe des défunts, sans
     Glória Patri, il note la reprise de l'antienne par son début (« Réquiem. »),
     que le Missel prescrit par une rubrique ; de même, une reprise que le
     Missel écrit en entier sur sa dernière ligne, redite d'un passage
     précédent (Quam olim de l'offertoire des défunts), est notée par son
     début. Graphies œ et æ tenues pour
     égales (pœnis, pænis ; proélio, prǽlio : accord de l'utilisateur, 23/12) */
  function latinDuPropre(la) {
    return la.replace(/\{[^}]*\}/g, ' ').replace(/(^|\n)\s*(Ps\.|℣\.|℟\.)\s*/g, '$1');
  }
  function lettresDuPropre(t) { return lettres(t).replace(/oe/g, 'ae'); }
  function memesParolesDuPropre(gabc, la, piece) {
    var s = lettresDuPropre(latinDuPropre(la));
    var p = lettresDuPropre(paroles(gabc));
    if (p === s) return true;
    if (piece === 'introit' && p.indexOf(s) === 0 && p.length > s.length && s.indexOf(p.slice(s.length)) === 0) return true;
    var lignes = latinDuPropre(la).trim().split('\n');
    if (lignes.length > 1) {
      var reprise = lettresDuPropre(lignes.pop()), avant = lettresDuPropre(lignes.join(' '));
      var reste = p.slice(avant.length);
      if (reprise && avant.indexOf(reprise) !== -1 && p.indexOf(avant) === 0 && reste && reprise.indexOf(reste) === 0) return true;
    }
    var c = lettresDuPropre(paroles(gabc.replace(/<i>\s*T\.\s*P\.\s*<\/i>[\s\S]*?\(::\)/g, ''))).replace(/^alleluiaii(?=[a-z])/, 'alleluiaalleluia');
    return c === s || (/alleluia$/.test(s) && c === s.replace(/alleluia$/, ''));
  }
  /* Part des lettres du texte du site retrouvées, dans l'ordre, dans le texte
     chanté (plus longue suite commune) : garde-fou des écarts accordés, une
     pièce d'un autre chant n'y passe pas */
  function partCommune(site, chante) {
    var ligne = new Array(chante.length + 1).fill(0);
    for (var i = 0; i < site.length; i++) {
      var diagonale = 0;
      for (var j = 0; j < chante.length; j++) {
        var haut = ligne[j + 1];
        ligne[j + 1] = site[i] === chante[j] ? diagonale + 1 : Math.max(haut, ligne[j]);
        diagonale = haut;
      }
    }
    return site.length ? ligne[chante.length] / site.length : 0;
  }
  function lettresSansAlleluia(t) { return lettresDuPropre(t).replace(/alleluia/g, ''); }
  /* Reprises notées « ij. » ou « iij. » à la fin d'une phrase (Kyrie du
     Kyriale) : la phrase, depuis la double barre précédente, est chantée deux
     ou trois fois ; le texte développé se compare à celui de la page, qui
     écrit chaque invocation */
  function developper(gabc) {
    return gabc.split('(::)').map(function (seg) {
      var m = seg.match(/<i>(i{1,2}j|i{2,3})\.<\/i>\s*$/);   // ij. (deux fois), iij. (trois fois)
      if (!m) return seg;
      var phrase = seg.slice(0, m.index);
      return new Array(m[1].length + 1).join(phrase + ' ');
    }).join('(::)');
  }
  /* Lignes chantées d'une série d'invocations (litanies) : chaque invocation
     suivie de son répons. Une ligne qui a le sien n'a que lui ; sinon, celui
     de la série ou l'un de ceux que d'autres lignes de la série écrivent
     (« oráte pro nobis » : la page ne l'écrit qu'à la première invocation
     au pluriel, une rubrique dit qu'on le répond à toutes). L'invocation
     seule est aussi permise : le livre (Liber Usualis) ne note le répons
     qu'à la première invocation d'un tableau, comme la page l'écrit */
  function lignesChantees(el) {
    var autres = [];
    el.lignes.forEach(function (l) { if (l[2] && autres.indexOf(l[2].la) === -1) autres.push(l[2].la); });
    return el.lignes.map(function (l) {
      var reps = l[2] ? [l[2].la] : (el.repons ? [el.repons.la] : ['']).concat(autres);
      return reps.map(function (r) { return lettres(l[0] + ' ' + r); }).concat(lettres(l[0]));
    });
  }
  /* Suite d'invocations chantée : numéros des lignes prises dans l'ordre
     (toutes, et à partir de la première, si entiere), ou null */
  function suiteDInvocations(chante, lignes, entiere) {
    var reste = chante, depuis = 0, prises = [];
    while (reste) {
      var trouve = -1, longueur = 0;
      for (var n = depuis; n < lignes.length && trouve < 0; n++) {
        lignes[n].forEach(function (c) { if (trouve < 0 && c && reste.indexOf(c) === 0) { trouve = n; longueur = c.length; } });
        if (entiere) break;
      }
      if (trouve < 0) return null;
      prises.push(trouve); reste = reste.slice(longueur); depuis = trouve + 1;
    }
    if (entiere && prises.length !== lignes.length) return null;
    return prises.length ? prises : null;
  }

  /* Points G de A_VERIFIER.md */
  var aVerifier = existe('A_VERIFIER.md') ? lire('A_VERIFIER.md') : '';
  var pointsG = {};
  aVerifier.replace(/\|\s*(G\d{2,})\s*\|/g, function (t, g) { pointsG[g] = true; return t; });

  /* ---------- 5. Notes et texte, comparés au fichier source ---------- */
  var dossierSources = 'sources/gregorien';
  var sourcesPresentes = existe(dossierSources);
  if (!sourcesPresentes && Object.keys(donneesParSection).some(function (s) { return donneesParSection[s].length; })) {
    avertir(dossierSources + '/ absent (dossier hors de git) : notes non comparées aux fichiers sources');
  }

  /* Découpe un GABC : en-tête, puis suite des groupes de notes « (…) » et des
     textes entre eux */
  function decouper(gabc) {
    var t = gabc.replace(/\r\n/g, '\n').replace(/^\uFEFF/, '').replace(/[ \t]+$/gm, '').replace(/\s+$/, '');
    var m = t.match(/^([\s\S]*?\n)?%%[ \t]*\n/);
    var entete = m ? (m[1] || '') : '';
    var corps = m ? t.slice(m[0].length) : t;
    var notes = [], textes = [];
    var reste = corps.replace(/\(([^)]*)\)/g, function (tout, n) { notes.push(n); return '\u0000'; });
    // Un blanc vaut un autre (les pièces sont remises bout à bout)
    textes = reste.split('\u0000').map(function (x) { return x.replace(/\s+/g, ' '); });
    return { entete: entete, notes: notes, textes: textes };
  }
  /* GABC entier d'une partition : en-tête, clé, puis les pièces à la suite */
  function gabcEntier(p) {
    return String(p.entete || '') + '\n%%\n(' + p.cle + ') ' +
      (p.omis ? p.omis + '\n' : '') +
      (Array.isArray(p.pieces) ? p.pieces : []).map(function (x) { return x && x.gabc || ''; }).join('\n');
  }
  /* En-tête comparé sans les lignes de commentaire GABC (« % » : adresse de
     GregoBase) ni les numéros de page du livre (« , p. 1857 », « , p. 69.1 ») : le site
     n'écrit ni adresse Internet ni citation de page (outils/verifier.js) */
  function enteteComparable(e) {
    return String(e).replace(/^%.*(\n|$)/gm, '').replace(/,\s*p\.\s*[\d\[\]]+[A-Z]?(?:\.\d+)?\*?/g, '')
      .replace(/^book:(.*)$/gm, function (t, livres) {
        // Livres postérieurs à 1962 retirés de la liste (le site n'en nomme aucun)
        return 'book: ' + livres.replace(/;\s*$/, '').split('&').map(function (b) { return b.trim(); })
          .filter(function (b) { var an = annee(b); return an && an <= 1962; }).join(' & ') + ';';
      }).replace(/\s+$/, '');
  }
  /* Livre postérieur à 1962 nommé dans l'en-tête d'une partition */
  function livreRecentDansEntete(e) {
    var m = String(e).match(/^book:(.*)$/m);
    return !!m && m[1].split('&').some(function (b) { var an = annee(b); return an && an > 1962; });
  }
  /* Seules harmonisations permises du texte : i pour j ; retrait d'un texte
     au-dessus de la portée écrit en anglais par le Liber Usualis
     (<alt>All kneel…</alt> du Te Deum : la rubrique du site le dit en français) ;
     retrait du code LaTeX <v>…</v>, consigne de mise en page de Gregorio sans
     texte du livre, qu'exsurge afficherait (« \kern 6mm » de l'Ite XII) ; retrait de
     la mention anglaise « at Mass only. » du Lauda Sion (une rubrique française
     la dit) ; « Repeat the Ant. » du Confírma hoc (la reprise est écrite en
     entier) */
  function harmoniser(s) { return s.replace(/j/g, 'i').replace(/J/g, 'I'); }
  function sansAltAnglais(s) { return s.replace(/<alt>[^<]*\b(?:the|while|is|are|all|here)\b[^<]*<\/alt>\s*|<alt>(?:Schola|Choir)\b[^<]*<\/alt>\s*/gi, '').replace(/^ +/, ' ').replace(/<v>[^<]*<\/v>/g, '').replace(/<i>at Mass only\.<\/i>/g, '').replace(/<i>Repeat the Ant\. *<\/i> */g, ''); }

  /* Renvoi à un refrain, sans note, à la fin d'une strophe ou d'un reproche du
     Vendredi saint (« (h+) * Dulce.() (Z-) », « (c+) Pópule meus.() », avec le
     guidon qui le précède) : le site écrit la reprise en entier */
  function sansRenvoiAuRefrain(s) {
    return s.replace(/\s*\([a-m]\+\)\s*(?:\* Dulce|Crux fidélis|Pópule meus)\.\(\)(?:\s*\(Z-?\))?/g, '');
  }

  function comparer(p, ou, fichier) {
    // Code LaTeX <v>…</v> ôté avant la découpe : il peut contenir une parenthèse
    // (« <v>(</v>Al(f)… » du Lauda Sion), qui fausserait les groupes de notes
    var src = decouper(sansRenvoiAuRefrain(lire(fichier).replace(/<v>[^<]*<\/v>/g, '')));
    var dat = decouper(gabcEntier(p));
    if (src.notes.length !== dat.notes.length) {
      erreur(ou + ' : ' + dat.notes.length + ' groupes de notes au lieu de ' + src.notes.length + ' dans ' + fichier);
      return;
    }
    for (var i = 0; i < src.notes.length; i++) {
      if (src.notes[i] !== dat.notes[i]) {
        erreur(ou + ' : notes différentes du fichier source au groupe ' + (i + 1) + ' (« ' + dat.notes[i] + ' » au lieu de « ' + src.notes[i] + ' »)');
        return;
      }
    }
    // Texte juste après la clé : « (c4)Ky » vaut « (c4) Ky »
    if (src.textes[1] !== undefined) { src.textes[1] = src.textes[1].replace(/^ /, ''); dat.textes[1] = dat.textes[1].replace(/^ /, ''); }
    for (var j = 0; j < src.textes.length; j++) {
      var ok = [src.textes[j], harmoniser(src.textes[j]), sansAltAnglais(src.textes[j]), harmoniser(sansAltAnglais(src.textes[j]))];
      if (ok.indexOf(dat.textes[j]) === -1) {
        erreur(ou + ' : texte chanté modifié au-delà de la graphie i/j (« ' + dat.textes[j].trim() + ' » au lieu de « ' + src.textes[j].trim() + ' »)');
        return;
      }
    }
    if (enteteComparable(dat.entete) !== enteteComparable(src.entete) && enteteComparable(dat.entete) !== enteteComparable(harmoniser(src.entete))) {
      erreur(ou + ' : en-tête GABC différent de celui du fichier source');
    }
  }

  function annee(livre) {
    var m = String(livre).match(/\b(1[5-9]\d\d|20\d\d)\b/g);
    return m ? Math.max.apply(null, m.map(Number)) : null;
  }

  Object.keys(donneesParSection).forEach(function (section) {
    var vues = {}, elementsVus = {};
    donneesParSection[section].forEach(function (p, i) {
      var ou = SECTIONS[section].fichier + ' [' + i + ']' + (p && p.ancre ? ' (' + p.ancre + ')' : '');
      bilan.partitions++;
      if (!p || typeof p !== 'object') { erreur(ou + ' : partition invalide'); return; }
      Object.keys(p).forEach(function (k) { if (CHAMPS_PARTITION.indexOf(k) === -1) erreur(ou + ' : champ inconnu « ' + k + ' »'); });
      if ('omis' in p && (typeof p.omis !== 'string' || !p.omis.trim() || !OMISSIONS_ACCORDEES[p.ancre])) erreur(ou + ' : omis (début du fichier source non affiché) seulement là où l’utilisateur l’a accordé (OMISSIONS_ACCORDEES)');
      ['ancre', 'titre', 'origine', 'entete', 'cle', 'pieces'].forEach(function (k) { if (!p[k]) erreur(ou + ' : champ « ' + k + ' » manquant'); });
      if (p.cle && !/^[cf]b?[1-4]$/.test(p.cle)) erreur(ou + ' : cle doit être une clé GABC (c3, f4…), sans parenthèses');
      if (p.entete && /%%/.test(p.entete)) erreur(ou + ' : entete s’arrête avant « %% »');
      if (p.entete && livreRecentDansEntete(p.entete) && !(p.origine && p.origine.type === 'document' && DOCUMENTS_ACCORDES[p.origine.document])) erreur(ou + ' : livre postérieur à 1962 dans l’en-tête (ligne book)');
      if ('hauteurDo' in p && NOMS_DO.indexOf(p.hauteurDo) === -1) erreur(ou + ' : hauteurDo doit être l’une de ces notes : ' + NOMS_DO.join(', '));
      if ('lecture' in p && LECTURES.indexOf(p.lecture) === -1) erreur(ou + ' : lecture ne peut valoir que « separee »');
      if (p.ancre) {
        var reglagesAudio = JSON.stringify([p.hauteurDo || '', p.lecture || '']);
        if (vues['audio:' + p.ancre] && vues['audio:' + p.ancre] !== reglagesAudio) erreur(ou + ' : hauteurDo et lecture doivent être les mêmes pour toutes les partitions de l’ancre ' + p.ancre);
        vues['audio:' + p.ancre] = reglagesAudio;
      }

      // Pièces : sur des éléments du texte, dans l'ordre, paroles identiques
      var elements = p.ancre ? elementsDe(section, p.ancre) : null;
      var reperes = p.ancre ? reperesDe(section, p.ancre) : {};
      if (p.pieces && !Array.isArray(p.pieces)) erreur(ou + ' : pieces doit être une liste');
      if (Array.isArray(p.pieces)) {
        if (!p.pieces.length) erreur(ou + ' : aucune pièce');
        if (p.ancre && !elements) erreur(ou + ' : pas de liste d’éléments sous cette ancre (pièces non placées)');
        var precedent = -1;
        // Écart accordé : au moins une pièce doit vraiment s'écarter du texte du site
        var ecartAccorde = !!(p.origine && ECARTS_ACCORDES[p.origine.fichier]), piecesIdentiques = 0, piecesComparees = 0;
        p.pieces.forEach(function (x, k) {
          var ouP = ou + ', pièce ' + (k + 1);
          if (!x || typeof x !== 'object') { erreur(ouP + ' : pièce invalide'); return; }
          Object.keys(x).forEach(function (c) { if (['element', 'gabc', 'modele'].indexOf(c) === -1) erreur(ouP + ' : champ inconnu « ' + c + ' »'); });
          if (x.modele !== undefined && x.modele !== true) erreur(ouP + ' : modele vaut true ou est absent');
          if (!x.gabc) erreur(ouP + ' : gabc manquant');
          if (x.gabc && /%%|\((?:[cf]b?[1-4])\)/.test(x.gabc)) erreur(ouP + ' : la pièce ne contient ni en-tête ni clé (champs entete et cle)');
          // Élément : son numéro, ou le repère d'un élément de variante
          // (« midi-noel-verset-avant »), placé après les éléments numérotés
          var repere = typeof x.element === 'string' ? reperes[x.element] : null;
          if (typeof x.element === 'string' && !repere) { erreur(ouP + ' : repère « ' + x.element + ' » inconnu (élément de variante, « <repas>-<repère> »)'); return; }
          if (!repere && (!Number.isInteger(x.element) || x.element < 0)) { erreur(ouP + ' : element doit être le numéro d’un élément (entier, à partir de 0) ou le repère d’un élément de variante'); return; }
          var rang = repere ? 1e6 + repere.rang : x.element;
          if (rang <= precedent) erreur(ouP + ' : éléments dans l’ordre du texte, chacun une seule fois');
          precedent = rang;
          if (!elements) return;
          var el = repere ? repere.el : elements[x.element];
          if (!el) { erreur(ouP + ' : élément ' + x.element + ' inexistant'); return; }
          var serie = el.type === 'invocations' && Array.isArray(el.lignes);
          if ((!el.la && !serie) || el.type === 'rubrique' || el.type === 'intertitre') { erreur(ouP + ' : l’élément ' + x.element + ' n’a pas de texte latin à chanter'); return; }
          if (x.modele && !serie) { erreur(ouP + ' : modele seulement sur une série d’invocations'); return; }
          // Un élément : une pièce entière, ou des pièces modèles (plusieurs fichiers), jamais les deux
          var dejaVu = elementsVus[p.ancre + '/' + x.element];
          if (dejaVu && (dejaVu.entiere || !x.modele)) erreur(ouP + ' : élément ' + x.element + ' déjà pris par une autre pièce');
          if (!dejaVu) dejaVu = elementsVus[p.ancre + '/' + x.element] = { entiere: false, lignes: {} };
          if (!x.modele) dejaVu.entiere = true;
          if (!x.gabc) return;
          var chante = lettres(paroles(x.gabc));
          if (serie) {
            var lignes = lignesChantees(el);
            var prises = suiteDInvocations(chante, lignes, !x.modele);
            if (!x.modele) {
              if (!prises) erreur(ouP + ' : texte chanté différent des invocations de l’élément ' + x.element + ' (pour une partie seulement : modele: true)');
              return;
            }
            // Modèle : quelques invocations de la série, dans l'ordre, chacune une fois
            if (!prises) { erreur(ouP + ' : texte chanté qui n’est pas une suite d’invocations de l’élément ' + x.element); return; }
            prises.forEach(function (n) {
              if (dejaVu.lignes[n]) erreur(ouP + ' : invocation ' + (n + 1) + ' de l’élément ' + x.element + ' déjà notée par une autre pièce');
              dejaVu.lignes[n] = true;
            });
            return;
          }
          if (el.type === 'renvoi') {
            var attendu = lettres(el.la), entier = lettres(latinDeLaPriere(el.cible));
            if (p.origine && ECARTS_ACCORDES[p.origine.fichier]) {
              // Renvoi dont le chant a un écart de mots accordé (« Leóne » pour « N. ») :
              // note obligatoire, et la prière appelée presque identique au chant
              if (!p.note) erreur(ouP + ' : écart de mots accordé : le dire dans note');
              piecesComparees++;
              if (chante === entier.slice(0, chante.length)) piecesIdentiques++;
              if (partCommune(entier.slice(0, chante.length), chante) < 0.85) erreur(ouP + ' : texte chanté trop différent de la prière appelée (' + el.cible + ')');
            } else if (chante.indexOf(attendu) !== 0) erreur(ouP + ' : le texte chanté ne commence pas par celui du renvoi (« ' + el.la + ' »)');
            else if (entier && chante.length > attendu.length && entier.indexOf(chante) !== 0 && chante !== entier) erreur(ouP + ' : texte chanté différent de la prière appelée (' + el.cible + ')');
          } else if (p.origine && ECARTS_ACCORDES[p.origine.fichier]) {
            // Écart de mots accordé : note obligatoire, et les deux textes presque identiques
            var identique = el.propre ? memesParolesDuPropre(x.gabc, el.la, el.propre) : chante === lettres(el.la);
            piecesComparees++;
            if (identique) piecesIdentiques++;
            if (!p.note) erreur(ouP + ' : écart de mots accordé : le dire dans note');
            if (partCommune(lettresSansAlleluia(latinDuPropre(el.la)), lettresSansAlleluia(paroles(x.gabc))) < 0.85) erreur(ouP + ' : texte chanté trop différent de celui du site (« ' + el.la.slice(0, 40) + '… »)');
          } else if (el.propre) {
            if (!memesParolesDuPropre(x.gabc, el.la, el.propre)) erreur(ouP + ' : texte chanté différent du latin de la pièce du propre (« ' + el.la.slice(0, 40) + '… »)');
          } else if (el.reprise) {
            // Reprise d'une antienne (Chants, reprise: true) : le livre n'en note que le début
            if (!chante || lettres(el.la).indexOf(chante) !== 0) erreur(ouP + ' : reprise : le texte chanté n’est pas le début du latin de l’élément ' + x.element);
          } else if (chante !== lettres(el.la) && lettres(paroles(developper(x.gabc))) !== lettres(el.la)) {
            erreur(ouP + ' : texte chanté différent du latin de l’élément ' + x.element + ' (« ' + el.la.slice(0, 40) + '… »)');
          }
        });
        if (ecartAccorde && piecesComparees && piecesIdentiques === piecesComparees) erreur(ou + ' : texte chanté identique à celui du site : écart accordé sans objet (ECARTS_ACCORDES)');
      }

      // Ancre : existante, unique, dans le périmètre
      if (p.ancre) {
        if (!/^[a-z0-9-]+$/.test(p.ancre)) erreur(ou + ' : ancre mal formée');
        if (!(ANCRES[section] || {})[p.ancre]) erreur(ou + ' : ancre inexistante dans ' + SECTIONS[section].page + ' (partition orpheline)');
        // Plusieurs partitions sous une ancre : une par fichier source, sur des éléments distincts
        if (vues[p.ancre] && vues[p.ancre].indexOf(p.origine && p.origine.fichier) !== -1) erreur(ou + ' : même fichier source deux fois sous cette ancre');
        (vues[p.ancre] = vues[p.ancre] || []).push(p.origine && p.origine.fichier);
        if (ORAISONS.test(p.ancre)) erreur(ou + ' : oraison chantée, hors du périmètre actuel');
        if (PREFACES.test(p.ancre) && !(p.origine && p.origine.type === 'photo')) erreur(ou + ' : une préface ne vient que d’une photo validée, jamais de GregoBase');
      }

      // Origine
      var o = p.origine;
      if (o) {
        var champs = CHAMPS_ORIGINE[o.type];
        if (!champs) erreur(ou + ' : origine.type vaut « gregobase », « photo », « document » ou « adaptation »');
        else {
          Object.keys(o).forEach(function (k) { if (champs.indexOf(k) === -1) erreur(ou + ' : champ d’origine inconnu « ' + k + ' »'); });
          champs.forEach(function (k) { if (!o[k]) erreur(ou + ' : origine.' + k + ' manquant'); });
          var an = annee(o.livre);
          var accorde = o.type === 'document' && DOCUMENTS_ACCORDES[o.document];
          var sansLivre = o.type === 'gregobase' && GREGOBASE_ACCORDES[o.numero];
          if (sansLivre && !/sans livre vérifié/.test(o.livre || '')) erreur(ou + ' : transcription accordée sans livre : origine.livre doit le dire (« sans livre vérifié »)');
          if (sansLivre && an) erreur(ou + ' : transcription accordée sans livre : origine.livre ne nomme pas d’année');
          if (sansLivre && !p.ref) erreur(ou + ' : transcription accordée sans livre : point « à vérifier » obligatoire (ref)');
          if (!an && !sansLivre) erreur(ou + ' : année du livre absente de origine.livre');
          else if (an > 1962 && !accorde) erreur(ou + ' : livre postérieur à 1962' + (o.type === 'document' ? ' (document non accordé par l’utilisateur : DOCUMENTS_ACCORDES)' : ''));
          if (LIVRES_REFUSES.test(o.livre || '')) erreur(ou + ' : livre postérieur à 1962 (« ' + o.livre + ' »)');
          if (o.type === 'gregobase') {
            if (!(Number.isInteger(o.numero) && o.numero > 0)) erreur(ou + ' : origine.numero doit être le numéro GregoBase (entier)');
            // Chant GregoBase en plusieurs éléments (versets du Roráte) : gregobase-<numéro>-<élément>.gabc
            if (o.fichier && o.fichier !== 'gregobase-' + o.numero + '.gabc' && !(o.fichier.indexOf('gregobase-' + o.numero + '-') === 0 && /-\d+\.gabc$/.test(o.fichier))) erreur(ou + ' : origine.fichier doit s’appeler « gregobase-' + o.numero + '.gabc » (ou « gregobase-' + o.numero + '-<élément>.gabc »)');
          }
          if (o.type === 'photo') {
            if (!/^\d{4}-\d{2}-\d{2}$/.test(o.validation || '')) erreur(ou + ' : origine.validation est la date de validation, AAAA-MM-JJ');
            (Array.isArray(o.photo) ? o.photo : [o.photo]).forEach(function (ph) {
              if (sourcesPresentes && ph && !existe(dossierSources + '/' + ph)) erreur(ou + ' : photo absente de ' + dossierSources + '/ (« ' + ph + ' »)');
            });
          }
          if (o.type === 'adaptation') {
            var permis = ADAPTATIONS_PERMISES[o.melodie];
            if (!permis) erreur(ou + ' : seule la mélodie des litanies des Saints s’adapte (origine.melodie : « lu1961-litanies-saints.gabc »)');
            else if (!permis.test(p.ancre)) erreur(ou + ' : une adaptation ne se fait que pour une litanie');
            if (!p.ref) erreur(ou + ' : une adaptation renvoie à son point G (ref)');
            if (sourcesPresentes && o.melodie && !existe(dossierSources + '/' + o.melodie)) erreur(ou + ' : mélodie adaptée absente de ' + dossierSources + '/ (« ' + o.melodie + ' »)');
          }
          if (o.type === 'document' || o.type === 'adaptation') {
            // Transcription présentée à l'utilisateur, pas encore validée : rien ne se publie
            if (o.validation === 'en attente') avertir(ou + ' : transcription en attente de validation par l’utilisateur ; ne pas publier (ni commit ni push)');
            else if (!/^\d{4}-\d{2}-\d{2}$/.test(o.validation || '')) erreur(ou + ' : origine.validation est la date de validation, AAAA-MM-JJ (ou « en attente »)');
            if (sourcesPresentes && o.document && !existe(dossierSources + '/' + o.document)) erreur(ou + ' : document absent de ' + dossierSources + '/ (« ' + o.document + ' »)');
          }
          if (o.fichier && sourcesPresentes) {
            var fichier = dossierSources + '/' + o.fichier;
            if (!existe(fichier)) erreur(ou + ' : fichier source absent (« ' + fichier + ' »)');
            else if (Array.isArray(p.pieces)) comparer(p, ou, fichier);
          }
        }
      }

      if (p.ref && !pointsG[p.ref]) erreur(ou + ' : point ' + p.ref + ' absent de A_VERIFIER.md');

      // Analyse par exsurge
      if (ex && Array.isArray(p.pieces) && p.cle) {
        p.pieces.forEach(function (x, k) {
          if (!x || !x.gabc) return;
          try {
            var ctxt = new ex.ChantContext();
            var m = ex.Gabc.createMappingsFromSource(ctxt, String(p.entete) + '\n%%\n(' + p.cle + ') ' + x.gabc);
            if (!m.length) erreur(ou + ', pièce ' + (k + 1) + ' : GABC vide pour exsurge');
          } catch (e) { erreur(ou + ', pièce ' + (k + 1) + ' : exsurge n’analyse pas le GABC (' + e.message + ')'); }
        });
      }
    });
  });

  return bilan;
};

/* Lancé seul */
if (require.main === module) {
  var nb = 0;
  var r = module.exports(function (m) { nb++; console.log('ERREUR : ' + m); }, function (m) { console.log('Avertissement : ' + m); });
  console.log('Grégorien : ' + r.partitions + ' partition(s), ' + r.pages + ' page(s) qui chargent exsurge.');
  console.log(nb ? nb + ' erreur(s).' : 'Aucune erreur.');
  process.exit(nb ? 1 : 0);
}
