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
    "vigile-noel": "Vigile de Noël",
    "noel-nuit": "Noël, messe de la nuit",
    "noel-aurore": "Noël, messe de l’aurore",
    "noel-jour": "Noël, messe du jour",
    "dimanche-octave-noel": "Dimanche dans l’octave de Noël",
    "12-26-saint-etienne": "Saint Étienne, premier martyr",
    "12-28-saints-innocents": "Saints Innocents, martyrs",
    "jours-octave-noel": "Jours dans l’octave de Noël",
    "octave-noel": "Octave de Noël (1er janvier)",
    "nom-de-jesus": "Très Saint Nom de Jésus",
    "epiphanie": "Épiphanie de Notre-Seigneur",
    "sainte-famille": "Sainte Famille de Jésus, Marie, Joseph",
    "dimanche-1-epiphanie": "Premier dimanche après l’Épiphanie (messe des féries)",
    "bapteme-de-notre-seigneur": "Commémoraison du Baptême de Notre-Seigneur Jésus-Christ",
    "dimanche-2-epiphanie": "Deuxième dimanche après l’Épiphanie",
    "septuagesime": "Dimanche de la Septuagésime",
    "careme-1-lundi": "Lundi de la première semaine de Carême",
    "12-21-saint-thomas": "Saint Thomas, apôtre",
    "01-14-saint-hilaire": "Saint Hilaire, évêque, confesseur et docteur de l’Église",
    "01-15-saint-paul-ermite": "Saint Paul, premier ermite, confesseur",
    "01-16-saint-marcel": "Saint Marcel Ier, pape et martyr",
    "01-20-saints-fabien-et-sebastien": "Saints Fabien, pape, et Sébastien, martyrs",
    "01-21-sainte-agnes": "Sainte Agnès, vierge et martyre",
    "01-22-saints-vincent-et-anastase": "Saints Vincent et Anastase, martyrs",
    "01-23-saint-raymond-de-penafort": "Saint Raymond de Peñafort, confesseur",
    "01-25-conversion-saint-paul": "Conversion de saint Paul, apôtre",
    "01-26-saint-polycarpe": "Saint Polycarpe, évêque et martyr",
    "01-27-saint-jean-chrysostome": "Saint Jean Chrysostome, évêque, confesseur et docteur de l’Église",
    "01-28-saint-pierre-nolasque": "Saint Pierre Nolasque, confesseur",
    "01-29-saint-francois-de-sales": "Saint François de Sales, évêque, confesseur et docteur de l’Église",
    "commun-souverains-pontifes": "Commun d’un ou de plusieurs souverains pontifes",
    "commun-plusieurs-martyrs-intret": "Commun de plusieurs martyrs hors du temps pascal, messe Intret",
    "commun-docteurs": "Commun des docteurs",
    "commun-confesseur-non-pontife-os-iusti": "Commun d’un confesseur non pontife, messe Os iusti",
    "commun-confesseur-non-pontife-iustus": "Commun d’un confesseur non pontife, messe Iustus",
    "sainte-marie-samedi-noel": "Messe de la Sainte Vierge le samedi, de Noël à la Purification"
  },
  prefaces: ["commune", "nativite", "epiphanie", "careme", "croix", "paques", "ascension", "sacre-coeur", "christ-roi", "pentecote", "trinite", "vierge", "joseph", "apotres", "defunts", "avent", "saint-sacrement"]
};
