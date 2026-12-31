/* =========================================================================
   lecteur-polyphonique.js — Lecture audio des partitions polyphoniques
   -------------------------------------------------------------------------
   Règles : .claude/rules/polyphonie.md. Indépendant du lecteur grégorien
   (js/chant-player.js), qu'il imite du point de vue du visiteur.

   Chargé après js/abcjs/abcjs-basic-min.js et avant js/polyphonie.js, sur
   les seules pages qui ont des partitions polyphoniques. Il ne dessine
   rien : js/polyphonie.js, après avoir dessiné une pièce avec abcjs
   (ABCJS.renderAbc), appelle LecteurPolyphonique.brancher(zone, partition,
   options), où partition est l'objet rendu par abcjs et options vaut
   { id, tempo, transposition, changerTransposition }.

   Notes : abcjs calcule, pour chaque instant où une note au moins commence
   ou finit (toutes voix confondues, reprises déroulées), un « événement » :
     - milliseconds : son instant, au tempo de la partition (ligne Q:) ;
     - elements : les éléments SVG des notes de cet instant, à surligner ;
     - midiPitches : les notes qui commencent alors (hauteur MIDI, durée en
       rondes, début en rondes), transposition comprise ;
     - line : la ligne de portées où il se trouve.
   (visualObj.setUpAudio() puis visualObj.setTiming() ; ni la banque de sons
   d'abcjs ni son code de chargement ne sont appelés.)

   Interface (un lecteur par pièce) :
     lecteur.play(depuis)         lit à partir de l'événement « depuis »
     lecteur.stop()               arrête tout et revient au début
     lecteur.isPlaying()          vrai pendant la lecture
     lecteur.setTransposition(n)  transposition en demi-tons (la pièce est
                                  redessinée par js/polyphonie.js)
     lecteur.getTransposition()   transposition en vigueur
     lecteur.setTempo(n)          tempo (unité de la ligne Q:), dès la note
                                  suivante, sans arrêter
     lecteur.getTempo()           tempo en vigueur
     lecteur.setOctave(n)         octaves ajoutées au son seul (la partition
                                  ne change pas), dès la note suivante,
                                  sans arrêter
     lecteur.getOctave()          octaves ajoutées
   et, pour toute la page, LecteurPolyphonique.stop(), .isPlaying() et
   .lecteurDe(zone). Une seule lecture à la fois sur la page ; une lecture
   grégorienne en cours est arrêtée (ChantPlayer.stop), et réciproquement
   la page arrête celle-ci quand le visiteur touche une autre partition.

   Dans la page : un toucher (ou un clic) sur une note lance la lecture à
   partir d'elle ; pendant la lecture, un toucher n'importe où sur une
   partition arrête tout (son coupé, surlignage effacé, retour au début) ;
   de même à la fin de la pièce. Les notes jouées sont en rouge ; la page
   défile quand leur ligne sort de l'écran, jusqu'à ce que le visiteur défile
   lui-même : un bouton « Revenir au passage joué » rétablit alors le suivi.
   Clavier : la zone se focalise,
   Entrée ou Espace lit depuis le début ou arrête.

   Son : synthèse par la Web Audio API (aucun fichier, aucune requête), le
   même timbre d'orgue doux que le lecteur grégorien ; une banque de sons
   pourra s'ajouter plus tard dans TIMBRES. Le contexte audio est créé ou
   repris au premier toucher, comme l'exigent les navigateurs des téléphones.
   ========================================================================= */

var LecteurPolyphonique = (function () {
  'use strict';

  /* ---------------------------------------------------------------------
     Réglages
     --------------------------------------------------------------------- */
  // Ordinateur : pointeur principal précis (souris, pavé tactile) ; ses enceintes
  // sont plus fortes que le haut-parleur d'un téléphone ou d'une tablette
  var ORDINATEUR = !!window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var VOLUME = ORDINATEUR ? 0.45 : 0.9;    // volume général, partagé entre les voix : au-dessous de 1, sans saturation
  var AVANCE = 0.25;            // notes préparées à l'avance (s)
  var PAS_BOUCLE = 60;          // intervalle de la boucle de préparation (ms)
  var DISTANCE_X = 30;          // distance horizontale maximale entre le doigt et la note (px)
  var DISTANCE_Y = 44;          // distance verticale maximale (paroles sous la portée) (px)
  var LIAISON = 0.04;           // silence entre deux notes répétées (s)
  /* Timbres : harmoniques (fondamentale, octave, quinte, double octave…).
     Un seul pour l'instant ; une banque de sons s'ajoutera ici. */
  var TIMBRES = {
    orgue: [0, 1, 0.42, 0.18, 0.1, 0.04]
  };

  var contexteAudio = null;
  var sortie = null;
  var ondes = {};               // nom du timbre → PeriodicWave
  var enCours = null;           // lecteur qui joue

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
      Object.keys(TIMBRES).forEach(function (nom) {
        var imag = new Float32Array(TIMBRES[nom]);
        ondes[nom] = contexteAudio.createPeriodicWave(new Float32Array(imag.length), imag);
      });
    }
    return contexteAudio;
  }

  function frequence(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }

  /* Une note : oscillateur et enveloppe ; « poids » partage le volume entre
     les voix qui sonnent ensemble */
  function jouerNote(midi, debut, duree, poids) {
    var osc = contexteAudio.createOscillator();
    var env = contexteAudio.createGain();
    osc.setPeriodicWave(ondes.orgue);
    osc.frequency.value = frequence(midi);
    var fin = debut + Math.max(0.06, duree - LIAISON);
    env.gain.setValueAtTime(0, debut);
    env.gain.linearRampToValueAtTime(poids, debut + 0.04);
    env.gain.setValueAtTime(poids, Math.max(debut + 0.04, fin - 0.05));
    env.gain.linearRampToValueAtTime(0, fin + 0.03);
    osc.connect(env);
    env.connect(sortie);
    osc.start(debut);
    osc.stop(fin + 0.05);
    return { osc: osc, env: env, debut: debut, fin: fin + 0.05 };
  }

  /* ---------------------------------------------------------------------
     Événements d'une partition dessinée par abcjs
     --------------------------------------------------------------------- */
  function evenementsDe(partition, transposition) {
    // Calcule les hauteurs (midiPitches). La transposition du dessin
    // (visualTranspose) ne s'applique pas à toutes les voix dans ces
    // hauteurs (essai du 22/12, abcjs 6.7.3) : on la donne ici aussi, et
    // toutes les voix montent ou descendent du même intervalle.
    partition.setUpAudio({ midiTranspose: transposition || 0 });
    var liste = partition.setTiming(0) || [];
    var evenements = [], fin = 0;
    liste.forEach(function (e) {
      if (e.type === 'end') { fin = e.milliseconds / 1000; return; }
      if (e.type !== 'event') return;
      var elements = [];
      (e.elements || []).forEach(function (groupe) {
        (groupe || []).forEach(function (el) { if (el) elements.push(el); });
      });
      evenements.push({
        temps: e.milliseconds / 1000,
        notes: (e.midiPitches || []).map(function (p) { return { hauteur: p.pitch, duree: p.duration, debut: p.start }; }),
        elements: elements,
        ligne: e.line
      });
    });
    // Secondes par ronde, au tempo de la partition : rapport entre l'écart de
    // deux événements (en secondes) et l'écart des débuts de leurs notes (en
    // rondes). Un écart, et non le seul début : avec une reprise, abcjs ne
    // compte pas les débuts depuis zéro (essai du 23/12, O clemens Maria :
    // première note à 40,5 rondes), et le rapport direct rendait chaque
    // note instantanée.
    var parRonde = 0, reference = null;
    evenements.some(function (e) {
      if (!e.notes.length) return false;
      if (!reference) { reference = { temps: e.temps, debut: e.notes[0].debut }; return false; }
      var ecart = e.notes[0].debut - reference.debut;
      if (ecart > 0 && e.temps > reference.temps) { parRonde = (e.temps - reference.temps) / ecart; return true; }
      return false;
    });
    if (!parRonde) parRonde = 2;         // pièce d'une seule note : une ronde = 2 s
    if (!fin && evenements.length) {
      var der = evenements[evenements.length - 1];
      fin = der.temps + Math.max.apply(null, der.notes.map(function (n) { return n.duree * parRonde; }).concat([0]));
    }
    return { evenements: evenements, parRonde: parRonde, fin: fin };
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
        bouton.className = 'bouton bouton-suivi-polyphonique';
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

  /* Notes qui sonnent ensemble, au plus : celles qui commencent et celles
     qui durent encore (le volume se partage entre elles, sans saturer) */
  function voixEnsemble(evenements, parRonde) {
    var tenues = [], plus = 1;
    evenements.forEach(function (e) {
      tenues = tenues.filter(function (fin) { return fin > e.temps + 0.01; });
      e.notes.forEach(function (n) { tenues.push(e.temps + n.duree * parRonde); });
      plus = Math.max(plus, tenues.length);
    });
    return plus;
  }

  /* ---------------------------------------------------------------------
     Lecteur d'une pièce
     --------------------------------------------------------------------- */
  function Lecteur(zone, options) {
    this.zone = zone;
    this.options = options;
    this.evenements = [];
    this.parRonde = 2;
    this.fin = 0;
    this.tempoPartition = options.tempo || 0;   // valeur de la ligne Q:
    this.tempo = this.tempoPartition;
    this.octave = 0;          // octaves ajoutées au son (partition inchangée)
    this.identifiant = 0;     // change à chaque lecture et à chaque arrêt
    this.lecture = false;
    this.index = 0;           // prochain événement à préparer
    this.prochain = 0;        // instant où il commence (horloge audio)
    this.sons = [];
    this.minuteries = [];
    this.boucle = 0;
    this.surlignes = [];
    this.ligne = null;
    this.repere = [];         // dernières notes surlignées (bouton du suivi)
    this.voix = 1;            // voix qui sonnent ensemble, au plus
  }

  Lecteur.prototype.charger = function (partition) {
    if (this.lecture) this.stop();
    var d = evenementsDe(partition, this.getTransposition());
    this.evenements = d.evenements;
    this.parRonde = d.parRonde;
    this.fin = d.fin;
    this.voix = voixEnsemble(d.evenements, d.parRonde);
  };

  /* Facteur des durées : tempo de la partition / tempo choisi */
  Lecteur.prototype.facteur = function () {
    return this.tempo > 0 && this.tempoPartition > 0 ? this.tempoPartition / this.tempo : 1;
  };

  Lecteur.prototype.isPlaying = function () { return this.lecture; };
  Lecteur.prototype.getTransposition = function () { return this.options.transposition || 0; };
  Lecteur.prototype.setTransposition = function (demiTons) {
    var t = Math.round(Number(demiTons) || 0);
    if (this.lecture) this.stop();
    this.options.transposition = t;
    if (this.options.changerTransposition) this.options.changerTransposition(t);
  };
  Lecteur.prototype.getTempo = function () { return this.tempo; };
  Lecteur.prototype.setTempo = function (n) {
    n = Number(n);
    if (n > 0) this.tempo = n;
  };

  /* Octave : le son seul monte ou descend ; les notes déjà préparées, mais
     pas encore commencées, sont réaccordées */
  Lecteur.prototype.getOctave = function () { return this.octave; };
  Lecteur.prototype.setOctave = function (n) {
    this.octave = Math.round(Number(n) || 0);
    if (!contexteAudio) return;
    var maintenant = contexteAudio.currentTime, octave = this.octave;
    this.sons.forEach(function (s) {
      if (s.debut <= maintenant + 0.005) return;
      // Fréquence fixe, sans automatisation : la nouvelle valeur vaut aussitôt
      s.osc.frequency.value = frequence(s.hauteur + 12 * octave);
    });
  };

  Lecteur.prototype.play = function (depuis) {
    if (enCours) enCours.stop();
    if (window.ChantPlayer && ChantPlayer.isPlaying()) ChantPlayer.stop();
    if (this.lecture) this.stop();
    if (!this.evenements.length || !preparerAudio()) return;
    depuis = Math.max(0, Math.min(depuis || 0, this.evenements.length - 1));
    this.identifiant++;
    this.lecture = true;
    enCours = this;
    suivi.retablir();
    this.index = depuis;
    this.zone.classList.add('en-lecture');
    // Son suspendu jusqu'au premier toucher : repris ici (pendant le
    // toucher), le temps ne compte qu'une fois reparti
    var lecteur = this, identifiant = this.identifiant;
    var demarrer = function () {
      if (identifiant !== lecteur.identifiant) return;
      lecteur.prochain = contexteAudio.currentTime + 0.06;
      lecteur.preparer(identifiant);
    };
    if (contexteAudio.state !== 'running' && contexteAudio.resume) contexteAudio.resume().then(demarrer, demarrer);
    else demarrer();
  };

  /* Boucle : prépare les événements des AVANCE secondes à venir, programme
     leur surlignage, puis se relance ; l'identifiant de lecture l'arrête
     dès que stop() l'a changé */
  Lecteur.prototype.preparer = function (identifiant) {
    if (identifiant !== this.identifiant) return;
    if (!document.body.contains(this.zone) || !this.zone.getClientRects().length) { this.stop(); return; }
    var lecteur = this;
    var maintenant = contexteAudio.currentTime;
    var poids = 1 / Math.max(1, this.voix);
    while (this.index < this.evenements.length && this.prochain < maintenant + AVANCE) {
      var e = this.evenements[this.index];
      var f = this.facteur();
      var debut = this.prochain;
      e.notes.forEach(function (n) {
        var son = jouerNote(n.hauteur + 12 * lecteur.octave, debut, n.duree * lecteur.parRonde * f, poids);
        son.hauteur = n.hauteur;   // sans l'octave ajoutée (setOctave)
        lecteur.sons.push(son);
      });
      this.programmer(identifiant, debut, (function (ev) { return function () { lecteur.surligner(ev); }; })(e));
      var suivant = this.index + 1 < this.evenements.length ? this.evenements[this.index + 1].temps : this.fin;
      this.prochain += Math.max(0, suivant - e.temps) * f;
      this.index++;
    }
    this.sons = this.sons.filter(function (s) { return s.fin > maintenant; });
    if (this.index >= this.evenements.length) {
      // Fin de la pièce : dernière note finie, retour au début
      this.programmer(identifiant, this.prochain, function () { lecteur.stop(); });
      return;
    }
    this.boucle = setTimeout(function () { lecteur.preparer(identifiant); }, PAS_BOUCLE);
  };

  /* Action à l'instant « quand » de l'horloge audio */
  Lecteur.prototype.programmer = function (identifiant, quand, action) {
    var lecteur = this;
    var delai = Math.max(0, (quand - contexteAudio.currentTime) * 1000);
    this.minuteries.push(setTimeout(function () {
      if (identifiant === lecteur.identifiant) action();
    }, delai));
  };

  /* Arrêt : minuteries annulées, sons éteints en 30 ms (sans claquement),
     surlignage effacé, retour au début */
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
    this.zone.classList.remove('en-lecture');
    this.surligner(null);
    suivi.retablir();
  };

  /* Notes de l'instant en rouge ; la page défile si leur ligne sort de
     l'écran */
  Lecteur.prototype.surligner = function (evenement) {
    this.surlignes.forEach(function (el) { el.classList.remove('note-jouee'); });
    this.surlignes = [];
    if (!evenement) { this.ligne = null; this.repere = []; return; }
    // Un silence n'efface pas le rouge de la note précédente qui dure encore
    this.surlignes = evenement.elements.filter(function (el) { return document.body.contains(el); });
    this.surlignes.forEach(function (el) { el.classList.add('note-jouee'); });
    if (!this.surlignes.length) return;
    this.repere = this.surlignes;
    if (evenement.ligne === this.ligne) return;
    this.ligne = evenement.ligne;
    var r = rectangle(this.surlignes);
    if (r && suivi.actif() && suivi.horsEcran(r)) suivi.centrer(r);
  };

  /* Notes jouées remises au milieu de l'écran */
  Lecteur.prototype.recentrer = function () {
    var r = rectangle(this.repere);
    if (r) suivi.centrer(r);
  };

  /* Rectangle qui contient des éléments (coordonnées de l'écran) */
  function rectangle(elements) {
    var r = null;
    elements.forEach(function (el) {
      var b = el.getBoundingClientRect();
      if (!b.width && !b.height) return;
      if (!r) r = { left: b.left, right: b.right, top: b.top, bottom: b.bottom };
      else {
        r.left = Math.min(r.left, b.left); r.right = Math.max(r.right, b.right);
        r.top = Math.min(r.top, b.top); r.bottom = Math.max(r.bottom, b.bottom);
      }
    });
    return r;
  }

  /* ---------------------------------------------------------------------
     Branchement d'une zone dessinée par js/polyphonie.js
     --------------------------------------------------------------------- */
  function brancher(zone, partition, options) {
    if (!zone.lecteurPolyphonique) {
      zone.lecteurPolyphonique = new Lecteur(zone, options || {});
      zone.classList.add('a-lecteur-polyphonique');
      zone.setAttribute('tabindex', '0');
      zone.setAttribute('aria-label', 'Partition. Entrée : écouter depuis le début ou arrêter.');
      zone.addEventListener('click', clic);
      zone.addEventListener('keydown', clavier);
    } else if (options) {
      zone.lecteurPolyphonique.options = options;
    }
    zone.lecteurPolyphonique.charger(partition);
    return zone.lecteurPolyphonique;
  }

  function lecteurDe(zone) { return zone && zone.lecteurPolyphonique || null; }

  /* Un seul écouteur par zone : pendant une lecture (de cette pièce ou
     d'une autre), tout toucher arrête ; sinon, l'événement le plus proche
     du point touché lance la lecture */
  function clic(e) {
    var zone = e.currentTarget;
    var lecteur = lecteurDe(zone);
    if (!lecteur) return;
    if (enCours) { enCours.stop(); return; }
    if (window.ChantPlayer && ChantPlayer.isPlaying()) { ChantPlayer.stop(); return; }
    var sel = window.getSelection && window.getSelection();
    if (sel && !sel.isCollapsed && zone.contains(sel.anchorNode)) return;
    var i = evenementProche(lecteur, e.clientX, e.clientY);
    if (i >= 0) lecteur.play(i);
  }

  /* Événement le plus proche du doigt : écart horizontal au centre de ses
     notes, écart vertical à leur rectangle (toutes voix de l'instant), dans
     les limites DISTANCE_X et DISTANCE_Y ; à reprise déroulée, la première
     occurrence l'emporte */
  function evenementProche(lecteur, x, y) {
    var meilleur = -1, ecart = Infinity, vus = [];
    lecteur.evenements.forEach(function (ev, i) {
      if (!ev.elements.length || vus.indexOf(ev.elements[0]) !== -1) return;
      vus.push(ev.elements[0]);
      var r = rectangle(ev.elements);
      if (!r) return;
      var dx = Math.abs(x - (r.left + r.right) / 2);
      var dy = y < r.top ? r.top - y : (y > r.bottom ? y - r.bottom : 0);
      if (dx > DISTANCE_X || dy > DISTANCE_Y) return;
      var d = dx + dy / 2;
      if (d < ecart) { ecart = d; meilleur = i; }
    });
    return meilleur;
  }

  function clavier(e) {
    if (e.key !== 'Enter' && e.key !== ' ' && e.key !== 'Spacebar') return;
    if (e.target !== e.currentTarget) return;
    e.preventDefault();
    if (enCours) { enCours.stop(); return; }
    var lecteur = lecteurDe(e.currentTarget);
    if (lecteur) lecteur.play(0);
  }

  // Page quittée ou cachée : silence
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && enCours) enCours.stop();
  });
  window.addEventListener('pagehide', function () { if (enCours) enCours.stop(); });

  return {
    brancher: brancher,
    lecteurDe: lecteurDe,
    stop: function () { if (enCours) enCours.stop(); },
    isPlaying: function () { return !!enCours; }
  };
})();
