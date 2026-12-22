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
     - les réglages de lecture, repliés : transposition (demi-tons), tempo
       (curseur, valeur de départ : ligne Q:) ;
     - la partition, dessinée à la largeur de la colonne, redessinée quand
       la largeur change.
   Voix, transposition et tempo sont gardés pour chaque pièce sur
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
     Mémoire : voix, transposition, tempo de chaque pièce
     --------------------------------------------------------------------- */
  function lireMemoire() {
    try { return JSON.parse(localStorage.getItem(CLE_MEMOIRE)) || {}; } catch (e) { return {}; }
  }
  function etatDe(id) {
    var e = lireMemoire()[id] || {};
    return { voix: e.voix || '', transposition: typeof e.transposition === 'number' ? e.transposition : 0, tempo: e.tempo || 0 };
  }
  /* tempoPartition : valeur de la ligne Q:, qui n'est pas gardée */
  function garderEtat(id, etat, tempoPartition) {
    var m = lireMemoire();
    var t = {};
    if (etat.voix) t.voix = etat.voix;
    if (etat.transposition) t.transposition = etat.transposition;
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
      curseur.value = String(etat.tempo);
      var mots = etat.tempo + ' ' + (NOMS_UNITES[tempo.unite] || '');
      valeurTempo.textContent = mots;
      curseur.setAttribute('aria-valuetext', mots);
      var nomVoix = etat.voix ? voix.filter(function (v) { return v.id === etat.voix; })[0].nom : (voix.length > 1 ? 'toutes les voix' : '');
      bouton.querySelector('.resume-reglages-polyphoniques').textContent =
        [nomVoix, libelleTransposition(etat.transposition), tempo.valeur ? mots : ''].filter(Boolean).join(', ');
    }

    // Dessin, à la largeur de la zone ; la lecture en cours s'arrête
    var lecteur = null, largeur = 0, attente = 0;
    function dessiner(force) {
      var w = Math.floor(zone.clientWidth);
      if (!w || (!force && Math.abs(w - largeur) < 8)) return;
      largeur = w;
      if (lecteur && lecteur.isPlaying()) lecteur.stop();
      var parLigne = w < 480 ? 2 : (w < 760 ? 3 : 4);
      var rendu;
      try {
        rendu = ABCJS.renderAbc(zone, abcAffiche(piece.abc, etat.voix), {
          responsive: 'resize',
          add_classes: true,
          visualTranspose: etat.transposition,
          staffwidth: w - 10,
          wrap: { minSpacing: 1.6, maxSpacing: 2.6, preferredMeasuresPerLine: parLigne },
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
      lecteur = LecteurPolyphonique.brancher(zone, rendu[0], {
        id: piece.id,
        tempo: tempo.valeur,
        transposition: etat.transposition,
        changerTransposition: function () { dessiner(true); }
      });
      lecteur.setTempo(etat.tempo);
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
