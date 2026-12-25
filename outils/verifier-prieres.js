/* =========================================================================
   verifier-prieres.js — Contrôles des Prières (js/prieres/)
   -------------------------------------------------------------------------
   Appelé par outils/verifier.js ; peut aussi se lancer seul :
       node outils/verifier-prieres.js

   Contrôle :
     1. les fichiers de js/prieres/ : tous chargés par prieres.html, et toutes
        les rubriques réunies dans PRIERES ;
     2. les ancres : valables et uniques dans toute la page ;
     3. le sommaire : une entrée par prière, dans l'ordre ; la recherche
        trouve une prière connue et dit qu'un mot absent ne trouve rien ;
        chaque prière a son bouton des favoris ; chaque ancre de
        prière affiche cette prière seule (la page est construite par
        js/prieres.js dans un document factice, l'ancre changée tour à tour) ;
     4. chaque prière : titres, origine du latin et du français ; éléments :
        champs, valeurs, latin et français présents et de même nombre de
        lignes, renvois et liens internes existants ;
     5. le latin : accents toniques présents, un seul par mot ; graphie en i ;
     6. les textes abrégés (« etc. », points de suspension) sont refusés ;
     7. les litanies : aucune invocation ajoutée après 1962 ; nombre
        d'invocations de chaque série ; répons à la première seulement, et
        rubrique qui dit de le répéter ;
     8. les points « à vérifier » : chaque élément a_verifier renvoie à un
        point Q ouvert de A_VERIFIER.md, et chaque point Q ouvert est employé
        (sinon avertissement) ;
     9. le rosaire (élément « mysteres ») : formule, cinq mystères par série,
        chaque jour de la semaine à une seule série, latin et dizaine.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');

var CHAMPS_RUBRIQUE = ['id', 'fr', 'prieres'];
var CHAMPS_PRIERE = ['id', 'la', 'fr', 'origine', 'elements', 'variantes'];   // variantes : selon le temps (bénédiction de la table)
var CHAMPS_ELEMENT = {
  texte: ['type', 'signe', 'la', 'fr', 'niveau', 'ref', 'note', 'traduction', 'gregorien', 'reprise', 'cle', 'repere'],
  rubrique: ['type', 'fr', 'imprime', 'niveau', 'ref', 'note', 'lien', 'cle'],   // imprime : texte de la rubrique sur le papier
  renvoi: ['type', 'cible', 'la', 'fr', 'cle', 'repere'],
  invocations: ['type', 'lignes', 'repons'],
  mysteres: ['type', 'formule', 'ordinaux', 'series', 'dizaine'],
  intertitre: ['type', 'fr', 'gregorien', 'ancre', 'sous', 'cle'],
  questions: ['type', 'titre', 'lignes']
};

/* Temps d'une variante (bénédiction de la table, 25/12), rendus par
   tempsDeLaTable (js/prieres.js) ; repas d'une variante */
var TEMPS_TABLE = ['noel', 'epiphanie', 'jeudi-saint', 'vendredi-saint', 'samedi-saint', 'paques', 'temps-pascal', 'ascension', 'pentecote'];
var REPAS = ['midi', 'soir'];
var NIVEAUX = ['rubrique', 'usage_courant', 'a_verifier'];
var SIGNES = ['versicule', 'repons'];

/* Invocations entrées après 1962 (comparées sans accents ni majuscules).
   Seulement dans la rubrique des litanies : « Mater misericordiæ » est aussi
   dans le Salve Regina. */
var INVOCATIONS_EXCLUES = [
  'mater ecclesiae', 'regina familiae', 'mater misericordiae', 'mater spei', 'solacium migrantium',
  'custos redemptoris', 'serve christi', 'minister salutis', 'fulcimen in difficultatibus',
  'patrone exsulum', 'patrone afflictorum', 'patrone pauperum'
];

/* Nombre d'invocations des séries qui ont un répons, après celles de la
   Trinité, compté dans les livres de 1962 */
var INVOCATIONS = {
  'litanies-saint-nom-de-jesus': [38, 21],
  'litanies-sacre-coeur': [33],
  'litanies-precieux-sang': [24],
  'litanies-sainte-vierge': [49],
  'litanies-saint-michel': [22],
  'litanies-saint-joseph': [26],
  'litanies-des-saints': [63, 21, 18]
};

function sansAccents(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/æ/g, 'ae').replace(/œ/g, 'oe');
}

/* Nombre de syllabes d'un mot latin sans accents : le i devant une voyelle,
   au début du mot ou entre deux voyelles, est une consonne (Iesus, eius) */
function syllabes(mot) {
  var m = mot.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/^i(?=[aeouæœ])/, 'j').replace(/([aeouæœ])i(?=[aeouæœ])/g, '$1j')
    .replace(/qu/g, 'q').replace(/ngu(?=[aeiouæœ])/g, 'ng').replace(/au/g, 'a').replace(/^eu/, 'e');
  return (m.match(/[aeiouyæœ]/g) || []).length;
}

module.exports = function (erreur, avertir) {
  avertir = avertir || function () {};
  var RACINE = path.join(__dirname, '..');
  function lire(rel) { return fs.readFileSync(path.join(RACINE, rel), 'utf8').replace(/\r\n/g, '\n'); }
  var bilan = { rubriques: 0, prieres: 0, textes: 0 };

  /* ---- 1. Chargement, comme dans la page ---- */
  var page = lire('prieres.html');
  var scripts = [];
  page.replace(/<script src="(js\/[^"]+)"/g, function (t, s) { scripts.push(s); return t; });
  var donnees = scripts.filter(function (s) { return /^js\/prieres\//.test(s); });
  fs.readdirSync(path.join(RACINE, 'js/prieres')).forEach(function (f) {
    if (donnees.indexOf('js/prieres/' + f) === -1) erreur('Prières : js/prieres/' + f + ' n’est pas chargé par prieres.html');
  });

  /* Document factice : assez pour que js/prieres.js construise la page */
  var elements = {};
  function element(id) {
    if (!elements[id]) {
      var ecoute = {};
      elements[id] = {
        innerHTML: '', textContent: '', value: '', elements: [], classList: { toggle: function () {} },
        setAttribute: function () {}, getAttribute: function () { return null; },
        addEventListener: function (type, f) { (ecoute[type] = ecoute[type] || []).push(f); },
        declencher: function (type) { (ecoute[type] || []).forEach(function (f) { f({ target: {} }); }); },
        scrollIntoView: function () {}, focus: function () {}
      };
    }
    return elements[id];
  }
  var ctx = {
    document: {
      documentElement: { hasAttribute: function () { return false; } },
      body: element('body'),
      getElementById: function (id) { return id ? element(id) : null; }
    },
    window: {
      location: { hash: '' }, history: {}, scrollTo: function () {},
      addEventListener: function (type, f) { (ecouteurs[type] = ecouteurs[type] || []).push(f); },
      matchMedia: function () { return { matches: true }; }
    }
  };
  var ecouteurs = {};
  /* Cases « Affichage » du document factice, pour contrôler les choix
     proposés (Textes.proposerAffichages) */
  var cases = ['bilingue', 'la', 'fr', 'gregorien'].map(function (v) {
    var etiquette = { hidden: false };
    return { type: 'radio', value: v, checked: false, addEventListener: function () {}, closest: function () { return etiquette; } };
  });
  element('reglages').elements = cases;
  function casesProposees() {
    return cases.filter(function (c) { return !c.closest().hidden; }).map(function (c) { return c.value; }).join(' ');
  }
  vm.createContext(ctx);
  scripts.filter(function (s) { return /^js\/(prieres|gregorien\/|textes|favoris-recherche)/.test(s); }).forEach(function (f) {
    try { vm.runInContext(lire(f), ctx, { filename: f }); }
    catch (e) { erreur('Prières : exécution de ' + f + ' : ' + e.message); }
  });
  var PRIERES = ctx.PRIERES;
  if (!Array.isArray(PRIERES)) { erreur('Prières : PRIERES doit être une liste'); return bilan; }
  Object.keys(ctx).forEach(function (nom) {
    if (/^PRIERES_/.test(nom) && PRIERES.indexOf(ctx[nom]) === -1) erreur('Prières : ' + nom + ' n’est pas dans PRIERES (js/prieres/prieres.js)');
  });

  /* ---- 2. Ancres : celles de la page, des rubriques et des prières ---- */
  var ancres = {};
  function declarer(id, ou) {
    if (!/^[a-z][a-z0-9-]*$/.test(id || '')) erreur(ou + ' : ancre invalide « ' + id + ' »');
    if (ancres[id]) erreur(ou + ' : ancre en double « ' + id + ' » (' + ancres[id] + ')');
    ancres[id] = ou;
  }
  page.replace(/\sid="([^"]+)"/g, function (t, id) { declarer(id, 'prieres.html'); return t; });
  declarer('titre-favoris', 'js/prieres.js');   // titre de la liste des favoris
  PRIERES.forEach(function (r) {
    declarer(r.id, 'Prières, rubrique ' + r.id);
    r.prieres.forEach(function (p) {
      declarer(p.id, 'Prières, ' + p.id); declarer('titre-' + p.id, 'titre de ' + p.id);
      // Ancre d'un intertitre : ancienne adresse d'une page réunie (rosaire)
      p.elements.forEach(function (el) { if (el.type === 'intertitre' && el.ancre) declarer(el.ancre, 'Prières, ' + p.id + ', partie'); });
    });
  });

  /* ---- 3. Sommaire et textes affichés ---- */
  function releve(html, motif) {
    var liste = [];
    html.replace(motif, function (t, id) { liste.push(id); return t; });
    return liste.join(' ');
  }
  var attendu = PRIERES.map(function (r) { return r.prieres.map(function (p) { return p.id; }).join(' '); }).join(' ');
  if (releve(element('sommaire').innerHTML, /<a [^>]*href="#([^"]+)"/g) !== attendu) erreur('Prières : le sommaire ne correspond pas aux prières');
  if (!element('vue-priere').hidden || element('vue-sommaire').hidden) erreur('Prières : sans ancre, la page doit afficher le sommaire');
  // Recherche : sans accents ; une prière connue est trouvée, un mot absent ne trouve rien
  var exemple = PRIERES[0] && PRIERES[0].prieres[0];
  if (exemple) {
    element('recherche').value = exemple.la.toUpperCase();
    element('recherche').declencher('input');
    if (element('resultats').hidden || element('resultats').innerHTML.indexOf('href="#' + exemple.id + '"') === -1) erreur('Prières : la recherche « ' + exemple.la.toUpperCase() + ' » ne trouve pas ' + exemple.id);
    element('recherche').value = 'qqqzzz';
    element('recherche').declencher('input');
    if (element('etat-recherche').textContent.indexOf('Aucune prière') !== 0) erreur('Prières : une recherche sans résultat doit le dire');
    element('recherche').value = '';
    element('recherche').declencher('input');
    if (!element('resultats').hidden || element('sommaire').hidden) erreur('Prières : recherche vide : le sommaire doit revenir');
  }
  PRIERES.forEach(function (r) {
    r.prieres.forEach(function (p) {
      ctx.window.location.hash = '#' + p.id;
      (ecouteurs.hashchange || []).forEach(function (f) { f(); });
      // Case « Partition » : seulement s'il y en a une
      var aPartition = (ctx.GREGORIEN_PRIERES || []).some(function (g) { return g.ancre === p.id; });
      if (casesProposees() !== 'bilingue la fr' + (aPartition ? ' gregorien' : '')) erreur('Prières : ' + p.id + ' : choix d’affichage proposés : ' + casesProposees());
      if (element('contenu-prieres').innerHTML.indexOf('data-favori="' + p.id + '"') === -1) erreur('Prières : ' + p.id + ' : bouton des favoris absent');
      // Chaque intertitre ouvre une partie repliable, repliée au départ
      // (sous-intertitre : titre dans la partie, sans en ouvrir une)
      var nbIntertitres = p.elements.filter(function (e) { return e.type === 'intertitre' && !e.sous; }).length;
      var parties = element('contenu-prieres').innerHTML.match(/<details class="partie-texte[^>]*>/g) || [];
      if (parties.length !== nbIntertitres) erreur('Prières : ' + p.id + ' : une partie repliable par intertitre (hors sous-intertitres)');
      if (parties.some(function (d) { return / open[ >]/.test(d); })) erreur('Prières : ' + p.id + ' : partie ouverte au départ (elle doit être repliée)');
      if (releve(element('contenu-prieres').innerHTML, /<article class="partie-missel priere" data-priere="([^"]+)"/g) !== p.id || element('vue-priere').hidden) {
        erreur('Prières : l’ancre #' + p.id + ' n’affiche pas cette prière seule');
      }
    });
  });

  // Temps de la bénédiction de la table : dates connues (Pâques 2027 : 28 mars),
  // « midi/soir » (un seul nom si les deux repas ont le même temps)
  var tempsReel = ctx.window.tempsDeLaTable;
  if (typeof tempsReel !== 'function') erreur('Prières : tempsDeLaTable absent de js/prieres.js');
  else [
    ['2026-12-24', '-'], ['2026-12-25', 'noel'], ['2027-01-04', 'noel'], ['2027-01-05', 'noel/epiphanie'], ['2027-01-13', 'epiphanie'], ['2027-01-14', '-'],
    ['2027-03-24', '-'], ['2027-03-25', 'jeudi-saint'], ['2027-03-26', 'vendredi-saint'], ['2027-03-27', 'samedi-saint'],
    ['2027-03-28', 'paques'], ['2027-04-03', 'paques/temps-pascal'], ['2027-05-05', 'temps-pascal'], ['2027-05-06', 'ascension'],
    ['2027-05-14', 'ascension'], ['2027-05-15', 'pentecote'], ['2027-05-22', 'pentecote/-'], ['2027-05-23', '-'],
    ['2026-04-05', 'paques'], ['2026-05-14', 'ascension']
  ].forEach(function (essai) {
    var t = essai[0].split('-').map(Number);
    var r = tempsReel(new Date(t[0], t[1] - 1, t[2], 12));
    var midi = r.midi || '-', soir = r.soir || '-';
    var obtenu = midi === soir ? midi : midi + '/' + soir;
    if (obtenu !== essai[1]) erreur('Prières : tempsDeLaTable(' + essai[0] + ') donne « ' + obtenu + ' » au lieu de « ' + essai[1] + ' »');
  });

  // Prière selon le temps : à chaque temps, chaque variante remplace bien
  // ses éléments de base (ils perdent leur data-element) par les siens
  PRIERES.forEach(function (r) {
    r.prieres.forEach(function (p) {
      if (!p.variantes || typeof tempsReel !== 'function') return;
      TEMPS_TABLE.forEach(function (t) {
        ctx.window.tempsDeLaTable = function () { return { midi: t, soir: t }; };
        ctx.window.location.hash = '#sommaire';
        (ecouteurs.hashchange || []).forEach(function (f) { f(); });
        ctx.window.location.hash = '#' + p.id;
        (ecouteurs.hashchange || []).forEach(function (f) { f(); });
        var html = element('contenu-prieres').innerHTML;
        p.variantes.forEach(function (v, k) {
          if (v.temps.indexOf(t) === -1) return;
          var ou = 'Prières : ' + p.id + ', variante ' + (k + 1) + ' (' + t + ')';
          // premier texte latin de la variante, sinon sa première rubrique (jusqu'au premier mot en italique)
          var texte = v.par.filter(function (e) { return e.type === 'texte'; })[0] || v.par.filter(function (e) { return e.type === 'rubrique'; })[0];
          var debut = texte && ctx.Textes.echapper((texte.la || texte.fr).split('\n')[0].split('*')[0]);
          if (debut && html.indexOf(debut) === -1) erreur(ou + ' : son texte n’est pas affiché (« ' + debut + ' »)');
          v.remplace.forEach(function (c) {
            var n = p.elements.findIndex(function (e) { return e.cle === c; });
            if (n !== -1 && p.elements[n].type !== 'intertitre' && html.indexOf('data-element="' + n + '"') !== -1) erreur(ou + ' : l’élément « ' + c + ' » reste affiché');
          });
        });
      });
      ctx.window.tempsDeLaTable = tempsReel;
    });
  });

  // Ancienne adresse d'une partie : ouvre la prière qui la contient
  PRIERES.forEach(function (r) {
    r.prieres.forEach(function (p) {
      p.elements.forEach(function (el) {
        if (el.type !== 'intertitre' || !el.ancre) return;
        ctx.window.location.hash = '#' + el.ancre;
        (ecouteurs.hashchange || []).forEach(function (f) { f(); });
        if (element('contenu-prieres').innerHTML.indexOf('data-priere="' + p.id + '"') === -1 || element('vue-priere').hidden) erreur('Prières : l’ancre #' + el.ancre + ' n’ouvre pas ' + p.id);
        if (element('contenu-prieres').innerHTML.indexOf('data-ancre="' + el.ancre + '"') === -1) erreur('Prières : #' + el.ancre + ' : partie sans data-ancre');
      });
    });
  });

  /* ---- 8. Points Q ouverts ---- */
  var ouverts = {};
  (lire('A_VERIFIER.md').split(/^## Points résolus/m)[0].match(/^\| (Q\d{2}) \|/gm) || []).forEach(function (s) {
    ouverts[s.replace(/[|\s]/g, '')] = false;
  });

  function champs(objet, permis, ou) {
    Object.keys(objet).forEach(function (k) { if (permis.indexOf(k) === -1) erreur(ou + ' : champ inconnu « ' + k + ' »'); });
  }

  /* ---- 5. Accents du latin (« Israël » s'écrit sans accent, comme dans le Missel) ---- */
  function controlerLatin(texte, ou) {
    (texte.normalize('NFC').match(/[\p{L}\u0301]+/gu) || []).forEach(function (mot) {
      var accents = (mot.normalize('NFD').match(/\u0301/g) || []).length;
      if (accents > 1) erreur(ou + ' : deux accents dans « ' + mot + ' »');
      if (accents === 0 && syllabes(mot) >= 3 && mot !== 'Israël') erreur(ou + ' : accent tonique manquant dans « ' + mot + ' »');
      if (/j/i.test(mot)) erreur(ou + ' : graphie en i attendue dans « ' + mot + ' »');
    });
  }

  /* ---- 7. Litanies ---- */
  function controlerInvocations(el, oe) {
    if (!Array.isArray(el.lignes) || !el.lignes.length) { erreur(oe + ' : aucune invocation'); return; }
    function paire(la, fr, ou) {
      bilan.textes++;
      if (!la || !fr) { erreur(ou + ' : latin ou français vide'); return; }
      controlerLatin(la, ou);
      if (/\betc\b|…|\.\.\.|\n/i.test(la + ' ' + fr)) erreur(ou + ' : texte abrégé ou sur deux lignes');
      INVOCATIONS_EXCLUES.forEach(function (inv) {
        if (sansAccents(la).indexOf(inv) !== -1) erreur(ou + ' : invocation postérieure à 1962 « ' + inv + ' »');
      });
    }
    if (el.repons) paire(el.repons.la, el.repons.fr, oe + ', répons');
    el.lignes.forEach(function (ligne, i) {
      var ou = oe + ', invocation ' + (i + 1);
      paire(ligne[0], ligne[1], ou);
      if (ligne[2]) paire(ligne[2].la, ligne[2].fr, ou + ', répons');
      [ligne[0], ligne[1]].forEach(function (t) {
        if (el.repons ? /[.,;:]$/.test(t) : !/\.$/.test(t)) erreur(ou + ' : ponctuation finale « ' + t + ' »');
      });
    });
  }

  function controlerLitanie(p, ou) {
    var series = p.elements.filter(function (el) { return el.type === 'invocations' && el.repons; });
    var nombres = series.slice(1).map(function (el) { return el.lignes.length; }).join(', ');
    var attendus = (INVOCATIONS[p.id] || []).join(', ');
    if (!series.length || series[0].lignes.length !== 4) erreur(ou + ' : la première série doit être celle de la Trinité');
    if (nombres !== attendus) erreur(ou + ' : ' + nombres + ' invocations, ' + (attendus || 'aucune') + ' attendues');
    var repeter = p.elements.findIndex(function (el) { return el.type === 'rubrique' && /se répète après chacune/.test(el.fr); });
    if (repeter === -1 || repeter > p.elements.indexOf(series[0])) erreur(ou + ' : rubrique « le répons se répète après chacune » absente avant la première série');
  }

  /* ---- Variantes selon le temps (bénédiction de la table, 25/12) ----
     temps (liste), repas (partie d'intertitre de même clé), remplace (clés
     d'éléments de base de cette partie ; une clé d'intertitre remplace
     tout le contenu de la partie), par (éléments, contrôlés comme les autres) */
  function controlerVariantes(p, ou) {
    var cles = {}, partieDe = {}, partie = null;
    p.elements.forEach(function (el, i) {
      if (el.type === 'intertitre' && !el.sous) partie = el.cle || null;
      if (!el.cle) return;
      if (el.cle in cles) erreur(ou + ' : clé « ' + el.cle + ' » en double');
      cles[el.cle] = i; partieDe[el.cle] = el.type === 'intertitre' && !el.sous ? el.cle : partie;
    });
    if (!Array.isArray(p.variantes) || !p.variantes.length) { erreur(ou + ' : variantes vides'); return; }
    var utilisees = {}, reperes = {};
    p.variantes.forEach(function (v, k) {
      var ov = ou + ', variante ' + (k + 1);
      champs(v, ['temps', 'repas', 'remplace', 'par'], ov);
      if (!Array.isArray(v.temps) || !v.temps.length || v.temps.some(function (t) { return TEMPS_TABLE.indexOf(t) === -1; })) erreur(ov + ' : temps inconnu « ' + v.temps + ' »');
      if (REPAS.indexOf(v.repas) === -1 || !(v.repas in cles)) erreur(ov + ' : repas « ' + v.repas + ' » sans partie de cette clé');
      if (!Array.isArray(v.remplace) || !v.remplace.length) { erreur(ov + ' : rien à remplacer'); return; }
      var avant = -1;
      v.remplace.forEach(function (c) {
        if (!(c in cles)) { erreur(ov + ' : clé « ' + c + ' » inconnue'); return; }
        if (partieDe[c] !== v.repas) erreur(ov + ' : clé « ' + c + ' » hors de la partie ' + v.repas);
        if (cles[c] <= avant) erreur(ov + ' : clés à donner dans l’ordre de la prière');
        avant = cles[c];
        (v.temps || []).forEach(function (t) {
          var u = t + ' ' + c;
          if (utilisees[u]) erreur(ov + ' : « ' + c + ' » déjà remplacée au temps ' + t);
          utilisees[u] = true;
        });
      });
      if (!Array.isArray(v.par) || !v.par.length) { erreur(ov + ' : aucun élément de remplacement'); return; }
      v.par.forEach(function (el, i) {
        var oe = ov + ', élément ' + (i + 1);
        if (el.cle) erreur(oe + ' : pas de clé dans une variante');
        // Repère : data-element="<repas>-<repère>", où se place une partition
        if ('repere' in el) {
          if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(el.repere || '')) erreur(oe + ' : repère en minuscules, chiffres et tirets');
          var r = v.repas + '-' + el.repere;
          if (reperes[r] && reperes[r] !== el) erreur(oe + ' : repère « ' + r + ' » en double');
          reperes[r] = el;
        }
        controlerElement(el, oe, true);
      });
    });
  }

  /* ---- 4 et 6. Un élément ---- */
  function controlerElement(el, oe, dansVariante) {
      if (!CHAMPS_ELEMENT[el.type]) { erreur(oe + ' : type invalide « ' + el.type + ' »'); return; }
      champs(el, CHAMPS_ELEMENT[el.type], oe);
      if ('repere' in el && !dansVariante) erreur(oe + ' : repère seulement sur un élément de variante (les autres ont leur numéro)');
      if ('gregorien' in el && el.gregorien !== true) erreur(oe + ' : gregorien vaut true (élément affiché seulement en grégorien)');
      if (el.type === 'invocations') { controlerInvocations(el, oe); return; }
      if (el.type === 'mysteres') { controlerMysteres(el, oe); return; }
      if (el.type === 'questions') {
        if (!Array.isArray(el.lignes) || !el.lignes.length) { erreur(oe + ' : aucune question'); return; }
        el.lignes.forEach(function (l, k) {
          bilan.textes++;
          var t = Array.isArray(l) ? (l.length === 2 && l[0] && l[1] ? l.join(' ') : '') : l;
          if (!t || /\betc\b|…|\.\.\.|\n|\*/.test(t)) erreur(oe + ', question ' + (k + 1) + ' : texte vide, abrégé ou mal formé');
        });
        return;
      }
      if (!el.fr || !String(el.fr).trim()) { erreur(oe + ' : français vide'); return; }
      if (el.type === 'intertitre') {
        if ('sous' in el && el.sous !== true) erreur(oe + ' : sous vaut true (sous-intertitre)');
        return;
      }
      if (/\betc\b|…|\.\.\./i.test((el.la || '') + ' ' + el.fr)) erreur(oe + ' : texte abrégé');
      if (/[✠✛]/.test((el.la || '') + el.fr)) erreur(oe + ' : croix à écrire « + » (la police n’a pas ce signe)');
      if (el.niveau !== undefined && NIVEAUX.indexOf(el.niveau) === -1) erreur(oe + ' : niveau invalide « ' + el.niveau + ' »');
      if (el.niveau === 'a_verifier') {
        if (!(el.ref in ouverts)) erreur(oe + ' : point « ' + el.ref + ' » absent des points ouverts de A_VERIFIER.md');
        else ouverts[el.ref] = true;
      } else if (el.ref !== undefined) erreur(oe + ' : ref sans niveau a_verifier');

      if (el.type === 'rubrique') {
        if (!el.niveau) erreur(oe + ' : niveau manquant');
        if (el.lien) {
          var href = String(el.lien.href || '');
          if (!el.lien.texte) erreur(oe + ' : lien sans texte');
          if (href.charAt(0) === '#' ? !ancres[href.slice(1)] : !fs.existsSync(path.join(RACINE, href.split('#')[0]))) erreur(oe + ' : lien invalide « ' + href + ' »');
        }
        return;
      }

      bilan.textes++;
      if (!el.la || !String(el.la).trim()) { erreur(oe + ' : latin vide'); return; }
      if (el.la.split('\n').length !== el.fr.split('\n').length) erreur(oe + ' : nombre de lignes différent en latin et en français');
      if (el.signe !== undefined && SIGNES.indexOf(el.signe) === -1) erreur(oe + ' : signe invalide « ' + el.signe + ' »');
      controlerLatin(el.la, oe);
      if (el.traduction !== undefined) {
        var tr = String(el.traduction);
        if (!tr.trim() || /\betc\b|…|\.\.\./i.test(tr)) erreur(oe + ' : traduction vide ou abrégée');
        if (tr.split('\n').length !== el.la.split('\n').length) erreur(oe + ' : nombre de lignes différent en latin et dans la traduction');
        if (tr === el.fr) erreur(oe + ' : traduction identique au français (champ inutile)');
      }
      if (el.type === 'renvoi' && !PRIERES.some(function (x) { return x.prieres.some(function (y) { return y.id === el.cible; }); })) {
        erreur(oe + ' : renvoi vers une prière absente « ' + el.cible + ' »');
      }
  }

  /* ---- 9. Rosaire ---- */
  function controlerMysteres(el, oe) {
    var CLES = ['{ordinal}', '{serie}', '{mystere}', '{fruit}'];
    ['la', 'fr'].forEach(function (langue) {
      var f = (el.formule || {})[langue] || '';
      CLES.forEach(function (cle) { if (f.indexOf(cle) === -1) erreur(oe + ' : formule ' + langue + ' sans ' + cle); });
      if (!el.ordinaux || !Array.isArray(el.ordinaux[langue]) || el.ordinaux[langue].length !== 5) erreur(oe + ' : cinq ordinaux attendus en ' + langue);
    });
    if (el.formule && el.formule.la) controlerLatin(el.formule.la.replace(/\{[a-z]+\}/g, ''), oe + ', formule');
    if (el.ordinaux && el.ordinaux.la) el.ordinaux.la.forEach(function (o) { controlerLatin(o, oe + ', ordinaux'); });
    var jours = [];
    (el.series || []).forEach(function (serie) {
      var os = oe + ', série ' + serie.id;
      champs(serie, ['id', 'la', 'fr', 'precision', 'jours', 'adjectif', 'mysteres'], os);
      if (!serie.la || !serie.fr || !serie.precision || !serie.adjectif || !serie.adjectif.la || !serie.adjectif.fr) erreur(os + ' : titre, précision ou adjectif manquant');
      else { controlerLatin(serie.la, os); controlerLatin(serie.adjectif.la, os); }
      (serie.jours || []).forEach(function (j) {
        if (jours.indexOf(j) !== -1 || j < 0 || j > 6) erreur(os + ' : jour ' + j + ' invalide ou déjà pris');
        jours.push(j);
      });
      if (!Array.isArray(serie.mysteres) || serie.mysteres.length !== 5) { erreur(os + ' : cinq mystères attendus'); return; }
      serie.mysteres.forEach(function (m, k) {
        var om = os + ', mystère ' + (k + 1);
        bilan.textes++;
        if (m.length !== 5 || m.some(function (t) { return !t || /\betc\b|…|\.\.\.|\n/.test(t); })) { erreur(om + ' : cinq textes complets attendus'); return; }
        controlerLatin(m[0], om);
        controlerLatin(m[2], om + ', fruit');
        if (!/^(de |du |des )/.test(m[3])) erreur(om + ' : fruit français à écrire avec « de »');
        if (m[4].length > 30) erreur(om + ' : nom court trop long pour le menu');
      });
    });
    if (jours.length !== 7) erreur(oe + ' : chaque jour de la semaine doit avoir sa série (' + jours.length + ' sur 7)');
    if (!Array.isArray(el.dizaine) || !el.dizaine.length) erreur(oe + ' : dizaine vide');
    else el.dizaine.forEach(function (d, i) { controlerElement(d, oe + ', dizaine ' + (i + 1)); });
  }

  /* ---- 4 et 6. Prières ---- */
  PRIERES.forEach(function (r) {
    bilan.rubriques++;
    champs(r, CHAMPS_RUBRIQUE, 'Prières, rubrique ' + r.id);
    if (!r.fr) erreur('Prières, rubrique ' + r.id + ' : titre manquant');
    if (!r.prieres.length) erreur('Prières, rubrique ' + r.id + ' : aucune prière');
    r.prieres.forEach(function (p) {
      var ou = 'Prières, ' + p.id;
      bilan.prieres++;
      champs(p, CHAMPS_PRIERE, ou);
      if (!p.la || !p.fr) erreur(ou + ' : titre latin ou français manquant');
      else controlerLatin(p.la, ou + ', titre');
      if (!p.origine || !p.origine.la || !p.origine.fr) erreur(ou + ' : origine du latin ou du français non renseignée');
      if (!p.elements || !p.elements.some(function (el) { return el.type === 'texte' || el.type === 'mysteres' || el.type === 'questions'; })) { erreur(ou + ' : aucun texte'); return; }

      p.elements.forEach(function (el, i) { controlerElement(el, ou + ', élément ' + (i + 1)); });
      if (p.variantes) controlerVariantes(p, ou);
      if (r.id === 'litanies') controlerLitanie(p, ou);
    });
  });

  Object.keys(ouverts).forEach(function (q) {
    if (!ouverts[q]) avertir('Point ouvert ' + q + ' : aucune prière n’y renvoie (il peut concerner une phase à venir).');
  });
  return bilan;
};

/* Lancé seul */
if (require.main === module) {
  var nb = 0;
  var r = module.exports(function (m) { nb++; console.log('ERREUR : ' + m); }, function (m) { console.log('Avertissement : ' + m); });
  console.log('Prières : ' + r.rubriques + ' rubriques, ' + r.prieres + ' prières, ' + r.textes + ' textes.');
  console.log(nb ? nb + ' erreur(s).' : 'Aucune erreur.');
  process.exit(nb ? 1 : 0);
}
