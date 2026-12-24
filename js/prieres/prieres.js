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
     type      texte, rubrique, renvoi, invocations, mysteres, intertitre,
               questions (les deux derniers en français seul : examen de
               conscience ; intertitre : fr ; questions : titre facultatif,
               lignes, chacune une phrase ou [terme en gras, phrase])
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
     traduction  texte seulement, facultatif : traduction du latin, quand le
               français donné est une autre version (actes de foi,
               d'espérance, de charité, de contrition) ; un lien
               « Traduction du latin » l'ouvre dans une fenêtre
     lien      facultatif, pour une rubrique : { href, texte }

   L'élément « mysteres » (rosaire) : deux menus choisissent la série et le
   mystère ; la page affiche l'annonce du mystère, puis la dizaine.
     formule   { la, fr } : annonce, avec {ordinal}, {serie}, {mystere} et
               {fruit} à remplacer
     ordinaux  { la: [5], fr: [5] }
     series    liste : { id, la, fr, precision (entre parenthèses dans le
               menu), jours (0 = dimanche ; série proposée ces jours-là),
               adjectif: { la, fr }, mysteres : cinq [énoncé latin, énoncé
               français, fruit latin, fruit français, nom court du menu] }
     dizaine   éléments dits après l'annonce, à chaque mystère

   Conventions d'écriture : celles de js/donnees-missel/ordinaire.js.
   ========================================================================= */

var PRIERES = [
  PRIERES_USUELLES,
  PRIERES_JOUR_ET_ANNEE,
  PRIERES_ROSAIRE,
  PRIERES_LITANIES,
  PRIERES_PENITENCE,
  PRIERES_COMMUNION,
  PRIERES_PRETRE,
  PRIERES_BENEDICTIONS
];
