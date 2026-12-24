/* =========================================================================
   verifier-ordo.js — Contrôles de l'Ordo (js/ordo/), appelés par verifier.js
   -------------------------------------------------------------------------
   1. Données du sanctoral : champs obligatoires, valeurs permises, dates
      réelles, points « à vérifier » présents dans A_VERIFIER.md ; un code
      de messe unique par fête, qui commence par sa date.
   2. Chaque jour de 1990 à 2100 : une célébration complète (nom, classe,
      couleur, Gloria, Credo, préface connue) et ses codes de messe (champ
      « messes »), vide seulement les Vendredi et Samedi saints.
   3. Dates de Pâques connues et jours de référence, vérifiés un par un
      (préséance, transferts, années bissextiles, Quatre-Temps…),
      puis jours de référence des codes de messe, des Communicantes, du
      jeûne et de l'abstinence.
   Renvoie aussi « codes » : tous les codes que l'Ordo peut donner.
   ========================================================================= */

var fs = require('fs');
var path = require('path');
var vm = require('vm');

module.exports = function (erreur) {
  var RACINE = path.join(__dirname, '..');
  var ctx = {};
  vm.createContext(ctx);
  ['js/ordo/sanctoral.js', 'js/ordo/ordo.js'].forEach(function (f) {
    vm.runInContext(fs.readFileSync(path.join(RACINE, f), 'utf8'), ctx, { filename: f });
  });
  var S = ctx.DONNEES_SANCTORAL, Ordo = ctx.Ordo;
  var COULEURS = ['blanc', 'rouge', 'vert', 'violet', 'rose', 'noir'];
  var GENRES = ['seigneur', 'vierge', 'joseph', 'apotre', 'evangeliste', 'saint', 'ange', 'dedicace', 'defunts', 'vigile'];
  var CHAMPS = ['code', 'messes', 'nom', 'qualite', 'classe', 'couleur', 'genre', 'seigneur', 'preface', 'credo', 'gloria', 'verifier', 'passeAvantAvent', 'transfertPrioritaire'];
  var JOURS_MOIS = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  var aVerifier = fs.readFileSync(path.join(RACINE, 'A_VERIFIER.md'), 'utf8');

  /* Code de messe : minuscules sans accents, mots et nombres séparés par un tiret */
  var FORME_CODE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
  var codesFetes = {};

  /* ---- 1. Données ---- */
  Object.keys(S).forEach(function (cle) {
    var m = /^(\d\d)-(\d\d)$/.exec(cle);
    if (!m || +m[1] < 1 || +m[1] > 12 || +m[2] < 1 || +m[2] > JOURS_MOIS[+m[1] - 1]) erreur('sanctoral : date impossible « ' + cle + ' »');
    (Array.isArray(S[cle]) ? S[cle] : [S[cle]]).forEach(function (f) {
      var ou = 'sanctoral ' + cle + ' (' + f.nom + ')';
      Object.keys(f).forEach(function (k) { if (CHAMPS.indexOf(k) === -1) erreur(ou + ' : champ inconnu « ' + k + ' »'); });
      if (!f.nom) erreur(ou + ' : nom manquant');
      if (!f.code) erreur(ou + ' : code de messe manquant');
      [f.code].concat(f.messes || []).forEach(function (c) {
        if (!c) return;
        if (!FORME_CODE.test(c)) erreur(ou + ' : code mal formé « ' + c + ' »');
        if (c.indexOf(cle + '-') !== 0) erreur(ou + ' : le code « ' + c + ' » doit commencer par « ' + cle + '- »');
        if (codesFetes[c]) erreur(ou + ' : code « ' + c + ' » déjà donné le ' + codesFetes[c]);
        codesFetes[c] = cle;
      });
      if ([1, 2, 3].indexOf(f.classe) === -1) erreur(ou + ' : classe invalide');
      if (COULEURS.indexOf(f.couleur) === -1) erreur(ou + ' : couleur invalide');
      if (GENRES.indexOf(f.genre) === -1) erreur(ou + ' : genre invalide');
      if (f.preface && !Ordo.PREFACES[f.preface]) erreur(ou + ' : préface inconnue « ' + f.preface + ' »');
      if (f.genre === 'seigneur' && !f.preface) erreur(ou + ' : une fête du Seigneur doit nommer sa préface');
      if (f.verifier && aVerifier.indexOf('| ' + f.verifier + ' |') === -1) erreur(ou + ' : point ' + f.verifier + ' absent de A_VERIFIER.md');
    });
  });

  /* ---- 2. Tous les jours de 1990 à 2100 ---- */
  var nbJours = 0, codes = {};
  for (var a = 1990; a <= 2100; a++) {
    var pa = Ordo.paques(a), paques = Date.UTC(a, pa.m - 1, pa.j);
    for (var mo = 1; mo <= 12; mo++) {
      var dernier = new Date(Date.UTC(a, mo, 0)).getUTCDate();
      for (var j = 1; j <= dernier; j++) {
        var r = Ordo.jour(a, mo, j), ou = 'ordo ' + a + '-' + mo + '-' + j;
        nbJours++;
        if (!r.nom || /undefined|NaN/.test(r.nom)) erreur(ou + ' : nom invalide « ' + r.nom + ' »');
        if ([1, 2, 3, 4].indexOf(r.classe) === -1) erreur(ou + ' : classe invalide');
        if (COULEURS.indexOf(r.couleur) === -1) erreur(ou + ' : couleur invalide');
        if (/undefined/.test(Ordo.rang(r))) erreur(ou + ' : rang invalide');
        if (r.messe && (typeof r.gloria !== 'boolean' || typeof r.credo !== 'boolean' || !r.prefaceNom)) erreur(ou + ' : Gloria, Credo ou préface manquant');
        if (r.verifier) r.verifier.split(' ').forEach(function (v) {
          if (aVerifier.indexOf('| ' + v + ' |') === -1) erreur(ou + ' : point ' + v + ' absent de A_VERIFIER.md');
        });
        if (r.messe && !r.communicantesNom) erreur(ou + ' : Communicantes manquant');
        var avantPaques = (paques - Date.UTC(a, mo - 1, j)) / 86400000;
        /* Jeûne et abstinence : une réponse chaque jour, jamais le dimanche ;
           abstinence tous les vendredis, sauf aux fêtes de précepte et au Sacré-Cœur */
        if (typeof r.jeune !== 'boolean' || typeof r.abstinence !== 'boolean' || !r.penitenceNom) erreur(ou + ' : jeûne ou abstinence manquant');
        if (r.date.semaine === 0 && (r.jeune || r.abstinence)) erreur(ou + ' : jeûne ou abstinence un dimanche');
        if (r.date.semaine === 5 && !r.abstinence && avantPaques !== -68 && ['1-1', '1-6', '6-29', '8-15', '11-1', '12-8', '12-25'].indexOf(mo + '-' + j) === -1) erreur(ou + ' : vendredi sans abstinence');
        if (/Quatre-Temps/.test(r.nom) && !(r.jeune && r.abstinence)) erreur(ou + ' : Quatre-Temps sans jeûne ou sans abstinence');
        /* Codes de messe : aucun les Vendredi et Samedi saints, au moins un les autres jours */
        var sansMesse = avantPaques === 2 || avantPaques === 1;
        if (!Array.isArray(r.messes)) erreur(ou + ' : liste « messes » manquante');
        else {
          if (sansMesse !== (r.messes.length === 0)) erreur(ou + ' (' + r.nom + ') : ' + r.messes.length + ' code(s) de messe');
          r.messes.forEach(function (c) {
            if (!FORME_CODE.test(c || '') || /undefined|null/.test(c)) erreur(ou + ' (' + r.nom + ') : code mal formé « ' + c + ' »');
            codes[c] = true;
          });
        }
      }
    }
  }

  /* ---- 3. Références ---- */
  var PAQUES = { 2000: '4-23', 2008: '3-23', 2011: '4-24', 2019: '4-21', 2024: '3-31', 2025: '4-20', 2026: '4-5', 2027: '3-28', 2035: '3-25', 2038: '4-25' };
  Object.keys(PAQUES).forEach(function (an) {
    var p = Ordo.paques(+an);
    if (p.m + '-' + p.j !== PAQUES[an]) erreur('Pâques ' + an + ' : ' + p.m + '-' + p.j + ' au lieu de ' + PAQUES[an]);
  });

  /* date, début du nom, couleur, Gloria, Credo, préface (clé), transfert éventuel */
  var REFERENCES = [
    ['2026-12-14', 'Lundi de la 3e semaine de l’Avent', 'violet', false, false, 'avent'],
    ['2026-12-13', '3e dimanche de l’Avent', 'rose', false, true, 'avent'],
    ['2024-12-08', 'Immaculée Conception', 'blanc', true, true, 'vierge'],      // un dimanche de l'Avent
    ['2026-12-16', 'Mercredi des Quatre-Temps de l’Avent', 'violet', false, false, 'avent'],
    ['2026-12-03', 'Saint François Xavier', 'blanc', true, false, 'saints'],
    ['2026-12-21', 'Saint Thomas', 'rouge', true, true, 'apotres'],
    ['2026-12-28', 'Les saints Innocents', 'rouge', true, true, 'nativite'],
    ['2026-12-27', 'Dimanche dans l’octave', 'blanc', true, true, 'nativite'],             // V133
    ['2026-12-30', 'VIe jour dans l’octave', 'blanc', true, true, 'nativite'],             // V133
    ['2021-12-26', 'Dimanche dans l’octave', 'blanc', true, true, 'nativite'],             // V133
    ['2022-12-30', 'VIe jour dans l’octave', 'blanc', true, true, 'nativite'],             // V133 : Noël un dimanche
    ['2027-01-02', 'Sainte Marie au samedi', 'blanc', true, false, 'vierge'],              // V134
    ['2027-04-10', 'Sainte Marie au samedi', 'blanc', true, false, 'vierge'],              // V134
    ['2026-11-08', '24e dimanche après la Pentecôte', 'vert', true, true, 'trinite'],      // V135
    ['2027-04-23', 'Vendredi de la 3e semaine après Pâques', 'blanc', true, false, 'paques'], // V136
    ['2027-06-23', 'Vigile de saint Jean-Baptiste', 'violet', false, false, 'commune'],    // V137
    ['2027-06-25', 'Saint Guillaume', 'blanc', true, false, 'saints'],                     // V138
    ['2027-07-16', 'Vendredi de la 8e semaine après la Pentecôte', 'vert', false, false, 'commune'], // V139
    ['2027-07-28', 'Saints Nazaire et Celse', 'rouge', true, false, 'saints'],             // V140
    ['2028-08-08', 'Saint Jean-Marie Vianney', 'blanc', true, false, 'saints'],            // V141
    ['2028-10-23', 'Saint Antoine-Marie Claret', 'blanc', true, false, 'saints'],          // V142
    ['2027-01-03', 'Très Saint Nom de Jésus', 'blanc', true, true, 'nativite'],
    ['2027-01-10', 'La Sainte Famille', 'blanc', true, true, 'epiphanie'],
    ['2027-01-13', 'Commémoraison du Baptême', 'blanc', true, true, 'epiphanie'],
    ['2027-01-17', '2e dimanche après l’Épiphanie', 'vert', true, true, 'trinite'],
    ['2025-02-02', 'Purification', 'blanc', true, true, 'nativite'],              // un dimanche
    ['2027-02-10', 'Mercredi des Cendres', 'violet', false, false, 'careme'],
    ['2026-03-07', 'Samedi de la 2e semaine de Carême', 'violet', false, false, 'careme'],  // saint Thomas d'Aquin en Carême
    ['2027-03-07', '4e dimanche de Carême', 'rose', false, true, 'careme'],
    ['2027-03-25', 'Jeudi saint', 'blanc', true, false, 'croix'],
    ['2027-04-05', 'Annonciation', 'blanc', true, true, 'vierge', '25 mars'],
    ['2022-06-25', 'Nativité de saint Jean-Baptiste', 'blanc', true, true, 'saints', '24 juin'],
    ['2022-06-24', 'Sacré-Cœur', 'blanc', true, true, 'sacre-coeur'],
    ['2025-11-03', 'Commémoraison de tous les fidèles défunts', 'noir', false, false, 'defunts'],
    ['2025-11-09', 'Dédicace de l’archibasilique', 'blanc', true, true, 'trinite'],           // V145 : un dimanche
    ['2026-11-09', 'Dédicace de l’archibasilique', 'blanc', true, true, 'commune'],
    ['2028-08-06', 'Transfiguration', 'blanc', true, true, 'trinite'],                       // V145
    ['2030-09-29', 'Dédicace de saint Michel', 'blanc', true, true, 'trinite'],              // V145
    ['2028-04-25', 'Saint Marc', 'rouge', true, true, 'apotres'],                            // V144
    ['2027-10-18', 'Saint Luc', 'rouge', true, true, 'apotres'],                             // V144
    ['2031-08-09', 'Sainte Marie au samedi', 'blanc', true, false, 'vierge'],                // V146 : saint Laurent un dimanche
    ['2022-06-23', 'Jeudi de la 2e semaine après la Pentecôte', 'vert', false, false, 'commune'], // V146 : saint Jean transféré
    ['2011-07-01', 'Sacré-Cœur', 'blanc', true, true, 'sacre-coeur'],                        // V147
    ['2011-07-04', 'Lundi de la 3e semaine après la Pentecôte', 'vert', false, false, 'commune'], // V147 : Précieux Sang omis
    ['2025-08-10', '9e dimanche après la Pentecôte', 'vert', true, true, 'trinite'],
    ['2028-02-25', 'Saint Matthias', 'rouge', true, true, 'apotres'],
    ['2028-02-28', 'Saint Gabriel', 'blanc', true, false, 'saints'],
    ['2026-09-23', 'Mercredi des Quatre-Temps de septembre', 'violet', false, false, 'commune'],
    ['2026-10-25', 'Notre-Seigneur Jésus-Christ Roi', 'blanc', true, true, 'christ-roi'],
    ['2026-11-22', 'Dernier dimanche après la Pentecôte', 'vert', true, true, 'trinite'],
    ['2026-07-11', 'Sainte Marie au samedi', 'blanc', true, false, 'vierge'],
    ['2026-08-09', '11e dimanche après la Pentecôte', 'vert', true, true, 'trinite'],
    ['2027-08-09', 'Vigile de saint Laurent', 'violet', false, false, 'commune'],          // V141
    ['2027-05-15', 'Vigile de la Pentecôte', 'rouge', true, false, 'pentecote'],
    ['2027-05-19', 'Mercredi des Quatre-Temps de la Pentecôte', 'rouge', true, true, 'pentecote'],
    /* Réponses V120–V132 (sources/reponses-V120-V132.md) */
    ['2027-05-27', 'Fête du Très Saint Sacrement', 'blanc', true, true, 'saint-sacrement'],  // V143 (remplace V120)
    ['2026-08-06', 'Transfiguration', 'blanc', true, true, 'commune'],                       // V120
    ['2027-02-22', 'Chaire de saint Pierre', 'blanc', true, true, 'apotres'],                // V121
    ['2027-06-11', 'Saint Barnabé', 'rouge', true, true, 'apotres'],                         // V122
    ['2027-06-30', 'Commémoraison de saint Paul', 'rouge', true, false, 'apotres'],          // V122
    ['2026-07-03', 'Saint Irénée', 'rouge', true, false, 'saints'],                          // V123
    ['2027-06-28', 'Vigile des saints Pierre et Paul', 'violet', false, false, 'commune'],   // V123
    ['2026-09-29', 'Dédicace de saint Michel', 'blanc', true, true, 'commune'],              // V124
    ['2026-10-02', 'Les saints Anges gardiens', 'blanc', true, false, 'commune'],            // V124
    ['2027-01-04', 'Lundi du temps de Noël', 'blanc', true, false, 'nativite'],              // V125
    ['2027-01-08', 'Vendredi du temps de l’Épiphanie', 'blanc', true, false, 'epiphanie'],  // V125
    ['2027-04-06', 'Mardi de la 1re semaine après Pâques', 'blanc', true, false, 'paques'], // V125
    ['2035-04-02', 'Annonciation', 'blanc', true, true, 'vierge', '25 mars'],                // V126
    ['2035-04-03', 'Saint Joseph', 'blanc', true, true, 'joseph', '19 mars'],                // V126
    ['2026-05-13', 'Vigile de l’Ascension', 'blanc', true, false, 'paques'],                 // V127
    ['2026-11-18', 'Dédicace des basiliques', 'blanc', true, false, 'commune'],              // V128
    ['2030-01-13', 'La Sainte Famille', 'blanc', true, true, 'epiphanie']                    // V129
  ];
  REFERENCES.forEach(function (x) {
    var p = x[0].split('-').map(Number), r = Ordo.jour(p[0], p[1], p[2]);
    var attendu = 'couleur ' + x[2] + ', Gloria ' + x[3] + ', Credo ' + x[4] + ', préface ' + x[5] + (x[6] ? ', transférée du ' + x[6] : '');
    var obtenu = 'couleur ' + r.couleur + ', Gloria ' + r.gloria + ', Credo ' + r.credo + ', préface ' + r.preface + (r.transfereDu ? ', transférée du ' + r.transfereDu : '');
    if (r.nom.indexOf(x[1]) !== 0) erreur('ordo ' + x[0] + ' : « ' + r.nom + ' » au lieu de « ' + x[1] + ' »');
    else if (attendu !== obtenu) erreur('ordo ' + x[0] + ' (' + r.nom + ') : ' + obtenu + ' au lieu de ' + attendu);
  });

  /* Classe, quand elle ne se déduit pas des champs ci-dessus */
  [['2027-06-23', 2], ['2027-06-28', 2], ['2027-08-09', 3]].forEach(function (x) {
    var p = x[0].split('-').map(Number), r = Ordo.jour(p[0], p[1], p[2]);
    if (r.classe !== x[1]) erreur('ordo ' + x[0] + ' (' + r.nom + ') : classe ' + r.classe + ' au lieu de ' + x[1]);
  });

  /* Codes de messe : date, codes attendus dans l'ordre */
  var MESSES = [
    ['2025-11-03', ['11-02-defunts-1', '11-02-defunts-2', '11-02-defunts-3']],
    ['2026-11-08', ['dimanche-5-epiphanie-reporte']],
    ['2026-11-15', ['dimanche-6-epiphanie-reporte']],
    ['2026-11-22', ['dimanche-dernier-pentecote']],
    ['2026-12-19', ['quatre-temps-avent-samedi']],
    ['2026-12-22', ['dimanche-4-avent']],
    ['2026-12-25', ['noel-nuit', 'noel-aurore', 'noel-jour']],
    ['2026-12-27', ['dimanche-octave-noel']],
    ['2026-12-30', ['jours-octave-noel']],
    ['2027-01-02', ['sainte-marie-samedi-noel']],
    ['2027-01-04', ['octave-noel']],
    ['2027-01-08', ['epiphanie']],
    ['2027-01-12', ['dimanche-1-epiphanie']],
    ['2027-02-03', ['sexagesime']],
    ['2027-03-26', []],
    ['2027-03-27', []],
    ['2027-04-05', ['03-25-annonciation']],
    ['2027-04-10', ['sainte-marie-samedi-pascal']],
    ['2031-05-23', ['ascension']],
    ['2027-05-14', ['dimanche-ascension']],
    ['2027-05-24', ['dimanche-1-pentecote']],
    ['2027-05-27', ['fete-dieu']],
    ['2027-06-25', ['06-25-saint-guillaume']],
    ['2027-08-09', ['08-09-vigile-saint-laurent']],
    ['2027-11-03', ['dimanche-4-epiphanie-reporte']],
    ['2026-10-26', ['dimanche-22-pentecote']],          // lendemain du Christ-Roi : dimanche empêché
    ['2028-02-25', ['02-24-saint-matthias']],           // année bissextile
    ['2038-11-21', ['dimanche-dernier-pentecote']]      // 23 dimanches seulement : le 23e est omis
  ];
  MESSES.forEach(function (x) {
    var p = x[0].split('-').map(Number), r = Ordo.jour(p[0], p[1], p[2]);
    if (r.messes.join(', ') !== x[1].join(', ')) erreur('ordo ' + x[0] + ' (' + r.nom + ') : messes « ' + r.messes.join(', ') + ' » au lieu de « ' + x[1].join(', ') + ' »');
  });

  /* Communicantes propres : date, code attendu ('' = commun), Hanc igitur propre */
  var COMMUNICANTES = [
    ['2026-12-24', '', false], ['2026-12-25', 'nativite', false], ['2026-12-26', 'nativite', false],
    ['2027-01-01', 'nativite', false], ['2027-01-03', '', false], ['2027-01-06', 'epiphanie', false],
    ['2027-01-14', '', false], ['2027-03-25', 'jeudi-saint', true], ['2027-03-28', 'paques', true],
    ['2027-04-03', 'paques', true], ['2027-04-04', '', false], ['2027-05-06', 'ascension', false],
    ['2027-05-16', 'pentecote', true], ['2027-05-22', 'pentecote', true], ['2027-05-23', '', false],
    ['2026-12-14', '', false],
    ['2027-01-08', '', false], ['2027-01-10', '', false], ['2027-01-13', '', false],   // V130
    ['2027-05-07', '', false], ['2027-05-09', '', false],                               // V131
    ['2027-05-15', 'pentecote', true]                                                    // V132
  ];
  COMMUNICANTES.forEach(function (x) {
    var p = x[0].split('-').map(Number), r = Ordo.jour(p[0], p[1], p[2]);
    if (r.communicantes !== x[1] || r.hancIgitur !== x[2]) {
      erreur('ordo ' + x[0] + ' : Communicantes « ' + r.communicantes + ' », Hanc igitur ' + r.hancIgitur + ' au lieu de « ' + x[1] + ' », ' + x[2]);
    }
  });

  /* Jeûne et abstinence (droit commun de 1962) : date, libellé attendu */
  var JA = 'Jeûne et abstinence', JE = 'Jeûne', AB = 'Abstinence', NI = 'Ni jeûne ni abstinence';
  var PENITENCE = [
    ['2027-02-09', NI], ['2027-02-10', JA], ['2027-02-11', JE], ['2027-02-12', JA], ['2027-02-13', JA],   // des Cendres au samedi
    ['2027-02-14', NI], ['2027-02-15', JE], ['2027-02-17', JA], ['2027-02-24', JE],                       // Carême, Quatre-Temps
    ['2027-03-19', JA],                                                                                  // saint Joseph, un vendredi de Carême
    ['2027-03-25', JE], ['2027-03-26', JA], ['2027-03-27', JA], ['2027-03-28', NI],                       // Triduum, Pâques
    ['2027-04-02', AB], ['2027-05-06', NI], ['2027-05-15', JA], ['2027-05-19', JA], ['2027-05-20', NI],   // octave, Ascension, Pentecôte
    ['2027-09-22', JA], ['2027-09-23', NI], ['2027-09-24', JA], ['2027-09-25', JA],                       // Quatre-Temps de septembre
    ['2026-12-16', JA], ['2026-12-18', JA], ['2026-12-19', JA], ['2026-12-21', NI],                       // Quatre-Temps de l'Avent
    ['2027-08-14', NI], ['2026-08-14', AB], ['2025-08-15', NI],                                          // Assomption : vigile sans jeûne depuis 1957
    ['2026-10-31', JA], ['2027-10-31', NI], ['2024-11-01', NI],                                          // Toussaint : vigile gardée (V148)
    ['2026-12-07', JA], ['2025-12-07', NI], ['2025-12-06', NI],                                          // Immaculée Conception ; dimanche : non anticipée
    ['2026-12-24', JA], ['2023-12-24', NI], ['2026-12-25', NI],                       // Noël
    ['2027-01-01', NI], ['2023-01-06', NI], ['2029-06-29', NI], ['2023-12-08', NI],                       // fêtes de précepte un vendredi
    ['2027-06-04', NI], ['2027-06-11', AB]                                                               // Sacré-Cœur, vendredi suivant
  ];
  PENITENCE.forEach(function (x) {
    var p = x[0].split('-').map(Number), r = Ordo.jour(p[0], p[1], p[2]);
    if (r.penitenceNom !== x[1]) erreur('ordo ' + x[0] + ' (' + r.nom + ') : « ' + r.penitenceNom + ' » au lieu de « ' + x[1] + ' »');
  });

  /* Calendrier du mois : semaines du dimanche au samedi, chaque jour du mois
     une fois, dans sa colonne, et le même que Ordo.jour() */
  for (var an = 2024; an <= 2030; an++) {
    for (var mo = 1; mo <= 12; mo++) {
      var ou = 'calendrier ' + an + '-' + mo, attendu = 1;
      Ordo.mois(an, mo).forEach(function (semaine) {
        if (semaine.length !== 7 || !semaine.some(Boolean)) erreur(ou + ' : semaine incomplète ou vide');
        semaine.forEach(function (r, colonne) {
          if (!r) { if (attendu > 1 && attendu <= new Date(an, mo, 0).getDate()) erreur(ou + ' : case vide avant le ' + attendu); return; }
          if (r.date.jour !== attendu || r.date.mois !== mo || r.date.semaine !== colonne) erreur(ou + ' : ' + r.dateTexte + ' mal placé');
          if (JSON.stringify(r) !== JSON.stringify(Ordo.jour(an, mo, attendu))) erreur(ou + ' : ' + r.dateTexte + ' diffère de l’ordo du jour');
          attendu++;
        });
      });
      if (attendu !== new Date(an, mo, 0).getDate() + 1) erreur(ou + ' : ' + (attendu - 1) + ' jours');
    }
  }

  /* Vendredi saint : pas de messe */
  var vs = Ordo.jour(2027, 3, 26);
  if (vs.messe !== false || vs.couleur !== 'noir') erreur('ordo 2027-03-26 : le Vendredi saint doit être sans messe, en noir');

  return { jours: nbJours, references: REFERENCES.length + MESSES.length + COMMUNICANTES.length + PENITENCE.length, codes: Object.keys(codes) };
};
