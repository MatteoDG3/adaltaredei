/* =========================================================================
   musicxml-vers-abc.js — Conversion d'une édition MusicXML en ABC
   -------------------------------------------------------------------------
   Outil de préparation des partitions polyphoniques
   (.claude/rules/polyphonie.md) : il lit le fichier MusicXML d'une édition
   (décompressé du .mxl, dans references/, jamais publié) et écrit l'ABC
   à recopier dans js/polyphonie/<section>.js, avec un rapport des cas
   qu'il n'a pas su traiter. Rien n'est ajouté à l'édition : notes, durées,
   liaisons, paroles, points d'orgue et indications écrites (« Andante »)
   sont repris tels quels ; aucune nuance, aucun tempo n'est inventé.

   Emploi :
     node outils/musicxml-vers-abc.js <fichier.musicxml> <réglages.json>
   Réglages (JSON) :
     {
       "titre": "…", "compositeur": "…", "tempo": "1/4=80",
       "parLigne": 4,                       // mesures par ligne de l'ABC
       "voix": [                            // dans l'ordre des portées
         { "id": "S", "nom": "Soprano", "cle": "treble",  "partie": "P1", "ligne": "haut" },
         { "id": "A", "nom": "Alto",    "cle": "treble",  "partie": "P1", "ligne": "bas" },
         …
       ]
     }
   « textesIgnores » : débuts des textes de l'édition à ne pas reprendre
   au-dessus des notes (titre, auteur saisis comme indications) ;
   « paroles » : id de la voix de la même portée dont les paroles sont
   reprises (texte imprimé une fois entre les portées) ;
   « corrections » : voir corriger() ;
   « ligne » : une portée qui porte deux voix (calques ou accords de
   MusicXML) est partagée par la hauteur des notes : à chaque instant, la
   note la plus haute va à la voix « haut », la plus basse à la voix
   « bas » ; une note seule va à la voix libre (celle dont la note
   précédente est finie), et, si les deux sont libres, d'après son calque
   (1 : haut, 2 : bas) ; un unisson écrit une fois va aux deux voix. Une
   voix seule sur sa portée : « ligne » absent.
   ========================================================================= */

'use strict';

var fs = require('fs');

/* ---------------------------------------------------------------------
   XML : analyse minimale (éléments, attributs, texte), sans DTD
   --------------------------------------------------------------------- */
function entites(t) {
  return t.replace(/&#x([0-9a-f]+);/gi, function (m, h) { return String.fromCodePoint(parseInt(h, 16)); })
    .replace(/&#(\d+);/g, function (m, d) { return String.fromCodePoint(Number(d)); })
    .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
}

function analyserXml(texte) {
  texte = texte.replace(/<\?[\s\S]*?\?>/g, '').replace(/<!--[\s\S]*?-->/g, '').replace(/<!DOCTYPE[\s\S]*?>/i, '');
  var racine = { nom: '#racine', attrs: {}, enfants: [], texte: '' };
  var pile = [racine];
  var motif = /<(\/?)([A-Za-z_][\w.:-]*)((?:\s+[\w.:-]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>|([^<]+)/g;
  var m;
  while ((m = motif.exec(texte))) {
    var haut = pile[pile.length - 1];
    if (m[5] !== undefined) { haut.texte += entites(m[5]); continue; }
    if (m[1]) { pile.pop(); continue; }
    var el = { nom: m[2], attrs: {}, enfants: [], texte: '' };
    m[3].replace(/([\w.:-]+)\s*=\s*(?:"([^"]*)"|'([^']*)')/g, function (t, k, v1, v2) { el.attrs[k] = entites(v1 !== undefined ? v1 : v2); });
    haut.enfants.push(el);
    if (!m[4]) pile.push(el);
  }
  return racine;
}
function enfant(el, nom) { return el && el.enfants.filter(function (e) { return e.nom === nom; })[0] || null; }
function enfants(el, nom) { return el ? el.enfants.filter(function (e) { return e.nom === nom; }) : []; }
function valeur(el, chemin) {
  var e = el;
  chemin.split('/').forEach(function (n) { e = enfant(e, n); });
  return e ? e.texte.trim() : null;
}

/* ---------------------------------------------------------------------
   Lecture des notes d'une partie, à leur instant (en divisions)
   --------------------------------------------------------------------- */
function lirePartie(partie, rapport, ignores) {
  var divisions = 1, cle = 0, mesure = { battements: 4, unite: 4 };
  var mesures = [];
  enfants(partie, 'measure').forEach(function (m, im) {
    var t = 0, debut = 0, notes = [], textes = [];
    var duree = 0;
    var dernierDebut = 0;
    m.enfants.forEach(function (e) {
      if (e.nom === 'attributes') {
        if (valeur(e, 'divisions')) divisions = Number(valeur(e, 'divisions'));
        if (valeur(e, 'key/fifths') !== null) cle = Number(valeur(e, 'key/fifths'));
        if (valeur(e, 'time/beats')) mesure = { battements: Number(valeur(e, 'time/beats')), unite: Number(valeur(e, 'time/beat-type')) };
      } else if (e.nom === 'backup') {
        t -= Number(valeur(e, 'duration'));
      } else if (e.nom === 'forward') {
        t += Number(valeur(e, 'duration'));
      } else if (e.nom === 'direction') {
        enfants(enfant(e, 'direction-type') ? e : null, 'direction-type').forEach(function (dt) {
          enfants(dt, 'words').forEach(function (w) {
            var ignore = ignores.some(function (x) { return w.texte.trim().indexOf(x) === 0; });
            if (w.texte.trim() && !ignore) textes.push({ instant: t, texte: w.texte.trim(), dessus: e.attrs.placement !== 'below' });
          });
        });
      } else if (e.nom === 'note') {
        if (enfant(e, 'grace')) { rapport.push('mesure ' + (im + 1) + ' : petite note ignorée'); return; }
        var accord = !!enfant(e, 'chord');
        var d = Number(valeur(e, 'duration') || 0);
        var debutNote = accord ? dernierDebut : t;
        var n = {
          instant: debutNote, duree: d,
          calque: Number(valeur(e, 'voice') || 1),
          silence: !!enfant(e, 'rest'),
          hauteur: null, pas: null, alteration: 0, octave: 0,
          lieeAvant: false, lieeApres: false,
          syllabe: null, syllabique: null,
          pointOrgue: false
        };
        if (!n.silence) {
          n.pas = valeur(e, 'pitch/step');
          n.alteration = Number(valeur(e, 'pitch/alter') || 0);
          n.octave = Number(valeur(e, 'pitch/octave'));
          n.hauteur = 12 * (n.octave + 1) + { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[n.pas] + n.alteration;
        }
        enfants(e, 'tie').forEach(function (ti) {
          if (ti.attrs.type === 'start') n.lieeApres = true;
          if (ti.attrs.type === 'stop') n.lieeAvant = true;
        });
        var not = enfant(e, 'notations');
        if (not && enfant(not, 'fermata')) n.pointOrgue = true;
        var lyr = enfants(e, 'lyric').filter(function (l) { return !l.attrs.number || l.attrs.number === '1'; })[0];
        if (lyr && valeur(lyr, 'text') !== null) {
          n.syllabe = enfants(lyr, 'text').map(function (x) { return x.texte; }).join('');
          n.syllabique = valeur(lyr, 'syllabic') || 'single';
          // Trait d'union écrit dans le texte (« sa- ») : syllabe suivie d'une autre
          if (/-\s*$/.test(n.syllabe)) {
            n.syllabe = n.syllabe.replace(/-\s*$/, '');
            n.syllabique = n.syllabique === 'end' || n.syllabique === 'middle' ? 'middle' : 'begin';
          }
        }
        notes.push(n);
        if (!accord) { dernierDebut = t; t += d; }
        duree = Math.max(duree, t);
      }
    });
    mesures.push({ notes: notes, textes: textes, divisions: divisions, cle: cle, mesure: mesure, longueur: duree });
  });
  return mesures;
}

/* ---------------------------------------------------------------------
   Partage d'une portée en deux voix (haut, bas)
   --------------------------------------------------------------------- */
function partager(mesures, rapport, nomPartie) {
  return mesures.map(function (m, im) {
    var lignes = { haut: [], bas: [] };
    var libre = { haut: 0, bas: 0 };
    var ou = nomPartie + ', mesure ' + (im + 1);
    var instants = [];
    m.notes.forEach(function (n) { if (instants.indexOf(n.instant) === -1) instants.push(n.instant); });
    instants.sort(function (a, b) { return a - b; });
    function donner(l, n, t) { lignes[l].push(n); libre[l] = t + n.duree; }
    // Prochaine note (ou silence) qui commence après t
    function suivant(t) {
      var x = instants.filter(function (i) { return i > t; });
      return x.length ? x[0] : Infinity;
    }
    instants.forEach(function (t) {
      var groupe = m.notes.filter(function (n) { return n.instant === t; });
      var sons = groupe.filter(function (n) { return !n.silence; }).sort(function (a, b) { return b.hauteur - a.hauteur; });
      var silences = groupe.filter(function (n) { return n.silence; });
      var libres = ['haut', 'bas'].filter(function (l) { return libre[l] <= t; });
      // Syllabe et point d'orgue d'un accord : la syllabe va à la voix haute,
      // le point d'orgue aux deux voix
      var syl = groupe.filter(function (n) { return n.syllabe !== null; })[0];
      var orgue = groupe.some(function (n) { return n.pointOrgue; });
      if (sons.length >= 2) {
        if (sons.length > 2) rapport.push(ou + ' : ' + sons.length + ' notes au même instant, les deux extrêmes gardées');
        if (libres.length < 2) rapport.push(ou + ' : deux notes alors qu’une voix tient encore la sienne');
        var h = sons[0], b = sons[sons.length - 1];
        if (syl && syl !== h) { h.syllabe = syl.syllabe; h.syllabique = syl.syllabique; syl.syllabe = null; syl.syllabique = null; }
        if (orgue) { h.pointOrgue = true; b.pointOrgue = true; }
        donner('haut', h, t); donner('bas', b, t);
      } else if (sons.length === 1) {
        var n = sons[0];
        if (libres.length === 2) {
          // Une seule note, les deux voix libres et rien d'autre avant sa fin :
          // unisson écrit une fois, pour les deux voix
          if (silences.length === 0 && suivant(t) >= t + n.duree) {
            donner('haut', n, t); donner('bas', copie(n), t);
            lignes.bas[lignes.bas.length - 1].pointOrgue = n.pointOrgue;
          } else donner(n.calque === 2 ? 'bas' : 'haut', n, t);
        } else if (libres.length === 1) donner(libres[0], n, t);
        else rapport.push(ou + ' : note sans voix libre');
      }
      silences.forEach(function (z) {
        var encore = ['haut', 'bas'].filter(function (l) { return libre[l] <= t; });
        if (!encore.length) return;
        if (sons.length === 0 && silences.length === 1 && encore.length === 2) {
          // Silence écrit une fois pour les deux voix
          donner('haut', z, t); donner('bas', copie(z), t);
          return;
        }
        var l = z.calque === 2 ? 'bas' : 'haut';
        if (encore.indexOf(l) === -1) l = encore[0];
        donner(l, z, t);
      });
    });
    return lignes;
  });
}
function copie(n) { var c = {}; Object.keys(n).forEach(function (k) { c[k] = n[k]; }); c.syllabe = null; c.syllabique = null; return c; }

/* ---------------------------------------------------------------------
   Écriture ABC d'une voix
   --------------------------------------------------------------------- */
var PAS_CLE = ['F', 'C', 'G', 'D', 'A', 'E', 'B'];
function alterationsCle(quintes) {
  var a = {};
  'CDEFGAB'.split('').forEach(function (p) { a[p] = 0; });
  for (var i = 0; i < Math.abs(quintes); i++) {
    if (quintes > 0) a[PAS_CLE[i]] = 1; else a[PAS_CLE[6 - i]] = -1;
  }
  return a;
}
function nomCle(quintes) {
  return ['Cb', 'Gb', 'Db', 'Ab', 'Eb', 'Bb', 'F', 'C', 'G', 'D', 'A', 'E', 'B', 'F#', 'C#'][quintes + 7];
}
function longueur(duree, divisions) {
  // L:1/4 : une noire = 1
  var num = duree, den = divisions;
  var pgcd = function (a, b) { return b ? pgcd(b, a % b) : a; };
  var g = pgcd(num, den); num /= g; den /= g;
  if (den === 1) return num === 1 ? '' : String(num);
  if (num === 1) return den === 2 ? '/' : '/' + den;
  return num + '/' + den;
}
function hauteurAbc(n) {
  var o = n.octave;
  if (o >= 5) return n.pas.toLowerCase() + "'".repeat(o - 5);
  return n.pas + ','.repeat(4 - o);
}

function ecrireVoix(mesures, rapport, nom) {
  var lignesMesures = [];
  var syllabeAvant = false;
  mesures.forEach(function (m, im) {
    var cleA = alterationsCle(m.cle);
    var etat = {};
    var t = 0, jetons = [], paroles = [];
    var attendu = m.longueur || m.mesure.battements * m.divisions * 4 / m.mesure.unite;
    var notes = m.notes.slice().sort(function (a, b) { return a.instant - b.instant; });
    var textes = m.textes.slice();
    notes.forEach(function (n) {
      if (n.instant > t) {
        rapport.push(nom + ', mesure ' + (im + 1) + ' : vide comblé par un silence');
        jetons.push('z' + longueur(n.instant - t, m.divisions)); t = n.instant;
      }
      if (n.instant < t) { rapport.push(nom + ', mesure ' + (im + 1) + ' : notes qui se chevauchent'); return; }
      var avant = '';
      textes = textes.filter(function (x) {
        if (x.instant <= n.instant) { avant += '"' + (x.dessus ? '^' : '_') + x.texte.replace(/"/g, '') + '"'; return false; }
        return true;
      });
      if (n.pointOrgue) avant += '!fermata!';
      var j;
      if (n.silence) j = 'z';
      else {
        var k = n.pas + n.octave;
        var courante = etat[k] !== undefined ? etat[k] : cleA[n.pas];
        var acc = '';
        if (n.alteration !== courante) {
          acc = { '-2': '__', '-1': '_', '0': '=', '1': '^', '2': '^^' }[String(n.alteration)];
          etat[k] = n.alteration;
        }
        j = acc + hauteurAbc(n);
      }
      jetons.push(avant + j + longueur(n.duree, m.divisions) + (n.lieeApres && !n.silence ? '-' : ''));
      t += n.duree;
      if (!n.silence) {
        if (n.syllabe !== null) {
          var s = n.syllabe.replace(/[-_*~|\\]/g, ' ').trim().replace(/\s+/g, '~');
          paroles.push(s + (n.syllabique === 'begin' || n.syllabique === 'middle' ? '-' : ''));
          syllabeAvant = true;
        } else paroles.push(syllabeAvant ? '_' : '*');
      }
    });
    if (t < attendu) {
      rapport.push(nom + ', mesure ' + (im + 1) + ' : fin comblée par un silence');
      jetons.push('z' + longueur(attendu - t, m.divisions));
    }
    if (t > attendu) rapport.push(nom + ', mesure ' + (im + 1) + ' : plus longue que la mesure');
    lignesMesures.push({ musique: jetons.join(' '), paroles: paroles });
  });
  return lignesMesures;
}

/* ---------------------------------------------------------------------
   Programme
   --------------------------------------------------------------------- */
/* Corrections d'erreurs de saisie de l'édition, constatées sur la source
   imprimée (réglages « corrections ») :
   notes : { partie, mesure, calque, rang, instant } — rang : 1 pour la
     première note de ce calque dans la mesure ; instant en divisions ;
   syllabes : { partie, mesure, texte, nouveau, syllabique } */
function corriger(parties, c) {
  (c.notes || []).forEach(function (x) {
    var n = parties[x.partie][x.mesure - 1].notes.filter(function (y) { return y.calque === x.calque; })[x.rang - 1];
    if (!n) throw new Error('correction introuvable : ' + JSON.stringify(x));
    n.instant = x.instant;
  });
  (c.syllabes || []).forEach(function (x) {
    var n = parties[x.partie][x.mesure - 1].notes.filter(function (y) { return y.syllabe === x.texte; })[0];
    if (!n) throw new Error('correction introuvable : ' + JSON.stringify(x));
    if (x.nouveau !== undefined) n.syllabe = x.nouveau;
    if (x.syllabique) n.syllabique = x.syllabique;
  });
}

/* Paroles d'une voix reprises d'une autre de la même portée (texte imprimé
   une fois entre les portées) : une note reçoit la syllabe de la note de la
   voix modèle qui commence au même instant ; les autres notes prolongent la
   syllabe précédente. Les syllabes sans note correspondante sont signalées. */
function recopierParoles(mesures, modele, nom, rapport) {
  if (!modele) throw new Error(nom + ' : voix modèle des paroles absente ou placée après');
  mesures.forEach(function (m, im) {
    var siennes = m.notes.filter(function (n) { return !n.silence; });
    var copies = siennes.map(copie);
    modele[im].notes.forEach(function (s) {
      if (s.silence || s.syllabe === null) return;
      var i = siennes.map(function (n) { return n.instant; }).indexOf(s.instant);
      if (i === -1 || siennes[i].lieeAvant) {
        rapport.push(nom + ', mesure ' + (im + 1) + ' : syllabe « ' + s.syllabe + ' » sans note propre');
        return;
      }
      copies[i].syllabe = s.syllabe; copies[i].syllabique = s.syllabique;
    });
    // Une syllabe déjà portée par la voix elle-même est gardée
    copies.forEach(function (c, i) {
      if (siennes[i].syllabe !== null) { c.syllabe = siennes[i].syllabe; c.syllabique = siennes[i].syllabique; }
    });
    var j = 0;
    m.notes = m.notes.map(function (n) { return n.silence ? n : copies[j++]; });
  });
}

function convertir(xml, reglages) {
  var rapport = [];
  var doc = analyserXml(xml);
  var score = enfant(doc, 'score-partwise');
  if (!score) throw new Error('score-partwise absent (seul ce format est lu)');
  var parties = {};
  enfants(score, 'part').forEach(function (p) { parties[p.attrs.id] = lirePartie(p, rapport, reglages.textesIgnores || []); });
  corriger(parties, reglages.corrections || {});
  var parVoix = {};
  var partages = {};
  var parLigne = reglages.parLigne || 4;
  var premiere = null;
  var blocs = reglages.voix.map(function (v) {
    var mesures = parties[v.partie];
    if (!mesures) throw new Error('partie ' + v.partie + ' absente');
    premiere = premiere || mesures[0];
    var siennes;
    if (v.ligne) {
      if (!partages[v.partie]) partages[v.partie] = partager(mesures, rapport, v.partie);
      siennes = mesures.map(function (m, i) {
        var c = {}; Object.keys(m).forEach(function (k) { c[k] = m[k]; });
        c.notes = partages[v.partie][i][v.ligne];
        c.textes = v.ligne === 'haut' ? m.textes : [];
        return c;
      });
    } else siennes = mesures;
    if (v.paroles) recopierParoles(siennes, parVoix[v.paroles], v.id, rapport);
    parVoix[v.id] = siennes;
    var lm = ecrireVoix(siennes, rapport, v.id);
    var sortie = ['V:' + v.id + ' clef=' + v.cle + ' name="' + v.nom + '"'];
    for (var i = 0; i < lm.length; i += parLigne) {
      var tranche = lm.slice(i, i + parLigne);
      var fin = i + parLigne >= lm.length;
      sortie.push(tranche.map(function (x) { return x.musique; }).join(' | ') + (fin ? ' |]' : ' |'));
      var p = [].concat.apply([], tranche.map(function (x) { return x.paroles; }));
      if (p.some(function (x) { return x !== '_' && x !== '*'; })) sortie.push('w: ' + p.join(' ').replace(/- /g, '-'));
    }
    return sortie.join('\n');
  });
  var m0 = premiere;
  var entete = [
    'X:1',
    'T:' + reglages.titre,
    'C:' + reglages.compositeur,
    'M:' + m0.mesure.battements + '/' + m0.mesure.unite,
    'L:1/4',
    'Q:' + reglages.tempo
  ];
  if (reglages.voix.length > 1) entete.push('%%score ' + (reglages.score || '[' + reglages.voix.map(function (v) { return v.id; }).join(' ') + ']'));
  entete.push('K:' + nomCle(m0.cle));
  return { abc: entete.concat(blocs).join('\n'), rapport: rapport };
}

if (require.main === module) {
  if (process.argv.length < 4) {
    console.log('Emploi : node outils/musicxml-vers-abc.js <fichier.musicxml> <réglages.json>');
    process.exit(1);
  }
  var r = convertir(fs.readFileSync(process.argv[2], 'utf8'), JSON.parse(fs.readFileSync(process.argv[3], 'utf8')));
  console.log(r.abc);
  if (r.rapport.length) {
    console.error('\nRapport :');
    r.rapport.forEach(function (x) { console.error('  - ' + x); });
  }
}

module.exports = { convertir: convertir, analyserXml: analyserXml };
