/* =========================================================================
   imprimer.js — Outil « Imprimer », commun à toutes les sections
   -------------------------------------------------------------------------
   Pose un bouton « Imprimer » sur la page. Il ouvre une fenêtre où l'on
   coche ce qu'on veut imprimer, on choisit la présentation, et on imprime.
   Définit la variable globale Impression. Aucun texte liturgique ici :
   chaque page fournit la liste de ce qu'elle a, et le compose elle-même.
   Règles : .claude/rules/impression.md ; styles : css/imprimer.css.

   Une page appelle, une seule fois :

     Impression.installer({
       place     élément à la fin duquel le bouton est posé
       sortes    function () : [{ id, nom }], ce que la page sait imprimer
                 (« Ordinaire », « Propre »…) ; la première est proposée
                 d'abord. Une seule sorte : pas de choix affiché.
       options   function (sorte) : réglages proposés, dans l'ordre :
                 { cle, titre, choix: [{ id, nom }], valeur } (un seul choix)
                 ou { cle, nom, valeur } (case à cocher). Les réglages
                 « taille » et « saut » sont appliqués par ce fichier.
       groupes   function (sorte, options) : [{ titre, choix:
                 [{ id, nom, langue, coche }] }], ce qu'on peut cocher
       avis      facultatif, function (sorte, options) : phrase affichée
                 au-dessus de la liste
       composer  function (sorte, ids, options) : { titre, html, marge,
                 pagination, apres } ;
                 apres (facultatif), function (zone, fini) : finit la mise
                 en page (partitions, ajustement), puis appelle fini()
       parDefaut facultatif, function () : { sorte, ids, options } ou null ;
                 ce que la commande d'impression du navigateur (Ctrl+P)
                 imprime sans passer par la fenêtre. Doit se composer
                 aussitôt (pas de partition).
     });

   Le choix est composé dans une zone à part, enfant direct de <body>,
   invisible à l'écran ; à l'impression, elle seule paraît (classe
   impression-choisie sur <html>). La page n'est jamais modifiée.
   ========================================================================= */

var Impression = (function () {
  'use strict';

  var TAILLES = [
    { id: 'normale', nom: 'Normale' },
    { id: 'grande', nom: 'Grande' },
    { id: 'tres-grande', nom: 'Très grande' }
  ];
  /* Réglages communs, repris par les pages */
  var TAILLE = { cle: 'taille', titre: 'Taille du texte', choix: TAILLES, valeur: 'normale' };

  function echapper(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* ---------------------------------------------------------------------
     Zone imprimée
     --------------------------------------------------------------------- */
  var zone = null, feuille = null, titreDePage = '';

  /* La zone et le titre de la page reviennent à leur état d'avant */
  function nettoyer() {
    if (!zone) return;
    document.documentElement.classList.remove('impression-choisie');
    zone.parentNode.removeChild(zone);
    feuille.parentNode.removeChild(feuille);
    document.title = titreDePage;
    zone = feuille = null;
  }

  /* Marges de la page et numéros de page. Une règle @page ne dépend
     d'aucune classe : elle n'existe que le temps de l'impression. */
  function reglePage(marge, pagination) {
    return '@page { size: A4; margin: ' + marge + '; }' +
      (pagination ? ' @page { @bottom-center { content: counter(page); font-family: "EB Garamond", Garamond, Georgia, serif; font-size: 10pt; } }' : '');
  }

  /* Les identifiants existent déjà dans la page : dans la zone, ils
     deviennent data-id. Les liens deviennent du texte ; les parties
     repliées s'ouvrent ; ce qui ne sert qu'à l'écran disparaît. */
  function neutraliser(racine) {
    chaque(racine, '[id]', function (el) { el.setAttribute('data-id', el.id); el.removeAttribute('id'); });
    chaque(racine, '[aria-labelledby]', function (el) { el.removeAttribute('aria-labelledby'); });
    chaque(racine, 'a[href]', function (el) { el.removeAttribute('href'); });
    chaque(racine, 'details', function (el) { el.open = true; });
    chaque(racine, 'button, nav, input, select', function (el) { el.parentNode.removeChild(el); });
  }

  function chaque(racine, selecteur, f) { Array.prototype.forEach.call(racine.querySelectorAll(selecteur), f); }

  /* Compose la zone ; pret() est appelé quand elle est prête à imprimer */
  function composer(page, choix, pret) {
    nettoyer();
    var c = page.composer(choix.sorte, choix.ids, choix.options);
    titreDePage = document.title;
    zone = document.createElement('div');
    zone.className = 'zone-impression' + (choix.options.taille ? ' impression-' + choix.options.taille : '') +
      (choix.options.saut ? ' impression-saut' : '');
    zone.setAttribute('aria-hidden', 'true');
    zone.innerHTML = c.html;
    neutraliser(zone);
    feuille = document.createElement('style');
    feuille.textContent = reglePage(c.marge || '15mm', c.pagination !== false);
    document.head.appendChild(feuille);
    document.body.appendChild(zone);
    document.title = c.titre + ' — Ad altare Dei';   // nom proposé pour un PDF
    var preparee = zone;
    function fini() {
      if (zone !== preparee) return;   // une autre impression a pris la place
      document.documentElement.classList.add('impression-choisie');
      pret();
    }
    if (c.apres) c.apres(zone, fini); else fini();
  }

  /* Textes latins et français (js/textes.js) : ne garde que l'affichage
     choisi dans un morceau. bilingue, la, fr, ou gregorien : le latin, et
     les partitions à la place du texte qu'elles notent. */
  function garderAffichage(morceau, affichage) {
    var gregorien = affichage === 'gregorien';
    morceau.classList.add('affichage-' + (gregorien ? 'gregorien' : affichage));
    function oter(selecteur) { chaque(morceau, selecteur, function (el) { el.parentNode.removeChild(el); }); }
    if (gregorien) oter('.texte-chant');
    else {
      oter('[data-gregorien-seul], .partition-chant, .paroles-chant');
      oter('details.partie-gregorienne > summary');
    }
    if (affichage !== 'bilingue') {
      var ote = affichage === 'fr' ? 'la' : 'fr';
      oter('.bilingue > [lang="' + ote + '"]');
      morceau.classList.add('une-langue');
    }
  }

  /* Un morceau du choix (une messe, une prière, un chant…), hors de la
     page, dans l'affichage choisi. La page le complète puis donne son
     outerHTML. */
  function morceau(html, affichage) {
    var el = document.createElement('article');
    el.className = 'morceau';
    el.innerHTML = html;
    garderAffichage(el, affichage);
    return el;
  }

  /* Ligne en tête de la première page */
  function entete(texte) { return '<p class="entete-imprimee">Ad altare Dei · ' + echapper(texte) + '</p>'; }

  /* Partitions des morceaux en affichage « gregorien », dessinées à la
     largeur du papier : js/polyphonie.js, puis js/gregorien.js (à la suite,
     sans bloquer la page). Le texte qu'une partition remplace est ôté. */
  function partitions(racine, fini) {
    if (window.Polyphonie) window.Polyphonie.dessinerDans(racine);
    if (!window.Gregorien) { fini(); return; }
    window.Gregorien.dessinerDans(racine, function () {
      chaque(racine, '.a-piece-gregorienne > .bilingue, .a-piece-gregorienne > .qui-voix, .a-piece-gregorienne > .texte-appele', function (el) { el.parentNode.removeChild(el); });
      fini();
    });
  }

  /* ---------------------------------------------------------------------
     Fenêtre
     --------------------------------------------------------------------- */
  var fenetre = null;

  function creerFenetre() {
    fenetre = document.createElement('dialog');
    fenetre.className = 'fenetre-impression';
    fenetre.setAttribute('aria-labelledby', 'titre-impression');
    fenetre.innerHTML = '<div class="cadre-impression">' +
      '<header class="tete-impression"><h2 id="titre-impression">Imprimer</h2>' +
        '<button type="button" class="fermer-impression" aria-label="Fermer"></button></header>' +
      '<form class="corps-impression" onsubmit="return false;"></form>' +
      '<footer class="pied-impression"><p class="etat-impression" role="status"></p>' +
        '<button type="button" class="bouton lancer-impression">Imprimer</button></footer></div>';
    document.body.appendChild(fenetre);
  }

  function installer(page) {
    if (!page.place || !document.createElement('dialog').showModal || !window.print) return;
    if (!fenetre) creerFenetre();
    var corps = fenetre.querySelector('.corps-impression');
    var etat = fenetre.querySelector('.etat-impression');
    var lancer = fenetre.querySelector('.lancer-impression');
    var choix = null;   // { sorte, options, ids } en cours dans la fenêtre

    var bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'bouton bouton-imprimer';
    bouton.setAttribute('aria-haspopup', 'dialog');
    bouton.textContent = 'Imprimer';
    page.place.appendChild(bouton);

    /* Valeurs de départ des réglages d'une sorte ; un réglage qui existait
       déjà garde sa valeur si elle est encore proposée */
    function optionsDe(sorte, avant) {
      var o = {};
      page.options(sorte).forEach(function (r) {
        var v = avant && avant[r.cle];
        var permise = r.choix ? r.choix.some(function (c) { return c.id === v; }) : typeof v === 'boolean';
        o[r.cle] = permise ? v : r.valeur;
      });
      return o;
    }

    function radio(nom, c, choisi) {
      return '<label class="case-impression"><input type="radio" name="' + nom + '" value="' + echapper(c.id) + '"' +
        (c.id === choisi ? ' checked' : '') + '> ' + echapper(c.nom) + '</label>';
    }

    /* Dessine la fenêtre. gardes : ids déjà cochés (null : ceux que la page
       propose) */
    function dessiner(gardes) {
      var sortes = page.sortes(), h = '';
      if (sortes.length > 1) {
        h += '<fieldset class="choix-impression"><legend>Que voulez-vous imprimer ?</legend>' +
          sortes.map(function (s) { return radio('sorte', s, choix.sorte); }).join('') + '</fieldset>';
      }
      var avis = page.avis ? page.avis(choix.sorte, choix.options) : '';
      if (avis) h += '<p class="avis-impression">' + echapper(avis) + '</p>';

      var groupes = page.groupes(choix.sorte, choix.options);
      var coche = function (c) { return gardes ? gardes.indexOf(c.id) !== -1 : !!c.coche; };
      var total = groupes.reduce(function (n, g) { return n + g.choix.length; }, 0);
      groupes.forEach(function (g) {
        /* Peu de choix, ou un choix déjà coché dans le groupe : ouvert */
        var ouvert = groupes.length === 1 || total <= 12 || g.choix.some(coche);
        h += '<details class="groupe-impression"' + (ouvert ? ' open' : '') + '><summary><span class="nom-groupe-impression">' +
          echapper(g.titre) + '</span> <span class="compte-impression"></span></summary>' +
          (g.choix.length > 1 ? '<button type="button" class="tout-impression"></button>' : '') +
          '<div class="cases-impression">' + g.choix.map(function (c) {
            return '<label class="case-impression"><input type="checkbox" name="morceau" value="' + echapper(c.id) + '"' +
              (coche(c) ? ' checked' : '') + '> <span' + (c.langue ? ' lang="' + c.langue + '"' : '') + '>' + echapper(c.nom) + '</span></label>';
          }).join('') + '</div></details>';
      });

      var cases = '';
      page.options(choix.sorte).forEach(function (r) {
        if (r.choix) {
          h += '<fieldset class="choix-impression en-ligne"><legend>' + echapper(r.titre) + '</legend>' +
            r.choix.map(function (c) { return radio('option-' + r.cle, c, choix.options[r.cle]); }).join('') + '</fieldset>';
        } else {
          cases += '<label class="case-impression"><input type="checkbox" name="option-' + r.cle + '"' +
            (choix.options[r.cle] ? ' checked' : '') + '> ' + echapper(r.nom) + '</label>';
        }
      });
      corps.innerHTML = h + cases;
      compter();
    }

    function coches() {
      return Array.prototype.map.call(corps.querySelectorAll('input[name="morceau"]:checked'), function (c) { return c.value; });
    }

    /* Nombre de cases cochées, par groupe et en tout */
    function compter() {
      choix.ids = coches();
      Array.prototype.forEach.call(corps.querySelectorAll('.groupe-impression'), function (g) {
        var toutes = g.querySelectorAll('input[name="morceau"]').length;
        var n = g.querySelectorAll('input[name="morceau"]:checked').length;
        g.querySelector('.compte-impression').textContent = n + ' sur ' + toutes;
        var b = g.querySelector('.tout-impression');
        if (b) b.textContent = n === toutes ? 'Tout décocher' : 'Tout cocher';
      });
      var n = choix.ids.length;
      etat.textContent = !n ? 'Rien n’est coché.' : n + (n > 1 ? ' éléments cochés.' : ' élément coché.');
      lancer.disabled = !n;
    }

    function ouvrir() {
      nettoyer();
      var sorte = page.sortes()[0].id;
      choix = { sorte: sorte, options: optionsDe(sorte), ids: [] };
      dessiner(null);
      fenetre.showModal();
      /* La liste s'ouvre sur ce qui est déjà coché, même loin dans la liste */
      corps.scrollTop = 0;
      var coche = corps.querySelector('input[name="morceau"]:checked');
      var groupe = coche && coche.closest('.groupe-impression');
      if (groupe) {
        var bas = coche.getBoundingClientRect().bottom - corps.getBoundingClientRect().bottom;
        if (bas > 0) corps.scrollTop = Math.min(groupe.offsetTop - corps.offsetTop, bas + corps.clientHeight / 2);
      }
    }

    bouton.addEventListener('click', ouvrir);

    corps.addEventListener('change', function (e) {
      var champ = e.target, nom = champ.name;
      if (nom === 'morceau') { compter(); return; }
      if (nom === 'sorte') {
        choix = { sorte: champ.value, options: optionsDe(champ.value, choix.options), ids: [] };
        dessiner(null);
        corps.querySelector('input[name="sorte"]:checked').focus();
        return;
      }
      var cle = nom.replace(/^option-/, '');
      choix.options[cle] = champ.type === 'checkbox' ? champ.checked : champ.value;
      /* Un réglage de la page peut changer la liste (forme de la messe) */
      if (cle !== 'taille' && cle !== 'saut' && cle !== 'affichage') {
        var haut = corps.scrollTop;
        dessiner(choix.ids);
        corps.scrollTop = haut;
        corps.querySelector('input[name="' + nom + '"]:checked').focus({ preventScroll: true });
      }
    });

    corps.addEventListener('click', function (e) {
      var b = e.target.closest('.tout-impression');
      if (!b) return;
      var cases = b.parentNode.querySelectorAll('input[name="morceau"]');
      var cocher = Array.prototype.some.call(cases, function (c) { return !c.checked; });
      Array.prototype.forEach.call(cases, function (c) { c.checked = cocher; });
      compter();
    });

    fenetre.querySelector('.fermer-impression').addEventListener('click', function () { fenetre.close(); });
    fenetre.addEventListener('click', function (e) { if (e.target === fenetre) fenetre.close(); });   // clic à côté

    lancer.addEventListener('click', function () {
      etat.textContent = 'Préparation…';
      lancer.disabled = true;
      composer(page, choix, function () {
        fenetre.close();
        window.print();
      });
    });

    /* Ctrl+P sans passer par la fenêtre */
    if (page.parDefaut) {
      window.addEventListener('beforeprint', function () {
        if (zone) return;   // choix fait dans la fenêtre
        var c = page.parDefaut();
        if (c) composer(page, { sorte: c.sorte, ids: c.ids, options: optionsDe(c.sorte, c.options) }, function () {});
      });
    }
    /* Après l'impression, la zone reste jusqu'au premier geste : sur
       téléphone, « afterprint » vient avant la fin de l'aperçu */
    window.addEventListener('afterprint', function () {
      ['pointerdown', 'keydown'].forEach(function (g) {
        window.addEventListener(g, nettoyer, { once: true, capture: true });
      });
    });
  }

  return {
    installer: installer,
    garderAffichage: garderAffichage,
    morceau: morceau,
    entete: entete,
    partitions: partitions,
    chaque: chaque,
    TAILLE: TAILLE
  };
})();
