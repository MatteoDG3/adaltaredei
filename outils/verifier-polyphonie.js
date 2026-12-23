/* =========================================================================
   verifier-polyphonie.js — Contrôles des partitions polyphoniques (abcjs)
   -------------------------------------------------------------------------
   Appelé par outils/verifier.js ; peut aussi se lancer seul :
       node outils/verifier-polyphonie.js
   Règles : .claude/rules/polyphonie.md.

   Contrôle :
     1. la bibliothèque js/abcjs/abcjs-basic-min.js : identique au fichier du
        paquet npm d'origine (empreinte SHA-256), licence et provenance à
        côté, aucun autre fichier dans js/abcjs/ ;
     2. le son d'abcjs n'est jamais appelé (exception de CLAUDE.md, § 4) :
        aucun fichier du site, hors la bibliothèque, ne nomme sa synthèse ni
        sa banque de sons (ABCJS.synth, CreateSynth, SynthController,
        soundFontUrl…) ;
     3. le lecteur js/lecteur-polyphonique.js offre l'interface commune :
        play, stop, isPlaying, setTransposition, getTransposition ;
     4. les données js/polyphonie/<section>.js : une variable
        POLYPHONIE_<SECTION> par fichier, connue de js/polyphonie.js ; chaque
        pièce : champs permis, id unique ; ABC : en-tête X:, T: (= titre),
        C: (= compositeur), M:, L:, Q: (tempo, « 1/4=80 »), K: ; %%score
        qui nomme toutes les voix s'il y en a plusieurs ; corps en blocs
        ouverts par « V:<id> », la première ligne de chaque voix avec
        name="…" s'il y a plusieurs voix ; ni voix en ligne ([V:…]), ni ligne hors d'un bloc ;
        paroles (w:) dans chaque voix ; analyse par abcjs, sous Node, sans
        avertissement, pour la pièce entière et pour chaque voix seule ;
     5. les pages : une page qui charge js/polyphonie.js charge, dans
        l'ordre, abcjs, des données, le lecteur et js/polyphonie.js, et la
        feuille css/polyphonie.css ; une page qui charge abcjs charge
        js/polyphonie.js ; chaque data-polyphonie écrit dans la page nomme
        une pièce de ses données.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');
var crypto = require('crypto');

/* Bibliothèque embarquée : paquet npm abcjs 6.7.3, fichier
   dist/abcjs-basic-min.js, non modifié (voir js/abcjs/PROVENANCE.txt) */
var ABCJS = 'js/abcjs/abcjs-basic-min.js';
var SHA256_ABCJS = '3fcddd048a86ee4c6c7bcaf8b07f959429022e6c3c10dabe8ea31e99087d2a7f';
var FICHIERS_ABCJS = ['js/abcjs/LICENSE', 'js/abcjs/PROVENANCE.txt'];
var LECTEUR = 'js/lecteur-polyphonique.js';
var MOTEUR = 'js/polyphonie.js';
var FEUILLE = 'css/polyphonie.css';
/* Son d'abcjs : jamais appelé par le site */
var SON_ABCJS = /ABCJS\s*\.\s*synth|CreateSynth|SynthController|SynthSequence|soundFontUrl|soundFont|renderMidi|playEvent|activeAudioContext|getMidiFile|midi-js-soundfonts/;
var METHODES = ['play', 'stop', 'isPlaying', 'setTransposition', 'getTransposition'];
var CHAMPS_PIECE = ['id', 'titre', 'compositeur', 'source', 'abc'];

module.exports = function (erreur, avertir) {
  var RACINE = path.join(__dirname, '..');
  function existe(rel) { return fs.existsSync(path.join(RACINE, rel)); }
  function lire(rel) { return fs.readFileSync(path.join(RACINE, rel), 'utf8').replace(/\r\n/g, '\n'); }
  var bilan = { pieces: 0, pages: 0 };

  /* ---- 1. Bibliothèque ---- */
  if (!existe(ABCJS)) { erreur(ABCJS + ' absent'); return bilan; }
  var empreinte = crypto.createHash('sha256').update(lire(ABCJS)).digest('hex');
  if (empreinte !== SHA256_ABCJS) {
    erreur(ABCJS + ' : empreinte différente de celle du paquet d’origine (le fichier ne se modifie jamais ; une nouvelle version se décide avec l’utilisateur)');
  }
  FICHIERS_ABCJS.forEach(function (f) { if (!existe(f)) erreur(f + ' absent (licence ou provenance de la bibliothèque)'); });
  if (existe('js/abcjs/PROVENANCE.txt') && lire('js/abcjs/PROVENANCE.txt').indexOf(SHA256_ABCJS) === -1) {
    erreur('js/abcjs/PROVENANCE.txt : empreinte SHA-256 du fichier absente');
  }
  var autres = fs.readdirSync(path.join(RACINE, 'js/abcjs')).filter(function (n) {
    return FICHIERS_ABCJS.concat(ABCJS).indexOf('js/abcjs/' + n) === -1;
  });
  if (autres.length) erreur('js/abcjs/ : fichier en trop (' + autres.join(', ') + ') : seul abcjs-basic-min.js est embarqué');

  /* abcjs sous Node, pour analyser les ABC (sans document : pas de dessin) */
  var A = null;
  try {
    var bac = { console: { log: function () {}, warn: function () {}, error: function () {} }, setTimeout: setTimeout, clearTimeout: clearTimeout };
    bac.window = bac; bac.self = bac;
    vm.createContext(bac);
    vm.runInContext(lire(ABCJS), bac, { filename: ABCJS });
    A = bac.ABCJS;
  } catch (e) { erreur(ABCJS + ' : ne se charge pas sous Node (' + e.message + ')'); }

  /* ---- 2. Son d'abcjs jamais appelé ; 3. interface du lecteur ---- */
  function fichiers(dossier, motif) {
    var liste = [];
    (function parcourir(d) {
      fs.readdirSync(path.join(RACINE, d)).forEach(function (n) {
        var rel = d + '/' + n;
        if (fs.statSync(path.join(RACINE, rel)).isDirectory()) parcourir(rel);
        else if (motif.test(n)) liste.push(rel);
      });
    })(dossier);
    return liste;
  }
  var pages = fs.readdirSync(RACINE).filter(function (n) { return /\.html$/.test(n); })
    .concat(fs.readdirSync(path.join(RACINE, 'maquettes')).filter(function (n) { return /\.html$/.test(n); }).map(function (n) { return 'maquettes/' + n; }));
  fichiers('js', /\.js$/).concat(pages).forEach(function (rel) {
    if (rel === ABCJS) return;
    if (SON_ABCJS.test(lire(rel).replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, ''))) {
      erreur(rel + ' : le son d’abcjs (synthèse ou banque de sons) ne s’appelle jamais ; le site synthétise le son (js/lecteur-polyphonique.js)');
    }
  });
  if (!existe(LECTEUR)) erreur(LECTEUR + ' absent');
  else {
    var lecteur = lire(LECTEUR);
    METHODES.forEach(function (m) {
      if (lecteur.indexOf('Lecteur.prototype.' + m + ' = function') === -1) erreur(LECTEUR + ' : méthode ' + m + ' absente (interface commune avec le lecteur grégorien)');
    });
  }
  if (!existe(MOTEUR)) { erreur(MOTEUR + ' absent'); return bilan; }
  var moteur = lire(MOTEUR);
  var connues = ((moteur.match(/var DONNEES = \[([^\]]*)\]/) || [])[1] || '').match(/POLYPHONIE_[A-Z_]+/g) || [];

  /* ---- 4. Données ---- */
  var pieces = {}, fichierDe = {};
  if (existe('js/polyphonie')) {
    fichiers('js/polyphonie', /\.js$/).forEach(function (rel) {
      var texte = lire(rel);
      var noms = texte.match(/^var (POLYPHONIE_[A-Z_]+) =/gm) || [];
      if (noms.length !== 1) { erreur(rel + ' : une variable « var POLYPHONIE_… = » par fichier'); return; }
      var nom = noms[0].slice(4, -2);
      if (connues.indexOf(nom) === -1) erreur(rel + ' : ' + nom + ' inconnue de ' + MOTEUR + ' (liste DONNEES)');
      var bac = {};
      try { vm.runInNewContext(texte + '\nthis.__d = ' + nom + ';', bac, { filename: rel }); }
      catch (e) { erreur(rel + ' : ne s’exécute pas (' + e.message + ')'); return; }
      if (!Array.isArray(bac.__d)) { erreur(rel + ' : ' + nom + ' doit être une liste de pièces'); return; }
      bac.__d.forEach(function (p, k) {
        var ou = rel + ', pièce ' + (k + 1) + (p && p.id ? ' (' + p.id + ')' : '');
        Object.keys(p).forEach(function (c) { if (CHAMPS_PIECE.indexOf(c) === -1) erreur(ou + ' : champ inconnu « ' + c + ' »'); });
        // compositeur : chaîne vide quand l'édition ne nomme personne (l'ABC n'a alors pas de ligne C:)
        CHAMPS_PIECE.forEach(function (c) { if (typeof p[c] !== 'string' || (c !== 'compositeur' && !p[c].trim())) erreur(ou + ' : champ « ' + c + ' » manquant' + (c === 'compositeur' ? '' : ' ou vide')); });
        if (typeof p.id !== 'string' || typeof p.abc !== 'string') return;
        if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(p.id)) erreur(ou + ' : id non valable (minuscules, chiffres, tirets)');
        if (pieces[p.id]) erreur(ou + ' : id déjà employé dans ' + fichierDe[p.id]);
        pieces[p.id] = p; fichierDe[p.id] = rel;
        bilan.pieces++;
        verifierAbc(p, ou);
      });
    });
  }

  function verifierAbc(p, ou) {
    var lignes = p.abc.split('\n');
    var k = lignes.findIndex(function (l) { return /^K:/.test(l); });
    if (k === -1) { erreur(ou + ' : ligne K: absente'); return; }
    var entete = lignes.slice(0, k + 1), corps = lignes.slice(k + 1);
    function champ(lettre) {
      var l = entete.filter(function (x) { return x.indexOf(lettre + ':') === 0; });
      return l.length === 1 ? l[0].slice(2).trim() : null;
    }
    if (entete[0] !== 'X:1') erreur(ou + ' : l’ABC commence par « X:1 »');
    ['T', 'C', 'M', 'L', 'Q'].forEach(function (c) {
      if (c === 'C' && !String(p.compositeur || '').trim()) {
        if (entete.some(function (x) { return x.indexOf('C:') === 0; })) erreur(ou + ' : ligne C: sans compositeur dans les données');
        return;
      }
      if (champ(c) === null) erreur(ou + ' : en-tête : une ligne ' + c + ': (et une seule)');
    });
    if (champ('T') !== null && champ('T') !== p.titre) erreur(ou + ' : T: différent du champ titre');
    if (champ('C') !== null && champ('C') !== p.compositeur) erreur(ou + ' : C: différent du champ compositeur');
    if (champ('Q') !== null && !/^(?:"[^"]*"\s*)?\d+\/\d+\s*=\s*\d+$/.test(champ('Q'))) erreur(ou + ' : Q: s’écrit « 1/4=80 » (unité et tempo)');
    if (entete.some(function (l) { return /^V:/.test(l); })) erreur(ou + ' : les lignes V: viennent après K:');
    if (/\[V:/.test(p.abc)) erreur(ou + ' : voix en ligne ([V:…]) : écrire chaque bloc sous une ligne « V:<id> »');
    // Champ seul sur sa ligne dans le corps (« M:2/4 ») : le site réunit les
    // mesures en lignes de partition et le collerait devant des notes, qu'abcjs
    // lirait alors comme un en-tête (23/12 : refrain de « Venez tous, accourez »
    // perdu) ; un changement s'écrit dans la mesure, « [M:2/4] »
    corps.forEach(function (l) {
      if (/^[A-Za-z]:/.test(l) && !/^[Vw]:/.test(l)) erreur(ou + ' : ligne « ' + l + ' » dans le corps : écrire le changement dans la mesure (« [' + l + '] »)');
    });
    if (corps.length && !/^V:/.test(corps[0])) erreur(ou + ' : le corps commence par une ligne « V:<id> »');
    var voix = [], paroles = {}, sansNom = [];
    var courante = null;
    corps.forEach(function (l) {
      var m = l.match(/^V:\s*(\S+)(.*)$/);
      if (m) {
        courante = m[1];
        if (voix.indexOf(courante) === -1) {
          voix.push(courante);
          if (!/\bname="[^"]+"/.test(m[2])) sansNom.push(courante);
        }
        return;
      }
      if (/^w:/.test(l) && courante) paroles[courante] = true;
      // voix que l’édition laisse sans paroles (bourdon, ison) : commentaire « % sans paroles » dans son bloc
      if (/^%\s*sans paroles/.test(l) && courante) paroles[courante] = true;
    });
    /* Le nom d'une voix sert au bouton qui la choisit : obligatoire s'il y a
       plusieurs voix ; une pièce à une voix n'en a pas besoin */
    if (voix.length > 1) sansNom.forEach(function (v) { erreur(ou + ' : voix ' + v + ' : sa première ligne V: porte name="…"'); });
    voix.forEach(function (v) { if (!paroles[v]) erreur(ou + ' : voix ' + v + ' sans paroles (lignes w:, ou « % sans paroles » si l’édition n’en donne pas)'); });
    if (voix.length > 1) {
      var score = entete.filter(function (l) { return /^%%score\b/.test(l); });
      if (score.length !== 1) erreur(ou + ' : plusieurs voix : une ligne %%score dans l’en-tête');
      else voix.forEach(function (v) {
        if (!new RegExp('[\\s\\[\\(\\{|]' + v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?=[\\s\\]\\)\\}|]|$)').test(score[0].slice(7))) erreur(ou + ' : %%score ne nomme pas la voix ' + v);
      });
    }
    if (!A) return;
    // Analyse de la pièce, puis de chaque voix seule (choix de la voix)
    [null].concat(voix.length > 1 ? voix : []).forEach(function (v) {
      var texte = seule(p.abc, v);
      try {
        var t = A.parseOnly(texte);
        var av = (t[0] && t[0].warnings) || [];
        if (!t[0] || !t[0].lines || !t[0].lines.length) erreur(ou + (v ? ', voix ' + v : '') + ' : abcjs ne trouve aucune note');
        av.forEach(function (w) { erreur(ou + (v ? ', voix ' + v : '') + ' : abcjs : ' + String(w).replace(/<[^>]+>/g, '')); });
      } catch (e) { erreur(ou + ' : abcjs n’analyse pas l’ABC (' + e.message + ')'); }
    });
  }

  /* Même découpe que js/polyphonie.js (abcAffiche) */
  function seule(abc, v) {
    var garder = true, corps = false;
    return abc.split('\n').filter(function (l) {
      if (/^[TC]:/.test(l)) return false;
      if (!v) return true;
      if (/^%%(score|staves)\b/.test(l)) return false;
      var m = l.match(/^V:\s*(\S+)/);
      if (m) { corps = true; garder = m[1] === v; return garder; }
      return !corps || garder;
    }).join('\n');
  }

  /* ---- 5. Pages ---- */
  pages.forEach(function (page) {
    var html = lire(page).replace(/<!--[\s\S]*?-->/g, '');
    var prefixe = page.indexOf('maquettes/') === 0 ? '../' : '';
    var scripts = [];
    html.replace(/<script src="([^"]+)"/g, function (t, s) { scripts.push(s.replace(prefixe, '')); return t; });
    var iAbc = scripts.indexOf(ABCJS), iMoteur = scripts.indexOf(MOTEUR), iLecteur = scripts.indexOf(LECTEUR);
    var donnees = scripts.filter(function (s) { return /^js\/polyphonie\//.test(s); });
    if (iAbc === -1 && iMoteur === -1 && iLecteur === -1 && !donnees.length) {
      if (/data-polyphonie=/.test(html)) erreur(page + ' : data-polyphonie sans ' + MOTEUR);
      return;
    }
    bilan.pages++;
    if (iAbc === -1 || iMoteur === -1 || iLecteur === -1 || !donnees.length) {
      erreur(page + ' : une page à partitions polyphoniques charge abcjs, des données js/polyphonie/, ' + LECTEUR + ' et ' + MOTEUR);
      return;
    }
    var iDonnees = scripts.indexOf(donnees[0]), iDerniere = scripts.indexOf(donnees[donnees.length - 1]);
    if (!(iAbc < iDonnees && iDerniere < iLecteur && iLecteur < iMoteur)) erreur(page + ' : ordre des scripts : abcjs, données, ' + LECTEUR + ', ' + MOTEUR);
    if (html.indexOf('href="' + prefixe + FEUILLE + '"') === -1) erreur(page + ' : feuille ' + FEUILLE + ' absente');
    var chargees = {};
    donnees.forEach(function (d) { Object.keys(pieces).forEach(function (id) { if (fichierDe[id] === d) chargees[id] = true; }); });
    html.replace(/data-polyphonie="([^"]*)"/g, function (t, id) {
      if (!chargees[id]) erreur(page + ' : data-polyphonie="' + id + '" : pièce absente des données chargées');
      return t;
    });
  });

  return bilan;
};

/* Lancé seul */
if (require.main === module) {
  var nb = 0;
  var r = module.exports(function (m) { nb++; console.log('ERREUR : ' + m); }, function (m) { console.log('Avertissement : ' + m); });
  console.log('Polyphonie : ' + r.pieces + ' pièce(s), ' + r.pages + ' page(s) qui chargent abcjs.');
  console.log(nb ? nb + ' erreur(s).' : 'Aucune erreur.');
  process.exit(nb ? 1 : 0);
}
