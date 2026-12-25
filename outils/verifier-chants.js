/* =========================================================================
   verifier-chants.js — Contrôles des Chants (js/chants/)
   -------------------------------------------------------------------------
   Appelé par outils/verifier.js ; peut aussi se lancer seul :
       node outils/verifier-chants.js

   Contrôle :
     1. les fichiers de js/chants/ : tous chargés par chants.html, après
        js/donnees-missel/ordinaire.js, et toutes les rubriques réunies dans
        CHANTS ;
     2. les ancres : valables et uniques dans toute la page ;
     3. l'accueil : un lien par rubrique, dans l'ordre ; chaque rubrique
        (#kyriale) liste ses chants dans l'ordre, et la phrase « Aucun chant
        pour le moment. » si elle est vide ; la recherche trouve un chant
        connu et dit qu'un mot absent ne trouve rien ; chaque chant a son
        bouton des favoris et les seuls choix d'affichage qui ont un sens
        (chant en latin : pas de français seul ; chant en français : pas de
        latin) ; chaque ancre
        de chant affiche ce chant seul (page construite par js/chants.js dans
        un document factice, l'ancre changée tour à tour) ;
     4. chaque chant : champs, titres ; éléments : champs, valeurs ; un texte
        repris du Missel nomme des éléments existants de l'Ordinaire, qui ont
        un latin ; un texte propre a son latin et son français, de même nombre
        de lignes ; liens internes existants (ancre de la page, page du site
        et ancre de l'Ordinaire du Missel) ;
     5. le texte des chants à plusieurs voix (js/chants/paroles.js) : un pour
        chacun, champs, latin et français de même nombre de lignes, aucun mot
        absent de la partition ;
     6. les points « à vérifier » : chaque élément a_verifier renvoie à un
        point G ouvert de A_VERIFIER.md.
   Règles : .claude/rules/chants.md.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');

var CHAMPS_RUBRIQUE = ['id', 'fr', 'description', 'chants'];
var CHAMPS_CHANT = ['id', 'groupe', 'la', 'fr', 'usage', 'elements'];
var CHAMPS_ELEMENT = {
  texte: ['type', 'missel', 'signe', 'la', 'fr', 'niveau', 'ref', 'note', 'gregorien', 'reprise'],
  rubrique: ['type', 'fr', 'niveau', 'ref', 'note', 'lien'],
  intertitre: ['type', 'fr', 'gregorien'],
  partition: ['type', 'piece'],
  paroles: ['type', 'la', 'fr', 'numero']
};
var NIVEAUX = ['rubrique', 'usage_courant', 'a_verifier'];
var SIGNES = ['versicule', 'repons'];
var CHAMPS_STROPHE = ['titre', 'numero', 'la', 'fr', 'couplet'];
/* Mots du texte écrits autrement que dans la partition (fautes de l'édition) */
var ECARTS_PAROLES = { 'la-marche-des-rois': ['etendards'] };
var PHRASE_VIDE = 'Aucun chant pour le moment.';

module.exports = function (erreur, avertir) {
  avertir = avertir || function () {};
  var RACINE = path.join(__dirname, '..');
  function existe(rel) { return fs.existsSync(path.join(RACINE, rel)); }
  function lire(rel) { return fs.readFileSync(path.join(RACINE, rel), 'utf8').replace(/\r\n/g, '\n'); }
  var bilan = { rubriques: 0, chants: 0, textes: 0 };
  if (!existe('chants.html')) { erreur('Chants : chants.html absent'); return bilan; }

  /* ---- 1. Chargement, comme dans la page ---- */
  var page = lire('chants.html');
  var scripts = [];
  page.replace(/<script src="(js\/[^"]+)"/g, function (t, s) { scripts.push(s); return t; });
  var donnees = scripts.filter(function (s) { return /^js\/chants\//.test(s); });
  fs.readdirSync(path.join(RACINE, 'js/chants')).forEach(function (f) {
    if (donnees.indexOf('js/chants/' + f) === -1) erreur('Chants : js/chants/' + f + ' n’est pas chargé par chants.html');
  });
  var iOrdinaire = scripts.indexOf('js/donnees-missel/ordinaire.js');
  if (iOrdinaire === -1 || iOrdinaire > scripts.indexOf(donnees[0])) erreur('Chants : js/donnees-missel/ordinaire.js doit être chargé avant js/chants/');
  if (donnees[donnees.length - 1] !== 'js/chants/chants.js') erreur('Chants : js/chants/chants.js doit être le dernier fichier de données');

  /* Document factice : assez pour que js/chants.js construise la page */
  var elements = {};
  function element(id) {
    if (!elements[id]) {
      var ecoute = {};
      elements[id] = {
        innerHTML: '', textContent: '', value: '', elements: [], classList: { toggle: function () {} },
        setAttribute: function () {}, getAttribute: function () { return null; },
        addEventListener: function (type, f) { (ecoute[type] = ecoute[type] || []).push(f); },
        declencher: function (type) { (ecoute[type] || []).forEach(function (f) { f({ target: {} }); }); },
        scrollIntoView: function () {}, focus: function () {}
      };
    }
    return elements[id];
  }
  var ecouteurs = {};
  var ctx = {
    document: {
      documentElement: { hasAttribute: function () { return false; } },
      body: element('body'),
      getElementById: function (id) { return id ? element(id) : null; }
    },
    window: {
      location: { hash: '' }, history: {}, scrollTo: function () {},
      addEventListener: function (type, f) { (ecouteurs[type] = ecouteurs[type] || []).push(f); },
      matchMedia: function () { return { matches: true }; }
    }
  };
  /* Cases « Affichage » du document factice, pour contrôler les choix
     proposés (Textes.proposerAffichages) */
  var cases = ['bilingue', 'la', 'fr', 'gregorien'].map(function (v) {
    var etiquette = { hidden: false };
    return { type: 'radio', value: v, checked: false, addEventListener: function () {}, closest: function () { return etiquette; } };
  });
  element('reglages').elements = cases;
  function casesProposees() {
    return cases.filter(function (c) { return !c.closest().hidden; }).map(function (c) { return c.value; }).join(' ');
  }
  vm.createContext(ctx);
  scripts.filter(function (s) { return /^js\/(chants|textes|favoris-recherche|donnees-missel\/ordinaire|polyphonie\/|gregorien\/)/.test(s); }).forEach(function (f) {
    try { vm.runInContext(lire(f), ctx, { filename: f }); }
    catch (e) { erreur('Chants : exécution de ' + f + ' : ' + e.message); }
  });
  var CHANTS = ctx.CHANTS;
  if (!Array.isArray(CHANTS)) { erreur('Chants : CHANTS doit être une liste'); return bilan; }
  Object.keys(ctx).forEach(function (nom) {
    if (/^CHANTS_/.test(nom) && CHANTS.indexOf(ctx[nom]) === -1) erreur('Chants : ' + nom + ' n’est pas dans CHANTS (js/chants/chants.js)');
  });

  /* Éléments de l'Ordinaire du Missel, et ancres de la page du Missel */
  var ordinaire = {}, ancresMissel = {};
  (ctx.MISSEL_ORDINAIRE || []).forEach(function (p) {
    ancresMissel[p.id] = true;
    p.elements.forEach(function (el) { if (el.id) ordinaire[el.id] = el; });
  });

  /* ---- 2. Ancres : celles de la page, des rubriques et des chants ---- */
  var ancres = {};
  function declarer(id, ou) {
    if (!/^[a-z][a-z0-9-]*$/.test(id || '')) erreur(ou + ' : ancre invalide « ' + id + ' »');
    if (ancres[id]) erreur(ou + ' : ancre en double « ' + id + ' » (' + ancres[id] + ')');
    ancres[id] = ou;
  }
  page.replace(/\sid="([^"]+)"/g, function (t, id) { declarer(id, 'chants.html'); return t; });
  // Identifiants posés par js/chants.js (titre d'une rubrique, des favoris)
  declarer('titre-rubrique', 'js/chants.js');
  declarer('titre-favoris', 'js/chants.js');
  CHANTS.forEach(function (r) {
    declarer(r.id, 'Chants, rubrique ' + r.id);
    (r.chants || []).forEach(function (c) {
      declarer(c.id, 'Chants, ' + c.id);
      declarer('titre-' + c.id, 'titre de ' + c.id);
      declarer('lien-' + c.id, 'lien du sommaire vers ' + c.id);
    });
  });

  /* ---- 3. Sommaire et vues ---- */
  function releve(html, motif) {
    var liste = [];
    html.replace(motif, function (t, id) { liste.push(id); return t; });
    return liste.join(' ');
  }
  function allerA(ancre) {
    ctx.window.location.hash = ancre;
    (ecouteurs.hashchange || []).forEach(function (f) { f(); });
  }
  // Accueil : les rubriques, dans l'ordre ; une rubrique vide le dit
  var sommaire = element('sommaire').innerHTML;
  if (releve(sommaire, /<a [^>]*href="#([^"]+)"/g) !== CHANTS.map(function (r) { return r.id; }).join(' ')) erreur('Chants : l’accueil doit lier les rubriques, dans l’ordre');
  var vides = CHANTS.filter(function (r) { return !(r.chants || []).length; }).length;
  if ((sommaire.split(PHRASE_VIDE).length - 1) !== vides) erreur('Chants : chaque rubrique vide doit dire « ' + PHRASE_VIDE + ' » sur l’accueil');
  if (!element('vue-chant').hidden || element('vue-sommaire').hidden) erreur('Chants : sans ancre, la page doit afficher l’accueil');
  // Chaque rubrique (chants.html#kyriale) : lien vers l'accueil, puis ses chants
  CHANTS.forEach(function (r) {
    allerA('#' + r.id);
    var html = element('sommaire').innerHTML;
    var liens = ['sommaire'].concat((r.chants || []).map(function (c) { return c.id; })).join(' ');
    if (releve(html, /<a [^>]*href="#([^"]+)"/g) !== liens) erreur('Chants : la rubrique #' + r.id + ' ne liste pas ses chants');
    if (!(r.chants || []).length && html.indexOf(PHRASE_VIDE) === -1) erreur('Chants : la rubrique vide #' + r.id + ' doit dire « ' + PHRASE_VIDE + ' »');
  });
  allerA('');
  // Recherche : sans accents ; un chant connu est trouvé, un mot absent ne trouve rien
  var exemple = CHANTS.reduce(function (a, r) { return a || (r.chants || [])[0]; }, null);
  if (exemple) {
    var motCherche = (exemple.la || exemple.fr).toUpperCase();
    element('recherche').value = motCherche;
    element('recherche').declencher('input');
    if (element('resultats').hidden || element('resultats').innerHTML.indexOf('href="#' + exemple.id + '"') === -1) erreur('Chants : la recherche « ' + motCherche + ' » ne trouve pas ' + exemple.id);
    element('recherche').value = 'qqqzzz';
    element('recherche').declencher('input');
    if (element('etat-recherche').textContent.indexOf('Aucun chant') !== 0) erreur('Chants : une recherche sans résultat doit le dire');
    element('recherche').value = '';
    element('recherche').declencher('input');
    if (!element('resultats').hidden || element('sommaire').hidden) erreur('Chants : recherche vide : le sommaire doit revenir');
  }
  CHANTS.forEach(function (r) {
    (r.chants || []).forEach(function (c) {
      allerA('#' + c.id);
      var html = element('contenu-chants').innerHTML;
      var choix = casesProposees().split(' ');
      if (choix.indexOf('gregorien') === -1) erreur('Chants : ' + c.id + ' : aucune partition');
      if (c.la ? choix.indexOf('bilingue') === -1 || choix.indexOf('fr') !== -1 : choix.join(' ') !== 'fr gregorien') {
        erreur('Chants : ' + c.id + ' : choix d’affichage proposés : ' + choix.join(', '));
      }
      if (html.indexOf('data-favori="' + c.id + '"') === -1) erreur('Chants : ' + c.id + ' : bouton des favoris absent');
      // Liens « Écouter » : un par plateforme, dans un nouvel onglet, sans provenance
      var ecoute = (html.match(/<p class="ecoute-chant">[\s\S]*?<\/p>/) || [''])[0];
      var nbLiens = (ecoute.match(/<a href="https:\/\/[^"]+" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"/g) || []).length;
      if (nbLiens !== ((ctx.ECOUTE_CHANTS || {}).PLATEFORMES || []).length || !nbLiens) erreur('Chants : ' + c.id + ' : liens « Écouter » absents ou incomplets');
      // Chaque intertitre ouvre une partie repliable, ouverte au départ
      var nbIntertitres = c.elements.filter(function (e) { return e.type === 'intertitre'; }).length;
      // Kyriale et Chants grégoriens : une ligne « Écouter » par pièce (intertitre), quatre liens chacune
      var pieces = html.match(/<p class="ecoute-chant ecoute-piece"[^>]*>[\s\S]*?<\/p>/g) || [];
      var attendues = r.id === 'kyriale' || r.id === 'chants-gregoriens' ? nbIntertitres : 0;
      if (pieces.length !== attendues) erreur('Chants : ' + c.id + ' : ' + pieces.length + ' ligne(s) « Écouter » de pièce, ' + attendues + ' attendue(s)');
      pieces.forEach(function (p) {
        if ((p.match(/<a href="https:\/\/[^"]+" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"/g) || []).length !== ((ctx.ECOUTE_CHANTS || {}).PLATEFORMES || []).length) {
          erreur('Chants : ' + c.id + ' : ligne « Écouter » d’une pièce incomplète');
        }
      });
      if ((html.match(/<details class="partie-texte[^"]*" open/g) || []).length !== nbIntertitres) erreur('Chants : ' + c.id + ' : une partie repliable par intertitre');
      if (releve(html, /<article class="partie-missel chant" data-chant="([^"]+)"/g) !== c.id || element('vue-chant').hidden) {
        erreur('Chants : l’ancre #' + c.id + ' n’affiche pas ce chant seul');
      }
      var numeros = releve(html, /data-element="(\d+)"/g);
      if (numeros !== c.elements.map(function (e, i) { return i; }).join(' ')) erreur('Chants : ' + c.id + ' : éléments non numérotés dans l’ordre (data-element)');
    });
  });

  /* ---- 5. Texte des chants à plusieurs voix ---- */
  function lettres(s) {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
      .replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/j/g, 'i').replace(/[^a-z\s]/g, '');
  }
  var abcDe = {}, paroles = ctx.PAROLES_CHANTS || {}, attendues = {};
  (ctx.POLYPHONIE_CHANTS || []).forEach(function (p) { abcDe[p.id] = p.abc; });
  CHANTS.forEach(function (r) {
    (r.chants || []).forEach(function (c) {
      var partitions = c.elements.filter(function (el) { return el.type === 'partition'; });
      if (!partitions.length) return;
      attendues[c.id] = true;
      var ou = 'js/chants/paroles.js, ' + c.id;
      if (!Array.isArray(paroles[c.id]) || !paroles[c.id].length) { erreur(ou + ' : texte absent (chant à plusieurs voix)'); return; }
      var couplets = c.elements.filter(function (el) { return el.type === 'paroles'; });
      /* Lettres des paroles de la partition, chaque couplet (n-ième ligne w:
         sous les notes) d'un seul tenant */
      var lignesW = {};
      partitions.forEach(function (el) {
        var voix = '', n = 0;
        (abcDe[el.piece] || '').split('\n').forEach(function (l) {
          var m = l.match(/^V:\s*(\S+)/);
          if (m) { voix = m[1]; return; }
          if (!/^w:/.test(l)) { n = 0; return; }
          n++;
          var cle = el.piece + voix + n;
          lignesW[cle] = (lignesW[cle] || '') + l.slice(2);
        });
      });
      var chantees = Object.keys(lignesW).map(function (k) { return lignesW[k]; })
        .concat(couplets.map(function (el) { return el.la || el.fr; }))
        .map(function (s) { return lettres(s).replace(/\s+/g, ''); }).join('|');
      paroles[c.id].forEach(function (s, i) {
        var os = ou + ', strophe ' + i;
        champs(s, CHAMPS_STROPHE, os);
        if (s.couplet) {
          if (s.fr || s.la) erreur(os + ' : couplet ou texte, l’un des deux');
          if (!couplets.some(function (el) { return el.numero === s.couplet && el.fr; })) erreur(os + ' : couplet ' + s.couplet + ' absent de js/chants/autres.js');
          return;
        }
        if (!s.fr) { erreur(os + ' : français vide'); return; }
        if (s.la && !c.la) erreur(os + ' : latin dans un chant en français');
        if (s.la && lignes(s.la) !== lignes(s.fr)) erreur(os + ' : latin et français de nombres de lignes différents');
        lettres((s.la || s.fr).replace(/\((bis|ter)\)/g, '').replace(/[’'-]/g, ' ')).split(/\s+/).forEach(function (mot) {
          if (mot && chantees.indexOf(mot) === -1 && (ECARTS_PAROLES[c.id] || []).indexOf(mot) === -1) erreur(os + ' : « ' + mot + ' » absent de la partition');
        });
      });
    });
  });
  Object.keys(paroles).forEach(function (id) { if (!attendues[id]) erreur('js/chants/paroles.js : « ' + id + ' » n’est pas un chant à plusieurs voix'); });

  /* ---- 6. Points G ouverts ---- */
  var ouverts = {};
  (lire('A_VERIFIER.md').split(/^## Points résolus/m)[0].match(/^\| (G\d{2}) \|/gm) || []).forEach(function (s) {
    ouverts[s.replace(/[|\s]/g, '')] = true;
  });

  function champs(objet, permis, ou) {
    Object.keys(objet).forEach(function (k) { if (permis.indexOf(k) === -1) erreur(ou + ' : champ inconnu « ' + k + ' »'); });
  }
  function lignes(s) { return String(s).split('\n').length; }

  /* Lien d'une rubrique : ancre de la page, ou page du site (et ancre de
     l'Ordinaire pour missel.html) */
  function controlerLien(lien, ou) {
    if (!lien || typeof lien.href !== 'string' || !lien.texte) { erreur(ou + ' : lien { href, texte } incomplet'); return; }
    var m = lien.href.match(/^([a-z-]+\.html)?(?:#([a-z0-9-]+))?$/);
    if (!m || (!m[1] && !m[2])) { erreur(ou + ' : lien mal formé « ' + lien.href + ' »'); return; }
    if (m[1] && !existe(m[1])) erreur(ou + ' : page inexistante « ' + m[1] + ' »');
    if (!m[1] && m[2] && !ancres[m[2]]) erreur(ou + ' : ancre inexistante « #' + m[2] + ' »');
    if (m[1] === 'missel.html' && m[2] && !ancresMissel[m[2]]) erreur(ou + ' : ancre inexistante dans l’Ordinaire du Missel « #' + m[2] + ' »');
  }

  /* ---- 4. Rubriques, chants, éléments ---- */
  /* Pièces à plusieurs voix, que nomment les éléments « partition » */
  var pieces = {};
  (ctx.POLYPHONIE_CHANTS || []).forEach(function (p) { pieces[p.id] = p; });
  CHANTS.forEach(function (r) {
    var or = 'Chants, rubrique ' + r.id;
    bilan.rubriques++;
    champs(r, CHAMPS_RUBRIQUE, or);
    if (!r.fr) erreur(or + ' : titre manquant');
    if (!Array.isArray(r.chants)) { erreur(or + ' : chants doit être une liste'); return; }
    r.chants.forEach(function (c) {
      var oc = 'Chants, ' + c.id;
      bilan.chants++;
      champs(c, CHAMPS_CHANT, oc);
      if (!c.fr) erreur(oc + ' : titre français manquant');
      if ('la' in c && !c.la) erreur(oc + ' : titre latin vide (un chant en français n’a pas de champ la)');
      if (!Array.isArray(c.elements) || !c.elements.length) { erreur(oc + ' : aucun élément'); return; }
      c.elements.forEach(function (el, i) {
        var oe = oc + ', élément ' + i;
        var permis = CHAMPS_ELEMENT[el.type];
        if (!permis) { erreur(oe + ' : type inconnu « ' + el.type + ' »'); return; }
        champs(el, permis, oe);
        if (el.niveau && NIVEAUX.indexOf(el.niveau) === -1) erreur(oe + ' : niveau inconnu « ' + el.niveau + ' »');
        if (el.niveau === 'a_verifier' && !ouverts[el.ref]) erreur(oe + ' : ref doit nommer un point G ouvert de A_VERIFIER.md');
        if (el.ref && el.niveau !== 'a_verifier') erreur(oe + ' : ref seulement avec le niveau a_verifier');
        if (el.type === 'rubrique') {
          if (!el.fr) erreur(oe + ' : rubrique sans texte');
          if (!el.niveau) erreur(oe + ' : niveau manquant');
          if (el.lien) controlerLien(el.lien, oe);
        }
        if (el.type === 'intertitre' && !el.fr) erreur(oe + ' : intertitre sans texte');
        if (el.type === 'partition' && !pieces[el.piece]) erreur(oe + ' : pièce « ' + el.piece + ' » absente de js/polyphonie/chants.js');
        if (el.type === 'paroles') {
          if (!el.la === !el.fr) erreur(oe + ' : paroles : la ou fr, l’un des deux');
          if ('numero' in el && !(el.numero > 0 && el.numero % 1 === 0)) erreur(oe + ' : numero : nombre entier positif');
          if (/\betc\b|…|\.\.\./i.test(el.la || el.fr || '')) erreur(oe + ' : texte abrégé');
        }
        if ('reprise' in el && el.reprise !== true) erreur(oe + ' : reprise vaut true (reprise d’une antienne, dont le livre ne note que le début)');
        if ('gregorien' in el && el.gregorien !== true) erreur(oe + ' : gregorien vaut true (élément affiché seulement en grégorien)');
        if (el.type !== 'texte') return;
        bilan.textes++;
        if (el.missel !== undefined) {
          if (!Array.isArray(el.missel) || !el.missel.length) { erreur(oe + ' : missel doit être une liste d’éléments de l’Ordinaire'); return; }
          el.missel.forEach(function (id) {
            if (!ordinaire[id]) erreur(oe + ' : élément « ' + id + ' » absent de l’Ordinaire du Missel');
            else if (!ordinaire[id].la || !ordinaire[id].fr) erreur(oe + ' : l’élément « ' + id + ' » du Missel n’a pas de texte');
          });
        }
        if (!el.la || !el.fr) { erreur(oe + ' : latin ou français vide'); return; }
        if (lignes(el.la) !== lignes(el.fr)) erreur(oe + ' : latin et français de nombres de lignes différents');
        if (el.signe && SIGNES.indexOf(el.signe) === -1) erreur(oe + ' : signe inconnu « ' + el.signe + ' »');
        if (/\betc\b|…|\.\.\./i.test(el.la + ' ' + el.fr)) erreur(oe + ' : texte abrégé');
      });
    });
  });

  /* ---- Liens « Écouter » (js/chants/ecoute.js) ---- */
  (function () {
    var E = ctx.ECOUTE_CHANTS;
    if (!E) { erreur('Chants : ECOUTE_CHANTS absent (js/chants/ecoute.js)'); return; }
    /* Forme permise d'un enregistrement choisi, par plateforme */
    var FORMES = {
      'youtube': /^https:\/\/(www\.youtube\.com\/(watch\?v=[\w-]{11}|playlist\?list=[\w-]+)|youtu\.be\/[\w-]{11})$/,
      'spotify': /^https:\/\/open\.spotify\.com\/(track|album|playlist)\/[A-Za-z0-9]{22}$/,
      'deezer': /^https:\/\/www\.deezer\.com\/([a-z]{2}\/)?(track|album|playlist)\/\d+$/,
      'apple-music': /^https:\/\/music\.apple\.com\/[a-z]{2}\/(album|song|playlist)\/[\w%.-]+\/(pl\.)?[\w.-]+(\?i=\d+)?$/
    };
    var ids = (E.PLATEFORMES || []).map(function (p) { return p.id; });
    if (ids.join(' ') !== Object.keys(FORMES).join(' ')) erreur('Chants : plateformes d’écoute attendues : ' + Object.keys(FORMES).join(', '));
    (E.PLATEFORMES || []).forEach(function (p) {
      if (!/^https:\/\/[^\s?#]+\/(search\/|results\?search_query=|search\?term=)$/.test(p.recherche || '')) erreur('Chants : adresse de recherche invalide pour ' + p.id);
    });
    var tous = {};
    CHANTS.forEach(function (r) { (r.chants || []).forEach(function (c) { tous[c.id] = r.id; }); });
    Object.keys(E.COMPLEMENTS || {}).forEach(function (id) {
      if (!tous[id]) erreur('Chants : complément de recherche pour un chant inconnu « ' + id + ' »');
    });
    Object.keys(E.PRECIS || {}).forEach(function (id) {
      if (!tous[id]) { erreur('Chants : enregistrement choisi pour un chant inconnu « ' + id + ' »'); return; }
      Object.keys(E.PRECIS[id]).forEach(function (pl) {
        if (!FORMES[pl]) erreur('Chants : ' + id + ' : plateforme inconnue « ' + pl + ' »');
        else if (!FORMES[pl].test(E.PRECIS[id][pl])) erreur('Chants : ' + id + ' : adresse ' + pl + ' de forme inattendue « ' + E.PRECIS[id][pl] + ' »');
      });
    });
    /* Pièces : « <id>#<intertitre> » d'un chant du Kyriale ou des Chants grégoriens */
    var intertitres = {};
    CHANTS.forEach(function (r) {
      if (r.id !== 'kyriale' && r.id !== 'chants-gregoriens') return;
      (r.chants || []).forEach(function (c) {
        c.elements.forEach(function (e) { if (e.type === 'intertitre') intertitres[c.id + '#' + e.fr] = true; });
      });
    });
    Object.keys(E.PIECES || {}).forEach(function (cle) {
      if (!intertitres[cle]) { erreur('Chants : enregistrement choisi pour une pièce inconnue « ' + cle + ' »'); return; }
      Object.keys(E.PIECES[cle]).forEach(function (pl) {
        if (!FORMES[pl]) erreur('Chants : ' + cle + ' : plateforme inconnue « ' + pl + ' »');
        else if (!FORMES[pl].test(E.PIECES[cle][pl])) erreur('Chants : ' + cle + ' : adresse ' + pl + ' de forme inattendue « ' + E.PIECES[cle][pl] + ' »');
      });
    });
    Object.keys(tous).forEach(function (id) {
      var q = E.requete({ id: id, la: null, fr: 'x' }, tous[id]);
      if (!q) erreur('Chants : ' + id + ' : requête d’écoute vide');
    });
  })();

  return bilan;
};

/* Lancé seul */
if (require.main === module) {
  var nb = 0;
  var r = module.exports(function (m) { nb++; console.log('ERREUR : ' + m); }, function (m) { console.log('Avertissement : ' + m); });
  console.log('Chants : ' + r.rubriques + ' rubriques, ' + r.chants + ' chants, ' + r.textes + ' textes.');
  console.log(nb ? nb + ' erreur(s).' : 'Aucune erreur.');
  process.exit(nb ? 1 : 0);
}
