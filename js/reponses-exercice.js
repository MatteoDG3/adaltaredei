/* =========================================================================
   reponses-exercice.js — Mode « S'exercer » de reponses.html
   -------------------------------------------------------------------------
   Définit la variable globale ExerciceReponses. À charger après js/textes.js
   et avant js/reponses.js, qui calcule les réponses, choisit le mode et
   appelle ExerciceReponses.ouvrir().

   1. Calcul : unites() transforme les parties données par Reponses.lister()
      en « réponses à apprendre ». Il ne touche pas à la page et se lance
      aussi sous Node.js.
   2. Progression, gardée sur l'appareil (localStorage).
   3. Séries de questions.
   4. Affichage : choix d'une partie, question, fin de série.

   Aucun texte liturgique ici : les textes longs sont découpés d'après des
   nombres de mots. Règles : .claude/rules/reponses.md.
   ========================================================================= */

var ExerciceReponses = (function () {
  'use strict';

  /* =======================================================================
     1. Calcul des réponses à apprendre
     ======================================================================= */

  /* Textes longs (plus de quinze mots latins) : nombre de mots de chaque
     passage, en latin et en français. Les deux listes ont la même longueur,
     et chaque passage français traduit le passage latin de même rang. Si le
     Missel change et que le total ne correspond plus, le texte n'est plus
     découpé : il est appris en entier (voir decouper). */
  var PASSAGES = {
    'iudica-2': { la: [9, 8], fr: [10, 8] },
    'confiteor-servant': {
      la: [7, 6, 10, 7, 7, 6, 6, 10, 7],
      fr: [11, 7, 15, 11, 11, 9, 5, 13, 8]
    },
    'suscipiat': { la: [6, 6, 8], fr: [9, 10, 12] },
    'salve-regina': { la: [10, 6, 10, 11, 11, 8], fr: [14, 7, 12, 10, 12, 8] },
    /* Dernier passage plus long que les autres : la traduction n'y suit pas
       l'ordre du latin */
    'sancte-michael': { la: [7, 7, 5, 4, 17], fr: [7, 11, 8, 7, 25] }
  };

  /* Texte réduit à ses lettres, pour comparer deux phrases sans tenir compte
     des accents, de la ponctuation, des capitales ni des croix */
  function cle(texte) {
    return texte.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[æÆ]/g, 'ae').replace(/[œŒ]/g, 'oe')
      .toLowerCase().replace(/[^a-z]+/g, ' ').trim();
  }

  /* Découpe un texte d'après des nombres de mots ; un signe isolé (« : »)
     reste avec le mot qui le précède. Renvoie null si le total ne
     correspond pas. */
  function decouperTexte(texte, nombres) {
    var mots = [];
    texte.split(/\s+/).forEach(function (m) {
      if (/\p{L}/u.test(m) || !mots.length) mots.push(m);
      else mots[mots.length - 1] += ' ' + m;
    });
    var total = nombres.reduce(function (a, b) { return a + b; }, 0);
    if (total !== mots.length) return null;
    var debut = 0;
    return nombres.map(function (n) {
      debut += n;
      return mots.slice(debut - n, debut).join(' ');
    });
  }

  function decouper(echange) {
    var p = PASSAGES[echange.id];
    if (!p) return null;
    var la = decouperTexte(echange.reponse.la, p.la);
    var fr = decouperTexte(echange.reponse.fr, p.fr);
    if (!la || !fr || la.length !== fr.length) return null;
    return la.map(function (t, i) { return { la: t, fr: fr[i], signe: i === 0 ? echange.reponse.signe : undefined }; });
  }

  /* Ce qui appelle la réponse : la phrase du prêtre, sinon la dernière
     rubrique (« À la fin de l'épître : ») */
  function signal(e) {
    if (e.pretre) return cle(e.pretre.la);
    var rubriques = e.avant.concat(e.entre);
    return rubriques.length ? 'rubrique ' + cle(rubriques[rubriques.length - 1].fr) : '';
  }

  /* Réponses à apprendre, dans l'ordre de la messe. Les échanges où les
     mêmes mots du prêtre appellent la même réponse n'en font qu'une, avec
     tous ses moments. Un texte long n'en fait qu'une aussi, où qu'il se dise.
       ids        identifiants des échanges réunis
       passages   null, ou passages d'un texte long [{ la, fr, signe }]
       moments    [{ partie, echange, rappel }] ; rappel : échanges de la
                  même partie qu'il faut rappeler avant la question
     Exception : une partie où les mêmes mots du prêtre appellent des réponses
     différentes selon le moment (Kyrie). Ses échanges restent séparés, et
     chacun rappelle ce qui le précède. */
  function unites(parties) {
    var longs = {}, parCle = {}, liste = [];

    parties.forEach(function (p) {
      p.echanges.forEach(function (e) {
        var passages = decouper(e);
        if (passages) longs[cle(e.reponse.la)] = passages;
      });
    });

    parties.forEach(function (p) {
      var reponsesDe = {};
      var changeante = p.echanges.some(function (e) {
        var s = signal(e), r = cle(e.reponse.la);
        if (!s) return false;
        if (s in reponsesDe && reponsesDe[s] !== r) return true;
        reponsesDe[s] = r;
        return false;
      });
      p.echanges.forEach(function (e, i) {
        var s = signal(e), r = cle(e.reponse.la), c, rappel = [];
        if (longs[r]) c = 'texte|' + r;
        else if (changeante || !s) c = 'seul|' + e.id;
        else c = s + '|' + r;
        if (changeante) rappel = p.echanges.slice(0, i);
        else if (!s && i > 0) rappel = [p.echanges[i - 1]];
        if (!parCle[c]) {
          parCle[c] = { ids: [], passages: longs[r] || null, moments: [] };
          liste.push(parCle[c]);
        }
        parCle[c].ids.push(e.id);
        parCle[c].moments.push({ partie: p, echange: e, rappel: rappel });
      });
    });
    return liste;
  }


  /* =======================================================================
     2. Progression, gardée sur l'appareil
     -----------------------------------------------------------------------
     { version: 1,
       reponses: { '<id>': 'su' | 'a-revoir' },
       passages: { '<id>': { sur: 9, sus: [1, 2] } } }
     Un identifiant inconnu ou une valeur illisible est laissé de côté. Si le
     stockage est refusé, la progression vaut jusqu'à la fermeture de la page.
     ======================================================================= */
  var CLE_PROGRESSION = 'ad-altare-dei-reponses';
  var SU = 'su', A_REVOIR = 'a-revoir';

  var progression = vide();
  var stockage = true;      // false : le navigateur refuse de garder la progression

  function vide() { return { version: 1, reponses: {}, passages: {} }; }
  function objet(v) { return v && typeof v === 'object' && !Array.isArray(v) ? v : {}; }

  /* Relue avant chaque changement : un autre onglet a pu l'écrire */
  function lireProgression() {
    if (!stockage) return;
    var texte;
    try { texte = window.localStorage.getItem(CLE_PROGRESSION); }
    catch (err) { stockage = false; return; }
    progression = vide();
    try {
      var lu = objet(JSON.parse(texte || '{}'));
      progression.reponses = objet(lu.reponses);
      progression.passages = objet(lu.passages);
    } catch (err) { /* valeur illisible : on repart de rien */ }
  }

  function ecrireProgression() {
    try { window.localStorage.setItem(CLE_PROGRESSION, JSON.stringify(progression)); }
    catch (err) { stockage = false; }
  }

  function effacerProgression() {
    progression = vide();
    try { window.localStorage.removeItem(CLE_PROGRESSION); } catch (err) { stockage = false; }
  }

  /* Numéros (à partir de 1) des passages sus d'un texte long */
  function passagesSus(u) {
    var p = objet(progression.passages[u.ids[0]]);
    if (!u.passages || p.sur !== u.passages.length || !Array.isArray(p.sus)) return [];
    return u.passages.map(function (_, i) { return i + 1; })
      .filter(function (n) { return p.sus.indexOf(n) !== -1; });
  }
  function noterPassages(u, numeros) {
    progression.passages[u.ids[0]] = { sur: u.passages.length, sus: numeros };
  }

  /* État d'un ensemble d'échanges : 'su', 'a-revoir', 'commence' ou '' */
  function etat(ids) {
    var valeurs = ids.map(function (id) { return progression.reponses[id]; });
    if (valeurs.indexOf(A_REVOIR) !== -1) return A_REVOIR;
    if (valeurs.every(function (v) { return v === SU; })) return SU;
    return valeurs.indexOf(SU) !== -1 ? 'commence' : '';
  }

  /* « Su » ou « À revoir » pour une question { unite, passage } (passage : 0
     pour la réponse entière) */
  function noter(question, su) {
    var u = question.unite;
    lireProgression();
    if (question.passage) {
      noterPassages(u, passagesSus(u).filter(function (n) { return n !== question.passage; })
        .concat(su ? [question.passage] : []));
    } else if (u.passages && su) {
      noterPassages(u, u.passages.map(function (_, i) { return i + 1; }));
    }
    /* Un passage su ne fait pas encore savoir le texte entier */
    if (!question.passage || !su) {
      u.ids.forEach(function (id) { progression.reponses[id] = su ? SU : A_REVOIR; });
    }
    ecrireProgression();
  }


  /* =======================================================================
     3. Séries
     -----------------------------------------------------------------------
     Une partie se fait en une seule série ; toute la messe, par séries d'une
     douzaine de questions. Une réponse sue quitte la série ; une réponse à
     revoir y revient après trois autres questions, et passe en tête la fois
     suivante.
     ======================================================================= */
  var TAILLE_SERIE = 12;
  var ECART = 3;

  var toutes = [];          // toutes les réponses à apprendre
  var parties = [];
  var exercice = null;      // { partie (null : toute la messe), reserve, file }

  function dansPartie(u, partie) {
    return !partie || u.moments.some(function (m) { return m.partie === partie; });
  }

  /* Questions d'une réponse : elle seule, ou les passages qui ne sont pas
     encore sus, puis le texte entier */
  function questionsDe(u) {
    var questions = [];
    if (u.passages && etat(u.ids) !== SU) {
      var sus = passagesSus(u);
      u.passages.forEach(function (_, i) {
        if (sus.indexOf(i + 1) === -1) questions.push({ unite: u, passage: i + 1 });
      });
    }
    return questions.concat({ unite: u, passage: 0 });
  }

  /* reprendre : true pour redemander aussi les réponses déjà sues */
  function commencer(partie, reprendre) {
    var reserve = toutes.filter(function (u) {
      return dansPartie(u, partie) && (reprendre || etat(u.ids) !== SU);
    });
    if (!reprendre) {
      var aRevoir = reserve.filter(function (u) { return etat(u.ids) === A_REVOIR; });
      reserve = aRevoir.concat(reserve.filter(function (u) { return aRevoir.indexOf(u) === -1; }));
    }
    exercice = { partie: partie, reserve: reserve, file: [], tours: {} };
    serieSuivante();
  }

  function serieSuivante() {
    while (exercice.reserve.length && (exercice.partie || exercice.file.length < TAILLE_SERIE)) {
      exercice.file = exercice.file.concat(questionsDe(exercice.reserve.shift()));
    }
  }

  /* Remet dans la file, à la place donnée, une réponse à redemander. Le texte
     entier reste après tous ses passages. */
  function remettre(question) {
    var u = question.unite, file = exercice.file;
    var duTexte = question.passage ? [question] : questionsDe(u);
    var autres = file.filter(function (q) { return q.unite !== u || q.passage; });
    var avaitEntier = autres.length < file.length;
    autres.splice.apply(autres, [Math.min(ECART, autres.length), 0].concat(duTexte));
    if (avaitEntier) {
      var dernier = autres.map(function (q) { return q.unite; }).lastIndexOf(u);
      autres.splice(dernier + 1, 0, { unite: u, passage: 0 });
    }
    exercice.file = autres;
  }

  function repondre(su) {
    var question = exercice.file.shift();
    noter(question, su);
    if (su) return;
    /* La réponse reviendra à un autre de ses moments */
    var id = question.unite.ids[0];
    exercice.tours[id] = (exercice.tours[id] || 0) + 1;
    remettre(question);
  }

  /* Depuis un passage : demander tout de suite le texte entier. Depuis le
     texte entier : reprendre tous ses passages. */
  function changerDecoupage() {
    var question = exercice.file[0], u = question.unite;
    var suite = exercice.file.filter(function (q) { return q.unite !== u; });
    var questions = [{ unite: u, passage: 0 }];
    if (!question.passage) {
      questions = u.passages.map(function (_, i) { return { unite: u, passage: i + 1 }; }).concat(questions);
      lireProgression();
      noterPassages(u, []);
      ecrireProgression();
    }
    exercice.file = questions.concat(suite);
  }


  /* =======================================================================
     4. Affichage
     ======================================================================= */
  var NOMS_ETATS = { '': 'non commencée', commence: 'commencée', 'a-revoir': 'à revoir', su: 'sue' };

  var zone = null;          // <div id="exercice">

  function $(id) { return document.getElementById(id); }
  /* Écrit du HTML dans un élément, avec l'espace fine insécable (U+202F)
     devant ; : ! ? » et après « */
  function ecrire(element, html) {
    element.innerHTML = html.replace(/ ([;:!?»])/g, '\u202f$1').replace(/« /g, '«\u202f');
  }
  function rubriques(liste) { return liste.map(Textes.rendreRubrique).join(''); }
  function bouton(action, texte, classe) {
    return '<button type="button" class="' + (classe || 'bouton') + '" data-action="' + action + '">' + texte + '</button>';
  }
  function lien(partie) { return '#exercer-' + (partie ? partie.id.replace('reponses-', '') : 'messe'); }
  function idsDe(partie) {
    return partie.echanges.map(function (e) { return e.id; });
  }

  /* État d'une partie en mots ; un texte long dont un passage est su est
     commencé */
  function motEtat(liste) {
    var ids = liste.reduce(function (t, p) { return t.concat(idsDe(p)); }, []);
    var e = etat(ids);
    if (!e && toutes.some(function (u) {
      return passagesSus(u).length && u.ids.some(function (id) { return ids.indexOf(id) !== -1; });
    })) e = 'commence';
    return NOMS_ETATS[e];
  }

  /* Place le focus sur un bloc et amène à l'écran ce bloc et ce qui le suit
     jusqu'aux boutons, sans jamais faire sortir le début du bloc */
  function montrer(bloc) {
    var vue = bloc.closest('.vue');
    bloc.focus({ preventScroll: true });
    var marge = 16;
    var haut = (bloc.closest('.question') && bloc.tagName === 'H2' ? vue : bloc).getBoundingClientRect().top - marge;
    var actions = vue.querySelector('.actions') || bloc;
    var bas = actions.getBoundingClientRect().bottom + marge - window.innerHeight;
    if (haut < 0) window.scrollBy(0, haut);
    else if (bas > 0) window.scrollBy(0, Math.min(bas, haut));
  }

  /* ---------- Choix d'une partie ---------- */
  function ligneChoix(partie, nom, liste) {
    return '<li><a href="' + lien(partie) + '"><span>' + Textes.echapper(nom) +
      '</span><span class="etat-partie"><span class="visuellement-cache">, </span>' + motEtat(liste) + '</span></a></li>';
  }

  function afficherChoix() {
    exercice = null;
    lireProgression();
    var section = null;
    var h = '<h2 class="titre-vue" tabindex="-1">S’exercer</h2>' +
      '<p>Dites la réponse à voix haute, touchez « Voir la réponse », puis choisissez « Su » ou « À revoir ». ' +
      'Une réponse à revoir revient plus tôt que les autres.</p>' +
      '<p>La même réponse, après les mêmes mots du prêtre, n’est demandée qu’une fois : ' +
      'une fois sue, elle l’est dans toutes les parties. Les textes longs s’apprennent par passages, puis en entier.</p>' +
      '<ul class="liste-exercice">' + ligneChoix(null, 'Toute la messe', parties) + '</ul>';
    parties.forEach(function (p) {
      if (p.section !== section) {
        if (section !== null) h += '</ul>';
        section = p.section;
        h += '<h3 class="titre-groupe">' + Textes.echapper(section) + '</h3><ul class="liste-exercice">';
      }
      h += ligneChoix(p, p.fr, [p]);
    });
    h += '</ul><p class="note-commune">' + (stockage ? 'La progression est gardée sur cet appareil seulement.'
      : 'Ce navigateur ne permet pas de garder la progression : elle vaut jusqu’à la fermeture de la page.') + '</p>' +
      '<div id="effacement"></div>';
    ecrire(zone, h);
    proposerEffacement();
  }

  /* Effacement de la progression, confirmé sur place */
  function proposerEffacement() {
    var aEffacer = Object.keys(progression.reponses).length || Object.keys(progression.passages).length;
    $('effacement').innerHTML = aEffacer ? bouton('effacer', 'Effacer la progression') : '';
  }
  function demanderEffacement() {
    ecrire($('effacement'), '<p>Effacer toute la progression ? Toutes les parties redeviendront « non commencées ».</p>' +
      '<p class="actions">' + bouton('annuler-effacement', 'Annuler') + bouton('confirmer-effacement', 'Effacer') + '</p>');
    montrer(zone.querySelector('[data-action="annuler-effacement"]'));
  }

  /* ---------- Question ---------- */
  function momentDe(question) {
    var moments = question.unite.moments.filter(function (m) { return !exercice.partie || m.partie === exercice.partie; });
    return moments[(exercice.tours[question.unite.ids[0]] || 0) % moments.length];
  }

  /* Rubrique qui donne la réponse (« le servant répond Amen ») : montrée
     avec elle seulement */
  function devoile(rubrique, e) {
    return (rubrique.fr.match(/\*[^*]+\*/g) || []).some(function (m) { return cle(m) === cle(e.reponse.la); });
  }

  function rendreRappel(rappel) {
    if (!rappel.length) return '';
    return '<p class="qui-voix">Ce qui précède</p><p class="rappel" lang="la">' + rappel.map(function (e) {
      return (e.pretre ? '<span class="signe-versicule" aria-label="Verset">℣.</span>&nbsp;' + Textes.formaterTexte(e.pretre.la) + ' ' : '') +
        '<span class="signe-repons" aria-label="Répons">℟.</span>&nbsp;' + Textes.formaterTexte(e.reponse.la);
    }).join('<br>') + '</p>';
  }

  /* Autres moments de la même réponse, nommés par leur partie */
  function rendreAutresMoments(u, moment) {
    var noms = [];
    u.moments.forEach(function (m) {
      if (m.partie !== moment.partie && noms.indexOf(m.partie.fr) === -1) noms.push(m.partie.fr);
    });
    if (!noms.length) return '';
    return '<p class="note-commune">' + (u.passages ? 'Même texte : '
      : 'Même réponse, après les mêmes mots du prêtre : ') + Textes.echapper(noms.join(', ')) + '.</p>';
  }

  function afficherQuestion() {
    var question = exercice.file[0], u = question.unite, n = question.passage;
    var moment = momentDe(question), e = moment.echange;
    var reste = exercice.file.length;
    var qui = Reponses.NOMS_QUI[e.qui];
    var h = '<div class="tete-serie"><p>' + (exercice.partie ? 'Une partie' : 'Toute la messe') + ' · ' +
      (reste > 1 ? 'encore ' + reste + ' questions' : 'dernière question') + '</p>' +
      '<a href="#exercer">Changer de partie</a></div>' +
      '<div class="question"><h2 class="titre-partie-messe" tabindex="-1">' + Textes.echapper(moment.partie.fr) +
      '<span class="reference" lang="la">' + Textes.echapper(moment.partie.la) + '</span></h2>';

    if (u.passages) {
      h += '<p class="note-commune">' + (n ? 'Texte long, passage ' + n + ' sur ' + u.passages.length : 'Texte long, en entier') + '</p>';
    }
    if (n > 1) {
      /* La suite d'un texte est appelée par le passage qui la précède */
      h += '<div class="parole-servant">' + Textes.rendreTexte(u.passages[n - 2], qui) + '</div>';
    } else {
      h += rendreRappel(moment.rappel) +
        rubriques(e.avant.filter(function (r) { return !devoile(r, e); }));
      if (e.pretre) h += '<div class="parole-pretre">' + Textes.rendreTexte(e.pretre, 'Prêtre') + '</div>';
      h += rubriques(e.entre);
    }
    h += '<div id="reponse-cachee" tabindex="-1" role="group" aria-label="Réponse">' +
      '<div aria-live="polite"><div class="parole-servant"><p class="qui-voix">' + qui + '</p>' +
      '<p class="attente">' + (n > 1 ? 'La suite, à voix haute' : 'La réponse, à voix haute') + '</p></div></div></div>' +
      '<p class="actions">' + bouton('voir', 'Voir la réponse');
    if (u.passages) h += bouton('decoupage', n ? 'Passer au texte entier' : 'Reprendre par passages', 'bouton-discret');
    ecrire(zone, h + '</p></div>');
  }

  function voirReponse() {
    var question = exercice.file[0], u = question.unite, n = question.passage;
    var moment = momentDe(question), e = moment.echange;
    var h = '<div class="parole-servant">' +
      Textes.rendreTexte(n ? u.passages[n - 1] : e.reponse, Reponses.NOMS_QUI[e.qui]) + '</div>';
    if (!n && e.apres) h += '<div class="parole-pretre">' + Textes.rendreTexte(e.apres, 'Prêtre') + '</div>';
    if (!n) h += rubriques(e.avant.filter(function (r) { return devoile(r, e); })) + rendreAutresMoments(u, moment);
    var bloc = $('reponse-cachee');
    ecrire(bloc.firstElementChild, h);
    zone.querySelector('.actions').innerHTML = bouton('su', 'Su') + bouton('a-revoir', 'À revoir');
    montrer(bloc);
  }

  /* ---------- Fin d'une série ---------- */
  function afficherFin() {
    var partie = exercice.partie, h;
    if (exercice.reserve.length) {
      h = '<h2 class="titre-vue" tabindex="-1">Fin de la série</h2>' +
        '<p>Les réponses de cette série sont sues. Il en reste d’autres dans la messe.</p>' +
        '<p class="actions">' + bouton('serie-suivante', 'Série suivante');
    } else {
      h = '<h2 class="titre-vue" tabindex="-1">' + (partie ? Textes.echapper(partie.fr) : 'Toute la messe') + '</h2>' +
        '<p>Toutes les réponses de ' + (partie ? 'cette partie' : 'la messe') + ' sont sues.</p><p class="actions">';
      /* Partie suivante qui reste à apprendre, dans l'ordre de la messe */
      var suivante = partie && parties.slice(parties.indexOf(partie) + 1).filter(function (p) { return etat(idsDe(p)) !== SU; })[0];
      if (suivante) h += '<a class="bouton" href="' + lien(suivante) + '">Partie suivante : ' + Textes.echapper(suivante.fr) + '</a>';
      h += bouton('reprendre', 'Reprendre ces réponses');
    }
    ecrire(zone, h + '<a class="bouton" href="#exercer">Choisir une partie</a></p>');
  }

  function afficherSuite() {
    if (exercice.file.length) afficherQuestion(); else afficherFin();
    montrer(zone.querySelector('h2'));
  }

  /* ---------- Boutons ---------- */
  var ACTIONS = {
    'voir': voirReponse,
    'su': function () { repondre(true); afficherSuite(); },
    'a-revoir': function () { repondre(false); afficherSuite(); },
    'decoupage': function () { changerDecoupage(); afficherSuite(); },
    'serie-suivante': function () { serieSuivante(); afficherSuite(); },
    'reprendre': function () { commencer(exercice.partie, true); afficherSuite(); },
    'effacer': demanderEffacement,
    'annuler-effacement': function () { proposerEffacement(); montrer(zone.querySelector('[data-action="effacer"]')); },
    'confirmer-effacement': function () {
      effacerProgression();
      afficherChoix();
      $('effacement').innerHTML = '<p tabindex="-1">La progression est effacée.</p>';
      montrer($('effacement').firstElementChild);
    }
  };

  /* Appelée une fois par js/reponses.js */
  function installer(listeParties) {
    parties = listeParties;
    toutes = unites(parties);
    zone = $('exercice');
    zone.addEventListener('click', function (evt) {
      var b = evt.target.closest('[data-action]');
      if (b) ACTIONS[b.getAttribute('data-action')]();
    });
  }

  /* Ouvre l'écran d'une adresse : « exercer » (choix), « exercer-messe » ou
     « exercer-<partie> ». Une partie inconnue ramène au choix. */
  function ouvrir(ancre) {
    var nom = ancre.replace(/^exercer-?/, '');
    var partie = parties.filter(function (p) { return p.id === 'reponses-' + nom; })[0] || null;
    if (!partie && nom !== 'messe') { afficherChoix(); return; }
    lireProgression();
    commencer(partie, false);
    if (exercice.file.length) afficherQuestion(); else afficherFin();
  }

  /* Pour le mode « Dérouler la messe » (js/reponses-derouler.js) : une
     réponse manquée devient « à revoir », à tous ses moments, comme ici */
  function marquerARevoir(id) {
    var unite = toutes.filter(function (u) { return u.ids.indexOf(id) !== -1; })[0];
    if (unite) noter({ unite: unite, passage: 0 }, false);
  }
  function resteARevoir() {
    lireProgression();
    return toutes.some(function (u) { return etat(u.ids) === A_REVOIR; });
  }

  return {
    PASSAGES: PASSAGES,       // lu par outils/verifier-reponses.js
    unites: unites,
    installer: installer,
    ouvrir: ouvrir,
    marquerARevoir: marquerARevoir,
    resteARevoir: resteARevoir,
    /* Présentation partagée avec le mode « Dérouler la messe » */
    ecran: { ecrire: ecrire, bouton: bouton, montrer: montrer, rappel: rendreRappel },
    montrerTitre: function () { montrer(zone.querySelector('h2')); }
  };
})();
