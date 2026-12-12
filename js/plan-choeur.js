/* =========================================================================
   plan-choeur.js — Dessin du plan du chœur en SVG
   -------------------------------------------------------------------------
   Vue de dessus : autel en haut, côté Évangile à gauche, côté Épître à
   droite (vu depuis la nef). Repère : 400 de large × 520 de haut.
   Les positions (et leurs coordonnées) sont dans DONNEES_COMMUN.positions.

   Le dessin est produit sous forme de texte SVG puis placé dans l'élément
   <svg> de la page (innerHTML) : cela évite d'écrire l'adresse de l'espace
   de noms SVG dans le code.

   Utilisation :
     PlanChoeur.dessiner(elementSvg, {
       elements: ['prie-dieu', 'trone'],      // mobilier facultatif
       marqueurs: [ { abrev: 'S', nom: 'Servant', position: 'bas-evangile',
                      principal: true } ]
     });
   ========================================================================= */

var PlanChoeur = (function () {
  'use strict';

  /* Échappe un texte pour l'insérer dans du SVG. */
  function echapper(texte) {
    return String(texte)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Rectangle avec étiquette facultative. */
  function rect(x, y, l, h, classe, etiquette, tailleTexte) {
    var s = '<rect x="' + x + '" y="' + y + '" width="' + l + '" height="' + h + '" class="' + classe + '"/>';
    if (etiquette) {
      s += '<text x="' + (x + l / 2) + '" y="' + (y + h / 2 + 4) + '" class="plan-etiquette" text-anchor="middle"' +
        (tailleTexte ? ' font-size="' + tailleTexte + '"' : '') + '>' + echapper(etiquette) + '</text>';
    }
    return s;
  }

  /* Fond fixe du chœur : murs, autel, marches, crédence, banquette, rail de communion. */
  function fond(elements) {
    var s = '';
    s += rect(8, 26, 384, 420, 'plan-sol');                                 // sol du chœur
    s += rect(110, 62, 180, 34, 'plan-marchepied');                          // marchepied
    s += rect(100, 96, 200, 14, 'plan-marche');                              // 2e marche
    s += rect(90, 110, 220, 14, 'plan-marche');                              // marche inférieure
    s += rect(130, 34, 140, 28, 'plan-autel', 'Autel', 11);                  // autel
    s += rect(192, 36, 16, 10, 'plan-tabernacle');                           // tabernacle
    s += rect(336, 70, 48, 30, 'plan-meuble', 'Crédence', 9);                // crédence
    s += rect(330, 180, 56, 50, 'plan-meuble', 'Banquette', 9);              // banquette
    s += rect(330, 0, 64, 26, 'plan-sacristie', 'Sacristie', 9);             // accès sacristie
    // Rail de communion, ouvert au milieu
    s += rect(8, 440, 172, 8, 'plan-balustre');
    s += rect(220, 440, 172, 8, 'plan-balustre');
    s += '<text x="200" y="505" class="plan-etiquette" text-anchor="middle">Nef</text>';
    s += '<text x="14" y="470" class="plan-cote">← Côté Évangile</text>';
    s += '<text x="386" y="470" class="plan-cote" text-anchor="end">Côté Épître →</text>';
    // Mobilier facultatif
    if (elements.indexOf('trone') !== -1) {
      s += rect(14, 165, 52, 70, 'plan-meuble', 'Trône', 9);
    }
    if (elements.indexOf('siege-eveque') !== -1) {
      // Siège de l'évêque à la première place du chœur (messe chantée)
      s += rect(14, 282, 46, 30, 'plan-meuble', 'Siège év.', 8);
    }
    if (elements.indexOf('prie-dieu') !== -1) {
      s += rect(211, 268, 32, 14, 'plan-meuble', '', 0);
      s += '<text x="227" y="296" class="plan-etiquette" text-anchor="middle" font-size="8">prie-Dieu</text>';
    }
    return s;
  }

  /* Regroupe les marqueurs par position pour les décaler s'ils se superposent. */
  function grouperParPosition(marqueurs) {
    var groupes = {};
    marqueurs.forEach(function (m) {
      if (!groupes[m.position]) groupes[m.position] = [];
      groupes[m.position].push(m);
    });
    return groupes;
  }

  function dessiner(svg, options) {
    var positions = DONNEES_COMMUN.positions;
    var elements = options.elements || [];
    var marqueurs = options.marqueurs || [];
    var contenu = fond(elements);
    var groupes = grouperParPosition(marqueurs);

    // On dessine d'abord les rôles secondaires, puis le rôle principal par-dessus.
    var aDessiner = [];
    Object.keys(groupes).forEach(function (idPosition) {
      var p = positions[idPosition];
      if (!p) return;
      var liste = groupes[idPosition];
      var n = liste.length;
      liste.forEach(function (m, i) {
        // Décalage horizontal de 24 unités entre marqueurs d'une même position
        var dx = (i - (n - 1) / 2) * 24;
        aDessiner.push({ m: m, x: p.x + dx, y: p.y });
      });
    });
    aDessiner.sort(function (a, b) { return (a.m.principal ? 1 : 0) - (b.m.principal ? 1 : 0); });

    aDessiner.forEach(function (d) {
      var classe = d.m.principal ? 'plan-marqueur plan-marqueur-principal' : 'plan-marqueur';
      contenu += '<g class="' + classe + '"><title>' + echapper(d.m.nom) + '</title>' +
        '<circle cx="' + d.x + '" cy="' + d.y + '" r="' + (d.m.principal ? 13 : 11) + '"/>' +
        '<text x="' + d.x + '" y="' + (d.y + 4) + '" text-anchor="middle">' + echapper(d.m.abrev) + '</text></g>';
    });

    svg.innerHTML = contenu;
  }

  return { dessiner: dessiner };
})();
