/* =========================================================================
   missel.js — Affichage du Missel (missel.html)
   -------------------------------------------------------------------------
   Lit MISSEL_ORDINAIRE (js/donnees-missel/ordinaire.js) et MISSEL_PREFACES
   (js/donnees-missel/prefaces.js), puis :
     1. affiche l'Ordinaire selon la forme de messe choisie (basse, chantée,
        solennelle) : un élément qui ne s'applique pas à cette forme est
        masqué, pas grisé ;
     2. applique l'affichage choisi (latin et français, latin seul,
        français seul) ;
     3. construit le sommaire (seulement les parties qui ont du contenu) ;
     4. gère les deux vues, « Ordinaire » et « Propre », d'après l'adresse :
        missel.html#ordinaire, missel.html#propre, missel.html#ordinaire-kyrie ;
     5. mémorise les réglages (localStorage, dans un try/catch).
   Aucun texte liturgique ici : tout vient des fichiers de données.
   ========================================================================= */

(function () {
  'use strict';

  var CLE_REGLAGES = 'ad-altare-dei-missel';
  var FORMES = ['basse', 'chantee', 'solennelle'];
  var AFFICHAGES = ['bilingue', 'la', 'fr'];

  /* Noms affichés */
  var NOMS_FORMES = { basse: 'Messe basse', chantee: 'Messe chantée', solennelle: 'Messe solennelle' };
  var NOMS_AFFICHAGES = { bilingue: 'latin et français', la: 'latin seul', fr: 'français seul' };
  var NOMS_QUI = {
    pretre: 'Prêtre', diacre: 'Diacre', sous_diacre: 'Sous-diacre', servant: 'Servant',
    peuple: 'Peuple', choeur: 'Chœur', tous: 'Tous'
  };
  var NOMS_VOIX = { haute: 'à voix haute', basse: 'à voix basse', secret: 'en secret', chante: 'chanté' };

  function $(id) { return document.getElementById(id); }

  /* Fichier unique hors ligne (dist/missel.html, outils/assembler.js) : les
     autres pages du site n'y existent pas ; un lien vers l'une d'elles est
     affiché comme du texte simple. */
  var FICHIER_UNIQUE = document.documentElement.hasAttribute('data-fichier-unique');

  /* ---------------------------------------------------------------------
     Réglages mémorisés
     --------------------------------------------------------------------- */
  var reglages = { forme: 'basse', affichage: 'bilingue' };

  function lireReglages() {
    try {
      var r = JSON.parse(window.localStorage.getItem(CLE_REGLAGES) || '{}');
      if (FORMES.indexOf(r.forme) !== -1) reglages.forme = r.forme;
      if (AFFICHAGES.indexOf(r.affichage) !== -1) reglages.affichage = r.affichage;
    } catch (err) { /* stockage refusé ou illisible : réglages par défaut */ }
  }
  function ecrireReglages() {
    try { window.localStorage.setItem(CLE_REGLAGES, JSON.stringify(reglages)); } catch (err) { /* ignoré */ }
  }

  /* ---------------------------------------------------------------------
     Mise en forme des textes
     --------------------------------------------------------------------- */
  function echapper(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Espace fine insécable (U+202F) avant ; : ! ? » et après «.
     Les données gardent des espaces ordinaires. */
  function typographie(s) {
    return s.replace(/ ([;:!?»])/g, ' $1').replace(/« /g, '« ');
  }

  /* Texte d'une prière : croix « + » en rouge, retours à la ligne */
  function formaterTexte(s) {
    var h = typographie(echapper(s));
    h = h.replace(/\+/g, '<span class="signe-croix" aria-hidden="true">+</span>');
    return h.replace(/\n/g, '<br>');
  }

  /* Rubrique : *mots latins* en italique */
  function formaterRubrique(s) {
    var h = typographie(echapper(s));
    return h.replace(/\*([^*]+)\*/g, '<i lang="la">$1</i>');
  }

  /* Valeur d'un champ qui peut dépendre de la forme : { basse: …, chantee: … } */
  function selonForme(valeur, forme) {
    if (valeur && typeof valeur === 'object' && !Array.isArray(valeur)) return valeur[forme];
    return valeur;
  }

  function nomQui(qui) {
    var liste = Array.isArray(qui) ? qui : [qui];
    return liste.map(function (q) { return NOMS_QUI[q] || q; }).join(' et ');
  }

  function applicable(el, forme) { return !el.formes || el.formes.indexOf(forme) !== -1; }

  /* ---------------------------------------------------------------------
     Rendu d'un élément
     --------------------------------------------------------------------- */
  function marqueNiveau(el) {
    if (el.niveau === 'a_verifier') {
      return '<p class="marque-verifier"><span aria-hidden="true">‡</span> À vérifier (' + echapper(el.ref || '') + ')' +
        (el.note ? ' : ' + formaterRubrique(el.note) : '') + '</p>';
    }
    var h = '';
    if (el.niveau === 'usage_courant') h += '<p class="marque-usage">Usage courant</p>';
    if (el.note) h += '<p class="note-commune">' + formaterRubrique(el.note) + '</p>';
    return h;
  }

  /* Ligne « Prêtre · à voix haute », affichée quand elle change */
  function ligneQui(el, forme) {
    var qui = selonForme(el.qui, forme);
    var voix = selonForme(el.voix, forme);
    if (!qui) return '';
    return nomQui(qui) + (voix ? ' · ' + (NOMS_VOIX[voix] || voix) : '');
  }

  function rendreTexte(el, forme, etiquette) {
    var signe = '';
    if (el.signe === 'versicule') signe = '<span class="signe-versicule" aria-label="Verset">℣.</span> ';
    if (el.signe === 'repons') signe = '<span class="signe-repons" aria-label="Répons">℟.</span> ';
    var classes = 'element texte' + (el.signe === 'repons' ? ' reponse' : '');
    var h = '<div class="' + classes + '">';
    if (etiquette) h += '<p class="qui-voix">' + echapper(etiquette) + '</p>';
    h += '<div class="bilingue">' +
      '<p lang="la">' + signe + formaterTexte(el.la) + '</p>' +
      '<p lang="fr">' + signe + formaterTexte(el.fr) + '</p>' +
      '</div>';
    return h + marqueNiveau(el) + '</div>';
  }

  function rendreRubrique(el) {
    var h = '<div class="element rubrique-missel"><p class="rubrique">' + formaterRubrique(el.fr);
    if (el.lien && FICHIER_UNIQUE) h += ' <span class="lien-rubrique">(' + echapper(el.lien.texte) + ')</span>';
    else if (el.lien) h += ' <a class="lien-rubrique" href="' + echapper(el.lien.href) + '">(' + echapper(el.lien.texte) + ')</a>';
    return h + '</p>' + marqueNiveau(el) + '</div>';
  }

  function rendrePropre(el) {
    return '<div class="element propre"><p><a class="rubrique lien-propre" href="#propre">' +
      echapper(el.fr) + '</a> <span class="discret">— vue « Propre »</span></p></div>';
  }

  function rendreElement(el, forme, etiquette) {
    if (el.type === 'texte' || el.type === 'renvoi') return rendreTexte(el, forme, etiquette);
    if (el.type === 'rubrique') return rendreRubrique(el);
    if (el.type === 'propre') return rendrePropre(el);
    return '';
  }

  /* ---------------------------------------------------------------------
     Préfaces (MISSEL_PREFACES), affichées à la suite de la partie « Préface ».
     Le choix de la préface du jour relève de l'Ordo : la page les donne
     toutes, chacune sous son ancre (#ordinaire-preface-commune).
     --------------------------------------------------------------------- */
  function rendrePrefaces(forme) {
    var prefaces = (typeof MISSEL_PREFACES !== 'undefined') ? MISSEL_PREFACES : [];
    if (!prefaces.length) return '';
    var etiquette = ligneQui({ qui: 'pretre', voix: { basse: 'haute', chantee: 'chante', solennelle: 'chante' } }, forme);
    var h = '<div class="prefaces">';
    if (prefaces.length > 1) {
      h += '<nav class="liste-prefaces" aria-label="Préfaces"><ul>' + prefaces.map(function (p) {
        return '<li><a href="#ordinaire-preface-' + p.id + '">' + echapper(p.fr) + '</a></li>';
      }).join('') + '</ul></nav>';
    }
    prefaces.forEach(function (p) {
      h += '<section class="preface" id="ordinaire-preface-' + p.id + '" aria-labelledby="titre-preface-' + p.id + '">' +
        '<h4 class="titre-preface" id="titre-preface-' + p.id + '">' + echapper(p.fr) +
        ' <span class="reference" lang="la">' + echapper(p.la) + '</span></h4>';
      if (p.origine === 'propre_france') h += '<p class="marque-france">Propre à la France</p>';
      h += '<p class="qui-voix">' + echapper(etiquette) + '</p>';
      var la = p.texte_la.split('\n'), fr = p.texte_fr.split('\n');
      for (var i = 0; i < Math.max(la.length, fr.length); i++) {
        h += '<div class="bilingue">' +
          '<p lang="la">' + formaterTexte(la[i] || '') + '</p>' +
          '<p lang="fr">' + formaterTexte(fr[i] || '') + '</p></div>';
      }
      h += marqueNiveau(p) + '</section>';
    });
    return h + '</div>';
  }

  /* ---------------------------------------------------------------------
     Rendu de l'Ordinaire et du sommaire
     --------------------------------------------------------------------- */
  function rendreOrdinaire() {
    var forme = reglages.forme;
    var html = '';
    var sommaire = '';
    var sectionCourante = null;
    var listeOuverte = false;

    MISSEL_ORDINAIRE.forEach(function (partie) {
      var elements = partie.elements.filter(function (el) { return applicable(el, forme); });
      if (!elements.length) return;   // partie sans objet pour cette forme (ex. prières léonines)

      if (partie.section !== sectionCourante) {
        sectionCourante = partie.section;
        html += '<h2 class="section-missel">' + echapper(partie.section) + '</h2>';
        if (listeOuverte) sommaire += '</ol></li>';
        sommaire += '<li><span class="section-sommaire">' + echapper(partie.section) + '</span><ol>';
        listeOuverte = true;
      }

      html += '<section class="partie-missel" id="' + partie.id + '" aria-labelledby="titre-' + partie.id + '">';
      html += '<h3 class="titre-partie-messe" id="titre-' + partie.id + '">' + echapper(partie.fr) +
        '<span class="reference" lang="la">' + echapper(partie.la) + '</span></h3>';

      var derniereEtiquette = '';
      elements.forEach(function (el, i) {
        var etiquette = '';
        if (el.type === 'texte' || el.type === 'renvoi') {
          var e = ligneQui(el, forme);
          if (e !== derniereEtiquette) etiquette = e;
          derniereEtiquette = e;
        }
        /* Plusieurs éléments « usage courant » à la suite : la marque n'est
           affichée qu'une fois, après le dernier (copie de l'élément sans
           niveau pour les précédents ; les données ne changent pas). */
        var suivant = elements[i + 1];
        if (el.niveau === 'usage_courant' && !el.note && suivant && suivant.niveau === 'usage_courant') {
          el = Object.assign({}, el, { niveau: '' });
        }
        html += rendreElement(el, forme, etiquette);
      });
      if (partie.id === 'ordinaire-preface') html += rendrePrefaces(forme);
      html += '</section>';

      sommaire += '<li><a href="#' + partie.id + '">' + echapper(partie.fr) + '</a></li>';
    });
    if (listeOuverte) sommaire += '</ol></li>';

    $('contenu-ordinaire').innerHTML = html;
    $('sommaire').innerHTML = '<ol>' + sommaire + '</ol>';
  }

  /* ---------------------------------------------------------------------
     Réglages : formulaire, résumé, affichage
     --------------------------------------------------------------------- */
  function appliquerAffichage() {
    var corps = document.body;
    AFFICHAGES.forEach(function (a) { corps.classList.toggle('affichage-' + a, reglages.affichage === a); });
    var resume = NOMS_FORMES[reglages.forme] + ' · ' + NOMS_AFFICHAGES[reglages.affichage];
    $('resume-reglages').textContent = resume;
    $('resume-impression').textContent = resume;
  }

  function brancherReglages() {
    var form = $('reglages');
    Array.prototype.forEach.call(form.elements, function (champ) {
      if (champ.type !== 'radio') return;
      champ.checked = reglages[champ.name] === champ.value;
      champ.addEventListener('change', function () {
        if (!champ.checked) return;
        reglages[champ.name] = champ.value;
        ecrireReglages();
        if (champ.name === 'forme') rendreOrdinaire();
        appliquerAffichage();
      });
    });

    /* Téléphone : panneau des réglages et sommaire repliables */
    basculer($('bouton-reglages'), $('reglages'));
    basculer($('bouton-sommaire'), $('sommaire'));
    /* Un lien du sommaire referme le sommaire sur téléphone */
    $('sommaire').addEventListener('click', function (e) {
      if (e.target.tagName === 'A' && estTelephone()) {
        $('bouton-sommaire').setAttribute('aria-expanded', 'false');
        $('sommaire').classList.remove('ouvert');
      }
    });
  }

  function estTelephone() { return !window.matchMedia('(min-width: 1024px)').matches; }

  function basculer(bouton, zone) {
    bouton.addEventListener('click', function () {
      var ouvert = bouton.getAttribute('aria-expanded') !== 'true';
      bouton.setAttribute('aria-expanded', String(ouvert));
      zone.classList.toggle('ouvert', ouvert);
    });
  }

  /* ---------------------------------------------------------------------
     Vues Ordinaire / Propre, d'après l'adresse
     --------------------------------------------------------------------- */
  function vueDepuisAdresse() {
    var ancre = decodeURIComponent(window.location.hash.replace(/^#/, ''));
    return { vue: /^propre(-|$)/.test(ancre) ? 'propre' : 'ordinaire', ancre: ancre };
  }

  function afficherVue() {
    var a = vueDepuisAdresse();
    $('ordinaire').hidden = a.vue !== 'ordinaire';
    $('propre').hidden = a.vue !== 'propre';
    $('colonne-missel').hidden = a.vue !== 'ordinaire';
    ['ordinaire', 'propre'].forEach(function (v) {
      var b = $('vue-' + v);
      if (v === a.vue) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    /* Ancre d'une vue (#ordinaire, #propre) : on garde le titre, le bouton et
       les réglages en vue. Ancre d'une partie : la cible n'était peut-être pas
       visible au moment du saut, on y va maintenant. */
    if (a.ancre === 'ordinaire' || a.ancre === 'propre') {
      document.querySelector('.tete-missel').scrollIntoView();
      return;
    }
    var cible = a.ancre && document.getElementById(a.ancre);
    if (cible) cible.scrollIntoView();
  }

  /* ---------------------------------------------------------------------
     Démarrage
     --------------------------------------------------------------------- */
  /* Le contenu est construit par ce script : la position de défilement que
     le navigateur restaure au rechargement ne correspond à rien. On va
     nous-mêmes à l'ancre de l'adresse. */
  if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual';

  lireReglages();
  rendreOrdinaire();
  brancherReglages();
  appliquerAffichage();
  afficherVue();
  window.addEventListener('hashchange', afficherVue);

  /* Quand la police est chargée, le texte se recompose et la cible se
     déplace : on y retourne, sauf si le lecteur a déjà fait défiler la page. */
  if (document.fonts && document.fonts.ready) {
    var positionInitiale = window.scrollY;
    document.fonts.ready.then(function () {
      if (window.scrollY === positionInitiale) afficherVue();
    });
  }
})();
