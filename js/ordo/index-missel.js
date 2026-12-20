/* =========================================================================
   index-missel.js — Messes et préfaces en ligne dans le Missel
   -------------------------------------------------------------------------
   PRODUIT PAR node outils/generer-index-missel.js : ne pas modifier à la
   main. Codes et titres seulement ; l'Ordo de l'accueil s'en sert pour
   lier la messe du jour (missel.html#propre-<code>) et la préface
   (missel.html#ordinaire-preface-<code>).
   ========================================================================= */

var MISSEL_INDEX = {
  propres: {
    "quatre-temps-avent-samedi": "Samedi des Quatre-Temps de l’Avent",
    "dimanche-4-avent": "Quatrième dimanche de l’Avent",
    "noel-nuit": "Noël, messe de la nuit",
    "noel-aurore": "Noël, messe de l’aurore",
    "noel-jour": "Noël, messe du jour",
    "dimanche-octave-noel": "Dimanche dans l’octave de Noël",
    "careme-1-lundi": "Lundi de la première semaine de Carême",
    "01-14-saint-hilaire": "Saint Hilaire, évêque, confesseur et docteur de l’Église",
    "commun-docteurs": "Commun des docteurs"
  },
  prefaces: ["commune", "nativite", "epiphanie", "careme", "croix", "paques", "ascension", "sacre-coeur", "christ-roi", "pentecote", "trinite", "vierge", "joseph", "apotres", "defunts", "avent", "saint-sacrement"]
};
