/* =========================================================================
   proposer.js — Formulaires « Proposer un chant » (proposer.html) et
   « Signaler un problème » (signaler.html)
   -------------------------------------------------------------------------
   Le formulaire dit lui-même ce qu'il envoie : data-type (« proposition »
   ou « signalement »), ses champs nommés, et data-manque sur chaque champ
   obligatoire (les mots à écrire s'il est vide). Ce fichier contrôle les
   champs obligatoires, puis confie le tout à envoyerAuTableur()
   (js/envoi.js), seul code du site qui contacte un autre hôte. L'état de
   l'envoi s'écrit dans une zone role="status".
   Sans js/envoi.js (fichier unique de dist/, par exemple) ou tant que
   l'adresse du tableur n'est pas renseignée, le formulaire est remplacé
   par une phrase qui le dit. Règles : .claude/rules/application.md.
   ========================================================================= */

(function () {
  'use strict';

  var formulaire = document.getElementById('formulaire-envoi');
  if (!formulaire) return;
  var etat = document.getElementById('etat-envoi');
  var bouton = document.getElementById('bouton-envoyer');
  var type = formulaire.getAttribute('data-type');

  var MESSAGES = {
    proposition: {
      ok: 'Merci : votre proposition a été envoyée.',
      'hors-ligne': 'Pas de connexion : proposition non envoyée. Réessayez une fois connecté.',
      indisponible: 'La réception des propositions n’est pas encore ouverte.'
    },
    signalement: {
      ok: 'Merci : votre signalement a été envoyé.',
      'hors-ligne': 'Pas de connexion : signalement non envoyé. Réessayez une fois connecté.',
      indisponible: 'La réception des signalements n’est pas encore ouverte.'
    }
  }[type];
  var ECHEC = 'L’envoi a échoué. Réessayez dans quelques instants.';

  // Réception pas encore ouverte : on le dit, sans montrer de formulaire inutile
  if (typeof envoyerAuTableur !== 'function' || typeof ADRESSE_TABLEUR !== 'string' || !ADRESSE_TABLEUR) {
    var phrase = document.createElement('p');
    phrase.className = 'etat-envoi';
    phrase.textContent = MESSAGES.indisponible;
    formulaire.parentNode.replaceChild(phrase, formulaire);
    return;
  }

  // Partie du site déjà choisie quand on vient d'une de ses pages (l'adresse
  // de la page d'où l'on vient reste dans l'appareil)
  var section = formulaire.elements.section;
  if (section && document.referrer) {
    var venue = document.referrer.split(/[?#]/)[0];
    if (venue.slice(0, venue.lastIndexOf('/') + 1) === location.href.split(/[?#]/)[0].replace(/[^/]*$/, '')) {
      var page = venue.slice(venue.lastIndexOf('/') + 1) || 'index.html';
      if (page.indexOf('.') === -1) page += '.html';   // adresse courte (js/application.js)
      var option = section.querySelector('option[data-page="' + page + '"]');
      if (option) section.value = option.value;
    }
  }

  // Valeur d'un champ, ou du bouton radio coché d'un groupe
  function valeurDe(nom) { return formulaire.elements[nom].value.trim(); }

  // Un champ corrigé perd sa marque d'erreur
  formulaire.addEventListener('input', function (e) {
    e.target.removeAttribute('aria-invalid');
  });

  formulaire.addEventListener('submit', function (e) {
    e.preventDefault();
    var manque = [];
    Array.prototype.forEach.call(formulaire.querySelectorAll('[data-manque]'), function (champ) {
      var vide = !valeurDe(champ.name);
      if (vide) manque.push(champ.getAttribute('data-manque'));
      if (vide && champ.type !== 'radio') champ.setAttribute('aria-invalid', 'true');
      else champ.removeAttribute('aria-invalid');
    });
    if (manque.length) {
      etat.textContent = 'À compléter : ' + manque.join(' et ') + '.';
      return;
    }

    // Tous les champs nommés, dont le champ piège « site », vide pour un visiteur
    var envoi = { type: type };
    Array.prototype.forEach.call(formulaire.elements, function (champ) {
      if (champ.name) envoi[champ.name] = valeurDe(champ.name);
    });
    bouton.disabled = true;
    etat.textContent = 'Envoi en cours…';
    envoyerAuTableur(envoi, function (resultat) {
      bouton.disabled = false;
      etat.textContent = MESSAGES[resultat] || ECHEC;
      if (resultat === 'ok') formulaire.reset();
    });
  });
})();
