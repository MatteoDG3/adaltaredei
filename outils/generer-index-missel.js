/* =========================================================================
   generer-index-missel.js — Index du Missel pour l'Ordo de l'accueil
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :   node outils/generer-index-missel.js
   Écrit js/ordo/index-missel.js (MISSEL_INDEX) : les codes et les titres
   des messes du propre en ligne, et les codes des préfaces en ligne. Rien
   d'autre : aucun texte liturgique ne va sur l'accueil. L'Ordo n'affiche un
   lien que si son entrée figure dans cet index.
   Les fichiers de données sont lus dans l'ordre où missel.html les charge.
   À relancer après tout ajout au propre ou aux préfaces ;
   outils/verifier-missel.js signale un index périmé.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');

var RACINE = path.join(__dirname, '..');
var SORTIE = 'js/ordo/index-missel.js';

/* Exécute les fichiers de données de missel.html (js/donnees-missel/) et
   renvoie leurs variables globales. */
function chargerDonnees() {
  var html = fs.readFileSync(path.join(RACINE, 'missel.html'), 'utf8');
  var contexte = {};
  vm.createContext(contexte);
  var re = /<script src="(js\/donnees-missel\/[^"]+)"><\/script>/g, m;
  while ((m = re.exec(html))) {
    /* « var X = » au niveau du fichier devient une propriété du contexte */
    vm.runInContext(fs.readFileSync(path.join(RACINE, m[1]), 'utf8'), contexte, { filename: m[1] });
  }
  return contexte;
}

/* Texte du fichier produit, à partir des données */
function construire() {
  var d = chargerDonnees();
  var propres = {};
  (d.MISSEL_PROPRE || []).forEach(function (g) {
    g.messes.forEach(function (messe) { propres[messe.code] = messe.titre_fr; });
  });
  var prefaces = (d.MISSEL_PREFACES || []).map(function (p) { return p.id; });

  var lignes = Object.keys(propres).map(function (code) {
    return '    ' + JSON.stringify(code) + ': ' + JSON.stringify(propres[code]);
  });
  return '/* =========================================================================\n' +
    '   index-missel.js — Messes et préfaces en ligne dans le Missel\n' +
    '   -------------------------------------------------------------------------\n' +
    '   PRODUIT PAR node outils/generer-index-missel.js : ne pas modifier à la\n' +
    '   main. Codes et titres seulement ; l\'Ordo de l\'accueil s\'en sert pour\n' +
    '   lier la messe du jour (missel.html#propre-<code>) et la préface\n' +
    '   (missel.html#ordinaire-preface-<code>).\n' +
    '   ========================================================================= */\n\n' +
    'var MISSEL_INDEX = {\n' +
    '  propres: {\n' + lignes.join(',\n') + '\n  },\n' +
    '  prefaces: ' + JSON.stringify(prefaces).replace(/,/g, ', ') + '\n' +
    '};\n';
}

module.exports = { construire: construire, SORTIE: SORTIE, chargerDonnees: chargerDonnees };

if (require.main === module) {
  var texte = construire();
  fs.writeFileSync(path.join(RACINE, SORTIE), texte, 'utf8');
  var nb = (texte.match(/^    "/gm) || []).length;
  console.log('Index écrit : ' + SORTIE + ' (' + nb + ' messes, ' + Buffer.byteLength(texte, 'utf8') + ' octets).');
}
