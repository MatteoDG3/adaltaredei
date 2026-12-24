/* =========================================================================
   polyphonie.js — Partitions polyphoniques, dessinées par abcjs
   -------------------------------------------------------------------------
   Règles : .claude/rules/polyphonie.md. Contrôles :
   outils/verifier-polyphonie.js. Indépendant des partitions grégoriennes
   (js/gregorien.js, exsurge), qu'il ne touche pas.

   Chargé seulement sur une page qui a des partitions polyphoniques, à la
   fin de <body>, après le script de la page, dans cet ordre :
     js/abcjs/abcjs-basic-min.js   la bibliothèque (ABC → SVG) : variable ABCJS
     js/polyphonie/<section>.js    les données : variable POLYPHONIE_<SECTION>
     js/lecteur-polyphonique.js    la lecture audio : LecteurPolyphonique
     js/polyphonie.js              ce fichier
   et css/polyphonie.css dans <head>, après la feuille de la page.

   Une pièce est écrite en ABC (champ abc) ; la page marque sa place par un
   élément <div data-polyphonie="<id de la pièce>"></div>. Ce fichier y
   met, dans l'ordre :
     - le mode d'emploi de la lecture ;
     - le choix de la voix : « Voir tout » puis le nom de chaque voix (champ
       name="…" de sa ligne V:), « Soprano », « Alto », « Ténor », « Basse » ;
       une voix choisie : sa seule portée, sa seule partie à l'écoute ;
     - les réglages de lecture, repliés : transposition (demi-tons), octave
       (le son seul, la partition ne change pas), tempo (curseur, valeur de
       départ : ligne Q:) ;
     - la partition, dessinée à la largeur de la colonne, redessinée quand
       la largeur change.
   Voix, transposition, octave et tempo sont gardés pour chaque pièce sur
   l'appareil (localStorage, ad-altare-dei-polyphonie).

   Écriture ABC attendue (contrôlée) : en-tête X:, T:, C:, M:, L:, Q:,
   %%score s'il y a plusieurs voix, K: ; puis chaque voix en blocs ouverts
   par une ligne « V:<id> » (la première porte name="…"), ses notes et ses
   paroles (lignes w:). Le titre (T:) et le compositeur (C:) ne sont pas
   dessinés : la page les donne.

   Couleurs : abcjs dessine en currentColor ; css/polyphonie.css donne
   l'encre du thème, et le rouge aux notes jouées.
   ========================================================================= */

(function () {
  'use strict';

  /* Variables de données connues, une par section */
  var DONNEES = ['POLYPHONIE_CHANTS', 'POLYPHONIE_ESSAIS'];
  var CLE_MEMOIRE = 'ad-altare-dei-polyphonie';
  var DELAI_LARGEUR = 150;     // attente avant de redessiner quand la largeur change (ms)
  var TRANSPOSITION_MAX = 6;   // demi-tons, de part et d'autre du ton écrit
  var OCTAVES_MAX = 2;         // boutons d'octave : deux au plus de part et d'autre (comme le grégorien)
  var MOTS_OCTAVE = { '-2': 'deux octaves plus bas', '-1': 'une octave plus bas', '0': 'octave écrite', '1': 'une octave plus haut', '2': 'deux octaves plus haut' };
  /* Polices des textes de la partition : celle du site */
  var POLICES = {
    vocalfont: '"EB Garamond" 15',
    voicefont: '"EB Garamond" 13',
    partsfont: '"EB Garamond" 14',
    annotationfont: '"EB Garamond" 13',
    tempofont: '"EB Garamond" 13',
    wordsfont: '"EB Garamond" 15',
    gchordfont: '"EB Garamond" 13',
    measurefont: '"EB Garamond" italic 11'
  };
  var NOMS_UNITES = { '1/4': 'à la noire', '1/2': 'à la blanche', '1/8': 'à la croche', '3/8': 'à la noire pointée', '3/4': 'à la blanche pointée', '1/1': 'à la ronde' };

  var pieces = {};
  DONNEES.forEach(function (nom) {
    if (Array.isArray(window[nom])) window[nom].forEach(function (p) { pieces[p.id] = p; });
  });

  /* ---------------------------------------------------------------------
     Lecture de l'ABC
     --------------------------------------------------------------------- */
  /* Voix de la pièce, dans l'ordre : [{ id, nom }] */
  function voixDe(abc) {
    var voix = [], vues = {};
    abc.split('\n').forEach(function (l) {
      var m = l.match(/^V:\s*(\S+)(.*)$/);
      if (!m || vues[m[1]]) return;
      vues[m[1]] = true;
      var nom = m[2].match(/\bname="([^"]*)"/);
      voix.push({ id: m[1], nom: nom ? nom[1] : m[1] });
    });
    return voix;
  }

  /* Tempo de la ligne Q: (« Q:1/4=80 ») : { unite, valeur } */
  function tempoDe(abc) {
    var m = abc.match(/^Q:\s*(?:"[^"]*"\s*)?(\d+\/\d+)\s*=\s*(\d+)/m);
    return m ? { unite: m[1], valeur: Number(m[2]) } : { unite: '1/4', valeur: 0 };
  }

  /* Mesures par ligne, au plus : 2 sous 480 px, 3 sous 760 px, 4 au-delà,
     pour une mesure de 4 noires au plus ; une mesure plus longue (12/8 :
     6 noires) en compte d'autant moins, une au moins */
  function mesuresParLigne(largeur, abc) {
    var n = largeur < 480 ? 2 : (largeur < 760 ? 3 : 4);
    var m = abc.match(/^M:\s*(\d+)\/(\d+)/m);
    var noires = m ? 4 * Number(m[1]) / Number(m[2]) : 4;
    return noires > 4 ? Math.max(1, Math.floor(n * 4 / noires)) : n;
  }

  /* ---------------------------------------------------------------------
     Lignes de la partition : n mesures par ligne
     ---------------------------------------------------------------------
     Le découpage automatique d'abcjs (option wrap) coupe mal quand il y a
     des paroles (une mesure seule, puis trois). Les lignes sont donc faites
     ici : chaque ligne de notes de l'ABC est une unité (une mesure, ou
     plusieurs si la pièce est écrite ainsi) ; on réunit les unités qui se
     suivent jusqu'à n mesures et autant de notes et de silences que la
     largeur en tient, notes avec notes et couplet avec couplet ; les
     coupures sont les mêmes pour toutes les voix ;
     abcjs dessine ensuite chaque ligne obtenue sur toute la largeur. Un
     couplet absent d'une unité, ou trop court, est complété par des « * »
     (note sans syllabe), pour que les syllabes suivantes restent sous leurs
     notes. */

  /* Signes d'une ligne de musique comptés par abcjs : « syllabes », les
     notes qui portent une syllabe (silences et petites notes exceptés) ;
     « signes », les notes et les silences, qui prennent chacun leur place
     sur la portée */
  function compterNotes(musique, entete) {
    var c = { syllabes: 0, signes: 0 };
    try {
      var t = ABCJS.parseOnly(entete + '\n' + musique)[0];
      t.lines.forEach(function (l) {
        (l.staff || []).forEach(function (st) {
          st.voices.forEach(function (v) {
            v.forEach(function (e) {
              if (e.el_type !== 'note') return;
              c.signes++;
              if (!e.rest) c.syllabes++;
            });
          });
        });
      });
    } catch (e) { /* ligne illisible : comptée vide */ }
    return c;
  }

  /* Syllabes d'une ligne w: (« ê- tes », « t'é-pou-vante », « _ », « * ») */
  function nombreSyllabes(paroles) {
    return paroles.replace(/\\-/g, 'x').split(/\s+/).filter(Boolean).reduce(function (n, mot) {
      return n + Math.max(1, mot.split('-').filter(Boolean).length);
    }, 0);
  }

  /* Mesures d'une ligne de musique : barres, sauf celle qui l'ouvre */
  function nombreMesures(musique) {
    var m = musique.replace(/"[^"]*"|![^!]*!/g, '').trim().replace(/^(\|:|::|\|\||\[\||\|)/, '');
    return Math.max(1, (m.match(/:\||\|\]|\|\||\|:|::|\|/g) || []).length);
  }

  /* Notes par ligne, au plus : environ 38 px par note ou silence et ses
     paroles, après la clé et l'armure (60 px) ; une mesure plus chargée
     reste seule */
  var PX_PAR_NOTE = 38;
  function notesParLigne(largeur) { return Math.max(4, Math.floor((largeur - 60) / PX_PAR_NOTE)); }

  /* Place des paroles d'une unité, comptée en notes : environ 7 px par
     lettre de son plus long couplet. Une note de récitation porte souvent
     plusieurs mots (« Quand~tu~te~cachais… », versets sur un ton) : sans
     ce compte, des mesures de peu de notes mais de long texte seraient
     réunies sur une ligne trop étroite pour leurs paroles. */
  var PX_PAR_LETTRE = 7;
  function placeDesParoles(paroles) {
    var lettres = Math.max.apply(null, paroles.map(function (w) {
      return w.replace(/\\-/g, '-').replace(/(^|\s)[_*](?=\s|$)/g, ' ').replace(/~/g, ' ').replace(/\s+/g, ' ').trim().length;
    }).concat(0));
    return Math.ceil(lettres * PX_PAR_LETTRE / PX_PAR_NOTE);
  }

  function regrouper(abc, n, maxNotes) {
    var lignes = abc.split('\n');
    var k = lignes.findIndex(function (l) { return /^K:/.test(l); });
    var entete = lignes.slice(0, k + 1);
    // En-tête pour compter les notes d'une ligne : mesure et unité de la pièce
    var enteteCompte = ['X:1'].concat(entete.filter(function (l) { return /^[ML]:/.test(l); }), ['K:C']).join('\n');

    // 1. Voix et unités : chaque ligne de notes, avec ses lignes w: et les
    //    commentaires qui la précèdent
    var voix = [], courante = null, avant = [];
    lignes.slice(k + 1).forEach(function (l) {
      if (/^V:/.test(l)) { courante = { ligne: l, unites: [] }; voix.push(courante); avant = []; return; }
      if (/^w:/.test(l)) {
        var u = courante && courante.unites[courante.unites.length - 1];
        if (u) u.paroles.push(l.replace(/^w:\s*/, ''));
        return;
      }
      if (/^%/.test(l) || !l.trim()) { avant.push(l); return; }
      if (!courante) { courante = { ligne: null, unites: [] }; voix.push(courante); }
      var c = compterNotes(l, enteteCompte);
      courante.unites.push({ musique: l, avant: avant, paroles: [], mesures: nombreMesures(l), syllabes: c.syllabes, signes: c.signes });
      avant = [];
    });

    // 2. Coupures, communes à toutes les voix (sans quoi les portées d'une
    //    ligne ne porteraient pas les mêmes mesures) : pour chaque unité, la
    //    voix la plus chargée décide ; après une double barre (fin du refrain
    //    ou des couplets), la partie suivante commence une nouvelle ligne
    var total = Math.max.apply(null, voix.map(function (v) { return v.unites.length; }).concat(0));
    var debuts = [], mesures = 0, signes = 0, finPartie = false;
    for (var i = 0; i < total; i++) {
      var m = 0, sg = 0, doubleBarre = false;
      voix.forEach(function (v) {
        var u = v.unites[i];
        if (u) {
          m = Math.max(m, u.mesures); sg = Math.max(sg, u.signes, placeDesParoles(u.paroles));
          if (/(\|\||\|\])\s*$/.test(u.musique)) doubleBarre = true;
        }
      });
      if (i === 0 || finPartie || mesures + m > n || signes + sg > maxNotes) { debuts.push(i); mesures = 0; signes = 0; }
      mesures += m; signes += sg;
      finPartie = doubleBarre;
    }

    // 3. Écriture : notes réunies avec notes, couplet avec couplet ; un
    //    couplet absent d'une unité, ou trop court, est complété par des « * »
    var sortie = entete.slice();
    voix.forEach(function (v) {
      if (v.ligne) sortie.push(v.ligne);
      debuts.forEach(function (d, j) {
        var groupe = v.unites.slice(d, j + 1 < debuts.length ? debuts[j + 1] : v.unites.length);
        if (!groupe.length) return;
        groupe.forEach(function (u) { sortie.push.apply(sortie, u.avant); });
        sortie.push(groupe.map(function (u) { return u.musique; }).join(' '));
        var couplets = Math.max.apply(null, groupe.map(function (u) { return u.paroles.length; }));
        for (var c = 0; c < couplets; c++) {
          sortie.push('w: ' + groupe.map(function (u) {
            var w = u.paroles[c] || '';
            var manque = u.syllabes - nombreSyllabes(w);
            return (w + (manque > 0 ? new Array(manque + 1).join(' *') : '')).trim();
          }).join(' '));
        }
      });
    });
    return sortie.join('\n');
  }

  /* Sous 480 px, le nom de chaque voix devant la portée se réduit à son
     initiale (« S. » pour « Soprano ») : la place rendue va aux notes ; les
     boutons des voix gardent le nom entier. Un nom en chiffres romains
     (« I », « II », « III », « IV ») reste entier : réduit, il se lirait
     « I. » pour toutes les voix (essai du 23/12) */
  function nomsCourts(abc, largeur) {
    if (largeur >= 480) return abc;
    return abc.replace(/^(V:.*\bname=")([^"]*)"/gm, function (tout, debut, nom) {
      if (/^[IVX]+$/.test(nom)) return tout;
      return debut + nom.charAt(0) + '."';
    });
  }

  /* ABC à dessiner : sans titre ni compositeur ; avec une seule voix si
     « voix » est donné (son en-tête, ses blocs, sans %%score). Le tempo de
     la ligne Q: règle la lecture sans être dessiné (%%printtempo false, placé
     avant Q:) : l'édition ne l'imprime pas, la page a son propre réglage. */
  function abcAffiche(abc, voix) {
    var garder = true, corps = false;
    return abc.replace(/^X:.*$/m, '$&\n%%printtempo false').split('\n').filter(function (l) {
      if (/^[TC]:/.test(l)) return false;
      if (!voix) return true;
      if (/^%%(score|staves)\b/.test(l)) return false;
      var m = l.match(/^V:\s*(\S+)/);
      if (m) { corps = true; garder = m[1] === voix; return garder; }
      return !corps || garder;
    }).join('\n');
  }

  /* ---------------------------------------------------------------------
     Mémoire : voix, transposition, octave, tempo de chaque pièce
     --------------------------------------------------------------------- */
  function lireMemoire() {
    try { return JSON.parse(localStorage.getItem(CLE_MEMOIRE)) || {}; } catch (e) { return {}; }
  }
  function etatDe(id) {
    var e = lireMemoire()[id] || {};
    return {
      voix: e.voix || '',
      transposition: typeof e.transposition === 'number' ? e.transposition : 0,
      octave: MOTS_OCTAVE[String(e.octave)] ? e.octave : 0,
      tempo: e.tempo || 0
    };
  }
  /* tempoPartition : valeur de la ligne Q:, qui n'est pas gardée */
  function garderEtat(id, etat, tempoPartition) {
    var m = lireMemoire();
    var t = {};
    if (etat.voix) t.voix = etat.voix;
    if (etat.transposition) t.transposition = etat.transposition;
    if (etat.octave) t.octave = etat.octave;
    if (etat.tempo && etat.tempo !== tempoPartition) t.tempo = etat.tempo;
    if (Object.keys(t).length) m[id] = t; else delete m[id];
    try { localStorage.setItem(CLE_MEMOIRE, JSON.stringify(m)); } catch (e) { /* stockage refusé */ }
  }

  /* ---------------------------------------------------------------------
     Construction d'une pièce
     --------------------------------------------------------------------- */
  var compteur = 0;

  function element(balise, classe, texte) {
    var el = document.createElement(balise);
    if (classe) el.className = classe;
    if (texte) el.textContent = texte;
    return el;
  }

  function libelleTransposition(t) {
    if (!t) return 'ton écrit';
    var n = Math.abs(t);
    return n + ' demi-ton' + (n > 1 ? 's' : '') + (t > 0 ? ' plus haut' : ' plus bas');
  }

  function construire(hote) {
    var piece = pieces[hote.getAttribute('data-polyphonie')];
    hote.polyphonieConstruite = true;
    hote.classList.add('piece-polyphonique');
    if (!piece || !window.ABCJS || !window.LecteurPolyphonique) {
      hote.appendChild(element('p', 'echec-polyphonique', 'La partition n’a pas pu être affichée.'));
      return;
    }
    var n = ++compteur;
    var voix = voixDe(piece.abc);
    var tempo = tempoDe(piece.abc);
    var etat = etatDe(piece.id);
    if (etat.voix && !voix.some(function (v) { return v.id === etat.voix; })) etat.voix = '';
    if (!etat.tempo) etat.tempo = tempo.valeur;

    var bloc = element('div', 'lecture-polyphonique');
    bloc.appendChild(element('p', 'avis-lecture-polyphonique',
      'Pour écouter la partition, touchez une note ou cliquez dessus : la lecture part de cette note et va jusqu’à la fin. Un second toucher l’arrête.'));

    // Choix de la voix (s'il y en a plusieurs)
    var boutonsVoix = [];
    if (voix.length > 1) {
      var choix = element('div', 'choix-voix');
      choix.setAttribute('role', 'group');
      choix.setAttribute('aria-label', 'Voix affichée et jouée');
      [{ id: '', nom: 'Voir tout' }].concat(voix).forEach(function (v) {
        var b = element('button', 'bouton bouton-voix', v.nom);
        b.type = 'button';
        b.setAttribute('data-voix', v.id);
        b.addEventListener('click', function () {
          if (etat.voix === v.id) return;
          etat.voix = v.id;
          garderEtat(piece.id, etat, tempo.valeur);
          actualiser();
          dessiner(true);
        });
        boutonsVoix.push(b);
        choix.appendChild(b);
      });
      bloc.appendChild(choix);
    }

    // Réglages de lecture, repliés : un résumé d'une ligne, « Ouvrir »
    var bouton = element('button', 'bouton-reglages-polyphoniques');
    bouton.type = 'button';
    bouton.setAttribute('aria-expanded', 'false');
    bouton.setAttribute('aria-controls', 'reglages-polyphoniques-' + n);
    bouton.innerHTML = '<span class="intitule-reglages-polyphoniques">Réglages de lecture</span><span class="resume-reglages-polyphoniques"></span>';
    var panneau = element('div', 'reglages-polyphoniques');
    panneau.id = 'reglages-polyphoniques-' + n;
    panneau.hidden = true;
    bouton.addEventListener('click', function () {
      var ouvert = bouton.getAttribute('aria-expanded') !== 'true';
      bouton.setAttribute('aria-expanded', String(ouvert));
      panneau.hidden = !ouvert;
    });

    // Transposition : menu en demi-tons
    var menu = element('select');
    menu.id = 'transposition-polyphonique-' + n;
    for (var t = TRANSPOSITION_MAX; t >= -TRANSPOSITION_MAX; t--) {
      var o = element('option', '', libelleTransposition(t));
      o.value = String(t);
      menu.appendChild(o);
    }
    menu.addEventListener('change', function () {
      etat.transposition = Number(menu.value);
      garderEtat(piece.id, etat, tempo.valeur);
      if (lecteur) lecteur.setTransposition(etat.transposition);   // redessine
      actualiser();
    });

    // Octave : une octave plus grave ou plus aiguë, à l'écoute seulement ;
    // la lecture en cours continue
    var octave = element('span', 'boutons-octave-polyphonique');
    octave.setAttribute('role', 'group');
    octave.setAttribute('aria-label', 'Octave de lecture');
    var boutonsOctave = [[-1, 'Plus grave'], [1, 'Plus aiguë']].map(function (b) {
      var bo = element('button', 'bouton', b[1]);
      bo.type = 'button';
      bo.addEventListener('click', function () {
        if (Math.abs(etat.octave + b[0]) > OCTAVES_MAX) return;
        etat.octave += b[0];
        if (lecteur) lecteur.setOctave(etat.octave);
        garderEtat(piece.id, etat, tempo.valeur);
        actualiser();
      });
      octave.appendChild(bo);
      return bo;
    });
    var etatOctave = element('span', 'etat-octave-polyphonique');
    etatOctave.setAttribute('aria-live', 'polite');
    octave.appendChild(etatOctave);
    var ligneOctave = element('p', 'reglage-polyphonique');
    ligneOctave.appendChild(element('span', 'etiquette-polyphonique', 'Octave'));
    ligneOctave.appendChild(octave);

    // Tempo : curseur, de la moitié au double du tempo de la partition
    var curseur = element('input');
    curseur.type = 'range';
    curseur.id = 'tempo-polyphonique-' + n;
    curseur.min = String(Math.max(20, Math.round(tempo.valeur / 2)));
    curseur.max = String(Math.round(tempo.valeur * 2));
    curseur.step = '1';
    var valeurTempo = element('span', 'valeur-tempo-polyphonique');
    valeurTempo.setAttribute('aria-hidden', 'true');
    curseur.addEventListener('input', function () {
      etat.tempo = Number(curseur.value);
      if (lecteur) lecteur.setTempo(etat.tempo);
      garderEtat(piece.id, etat, tempo.valeur);
      actualiser();
    });
    var retourTempo = element('button', 'bouton', 'Tempo de la partition');
    retourTempo.type = 'button';
    retourTempo.addEventListener('click', function () {
      curseur.value = String(tempo.valeur);
      curseur.dispatchEvent(new Event('input'));
    });

    panneau.appendChild(ligneReglage('Transposition', menu));
    panneau.appendChild(ligneOctave);
    if (tempo.valeur) {
      var ligneTempo = ligneReglage('Tempo', curseur);
      ligneTempo.appendChild(valeurTempo);
      ligneTempo.appendChild(retourTempo);
      panneau.appendChild(ligneTempo);
    }
    bloc.appendChild(bouton);
    bloc.appendChild(panneau);

    var zone = element('div', 'partition-polyphonique');
    hote.appendChild(bloc);
    hote.appendChild(zone);

    function actualiser() {
      boutonsVoix.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-voix') === etat.voix)); });
      menu.value = String(etat.transposition);
      boutonsOctave[0].disabled = etat.octave <= -OCTAVES_MAX;
      boutonsOctave[1].disabled = etat.octave >= OCTAVES_MAX;
      etatOctave.textContent = MOTS_OCTAVE[String(etat.octave)];
      curseur.value = String(etat.tempo);
      var mots = etat.tempo + ' ' + (NOMS_UNITES[tempo.unite] || '');
      valeurTempo.textContent = mots;
      curseur.setAttribute('aria-valuetext', mots);
      var nomVoix = etat.voix ? voix.filter(function (v) { return v.id === etat.voix; })[0].nom : (voix.length > 1 ? 'toutes les voix' : '');
      bouton.querySelector('.resume-reglages-polyphoniques').textContent =
        [nomVoix, libelleTransposition(etat.transposition), etat.octave ? MOTS_OCTAVE[String(etat.octave)] : '', tempo.valeur ? mots : ''].filter(Boolean).join(', ');
    }

    // Dessin, à la largeur de la zone ; la lecture en cours s'arrête
    var lecteur = null, largeur = 0, attente = 0;
    function dessiner(force) {
      var w = Math.floor(zone.clientWidth);
      if (!w || (!force && Math.abs(w - largeur) < 8)) return;
      largeur = w;
      if (lecteur && lecteur.isPlaying()) lecteur.stop();
      var parLigne = mesuresParLigne(w, piece.abc);
      var rendu;
      try {
        rendu = ABCJS.renderAbc(zone, regrouper(nomsCourts(abcAffiche(piece.abc, etat.voix), w), parLigne, notesParLigne(w)), {
          responsive: 'resize',
          add_classes: true,
          selectTypes: false,   // pas de sélection d'abcjs (note touchée laissée en rouge)
          visualTranspose: etat.transposition,
          staffwidth: w - 10,
          paddingtop: 0, paddingbottom: 0, paddingleft: 0, paddingright: 0,
          foregroundColor: 'currentColor',
          format: POLICES
        });
      } catch (e) { rendu = null; }
      if (!rendu || !rendu[0]) {
        zone.textContent = '';
        zone.appendChild(element('p', 'echec-polyphonique', 'La partition n’a pas pu être affichée.'));
        return;
      }
      contenir(zone);
      lecteur = LecteurPolyphonique.brancher(zone, rendu[0], {
        id: piece.id,
        tempo: tempo.valeur,
        transposition: etat.transposition,
        changerTransposition: function () { dessiner(true); }
      });
      lecteur.setTempo(etat.tempo);
      lecteur.setOctave(etat.octave);
    }

    actualiser();
    if (window.ResizeObserver) {
      new ResizeObserver(function () {
        clearTimeout(attente);
        attente = setTimeout(function () { dessiner(false); }, largeur ? DELAI_LARGEUR : 0);
      }).observe(zone);
    } else {
      window.addEventListener('resize', function () { dessiner(false); });
    }
    dessiner(false);
  }

  /* Une ligne trop chargée pour la largeur déborde à droite du cadre
     qu'abcjs donne au dessin (viewBox) : on élargit le cadre jusqu'au bout
     du dessin, qui se réduit d'autant, au lieu d'être coupé */
  function contenir(zone) {
    var svg = zone.tagName === 'svg' ? zone : zone.querySelector('svg');
    if (!svg || !svg.viewBox || !svg.viewBox.baseVal || !svg.getBBox) return;
    var vb = svg.viewBox.baseVal, bb;
    try { bb = svg.getBBox(); } catch (e) { return; }
    var droite = Math.ceil(bb.x + bb.width + 2);
    if (vb.width && droite > vb.x + vb.width) {
      svg.setAttribute('viewBox', [vb.x, vb.y, droite - vb.x, vb.height].join(' '));
    }
  }

  /* Impression (js/imprimer.js) : dessine dans « racine », sans réglages ni
     lecture, toutes les voix au ton écrit ; un dessin par ligne de portées,
     pour que la page puisse se couper entre deux lignes */
  var REDUCTION = 1.4;
  function dessinerDans(racine) {
    Array.prototype.forEach.call(racine.querySelectorAll('[data-polyphonie]'), function (hote) {
      var piece = pieces[hote.getAttribute('data-polyphonie')];
      hote.polyphonieConstruite = true;
      hote.classList.add('piece-polyphonique');
      if (!piece || !window.ABCJS) return;
      var zone = element('div', 'partition-polyphonique');
      hote.appendChild(zone);
      /* Gravure plus fine qu'à l'écran : la partition est composée plus large
         que le papier, puis réduite. Elle suit la taille de texte choisie
         (16 px = 12 points, taille normale). */
      var corps = parseFloat(window.getComputedStyle(racine).fontSize) || 16;
      var w = Math.floor(zone.clientWidth * REDUCTION * 16 / corps);
      ABCJS.renderAbc(zone, regrouper(nomsCourts(abcAffiche(piece.abc, ''), w), mesuresParLigne(w, piece.abc), notesParLigne(w)), {
        oneSvgPerLine: true, add_classes: true, staffwidth: w - 10,
        paddingtop: 0, paddingbottom: 0, paddingleft: 0, paddingright: 0,
        foregroundColor: 'currentColor', format: POLICES
      });
      // abcjs fixe la hauteur du cadre avant la réduction : le bas serait coupé
      Array.prototype.forEach.call([zone].concat(Array.prototype.slice.call(zone.querySelectorAll('div'))), function (cadre) {
        cadre.style.height = cadre.style.overflow = cadre.style.paddingBottom = '';
      });
      Array.prototype.forEach.call(zone.querySelectorAll('svg'), contenir);
    });
  }
  window.Polyphonie = { dessinerDans: dessinerDans };

  function ligneReglage(texte, controle) {
    var p = element('p', 'reglage-polyphonique');
    var etiquette = element('label', 'etiquette-polyphonique', texte);
    etiquette.setAttribute('for', controle.id);
    p.appendChild(etiquette);
    p.appendChild(controle);
    return p;
  }

  /* Pièces de la page, et celles qu'elle ajoute en reconstruisant son
     contenu (autre chant, autre vue) */
  function parcourir() {
    Array.prototype.forEach.call(document.querySelectorAll('[data-polyphonie]'), function (hote) {
      if (!hote.polyphonieConstruite) construire(hote);
    });
  }
  parcourir();
  if (window.MutationObserver) {
    var prevu = false;
    new MutationObserver(function () {
      if (prevu) return;
      prevu = true;
      setTimeout(function () { prevu = false; parcourir(); }, 0);
    }).observe(document.body, { childList: true, subtree: true });
  }
})();
