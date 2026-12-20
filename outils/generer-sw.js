/* =========================================================================
   generer-sw.js — Écrit la liste du cache dans sw.js
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :   node outils/generer-sw.js
   À relancer après toute création, suppression ou modification d'un
   fichier du site (outils/verifier.js signale une liste périmée).

   La liste comprend :
     - les pages publiques : chaque fichier .html de la racine ;
     - tout ce qu'elles chargent : <link href>, <script src>, <img src>…
       (les liens <a> vers d'autres pages ne comptent pas : ces pages sont
       déjà dans la liste) ; les url() des feuilles de style ; les icônes
       du manifeste ;
     - le manifeste lui-même.
   Elle exclut toujours sw.js lui-même ; un fichier chargé par une page
   dans maquettes/, references/, dist/, outils/, sources/, .claude/, ou un
   fichier .md, est une erreur.

   Empreinte d'un fichier : SHA-256 abrégé à 12 caractères, calculé sur le
   contenu PUBLIÉ. Git enregistre les fichiers texte avec des fins de ligne
   LF (voir .gitattributes) et GitHub Pages les sert ainsi, alors que la
   copie de travail peut être en CRLF sous Windows : pour les fichiers
   texte, CRLF est donc ramené à LF avant le calcul. outils/serveur.js sert
   les fichiers de la même façon.

   VERSION = empreinte de la liste. Seul le bloc compris entre les deux
   commentaires repères de sw.js est réécrit.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var crypto = require('crypto');

var RACINE = path.join(__dirname, '..');
var FICHIER_SW = 'sw.js';
var MANIFESTE = 'manifest.webmanifest';
var DEBUT = '// DEBUT LISTE GENEREE — ne pas modifier à la main : node outils/generer-sw.js';
var FIN = '// FIN LISTE GENEREE';
var SEUIL_POIDS = 20 * 1024 * 1024;   // seuil provisoire (à réexaminer avec le Missel)

// Extensions des fichiers texte (fins de ligne normalisées)
var TEXTE = /\.(html|css|js|webmanifest|json|svg|txt)$/i;

// Dossiers et fichiers qui ne doivent jamais entrer dans le cache
var EXCLUS = [
  { motif: /^sw\.js$/, raison: 'le service worker ne se met pas lui-même en cache' },
  { motif: /^maquettes\//, raison: 'page de travail' },
  { motif: /^references\//, raison: 'images de référence non publiées' },
  { motif: /^dist\//, raison: 'fichier unique, doublon du Cérémonial' },
  { motif: /^outils\//, raison: 'outils de développement' },
  { motif: /^sources\//, raison: 'sources de travail' },
  { motif: /^\.claude\//, raison: 'instructions de travail' },
  { motif: /^(node_modules|captures)\//, raison: 'fichiers locaux' },
  { motif: /\.md$/i, raison: 'document de travail' }
];

function lireOctets(rel) { return fs.readFileSync(path.join(RACINE, rel)); }
function lireTexte(rel) { return fs.readFileSync(path.join(RACINE, rel), 'utf8'); }

/* Contenu tel que publié (fins de ligne LF pour les fichiers texte). */
function contenuPublie(rel) {
  var octets = lireOctets(rel);
  if (!TEXTE.test(rel)) return octets;
  return Buffer.from(octets.toString('utf8').replace(/\r\n/g, '\n'), 'utf8');
}

function empreinte(octets) {
  return crypto.createHash('sha256').update(octets).digest('hex').slice(0, 12);
}

/* Chemin relatif à la racine, en barres obliques, d'une cible écrite dans
   le fichier « depuis ». Renvoie null pour une ancre, une adresse de
   données, une adresse avec protocole. */
function resoudre(depuis, cible) {
  if (/^(#|data:|mailto:|[a-z]+:)/i.test(cible)) return null;
  var sans = cible.split('#')[0].split('?')[0];
  if (!sans) return null;
  var rel = path.posix.normalize(path.posix.join(path.posix.dirname(depuis), sans));
  return rel.replace(/^\.\//, '');
}

/* Calcule la liste : { fichiers: [[adresse, empreinte]…], erreurs: […], poids } */
function calculerListe() {
  var erreurs = [];
  var vus = {};
  var aTraiter = [];

  function ajouter(rel, depuis) {
    if (rel === null || vus[rel]) return;
    vus[rel] = true;
    EXCLUS.forEach(function (e) {
      if (e.motif.test(rel)) erreurs.push(depuis + ' charge « ' + rel + ' », exclu du cache (' + e.raison + ')');
    });
    if (!fs.existsSync(path.join(RACINE, rel)) || fs.statSync(path.join(RACINE, rel)).isDirectory()) {
      erreurs.push(depuis + ' : fichier introuvable « ' + rel + ' »');
      return;
    }
    aTraiter.push(rel);
  }

  // Pages publiques : les .html de la racine
  fs.readdirSync(RACINE).filter(function (n) { return /\.html$/i.test(n); }).sort().forEach(function (n) {
    ajouter(n, 'racine');
  });
  if (fs.existsSync(path.join(RACINE, MANIFESTE))) ajouter(MANIFESTE, 'racine');

  for (var i = 0; i < aTraiter.length; i++) {
    var rel = aTraiter[i];
    if (/\.html$/i.test(rel)) {
      var html = lireTexte(rel).replace(/<!--[\s\S]*?-->/g, '');   // commentaires ignorés
      html.replace(/<(link|script|img|source|audio|video|iframe|embed|object)\b[^>]*>/gi, function (balise) {
        balise.replace(/\s(?:href|src|data)\s*=\s*"([^"]+)"/gi, function (t, c) { ajouter(resoudre(rel, c), rel); return t; });
        balise.replace(/\ssrcset\s*=\s*"([^"]+)"/gi, function (t, c) {
          c.split(',').forEach(function (morceau) { ajouter(resoudre(rel, morceau.trim().split(/\s+/)[0]), rel); });
          return t;
        });
        return balise;
      });
    } else if (/\.css$/i.test(rel)) {
      lireTexte(rel).replace(/\/\*[\s\S]*?\*\//g, '').replace(/url\(\s*["']?([^"')]+)["']?\s*\)/g, function (t, c) {
        ajouter(resoudre(rel, c), rel);
        return t;
      });
    } else if (/\.webmanifest$/i.test(rel)) {
      try {
        var m = JSON.parse(lireTexte(rel));
        (m.icons || []).concat(m.screenshots || []).forEach(function (ic) { ajouter(resoudre(rel, ic.src), rel); });
      } catch (e) {
        erreurs.push(rel + ' : JSON invalide (' + e.message + ')');
      }
    }
  }

  var poids = 0;
  var fichiers = aTraiter.slice().sort().map(function (rel) {
    var octets = contenuPublie(rel);
    poids += octets.length;
    return ['./' + rel, empreinte(octets)];
  });
  return { fichiers: fichiers, erreurs: erreurs, poids: poids };
}

/* Bloc à écrire dans sw.js, repères compris. */
function blocGenere(fichiers) {
  var version = empreinte(Buffer.from(JSON.stringify(fichiers), 'utf8'));
  return [
    DEBUT,
    "const VERSION = '" + version + "';",
    'const FICHIERS = [',
    fichiers.map(function (f) { return "  ['" + f[0] + "', '" + f[1] + "']"; }).join(',\n'),
    '];',
    FIN
  ].join('\n');
}

/* Bloc actuellement présent dans sw.js (ou null si les repères manquent). */
function blocActuel() {
  var sw = lireTexte(FICHIER_SW).replace(/\r\n/g, '\n');
  var d = sw.indexOf(DEBUT), f = sw.indexOf(FIN);
  if (d === -1 || f === -1 || f < d) return null;
  return sw.slice(d, f + FIN.length);
}

module.exports = {
  calculerListe: calculerListe,
  contenuPublie: contenuPublie,
  blocGenere: blocGenere,
  blocActuel: blocActuel,
  EXCLUS: EXCLUS,
  SEUIL_POIDS: SEUIL_POIDS
};

/* Lancé directement : écrit sw.js */
if (require.main === module) {
  var liste = calculerListe();
  if (liste.erreurs.length) {
    liste.erreurs.forEach(function (e) { console.log('ERREUR : ' + e); });
    console.log('sw.js n’a pas été modifié.');
    process.exit(1);
  }
  var actuel = blocActuel();
  if (actuel === null) {
    console.log('ERREUR : repères « DEBUT LISTE GENEREE » et « FIN LISTE GENEREE » introuvables dans sw.js.');
    process.exit(1);
  }
  var nouveau = blocGenere(liste.fichiers);
  var sw = lireTexte(FICHIER_SW).replace(/\r\n/g, '\n');
  fs.writeFileSync(path.join(RACINE, FICHIER_SW), sw.replace(actuel, function () { return nouveau; }), 'utf8');

  console.log((actuel === nouveau ? 'sw.js déjà à jour' : 'sw.js mis à jour') + ' : version ' + nouveau.match(/VERSION = '([0-9a-f]+)'/)[1] + ', ' +
    liste.fichiers.length + ' fichiers, ' + (liste.poids / 1024 / 1024).toFixed(2) + ' Mo.');
  if (liste.poids > SEUIL_POIDS) {
    console.log('AVERTISSEMENT : le cache dépasse ' + (SEUIL_POIDS / 1024 / 1024) + ' Mo (seuil provisoire). Voir .claude/rules/application.md.');
  }
}
