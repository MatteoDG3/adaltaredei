/* =========================================================================
   collationner-missel.js — Compare le Missel au fichier source
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :   node outils/collationner-missel.js

   1. Lit le fichier source (sources/ordinaire-messe-source.txt, non publié)
      et lui applique les corrections typographiques du tableau de
      SOURCES-MISSEL.md (partie 4), ligne par ligne.
   2. Pour chaque élément dont origine_texte vaut « source », cherche son
      latin dans le texte corrigé. S'il n'y est pas, il liste les mots qui
      diffèrent de la ligne la plus proche : ce sont des écarts à expliquer
      (point M, ou erreur de saisie).
   3. Signale les corrections du tableau qui ne trouvent pas leur mot.
   4. Liste les lignes latines de la source qui ne sont encore reprises
      par aucun élément (parties des phases à venir, ou oubli).
   5. Français : un élément « source » non révisé (sans revise: true) doit
      reprendre la traduction de la source telle quelle (seules différences
      admises : apostrophe typographique, signes ℣ ℟, espaces). Pour chaque
      révision du tableau (partie 9), le texte « avant » doit se trouver dans
      la source et le texte « après » dans l'élément.
   6. Le propre : voir collationnerPropre(), en fin de fichier.
   Sans fichier source (dépôt public), il le dit et s'arrête sans erreur.
   Il termine avec le code 1 s'il trouve au moins un écart.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');

var RACINE = path.join(__dirname, '..');
var SOURCE = 'sources/ordinaire-messe-source.txt';
function lire(rel) { return fs.readFileSync(path.join(RACINE, rel), 'utf8').replace(/\r\n/g, '\n'); }

if (!fs.existsSync(path.join(RACINE, SOURCE))) {
  console.log('Fichier source absent (' + SOURCE + ') : il n’est pas publié avec le site. Collationnement de l’Ordinaire impossible ici.');
  process.exit(collationnerPropre() ? 1 : 0);
}

/* ---- Données ---- */
var ctx = {};
vm.createContext(ctx);
vm.runInContext(lire('js/donnees-missel/ordinaire.js'), ctx, { filename: 'ordinaire.js' });
vm.runInContext(lire('js/donnees-missel/prefaces.js'), ctx, { filename: 'prefaces.js' });
var PARTIES = ctx.MISSEL_ORDINAIRE;
/* Les préfaces « source » sont comparées comme des éléments */
PARTIES = PARTIES.concat([{ id: 'prefaces', elements: (ctx.MISSEL_PREFACES || []).map(function (p) {
  return { id: 'preface-' + p.id, origine_texte: p.origine_texte, la: p.texte_la, fr: p.texte_fr, revise: p.revise };
}) }]);

/* ---- 1. Source corrigée ---- */
var lignes = lire(SOURCE).split('\n');
var tableau = (lire('SOURCES-MISSEL.md').split(/^## 4\./m)[1] || '').split(/^## /m)[0];
var nbCorrections = 0, problemes = [];
tableau.replace(/^\| (L\d+) \| ([\d, ]+) \| ([^|]+?) \| ([^|]+?) \| [^|]+ \|$/gm, function (t, num, numeros, avant, apres) {
  nbCorrections++;
  numeros.split(',').forEach(function (n) {
    var i = parseInt(n, 10) - 1;
    /* Le mot entier seulement (pas une partie d'un mot plus long) */
    var motif = new RegExp('(^|[^\\p{L}])' + avant.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![\\p{L}])', 'gu');
    var avantCorrection = lignes[i];
    lignes[i] = (lignes[i] || '').replace(motif, function (tout, debut) { return debut + apres; });
    if (lignes[i] === avantCorrection) problemes.push(num + ' : « ' + avant + ' » introuvable ligne ' + (i + 1));
  });
  return t;
});

/* Normalisation : signes ℣ ℟ en tête de ligne retirés, espaces réduits */
function normaliser(s) {
  return s.replace(/(^|\n)\s*[℣℟]\.\s*/g, '$1').replace(/\s+/g, ' ').trim();
}
var texteCorrige = normaliser(lignes.join('\n'));

/* ---- 2. Éléments « source » ---- */
var compares = 0, ecarts = [], repris = [];
function mots(s) { return s.toLowerCase().match(/[\p{L}+]+/gu) || []; }

PARTIES.forEach(function (partie) {
  partie.elements.forEach(function (el) {
    if (el.origine_texte !== 'source' || !el.la) return;
    compares++;
    var la = normaliser(el.la);
    if (texteCorrige.indexOf(la) !== -1) { repris.push(la); return; }
    /* Ligne la plus proche : celle qui partage le plus de mots */
    var motsEl = mots(la), meilleure = -1, score = -1;
    lignes.forEach(function (l, i) {
      var m = mots(l), commun = motsEl.filter(function (x) { return m.indexOf(x) !== -1; }).length;
      if (commun > score) { score = commun; meilleure = i; }
    });
    var motsSource = mots(lignes[meilleure] || '');
    var absentsSource = motsEl.filter(function (x) { return motsSource.indexOf(x) === -1; });
    var absentsElement = motsSource.filter(function (x) { return motsEl.indexOf(x) === -1; });
    ecarts.push(partie.id + ' / ' + el.id + ' (ligne ' + (meilleure + 1) + ') : ' +
      (absentsSource.length ? 'mots absents de la source : ' + absentsSource.join(', ') : 'mêmes mots, ponctuation ou ordre différents') +
      (absentsElement.length && absentsElement.length < 12 ? ' ; mots de la source non repris : ' + absentsElement.join(', ') : ''));
  });
});

/* ---- 4. Lignes latines non reprises ----
   Un bloc (lignes entre deux lignes vides) est latin s'il contient plus de
   mots latins usuels que de mots français usuels. */
var LATIN = /\b(et|Deus|Dómin\w*|Dómine|tuam?|tuo|noster|nostrum|in|ad|cum|ómnia|Amen|Deo|eléison|Orémus|quæ|enim|Dei|tibi|pro|per|qui|mea|meum|culpa|Sancti)\b/g;
var FRANCAIS = /\b(le|les|des|du|vous|nous|votre|vos|que|est|une|un|Seigneur|soit|ayez|Prions|mon|par|avec|dans|Ainsi|CECI|il|de|la)\b/g;
var nonRepris = [];
var bloc = [];
function examinerBloc() {
  var texte = bloc.map(function (b) { return b.texte; }).join(' ');
  var nl = (texte.match(LATIN) || []).length, nf = (texte.match(FRANCAIS) || []).length;
  if (nl > nf) {
    bloc.forEach(function (b) {
      var t = normaliser(b.texte);
      if (!t || /^[^a-zà-ÿæœ]+$/.test(t)) return;   // titre en capitales
      if ((t.match(FRANCAIS) || []).length > (t.match(LATIN) || []).length) return;   // ligne française (intertitre)
      /* Une ligne peut porter un ℟ en son milieu (« Sanctus. ℟. Amen. ») :
         chaque morceau doit être repris */
      var morceaux = t.split(/\s*[℣℟]\.\s*/).filter(function (m) { return m; });
      var couverte = morceaux.every(function (m) {
        return repris.some(function (r) { return r.indexOf(m) !== -1 || m.indexOf(r) !== -1 && r.length > 20; });
      });
      if (!couverte) nonRepris.push(b.numero);
    });
  }
  bloc = [];
}
lignes.forEach(function (l, i) {
  if (!l.trim() || l.trim() === '.') { examinerBloc(); return; }
  bloc.push({ numero: i + 1, texte: l });
});
examinerBloc();

/* ---- 5. Français ---- */
function normaliserFr(s) {
  return normaliser(s.replace(/['ʼ]/g, '’')).replace(/\s*([:;!?»])/g, ' $1').replace(/«\s*/g, '« ');
}
var texteFr = normaliserFr(lire(SOURCE));
var comparesFr = 0, ecartsFr = [], revisionsFausses = [], parId = {};
PARTIES.forEach(function (partie) {
  partie.elements.forEach(function (el) {
    if (el.id) parId[el.id] = el;
    if (el.origine_texte !== 'source' || !el.fr) return;
    comparesFr++;
    var present = texteFr.indexOf(normaliserFr(el.fr)) !== -1;
    if (!el.revise && !present) ecartsFr.push(partie.id + ' / ' + el.id + ' : « ' + el.fr.slice(0, 60).replace(/\n/g, ' ') + '… »');
  });
});
/* Tableau des révisions : | R01 | `id` | avant | après | raison | */
var nbRevisions = 0;
var partie9 = (lire('SOURCES-MISSEL.md').split(/^## 9\./m)[1] || '').split(/^## /m)[0];
partie9.replace(/^\| (?:R\d+ \| )?`([^`]+)` \| ([^|]+?) \| ([^|]+?) \| [^|]+ \|$/gm, function (t, id, avant, apres) {
  nbRevisions++;
  var el = parId[id];
  /* « … », « [...] » ou « ... » dans une cellule = coupure : chaque morceau est cherché à part */
  function morceaux(s) { return s.split(/\[(?:\.\.\.|…)\]|…|\.\.\./).map(function (m) { return normaliserFr(m.replace(/\*/g, '')); }).filter(function (m) { return m; }); }
  if (!el) { revisionsFausses.push(id + ' : élément introuvable'); return t; }
  if (!morceaux(avant).every(function (m) { return texteFr.indexOf(m) !== -1; }))
    revisionsFausses.push(id + ' : « ' + avant + ' » introuvable dans la source');
  if (!morceaux(apres).every(function (m) { return normaliserFr(el.fr).indexOf(m) !== -1; }))
    revisionsFausses.push(id + ' : « ' + apres + ' » absent de l’élément');
  return t;
});

/* ---- Compte rendu ---- */
console.log('Collationnement du Missel');
console.log('------------------------------------------');
console.log('Corrections du tableau appliquées : ' + nbCorrections + ' ; éléments « source » comparés : ' + compares + '.');
problemes.forEach(function (p) { console.log('CORRECTION NON APPLIQUÉE : ' + p); });
ecarts.forEach(function (e) { console.log('ÉCART : ' + e); });
console.log('Lignes latines de la source non reprises (phases à venir ou oubli) : ' +
  (nonRepris.length ? nonRepris.length + ' (lignes ' + nonRepris.join(', ') + ')' : 'aucune') + '.');
console.log('Français : ' + comparesFr + ' éléments « source » comparés.');
ecartsFr.forEach(function (e) { console.log('ÉCART FRANÇAIS (ni repris tel quel, ni marqué revise) : ' + e); });
console.log('Révisions du tableau contrôlées : ' + nbRevisions + '.');
revisionsFausses.forEach(function (e) { console.log('RÉVISION À REVOIR : ' + e); });
var total = ecarts.length + problemes.length + ecartsFr.length + revisionsFausses.length;
console.log(total ? total + ' écart(s).' : 'Aucun écart : le latin est celui de la source corrigée ; le français est celui de la source, sauf les révisions du tableau.');
total += collationnerPropre();
process.exit(total ? 1 : 0);

/* =========================================================================
   Propre de la messe
   1. Latin : la base d'import (sources/propre/base.json, produite par
      outils/importer-propre.js) corrigée par le tableau de SOURCES-MISSEL.md
      (partie 12) doit donner exactement le latin des données ; chaque
      correction doit trouver son texte « avant » dans la base.
   2. Lectures de Fillion non révisées (origine_fr « fillion », sans
      revise) : une fois ôtée la formule d'ouverture, le texte doit se lire
      tel quel dans la suite des versets de sources/fillion/fillion.json.
   Sans ces fichiers (dépôt public), il le dit et ne compte aucun écart.
   Renvoie le nombre d'écarts.
   ========================================================================= */
function collationnerPropre() {
  var BASE = 'sources/propre/base.json', FILLION = 'sources/fillion/fillion.json';
  console.log('');
  console.log('Collationnement du propre');
  console.log('------------------------------------------');
  if (!fs.existsSync(path.join(RACINE, BASE))) {
    console.log('Base d’import absente (' + BASE + ') : elle n’est pas publiée avec le site. Collationnement du propre impossible ici.');
    return 0;
  }
  var base = JSON.parse(lire(BASE));
  var d = require('./generer-index-missel.js').chargerDonnees();
  var ecartsPropre = [];

  /* Pièce par son chemin (« lectures.0.lecon ») */
  function piece(racine, chemin) {
    return chemin.split('.').reduce(function (o, k) { return o && o[k]; }, racine);
  }

  /* 1. Tableau de corrections : | `code` | `chemin` | `avant` → `après` ; … | */
  var partie12 = (lire('SOURCES-MISSEL.md').split(/^## 12\./m)[1] || '').split(/^## /m)[0];
  var nbCorr = 0;
  partie12.replace(/^\| `([a-z0-9-]+)` \| `([a-z0-9_.]+)` \| (.+) \|$/gm, function (t, code, chemin, cellule) {
    var p = piece(base[code], chemin);
    if (!p || p.la === undefined) { ecartsPropre.push('correction ' + code + ' / ' + chemin + ' : pièce absente de la base'); return t; }
    var re = /`([^`]+)` → `([^`]+)`/g, m;
    while ((m = re.exec(cellule))) {
      nbCorr++;
      if (p.la.indexOf(m[1]) === -1) ecartsPropre.push('correction ' + code + ' / ' + chemin + ' : « ' + m[1] + ' » introuvable dans la base');
      p.la = p.la.split(m[1]).join(m[2]);
    }
    return t;
  });

  /* Toutes les pièces d'une messe qui ont un texte, avec leur chemin */
  function pieces(o, chemin, liste) {
    if (!o || typeof o !== 'object') return liste;
    if (!Array.isArray(o) && o.la !== undefined) liste.push({ chemin: chemin, p: o });
    Object.keys(o).forEach(function (k) {
      if (k !== 'la' && k !== 'fr' && o[k] && typeof o[k] === 'object') pieces(o[k], chemin ? chemin + '.' + k : k, liste);
    });
    return liste;
  }
  var nbLatin = 0, lectures = [];
  (d.MISSEL_PROPRE || []).forEach(function (g) {
    g.messes.forEach(function (messe) {
      pieces(messe, '', []).forEach(function (x) {
        if (x.p.origine_fr === 'fillion' && !x.p.revise) lectures.push({ code: messe.code, chemin: x.chemin, p: x.p });
        if (x.p.origine_texte !== 'source') return;
        nbLatin++;
        var b = piece(base[messe.code], x.chemin);
        if (!b) ecartsPropre.push('latin ' + messe.code + ' / ' + x.chemin + ' : pièce absente de la base');
        else if (b.la !== x.p.la) ecartsPropre.push('latin ' + messe.code + ' / ' + x.chemin + ' : diffère de la base corrigée (correction à porter au tableau, partie 12)');
      });
    });
  });
  console.log('Corrections du tableau (partie 12) : ' + nbCorr + ' ; pièces latines comparées : ' + nbLatin + '.');

  /* 2. Lectures de Fillion non révisées */
  var LIVRES = {
    'Genèse': 'Gn', 'Exode': 'Ex', 'Lévitique': 'Lv', 'Nombres': 'Nb', 'Deutéronome': 'Dt', 'Josué': 'Jos', 'Juges': 'Jg', 'Ruth': 'Rt',
    '1 Rois': 'I S', '2 Rois': 'II S', '3 Rois': 'I R', '4 Rois': 'II R', 'Tobie': 'Tb', 'Judith': 'Jdt', 'Esther': 'Est', 'Job': 'Jb',
    'Proverbes': 'Pr', 'Ecclésiaste': 'Qo', 'Cantique des cantiques': 'Ct', 'Sagesse': 'Sg', 'Ecclésiastique': 'Si',
    'Isaïe': 'Is', 'Jérémie': 'Jr', 'Lamentations': 'Lm', 'Baruch': 'Ba', 'Ézéchiel': 'Ez', 'Daniel': 'Dn', 'Osée': 'Os', 'Joël': 'Jl',
    'Amos': 'Am', 'Jonas': 'Jon', 'Michée': 'Mi', 'Habacuc': 'Ha', 'Sophonie': 'So', 'Aggée': 'Ag', 'Zacharie': 'Za', 'Malachie': 'Ml',
    '1 Machabées': 'I M', '2 Machabées': 'II M',
    'Matthieu': 'Mt', 'Marc': 'Mc', 'Luc': 'Lc', 'Jean': 'Jn', 'Actes des Apôtres': 'Act', 'Romains': 'Rom',
    '1 Corinthiens': 'I Cor', '2 Corinthiens': 'II Cor', 'Galates': 'Gal', 'Éphésiens': 'Eph', 'Philippiens': 'Phil', 'Colossiens': 'Col',
    '1 Thessaloniciens': 'I Thes', '2 Thessaloniciens': 'II Thes', '1 Timothée': 'I Tim', '2 Timothée': 'II Tim', 'Tite': 'Tite',
    'Hébreux': 'Hébr', 'Jacques': 'Jac', '1 Pierre': 'I Pier', '2 Pierre': 'II Pierre', '1 Jean': 'I Jn', 'Apocalypse': 'Apoc'
  };
  if (!fs.existsSync(path.join(RACINE, FILLION))) {
    console.log('Fillion absent (' + FILLION + ') : lectures non comparées.');
  } else {
    var bible = JSON.parse(lire(FILLION));
    /* Forme commune : rubriques { } ôtées ; apostrophes, œ, espaces,
       ponctuation française, casse (les majuscules de révérence de la
       version numérique sont absentes de l'imprimé), accents sur à et é */
    function norme(s) {
      return s.replace(/\(?\{[^}]*\}\)?/g, ' ').replace(/œ/g, 'oe').replace(/[àÀ]/g, 'a').replace(/['ʼ]/g, '’').replace(/\s+/g, ' ').replace(/\s*([:;!?»,.])/g, '$1').replace(/«\s*/g, '«').trim().toLowerCase()
        .replace(/é/g, 'e');   // capitales sans accent de la version numérique (« Epouse »)
    }
    var FORMULE = /^(En ce temps-là|En ces jours-là|Mes frères|Mon bien-aimé|Mes bien-aimés|Voici ce que dit le Seigneur)\s*[,:]\s*(Jésus dit à ses disciples(?: cette parabole)?\s*:\s*)?/;
    var nbFr = 0;
    lectures.forEach(function (x) {
      /* Référence : « Luc 2, 21 », « 1 Pierre 5, 1-4 et 10-11 »,
         « 1 Corinthiens 9, 24-27 ; 10, 1-5 » */
      var m = /^(.+?) (\d+, \d[\d, ;et-]*)$/.exec(x.p.reference || '');
      var livre = m && bible[LIVRES[m[1]]], versets = [];
      var lisible = !!livre && m[2].split(' ; ').every(function (partie) {
        var c = /^(\d+), (.+)$/.exec(partie);
        return c && livre[c[1]] && c[2].split(' et ').every(function (suite) {
          var bornes = /^(\d+)(?:-(\d+))?$/.exec(suite);
          if (!bornes) return false;
          for (var v = +bornes[1]; v <= +(bornes[2] || bornes[1]); v++) if (livre[c[1]][v]) versets.push(livre[c[1]][v]);
          return true;
        });
      });
      if (!lisible) { console.log('LECTURE NON COMPARÉE (référence à étendre dans l’outil) : ' + x.code + ' / ' + x.chemin + ' (' + x.p.reference + ')'); return; }
      var texteFillion = norme(versets.join(' '));
      /* Formule d'ouverture ôtée ; première lettre laissée de côté (majuscule
         ou minuscule selon la formule) ; ponctuation finale aussi (le Missel
         s'arrête parfois au milieu d'un verset) */
      var t = norme(x.p.fr.replace(FORMULE, '')).slice(1).replace(/[.,;:!?]+$/, '');
      nbFr++;
      if (texteFillion.indexOf(t) === -1) {
        /* Premier mot qui diffère, pour aider à trouver l'écart */
        var a = t.split(' '), i = 0;
        while (i < a.length && texteFillion.indexOf(a.slice(0, i + 1).join(' ')) !== -1) i++;
        ecartsPropre.push('Fillion ' + x.code + ' / ' + x.chemin + ' (' + x.p.reference + ') : non révisée, mais diffère de Fillion à partir de « ' + a.slice(Math.max(0, i - 3), i + 4).join(' ') + ' »');
      }
    });
    console.log('Lectures de Fillion non révisées comparées : ' + nbFr + '.');
  }
  ecartsPropre.forEach(function (e) { console.log('ÉCART : ' + e); });
  console.log(ecartsPropre.length ? ecartsPropre.length + ' écart(s) dans le propre.' : 'Aucun écart : le latin du propre est la base corrigée par le tableau ; les lectures non révisées sont celles de Fillion.');
  return ecartsPropre.length;
}

