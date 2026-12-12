/* =========================================================================
   assembler.js — Produit un fichier unique pour le téléphone
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :   node outils/assembler.js
   Résultat : dist/messe-tridentine.html, qui contient tout le site (styles
   et scripts intégrés). On peut l'envoyer sur un téléphone et l'ouvrir
   sans connexion.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');

var RACINE = path.join(__dirname, '..');
function lire(relatif) { return fs.readFileSync(path.join(RACINE, relatif), 'utf8'); }

var html = lire('index.html');

// 1. Feuille de style intégrée
html = html.replace(/<link rel="stylesheet" href="([^"]+)">/g, function (tout, href) {
  return '<style>\n' + lire(href) + '\n</style>';
});

// 2. Scripts intégrés, dans le même ordre. « </script » dans un texte
//    fermerait la balise : on l'écrit « <\/script ».
var nbScripts = 0;
html = html.replace(/<script src="([^"]+)"><\/script>/g, function (tout, src) {
  nbScripts++;
  var code = lire(src).replace(/<\/script/gi, '<\\/script');
  return '<script>\n/* ---- ' + src + ' ---- */\n' + code + '\n</script>';
});

var dossier = path.join(RACINE, 'dist');
if (!fs.existsSync(dossier)) fs.mkdirSync(dossier);
var sortie = path.join(dossier, 'messe-tridentine.html');
fs.writeFileSync(sortie, html, 'utf8');

console.log('Fichier unique produit : dist/messe-tridentine.html (' +
  Math.round(Buffer.byteLength(html, 'utf8') / 1024) + ' Ko, ' + nbScripts + ' scripts intégrés).');
