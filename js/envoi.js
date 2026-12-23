/* =========================================================================
   envoi.js — Seul fichier du site qui contacte un autre hôte
   -------------------------------------------------------------------------
   Exception accordée par l'utilisateur le 22/12/2026 : le site envoie trois
   choses, et rien d'autre, au tableur Google de l'auteur du site (script
   outils/tableur-google.gs, adresse ADRESSE_TABLEUR ci-dessous) :

   1. Compteur d'installations : à la première ouverture de l'application
      installée (mode autonome), un seul signal « type=installation ». Une
      marque gardée sur l'appareil (localStorage) empêche de le renvoyer.
      Ni cookie, ni identifiant, ni aucune autre donnée.
   2. Propositions de chants : la fonction envoyerAuTableur(), appelée par
      js/proposer.js, transmet les champs du formulaire de proposer.html.
   3. Signalements de problèmes (demande du 23/12/2026) : de même, les
      champs du formulaire de signaler.html.

   Requêtes par XMLHttpRequest, sans les cookies du visiteur (les cookies
   d'un compte Google ouvert dans le navigateur ne sont pas envoyés).
   Chargé dans <head> de chaque page publique (avec defer), entre les
   repères « DEBUT APPLICATION » et « FIN APPLICATION » qu'outils/assembler.js
   retire des fichiers uniques de dist/. Tant que ADRESSE_TABLEUR est vide,
   rien n'est envoyé. Règles : .claude/rules/application.md.
   ========================================================================= */

// Adresse de l'application Web du tableur (finit par /exec), ou vide
var ADRESSE_TABLEUR = 'https://script.google.com/macros/s/AKfycbxzwbZE_wgEAx0fVP2LQFunZ6H7hnzdXhZCpxvG9B9-9wRvujjj6sW-OLvvzvWL8zOE/exec';

/* Envoie des champs au tableur. rappel(etat) reçoit :
   'ok' (reçu par le tableur), 'hors-ligne', 'indisponible' (adresse non
   renseignée) ou 'echec' (refus du tableur, réseau coupé en cours…). */
function envoyerAuTableur(champs, rappel) {
  rappel = rappel || function () {};
  if (!ADRESSE_TABLEUR) { rappel('indisponible'); return; }
  if (navigator.onLine === false) { rappel('hors-ligne'); return; }
  var corps = Object.keys(champs).map(function (cle) {
    return encodeURIComponent(cle) + '=' + encodeURIComponent(champs[cle]);
  }).join('&');
  var requete = new XMLHttpRequest();
  requete.open('POST', ADRESSE_TABLEUR);
  requete.withCredentials = false;     // jamais les cookies du visiteur
  requete.timeout = 20000;
  // Type « formulaire » : la requête part sans demande préalable (CORS)
  requete.setRequestHeader('Content-Type', 'application/x-www-form-urlencoded;charset=UTF-8');
  requete.onload = function () {
    rappel(requete.status === 200 && /^ok\b/.test(requete.responseText) ? 'ok' : 'echec');
  };
  requete.onerror = requete.ontimeout = function () { rappel('echec'); };
  requete.send(corps);
}

/* ---------- 1. Compteur d'installations ---------- */
(function () {
  'use strict';
  var MARQUE = 'adaltaredei-installation-comptee';
  var autonome = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  if (!autonome || !ADRESSE_TABLEUR) return;
  try {
    if (localStorage.getItem(MARQUE)) return;   // déjà compté sur cet appareil
  } catch (e) {
    return;   // stockage inaccessible : on ne pourrait pas éviter un double compte
  }
  envoyerAuTableur({ type: 'installation' }, function (etat) {
    // Sans réponse du tableur (hors ligne…), on réessaiera à l'ouverture suivante
    if (etat !== 'ok') return;
    try { localStorage.setItem(MARQUE, '1'); } catch (e) { /* ignoré */ }
  });
})();
