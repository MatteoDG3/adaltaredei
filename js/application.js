/* =========================================================================
   application.js — Le site comme application web (amélioration progressive)
   -------------------------------------------------------------------------
   Chargé dans <head> de chaque page publique (avec defer), entre les
   repères « DEBUT APPLICATION » et « FIN APPLICATION » qu'outils/assembler.js
   retire du fichier unique dist/messe-tridentine.html.

   1. Ajoute le lien vers le manifeste (manifest.webmanifest), sauf sous
      file:// : ouvert depuis le disque, le navigateur refuserait de le lire
      et écrirait une erreur dans la console.
   2. Couleur de la barre système (balises theme-color) : elle suit le
      thème choisi avec le bouton, sans modifier js/theme.js.
   3. Mode autonome (application installée, sans barre du navigateur) :
      classe « mode-autonome » sur <html>, qui masque le lien « Installer
      l'application » du pied de page (css/commun.css, bloc Application).
   4. Bouton « Installer l'application » d'installer.html : affiché
      seulement si le navigateur propose lui-même l'installation
      (événement beforeinstallprompt, Chrome et Edge).
   5. Enregistre le service worker (sw.js) qui garde le site sur l'appareil
      pour l'usage hors ligne, seulement si le navigateur le permet et si la
      page est servie en https: ou depuis localhost. Sous file:// (double-
      clic), rien ne se passe et rien ne s'affiche : le site marche à
      l'identique.
   6. Avis de mise à jour : quand une nouvelle version attend, une ligne
      en haut du contenu principal (zone role="status", sans fenêtre ni
      déplacement du focus) propose « Recharger ». Le bouton demande à la
      nouvelle version de s'activer ; au changement de version, chaque page
      ouverte du site se recharge, pour ne jamais mêler deux versions. Avis
      ignoré : la nouvelle version s'applique au prochain lancement, quand
      plus aucune page n'utilise l'ancienne.
   7. Une application installée peut rester ouverte des jours : au retour
      au premier plan, une vérification de mise à jour, au plus une fois
      par heure.
   8. Adresses courtes : en ligne, « /prieres » au lieu de « /prieres.html ».
      Les liens des pages gardent le nom du fichier, nécessaire à
      l'ouverture par double-clic ; ici, hors file://, l'adresse affichée et
      les liens perdent « .html ». GitHub Pages, sw.js et outils/serveur.js
      servent prieres.html à l'adresse « prieres ».

   Aucun autre hôte que le site lui-même n'est contacté. Règles :
   .claude/rules/application.md.
   ========================================================================= */

(function () {
  'use strict';

  var racine = document.documentElement;
  var UNE_HEURE = 60 * 60 * 1000;

  /* ---------- 8. Adresses courtes, sans « .html » (hors file://) ----------
     En tête du fichier : l'adresse affichée est corrigée avant tout le reste. */
  if (/^https?:$/.test(location.protocol)) {
    // « prieres.html#angelus » devient « prieres#angelus » ; « index.html », « ./ »
    var adresseCourte = function (adresse) {
      return adresse.replace(/^([\w-]+)\.html(?=[?#]|$)/, function (tout, nom) {
        return nom === 'index' ? './' : nom;
      });
    };
    var raccourcirLien = function (a) {
      var href = a.getAttribute('href');
      var courte = adresseCourte(href);
      if (courte !== href) a.setAttribute('href', courte);
    };

    var fichier = location.pathname.slice(location.pathname.lastIndexOf('/') + 1);
    if (adresseCourte(fichier) !== fichier) {
      try {
        history.replaceState(history.state, '', adresseCourte(fichier) + location.search + location.hash);
      } catch (e) { /* l'adresse longue reste affichée, sans dommage */ }
    }

    // Liens écrits dans la page (ce script est chargé avec defer)
    Array.prototype.forEach.call(document.querySelectorAll('a[href*=".html"]'), raccourcirLien);
    // Liens écrits plus tard par les autres scripts : corrigés dès qu'on les
    // survole, les touche ou les atteint au clavier, donc avant de les suivre
    ['mouseover', 'touchstart', 'focusin', 'click'].forEach(function (type) {
      document.addEventListener(type, function (e) {
        var a = e.target.closest && e.target.closest('a[href*=".html"]');
        if (a) raccourcirLien(a);
      }, { capture: true, passive: true });
    });
  }

  /* ---------- 1. Lien vers le manifeste (hors file://) ---------- */
  if (location.protocol !== 'file:' && !document.querySelector('link[rel="manifest"]')) {
    var lien = document.createElement('link');
    lien.rel = 'manifest';
    lien.href = 'manifest.webmanifest';
    document.head.appendChild(lien);
  }

  /* ---------- 2. Couleur de la barre système ----------
     Les deux balises theme-color de la page suivent le réglage de l'appareil
     (attribut media). Quand le visiteur a choisi un thème avec le bouton
     (attribut data-theme sur <html>), les deux prennent la couleur du papier
     de ce thème ; sinon, elles retrouvent leur valeur d'origine. */
  var balisesCouleur = Array.prototype.slice.call(document.querySelectorAll('meta[name="theme-color"]'));
  balisesCouleur.forEach(function (b) { b.setAttribute('data-couleur-origine', b.getAttribute('content')); });

  function suivreTheme() {
    var choix = racine.getAttribute('data-theme');
    // Couleur du papier du thème affiché, lue dans css/commun.css (variable --papier)
    var papier = getComputedStyle(racine).getPropertyValue('--papier').trim();
    balisesCouleur.forEach(function (b) {
      b.setAttribute('content', choix && papier ? papier : b.getAttribute('data-couleur-origine'));
    });
  }
  suivreTheme();
  document.addEventListener('changement-theme', suivreTheme);   // émis par js/theme.js

  /* ---------- 3. Mode autonome ----------
     display-mode: standalone (Chrome, Edge, Safari récents) ;
     navigator.standalone (Safari sur iPhone et iPad, écran d'accueil). */
  var autonome = (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  if (autonome) racine.classList.add('mode-autonome');

  /* ---------- 4. Bouton d'installation (installer.html seulement) ---------- */
  var boutonInstaller = document.getElementById('bouton-installer');
  if (boutonInstaller) {
    var invitation = null;   // événement gardé pour l'appel de prompt()
    var blocInstaller = document.getElementById('installation-directe');
    window.addEventListener('beforeinstallprompt', function (e) {
      e.preventDefault();      // pas de bandeau du navigateur : le bouton suffit
      invitation = e;
      blocInstaller.hidden = false;
    });
    boutonInstaller.addEventListener('click', function () {
      if (!invitation) return;
      invitation.prompt();     // fenêtre d'installation du navigateur lui-même
      invitation.userChoice.then(function () { invitation = null; blocInstaller.hidden = true; });
    });
    window.addEventListener('appinstalled', function () {
      invitation = null;
      blocInstaller.hidden = true;
      var fait = document.getElementById('installation-faite');
      if (fait) fait.hidden = false;
    });
  }

  /* ---------- 5. Enregistrement du service worker ---------- */
  var hote = location.hostname;
  var estLocal = hote === 'localhost' || hote === '127.0.0.1' || hote === '[::1]';
  var permis = location.protocol === 'https:' || (location.protocol === 'http:' && estLocal);
  if (!('serviceWorker' in navigator) || !permis) return;

  /* ---------- 6. Avis de mise à jour ---------- */
  // Zone d'annonce vide, posée dès le chargement en tête de <main> : un
  // lecteur d'écran lit ce qui y sera écrit plus tard (role="status").
  var zone = null;
  var principal = document.querySelector('main');
  if (principal) {
    zone = document.createElement('div');
    zone.className = 'zone-avis';
    zone.setAttribute('role', 'status');
    principal.insertBefore(zone, principal.firstChild);
  }

  // Page déjà servie par une version installée ? Sinon (toute première
  // visite), l'installation n'est pas une mise à jour : rien à annoncer.
  var dejaControlee = !!navigator.serviceWorker.controller;

  function proposerMiseAJour(enAttente) {
    if (!zone || !dejaControlee || zone.firstChild) return;
    var avis = document.createElement('p');
    avis.className = 'avis-mise-a-jour';
    var texte = document.createElement('span');
    texte.textContent = 'Une nouvelle version du site est disponible.';
    var bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'bouton';
    bouton.textContent = 'Recharger';
    bouton.addEventListener('click', function () {
      bouton.disabled = true;
      enAttente.postMessage('activer');   // sw.js appelle alors skipWaiting()
    });
    avis.appendChild(texte);
    avis.appendChild(bouton);
    zone.appendChild(avis);
  }

  // Nouvelle version active (bouton « Recharger » de cette page ou d'une
  // autre page ouverte) : cette page se recharge avec ses fichiers.
  var rechargement = false;
  navigator.serviceWorker.addEventListener('controllerchange', function () {
    if (!dejaControlee || rechargement) return;
    rechargement = true;
    location.reload();
  });

  navigator.serviceWorker.register('sw.js', { scope: './', updateViaCache: 'none' })
    .then(function (inscription) {
      // Une version attendait déjà (téléchargée lors d'une visite précédente)
      if (inscription.waiting) proposerMiseAJour(inscription.waiting);
      // Une version arrive pendant que la page est ouverte
      inscription.addEventListener('updatefound', function () {
        var nouvelle = inscription.installing;
        if (!nouvelle) return;
        nouvelle.addEventListener('statechange', function () {
          if (nouvelle.state === 'installed' && inscription.waiting) proposerMiseAJour(inscription.waiting);
        });
      });

      /* ---------- 7. Vérification au retour au premier plan ---------- */
      var derniereVerification = Date.now();
      document.addEventListener('visibilitychange', function () {
        if (document.visibilityState !== 'visible') return;
        if (Date.now() - derniereVerification < UNE_HEURE) return;
        derniereVerification = Date.now();
        // Hors ligne, la vérification échoue sans conséquence.
        inscription.update().catch(function () { /* ignoré */ });
      });
    })
    .catch(function () {
      /* Enregistrement refusé (navigation privée, stockage plein…) :
         le site reste utilisable en ligne, sans rien signaler. */
    });
})();
