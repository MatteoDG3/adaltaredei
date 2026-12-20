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
  console.log('Fichier source absent (' + SOURCE + ') : il n’est pas publié avec le site. Collationnement impossible ici.');
  process.exit(0);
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
process.exit(total ? 1 : 0);
