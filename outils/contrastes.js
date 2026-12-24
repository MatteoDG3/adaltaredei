/* =========================================================================
   contrastes.js — Calcul des contrastes WCAG des deux thèmes
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :   node outils/contrastes.js
   Lit les couleurs dans css/commun.css (bloc :root pour le thème clair,
   bloc :root[data-theme="sombre"] pour le thème sombre) et dans
   css/ceremonial.css (--or-plan), puis calcule le rapport de contraste
   de chaque paire utilisée par le site.
   Seuils WCAG 2.1 niveau AA : 4,5:1 pour le texte, 3:1 pour le gros texte
   et pour les éléments graphiques (bords de champs, traits du plan).
   Termine avec le code 1 si une paire obligatoire est sous son seuil.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var RACINE = path.join(__dirname, '..');
function lire(rel) { return fs.readFileSync(path.join(RACINE, rel), 'utf8'); }

/* Extrait les variables --nom: #rrggbb du premier bloc qui suit le sélecteur donné. */
function variables(css, selecteur) {
  var debut = css.indexOf(selecteur);
  if (debut === -1) throw new Error('Sélecteur introuvable : ' + selecteur);
  var bloc = css.slice(css.indexOf('{', debut) + 1, css.indexOf('}', debut));
  var v = {};
  bloc.replace(/--([a-z-]+)\s*:\s*(#[0-9a-fA-F]{6})/g, function (t, nom, val) { v[nom] = val.toLowerCase(); return t; });
  return v;
}

/* Luminance relative et rapport de contraste (formules WCAG 2.1). */
function luminance(hex) {
  var c = [1, 3, 5].map(function (i) { return parseInt(hex.substr(i, 2), 16) / 255; })
    .map(function (x) { return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function rapport(a, b) {
  var x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

var commun = lire('css/commun.css');
var ceremonial = lire('css/ceremonial.css');
var clair = variables(commun, ':root {');
var sombre = Object.assign({}, clair, variables(commun, ':root[data-theme="sombre"] {'));
clair['or-plan'] = variables(ceremonial, ':root {')['or-plan'];
sombre['or-plan'] = variables(ceremonial, ':root[data-theme="sombre"] {')['or-plan'];

/* Paires utilisées : [premier plan, fond, seuil, usage]. Seuil 0 = décor, sans exigence. */
var PAIRES = [
  ['encre', 'papier', 4.5, 'texte courant'],
  ['encre-douce', 'papier', 4.5, 'signaux, notes, légendes'],
  ['rouge', 'papier', 4.5, 'rubriques, niveau « rubrique » (petit corps)'],
  ['encre', 'papier-retrait', 4.5, 'texte d’une action survolée'],
  ['encre-douce', 'papier-retrait', 4.5, 'signal d’une action survolée'],
  ['rouge', 'papier-retrait', 4.5, 'niveau « rubrique » survolé'],
  ['sur-rouge', 'rouge', 4.5, 'abréviation du rôle choisi sur le plan'],
  ['filet-fort', 'papier', 3, 'bords des champs et boutons'],
  ['encre-douce', 'papier', 3, 'traits du plan du chœur'],
  ['or-plan', 'papier', 3, 'filet d’or du tabernacle (plan)'],
  ['filet', 'papier', 0, 'filets décoratifs (aucune exigence)']
];

var echecs = 0;
function tableau(nom, t) {
  console.log('\nThème ' + nom);
  console.log('Premier plan'.padEnd(27) + 'Fond'.padEnd(27) + 'Rapport'.padEnd(10) + 'Seuil'.padEnd(7) + 'Usage');
  PAIRES.forEach(function (p) {
    var r = rapport(t[p[0]], t[p[1]]);
    var ok = p[2] === 0 || r >= p[2];
    if (!ok) echecs++;
    console.log((p[0] + ' ' + t[p[0]]).padEnd(27) + (p[1] + ' ' + t[p[1]]).padEnd(27) +
      (r.toFixed(2) + ':1').padEnd(10) + (p[2] ? p[2] + ':1' : '—').padEnd(7) + (ok ? '' : 'ÉCHEC  ') + p[3]);
  });
}
tableau('clair', clair);
tableau('sombre', sombre);

/* Couleurs liturgiques (Ordo) : la pastille est cerclée d'un filet
   --filet-fort ; on retient le meilleur des deux contrastes avec le papier
   (pastille ou filet). La couleur est toujours nommée en toutes lettres. */
console.log('\nCouleurs liturgiques (pastille ou son filet contre le papier, 3:1 attendu)');
['blanc', 'rouge', 'vert', 'violet', 'rose', 'noir'].forEach(function (c) {
  [['clair', clair], ['sombre', sombre]].forEach(function (th) {
    var t = th[1];
    var fond = t['liturgie-' + c];
    var r = Math.max(rapport(fond, t.papier), rapport(t['filet-fort'], t.papier));
    var ok = r >= 3;
    if (!ok) echecs++;
    console.log(('  ' + c + ' (' + th[0] + ')').padEnd(20) + r.toFixed(2) + ':1' + (ok ? '' : '  ÉCHEC'));
  });
});

/* Calendrier du mois (css/ordo.css) : le quantième et la classe sur la case
   colorée, encre sur le blanc et le rose, blanc sur les autres */
console.log('\nCases du calendrier (texte sur la couleur liturgique, 4,5:1 attendu)');
['blanc', 'rouge', 'vert', 'violet', 'rose', 'noir'].forEach(function (c) {
  var r = rapport(c === 'blanc' || c === 'rose' ? clair.encre : '#ffffff', clair['liturgie-' + c]);
  if (r < 4.5) echecs++;
  console.log(('  ' + c).padEnd(20) + r.toFixed(2) + ':1' + (r < 4.5 ? '  ÉCHEC' : ''));
});

console.log('\n' + (echecs ? echecs + ' paire(s) sous le seuil.' : 'Toutes les paires obligatoires atteignent le seuil AA.'));
process.exit(echecs ? 1 : 0);
