/* =========================================================================
   messe-du-jour.js — Suite complète de la messe d'un jour (missel.html)
   -------------------------------------------------------------------------
   Définit la variable globale MesseDuJour. À charger avant js/missel.js, qui
   affiche le résultat dans la vue « Messe du jour ». Ce fichier ne touche pas
   à la page et se lance aussi sous Node.js (outils/verifier-missel.js).

     1. situation(jour, code) : ce qui distingue la messe de ce jour, d'après
        l'Ordo (jour = Ordo.jour(…), code = la messe choisie ce jour-là) ;
     2. composer(ordinaire, situation, forme, propre) : les parties de la
        messe dans l'ordre, chacune avec ses éléments. Un élément de
        l'Ordinaire qui ne se dit pas ce jour-là est absent ; un emplacement
        « … du jour » est remplacé par la pièce du propre.

   Les conditions sont écrites dans les données de l'Ordinaire (champ « jour »,
   js/donnees-missel/ordinaire.js) ; leur sens est ici, d'après le Code des
   rubriques de 1960 et le Ritus servandus du Missel de 1962.
   Aucun texte liturgique ici : seulement quelques rubriques.
   ========================================================================= */

var MesseDuJour = (function () {
  'use strict';

  /* Messes dont le déroulement s'écarte trop de l'Ordinaire pour être suivi
     ici sans leurs textes : un avis les remplace. */
  var PARTICULIERES = {
    'jeudi-saint': 'La messe du soir du Jeudi saint a un déroulement propre',
    'quatre-temps-pentecote-mercredi': 'Ce jour-là, le *Glória* se dit après la première leçon',
    'quatre-temps-pentecote-samedi': 'Ce jour-là, le *Glória* se dit après les cinq leçons'
  };

  /* Une ou plusieurs leçons, avec leurs oraisons, précèdent l'épître */
  var AVEC_LECONS = /^quatre-temps-.+-(mercredi|samedi)$|^careme-4-mercredi$|^mercredi-saint$/;
  /* L'évangile est le récit de la Passion : ni salut, ni « Sequéntia » */
  var RECIT_DE_LA_PASSION = ['rameaux', 'mardi-saint', 'mercredi-saint'];
  /* Dimanches dont la messe, reprise en semaine, perd son trait */
  var AVANT_LE_CAREME = ['septuagesime', 'sexagesime', 'quinquagesime'];

  /* Un rite précède la messe et en change le début (rubrique 424) */
  var OMISSION = ', on omet les prières au bas de l’autel, *Aufer a nobis* et *Orámus te*.';
  var RITE_AVANT = {
    'cendres': 'Quand la messe suit la bénédiction et l’imposition des cendres' + OMISSION,
    'rameaux': 'Quand la messe suit la bénédiction et la procession des rameaux' + OMISSION,
    '02-02-purification': 'Quand la messe suit la bénédiction et la procession des cierges' + OMISSION
  };

  /* ---------------------------------------------------------------------
     1. Situation du jour
     --------------------------------------------------------------------- */
  function situation(r, code) {
    var d = r.date, p = Ordo.paques(d.annee);
    /* Jours écoulés depuis Pâques (négatif avant) */
    var ecart = Math.round((Date.UTC(d.annee, d.mois - 1, d.jour) - Date.UTC(p.a, p.m - 1, p.j)) / 86400000);
    function entre(debut, fin) { return ecart >= debut && ecart <= fin; }
    /* Messe du temps (dimanche, férie, octave), et non d'un saint */
    var duTemps = r.type === 'dimanche' || r.type === 'ferie' || r.type === 'octave';
    var defunts = r.preface === 'defunts';
    var passion = entre(-14, -3);
    return {
      code: code,
      ordo: r,
      dimanche: d.semaine === 0,
      ferie: r.type === 'ferie',
      defunts: defunts,
      passion: passion,
      /* Glória Patri du Lavabo et psaume 42 : ni aux défunts, ni aux messes
         du temps, du dimanche de la Passion au Jeudi saint */
      sansPsaume: defunts || (passion && duTemps),
      septuagesime: entre(-63, -1),
      tempsPascal: entre(0, 55),
      vidiAquam: entre(0, 49),
      octavePaques: entre(0, 6) && duTemps,
      lecons: AVEC_LECONS.test(code),
      recitPassion: RECIT_DE_LA_PASSION.indexOf(code) !== -1,
      dernierEvangile: code !== 'noel-jour',
      particuliere: PARTICULIERES[code] || ''
    };
  }

  /* Conditions du champ « jour » de l'Ordinaire */
  var CONDITIONS = {
    'jamais': function () { return false; },          // rubrique qui annonce un choix, ici déjà fait
    'aspersion': function (s) { return s.dimanche && s.code !== 'rameaux'; },
    'asperges-me': function (s) { return !s.vidiAquam; },
    'vidi-aquam': function (s) { return s.vidiAquam; },
    'hors-passion': function (s) { return !s.passion; },
    'psaume-42': function (s) { return !s.sansPsaume; },
    'gloria': function (s) { return s.ordo.gloria; },
    'credo': function (s) { return s.ordo.credo; },
    'defunts': function (s) { return s.defunts; },
    'hors-defunts': function (s) { return !s.defunts; },
    'sans-lecons': function (s) { return !s.lecons; },
    'hors-recit-passion': function (s) { return !s.recitPassion; },
    'octave-paques': function (s) { return s.octavePaques; },
    'renvoi-ordinaire': function (s) { return !s.defunts && !s.octavePaques; },
    'dernier-evangile': function (s) { return s.dernierEvangile; }
  };

  function seDit(el, s) {
    if (!el.jour) return true;
    return (Array.isArray(el.jour) ? el.jour : [el.jour]).every(function (c) { return CONDITIONS[c](s); });
  }

  /* ---------------------------------------------------------------------
     2. Chants entre l'épître et l'évangile
     --------------------------------------------------------------------- */
  /* Graduel, alléluia et trait qui se disent ce jour-là, puis la séquence :
     [{ cle, pascal }] ; pascal : texte du champ temps_pascal de la messe */
  function chants(s, propre) {
    var cles = ['graduel', 'alleluia', 'trait'];
    var pascals = s.tempsPascal ? cles.filter(function (c) { return propre.a(c, true); }) : [];
    var liste;
    if (pascals.length) {
      liste = pascals.map(function (c) { return { cle: c, pascal: true }; });
    } else {
      var alleluia = propre.a('alleluia'), trait = propre.a('trait');
      /* La messe donne les deux : le trait après la Septuagésime, sinon l'alléluia */
      if (alleluia && trait) { if (s.septuagesime) alleluia = false; else trait = false; }
      /* Féries de l'Avent ; vigile de Noël en semaine */
      if (s.ferie && /-avent$/.test(s.code)) alleluia = false;
      if (s.code === 'vigile-noel' && !s.dimanche) alleluia = false;
      if (s.ferie && AVANT_LE_CAREME.indexOf(s.code) !== -1) trait = false;
      liste = cles.filter(function (c) {
        return c === 'graduel' ? propre.a(c) : c === 'alleluia' ? alleluia : trait;
      }).map(function (c) { return { cle: c }; });
    }
    if (propre.a('sequence')) liste.push({ cle: 'sequence' });
    return liste.map(function (x) { return { type: 'piece', cle: x.cle, pascal: !!x.pascal, titre: true }; });
  }

  /* ---------------------------------------------------------------------
     3. Composition
     --------------------------------------------------------------------- */
  function copie(el, champs) {
    var c = {}, k;
    for (k in el) c[k] = el[k];
    for (k in champs) c[k] = champs[k];
    return c;
  }
  function rubrique(fr) { return { type: 'rubrique', niveau: 'rubrique', fr: fr }; }

  /* « Sequéntia + sancti Evangélii secúndum N. » : la croix de l'Ordinaire
     dans le titre de l'évangile du jour */
  function avecCroix(titre) { return titre.indexOf('+') === -1 ? titre.replace(/^(\S+) /, '$1 + ') : titre; }

  /* Éléments d'une partie de l'Ordinaire, pour ce jour.
       emplacements   emplacement de l'Ordinaire → pièce du propre */
  function elementsDuJour(partie, s, forme, propre, emplacements) {
    var liste = [], chantsPoses = false;
    if (partie.id === 'ordinaire-prieres-bas-autel' && RITE_AVANT[s.code]) liste.push(rubrique(RITE_AVANT[s.code]));

    partie.elements.forEach(function (el) {
      if (el.formes && el.formes.indexOf(forme) === -1) return;
      if (!seDit(el, s)) return;

      if (el.type === 'rubrique') {
        liste.push(copie(el, { fr: (s.defunts && el.fr_defunts) || el.fr_jour || el.fr }));
        return;
      }
      if (el.type === 'propre') {
        var cle = emplacements[el.fr];
        if (['graduel', 'alleluia', 'trait'].indexOf(cle) !== -1) {
          if (!propre.enLigne) liste.push(el);
          else if (!chantsPoses) { liste = liste.concat(chants(s, propre)); chantsPoses = true; }
          return;
        }
        if (!propre.enLigne) liste.push(el);
        else liste.push({ type: 'piece', cle: cle, pascal: s.tempsPascal && propre.a(cle, true) });
        /* Leçons, avant l'épître ; oraison sur le peuple, après la postcommunion */
        if (cle === 'collecte' && propre.a('lectures')) liste.push({ type: 'piece', cle: 'lectures' });
        else if (cle === 'collecte' && s.lecons) liste.push(rubrique('Des leçons et des oraisons propres se disent ici, avant l’épître.'));
        return;
      }

      /* Textes de l'Ordinaire que le jour modifie */
      if (el.id === 'sequentia' && propre.titreEvangile) {
        el = copie(el, { la: avecCroix(propre.titreEvangile.la), fr: avecCroix(propre.titreEvangile.fr) });
      } else if (el.id === 'deus-qui-humanae' && s.defunts) {
        /* L'eau n'est pas bénite : pas de signe de croix */
        el = copie(el, { la: el.la.replace('+ ', ''), fr: el.fr.replace('+ ', '') });
      } else if (el.id === 'communicantes' && s.ordo.communicantes) {
        liste.push(propre.a('communicantes') ? { type: 'communicantes', commun: el }
          : rubrique('Ce jour a un *Communicántes* propre.'));
        return;
      } else if (el.id === 'hanc-igitur' && s.ordo.hancIgitur) {
        liste.push(propre.a('hanc_igitur') ? { type: 'piece', cle: 'hanc_igitur' }
          : rubrique('Ce jour a un *Hanc ígitur* propre.'));
        return;
      }
      liste.push(el);
    });

    if (partie.id === 'ordinaire-preface') liste.push({ type: 'preface', id: s.ordo.preface });
    if (partie.id === 'ordinaire-postcommunion' && propre.a('oraison_sur_peuple')) {
      liste.push({ type: 'piece', cle: 'oraison_sur_peuple', titre: true });
    }
    if (partie.id === 'ordinaire-dernier-evangile' && s.code === 'rameaux') {
      return [rubrique('Quand la messe suit la bénédiction et la procession des rameaux, il n’y a pas de dernier évangile ; aux autres messes de ce jour, il est propre.')];
    }
    return liste;
  }

  /* La messe entière : [{ partie, elements }], sans les parties qui ne se
     disent pas.
       propre   { enLigne, a(cle, pascal), titreEvangile: { la, fr } } :
                ce que js/missel.js connaît de la messe choisie */
  function composer(ordinaire, s, forme, propre, emplacements) {
    return ordinaire.filter(function (p) { return seDit(p, s); }).map(function (p) {
      return { partie: p, elements: elementsDuJour(p, s, forme, propre, emplacements) };
    }).filter(function (x) { return x.elements.length; });
  }

  /* Coupe le Communicantes commun là où le propre s'arrête :
     « sed et beáti Ioseph ». Renvoie la fin { la, fr }, ou null. */
  function suiteDuCommunicantes(commun) {
    var la = commun.la.indexOf('sed et beáti Ioseph'), fr = commun.fr.indexOf('puis celle du bienheureux Joseph');
    return la === -1 || fr === -1 ? null : { la: commun.la.slice(la), fr: commun.fr.slice(fr) };
  }

  return {
    CONDITIONS: CONDITIONS,
    PARTICULIERES: PARTICULIERES,
    RITE_AVANT: RITE_AVANT,
    situation: situation,
    composer: composer,
    suiteDuCommunicantes: suiteDuCommunicantes
  };
})();
