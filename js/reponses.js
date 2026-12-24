/* =========================================================================
   reponses.js — Apprendre les réponses du servant (reponses.html)
   -------------------------------------------------------------------------
   1. Reponses.lister() calcule la liste des réponses de la messe basse à
      partir du Missel : MISSEL_ORDINAIRE (js/donnees-missel/ordinaire.js) et
      MISSEL_CONCLUSIONS (js/donnees-missel/conclusions.js, pour l'Amen qui
      suit les oraisons). Ce calcul ne touche pas à la page : il peut être
      lancé seul, par un outil de contrôle.
   2. Le reste du fichier affiche cette liste (mode « Lire ») et choisit le
      mode d'après l'adresse. Le mode « S'exercer » est dans
      js/reponses-exercice.js et le mode « Dérouler la messe » dans
      js/reponses-derouler.js, chargés avant ce fichier.

   Aucun texte liturgique ici : le Missel est la seule source. Les éléments
   particuliers sont désignés par leur identifiant dans ordinaire.js.
   Règles : .claude/rules/reponses.md.

   Un échange de la liste :
     id        identifiant de la réponse dans le Missel (« et-cum-spiritu-1 »),
               suivi de « -communion » pour une réponse redite avant la
               communion des fidèles ; unique
     avant     rubriques placées juste avant la phrase du prêtre
     pretre    phrase du prêtre { la, fr, signe }, ou null
     entre     rubriques placées entre la phrase du prêtre et la réponse
     reponse   { la, fr, signe }
     qui       servant, peuple (le servant répond avec le peuple) ou tous
     usage     true pour un usage courant, non prescrit
     apres     facultatif : phrase du prêtre qui achève l'échange
   ========================================================================= */

var Reponses = (function () {
  'use strict';

  var FORME = 'basse';
  /* « peuple » et « tous » : prières après la messe, que le servant dit aussi */
  var REPONDANTS = ['servant', 'peuple', 'tous'];

  /* Textes longs du prêtre : seuls les derniers mots, qui appellent la
     réponse, sont donnés (tout ce qui suit le dernier signe de ponctuation) */
  var FINS_SEULES = ['confiteor-pretre', 'pater-noster', 'deus-refugium'];

  /* Lectures : le Missel n'a à cet endroit qu'un emplacement (« Épître du
     jour ») ; le servant répond quand la lecture s'achève */
  var FINS_DE_LECTURE = {
    'Épître du jour': 'À la fin de l’épître :',
    'Évangile du jour': 'À la fin de l’évangile :'
  };

  /* Phrase du prêtre qui achève un échange, sans réponse après elle : la
     neuvième invocation du Kyrie */
  var SUITES = ['kyrie-9'];

  /* Confiteor avant la communion des fidèles : le Missel le signale par une
     rubrique d'usage courant, sans redonner les textes. Les réponses sont
     reprises des prières au bas de l'autel. */
  var REPRISE = {
    partie: 'ordinaire-communion-fideles',
    reponses: ['confiteor-servant', 'amen-misereatur-vestri', 'amen-indulgentiam']
  };

  /* Valeur d'un champ qui peut dépendre de la forme : { basse: …, chantee: … } */
  function selonForme(valeur) {
    return (valeur && typeof valeur === 'object' && !Array.isArray(valeur)) ? valeur[FORME] : valeur;
  }
  function applicable(el) { return !el.formes || el.formes.indexOf(FORME) !== -1; }

  /* Derniers mots d'un texte, après son dernier signe de ponctuation */
  function fin(texte) {
    return '… ' + texte.split(/[,:;.!?]\s+/).pop();
  }

  function phrase(el) {
    var seule = FINS_SEULES.indexOf(el.id) !== -1;
    return { la: seule ? fin(el.la) : el.la, fr: seule ? fin(el.fr) : el.fr, signe: el.signe };
  }

  /* Amen à la fin d'une oraison : la conclusion du Missel finit par cet
     Amen ; on sépare donc sa dernière phrase, dite par le servant, de ce que
     dit le prêtre. Toutes les conclusions finissent par les mêmes mots. */
  function finOraison(rubrique, id, conclusion) {
    function couper(texte) {
      var i = texte.lastIndexOf('. ') + 1;
      return { pretre: fin(texte.slice(0, i)), reponse: texte.slice(i + 1) };
    }
    var la = couper(conclusion.la), fr = couper(conclusion.fr);
    return {
      id: id, avant: [rubrique], entre: [], qui: 'servant', usage: false,
      pretre: { la: la.pretre, fr: fr.pretre, signe: 'versicule' },
      reponse: { la: la.reponse, fr: fr.reponse, signe: 'repons' }
    };
  }

  /* Échanges d'une partie de l'Ordinaire, dans l'ordre */
  function echangesDe(partie, conclusion) {
    var echanges = [];
    var avant = [], entre = [], pretre = null, propre = false;

    function vider() { avant = []; entre = []; pretre = null; propre = false; }

    partie.elements.filter(applicable).forEach(function (el) {
      if (el.type === 'rubrique') {
        /* « À la fin de la collecte, le servant répond Amen » */
        if (propre && /le servant répond \*Amen\*/.test(el.fr)) {
          echanges.push(finOraison(el, 'amen-' + partie.id.replace('ordinaire-', ''), conclusion));
          vider();
        } else (pretre ? entre : avant).push(el);
        return;
      }
      if (el.type === 'propre') {
        /* Une rubrique qui précède la lecture reste avec elle */
        var lecture = FINS_DE_LECTURE[el.fr];
        avant = lecture ? avant.concat(entre, { type: 'rubrique', fr: lecture }) : [];
        entre = []; pretre = null; propre = true;
        return;
      }
      if (el.type !== 'texte') return;

      var qui = selonForme(el.qui);
      if (REPONDANTS.indexOf(qui) === -1) {
        if (SUITES.indexOf(el.id) !== -1 && echanges.length) {
          echanges[echanges.length - 1].apres = phrase(el);
          vider();
          return;
        }
        /* Seule compte la dernière phrase avant la réponse : les rubriques
           placées avant une phrase précédente sont laissées */
        if (pretre) avant = entre;
        entre = [];
        pretre = phrase(el);
        propre = false;
        return;
      }
      echanges.push({
        id: el.id, avant: avant, pretre: pretre, entre: entre,
        reponse: { la: el.la, fr: el.fr, signe: el.signe },
        qui: qui, usage: el.niveau === 'usage_courant'
      });
      vider();
    });
    return echanges;
  }

  /* Reprise du Confiteor avant la communion des fidèles, sous la rubrique
     d'usage courant de l'Ordinaire */
  function reprendre(partie, parId) {
    var rubrique = partie.elements.filter(function (el) {
      return el.type === 'rubrique' && el.niveau === 'usage_courant' && applicable(el);
    })[0];
    if (!rubrique) return [];
    return REPRISE.reponses.map(function (id, i) {
      var e = parId[id];
      return {
        id: id + '-communion', avant: i === 0 ? [rubrique] : [], entre: [],
        pretre: i === 0 ? null : e.pretre, reponse: e.reponse, qui: e.qui, usage: true
      };
    });
  }

  /* Liste des parties de la messe qui ont une réponse :
     [{ id, fr, la, section, echanges }], dans l'ordre de la messe */
  function lister(ordinaire, conclusions) {
    var parId = {}, parties = [];
    ordinaire.forEach(function (partie) {
      var echanges = echangesDe(partie, conclusions['per-dominum']);
      if (partie.id === REPRISE.partie) echanges = reprendre(partie, parId).concat(echanges);
      if (!echanges.length) return;
      echanges.forEach(function (e) { parId[e.id] = e; });
      parties.push({
        id: partie.id.replace('ordinaire-', 'reponses-'),
        fr: partie.fr, la: partie.la, section: partie.section, echanges: echanges
      });
    });
    return parties;
  }

  /* Nom de celui qui répond, dans tous les modes */
  var NOMS_QUI = { servant: 'Servant', peuple: 'Servant, avec le peuple', tous: 'Tous ensemble' };

  return { lister: lister, NOMS_QUI: NOMS_QUI };
})();


/* =========================================================================
   Affichage : mode « Lire », et choix du mode
   ========================================================================= */
(function () {
  'use strict';

  if (typeof document === 'undefined') return;   // calcul seul (outil de contrôle)

  var NOMS_QUI = Reponses.NOMS_QUI;

  function $(id) { return document.getElementById(id); }

  /* Rubriques d'un échange ; la mention « Usage courant » suit la rubrique
     qui la porte (js/textes.js) */
  function rendreRubriques(liste) {
    return liste.map(Textes.rendreRubrique).join('');
  }

  function rendreEchange(e) {
    var h = '<div class="echange" id="reponse-' + e.id + '">' + rendreRubriques(e.avant);
    if (e.pretre) h += '<div class="parole-pretre">' + Textes.rendreTexte(e.pretre, 'Prêtre') + '</div>';
    h += rendreRubriques(e.entre);
    h += '<div class="parole-servant">' + Textes.rendreTexte(e.reponse, NOMS_QUI[e.qui]) + '</div>';
    if (e.apres) h += '<div class="parole-pretre">' + Textes.rendreTexte(e.apres, 'Prêtre') + '</div>';
    return h + '</div>';
  }

  function afficher(parties) {
    var html = '', sommaire = '', section = null;

    parties.forEach(function (p) {
      if (p.section !== section) {
        if (section !== null) sommaire += '</ol></li>';
        section = p.section;
        html += '<h2 class="section-missel">' + Textes.echapper(section) + '</h2>';
        sommaire += '<li><span class="section-sommaire">' + Textes.echapper(section) + '</span><ol>';
      }
      html += '<section class="partie-missel" id="' + p.id + '" aria-labelledby="titre-' + p.id + '">' +
        '<h3 class="titre-partie-messe" id="titre-' + p.id + '">' + Textes.echapper(p.fr) +
        '<span class="reference" lang="la">' + Textes.echapper(p.la) + '</span></h3>' +
        p.echanges.map(rendreEchange).join('') + '</section>';
      sommaire += '<li><a href="#' + p.id + '">' + Textes.echapper(p.fr) + '</a></li>';
    });

    $('contenu-reponses').innerHTML = html;
    $('sommaire').innerHTML = '<ol>' + sommaire + '</ol></li></ol>';
  }

  /* Modes autres que « Lire », par le début de leur ancre : « #exercer… »
     (choix, « #exercer-messe », « #exercer-<partie> ») et « #derouler… »
     (choix de la messe, « #derouler-messe »). Toute autre ancre, ou aucune,
     ouvre le mode « Lire ». */
  var MODES = { exercer: ExerciceReponses, derouler: DeroulerReponses };

  function modeDe(ancre) {
    var debut = ancre.split('-')[0];
    return MODES.hasOwnProperty(debut) ? debut : 'lire';
  }

  /* premier : true à l'ouverture de la page, où le focus reste en tête */
  function afficherMode(premier) {
    var ancre = window.location.hash.slice(1);
    var choisi = modeDe(ancre);
    var suite = !$(choisi).hidden;       // autre écran du même mode

    ['lire', 'exercer', 'derouler'].forEach(function (mode) {
      var b = $('mode-' + mode);
      $(mode).hidden = mode !== choisi;
      if (mode === choisi) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    document.querySelector('.colonne-missel').hidden = choisi !== 'lire';   // sommaire du mode « Lire »

    if (choisi !== 'lire') {
      MODES[choisi].ouvrir(ancre);
      if (suite) { MODES[choisi].montrerTitre(); return; }
    }
    /* On change de mode : le lien choisi menait à une section encore masquée,
       et le navigateur perd le focus. Il va au titre du nouveau mode ; dans
       « Lire », il reste sur le choix du mode. */
    if (!premier && !suite) {
      if (choisi !== 'lire') $(choisi).querySelector('h2').focus({ preventScroll: true });
      else if (ancre === '' || ancre === 'lire') $('mode-lire').focus({ preventScroll: true });
    }
    allerALAncre();
  }

  /* Le contenu est construit par le script : la page va elle-même à l'ancre
     de l'adresse, puis y retourne une fois la police chargée. L'ancre d'un
     mode montre le haut de la page. */
  function allerALAncre() {
    var ancre = window.location.hash.slice(1);
    var cible = ancre === 'lire' || modeDe(ancre) !== 'lire' ? document.querySelector('.tete-missel') : ancre && $(ancre);
    if (cible) cible.scrollIntoView();
  }

  /* Impression (js/imprimer.js) : les réponses, une partie de la messe par
     case ; toutes sont cochées au départ */
  function brancherImpression(parties) {
    if (typeof Impression === 'undefined') return;
    Impression.installer({
      place: document.querySelector('.tete-missel'),
      sortes: function () { return [{ id: 'reponses', nom: 'Réponses' }]; },
      options: function () {
        return [
          { cle: 'affichage', titre: 'Affichage', choix: [
            { id: 'bilingue', nom: 'Latin et français' }, { id: 'la', nom: 'Latin seul' }
          ], valeur: 'bilingue' },
          Impression.TAILLE
        ];
      },
      groupes: function () {
        var groupes = [];
        parties.forEach(function (p) {
          var g = groupes[groupes.length - 1];
          if (!g || g.titre !== p.section) groupes.push(g = { titre: p.section, choix: [] });
          g.choix.push({ id: p.id, nom: p.fr, coche: true });
        });
        return groupes;
      },
      composer: function (sorte, ids, options) {
        var section = null;
        var html = parties.filter(function (p) { return ids.indexOf(p.id) !== -1; }).map(function (p) {
          var titre = p.section !== section ? '<h2 class="section-missel">' + Textes.echapper(p.section) + '</h2>' : '';
          section = p.section;
          return titre + '<section class="partie-missel"><h3 class="titre-partie-messe">' + Textes.echapper(p.fr) +
            '<span class="reference" lang="la">' + Textes.echapper(p.la) + '</span></h3>' + p.echanges.map(rendreEchange).join('') + '</section>';
        }).join('');
        return {
          titre: 'Réponses du servant à la messe basse',
          html: Impression.entete('Réponses du servant à la messe basse, Missel romain de 1962') +
            Impression.morceau(html, options.affichage).outerHTML
        };
      }
    });
  }

  var parties = Reponses.lister(MISSEL_ORDINAIRE, MISSEL_CONCLUSIONS);
  afficher(parties);
  ExerciceReponses.installer(parties);
  DeroulerReponses.installer(parties);
  brancherImpression(parties);
  Textes.basculer($('bouton-sommaire'), $('sommaire'));
  /* Téléphone : le sommaire se referme quand on y choisit une partie */
  $('sommaire').addEventListener('click', function (evt) {
    if (!evt.target.closest('a') || !Textes.estTelephone()) return;
    $('sommaire').classList.remove('ouvert');
    $('bouton-sommaire').setAttribute('aria-expanded', 'false');
  });
  afficherMode(true);
  window.addEventListener('hashchange', function () { afficherMode(false); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(allerALAncre);
})();
