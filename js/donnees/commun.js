/* =========================================================================
   commun.js — Données communes à toutes les messes
   -------------------------------------------------------------------------
   Ce fichier définit la variable globale DONNEES_COMMUN :
     - niveaux   : étiquettes de fiabilité d'une action ;
     - voix      : niveaux de voix du clergé ;
     - roles     : catalogue de tous les rôles (nom, latin, groupe, abréviation) ;
     - parties   : toutes les parties possibles d'une cérémonie, dans l'ordre ;
     - positions : lieux du plan du chœur, avec leurs coordonnées (x, y) ;
     - glossaire : définitions des termes techniques ;
     - reponses  : réponses latines des servants, avec leur traduction.

   Conventions d'écriture dans les textes :
     *texte*            → en italique (latin) ;
     [[cle]]            → lien vers le terme « cle » du glossaire ;
     [[cle|texte]]      → idem, en affichant « texte ».
   Apostrophe : on utilise l'apostrophe typographique ’ pour ne pas
   avoir à échapper les guillemets simples du JavaScript.
   ========================================================================= */

var DONNEES_COMMUN = {

  /* ---------------------------------------------------------------------
     Niveaux de fiabilité d'une action (petite étiquette de couleur)
     --------------------------------------------------------------------- */
  niveaux: {
    rubrique: { libelle: 'rubrique', explication: 'Prescrit par les rubriques ou décrit comme la règle par les cérémoniaux.' },
    usage: { libelle: 'usage courant', explication: 'Pratique répandue, facultative ou coutumière : elle varie d’un lieu à l’autre.' },
    verifier: { libelle: 'à vérifier', explication: 'Aucun texte trouvé, ou textes en désaccord : à faire confirmer par un cérémoniaire (voir A_VERIFIER.md).' }
  },

  /* ---------------------------------------------------------------------
     Niveaux de voix du clergé
     --------------------------------------------------------------------- */
  voix: {
    chante: 'chanté',
    haute: 'voix haute',
    elevee: 'voix légèrement élevée',
    moyenne: 'voix moyenne',
    basse: 'voix basse',
    secret: 'en secret'
  },

  /* ---------------------------------------------------------------------
     Catalogue des rôles. « groupe » : clerge ou servants.
     « abrev » : lettres affichées dans le cercle du plan du chœur.
     --------------------------------------------------------------------- */
  roles: {
    'celebrant':               { nom: 'Célébrant', latin: 'Sacerdos celebrans', groupe: 'clerge', abrev: 'C' },
    'diacre':                  { nom: 'Diacre', latin: 'Diaconus', groupe: 'clerge', abrev: 'D' },
    'sous-diacre':             { nom: 'Sous-diacre', latin: 'Subdiaconus', groupe: 'clerge', abrev: 'SD' },
    'eveque':                  { nom: 'Évêque diocésain', latin: 'Episcopus', groupe: 'clerge', abrev: 'Év' },
    'pretre-assistant':        { nom: 'Prêtre assistant', latin: 'Presbyter assistens', groupe: 'clerge', abrev: 'PA' },
    'diacre-assistant-1':      { nom: 'Premier diacre assistant', latin: 'Diaconus assistens', groupe: 'clerge', abrev: 'DA1' },
    'diacre-assistant-2':      { nom: 'Second diacre assistant', latin: 'Diaconus assistens', groupe: 'clerge', abrev: 'DA2' },
    'sous-diacre-porte-croix': { nom: 'Sous-diacre porte-croix', latin: 'Subdiaconus crucifer', groupe: 'clerge', abrev: 'SDC' },

    'servant':          { nom: 'Servant', latin: 'Minister', groupe: 'servants', abrev: 'S' },
    'servant-1':        { nom: 'Premier servant', latin: 'Minister', groupe: 'servants', abrev: 'S1' },
    'servant-2':        { nom: 'Second servant', latin: 'Minister', groupe: 'servants', abrev: 'S2' },
    'chapelain':        { nom: 'Chapelain de l’évêque', latin: 'Capellanus', groupe: 'servants', abrev: 'Ch' },
    'ceremoniaire':     { nom: 'Cérémoniaire', latin: 'Caeremoniarius', groupe: 'servants', abrev: 'Cér' },
    'ceremoniaire-2':   { nom: 'Second cérémoniaire', latin: 'Caeremoniarius secundus', groupe: 'servants', abrev: 'Cé2' },
    'thuriferaire':     { nom: 'Thuriféraire', latin: 'Thuriferarius', groupe: 'servants', abrev: 'Th' },
    'naviculaire':      { nom: 'Naviculaire', latin: 'Navicularius', groupe: 'servants', abrev: 'N' },
    'acolyte-1':        { nom: 'Premier acolyte', latin: 'Acolythus', groupe: 'servants', abrev: 'A1' },
    'acolyte-2':        { nom: 'Second acolyte', latin: 'Acolythus', groupe: 'servants', abrev: 'A2' },
    'porte-flambeau-1': { nom: 'Porte-flambeau 1', latin: '', groupe: 'servants', abrev: 'F1' },
    'porte-flambeau-2': { nom: 'Porte-flambeau 2', latin: '', groupe: 'servants', abrev: 'F2' },
    'porte-flambeau-3': { nom: 'Porte-flambeau 3', latin: '', groupe: 'servants', abrev: 'F3' },
    'porte-flambeau-4': { nom: 'Porte-flambeau 4', latin: '', groupe: 'servants', abrev: 'F4' },
    'porte-flambeau-5': { nom: 'Porte-flambeau 5', latin: '', groupe: 'servants', abrev: 'F5' },
    'porte-flambeau-6': { nom: 'Porte-flambeau 6', latin: '', groupe: 'servants', abrev: 'F6' },
    'porte-flambeau-7': { nom: 'Porte-flambeau 7', latin: '', groupe: 'servants', abrev: 'F7' },
    'porte-flambeau-8': { nom: 'Porte-flambeau 8', latin: '', groupe: 'servants', abrev: 'F8' },
    'crucifere':        { nom: 'Crucifère', latin: 'Crucifer', groupe: 'servants', abrev: 'Cx' },
    'porte-livre':      { nom: 'Porte-livre', latin: 'Minister de libro', groupe: 'servants', abrev: 'L' },
    'porte-bougeoir':   { nom: 'Porte-bougeoir', latin: 'Minister de candela', groupe: 'servants', abrev: 'B' },
    'caudataire':       { nom: 'Caudataire', latin: 'Caudatarius', groupe: 'servants', abrev: 'Cau' },
    'porte-mitre':      { nom: 'Porte-mitre', latin: 'Minister de mitra', groupe: 'servants', abrev: 'M' },
    'porte-crosse':     { nom: 'Porte-crosse', latin: 'Minister de baculo', groupe: 'servants', abrev: 'Cs' },
    'porte-gremial':    { nom: 'Porte-grémial', latin: 'Minister de gremiali', groupe: 'servants', abrev: 'G' },
    'lavabo':           { nom: 'Servant du lavabo', latin: '', groupe: 'servants', abrev: 'Lav' }
  },

  /* ---------------------------------------------------------------------
     Parties de la cérémonie, dans l'ordre. Chaque type de messe choisit
     celles qu'il emploie (voir basse.js, champ « parties »).
     « note » : remarque affichée en tête de la partie, pour tous les rôles.
     --------------------------------------------------------------------- */
  parties: [
    { id: 'sacristie-avant', titre: 'À la sacristie, avant la messe' },
    { id: 'entree', titre: 'Entrée et arrivée à l’autel' },
    { id: 'habillement-trone', titre: 'Habillement de l’évêque au trône', note: 'Messe pontificale seulement : l’évêque se revêt au trône des ornements pontificaux.' },
    { id: 'prieres-bas', titre: 'Prières au bas de l’autel' },
    { id: 'introit-kyrie', titre: 'Introït et Kyrie' },
    { id: 'gloria', titre: 'Gloria', note: 'Seulement si la messe du jour comporte le Gloria.' },
    { id: 'collecte', titre: 'Collecte' },
    { id: 'epitre', titre: 'Épître, graduel, alléluia ou trait' },
    { id: 'evangile', titre: 'Évangile' },
    { id: 'credo', titre: 'Credo', note: 'Seulement si la messe du jour comporte le Credo.' },
    { id: 'offertoire', titre: 'Offertoire' },
    { id: 'lavabo', titre: 'Lavabo et Orate, fratres' },
    { id: 'preface-sanctus', titre: 'Secrète, préface et Sanctus' },
    { id: 'canon-avant', titre: 'Canon, jusqu’à la consécration' },
    { id: 'consecration', titre: 'Consécration et élévations' },
    { id: 'canon-fin', titre: 'Canon, après la consécration' },
    { id: 'pater-agnus', titre: 'Pater, fraction et Agnus Dei' },
    { id: 'communion-pretre', titre: 'Communion du célébrant' },
    { id: 'communion-fideles', titre: 'Communion des fidèles', note: 'Seulement s’il y a des communiants. Le Confiteor, le *Misereatur* et l’*Indulgentiam* qui la précèdent, supprimés en 1960, restent d’usage courant, notamment dans la plupart des paroisses de France.' },
    { id: 'ablutions', titre: 'Purification et ablutions' },
    { id: 'postcommunion', titre: 'Communion (antienne) et postcommunion' },
    { id: 'renvoi-benediction', titre: 'Ite, missa est et bénédiction' },
    { id: 'dernier-evangile', titre: 'Dernier évangile', note: 'Omis certains jours prévus par les rubriques (par exemple à la troisième messe de Noël, dont l’évangile est déjà ce prologue).' },
    { id: 'prieres-apres', titre: 'Prières après la messe basse', note: 'Prières prescrites par le Saint-Siège après la messe basse (dites « prières léonines »), en vigueur en 1962, supprimées en 1965. On peut les omettre après : une messe basse qui tient lieu de messe solennelle (conventuelle, capitulaire) ; une messe basse célébrée avec une certaine solennité (première communion, communion générale, mariage, confirmation, ordination, profession religieuse) ; une messe suivie immédiatement d’une fonction sacrée ou d’un exercice pieux (salut du Saint-Sacrement, absoute) ; une messe où une homélie a été prononcée ; une messe dialoguée, mais seulement les dimanches et les grandes fêtes.' },
    { id: 'retour-sacristie', titre: 'Retour à la sacristie' }
  ],

  /* ---------------------------------------------------------------------
     Positions du plan du chœur. Vue de dessus, autel en haut,
     côté Évangile à gauche, côté Épître à droite (vu depuis la nef).
     Coordonnées dans un repère de 400 × 520 (voir plan-choeur.js).
     --------------------------------------------------------------------- */
  positions: {
    'sacristie':               { nom: 'Sacristie', x: 370, y: 14 },
    'milieu-marchepied':       { nom: 'Marchepied, au milieu de l’autel', x: 200, y: 80 },
    'coin-epitre-marchepied':  { nom: 'Marchepied, au coin de l’Épître', x: 258, y: 80 },
    'coin-evangile-marchepied':{ nom: 'Marchepied, au coin de l’Évangile', x: 142, y: 80 },
    'marchepied-droite':       { nom: 'Bord du marchepied, à droite du célébrant, un peu en arrière', x: 228, y: 94 },
    'marchepied-gauche':       { nom: 'Bord du marchepied, à gauche du célébrant, un peu en arrière', x: 172, y: 94 },
    'bas-milieu':              { nom: 'Au bas des marches, au milieu, *in plano*', x: 200, y: 140 },
    'bas-evangile':            { nom: '*In plano*, à gauche du célébrant, un peu en arrière', x: 172, y: 150 },
    'bas-epitre':              { nom: '*In plano*, à droite du célébrant, un peu en arrière', x: 228, y: 150 },
    'marche-inf-evangile':     { nom: 'Marche inférieure, côté Évangile', x: 112, y: 117 },
    'marche-inf-epitre':       { nom: 'Marche inférieure, côté Épître', x: 288, y: 117 },
    'bas-cote-evangile':       { nom: 'Au bas des marches, côté Évangile, *in plano*', x: 104, y: 142 },
    'bas-cote-epitre':         { nom: 'Au bas des marches, côté Épître, *in plano*', x: 296, y: 142 },
    'coin-epitre-marches':     { nom: 'Coin de l’Épître, sur les marches, face au célébrant', x: 302, y: 100 },
    'coin-evangile-marches':   { nom: 'Coin de l’Évangile, sur les marches, face au célébrant', x: 98, y: 100 },
    'credence':                { nom: 'Crédence', x: 360, y: 86 },
    'banquette':               { nom: 'Banquette (siège du célébrant)', x: 357, y: 205 },
    'pres-banquette':          { nom: 'Debout près de la banquette, à droite du célébrant assis', x: 318, y: 214 },
    'banquette-acolyte-1':     { nom: 'Près de la banquette, du côté de l’autel (place du premier acolyte)', x: 318, y: 176 },
    'banquette-acolyte-2':     { nom: 'Près de la banquette, du côté de la nef (place du second acolyte)', x: 318, y: 250 },
    'banc-servants':           { nom: 'Banc des servants, côté Épître, entre la crédence et la banquette', x: 362, y: 142 },
    'flambeaux-evangile':      { nom: '*In plano*, devant l’autel, côté Évangile (ligne des flambeaux)', x: 150, y: 176 },
    'flambeaux-epitre':        { nom: '*In plano*, devant l’autel, côté Épître (ligne des flambeaux)', x: 250, y: 176 },
    'flambeaux-evangile-2':    { nom: '*In plano*, devant l’autel, côté Évangile, 2e flambeau à partir du milieu', x: 120, y: 182 },
    'flambeaux-epitre-2':      { nom: '*In plano*, devant l’autel, côté Épître, 2e flambeau à partir du milieu', x: 280, y: 182 },
    'flambeaux-evangile-3':    { nom: '*In plano*, devant l’autel, côté Évangile, 3e flambeau à partir du milieu', x: 90, y: 188 },
    'flambeaux-epitre-3':      { nom: '*In plano*, devant l’autel, côté Épître, 3e flambeau à partir du milieu', x: 310, y: 188 },
    'flambeaux-evangile-4':    { nom: '*In plano*, devant l’autel, côté Évangile, 4e flambeau à partir du milieu', x: 60, y: 194 },
    'flambeaux-epitre-4':      { nom: '*In plano*, devant l’autel, côté Épître, 4e flambeau à partir du milieu', x: 340, y: 194 },
    'prie-dieu':               { nom: 'Prie-Dieu de l’évêque, devant l’autel, légèrement côté Épître', x: 227, y: 262 },
    'pres-prie-dieu':          { nom: 'Près du prie-Dieu de l’évêque, un peu en arrière', x: 262, y: 282 },
    'siege-eveque':            { nom: 'Siège de l’évêque, à la première place du chœur, côté Évangile', x: 37, y: 297 },
    'derriere-milieu-marche':  { nom: 'Sur la marche sous le marchepied, au milieu, derrière le célébrant (*in gradu*)', x: 200, y: 104 },
    'derriere-milieu-plano':   { nom: '*In plano*, au milieu, derrière le diacre', x: 200, y: 162 },
    'derriere-epitre-marche':  { nom: 'Sur la marche sous le marchepied, côté Épître, derrière le célébrant', x: 258, y: 104 },
    'derriere-epitre-plano':   { nom: '*In plano*, côté Épître, derrière le diacre (lieu de l’épître)', x: 258, y: 162 },
    'lieu-evangile':           { nom: '*In plano*, côté Évangile, face au nord liturgique (lieu de l’évangile chanté)', x: 120, y: 172 },
    'banquette-droite':        { nom: 'Banquette, à droite du célébrant (place du diacre, du côté de l’autel)', x: 357, y: 180 },
    'banquette-gauche':        { nom: 'Banquette, à gauche du célébrant (place du sous-diacre, du côté de la nef)', x: 357, y: 230 },
    'pres-siege-eveque':       { nom: 'Près du siège de l’évêque, un peu en arrière', x: 76, y: 326 },
    'trone':                   { nom: 'Trône de l’évêque, côté Évangile', x: 40, y: 200 },
    'trone-diacre-1':          { nom: 'Au trône, à la droite de l’évêque (premier diacre assistant)', x: 40, y: 228 },
    'trone-diacre-2':          { nom: 'Au trône, à la gauche de l’évêque (second diacre assistant)', x: 40, y: 172 },
    'trone-pretre-assistant':  { nom: 'Tabouret du prêtre assistant, près du trône, à la droite de l’évêque', x: 80, y: 228 },
    'devant-trone':            { nom: 'Devant le trône, au pied de ses marches, face à l’évêque', x: 88, y: 200 },
    'devant-trone-bougeoir':  { nom: 'Devant le trône, à la droite du porte-livre (porte-bougeoir)', x: 92, y: 178 },
    'pres-trone':             { nom: 'Près du trône, du côté de la nef (premier cérémoniaire)', x: 72, y: 256 },
    'ceremoniaire-trone':      { nom: 'Près du trône, à la gauche de l’évêque, en avant du second diacre assistant (premier cérémoniaire, messe pontificale)', x: 84, y: 158 },
    'pres-trone-est':         { nom: 'Près du trône, à l’écart, du côté de l’autel (caudataire)', x: 68, y: 150 },
    'pres-trone-gauche':      { nom: 'Près du trône, à la gauche de l’évêque (porte-livre)', x: 40, y: 144 },
    'pres-trone-droite':      { nom: 'Près du trône, à la droite de l’évêque (porte-bougeoir)', x: 40, y: 258 },
    'bas-ecart-evangile':     { nom: 'Au bas de l’autel, à l’écart du côté de l’Évangile (caudataire)', x: 66, y: 120 },
    'bas-gauche-eveque':       { nom: 'Au bas des marches, à la gauche de l’évêque (célébrant aux prières dites avec l’évêque ; prêtre assistant à la messe pontificale)', x: 172, y: 138 },
    'bas-droite-eveque':       { nom: 'Au bas des marches, à la droite de l’évêque (prêtre assistant ; diacre à la messe pontificale)', x: 228, y: 138 },
    'arriere-eveque-droite':   { nom: '*In plano*, derrière l’évêque, à sa droite (premier diacre assistant)', x: 218, y: 160 },
    'arriere-eveque-gauche':   { nom: '*In plano*, derrière l’évêque, à sa gauche (second diacre assistant)', x: 194, y: 166 },
    'arriere-celebrant-diacre':{ nom: '*In plano*, derrière le célébrant (diacre, prières dites avec l’évêque)', x: 160, y: 162 },
    'arriere-celebrant-sous-diacre': { nom: '*In plano*, derrière le diacre (sous-diacre, prières dites avec l’évêque)', x: 140, y: 172 },
    'arriere-celebrant-milieu':{ nom: '*In plano*, entre le diacre et le sous-diacre (célébrant, après *Indulgentiam*, prières dites avec l’évêque)', x: 150, y: 168 },
    'cote-eveque-droite':      { nom: 'Au bas des marches, au côté droit de l’évêque (premier diacre assistant, fin des prières au bas de l’autel)', x: 214, y: 141 },
    'cote-eveque-gauche':      { nom: 'Au bas des marches, au côté gauche de l’évêque (second diacre assistant, fin des prières au bas de l’autel)', x: 186, y: 141 },
    'rail-extremite-evangile': { nom: 'Extrémité du rail de communion, côté Évangile', x: 26, y: 428 },
    'rail-extremite-epitre':   { nom: 'Extrémité du rail de communion, côté Épître', x: 374, y: 428 },
    'rail-communion':         { nom: 'Rail de communion', x: 200, y: 428 },
    'bas-pretre-assistant':    { nom: 'Au bas des marches, côté Épître (prêtre assistant à l’arrivée, messe pontificale)', x: 262, y: 132 },
    'livre-pretre-assistant':  { nom: 'Marchepied, à la gauche de l’évêque, au missel (prêtre assistant, messe pontificale)', x: 150, y: 102 },
    'croix-sous-diacre':       { nom: 'Côté Évangile, près du support où la croix de procession est posée (sous-diacre porte-croix)', x: 60, y: 70 },
    'bas-sous-diacre-pontificale': { nom: 'Au bas des marches, côté Évangile, à la gauche du prêtre assistant (sous-diacre, messe pontificale)', x: 140, y: 146 },
    'trone-marche-droite':     { nom: 'Sur la marche du trône, à la droite de l’évêque (diacre qui le revêt)', x: 64, y: 214 },
    'trone-marche-gauche':     { nom: 'Sur la marche du trône, à la gauche de l’évêque (sous-diacre qui le revêt)', x: 64, y: 186 },
    'mitre-trone':             { nom: 'Près du trône, derrière le premier diacre assistant (porte-mitre)', x: 12, y: 240 },
    'crosse-trone':            { nom: 'Près du trône, derrière le premier diacre assistant (porte-crosse)', x: 12, y: 268 },
    'mitre-bas':               { nom: '*In plano*, derrière les diacres assistants (porte-mitre)', x: 188, y: 198 },
    'crosse-bas':              { nom: '*In plano*, derrière les diacres assistants (porte-crosse)', x: 212, y: 198 },
    'mitre-autel':             { nom: 'Côté Épître, derrière les diacres assistants (porte-mitre, quand l’évêque est à l’autel)', x: 326, y: 152 },
    'crosse-autel':            { nom: 'Côté Épître, derrière les diacres assistants (porte-crosse, quand l’évêque est à l’autel)', x: 342, y: 126 },
    'gremial-trone':           { nom: 'Près du trône, derrière les diacres assistants (porte-grémial)', x: 12, y: 200 },
    'bougeoir-autel':          { nom: 'Marchepied, au missel, à la gauche du prêtre assistant (porte-bougeoir)', x: 124, y: 90 },
    'nef':                     { nom: 'Nef', x: 200, y: 492 },
    // Aspersion : le célébrant descend l'allée tourné vers le fond de l'église ;
    // sa droite est donc du côté Évangile du plan, sa gauche du côté Épître.
    'nef-droite-celebrant':    { nom: 'Nef, à la droite du célébrant (aspersion des fidèles)', x: 176, y: 492 },
    'nef-gauche-celebrant':    { nom: 'Nef, à la gauche du célébrant (aspersion des fidèles)', x: 224, y: 492 }
  },

  /* ---------------------------------------------------------------------
     Glossaire. Clé sans accents ; « terme » est le mot affiché en titre.
     --------------------------------------------------------------------- */
  glossaire: {
    'ablutions': { terme: 'Ablutions', definition: 'Après la communion, vin puis vin et eau versés par le servant sur les doigts du célébrant, au-dessus du calice, au coin de l’Épître ; le célébrant les consomme.' },
    'amict': { terme: 'Amict', definition: 'Linge rectangulaire que le prêtre pose sur le cou et les épaules avant l’aube. Il en baise la croix en le prenant.' },
    'aube': { terme: 'Aube', definition: 'Longue tunique de lin blanc, serrée à la taille par le cordon.' },
    'banquette': { terme: 'Banquette', definition: 'Siège du célébrant et de ses ministres, du côté de l’Épître (en latin *sedilia*).' },
    'benitier': { terme: 'Bénitier (portatif)', definition: 'Petit seau de métal muni d’une anse, rempli d’eau bénite, dans lequel trempe l’aspersoir ; on le porte à l’aspersion (en latin *vas aquae benedictae*).' },
    'barrette': { terme: 'Barrette', definition: 'Bonnet carré à trois cornes que le clergé porte en marchant et lorsqu’il est assis ; violette pour l’évêque.' },
    'bourse': { terme: 'Bourse', definition: 'Étui carré, de la couleur des ornements, qui contient le corporal plié et se pose sur le calice voilé.' },
    'burettes': { terme: 'Burettes', definition: 'Deux petits vases contenant le vin et l’eau de la messe, posés sur la crédence.' },
    'calotte': { terme: 'Calotte', definition: 'Petit bonnet rond (en italien *zucchetto*) ; violet pour l’évêque.' },
    'canon': { terme: 'Canon', definition: 'Partie centrale et invariable de la messe, du *Te igitur* au *Per omnia saecula saeculorum* qui précède le Pater ; elle est dite en secret.' },
    'canons-autel': { terme: 'Canons d’autel', definition: 'Trois tableaux posés sur l’autel (au milieu, côté Épître, côté Évangile) qui portent des prières que le prêtre dit sans le missel, dont le prologue de saint Jean au côté de l’Évangile. On dit aussi « cartons d’autel » ; en latin *tabellae secretarum*.' },
    'chandeliers-acolytes': { terme: 'Chandeliers des acolytes', definition: 'Deux chandeliers à pied, portant chacun un cierge, que les acolytes portent en procession et à l’évangile des messes solennelles ; le reste du temps, ils sont posés sur la crédence.' },
    'chape': { terme: 'Chape', definition: 'Grand manteau liturgique ouvert sur le devant, retenu par une agrafe ; le prêtre la porte notamment pour l’aspersion, à la place de la chasuble.' },
    'chasuble': { terme: 'Chasuble', definition: 'Vêtement extérieur du prêtre pour la messe, de la couleur liturgique du jour.' },
    'ciboire': { terme: 'Ciboire', definition: 'Vase sacré fermé d’un couvercle, qui contient les hosties consacrées pour la communion des fidèles et se garde au tabernacle.' },
    'clochette': { terme: 'Clochette', definition: 'Sonnette que le servant agite au Sanctus et aux élévations (rubrique) ; d’autres sonneries (Hanc igitur, Domine, non sum dignus) relèvent de l’usage.' },
    'coin-epitre': { terme: 'Coin de l’Épître', definition: 'Extrémité droite de l’autel (vue depuis la nef), où se lisent l’introït, les oraisons et l’épître.' },
    'coin-evangile': { terme: 'Coin de l’Évangile', definition: 'Extrémité gauche de l’autel (vue depuis la nef), où se lit l’évangile.' },
    'cordon': { terme: 'Cordon', definition: 'Ceinture de corde qui serre l’aube à la taille et retient les extrémités de l’étole.' },
    'corporal': { terme: 'Corporal', definition: 'Linge carré, plié en neuf, déplié au milieu de l’autel ; on y pose l’hostie et le calice.' },
    'cote-epitre': { terme: 'Côté de l’Épître', definition: 'Côté droit du chœur, vu depuis la nef. La crédence et la banquette s’y trouvent d’ordinaire.' },
    'cote-evangile': { terme: 'Côté de l’Évangile', definition: 'Côté gauche du chœur, vu depuis la nef. Le trône de l’évêque s’y dresse.' },
    'dalmatique': { terme: 'Dalmatique', definition: 'Vêtement extérieur du diacre, à manches courtes et larges, de la couleur du jour ; il se porte sur l’aube et l’étole.' },
    'croix-procession': { terme: 'Croix de procession', definition: 'Crucifix monté sur une longue hampe, porté en tête des processions par le crucifère ; pendant la messe, il est posé dans un support, près de la crédence ou au fond du chœur.' },
    'credence': { terme: 'Crédence', definition: 'Petite table couverte d’une nappe, du côté de l’Épître, où l’on prépare les burettes, le bassin du lavabo, le manuterge et ce qui sert à la messe.' },
    'ductus': { terme: 'Ductus (coup d’encensoir)', definition: 'Mouvement de l’encensoir vers la personne ou l’objet encensé. Coup simple : un seul balancement ; coup double : deux balancements successifs.' },
    'epistolier': { terme: 'Épistolier', definition: 'Livre des épîtres, sur lequel le sous-diacre chante l’épître à la messe solennelle ; à défaut, un second missel.' },
    'evangeliaire': { terme: 'Évangéliaire', definition: 'Livre des évangiles, que le diacre pose sur l’autel puis sur lequel il chante l’évangile à la messe solennelle ; à défaut, un second missel.' },
    'encensoir': { terme: 'Encensoir', definition: 'Vase suspendu à des chaînes, contenant des charbons sur lesquels on met l’encens.' },
    'etole': { terme: 'Étole', definition: 'Longue bande d’étoffe de la couleur du jour, portée sur le cou ; le prêtre la croise sur la poitrine à la messe.' },
    'flambeau': { terme: 'Flambeau', definition: 'Grand cierge (ou torche) porté à la main sur un manche, que les porte-flambeaux tiennent à genoux devant l’autel pendant la consécration (en latin *intorticium*).' },
    'genuflexion': { terme: 'Génuflexion simple', definition: 'Le genou droit touche terre près du talon gauche, le corps droit, puis on se relève aussitôt. Due au Saint-Sacrement au tabernacle et, pour les servants, à la croix de l’autel.' },
    'genuflexion-double': { terme: 'Génuflexion double', definition: 'On pose les deux genoux à terre, on s’incline médiocrement, puis on se relève. Due au Saint-Sacrement exposé.' },
    'goupillon': { terme: 'Goupillon (aspersoir)', definition: 'Instrument qui sert à asperger d’eau bénite ; on le trempe dans le bénitier que tient le porte-bénitier.' },
    'inclination-mediocre': { terme: 'Inclination médiocre', definition: 'Inclination de la tête et des épaules, plus marquée que l’inclination de tête, moins que l’inclination profonde.' },
    'inclination-profonde': { terme: 'Inclination profonde', definition: 'Inclination du corps telle que les mains pourraient toucher les genoux. Due à la croix de l’autel par le célébrant quand le Saint-Sacrement n’est pas au tabernacle, et à l’évêque.' },
    'inclination-tete': { terme: 'Inclination de tête', definition: 'Simple inclination de la tête, aux noms de Jésus et de Marie, au Gloria Patri, à Oremus, et pour saluer.' },
    'instrument-paix': { terme: 'Instrument de paix', definition: 'Petite plaque de métal ornée d’une image sainte, que le célébrant baise et que l’on porte à baiser à l’évêque (en latin *instrumentum pacis* ; on dit aussi « osculatoire »).' },
    'manipule': { terme: 'Manipule', definition: 'Bande d’étoffe de la couleur du jour, portée sur l’avant-bras gauche du prêtre à la messe ; jamais avec la chape.' },
    'manuterge': { terme: 'Manuterge', definition: 'Petit linge avec lequel le célébrant s’essuie les doigts au lavabo.' },
    'marchepied': { terme: 'Marchepied', definition: 'Plate-forme en haut des marches, devant l’autel, où se tient le célébrant (en latin *suppedaneum*).' },
    'missel': { terme: 'Missel', definition: 'Livre de la messe, posé sur un pupitre ou un coussin, au coin de l’Épître puis au coin de l’Évangile.' },
    'mozette': { terme: 'Mozette', definition: 'Courte pèlerine boutonnée sur le devant, que l’évêque porte sur le rochet dans son diocèse.' },
    'navette': { terme: 'Navette', definition: 'Petit vase en forme de nacelle qui contient l’encens, avec sa cuiller.' },
    'pale': { terme: 'Pale', definition: 'Carton carré recouvert de lin, posé sur le calice.' },
    'patene': { terme: 'Patène', definition: 'Petit plat de métal doré sur lequel repose l’hostie du célébrant.' },
    'plateau-communion': { terme: 'Plateau de communion', definition: 'Plateau de métal doré, souvent muni d’un manche, que le servant tient sous le menton des communiants pour recueillir les parcelles éventuelles. À ne pas confondre avec la [[patene|patène]] du calice, qui peut toutefois en tenir lieu s’il n’y en a pas.' },
    'in-plano': { terme: 'In plano', definition: 'Littéralement « sur le plat » : sur le [[pavement]] du chœur, au pied des marches de l’autel, par opposition aux marches (*gradus*) et au [[marchepied]] (*suppedaneum*). Les servants font la génuflexion *in plano*, jamais sur les marches.' },
    'pavement': { terme: 'Pavement', definition: 'Sol du chœur, au bas des marches de l’autel (en latin *in plano*). Les servants y font la génuflexion, jamais sur les marches.' },
    'prie-dieu': { terme: 'Prie-Dieu', definition: 'Agenouilloir garni d’un tapis et de coussins, préparé pour l’évêque : à la messe basse à laquelle il assiste, et à son arrivée à la messe solennelle, avant qu’il ne gagne le trône.' },
    'prieres-leonines': { terme: 'Prières léonines', definition: 'Prières dites à genoux au bas de l’autel après la messe basse : trois Ave Maria, Salve Regina, oraison *Deus, refugium nostrum*, invocation à saint Michel.' },
    'purificatoire': { terme: 'Purificatoire', definition: 'Linge étroit qui sert à essuyer le calice et les doigts du célébrant.' },
    'purification': { terme: 'Purification', definition: 'Vin que le servant verse dans le calice après la communion du célébrant ; celui-ci le consomme pour purifier le calice.' },
    'rochet': { terme: 'Rochet', definition: 'Vêtement de lin blanc, à manches étroites, propre aux prélats ; l’évêque le porte sous la mozette.' },
    'surplis': { terme: 'Surplis', definition: 'Vêtement de lin blanc porté sur la soutane par les clercs et les servants (on dit aussi *cotta*).' },
    'trone': { terme: 'Trône', definition: 'Siège élevé de l’évêque diocésain, sous un baldaquin, monté sur des marches, du côté de l’Évangile ; il y préside les fonctions de son diocèse (en latin *thronus* ou *cathedra*). Le prêtre assistant s’assied à sa droite, les deux diacres assistants se tiennent de part et d’autre.' },
    'cappa-magna': { terme: 'Cappa magna', definition: 'Grand manteau à longue traîne et à capuchon doublé d’hermine ou de soie, que l’évêque porte dans son diocèse pour se rendre aux fonctions solennelles et y assister au trône ; le caudataire en porte la traîne.' },
    'mitre': { terme: 'Mitre', definition: 'Coiffure liturgique de l’évêque, formée de deux pièces pointues réunies par le bas, avec deux fanons pendant par derrière. On distingue la mitre précieuse, ornée de pierreries, la mitre orfrayée, de drap d’or, et la mitre simple, de lin blanc.' },
    'crosse': { terme: 'Crosse', definition: 'Bâton pastoral de l’évêque, recourbé en volute à son sommet ; il le tient de la main gauche, la volute tournée vers le peuple, dans son diocèse.' },
    'gremial': { terme: 'Grémial', definition: 'Pièce d’étoffe de la couleur du jour, étendue sur les genoux de l’évêque quand il est assis en chasuble, pour protéger les ornements.' },
    'vimpe': { terme: 'Vimpe', definition: 'Écharpe de soie que les porteurs de la mitre et de la crosse mettent sur leurs épaules et à travers laquelle ils tiennent ces insignes, sans les toucher des mains nues.' },
    'bougeoir': { terme: 'Bougeoir', definition: 'Petit chandelier à manche (en latin *candela* ; aussi appelé bugia ou palmatoria), portant un cierge allumé, que l’on tient près du livre quand l’évêque lit ; marque d’honneur réservée aux prélats.' },
    'tunique': { terme: 'Tunique (tunicelle)', definition: 'Vêtement extérieur du sous-diacre, de la couleur du jour, semblable à la dalmatique ; il se porte sur l’aube, sans étole.' },
    'tabernacle': { terme: 'Tabernacle', definition: 'Petite armoire fermée au milieu de l’autel, où l’on conserve le Saint-Sacrement.' },
    'rail-communion': { terme: 'Rail de communion', definition: 'Balustrade qui sépare le chœur de la nef, où les fidèles reçoivent la communion à genoux. On dit aussi « table de communion ».' },
    'voile-calice': { terme: 'Voile du calice', definition: 'Voile de la couleur des ornements qui couvre le calice préparé.' },
    'voile-humeral': { terme: 'Voile huméral', definition: 'Longue écharpe de soie posée sur les épaules ; à la messe solennelle, le sous-diacre la porte pour apporter le calice et tenir la patène de l’offertoire au Pater.' },
    'voix-secrete': { terme: 'En secret', definition: 'Le prêtre prononce les mots de façon à s’entendre lui-même, sans être entendu des assistants.' }
  },

  /* ---------------------------------------------------------------------
     Réponses latines. Une liste par jeu de réponses (« messe-basse »…).
     Pour chaque échange : partie, paroles du prêtre (premiers mots
     seulement), réponse complète du servant, traduction française.
     « ensemble » : prière dite par tous, et non une réponse.
     --------------------------------------------------------------------- */
  reponses: {
    'messe-basse': [
      { partie: 'aspersion', pretre: '(pendant l’aspersion du peuple, le servant dit avec le célébrant)', ensemble: true, reponse: 'Psaume *Miserere mei, Deus* (Ps 50), en alternant les versets avec le célébrant ; au temps pascal, psaume *Confitemini Domino* (Ps 117).', traduction: 'Texte au Missel, en tête de l’Ordinaire, ou sur un carton.' },
      { partie: 'aspersion', pretre: '*Ostende nobis, Domine, misericordiam tuam.* (au temps pascal : *… alleluia*)', reponse: 'Et salutare tuum da nobis. (au temps pascal : … alleluia.)', traduction: 'Et accorde-nous ton salut.' },
      { partie: 'aspersion', pretre: '*Domine, exaudi orationem meam.*', reponse: 'Et clamor meus ad te veniat.', traduction: 'Et que mon cri parvienne jusqu’à toi.' },
      { partie: 'aspersion', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'aspersion', pretre: '*Oremus. Exaudi nos, Domine sancte…*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'prieres-bas', pretre: '*In nomine Patris… Introibo ad altare Dei.*', reponse: 'Ad Deum qui laetificat juventutem meam.', traduction: 'Vers Dieu qui réjouit ma jeunesse.' },
      { partie: 'prieres-bas', pretre: '*Judica me, Deus…*', reponse: 'Quia tu es, Deus, fortitudo mea: quare me repulisti, et quare tristis incedo, dum affligit me inimicus?', traduction: 'Car c’est toi, ô Dieu, qui es ma force : pourquoi m’as-tu repoussé, et pourquoi m’en vais-je triste, tandis que l’ennemi m’afflige ?' },
      { partie: 'prieres-bas', pretre: '*Emitte lucem tuam…*', reponse: 'Et introibo ad altare Dei: ad Deum qui laetificat juventutem meam.', traduction: 'Et je m’approcherai de l’autel de Dieu, de Dieu qui réjouit ma jeunesse.' },
      { partie: 'prieres-bas', pretre: '*Confitebor tibi in cithara…*', reponse: 'Spera in Deo, quoniam adhuc confitebor illi: salutare vultus mei, et Deus meus.', traduction: 'Espère en Dieu, car je le louerai encore, lui, le salut de ma face et mon Dieu.' },
      { partie: 'prieres-bas', pretre: '*Gloria Patri…*', reponse: 'Sicut erat in principio, et nunc, et semper: et in saecula saeculorum. Amen.', traduction: 'Comme il était au commencement, maintenant et toujours, et dans les siècles des siècles. Amen.', note: 'Le psaume *Judica me* et son *Gloria Patri* sont omis aux messes du temps de la Passion.' },
      { partie: 'prieres-bas', pretre: '*Introibo ad altare Dei.*', reponse: 'Ad Deum qui laetificat juventutem meam.', traduction: 'Vers Dieu qui réjouit ma jeunesse.' },
      { partie: 'prieres-bas', pretre: '*Adjutorium nostrum in nomine Domini.*', reponse: 'Qui fecit caelum et terram.', traduction: 'Qui a fait le ciel et la terre.' },
      { partie: 'prieres-bas', pretre: '*Confiteor Deo omnipotenti…* (jusqu’à *orare pro me ad Dominum Deum nostrum*)', reponse: 'Misereatur tui omnipotens Deus, et, dimissis peccatis tuis, perducat te ad vitam aeternam.', traduction: 'Que Dieu tout-puissant te fasse miséricorde, qu’il te pardonne tes péchés et te conduise à la vie éternelle.', note: 'Le prêtre répond *Amen*.' },
      { partie: 'prieres-bas', pretre: '(le servant dit son Confiteor)', reponse: 'Confiteor Deo omnipotenti, beatae Mariae semper Virgini, beato Michaeli Archangelo, beato Joanni Baptistae, sanctis Apostolis Petro et Paulo, omnibus Sanctis, et tibi, pater: quia peccavi nimis cogitatione, verbo et opere: mea culpa, mea culpa, mea maxima culpa. Ideo precor beatam Mariam semper Virginem, beatum Michaelem Archangelum, beatum Joannem Baptistam, sanctos Apostolos Petrum et Paulum, omnes Sanctos, et te, pater, orare pro me ad Dominum Deum nostrum.', traduction: 'Je confesse à Dieu tout-puissant, à la bienheureuse Marie toujours vierge, à saint Michel archange, à saint Jean-Baptiste, aux saints apôtres Pierre et Paul, à tous les saints, et à vous, mon père, que j’ai beaucoup péché, en pensée, en parole et en action : c’est ma faute, c’est ma faute, c’est ma très grande faute. C’est pourquoi je supplie la bienheureuse Marie toujours vierge, saint Michel archange, saint Jean-Baptiste, les saints apôtres Pierre et Paul, tous les saints, et vous, mon père, de prier pour moi le Seigneur notre Dieu.' },
      { partie: 'prieres-bas', pretre: '*Misereatur vestri…*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'prieres-bas', pretre: '*Indulgentiam, absolutionem…*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'prieres-bas', pretre: '*Deus, tu conversus vivificabis nos.*', reponse: 'Et plebs tua laetabitur in te.', traduction: 'Et ton peuple se réjouira en toi.' },
      { partie: 'prieres-bas', pretre: '*Ostende nobis, Domine, misericordiam tuam.*', reponse: 'Et salutare tuum da nobis.', traduction: 'Et accorde-nous ton salut.' },
      { partie: 'prieres-bas', pretre: '*Domine, exaudi orationem meam.*', reponse: 'Et clamor meus ad te veniat.', traduction: 'Et que mon cri parvienne jusqu’à toi.' },
      { partie: 'prieres-bas', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'introit-kyrie', pretre: '*Kyrie, eleison.* (1re, 3e, 5e, 7e et 9e invocations)', reponse: '2e : Kyrie, eleison. — 4e : Christe, eleison. — 6e : Christe, eleison. — 8e : Kyrie, eleison.', traduction: 'Seigneur, prends pitié. — Christ, prends pitié.', note: 'Le prêtre dit la 5e invocation *Christe, eleison* et la 9e *Kyrie, eleison*.' },
      { partie: 'collecte', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'collecte', pretre: '(fin de chaque oraison) *… per omnia saecula saeculorum.*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'epitre', pretre: '(fin de l’épître)', reponse: 'Deo gratias.', traduction: 'Rendons grâces à Dieu.' },
      { partie: 'evangile', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'evangile', pretre: '*Sequentia (ou Initium) sancti Evangelii secundum N.*', reponse: 'Gloria tibi, Domine.', traduction: 'Gloire à toi, Seigneur.' },
      { partie: 'evangile', pretre: '(fin de l’évangile)', reponse: 'Laus tibi, Christe.', traduction: 'Louange à toi, ô Christ.' },
      { partie: 'offertoire', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'lavabo', pretre: '*Orate, fratres…*', reponse: 'Suscipiat Dominus sacrificium de manibus tuis, ad laudem et gloriam nominis sui, ad utilitatem quoque nostram, totiusque Ecclesiae suae sanctae.', traduction: 'Que le Seigneur reçoive de vos mains ce sacrifice, à la louange et à la gloire de son nom, pour notre bien aussi et pour celui de toute sa sainte Église.' },
      { partie: 'preface-sanctus', pretre: '*Per omnia saecula saeculorum.*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'preface-sanctus', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'preface-sanctus', pretre: '*Sursum corda.*', reponse: 'Habemus ad Dominum.', traduction: 'Nous les tournons vers le Seigneur.' },
      { partie: 'preface-sanctus', pretre: '*Gratias agamus Domino Deo nostro.*', reponse: 'Dignum et justum est.', traduction: 'Cela est digne et juste.' },
      { partie: 'canon-fin', pretre: '*Per omnia saecula saeculorum.*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'pater-agnus', pretre: '*… Et ne nos inducas in tentationem.*', reponse: 'Sed libera nos a malo.', traduction: 'Mais délivre-nous du mal.' },
      { partie: 'pater-agnus', pretre: '*Per omnia saecula saeculorum.*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'pater-agnus', pretre: '*Pax Domini sit semper vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'communion-pretre', pretre: '(le célébrant communie au précieux Sang ; le servant dit le Confiteor, profondément incliné)', reponse: 'Confiteor Deo omnipotenti… (même texte qu’aux prières au bas de l’autel)', traduction: 'Je confesse à Dieu tout-puissant…', note: 'Supprimé à cet endroit en 1960, mais maintenu dans la plupart des paroisses de France.' },
      { partie: 'communion-fideles', pretre: '*Misereatur vestri…*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'communion-fideles', pretre: '*Indulgentiam, absolutionem…*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'communion-fideles', pretre: '*Ecce Agnus Dei… Domine, non sum dignus…* (dit trois fois par le célébrant)', reponse: 'Domine, non sum dignus, ut intres sub tectum meum: sed tantum dic verbo, et sanabitur anima mea.', traduction: 'Seigneur, je ne suis pas digne que vous entriez sous mon toit, mais dites seulement une parole et mon âme sera guérie.', note: 'Dit trois fois à voix basse par celui qui va communier, en se frappant la poitrine.' },
      { partie: 'postcommunion', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'postcommunion', pretre: '(fin de chaque postcommunion)', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'renvoi-benediction', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'renvoi-benediction', pretre: '*Ite, missa est.* (ou *Benedicamus Domino.*)', reponse: 'Deo gratias.', traduction: 'Rendons grâces à Dieu.' },
      { partie: 'renvoi-benediction', pretre: '*Benedicat vos omnipotens Deus, Pater, et Filius, et Spiritus Sanctus.*', reponse: 'Amen.', traduction: 'Amen.', note: 'Pas de bénédiction après *Benedicamus Domino*.' },
      { partie: 'dernier-evangile', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'dernier-evangile', pretre: '*Initium sancti Evangelii secundum Joannem.*', reponse: 'Gloria tibi, Domine.', traduction: 'Gloire à toi, Seigneur.' },
      { partie: 'dernier-evangile', pretre: '(fin du dernier évangile)', reponse: 'Deo gratias.', traduction: 'Rendons grâces à Dieu.' },
      { partie: 'prieres-apres', pretre: '*Ave Maria, gratia plena…* (trois fois)', reponse: 'Sancta Maria, Mater Dei, ora pro nobis peccatoribus, nunc et in hora mortis nostrae. Amen.', traduction: 'Sainte Marie, Mère de Dieu, priez pour nous pauvres pécheurs, maintenant et à l’heure de notre mort. Amen.' },
      { partie: 'prieres-apres', pretre: '(dit par tous ensemble)', ensemble: true, reponse: 'Salve, Regina, Mater misericordiae; vita, dulcedo et spes nostra, salve. Ad te clamamus, exsules filii Hevae. Ad te suspiramus, gementes et flentes in hac lacrimarum valle. Eia ergo, advocata nostra, illos tuos misericordes oculos ad nos converte. Et Jesum, benedictum fructum ventris tui, nobis post hoc exsilium ostende. O clemens, o pia, o dulcis Virgo Maria.', traduction: 'Salut, ô Reine, Mère de miséricorde, notre vie, notre douceur et notre espérance, salut. Vers toi nous crions, enfants d’Ève exilés. Vers toi nous soupirons, gémissant et pleurant dans cette vallée de larmes. Ô toi, notre avocate, tourne vers nous tes regards miséricordieux. Et, après cet exil, montre-nous Jésus, le fruit béni de ton sein. Ô clémente, ô miséricordieuse, ô douce Vierge Marie.' },
      { partie: 'prieres-apres', pretre: '*Ora pro nobis, sancta Dei Genitrix.*', reponse: 'Ut digni efficiamur promissionibus Christi.', traduction: 'Afin que nous devenions dignes des promesses du Christ.' },
      { partie: 'prieres-apres', pretre: '*Oremus. Deus, refugium nostrum et virtus…*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'prieres-apres', pretre: '(dit par tous ensemble)', ensemble: true, reponse: 'Sancte Michael Archangele, defende nos in proelio; contra nequitiam et insidias diaboli esto praesidium. Imperet illi Deus, supplices deprecamur: tuque, Princeps militiae caelestis, Satanam aliosque spiritus malignos, qui ad perditionem animarum pervagantur in mundo, divina virtute in infernum detrude. Amen.', traduction: 'Saint Michel archange, défendez-nous dans le combat ; soyez notre secours contre la malice et les embûches du démon. Que Dieu lui commande, nous vous en supplions ; et vous, prince de la milice céleste, par la puissance divine, repoussez en enfer Satan et les autres esprits mauvais qui rôdent dans le monde pour la perte des âmes. Amen.' },
      { partie: 'prieres-apres', pretre: '*Cor Jesu sacratissimum.* (trois fois ; usage courant)', reponse: 'Miserere nobis.', traduction: 'Ayez pitié de nous.' },
      { partie: 'retour-sacristie', pretre: '(arrivés à la sacristie, après l’inclination à la croix ; le servant le plus digne demande)', reponse: 'Jube, domne, benedicere.', traduction: 'Daignez, mon père, nous bénir.', note: 'Le célébrant répond : *Benedictio Dei omnipotentis, Patris et Filii et Spiritus Sancti, descendat super vos et maneat semper.* (Que la bénédiction de Dieu tout-puissant, Père, Fils et Saint-Esprit, descende sur vous et y demeure toujours.)' },
      { partie: 'retour-sacristie', pretre: '*Benedictio Dei omnipotentis, Patris et Filii et Spiritus Sancti, descendat super vos et maneat semper.*', reponse: 'Amen.', traduction: 'Amen.' }
    ],
    'messe-chantee': [
      { partie: 'prieres-bas', pretre: '*In nomine Patris… Introibo ad altare Dei.*', reponse: 'Ad Deum qui laetificat juventutem meam.', traduction: 'Vers Dieu qui réjouit ma jeunesse.' },
      { partie: 'prieres-bas', pretre: '*Judica me, Deus…*', reponse: 'Quia tu es, Deus, fortitudo mea: quare me repulisti, et quare tristis incedo, dum affligit me inimicus?', traduction: 'Car c’est toi, ô Dieu, qui es ma force : pourquoi m’as-tu repoussé, et pourquoi m’en vais-je triste, tandis que l’ennemi m’afflige ?' },
      { partie: 'prieres-bas', pretre: '*Emitte lucem tuam…*', reponse: 'Et introibo ad altare Dei: ad Deum qui laetificat juventutem meam.', traduction: 'Et je m’approcherai de l’autel de Dieu, de Dieu qui réjouit ma jeunesse.' },
      { partie: 'prieres-bas', pretre: '*Confitebor tibi in cithara…*', reponse: 'Spera in Deo, quoniam adhuc confitebor illi: salutare vultus mei, et Deus meus.', traduction: 'Espère en Dieu, car je le louerai encore, lui, le salut de ma face et mon Dieu.' },
      { partie: 'prieres-bas', pretre: '*Gloria Patri…*', reponse: 'Sicut erat in principio, et nunc, et semper: et in saecula saeculorum. Amen.', traduction: 'Comme il était au commencement, maintenant et toujours, et dans les siècles des siècles. Amen.', note: 'Le psaume *Judica me* et son *Gloria Patri* sont omis aux messes du temps de la Passion.' },
      { partie: 'prieres-bas', pretre: '*Introibo ad altare Dei.*', reponse: 'Ad Deum qui laetificat juventutem meam.', traduction: 'Vers Dieu qui réjouit ma jeunesse.' },
      { partie: 'prieres-bas', pretre: '*Adjutorium nostrum in nomine Domini.*', reponse: 'Qui fecit caelum et terram.', traduction: 'Qui a fait le ciel et la terre.' },
      { partie: 'prieres-bas', pretre: '*Confiteor Deo omnipotenti…* (jusqu’à *orare pro me ad Dominum Deum nostrum*)', reponse: 'Misereatur tui omnipotens Deus, et, dimissis peccatis tuis, perducat te ad vitam aeternam.', traduction: 'Que Dieu tout-puissant te fasse miséricorde, qu’il te pardonne tes péchés et te conduise à la vie éternelle.', note: 'Le prêtre répond *Amen*.' },
      { partie: 'prieres-bas', pretre: '(le servant dit son Confiteor)', reponse: 'Confiteor Deo omnipotenti, beatae Mariae semper Virgini, beato Michaeli Archangelo, beato Joanni Baptistae, sanctis Apostolis Petro et Paulo, omnibus Sanctis, et tibi, pater: quia peccavi nimis cogitatione, verbo et opere: mea culpa, mea culpa, mea maxima culpa. Ideo precor beatam Mariam semper Virginem, beatum Michaelem Archangelum, beatum Joannem Baptistam, sanctos Apostolos Petrum et Paulum, omnes Sanctos, et te, pater, orare pro me ad Dominum Deum nostrum.', traduction: 'Je confesse à Dieu tout-puissant, à la bienheureuse Marie toujours vierge, à saint Michel archange, à saint Jean-Baptiste, aux saints apôtres Pierre et Paul, à tous les saints, et à vous, mon père, que j’ai beaucoup péché, en pensée, en parole et en action : c’est ma faute, c’est ma faute, c’est ma très grande faute. C’est pourquoi je supplie la bienheureuse Marie toujours vierge, saint Michel archange, saint Jean-Baptiste, les saints apôtres Pierre et Paul, tous les saints, et vous, mon père, de prier pour moi le Seigneur notre Dieu.' },
      { partie: 'prieres-bas', pretre: '*Misereatur vestri…*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'prieres-bas', pretre: '*Indulgentiam, absolutionem…*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'prieres-bas', pretre: '*Deus, tu conversus vivificabis nos.*', reponse: 'Et plebs tua laetabitur in te.', traduction: 'Et ton peuple se réjouira en toi.' },
      { partie: 'prieres-bas', pretre: '*Ostende nobis, Domine, misericordiam tuam.*', reponse: 'Et salutare tuum da nobis.', traduction: 'Et accorde-nous ton salut.' },
      { partie: 'prieres-bas', pretre: '*Domine, exaudi orationem meam.*', reponse: 'Et clamor meus ad te veniat.', traduction: 'Et que mon cri parvienne jusqu’à toi.' },
      { partie: 'prieres-bas', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'introit-kyrie', pretre: '*Kyrie, eleison.* (dit par le célébrant au coin de l’Épître : 1re, 3e, 5e, 7e et 9e invocations)', reponse: '2e : Kyrie, eleison. — 4e : Christe, eleison. — 6e : Christe, eleison. — 8e : Kyrie, eleison.', traduction: 'Seigneur, prends pitié. — Ô Christ, prends pitié.', note: 'Dit à voix basse, en alternance avec le célébrant, pendant que le chœur chante.' },
      { partie: 'epitre', pretre: '(fin de l’épître chantée)', reponse: 'Deo gratias.', traduction: 'Rendons grâces à Dieu.', note: 'Dit par les servants.' },
      { partie: 'evangile', pretre: '(fin de l’évangile chanté)', reponse: 'Laus tibi, Christe.', traduction: 'Louange à toi, ô Christ.', note: 'Dit par les servants ; le chœur ne le chante pas.' },
      { partie: 'lavabo', pretre: '*Orate, fratres…*', reponse: 'Suscipiat Dominus sacrificium de manibus tuis, ad laudem et gloriam nominis sui, ad utilitatem quoque nostram, totiusque Ecclesiae suae sanctae.', traduction: 'Que le Seigneur reçoive de vos mains ce sacrifice, à la louange et à la gloire de son nom, pour notre bien aussi et pour celui de toute sa sainte Église.' },
      { partie: 'communion-pretre', pretre: '(le célébrant communie au précieux Sang ; le servant dit le Confiteor, profondément incliné)', reponse: 'Confiteor Deo omnipotenti… (même texte qu’aux prières au bas de l’autel)', traduction: 'Je confesse à Dieu tout-puissant…', note: 'Supprimé à cet endroit en 1960, mais maintenu dans la plupart des paroisses de France.' },
      { partie: 'communion-fideles', pretre: '*Misereatur vestri…*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'communion-fideles', pretre: '*Indulgentiam, absolutionem…*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'communion-fideles', pretre: '*Ecce Agnus Dei… Domine, non sum dignus…* (dit trois fois par le célébrant)', reponse: 'Domine, non sum dignus, ut intres sub tectum meum: sed tantum dic verbo, et sanabitur anima mea.', traduction: 'Seigneur, je ne suis pas digne que vous entriez sous mon toit, mais dites seulement une parole et mon âme sera guérie.', note: 'Dit trois fois à voix basse par celui qui va communier, en se frappant la poitrine.' },
      { partie: 'renvoi-benediction', pretre: '*Benedicat vos omnipotens Deus, Pater, et Filius, et Spiritus Sanctus.*', reponse: 'Amen.', traduction: 'Amen.', note: 'Le chœur chante les réponses à *Dominus vobiscum* et à *Ite, missa est* ; la bénédiction est dite.' },
      { partie: 'dernier-evangile', pretre: '*Dominus vobiscum.*', reponse: 'Et cum spiritu tuo.', traduction: 'Et avec votre esprit.' },
      { partie: 'dernier-evangile', pretre: '*Initium sancti Evangelii secundum Joannem.*', reponse: 'Gloria tibi, Domine.', traduction: 'Gloire à toi, Seigneur.' },
      { partie: 'dernier-evangile', pretre: '(fin du dernier évangile)', reponse: 'Deo gratias.', traduction: 'Rendons grâces à Dieu.' },
      { partie: 'retour-sacristie', pretre: '(arrivés à la sacristie, après l’inclination à la croix ; le servant le plus digne demande)', reponse: 'Jube, domne, benedicere.', traduction: 'Daignez, mon père, nous bénir.', note: 'Le célébrant répond : *Benedictio Dei omnipotentis, Patris et Filii et Spiritus Sancti, descendat super vos et maneat semper.* (Que la bénédiction de Dieu tout-puissant, Père, Fils et Saint-Esprit, descende sur vous et y demeure toujours.)' },
      { partie: 'retour-sacristie', pretre: '*Benedictio Dei omnipotentis, Patris et Filii et Spiritus Sancti, descendat super vos et maneat semper.*', reponse: 'Amen.', traduction: 'Amen.' },
      { partie: 'aspersion', pretre: '(pendant l’aspersion du peuple, le porte-bénitier dit avec le célébrant)', ensemble: true, reponse: 'Psaume *Miserere mei, Deus* (Ps 50), en alternant les versets avec le célébrant ; au temps pascal, psaume *Confitemini Domino* (Ps 117).', traduction: 'Texte au Missel, en tête de l’Ordinaire, ou sur un carton.' }
    ]
  }
};
