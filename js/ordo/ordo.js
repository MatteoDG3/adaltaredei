/* =========================================================================
   ordo.js — Ordo du jour selon le Missel romain de 1962
   -------------------------------------------------------------------------
   Calcule, pour une date, la messe du jour : sa fête (ou sa férie), sa
   classe, sa couleur, le Gloria, le Credo et la préface, puis le jeûne et
   l'abstinence (droit commun de 1962). Tout est calculé
   ici, sans connexion. Deux parties :

     1. Ordo (moteur, sans affichage) : Ordo.jour(annee, mois, jour)
        renvoie un objet, Ordo.mois(annee, mois) les semaines d'un mois ;
        il sert aussi à outils/verifier.js.
     2. L'affichage sur la page d'accueil (bloc #ordo : le jour,
        puis le calendrier du mois), lancé seulement si ce bloc existe.

   Règles suivies (code des rubriques de 1960, Missel de 1962) :
   - temps liturgique calculé à partir de Pâques et du premier dimanche
     de l'Avent ; fêtes fixes dans js/ordo/sanctoral.js ;
   - préséance entre le temps et les fêtes selon la classe des jours ;
   - une fête de Ire classe empêchée est transférée au premier jour libre
     (jour qui n'est ni de Ire ni de IIe classe) ;
   - préfaces : celles du Missel, plus l'usage de France voulu par
     l'utilisateur : préface de l'Avent aux messes du temps de l'Avent,
     préface des saints aux fêtes des saints qui n'ont pas de préface
     propre (pas aux fêtes des anges, qui ont la préface commune),
     préface du Saint-Sacrement à la Fête-Dieu.

   Codes de messe : Ordo.jour() renvoie « messes », la liste ordonnée des
   codes des messes du jour (vide sans messe). Le code désigne la messe
   dite, pas le nom du jour : une férie sans messe propre porte le code de
   la messe qu'elle reprend. Les mêmes codes servent au propre du Missel
   (missel.html#propre-<code>). Ils sont écrits ici, branche par branche,
   et dans sanctoral.js ; ils ne changent plus une fois publiés.

   Les points douteux portent un numéro « à vérifier » (A_VERIFIER.md).
   ========================================================================= */

var Ordo = (function () {
  'use strict';

  /* ---------------------------------------------------------------------
     Dates : un jour = un nombre entier (jours depuis le 1er janvier 1970,
     en temps universel, pour éviter les changements d'heure).
     --------------------------------------------------------------------- */
  var MS_JOUR = 86400000;
  function num(a, m, j) { return Math.round(Date.UTC(a, m - 1, j) / MS_JOUR); }
  function decomposer(n) {
    var d = new Date(n * MS_JOUR);
    return { a: d.getUTCFullYear(), m: d.getUTCMonth() + 1, j: d.getUTCDate(), sem: d.getUTCDay() };
  }
  /* Premier dimanche à partir du jour n (n compris) */
  function dimancheDes(n) { return n + (7 - decomposer(n).sem) % 7; }
  /* Dernier dimanche avant le jour n (n compris) */
  function dimancheAvant(n) { return n - decomposer(n).sem; }
  function bissextile(a) { return (a % 4 === 0 && a % 100 !== 0) || a % 400 === 0; }

  /* Date de Pâques (calendrier grégorien, algorithme anonyme dit « de Meeus ») */
  function paques(a) {
    var b = a % 19, c = Math.floor(a / 100), d = a % 100;
    var e = Math.floor(c / 4), f = c % 4, g = Math.floor((c + 8) / 25);
    var h = Math.floor((c - g + 1) / 3);
    var i = (19 * b + c - e - h + 15) % 30;
    var k = Math.floor(d / 4), l = d % 4;
    var m2 = (32 + 2 * f + 2 * k - i - l) % 7;
    var n2 = Math.floor((b + 11 * i + 22 * m2) / 451);
    var mois = Math.floor((i + m2 - 7 * n2 + 114) / 31);
    var jour = ((i + m2 - 7 * n2 + 114) % 31) + 1;
    return num(a, mois, jour);
  }

  /* Repères de l'année, calculés une fois par année */
  var cacheReperes = {};
  function reperes(a) {
    if (cacheReperes[a]) return cacheReperes[a];
    var P = paques(a);
    var noel = num(a, 12, 25);
    var avent4 = noel - (decomposer(noel).sem || 7);   // dimanche avant Noël
    var r = {
      paques: P,
      septuagesime: P - 63,
      cendres: P - 46,
      careme1: P - 42,
      passion: P - 14,
      rameaux: P - 7,
      ascension: P + 39,
      pentecote: P + 49,
      trinite: P + 56,
      feteDieu: P + 60,
      sacreCoeur: P + 68,
      avent1: avent4 - 21,
      christRoi: dimancheAvant(num(a, 10, 31)),          // dernier dimanche d'octobre
      dimanche3Septembre: dimancheDes(num(a, 9, 15)),    // 3e dimanche de septembre (15 au 21)
      sainteFamille: dimancheDes(num(a, 1, 7)),          // dimanche du 7 au 13 janvier
      nomDeJesus: (function () {                          // dimanche du 2 au 5 janvier, sinon le 2
        var d = dimancheDes(num(a, 1, 2));
        return d <= num(a, 1, 5) ? d : num(a, 1, 2);
      })(),
      dimancheOctaveNoel: (function () {                  // dimanche du 26 au 31 décembre ; aucun si Noël est un dimanche
        var d = dimancheDes(num(a, 12, 26));
        return d <= num(a, 12, 31) ? d : null;
      })()
    };
    cacheReperes[a] = r;
    return r;
  }

  /* ---------------------------------------------------------------------
     Libellés
     --------------------------------------------------------------------- */
  var JOURS = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
  var MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août',
              'septembre', 'octobre', 'novembre', 'décembre'];
  function ordinalM(n) { return n === 1 ? '1er' : n + 'e'; }   // dimanche
  function ordinalF(n) { return n === 1 ? '1re' : n + 'e'; }   // semaine
  var ROMAINS = ['', 'I', 'II', 'III', 'IV'];
  /* Nom du jour dans un code de messe (careme-1-lundi) */
  var JOURS_CODE = ['dimanche', 'lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi'];

  var PREFACES = {
    avent: 'de l’Avent',
    nativite: 'de la Nativité',
    epiphanie: 'de l’Épiphanie',
    careme: 'du Carême',
    croix: 'de la Sainte Croix',
    paques: 'de Pâques',
    ascension: 'de l’Ascension',
    pentecote: 'de la Pentecôte',
    trinite: 'de la Très Sainte Trinité',
    'sacre-coeur': 'du Sacré-Cœur',
    'christ-roi': 'du Christ-Roi',
    'saint-sacrement': 'du Très Saint Sacrement',
    vierge: 'de la Sainte Vierge',
    joseph: 'de saint Joseph',
    apotres: 'des Apôtres',
    saints: 'des Saints',
    commune: 'commune',
    defunts: 'des Défunts'
  };
  /* Préface par défaut d'une fête, selon son genre (sanctoral.js) */
  var PREFACE_DU_GENRE = {
    vierge: 'vierge', joseph: 'joseph', apotre: 'apotres', evangeliste: 'apotres',
    saint: 'saints', ange: 'commune', dedicace: 'commune', defunts: 'defunts', vigile: 'commune'
  };

  /* ---------------------------------------------------------------------
     1. Le temps : la célébration que donne le cycle temporel ce jour-là
     --------------------------------------------------------------------- */
  /* Dimanche après la Pentecôte (n est un dimanche, de la Trinité au dernier) :
     { code, epiphanie }. Le 24e formulaire se dit toujours le dernier ; entre
     le 23e et lui viennent les dimanches de l'Épiphanie restants, dans l'ordre
     qui finit par le 6e. « epiphanie » est alors le numéro du dimanche reporté.
     Le Christ-Roi ne compte pas ici : ses féries reprennent ce dimanche. */
  function dimanchePentecote(n, R) {
    var dernier = R.avent1 - 7, numero = (n - R.pentecote) / 7;
    if (n === dernier) return { code: 'dimanche-dernier-pentecote', epiphanie: 0 };
    if (numero <= 23) return { code: 'dimanche-' + numero + '-pentecote', epiphanie: 0 };
    var epiphanie = 7 - (dernier - n) / 7;
    return { code: 'dimanche-' + epiphanie + '-epiphanie-reporte', epiphanie: epiphanie };
  }

  /* Fabrique une célébration du temps avec les valeurs par défaut */
  function du_temps(o) {
    o.temps = true;
    if (o.gloria === undefined) o.gloria = false;
    if (o.credo === undefined) o.credo = o.type === 'dimanche';
    return o;
  }

  function temporal(n) {
    var d = decomposer(n), a = d.a, R = reperes(a), P = R.paques;
    var dim = d.sem === 0, jour = JOURS[d.sem];
    var semaine;

    /* ---- Temps de Noël, du 1er au 13 janvier ---- */
    if (d.m === 1 && d.j <= 13) {
      if (d.j === 1) return du_temps({ nom: 'Octave de la Nativité de Notre-Seigneur', code: 'octave-noel', type: 'fete', classe: 1, couleur: 'blanc', gloria: true, credo: true, preface: 'nativite', saison: 'noel' });
      if (n === R.nomDeJesus) return du_temps({ nom: 'Très Saint Nom de Jésus', code: 'nom-de-jesus', type: 'fete', classe: 2, couleur: 'blanc', gloria: true, credo: true, preface: 'nativite', saison: 'noel', seigneur: true });
      if (d.j <= 5) return du_temps({ nom: jour + ' du temps de Noël', code: 'octave-noel', type: 'ferie', classe: 4, couleur: 'blanc', gloria: true, credo: false, preface: 'nativite', saison: 'noel' });
      if (d.j === 6) return du_temps({ nom: 'Épiphanie de Notre-Seigneur', code: 'epiphanie', type: 'fete', classe: 1, couleur: 'blanc', gloria: true, credo: true, preface: 'epiphanie', saison: 'epiphanie' });
      if (n === R.sainteFamille) return du_temps({ nom: 'La Sainte Famille', code: 'sainte-famille', type: 'fete', classe: 2, couleur: 'blanc', gloria: true, credo: true, preface: 'epiphanie', saison: 'epiphanie', seigneur: true });
      if (d.j === 13) return du_temps({ nom: 'Commémoraison du Baptême de Notre-Seigneur', code: 'bapteme-de-notre-seigneur', type: 'fete', classe: 2, couleur: 'blanc', gloria: true, credo: true, preface: 'epiphanie', saison: 'epiphanie', seigneur: true });
      return du_temps({ nom: jour + ' du temps de l’Épiphanie', code: n < R.sainteFamille ? 'epiphanie' : 'dimanche-1-epiphanie', type: 'ferie', classe: 4, couleur: 'blanc', gloria: true, credo: false, preface: 'epiphanie', saison: 'epiphanie' });
    }

    /* ---- Temps après l'Épiphanie (14 janvier – samedi avant la Septuagésime) ---- */
    if (n < R.septuagesime) {
      semaine = 1 + Math.floor((n - R.sainteFamille) / 7);   // la Sainte Famille est le 1er dimanche
      if (dim) return du_temps({ nom: ordinalM(semaine) + ' dimanche après l’Épiphanie', code: 'dimanche-' + semaine + '-epiphanie', type: 'dimanche', classe: 2, couleur: 'vert', gloria: true, preface: 'trinite', saison: 'apres-epiphanie' });
      return du_temps({ nom: jour + ' de la ' + ordinalF(semaine) + ' semaine après l’Épiphanie', code: 'dimanche-' + semaine + '-epiphanie', type: 'ferie', classe: 4, couleur: 'vert', preface: 'commune', saison: 'apres-epiphanie' });
    }

    /* ---- Temps de la Septuagésime ---- */
    if (n < R.cendres) {
      var nomsDim = ['la Septuagésime', 'la Sexagésime', 'la Quinquagésime'];
      var codesDim = ['septuagesime', 'sexagesime', 'quinquagesime'];
      semaine = Math.floor((n - R.septuagesime) / 7);
      if (dim) return du_temps({ nom: 'Dimanche de ' + nomsDim[semaine], code: codesDim[semaine], type: 'dimanche', classe: 2, couleur: 'violet', preface: 'trinite', saison: 'septuagesime' });
      return du_temps({ nom: jour + ' après ' + nomsDim[semaine], code: codesDim[semaine], type: 'ferie', classe: 4, couleur: 'violet', preface: 'commune', saison: 'septuagesime' });
    }

    /* ---- Carême ---- */
    if (n < R.passion) {
      if (n === R.cendres) return du_temps({ nom: 'Mercredi des Cendres', code: 'cendres', type: 'ferie', classe: 1, couleur: 'violet', preface: 'careme', saison: 'careme' });
      if (n < R.careme1) return du_temps({ nom: jour + ' après les Cendres', code: 'cendres-' + JOURS_CODE[d.sem], type: 'ferie', classe: 3, couleur: 'violet', preface: 'careme', saison: 'careme' });
      semaine = 1 + Math.floor((n - R.careme1) / 7);
      if (dim) return du_temps({ nom: ordinalM(semaine) + ' dimanche de Carême' + (semaine === 4 ? ' (Lætare)' : ''), code: 'dimanche-' + semaine + '-careme', type: 'dimanche', classe: 1, couleur: semaine === 4 ? 'rose' : 'violet', preface: 'careme', saison: 'careme' });
      if (semaine === 1 && (d.sem === 3 || d.sem === 5 || d.sem === 6)) return du_temps({ nom: jour + ' des Quatre-Temps de Carême', code: 'quatre-temps-careme-' + JOURS_CODE[d.sem], type: 'ferie', classe: 2, couleur: 'violet', preface: 'careme', saison: 'careme' });
      return du_temps({ nom: jour + ' de la ' + ordinalF(semaine) + ' semaine de Carême', code: 'careme-' + semaine + '-' + JOURS_CODE[d.sem], type: 'ferie', classe: 3, couleur: 'violet', preface: 'careme', saison: 'careme' });
    }

    /* ---- Temps de la Passion ---- */
    if (n < R.rameaux) {
      if (dim) return du_temps({ nom: 'Dimanche de la Passion', code: 'passion', type: 'dimanche', classe: 1, couleur: 'violet', preface: 'croix', saison: 'passion' });
      return du_temps({ nom: jour + ' de la semaine de la Passion', code: 'passion-' + JOURS_CODE[d.sem], type: 'ferie', classe: 3, couleur: 'violet', preface: 'croix', saison: 'passion' });
    }

    /* ---- Semaine sainte ---- */
    if (n < P) {
      var k = n - R.rameaux;
      if (k === 0) return du_temps({ nom: 'Dimanche des Rameaux', code: 'rameaux', type: 'dimanche', classe: 1, couleur: 'violet', preface: 'croix', saison: 'passion', note: 'Bénédiction et procession des rameaux en rouge.' });
      if (k <= 3) return du_temps({ nom: jour + ' saint', code: JOURS_CODE[d.sem] + '-saint', type: 'ferie', classe: 1, couleur: 'violet', preface: 'croix', saison: 'passion' });
      if (k === 4) return du_temps({ nom: 'Jeudi saint', code: 'jeudi-saint', type: 'ferie', classe: 1, couleur: 'blanc', gloria: true, preface: 'croix', saison: 'passion', note: 'Messe du soir, en mémoire de la Cène du Seigneur.' });
      if (k === 5) return du_temps({ nom: 'Vendredi saint', type: 'ferie', classe: 1, couleur: 'noir', sansMesse: true, saison: 'passion', note: 'Pas de messe : action liturgique de la Passion et de la mort du Seigneur (noir, puis violet pour la communion).' });
      return du_temps({ nom: 'Samedi saint', type: 'ferie', classe: 1, couleur: 'violet', sansMesse: true, saison: 'passion', note: 'Pas de messe le jour. La vigile pascale, célébrée la nuit, est en blanc.' });
    }

    /* ---- Octave de Pâques ---- */
    if (n <= P + 7) {
      if (n === P) return du_temps({ nom: 'Dimanche de Pâques', code: 'paques', type: 'dimanche', classe: 1, couleur: 'blanc', gloria: true, preface: 'paques', saison: 'paques' });
      if (n === P + 7) return du_temps({ nom: 'Dimanche in albis', code: 'dimanche-in-albis', type: 'dimanche', classe: 1, couleur: 'blanc', gloria: true, preface: 'paques', saison: 'paques' });
      return du_temps({ nom: (n === P + 6 ? 'Samedi in albis' : jour + ' de Pâques'), code: 'paques-' + JOURS_CODE[d.sem], type: 'octave', classe: 1, couleur: 'blanc', gloria: true, credo: true, preface: 'paques', saison: 'paques' });
    }

    /* ---- Temps pascal jusqu'à l'Ascension ---- */
    if (n < R.ascension) {
      semaine = Math.floor((n - P) / 7);          // dimanche in albis = 1er dimanche après Pâques
      if (dim) return du_temps({ nom: ordinalM(semaine) + ' dimanche après Pâques', code: 'dimanche-' + semaine + '-paques', type: 'dimanche', classe: 2, couleur: 'blanc', gloria: true, preface: 'paques', saison: 'paques' });
      if (n === R.ascension - 1) return du_temps({ nom: 'Vigile de l’Ascension', code: 'vigile-ascension', type: 'vigile', classe: 2, couleur: 'blanc', gloria: true, credo: false, preface: 'paques', saison: 'paques' });
      return du_temps({ nom: jour + ' de la ' + ordinalF(semaine) + ' semaine après Pâques', code: semaine === 1 ? 'dimanche-in-albis' : 'dimanche-' + semaine + '-paques', type: 'ferie', classe: 4, couleur: 'blanc', gloria: true, preface: 'paques', saison: 'paques' });
    }

    /* ---- Ascension et ses jours ---- */
    if (n < R.pentecote - 1) {
      if (n === R.ascension) return du_temps({ nom: 'Ascension de Notre-Seigneur', code: 'ascension', type: 'fete', classe: 1, couleur: 'blanc', gloria: true, credo: true, preface: 'ascension', saison: 'paques' });
      if (dim) return du_temps({ nom: 'Dimanche après l’Ascension', code: 'dimanche-ascension', type: 'dimanche', classe: 2, couleur: 'blanc', gloria: true, preface: 'ascension', saison: 'paques' });
      return du_temps({ nom: jour + ' du temps de l’Ascension', code: n < R.ascension + 3 ? 'ascension' : 'dimanche-ascension', type: 'ferie', classe: 4, couleur: 'blanc', gloria: true, preface: 'ascension', saison: 'paques' });
    }

    /* ---- Pentecôte et son octave ---- */
    if (n < R.trinite) {
      if (n === R.pentecote - 1) return du_temps({ nom: 'Vigile de la Pentecôte', code: 'vigile-pentecote', type: 'vigile', classe: 1, couleur: 'rouge', gloria: true, credo: false, preface: 'pentecote', saison: 'paques' });
      if (n === R.pentecote) return du_temps({ nom: 'Dimanche de la Pentecôte', code: 'pentecote', type: 'dimanche', classe: 1, couleur: 'rouge', gloria: true, preface: 'pentecote', saison: 'paques' });
      var qt = d.sem === 3 || d.sem === 5 || d.sem === 6;
      return du_temps({ nom: qt ? jour + ' des Quatre-Temps de la Pentecôte' : jour + ' de la Pentecôte', code: (qt ? 'quatre-temps-pentecote-' : 'pentecote-') + JOURS_CODE[d.sem], type: 'octave', classe: 1, couleur: 'rouge', gloria: true, credo: true, preface: 'pentecote', saison: 'paques' });
    }
    if (n === R.trinite) return du_temps({ nom: 'Fête de la Très Sainte Trinité', code: 'trinite', type: 'dimanche', classe: 1, couleur: 'blanc', gloria: true, preface: 'trinite', saison: 'apres-pentecote' });

    /* ---- Temps après la Pentecôte ---- */
    if (n < R.avent1) {
      if (n === R.feteDieu) return du_temps({ nom: 'Fête du Très Saint Sacrement (Fête-Dieu)', code: 'fete-dieu', type: 'fete', classe: 1, couleur: 'blanc', gloria: true, credo: true, preface: 'saint-sacrement', saison: 'apres-pentecote', seigneur: true });
      if (n === R.sacreCoeur) return du_temps({ nom: 'Sacré-Cœur de Jésus', code: 'sacre-coeur', type: 'fete', classe: 1, couleur: 'blanc', gloria: true, credo: true, preface: 'sacre-coeur', saison: 'apres-pentecote', seigneur: true });
      if (n === R.christRoi) return du_temps({ nom: 'Notre-Seigneur Jésus-Christ Roi', code: 'christ-roi', type: 'dimanche', classe: 1, couleur: 'blanc', gloria: true, preface: 'christ-roi', saison: 'apres-pentecote', seigneur: true });
      semaine = Math.floor((dimancheAvant(n) - R.pentecote) / 7);   // la Trinité est le 1er dimanche
      var formulaire = dimanchePentecote(dimancheAvant(n), R);      // messe du dimanche, reprise par les féries
      if (dim) {
        var nomDim = n === R.avent1 - 7 ? 'Dernier dimanche après la Pentecôte' : ordinalM(semaine) + ' dimanche après la Pentecôte';
        return du_temps({ nom: nomDim, code: formulaire.code, type: 'dimanche', classe: 2, couleur: 'vert', gloria: true, preface: 'trinite', saison: 'apres-pentecote',
          note: formulaire.epiphanie ? 'Dimanche reporté : oraisons, épître et évangile du ' + formulaire.epiphanie + 'e dimanche après l’Épiphanie ; introït, graduel, alléluia, offertoire et communion du 23e dimanche après la Pentecôte.' : '' });
      }
      if ((d.sem === 3 || d.sem === 5 || d.sem === 6) && dimancheAvant(n) === R.dimanche3Septembre) {
        return du_temps({ nom: jour + ' des Quatre-Temps de septembre', code: 'quatre-temps-septembre-' + JOURS_CODE[d.sem], type: 'ferie', classe: 2, couleur: 'violet', preface: 'commune', saison: 'apres-pentecote' });
      }
      return du_temps({ nom: jour + ' de la ' + ordinalF(semaine) + ' semaine après la Pentecôte', code: formulaire.code, type: 'ferie', classe: 4, couleur: 'vert', preface: 'commune', saison: 'apres-pentecote' });
    }

    /* ---- Avent ---- */
    if (d.m < 12 || d.j <= 23) {
      semaine = 1 + Math.floor((n - R.avent1) / 7);
      if (dim) return du_temps({ nom: ordinalM(semaine) + ' dimanche de l’Avent' + (semaine === 3 ? ' (Gaudete)' : ''), code: 'dimanche-' + semaine + '-avent', type: 'dimanche', classe: 1, couleur: semaine === 3 ? 'rose' : 'violet', preface: 'avent', saison: 'avent' });
      if (semaine === 3 && (d.sem === 3 || d.sem === 5 || d.sem === 6)) return du_temps({ nom: jour + ' des Quatre-Temps de l’Avent', code: 'quatre-temps-avent-' + JOURS_CODE[d.sem], type: 'ferie', classe: 2, couleur: 'violet', preface: 'avent', saison: 'avent' });
      return du_temps({ nom: jour + ' de la ' + ordinalF(semaine) + ' semaine de l’Avent', code: 'dimanche-' + semaine + '-avent', type: 'ferie', classe: d.j >= 17 && d.m === 12 ? 2 : 3, couleur: 'violet', preface: 'avent', saison: 'avent' });
    }

    /* ---- Vigile de Noël, Noël et son octave ---- */
    if (d.j === 24) return du_temps({ nom: 'Vigile de la Nativité de Notre-Seigneur', code: 'vigile-noel', type: 'vigile', classe: 1, couleur: 'violet', credo: dim, preface: 'avent', saison: 'avent' });
    if (d.j === 25) return du_temps({ nom: 'Nativité de Notre-Seigneur', messes: ['noel-nuit', 'noel-aurore', 'noel-jour'], type: 'fete', classe: 1, couleur: 'blanc', gloria: true, credo: true, preface: 'nativite', saison: 'noel', note: 'Trois messes : de la nuit, de l’aurore et du jour.' });
    if (n === R.dimancheOctaveNoel) return du_temps({ nom: 'Dimanche dans l’octave de la Nativité', code: 'dimanche-octave-noel', type: 'dimanche', classe: 2, couleur: 'blanc', gloria: true, credo: true, preface: 'nativite', saison: 'noel' });
    var rangOctave = ['', '', 'IIe', 'IIIe', 'IVe', 'Ve', 'VIe', 'VIIe'][d.j - 24];
    return du_temps({ nom: rangOctave + ' jour dans l’octave de la Nativité', code: 'jours-octave-noel', type: 'octave', classe: 2, couleur: 'blanc', gloria: true, credo: true, preface: 'nativite', saison: 'noel' });
  }

  /* ---------------------------------------------------------------------
     2. Le sanctoral : la meilleure fête fixe de ce jour, sans transfert
     --------------------------------------------------------------------- */
  function cleSanctoral(n) {
    var d = decomposer(n), j = d.j;
    if (d.m === 2 && bissextile(d.a)) {
      if (j === 24) return null;          // jour bissextile : rien
      if (j > 24) j -= 1;                  // 25 → 24 (saint Matthias), 28 → 27 (saint Gabriel)
    }
    return (d.m < 10 ? '0' : '') + d.m + '-' + (j < 10 ? '0' : '') + j;
  }

  /* Complète une fête avec les valeurs déduites de son genre */
  function completer(f) {
    var o = {};
    Object.keys(f).forEach(function (k) { o[k] = f[k]; });
    o.temps = false;
    o.type = f.genre === 'vigile' ? 'vigile' : 'fete';
    if (o.preface === undefined) o.preface = PREFACE_DU_GENRE[f.genre];
    if (o.gloria === undefined) o.gloria = f.genre !== 'vigile' && f.genre !== 'defunts';
    if (o.credo === undefined) {
      o.credo = (f.classe === 1 && f.genre !== 'defunts') ||
        (f.classe === 2 && ['seigneur', 'vierge', 'apotre', 'evangeliste', 'dedicace'].indexOf(f.genre) !== -1);
    }
    return o;
  }

  function sanctoralBrut(n) {
    var d = decomposer(n);
    /* Les Défunts tombant un dimanche passent au lundi 3 novembre */
    if (d.m === 11 && d.j === 2 && d.sem === 0) return null;
    if (d.m === 11 && d.j === 3 && d.sem === 1) return completer(DONNEES_SANCTORAL['11-02']);
    var cle = cleSanctoral(n);
    var e = cle && DONNEES_SANCTORAL[cle];
    if (!e) return null;
    var liste = Array.isArray(e) ? e : [e];
    /* Plusieurs entrées (fête et vigile) : la plus haute classe, la fête avant la vigile */
    liste = liste.map(completer).sort(function (x, y) {
      return x.classe - y.classe || (x.type === 'vigile') - (y.type === 'vigile');
    });
    if (liste[0].type === 'vigile' && !feteCelebree(n + 1)) return null;
    return liste[0];
  }

  /* La fête fixe du jour n est-elle célébrée ce jour-là ? Sinon (transférée
     ou réduite à une commémoraison), sa vigile est omise. */
  function feteCelebree(n) {
    return feteLEmporte(temporal(n), sanctoralBrut(n));
  }

  /* ---------------------------------------------------------------------
     3. Préséance : la fête S l'emporte-t-elle sur la célébration du temps T ?
     --------------------------------------------------------------------- */
  function feteLEmporte(T, S) {
    if (!S) return false;
    if (T.classe === 1) {
      /* Seule l'Immaculée Conception passe avant un dimanche de l'Avent */
      return !!S.passeAvantAvent && T.type === 'dimanche' && T.saison === 'avent';
    }
    if (T.classe === 2) {
      /* Dimanche de IIe classe : seules les fêtes de Ire classe et les fêtes
         du Seigneur de IIe classe passent avant lui */
      if (T.type === 'dimanche') return S.classe === 1 || (S.classe === 2 && !!S.seigneur);
      /* Férie ou jour d'octave de IIe classe : les fêtes de IIe classe passent */
      return S.classe <= 2 && S.type !== 'vigile';
    }
    if (T.classe === 3) {
      /* Carême et Passion : la férie passe avant les fêtes de IIIe classe */
      if (T.saison === 'careme' || T.saison === 'passion') return S.classe <= 2;
      return S.classe <= 3 && !(T.type === 'vigile' && S.type === 'vigile');
    }
    return S.classe <= 3;
  }

  /* ---------------------------------------------------------------------
     4. Transferts des fêtes de Ire classe empêchées (calculés par année)
     --------------------------------------------------------------------- */
  var cacheTransferts = {};
  function transferts(a) {
    if (cacheTransferts[a]) return cacheTransferts[a];
    var cibles = {}, empechees = [];
    /* 1. Les fêtes de Ire classe empêchées dans l'année */
    for (var n = num(a, 1, 1), fin = num(a, 12, 31); n <= fin; n++) {
      var S = sanctoralBrut(n);
      if (!S || S.classe !== 1 || S.type === 'vigile') continue;
      var T = temporal(n);
      if (feteLEmporte(T, S)) continue;
      /* Deux fêtes du Seigneur le même jour : la plus haute est célébrée,
         l'autre omise (Sacré-Cœur le 1er juillet : pas de Précieux Sang) */
      if (S.seigneur && T.seigneur) continue;
      empechees.push({ jour: n, fete: S });
    }
    /* 2. L'Annonciation passe la première (2035 : Annonciation le 2 avril,
       saint Joseph le 3), puis les autres dans l'ordre des dates */
    empechees.sort(function (x, y) {
      return (y.fete.transfertPrioritaire ? 1 : 0) - (x.fete.transfertPrioritaire ? 1 : 0) || x.jour - y.jour;
    });
    /* 3. Chacune au premier jour libre : ni Ire ni IIe classe, pas déjà pris */
    empechees.forEach(function (e) {
      var k = e.jour + 1;
      while (true) {
        var T2 = temporal(k), S2 = sanctoralBrut(k);
        if (T2.classe >= 3 && (!S2 || S2.classe >= 3) && !cibles[k]) break;
        k++;
      }
      var copie = {};
      Object.keys(e.fete).forEach(function (c) { copie[c] = e.fete[c]; });
      copie.transfereDu = e.jour;
      cibles[k] = copie;
    });
    cacheTransferts[a] = cibles;
    return cibles;
  }

  /* ---------------------------------------------------------------------
     5. Communicantes (et Hanc igitur) propres du Canon
     Ils dépendent de la période, non de la fête : dans l'octave de Noël,
     par exemple, saint Étienne garde le Communicantes de Noël.
     Renvoie { code, verifier } ou null (Communicantes commun).
     --------------------------------------------------------------------- */
  var COMMUNICANTES = {
    nativite: 'Propre de Noël',
    epiphanie: 'Propre de l’Épiphanie',
    'jeudi-saint': 'Propre du Jeudi saint',
    paques: 'Propre de Pâques',
    ascension: 'Propre de l’Ascension',
    pentecote: 'Propre de la Pentecôte'
  };
  /* Hanc igitur propre : Jeudi saint, octaves de Pâques et de la Pentecôte */
  var HANC_IGITUR = { 'jeudi-saint': true, paques: true, pentecote: true };

  function communicantes(n) {
    var d = decomposer(n), R = reperes(d.a), P = R.paques;
    /* Octave de Noël : du 25 décembre au 1er janvier */
    if ((d.m === 12 && d.j >= 25) || (d.m === 1 && d.j === 1)) return { code: 'nativite' };
    /* Épiphanie : le 6 janvier seulement */
    if (d.m === 1 && d.j === 6) return { code: 'epiphanie' };
    if (n === P - 3) return { code: 'jeudi-saint' };
    /* Octave de Pâques : du dimanche de Pâques au samedi in albis */
    if (n >= P && n <= P + 6) return { code: 'paques' };
    /* Ascension : le jour de la fête seulement (la préface, elle, reste jusqu'à la vigile de la Pentecôte) */
    if (n === R.ascension) return { code: 'ascension' };
    /* Vigile de la Pentecôte et octave de la Pentecôte */
    if (n >= R.pentecote - 1 && n <= R.pentecote + 6) return { code: 'pentecote' };
    return null;
  }

  /* ---------------------------------------------------------------------
     6. Jeûne et abstinence : droit commun de l'Église en 1962
     Code de 1917 (canon 1252), modifié en 1955 (Samedi saint jusqu'à
     minuit) et en 1957 (vigile de l'Assomption remplacée par celle de
     l'Immaculée Conception). Les dispenses accordées aux diocèses ne sont
     pas reprises. La loi dépend de la date, non de la messe du jour.
     Renvoie { jeune, abstinence, note }.
     --------------------------------------------------------------------- */
  /* Fêtes de précepte du calendrier général (canon 1247) à date fixe : elles
     lèvent l'abstinence, même un vendredi. Saint Joseph (19 mars) n'y est pas :
     il tombe toujours en Carême, où la pénitence demeure. L'Ascension et la
     Fête-Dieu, toujours un jeudi, n'ont ni jeûne ni abstinence. */
  var FETES_DE_PRECEPTE = ['1-1', '1-6', '6-29', '8-15', '11-1', '12-8', '12-25'];
  /* Mercredi, vendredi et samedi qui suivent les quatre dimanches des Quatre-Temps */
  function quatreTemps(n, R) {
    return [R.careme1, R.pentecote, R.dimanche3Septembre, R.avent1 + 14].some(function (dimanche) {
      return n === dimanche + 3 || n === dimanche + 5 || n === dimanche + 6;
    });
  }

  function penitence(n) {
    var d = decomposer(n), R = reperes(d.a), cle = d.m + '-' + d.j;
    var careme = n >= R.cendres && n < R.paques;
    var p = { jeune: false, abstinence: false, note: '' };

    /* Ni jeûne ni abstinence le dimanche ; une vigile n'est pas anticipée au samedi */
    if (d.sem === 0) return p;
    /* Ni jeûne ni abstinence aux fêtes de précepte (toutes hors du Carême) */
    if (FETES_DE_PRECEPTE.indexOf(cle) !== -1) {
      if (d.sem === 5) p.note = 'Fête de précepte : pas d’abstinence, même un vendredi.';
      return p;
    }

    /* Sacré-Cœur, toujours un vendredi : il n'est pas de précepte en 1962, mais
       l'abstinence y est levée aussi (choix de l'utilisateur) */
    if (n === R.sacreCoeur) {
      p.note = 'Fête du Sacré-Cœur : pas d’abstinence, même un vendredi.';
      return p;
    }

    /* Abstinence tous les autres vendredis */
    p.abstinence = d.sem === 5;

    /* Carême : jeûne tous les jours ; abstinence aussi le mercredi des Cendres,
       les vendredis et les samedis, Samedi saint compris */
    if (careme) {
      p.jeune = true;
      if (n === R.cendres || d.sem === 6) p.abstinence = true;
    }
    /* Quatre-Temps et vigiles : jeûne et abstinence */
    if (quatreTemps(n, R) || n === R.pentecote - 1 || cle === '10-31' || cle === '12-7' || cle === '12-24') {
      p.jeune = p.abstinence = true;
    }

    if (cle === '12-7') p.note = 'Jeûne et abstinence de la vigile de l’Immaculée Conception.';
    if (cle === '12-24') p.note = 'Le jeûne et l’abstinence de la vigile peuvent être anticipés au 23 décembre.';
    if (cle === '10-31') p.note = 'Jeûne et abstinence de la vigile de la Toussaint, supprimée au calendrier en 1955.';
    return p;
  }
  function nomPenitence(p) {
    return p.jeune ? (p.abstinence ? 'Jeûne et abstinence' : 'Jeûne') : (p.abstinence ? 'Abstinence' : 'Ni jeûne ni abstinence');
  }

  /* ---------------------------------------------------------------------
     7. Le jour : choix de la célébration et calcul de la messe
     --------------------------------------------------------------------- */
  function jour(a, m, j) {
    var n = num(a, m, j), d = decomposer(n);
    var T = temporal(n);
    var S = transferts(a)[n] || sanctoralBrut(n);
    var C = feteLEmporte(T, S) ? S : T;

    /* Sainte Marie au samedi : tout samedi dont l'office est d'une férie de
       IVe classe, en tout temps. La messe change selon la période. */
    if (C === T && T.classe === 4 && d.sem === 6) {
      var codeSamedi = T.saison === 'paques' ? 'sainte-marie-samedi-pascal'
        : T.saison === 'apres-pentecote' ? 'sainte-marie-samedi-pentecote'
        : n <= num(a, 2, 2) ? 'sainte-marie-samedi-noel'      // jusqu'au 2 février
        : 'sainte-marie-samedi-septuagesime';                 // du 3 février au Carême
      C = { nom: 'Sainte Marie au samedi', code: codeSamedi, type: 'samedi', classe: 4, couleur: 'blanc', gloria: true, credo: false, preface: 'vierge', temps: false };
    }

    var r = {
      date: { annee: d.a, mois: d.m, jour: d.j, semaine: d.sem },
      dateTexte: JOURS[d.sem] + ' ' + (d.j === 1 ? '1er' : d.j) + ' ' + MOIS[d.m - 1] + ' ' + d.a,
      nom: C.nom,
      qualite: C.qualite || '',
      classe: C.classe,
      type: C.type,
      couleur: C.couleur,
      note: C.note || '',
      verifier: C.verifier || '',
      transfereDu: ''
    };
    if (C.transfereDu !== undefined) {
      var t = decomposer(C.transfereDu);
      r.transfereDu = (t.j === 1 ? '1er' : t.j) + ' ' + MOIS[t.m - 1];
    }
    if (C.sansMesse) {
      r.messe = false; r.messes = []; r.gloria = null; r.credo = null; r.preface = null; r.prefaceNom = '';
    } else {
      r.messe = true;
      r.messes = C.messes ? C.messes.slice() : [C.code];
      r.gloria = !!C.gloria;
      /* Un dimanche, le Credo est toujours dit, même si une fête l'emporte */
      r.credo = !!C.credo || d.sem === 0;
      r.preface = C.preface;
      /* Un dimanche, une fête sans préface propre prend celle du temps, qui
         est alors celle de la Trinité (Transfiguration, saint Michel…) */
      if (r.preface === 'commune' && d.sem === 0) r.preface = 'trinite';
      r.prefaceNom = PREFACES[r.preface];
      var com = communicantes(n);
      r.communicantes = com ? com.code : '';
      r.communicantesNom = com ? COMMUNICANTES[com.code] : 'Commun';
      r.hancIgitur = !!(com && HANC_IGITUR[com.code]);
      /* Plusieurs points douteux possibles, séparés par une espace */
      if (com && com.verifier) r.verifier = (r.verifier ? r.verifier + ' ' : '') + com.verifier;
    }
    var pen = penitence(n);
    r.jeune = pen.jeune;
    r.abstinence = pen.abstinence;
    r.penitenceNom = nomPenitence(pen);
    r.penitenceNote = pen.note;
    return r;
  }

  /* Les semaines d'un mois, du dimanche au samedi : listes de sept jours,
     null pour une case hors du mois */
  function mois(a, m) {
    var premier = num(a, m, 1), fin = num(a, m + 1, 1);
    var semaines = [];
    for (var n = dimancheAvant(premier); n < fin; n += 7) {
      var semaine = [];
      for (var k = n; k < n + 7; k++) semaine.push(k < premier || k >= fin ? null : jour(a, m, k - premier + 1));
      semaines.push(semaine);
    }
    return semaines;
  }

  /* Classe en chiffres romains : « Ire », « IIIe » */
  function classe(r) { return r.classe === 1 ? 'Ire' : ROMAINS[r.classe] + 'e'; }

  /* Libellé du rang : « Fête de IIIe classe », « Dimanche de Ire classe »… */
  function rang(r) {
    var debut = { fete: 'Fête', dimanche: 'Dimanche', ferie: 'Férie', vigile: 'Vigile', octave: 'Jour d’octave' }[r.type];
    return debut ? debut + ' de ' + classe(r) + ' classe' : classe(r) + ' classe';
  }

  return {
    jour: jour,
    mois: mois,
    classe: classe,
    rang: rang,
    paques: function (a) { var d = decomposer(paques(a)); return d; },
    PREFACES: PREFACES,
    MOIS: MOIS,
    JOURS: JOURS
  };
})();

/* =========================================================================
   Affichage sur la page d'accueil (bloc #ordo)
   ========================================================================= */
(function () {
  'use strict';
  if (typeof document === 'undefined') return;
  var bloc = document.getElementById('ordo');
  if (!bloc) return;

  /* Index du Missel (absent : aucun lien) */
  var INDEX = (typeof MISSEL_INDEX !== 'undefined') ? MISSEL_INDEX : { propres: {}, prefaces: [] };
  function echapper(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  var NOMS_COULEURS = { blanc: 'Blanc', rouge: 'Rouge', vert: 'Vert', violet: 'Violet', rose: 'Rose', noir: 'Noir' };
  function $(id) { return document.getElementById(id); }
  /* Exposants typographiques : 1er, 2e, IIIe… */
  function exposants(texte) {
    return texte
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/\b(\d+|[IVX]+)(er|re|e)\b/g, '$1<sup>$2</sup>')
      .replace(/ ([;:!?])/g, ' $1');
  }

  var aujourdhui = new Date();
  aujourdhui = new Date(aujourdhui.getFullYear(), aujourdhui.getMonth(), aujourdhui.getDate());
  var courant = aujourdhui;          // jour affiché
  var moisAffiche = premierDuMois(aujourdhui);   // mois du calendrier

  function premierDuMois(d) { return new Date(d.getFullYear(), d.getMonth(), 1); }
  function deuxChiffres(n) { return ('0' + n).slice(-2); }
  function isoMois(d) { return d.getFullYear() + '-' + deuxChiffres(d.getMonth() + 1); }
  function isoJour(d) { return isoMois(d) + '-' + deuxChiffres(d.getDate()); }

  /* Le calendrier suit le jour affiché ; ses flèches changent seulement de mois */
  function afficher() {
    moisAffiche = premierDuMois(courant);
    afficherJour();
    afficherMois();
  }

  /* Calendrier du mois : une colonne par jour de la semaine ; dans chaque
     case, colorée tout entière, le quantième et la classe. La case est un
     lien vers le jour. Les noms de la fête et de la couleur sont dans le
     libellé du lien, pour les lecteurs d'écran ; à l'écran, l'ordo du jour
     les donne. Le jour affiché au-dessus est encadré ; aujourd'hui est en
     demi-gras, souligné. */
  function afficherMois() {
    var a = moisAffiche.getFullYear(), m = moisAffiche.getMonth() + 1;
    var nomMois = Ordo.MOIS[m - 1];
    $('ordo-mois-nom').textContent = nomMois.charAt(0).toUpperCase() + nomMois.slice(1) + ' ' + a;
    $('ordo-semaines').innerHTML = Ordo.mois(a, m).map(function (semaine) {
      return '<tr>' + semaine.map(function (r) {
        if (!r) return '<td></td>';
        var iso = a + '-' + deuxChiffres(m) + '-' + deuxChiffres(r.date.jour);
        var estAujourdhui = iso === isoJour(aujourdhui);
        var libelle = (estAujourdhui ? 'Aujourd’hui, ' : '') + r.dateTexte + ', ' + r.nom + ', ' + NOMS_COULEURS[r.couleur].toLowerCase() + ', ' + Ordo.classe(r) + ' classe';
        return '<td class="liturgie-' + r.couleur + '"><a href="#ordo-' + iso + '" aria-label="' + echapper(libelle) + '"' +
          (estAujourdhui ? ' class="est-aujourdhui"' : '') + (iso === isoJour(courant) ? ' aria-current="true"' : '') + '>' +
          '<span class="quantieme">' + r.date.jour + '</span>' +
          '<span class="classe-jour">' + exposants(Ordo.classe(r)) + ' cl.</span></a></td>';
      }).join('') + '</tr>';
    }).join('');
    $('ordo-ce-mois').disabled = isoMois(moisAffiche) === isoMois(aujourdhui);
  }

  function afficherJour() {
    var r = Ordo.jour(courant.getFullYear(), courant.getMonth() + 1, courant.getDate());
    var estAujourdhui = courant.getTime() === aujourdhui.getTime();
    $('ordo-quand').textContent = estAujourdhui ? 'Ordo du jour' : 'Ordo';
    $('ordo-date').innerHTML = exposants(r.dateTexte);
    $('ordo-nom').innerHTML = exposants(r.nom);
    $('ordo-qualite').innerHTML = exposants(r.qualite);
    $('ordo-qualite').hidden = !r.qualite;
    $('ordo-rang').innerHTML = exposants(Ordo.rang(r) + (r.transfereDu ? ' · transférée du ' + r.transfereDu : ''));

    var couleur = $('ordo-couleur');
    couleur.className = 'bandeau-liturgique liturgie-' + r.couleur;
    couleur.textContent = NOMS_COULEURS[r.couleur];

    /* Seul ce qui a lieu est affiché : une ligne sans objet est masquée
       (Gloria et Credo omis, Communicantes commun, jour sans pénitence). Les
       Vendredi et Samedi saints, sans messe, n'ont pas non plus de préface. */
    var chants = [r.gloria && 'Gloria', r.credo && 'Credo'].filter(Boolean);
    $('ordo-ligne-chants').hidden = !chants.length;
    $('ordo-ligne-preface').hidden = !r.messe;
    $('ordo-ligne-communicantes').hidden = !r.communicantes;
    $('ordo-ligne-penitence').hidden = !(r.jeune || r.abstinence);

    /* Messe du jour dans le Missel : un lien par messe en ligne (trois à
       Noël, trois le 2 novembre), d'après MISSEL_INDEX (js/ordo/index-missel.js,
       produit par outils/generer-index-missel.js). Sans messe en ligne, la
       ligne est masquée : ni lien mort, ni mention « à venir ». */
    var enLigne = r.messe ? r.messes.filter(function (c) { return INDEX.propres[c]; }) : [];
    $('ordo-ligne-messe').hidden = !enLigne.length;
    $('ordo-lien-messe').innerHTML = enLigne.map(function (c) {
      return '<a href="missel.html#propre-' + c + '">' + echapper(INDEX.propres[c]) + '</a>';
    }).join('<br>');
    /* Toute la messe de ce jour, du début à la fin (vue « Messe du jour ») */
    $('ordo-suivre').hidden = !enLigne.length;
    $('ordo-lien-suivre').href = 'missel.html#messe-' + isoJour(courant);

    if (r.messe) {
      $('ordo-chants').textContent = chants.join(', ');
      var nomPreface = r.prefaceNom.charAt(0).toUpperCase() + r.prefaceNom.slice(1);
      /* Préface en lien si son texte est dans le Missel */
      $('ordo-preface').innerHTML = INDEX.prefaces.indexOf(r.preface) !== -1
        ? '<a href="missel.html#ordinaire-preface-' + r.preface + '">' + echapper(nomPreface) + '</a>'
        : echapper(nomPreface);
      $('ordo-communicantes').innerHTML = r.communicantesNom +
        (r.hancIgitur ? ', avec <i lang="la">Hanc igitur</i> propre' : '');
    }
    $('ordo-penitence').textContent = r.penitenceNom;

    /* Remarque sur la messe, puis remarque sur le jeûne et l'abstinence */
    var notes = [r.note, r.penitenceNote].filter(Boolean).join(' ');
    $('ordo-note').innerHTML = exposants(notes);
    $('ordo-note').hidden = !notes;

    $('ordo-choix-date').value = isoJour(courant);
    $('ordo-aujourdhui').disabled = estAujourdhui;
  }

  /* ---------- Adresse ----------
     « #ordo-2027-03-19 » ouvre un jour ; toute autre ancre, ou aucune,
     aujourd'hui. Un jour touché dans le calendrier est un lien : le bouton
     « retour » ramène au précédent. Veille, lendemain et autre date
     remplacent seulement l'adresse. */
  function lireAdresse() {
    var x = /^#ordo-(\d{4})-(\d{2})-(\d{2})$/.exec(window.location.hash);
    var d = x && new Date(+x[1], +x[2] - 1, +x[3]);
    var juste = d && isoJour(d) === x[0].slice(6);   // faux pour un 31 février
    courant = juste ? d : aujourdhui;
    return !!juste;
  }
  function noterAdresse() {
    var ancre = courant.getTime() === aujourdhui.getTime() ? '' : '#ordo-' + isoJour(courant);
    try { window.history.replaceState(null, '', window.location.pathname + window.location.search + ancre); }
    catch (err) { /* adresse inchangée : l'affichage n'en dépend pas */ }
  }
  /* Le jour s'affiche au-dessus du calendrier : on y ramène l'écran et le focus */
  function montrerJour() {
    lireAdresse();
    afficher();
    $('ordo-quand').focus({ preventScroll: true });
    bloc.scrollIntoView();
  }
  window.addEventListener('hashchange', montrerJour);
  /* Jour déjà dans l'adresse : le navigateur ne signale aucun changement */
  $('ordo-semaines').addEventListener('click', function (evt) {
    var lien = evt.target.closest('a');
    if (lien && lien.getAttribute('href') === window.location.hash) { evt.preventDefault(); montrerJour(); }
  });

  function changerDeMois(n) {
    moisAffiche = n ? new Date(moisAffiche.getFullYear(), moisAffiche.getMonth() + n, 1) : premierDuMois(aujourdhui);
    afficherMois();
  }
  $('ordo-mois-precedent').addEventListener('click', function () { changerDeMois(-1); });
  $('ordo-mois-suivant').addEventListener('click', function () { changerDeMois(1); });
  $('ordo-ce-mois').addEventListener('click', function () { changerDeMois(0); });

  function allerAu(date) {
    courant = date;
    noterAdresse();
    afficher();
  }
  function decaler(jours) {
    allerAu(new Date(courant.getFullYear(), courant.getMonth(), courant.getDate() + jours));
  }
  $('ordo-veille').addEventListener('click', function () { decaler(-1); });
  $('ordo-lendemain').addEventListener('click', function () { decaler(1); });
  $('ordo-aujourdhui').addEventListener('click', function () { allerAu(aujourdhui); });
  $('ordo-choix-date').addEventListener('change', function () {
    var v = /^(\d{4})-(\d{2})-(\d{2})$/.exec(this.value);
    if (!v) return;
    allerAu(new Date(+v[1], +v[2] - 1, +v[3]));
  });

  /* ---------- Impression (js/imprimer.js) ----------
     L'ordo du jour affiché, celui de sa semaine ou du mois du calendrier (un
     jour par ligne), et le calendrier du mois en couleurs */
  function premiereLettre(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
  function minuscule(s) { return s.charAt(0).toLowerCase() + s.slice(1); }

  /* Une ligne du tableau : comme à l'écran, seul ce qui a lieu ce jour-là */
  function ligneImprimee(r) {
    var propre = [r.gloria && '<i lang="la">Gloria</i>', r.credo && '<i lang="la">Credo</i>', r.messe && 'préface ' + echapper(minuscule(r.prefaceNom)),
      r.communicantes && '<i lang="la">Communicantes</i> ' + echapper(minuscule(r.communicantesNom)), r.hancIgitur && '<i lang="la">Hanc igitur</i> propre'].filter(Boolean).join(', ');
    var penitence = r.jeune || r.abstinence ? '<br>' + exposants(r.penitenceNom) : '';
    return '<tr><th scope="row">' + Ordo.JOURS[r.date.semaine].slice(0, 3).toLowerCase() + '. ' + r.date.jour + '</th>' +
      '<td><b>' + exposants(r.nom) + '</b>' + (r.qualite ? ', ' + exposants(r.qualite) : '') + '<br><i>' + exposants(Ordo.rang(r) + (r.transfereDu ? ', transférée du ' + r.transfereDu : '')) + '</i></td>' +
      '<td>' + NOMS_COULEURS[r.couleur] + '</td><td>' + premiereLettre(propre) + (propre ? penitence : penitence.replace('<br>', '')) + '</td></tr>';
  }
  function tableauImprime(titre, jours) {
    return '<article class="morceau"><h2 class="titre-morceau">' + exposants(titre) + '</h2><table class="ordo-imprime"><thead><tr>' +
      ['Jour', 'Célébration', 'Couleur', 'À la messe'].map(function (t) { return '<th scope="col">' + t + '</th>'; }).join('') +
      '</tr></thead><tbody>' + jours.map(ligneImprimee).join('') + '</tbody></table></article>';
  }
  function nomDuMois() { return Ordo.MOIS[moisAffiche.getMonth()] + ' ' + moisAffiche.getFullYear(); }
  function semaineAffichee() {
    return [0, 1, 2, 3, 4, 5, 6].map(function (k) {
      var d = new Date(courant.getFullYear(), courant.getMonth(), courant.getDate() - courant.getDay() + k);
      return Ordo.jour(d.getFullYear(), d.getMonth() + 1, d.getDate());
    });
  }

  if (typeof Impression !== 'undefined') Impression.installer({
    place: bloc,
    sortes: function () { return [{ id: 'ordo', nom: 'Ordo' }]; },
    options: function () { return [Impression.TAILLE, { cle: 'saut', nom: 'Commencer chaque élément sur une nouvelle page', valeur: false }]; },
    avis: function () { return 'Pour un autre jour ou un autre mois, choisissez-le d’abord sur la page.'; },
    groupes: function () {
      var semaine = semaineAffichee();
      return [{ titre: 'Ordo', choix: [
        { id: 'jour', nom: 'Le jour affiché : ' + minuscule(Ordo.jour(courant.getFullYear(), courant.getMonth() + 1, courant.getDate()).dateTexte), coche: true },
        { id: 'semaine', nom: 'La semaine du ' + minuscule(semaine[0].dateTexte) },
        { id: 'mois', nom: 'Le mois, jour par jour : ' + nomDuMois() },
        { id: 'calendrier', nom: 'Le calendrier en couleurs : ' + nomDuMois() }
      ] }];
    },
    composer: function (sorte, ids) {
      var h = Impression.entete('Ordo, calendrier romain de 1962');
      var blocs = bloc.querySelectorAll('.ordo-contenu');
      function copie(n) { return '<article class="morceau ordo ordo-pret"><div class="' + blocs[n].className + '">' + blocs[n].innerHTML + '</div></article>'; }
      if (ids.indexOf('jour') !== -1) h += copie(0);
      if (ids.indexOf('semaine') !== -1) {
        var semaine = semaineAffichee();
        h += tableauImprime('Semaine du ' + minuscule(semaine[0].dateTexte), semaine);
      }
      if (ids.indexOf('mois') !== -1) {
        h += tableauImprime(premiereLettre(nomDuMois()), Ordo.mois(moisAffiche.getFullYear(), moisAffiche.getMonth() + 1)
          .reduce(function (l, s) { return l.concat(s); }, []).filter(Boolean));
      }
      /* Ni jour choisi, ni aujourd'hui sur le papier */
      if (ids.indexOf('calendrier') !== -1) h += copie(1).replace(/ aria-current="true"/g, '').replace(/ class="est-aujourdhui"/g, '');
      return { titre: 'Ordo', html: h };
    }
  });

  /* En-tête du calendrier : lettres à l'écran, mots pour les lecteurs d'écran */
  $('ordo-jours-semaine').innerHTML = Ordo.JOURS.map(function (nom) {
    return '<th scope="col"><abbr title="' + nom + '">' + nom.slice(0, 3).toLowerCase() + '.</abbr></th>';
  }).join('');

  bloc.classList.add('ordo-pret');
  var parAdresse = lireAdresse();
  afficher();
  if (parAdresse) bloc.scrollIntoView();
})();
