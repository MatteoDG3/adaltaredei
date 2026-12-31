/* =========================================================================
   serveur.js — Serveur local de test de l'application
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :   node outils/serveur.js
   (option : --port 8081). Arrêt : Ctrl+C.

   Sert la racine du dépôt sous http://localhost:8080/adaltaredei/, dans un
   sous-chemin (en ligne, le site est à la racine), pour tester le service worker,
   le manifeste et le mode hors ligne. Il imite GitHub Pages :
     - écoute sur 127.0.0.1 seulement (invisible depuis le réseau) ;
     - types MIME corrects, dont application/manifest+json ;
     - fichiers texte servis avec des fins de ligne LF, comme git les
       enregistre et comme GitHub Pages les sert (voir .gitattributes et
       outils/generer-sw.js) ;
     - page servie aussi sans son extension (« prieres » : prieres.html) ;
     - cache HTTP de 10 minutes (Cache-Control: max-age=600) ;
     - dossiers et fichiers commençant par « . » jamais servis.
   Chaque requête est écrite dans la console (utile pour voir quels
   fichiers une mise à jour retélécharge).
   ========================================================================= */

'use strict';

var http = require('http');
var fs = require('fs');
var path = require('path');

var RACINE = path.join(__dirname, '..');
var PREFIXE = '/adaltaredei/';
var iPort = process.argv.indexOf('--port');
var PORT = iPort !== -1 ? parseInt(process.argv[iPort + 1], 10) : 8080;

var TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain; charset=utf-8',
  '.md': 'text/plain; charset=utf-8'
};
var TEXTE = /\.(html|css|js|json|webmanifest|svg|txt|md)$/i;

function journal(requete, statut) {
  console.log(new Date().toTimeString().slice(0, 8) + '  ' + statut + '  ' + requete.method + ' ' + requete.url);
}

function repondre(requete, reponse, statut, entetes, corps) {
  reponse.writeHead(statut, entetes);
  reponse.end(requete.method === 'HEAD' ? undefined : corps);
  journal(requete, statut);
}

var serveur = http.createServer(function (requete, reponse) {
  if (requete.method !== 'GET' && requete.method !== 'HEAD') {
    return repondre(requete, reponse, 405, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Méthode non permise');
  }
  var chemin;
  try {
    chemin = decodeURIComponent(new URL(requete.url, 'http://localhost').pathname);
  } catch (e) {
    return repondre(requete, reponse, 400, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Adresse invalide');
  }

  // La racine de l'hôte et le sous-chemin sans barre finale mènent au site
  if (chemin === '/' || chemin === PREFIXE.slice(0, -1)) {
    return repondre(requete, reponse, 301, { Location: PREFIXE }, '');
  }
  if (chemin.indexOf(PREFIXE) !== 0) {
    return repondre(requete, reponse, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Introuvable');
  }

  var relatif = chemin.slice(PREFIXE.length) || 'index.html';
  if (relatif.slice(-1) === '/') relatif += 'index.html';
  // Jamais de fichier caché ni de sortie du dépôt
  if (relatif.split('/').some(function (s) { return s.charAt(0) === '.' || s === '..'; })) {
    return repondre(requete, reponse, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Introuvable');
  }
  var fichier = path.join(RACINE, relatif);
  if (!fs.existsSync(fichier) && fs.existsSync(fichier + '.html')) fichier += '.html';
  if (fichier.indexOf(RACINE) !== 0 || !fs.existsSync(fichier) || fs.statSync(fichier).isDirectory()) {
    return repondre(requete, reponse, 404, { 'Content-Type': 'text/plain; charset=utf-8' }, 'Introuvable');
  }

  var corps = fs.readFileSync(fichier);
  if (TEXTE.test(fichier)) corps = Buffer.from(corps.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
  repondre(requete, reponse, 200, {
    'Content-Type': TYPES[path.extname(fichier).toLowerCase()] || 'application/octet-stream',
    'Content-Length': corps.length,
    'Cache-Control': 'max-age=600'
  }, corps);
});

serveur.listen(PORT, '127.0.0.1', function () {
  console.log('Site servi sur http://localhost:' + PORT + PREFIXE + ' (127.0.0.1 seulement). Arrêt : Ctrl+C.');
});
