/* =========================================================================
   verifier-missel.js — Contrôles du Missel (js/donnees-missel/)
   -------------------------------------------------------------------------
   Appelé par outils/verifier.js ; peut aussi se lancer seul :
       node outils/verifier-missel.js

   Contrôle :
     1. les parties : identifiant unique, titres latin et français, ordre
        conforme au plan de SOURCES-MISSEL.md (partie 6) ;
     2. les éléments : champs connus, valeurs permises (type, qui, formes,
        voix, niveau, origine_texte), latin et français de chaque texte,
        aucun texte dans un élément « propre », liens existants ;
     3. chaque forme de messe (basse, chantée, solennelle) : toutes les
        parties des phases livrées sont présentes et ont du contenu ;
        les parties des phases à venir donnent un avertissement ;
     4. les points « à vérifier » : chaque élément a_verifier renvoie à un
        point M ouvert de A_VERIFIER.md, et chaque point M ouvert est employé
        (sinon avertissement : il peut concerner une phase à venir) ;
     5. SOURCES-MISSEL.md : chaque texte rédigé (origine_texte « claude »)
        est dans la liste de la partie 10, chaque texte révisé (revise) dans
        le tableau de la partie 9 ;
     6. les préfaces : champs, origine ; une préface propre à la France a
        le niveau a_verifier et un point M, ou bien une note et une réponse
        dans les points résolus du Missel (« preface-<id> ») ;
     7. aucun fichier de sources/ n'est suivi par git ;
     8. le propre (voir verifierPropre, en fin de fichier) : fichiers chargés
        et réunis, codes uniques et donnés par l'Ordo, champs et valeurs,
        latin et français, renvois existants et sans boucle, conclusions,
        préfaces, pièces obligatoires, lots livrés complets, index de l'Ordo
        à jour, aucun texte du Missel sur l'accueil ;
     9. la messe du jour (voir verifierMesseDuJour) : la suite de la messe,
        composée pour chaque jour de 2024 à 2035 et chaque forme.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');
var childProcess = require('child_process');

/* Dernière phase livrée : les parties du plan jusqu'à cette phase doivent exister */
var PHASE_LIVREE = 5;

var TYPES = ['texte', 'rubrique', 'propre', 'renvoi'];
var QUI = ['pretre', 'diacre', 'sous_diacre', 'servant', 'peuple', 'choeur', 'tous'];
var FORMES = ['basse', 'chantee', 'solennelle'];
var VOIX = ['haute', 'basse', 'secret', 'chante'];
var NIVEAUX = ['rubrique', 'usage_courant', 'a_verifier'];
var ORIGINES_TEXTE = ['source', 'claude'];
var ORIGINES_PREFACE = ['missel_1962', 'propre_france'];
var SIGNES = ['versicule', 'repons'];
var CHAMPS_PARTIE = ['id', 'jour', 'section', 'la', 'fr', 'reference', 'elements'];
var CHAMPS_ELEMENT = ['id', 'type', 'qui', 'signe', 'la', 'fr', 'formes', 'voix', 'niveau', 'ref', 'origine_texte', 'revise', 'note', 'lien', 'jour', 'fr_jour', 'fr_defunts'];
var CHAMPS_PREFACE = ['id', 'la', 'fr', 'origine', 'origine_texte', 'niveau', 'ref', 'note', 'revise', 'texte_la', 'texte_fr'];

/* Parties qui ne concernent que certaines formes de messe */
var FORMES_DE_PARTIE = {
  'ordinaire-aspersion': ['chantee', 'solennelle'],
  'ordinaire-encensement': ['chantee', 'solennelle'],
  'ordinaire-prieres-leonines': ['basse']
};

/* codesOrdo : tous les codes de messe que l'Ordo peut donner
   (outils/verifier-ordo.js) ; facultatif. */
module.exports = function (erreur, avertir, codesOrdo) {
  avertir = avertir || function () {};
  var RACINE = path.join(__dirname, '..');
  function lire(rel) { return fs.readFileSync(path.join(RACINE, rel), 'utf8').replace(/\r\n/g, '\n'); }

  /* Chargement des données, comme dans la page */
  var ctx = {};
  vm.createContext(ctx);
  ['js/donnees-missel/ordinaire.js', 'js/donnees-missel/prefaces.js'].forEach(function (f) {
    try { vm.runInContext(fs.readFileSync(path.join(RACINE, f), 'utf8'), ctx, { filename: f }); }
    catch (e) { erreur('Missel : chargement de ' + f + ' : ' + e.message); }
  });
  var PARTIES = ctx.MISSEL_ORDINAIRE, PREFACES = ctx.MISSEL_PREFACES;
  if (!Array.isArray(PARTIES)) { erreur('Missel : MISSEL_ORDINAIRE doit être une liste'); return { parties: 0, elements: 0 }; }
  if (!Array.isArray(PREFACES)) { erreur('Missel : MISSEL_PREFACES doit être une liste'); PREFACES = []; }

  var sources = lire('SOURCES-MISSEL.md');
  var aVerifier = lire('A_VERIFIER.md');

  /* Une partie de SOURCES-MISSEL.md, par son titre « ## n. … » */
  function partieDuDocument(numero) {
    var m = new RegExp('^## ' + numero + '\\.[^\\n]*\\n([\\s\\S]*?)(?=^## |$(?![\\s\\S]))', 'm').exec(sources);
    return m ? m[1] : '';
  }

  /* Plan des parties (partie 6) : identifiant et phase */
  var plan = [];
  partieDuDocument(6).replace(/^\| `(ordinaire-[a-z0-9-]+)` \|.*\| ([0-9][^|]*) \|$/gm, function (t, id, phase) {
    plan.push({ id: id, phase: parseInt(phase, 10) });
    return t;
  });
  if (!plan.length) erreur('Missel : plan des parties introuvable dans SOURCES-MISSEL.md (partie 6)');
  var rangPlan = {};
  plan.forEach(function (p, i) { rangPlan[p.id] = i; });

  /* Identifiants cités dans le tableau des révisions (9) et la liste des textes rédigés (10) */
  function idsCites(texte) {
    var ids = {};
    texte.replace(/^\| (?:R\d+ \| )?`([a-z0-9-]+)` \|/gm, function (t, id) { ids[id] = true; return t; });
    return ids;
  }
  var idsRevises = idsCites(partieDuDocument(9));
  var idsRediges = idsCites(partieDuDocument(10));

  /* Points résolus du Missel */
  var pointsResolus = (aVerifier.split(/^## Points résolus du Missel.*$/m)[1] || '').split(/^## /m)[0];

  /* Points M ouverts (avant « ## Points résolus ») */
  var ouverts = {};
  (aVerifier.split(/^## Points résolus/m)[0].match(/^\| (M\d{2}) \|/gm) || []).forEach(function (s) {
    ouverts[s.replace(/[|\s]/g, '')] = false;
  });
  function employerPoint(ref, ou) {
    if (!/^M\d{2}$/.test(ref || '')) erreur(ou + ' : niveau a_verifier sans point M valable (ref)');
    else if (!(ref in ouverts)) erreur(ou + ' : point ' + ref + ' absent des points ouverts de A_VERIFIER.md');
    else ouverts[ref] = true;
  }

  /* Valeur simple, liste ou objet par forme */
  function valeursParForme(valeur, ou, champ, permises, formes) {
    if (valeur && typeof valeur === 'object' && !Array.isArray(valeur)) {
      Object.keys(valeur).forEach(function (f) { if (FORMES.indexOf(f) === -1) erreur(ou + ' : ' + champ + ' : forme inconnue « ' + f + ' »'); });
      (formes || FORMES).forEach(function (f) {
        if (valeur[f] === undefined) erreur(ou + ' : ' + champ + ' sans valeur pour la forme « ' + f + ' »');
        else valeursParForme(valeur[f], ou, champ, permises);
      });
      return;
    }
    (Array.isArray(valeur) ? valeur : [valeur]).forEach(function (v) {
      if (permises.indexOf(v) === -1) erreur(ou + ' : ' + champ + ' invalide « ' + v + ' »');
    });
  }

  /* ---- 1 et 2. Parties et éléments ---- */
  var idsParties = {}, idsElements = {}, nbElements = 0, rangPrecedent = -1;
  PARTIES.forEach(function (partie, ip) {
    var ou = 'Missel, partie ' + (partie.id || '#' + (ip + 1));
    Object.keys(partie).forEach(function (k) { if (CHAMPS_PARTIE.indexOf(k) === -1) erreur(ou + ' : champ inconnu « ' + k + ' »'); });
    if (!/^ordinaire-[a-z0-9-]+$/.test(partie.id || '')) erreur(ou + ' : identifiant invalide (attendu « ordinaire-… »)');
    if (idsParties[partie.id]) erreur(ou + ' : identifiant en double');
    idsParties[partie.id] = true;
    if (!partie.la || !partie.fr) erreur(ou + ' : titre latin ou français manquant');
    if (!partie.section) erreur(ou + ' : section manquante');
    if (!(partie.id in rangPlan)) erreur(ou + ' : partie absente du plan de SOURCES-MISSEL.md');
    else {
      if (rangPlan[partie.id] < rangPrecedent) erreur(ou + ' : ordre différent de celui du plan');
      rangPrecedent = rangPlan[partie.id];
    }
    if (!Array.isArray(partie.elements) || !partie.elements.length) { erreur(ou + ' : aucun élément'); return; }

    partie.elements.forEach(function (el, ie) {
      nbElements++;
      var oe = ou + ', élément ' + (el.id || '#' + (ie + 1));
      Object.keys(el).forEach(function (k) { if (CHAMPS_ELEMENT.indexOf(k) === -1) erreur(oe + ' : champ inconnu « ' + k + ' »'); });
      if (TYPES.indexOf(el.type) === -1) erreur(oe + ' : type invalide « ' + el.type + ' »');
      if (!Array.isArray(el.formes) || !el.formes.length) erreur(oe + ' : formes manquantes');
      else el.formes.forEach(function (f) { if (FORMES.indexOf(f) === -1) erreur(oe + ' : forme invalide « ' + f + ' »'); });
      if (el.id !== undefined) {
        if (!/^[a-z0-9-]+$/.test(el.id)) erreur(oe + ' : identifiant invalide');
        if (idsElements[el.id]) erreur(oe + ' : identifiant d’élément en double');
        idsElements[el.id] = el;
      }
      if (el.niveau !== undefined && NIVEAUX.indexOf(el.niveau) === -1) erreur(oe + ' : niveau invalide « ' + el.niveau + ' »');
      if (el.niveau === 'a_verifier') employerPoint(el.ref, oe);
      else if (el.ref !== undefined) erreur(oe + ' : ref sans niveau a_verifier');
      if (el.signe !== undefined && SIGNES.indexOf(el.signe) === -1) erreur(oe + ' : signe invalide « ' + el.signe + ' »');
      if (el.revise !== undefined && typeof el.revise !== 'boolean') erreur(oe + ' : revise doit valoir true ou false');

      if (el.type === 'texte' || el.type === 'renvoi') {
        if (!el.id) erreur(oe + ' : un texte doit avoir un identifiant');
        if (!el.la || !String(el.la).trim()) erreur(oe + ' : latin vide');
        if (!el.fr || !String(el.fr).trim()) erreur(oe + ' : français vide');
        if (!el.niveau) erreur(oe + ' : niveau manquant');
        if (el.qui === undefined) erreur(oe + ' : qui manquant');
        else valeursParForme(el.qui, oe, 'qui', QUI, el.formes);
        if (el.voix === undefined) erreur(oe + ' : voix manquante');
        else valeursParForme(el.voix, oe, 'voix', VOIX, el.formes);
        if (ORIGINES_TEXTE.indexOf(el.origine_texte) === -1) erreur(oe + ' : origine_texte invalide « ' + el.origine_texte + ' »');
        if (el.origine_texte === 'claude' && !idsRediges[el.id]) erreur(oe + ' : texte rédigé absent de la liste de SOURCES-MISSEL.md (partie 10)');
        if (el.revise && !idsRevises[el.id]) erreur(oe + ' : texte révisé absent du tableau des révisions de SOURCES-MISSEL.md (partie 9)');
        if (el.revise && el.origine_texte === 'claude') erreur(oe + ' : un texte rédigé ne peut pas être « révisé »');
        if (/[✠✛]/.test(el.la + el.fr)) erreur(oe + ' : croix à écrire « + » (la police n’a pas ce signe)');
      } else if (el.type === 'rubrique') {
        if (!el.fr) erreur(oe + ' : rubrique vide');
        if (el.la !== undefined) erreur(oe + ' : une rubrique n’a pas de latin');
        if (el.origine_texte !== undefined || el.revise !== undefined) erreur(oe + ' : une rubrique n’a ni origine_texte ni revise');
        if (el.lien) {
          var cible = String(el.lien.href || '').split('#')[0];
          if (!el.lien.texte || !cible || !fs.existsSync(path.join(RACINE, cible))) erreur(oe + ' : lien invalide « ' + el.lien.href + ' »');
        }
      } else if (el.type === 'propre') {
        if (el.la !== undefined) erreur(oe + ' : un emplacement du propre ne contient pas de latin');
        if (!/^[^.:;]{3,40} du jour$/.test(el.fr || '')) erreur(oe + ' : un emplacement du propre ne contient que son étiquette (« … du jour »)');
        if (!new RegExp("'" + el.fr + "': '[a-z]+'").test(lire('js/missel.js'))) erreur(oe + ' : « ' + el.fr + ' » n’a pas de pièce dans PIECE_DE_L_ORDINAIRE (js/missel.js)');
        if (el.origine_texte !== undefined || el.revise !== undefined || el.note !== undefined) erreur(oe + ' : un emplacement du propre ne contient pas de texte');
        if (el.qui !== undefined) valeursParForme(el.qui, oe, 'qui', QUI, el.formes);
      }
    });
  });

  /* ---- 3. Chaque forme de messe donne une messe complète ---- */
  var aVenir = {};
  FORMES.forEach(function (forme) {
    plan.forEach(function (p) {
      if (FORMES_DE_PARTIE[p.id] && FORMES_DE_PARTIE[p.id].indexOf(forme) === -1) return;
      var partie = PARTIES.filter(function (x) { return x.id === p.id; })[0];
      var visibles = partie ? partie.elements.filter(function (el) { return (el.formes || []).indexOf(forme) !== -1; }) : [];
      if (visibles.length) return;
      if (p.phase <= PHASE_LIVREE) erreur('Missel, ' + forme + ' : partie « ' + p.id + ' » ' + (partie ? 'sans contenu pour cette forme' : 'manquante'));
      else aVenir[p.id] = true;
    });
  });
  var nbAVenir = Object.keys(aVenir).length;
  if (nbAVenir) avertir('Missel : ' + nbAVenir + ' partie(s) des phases à venir, pas encore écrite(s).');

  /* ---- 6. Préfaces ---- */
  var idsPrefaces = {};
  PREFACES.forEach(function (p, i) {
    var ou = 'Missel, préface ' + (p.id || '#' + (i + 1));
    Object.keys(p).forEach(function (k) { if (CHAMPS_PREFACE.indexOf(k) === -1) erreur(ou + ' : champ inconnu « ' + k + ' »'); });
    if (!/^[a-z0-9-]+$/.test(p.id || '')) erreur(ou + ' : identifiant invalide');
    if (idsPrefaces[p.id]) erreur(ou + ' : identifiant en double');
    idsPrefaces[p.id] = true;
    if (!p.la || !p.fr) erreur(ou + ' : titre latin ou français manquant');
    if (!p.texte_la || !p.texte_fr) erreur(ou + ' : texte latin ou français manquant');
    if (ORIGINES_PREFACE.indexOf(p.origine) === -1) erreur(ou + ' : origine invalide « ' + p.origine + ' »');
    if (ORIGINES_TEXTE.indexOf(p.origine_texte) === -1) erreur(ou + ' : origine_texte invalide « ' + p.origine_texte + ' »');
    if (NIVEAUX.indexOf(p.niveau) === -1) erreur(ou + ' : niveau invalide « ' + p.niveau + ' »');
    if (p.origine === 'propre_france' && p.niveau !== 'a_verifier') {
      if (pointsResolus.indexOf('`preface-' + p.id + '`') === -1) erreur(ou + ' : une préface propre à la France est « à vérifier » tant que « preface-' + p.id + ' » n’est pas dans les points résolus du Missel (A_VERIFIER.md)');
      if (!p.note) erreur(ou + ' : une préface propre à la France a une note qui le dit');
    }
    if (p.niveau === 'a_verifier') employerPoint(p.ref, ou);
    if (p.revise !== undefined && p.revise !== true) erreur(ou + ' : revise doit valoir true');
    if (p.revise && !idsRevises['preface-' + p.id]) erreur(ou + ' : préface révisée absente du tableau des révisions de SOURCES-MISSEL.md (partie 9, « preface-' + p.id + ' »)');
    if (p.revise && p.origine_texte === 'claude') erreur(ou + ' : une préface rédigée ne peut pas être « révisée »');
    if (/[✠✛]/.test((p.texte_la || '') + (p.texte_fr || ''))) erreur(ou + ' : croix à écrire « + »');
    if (p.origine_texte === 'claude' && !idsRediges['preface-' + p.id]) erreur(ou + ' : préface rédigée absente de la liste de SOURCES-MISSEL.md (partie 10, « preface-' + p.id + ' »)');
  });

  /* ---- 8. Propre de la messe ---- */
  var resultatPropre = verifierPropre(erreur, avertir, codesOrdo, employerPoint, ouverts, idsPrefaces, lire, RACINE);

  /* ---- 9. Messe du jour ---- */
  verifierMesseDuJour(erreur);

  /* ---- 4. Points M ouverts non employés ---- */
  Object.keys(ouverts).forEach(function (m) {
    if (!ouverts[m] && !resultatPropre.prefacesEmployees[m]) avertir('Point ouvert ' + m + ' : aucun élément du Missel n’y renvoie (il peut concerner une phase à venir).');
  });

  /* ---- 5. Lignes de SOURCES-MISSEL.md sans élément correspondant ---- */
  Object.keys(idsRevises).concat(Object.keys(idsRediges)).forEach(function (id) {
    if (!idsElements[id] && !idsPrefaces[id.replace(/^preface-/, '')]) {
      avertir('SOURCES-MISSEL.md cite « ' + id + ' », qui n’existe pas encore dans les données (phase à venir).');
    }
  });

  /* ---- 7. Aucun fichier de sources/ suivi par git ---- */
  try {
    var suivis = childProcess.execSync('git ls-files sources', { cwd: RACINE, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    if (suivis) erreur('Missel : des fichiers de sources/ sont suivis par git (' + suivis.split('\n').length + ') : la source ne doit pas être publiée');
  } catch (e) {
    avertir('Missel : git indisponible, suivi de sources/ non contrôlé.');
  }

  return { parties: PARTIES.length, elements: nbElements, prefaces: PREFACES.length, messes: resultatPropre.messes, pieces: resultatPropre.pieces };
};

/* =========================================================================
   8. Propre de la messe (js/donnees-missel/propre*.js, conclusions.js,
      js/ordo/index-missel.js)
   ========================================================================= */

/* Messes du pilote (phase 3) : chacune doit exister. Les lots suivants
   s'ajoutent ici quand ils sont livrés (sources/codes-et-lots.md). */
var LOTS_LIVRES = {
  pilote: ['dimanche-4-avent', 'quatre-temps-avent-samedi', 'noel-nuit', 'noel-aurore', 'noel-jour',
    'dimanche-octave-noel', 'careme-1-lundi', '01-14-saint-hilaire', 'commun-docteurs'],
  lot1: ['12-21-saint-thomas', 'vigile-noel', '12-26-saint-etienne', '12-28-saints-innocents', 'jours-octave-noel', 'octave-noel',
    'sainte-marie-samedi-noel', 'nom-de-jesus', 'epiphanie', 'sainte-famille', 'dimanche-1-epiphanie', 'bapteme-de-notre-seigneur',
    'dimanche-2-epiphanie', 'septuagesime', '01-15-saint-paul-ermite', '01-16-saint-marcel', '01-20-saints-fabien-et-sebastien',
    '01-21-sainte-agnes', '01-22-saints-vincent-et-anastase', '01-23-saint-raymond-de-penafort', '01-25-conversion-saint-paul',
    '01-26-saint-polycarpe', '01-27-saint-jean-chrysostome', '01-28-saint-pierre-nolasque', '01-29-saint-francois-de-sales',
    'commun-souverains-pontifes', 'commun-plusieurs-martyrs-intret', 'commun-confesseur-non-pontife-os-iusti',
    'commun-confesseur-non-pontife-iustus'],
  lot2: ['votive-trinite', 'votive-anges', 'votive-saint-joseph', 'votive-saints-pierre-et-paul', 'votive-apotres', 'votive-saint-esprit',
    'votive-saint-sacrement', 'votive-jesus-christ-pretre', 'votive-sainte-croix', 'votive-passion', 'votive-sacre-coeur', 'votive-epoux',
    'votive-vocations', 'votive-propagation-de-la-foi', 'votive-unite-de-l-eglise', 'votive-paix', 'votive-remission-des-peches',
    'votive-voyageurs', 'votive-malades', 'votive-toute-necessite', 'sainte-marie-samedi-septuagesime', 'sainte-marie-samedi-pascal',
    'sainte-marie-samedi-pentecote', '08-22-coeur-immacule-de-marie', '09-29-saint-michel'],
  'exceptionnel-a': ['11-02-defunts-1', '11-02-defunts-2', '11-02-defunts-3', 'defunts-obseques', 'defunts-anniversaire', 'defunts-quotidienne',
    'votive-election-du-pape', 'votive-couronnement-du-pape', 'votive-anniversaire-de-l-eveque', 'votive-profession-des-religieux',
    'votive-profession-des-religieuses', 'votive-garder-les-vocations', 'votive-vocations-religieuses', 'votive-defense-de-l-eglise',
    'votive-temps-de-guerre', 'votive-epidemie', 'votive-bonne-mort', 'france-sainte-jeanne-d-arc', 'france-saint-vincent-de-paul',
    'france-saint-jean-marie-vianney']
};

/* Groupes dont les codes portent le préfixe, que l'Ordo ne donne jamais */
var GROUPES_HORS_ORDO = { votives: 'votive', defunts: 'defunts', france: 'france' };

/* Pièces d'une messe, dans l'ordre du missel (même liste que js/missel.js) */
var PIECES_PROPRE = ['introit', 'collecte', 'lectures', 'epitre', 'graduel', 'alleluia', 'trait', 'sequence',
  'evangile', 'offertoire', 'secrete', 'communicantes', 'hanc_igitur', 'communion', 'postcommunion', 'oraison_sur_peuple'];
var PIECES_OBLIGATOIRES = ['introit', 'collecte', 'epitre', 'evangile', 'offertoire', 'secrete', 'communion', 'postcommunion'];
var ORAISONS = ['collecte', 'secrete', 'postcommunion', 'oraison_sur_peuple', 'oraison'];
var LECTURES = ['epitre', 'evangile', 'lecon'];
var CHAMPS_MESSE = ['code', 'titre_la', 'titre_fr', 'station', 'preface', 'rubrique', 'temps_pascal'].concat(PIECES_PROPRE);
var CHAMPS_PIECE = ['rubrique', 'reference', 'titre_la', 'titre_fr', 'la', 'fr', 'conclusion', 'origine_texte',
  'origine_fr', 'revise', 'niveau', 'ref', 'note', 'autres'];
var CHAMPS_LECTURE = ['lecon', 'graduel', 'hymne', 'oraison'];
var ORIGINES_FR = ['fillion', 'claude', 'utilisateur'];
/* Préfaces nommées sans texte tant que leur point M est ouvert */
var PREFACES_SANS_TEXTE = {};
var FORME_CODE = /^[a-z0-9]+(-[a-z0-9]+)*$/;

function verifierPropre(erreur, avertir, codesOrdo, employerPoint, ouverts, idsPrefaces, lire, RACINE) {
  var index = require('./generer-index-missel.js');
  var d;
  try { d = index.chargerDonnees(); }
  catch (e) { erreur('Missel, propre : chargement des données : ' + e.message); return { messes: 0 }; }
  var html = lire('missel.html');

  /* Fichiers : chaque propre-*.js est chargé par missel.html et réuni dans propre.js */
  var fichiers = fs.readdirSync(path.join(RACINE, 'js/donnees-missel')).filter(function (f) { return /^propre-.+\.js$/.test(f); });
  var texteListe = lire('js/donnees-missel/propre.js');
  fichiers.forEach(function (f) {
    if (html.indexOf('<script src="js/donnees-missel/' + f + '"></script>') === -1) erreur('Missel, propre : ' + f + ' n’est pas chargé par missel.html');
    var nom = (/^var (MISSEL_PROPRE_[A-Z_]+) = \[/m.exec(lire('js/donnees-missel/' + f)) || [])[1];
    if (!nom) erreur('Missel, propre : ' + f + ' doit définir une variable MISSEL_PROPRE_… (liste)');
    else if (texteListe.indexOf(nom) === -1) erreur('Missel, propre : ' + nom + ' (' + f + ') manque dans propre.js');
  });
  ['conclusions.js', 'propre.js'].forEach(function (f) {
    if (html.indexOf('<script src="js/donnees-missel/' + f + '"></script>') === -1) erreur('Missel, propre : ' + f + ' n’est pas chargé par missel.html');
  });

  var PROPRE = d.MISSEL_PROPRE, CONCLUSIONS = d.MISSEL_CONCLUSIONS || {};
  if (!Array.isArray(PROPRE)) { erreur('Missel, propre : MISSEL_PROPRE doit être une liste'); return { messes: 0 }; }
  Object.keys(CONCLUSIONS).forEach(function (c) {
    if (!CONCLUSIONS[c].la || !CONCLUSIONS[c].fr) erreur('Missel, conclusion ' + c + ' : latin ou français manquant');
  });

  /* Codes uniques */
  var messes = {}, groupeDe = {};
  PROPRE.forEach(function (g) {
    if (['temps', 'saints', 'communs', 'votives', 'defunts', 'france'].indexOf(g.groupe) === -1) erreur('Missel, propre : groupe inconnu « ' + g.groupe + ' »');
    if (!g.titre || !g.titre_la || !Array.isArray(g.messes)) erreur('Missel, propre, groupe ' + g.groupe + ' : titre ou liste des messes manquant');
    (g.messes || []).forEach(function (m) {
      if (!FORME_CODE.test(m.code || '')) erreur('Missel, propre : code invalide « ' + m.code + ' »');
      if (messes[m.code]) erreur('Missel, propre : code en double « ' + m.code + ' »');
      messes[m.code] = m;
      groupeDe[m.code] = g.groupe;
    });
  });

  /* Pièce en suivant les renvois ; null si le renvoi est cassé ou boucle */
  function resoudre(m, cle, ou) {
    var p = m[cle], vus = {}, chemin = m.code;
    while (p && p.renvoi !== undefined) {
      if (Object.keys(p).length !== 1) erreur(ou + ' : un renvoi ne contient que « renvoi »');
      if (!messes[p.renvoi]) { erreur(ou + ' : renvoi vers une messe absente « ' + p.renvoi + ' »'); return null; }
      if (vus[p.renvoi] || p.renvoi === m.code) { erreur(ou + ' : renvoi en boucle (' + chemin + ' → ' + p.renvoi + ')'); return null; }
      vus[p.renvoi] = true;
      chemin += ' → ' + p.renvoi;
      var cibleRenvoi = p.renvoi;
      p = messes[cibleRenvoi][cle];
      if (!p) { erreur(ou + ' : la messe « ' + cibleRenvoi + ' » visée par le renvoi n’a pas cette pièce'); return null; }
    }
    return p;
  }

  function verifierTexte(p, cle, ou) {
    if (!p || typeof p !== 'object') { erreur(ou + ' : pièce invalide'); return; }
    if (p.renvoi !== undefined) { erreur(ou + ' : renvoi interdit à cet endroit'); return; }
    Object.keys(p).forEach(function (k) { if (CHAMPS_PIECE.indexOf(k) === -1) erreur(ou + ' : champ inconnu « ' + k + ' »'); });
    if (!p.la || !String(p.la).trim()) erreur(ou + ' : latin vide');
    if (!p.fr || !String(p.fr).trim()) erreur(ou + ' : français vide');
    if (p.la && p.fr) {
      if (p.la.split('\n').length !== p.fr.split('\n').length) erreur(ou + ' : le latin et le français n’ont pas le même nombre de lignes');
      if ((p.la.match(/\{/g) || []).length !== (p.la.match(/\}/g) || []).length) erreur(ou + ' : accolades déséquilibrées dans le latin');
      if ((p.la.match(/\{/g) || []).length !== (p.fr.match(/\{/g) || []).length) erreur(ou + ' : pas autant de rubriques { } en latin et en français');
      /* Vers d'une strophe (« | »), dans une séquence seulement : autant de
         vers en latin et en français, strophe par strophe */
      if (/\|/.test(p.la + p.fr)) {
        if (cle !== 'sequence') erreur(ou + ' : « | » (vers) permis seulement dans une séquence');
        var versFr = p.fr.split('\n');
        p.la.split('\n').forEach(function (l, i) {
          if (l.split(' | ').length !== (versFr[i] || '').split(' | ').length) erreur(ou + ' : strophe ' + (i + 1) + ', pas autant de vers en latin et en français');
        });
        if (/[^ ]\||\|[^ ]/.test(p.la + p.fr)) erreur(ou + ' : « | » s’écrit entre deux espaces');
      }
      if (/[✠✛]/.test(p.la + p.fr)) erreur(ou + ' : croix à écrire « + »');
      if (/\s$|^\s/.test(p.la) || /\s$|^\s/.test(p.fr)) erreur(ou + ' : espace au début ou à la fin du texte');
    }
    if (ORIGINES_TEXTE.indexOf(p.origine_texte) === -1) erreur(ou + ' : origine_texte invalide « ' + p.origine_texte + ' »');
    if (ORIGINES_FR.indexOf(p.origine_fr) === -1) erreur(ou + ' : origine_fr invalide « ' + p.origine_fr + ' »');
    if (p.origine_fr === 'fillion' && LECTURES.indexOf(cle) === -1) erreur(ou + ' : seules les lectures viennent de Fillion');
    if (p.revise !== undefined && p.revise !== true) erreur(ou + ' : revise doit valoir true');
    if (p.revise && p.origine_fr !== 'fillion') erreur(ou + ' : revise ne s’emploie que pour une lecture de Fillion ajustée');
    if (NIVEAUX.indexOf(p.niveau) === -1) erreur(ou + ' : niveau invalide « ' + p.niveau + ' »');
    if (p.niveau === 'a_verifier') employerPoint(p.ref, ou);
    else if (p.ref !== undefined) erreur(ou + ' : ref sans niveau a_verifier');
    if (ORAISONS.indexOf(cle) !== -1) {
      if (!CONCLUSIONS[p.conclusion]) erreur(ou + ' : conclusion inconnue « ' + p.conclusion + ' » (conclusions.js)');
      if (p.fr && !/\.$/.test(p.fr)) erreur(ou + ' : le français d’une oraison finit par un point (la conclusion suit)');
      if (p.la && !/[:.]$/.test(p.la)) erreur(ou + ' : le latin d’une oraison finit par « : » ou « . »');
    } else if (p.conclusion !== undefined) erreur(ou + ' : conclusion permise seulement pour une oraison');
    if (LECTURES.indexOf(cle) !== -1 && (!p.titre_la || !p.titre_fr || !p.reference)) erreur(ou + ' : une lecture a un titre latin, un titre français et une référence');
    if (p.reference !== undefined) {
      if (!String(p.reference).trim()) erreur(ou + ' : référence vide');
      /* Nom complet du livre : « 1 Pierre 5, 6-11 », jamais « 1 P. 5 » */
      if (/(^|[\s;])(?:[1-4] )?[A-ZÉ][a-zéèô]{0,4}\.\s*\d/.test(p.reference)) erreur(ou + ' : référence abrégée « ' + p.reference + ' » : écrire le nom complet du livre');
    }
    (p.autres || []).forEach(function (a, i) { verifierTexte(a, cle, ou + ', autre texte ' + (i + 1)); });
  }

  var nbPieces = 0, prefacesEmployees = {};
  Object.keys(messes).forEach(function (code) {
    var m = messes[code], ou = 'Missel, propre ' + code;
    Object.keys(m).forEach(function (k) { if (CHAMPS_MESSE.indexOf(k) === -1) erreur(ou + ' : champ inconnu « ' + k + ' »'); });
    if (!m.titre_la || !m.titre_fr) erreur(ou + ' : titre latin ou français manquant');
    /* Préface : en ligne, ou nommée sans texte tant que son point M est
       ouvert. Un commun (code commun-…) n'en fixe pas ; la messe de la Sainte
       Vierge le samedi, imprimée à la suite des communs, a la sienne. */
    if (/^commun-/.test(code)) {
      if (m.preface !== undefined) erreur(ou + ' : un commun ne fixe pas de préface (elle dépend de la fête)');
    } else if (!m.preface) erreur(ou + ' : préface manquante');
    else if (!idsPrefaces[m.preface]) {
      var point = PREFACES_SANS_TEXTE[m.preface];
      if (!point) erreur(ou + ' : préface inconnue « ' + m.preface + ' »');
      else if (!(point in ouverts)) erreur(ou + ' : préface « ' + m.preface + ' » sans texte, alors que ' + point + ' n’est plus ouvert');
      else prefacesEmployees[point] = true;
    }
    /* Messe votive, des défunts ou de France : code « votive-… », « defunts-… »
       ou « france-… », dans son groupe et nulle part ailleurs ; l'Ordo ne la propose jamais */
    Object.keys(GROUPES_HORS_ORDO).forEach(function (groupe) {
      var prefixe = GROUPES_HORS_ORDO[groupe] + '-';
      if ((code.indexOf(prefixe) === 0) !== (groupeDe[code] === groupe)) erreur(ou + ' : le groupe « ' + groupe + ' » contient les codes « ' + prefixe + '… », et eux seuls');
      if (codesOrdo && code.indexOf(prefixe) === 0 && codesOrdo.indexOf(code) !== -1) erreur(ou + ' : l’Ordo ne doit pas proposer cette messe');
    });
    /* Une messe des défunts a sa préface et la séquence ; ni alléluia, ni temps pascal */
    if (/^(11-02-)?defunts-/.test(code)) {
      if (m.preface !== 'defunts' || !m.sequence || !m.trait) erreur(ou + ' : préface des défunts, trait et séquence attendus');
      if (m.alleluia || m.temps_pascal) erreur(ou + ' : une messe des défunts n’a ni alléluia ni temps pascal');
    }
    /* Code donné par l'Ordo, sauf les communs et ces trois groupes */
    if (codesOrdo && !/^(commun|votive|defunts|france)-/.test(code) && codesOrdo.indexOf(code) === -1) erreur(ou + ' : code que l’Ordo ne donne jamais');

    PIECES_OBLIGATOIRES.forEach(function (cle) { if (!m[cle]) erreur(ou + ' : pièce obligatoire manquante « ' + cle + ' »'); });
    PIECES_PROPRE.forEach(function (cle) {
      if (m[cle] === undefined) return;
      nbPieces++;
      var op = ou + ', ' + cle;
      if (cle === 'lectures') {
        if (!Array.isArray(m.lectures) || !m.lectures.length) { erreur(op + ' : liste attendue'); return; }
        m.lectures.forEach(function (l, i) {
          var ol = op + ' ' + (i + 1);
          Object.keys(l).forEach(function (k) { if (CHAMPS_LECTURE.indexOf(k) === -1) erreur(ol + ' : champ inconnu « ' + k + ' »'); });
          if (!l.lecon) erreur(ol + ' : leçon manquante');
          CHAMPS_LECTURE.forEach(function (k) { if (l[k]) verifierTexte(l[k], k === 'lecon' ? 'lecon' : k, ol + ', ' + k); });
        });
        return;
      }
      if (m[cle].renvoi !== undefined) resoudre(m, cle, op);   // le texte visé est contrôlé avec sa propre messe
      else verifierTexte(m[cle], cle, op);
    });
    if (m.temps_pascal !== undefined) {
      Object.keys(m.temps_pascal).forEach(function (cle) {
        if (PIECES_PROPRE.indexOf(cle) === -1 || cle === 'lectures') erreur(ou + ', temps_pascal : pièce inconnue « ' + cle + ' »');
        else verifierTexte(m.temps_pascal[cle], cle, ou + ', temps_pascal, ' + cle);
      });
    }
  });

  /* Lots livrés : toutes leurs messes existent */
  Object.keys(LOTS_LIVRES).forEach(function (lot) {
    LOTS_LIVRES[lot].forEach(function (code) {
      if (!messes[code]) erreur('Missel, propre : messe du lot « ' + lot + ' » absente : ' + code);
    });
  });
  /* Codes de l'Ordo pas encore en ligne : simple avertissement */
  if (codesOrdo) {
    var manquants = codesOrdo.filter(function (c) { return !messes[c]; });
    if (manquants.length) avertir('Missel, propre : ' + manquants.length + ' des ' + codesOrdo.length + ' codes de messe de l’Ordo ne sont pas encore en ligne (l’Ordo n’affiche pas de lien pour eux).');
  }

  /* Index de l'Ordo à jour */
  var attendu = index.construire();
  var actuel = fs.existsSync(path.join(RACINE, index.SORTIE)) ? lire(index.SORTIE) : '';
  if (actuel !== attendu.replace(/\r\n/g, '\n')) erreur('Missel, propre : ' + index.SORTIE + ' périmé : lancer node outils/generer-index-missel.js');
  var accueil = lire('index.html');
  var posIndex = accueil.indexOf('<script src="js/ordo/index-missel.js"></script>');
  if (posIndex === -1 || posIndex > accueil.indexOf('<script src="js/ordo/ordo.js"></script>')) erreur('Missel, propre : index.html doit charger js/ordo/index-missel.js avant js/ordo/ordo.js');
  /* Aucun texte du Missel dans l'accueil : seuls les titres de l'index */
  ['ordinaire.js', 'prefaces.js', 'conclusions.js', 'propre'].forEach(function (f) {
    if (accueil.indexOf('js/donnees-missel/' + f) !== -1) erreur('Missel, propre : index.html ne charge aucun texte du Missel (' + f + ')');
  });

  return { messes: Object.keys(messes).length, pieces: nbPieces, prefacesEmployees: prefacesEmployees };
}

/* Messe du jour (js/messe-du-jour.js) : conditions connues, puis la messe de
   chaque jour de douze années, dans les trois formes. */
function verifierMesseDuJour(erreur) {
  var RACINE = path.join(__dirname, '..');
  var ctx = {}, vues = {}, nb = 0;
  vm.createContext(ctx);
  var page = fs.readFileSync(path.join(RACINE, 'missel.html'), 'utf8');
  var scripts = (page.match(/<script src="[^"]+"/g) || []).map(function (s) { return s.slice(13, -1); });
  if (scripts.indexOf('js/messe-du-jour.js') === -1 || scripts.indexOf('js/messe-du-jour.js') > scripts.indexOf('js/missel.js')) {
    erreur('Messe du jour : missel.html doit charger js/messe-du-jour.js avant js/missel.js');
    return 0;
  }
  scripts.filter(function (f) { return /^js\/(donnees-missel|ordo)\/|^js\/messe-du-jour\.js$/.test(f); }).forEach(function (f) {
    vm.runInContext(fs.readFileSync(path.join(RACINE, f), 'utf8'), ctx, { filename: f });
  });
  var M = ctx.MesseDuJour, ORDINAIRE = ctx.MISSEL_ORDINAIRE;
  function dire(t) { if (!vues[t]) { vues[t] = true; erreur('Messe du jour : ' + t); } }

  /* Conditions des données */
  ORDINAIRE.forEach(function (p) {
    [p].concat(p.elements).forEach(function (el) {
      [].concat(el.jour || []).forEach(function (c) { if (!M.CONDITIONS[c]) dire(p.id + ' : condition inconnue « ' + c + ' »'); });
      if ((el.fr_jour || el.fr_defunts) && el.type !== 'rubrique') dire(p.id + ' : fr_jour et fr_defunts sont réservés aux rubriques');
    });
  });
  if (Object.keys(vues).length) return 0;
  var communicantes;
  ORDINAIRE.forEach(function (p) { p.elements.forEach(function (el) { if (el.id === 'communicantes') communicantes = el; }); });
  if (!communicantes || !M.suiteDuCommunicantes(communicantes)) dire('« sed et beáti Ioseph » introuvable dans le Communicantes commun');

  /* Emplacements de l'Ordinaire, comme dans js/missel.js */
  var source = fs.readFileSync(path.join(RACINE, 'js/missel.js'), 'utf8');
  var emplacements = vm.runInNewContext('(' + /var PIECE_DE_L_ORDINAIRE = (\{[\s\S]*?\})/.exec(source)[1] + ')');
  var messes = {};
  ctx.MISSEL_PROPRE.forEach(function (g) { g.messes.forEach(function (m) { messes[m.code] = m; }); });
  function resoudre(m, cle) { while (m && m[cle] && m[cle].renvoi) m = messes[m[cle].renvoi]; return m && m[cle]; }

  for (var d = new Date(Date.UTC(2024, 0, 1)); d.getUTCFullYear() < 2036; d.setUTCDate(d.getUTCDate() + 1)) {
    var r = ctx.Ordo.jour(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate());
    if (!r.messe) continue;
    r.messes.forEach(function (code) {
      var s = M.situation(r, code), m = messes[code];
      if (s.particuliere) return;
      var evangile = m && resoudre(m, 'evangile');
      var propre = {
        enLigne: !!m,
        a: function (cle, pascal) { return !!m && (pascal ? !!(m.temps_pascal && m.temps_pascal[cle]) : !!resoudre(m, cle)); },
        titreEvangile: evangile ? { la: evangile.titre_la, fr: evangile.titre_fr } : null
      };
      FORMES.forEach(function (forme) {
        var ou = code + ' (' + d.toISOString().slice(0, 10) + ', ' + forme + ')';
        var suite = M.composer(ORDINAIRE, s, forme, propre, emplacements);
        var ids = {}, pieces = [], prefaces = [], textes = 0;
        nb++;
        suite.forEach(function (x) {
          ids[x.partie.id] = true;
          x.elements.forEach(function (el) {
            if (el.id) { if (ids[el.id]) dire(ou + ' : texte « ' + el.id + ' » en double'); ids[el.id] = true; }
            if (el.type === 'piece') pieces.push(el.cle);
            if (el.type === 'preface') prefaces.push(el.id);
            if (el.type === 'communicantes') ids.communicantes = true;
            if (el.type === 'propre' && m) dire(ou + ' : emplacement « ' + el.fr + ' » laissé vide');
            if (el.type === 'rubrique' && /\bjour a un \*/.test(el.fr) && m) dire(ou + ' : ' + el.fr);
          });
        });
        /* Un seul renvoi, une seule préface, publiée */
        var renvois = Object.keys(ids).filter(function (id) { return /^(ite-missa-est|requiescant|benedicamus)/.test(id); });
        if (renvois.length !== 1) dire(ou + ' : renvoi « ' + renvois.join(', ') + ' »');
        if (s.defunts !== !!renvois.filter(function (id) { return /^requiescant/.test(id); }).length) dire(ou + ' : renvoi des défunts');
        if (renvois.some(function (id) { return /^benedicamus/.test(id); })) dire(ou + ' : Benedicamus Domino');
        if (prefaces.length !== 1 || !ctx.MISSEL_PREFACES.some(function (p) { return p.id === prefaces[0]; })) dire(ou + ' : préface « ' + prefaces.join(', ') + ' »');
        /* Gloria et Credo selon l'Ordo */
        if (!!ids['ordinaire-gloria'] !== !!r.gloria) dire(ou + ' : Gloria');
        if (!!ids['ordinaire-credo'] !== !!r.credo) dire(ou + ' : Credo');
        if (!ids.communicantes && m && !r.communicantes) dire(ou + ' : sans Communicantes');
        if (!m) return;
        /* Pièces de la messe */
        ['introit', 'collecte', 'epitre', 'evangile', 'offertoire', 'secrete', 'communion', 'postcommunion'].forEach(function (cle) {
          if (pieces.filter(function (c) { return c === cle; }).length !== 1) dire(ou + ' : pièce « ' + cle + ' » absente ou en double');
        });
        ['lectures', 'sequence', 'oraison_sur_peuple'].forEach(function (cle) {
          if (propre.a(cle) !== (pieces.indexOf(cle) !== -1)) dire(ou + ' : pièce « ' + cle + ' »');
        });
        if (pieces.indexOf('alleluia') !== -1 && (s.septuagesime || s.defunts)) dire(ou + ' : alléluia hors de son temps');
        if (pieces.indexOf('trait') !== -1 && s.tempsPascal) dire(ou + ' : trait au temps pascal');
      });
    });
  }
  return nb;
}

/* Lancement seul : node outils/verifier-missel.js */
if (require.main === module) {
  var erreurs = [];
  var codes = require('./verifier-ordo.js')(function () {}).codes;
  var r = module.exports(function (m) { erreurs.push(m); }, function (m) { console.log('Avertissement : ' + m); }, codes);
  erreurs.forEach(function (e) { console.log('ERREUR : ' + e); });
  console.log('Missel : ' + r.parties + ' parties, ' + r.elements + ' éléments, ' + r.prefaces + ' préfaces ; propre : ' + r.messes + ' messes, ' + r.pieces + ' pièces.');
  console.log(erreurs.length ? erreurs.length + ' erreur(s).' : 'Aucune erreur.');
  process.exit(erreurs.length ? 1 : 0);
}
