/* =========================================================================
   verifier.js — Vérification automatique du site
   -------------------------------------------------------------------------
   Lancer depuis le dossier du projet :   node outils/verifier.js

   Le script charge les fichiers de données et le moteur exactement dans
   l'ordre de ceremonial.html (sauf js/theme.js et js/menu.js, propres au
   navigateur),
   puis contrôle :
     1. les références : chaque rôle, partie, position, terme du glossaire,
        niveau, voix et point « à vérifier » cité dans les données existe ;
     2. toutes les configurations (type × évêque × parties facultatives ×
        chaque nombre de servants) : au moins un rôle, aucune erreur, et
        chaque fiche a du contenu ou affiche « Contenu en préparation » ;
     3. le code du site : aucune adresse Internet, aucun fetch(), aucun
        import ou export de module ;
     4. aucune citation de page, de chapitre ou de paragraphe ;
     5. chaque fiche correspond aux cases cochées : sans évêque, aucune
        mention de l'évêque ; sans aspersion, aucune mention de l'aspersion ;
        jamais de tournure conditionnelle (« en présence de l'évêque »,
        « avec l'aspersion », « sans cérémoniaire », « à 4 servants »…) :
        chaque cas a ses propres actions ;
     6. les chemins : chaque fichier appelé par une page (href, src) ou
        par une feuille de style (url()) existe dans le dossier.
     7. l'Ordo (js/ordo/) : voir outils/verifier-ordo.js ; le Missel, les
        Prières, les Chants et « Apprendre les réponses » :
        verifier-missel.js, verifier-prieres.js, verifier-chants.js et
        verifier-reponses.js.
     8. l'application web (sw.js à jour, manifeste, icônes, balises des
        pages publiques, comportement du service worker, dist/ sans
        référence d'application) : voir outils/verifier-application.js.
     8 bis. les partitions grégoriennes et la bibliothèque exsurge : voir
        outils/verifier-gregorien.js ; les partitions polyphoniques et la
        bibliothèque abcjs : voir outils/verifier-polyphonie.js.
     8 ter. l'outil « Imprimer » et la fiche pour la messe : voir
        outils/verifier-impression.js.
     9. l'en-tête : le même dans toutes les pages de la racine (nom, bouton
        du menu, navigation, thème), à la page courante près ; js/menu.js
        chargé juste après js/theme.js.
   Il termine avec le code 1 s'il y a au moins une erreur.
   ========================================================================= */

'use strict';

var fs = require('fs');
var path = require('path');
var vm = require('vm');

var RACINE = path.join(__dirname, '..');
var erreurs = [];
var avertissements = [];

function erreur(message) { erreurs.push(message); }
function avertir(message) { avertissements.push(message); }
function lire(relatif) { return fs.readFileSync(path.join(RACINE, relatif), 'utf8'); }

/* ---------------------------------------------------------------------
   Chargement des scripts dans l'ordre de ceremonial.html
   (js/theme.js et js/menu.js sont écartés : ils agissent sur la page
   affichée, pas sur les données)
   --------------------------------------------------------------------- */
var PAGE_CEREMONIAL = 'ceremonial.html';
var index = lire(PAGE_CEREMONIAL);
var scripts = [];
index.replace(/<script\s+src="([^"]+)"\s*><\/script>/g, function (tout, src) {
  if (src !== 'js/theme.js' && src !== 'js/menu.js') scripts.push(src);
  return tout;
});

var contexte = vm.createContext({ console: console });
scripts.forEach(function (src) {
  try {
    vm.runInContext(lire(src), contexte, { filename: src });
  } catch (e) {
    erreur('Chargement de ' + src + ' : ' + e.message);
  }
});

if (erreurs.length) { terminer(); }

var C = contexte.DONNEES_COMMUN;
var TYPES = contexte.DONNEES_TYPES;
var FACULTATIVES = contexte.PARTIES_FACULTATIVES;
var Moteur = contexte.Moteur;
var Rendu = contexte.Rendu;

/* Outil « Imprimer » : contrôles détaillés dans outils/verifier-impression.js */
var impression = require('./verifier-impression.js')(erreur, contexte, lire,
  fs.readdirSync(RACINE).filter(function (f) { return /\.html$/.test(f); }));

/* Points présents dans A_VERIFIER.md (ouverts ou résolus). */
var aVerifier = lire('A_VERIFIER.md');
var pointsConnus = {};
aVerifier.replace(/\|\s*(V\d+)\s*\|/g, function (tout, v) { pointsConnus[v] = true; return tout; });

/* ---------------------------------------------------------------------
   1. Références
   --------------------------------------------------------------------- */
var idsParties = {};
C.parties.forEach(function (p) { idsParties[p.id] = true; });
Object.keys(FACULTATIVES).forEach(function (f) {
  FACULTATIVES[f].parties.forEach(function (p) { idsParties[p.id] = true; });
  if (!idsParties[FACULTATIVES[f].insererAvant]) erreur('Partie facultative ' + f + ' : insererAvant inconnu « ' + FACULTATIVES[f].insererAvant + ' »');
});

var ELEMENTS_PLAN = ['prie-dieu', 'trone', 'siege-eveque'];
var CLES_SI = ['eveque', 'servantsMin', 'servantsMax', 'avec', 'sans', 'rolePresent', 'roleAbsent', 'unDesRoles', 'aucunDesRoles'];
var refsUtilisees = {};

function verifierRole(id, ou) {
  if (!C.roles[id]) erreur(ou + ' : rôle inconnu « ' + id + ' »');
}
function verifierPosition(id, ou) {
  if (!C.positions[id]) erreur(ou + ' : position inconnue « ' + id + ' »');
}

/* Parcourt toutes les chaînes d'un objet pour contrôler les termes [[…]]. */
function verifierTextes(objet, ou) {
  if (typeof objet === 'string') {
    objet.replace(/\b(V\d{2,})\b/g, function (tout, v) { refsUtilisees[v] = true; return tout; });
    objet.replace(/\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, function (tout, cle) {
      if (!C.glossaire[cle]) erreur(ou + ' : terme du glossaire inconnu « ' + cle + ' »');
      return tout;
    });
    if ((objet.match(/\*/g) || []).length % 2 !== 0) erreur(ou + ' : nombre impair d’astérisques (italique mal fermé) dans « ' + objet.slice(0, 60) + '… »');
    if (/'/.test(objet)) avertir(ou + ' : apostrophe droite dans un texte (utiliser ’) : « ' + objet.slice(0, 50) + '… »');
    return;
  }
  if (Array.isArray(objet)) { objet.forEach(function (x, i) { verifierTextes(x, ou + '[' + i + ']'); }); return; }
  if (objet && typeof objet === 'object') {
    Object.keys(objet).forEach(function (k) { verifierTextes(objet[k], ou + '.' + k); });
  }
}

function verifierAction(a, ou) {
  ['signal', 'action', 'niveau'].forEach(function (champ) {
    if (!a[champ]) erreur(ou + ' : champ « ' + champ + ' » manquant');
  });
  if (!a.position) erreur(ou + ' : champ « position » manquant');
  else verifierPosition(a.position, ou);
  if (a.positionApres) verifierPosition(a.positionApres, ou + ' (positionApres)');
  if (a.horsPlan !== undefined && a.horsPlan !== true) erreur(ou + ' : « horsPlan » vaut true ou est absent');
  if (a.parcours) {
    if (!Array.isArray(a.parcours)) erreur(ou + ' : « parcours » doit être une liste de { moment, position }');
    else a.parcours.forEach(function (p) {
      if (!p.moment) erreur(ou + ' : étape de parcours sans moment');
      verifierPosition(p.position, ou + ' (parcours)');
    });
  }
  if (a.niveau && !C.niveaux[a.niveau]) erreur(ou + ' : niveau inconnu « ' + a.niveau + ' »');
  if (a.voix && !C.voix[a.voix]) erreur(ou + ' : voix inconnue « ' + a.voix + ' »');
  if (a.texte && !a.voix) erreur(ou + ' : texte sans niveau de voix');
  if (a.niveau === 'verifier') {
    if (!a.ref) erreur(ou + ' : action « à vérifier » sans référence (ref)');
    else if (!pointsConnus[a.ref]) erreur(ou + ' : point ' + a.ref + ' absent de A_VERIFIER.md');
  }
  impression.action(a, ou);
  if (a.ref) refsUtilisees[a.ref] = true;
  if (a.si) {
    Object.keys(a.si).forEach(function (k) {
      if (CLES_SI.indexOf(k) === -1) erreur(ou + ' : condition inconnue « ' + k + ' »');
    });
    if (a.si.rolePresent) verifierRole(a.si.rolePresent, ou + ' (si.rolePresent)');
    if (a.si.roleAbsent) verifierRole(a.si.roleAbsent, ou + ' (si.roleAbsent)');
    (a.si.unDesRoles || []).concat(a.si.aucunDesRoles || []).forEach(function (r) { verifierRole(r, ou + ' (si.unDesRoles / aucunDesRoles)'); });
    (a.si.avec || []).concat(a.si.sans || []).forEach(function (f) {
      if (!FACULTATIVES[f]) erreur(ou + ' : partie facultative inconnue « ' + f + ' »');
    });
  }
  Object.keys(a).forEach(function (k) {
    if (['signal', 'action', 'position', 'voix', 'texte', 'livre', 'niveau', 'ref', 'note', 'si', 'moment', 'positionApres', 'parcours', 'horsPlan', 'fiche'].indexOf(k) === -1) {
      erreur(ou + ' : champ inconnu « ' + k + ' »');
    }
  });
}

function verifierDeroule(deroule, ou) {
  Object.keys(deroule).forEach(function (idPartie) {
    var bloc = deroule[idPartie];
    var lieu = ou + ' / ' + idPartie;
    if (!idsParties[idPartie]) erreur(lieu + ' : partie inconnue');
    // Posture et position : valeur simple ou { sansEveque, avecEveque }.
    [bloc.posture, bloc.position].forEach(function (v, i) {
      if (v && typeof v === 'object' && !Moteur.estVariantes(v) && !(v.sansEveque && v.avecEveque)) erreur(lieu + ' : ' + (i ? 'position' : 'posture') + ' par configuration incomplète (sansEveque et avecEveque requis)');
    });
    if (!bloc.posture) erreur(lieu + ' : posture manquante');
    if (bloc.position) {
      if (Moteur.estVariantes(bloc.position)) bloc.position.forEach(function (v) { verifierPosition(v.texte, lieu); });
      else if (typeof bloc.position === 'object') { verifierPosition(bloc.position.sansEveque, lieu); verifierPosition(bloc.position.avecEveque, lieu); }
      else verifierPosition(bloc.position, lieu);
    }
    if (!Array.isArray(bloc.actions)) erreur(lieu + ' : « actions » doit être une liste (éventuellement vide)');
    (bloc.actions || []).forEach(function (a, i) { verifierAction(a, lieu + ' action ' + (i + 1)); });
  });
}

Object.keys(C.roles).forEach(function (r) {
  var info = C.roles[r];
  if (!info.nom || !info.abrev || ['clerge', 'servants'].indexOf(info.groupe) === -1) erreur('Catalogue des rôles : « ' + r + ' » incomplet');
});
Object.keys(C.positions).forEach(function (p) {
  var pos = C.positions[p];
  if (typeof pos.x !== 'number' || typeof pos.y !== 'number' || pos.x < 0 || pos.x > 400 || pos.y < 0 || pos.y > 520) erreur('Position « ' + p + ' » : coordonnées hors du plan');
});
verifierTextes(C.glossaire, 'Glossaire');
/* Liens automatiques du glossaire (js/app.js, lierGlossaire) : chaque
   tournure mène à son terme, seule comme au milieu d'une phrase */
Object.keys(C.glossaire).forEach(function (cle) {
  var g = C.glossaire[cle], ou = 'Glossaire, ' + cle;
  (g.mots || [g.terme]).forEach(function (mot) {
    if (Rendu.formater('Voir ' + mot + ', ici.').indexOf('data-terme="' + cle + '"') === -1) erreur(ou + ' : « ' + mot + ' » ne mène pas à ce terme');
  });
  (g.sauf || []).forEach(function (mot) {
    if (Rendu.formater('Voir ' + mot + ', ici.').indexOf('data-terme="' + cle + '"') !== -1) erreur(ou + ' : « ' + mot + ' » (sauf) mène à ce terme');
  });
  if (Rendu.terme(cle).indexOf('data-terme="' + cle + '"') !== -1) erreur(ou + ' : la définition renvoie à elle-même');
});
verifierTextes(C.parties, 'Parties');

Object.keys(TYPES).forEach(function (t) {
  var T = TYPES[t];
  var ou = 'Type ' + t;
  if (!T.nom || !Array.isArray(T.parties)) erreur(ou + ' : nom ou parties manquants');
  T.parties.forEach(function (p) { if (!idsParties[p]) erreur(ou + ' : partie inconnue « ' + p + ' »'); });
  Object.keys(T.configurations).forEach(function (cle) {
    var cfg = T.configurations[cle];
    var lieu = ou + ' / ' + cle;
    if (['sansEveque', 'avecEveque'].indexOf(cle) === -1) erreur(lieu + ' : nom de configuration inconnu');
    cfg.clerge.forEach(function (r) { verifierRole(r, lieu + ' (clergé)'); });
    (cfg.facultatives || []).forEach(function (f) { if (!FACULTATIVES[f]) erreur(lieu + ' : partie facultative inconnue « ' + f + ' »'); });
    (cfg.elementsPlan || []).forEach(function (e) { if (ELEMENTS_PLAN.indexOf(e) === -1) erreur(lieu + ' : élément de plan inconnu « ' + e + ' »'); });
    if (!(cfg.servantsMin >= 0 && cfg.servantsMax >= cfg.servantsMin)) erreur(lieu + ' : limites de servants incohérentes');
    var precedente = null;
    for (var n = cfg.servantsMin; n <= cfg.servantsMax; n++) {
      var comp = cfg.compositions.filter(function (c) { return c.n === n; });
      if (comp.length !== 1) { erreur(lieu + ' : il faut exactement une composition pour ' + n + ' servants (trouvé ' + comp.length + ')'); continue; }
      comp = comp[0];
      var ici = lieu + ' n=' + n;
      if (comp.roles.length !== n) erreur(ici + ' : ' + comp.roles.length + ' rôles de servants pour ' + n + ' servants');
      var vus = {};
      comp.roles.forEach(function (r) {
        verifierRole(r, ici);
        if (C.roles[r] && C.roles[r].groupe !== 'servants') erreur(ici + ' : « ' + r + ' » n’est pas un rôle de servant');
        if (vus[r]) erreur(ici + ' : rôle en double « ' + r + ' »');
        vus[r] = true;
      });
      Object.keys(comp.cumuls || {}).forEach(function (titulaire) {
        if (comp.roles.indexOf(titulaire) === -1) erreur(ici + ' : le titulaire de cumul « ' + titulaire + ' » n’est pas présent');
        comp.cumuls[titulaire].forEach(function (r) {
          verifierRole(r, ici + ' (cumul)');
          if (comp.roles.indexOf(r) !== -1) erreur(ici + ' : « ' + r + ' » est à la fois présent et cumulé');
        });
      });
      Object.keys(comp.integres || {}).forEach(function (titulaire) {
        if (comp.roles.indexOf(titulaire) === -1) erreur(ici + ' : le titulaire de fonctions intégrées « ' + titulaire + ' » n’est pas présent');
        comp.integres[titulaire].forEach(function (r) {
          verifierRole(r, ici + ' (integres)');
          if (comp.roles.indexOf(r) !== -1) erreur(ici + ' : « ' + r + ' » est à la fois présent et intégré');
          if ((comp.cumuls || {})[titulaire] && comp.cumuls[titulaire].indexOf(r) !== -1) erreur(ici + ' : « ' + r + ' » est à la fois cumulé et intégré');
        });
      });
      var signature = JSON.stringify(comp.roles.slice().sort()) + JSON.stringify(comp.cumuls || {}) + JSON.stringify(comp.integres || {});
      if (precedente === signature) erreur(ici + ' : composition identique à celle de ' + (n - 1) + ' servants (le curseur ne changerait rien)');
      precedente = signature;
    }
  });
  Object.keys(T.remplacements || {}).forEach(function (r) {
    verifierRole(r, ou + ' (remplacements)');
    verifierRole(T.remplacements[r], ou + ' (remplacements)');
  });
  Object.keys(T.roles).forEach(function (r) {
    verifierRole(r, ou + ' (fiches)');
    var d = T.roles[r];
    var lieu = ou + ' / ' + r;
    ['resume', 'vetements', 'objets', 'placeDebut'].forEach(function (champ) {
      if (!d[champ]) erreur(lieu + ' : champ « ' + champ + ' » manquant');
    });
    verifierDeroule(d.deroule || {}, lieu);
    verifierTextes(d, lieu);
  });
});

Object.keys(FACULTATIVES).forEach(function (f) {
  var F = FACULTATIVES[f];
  verifierTextes(F.parties, 'Facultative ' + f);
  Object.keys(F.types || {}).forEach(function (t) {
    if (!TYPES[t]) erreur('Facultative ' + f + ' : type inconnu « ' + t + ' »');
    var roles = F.types[t].roles || {};
    Object.keys(roles).forEach(function (r) {
      verifierRole(r, 'Facultative ' + f + ' / ' + t);
      verifierDeroule(roles[r].deroule || {}, 'Facultative ' + f + ' / ' + t + ' / ' + r);
      verifierTextes(roles[r], 'Facultative ' + f + ' / ' + t + ' / ' + r);
    });
  });
});

/* Ordre des moments : chaque « moment » d'une action doit figurer dans la
   liste « moments » de sa partie quand le type (ou la partie facultative)
   en donne une, et chaque moment de la liste doit servir. */
function verifierMoments(moments, roles, ou) {
  if (!moments) return;
  var utilises = {};
  Object.keys(roles).forEach(function (r) {
    var der = roles[r].deroule || {};
    Object.keys(der).forEach(function (p) {
      (der[p].actions || []).forEach(function (a, i) {
        if (!moments[p]) {
          if (a.parcours) erreur(ou + ' / ' + r + ' / ' + p + ' / action ' + i + ' : « parcours » sans liste « moments » pour la partie');
          return;
        }
        (a.parcours || []).forEach(function (e) {
          if (moments[p].indexOf(e.moment) === -1) erreur(ou + ' / ' + r + ' / ' + p + ' / action ' + i + ' : moment de parcours « ' + e.moment + ' » absent de la liste « moments »');
        });
        if (!a.moment) return;
        if (moments[p].indexOf(a.moment) === -1) erreur(ou + ' / ' + r + ' / ' + p + ' / action ' + i + ' : moment « ' + a.moment + ' » absent de la liste « moments »');
        utilises[p + '/' + a.moment] = true;
      });
    });
  });
  Object.keys(moments).forEach(function (p) {
    if (!idsParties[p]) erreur(ou + ' : moments donnés pour une partie inconnue « ' + p + ' »');
    moments[p].forEach(function (m) { if (!utilises[p + '/' + m]) erreur(ou + ' : moment « ' + m + ' » (' + p + ') jamais utilisé'); });
  });
}
Object.keys(TYPES).forEach(function (t) { verifierMoments(TYPES[t].moments, TYPES[t].roles || {}, 'Type ' + t); });
Object.keys(FACULTATIVES).forEach(function (f) {
  Object.keys(FACULTATIVES[f].types || {}).forEach(function (t) {
    var D = FACULTATIVES[f].types[t];
    verifierMoments(D.moments, D.roles || {}, 'Facultative ' + f + ' / ' + t);
  });
});

/* ---------------------------------------------------------------------
   2. Toutes les configurations
   --------------------------------------------------------------------- */
function sousEnsembles(liste) {
  var resultat = [[]];
  liste.forEach(function (x) {
    resultat = resultat.concat(resultat.map(function (s) { return s.concat([x]); }));
  });
  return resultat;
}

var nbConfigurations = 0;
var nbFiches = 0;

Moteur.listeTypes().forEach(function (t) {
  var T = TYPES[t];
  var choixEveque = Moteur.evequeModifiable(t) ? [false, true] : [Moteur.cleConfiguration(t, false) === 'avecEveque'];
  choixEveque.forEach(function (eveque) {
    var base = Moteur.normaliserEtat({ type: t, eveque: eveque });
    var cfg = Moteur.configuration(base);
    sousEnsembles(Moteur.facultativesDeConfiguration(base)).forEach(function (facs) {
      for (var n = cfg.servantsMin; n <= cfg.servantsMax; n++) {
        // Option non proposée pour ce nombre de servants (ex. pas de cérémoniaire) : combinaison impossible.
        var proposeesN = Moteur.facultativesProposees(Moteur.normaliserEtat({ type: t, eveque: eveque, servants: n }));
        if (facs.some(function (f) { return proposeesN.indexOf(f) === -1; })) continue;
        var lieu = t + (eveque ? ' avec évêque' : ' sans évêque') + (facs.length ? ' + ' + facs.join('+') : '') + ', ' + n + ' servant(s)';
        nbConfigurations++;
        try {
          var etat = Moteur.normaliserEtat({ type: t, eveque: eveque, facultatives: facs, servants: n, role: 'ensemble' });
          if (etat.servants !== n) erreur(lieu + ' : le nombre de servants a été modifié en ' + etat.servants);
          if (etat.facultatives.length !== facs.length) erreur(lieu + ' : parties facultatives perdues');
          var dispo = Moteur.rolesDisponibles(etat);
          var roles = dispo.clerge.concat(dispo.servants);
          if (!roles.length) erreur(lieu + ' : aucun rôle proposé');

          // Vue d'ensemble
          var e = Moteur.ensemble(etat);
          var htmlEnsemble = Rendu.ensemble(etat, e);
          controlerHtml(htmlEnsemble, lieu + ' / vue d’ensemble');

          // Chaque rôle
          roles.forEach(function (r) {
            nbFiches++;
            var etatRole = Moteur.normaliserEtat({ type: t, eveque: eveque, facultatives: facs, servants: n, role: r });
            if (etatRole.role !== r) erreur(lieu + ' : le rôle « ' + r + ' » proposé n’est pas retenu');
            var f = Moteur.fiche(etatRole, r);
            var html = Rendu.fiche(etatRole, f);
            impression.feuille(etatRole, r, lieu + ' / ' + r);
            controlerHtml(html, lieu + ' / ' + r);
            var aContenu = f.parties.some(function (p) { return p.actions.length > 0; });
            if (!aContenu && html.indexOf(Rendu.EN_PREPARATION) === -1) erreur(lieu + ' / ' + r + ' : fiche vide sans mention « ' + Rendu.EN_PREPARATION + ' »');

            // Type rédigé : chaque partie doit avoir une posture
            if (Moteur.typeRedige(etatRole)) {
              // « rolesEnPreparation » : rôles d'un type rédigé dont la fiche reste à écrire
              // (phase découpée) ; le moteur leur affiche « Contenu en préparation ».
              var aEcrire = Moteur.selonConfig(T.rolesEnPreparation, etatRole) || [];
              if (!T.roles[r] && aEcrire.indexOf(r) === -1) erreur(lieu + ' : rôle « ' + r + ' » sans fiche alors que le type est rédigé');
              f.absorbes.forEach(function (a) {
                if (!T.roles[a] && aEcrire.indexOf(a) === -1) erreur(lieu + ' : fonction cumulée « ' + a + ' » sans fiche');
              });
              f.parties.forEach(function (p) {
                if (!p.enPreparation && !p.posture) erreur(lieu + ' / ' + r + ' / ' + p.id + ' : posture manquante');
              });
            }
            controlerConditions(f, etatRole, lieu + ' / ' + r);
            Moteur.marqueurs(etatRole, f.parties[0].id, r, 0);
          });

          // Changer de nombre de servants ne doit jamais faire planter
          roles.forEach(function (r) {
            [cfg.servantsMin, cfg.servantsMax].forEach(function (m) {
              Moteur.normaliserEtat({ type: t, eveque: eveque, facultatives: facs, servants: m, role: r });
            });
          });
        } catch (ex) {
          erreur(lieu + ' : exception « ' + ex.message + ' »');
        }
      }
    });
  });
});

/* Textes d'une fiche qui doivent correspondre aux cases cochées. */
function controlerConditions(f, etat, lieu) {
  var RX_EVEQUE = /évêque|prélat|trône|cappa/i;
  var RX_ASPERSION = /aspersion|Asperges|Vidi aquam/i;
  var RX_CONDITIONNEL = /en présence de l’évêque|évêque étant présent|l’évêque est présent|évêque présent\b|sans l’évêque|sans évêque|en l’absence de l’évêque|si l’évêque|avec l’aspersion|avec aspersion|sans aspersion|sans l’aspersion|s’il y a (eu )?(l’)?aspersion|si aspersion/i;
  // Tournures qui dépendent du nombre de servants ou d'un rôle présent
  var RX_SERVANTS = /\(\d+( et \d+| ou \d+)? servants\)|\bà \d+ servants|\bsans (le |un |de )?(cérémoniaire|second cérémoniaire|thuriféraire|naviculaire|crucifère|chapelain|porte-flambeaux|servant du lavabo|acolytes?)\b|\bavec (un )?cérémoniaire\b|s’il y a (un |une |des )?(cérémoniaire|second cérémoniaire|thuriféraire|naviculaire|crucifère|chapelain|porte-flambeaux|servant du lavabo|acolytes?)\b|s’il n’y a pas de (cérémoniaire|second cérémoniaire|thuriféraire|naviculaire|crucifère|chapelain|porte-flambeaux|servant du lavabo|acolytes?)\b|à défaut d(e |u |’)(cérémoniaire|second cérémoniaire|thuriféraire|naviculaire|crucifère|chapelain|porte-flambeaux|servant du lavabo|acolytes?)|à défaut, (le|un|l’) ?(premier|second|cérémoniaire|thuriféraire|servant|acolyte)|\(ou (le|les|des|du|au) servants?\)|s’ils sont deux|\(ou du crucifère\)|porte-flambeaux, s’il y en a/i;
  var aspersionPossible = Moteur.facultativesProposees(etat).indexOf('aspersion') !== -1;
  var sansAspersion = aspersionPossible && etat.facultatives.indexOf('aspersion') === -1;
  var vus = {};
  function tester(champ, texte) {
    if (!texte || typeof texte !== 'string' || vus[texte]) return;
    var probleme = null;
    if (RX_CONDITIONNEL.test(texte)) probleme = 'tournure conditionnelle';
    else if (RX_SERVANTS.test(texte)) probleme = 'tournure qui dépend du nombre de servants';
    else if (!etat.eveque && RX_EVEQUE.test(texte)) probleme = 'mention de l’évêque sans évêque';
    else if (sansAspersion && RX_ASPERSION.test(texte)) probleme = 'mention de l’aspersion sans aspersion';
    if (probleme) { vus[texte] = true; erreur(lieu + ' / ' + champ + ' : ' + probleme + ' : « ' + texte.slice(0, 90) + '… »'); }
  }
  Object.keys(f.entete || {}).forEach(function (k) { tester('en-tête ' + k, f.entete[k]); });
  f.parties.forEach(function (p) {
    tester(p.id + ' (note)', p.note);
    tester(p.id + ' (posture)', p.posture);
    p.actions.forEach(function (a) { ['signal', 'action', 'note', 'texte'].forEach(function (c) { tester(p.id + ' (' + c + ')', a[c]); }); });
  });
  (f.attention || []).forEach(function (a) { tester('attention', a.texte); });
}

function controlerHtml(html, lieu) {
  if (!html || html.length < 50) erreur(lieu + ' : contenu vide');
  if (/\[\[|\]\]/.test(html)) erreur(lieu + ' : lien de glossaire non transformé');
  if (/<a [^>]*>(?:(?!<\/a>).)*<a /.test(html)) erreur(lieu + ' : lien dans un lien');
  if (/undefined|\bnull\b|NaN/.test(html)) erreur(lieu + ' : « undefined », « null » ou « NaN » dans la page');
}

/* Les points ouverts de A_VERIFIER.md devraient être utilisés quelque part :
   dans les données du Cérémonial ou dans celles de l'Ordo (js/ordo/). */
['js/ordo/sanctoral.js', 'js/ordo/ordo.js'].forEach(function (f) {
  lire(f).replace(/'(V\d{2,})'/g, function (tout, v) { refsUtilisees[v] = true; return tout; });
});
var ouverts = (aVerifier.split(/##\s*Points résolus/i)[0].match(/\|\s*(V\d+)\s*\|/g) || [])
  .map(function (s) { return s.replace(/[|\s]/g, ''); });
ouverts.forEach(function (v) {
  if (!refsUtilisees[v]) avertir('Point ouvert ' + v + ' : aucune action des données n’y renvoie (il peut concerner une phase à venir).');
});

/* ---------------------------------------------------------------------
   3 et 4. Code du site : pas d'Internet, pas de module ; pas de citation
   de page ou de chapitre
   --------------------------------------------------------------------- */
/* Pages HTML (racine et maquettes/), feuilles de style et scripts du site. */
function fichiersSite() {
  var liste = [];
  function parcourir(dossier, motif, recursif) {
    var chemin = path.join(RACINE, dossier);
    if (!fs.existsSync(chemin)) return;
    fs.readdirSync(chemin).forEach(function (nom) {
      var rel = (dossier === '.' ? '' : dossier + '/') + nom;
      if (fs.statSync(path.join(RACINE, rel)).isDirectory()) { if (recursif) parcourir(rel, motif, true); }
      else if (motif.test(nom)) liste.push(rel);
    });
  }
  parcourir('.', /\.html$/, false);
  parcourir('maquettes', /\.html$/, false);
  parcourir('css', /\.css$/, true);
  parcourir('js', /\.js$/, true);
  // Application web : service worker et manifeste (racine)
  ['sw.js', 'manifest.webmanifest'].forEach(function (f) { if (fs.existsSync(path.join(RACINE, f))) liste.push(f); });
  return liste;
}

/* 6. Chemins : href et src des pages, url() des feuilles de style.
   Les ancres (#…), les adresses de données et les liens vides sont ignorés. */
fichiersSite().forEach(function (rel) {
  var texte = lire(rel);
  var dossier = path.dirname(rel);
  var cibles = [];
  if (/\.html$/.test(rel)) {
    texte.replace(/\s(?:href|src)="([^"]+)"/g, function (t, c) { cibles.push(c); return t; });
  } else if (/\.css$/.test(rel)) {
    texte.replace(/url\(\s*["']?([^"')]+)["']?\s*\)/g, function (t, c) { cibles.push(c); return t; });
  }
  cibles.forEach(function (c) {
    if (/^(#|data:|mailto:)/.test(c)) return;
    var fichier = c.split('#')[0].split('?')[0];
    if (!fichier) return;
    if (!fs.existsSync(path.join(RACINE, dossier, fichier))) erreur(rel + ' : fichier introuvable « ' + c + ' »');
  });
});

/* Seul fichier du site qui contacte un autre hôte : le tableur Google de
   l'auteur du site (compteur d'installations, propositions de chants, signalements). */
var FICHIER_ENVOI = 'js/envoi.js';
/* Seul fichier du site qui écrit l'adresse d'un autre site, dans de simples
   liens (CLAUDE.md, accord du 24/12/2026) : les liens « Écouter » des Chants,
   vers YouTube, Spotify, Deezer et Apple Music. Contrôlé plus bas ; la forme
   des enregistrements choisis l'est dans outils/verifier-chants.js. */
var FICHIER_ECOUTE = 'js/chants/ecoute.js';

var INTERDITS = [
  // js/envoi.js : seule exception (CLAUDE.md, accord du 22/12/2026), contrôlée plus bas
  { motif: /https?:\/\//i, message: 'adresse Internet', sauf: [FICHIER_ENVOI, FICHIER_ECOUTE] },
  // Dans les partitions (js/gregorien/), les groupes de notes du GABC sont ôtés
  // avant ce contrôle : « (kj//mvLKJ.ixij/kj) » n'est pas une adresse
  { motif: /\/\/[a-z0-9-]+\.[a-z]{2,}\//i, message: 'adresse Internet sans protocole', sansNotesGabc: true, sauf: [FICHIER_ENVOI, FICHIER_ECOUTE] },
  // fetch() : seul sw.js y a droit, pour demander au site les fichiers de sa liste
  { motif: /\bfetch\s*\(/, message: 'appel fetch()', sauf: ['sw.js'] },
  { motif: /^\s*import[\s{*]/m, message: 'import de module' },
  { motif: /\bimport\s*\(/, message: 'import() dynamique' },
  { motif: /^\s*export\s/m, message: 'export de module' },
  { motif: /\brequire\s*\(/, message: 'require()' },
  // abcjs : son code de chargement des sons reste dans le fichier sans être
  // appelé (CLAUDE.md, § 4) ; outils/verifier-polyphonie.js contrôle qu'aucun
  // fichier du site n'appelle le son d'abcjs
  { motif: /XMLHttpRequest/, message: 'requête réseau', sauf: [FICHIER_ENVOI, 'js/abcjs/abcjs-basic-min.js'] },
  { motif: /WebSocket|sendBeacon|EventSource/, message: 'requête réseau' },
  { motif: /type\s*=\s*["']module["']/, message: 'script de type module' }
];
var CITATIONS = /\b(?:[Pp]p?\.|[Pp]ages?|[Cc]hap\.|[Cc]hapitres?)(?:\s*\d+|\s+[IVXL]+\b)|§\s*\d|\bn°\s*\d/;

/* Première bibliothèque du site (exception de CLAUDE.md, § 4) : exsurge, dont
   le code nomme les espaces de noms XML du SVG. Ce ne sont pas des adresses
   contactées ; on les retire avant les contrôles. Son intégrité est
   contrôlée par outils/verifier-gregorien.js. */
var BIBLIOTHEQUE_EXSURGE = 'js/exsurge/exsurge.min.js';
var ESPACES_DE_NOMS_SVG = /http:\/\/www\.w3\.org\/(2000\/svg|2000\/xmlns\/|1999\/xlink)/g;
/* Seconde bibliothèque (CLAUDE.md, § 4) : abcjs. Outre les espaces de noms
   du SVG, son code nomme son site (avis de licence) et les adresses de ses
   banques de sons, que le site n'appelle jamais (contrôlé par
   outils/verifier-polyphonie.js) : ces adresses-là seules sont retirées. */
var BIBLIOTHEQUE_ABCJS = 'js/abcjs/abcjs-basic-min.js';
var ADRESSES_ABCJS = /https:\/\/abcjs\.net|https:\/\/paulrosen\.github\.io\/midi-js-soundfonts\/(FluidR3_GM|MusyngKite|abcjs)\//g;

fichiersSite().forEach(function (rel) {
  var texte = lire(rel);
  if (rel === BIBLIOTHEQUE_EXSURGE) texte = texte.replace(ESPACES_DE_NOMS_SVG, '');
  if (rel === BIBLIOTHEQUE_ABCJS) texte = texte.replace(ESPACES_DE_NOMS_SVG, '').replace(ADRESSES_ABCJS, '');
  INTERDITS.forEach(function (i) {
    if (i.sauf && i.sauf.indexOf(rel) !== -1) return;
    var t = (i.sansNotesGabc && /^js\/gregorien\/.+\.js$/.test(rel)) ? texte.replace(/\([^()\n]*\)/g, '()') : texte;
    if (i.motif.test(t)) erreur(rel + ' : ' + i.message + ' interdit(e)');
  });
  var lignes = texte.split('\n');
  lignes.forEach(function (ligne, i) {
    if (CITATIONS.test(ligne)) erreur(rel + ' ligne ' + (i + 1) + ' : citation de page, de chapitre ou de paragraphe');
  });
});

/* js/envoi.js : une seule adresse, celle de l'application Web du tableur
   Google (script.google.com/macros/s/…/exec), ou vide ; aucune autre. */
(function () {
  if (!fs.existsSync(path.join(RACINE, FICHIER_ENVOI))) { erreur(FICHIER_ENVOI + ' introuvable'); return; }
  var envoi = lire(FICHIER_ENVOI);
  var declaration = envoi.match(/^var ADRESSE_TABLEUR = '([^']*)';$/m);
  if (!declaration) erreur(FICHIER_ENVOI + ' : déclaration « var ADRESSE_TABLEUR = \'…\'; » introuvable');
  else if (declaration[1] && !/^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/.test(declaration[1])) {
    erreur(FICHIER_ENVOI + ' : ADRESSE_TABLEUR doit être vide ou l’adresse d’une application Web Google (https://script.google.com/macros/s/…/exec)');
  }
  var adresses = envoi.match(/https?:\/\/[^\s'"]+/g) || [];
  if (adresses.length > 1 || (adresses.length === 1 && (!declaration || adresses[0] !== declaration[1]))) {
    erreur(FICHIER_ENVOI + ' : une seule adresse Internet permise, celle de ADRESSE_TABLEUR');
  }
  if (!/withCredentials = false/.test(envoi)) erreur(FICHIER_ENVOI + ' : les requêtes doivent partir sans les cookies du visiteur (withCredentials = false)');
})();

/* js/chants/ecoute.js : adresses des quatre plateformes seulement, en https,
   et aucun moyen de les contacter (pas de requête : de simples liens) */
(function () {
  if (!fs.existsSync(path.join(RACINE, FICHIER_ECOUTE))) return;
  var ecoute = lire(FICHIER_ECOUTE);
  var PERMISES = /^https:\/\/(www\.youtube\.com|youtu\.be|open\.spotify\.com|www\.deezer\.com|music\.apple\.com)\//;
  (ecoute.match(/[a-z]+:\/\/[^\s'"]*/gi) || []).forEach(function (a) {
    if (!PERMISES.test(a)) erreur(FICHIER_ECOUTE + ' : adresse non permise « ' + a + ' » (YouTube, Spotify, Deezer, Apple Music, en https)');
  });
  if (/XMLHttpRequest|\bfetch\b|sendBeacon|new\s+(Image|Audio)\b|\.src\s*=|<(img|iframe|script|link)\b/i.test(ecoute)) {
    erreur(FICHIER_ECOUTE + ' : ce fichier ne contient que des liens, aucune requête ni ressource chargée');
  }
})();

var resultatImpression = impression.conclure();

/* 7. Ordo (js/ordo/) : contrôles détaillés dans outils/verifier-ordo.js */
/* ---------------------------------------------------------------------
   En-tête commun : même contenu dans toutes les pages de la racine
   --------------------------------------------------------------------- */
function enteteDe(page) {
  var bloc = (lire(page).match(/<header class="entete-site">[\s\S]*?<\/header>/) || [''])[0];
  return bloc.replace(/ aria-current="page"/g, '').replace(/\s+/g, ' ');
}
var enteteReference = enteteDe(PAGE_CEREMONIAL);
if (!/<button type="button" class="bouton-menu" aria-expanded="false" aria-controls="menu-site">/.test(enteteReference) ||
    enteteReference.indexOf('id="menu-site"') === -1) erreur(PAGE_CEREMONIAL + ' : bouton ou bloc du menu absent de l’en-tête');
fs.readdirSync(RACINE).filter(function (f) { return /\.html$/.test(f); }).forEach(function (page) {
  if (enteteDe(page) !== enteteReference) erreur(page + ' : en-tête différent de celui de ' + PAGE_CEREMONIAL);
  if (!/<script src="js\/theme\.js"><\/script>\s*(?:<!--[^>]*-->\s*)?<script src="js\/menu\.js"><\/script>/.test(lire(page))) {
    erreur(page + ' : js/menu.js doit être chargé juste après js/theme.js');
  }
});

var resultatOrdo = require('./verifier-ordo.js')(erreur);

/* 7 bis. Missel (js/donnees-missel/) : contrôles détaillés dans outils/verifier-missel.js */
var resultatMissel = require('./verifier-missel.js')(erreur, avertir, resultatOrdo.codes);

/* 7 ter. Prières (js/prieres/) : contrôles détaillés dans outils/verifier-prieres.js */
var resultatPrieres = require('./verifier-prieres.js')(erreur, avertir);

/* 7 ter bis. Chants (js/chants/) : contrôles détaillés dans outils/verifier-chants.js */
var resultatChants = require('./verifier-chants.js')(erreur, avertir);

/* 7 ter quater. Apprendre les réponses (reponses.html) : contrôles détaillés dans outils/verifier-reponses.js */
var resultatReponses = require('./verifier-reponses.js')(erreur);

/* 7 quater. Partitions grégoriennes : contrôles détaillés dans outils/verifier-gregorien.js */
var resultatGregorien = require('./verifier-gregorien.js')(erreur, avertir);

/* 7 quinquies. Partitions polyphoniques (abcjs) : contrôles détaillés dans outils/verifier-polyphonie.js */
var resultatPolyphonie = require('./verifier-polyphonie.js')(erreur, avertir);

/* 8. Application web : contrôles détaillés dans outils/verifier-application.js
   (asynchrone : la simulation du service worker calcule des empreintes) */
var resultatApplication;
require('./verifier-application.js')(erreur).then(function (r) {
  resultatApplication = r;
  terminer();
}, function (e) {
  erreur('Application : exception « ' + e.message + ' »');
  terminer();
});

function terminer() {
  console.log('Vérification du site « Ad altare Dei »');
  console.log('------------------------------------------');
  if (typeof nbConfigurations !== 'undefined') {
    console.log('Configurations contrôlées : ' + nbConfigurations + ' ; fiches contrôlées : ' + nbFiches + '.');
  }
  if (typeof resultatImpression !== 'undefined') {
    console.log('Impression : ' + resultatImpression.pages + ' pages ; ' + resultatImpression.feuilles + ' fiches pour la messe, la plus pleine à ' + Math.round(resultatImpression.pleine * 100) + ' % (' + resultatImpression.laPlusPleine + ').');
  }
  if (typeof resultatOrdo !== 'undefined') {
    console.log('Ordo : ' + resultatOrdo.jours + ' jours calculés (1990–2100) ; ' + resultatOrdo.references + ' jours de référence.');
  }
  if (typeof resultatMissel !== 'undefined') {
    console.log('Missel : ' + resultatMissel.parties + ' parties, ' + resultatMissel.elements + ' éléments, ' + resultatMissel.prefaces + ' préfaces ; propre : ' + resultatMissel.messes + ' messes, ' + resultatMissel.pieces + ' pièces.');
  }
  if (typeof resultatPrieres !== 'undefined') {
    console.log('Prières : ' + resultatPrieres.rubriques + ' rubriques, ' + resultatPrieres.prieres + ' prières, ' + resultatPrieres.textes + ' textes.');
  }
  if (typeof resultatChants !== 'undefined') {
    console.log('Chants : ' + resultatChants.rubriques + ' rubriques, ' + resultatChants.chants + ' chants, ' + resultatChants.textes + ' textes.');
  }
  if (typeof resultatReponses !== 'undefined') {
    console.log('Réponses : ' + resultatReponses.echanges + ' échanges, ' + resultatReponses.unites + ' réponses à apprendre, ' + resultatReponses.messes + ' messes à dérouler.');
  }
  if (typeof resultatGregorien !== 'undefined') {
    console.log('Grégorien : ' + resultatGregorien.partitions + ' partition(s) ; ' + resultatGregorien.pages + ' page(s) chargent exsurge.');
  }
  if (typeof resultatPolyphonie !== 'undefined') {
    console.log('Polyphonie : ' + resultatPolyphonie.pieces + ' pièce(s) ; ' + resultatPolyphonie.pages + ' page(s) chargent abcjs.');
  }
  if (typeof resultatApplication !== 'undefined') {
    console.log('Application : ' + resultatApplication.fichiers + ' fichiers en cache (' + (resultatApplication.poids / 1048576).toFixed(2) + ' Mo) ; simulation du service worker : ' + resultatApplication.simulation + '.');
  }
  avertissements.forEach(function (a) { console.log('Avertissement : ' + a); });
  erreurs.slice(0, 200).forEach(function (e) { console.log('ERREUR : ' + e); });
  if (erreurs.length > 200) console.log('… et ' + (erreurs.length - 200) + ' autres erreurs.');
  console.log(erreurs.length ? erreurs.length + ' erreur(s).' : 'Aucune erreur.');
  process.exit(erreurs.length ? 1 : 0);
}
