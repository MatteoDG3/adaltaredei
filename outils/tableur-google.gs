/* =========================================================================
   tableur-google.gs — Script du tableur Google d'« Ad altare Dei »
   -------------------------------------------------------------------------
   Ce fichier ne fait pas partie du site : il se colle dans l'éditeur Apps
   Script d'un tableur Google appartenant à l'auteur du site. Il reçoit les
   trois seuls envois du site (js/envoi.js) et résume les nouveautés par
   courriel tous les trois jours. Règles : .claude/rules/application.md.

   1. Installations : à la première ouverture de l'application installée,
      le site envoie « type=installation ». Le script ajoute 1 au total de
      la feuille « Compteur ». Rien d'autre n'est reçu ni gardé : ni date,
      ni adresse, ni identifiant.
   2. Propositions de chants (proposer.html) : « type=proposition » avec le
      titre, le genre (grégorien ou polyphonique), la source et une
      remarque. Le script les écrit dans la feuille « Propositions », avec
      la date de réception.
   3. Signalements de problèmes (signaler.html) : « type=signalement »
      avec la partie du site, l'endroit (messe, prière, chant ou date) et le
      problème. Le script les écrit dans la feuille « Signalements »,
      créée au premier signalement si elle manque.
   4. Résumé : tous les trois jours, s'il y a du nouveau depuis le résumé
      précédent (installations, propositions, signalements), un courriel
      part vers l'adresse du compte Google qui a installé le script. Sans nouveauté,
      aucun courriel.

   Mise en service (une fois) :
     a. Créer un tableur Google vide, puis menu Extensions, « Apps Script ».
     b. Remplacer le contenu de Code.gs par ce fichier ; enregistrer.
     c. Choisir la fonction « preparer » et cliquer « Exécuter » ; accepter
        les autorisations demandées (lecture et écriture du tableur, envoi
        de courriels en votre nom, déclencheur). Elle crée les
        feuilles et le déclencheur des trois jours.
     d. « Déployer », « Nouveau déploiement », type « Application Web » :
        exécuter en tant que « Moi », accès « Tout le monde ». Copier
        l'adresse qui finit par /exec : elle va dans js/envoi.js.
     e. Après toute modification de ce script : « Déployer », « Gérer les
        déploiements », modifier le déploiement existant, « Nouvelle
        version » (l'adresse /exec reste la même).
   ========================================================================= */

var FEUILLE_COMPTEUR = 'Compteur';
var FEUILLE_PROPOSITIONS = 'Propositions';
var FEUILLE_SIGNALEMENTS = 'Signalements';

// Intitulés des colonnes, écrits à la création d'une feuille
var INTITULES = {};
INTITULES[FEUILLE_PROPOSITIONS] = ['Reçue le', 'Titre', 'Genre', 'Source', 'Remarque'];
INTITULES[FEUILLE_SIGNALEMENTS] = ['Reçu le', 'Partie du site', 'Endroit', 'Problème'];

// Longueurs maximales acceptées (les mêmes que les champs de proposer.html
// et de signaler.html)
var LONGUEURS = { titre: 200, genre: 20, source: 300, remarque: 1000, section: 20, endroit: 200, probleme: 1500 };
var GENRES = ['grégorien', 'polyphonique'];
var SECTIONS = ['Ordo du jour', 'Cérémonial', 'Missel', 'Prières', 'Chants', 'Application', 'Autre'];

// Garde-fous contre les envois en masse : au-delà, l'envoi est refusé
var MAX_PROPOSITIONS_PAR_HEURE = 30;
var MAX_SIGNALEMENTS_PAR_HEURE = 30;
var MAX_INSTALLATIONS_PAR_HEURE = 300;


/* ---------- Réception (appelée par le site, requête POST) ---------- */
function doPost(e) {
  var p = (e && e.parameter) || {};
  try {
    if (p.type === 'installation') return reponse(compterInstallation());
    if (p.type === 'proposition') return reponse(enregistrerProposition(p));
    if (p.type === 'signalement') return reponse(enregistrerSignalement(p));
    return reponse('refuse');
  } catch (erreur) {
    return reponse('erreur');
  }
}

// Une simple visite de l'adresse dans un navigateur ne fait rien
function doGet() {
  return reponse('Ad altare Dei');
}

function reponse(texte) {
  return ContentService.createTextOutput(texte).setMimeType(ContentService.MimeType.TEXT);
}


/* ---------- 1. Installations ---------- */
function compterInstallation() {
  if (!dansLaLimite('installations', MAX_INSTALLATIONS_PAR_HEURE)) return 'limite';
  var verrou = LockService.getScriptLock();
  verrou.waitLock(10000);
  try {
    var cellule = feuille(FEUILLE_COMPTEUR).getRange('B1');
    cellule.setValue((Number(cellule.getValue()) || 0) + 1);
  } finally {
    verrou.releaseLock();
  }
  return 'ok';
}


/* ---------- 2. Propositions de chants ---------- */
function enregistrerProposition(p) {
  // Champ piège, invisible pour un visiteur : rempli, c'est un robot
  if (p.site) return 'ok';
  var titre = nettoyer(p.titre, LONGUEURS.titre);
  var genre = nettoyer(p.genre, LONGUEURS.genre);
  if (!titre || GENRES.indexOf(genre) === -1) return 'refuse';
  if (!dansLaLimite('propositions', MAX_PROPOSITIONS_PAR_HEURE)) return 'limite';
  ajouterLigne(FEUILLE_PROPOSITIONS, [
    new Date(),
    protegerFormule(titre),
    genre,
    protegerFormule(nettoyer(p.source, LONGUEURS.source)),
    protegerFormule(nettoyer(p.remarque, LONGUEURS.remarque))
  ]);
  return 'ok';
}


/* ---------- 3. Signalements de problèmes ---------- */
function enregistrerSignalement(p) {
  if (p.site) return 'ok';   // champ piège : un robot
  var section = nettoyer(p.section, LONGUEURS.section);
  var probleme = nettoyer(p.probleme, LONGUEURS.probleme);
  if (!probleme || SECTIONS.indexOf(section) === -1) return 'refuse';
  if (!dansLaLimite('signalements', MAX_SIGNALEMENTS_PAR_HEURE)) return 'limite';
  ajouterLigne(FEUILLE_SIGNALEMENTS, [
    new Date(),
    section,
    protegerFormule(nettoyer(p.endroit, LONGUEURS.endroit)),
    protegerFormule(probleme)
  ]);
  return 'ok';
}

// Ajoute une ligne à une feuille, un envoi à la fois
function ajouterLigne(nom, ligne) {
  var verrou = LockService.getScriptLock();
  verrou.waitLock(10000);
  try {
    feuilleIntitulee(nom).appendRow(ligne);
  } finally {
    verrou.releaseLock();
  }
}

// Texte sans espaces superflus, coupé à la longueur maximale
function nettoyer(valeur, longueur) {
  return String(valeur || '').replace(/\s+/g, ' ').trim().slice(0, longueur);
}

// Un texte qui commence par = + - @ serait lu comme une formule du tableur
function protegerFormule(texte) {
  return /^[=+\-@]/.test(texte) ? "'" + texte : texte;
}

// Compte les envois de l'heure en cours ; faux au-delà du maximum
function dansLaLimite(nom, maximum) {
  var cache = CacheService.getScriptCache();
  var cle = nom + '-' + Math.floor(Date.now() / 3600000);
  var nombre = Number(cache.get(cle)) || 0;
  if (nombre >= maximum) return false;
  cache.put(cle, String(nombre + 1), 3600);
  return true;
}


/* ---------- 4. Résumé tous les trois jours ---------- */
// Lignes reçues dans une feuille depuis le résumé précédent, dont la
// dernière ligne est gardée dans la propriété « marque »
function nouvellesLignes(nom, marque) {
  var f = feuilleIntitulee(nom);
  var derniere = f.getLastRow();
  var dejaVue = Number(PropertiesService.getScriptProperties().getProperty(marque)) || 1;   // ligne 1 : intitulés
  return {
    derniere: derniere,
    lignes: derniere > dejaVue ? f.getRange(dejaVue + 1, 1, derniere - dejaVue, INTITULES[nom].length).getValues() : []
  };
}

function resumer() {
  var proprietes = PropertiesService.getScriptProperties();
  var total = Number(feuille(FEUILLE_COMPTEUR).getRange('B1').getValue()) || 0;
  var totalPrecedent = Number(proprietes.getProperty('totalAuDernierResume')) || 0;
  var propositions = nouvellesLignes(FEUILLE_PROPOSITIONS, 'ligneAuDernierResume');
  var signalements = nouvellesLignes(FEUILLE_SIGNALEMENTS, 'signalementAuDernierResume');

  var nouvellesInstallations = total - totalPrecedent;
  var nouvelles = propositions.lignes;
  var problemes = signalements.lignes;
  if (nouvellesInstallations <= 0 && nouvelles.length === 0 && problemes.length === 0) return;   // rien de nouveau : aucun courriel

  var lignes = [];
  lignes.push('Installations de l’application : ' + (nouvellesInstallations > 0 ? '+' + nouvellesInstallations : 'aucune nouvelle') +
    ' depuis le dernier résumé (total : ' + total + ').');
  lignes.push('');
  if (nouvelles.length === 0) {
    lignes.push('Aucune nouvelle proposition de chant.');
  } else {
    lignes.push('Nouvelles propositions de chants (' + nouvelles.length + ') :');
    nouvelles.forEach(function (r) {
      lignes.push('');
      lignes.push('— ' + r[1] + ' (' + r[2] + ')');
      if (r[3]) lignes.push('  Source : ' + r[3]);
      if (r[4]) lignes.push('  Remarque : ' + r[4]);
      lignes.push('  Reçue le ' + Utilities.formatDate(r[0], Session.getScriptTimeZone(), 'dd/MM/yyyy'));
    });
  }
  lignes.push('');
  if (problemes.length === 0) {
    lignes.push('Aucun nouveau problème signalé.');
  } else {
    lignes.push('Nouveaux problèmes signalés (' + problemes.length + ') :');
    problemes.forEach(function (r) {
      lignes.push('');
      lignes.push('— ' + r[1] + (r[2] ? ', ' + r[2] : ''));
      lignes.push('  ' + r[3]);
      lignes.push('  Reçu le ' + Utilities.formatDate(r[0], Session.getScriptTimeZone(), 'dd/MM/yyyy'));
    });
  }
  lignes.push('');
  lignes.push('Tableur : ' + SpreadsheetApp.getActiveSpreadsheet().getUrl());

  var objet = [];
  if (nouvellesInstallations > 0) objet.push(nouvellesInstallations + ' installation(s)');
  if (nouvelles.length) objet.push(nouvelles.length + ' proposition(s) de chant');
  if (problemes.length) objet.push(problemes.length + ' problème(s) signalé(s)');
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: 'Ad altare Dei : ' + objet.join(', '),
    body: lignes.join('\n')
  });
  proprietes.setProperty('totalAuDernierResume', String(total));
  proprietes.setProperty('ligneAuDernierResume', String(propositions.derniere));
  proprietes.setProperty('signalementAuDernierResume', String(signalements.derniere));
}


/* ---------- Mise en service ---------- */
// À exécuter une fois depuis l'éditeur : feuilles, intitulés et déclencheur
function preparer() {
  var compteur = feuille(FEUILLE_COMPTEUR);
  compteur.getRange('A1').setValue('Installations');
  if (compteur.getRange('B1').getValue() === '') compteur.getRange('B1').setValue(0);
  feuilleIntitulee(FEUILLE_PROPOSITIONS);
  feuilleIntitulee(FEUILLE_SIGNALEMENTS);
  // Un seul déclencheur « resumer », tous les trois jours vers 8 heures
  ScriptApp.getProjectTriggers().forEach(function (d) {
    if (d.getHandlerFunction() === 'resumer') ScriptApp.deleteTrigger(d);
  });
  ScriptApp.newTrigger('resumer').timeBased().everyDays(3).atHour(8).create();
}

// Feuille du tableur, créée si elle n'existe pas
function feuille(nom) {
  var classeur = SpreadsheetApp.getActiveSpreadsheet();
  return classeur.getSheetByName(nom) || classeur.insertSheet(nom);
}

// La même, avec ses intitulés en première ligne si elle est vide
function feuilleIntitulee(nom) {
  var f = feuille(nom);
  if (f.getLastRow() === 0) {
    f.appendRow(INTITULES[nom]);
    f.setFrozenRows(1);
  }
  return f;
}
