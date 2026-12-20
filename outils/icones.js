/* =========================================================================
   icones.js — Pictogramme de l'application et icônes
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :
     node outils/icones.js              → icônes définitives dans icones/
     node outils/icones.js --maquettes  → rendus d'essai dans maquettes/icone/

   Le pictogramme (l'élévation de l'hostie : le prêtre de dos, deux servants
   agenouillés qui soulèvent le bas de la chasuble) est décrit UNE SEULE FOIS
   ci-dessous, en primitives tracées, dans un repère de 1000 × 1000 (x vers
   la droite, y vers le bas). Seule la moitié gauche est décrite ; la droite
   s'en déduit par symétrie (x → 1000 − x). Les formes posées sur l'axe
   (SUR_AXE) ne sont pas dupliquées.

   De cette description, le script écrit le SVG et trace lui-même les PNG :
   les courbes sont découpées en segments, chaque pixel est suréchantillonné
   (un échantillon est couvert si sa distance à un segment est inférieure à
   la demi-épaisseur du trait), puis le PNG est encodé avec zlib et un CRC
   calculé. Le SVG et les PNG ne peuvent donc pas diverger.

   Node.js natif seulement (fs, path, zlib). Aucune dépendance.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var zlib = require('zlib');

var RACINE = path.join(__dirname, '..');

/* ---------------------------------------------------------------------
   1. Couleurs (DESIGN.md § 2) : rouge des rubriques, papier du thème clair
   --------------------------------------------------------------------- */
var ROUGE = '#c2361b';
var PAPIER = '#fbfbfa';

/* ---------------------------------------------------------------------
   2. Description du pictogramme
   Types : cercle { cx, cy, r } ; ellipse { cx, cy, rx, ry } ;
           trait { points: [[x, y], …] } (ligne brisée) ;
           courbe { points: [p0, p1, p2, p3, (p4, p5, p6)…] } (Bézier
           cubiques enchaînées : chaque groupe de trois points prolonge la
           courbe depuis le dernier point).
   groupe : « pretre », « servant » ou « sol ».
   detail : true si la forme est omise dans la version simplifiée (onglet).
   --------------------------------------------------------------------- */

// Une seule épaisseur de trait, extrémités et jonctions arrondies.
var EPAISSEUR = 30;

var SUR_AXE = [
  { nom: 'hostie', groupe: 'pretre', type: 'cercle', cx: 500, cy: 128, r: 40 },
  { nom: 'tête du prêtre', groupe: 'pretre', type: 'cercle', cx: 500, cy: 282, r: 54 },
  { nom: 'croix de la chasuble, montant', groupe: 'pretre', type: 'trait', points: [[500, 425], [500, 700]] },
  { nom: 'ligne de la marche', groupe: 'sol', detail: true, type: 'trait', points: [[110, 905], [890, 905]] }
];

var MOITIE_GAUCHE = [
  // Prêtre
  // Chasuble à la française, vue de dos, en trapèze : épaules larges et marquées,
  // côtés qui se resserrent vers le bas, coins du bas arrondis. Demi-contour, du milieu de l'encolure au milieu du bas.
  { nom: 'chasuble, demi-contour', groupe: 'pretre', type: 'courbe',
    points: [[500, 350], [440, 350], [350, 350], [328, 376], [340, 500], [360, 650], [372, 735], [376, 768], [436, 775], [500, 775]] },
  { nom: 'croix de la chasuble, demi-traverse', groupe: 'pretre', type: 'trait', points: [[428, 500], [500, 500]] },
  { nom: 'bras levé', groupe: 'pretre', type: 'courbe', points: [[402, 352], [345, 300], [400, 185], [462, 150]] },
  { nom: 'aube, bord', groupe: 'pretre', detail: true, type: 'trait', points: [[388, 795], [374, 905]] },
  { nom: 'aube, pli', groupe: 'pretre', detail: true, type: 'trait', points: [[440, 815], [436, 905]] },
  // Servant agenouillé
  { nom: 'tête du servant', groupe: 'servant', type: 'cercle', cx: 230, cy: 612, r: 46 },
  { nom: 'silhouette agenouillée, vue de dos', groupe: 'servant', type: 'courbe',
    points: [[143, 905], [145, 790], [165, 668], [230, 664], [295, 668], [315, 790], [317, 905]] },
  { nom: 'ourlet du surplis', groupe: 'servant', type: 'courbe', points: [[148, 819], [200, 840], [260, 840], [312, 819]] },
  { nom: 'bras qui soulève la chasuble', groupe: 'servant', type: 'courbe', points: [[271, 687], [318, 680], [356, 715], [380, 765]] }
];

/* Variantes de rendu.
   - complete : toute la scène, une épaisseur EPAISSEUR.
   - simplifiee : le prêtre seul, sans les détails, pour l'onglet (32 px et
     SVG) ; une seule épaisseur, plus forte, donnée en pixels à 32 px. */
var VARIANTES = {
  complete: { garder: function (f) { return true; }, epaisseur: EPAISSEUR },
  simplifiee: { garder: function (f) { return f.groupe === 'pretre' && !f.detail; }, epaisseurPixels32: 2 }
};

/* Cadrages : marge autour du dessin, en fraction de la taille de l'icône.
   « maskable » : tout le pictogramme dans le cercle central de 80 %. */
var MARGE_ICONE = 0.07;
var RAYON_MASKABLE = 0.40;

/* ---------------------------------------------------------------------
   3. Géométrie : symétrie, découpage en segments
   --------------------------------------------------------------------- */
function symetrique(f) {
  var g = JSON.parse(JSON.stringify(f));
  if (g.cx !== undefined) g.cx = 1000 - g.cx;
  if (g.points) g.points = g.points.map(function (p) { return [1000 - p[0], p[1]]; });
  return g;
}

function formesCompletes() {
  return SUR_AXE.concat(MOITIE_GAUCHE, MOITIE_GAUCHE.map(symetrique));
}

/* Chaque forme devient une liste de lignes brisées (points dans le repère 1000). */
function polylignes(f) {
  var pts = [], i, t, n;
  if (f.type === 'cercle' || f.type === 'ellipse') {
    var rx = f.type === 'cercle' ? f.r : f.rx;
    var ry = f.type === 'cercle' ? f.r : f.ry;
    n = 128;
    for (i = 0; i <= n; i++) {
      t = 2 * Math.PI * i / n;
      pts.push([f.cx + rx * Math.cos(t), f.cy + ry * Math.sin(t)]);
    }
    return pts;
  }
  if (f.type === 'trait') return f.points.slice();
  if (f.type === 'courbe') {
    var p = f.points;
    pts.push(p[0]);
    for (var k = 0; k + 3 < p.length; k += 3) {
      var a = p[k], b = p[k + 1], c = p[k + 2], d = p[k + 3];
      n = 48;
      for (i = 1; i <= n; i++) {
        t = i / n;
        var u = 1 - t;
        pts.push([
          u * u * u * a[0] + 3 * u * u * t * b[0] + 3 * u * t * t * c[0] + t * t * t * d[0],
          u * u * u * a[1] + 3 * u * u * t * b[1] + 3 * u * t * t * c[1] + t * t * t * d[1]
        ]);
      }
    }
    return pts;
  }
  throw new Error('Type de forme inconnu : ' + f.type);
}

/* Boîte englobante des formes retenues (sans le trait). */
function boite(formes) {
  var b = { x0: Infinity, y0: Infinity, x1: -Infinity, y1: -Infinity };
  formes.forEach(function (f) {
    polylignes(f).forEach(function (p) {
      b.x0 = Math.min(b.x0, p[0]); b.y0 = Math.min(b.y0, p[1]);
      b.x1 = Math.max(b.x1, p[0]); b.y1 = Math.max(b.y1, p[1]);
    });
  });
  return b;
}

/* ---------------------------------------------------------------------
   4. Préparation d'une variante pour une taille et un cadrage donnés.
   Renvoie : formes retenues, épaisseur (unités du repère), échelle
   (pixels par unité) et décalage, plus l'épaisseur en pixels.
   --------------------------------------------------------------------- */
function preparer(nomVariante, taille, cadrage) {
  var V = VARIANTES[nomVariante];
  var formes = formesCompletes().filter(V.garder);
  var b = boite(formes);
  var cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
  var largeur = b.x1 - b.x0, hauteur = b.y1 - b.y0;
  var echelle, epaisseur;

  if (cadrage === 'maskable') {
    // Rayon du dessin autour de son centre, trait compris, ramené au cercle central.
    var rayon = 0;
    formes.forEach(function (f) {
      polylignes(f).forEach(function (p) { rayon = Math.max(rayon, Math.hypot(p[0] - cx, p[1] - cy)); });
    });
    echelle = (RAYON_MASKABLE * taille) / (rayon + (V.epaisseur || 0) / 2) * 0.98;
  } else {
    var utile = taille * (1 - 2 * MARGE_ICONE);
    echelle = utile / (Math.max(largeur, hauteur) + (V.epaisseur || 0));
  }
  if (V.epaisseur !== undefined) {
    epaisseur = V.epaisseur;
  } else {
    // Simplifiée : épaisseur fixée en pixels pour 32 px, proportionnelle aux autres tailles.
    var pixels = V.epaisseurPixels32 * taille / 32;
    var utile2 = taille * (1 - 2 * MARGE_ICONE) - pixels;
    echelle = utile2 / Math.max(largeur, hauteur);
    epaisseur = pixels / echelle;
  }
  return {
    formes: formes,
    epaisseur: epaisseur,
    echelle: echelle,
    // Le centre du dessin va au centre de l'icône.
    dx: taille / 2 - cx * echelle,
    dy: taille / 2 - cy * echelle,
    taille: taille,
    epaisseurPixels: epaisseur * echelle
  };
}

/* ---------------------------------------------------------------------
   5. SVG
   --------------------------------------------------------------------- */
function nombre(x) { return Math.round(x * 100) / 100; }

function svg(prep) {
  var t = prep.taille;
  var lignes = [];
  lignes.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + t + ' ' + t + '" width="' + t + '" height="' + t + '">');
  lignes.push('  <!-- Ad altare Dei : élévation de l\'hostie. Produit par outils/icones.js, ne pas modifier à la main. -->');
  lignes.push('  <rect width="' + t + '" height="' + t + '" fill="' + PAPIER + '"/>');
  lignes.push('  <g transform="translate(' + nombre(prep.dx) + ' ' + nombre(prep.dy) + ') scale(' + nombre(prep.echelle * 10000) / 10000 + ')" fill="none" stroke="' + ROUGE +
    '" stroke-width="' + nombre(prep.epaisseur) + '" stroke-linecap="round" stroke-linejoin="round">');
  prep.formes.forEach(function (f) {
    var el;
    if (f.type === 'cercle') el = '<circle cx="' + f.cx + '" cy="' + f.cy + '" r="' + f.r + '"/>';
    else if (f.type === 'ellipse') el = '<ellipse cx="' + f.cx + '" cy="' + f.cy + '" rx="' + f.rx + '" ry="' + f.ry + '"/>';
    else if (f.type === 'trait') el = '<polyline points="' + f.points.map(function (p) { return p.join(','); }).join(' ') + '"/>';
    else {
      var p = f.points, d = 'M' + p[0].join(',');
      for (var k = 1; k + 2 < p.length; k += 3) d += ' C' + [p[k], p[k + 1], p[k + 2]].map(function (q) { return q.join(','); }).join(' ');
      el = '<path d="' + d + '"/>';
    }
    lignes.push('    ' + el);
  });
  lignes.push('  </g>');
  lignes.push('</svg>');
  return lignes.join('\n') + '\n';
}

/* ---------------------------------------------------------------------
   6. Tracé des PNG : couverture par suréchantillonnage
   --------------------------------------------------------------------- */
function couleur(hex) {
  return [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];
}

/* Renvoie une image { largeur, hauteur, pixels (RGB) }. */
function tracer(prep) {
  var T = prep.taille;
  var S = T <= 64 ? 12 : (T <= 200 ? 8 : 5);   // échantillons par côté de pixel
  var N = T * S;
  var couvert = new Uint8Array(N * N);
  var demi = prep.epaisseurPixels / 2 * S;      // demi-épaisseur, en échantillons
  var demi2 = demi * demi;

  prep.formes.forEach(function (f) {
    var pts = polylignes(f).map(function (p) {
      return [(p[0] * prep.echelle + prep.dx) * S, (p[1] * prep.echelle + prep.dy) * S];
    });
    for (var i = 0; i + 1 < pts.length; i++) {
      var a = pts[i], b = pts[i + 1];
      var x0 = Math.max(0, Math.floor(Math.min(a[0], b[0]) - demi));
      var x1 = Math.min(N - 1, Math.ceil(Math.max(a[0], b[0]) + demi));
      var y0 = Math.max(0, Math.floor(Math.min(a[1], b[1]) - demi));
      var y1 = Math.min(N - 1, Math.ceil(Math.max(a[1], b[1]) + demi));
      var vx = b[0] - a[0], vy = b[1] - a[1];
      var l2 = vx * vx + vy * vy;
      for (var y = y0; y <= y1; y++) {
        var py = y + 0.5;
        for (var x = x0; x <= x1; x++) {
          var idx = y * N + x;
          if (couvert[idx]) continue;
          var px = x + 0.5;
          // Distance du centre de l'échantillon au segment [a, b]
          var t = l2 ? ((px - a[0]) * vx + (py - a[1]) * vy) / l2 : 0;
          t = t < 0 ? 0 : (t > 1 ? 1 : t);
          var ex = a[0] + t * vx - px, ey = a[1] + t * vy - py;
          if (ex * ex + ey * ey < demi2) couvert[idx] = 1;
        }
      }
    }
  });

  var fond = couleur(PAPIER), encre = couleur(ROUGE);
  var pixels = Buffer.alloc(T * T * 3);
  for (var py2 = 0; py2 < T; py2++) {
    for (var px2 = 0; px2 < T; px2++) {
      var somme = 0;
      for (var sy = 0; sy < S; sy++) {
        var base = (py2 * S + sy) * N + px2 * S;
        for (var sx = 0; sx < S; sx++) somme += couvert[base + sx];
      }
      var alpha = somme / (S * S);
      var o = (py2 * T + px2) * 3;
      for (var c = 0; c < 3; c++) pixels[o + c] = Math.round(fond[c] * (1 - alpha) + encre[c] * alpha);
    }
  }
  return { largeur: T, hauteur: T, pixels: pixels };
}

/* ---------------------------------------------------------------------
   7. Encodage PNG (RGB 8 bits, sans entrelacement), CRC calculé ici
   --------------------------------------------------------------------- */
var TABLE_CRC = (function () {
  var t = new Uint32Array(256);
  for (var n = 0; n < 256; n++) {
    var c = n;
    for (var k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  var c = 0xffffffff;
  for (var i = 0; i < buf.length; i++) c = TABLE_CRC[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}

function bloc(type, donnees) {
  var longueur = Buffer.alloc(4);
  longueur.writeUInt32BE(donnees.length);
  var corps = Buffer.concat([Buffer.from(type, 'ascii'), donnees]);
  var crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(corps));
  return Buffer.concat([longueur, corps, crc]);
}

function png(image) {
  var L = image.largeur, H = image.hauteur;
  var brut = Buffer.alloc(H * (1 + L * 3));
  for (var y = 0; y < H; y++) {
    brut[y * (1 + L * 3)] = 0;   // filtre « aucun » pour chaque ligne
    image.pixels.copy(brut, y * (1 + L * 3) + 1, y * L * 3, (y + 1) * L * 3);
  }
  var entete = Buffer.alloc(13);
  entete.writeUInt32BE(L, 0);
  entete.writeUInt32BE(H, 4);
  entete[8] = 8;    // 8 bits par composante
  entete[9] = 2;    // couleurs RGB
  entete[10] = 0; entete[11] = 0; entete[12] = 0;
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    bloc('IHDR', entete),
    bloc('IDAT', zlib.deflateSync(brut, { level: 9 })),
    bloc('IEND', Buffer.alloc(0))
  ]);
}

/* ---------------------------------------------------------------------
   8. Contrôles : épaisseur des traits, cercle de la version maskable
   --------------------------------------------------------------------- */
var SEUILS = { 144: 2, 32: 1.5 };   // épaisseur minimale en pixels

function controlerMaskable(prep) {
  var rayonMax = 0, c = prep.taille / 2;
  prep.formes.forEach(function (f) {
    polylignes(f).forEach(function (p) {
      var x = p[0] * prep.echelle + prep.dx, y = p[1] * prep.echelle + prep.dy;
      rayonMax = Math.max(rayonMax, Math.hypot(x - c, y - c) + prep.epaisseurPixels / 2);
    });
  });
  return { rayon: rayonMax, limite: RAYON_MASKABLE * prep.taille, ok: rayonMax <= RAYON_MASKABLE * prep.taille };
}

/* ---------------------------------------------------------------------
   9. Planche de mise au point (maquettes seulement) : rendus côte à côte,
   petites tailles agrandies au plus proche voisin pour les examiner.
   --------------------------------------------------------------------- */
function planche(elements, largeur, hauteur) {
  var fond = [200, 200, 200];
  var pixels = Buffer.alloc(largeur * hauteur * 3);
  for (var i = 0; i < largeur * hauteur; i++) { pixels[i * 3] = fond[0]; pixels[i * 3 + 1] = fond[1]; pixels[i * 3 + 2] = fond[2]; }
  elements.forEach(function (e) {
    var im = e.image, z = e.zoom || 1;
    for (var y = 0; y < im.hauteur * z; y++) {
      for (var x = 0; x < im.largeur * z; x++) {
        var X = e.x + x, Y = e.y + y;
        if (X >= largeur || Y >= hauteur) continue;
        var s = (Math.floor(y / z) * im.largeur + Math.floor(x / z)) * 3, d = (Y * largeur + X) * 3;
        pixels[d] = im.pixels[s]; pixels[d + 1] = im.pixels[s + 1]; pixels[d + 2] = im.pixels[s + 2];
      }
    }
  });
  return { largeur: largeur, hauteur: hauteur, pixels: pixels };
}

/* Aperçu de la version maskable : hors du cercle central de 80 %, le fond
   est assombri (ce qu'un lanceur Android peut rogner). */
function apercuMaskable(image) {
  var T = image.largeur, c = T / 2, r = RAYON_MASKABLE * T;
  var px = Buffer.from(image.pixels);
  for (var y = 0; y < T; y++) for (var x = 0; x < T; x++) {
    if (Math.hypot(x + 0.5 - c, y + 0.5 - c) > r) {
      var o = (y * T + x) * 3;
      px[o] = Math.round(px[o] * 0.75); px[o + 1] = Math.round(px[o + 1] * 0.75); px[o + 2] = Math.round(px[o + 2] * 0.75);
    }
  }
  return { largeur: T, hauteur: T, pixels: px };
}

/* ---------------------------------------------------------------------
   10. Production
   --------------------------------------------------------------------- */
/* Utilisé par outils/verifier-application.js : SVG de l'onglet attendu. */
function svgOnglet() { return svg(preparer('simplifiee', 1000, 'icone')); }
module.exports = { svgOnglet: svgOnglet, VARIANTES: VARIANTES, EPAISSEUR: EPAISSEUR };

/* Lancé directement : écrit les fichiers */
if (require.main === module) produire();

function produire() {
  var MAQUETTES = process.argv.indexOf('--maquettes') !== -1;
  var dossier = path.join(RACINE, MAQUETTES ? 'maquettes/icone' : 'icones');
  fs.mkdirSync(dossier, { recursive: true });

  function ecrire(nom, contenu) {
    fs.writeFileSync(path.join(dossier, nom), contenu);
  }

  var erreurs = 0;
  console.log('Pictogramme « Ad altare Dei » — épaisseur du trait : ' + EPAISSEUR + ' unités sur 1000 (version complète)');

  /* Fichiers : nom, variante, taille, cadrage */
  var FICHIERS = MAQUETTES ? [
    ['rendu-512.png', 'complete', 512, 'icone'],
    ['rendu-144.png', 'complete', 144, 'icone'],
    ['rendu-32-complet.png', 'complete', 32, 'icone'],
    ['rendu-32.png', 'simplifiee', 32, 'icone'],
    ['maskable-512.png', 'complete', 512, 'maskable']
  ] : [
    ['icone-512.png', 'complete', 512, 'icone'],
    ['icone-192.png', 'complete', 192, 'icone'],
    ['icone-maskable-512.png', 'complete', 512, 'maskable'],
    ['apple-touch-icon-180.png', 'complete', 180, 'icone'],
    ['icone-32.png', 'simplifiee', 32, 'icone']
  ];

  var images = {};
  FICHIERS.forEach(function (f) {
    var prep = preparer(f[1], f[2], f[3]);
    var image = tracer(prep);
    images[f[0]] = image;
    ecrire(f[0], png(image));
    var ligne = '  ' + f[0] + ' : ' + f[2] + ' px, version ' + f[1] + ', trait de ' + prep.epaisseurPixels.toFixed(2) + ' px';
    var seuil = SEUILS[f[2]];
    if (seuil !== undefined) {
      var ok = prep.epaisseurPixels >= seuil;
      ligne += ' (minimum ' + seuil + ' px : ' + (ok ? 'conforme' : 'TROP FIN') + ')';
      if (!ok && f[1] === (f[2] === 32 ? 'simplifiee' : 'complete')) erreurs++;
    }
    if (f[3] === 'maskable') {
      var m = controlerMaskable(prep);
      ligne += ' ; rayon du dessin ' + m.rayon.toFixed(1) + ' px pour ' + m.limite.toFixed(1) + ' px permis : ' + (m.ok ? 'dans le cercle de 80 %' : 'HORS DU CERCLE');
      if (!m.ok) erreurs++;
    }
    console.log(ligne);
  });

  // Contrôle à 144 px (taille de l'écran d'accueil), même s'il n'y a pas de fichier de cette taille
  var p144 = preparer('complete', 144, 'icone');
  console.log('  (contrôle) 144 px, version complete : trait de ' + p144.epaisseurPixels.toFixed(2) + ' px (minimum 2 px : ' + (p144.epaisseurPixels >= 2 ? 'conforme' : 'TROP FIN') + ')');
  if (p144.epaisseurPixels < 2) erreurs++;

  // SVG : version complète (maquettes) et version simplifiée pour l'onglet
  if (MAQUETTES) {
    ecrire('icone.svg', svg(preparer('complete', 1000, 'icone')));
    ecrire('icone-simplifiee.svg', svg(preparer('simplifiee', 1000, 'icone')));
    ecrire('maskable-apercu.png', png(apercuMaskable(images['maskable-512.png'])));
    // Planche : 512 | 144 et 144 ×2 | 32 complet et simplifié, ×1 et ×8
    var pl = planche([
      { image: images['rendu-512.png'], x: 10, y: 10 },
      { image: images['rendu-144.png'], x: 540, y: 10 },
      { image: images['rendu-144.png'], x: 700, y: 10, zoom: 2 },
      { image: images['rendu-32-complet.png'], x: 540, y: 320 },
      { image: images['rendu-32.png'], x: 590, y: 320 },
      { image: images['rendu-32-complet.png'], x: 540, y: 370, zoom: 8 },
      { image: images['rendu-32.png'], x: 810, y: 370, zoom: 8 }
    ], 1080, 640);
    ecrire('planche.png', png(pl));
    console.log('  icone.svg, icone-simplifiee.svg, maskable-apercu.png, planche.png');
  } else {
    ecrire('icone.svg', svgOnglet());
    console.log('  icone.svg : version simplifiee (onglet)');
  }

  console.log('Fichiers écrits dans ' + path.relative(RACINE, dossier).replace(/\\/g, '/') + '/.');
  if (erreurs) { console.log(erreurs + ' erreur(s).'); process.exitCode = 1; return; }
  console.log('Aucune erreur.');
}
