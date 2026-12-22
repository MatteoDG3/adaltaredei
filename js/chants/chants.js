/* =========================================================================
   chants.js — Liste des rubriques de la page des Chants
   -------------------------------------------------------------------------
   Définit CHANTS : les rubriques, dans l'ordre du sommaire. Chacune est dans
   son fichier (js/chants/<rubrique>.js), chargé avant celui-ci, après
   js/donnees-missel/ordinaire.js (MISSEL_ORDINAIRE).

   Une rubrique :
     id       identifiant, qui sert d'ancre
     fr       titre
     description  facultatif : une phrase sous le nom, sur l'accueil
     chants   liste ordonnée (vide : le sommaire l'annonce)

   Un chant :
     id        ancre (chants.html#messe-1) ; ne change plus une fois publiée
     groupe    facultatif : intertitre du sommaire (« Aspersion », « Messes »),
               écrit avant le premier chant du groupe
     la, fr    titre latin et titre français (le latin seul s'ils ne
               diffèrent que par les accents) ; un chant en français n'a
               que fr
     usage     temps ou jours où il se chante, d'après le Liber Usualis de
               1961 (« Temps pascal ») ; affiché sous le titre
     elements  liste ordonnée des éléments

   Un élément :
     type      texte, rubrique, intertitre, partition, paroles
     piece     partition seulement : id d'une pièce de
               js/polyphonie/chants.js (partition à plusieurs voix)
     numero    paroles seulement : numéro du couplet (facultatif)
     missel    texte seulement : liste d'éléments de l'Ordinaire du Missel
               (leur id) ; leur latin et leur français sont repris ici, un
               élément par ligne, sans les croix (+), qui marquent le signe de
               croix du prêtre ; le signe (℣ ou ℟) d'un élément seul est repris
     la, fr    texte seulement, sans champ missel : texte propre à la page ;
               paroles : l'un ou l'autre (couplet écrit sous la partition)
     signe     versicule (℣) ou repons (℟)
     gregorien texte et intertitre : true pour un élément affiché seulement
               dans l'affichage « Grégorien » (second ton d'une antienne)
     reprise   texte seulement : true pour la reprise d'une antienne, écrite
               en entier, dont le livre ne note que le début (Adorémus)
     fr        rubrique et intertitre
     niveau    rubrique, usage_courant, a_verifier (avec ref : point G)
     ref, note, lien   comme dans le Missel (.claude/rules/missel.md)

   Conventions d'écriture : celles de js/donnees-missel/ordinaire.js.
   ========================================================================= */

var CHANTS = (function () {
  'use strict';

  var rubriques = [
    CHANTS_KYRIALE,
    CHANTS_GREGORIENS,
    CHANTS_AUTRES
  ];

  /* Éléments de l'Ordinaire du Missel, par id */
  var ordinaire = {};
  (typeof MISSEL_ORDINAIRE !== 'undefined' ? MISSEL_ORDINAIRE : []).forEach(function (partie) {
    partie.elements.forEach(function (el) { if (el.id) ordinaire[el.id] = el; });
  });

  /* Texte repris du Missel : sans les croix (et l'espace qui les suit) */
  function sansCroix(s) { return s.replace(/\+ ?/g, ''); }

  /* Latin et français des éléments nommés par « missel ». Un id inconnu
     laisse le texte vide : outils/verifier-chants.js le signale. */
  rubriques.forEach(function (r) {
    r.chants.forEach(function (c) {
      c.elements.forEach(function (el) {
        if (!Array.isArray(el.missel)) return;
        var repris = el.missel.map(function (id) { return ordinaire[id]; });
        if (repris.some(function (x) { return !x || !x.la; })) return;
        el.la = repris.map(function (x) { return sansCroix(x.la); }).join('\n');
        el.fr = repris.map(function (x) { return sansCroix(x.fr); }).join('\n');
        if (repris.length === 1 && repris[0].signe) el.signe = repris[0].signe;
      });
    });
  });

  return rubriques;
})();
