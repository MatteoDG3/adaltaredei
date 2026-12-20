/* =========================================================================
   sw.js — Service worker d'« Ad altare Dei » (application hors ligne)
   -------------------------------------------------------------------------
   Enregistré par js/application.js, seulement en https: ou sur localhost
   (jamais sous file://). Règles : .claude/rules/application.md.

   1. Installation : toutes les pages publiques et leurs fichiers (liste
      FICHIERS ci-dessous) sont rangés dans un cache propre à la version,
      « adaltaredei-<VERSION> ». Un fichier dont l'empreinte n'a pas changé
      est recopié depuis le cache d'une version précédente ; les autres sont
      demandés au site sans passer par le cache HTTP du navigateur.
      L'empreinte de chaque fichier est recalculée avant sa mise en cache :
      si un seul fichier manque ou ne correspond pas (serveur qui sert
      encore l'ancienne version), l'installation échoue et la version en
      service reste en place. Le navigateur réessaiera plus tard.
   2. Pas de skipWaiting() à l'installation : la nouvelle version attend
      que toutes les pages de l'ancienne soient fermées, ou que le visiteur
      clique « Recharger » (message « activer » envoyé par application.js).
      Une page n'utilise ainsi jamais les fichiers de deux versions.
   3. Activation : suppression des seuls caches « adaltaredei- » d'une
      autre version (l'hôte peut servir d'autres projets).
   4. Requêtes : une requête GET dont l'adresse, sans paramètres, figure
      dans la liste reçoit la réponse du cache ; si le fichier y manque, il
      est redemandé au site. Toute autre requête suit son cours normal.

   Ce fichier est le seul du site à appeler fetch(), et seulement pour
   demander au site les fichiers de sa propre liste.
   ========================================================================= */

'use strict';

// DEBUT LISTE GENEREE — ne pas modifier à la main : node outils/generer-sw.js
const VERSION = '933960a80828';
const FICHIERS = [
  ['./ceremonial.html', 'b55ed235f174'],
  ['./css/accueil.css', 'ea2e2c6e10df'],
  ['./css/ceremonial.css', '01fd0471392d'],
  ['./css/commun.css', '033941209ecc'],
  ['./css/installer.css', 'ee70441d68d5'],
  ['./css/missel.css', '0ccae8001b3a'],
  ['./css/ordo.css', 'f1bf42f5e570'],
  ['./fonts/eb-garamond-demi-gras.woff2', '2cd4794f6601'],
  ['./fonts/eb-garamond-italique.woff2', '082012d1050b'],
  ['./fonts/eb-garamond-romain.woff2', 'd92a036bd165'],
  ['./icones/apple-touch-icon-180.png', '72e05c892895'],
  ['./icones/icone-192.png', '4d528b676df4'],
  ['./icones/icone-32.png', '2c706768408d'],
  ['./icones/icone-512.png', '703277c7a0eb'],
  ['./icones/icone-maskable-512.png', 'e46aef331c22'],
  ['./icones/icone.svg', '0d4651ffbb1d'],
  ['./index.html', 'e07fede28a37'],
  ['./installer.html', '3ad1a4735bda'],
  ['./js/app.js', '68bee8782232'],
  ['./js/application.js', '202fdd32a9b3'],
  ['./js/donnees-missel/ordinaire.js', '2d3c4fea09e3'],
  ['./js/donnees-missel/prefaces.js', '4e6cc24100e7'],
  ['./js/donnees/aspersion.js', '21b4f3f48f20'],
  ['./js/donnees/basse.js', 'aa097aa63035'],
  ['./js/donnees/chantee.js', 'b3aab1051ed3'],
  ['./js/donnees/commun.js', '0b30d23ad0de'],
  ['./js/donnees/pontificale.js', 'f84c77521e3b'],
  ['./js/donnees/solennelle.js', 'd7ab89ed3d33'],
  ['./js/missel.js', 'e576b04b9c63'],
  ['./js/ordo/ordo.js', 'cbf5d1316a10'],
  ['./js/ordo/sanctoral.js', '1e6ab7a6623c'],
  ['./js/plan-choeur.js', '6c1e85f45f5c'],
  ['./js/theme.js', 'd900ddbbe55c'],
  ['./manifest.webmanifest', '3de022dce6a8'],
  ['./missel.html', 'f5496675ed43']
];
// FIN LISTE GENEREE

const PREFIXE = 'adaltaredei-';
const NOM_CACHE = PREFIXE + VERSION;

// Dossier du service worker = portée de l'application (ex. …/adaltaredei/).
const BASE = new URL('./', self.location.href).href;

// Table : adresse absolue → empreinte attendue.
const EMPREINTES = {};
FICHIERS.forEach(function (f) { EMPREINTES[new URL(f[0], BASE).href] = f[1]; });


/* Adresse de la liste qui correspond à une requête, ou null.
   Les paramètres (?…) et l'ancre (#…) sont ignorés ; la portée seule
   (…/adaltaredei/) vaut index.html. */
function adresseDansListe(url) {
  const u = new URL(url);
  u.search = '';
  u.hash = '';
  let adresse = u.href;
  if (adresse === BASE) adresse = BASE + 'index.html';
  return EMPREINTES[adresse] ? adresse : null;
}

/* Empreinte d'une réponse : SHA-256 de son contenu, en hexadécimal,
   abrégé à 12 caractères (même calcul que outils/generer-sw.js). */
async function empreinte(reponse) {
  const octets = await reponse.clone().arrayBuffer();
  const condensat = await crypto.subtle.digest('SHA-256', octets);
  return Array.from(new Uint8Array(condensat))
    .map(function (o) { return o.toString(16).padStart(2, '0'); })
    .join('')
    .slice(0, 12);
}

/* Met un fichier de la liste dans le cache de la nouvelle version. */
async function rangerFichier(cache, anciensCaches, chemin, attendu) {
  const adresse = new URL(chemin, BASE).href;

  // a. Déjà rangé (installation reprise après un échec) ?
  let reponse = await cache.match(adresse);
  if (reponse && await empreinte(reponse) === attendu) return 'déjà là';

  // b. Inchangé depuis une version précédente : recopie, sans téléchargement.
  for (const nom of anciensCaches) {
    const ancien = await caches.open(nom);
    reponse = await ancien.match(adresse);
    if (reponse && await empreinte(reponse) === attendu) {
      await cache.put(adresse, reponse);
      return 'recopié';
    }
  }

  // c. Nouveau ou modifié : demandé au site, sans le cache HTTP du navigateur.
  reponse = await fetch(adresse, { cache: 'reload' });
  if (!reponse.ok) throw new Error(chemin + ' : réponse ' + reponse.status);
  // Une réponse obtenue après redirection ne peut pas servir à une page :
  // on la recopie dans une réponse simple.
  if (reponse.redirected) {
    reponse = new Response(await reponse.blob(), { status: 200, headers: reponse.headers });
  }
  const recue = await empreinte(reponse);
  if (recue !== attendu) {
    throw new Error(chemin + ' : empreinte ' + recue + ' au lieu de ' + attendu + ' (fichier pas encore à jour sur le serveur ?)');
  }
  await cache.put(adresse, reponse);
  return 'téléchargé';
}

async function installer() {
  const cache = await caches.open(NOM_CACHE);
  const anciensCaches = (await caches.keys()).filter(function (nom) {
    return nom.indexOf(PREFIXE) === 0 && nom !== NOM_CACHE;
  });
  // Tous les fichiers en parallèle ; un seul échec fait échouer l'installation.
  await Promise.all(FICHIERS.map(function (f) {
    return rangerFichier(cache, anciensCaches, f[0], f[1]);
  }));
}

async function activer() {
  const noms = await caches.keys();
  await Promise.all(noms
    .filter(function (nom) { return nom.indexOf(PREFIXE) === 0 && nom !== NOM_CACHE; })
    .map(function (nom) { return caches.delete(nom); }));
}

async function repondre(adresse) {
  const cache = await caches.open(NOM_CACHE);
  const reponse = await cache.match(adresse);
  if (reponse) return reponse;
  // Repli : fichier de la liste absent du cache (stockage purgé…).
  return fetch(adresse);
}


self.addEventListener('install', function (evenement) {
  evenement.waitUntil(installer());
});

self.addEventListener('activate', function (evenement) {
  evenement.waitUntil(activer());
});

self.addEventListener('fetch', function (evenement) {
  const requete = evenement.request;
  if (requete.method !== 'GET') return;
  const adresse = adresseDansListe(requete.url);
  if (!adresse) return;   // hors de la liste : aucune intervention
  evenement.respondWith(repondre(adresse));
});

// « Recharger » dans l'avis de mise à jour : la version en attente s'active.
self.addEventListener('message', function (evenement) {
  if (evenement.data === 'activer') self.skipWaiting();
});
