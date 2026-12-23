/* =========================================================================
   propre.js — Liste unique du propre de la messe
   -------------------------------------------------------------------------
   Réunit les fichiers du propre (un par période, chargés avant celui-ci)
   en six groupes, dans l'ordre du missel. Pour ajouter un fichier : le
   charger dans missel.html avant propre.js, l'ajouter ici, puis lancer
   node outils/generer-index-missel.js (index pour l'Ordo de l'accueil).
   ========================================================================= */

var MISSEL_PROPRE = [
  {
    groupe: 'temps',
    titre: 'Propre du temps',
    titre_la: 'Próprium de Témpore',
    messes: [].concat(
      MISSEL_PROPRE_TEMPS_AVENT,
      MISSEL_PROPRE_TEMPS_NOEL,
      MISSEL_PROPRE_TEMPS_APRES_EPIPHANIE,
      MISSEL_PROPRE_TEMPS_SEPTUAGESIME,
      MISSEL_PROPRE_TEMPS_CAREME
    )
  },
  {
    groupe: 'saints',
    titre: 'Propre des saints',
    titre_la: 'Próprium Sanctórum',
    messes: [].concat(
      MISSEL_PROPRE_SAINTS_DECEMBRE,
      MISSEL_PROPRE_SAINTS_JANVIER,
      MISSEL_PROPRE_SAINTS_AOUT,
      MISSEL_PROPRE_SAINTS_SEPTEMBRE,
      MISSEL_PROPRE_SAINTS_NOVEMBRE
    )
  },
  {
    groupe: 'communs',
    titre: 'Communs des saints',
    titre_la: 'Commúne Sanctórum',
    messes: [].concat(
      MISSEL_PROPRE_COMMUNS
    )
  },
  {
    /* L'Ordo ne donne jamais ces messes : elles s'ouvrent depuis la liste */
    groupe: 'votives',
    titre: 'Messes votives',
    titre_la: 'Missæ votívæ',
    messes: [].concat(
      MISSEL_PROPRE_VOTIVES
    )
  },
  {
    /* Messes des défunts hors du 2 novembre (celles-ci sont dans le propre
       des saints) : l'Ordo ne les donne jamais */
    groupe: 'defunts',
    titre: 'Messes des défunts',
    titre_la: 'Missæ defunctórum',
    messes: [].concat(
      MISSEL_PROPRE_DEFUNTS
    )
  },
  {
    /* Messes que le Missel donne « pour quelques lieux » et qui se disent en
       France. L'Ordo, au calendrier général, ne les donne pas ; elles ne
       remplacent pas la messe du même saint au propre des saints. */
    groupe: 'france',
    titre: 'Propre de France',
    titre_la: 'Missæ pro áliquibus locis',
    messes: [].concat(
      MISSEL_PROPRE_FRANCE
    )
  }
];
