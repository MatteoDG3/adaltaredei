/* =========================================================================
   prieres.js — Liste des rubriques de la page des Prières
   -------------------------------------------------------------------------
   Définit PRIERES : les rubriques, dans l'ordre du sommaire. Chacune est
   dans son fichier (js/prieres/<rubrique>.js), chargé avant celui-ci.

   Une rubrique :
     id       identifiant, qui sert d'ancre
     fr       titre
     prieres  liste ordonnée

   Une prière :
     id        ancre (prieres.html#angelus) ; ne change plus une fois publiée
     la, fr    titre latin et titre français
     origine   { la, fr } : livre d'où vient chaque texte, ou « rédigé pour le
               site » ; obligatoire, non affiché
     elements  liste ordonnée des éléments

   Un élément (mêmes champs que dans le Missel, .claude/rules/missel.md) :
     type      texte, rubrique, renvoi, invocations
     signe     versicule (℣) ou repons (℟)
     la, fr    latin et français, le même nombre de lignes (« \n ») ;
               une rubrique n'a que fr
     lignes    invocations seulement : une série de litanies, une ligne par
               invocation, [latin, français]
     repons    { la, fr }, le répons de la série, écrit à la première ligne ;
               les invocations s'écrivent alors sans ponctuation finale. Une
               ligne qui a un autre répons le porte en troisième : [la, fr,
               { la, fr }]
     cible     renvoi seulement : ancre de la prière appelée ; elle s'ouvre
               dans une fenêtre
     niveau    rubrique, usage_courant, a_verifier (avec ref : point Q)
     note      facultative
     lien      facultatif, pour une rubrique : { href, texte }

   Conventions d'écriture : celles de js/donnees-missel/ordinaire.js.
   ========================================================================= */

var PRIERES = [
  PRIERES_USUELLES,
  PRIERES_JOUR_ET_ANNEE,
  PRIERES_LITANIES,
  PRIERES_PENITENCE,
  PRIERES_COMMUNION,
  PRIERES_PRETRE,
  PRIERES_BENEDICTIONS
];
