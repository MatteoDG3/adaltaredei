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
const VERSION = 'f6802b4686cc';
const FICHIERS = [
  ['./ceremonial.html', '4770e6a3c0ff'],
  ['./chants.html', '910d4e88eb74'],
  ['./css/accueil.css', 'fe644f895837'],
  ['./css/ceremonial.css', '28f67cecf887'],
  ['./css/chants.css', 'e2e98272c39b'],
  ['./css/commun.css', '18eb89bf22d0'],
  ['./css/gregorien.css', 'e40a7ef75777'],
  ['./css/installer.css', 'ee70441d68d5'],
  ['./css/missel.css', 'fbcaf8ae55ba'],
  ['./css/ordo.css', '94e0f7532d58'],
  ['./css/polyphonie.css', 'a1c1a69ffe56'],
  ['./css/prieres.css', 'd390fa248e94'],
  ['./css/proposer.css', 'be1552ae707b'],
  ['./fonts/eb-garamond-demi-gras.woff2', '2cd4794f6601'],
  ['./fonts/eb-garamond-italique.woff2', '082012d1050b'],
  ['./fonts/eb-garamond-romain.woff2', 'd92a036bd165'],
  ['./icones/apple-touch-icon-180.png', '72e05c892895'],
  ['./icones/icone-192.png', '4d528b676df4'],
  ['./icones/icone-32.png', '2c706768408d'],
  ['./icones/icone-512.png', '703277c7a0eb'],
  ['./icones/icone-maskable-512.png', 'e46aef331c22'],
  ['./icones/icone.svg', '0d4651ffbb1d'],
  ['./index.html', '8c99c7ab17ba'],
  ['./installer.html', 'db3a6ad19d63'],
  ['./js/abcjs/abcjs-basic-min.js', '3fcddd048a86'],
  ['./js/app.js', '0fe28a3e68e5'],
  ['./js/application.js', '202fdd32a9b3'],
  ['./js/chant-player.js', '70ab70a3b6be'],
  ['./js/chants.js', '99db061a23a7'],
  ['./js/chants/autres.js', '7c3ff81b7f1a'],
  ['./js/chants/chants.js', '0ce5aeb0e8e5'],
  ['./js/chants/gregoriens.js', 'ff31993295e3'],
  ['./js/chants/kyriale.js', 'b4bdbab383be'],
  ['./js/donnees-missel/conclusions.js', '9af893a6e2a5'],
  ['./js/donnees-missel/ordinaire.js', '1e0ba691abd3'],
  ['./js/donnees-missel/prefaces.js', '726ccc4bf3b3'],
  ['./js/donnees-missel/propre-communs.js', '917edc5db2ec'],
  ['./js/donnees-missel/propre-saints-aout.js', '7e9a31a4c6e0'],
  ['./js/donnees-missel/propre-saints-decembre.js', '7f1290395bf4'],
  ['./js/donnees-missel/propre-saints-janvier.js', '572c10bbfe7d'],
  ['./js/donnees-missel/propre-saints-septembre.js', 'b37569fa135c'],
  ['./js/donnees-missel/propre-temps-apres-epiphanie.js', '679ad7a853f5'],
  ['./js/donnees-missel/propre-temps-avent.js', '343a09c4c886'],
  ['./js/donnees-missel/propre-temps-careme.js', '0887aea31228'],
  ['./js/donnees-missel/propre-temps-noel.js', '2a290be19208'],
  ['./js/donnees-missel/propre-temps-septuagesime.js', 'f859ef2ec0ea'],
  ['./js/donnees-missel/propre-votives.js', 'f0e5c586b2c0'],
  ['./js/donnees-missel/propre.js', '9ababd217a05'],
  ['./js/donnees/aspersion.js', '14be4e1ff02f'],
  ['./js/donnees/basse.js', 'a86a488482a0'],
  ['./js/donnees/chantee.js', 'c353d6475d36'],
  ['./js/donnees/commun.js', '448322996031'],
  ['./js/donnees/pontificale.js', 'df0a968f24a3'],
  ['./js/donnees/solennelle.js', '37bc83607c32'],
  ['./js/envoi.js', '098efac0bb04'],
  ['./js/exsurge/exsurge.min.js', 'bad3530c2be5'],
  ['./js/favoris-recherche.js', '7cb296d13f1f'],
  ['./js/gregorien.js', 'e4216e24435f'],
  ['./js/gregorien/chants.js', '9b8efd3d1cd1'],
  ['./js/gregorien/prieres.js', 'aeb4d7e5c766'],
  ['./js/lecteur-polyphonique.js', '4e8f40c14475'],
  ['./js/menu.js', 'de74bc2aea58'],
  ['./js/missel.js', '175cb249599f'],
  ['./js/ordo/index-missel.js', '62da68cac7a7'],
  ['./js/ordo/ordo.js', 'd28fc23e3144'],
  ['./js/ordo/sanctoral.js', '9988afe9b4ef'],
  ['./js/plan-choeur.js', '6c1e85f45f5c'],
  ['./js/polyphonie.js', '6a8f5bf063d7'],
  ['./js/polyphonie/chants.js', '62a5c5095d41'],
  ['./js/prieres.js', '79be1e77fd66'],
  ['./js/prieres/benedictions.js', '80d8b3a84c26'],
  ['./js/prieres/communion.js', '53bb9faa0732'],
  ['./js/prieres/jour-et-annee.js', '128215ba78e3'],
  ['./js/prieres/litanies.js', '8cb4c60c1f64'],
  ['./js/prieres/penitence.js', '941625e637ad'],
  ['./js/prieres/pretre.js', 'b5eb973fbc61'],
  ['./js/prieres/prieres.js', '90e618b178c7'],
  ['./js/prieres/rosaire.js', 'd9462cb5b929'],
  ['./js/prieres/usuelles.js', '6869807a7925'],
  ['./js/proposer.js', 'f9849f7596ed'],
  ['./js/textes.js', 'adef7cefd0fd'],
  ['./js/theme.js', 'd900ddbbe55c'],
  ['./manifest.webmanifest', '3de022dce6a8'],
  ['./missel.html', '08479bb46d10'],
  ['./prieres.html', 'f42c0e07d972'],
  ['./proposer.html', '27cbc11de7b3']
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
