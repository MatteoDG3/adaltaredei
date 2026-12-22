/* =========================================================================
   assembler.js — Produit des fichiers uniques pour le téléphone
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :   node outils/assembler.js
   Résultat, un fichier par page, qui contient la page, ses feuilles de
   style, ses scripts, ses données et la police. On peut l'envoyer sur un
   téléphone et l'ouvrir sans connexion :
     dist/messe-tridentine.html   le Cérémonial (ceremonial.html)
     dist/missel.html             le Missel (missel.html)
     dist/prieres.html            les Prières (prieres.html)
     dist/chants.html             les Chants (chants.html)
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');

var RACINE = path.join(__dirname, '..');
function lire(relatif) { return fs.readFileSync(path.join(RACINE, relatif), 'utf8'); }

/* Page du site → fichier produit dans dist/ */
var PAGES = [
  { page: 'ceremonial.html', sortie: 'messe-tridentine.html' },
  { page: 'missel.html', sortie: 'missel.html' },
  { page: 'prieres.html', sortie: 'prieres.html' },
  { page: 'chants.html', sortie: 'chants.html' }
];

var dossier = path.join(RACINE, 'dist');
if (!fs.existsSync(dossier)) fs.mkdirSync(dossier);
PAGES.forEach(function (p) { assembler(p.page, p.sortie); });

function assembler(PAGE, nomSortie) {
var html = lire(PAGE);

// Repère lu par les scripts de la page (js/textes.js) : les liens qu'ils
// construisent vers une autre page du site deviennent du texte simple.
html = html.replace(/<html\b/, '<html data-fichier-unique');

// 0. Balises de l'application web (manifeste, icônes, theme-color,
//    js/application.js, lien « Installer l'application ») : elles n'ont pas
//    de sens dans un fichier ouvert depuis le disque. Tout ce qui est compris
//    entre les repères « DEBUT APPLICATION » et « FIN APPLICATION » est retiré.
var nbBlocsApplication = 0;
html = html.replace(/[ \t]*<!-- DEBUT APPLICATION[\s\S]*?<!-- FIN APPLICATION -->[ \t]*\r?\n?/g, function () {
  nbBlocsApplication++;
  return '';
});

// 1. Feuilles de style intégrées. Les polices appelées par url() sont
//    intégrées à leur tour, encodées en base64 (adresse « data: »).
var nbPolices = 0;
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, function (tout, href) {
  var css = lire(href).replace(/url\(\s*["']?([^"')]+\.woff2)["']?\s*\)/g, function (t, url) {
    var fichier = path.join(RACINE, path.dirname(href), url);
    nbPolices++;
    return 'url("data:font/woff2;base64,' + fs.readFileSync(fichier).toString('base64') + '")';
  });
  return '<style>\n/* ---- ' + href + ' ---- */\n' + css + '\n</style>';
});

// 2. Scripts intégrés, dans le même ordre (y compris js/theme.js, dans <head>).
//    « </script » dans un texte fermerait la balise : on l'écrit « <\/script ».
var nbScripts = 0;
html = html.replace(/<script src="([^"]+)"><\/script>/g, function (tout, src) {
  nbScripts++;
  var code = lire(src).replace(/<\/script/gi, '<\\/script');
  return '<script>\n/* ---- ' + src + ' ---- */\n' + code + '\n</script>';
});

// 3. Liens vers les autres pages du site : ils n'existent pas dans le fichier
//    unique. Le lien vers la page elle-même devient « # » ; les autres liens
//    deviennent du texte simple (même classe, même apparence).
/* (une ancre éventuelle, comme index.html#ordo, est ignorée) */
html = html.replace(/<a ([^>]*?)href="([^"#:]+\.html)(?:#[^"]*)?"([^>]*)>([\s\S]*?)<\/a>/g, function (tout, avant, cible, apres, texte) {
  if (cible === PAGE) return '<a ' + avant + 'href="#"' + apres + '>' + texte + '</a>';
  return '<span ' + (avant + apres).trim() + '>' + texte + '</span>';
});

var sortie = path.join(dossier, nomSortie);
fs.writeFileSync(sortie, html, 'utf8');

console.log('Fichier unique produit : dist/' + nomSortie + ' (' +
  Math.round(Buffer.byteLength(html, 'utf8') / 1024) + ' Ko, ' + nbScripts + ' scripts et ' +
  nbPolices + ' fichiers de police intégrés ; ' + nbBlocsApplication + ' bloc(s) d’application retiré(s)).');
}
