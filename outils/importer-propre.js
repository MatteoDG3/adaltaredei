/* =========================================================================
   importer-propre.js — Extrait le latin du propre de la base d'import
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :
       node outils/importer-propre.js dimanche-4-avent noel-nuit …
       node outils/importer-propre.js tout      (toutes les messes connues)

   Lit les fichiers latins de Divinum Officium (licence MIT), gardés hors du
   site dans sources/divinum-officium/depot/, et écrit sources/propre/base.json :
       { "<code>": { "<pièce>": { la, reference, titre_la, conclusion } } }
   Ce fichier est la base de la relecture et de la collation ; il n'est pas
   publié. Aucun texte n'est retapé : l'outil applique seulement
     - les renvois (@Fichier:Section) et le nom du saint (N.) ;
     - la graphie du site : « j » → « i », « cœl » → « cæl », espace devant
       ; : ! ?, croix « + », rubrique entre accolades.
   Il prend la forme ordinaire de chaque section (celle de 1960 pour les
   messes ci-dessous) et signale les sections qui ont des variantes.

   MESSES dit, pour chaque code, où lire la messe. Chaque lot y ajoute les
   siennes. « commun » : fichier lu quand la messe n'a pas la section.
   « noms » : le nom du saint au cas voulu par chaque oraison.
   « pieces » : section exacte à lire, quand elle n'est pas l'habituelle.
   « trait » : le chant que la base nomme graduel est un trait.
   « pascal » : section de l'Alléluia du temps pascal.
   « autres » : second texte au choix pour une pièce (communs).
   « composition » : la messe n'a pas de fichier à elle dans la base (messes
   votives…). sources/propre/composition-<lot>.json la compose pièce par
   pièce, ligne par ligne :
       { "<code>": { "<pièce>": { titre_la, conclusion, lignes: [ … ] } } }
     - { "base": "Commune/C11:Introitus", "ligne": 1, "tete": "℣. " } : ligne
       de Divinum Officium qui a le même texte (numéro dans la section) ;
     - { "missel": "…", "tete": "…", "page": 806 } : la base n'a pas ce texte.
       Il vient de la couche de texte du Missel de 1962, accentué et relu sur
       l'image. L'outil compare ses lettres à la couche de texte de cette page
       (sources/outils-relecture/missel-*.txt) et montre chaque écart.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');

var RACINE = path.join(__dirname, '..');
var DEPOT = path.join(RACINE, 'sources/divinum-officium/depot/web/www');
var SORTIE = path.join(RACINE, 'sources/propre/base.json');

var MESSES = {
  'quatre-temps-avent-samedi': { fichier: 'Tempora/Adv3-6', trait: true },
  'dimanche-4-avent': { fichier: 'Tempora/Adv4-0' },
  'noel-nuit': { fichier: 'Sancti/12-25m1', pieces: { communicantes: 'Ordo/Prefationes:C-Nat' } },
  'noel-aurore': { fichier: 'Sancti/12-25m2' },
  'noel-jour': { fichier: 'Sancti/12-25m3', pieces: { communicantes: 'Ordo/Prefationes:C-Nat' } },
  'dimanche-octave-noel': { fichier: 'Tempora/Nat1-0' },
  'careme-1-lundi': { fichier: 'Tempora/Quad1-1' },
  'commun-docteurs': { fichier: 'Commune/C4a', commun: 'Commune/C4', pieces: { trait: 'Commune/C4-1:Tractus' }, pascal: 'Commune/C4a:GradualeP',
    autres: { epitre: 'Commune/C4a:Lectio in 2 loco', secrete: 'Commune/C5a:Secreta', postcommunion: 'Commune/C5a:Postcommunio' } },
  '01-14-saint-hilaire': { fichier: 'Commune/C4a', seulement: ['collecte', 'secrete', 'postcommunion'], noms: { collecte: 'Hilárium', secrete: 'Hilárii', postcommunion: 'Hilárius' } },
  /* Lot 1 (phase 4) */
  '12-21-saint-thomas': { fichier: 'Sancti/12-21', sauf: ['trait'] },
  'vigile-noel': { fichier: 'Sancti/12-24', pieces: { graduel: 'Sancti/12-24s:Graduale' } },
  '12-26-saint-etienne': { fichier: 'Sancti/12-26', sauf: ['trait'] },
  '12-28-saints-innocents': { fichier: 'Sancti/12-28', sauf: ['trait'] },
  'jours-octave-noel': { fichier: 'Tempora/Nat30' },
  'octave-noel': { fichier: 'Sancti/01-01' },
  'sainte-marie-samedi-noel': { fichier: 'Commune/C10b', commun: 'Commune/C11', pieces: { trait: 'Commune/C11:Tractus' } },
  'nom-de-jesus': { fichier: 'Tempora/Nat2-0', sauf: ['trait'] },
  'epiphanie': { fichier: 'Sancti/01-06', pieces: { communicantes: 'Ordo/Prefationes:C-Epi' } },
  'sainte-famille': { fichier: 'Tempora/Epi1-0', sauf: ['trait'] },
  'dimanche-1-epiphanie': { fichier: 'Tempora/Epi1-0a' },
  'bapteme-de-notre-seigneur': { fichier: 'Sancti/01-13' },
  '01-15-saint-paul-ermite': { fichier: 'Sancti/01-15', commun: 'Commune/C5', noms: { collecte: 'Pauli' }, sauf: ['trait'], pieces: { communion: 'Commune/C2p:Communio' } },
  '01-16-saint-marcel': { fichier: 'Sancti/01-16', seulement: ['collecte'] },
  'dimanche-2-epiphanie': { fichier: 'Tempora/Epi2-0' },
  '01-20-saints-fabien-et-sebastien': { fichier: 'Sancti/01-20', commun: 'Commune/C3' },
  '01-21-sainte-agnes': { fichier: 'Sancti/01-21', commun: 'Commune/C6-1' },
  '01-22-saints-vincent-et-anastase': { fichier: 'Sancti/01-22', seulement: ['collecte', 'secrete', 'postcommunion'] },
  '01-23-saint-raymond-de-penafort': { fichier: 'Sancti/01-23', seulement: ['collecte'] },
  'septuagesime': { fichier: 'Tempora/Quadp1-0' },
  '01-25-conversion-saint-paul': { fichier: 'Sancti/01-25',
    pieces: { evangile: 'Commune/C5b:Evangelium', collecte: ['Sancti/01-25:Oratio Pauli', 'Sancti/02-22:Oratio Petri'], secrete: ['Sancti/01-25:Secreta Pauli', 'Sancti/02-22:Secreta Petri'],
      postcommunion: ['Sancti/01-25:Postcommunio Pauli', 'Sancti/02-22:Postcommunio Petri'] } },
  '01-26-saint-polycarpe': { fichier: 'Sancti/01-26', commun: 'Commune/C2-1', noms: { collecte: 'Polycárpi', secrete: 'Polycárpo', postcommunion: 'Polycárpo' } },
  '01-27-saint-jean-chrysostome': { fichier: 'Sancti/01-27', commun: 'Commune/C4a', noms: { secrete: 'Ioánnis Chrysóstomi', postcommunion: 'Ioánnes Chrysóstomus' } },
  '01-28-saint-pierre-nolasque': { fichier: 'Sancti/01-28', seulement: ['collecte'] },
  '01-29-saint-francois-de-sales': { fichier: 'Sancti/01-29', commun: 'Commune/C4a', seulement: ['collecte', 'secrete', 'postcommunion'], noms: { secrete: 'Francísci', postcommunion: 'Francíscus' } },
  /* Communs du lot 1 */
  'commun-souverains-pontifes': { fichier: 'Commune/C4b', trait_depuis: 'Annuntiávi', variante: 'communi Summorum Pontificum', pascal: 'Commune/C4b:GradualeP',
    pieces: { graduel: 'Commune/Coronatio:Graduale' } },
  'commun-plusieurs-martyrs-intret': { fichier: 'Commune/C3' },
  'commun-confesseur-non-pontife-os-iusti': { fichier: 'Commune/C5', pascal: 'Commune/C5:GradualeP' },
  'commun-confesseur-non-pontife-iustus': { fichier: 'Commune/C5-1', commun: 'Commune/C5', pascal: 'Commune/C5-1:GradualeP' }
};
/* Lot 2 (phase 5) : messes votives, Sainte Vierge le samedi, 22 août, 29 septembre */
('sainte-marie-samedi-septuagesime sainte-marie-samedi-pascal sainte-marie-samedi-pentecote votive-trinite votive-anges ' +
 'votive-saint-joseph votive-saints-pierre-et-paul votive-apotres votive-saint-esprit votive-saint-sacrement votive-jesus-christ-pretre ' +
 'votive-sainte-croix votive-passion votive-sacre-coeur votive-epoux votive-vocations votive-propagation-de-la-foi votive-unite-de-l-eglise ' +
 'votive-paix votive-remission-des-peches votive-voyageurs votive-malades votive-toute-necessite 08-22-coeur-immacule-de-marie ' +
 '09-29-saint-michel').split(' ').forEach(function (code) { MESSES[code] = { composition: 'lot2' }; });
// Lot exceptionnel (décembre 2026) : messes des défunts, votives restantes, propre de France
('11-02-defunts-1 11-02-defunts-2 11-02-defunts-3 defunts-obseques defunts-anniversaire ' +
  'defunts-quotidienne votive-election-du-pape votive-couronnement-du-pape ' +
  'votive-anniversaire-de-l-eveque votive-profession-des-religieux ' +
  'votive-profession-des-religieuses votive-garder-les-vocations votive-vocations-religieuses ' +
  'votive-defense-de-l-eglise votive-temps-de-guerre votive-epidemie votive-bonne-mort ' +
  'france-sainte-jeanne-d-arc france-saint-vincent-de-paul france-saint-jean-marie-vianney').split(' ').forEach(function (code) { MESSES[code] = { composition: 'lot-exceptionnel' }; });

/* Pièce du site → section du fichier latin */
var SECTIONS = {
  introit: 'Introitus', collecte: 'Oratio', epitre: 'Lectio', graduel: 'Graduale', trait: 'Tractus',
  sequence: 'Sequentia', evangile: 'Evangelium', offertoire: 'Offertorium', secrete: 'Secreta',
  communion: 'Communio', postcommunion: 'Postcommunio', oraison_sur_peuple: 'Super populum'
};
var CONCLUSIONS = {
  'Per Dominum': 'per-dominum', 'Per eundem': 'per-eundem', 'Per eumdem': 'per-eundem',
  'Qui tecum': 'qui-tecum', 'Qui vivis': 'qui-vivis', 'Per Dominum eiusdem': 'per-dominum-eiusdem'
};

/* Mots que la base écrit sans accent, ou avec un accent de trop : l'accent est
   remis partout. C'est la convention du site : tout mot de trois syllabes ou
   plus porte son accent, même sur une capitale, où le Missel ne l'imprime pas. */
var ACCENTS = {};
('Ádiuva Ánima Apóstoli Apostolórum Ángelus Ángeli Ángelo Ángelis Ángelos Éxcita Éxiit Ítaque Inítium Ómnia ómnia ópera bráchium ' +
 'beáti Cǽsare confráctum dédimus desérto diébus eléctum fácie fáciens família famílias fílium fúerit Galilǽa grátia habéret ' +
 'importúne ióta Ioánnem Iudǽam iustítiam Léctio lúceat magístros obtíneat Dómini Dóminus pastóres prǽside regiónis sacerdótum ' +
 'salutáre secúndum vítia vocátur').split(' ').forEach(function (m) { ACCENTS[sansAccent(m)] = m; });
ACCENTS.Ephraim = 'Ephraïm';
function sansAccent(m) { return m.normalize('NFD').replace(/[\u0301]/g, ''); }

/* ---- Lecture des fichiers ---- */
var avertissements = [];
function lireFichier(nom) {
  var chemins = ['missa/Latin/', 'horas/Latin/'].map(function (d) { return path.join(DEPOT, d + nom + '.txt'); });
  return chemins.filter(fs.existsSync).map(function (c) { return fs.readFileSync(c, 'utf8').replace(/\r\n/g, '\n'); });
}
/* Contenu d'une section : première occurrence sans condition */
var VARIANTE = '';   /* section voulue en priorité : « [Introitus] (communi Summorum Pontificum) » */
function section(fichier, nom, profondeur) {
  if ((profondeur || 0) > 6) throw new Error('renvois en boucle : ' + fichier + ':' + nom);
  var textes = lireFichier(fichier), trouve = null;
  textes.some(function (t) {
    var tous = t.split(/^(?=\[)/m), blocs = [];
    if (VARIANTE) blocs = tous.filter(function (b) { return b.indexOf('[' + nom + '] (' + VARIANTE + ')') === 0; });
    if (!blocs.length) blocs = tous.filter(function (b) { return b.indexOf('[' + nom + ']\n') === 0 || b.indexOf('[' + nom + '] (') === 0 && !VARIANTE; });
    if (blocs.length > 1 || (blocs[0] && /^\(/m.test(blocs[0]))) avertissements.push(fichier + ' : variantes de [' + nom + '], à contrôler');
    if (blocs.length) trouve = blocs[0].replace(/^\[[^\n]*\n/, '').trim();
    return trouve !== null;
  });
  if (trouve === null) return null;
  /* Les variantes suivent la forme ordinaire, après une ligne « (… ) » */
  trouve = trouve.split(/^\((?:sed|rubrica|si|deinde)[^\n]*\)\s*$/m)[0].trim();
  /* Renvoi : @Fichier, @Fichier:Section, @:Section (même fichier), suivi
     au besoin d'une substitution :s/avant/après/ (nom du saint) */
  var r = /^@([^:\n]*)(?::([^:\n]*))?(?::s\/([^\/\n]*)\/([^\/\n]*)\/)?$/m.exec(trouve);
  if (r && trouve === r[0]) {
    var lu = section(r[1] || fichier, r[2] || nom, (profondeur || 0) + 1);
    return r[3] && lu ? lu.replace(new RegExp(r[3]), r[4]) : lu;
  }
  return trouve;
}

/* ---- Graphie du site ---- */
function graphie(s) {
  return s.replace(/j/g, 'i').replace(/J/g, 'I')
    .replace(/([Cc])(?:œ|oe)l/g, '$1æl').replace(/([Pp])œnit/g, '$1ænit')
    .replace(/\(Hic genufléctitur\)|\(Hic genuflectitur\)/g, '({Hic genuflectitur})')
    .replace(/\((Allelúia(?:, allelúia)?)\.\)/g, '({T. P.} $1.)')
    .replace(/[A-Za-zÀ-ÿŒœǼǽ]+/g, function (m) {
      var nu = sansAccent(m);
      return Object.prototype.hasOwnProperty.call(ACCENTS, nu) && (m === nu || m === 'fámilia' || m === 'háberet') ? ACCENTS[nu] : m;
    })
    .replace(/\+\+/g, '+').replace(/¶/g, '')
    .replace(/\s*([;:!?])/g, ' $1').replace(/[ \t]+/g, ' ').trim();
}

function finir(ligne) { return /[.!?})]$/.test(ligne) ? ligne : ligne.replace(/,?$/, '.'); }

/* Lignes d'une section : références (!…), conclusion ($…), textes */
function analyser(brut) {
  var p = { refs: [], lignes: [], conclusion: '', titre: '' };
  brut.split('\n').forEach(function (l) {
    l = l.trim();
    if (!l || l === '_') return;
    if (l.charAt(0) === '!') { p.refs.push(l.slice(1).trim()); p.lignes.push({ ref: l.slice(1).trim() }); return; }
    if (l.charAt(0) === '$') { p.conclusion = CONCLUSIONS[l.slice(1).replace(/\.$/, '')] || ''; return; }
    if (l.charAt(0) === '&') { p.lignes.push({ gloria: true }); return; }
    p.lignes.push({ la: graphie(l.replace(/^v\. /, '').replace(/^V\. /, '℣. ')) });
  });
  return p;
}

/* ---- Messe composée ligne par ligne (« composition ») ---- */
var compositions = {}, couche = null;
/* Lettres seules, pour comparer un extrait à la couche de texte (sans accents ni ponctuation) */
function lettres(s) {
  return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\{[^}]*\}/g, '').replace(/œ/g, 'æ').replace(/Œ/g, 'æ')
    .toLowerCase().replace(/ae/g, 'æ').replace(/[^a-zæ]/g, '');
}
/* Ligne d'une section de la base, dans la graphie du site */
function ligneBase(reference, numero) {
  var brut = section(reference.split(':')[0], reference.split(':')[1]);
  var lignes = brut ? analyser(brut).lignes.filter(function (l) { return l.la; }) : [];
  if (!lignes[numero - 1]) throw new Error('ligne absente de la base : ' + reference + ' ligne ' + numero);
  return lignes[numero - 1].la.replace(/^℣\. /, '')
    .replace(/a[eé](?=[a-z]*)/g, function (d, i, t) { return /[Ii]sra$|[Nn]athána$|[Mm][ií]cha$|[Rr][aá]pha$/.test(t.slice(0, i + 1)) ? d : (d === 'ae' ? 'æ' : 'ǽ'); });
}
/* Écarts de lettres entre un extrait et la page du Missel (0 si les lettres y sont toutes) */
function controlerExtrait(texte, page, ou) {
  if (!couche) couche = ['gauche', 'droite'].map(function (c) {
    var f = path.join(RACINE, 'sources/outils-relecture/missel-' + c + '.txt');
    return fs.existsSync(f) ? lettres(fs.readFileSync(f, 'utf8')) : '';
  });
  var t = lettres(texte);
  if (!couche[0] || couche.some(function (c) { return c.indexOf(t) !== -1; })) return;
  /* Plus longs morceaux trouvés à la suite : ce qui reste entre eux est à voir sur l'image */
  var i = 0, manques = [];
  while (i < t.length) {
    var g = 0, d = t.length - i;
    while (g < d) { var m = Math.ceil((g + d) / 2); if (couche.some(function (c) { return c.indexOf(t.substr(i, m)) !== -1; })) g = m; else d = m - 1; }
    if (i + g >= t.length) break;
    manques.push(t.slice(Math.max(0, i + g - 12), i + g) + '[' + t.substr(i + g, 6) + ']');
    i += Math.max(g, 1);
  }
  extraitsAVoir.push(ou + ' (p. ' + page + ') : ' + manques.join(' ; '));
}
var extraitsAVoir = [];
function composer(code, lot) {
  if (!compositions[lot]) compositions[lot] = JSON.parse(fs.readFileSync(path.join(RACINE, 'sources/propre/composition-' + lot + '.json'), 'utf8'));
  var c = compositions[lot][code], r = {};
  if (!c) throw new Error('messe absente de composition-' + lot + '.json : ' + code);
  Object.keys(c).forEach(function (chemin) {
    var p = c[chemin], o = {};
    o.la = p.lignes.map(function (l) {
      if (l.missel) controlerExtrait(l.missel, l.page, code + ' / ' + chemin);
      return (l.tete || '') + (l.missel || ligneBase(l.base, l.ligne));
    }).join('\n');
    if (p.titre_la) o.titre_la = p.titre_la;
    if (p.conclusion) o.conclusion = p.conclusion;
    /* « temps_pascal.alleluia », « collecte.autres.0 » : rangement dans la messe */
    var cles = chemin.split('.'), dans = r;
    cles.slice(0, -1).forEach(function (k) { dans = dans[k] = dans[k] || (k === 'autres' ? [] : {}); });
    dans[cles[cles.length - 1]] = o;
  });
  return r;
}

function importer(code) {
  var m = MESSES[code], r = {};
  if (!m) throw new Error('messe inconnue : ' + code + ' (à ajouter dans MESSES)');
  if (m.composition) { VARIANTE = ''; return composer(code, m.composition); }
  VARIANTE = m.variante || '';
  function lire(piece, sec) {
    var propre = m.pieces && m.pieces[piece];
    /* plusieurs sections à la suite (oraison suivie d'une autre sous une seule conclusion) */
    if (Array.isArray(propre)) return propre.map(function (x, i) {
      var t = section(x.split(':')[0], x.split(':')[1]);
      return i < propre.length - 1 ? t.replace(/^\$.*$/m, '').trim() : t;
    }).join('\n');
    if (propre) return section(propre.split(':')[0], propre.split(':')[1]);
    var t = section(m.fichier, sec);
    return t === null && m.commun ? section(m.commun, sec) : t;
  }
  function simple(brut, nom) {
    var p = analyser(brut);
    var o = { la: p.lignes.filter(function (l) { return l.la; }).map(function (l) { return l.la; }).join('\n') };
    if (nom) o.la = o.la.replace(/\bN\./, nom);
    if (p.refs.length) o.reference = p.refs.join(' ; ');
    if (p.conclusion) o.conclusion = p.conclusion;
    return o;
  }
  /* Lecture : la première ligne est l'annonce (« Léctio Isaíæ Prophétæ ») */
  function lecture(brut) {
    var l = brut.split('\n'), o = simple(l.slice(1).join('\n'));
    o.titre_la = graphie(l[0]).replace(/\s*\+\s*/g, ' ').replace(/\.$/, '') + '.';
    return o;
  }
  /* Graduel, Alléluia et trait, réunis dans la même section */
  function chants(brut, dans) {
    var parts = { graduel: [], alleluia: [], trait: [] }, refs = { graduel: [], alleluia: [], trait: [] }, ou = 'graduel';
    analyser(brut).lignes.forEach(function (l) {
      if (l.ref === 'Tractus') { ou = 'trait'; return; }
      if (l.ref) { refs[ou].push(l.ref); return; }
      var a = /^(.*?)\s*(Allelúia, allelúia[.,]?)$/.exec(l.la);
      if (a) { if (a[1]) parts[ou].push(parts[ou].length && !/^℣/.test(a[1]) ? '℣. ' + a[1] : a[1]); ou = 'alleluia'; parts.alleluia.push('Allelúia, allelúia.'); return; }
      /* la base omet parfois le signe ℣. d'un verset, ou son point final */
      parts[ou].push(finir(parts[ou].length && !/^℣/.test(l.la) ? '℣. ' + l.la : l.la));
    });
    if (m.trait) { parts.trait = parts.graduel; refs.trait = refs.graduel; parts.graduel = []; }
    Object.keys(parts).forEach(function (k) {
      if (!parts[k].length) return;
      dans[k] = { la: parts[k].join('\n') };
      if (refs[k].length) dans[k].reference = refs[k].join(' ; ');
    });
  }

  Object.keys(SECTIONS).forEach(function (piece) {
    if (m.seulement && m.seulement.indexOf(piece) === -1 && !(piece === 'graduel' && m.seulement.indexOf('alleluia') > -1)) return;
    if (m.sauf && m.sauf.indexOf(piece) > -1) return;
    var brut = lire(piece, SECTIONS[piece]);
    if (!brut) return;
    if (piece === 'graduel') { chants(brut, r); return; }
    if (piece === 'epitre' || piece === 'evangile') { r[piece] = lecture(brut); return; }
    if (piece === 'introit') {
      /* antienne, psaume, Glória Patri ; la reprise de l'antienne n'est pas recopiée */
      var p = analyser(brut), t = p.lignes.filter(function (l) { return l.la; });
      r.introit = { la: finir(t[0].la) + '\nPs. ' + finir(t[1].la) + '\n℣. Glória Patri.', reference: p.refs.join(' ; ') };
      return;
    }
    /* Section « Tractus » qui reprend d'abord le graduel : seulement le trait */
    if (piece === 'trait' && /^!Tractus$/m.test(brut)) brut = brut.split(/^!Tractus$/m)[1].trim();
    if (piece === 'oraison_sur_peuple') {
      brut = brut.split('\n').filter(function (l) { return !/Orémus|Humiliáte/.test(l) && !/^!Oratio/.test(l); }).join('\n');
    }
    r[piece] = simple(brut, m.noms && m.noms[piece]);
  });
  /* Section « Tractus » qui reprend d'abord le graduel sans marque « !Tractus » (Commune/C3, C5) :
     on retire les lignes du graduel ; « trait_depuis » donne le début du trait quand le graduel
     repris n'est pas celui de la messe (Commune/C4b). On garde la seule référence du trait. */
  if (r.trait) {
    var lt = r.trait.la.split('\n'), debut = 0, sansV = function (t) { return t.replace(/^℣\. /, ''); };
    if (m.trait_depuis) {
      lt.forEach(function (l, k) { if (!debut && sansV(l).indexOf(m.trait_depuis) === 0) debut = k; });
    } else if (r.graduel) {
      var lg = r.graduel.la.split('\n');
      if (lg.every(function (l, k) { return lt[k] !== undefined && sansV(lt[k]) === sansV(l); })) debut = lg.length;
    }
    if (debut > 0) {
      r.trait.la = lt.slice(debut).join('\n').replace(/^℣\. /, '');
      if (r.trait.reference) r.trait.reference = r.trait.reference.split(' ; ').pop();
    }
  }
  /* Leçons qui précèdent l'épître (Quatre-Temps) */
  for (var i = 1; i <= 5; i++) {
    var lec = section(m.fichier, 'LectioL' + i);
    if (!lec) break;
    var o = {}, h = lec.split(/^!Hymnus$/m);
    o.lecon = lecture(h[0]);
    if (h[1]) o.hymne = simple(h[1]);
    var g = section(m.fichier, 'GradualeL' + i);
    if (g) { var t = m.trait; m.trait = false; chants(g, o); m.trait = t; }
    o.oraison = simple(section(m.fichier, 'OratioL' + i));
    (r.lectures = r.lectures || []).push(o);
  }
  if (m.pieces && m.pieces.communicantes) r.communicantes = simple(lire('communicantes'));
  if (m.pascal) {
    var q = {};
    chants(section(m.pascal.split(':')[0], m.pascal.split(':')[1]), q);
    r.temps_pascal = { alleluia: q.alleluia };
  }
  Object.keys(m.autres || {}).forEach(function (piece) {
    var brut = section(m.autres[piece].split(':')[0], m.autres[piece].split(':')[1]);
    r[piece].autres = [piece === 'epitre' ? lecture(brut) : simple(brut)];
  });
  return r;
}

module.exports = { importer: importer, MESSES: MESSES, section: section, analyser: analyser, ligneBase: ligneBase };

if (require.main === module) {
  if (!fs.existsSync(DEPOT)) {
    console.log('Base d’import absente (sources/divinum-officium/) : elle n’est pas publiée avec le site.');
    process.exit(0);
  }
  var codes = process.argv.slice(2);
  if (!codes.length) { console.log('Donner un ou plusieurs codes de messe, ou « tout ».'); process.exit(1); }
  if (codes[0] === 'tout') codes = Object.keys(MESSES);
  var base = fs.existsSync(SORTIE) ? JSON.parse(fs.readFileSync(SORTIE, 'utf8')) : {};
  codes.forEach(function (c) { base[c] = importer(c); console.log(c + ' : ' + Object.keys(base[c]).join(', ')); });
  if (!fs.existsSync(path.dirname(SORTIE))) fs.mkdirSync(path.dirname(SORTIE), { recursive: true });
  fs.writeFileSync(SORTIE, JSON.stringify(base, null, 1) + '\n');
  avertissements.filter(function (a, i, t) { return t.indexOf(a) === i; }).forEach(function (a) { console.log('À contrôler : ' + a); });
  extraitsAVoir.forEach(function (e) { console.log('Extrait du Missel, lettres absentes de la couche de texte (à voir sur l’image) : ' + e); });
  console.log('Écrit : sources/propre/base.json');
}
