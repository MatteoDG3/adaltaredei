/* =========================================================================
   reponses-derouler.js — Mode « Dérouler la messe » de reponses.html
   -------------------------------------------------------------------------
   Définit la variable globale DeroulerReponses. À charger après js/textes.js
   et js/reponses-exercice.js, et avant js/reponses.js, qui calcule les
   réponses, choisit le mode et appelle DeroulerReponses.ouvrir().

   1. Calcul : composer() ne garde, des parties données par Reponses.lister(),
      que les réponses de la messe choisie. Il ne touche pas à la page et se
      lance aussi sous Node.js.
   2. Messe en cours, gardée sur l'appareil (localStorage).
   3. Affichage : choix de la messe, réponse, fin de la messe.

   Aucun texte liturgique ici : les réponses et les parties sont désignées par
   leur identifiant. Règles : .claude/rules/reponses.md.
   ========================================================================= */

var DeroulerReponses = (function () {
  'use strict';

  /* =======================================================================
     1. Réponses de la messe choisie
     ======================================================================= */

  /* Ce qui change d'une messe à l'autre, d'après les rubriques de l'Ordinaire
     (js/donnees-missel/ordinaire.js) :
       renvoi   la seule réponse au renvoi qui se dit à cette messe
       sans     parties omises
     Quand une procession ou l'absoute suit la messe, le dernier évangile et
     les prières léonines sont omis. */
  var MESSES = [
    { code: 'courante', nom: 'Messe courante', detail: 'hors des cas qui suivent',
      renvoi: 'deo-gratias-renvoi', sans: [] },
    { code: 'passion', nom: 'Messe du temps, du dimanche de la Passion au Jeudi saint', detail: 'sans le psaume 42',
      renvoi: 'deo-gratias-renvoi', sans: ['reponses-iudica-me'] },
    { code: 'octave-paques', nom: 'Messe de l’octave de Pâques', detail: 'renvoi propre à l’octave',
      renvoi: 'deo-gratias-pascal', sans: [] },
    { code: 'procession', nom: 'Messe suivie d’une procession', detail: 'autre renvoi ; ni bénédiction, ni dernier évangile',
      renvoi: 'deo-gratias-benedicamus', sans: ['reponses-benediction', 'reponses-dernier-evangile', 'reponses-prieres-leonines'] },
    { code: 'defunts', nom: 'Messe des défunts', detail: 'sans le psaume 42 ; autre renvoi ; pas de bénédiction',
      renvoi: 'amen-requiescant', sans: ['reponses-iudica-me', 'reponses-benediction'] },
    { code: 'absoute', nom: 'Messe des défunts suivie de l’absoute', detail: 'de même, et sans dernier évangile',
      renvoi: 'amen-requiescant',
      sans: ['reponses-iudica-me', 'reponses-benediction', 'reponses-dernier-evangile', 'reponses-prieres-leonines'] }
  ];
  var LEONINES = 'reponses-prieres-leonines';
  var PARTIE_RENVOI = 'reponses-renvoi';

  function messeDe(code) {
    return MESSES.filter(function (m) { return m.code === code; })[0] || MESSES[0];
  }
  /* Les prières léonines peuvent-elles suivre cette messe ? */
  function admetLeonines(messe) { return messe.sans.indexOf(LEONINES) === -1; }

  /* Réponses de la messe, une par une, dans l'ordre : [{ partie, echange }].
       choix.messe      code d'une messe de MESSES
       choix.confiteor  true : Confiteor avant la communion des fidèles
       choix.leonines   true : prières après la messe basse */
  function composer(parties, choix) {
    var messe = messeDe(choix.messe);
    /* Toutes les réponses au renvoi : une seule est gardée */
    var renvois = MESSES.map(function (m) { return m.renvoi; });
    var liste = [];
    parties.forEach(function (p) {
      if (messe.sans.indexOf(p.id) !== -1) return;
      if (p.id === LEONINES && !choix.leonines) return;
      p.echanges.forEach(function (e) {
        if (p.id === PARTIE_RENVOI && renvois.indexOf(e.id) !== -1 && e.id !== messe.renvoi) return;
        /* « -communion » : réponse redite avant la communion des fidèles */
        if (/-communion$/.test(e.id) && !choix.confiteor) return;
        liste.push({ partie: p, echange: e });
      });
    });
    return liste;
  }


  /* =======================================================================
     2. Messe en cours, gardée sur l'appareil
     -----------------------------------------------------------------------
     { version: 1, messe: 'courante', confiteor: false, leonines: true,
       ici: '<id de la réponse>' }
     « ici » vaut '' tant qu'aucune messe n'est commencée, et FIN quand elle
     est achevée. Une valeur illisible est laissée de côté. Si le stockage est
     refusé, la place vaut jusqu'à la fermeture de la page.
     ======================================================================= */
  var CLE_DEROULEMENT = 'ad-altare-dei-derouler';
  var FIN = 'fin';

  var enCours = { version: 1, messe: 'courante', confiteor: false, leonines: true, ici: '' };
  var stockage = true;      // false : le navigateur refuse de garder la place
  var parties = [];
  var liste = [];           // réponses de la messe en cours
  var rang = 0;             // rang, dans la liste, de la réponse affichée

  function lire() {
    if (!stockage) return;
    var texte;
    try { texte = window.localStorage.getItem(CLE_DEROULEMENT); }
    catch (err) { stockage = false; return; }
    var lu = null;
    try { lu = JSON.parse(texte || 'null'); } catch (err) { /* valeur illisible */ }
    if (!lu || typeof lu !== 'object') lu = {};
    enCours = {
      version: 1,
      messe: messeDe(lu.messe).code,
      confiteor: lu.confiteor === true,
      leonines: lu.leonines !== false,
      ici: typeof lu.ici === 'string' ? lu.ici : ''
    };
  }

  function garder() {
    try { window.localStorage.setItem(CLE_DEROULEMENT, JSON.stringify(enCours)); }
    catch (err) { stockage = false; }
  }

  /* Rang de la réponse où la messe s'est arrêtée ; -1 si aucune messe n'est
     en cours, ou si cette réponse n'existe plus */
  function rangGarde() {
    return liste.map(function (x) { return x.echange.id; }).indexOf(enCours.ici);
  }

  function allerA(nouveauRang) {
    rang = nouveauRang;
    enCours.ici = rang < liste.length ? liste[rang].echange.id : FIN;
    garder();
  }


  /* =======================================================================
     3. Affichage
     ======================================================================= */
  var ecrire = ExerciceReponses.ecran.ecrire;
  var bouton = ExerciceReponses.ecran.bouton;
  var montrer = ExerciceReponses.ecran.montrer;

  var zone = null;          // <div id="deroulement">

  function rubriques(suite) { return suite.map(Textes.rendreRubrique).join(''); }

  /* ---------- Choix de la messe ---------- */
  function afficherDepart() {
    lire();
    liste = composer(parties, enCours);
    var r = rangGarde();
    var h = '<h2 class="titre-vue" tabindex="-1">Dérouler la messe</h2>' +
      '<p>Toutes les réponses se suivent, dans l’ordre de la messe et sans aide. Dites la réponse à voix haute, ' +
      'touchez « Voir la réponse », puis « Réponse suivante ».</p>' +
      '<p>« À revoir » passe aussi à la suivante, et la réponse manquée viendra en tête dans « S’exercer ».</p>';
    if (r !== -1) {
      h += '<p class="actions"><a class="bouton" href="#derouler-messe">Reprendre : ' + Textes.echapper(liste[r].partie.fr) + '</a></p>' +
        '<p class="note-commune">' + Textes.echapper(messeDe(enCours.messe).nom) + ', réponse ' + (r + 1) + ' sur ' + liste.length + '.</p>';
    }
    h += '<form id="choix-messe" class="choix-messe"><fieldset><legend>Messe à dérouler</legend>';
    MESSES.forEach(function (m) {
      h += '<label class="case"><input type="radio" name="messe" value="' + m.code + '"' + (m.code === enCours.messe ? ' checked' : '') + '>' +
        '<span>' + Textes.echapper(m.nom) + '<small>' + Textes.echapper(m.detail) + '</small></span></label>';
    });
    h += '</fieldset><fieldset><legend>Avec</legend>' +
      '<label class="case"><input type="checkbox" name="confiteor"' + (enCours.confiteor ? ' checked' : '') + '>' +
      '<span>le <i lang="la">Confíteor</i> avant la communion des fidèles<small>usage courant, que les rubriques de 1962 ont supprimé</small></span></label>' +
      '<label class="case"><input type="checkbox" name="leonines"' + (enCours.leonines ? ' checked' : '') + '>' +
      '<span>les prières léonines, après la messe</span></label></fieldset>' +
      '<p class="actions"><button type="submit" class="bouton">Commencer</button></p></form>' +
      '<p class="note-commune">' + (stockage ? 'La place où vous vous arrêtez est gardée sur cet appareil seulement.'
        : 'Ce navigateur ne permet pas de garder la place : elle vaut jusqu’à la fermeture de la page.') + '</p>';
    ecrire(zone, h);
    ajusterLeonines();
  }

  /* La case des prières léonines disparaît pour une messe qu'elles ne
     suivent pas */
  function ajusterLeonines() {
    var champs = document.getElementById('choix-messe').elements;
    champs.leonines.closest('label').hidden = !admetLeonines(messeDe(champs.messe.value));
  }

  /* Bouton « Commencer » : nouvelle messe, à sa première réponse */
  function commencer(formulaire) {
    var champs = formulaire.elements;
    enCours.messe = messeDe(champs.messe.value).code;
    enCours.confiteor = champs.confiteor.checked;
    enCours.leonines = champs.leonines.checked;
    liste = composer(parties, enCours);
    allerA(0);
    window.location.hash = '#derouler-messe';     // js/reponses.js ouvre l'écran
  }

  /* ---------- Une réponse ---------- */

  /* Ce qui appelle la réponse, et rien d'autre : la phrase du prêtre, sinon
     la dernière rubrique (« À la fin de l'épître : »), sinon la réponse
     précédente (Salve Regína, prière à saint Michel) */
  function rendreAppel(e) {
    if (e.pretre) return rendrePretre(e.pretre);
    var suite = e.avant.concat(e.entre);
    if (suite.length) return rubriques(suite.slice(-1));
    return rang > 0 ? ExerciceReponses.ecran.rappel([liste[rang - 1].echange]) : '';
  }
  function rendrePretre(phrase) {
    return '<div class="parole-pretre">' + Textes.rendreTexte(phrase, 'Prêtre') + '</div>';
  }
  function boutonPrecedente() {
    return rang > 0 ? bouton('precedente', 'Réponse précédente', 'bouton-discret') : '';
  }

  function afficherReponse() {
    var p = liste[rang].partie, e = liste[rang].echange;
    ecrire(zone, '<div class="tete-serie"><p>' + Textes.echapper(p.section) + ' · réponse ' + (rang + 1) + ' sur ' + liste.length + '</p>' +
      '<a href="#derouler">Choisir la messe</a></div>' +
      '<div class="question"><h2 class="titre-partie-messe" tabindex="-1" aria-describedby="appel-deroule">' + Textes.echapper(p.fr) +
      '<span class="reference" lang="la">' + Textes.echapper(p.la) + '</span></h2>' +
      '<div id="appel-deroule">' + rendreAppel(e) + '</div>' +
      '<div id="reponse-deroulee" tabindex="-1" role="group" aria-label="Réponse">' +
      '<div aria-live="polite"><div class="parole-servant"><p class="qui-voix">' + Reponses.NOMS_QUI[e.qui] + '</p>' +
      '<p class="attente">La réponse, à voix haute</p></div></div></div>' +
      '<p class="actions">' + bouton('voir', 'Voir la réponse') + boutonPrecedente() + '</p></div>');
  }

  /* La réponse paraît avec toutes les rubriques de l'échange, comme dans le
     mode « Lire » */
  function voirReponse() {
    var e = liste[rang].echange;
    if (e.avant.length || e.entre.length) {
      ecrire(document.getElementById('appel-deroule'),
        rubriques(e.avant) + (e.pretre ? rendrePretre(e.pretre) : '') + rubriques(e.entre));
    }
    var bloc = document.getElementById('reponse-deroulee');
    ecrire(bloc.firstElementChild, '<div class="parole-servant">' + Textes.rendreTexte(e.reponse, Reponses.NOMS_QUI[e.qui]) + '</div>' +
      (e.apres ? rendrePretre(e.apres) : ''));
    zone.querySelector('.actions').innerHTML = bouton('suivante', rang + 1 < liste.length ? 'Réponse suivante' : 'Fin de la messe') +
      bouton('a-revoir', 'À revoir') + boutonPrecedente();
    montrer(bloc);
  }

  /* ---------- Fin de la messe ---------- */
  function afficherFin() {
    var aRevoir = ExerciceReponses.resteARevoir();
    ecrire(zone, '<h2 class="titre-vue" tabindex="-1">Fin de la messe</h2>' +
      '<p>C’était la dernière réponse de cette messe.' +
      (aRevoir ? ' Les réponses à revoir viennent en tête dans « S’exercer ».' : '') + '</p>' +
      '<p class="actions">' + (aRevoir ? '<a class="bouton" href="#exercer-messe">S’exercer</a>' : '') +
      '<a class="bouton" href="#derouler">Dérouler une autre messe</a>' + boutonPrecedente() + '</p>');
  }

  /* Écran de la réponse en cours, ou fin de la messe */
  function afficherSuite() {
    if (rang < liste.length) afficherReponse(); else afficherFin();
  }

  /* ---------- Boutons ---------- */
  function passerA(nouveauRang) {
    allerA(nouveauRang);
    afficherSuite();
    montrer(zone.querySelector('h2'));
  }
  var ACTIONS = {
    'voir': voirReponse,
    'suivante': function () { passerA(rang + 1); },
    'precedente': function () { passerA(rang - 1); },
    'a-revoir': function () {
      ExerciceReponses.marquerARevoir(liste[rang].echange.id);
      passerA(rang + 1);
    }
  };

  /* Appelée une fois par js/reponses.js */
  function installer(listeParties) {
    parties = listeParties;
    zone = document.getElementById('deroulement');
    zone.addEventListener('click', function (evt) {
      var b = evt.target.closest('[data-action]');
      if (b) ACTIONS[b.getAttribute('data-action')]();
    });
    zone.addEventListener('change', ajusterLeonines);
    zone.addEventListener('submit', function (evt) {
      evt.preventDefault();
      commencer(evt.target);
    });
  }

  /* Ouvre l'écran d'une adresse : « derouler-messe » reprend la messe en
     cours là où elle s'est arrêtée, ou la commence ; toute autre ancre ouvre
     le choix de la messe. */
  function ouvrir(ancre) {
    if (ancre !== 'derouler-messe') { afficherDepart(); return; }
    lire();
    liste = composer(parties, enCours);
    if (enCours.ici === FIN) rang = liste.length;
    else allerA(Math.max(rangGarde(), 0));
    afficherSuite();
  }

  return {
    MESSES: MESSES,
    composer: composer,
    installer: installer,
    ouvrir: ouvrir,
    montrerTitre: function () { montrer(zone.querySelector('h2')); }
  };
})();
