/* =========================================================================
   chant-player.js — Lecture audio des partitions grégoriennes
   -------------------------------------------------------------------------
   Règles : .claude/rules/gregorien.md (« Lecture audio »).

   Chargé avant js/gregorien.js, sur les seules pages qui ont des partitions.
   Il ne dessine rien : js/gregorien.js, après avoir dessiné une pièce avec
   exsurge, appelle ChantPlayer.brancher(zone, score, options), où options
   vaut { ancre, separee, hauteurDo } (champs de la partition). Le lecteur
   lit dans le score d'exsurge la liste des notes, dans l'ordre :
     - hauteur : celle qu'exsurge a calculée d'après la clé de la portée, les
       changements de clé et les bémols ou bécarres (note.pitch, un demi-ton
       par unité, do = 0, 12, 24…) ;
     - durée : une unité ; deux pour le point (mora), une et demie pour
       l'épisème horizontal ;
     - silence après la note quand une barre suit (virgule, quart de barre,
       demi-barre, barre, double barre) ;
     - élément SVG : le <use class="note"> dont l'attribut source-index est
       la place de la note dans le GABC (exsurge l'écrit à chaque note).

   Lecture continue : les zones d'une même prière (même ancre) sont des
   découpes du site (strophes, séries, versets) ; elles se lisent d'un seul
   tenant, dans l'ordre de la page, avec un silence entre deux zones. Une
   partition marquée lecture: 'separee' (pièces réellement distinctes,
   comme la bénédiction de la table) se lit zone par zone.

   Hauteur : le grégorien n'a pas de hauteur absolue. La transposition est
   un décalage en demi-tons, le même pour toute la prière, appliqué au moment
   de la synthèse : 0 fait sonner le do de la clé d'ut au do du milieu du
   piano (MIDI 60). Par défaut, elle centre l'ambitus de la prière (note la
   plus grave, note la plus aiguë) dans la plage des voix mixtes, de la 2 à
   mi 4 (MIDI 45 à 64) ; une partition peut imposer la note du do
   (hauteurDo: 'la'), prise à l'octave la plus proche de ce centrage. Le
   choix du visiteur (menu « do = … ») est gardé par prière dans
   localStorage ; le changer pendant la lecture vaut dès la note suivante.

   Interface (un lecteur par prière, ou par zone si la lecture est séparée) :
     lecteur.play(depuis)         lit à partir de la note numéro « depuis »
     lecteur.stop()               arrête tout et revient au début
     lecteur.isPlaying()          vrai pendant la lecture
     lecteur.setTransposition(n)  transposition en demi-tons (sans arrêter)
     lecteur.getTransposition()   transposition en vigueur
   (les boutons d'octave ajoutent ou retirent 12 demi-tons, deux octaves au
   plus de part et d'autre du défaut ; le menu garde l'octave choisie).
   Vitesse : lente, normale, allante, rapide (facteur de la durée des notes),
   la même pour toute la page, gardée dans localStorage ; elle vaut dès la
   note suivante, sans arrêter la lecture. Les trois réglages sont repliés
   sous un bouton « Réglages de lecture », avec un résumé d'une ligne.
   et, pour toute la page, ChantPlayer.stop(), ChantPlayer.isPlaying() et
   ChantPlayer.lecteurDe(zone). Une seule lecture à la fois sur la page.

   Dans la page : un toucher (ou un clic) sur une note lance la lecture à
   partir d'elle ; pendant la lecture, un toucher n'importe où sur une
   partition arrête tout. La note jouée est en rouge ; la page défile quand
   sa ligne sort de l'écran, jusqu'à ce que le visiteur défile lui-même : un
   bouton « Revenir au passage joué » rétablit alors le suivi. Clavier : la zone de la partition se focalise,
   Entrée ou Espace lit depuis le début de la zone ou arrête.

   Son : synthèse par la Web Audio API (aucun fichier, aucune requête), un
   timbre d'orgue doux (quelques harmoniques, attaque et extinction douces).
   Le contexte audio est créé ou repris au premier toucher, comme l'exigent
   les navigateurs des téléphones.
   ========================================================================= */

var ChantPlayer = (function () {
  'use strict';

  /* ---------------------------------------------------------------------
     Réglages
     --------------------------------------------------------------------- */
  var DUREE_NOTE = 0.42;        // durée d'une note simple, en secondes (tempo)
  var FACTEUR_MORA = 2;         // point (punctum mora) : durée doublée
  var FACTEUR_EPISEME = 1.5;    // épisème horizontal : un peu allongée
  /* Silence après une barre, en unités de note */
  var PAUSES = { Virgula: 0.5, QuarterBar: 0.5, DominicanBar: 0.5, HalfBar: 0.75, FullBar: 1.25, DoubleBar: 1.5 };
  var PAUSE_ENTRE_ZONES = 1.5;  // silence au moins égal, d'une zone à la suivante
  var BASE_MIDI = 36;           // hauteur d'exsurge + 36 = note MIDI, sans transposition (do 24 → 60)
  var PLAGE = { grave: 45, aigu: 64 };   // voix mixtes : la 2 à mi 4 (MIDI)
  var OCTAVES_MAX = 2;          // boutons d'octave : deux octaves au plus de part et d'autre du défaut
  var NOMS = ['do', 'ré♭', 'ré', 'mi♭', 'mi', 'fa', 'fa♯', 'sol', 'la♭', 'la', 'si♭', 'si'];
  // Ordinateur : pointeur principal précis (souris, pavé tactile) ; ses enceintes
  // sont plus fortes que le haut-parleur d'un téléphone ou d'une tablette
  var ORDINATEUR = !!window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var VOLUME = ORDINATEUR ? 0.33 : 0.66;   // volume général ; une seule note à la fois : au-dessous de 1, sans saturation
  var AVANCE = 0.25;            // notes préparées à l'avance (s)
  var PAS_BOUCLE = 60;          // intervalle de la boucle de préparation (ms)
  var DISTANCE_TOUCHER = 28;    // distance horizontale maximale entre le doigt et la note (px)
  var CLE_MEMOIRE = 'ad-altare-dei-gregorien-hauteurs';
  /* Vitesse : facteur de la durée des notes, la même pour toute la page */
  var VITESSES = {
    lente: { nom: 'Lente', facteur: 1.35 },
    normale: { nom: 'Normale', facteur: 1 },
    allante: { nom: 'Allante', facteur: 0.8 },
    rapide: { nom: 'Rapide', facteur: 0.65 }
  };
  var CLE_VITESSE = 'ad-altare-dei-gregorien-vitesse';

  var contexteAudio = null;
  var sortie = null;            // volume général
  var timbre = null;            // forme d'onde de l'orgue
  var enCours = null;           // lecteur qui joue
  var lecteurs = {};            // clé de groupe → lecteur
  var prieres = {};             // ancre → { hauteurDo }
  var vitesse = (function () {
    try { var v = localStorage.getItem(CLE_VITESSE); return VITESSES[v] ? v : 'normale'; } catch (e) { return 'normale'; }
  })();

  /* Nouvelle vitesse : gardée, appliquée aux notes qui restent à préparer */
  function changerVitesse(v) {
    if (!VITESSES[v]) return;
    vitesse = v;
    try { localStorage.setItem(CLE_VITESSE, v); } catch (e) { /* stockage refusé */ }
    actualiserMenu(null);
  }

  /* ---------------------------------------------------------------------
     Notes d'un score d'exsurge
     --------------------------------------------------------------------- */
  function notesDe(score, conteneur) {
    var elements = {};
    Array.prototype.forEach.call(conteneur.querySelectorAll('use.note[source-index]'), function (u) {
      elements[u.getAttribute('source-index')] = u;
    });
    var notes = [];
    (score.notations || []).forEach(function (n) {
      if (n.notes && n.notes.length) {
        var dernierElement = null;
        n.notes.forEach(function (note) {
          if (!note.pitch) return;
          var duree = 1;
          if (note.morae && note.morae.length) duree = FACTEUR_MORA;
          else if (note.episemata && note.episemata.length) duree = FACTEUR_EPISEME;
          // Une forme qui dessine deux notes d'un seul trait (porrectus) n'a
          // qu'un élément : la seconde note reprend celui de la première
          var el = elements[note.sourceIndex] || dernierElement;
          dernierElement = el;
          notes.push({ hauteur: note.pitch.toInt(), duree: duree, pause: 0, element: el });
        });
      } else if (notes.length) {
        var nom = n.constructor && n.constructor.name;
        if (PAUSES[nom]) notes[notes.length - 1].pause = Math.max(notes[notes.length - 1].pause, PAUSES[nom]);
      }
    });
    return notes;
  }

  /* Zones dessinées et visibles d'un groupe ou d'une prière, dans l'ordre
     de la page (une zone d'une partie repliée est sautée) */
  function zonesOu(condition) {
    return Array.prototype.filter.call(document.querySelectorAll('.piece-gregorienne'), function (z) {
      return z.scoreGregorien && z.getClientRects().length && condition(z);
    });
  }

  /* ---------------------------------------------------------------------
     Hauteur : transposition par prière
     --------------------------------------------------------------------- */
  function modulo12(n) { return ((n % 12) + 12) % 12; }

  function frequence(hauteur, transposition) {
    var midi = hauteur + BASE_MIDI + transposition;
    return 440 * Math.pow(2, (midi - 69) / 12);
  }

  function lireMemoire() {
    try { return JSON.parse(localStorage.getItem(CLE_MEMOIRE)) || {}; } catch (e) { return {}; }
  }
  function ecrireMemoire(m) {
    try { localStorage.setItem(CLE_MEMOIRE, JSON.stringify(m)); } catch (e) { /* stockage refusé */ }
  }

  /* Transposition par défaut : ambitus de toute la prière centré dans la
     plage des voix ; note du do imposée par la partition à l'octave la plus
     proche de ce centrage */
  function transpositionParDefaut(ancre) {
    var grave = Infinity, aigu = -Infinity;
    zonesOu(function (z) { return z.ancreGregorienne === ancre; }).forEach(function (z) {
      notesDe(z.scoreGregorien, z).forEach(function (n) {
        grave = Math.min(grave, n.hauteur);
        aigu = Math.max(aigu, n.hauteur);
      });
    });
    var t = 0;
    if (grave <= aigu) {
      var centrePiece = (grave + aigu) / 2 + BASE_MIDI;
      t = Math.round((PLAGE.grave + PLAGE.aigu) / 2 - centrePiece);
    }
    var impose = prieres[ancre] && NOMS.indexOf(prieres[ancre].hauteurDo);
    if (impose >= 0) t = vers(t, impose);
    return t;
  }

  /* Transposition dont le do est la note « nom » (0 à 11), à moins d'une
     demi-octave de t */
  function vers(t, nom) {
    return t + modulo12(nom - modulo12(t) + 6) - 6;
  }

  function transpositionDe(ancre) {
    var m = lireMemoire();
    return typeof m[ancre] === 'number' ? m[ancre] : transpositionParDefaut(ancre);
  }

  /* Octaves de décalage par rapport au centrage par défaut (-2 à 2) */
  function octaveDe(ancre) {
    return Math.round((transpositionDe(ancre) - transpositionParDefaut(ancre)) / 12);
  }

  /* Nouveau choix : gardé (oublié s'il revient au défaut, qui peut alors
     suivre les données), appliqué dès la note suivante, menu mis à jour */
  function changerTransposition(ancre, t) {
    var m = lireMemoire();
    if (t === transpositionParDefaut(ancre)) delete m[ancre];
    else m[ancre] = t;
    ecrireMemoire(m);
    if (enCours && enCours.ancre === ancre) enCours.reaccorder();
    actualiserMenu(ancre);
  }

  /* ---------------------------------------------------------------------
     Son
     --------------------------------------------------------------------- */
  function preparerAudio() {
    var Contexte = window.AudioContext || window.webkitAudioContext;
    if (!Contexte) return null;
    if (!contexteAudio) {
      contexteAudio = new Contexte();
      sortie = contexteAudio.createGain();
      sortie.gain.value = VOLUME;
      sortie.connect(contexteAudio.destination);
      // Orgue doux : fondamentale, octave, quinte, double octave
      var reel = new Float32Array([0, 0, 0, 0, 0, 0]);
      var imag = new Float32Array([0, 1, 0.42, 0.18, 0.1, 0.04]);
      timbre = contexteAudio.createPeriodicWave(reel, imag);
    }
    return contexteAudio;
  }

  /* Une note : oscillateur et enveloppe ; renvoie de quoi la couper ou la
     réaccorder avant qu'elle ne commence */
  function jouerNote(hauteur, transposition, debut, duree) {
    var osc = contexteAudio.createOscillator();
    var env = contexteAudio.createGain();
    osc.setPeriodicWave(timbre);
    osc.frequency.value = frequence(hauteur, transposition);
    var fin = debut + duree;
    env.gain.setValueAtTime(0, debut);
    env.gain.linearRampToValueAtTime(1, debut + 0.04);
    env.gain.setValueAtTime(1, Math.max(debut + 0.04, fin - 0.05));
    env.gain.linearRampToValueAtTime(0, fin + 0.03);
    osc.connect(env);
    env.connect(sortie);
    osc.start(debut);
    osc.stop(fin + 0.05);
    return { osc: osc, env: env, hauteur: hauteur, debut: debut, fin: fin + 0.05 };
  }

  /* ---------------------------------------------------------------------
     Suivi de la lecture : la page défile avec la note jouée. Un défilement
     du visiteur (molette, doigt, clavier, barre de défilement) le suspend et
     fait paraître le bouton « Revenir au passage joué », qui le rétablit ;
     une nouvelle lecture le rétablit aussi.
     --------------------------------------------------------------------- */
  var suivi = (function () {
    var actif = true, bouton = null;
    // Un défilement compte comme celui du visiteur jusqu'à cet instant (ms) :
    // ceux de la lecture ou d'une mise en page ne suivent aucun geste
    var geste = 0;
    var TOUCHES = ['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '];

    function noter(ms) { geste = Date.now() + ms; }
    function dansUnChamp(e) { return /^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName || ''); }
    var discret = { passive: true };
    window.addEventListener('wheel', function (e) { if (!e.ctrlKey) noter(1000); }, discret);
    window.addEventListener('touchmove', function (e) { if (!dansUnChamp(e)) noter(1000); }, discret);
    window.addEventListener('keydown', function (e) {
      if (TOUCHES.indexOf(e.key) !== -1 && !dansUnChamp(e)) noter(1000);
    });
    // Barre de défilement tenue, ou clic du milieu : jusqu'au relâchement
    window.addEventListener('mousedown', function (e) {
      if (e.button === 1 || e.target === document.documentElement) geste = Infinity;
    });
    window.addEventListener('mouseup', function () { if (geste === Infinity) noter(300); });
    window.addEventListener('scroll', function () {
      if (!enCours || !actif || Date.now() > geste) return;
      actif = false;
      montrer(true);
    }, discret);

    function montrer(oui) {
      if (!bouton) {
        if (!oui) return;
        bouton = document.createElement('button');
        bouton.type = 'button';
        bouton.className = 'bouton bouton-suivi-gregorien';
        bouton.textContent = 'Revenir au passage joué';
        bouton.addEventListener('click', function () {
          if (!enCours) return;
          retablir();
          enCours.recentrer();
        });
        document.body.appendChild(bouton);
      }
      bouton.hidden = !oui;
    }
    function retablir() { actif = true; geste = 0; montrer(false); }

    return {
      actif: function () { return actif; },
      retablir: retablir,       // au début et à la fin d'une lecture
      // Met le milieu d'un rectangle (coordonnées de l'écran) au milieu de l'écran
      centrer: function (r) {
        var haut = window.innerHeight || document.documentElement.clientHeight;
        var doux = !(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        window.scrollTo({ top: window.pageYOffset + (r.top + r.bottom) / 2 - haut / 2, behavior: doux ? 'smooth' : 'auto' });
      },
      horsEcran: function (r) {
        return r.top < 0 || r.bottom > (window.innerHeight || document.documentElement.clientHeight);
      }
    };
  })();

  /* ---------------------------------------------------------------------
     Lecteur d'une prière (ou d'une zone, si sa lecture est séparée)
     --------------------------------------------------------------------- */
  function Lecteur(cle, ancre) {
    this.cle = cle;
    this.ancre = ancre;
    this.notes = [];
    this.identifiant = 0;     // change à chaque lecture et à chaque arrêt
    this.lecture = false;
    this.index = 0;           // prochaine note à préparer
    this.prochain = 0;        // instant où elle commence (horloge audio)
    this.sons = [];           // notes préparées, à couper à l'arrêt
    this.minuteries = [];     // surlignages et fin, à annuler à l'arrêt
    this.boucle = 0;
    this.surlignee = null;
    this.ligne = null;        // SVG de la ligne de la note surlignée
  }

  /* Notes de toutes les zones du groupe, bout à bout ; pendant la lecture,
     la position est gardée (zone redessinée, zone ajoutée) */
  Lecteur.prototype.reconstruire = function () {
    var cle = this.cle;
    var suivante = this.lecture ? this.notes[this.index] : null;
    var notes = [];
    zonesOu(function (z) { return z.groupeGregorien === cle; }).forEach(function (z) {
      var n = notesDe(z.scoreGregorien, z);
      if (!n.length) return;
      if (notes.length) notes[notes.length - 1].pause = Math.max(notes[notes.length - 1].pause, PAUSE_ENTRE_ZONES);
      n.forEach(function (note, i) { note.zone = z; note.rang = i; notes.push(note); });
    });
    this.notes = notes;
    if (suivante) {
      var i = -1;
      notes.some(function (n, k) { if (n.zone === suivante.zone && n.rang === suivante.rang) { i = k; return true; } return false; });
      if (i >= 0) this.index = i;
      else this.stop();
    }
  };

  Lecteur.prototype.isPlaying = function () { return this.lecture; };
  Lecteur.prototype.getTransposition = function () { return transpositionDe(this.ancre); };
  Lecteur.prototype.setTransposition = function (demiTons) {
    changerTransposition(this.ancre, Math.round(Number(demiTons) || 0));
  };

  Lecteur.prototype.play = function (depuis) {
    if (enCours) enCours.stop();
    if (this.lecture) this.stop();
    if (!this.notes.length || !preparerAudio()) return;
    depuis = Math.max(0, Math.min(depuis || 0, this.notes.length - 1));
    this.identifiant++;
    this.lecture = true;
    enCours = this;
    suivi.retablir();
    this.index = depuis;
    // Le navigateur garde le son suspendu jusqu'au premier toucher : on le
    // reprend ici (ce code s'exécute pendant le toucher) et on attend qu'il
    // reparte avant de compter le temps
    var lecteur = this, identifiant = this.identifiant;
    var demarrer = function () {
      if (identifiant !== lecteur.identifiant) return;
      lecteur.prochain = contexteAudio.currentTime + 0.06;
      lecteur.preparer(identifiant);
    };
    if (contexteAudio.state !== 'running' && contexteAudio.resume) contexteAudio.resume().then(demarrer, demarrer);
    else demarrer();
  };

  /* Boucle : prépare les notes qui commencent dans les AVANCE secondes,
     programme leur surlignage, puis se relance ; l'identifiant de lecture
     la fait s'arrêter dès que stop() l'a changé */
  Lecteur.prototype.preparer = function (identifiant) {
    if (identifiant !== this.identifiant) return;
    var lecteur = this;
    var maintenant = contexteAudio.currentTime;
    var transposition = this.getTransposition();
    while (this.index < this.notes.length && this.prochain < maintenant + AVANCE) {
      var note = this.notes[this.index];
      // Zone retirée de la page ou masquée (autre prière, autre affichage)
      if (!document.body.contains(note.zone) || !note.zone.offsetParent) { this.stop(); return; }
      var unite = DUREE_NOTE * VITESSES[vitesse].facteur;
      var duree = note.duree * unite;
      this.sons.push(jouerNote(note.hauteur, transposition, this.prochain, duree));
      this.programmer(identifiant, this.prochain, function (n) { return function () { lecteur.surligner(n); }; }(note));
      this.prochain += duree + note.pause * unite;
      this.index++;
    }
    // Notes finies : on les oublie
    this.sons = this.sons.filter(function (s) { return s.fin > maintenant; });
    if (this.index >= this.notes.length) {
      this.programmer(identifiant, this.prochain, function () { lecteur.stop(); });
      return;
    }
    this.boucle = setTimeout(function () { lecteur.preparer(identifiant); }, PAS_BOUCLE);
  };

  /* Transposition changée : les notes déjà préparées qui n'ont pas commencé
     prennent la nouvelle hauteur ; celle qui sonne finit à l'ancienne */
  Lecteur.prototype.reaccorder = function () {
    if (!contexteAudio) return;
    var t = this.getTransposition();
    var maintenant = contexteAudio.currentTime;
    this.sons.forEach(function (s) {
      if (s.debut <= maintenant + 0.005) return;
      // Fréquence fixe, sans automatisation : la nouvelle valeur vaut aussitôt
      s.osc.frequency.value = frequence(s.hauteur, t);
    });
  };

  /* Action à l'instant « quand » de l'horloge audio */
  Lecteur.prototype.programmer = function (identifiant, quand, action) {
    var lecteur = this;
    var delai = Math.max(0, (quand - contexteAudio.currentTime) * 1000);
    this.minuteries.push(setTimeout(function () {
      if (identifiant === lecteur.identifiant) action();
    }, delai));
  };

  Lecteur.prototype.stop = function () {
    this.identifiant++;
    this.lecture = false;
    if (enCours === this) enCours = null;
    clearTimeout(this.boucle);
    this.minuteries.forEach(clearTimeout);
    this.minuteries = [];
    if (contexteAudio) {
      var t = contexteAudio.currentTime;
      this.sons.forEach(function (s) {
        try {
          s.env.gain.cancelScheduledValues(t);
          s.env.gain.setValueAtTime(s.env.gain.value, t);
          s.env.gain.linearRampToValueAtTime(0, t + 0.03);
          s.osc.stop(t + 0.05);
        } catch (e) { /* note déjà finie */ }
      });
    }
    this.sons = [];
    this.index = 0;
    this.surligner(null);
    suivi.retablir();
  };

  /* Note jouée en rouge ; la page défile si sa ligne sort de l'écran */
  Lecteur.prototype.surligner = function (note) {
    if (this.surlignee) this.surlignee.classList.remove('note-jouee');
    this.surlignee = note && note.element;
    if (!this.surlignee || !document.body.contains(this.surlignee)) { this.surlignee = null; this.ligne = null; return; }
    this.surlignee.classList.add('note-jouee');
    var ligne = this.surlignee.ownerSVGElement;
    if (ligne && ligne !== this.ligne) {
      this.ligne = ligne;
      var r = ligne.getBoundingClientRect();
      if (suivi.actif() && suivi.horsEcran(r)) suivi.centrer(r);
    }
  };

  /* Ligne jouée remise au milieu de l'écran ; redessinée entre-temps, elle
     le sera à la note suivante */
  Lecteur.prototype.recentrer = function () {
    if (this.ligne && document.body.contains(this.ligne)) suivi.centrer(this.ligne.getBoundingClientRect());
    else this.ligne = null;
  };

  /* ---------------------------------------------------------------------
     Branchement d'une zone dessinée par js/gregorien.js
     --------------------------------------------------------------------- */
  function brancher(zone, score, options) {
    options = options || {};
    var ancre = options.ancre || zone.getAttribute('data-piece');
    var groupe = options.separee ? 'zone:' + zone.getAttribute('data-piece') : ancre;
    zone.scoreGregorien = score;
    zone.ancreGregorienne = ancre;
    zone.groupeGregorien = groupe;
    if (!prieres[ancre]) prieres[ancre] = { hauteurDo: '' };
    if (options.hauteurDo) prieres[ancre].hauteurDo = options.hauteurDo;
    if (!lecteurs[groupe]) lecteurs[groupe] = new Lecteur(groupe, ancre);
    lecteurs[groupe].reconstruire();
    if (!zone.lecteurBranche) {
      zone.lecteurBranche = true;
      zone.classList.add('a-lecteur-gregorien');
      zone.setAttribute('tabindex', '0');
      zone.setAttribute('aria-label', 'Partition grégorienne. Entrée : écouter depuis le début de ce passage ou arrêter.');
      zone.addEventListener('click', clic);
      zone.addEventListener('keydown', clavier);
    }
    signalerLecture(zone, ancre);
    actualiserMenu(ancre);
  }

  function lecteurDe(zone) { return zone && lecteurs[zone.groupeGregorien] || null; }

  /* Un seul écouteur par zone : il retrouve la note la plus proche du point
     touché, sur la ligne de portée touchée */
  function clic(e) {
    var zone = e.currentTarget;
    var lecteur = lecteurDe(zone);
    if (!lecteur) return;
    if (enCours) { enCours.stop(); return; }
    // Glissement pour sélectionner du texte : pas de lecture
    var sel = window.getSelection && window.getSelection();
    if (sel && !sel.isCollapsed && zone.contains(sel.anchorNode)) return;
    var i = noteProche(lecteur, zone, e.clientX, e.clientY);
    if (i >= 0) lecteur.play(i);
  }

  function noteProche(lecteur, zone, x, y) {
    var meilleure = -1, ecart = Infinity;
    lecteur.notes.forEach(function (note, i) {
      if (note.zone !== zone || !note.element) return;
      var ligne = note.element.ownerSVGElement.getBoundingClientRect();
      if (y < ligne.top || y > ligne.bottom) return;
      var r = note.element.getBoundingClientRect();
      var d = Math.abs(x - (r.left + r.right) / 2);
      if (d < ecart) { ecart = d; meilleure = i; }
    });
    return ecart <= DISTANCE_TOUCHER ? meilleure : -1;
  }

  function clavier(e) {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    if (e.target !== e.currentTarget) return;
    e.preventDefault();
    var zone = e.currentTarget;
    var lecteur = lecteurDe(zone);
    if (enCours) { enCours.stop(); return; }
    if (!lecteur) return;
    var i = -1;
    lecteur.notes.some(function (n, k) { if (n.zone === zone) { i = k; return true; } return false; });
    if (i >= 0) lecteur.play(i);
  }

  /* ---------------------------------------------------------------------
     Mode d'emploi et réglages de lecture (hauteur, octave, vitesse), repliés,
     sous le titre de la prière, une fois,
     dans l'affichage « Partition » seul (css/gregorien.css)
     --------------------------------------------------------------------- */
  var compteurMenus = 0;

  /* Un réglage : une ligne avec son étiquette */
  function ligneReglage(classe, texte, controle) {
    var p = document.createElement('p');
    p.className = 'reglage-lecture ' + classe;
    var etiquette = document.createElement(controle.tagName === 'SELECT' ? 'label' : 'span');
    etiquette.className = 'etiquette-lecture';
    etiquette.textContent = texte;
    if (controle.tagName === 'SELECT') etiquette.setAttribute('for', controle.id);
    p.appendChild(etiquette);
    p.appendChild(controle);
    return p;
  }

  function signalerLecture(zone, ancre) {
    var article = zone.closest('[data-priere], article, section') || zone.parentNode;
    if (!article || article.querySelector('.lecture-gregorienne')) return;
    var n = ++compteurMenus;
    var bloc = document.createElement('div');
    bloc.className = 'lecture-gregorienne';
    bloc.setAttribute('data-ancre-lecture', ancre);

    var avis = document.createElement('p');
    avis.className = 'avis-lecture-gregorienne';
    avis.textContent = 'Pour écouter la partition, touchez une note ou cliquez dessus : la lecture part de cette note et va jusqu’à la fin. Un second toucher l’arrête.';

    // Réglages de lecture, repliés : un résumé d'une ligne, « Ouvrir »
    var bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'bouton-lecture';
    bouton.setAttribute('aria-expanded', 'false');
    bouton.setAttribute('aria-controls', 'reglages-lecture-' + n);
    bouton.innerHTML = '<span class="intitule-lecture">Réglages de lecture</span><span class="resume-lecture"></span>';
    var panneau = document.createElement('div');
    panneau.className = 'reglages-lecture';
    panneau.id = 'reglages-lecture-' + n;
    panneau.hidden = true;
    bouton.addEventListener('click', function () {
      var ouvert = bouton.getAttribute('aria-expanded') !== 'true';
      bouton.setAttribute('aria-expanded', String(ouvert));
      panneau.hidden = !ouvert;
    });

    // Hauteur : menu « do = … »
    var menu = document.createElement('select');
    menu.id = 'hauteur-gregorienne-' + n;
    menu.setAttribute('data-reglage', 'hauteur');
    NOMS.forEach(function (nom, i) {
      var o = document.createElement('option');
      o.value = String(i);
      menu.appendChild(o);
    });
    // Changer un réglage ne coupe pas la lecture : il est hors des zones
    menu.addEventListener('change', function () {
      // Même octave qu'avant (par rapport au centrage par défaut)
      var base = transpositionParDefaut(ancre) + 12 * octaveDe(ancre);
      changerTransposition(ancre, vers(base, Number(menu.value)));
    });

    // Octave : une octave plus grave ou plus aiguë, sans changer de note
    var octave = document.createElement('span');
    octave.className = 'boutons-octave';
    octave.setAttribute('role', 'group');
    octave.setAttribute('aria-label', 'Octave de lecture');
    [['grave', -1, 'Plus grave'], ['aigu', 1, 'Plus aiguë']].forEach(function (b) {
      var bo = document.createElement('button');
      bo.type = 'button';
      bo.className = 'bouton';
      bo.setAttribute('data-octave', b[0]);
      bo.textContent = b[2];
      bo.addEventListener('click', function () {
        if (Math.abs(octaveDe(ancre) + b[1]) > OCTAVES_MAX) return;
        changerTransposition(ancre, transpositionDe(ancre) + 12 * b[1]);
      });
      octave.appendChild(bo);
    });
    var etat = document.createElement('span');
    etat.className = 'etat-octave-gregorienne';
    etat.setAttribute('aria-live', 'polite');
    octave.appendChild(etat);

    // Vitesse : la même pour toutes les prières
    var vitesse = document.createElement('select');
    vitesse.id = 'vitesse-gregorienne-' + n;
    vitesse.setAttribute('data-reglage', 'vitesse');
    Object.keys(VITESSES).forEach(function (cle) {
      var o = document.createElement('option');
      o.value = cle;
      o.textContent = VITESSES[cle].nom;
      vitesse.appendChild(o);
    });
    vitesse.addEventListener('change', function () { changerVitesse(vitesse.value); });

    panneau.appendChild(ligneReglage('hauteur-gregorienne', 'Hauteur', menu));
    panneau.appendChild(ligneReglage('octave-gregorienne', 'Octave', octave));
    panneau.appendChild(ligneReglage('vitesse-gregorienne', 'Vitesse', vitesse));
    bloc.appendChild(avis);
    bloc.appendChild(bouton);
    bloc.appendChild(panneau);
    // Sous le titre, ou sous la ligne qui le suit (avis d'adaptation des
    // litanies, liens « Écouter » ou bouton des favoris, usage d'un chant de
    // la page des Chants)
    var apres = article.querySelector('.avis-adaptation-gregorienne') || article.querySelector('.ecoute-chant') ||
      article.querySelector('.ligne-favori') ||
      article.querySelector('.usage-chant') || article.querySelector('h1, h2') ||
      article.querySelector('h3');   // pièce du propre du Missel (section sous un titre h3)
    if (apres) apres.parentNode.insertBefore(bloc, apres.nextSibling);
    else article.insertBefore(bloc, article.firstChild);
  }

  var MOTS_OCTAVE = { '-2': 'deux octaves plus bas', '-1': 'une octave plus bas', '0': 'octave proposée', '1': 'une octave plus haut', '2': 'deux octaves plus haut' };

  /* Réglages affichés : libellés « do = … » (le défaut marqué), choix en
     vigueur, boutons d'octave grisés à la limite, résumé du bouton */
  function actualiserMenu(ancre) {
    Array.prototype.forEach.call(document.querySelectorAll('.lecture-gregorienne'), function (bloc) {
      if (ancre && bloc.getAttribute('data-ancre-lecture') !== ancre) return;
      var a = bloc.getAttribute('data-ancre-lecture');
      var menu = bloc.querySelector('[data-reglage="hauteur"]');
      var defaut = modulo12(transpositionParDefaut(a));
      Array.prototype.forEach.call(menu.options, function (o, i) {
        o.textContent = 'do = ' + NOMS[i] + (i === defaut ? ' (proposée)' : '');
      });
      var note = modulo12(transpositionDe(a));
      menu.value = String(note);
      var k = octaveDe(a);
      bloc.querySelector('[data-octave="grave"]').disabled = k <= -OCTAVES_MAX;
      bloc.querySelector('[data-octave="aigu"]').disabled = k >= OCTAVES_MAX;
      bloc.querySelector('.etat-octave-gregorienne').textContent = MOTS_OCTAVE[String(k)] || '';
      bloc.querySelector('[data-reglage="vitesse"]').value = vitesse;
      bloc.querySelector('.resume-lecture').textContent =
        'do = ' + NOMS[note] + ', ' + (MOTS_OCTAVE[String(k)] || '') + ', vitesse ' + VITESSES[vitesse].nom.toLowerCase();
    });
  }

  // Page quittée ou cachée : silence
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && enCours) enCours.stop();
  });
  window.addEventListener('pagehide', function () { if (enCours) enCours.stop(); });

  return {
    brancher: brancher,
    notesDe: notesDe,
    lecteurDe: lecteurDe,
    // Lecture en cours sur la page, quelle que soit la prière
    stop: function () { if (enCours) enCours.stop(); },
    isPlaying: function () { return !!enCours; }
  };
})();
