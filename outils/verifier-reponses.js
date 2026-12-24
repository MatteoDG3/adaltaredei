/* =========================================================================
   verifier-reponses.js — Contrôles de « Apprendre les réponses »
   (reponses.html)
   -------------------------------------------------------------------------
   Appelé par outils/verifier.js ; peut aussi se lancer seul :
       node outils/verifier-reponses.js

   Les trois modes de la page tirent leurs réponses du Missel par le calcul :
   Reponses.lister, ExerciceReponses.unites, DeroulerReponses.composer. Ce
   script relit l'Ordinaire de son côté et compare. Contrôle :
     1. la page : scripts chargés, dans l'ordre voulu ;
     2. la liste : chaque texte du servant à la messe basse, et lui seul,
        dans l'ordre du Missel, mot pour mot, en latin et en français ; ce
        qui l'appelle est bien ce qui le précède dans le Missel ; reprises
        avant la communion des fidèles ;
     3. les identifiants : uniques, et ceux de PUBLIES ; ils servent de clé
        à la progression gardée sur l'appareil et d'ancre ;
     4. les textes longs : découpage au nombre de mots du Missel ;
     5. les réponses à apprendre (« S'exercer ») : chaque échange une fois ;
     6. les messes à dérouler : renvoi unique, omissions de MESSES_ATTENDUES ;
     7. aucun texte liturgique dans la page ni dans ses scripts ;
     8. les liens vers la page : dans le Cérémonial et le Missel, à la messe
        basse seulement, jamais dans les fichiers uniques de dist/.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');

var SCRIPTS = ['js/reponses-exercice.js', 'js/reponses-derouler.js', 'js/reponses.js'];
var ORDRE = ['js/donnees-missel/ordinaire.js', 'js/donnees-missel/conclusions.js', 'js/textes.js'].concat(SCRIPTS);

/* Identifiants publiés : parties (ancres « #reponses-… », ici sans ce début)
   et échanges. Une réponse ajoutée au Missel s'ajoute ici ; un identifiant ne
   se retire et ne se change jamais sans l'accord de l'utilisateur : la
   progression des visiteurs serait perdue pour cette réponse. */
var PUBLIES = {
  'prieres-bas-autel': ['ad-deum-1'],
  'iudica-me': ['iudica-2', 'iudica-4', 'iudica-6', 'iudica-sicut-erat', 'ad-deum-2'],
  'confiteor': ['qui-fecit', 'misereatur-tui', 'confiteor-servant', 'amen-misereatur-vestri', 'amen-indulgentiam'],
  'deus-tu-conversus': ['et-plebs-tua', 'et-salutare', 'et-clamor', 'et-cum-spiritu-1'],
  'kyrie': ['kyrie-2', 'kyrie-4', 'kyrie-6', 'kyrie-8'],
  'collecte': ['et-cum-spiritu-2', 'amen-collecte'],
  'epitre': ['deo-gratias-epitre'],
  'evangile': ['et-cum-spiritu-evangile', 'gloria-tibi', 'laus-tibi'],
  'offertoire': ['et-cum-spiritu-offertoire'],
  'orate-fratres': ['suscipiat'],
  'preface': ['amen-preface', 'et-cum-spiritu-preface', 'habemus-ad-dominum', 'dignum-et-iustum'],
  'per-ipsum': ['amen-canon'],
  'pater': ['sed-libera-nos'],
  'libera-nos': ['amen-libera', 'et-cum-spiritu-pax'],
  'communion-fideles': ['confiteor-servant-communion', 'amen-misereatur-vestri-communion', 'amen-indulgentiam-communion'],
  'postcommunion': ['et-cum-spiritu-postcommunion', 'amen-postcommunion'],
  'renvoi': ['et-cum-spiritu-renvoi', 'deo-gratias-renvoi', 'deo-gratias-pascal', 'deo-gratias-benedicamus', 'amen-requiescant'],
  'benediction': ['amen-benediction'],
  'dernier-evangile': ['et-cum-spiritu-dernier-evangile', 'gloria-tibi-dernier-evangile', 'deo-gratias-dernier-evangile'],
  'prieres-leonines': ['ave-maria-2', 'salve-regina', 'ut-digni', 'amen-deus-refugium', 'sancte-michael', 'miserere-nobis-cor-iesu']
};

/* Prières que rien n'appelle, sinon l'échange qui les précède */
var SANS_APPEL = ['confiteor-servant-communion', 'salve-regina', 'sancte-michael'];

/* Au-delà de ce nombre de mots latins, un texte s'apprend par passages */
var MOTS_TEXTE_LONG = 15;

/* Messes de .claude/rules/reponses.md : renvoi, parties omises, nombre de
   réponses avec les prières léonines (si la messe les admet) et sans le
   Confiteor avant la communion */
var AVEC_LEONINES = true;
var MESSES_ATTENDUES = {
  'courante': ['deo-gratias-renvoi', [], AVEC_LEONINES, 49],
  'passion': ['deo-gratias-renvoi', ['iudica-me'], AVEC_LEONINES, 44],
  'octave-paques': ['deo-gratias-pascal', [], AVEC_LEONINES, 49],
  'procession': ['deo-gratias-benedicamus', ['benediction', 'dernier-evangile'], !AVEC_LEONINES, 39],
  'defunts': ['amen-requiescant', ['iudica-me', 'benediction'], AVEC_LEONINES, 43],
  'absoute': ['amen-requiescant', ['iudica-me', 'benediction', 'dernier-evangile'], !AVEC_LEONINES, 34]
};
var RENVOIS = ['deo-gratias-renvoi', 'deo-gratias-pascal', 'deo-gratias-benedicamus', 'amen-requiescant'];

/* Clés de localStorage publiées */
var CLES = { 'js/reponses-exercice.js': 'ad-altare-dei-reponses', 'js/reponses-derouler.js': 'ad-altare-dei-derouler' };

/* Mots d'un texte, sans accents, ponctuation ni croix. Un trait d'union ne
   sépare pas : « et-cum-spiritu-1 » est un identifiant, non du latin. */
function mots(texte) {
  return texte.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/æ/g, 'ae').replace(/œ/g, 'oe').replace(/’/g, '\'')
    .split(/[^a-z0-9'-]+/).filter(function (m) { return /[a-z]/.test(m); });
}
function memeTexte(a, b) { return mots(a).join(' ') === mots(b).join(' '); }
function memeListe(a, b) { return a.join('|') === b.join('|'); }

module.exports = function (erreur) {
  var RACINE = path.join(__dirname, '..');
  function lire(rel) { return fs.readFileSync(path.join(RACINE, rel), 'utf8').replace(/\r\n/g, '\n'); }
  function signaler(message) { erreur('Réponses : ' + message); }
  var bilan = { echanges: 0, unites: 0, messes: 0 };

  /* ---- 1. Page et chargement ---- */
  var page = lire('reponses.html');
  var charges = [];
  page.replace(/<script src="(js\/[^"]+)"/g, function (t, s) { if (ORDRE.indexOf(s) !== -1) charges.push(s); return t; });
  if (!memeListe(charges, ORDRE)) signaler('reponses.html doit charger, dans cet ordre : ' + ORDRE.join(', '));

  var ctx = vm.createContext({});
  try {
    /* js/textes.js, propre au navigateur, ne sert pas aux calculs */
    ORDRE.filter(function (s) { return s !== 'js/textes.js'; })
      .forEach(function (s) { vm.runInContext(lire(s), ctx, { filename: s }); });
  } catch (e) { signaler('chargement impossible : ' + e.message); return bilan; }

  var ORDINAIRE = ctx.MISSEL_ORDINAIRE;
  var parties, unites;
  try {
    parties = ctx.Reponses.lister(ORDINAIRE, ctx.MISSEL_CONCLUSIONS);
    unites = ctx.ExerciceReponses.unites(parties);
  } catch (e) { signaler('calcul impossible : ' + e.message); return bilan; }

  Object.keys(CLES).forEach(function (s) {
    if (lire(s).indexOf('\'' + CLES[s] + '\'') === -1) signaler(s + ' n’emploie plus la clé « ' + CLES[s] + ' » : la progression des visiteurs serait perdue');
  });

  /* Tous les échanges, à plat, avec leur partie */
  var echanges = [], parId = {};
  parties.forEach(function (p) {
    p.echanges.forEach(function (e) {
      if (parId[e.id]) signaler('identifiant en double « ' + e.id + ' »');
      parId[e.id] = e;
      echanges.push(e);
    });
  });
  bilan.echanges = echanges.length;

  /* ---- 2. La liste et le Missel ---- */

  /* Ce qu'une partie de l'Ordinaire fait dire au servant à la messe basse,
     et ce que le prêtre dit juste avant ; derniere : la dernière phrase du
     prêtre dans la partie */
  function attendusDe(partie) {
    var liste = [], pretre = null, derniere = null;
    partie.elements.forEach(function (el) {
      if (el.formes && el.formes.indexOf('basse') === -1) return;
      var qui = el.qui && typeof el.qui === 'object' && !Array.isArray(el.qui) ? el.qui.basse : el.qui;
      var repond = [].concat(qui || []).filter(function (q) { return ['servant', 'peuple', 'tous'].indexOf(q) !== -1; });
      if (el.type === 'texte' && repond.length) {
        liste.push({ id: el.id, el: el, qui: repond[0], pretre: pretre });
        pretre = null;
      } else if (el.type === 'texte') {
        pretre = el;
        derniere = el;
      } else if (el.type === 'propre') {
        pretre = null;
      } else if (el.type === 'rubrique') {
        /* « À la fin de la collecte, le servant répond *Amen* » */
        var m = /servant répond \*([^*]+)\*/.exec(el.fr);
        if (m) liste.push({ id: 'amen-' + partie.id.replace('ordinaire-', ''), rubrique: el, reponse: m[1] });
      }
    });
    return { liste: liste, derniere: derniere };
  }

  /* La phrase affichée est celle du Missel, entière ou réduite à sa fin */
  function finitComme(phrase, el, langue) {
    if (phrase[langue] === el[langue]) return true;
    var debut = '… ';
    return phrase[langue].indexOf(debut) === 0 && phrase[langue].length > debut.length &&
      el[langue].slice(-(phrase[langue].length - debut.length)) === phrase[langue].slice(debut.length);
  }

  var restent = parties.slice();
  ORDINAIRE.forEach(function (partie) {
    var nom = partie.id.replace('ordinaire-', '');
    var attendus = attendusDe(partie).liste;
    var p = restent.filter(function (x) { return x.id === 'reponses-' + nom; })[0];
    var obtenus = p ? p.echanges.filter(function (e) { return !/-communion$/.test(e.id); }) : [];
    if (p) {
      if (restent[0] !== p) signaler('partie « ' + p.id + ' » hors de l’ordre du Missel');
      restent.splice(restent.indexOf(p), 1);
      if (p.fr !== partie.fr || p.la !== partie.la || p.section !== partie.section) signaler(p.id + ' : titre ou division différents de ceux du Missel');
    }
    attendus.forEach(function (a) {
      if (!obtenus.some(function (e) { return e.id === a.id; })) signaler('« ' + a.id + ' » (Missel, ' + partie.id + ') manque dans la liste');
    });
    obtenus.forEach(function (e) {
      if (!attendus.some(function (a) { return a.id === e.id; })) signaler('« ' + e.id + ' » n’est pas dit par le servant à la messe basse dans le Missel');
    });
    var idsAttendus = attendus.map(function (a) { return a.id; }), idsObtenus = obtenus.map(function (e) { return e.id; });
    if (memeListe(idsAttendus.slice().sort(), idsObtenus.slice().sort()) && !memeListe(idsAttendus, idsObtenus)) {
      signaler(partie.id + ' : réponses hors de l’ordre du Missel');
    }

    attendus.forEach(function (a) {
      var e = obtenus.filter(function (x) { return x.id === a.id; })[0];
      if (!e) return;
      if (a.rubrique) {
        /* Oraison : la rubrique appelle la réponse, tirée de la conclusion */
        if (e.avant.indexOf(a.rubrique) === -1) signaler(e.id + ' : rubrique du Missel absente');
        if (!e.reponse.la || !memeTexte(e.reponse.la, a.reponse)) signaler(e.id + ' : la réponse n’est pas « ' + a.reponse + ' »');
        return;
      }
      if (e.reponse.la !== a.el.la || e.reponse.fr !== a.el.fr) signaler(e.id + ' : texte différent de celui du Missel');
      if (e.qui !== a.qui) signaler(e.id + ' : « ' + e.qui + ' » au lieu de « ' + a.qui + ' »');
      if (e.usage !== (a.el.niveau === 'usage_courant')) signaler(e.id + ' : usage courant mal indiqué');
      if (!a.pretre !== !e.pretre) signaler(e.id + ' : phrase du prêtre ' + (e.pretre ? 'ajoutée' : 'oubliée'));
      else if (e.pretre && !(finitComme(e.pretre, a.pretre, 'la') && finitComme(e.pretre, a.pretre, 'fr'))) {
        signaler(e.id + ' : la phrase du prêtre n’est pas celle qui précède dans le Missel (« ' + a.pretre.id + ' »)');
      }
    });
  });
  restent.forEach(function (p) { signaler('partie « ' + p.id + ' » sans partie correspondante dans le Missel'); });

  /* Neuvième invocation du Kyrie, dite par le prêtre après la dernière réponse */
  var kyrie = ORDINAIRE.filter(function (p) { return p.id === 'ordinaire-kyrie'; })[0];
  var huitieme = parId['kyrie-8'], neuvieme = kyrie && attendusDe(kyrie).derniere;
  if (huitieme && !(huitieme.apres && neuvieme && huitieme.apres.la === neuvieme.la && huitieme.apres.fr === neuvieme.fr)) {
    signaler('kyrie-8 : la neuvième invocation, qui achève l’échange, manque');
  }

  /* Échanges redits avant la communion des fidèles : mêmes textes */
  echanges.filter(function (e) { return /-communion$/.test(e.id); }).forEach(function (e) {
    var source = parId[e.id.replace(/-communion$/, '')];
    if (!source) signaler(e.id + ' : réponse d’origine introuvable');
    else if (e.reponse !== source.reponse || e.qui !== source.qui || (e.pretre && e.pretre !== source.pretre)) signaler(e.id + ' : différent de « ' + source.id + ' »');
    if (!e.usage) signaler(e.id + ' : usage courant non indiqué');
  });

  /* Chaque échange a une réponse, et ce qui l'appelle */
  parties.forEach(function (p) {
    p.echanges.forEach(function (e, i) {
      [['réponse', e.reponse], ['phrase du prêtre', e.pretre], ['fin de l’échange', e.apres]].forEach(function (x) {
        if (x[0] !== 'réponse' && !x[1]) return;
        ['la', 'fr'].forEach(function (l) {
          if (!x[1] || !x[1][l] || !mots(x[1][l]).length) signaler(e.id + ' : ' + x[0] + ' sans texte ' + (l === 'la' ? 'latin' : 'français'));
        });
      });
      var appele = e.pretre || e.avant.concat(e.entre).length;
      if (!appele && !(SANS_APPEL.indexOf(e.id) !== -1 && i > 0)) signaler(e.id + ' : rien n’appelle cette réponse');
    });
  });

  /* ---- 3. Identifiants publiés ---- */
  var publies = [];
  Object.keys(PUBLIES).forEach(function (nom) {
    var p = parties.filter(function (x) { return x.id === 'reponses-' + nom; })[0];
    if (!p) signaler('partie publiée « reponses-' + nom + ' » disparue ou renommée (ancres et progression)');
    PUBLIES[nom].forEach(function (id) {
      publies.push(id);
      if (!parId[id]) signaler('identifiant publié « ' + id + ' » disparu ou changé : la progression des visiteurs serait perdue');
      else if (p && p.echanges.indexOf(parId[id]) === -1) signaler('« ' + id + ' » n’est plus dans la partie « reponses-' + nom + ' »');
    });
  });
  echanges.forEach(function (e) {
    if (publies.indexOf(e.id) === -1) signaler('nouvel identifiant « ' + e.id + ' » : l’ajouter à PUBLIES (outils/verifier-reponses.js) une fois sûr');
  });
  parties.forEach(function (p) {
    if (!PUBLIES[p.id.replace('reponses-', '')]) signaler('nouvelle partie « ' + p.id + ' » : l’ajouter à PUBLIES (outils/verifier-reponses.js)');
  });

  /* ---- 4. Textes longs ---- */
  var PASSAGES = ctx.ExerciceReponses.PASSAGES;
  function uniteDe(id) { return unites.filter(function (u) { return u.ids.indexOf(id) !== -1; })[0]; }
  function somme(nombres) { return nombres.reduce(function (a, b) { return a + b; }, 0); }
  /* Mots comme la page les compte : séparés par des espaces, signes à part */
  function nombreDeMots(texte) { return texte.split(/\s+/).filter(function (m) { return /\p{L}/u.test(m); }).length; }

  Object.keys(PASSAGES).forEach(function (id) {
    var e = parId[id], p = PASSAGES[id];
    if (!e) { signaler('PASSAGES : réponse inconnue « ' + id + ' »'); return; }
    if (p.la.length !== p.fr.length) signaler('PASSAGES, ' + id + ' : ' + p.la.length + ' passages latins, ' + p.fr.length + ' français');
    ['la', 'fr'].forEach(function (l) {
      var n = nombreDeMots(e.reponse[l]);
      if (somme(p[l]) !== n) signaler('PASSAGES, ' + id + ' : ' + somme(p[l]) + ' mots ' + (l === 'la' ? 'latins' : 'français') + ' comptés, ' + n + ' dans le Missel : recompter les passages');
    });
    var u = uniteDe(id);
    if (!u || !u.passages) signaler(id + ' : texte long qui n’est plus découpé');
    else ['la', 'fr'].forEach(function (l) {
      var suite = u.passages.map(function (x) { return x[l]; }).join(' ');
      if (suite.replace(/\s+/g, ' ') !== e.reponse[l].replace(/\s+/g, ' ')) signaler(id + ' : les passages réunis ne redonnent pas le texte');
    });
  });
  unites.forEach(function (u) {
    var e = parId[u.ids[0]];
    if (e && nombreDeMots(e.reponse.la) > MOTS_TEXTE_LONG && !u.passages) signaler(e.id + ' : plus de ' + MOTS_TEXTE_LONG + ' mots latins et aucun découpage (PASSAGES)');
  });

  /* ---- 5. Réponses à apprendre ----
     Hors des textes longs, les échanges réunis en une question ont la même
     réponse, après les mêmes mots du prêtre ou la même rubrique */
  function appel(e) {
    var rubriques = e.avant.concat(e.entre);
    return e.pretre ? e.pretre.la : rubriques.length ? rubriques[rubriques.length - 1].fr : '';
  }
  bilan.unites = unites.length;
  var reunis = [];
  unites.forEach(function (u) {
    if (u.ids.length !== u.moments.length) signaler(u.ids[0] + ' : ' + u.ids.length + ' identifiants pour ' + u.moments.length + ' moments');
    u.ids.forEach(function (id) {
      if (reunis.indexOf(id) !== -1) signaler('« ' + id + ' » dans deux réponses à apprendre');
      reunis.push(id);
      var e = parId[id], premier = parId[u.ids[0]];
      if (!e || !premier) return;
      if (!memeTexte(e.reponse.la, premier.reponse.la) || !memeTexte(e.reponse.fr, premier.reponse.fr)) signaler('« ' + id + ' » réuni à « ' + premier.id + ' », dont le texte diffère');
      else if (!u.passages && !memeTexte(appel(e), appel(premier))) signaler('« ' + id + ' » réuni à « ' + premier.id + ' », que d’autres mots appellent');
    });
  });
  echanges.forEach(function (e) { if (reunis.indexOf(e.id) === -1) signaler('« ' + e.id + ' » absent de « S’exercer »'); });

  /* ---- 6. Messes à dérouler ----
     Le détail des réponses se compare à PUBLIES : il attend que la liste
     lui corresponde (point 3) */
  var listeConforme = memeListe(echanges.map(function (e) { return e.id; }), publies);
  var MESSES = ctx.DeroulerReponses.MESSES, composer = ctx.DeroulerReponses.composer;
  bilan.messes = MESSES.length;
  var codes = MESSES.map(function (m) { return m.code; });
  codes.forEach(function (c, i) {
    if (codes.indexOf(c) !== i) signaler('MESSES : code « ' + c + ' » en double');
    if (!MESSES_ATTENDUES[c]) signaler('MESSES : messe « ' + c + ' » absente des règles (MESSES_ATTENDUES)');
  });
  Object.keys(MESSES_ATTENDUES).forEach(function (c) { if (codes.indexOf(c) === -1) signaler('MESSES : la messe « ' + c + ' » a disparu'); });

  MESSES.forEach(function (m) {
    var ou = 'messe « ' + m.code + ' »', attendue = MESSES_ATTENDUES[m.code];
    if (!m.nom || !m.detail) signaler(ou + ' : nom ou précision manquants');
    if (!parId[m.renvoi]) signaler(ou + ' : renvoi inconnu « ' + m.renvoi + ' »');
    m.sans.forEach(function (id) {
      if (!parties.some(function (p) { return p.id === id; })) signaler(ou + ' : partie omise inconnue « ' + id + ' »');
    });
    if (!attendue || !listeConforme) return;
    var renvoi = attendue[0], sans = attendue[1], leoninesAdmises = attendue[2];
    [false, true].forEach(function (confiteor) {
      [false, true].forEach(function (leonines) {
        var ids = composer(parties, { messe: m.code, confiteor: confiteor, leonines: leonines }).map(function (x) { return x.echange.id; });
        var voulus = [];
        Object.keys(PUBLIES).forEach(function (nom) {
          if (sans.indexOf(nom) !== -1) return;
          if (nom === 'prieres-leonines' && !(leonines && leoninesAdmises)) return;
          if (nom === 'communion-fideles' && !confiteor) return;
          voulus = voulus.concat(PUBLIES[nom].filter(function (id) { return RENVOIS.indexOf(id) === -1 || id === renvoi; }));
        });
        var cas = ou + (confiteor ? ', avec Confiteor' : '') + (leonines ? ', avec prières léonines' : '');
        var renvois = ids.filter(function (id) { return RENVOIS.indexOf(id) !== -1; });
        if (!memeListe(renvois, [renvoi])) signaler(cas + ' : renvoi « ' + renvois.join(', ') + ' » au lieu de « ' + renvoi + ' »');
        var trop = ids.filter(function (id) { return voulus.indexOf(id) === -1 && RENVOIS.indexOf(id) === -1; });
        var manque = voulus.filter(function (id) { return ids.indexOf(id) === -1 && RENVOIS.indexOf(id) === -1; });
        if (trop.length) signaler(cas + ' : à omettre d’après les règles : ' + trop.join(', '));
        if (manque.length) signaler(cas + ' : omis contre les règles : ' + manque.join(', '));
        if (!trop.length && !manque.length && memeListe(renvois, [renvoi]) && !memeListe(ids, voulus)) signaler(cas + ' : réponses hors de l’ordre de la messe');
        if (!confiteor && leonines && ids.length !== attendue[3]) signaler(cas + ' : ' + ids.length + ' réponses, ' + attendue[3] + ' dans les règles');
      });
    });
  });

  /* ---- 7. Aucun texte liturgique dans la page ni ses scripts ----
     Suites de mots du Missel : trois en latin, six en français (moins
     longues, elles se trouvent dans la langue courante). Une réponse courte
     se reconnaît entière, seule entre guillemets ou entre deux balises. */
  var suites = { la: {}, fr: {} }, LONGUEURS = { la: 3, fr: 6 }, courtes = {};
  function suitesDe(texte, n) {
    var m = mots(texte), s = [];
    for (var i = 0; i + n <= m.length; i++) s.push(m.slice(i, i + n).join(' '));
    return s;
  }
  ORDINAIRE.forEach(function (p) {
    p.elements.forEach(function (el) {
      if (el.type !== 'texte') return;
      ['la', 'fr'].forEach(function (l) { suitesDe(el[l], LONGUEURS[l]).forEach(function (s) { suites[l][s] = el.id; }); });
    });
  });
  echanges.forEach(function (e) { courtes[mots(e.reponse.la).join(' ')] = e.id; courtes[mots(e.reponse.fr).join(' ')] = e.id; });

  ['reponses.html'].concat(SCRIPTS).forEach(function (f) {
    var source = lire(f).replace(/Ad altare Dei/g, ''), vus = {};   // nom du site
    ['la', 'fr'].forEach(function (l) {
      suitesDe(source, LONGUEURS[l]).forEach(function (s) {
        var id = suites[l].hasOwnProperty(s) && suites[l][s];
        if (id && !vus[id]) { vus[id] = true; signaler(f + ' : texte du Missel recopié (« ' + s + '… », ' + id + ')'); }
      });
    });
    source.replace(/(['"])((?:\\.|(?!\1)[^\\\n])*)\1|>([^<>]+)(?=<)/g, function (tout, g, chaine, texte) {
      var m = mots(chaine || texte || '').join(' ');
      if (m && courtes.hasOwnProperty(m) && !vus[courtes[m]]) { vus[courtes[m]] = true; signaler(f + ' : réponse du Missel recopiée (« ' + (chaine || texte).trim() + ' »)'); }
      return tout;
    });
  });

  /* ---- 8. Liens vers la page ---- */
  var LIEN = /<a [^>]*href="reponses\.html"/;
  fs.readdirSync(RACINE).filter(function (n) { return /\.html$/.test(n); }).forEach(function (n) {
    if (LIEN.test(lire(n))) signaler(n + ' : la page n’a d’entrée ni dans la navigation ni sur l’accueil');
  });
  fs.readdirSync(path.join(RACINE, 'dist')).filter(function (n) { return /\.html$/.test(n); }).forEach(function (n) {
    var h = lire('dist/' + n);
    if (!/<html data-fichier-unique/.test(h)) signaler('dist/' + n + ' : attribut data-fichier-unique absent, les liens vers reponses.html paraîtraient');
    if (LIEN.test(h.replace(/<script>[\s\S]*?<\/script>/g, ''))) signaler('dist/' + n + ' : lien vers reponses.html, page absente du fichier unique');
  });

  [['Cérémonial (js/app.js)', ficheCeremonial], ['Missel (js/missel.js)', ordinaireMissel]].forEach(function (x) {
    var essais = [['basse', false, 1], ['chantee', false, 0], ['basse', true, 0]];
    essais.forEach(function (essai) {
      var html;
      try { html = x[1](essai[0], essai[1]); } catch (e) { signaler(x[0] + ' : affichage impossible (' + e.message + ')'); return; }
      var n = (html.match(/<a [^>]*href="reponses\.html"/g) || []).length;
      if (n !== essai[2]) {
        signaler(x[0] + ', messe ' + essai[0] + (essai[1] ? ', fichier unique' : '') + ' : ' + n + ' lien(s) vers reponses.html au lieu de ' + essai[2]);
      }
    });
  });

  /* Fiche du premier servant, comme l'affiche ceremonial.html */
  function ficheCeremonial(type, fichierUnique) {
    if (!ficheCeremonial.ctx) {
      var c = ficheCeremonial.ctx = vm.createContext({});
      lire('ceremonial.html').replace(/<script\s+src="([^"]+)"\s*><\/script>/g, function (t, s) {
        if (s !== 'js/theme.js' && s !== 'js/menu.js') vm.runInContext(lire(s), c, { filename: s });
        return t;
      });
    }
    var x = ficheCeremonial.ctx;
    x.document = { documentElement: { hasAttribute: function () { return fichierUnique; } } };
    var etat = x.Moteur.normaliserEtat({ type: type, eveque: false });
    return x.Moteur.rolesDisponibles(etat).servants.map(function (role) {
      var e = x.Moteur.normaliserEtat({ type: type, eveque: false, servants: etat.servants, role: role });
      return x.Rendu.fiche(e, x.Moteur.fiche(e, role));
    }).join('');
  }

  /* Ordinaire, comme l'affiche missel.html : js/missel.js construit la page
     dans un document factice, dont tout élément accepte tout. Seul compte ce
     qu'il écrit dans #contenu-ordinaire ; la suite (réglages, propre) peut
     échouer faute de vraie page. */
  function ordinaireMissel(forme, fichierUnique) {
    var ecrit = '';
    function factice(id) {
      return new Proxy(function () {}, {
        get: function (cible, nom) {
          if (nom === Symbol.toPrimitive) return function () { return ''; };
          return nom === 'length' ? 0 : factice('');
        },
        set: function (cible, nom, valeur) {
          if (id === 'contenu-ordinaire' && nom === 'innerHTML') ecrit = valeur;
          return true;
        },
        apply: function () { return factice(''); }
      });
    }
    var c = {
      document: {
        documentElement: { hasAttribute: function () { return fichierUnique; } },
        body: factice(''), getElementById: factice, querySelector: factice,
        querySelectorAll: function () { return []; }, addEventListener: function () {}
      },
      localStorage: { getItem: function () { return JSON.stringify({ forme: forme }); }, setItem: function () {} },
      location: { hash: '' }, history: {}, addEventListener: function () {}, scrollTo: function () {},
      matchMedia: function () { return { matches: true, addEventListener: function () {} }; }
    };
    c.window = c;
    vm.createContext(c);
    ['js/donnees-missel/ordinaire.js', 'js/donnees-missel/prefaces.js', 'js/donnees-missel/conclusions.js', 'js/textes.js']
      .forEach(function (s) { vm.runInContext(lire(s), c, { filename: s }); });
    try { vm.runInContext(lire('js/missel.js'), c, { filename: 'js/missel.js' }); }
    catch (e) { if (!ecrit) throw e; }
    if (!ecrit) throw new Error('#contenu-ordinaire resté vide');
    return ecrit;
  }

  return bilan;
};

/* Lancé seul */
if (require.main === module) {
  var nb = 0;
  var r = module.exports(function (m) { nb++; console.log('ERREUR : ' + m); });
  console.log('Réponses : ' + r.echanges + ' échanges, ' + r.unites + ' réponses à apprendre, ' + r.messes + ' messes à dérouler.');
  console.log(nb ? nb + ' erreur(s).' : 'Aucune erreur.');
  process.exit(nb ? 1 : 0);
}
