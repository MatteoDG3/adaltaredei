/* =========================================================================
   assembler.js — Produit un fichier unique pour le téléphone
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :   node outils/assembler.js
   Résultat : dist/messe-tridentine.html, qui contient tout le Cérémonial
   (ceremonial.html, ses feuilles de style, ses scripts et la police). On
   peut l'envoyer sur un téléphone et l'ouvrir sans connexion.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');

var RACINE = path.join(__dirname, '..');
var PAGE = 'ceremonial.html';
function lire(relatif) { return fs.readFileSync(path.join(RACINE, relatif), 'utf8'); }

var html = lire(PAGE);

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

var dossier = path.join(RACINE, 'dist');
if (!fs.existsSync(dossier)) fs.mkdirSync(dossier);
var sortie = path.join(dossier, 'messe-tridentine.html');
fs.writeFileSync(sortie, html, 'utf8');

console.log('Fichier unique produit : dist/messe-tridentine.html (' +
  Math.round(Buffer.byteLength(html, 'utf8') / 1024) + ' Ko, ' + nbScripts + ' scripts et ' +
  nbPolices + ' fichiers de police intégrés ; ' + nbBlocsApplication + ' bloc(s) d’application retiré(s)).');
