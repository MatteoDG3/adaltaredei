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
     7. aucun fichier de sources/ n'est suivi par git.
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
var CHAMPS_PARTIE = ['id', 'section', 'la', 'fr', 'reference', 'elements'];
var CHAMPS_ELEMENT = ['id', 'type', 'qui', 'signe', 'la', 'fr', 'formes', 'voix', 'niveau', 'ref', 'origine_texte', 'revise', 'note', 'lien'];
var CHAMPS_PREFACE = ['id', 'la', 'fr', 'origine', 'origine_texte', 'niveau', 'ref', 'note', 'revise', 'texte_la', 'texte_fr'];

/* Parties qui ne concernent que certaines formes de messe */
var FORMES_DE_PARTIE = {
  'ordinaire-aspersion': ['chantee', 'solennelle'],
  'ordinaire-encensement': ['chantee', 'solennelle'],
  'ordinaire-prieres-leonines': ['basse']
};

module.exports = function (erreur, avertir) {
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

  /* ---- 4. Points M ouverts non employés ---- */
  Object.keys(ouverts).forEach(function (m) {
    if (!ouverts[m]) avertir('Point ouvert ' + m + ' : aucun élément du Missel n’y renvoie (il peut concerner une phase à venir).');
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

  return { parties: PARTIES.length, elements: nbElements, prefaces: PREFACES.length };
};

/* Lancement seul : node outils/verifier-missel.js */
if (require.main === module) {
  var erreurs = [];
  var r = module.exports(function (m) { erreurs.push(m); }, function (m) { console.log('Avertissement : ' + m); });
  erreurs.forEach(function (e) { console.log('ERREUR : ' + e); });
  console.log('Missel : ' + r.parties + ' parties, ' + r.elements + ' éléments, ' + r.prefaces + ' préfaces.');
  console.log(erreurs.length ? erreurs.length + ' erreur(s).' : 'Aucune erreur.');
  process.exit(erreurs.length ? 1 : 0);
}
