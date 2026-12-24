/* =========================================================================
   fiche-messe.js — Impression du Cérémonial, et la « fiche pour la messe »
   -------------------------------------------------------------------------
   La fiche pour la messe est un aide-mémoire : une feuille A4 recto verso
   au plus par fonction, à avoir sur soi. Une ligne par geste, en style
   bref, sans phrase. Deux voix, que l'encre distingue :
     - en gris, les autres : le signal qu'on attend, les mots qu'on entend ;
     - en noir, celui qui tient la fiche : ce qu'il fait et, en gras, ce
       qu'il dit.

   Rien n'est rédigé ici. Tout vient des données du Cérémonial :
     - le champ « fiche » d'une action : son texte abrégé, ou false si elle
       n'est pas sur la feuille ; sans ce champ, l'action est reprise.
       **mots** : dits par lui ; *mots* : entendus ;
     - DONNEES_COMMUN.signauxCourts : signal complet → signal court, ou
       false : la ligne commence au geste.

   FicheMesse.blocs() est un calcul pur, employé aussi par
   outils/verifier-impression.js. FicheMesse.remplir() répartit les blocs
   dans les colonnes de la feuille, au plus grand corps qui tienne.
   Règles : .claude/rules/impression.md et .claude/rules/ceremonial.md.
   ========================================================================= */

var FicheMesse = (function () {
  'use strict';

  var CORPS_MAX = 13, CORPS_MIN = 11, PAS = 0.25;   // en points

  /* Texte des données sans les liens du glossaire : [[cle|mot]] → mot */
  function sansLiens(s) { return Rendu.formater(s).replace(/<a [^>]*>|<\/a>/g, ''); }
  function nomRole(id) { return DONNEES_COMMUN.roles[id].nom; }

  /* Un geste : **mots dits** en gras, *mots entendus* en gris. « In plano »
     est un lieu, pas une parole : il reste noir. */
  function geste(s) {
    return sansLiens(s.replace(/\*\*([^*]+)\*\*/g, '*\u0001$1*'))
      .replace(/<i lang="la">\u0001([^<]*)<\/i>/g, '<b lang="la">$1</b>')
      .replace(/<i lang="la">(?!in plano)/gi, '<i class="voix-autre" lang="la">');
  }

  /* Attitudes d'une posture, sans le reste : « debout / à genoux ». Celle
     d'un autre (« quand il est assis », « le diacre à genoux ») est écartée. */
  function attitudes(posture) {
    var vues = [], texte = String(posture || '').toLowerCase()
      .replace(/\([^)]*\)/g, '')
      .replace(/(est|diacre|célébrant|évêque,) (debout|à genoux|assis)/g, '');
    (texte.match(/debout|à genoux|assis(?![a-z])/g) || []).forEach(function (a) {
      if (vues.indexOf(a) === -1) vues.push(a);
    });
    return vues.join(' / ');
  }

  /* Blocs de la feuille, dans l'ordre : [{ type, html }]
     (partie, geste, legende). etat : configuration de la page. */
  function blocs(etat, roleId) {
    var f = Moteur.fiche(etat, roleId), liste = [], attitude = '';
    if (f.enPreparation) return [];

    function ajouter(type, html) { liste.push({ type: type, html: html }); }

    f.parties.forEach(function (p) {
      var lignes = [], fonction = null, nouvelle = attitudes(p.posture);
      p.actions.forEach(function (a) {
        if (a.fiche === false) return;
        var signal = DONNEES_COMMUN.signauxCourts[a.signal];
        if (signal === undefined) signal = a.signal;
        /* Fonction reprise : nommée quand elle change */
        var titre = '';
        if (a.fonction !== fonction) {
          fonction = a.fonction;
          titre = '<span class="fonction-fiche">' + Rendu.formater(nomRole(fonction || roleId)) + ' :</span> ';
        }
        lignes.push(titre +
          (signal ? '<span class="voix-autre">' + sansLiens(signal).replace(/\.$/, '') + ' →</span> ' : '') +
          geste(a.fiche || a.action));
      });
      if (!lignes.length && nouvelle === attitude) return;   // rien de nouveau dans cette partie
      /* L'attitude suit le titre, seulement quand elle change */
      ajouter('partie', '<b>' + Rendu.formater(p.titre) + '</b>' +
        (nouvelle && nouvelle !== attitude ? ' <span class="posture-fiche">' + nouvelle + '</span>' : ''));
      attitude = nouvelle || attitude;
      lignes.forEach(function (l) { ajouter('geste', l); });
    });
    ajouter('legende', '<span class="voix-autre">En gris, les autres.</span> En noir, vous ; <b>en gras, vos paroles</b>. ' +
      'Rubriques et usages courants sont réunis ici ; le Cérémonial les distingue.');
    return liste;
  }

  var BALISES = {
    partie: ['h3', 'partie-fiche'], geste: ['p', 'geste-fiche'], legende: ['p', 'legende-fiche']
  };

  /* Configuration, sans le nom de la fonction, qui est le titre */
  function configuration(etat) {
    return Moteur.resume(etat).split(' · ').slice(0, -1).join(' · ');
  }

  /* Une feuille, vide : deux pages de deux colonnes. remplir() la complète. */
  function rendreFeuille(etat, roleId) {
    return ['recto', 'verso'].map(function (cote) {
      return '<section class="page-fiche" data-role-fiche="' + roleId + '">' +
        '<div class="tete-fiche"><strong>' + Rendu.formater(nomRole(roleId)) + '</strong><span>' +
          Rendu.formater(configuration(etat)) + ' · ' + cote + '</span></div>' +
        '<div class="colonne-fiche"></div><div class="colonne-fiche"></div></section>';
    }).join('');
  }

  /* Remplit les colonnes d'une feuille au plus grand corps qui tienne.
     Renvoie { corps, tient } ; un titre de partie ne finit jamais une
     colonne. */
  function remplir(zone, etat, roleId) {
    var pages = zone.querySelectorAll('[data-role-fiche="' + roleId + '"]');
    var colonnes = zone.querySelectorAll('[data-role-fiche="' + roleId + '"] .colonne-fiche');
    var elements = blocs(etat, roleId).map(function (b) {
      var el = document.createElement(BALISES[b.type][0]);
      el.className = BALISES[b.type][1];
      el.innerHTML = b.html;
      return el;
    });

    /* Tout est posé dans la première colonne, mesuré d'un coup, puis réparti
       par le calcul. Renvoie la liste des blocs de chaque colonne, ou null
       si la feuille est trop petite pour ce corps. */
    function repartir(corps) {
      corpsDesPages(corps);
      elements.forEach(function (el) { colonnes[0].appendChild(el); });
      var hauteur = colonnes[0].clientHeight - 3;
      var cadres = elements.map(function (el) { return el.getBoundingClientRect(); });
      var places = [[]], debut = 0;
      for (var i = 0; i < elements.length; i++) {
        if (cadres[i].bottom - cadres[debut].top > hauteur) {
          /* Un titre de partie passe à la colonne suivante avec ce qui le suit */
          var courante = places[places.length - 1];
          if (courante.length > 1 && elements[i - 1].className === 'partie-fiche') { courante.pop(); i--; }
          if (places.length === colonnes.length || i === debut) return null;
          places.push([]);
          debut = i;
        }
        places[places.length - 1].push(elements[i]);
      }
      return places;
    }

    function corpsDesPages(corps) {
      Array.prototype.forEach.call(pages, function (p) { p.style.fontSize = corps + 'pt'; });
    }

    /* Met chaque bloc dans sa colonne */
    function poser(places) {
      places.forEach(function (els, c) { els.forEach(function (el) { colonnes[c].appendChild(el); }); });
    }

    /* Plus grand corps qui tienne, par moitiés */
    var bas = 0, haut = Math.round((CORPS_MAX - CORPS_MIN) / PAS), corps = 0, places = null;
    while (bas <= haut) {
      var milieu = Math.ceil((bas + haut) / 2), essai = repartir(CORPS_MIN + milieu * PAS);
      if (essai) { places = essai; corps = CORPS_MIN + milieu * PAS; bas = milieu + 1; } else haut = milieu - 1;
    }
    if (places) {
      corpsDesPages(corps);
      poser(places);
      /* Tout tient au recto : pas de verso vide */
      if (places.length <= colonnes.length / 2) {
        pages[1].parentNode.removeChild(pages[1]);
        pages[0].querySelector('.tete-fiche span').textContent = configuration(etat);
      }
      return { corps: corps, tient: true };
    }
    /* Ne se produit pas (contrôlé pour toutes les configurations) : tout
       est imprimé, sur plus de deux pages */
    Array.prototype.forEach.call(pages, function (p) { p.style.height = 'auto'; p.style.fontSize = CORPS_MIN + 'pt'; });
    colonnes[0].style.height = 'auto';
    return { corps: CORPS_MIN, tient: false };
  }

  return { blocs: blocs, rendreFeuille: rendreFeuille, remplir: remplir };
})();


/* =========================================================================
   Bouton « Imprimer » du Cérémonial
   ========================================================================= */
(function () {
  'use strict';

  if (typeof document === 'undefined' || typeof Impression === 'undefined' || !document.getElementById('formulaire')) return;

  function etatPour(role) { return Object.assign({}, Interface.etat, { role: role }); }
  function nomRole(id) { return DONNEES_COMMUN.roles[id].nom; }

  /* Fonctions présentes ; cochée : celle de la page, ou toutes dans la vue
     d'ensemble */
  function fonctions() {
    var choisie = Interface.etat.role;
    return Moteur.rolesPresents(Interface.etat).map(function (r) {
      return { id: 'role:' + r, nom: nomRole(r), coche: choisie === 'ensemble' || r === choisie };
    });
  }
  function rolesChoisis(ids) {
    return ids.filter(function (i) { return /^role:/.test(i); }).map(function (i) { return i.slice(5); });
  }
  function parties() {
    return Moteur.parties(Interface.etat).map(function (p) { return { id: 'partie:' + p.id, nom: p.titre, coche: true }; });
  }

  /* Fiche détaillée ou vue d'ensemble, avec les seules parties choisies */
  function garderParties(html, ids) {
    var boite = document.createElement('div');
    boite.innerHTML = html;
    Impression.chaque(boite, 'details.partie', function (d) {
      if (ids.indexOf('partie:' + d.getAttribute('data-partie')) === -1) d.parentNode.removeChild(d);
    });
    ['entete', 'cumuls', 'attention'].forEach(function (s) {
      var el = boite.querySelector('#section-' + s);
      if (el && ids.indexOf('section:' + s) === -1 && s !== 'entete') el.parentNode.removeChild(el);
    });
    Impression.chaque(boite, '.ensemble-tableau, .emplacement-plan, .lien-reponses', function (el) { el.parentNode.removeChild(el); });
    return boite.innerHTML;
  }

  Impression.installer({
    place: document.querySelector('#formulaire .boutons'),
    sortes: function () {
      return [
        { id: 'fiche', nom: 'Fiche pour la messe : l’essentiel, sur une feuille A4 recto verso' },
        { id: 'detail', nom: 'Fiche détaillée : les parties que vous choisissez' },
        { id: 'ensemble', nom: 'Vue d’ensemble : toutes les fonctions, moment par moment' }
      ];
    },
    options: function (sorte) {
      return sorte === 'fiche' ? [] : [Impression.TAILLE];
    },
    avis: function (sorte) {
      var config = Moteur.resume(etatPour('ensemble')).split(' · ').slice(0, -1).join(' · ');
      return config + '. Pour une autre messe, changez d’abord les paramètres de la page.' +
        (sorte === 'fiche' ? ' Une feuille par fonction cochée ; imprimez en recto verso.' : '');
    },
    groupes: function (sorte) {
      var g = [];
      if (sorte !== 'ensemble') g.push({ titre: 'Fonctions', choix: fonctions() });
      if (sorte === 'detail') {
        g.push({ titre: 'Avant et après le déroulé', choix: [
          { id: 'section:cumuls', nom: 'Fonctions cumulées', coche: true },
          { id: 'section:attention', nom: 'Points d’attention', coche: true }
        ] });
      }
      if (sorte !== 'fiche') g.push({ titre: 'Parties de la messe', choix: parties() });
      return g;
    },
    composer: function (sorte, ids) {
      var roles = rolesChoisis(ids);
      if (sorte === 'fiche') {
        return {
          titre: roles.length === 1 ? 'Fiche pour la messe, ' + nomRole(roles[0]).toLowerCase() : 'Fiches pour la messe',
          marge: '10mm', pagination: false,
          html: roles.map(function (r) { return FicheMesse.rendreFeuille(etatPour(r), r); }).join(''),
          apres: function (zone, fini) {
            roles.forEach(function (r) { FicheMesse.remplir(zone, etatPour(r), r); });
            fini();
          }
        };
      }
      var html = sorte === 'ensemble'
        ? '<div class="morceau">' + garderParties(Rendu.ensemble(etatPour('ensemble'), Moteur.ensemble(etatPour('ensemble'))), ids) + '</div>'
        : roles.map(function (r) {
          return '<div class="morceau">' + garderParties(Rendu.fiche(etatPour(r), Moteur.fiche(etatPour(r), r)), ids) + '</div>';
        }).join('');
      return { titre: 'Cérémonial', html: '<p class="entete-imprimee">Ad altare Dei · Cérémonial selon le Missel romain de 1962</p>' + html };
    },
    /* Ctrl+P : la fiche pour la messe de la fonction affichée */
    parDefaut: function () {
      return { sorte: 'fiche', ids: fonctions().filter(function (c) { return c.coche; }).map(function (c) { return c.id; }) };
    }
  });
})();
