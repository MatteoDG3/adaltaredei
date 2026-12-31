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
      dans la liste (« prieres » valant « prieres.html ») reçoit la réponse
      du cache ; si le fichier y manque, il
      est redemandé au site. Toute autre requête suit son cours normal.

   Ce fichier est le seul du site à appeler fetch(), et seulement pour
   demander au site les fichiers de sa propre liste.
   ========================================================================= */

'use strict';

// DEBUT LISTE GENEREE — ne pas modifier à la main : node outils/generer-sw.js
const VERSION = '992ca8fc6e3a';
const FICHIERS = [
  ['./a-propos.html', 'db46366094d7'],
  ['./ceremonial.html', '81a747ebfbf3'],
  ['./chants.html', '1300db33fed0'],
  ['./css/accueil.css', 'f46af8c319d3'],
  ['./css/ceremonial.css', '107e2ffb1c3d'],
  ['./css/chants.css', 'a2eb5fdd9fba'],
  ['./css/commun.css', 'ae118133d7d2'],
  ['./css/gregorien.css', '9b69e9415f94'],
  ['./css/imprimer.css', 'ce90c08b5bb0'],
  ['./css/installer.css', '07e1f6c54f84'],
  ['./css/missel.css', '0470ee19d6cc'],
  ['./css/ordo.css', '901c9e0de2ac'],
  ['./css/polyphonie.css', 'b8032350dd8f'],
  ['./css/prieres.css', '35edb780224d'],
  ['./css/proposer.css', '38b26ae8548a'],
  ['./css/reponses.css', '63b29895e5ea'],
  ['./fonts/eb-garamond-demi-gras.woff2', '2cd4794f6601'],
  ['./fonts/eb-garamond-italique.woff2', '082012d1050b'],
  ['./fonts/eb-garamond-romain.woff2', 'd92a036bd165'],
  ['./icones/apple-touch-icon-180.png', '72e05c892895'],
  ['./icones/icone-192.png', '4d528b676df4'],
  ['./icones/icone-32.png', '2c706768408d'],
  ['./icones/icone-512.png', '703277c7a0eb'],
  ['./icones/icone-maskable-512.png', 'e46aef331c22'],
  ['./icones/icone.svg', '0d4651ffbb1d'],
  ['./index.html', '661bc2a8cc41'],
  ['./installer.html', '44c769572d5c'],
  ['./js/abcjs/abcjs-basic-min.js', '3fcddd048a86'],
  ['./js/app.js', '255287200c88'],
  ['./js/application.js', '3cb7ee8225f8'],
  ['./js/chant-player.js', 'fab5852e9d2d'],
  ['./js/chants.js', 'a339f24b1f21'],
  ['./js/chants/autres.js', 'f89e6f3f898a'],
  ['./js/chants/chants.js', 'c7aa05f54d26'],
  ['./js/chants/ecoute.js', '183bde70881e'],
  ['./js/chants/gregoriens.js', 'd101311c026e'],
  ['./js/chants/kyriale.js', '1296de12abdd'],
  ['./js/chants/paroles.js', 'b86ae18173d4'],
  ['./js/donnees-missel/conclusions.js', '9af893a6e2a5'],
  ['./js/donnees-missel/ordinaire.js', '7db9bdd2cdd9'],
  ['./js/donnees-missel/prefaces.js', '726ccc4bf3b3'],
  ['./js/donnees-missel/propre-communs.js', '917edc5db2ec'],
  ['./js/donnees-missel/propre-defunts.js', '010c8cd708ea'],
  ['./js/donnees-missel/propre-france.js', '506f1d1f3f02'],
  ['./js/donnees-missel/propre-saints-aout.js', '7e9a31a4c6e0'],
  ['./js/donnees-missel/propre-saints-decembre.js', '7f1290395bf4'],
  ['./js/donnees-missel/propre-saints-janvier.js', '572c10bbfe7d'],
  ['./js/donnees-missel/propre-saints-novembre.js', '29c97964227b'],
  ['./js/donnees-missel/propre-saints-septembre.js', 'b37569fa135c'],
  ['./js/donnees-missel/propre-temps-apres-epiphanie.js', '679ad7a853f5'],
  ['./js/donnees-missel/propre-temps-avent.js', '343a09c4c886'],
  ['./js/donnees-missel/propre-temps-careme.js', '0887aea31228'],
  ['./js/donnees-missel/propre-temps-noel.js', '2a290be19208'],
  ['./js/donnees-missel/propre-temps-septuagesime.js', 'f859ef2ec0ea'],
  ['./js/donnees-missel/propre-votives.js', 'f71c9f1a49a3'],
  ['./js/donnees-missel/propre.js', 'f251f7720c5b'],
  ['./js/donnees/aspersion.js', 'cb8ff18ad379'],
  ['./js/donnees/basse.js', '84c1cfa82c83'],
  ['./js/donnees/chantee.js', 'ecf700be2ac6'],
  ['./js/donnees/commun.js', '6538d569e67c'],
  ['./js/donnees/pontificale.js', '9961a2602097'],
  ['./js/donnees/solennelle.js', '57d7f7e46688'],
  ['./js/envoi.js', '0f1794605ac7'],
  ['./js/exsurge/exsurge.min.js', 'bad3530c2be5'],
  ['./js/favoris-recherche.js', '7cb296d13f1f'],
  ['./js/fiche-messe.js', 'b5ae0d382e1e'],
  ['./js/gregorien.js', '9c3229aea953'],
  ['./js/gregorien/chants.js', '7cdae2db6a92'],
  ['./js/gregorien/missel.js', '57df17e66814'],
  ['./js/gregorien/prieres.js', 'ffd60be4b86b'],
  ['./js/imprimer.js', '71be4ebd744a'],
  ['./js/lecteur-polyphonique.js', '37c4c90b57ea'],
  ['./js/menu.js', 'de74bc2aea58'],
  ['./js/messe-du-jour.js', '761248f3a004'],
  ['./js/missel.js', '17b68158538e'],
  ['./js/ordo/index-missel.js', '6e463f14d8ff'],
  ['./js/ordo/ordo.js', 'c2d6c57c4615'],
  ['./js/ordo/sanctoral.js', '9988afe9b4ef'],
  ['./js/plan-choeur.js', '6c1e85f45f5c'],
  ['./js/polyphonie.js', 'f21705b07825'],
  ['./js/polyphonie/chants.js', '5929acfbdfc8'],
  ['./js/prieres.js', 'a28876c14951'],
  ['./js/prieres/benedictions.js', '80d8b3a84c26'],
  ['./js/prieres/communion.js', 'd28f870e76bf'],
  ['./js/prieres/jour-et-annee.js', '128215ba78e3'],
  ['./js/prieres/litanies.js', 'ba4b99f8b8f3'],
  ['./js/prieres/penitence.js', '941625e637ad'],
  ['./js/prieres/pretre.js', '5731859141f9'],
  ['./js/prieres/prieres.js', '300152669866'],
  ['./js/prieres/rosaire.js', '4c687ea184b7'],
  ['./js/prieres/usuelles.js', 'a9dc52f274b5'],
  ['./js/proposer.js', '781b8a318394'],
  ['./js/reponses-derouler.js', '023c70d87c35'],
  ['./js/reponses-exercice.js', 'c6a1ca6cb79d'],
  ['./js/reponses.js', '02f51a429f75'],
  ['./js/textes.js', '085c20281230'],
  ['./js/theme.js', 'd900ddbbe55c'],
  ['./manifest.webmanifest', '3de022dce6a8'],
  ['./missel.html', '1e9fa2bf4a5d'],
  ['./prieres.html', '010d9b59dfb6'],
  ['./proposer.html', 'abb21ba21805'],
  ['./reponses.html', '2d16acbc034e'],
  ['./signaler.html', 'e218370cb2dc']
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
   (…/adaltaredei/) vaut index.html, et l'adresse courte d'une page
   (…/prieres) vaut son fichier (prieres.html), comme sur GitHub Pages. */
function adresseDansListe(url) {
  const u = new URL(url);
  u.search = '';
  u.hash = '';
  let adresse = u.href;
  if (adresse === BASE) adresse = BASE + 'index.html';
  else if (!EMPREINTES[adresse]) adresse += '.html';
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
