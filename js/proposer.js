/* =========================================================================
   proposer.js — Formulaire « Proposer un chant » (proposer.html)
   -------------------------------------------------------------------------
   Vérifie les champs obligatoires (titre, genre), puis les confie à
   envoyerAuTableur() (js/envoi.js), seul code du site qui contacte un
   autre hôte. L'état de l'envoi s'écrit dans une zone role="status".
   Sans js/envoi.js (fichier unique de dist/, par exemple) ou tant que
   l'adresse du tableur n'est pas renseignée, le formulaire est remplacé
   par une phrase qui le dit. Règles : .claude/rules/application.md.
   ========================================================================= */

(function () {
  'use strict';

  var formulaire = document.getElementById('formulaire-proposition');
  if (!formulaire) return;
  var etat = document.getElementById('etat-envoi');
  var bouton = document.getElementById('bouton-envoyer');
  var titre = document.getElementById('champ-titre');

  var MESSAGES = {
    ok: 'Merci : votre proposition a été envoyée.',
    'hors-ligne': 'Pas de connexion à Internet : la proposition n’a pas été envoyée. Vos réponses sont gardées ; réessayez une fois connecté.',
    echec: 'L’envoi a échoué. Vos réponses sont gardées ; réessayez dans quelques instants.',
    indisponible: 'La réception des propositions n’est pas encore ouverte.'
  };

  // Réception pas encore ouverte : on le dit, sans montrer de formulaire inutile
  if (typeof envoyerAuTableur !== 'function' || typeof ADRESSE_TABLEUR !== 'string' || !ADRESSE_TABLEUR) {
    var phrase = document.createElement('p');
    phrase.className = 'etat-envoi';
    phrase.textContent = MESSAGES.indisponible;
    formulaire.parentNode.replaceChild(phrase, formulaire);
    return;
  }

  function genreChoisi() {
    var coche = formulaire.querySelector('input[name="genre"]:checked');
    return coche ? coche.value : '';
  }

  // Un champ corrigé perd sa marque d'erreur
  formulaire.addEventListener('input', function (e) {
    e.target.removeAttribute('aria-invalid');
  });

  formulaire.addEventListener('submit', function (e) {
    e.preventDefault();
    var manque = [];
    titre.removeAttribute('aria-invalid');
    if (!titre.value.trim()) { manque.push('le titre'); titre.setAttribute('aria-invalid', 'true'); }
    if (!genreChoisi()) manque.push('le genre');
    if (manque.length) {
      etat.textContent = 'À compléter : ' + manque.join(' et ') + '.';
      return;
    }

    bouton.disabled = true;
    etat.textContent = 'Envoi en cours…';
    envoyerAuTableur({
      type: 'proposition',
      titre: titre.value.trim(),
      genre: genreChoisi(),
      source: formulaire.elements.source.value.trim(),
      remarque: formulaire.elements.remarque.value.trim(),
      site: formulaire.elements.site.value      // champ piège, vide pour un visiteur
    }, function (resultat) {
      bouton.disabled = false;
      etat.textContent = MESSAGES[resultat] || MESSAGES.echec;
      if (resultat === 'ok') formulaire.reset();
    });
  });
})();
