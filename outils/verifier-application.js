/* =========================================================================
   verifier-application.js — Contrôles de l'application web (PWA)
   -------------------------------------------------------------------------
   Appelé par outils/verifier.js :
     require('./verifier-application.js')(erreur)  → promesse d'un résumé.
   Règles : .claude/rules/application.md.

   Contrôles :
     1. sw.js à jour : la liste est recalculée en mémoire par
        outils/generer-sw.js et comparée au bloc de sw.js ;
     2. liste : chaque page publique présente, chaque fichier existant,
        aucun fichier exclu (maquettes/, references/, dist/, outils/…) ;
     3. manifeste : JSON valide, champs requis, id « /adaltaredei/ »,
        couleurs = papier du thème clair, icônes 192, 512 et 512 maskable,
        chaque fichier existant aux dimensions déclarées (en-tête PNG) ;
     4. icône d'onglet SVG à jour avec outils/icones.js ;
     5. balises d'application : chaque page publique reprend le bloc
        « DEBUT APPLICATION … FIN APPLICATION » du <head> de ceremonial.html
        et celui de son pied de page (lien « Installer l'application »),
        la balise viewport commune, sans blocage du zoom ; installer.html,
        avis de mise à jour, rechargement au changement de version et mode
        autonome présents dans js/application.js et css/commun.css ;
     6. comportement de sw.js, simulé hors du navigateur : installation
        complète sans skipWaiting(), recopie des fichiers inchangés depuis
        l'ancien cache, échec si une empreinte est fausse, activation qui
        ne supprime que les caches « adaltaredei- » d'une autre version,
        réponses seulement pour les adresses de la liste ;
     7. aucune référence d'application dans dist/ ;
     8. references/ ignoré par git (.gitignore).
   (fetch() limité à sw.js, adresses Internet, modules : contrôles communs
   de verifier.js, qui parcourt aussi sw.js et le manifeste.)
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');
var webcrypto = require('crypto').webcrypto;

var RACINE = path.join(__dirname, '..');
var generer = require('./generer-sw.js');

function lire(rel) { return fs.readFileSync(path.join(RACINE, rel), 'utf8'); }
function existe(rel) { return fs.existsSync(path.join(RACINE, rel)); }

var PAGE_REFERENCE = 'ceremonial.html';
var VIEWPORT = 'width=device-width, initial-scale=1, viewport-fit=cover';
var RX_BLOC = /<!-- DEBUT APPLICATION[^>]*-->([\s\S]*?)<!-- FIN APPLICATION -->/;

function pagesPubliques() {
  return fs.readdirSync(RACINE).filter(function (n) { return /\.html$/i.test(n); }).sort();
}

/* Dimensions d'un PNG lues dans son en-tête (bloc IHDR). */
function dimensionsPng(rel) {
  var o = fs.readFileSync(path.join(RACINE, rel));
  if (o.length < 24 || o.readUInt32BE(0) !== 0x89504e47 || o.toString('ascii', 12, 16) !== 'IHDR') return null;
  return { largeur: o.readUInt32BE(16), hauteur: o.readUInt32BE(20) };
}

module.exports = function (erreur) {
  var resume = { fichiers: 0, poids: 0, simulation: 'non faite' };

  /* ---------- 1 et 2. Liste du cache ---------- */
  var liste = generer.calculerListe();
  liste.erreurs.forEach(function (e) { erreur('Liste du cache : ' + e); });
  resume.fichiers = liste.fichiers.length;
  resume.poids = liste.poids;
  if (!existe('sw.js')) {
    erreur('sw.js introuvable');
    return Promise.resolve(resume);
  }
  var actuel = generer.blocActuel();
  if (actuel === null) erreur('sw.js : repères « DEBUT LISTE GENEREE » et « FIN LISTE GENEREE » introuvables');
  else if (actuel !== generer.blocGenere(liste.fichiers)) {
    erreur('sw.js : liste du cache périmée (un fichier du site a été créé, supprimé ou modifié). Lancer « node outils/generer-sw.js ».');
  }
  if (liste.poids > generer.SEUIL_POIDS) erreur('Liste du cache : ' + (liste.poids / 1048576).toFixed(1) + ' Mo, au-delà du seuil de 20 Mo (à réexaminer : voir .claude/rules/application.md)');

  // Contrôle indépendant du bloc écrit dans sw.js (au cas où il aurait été retouché)
  var dansSw = [];
  (actuel || '').replace(/\['\.\/([^']+)', '([0-9a-f]{12})'\]/g, function (t, rel) { dansSw.push(rel); return t; });
  dansSw.forEach(function (rel) {
    if (!existe(rel)) erreur('sw.js : fichier de la liste introuvable « ' + rel + ' »');
    generer.EXCLUS.forEach(function (e) {
      if (e.motif.test(rel)) erreur('sw.js : « ' + rel + ' » ne doit pas être en cache (' + e.raison + ')');
    });
  });
  pagesPubliques().forEach(function (p) {
    if (dansSw.indexOf(p) === -1) erreur('sw.js : la page publique « ' + p + ' » manque à la liste');
  });
  if (dansSw.indexOf('manifest.webmanifest') === -1) erreur('sw.js : le manifeste manque à la liste');

  /* ---------- 3. Manifeste ---------- */
  var manifeste = null;
  if (!existe('manifest.webmanifest')) erreur('manifest.webmanifest introuvable');
  else {
    try { manifeste = JSON.parse(lire('manifest.webmanifest')); } catch (e) { erreur('manifest.webmanifest : JSON invalide (' + e.message + ')'); }
  }
  if (manifeste) {
    ['name', 'short_name', 'lang', 'id', 'start_url', 'scope', 'display', 'background_color', 'theme_color', 'icons'].forEach(function (c) {
      if (!manifeste[c]) erreur('manifest.webmanifest : champ « ' + c + ' » manquant');
    });
    // id absolu : un id relatif se résoudrait à la racine de l'hôte, partagée avec d'autres projets
    if (manifeste.id !== '/adaltaredei/') erreur('manifest.webmanifest : « id » doit valoir « /adaltaredei/ »');
    if (manifeste.start_url !== './' || manifeste.scope !== './') erreur('manifest.webmanifest : « start_url » et « scope » doivent valoir « ./ »');
    if (manifeste.display !== 'standalone') erreur('manifest.webmanifest : « display » doit valoir « standalone »');
    var papier = (lire('css/commun.css').match(/--papier:\s*(#[0-9a-fA-F]{6})/) || [])[1];
    if (papier && (manifeste.background_color.toLowerCase() !== papier.toLowerCase() || manifeste.theme_color.toLowerCase() !== papier.toLowerCase())) {
      erreur('manifest.webmanifest : « background_color » et « theme_color » doivent valoir le papier du thème clair (' + papier + ')');
    }
    var icones = manifeste.icons || [];
    function chercher(taille, usage) {
      return icones.some(function (i) { return i.sizes === taille && (i.purpose || 'any').split(/\s+/).indexOf(usage) !== -1; });
    }
    if (!chercher('192x192', 'any')) erreur('manifest.webmanifest : icône 192 × 192 (any) manquante');
    if (!chercher('512x512', 'any')) erreur('manifest.webmanifest : icône 512 × 512 (any) manquante');
    if (!chercher('512x512', 'maskable')) erreur('manifest.webmanifest : icône 512 × 512 maskable manquante');
    icones.forEach(function (i) {
      if (!i.src || !existe(i.src)) { erreur('manifest.webmanifest : icône introuvable « ' + i.src + ' »'); return; }
      var d = dimensionsPng(i.src);
      var m = /^(\d+)x(\d+)$/.exec(i.sizes || '');
      if (!d) erreur('manifest.webmanifest : « ' + i.src + ' » n’est pas un PNG lisible');
      else if (!m || d.largeur !== +m[1] || d.hauteur !== +m[2]) erreur('manifest.webmanifest : « ' + i.src + ' » mesure ' + d.largeur + ' × ' + d.hauteur + ', déclaré « ' + i.sizes + ' »');
      if (i.type !== 'image/png') erreur('manifest.webmanifest : « ' + i.src + ' » : type « image/png » attendu');
    });
  }

  /* ---------- 4. Icône d'onglet à jour ---------- */
  try {
    var svgAttendu = require('./icones.js').svgOnglet();
    if (!existe('icones/icone.svg') || lire('icones/icone.svg').replace(/\r\n/g, '\n') !== svgAttendu) {
      erreur('icones/icone.svg ne correspond pas à la description de outils/icones.js. Lancer « node outils/icones.js ».');
    }
  } catch (e) { erreur('outils/icones.js : ' + e.message); }

  /* ---------- 5. Balises d'application des pages publiques ---------- */
  var reference = (lire(PAGE_REFERENCE).match(RX_BLOC) || [])[1];
  if (!reference) erreur(PAGE_REFERENCE + ' : bloc « DEBUT APPLICATION … FIN APPLICATION » introuvable dans <head>');
  else {
    [
      [/<link rel="icon" href="icones\/icone\.svg" type="image\/svg\+xml">/, 'icône d’onglet SVG'],
      [/<link rel="icon" href="icones\/icone-32\.png" sizes="32x32" type="image\/png">/, 'icône d’onglet 32 px'],
      [/<link rel="apple-touch-icon" href="icones\/apple-touch-icon-180\.png">/, 'icône apple-touch-icon'],
      [/<meta name="theme-color" content="#[0-9a-f]{6}" media="\(prefers-color-scheme: light\)">/, 'theme-color du thème clair'],
      [/<meta name="theme-color" content="#[0-9a-f]{6}" media="\(prefers-color-scheme: dark\)">/, 'theme-color du thème sombre'],
      [/<script src="js\/application\.js" defer><\/script>/, 'script js/application.js']
    ].forEach(function (b) { if (!b[0].test(reference)) erreur(PAGE_REFERENCE + ' : ' + b[1] + ' absent du bloc d’application'); });
    // Le lien du manifeste est ajouté par js/application.js hors file:// (sous file://, erreur de console)
    if (/rel="manifest"/.test(reference)) erreur(PAGE_REFERENCE + ' : le lien du manifeste ne doit pas être écrit dans la page (js/application.js l’ajoute hors file://)');
    if (!/lien\.rel = 'manifest';/.test(lire('js/application.js')) || lire('js/application.js').indexOf("'manifest.webmanifest'") === -1) erreur('js/application.js : ajout du lien vers manifest.webmanifest introuvable');
    var normal = function (t) { return t.replace(/\s+/g, ' ').trim(); };
    pagesPubliques().forEach(function (p) {
      var html = lire(p);
      var tete = html.split(/<\/head>/i)[0];
      var bloc = (tete.match(RX_BLOC) || [])[1];
      if (!bloc) erreur(p + ' : bloc « DEBUT APPLICATION … FIN APPLICATION » absent de <head> (le reprendre de ' + PAGE_REFERENCE + ')');
      else if (normal(bloc) !== normal(reference)) erreur(p + ' : bloc d’application différent de celui de ' + PAGE_REFERENCE);
      if (/user-scalable\s*=\s*no|maximum-scale/i.test(html)) erreur(p + ' : le zoom ne doit pas être bloqué (balise viewport)');
      if (tete.indexOf('<meta name="viewport" content="' + VIEWPORT + '">') === -1) erreur(p + ' : balise viewport attendue « ' + VIEWPORT + ' » (zones sûres)');
    });
  }

  /* ---------- 5 bis. Lien « Installer l'application » du pied de page ---------- */
  function blocPied(html) {
    var pied = (html.match(/<footer class="pied-site">([\s\S]*?)<\/footer>/) || [])[1] || '';
    return (pied.match(RX_BLOC) || [])[1];
  }
  var normal2 = function (t) { return t.replace(/\s+/g, ' ').trim(); };
  var piedReference = blocPied(lire(PAGE_REFERENCE));
  if (!piedReference) erreur(PAGE_REFERENCE + ' : bloc « DEBUT APPLICATION … FIN APPLICATION » introuvable dans le pied de page');
  else {
    if (!/<p class="lien-installer"><a href="installer\.html">Installer l’application<\/a><\/p>/.test(piedReference)) erreur(PAGE_REFERENCE + ' : lien « Installer l’application » vers installer.html absent du pied de page');
    ['proposer.html', 'signaler.html', 'a-propos.html'].forEach(function (p) {
      if (piedReference.indexOf('<a href="' + p + '">') === -1) erreur(PAGE_REFERENCE + ' : lien vers ' + p + ' absent du pied de page');
    });
    pagesPubliques().forEach(function (p) {
      var bloc = blocPied(lire(p));
      if (!bloc) erreur(p + ' : lien « Installer l’application » absent du pied de page (reprendre le bloc du pied de page de ' + PAGE_REFERENCE + ')');
      else if (normal2(bloc) !== normal2(piedReference)) erreur(p + ' : bloc d’application du pied de page différent de celui de ' + PAGE_REFERENCE);
    });
  }
  // Parties du site proposées par signaler.html : celles que le script du tableur accepte
  if (existe('signaler.html') && existe('outils/tableur-google.gs')) {
    var parties = (lire('signaler.html').match(/<option value="[^"]+"/g) || []).map(function (o) { return o.slice(15, -1); });
    var acceptees = (lire('outils/tableur-google.gs').match(/^var SECTIONS = \[(.*)\];/m) || ['', ''])[1].split(', ').map(function (t) { return t.slice(1, -1); });
    if (parties.join('|') !== acceptees.join('|')) erreur('signaler.html : parties du site différentes de SECTIONS dans outils/tableur-google.gs');
  }
  // Adresses courtes (« prieres » pour prieres.html) : un dossier du même nom prendrait leur place
  pagesPubliques().forEach(function (p) {
    if (existe(p.replace(/\.html$/i, ''))) erreur(p + ' : un dossier ou un fichier du même nom sans « .html » empêcherait son adresse courte');
  });
  if (!existe('installer.html')) erreur('installer.html introuvable (page d’aide à l’installation)');
  else {
    var aide = lire('installer.html');
    if (!/<p id="installation-directe"[^>]*\shidden>/.test(aide) || aide.indexOf('id="bouton-installer"') === -1) erreur('installer.html : bouton « Installer l’application » absent ou affiché d’emblée (il ne paraît que sur beforeinstallprompt)');
  }
  var codeApp = lire('js/application.js');
  [
    ['beforeinstallprompt', 'bouton d’installation (beforeinstallprompt)'],
    ["setAttribute('role', 'status')", 'zone d’avis role="status"'],
    ['Une nouvelle version du site est disponible.', 'texte de l’avis de mise à jour'],
    ["postMessage('activer')", 'bouton « Recharger » (message « activer »)'],
    ["'controllerchange'", 'rechargement au changement de version'],
    ["classList.add('mode-autonome')", 'classe du mode autonome']
  ].forEach(function (m) { if (codeApp.indexOf(m[0]) === -1) erreur('js/application.js : ' + m[1] + ' introuvable'); });
  if (/\.focus\(/.test(codeApp)) erreur('js/application.js : l’avis de mise à jour ne doit pas déplacer le focus');
  var cssCommun = lire('css/commun.css');
  if (cssCommun.indexOf('.mode-autonome .lien-installer { display: none; }') === -1 || !/@media \(display-mode: standalone\)\s*\{\s*\.lien-installer \{ display: none; \}/.test(cssCommun)) erreur('css/commun.css : le lien « Installer l’application » doit être masqué en mode autonome');
  if (!/safe-area-inset-left/.test(cssCommun)) erreur('css/commun.css : marges des zones sûres (env(safe-area-inset-*)) absentes');

  /* ---------- 7. dist/ sans référence d'application ---------- */
  fs.readdirSync(path.join(RACINE, 'dist')).filter(function (n) { return /\.html$/.test(n); }).forEach(function (n) {
    var t = lire('dist/' + n);
    ['manifest.webmanifest', 'js/application.js', 'serviceWorker', 'sw.js', 'DEBUT APPLICATION', 'theme-color', 'apple-touch-icon', 'icones/', 'installer.html', 'proposer.html', 'signaler.html', 'a-propos.html', 'js/envoi.js', 'ADRESSE_TABLEUR'].forEach(function (motif) {
      if (t.indexOf(motif) !== -1) erreur('dist/' + n + ' : référence d’application « ' + motif + ' » (relancer node outils/assembler.js)');
    });
  });

  /* ---------- 8. references/ ignoré par git ---------- */
  var ignore = existe('.gitignore') ? lire('.gitignore').split(/\r?\n/).map(function (l) { return l.trim(); }) : [];
  if (ignore.indexOf('references/') === -1 && ignore.indexOf('/references/') === -1) erreur('.gitignore : « references/ » manquant (images de référence jamais publiées)');

  /* ---------- 6. Comportement de sw.js (simulation) ---------- */
  if (actuel === null || dansSw.length === 0) return Promise.resolve(resume);
  // La simulation joue le code de sw.js avec la liste recalculée en mémoire :
  // elle teste le comportement même si la liste écrite est périmée.
  var codeSw = lire('sw.js').replace(/\r\n/g, '\n').replace(actuel, function () { return generer.blocGenere(liste.fichiers); });
  var aJour = liste.fichiers.map(function (f) { return f[0].slice(2); });
  return simulerSw(erreur, aJour, codeSw).then(function (texte) { resume.simulation = texte; return resume; },
    function (e) { erreur('sw.js, simulation : exception « ' + e.message + ' »'); return resume; });
};


/* Charge sw.js dans un bac à sable qui imite le navigateur (caches, fetch,
   événements) et joue une installation, une mise à jour, une activation et
   des requêtes. */
async function simulerSw(erreur, dansSw, codeSw) {
  var BASE = 'https://exemple.test/adaltaredei/';
  var stockage = {};          // nom de cache → Map(adresse → Response)
  var ecouteurs = {};
  var telecharges = [];
  var supprimes = [];
  var skip = 0;
  var fausse = null;          // adresse dont le serveur renvoie un contenu inattendu

  var faussesCaches = {
    keys: async function () { return Object.keys(stockage); },
    open: async function (nom) {
      var m = stockage[nom] || (stockage[nom] = new Map());
      return {
        match: async function (a) { return m.has(a) ? m.get(a).clone() : undefined; },
        put: async function (a, r) { m.set(a, r); }
      };
    },
    delete: async function (nom) { supprimes.push(nom); var ok = !!stockage[nom]; delete stockage[nom]; return ok; }
  };
  function contenu(adresse) {
    var rel = adresse.slice(BASE.length);
    if (adresse === fausse) return new Response('contenu inattendu');
    if (adresse.indexOf(BASE) !== 0 || !rel || !existe(rel) || fs.statSync(path.join(RACINE, rel)).isDirectory()) return new Response('Introuvable', { status: 404 });
    return new Response(generer.contenuPublie(rel));
  }
  var bac = vm.createContext({
    self: {
      location: { href: BASE + 'sw.js' },
      addEventListener: function (type, f) { ecouteurs[type] = f; },
      skipWaiting: function () { skip++; return Promise.resolve(); }
    },
    caches: faussesCaches,
    crypto: webcrypto,
    fetch: async function (adresse, options) {
      telecharges.push({ adresse: String(adresse), options: options || {} });
      return contenu(String(adresse));
    },
    URL: URL, Response: Response, Promise: Promise, console: console
  });
  vm.runInContext(codeSw, bac, { filename: 'sw.js' });
  var NOM = 'adaltaredei-' + vm.runInContext('VERSION', bac);

  ['install', 'activate', 'fetch', 'message'].forEach(function (t) { if (!ecouteurs[t]) erreur('sw.js : aucun écouteur « ' + t + ' »'); });
  if (!ecouteurs.install || !ecouteurs.activate || !ecouteurs.fetch) return 'incomplète';

  function jouer(type, donnees) {
    var promesse = null;
    var ev = Object.assign({ waitUntil: function (p) { promesse = p; } }, donnees || {});
    ecouteurs[type](ev);
    return promesse || Promise.resolve();
  }
  var adresses = dansSw.map(function (r) { return BASE + r; });

  // a. Première installation : tout est téléchargé, sans le cache HTTP, et rien ne s'active seul.
  await jouer('install');
  var cache = stockage[NOM];
  adresses.forEach(function (a) { if (!cache || !cache.has(a)) erreur('sw.js, installation : « ' + a.slice(BASE.length) + ' » absent du cache ' + NOM); });
  if (telecharges.length !== adresses.length) erreur('sw.js, installation : ' + telecharges.length + ' téléchargements pour ' + adresses.length + ' fichiers');
  if (telecharges.some(function (t) { return t.options.cache !== 'reload'; })) erreur('sw.js, installation : téléchargement sans « cache: \'reload\' »');
  if (skip) erreur('sw.js : skipWaiting() appelé pendant l’installation (deux versions mêlées)');

  // b. Mise à jour : l'ancien cache contient tout, un fichier modifié depuis ; seul celui-ci est retéléchargé.
  var modifie = adresses[0];
  stockage['adaltaredei-ancienne'] = new Map(cache);
  stockage['adaltaredei-ancienne'].set(modifie, new Response('ancienne version'));
  stockage['autre-projet-v1'] = new Map([['https://exemple.test/autre/index.html', new Response('autre')]]);
  delete stockage[NOM];
  telecharges = [];
  await jouer('install');
  if (telecharges.length !== 1 || telecharges[0].adresse !== modifie) {
    erreur('sw.js, mise à jour : ' + telecharges.length + ' fichier(s) retéléchargé(s) au lieu du seul fichier modifié');
  }

  // c. Empreinte fausse : l'installation échoue.
  delete stockage[NOM];
  fausse = modifie;   // fichier qui doit être téléchargé (l'ancien cache a une autre empreinte)
  var echec = false;
  try { await jouer('install'); } catch (e) { echec = true; }
  if (!echec) erreur('sw.js : installation réussie malgré une empreinte fausse');
  fausse = null;

  // d. Activation : seuls les caches « adaltaredei- » d'une autre version disparaissent.
  await jouer('install');
  supprimes = [];
  await jouer('activate');
  if (supprimes.indexOf('autre-projet-v1') !== -1 || !stockage['autre-projet-v1']) erreur('sw.js, activation : cache d’un autre projet supprimé');
  if (stockage['adaltaredei-ancienne']) erreur('sw.js, activation : ancien cache « adaltaredei- » conservé');
  if (!stockage[NOM]) erreur('sw.js, activation : cache de la version en service supprimé');

  // e. Requêtes : réponse pour la liste seulement.
  function repond(url, methode) {
    var appele = null;
    ecouteurs.fetch({ request: { url: url, method: methode || 'GET' }, respondWith: function (p) { appele = p; } });
    return appele;
  }
  var cas = [
    [BASE, true, 'la portée seule (index.html)'],
    [BASE + 'index.html?source=pwa', true, 'une page avec paramètres'],
    [BASE + 'prieres', true, 'une page à son adresse courte'],
    [BASE + 'missel?source=pwa#messe', true, 'une adresse courte avec paramètres et ancre'],
    [BASE + 'prieres/', false, 'une adresse courte suivie d’une barre'],
    [BASE + 'inconnue', false, 'une page qui n’existe pas'],
    [BASE + 'ceremonial.html#partie-offertoire', true, 'une page avec ancre'],
    [BASE + 'README.md', false, 'un fichier hors liste'],
    [BASE + 'dist/messe-tridentine.html', false, 'le fichier unique'],
    ['https://autre.test/adaltaredei/index.html', false, 'un autre hôte'],
    ['https://exemple.test/autre/index.html', false, 'un autre projet du même hôte']
  ];
  for (var i = 0; i < cas.length; i++) {
    var p = repond(cas[i][0]);
    if (!!p !== cas[i][1]) erreur('sw.js, requêtes : ' + cas[i][2] + (cas[i][1] ? ' devrait être servi par le cache' : ' ne doit pas être intercepté'));
    if (p) {
      var r = await p;
      if (!r || r.status !== 200) erreur('sw.js, requêtes : ' + cas[i][2] + ' : réponse invalide');
    }
  }
  if (repond(BASE + 'index.html', 'POST')) erreur('sw.js, requêtes : une requête POST ne doit pas être interceptée');
  // Repli : fichier de la liste absent du cache → redemandé au site
  stockage[NOM].delete(adresses[0]);
  telecharges = [];
  var repli = repond(adresses[0]);
  if (repli) await repli;
  if (telecharges.length !== 1) erreur('sw.js, requêtes : fichier absent du cache non redemandé au site');

  // f. « Recharger » : message « activer »
  if (ecouteurs.message) {
    ecouteurs.message({ data: 'activer' });
    if (skip !== 1) erreur('sw.js : le message « activer » doit appeler skipWaiting()');
  }
  return 'installation, mise à jour (1 fichier retéléchargé sur ' + adresses.length + '), empreinte fausse refusée, activation, ' + (cas.length + 2) + ' requêtes';
}
