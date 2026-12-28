/* =========================================================================
   app.js — Moteur et interface du site
   -------------------------------------------------------------------------
   Trois blocs :
     1. Moteur    : calculs purs, sans page web (configuration, rôles,
                    cumuls, conditions, fiches, vue d'ensemble, plan).
                    Il est aussi utilisé par outils/verifier.js sous Node.
     2. Rendu     : fabrique le HTML (sous forme de texte) à partir des
                    résultats du moteur. Également testé par le vérificateur.
     3. Interface : relie le formulaire, la page, le plan et la mémoire du
                    navigateur. Ne s'exécute que dans un navigateur.

   Le moteur ne contient aucun contenu liturgique : tout est dans
   js/donnees/. Pour corriger une action, on modifie un fichier de données.
   ========================================================================= */

(function (global) {
  'use strict';

  /* =======================================================================
     1. MOTEUR
     ======================================================================= */

  var ORDRE_TYPES = ['basse', 'chantee', 'solennelle', 'pontificale'];

  var Moteur = {

    /* Liste des types de messe définis, dans l'ordre d'affichage.
       Un type ajouté plus tard dans un nouveau fichier apparaît à la fin. */
    listeTypes: function () {
      var liste = ORDRE_TYPES.filter(function (t) { return DONNEES_TYPES[t]; });
      Object.keys(DONNEES_TYPES).forEach(function (t) {
        if (liste.indexOf(t) === -1) liste.push(t);
      });
      return liste;
    },

    /* Nom de la configuration : « avecEveque » ou « sansEveque ». */
    cleConfiguration: function (type, eveque) {
      var T = DONNEES_TYPES[type];
      if (T.evequeObligatoire || !T.configurations.sansEveque) return 'avecEveque';
      if (!T.configurations.avecEveque) return 'sansEveque';
      return eveque ? 'avecEveque' : 'sansEveque';
    },

    configuration: function (etat) {
      var T = DONNEES_TYPES[etat.type];
      return T.configurations[Moteur.cleConfiguration(etat.type, etat.eveque)];
    },

    /* La case « évêque » peut-elle être modifiée pour ce type ? */
    evequeModifiable: function (type) {
      var T = DONNEES_TYPES[type];
      return !T.evequeObligatoire && !!T.configurations.sansEveque && !!T.configurations.avecEveque;
    },

    /* Options facultatives prévues par la configuration (ex. aspersion),
       quel que soit le nombre de servants. */
    facultativesDeConfiguration: function (etat) {
      var cfg = Moteur.configuration(etat);
      return (cfg.facultatives || []).filter(function (f) {
        return typeof PARTIES_FACULTATIVES !== 'undefined' && PARTIES_FACULTATIVES[f];
      });
    },

    /* Options facultatives proposées pour cet état : celles de la
       configuration dont la condition « si » éventuelle est remplie
       (ex. épître chantée par le cérémoniaire : seulement s'il y a un
       cérémoniaire, donc à partir d'un certain nombre de servants). */
    facultativesProposees: function (etat) {
      var presents = Moteur.rolesPresents(etat);
      return Moteur.facultativesDeConfiguration(etat).filter(function (f) {
        return Moteur.conditionVraie(PARTIES_FACULTATIVES[f].si, etat, presents);
      });
    },

    /* Composition (rôles de servants et cumuls) pour le nombre de servants
       choisi. Si le nombre exact manque, on prend la plus grande composition
       inférieure (le vérificateur signale ce manque). */
    composition: function (etat) {
      var cfg = Moteur.configuration(etat);
      var choisie = null;
      cfg.compositions.forEach(function (c) {
        if (c.n === etat.servants) choisie = c;
      });
      if (!choisie) {
        cfg.compositions.forEach(function (c) {
          if (c.n <= etat.servants && (!choisie || c.n > choisie.n)) choisie = c;
        });
      }
      return choisie || cfg.compositions[0];
    },

    /* Rôles présents en tant que personnes distinctes : clergé puis servants. */
    rolesPresents: function (etat) {
      var cfg = Moteur.configuration(etat);
      return cfg.clerge.concat(Moteur.composition(etat).roles);
    },

    /* Rôles proposés dans la liste, en deux groupes. */
    rolesDisponibles: function (etat) {
      return {
        clerge: Moteur.configuration(etat).clerge.slice(),
        servants: Moteur.composition(etat).roles.slice()
      };
    },

    /* Fonctions qu'un rôle reprend à d'autres rôles absents. */
    fonctionsAbsorbees: function (etat, roleId) {
      var cumuls = Moteur.composition(etat).cumuls || {};
      return (cumuls[roleId] || []).slice();
    },

    /* Fonctions reprises par un rôle mais déjà décrites dans sa propre fiche
       (champ « integres » d'une composition) : elles sont annoncées dans
       « Fonctions cumulées », sans ajout d'actions « au titre de ». */
    fonctionsIntegrees: function (etat, roleId) {
      var integres = Moteur.composition(etat).integres || {};
      return (integres[roleId] || []).slice();
    },

    /* Une valeur « redige » vaut true/false, ou { sansEveque: …, avecEveque: … }
       quand une seule des deux configurations est rédigée. */
    estRedige: function (valeur, etat) {
      if (valeur && typeof valeur === 'object') return !!valeur[Moteur.cleConfiguration(etat.type, etat.eveque)];
      return !!valeur;
    },

    /* Valeur qui peut dépendre de la configuration (posture, position,
       en-tête de fiche, liste des rôles en préparation) :
       - une valeur simple ;
       - un objet { sansEveque: …, avecEveque: … } ;
       - une liste de variantes [{ si: {…}, texte: … }, …] : la première
         dont la condition est remplie est retenue (même forme de condition
         que pour une action, par exemple { avec: ['aspersion'] }). */
    selonConfig: function (valeur, etat, presents) {
      if (Moteur.estVariantes(valeur)) {
        var p = presents || Moteur.rolesPresents(etat);
        for (var i = 0; i < valeur.length; i++) {
          if (Moteur.conditionVraie(valeur[i].si, etat, p)) return Moteur.selonConfig(valeur[i].texte, etat, p);
        }
        return '';
      }
      if (valeur && typeof valeur === 'object' && !Array.isArray(valeur) &&
          (valeur.hasOwnProperty('sansEveque') || valeur.hasOwnProperty('avecEveque'))) {
        return Moteur.selonConfig(valeur[Moteur.cleConfiguration(etat.type, etat.eveque)], etat, presents);
      }
      return valeur;
    },

    /* Une valeur est-elle une liste de variantes conditionnelles ? */
    estVariantes: function (valeur) {
      return Array.isArray(valeur) && valeur.length > 0 && valeur.every(function (v) {
        return v && typeof v === 'object' && v.hasOwnProperty('texte');
      });
    },

    /* Rôle d'un type rédigé dont la fiche reste à écrire (phase découpée). */
    roleEnPreparation: function (etat, roleId) {
      var liste = Moteur.selonConfig(DONNEES_TYPES[etat.type].rolesEnPreparation, etat) || [];
      return liste.indexOf(roleId) !== -1;
    },

    typeRedige: function (etat) {
      return Moteur.estRedige(DONNEES_TYPES[etat.type].redige, etat);
    },

    /* Rôle qui reprend la fonction d'un rôle absent (ou null). */
    titulaireDe: function (etat, roleId) {
      var comp = Moteur.composition(etat);
      var titulaire = null;
      [comp.cumuls || {}, comp.integres || {}].forEach(function (table) {
        Object.keys(table).forEach(function (r) {
          if (!titulaire && table[r].indexOf(roleId) !== -1) titulaire = r;
        });
      });
      return titulaire;
    },

    /* Remet un état quelconque (sauvegardé, saisi) dans les limites valides.
       Quand on change le type ou le nombre de servants, le rôle choisi peut
       disparaître : on prend alors le rôle qui reprend sa fonction, puis le
       remplaçant prévu dans les données, et à défaut la vue d'ensemble. */
    normaliserEtat: function (e) {
      e = e || {};
      var types = Moteur.listeTypes();
      var type = types.indexOf(e.type) !== -1 ? e.type : types[0];
      var T = DONNEES_TYPES[type];
      var eveque = Moteur.cleConfiguration(type, !!e.eveque) === 'avecEveque';
      var etat = { type: type, eveque: eveque, facultatives: [], servants: 0, role: 'ensemble' };
      var cfg = Moteur.configuration(etat);

      // Nombre de servants d'abord : certaines options en dépendent.
      var n = parseInt(e.servants, 10);
      if (isNaN(n)) n = cfg.servantsMin;
      etat.servants = Math.min(cfg.servantsMax, Math.max(cfg.servantsMin, n));

      var proposees = Moteur.facultativesProposees(etat);
      etat.facultatives = (e.facultatives || []).filter(function (f) { return proposees.indexOf(f) !== -1; });

      etat.role = Moteur.resoudreRole(etat, e.role, T);
      return etat;
    },

    resoudreRole: function (etat, role, T) {
      var presents = Moteur.rolesPresents(etat);
      if (role === 'ensemble') return 'ensemble';
      if (!role) return Moteur.composition(etat).roles[0] || 'ensemble';
      var essai = role;
      for (var i = 0; i < 4 && essai; i++) {
        if (presents.indexOf(essai) !== -1) return essai;
        var titulaire = Moteur.titulaireDe(etat, essai);
        if (titulaire) return titulaire;
        essai = (T.remplacements || {})[essai];
      }
      return 'ensemble';
    },

    /* Parties de la cérémonie pour cet état, parties facultatives insérées. */
    parties: function (etat) {
      var T = DONNEES_TYPES[etat.type];
      var index = {};
      DONNEES_COMMUN.parties.forEach(function (p) { index[p.id] = p; });
      var liste = T.parties.map(function (id) {
        var p = index[id] || { id: id, titre: id };
        return { id: id, titre: p.titre, note: p.note || '', facultative: null };
      });
      etat.facultatives.forEach(function (f) {
        var F = PARTIES_FACULTATIVES[f];
        if (!F.parties || !F.parties.length) return; // option sans partie propre
        var position = -1;
        liste.forEach(function (p, i) { if (position === -1 && p.id === F.insererAvant) position = i; });
        if (position === -1) position = 0;
        var ajout = F.parties.map(function (p) {
          return { id: p.id, titre: p.titre, note: p.note || '', facultative: f };
        });
        Array.prototype.splice.apply(liste, [position, 0].concat(ajout));
      });
      return liste;
    },

    /* Une condition « si » d'action est-elle remplie ? */
    conditionVraie: function (si, etat, presents) {
      if (!si) return true;
      if (si.hasOwnProperty('eveque') && !!si.eveque !== !!etat.eveque) return false;
      if (si.servantsMin != null && etat.servants < si.servantsMin) return false;
      if (si.servantsMax != null && etat.servants > si.servantsMax) return false;
      if (si.avec && !si.avec.every(function (f) { return etat.facultatives.indexOf(f) !== -1; })) return false;
      if (si.sans && si.sans.some(function (f) { return etat.facultatives.indexOf(f) !== -1; })) return false;
      if (si.rolePresent && presents.indexOf(si.rolePresent) === -1) return false;
      if (si.roleAbsent && presents.indexOf(si.roleAbsent) !== -1) return false;
      // unDesRoles : au moins un de ces rôles est présent ; aucunDesRoles : aucun ne l'est.
      if (si.unDesRoles && !si.unDesRoles.some(function (r) { return presents.indexOf(r) !== -1; })) return false;
      if (si.aucunDesRoles && si.aucunDesRoles.some(function (r) { return presents.indexOf(r) !== -1; })) return false;
      return true;
    },

    /* La partie est-elle rédigée pour ce type de messe ? */
    partieRedigee: function (etat, partie) {
      if (partie.facultative) {
        var F = PARTIES_FACULTATIVES[partie.facultative];
        return !!(F.types && F.types[etat.type] && Moteur.estRedige(F.types[etat.type].redige, etat));
      }
      return Moteur.typeRedige(etat);
    },

    /* Bloc de données brut d'un rôle pour une partie (ou null). */
    blocBrut: function (etat, roleId, partie) {
      var source;
      if (partie.facultative) {
        var F = PARTIES_FACULTATIVES[partie.facultative];
        source = F.types && F.types[etat.type] && F.types[etat.type].roles;
      } else {
        source = DONNEES_TYPES[etat.type].roles;
      }
      var r = source && source[roleId];
      return (r && r.deroule && r.deroule[partie.id]) || null;
    },

    /* Fiche complète d'un rôle : en-tête, cumuls, déroulé filtré par les
       conditions, réponses, points d'attention. Les actions des rôles
       absorbés sont ajoutées et marquées par leur « fonction ». */
    fiche: function (etat, roleId) {
      var T = DONNEES_TYPES[etat.type];
      var donnees = T.roles[roleId] || null;
      var presents = Moteur.rolesPresents(etat);
      var absorbes = Moteur.fonctionsAbsorbees(etat, roleId);
      var integres = Moteur.fonctionsIntegrees(etat, roleId);
      var enPreparation = !Moteur.typeRedige(etat) || !donnees || Moteur.roleEnPreparation(etat, roleId);

      var parties = Moteur.parties(etat).map(function (p) {
        var resultat = { id: p.id, titre: p.titre, note: p.note, facultative: p.facultative,
          posture: '', position: '', actions: [], enPreparation: false };
        if (enPreparation || !Moteur.partieRedigee(etat, p)) {
          resultat.enPreparation = true;
          return resultat;
        }
        [roleId].concat(absorbes).forEach(function (r) {
          var bloc = Moteur.blocBrut(etat, r, p);
          if (!bloc) return;
          if (!resultat.posture) resultat.posture = Moteur.selonConfig(bloc.posture, etat, presents) || '';
          if (!resultat.position) resultat.position = Moteur.selonConfig(bloc.position, etat, presents) || '';
          (bloc.actions || []).forEach(function (a) {
            if (!Moteur.conditionVraie(a.si, etat, presents)) return;
            var copie = {};
            Object.keys(a).forEach(function (k) { copie[k] = a[k]; });
            copie.fonction = (r === roleId) ? null : r;
            resultat.actions.push(copie);
          });
        });
        return resultat;
      });

      // Points d'attention : ceux du rôle, puis ceux des fonctions reprises.
      // Un point est un texte, ou { si: {…}, texte: '…' } s'il dépend d'une condition.
      var attention = [];
      [roleId].concat(absorbes).forEach(function (r) {
        var d = T.roles[r];
        if (!d || !d.attention) return;
        d.attention.forEach(function (t) {
          if (typeof t === 'object' && !Moteur.conditionVraie(t.si, etat, presents)) return;
          attention.push({ texte: typeof t === 'object' ? t.texte : t, fonction: r === roleId ? null : r });
        });
      });

      // En-tête : chaque champ peut dépendre de la configuration.
      var entete = {};
      ['resume', 'vetements', 'objets', 'placeDebut'].forEach(function (k) {
        entete[k] = donnees ? (Moteur.selonConfig(donnees[k], etat, presents) || '') : '';
      });

      return {
        roleId: roleId,
        info: DONNEES_COMMUN.roles[roleId],
        donnees: donnees,
        entete: entete,
        absorbes: absorbes,
        integres: integres,
        enPreparation: enPreparation,
        parties: parties,
        attention: attention
      };
    },

    /* Vue d'ensemble : pour chaque partie, le bloc de chaque rôle présent. */
    ensemble: function (etat) {
      var roles = Moteur.rolesPresents(etat);
      var fiches = {};
      roles.forEach(function (r) { fiches[r] = Moteur.fiche(etat, r); });
      var parties = Moteur.parties(etat).map(function (p, i) {
        var cellules = {};
        roles.forEach(function (r) { cellules[r] = fiches[r].parties[i]; });
        return { id: p.id, titre: p.titre, note: p.note, cellules: cellules };
      });
      return { roles: roles, fiches: fiches, parties: parties };
    },

    /* Marqueurs du plan pour une partie. Le rôle choisi est mis en évidence ;
       si une action précise est sélectionnée, on prend sa position. */
    /* Ordre chronologique des « moments » d'une partie : liste donnée par le
       type de messe (champ « moments »), ou par la partie facultative. */
    ordreMoments: function (etat, partieId) {
      var T = DONNEES_TYPES[etat.type];
      var ordre = (T.moments && T.moments[partieId]) || null;
      etat.facultatives.forEach(function (f) {
        var D = PARTIES_FACULTATIVES[f].types && PARTIES_FACULTATIVES[f].types[etat.type];
        if (!ordre && D && D.moments && D.moments[partieId]) ordre = D.moments[partieId];
      });
      return ordre;
    },

    /* Rang de chaque action d'une liste dans l'ordre des moments : une action
       sans « moment » se place juste après la dernière action datée qui la
       précède dans la fiche (rang + 0,5), ou au début (-0,5). */
    rangs: function (actions, ordre) {
      var dernier = -1;
      return actions.map(function (a) {
        var i = a.moment ? ordre.indexOf(a.moment) : -1;
        if (i !== -1) { dernier = i; return i; }
        return dernier + 0.5;
      });
    },

    /* Étapes de position d'un rôle dans une partie, datées par leur rang :
       chaque action donne sa « position » à son rang ; « parcours » (liste de
       { moment, position }) la fait passer ailleurs à des moments plus
       tardifs ; « positionApres » donne l'endroit où elle le laisse, juste
       après son rang. Une action marquée « horsPlan » (cas d'exception, par
       exemple quand personne ne communie) n'entre pas dans le plan. */
    etapesPosition: function (partie, ordre) {
      var rangs = Moteur.rangs(partie.actions, ordre);
      var etapes = [];
      partie.actions.forEach(function (a, i) {
        if (a.horsPlan) return;
        var r = rangs[i];
        if (a.position) etapes.push({ rang: r, position: a.position, action: a });
        (a.parcours || []).forEach(function (p) {
          var j = ordre.indexOf(p.moment);
          if (j !== -1) etapes.push({ rang: j, position: p.position });
        });
        if (a.positionApres) etapes.push({ rang: r + 0.25, position: a.positionApres });
      });
      return etapes;
    },

    /* Position d'un rôle à un instant donné (rang t) : la dernière étape de
       rang inférieur ou égal à t (une action non datée de même rang ne compte
       que si elle a le même signal) ; sinon l'endroit où l'a laissé la partie
       précédente (« depart ») ; sinon la place de la partie. */
    positionAuRang: function (partie, ordre, t, signal, depart) {
      var choix = null;
      Moteur.etapesPosition(partie, ordre).forEach(function (e) {
        if (e.rang > t) return;
        if (e.rang === t && e.action && !e.action.moment && e.action.signal !== signal) return;
        if (!choix || e.rang >= choix.rang) choix = e;
      });
      if (choix) return choix.position;
      return depart || partie.position;
    },

    /* Endroit où un rôle se trouve à la fin d'une partie. */
    positionFinale: function (partie, ordre) {
      if (!partie || partie.enPreparation) return '';
      if (ordre) return Moteur.positionAuRang(partie, ordre, Infinity, null, '');
      var der = partie.actions.filter(function (a) { return !a.horsPlan; }).pop();
      if (der) {
        var p = der.parcours && der.parcours.length ? der.parcours[der.parcours.length - 1].position : '';
        return der.positionApres || p || der.position || partie.position;
      }
      return partie.position;
    },

    marqueurs: function (etat, partieId, roleChoisi, indexAction) {
      var liste = [];
      // Action choisie : les autres rôles sont placés à l'action qui lui correspond
      // dans le temps (voir positionAuRang) ; sans ordre des moments pour la
      // partie : même « moment », à défaut même signal, sinon place de la partie.
      var choisie = null, rangChoisi = null;
      var ordre = Moteur.ordreMoments(etat, partieId);
      if (indexAction != null) {
        Moteur.fiche(etat, roleChoisi).parties.forEach(function (p) {
          if (p.id === partieId && p.actions[indexAction]) {
            choisie = p.actions[indexAction];
            if (ordre) rangChoisi = Moteur.rangs(p.actions, ordre)[indexAction];
          }
        });
      }
      Moteur.rolesPresents(etat).forEach(function (r) {
        var f = Moteur.fiche(etat, r);
        var partie = null, precedente = null;
        f.parties.forEach(function (p, i) { if (p.id === partieId) { partie = p; precedente = f.parties[i - 1] || null; } });
        if (!partie || partie.enPreparation) return;
        var position = partie.position;
        if (r === roleChoisi && indexAction != null && partie.actions[indexAction]) {
          position = partie.actions[indexAction].position || position;
        } else if (choisie && ordre && partie.actions.some(function (a) { return a.moment || a.parcours; })) {
          // Rôle dont les actions de la partie sont datées : on suit le déroulement.
          var depart = precedente ? Moteur.positionFinale(precedente, Moteur.ordreMoments(etat, precedente.id)) : '';
          position = Moteur.positionAuRang(partie, ordre, rangChoisi, choisie.signal, depart);
        } else if (choisie) {
          // Sinon : même « moment », à défaut même signal, sinon place de la partie.
          var pareille = partie.actions.filter(function (a) { return choisie.moment && a.moment === choisie.moment; })[0] ||
            partie.actions.filter(function (a) { return a.signal === choisie.signal; })[0];
          if (pareille && pareille.position) position = pareille.position;
        }
        if (!position || !DONNEES_COMMUN.positions[position]) return;
        var info = DONNEES_COMMUN.roles[r];
        liste.push({ role: r, abrev: info.abrev, nom: info.nom, position: position, principal: r === roleChoisi });
      });
      return liste;
    },

    /* Résumé d'une ligne pour le panneau replié sur téléphone. */
    resume: function (etat) {
      var T = DONNEES_TYPES[etat.type];
      var morceaux = [T.nomCourt || T.nom];
      if (etat.eveque) morceaux.push(T.evequeObligatoire ? 'évêque célébrant' : 'évêque présent');
      etat.facultatives.forEach(function (f) { morceaux.push(PARTIES_FACULTATIVES[f].libelleCourt || f); });
      morceaux.push(etat.servants + (etat.servants > 1 ? ' servants' : ' servant'));
      morceaux.push(etat.role === 'ensemble' ? 'Vue d’ensemble' : DONNEES_COMMUN.roles[etat.role].nom);
      return morceaux.join(' · ');
    }
  };


  /* =======================================================================
     2. RENDU (fabrique du HTML sous forme de texte)
     ======================================================================= */

  function echapper(texte) {
    return String(texte == null ? '' : texte)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  /* Transforme le balisage des données en HTML :
     *latin* → italique ; [[cle]] ou [[cle|texte]] → lien vers le glossaire. */
  function lienTerme(cle, mot) {
    return '<a href="#glossaire-' + cle + '" class="terme" data-terme="' + cle + '">' + mot + '</a>';
  }
  function baliser(texte) {
    var s = echapper(texte);
    s = s.replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, function (tout, cle, affiche) {
      var entree = DONNEES_COMMUN.glossaire[cle];
      if (!entree) return affiche || cle;
      var mot = affiche || (entree.terme.charAt(0).toLowerCase() + entree.terme.slice(1));
      return lienTerme(cle, mot);
    });
    s = s.replace(/\*([^*]+)\*/g, '<i lang="la">$1</i>');
    return typographie(s);
  }

  /* Mots du glossaire : chaque terme écrit dans un texte devient un lien,
     au singulier comme au pluriel. Le motif, calculé une fois, met les
     tournures les plus longues d'abord (« canon d'autel » avant « canon »). */
  var LETTRE = 'A-Za-zÀ-ÖØ-öø-ÿŒœ';
  var motifGlossaire = null;   // { tous, termes: [{ cle, motif }] }
  function motifDe(mot) {
    return mot.split(' ').map(function (m) { return m + '[sx]?'; }).join('\\s+');
  }
  function preparerGlossaire() {
    var formes = [];
    Object.keys(DONNEES_COMMUN.glossaire).forEach(function (cle) {
      var g = DONNEES_COMMUN.glossaire[cle];
      (g.mots || [g.terme]).forEach(function (m) { formes.push({ cle: cle, mot: m }); });
      (g.sauf || []).forEach(function (m) { formes.push({ cle: null, mot: m }); });
    });
    formes.sort(function (a, b) { return b.mot.length - a.mot.length; });
    motifGlossaire = {
      tous: new RegExp('(^|[^-' + LETTRE + '])(' + formes.map(function (f) { return motifDe(f.mot); }).join('|') + ')(?![-' + LETTRE + '])', 'gi'),
      termes: formes.map(function (f) { return { cle: f.cle, motif: new RegExp('^' + motifDe(f.mot) + '$', 'i') }; })
    };
  }
  function cleDuTerme(mot) {
    var trouve = motifGlossaire.termes.filter(function (t) { return t.motif.test(mot); })[0];
    return trouve ? trouve.cle : null;
  }
  /* html : texte déjà balisé. Un lien existant et le latin en italique
     restent tels quels, sauf un terme latin entier (« in plano »).
     sauf : terme à ne pas lier (celui dont on lit la définition). */
  function lierGlossaire(html, sauf) {
    if (!motifGlossaire) preparerGlossaire();
    return html.split(/(<a [^>]*>.*?<\/a>|<i [^>]*>.*?<\/i>)/).map(function (morceau, i) {
      var cle;
      if (i % 2) {
        cle = /^<i /.test(morceau) && cleDuTerme(morceau.replace(/<[^>]*>/g, ''));
        return cle && cle !== sauf ? lienTerme(cle, morceau) : morceau;
      }
      return morceau.replace(motifGlossaire.tous, function (tout, avant, mot) {
        cle = cleDuTerme(mot);
        return cle && cle !== sauf ? avant + lienTerme(cle, mot) : tout;
      });
    }).join('');
  }
  var dejaFormates = {};   // les mêmes phrases reviennent d'une fiche à l'autre
  function formater(texte, sauf) {
    var memoire = (sauf || '') + '|' + texte;
    if (!dejaFormates.hasOwnProperty(memoire)) dejaFormates[memoire] = lierGlossaire(baliser(texte), sauf);
    return dejaFormates[memoire];
  }

  /* Typographie française (affichage seulement) : espace fine insécable
     (U+202F) avant ; : ! ? » et après «, pour qu'un signe ne commence
     jamais une ligne. Les données gardent des espaces ordinaires. */
  function typographie(s) {
    return s.replace(/ ([;:!?»])/g, ' $1').replace(/« /g, '« ');
  }

  function etiquetteNiveau(niveau) {
    // Le niveau « à vérifier » ne s'affiche jamais sur le site (règle de
    // CLAUDE.md) : le point est suivi dans A_VERIFIER.md seulement.
    if (niveau === 'verifier') return '';
    var n = DONNEES_COMMUN.niveaux[niveau] || { libelle: niveau, explication: '' };
    return '<span class="niveau niveau-' + echapper(niveau) + '" title="' + echapper(n.explication) + '">' +
      echapper(n.libelle) + '</span>';
  }

  function nomPosition(id) {
    var p = DONNEES_COMMUN.positions[id];
    return p ? p.nom : id;
  }

  function nomRole(id) {
    return DONNEES_COMMUN.roles[id] ? DONNEES_COMMUN.roles[id].nom : id;
  }

  /* Page « Apprendre les réponses » : elle traite la messe basse seule, et
     n'existe pas à côté du fichier unique (dist/, outils/assembler.js) */
  function lienReponses(type, role) {
    var fichierUnique = typeof document !== 'undefined' && document.documentElement &&
      document.documentElement.hasAttribute('data-fichier-unique');
    if (type !== 'basse' || !/^servant/.test(role) || fichierUnique) return '';
    return '<p class="lien-reponses"><a href="reponses.html">Apprendre les réponses</a></p>';
  }

  var EN_PREPARATION = 'Contenu en préparation';

  var Rendu = {

    formater: formater,
    EN_PREPARATION: EN_PREPARATION,

    /* Une action, avec son signal, son geste et ses précisions. */
    action: function (a, partieId, index) {
      var h = '<li class="action" tabindex="0" data-partie="' + echapper(partieId) + '" data-index="' + index + '">';
      // Niveau (et fonction reprise) d'abord : la feuille de style les place
      // dans la marge, comme les notes marginales d'un missel.
      h += '<p class="etiquettes">' + etiquetteNiveau(a.niveau);
      if (a.fonction) h += ' <span class="fonction">au titre de : ' + echapper(nomRole(a.fonction)) + '</span>';
      h += '</p>';
      h += '<p class="signal"><span class="champ">Signal</span> ' + formater(a.signal) + '</p>';
      h += '<p class="geste">' + formater(a.action) + '</p>';
      var meta = [];
      if (a.position) meta.push('<span class="champ">Position</span> ' + formater(nomPosition(a.position)));
      if (a.texte) meta.push('<span class="champ">Texte</span> <i lang="la" class="texte-dit">' + baliser(a.texte) + '</i>');
      if (a.voix) meta.push('<span class="champ">Voix</span> ' + formater(DONNEES_COMMUN.voix[a.voix] || a.voix));
      if (a.livre) meta.push('<span class="champ">Livre</span> ' + formater(a.livre));
      if (meta.length) h += '<p class="meta">' + meta.join('<span class="sep"> · </span>') + '</p>';
      if (a.note) h += '<p class="note">' + formater(a.note) + '</p>';
      h += '</li>';
      return h;
    },

    /* Fine ligne en bas d'une partie : un clic la referme. */
    fermeturePartie: function (titre) {
      return '<button type="button" class="fermer-partie" title="Refermer" aria-label="Refermer « ' + echapper(titre) + ' »"></button>';
    },

    /* Une partie du déroulé (section dépliable). */
    partie: function (p) {
      var h = '<details class="partie" id="partie-' + echapper(p.id) + '" data-partie="' + echapper(p.id) + '">';
      h += '<summary><span class="titre-partie">' + echapper(p.titre) + '</span></summary>';
      h += '<div class="corps-partie">';
      if (p.note) h += '<p class="note-partie">' + formater(p.note) + '</p>';
      if (p.enPreparation) {
        h += '<p class="preparation">' + EN_PREPARATION + '.</p>';
      } else {
        h += '<p class="posture"><span class="champ">Posture</span> ' + formater(p.posture) + '</p>';
        if (p.position) h += '<p class="position-partie"><span class="champ">Place</span> ' + formater(nomPosition(p.position)) + '</p>';
        if (p.actions.length) {
          h += '<ol class="actions">';
          p.actions.forEach(function (a, i) { h += Rendu.action(a, p.id, i); });
          h += '</ol>';
        } else {
          h += '<p class="aucune-action">Rien d’autre à faire : garder la posture indiquée et suivre la cérémonie.</p>';
        }
      }
      h += '<div class="emplacement-plan"></div>' + Rendu.fermeturePartie(p.titre) + '</div></details>';
      return h;
    },

    /* Fiche complète d'un rôle. */
    fiche: function (etat, f) {
      var info = f.info;
      var d = f.entete || {};
      var h = '<article class="fiche">';

      // 1. En-tête
      h += '<header id="section-entete" class="entete-fiche">';
      h += '<h2>' + echapper(info.nom) + (info.latin ? ' <i lang="la" class="latin-role">' + echapper(info.latin) + '</i>' : '') + '</h2>';
      h += '<p class="config-rappel">' + echapper(Moteur.resume(etat)) + '</p>';
      if (f.enPreparation) {
        h += '<p class="preparation">' + EN_PREPARATION + ' : la fiche de cette fonction sera rédigée dans une prochaine phase.</p>';
      } else {
        h += '<p class="resume-role">' + formater(d.resume) + '</p>';
        h += '<dl class="caracteristiques">';
        h += '<dt>Vêtements</dt><dd>' + formater(d.vetements) + '</dd>';
        h += '<dt>Objets portés</dt><dd>' + formater(d.objets) + '</dd>';
        h += '<dt>Place au début</dt><dd>' + formater(d.placeDebut) + '</dd>';
        h += '</dl>' + lienReponses(etat.type, f.roleId);
      }
      h += '</header>';

      // 2. Fonctions cumulées
      h += '<section id="section-cumuls" class="section-fiche"><h3>Fonctions cumulées</h3>';
      var effectif = etat.servants + (etat.servants > 1 ? ' servants' : ' servant');
      if (f.absorbes.length) {
        h += '<p>Avec ' + effectif +
          ', cette fonction comprend aussi les suivantes. Les actions correspondantes sont intégrées au déroulé et marquées « au titre de… ».</p><ul>';
        f.absorbes.forEach(function (r) {
          var dr = DONNEES_TYPES[etat.type].roles[r];
          h += '<li><strong>' + echapper(nomRole(r)) + '</strong>' + (dr && dr.resume ? ' — ' + formater(Moteur.selonConfig(dr.resume, etat)) : '') + '</li>';
        });
        h += '</ul>';
      }
      if (f.integres && f.integres.length) {
        h += '<p>Avec ' + effectif + ', cette fonction reprend ' + (f.absorbes.length ? 'encore ' : '') +
          'les suivantes ; les actions correspondantes sont déjà décrites dans le déroulé ci-dessous.</p><ul>';
        f.integres.forEach(function (r) { h += '<li><strong>' + echapper(nomRole(r)) + '</strong></li>'; });
        h += '</ul>';
      }
      if (!f.absorbes.length && !(f.integres && f.integres.length)) {
        h += '<p>Aucune : dans cette configuration, cette fonction n’en reprend aucune autre.</p>';
      }
      h += '</section>';

      // 3. Déroulé
      h += '<section id="section-deroule" class="section-fiche"><h3>Déroulé</h3>';
      h += '<p class="legende-niveaux">Niveaux : ' + etiquetteNiveau('rubrique') + ' ' + etiquetteNiveau('usage') + '</p>';
      f.parties.forEach(function (p) { h += Rendu.partie(p); });
      h += '</section>';

      // 4. Points d'attention
      h += '<section id="section-attention" class="section-fiche"><h3>Points d’attention</h3>';
      if (f.attention.length) {
        h += '<ul class="attention">';
        f.attention.forEach(function (a) {
          h += '<li>' + (a.fonction ? '<span class="fonction">' + echapper(nomRole(a.fonction)) + '</span> ' : '') + formater(a.texte) + '</li>';
        });
        h += '</ul>';
      } else {
        h += '<p class="preparation">' + EN_PREPARATION + '.</p>';
      }
      h += '</section>';

      h += '</article>';
      return typographie(h);
    },

    /* Sommaire des sections et des parties (colonne centrale). */
    sommaire: function (f) {
      var h = '<details class="sommaire"><summary>Sommaire</summary><ol>';
      h += '<li><a href="#section-entete">En-tête</a></li>';
      h += '<li><a href="#section-cumuls">Fonctions cumulées</a></li>';
      h += '<li><a href="#section-deroule">Déroulé</a><ol>';
      f.parties.forEach(function (p) {
        h += '<li><a href="#partie-' + echapper(p.id) + '" data-ouvrir="' + echapper(p.id) + '">' + echapper(p.titre) + '</a></li>';
      });
      h += '</ol></li>';
      h += '<li><a href="#section-attention">Points d’attention</a></li>';
      h += '</ol></details>';
      return h;
    },

    /* Contenu court d'une cellule de la vue d'ensemble. */
    cellule: function (p) {
      if (!p || p.enPreparation) return '<p class="preparation">' + EN_PREPARATION + '</p>';
      var h = '<p class="posture">' + formater(p.posture) + '</p>';
      if (p.actions.length) {
        h += '<ul class="actions-courtes">';
        p.actions.forEach(function (a) {
          h += '<li><span class="signal-court">' + formater(a.signal) + '</span> → ' + formater(a.action) + ' ' + etiquetteNiveau(a.niveau) +
            (a.fonction ? ' <span class="fonction">' + echapper(nomRole(a.fonction)) + '</span>' : '') + '</li>';
        });
        h += '</ul>';
      }
      return h;
    },

    /* Vue d'ensemble : tableau (ordinateur) et liste par moment (téléphone). */
    ensemble: function (etat, e) {
      var h = '<article class="vue-ensemble">';
      h += '<header id="section-entete" class="entete-fiche"><h2>Vue d’ensemble</h2>';
      h += '<p class="config-rappel">' + echapper(Moteur.resume(etat)) + '</p>';
      h += '<p>Pour chaque moment de la cérémonie, ce que fait chaque fonction au même instant. Cliquer sur une case montre le plan du chœur pour ce moment.</p>';
      h += '<p class="legende-niveaux">Niveaux : ' + etiquetteNiveau('rubrique') + ' ' + etiquetteNiveau('usage') + '</p>';
      // Rôles et cumuls
      h += '<ul class="liste-roles">';
      e.roles.forEach(function (r) {
        var abs = e.fiches[r].absorbes;
        h += '<li><span class="abrev">' + echapper(DONNEES_COMMUN.roles[r].abrev) + '</span> ' + echapper(nomRole(r)) +
          (abs.length ? ' <span class="cumul">(cumule : ' + abs.map(nomRole).map(echapper).join(', ') + ')</span>' : '') + '</li>';
      });
      h += '</ul></header>';

      // Tableau
      h += '<div class="ensemble-tableau"><table><thead><tr><th scope="col">Moment</th>';
      e.roles.forEach(function (r) {
        h += '<th scope="col"><span class="abrev">' + echapper(DONNEES_COMMUN.roles[r].abrev) + '</span> ' + echapper(nomRole(r)) + '</th>';
      });
      h += '</tr></thead><tbody>';
      e.parties.forEach(function (p) {
        h += '<tr data-partie="' + echapper(p.id) + '"><th scope="row">' + echapper(p.titre) + '</th>';
        e.roles.forEach(function (r) {
          h += '<td class="cellule" data-partie="' + echapper(p.id) + '" data-role="' + echapper(r) + '" tabindex="0">' + Rendu.cellule(p.cellules[r]) + '</td>';
        });
        h += '</tr>';
      });
      h += '</tbody></table></div>';

      // Liste par moment
      h += '<div class="ensemble-liste">';
      e.parties.forEach(function (p) {
        h += '<details class="partie" id="partie-' + echapper(p.id) + '" data-partie="' + echapper(p.id) + '">';
        h += '<summary><span class="titre-partie">' + echapper(p.titre) + '</span></summary><div class="corps-partie">';
        if (p.note) h += '<p class="note-partie">' + formater(p.note) + '</p>';
        e.roles.forEach(function (r) {
          h += '<section class="role-moment cellule" data-partie="' + echapper(p.id) + '" data-role="' + echapper(r) + '" tabindex="0">' +
            '<h4><span class="abrev">' + echapper(DONNEES_COMMUN.roles[r].abrev) + '</span> ' + echapper(nomRole(r)) + '</h4>' +
            Rendu.cellule(p.cellules[r]) + '</section>';
        });
        h += '<div class="emplacement-plan"></div>' + Rendu.fermeturePartie(p.titre) + '</div></details>';
      });
      h += '</div></article>';
      return typographie(h);
    },

    /* Glossaire complet. */
    glossaire: function () {
      var cles = Object.keys(DONNEES_COMMUN.glossaire).sort(function (a, b) {
        return DONNEES_COMMUN.glossaire[a].terme.localeCompare(DONNEES_COMMUN.glossaire[b].terme, 'fr');
      });
      var h = '<h2 id="titre-fenetre">Glossaire</h2><dl class="glossaire">';
      cles.forEach(function (c) {
        var g = DONNEES_COMMUN.glossaire[c];
        h += '<dt id="glossaire-' + c + '">' + echapper(g.terme) + '</dt><dd>' + formater(g.definition, c) + '</dd>';
      });
      return h + '</dl>';
    },

    /* Un seul terme du glossaire. */
    terme: function (cle) {
      var g = DONNEES_COMMUN.glossaire[cle];
      if (!g) return '<p>Terme inconnu.</p>';
      return '<h2 id="titre-fenetre">' + echapper(g.terme) + '</h2><p>' + formater(g.definition, cle) + '</p>' +
        '<p><button type="button" class="bouton-lien" data-action="glossaire-complet">Voir tout le glossaire</button></p>';
    }
  };


  /* =======================================================================
     3. INTERFACE (navigateur seulement)
     ======================================================================= */

  var CLE_MEMOIRE = 'messe-tridentine-selection';
  var CLE_PLAN = 'messe-tridentine-plan-replie';
  var LARGEUR_ORDINATEUR = 768;

  var Interface = {
    etat: null,
    selection: { partie: null, index: null, role: null },  // étape montrée sur le plan

    $: function (id) { return document.getElementById(id); },

    estOrdinateur: function () {
      return window.matchMedia('(min-width: ' + LARGEUR_ORDINATEUR + 'px)').matches;
    },

    /* --- Mémoire du navigateur (protégée : certains navigateurs la refusent
           pour les fichiers ouverts depuis le disque) --- */
    lire: function () {
      try {
        var t = window.localStorage.getItem(CLE_MEMOIRE);
        return t ? JSON.parse(t) : null;
      } catch (err) { return null; }
    },
    ecrire: function () {
      try { window.localStorage.setItem(CLE_MEMOIRE, JSON.stringify(Interface.etat)); } catch (err) { /* ignoré */ }
    },

    /* Plan rétractable : replié, il ne montre plus que l'onglet « Positions ».
       L'état est gardé en mémoire comme la sélection. */
    replierPlan: function (replie) {
      Interface.$('plan').classList.toggle('replie', replie);
      Interface.$('mise-en-page').classList.toggle('plan-replie', replie);
      Interface.$('onglet-plan').setAttribute('aria-expanded', replie ? 'false' : 'true');
      Interface.$('replier-plan').setAttribute('aria-expanded', replie ? 'false' : 'true');
      try { window.localStorage.setItem(CLE_PLAN, replie ? '1' : '0'); } catch (err) { /* ignoré */ }
    },
    planRepliePrecedemment: function () {
      try { return window.localStorage.getItem(CLE_PLAN) === '1'; } catch (err) { return false; }
    },

    demarrer: function () {
      var sauvegarde = Interface.lire();
      Interface.etat = Moteur.normaliserEtat(sauvegarde || {});
      Interface.construireTypes();
      Interface.brancherEvenements();
      Interface.panneauReplie(!!sauvegarde && !Interface.estOrdinateur());
      Interface.actualiser();
    },

    construireTypes: function () {
      var select = Interface.$('choix-type');
      // Types proposés dans le menu déroulant « Type de messe ».
      // La messe pontificale est désactivée : ses données restent dans
      // js/donnees/pontificale.js et sont toujours contrôlées par outils/verifier.js.
      // Pour la remettre dans le menu, supprimer les deux marques de commentaire
      // « /* » et « */ » de la ligne 'pontificale' ci-dessous.
      var typesAuMenu = [
        'basse',
        'chantee',
        'solennelle'
        /* , 'pontificale' */
      ];
      var types = Moteur.listeTypes().filter(function (t) { return typesAuMenu.indexOf(t) !== -1; });
      select.innerHTML = types.map(function (t) {
        return '<option value="' + t + '">' + echapper(DONNEES_TYPES[t].nom) + '</option>';
      }).join('');
      // Dernière sélection mémorisée sur un type retiré du menu : on revient au premier type.
      if (types.indexOf(Interface.etat.type) === -1) {
        Interface.etat = Moteur.normaliserEtat({ type: types[0] });
      }
      // Cases des parties facultatives (une par partie facultative connue)
      var zone = Interface.$('zone-facultatives');
      zone.innerHTML = Object.keys(PARTIES_FACULTATIVES).map(function (f) {
        return '<label class="case" data-facultative="' + f + '"><input type="checkbox" value="' + f + '"> ' +
          baliser(PARTIES_FACULTATIVES[f].libelle) + '</label>';
      }).join('');
    },

    /* Lit le formulaire, normalise, met à jour tout l'affichage. */
    lireFormulaire: function () {
      var facultatives = [];
      Array.prototype.forEach.call(document.querySelectorAll('#zone-facultatives input'), function (c) {
        if (c.checked) facultatives.push(c.value);
      });
      return {
        type: Interface.$('choix-type').value,
        eveque: Interface.$('choix-eveque').checked,
        facultatives: facultatives,
        servants: Interface.$('choix-servants').value,
        role: Interface.$('choix-role').value
      };
    },

    surChangement: function () {
      Interface.etat = Moteur.normaliserEtat(Interface.lireFormulaire());
      Interface.selection = { partie: null, index: null, role: null };
      Interface.actualiser();
    },

    actualiser: function () {
      var etat = Interface.etat;
      Interface.ecrire();
      Interface.remplirFormulaire(etat);
      Interface.$('resume-parametres').textContent = Moteur.resume(etat);
      // Ligne d'en-tête de la version imprimée
      var resumeImpression = Interface.$('resume-impression');
      if (resumeImpression) resumeImpression.textContent = Moteur.resume(etat);
      Interface.afficherContenu(etat);
      Interface.placerPlan();
      Interface.dessinerPlan();
    },

    remplirFormulaire: function (etat) {
      var T = DONNEES_TYPES[etat.type];
      var cfg = Moteur.configuration(etat);
      Interface.$('choix-type').value = etat.type;

      // Évêque
      var caseEveque = Interface.$('choix-eveque');
      caseEveque.checked = etat.eveque;
      caseEveque.disabled = !Moteur.evequeModifiable(etat.type);
      var expl = Interface.$('explication-eveque');
      if (T.evequeObligatoire) {
        expl.textContent = T.explicationEveque || 'L’évêque diocésain célèbre.';
      } else {
        expl.textContent = etat.eveque && cfg.placeEveque ? cfg.placeEveque : '';
      }
      expl.hidden = !expl.textContent;

      // Parties facultatives : visibles seulement si la configuration les prévoit
      var proposees = Moteur.facultativesProposees(etat);
      Array.prototype.forEach.call(document.querySelectorAll('#zone-facultatives .case'), function (lab) {
        var f = lab.getAttribute('data-facultative');
        lab.hidden = proposees.indexOf(f) === -1;
        lab.querySelector('input').checked = etat.facultatives.indexOf(f) !== -1;
      });

      // Nombre de servants
      var curseur = Interface.$('choix-servants');
      curseur.min = cfg.servantsMin;
      curseur.max = cfg.servantsMax;
      curseur.value = etat.servants;
      curseur.disabled = cfg.servantsMin === cfg.servantsMax;
      Interface.$('valeur-servants').textContent = etat.servants;
      Interface.$('limites-servants').textContent = 'de ' + cfg.servantsMin + ' à ' + cfg.servantsMax;

      // Rôles
      var dispo = Moteur.rolesDisponibles(etat);
      var option = function (r) {
        var abs = Moteur.fonctionsAbsorbees(etat, r).concat(Moteur.fonctionsIntegrees(etat, r));
        return '<option value="' + r + '">' + echapper(nomRole(r)) +
          (abs.length ? ' (+ ' + abs.map(nomRole).map(echapper).join(', ') + ')' : '') + '</option>';
      };
      Interface.$('choix-role').innerHTML =
        '<option value="ensemble">Vue d’ensemble (toutes les fonctions)</option>' +
        '<optgroup label="Clergé">' + dispo.clerge.map(option).join('') + '</optgroup>' +
        '<optgroup label="Servants">' + dispo.servants.map(option).join('') + '</optgroup>';
      Interface.$('choix-role').value = etat.role;

      // Le choix de chaque menu, écrit en entier (css/commun.css, .menu-lisible)
      ['type', 'role'].forEach(function (nom) {
        var menu = Interface.$('choix-' + nom);
        Interface.$('texte-' + nom).textContent = menu.options[menu.selectedIndex].text;
      });

      // Composition, en clair, sous le curseur
      var comp = Moteur.composition(etat);
      Interface.$('composition').innerHTML = comp.roles.map(function (r) {
        var abs = (comp.cumuls || {})[r] || [];
        return echapper(nomRole(r)) + (abs.length ? ' <span class="cumul">(+ ' + abs.map(nomRole).map(echapper).join(', ') + ')</span>' : '');
      }).join(' · ');
    },

    afficherContenu: function (etat) {
      var zone = Interface.$('contenu');
      var sommaire = Interface.$('sommaire');
      // Sur téléphone, le plan peut se trouver dans une partie de la fiche :
      // on le remet dans sa colonne avant de réécrire la fiche, sinon il
      // serait détruit avec l'ancien contenu (erreur au dessin suivant).
      var plan = Interface.$('plan');
      if (plan && zone.contains(plan)) Interface.$('colonne-plan').appendChild(plan);
      if (etat.role === 'ensemble') {
        var e = Moteur.ensemble(etat);
        zone.innerHTML = Rendu.ensemble(etat, e);
        sommaire.innerHTML = Rendu.sommaire({ parties: e.parties.map(function (p) { return { id: p.id, titre: p.titre }; }) })
          .replace(/<li><a href="#section-cumuls">[^<]*<\/a><\/li>/, '')
          .replace(/<li><a href="#section-attention">[^<]*<\/a><\/li>/, '')
          .replace('#section-deroule', '#section-entete');
      } else {
        var f = Moteur.fiche(etat, etat.role);
        zone.innerHTML = Rendu.fiche(etat, f);
        sommaire.innerHTML = Rendu.sommaire(f);
      }
      // Sur ordinateur, toutes les parties sont ouvertes et le sommaire aussi.
      if (Interface.estOrdinateur()) {
        Array.prototype.forEach.call(zone.querySelectorAll('details.partie'), function (d) { d.open = true; });
        var s = sommaire.querySelector('details');
        if (s) s.open = true;
      }
      // Étape montrée par défaut : première partie
      if (!Interface.selection.partie) {
        var premiere = zone.querySelector('[data-partie]');
        Interface.selection.partie = premiere ? premiere.getAttribute('data-partie') : null;
      }
    },

    /* Sur téléphone, le plan se place sous l'étape ouverte ; sur ordinateur,
       il reste dans la colonne de droite. */
    placerPlan: function () {
      var plan = Interface.$('plan');
      if (Interface.estOrdinateur()) {
        var colonne = Interface.$('colonne-plan');
        if (plan.parentNode !== colonne) colonne.appendChild(plan);
        plan.hidden = false;
        return;
      }
      var cible = null;
      if (Interface.selection.partie) {
        var details = document.querySelector('#contenu details.partie[data-partie="' + Interface.selection.partie + '"]');
        // Dans la vue d'ensemble, seule la liste (pas le tableau) est visible sur téléphone
        if (details && details.open) cible = details.querySelector('.emplacement-plan');
      }
      if (cible) {
        cible.appendChild(plan);
        plan.hidden = false;
      } else {
        Interface.$('colonne-plan').appendChild(plan);
        plan.hidden = true;
      }
    },

    /* Sur téléphone, amène le plan sous la partie qui vient de s'ouvrir. */
    suivrePartieOuverte: function (d) {
      if (!d.open || Interface.estOrdinateur()) return;
      Interface.selectionFixee = false;
      Interface.selection = { partie: d.getAttribute('data-partie'), index: null, role: null };
      Interface.placerPlan();
      Interface.dessinerPlan();
    },

    dessinerPlan: function () {
      var etat = Interface.etat;
      var sel = Interface.selection;
      var roleChoisi = etat.role === 'ensemble' ? sel.role : etat.role;
      var titre = Interface.$('titre-plan');
      var legende = Interface.$('legende-plan');
      var cfg = Moteur.configuration(etat);
      if (!sel.partie) {
        PlanChoeur.dessiner(Interface.$('svg-plan'), { elements: cfg.elementsPlan || [], marqueurs: [] });
        titre.textContent = 'Plan du chœur';
        legende.innerHTML = '';
        return;
      }
      var marqueurs = Moteur.marqueurs(etat, sel.partie, roleChoisi, sel.index);
      PlanChoeur.dessiner(Interface.$('svg-plan'), { elements: cfg.elementsPlan || [], marqueurs: marqueurs });
      var partie = null;
      Moteur.parties(etat).forEach(function (p) { if (p.id === sel.partie) partie = p; });
      titre.textContent = (partie ? partie.titre : '') + (sel.index != null ? ' — action ' + (sel.index + 1) : '');
      if (!marqueurs.length) {
        legende.innerHTML = '<li class="preparation">' + EN_PREPARATION + ' : positions non encore saisies.</li>';
        return;
      }
      legende.innerHTML = marqueurs.map(function (m) {
        return '<li' + (m.principal ? ' class="principal"' : '') + '><span class="abrev">' + echapper(m.abrev) + '</span> ' +
          echapper(m.nom) + ' : ' + formater(nomPosition(m.position)) + '</li>';
      }).join('');
    },

    /* Montre sur le plan l'étape désignée par un élément de la fiche. */
    montrerEtape: function (element, fixer) {
      var cible = element.closest('[data-partie]');
      if (!cible) return;
      var partie = cible.getAttribute('data-partie');
      var index = cible.hasAttribute('data-index') ? parseInt(cible.getAttribute('data-index'), 10) : null;
      var role = cible.getAttribute('data-role') || null;
      if (!fixer && Interface.selectionFixee) return;
      if (fixer) {
        Interface.selectionFixee = true;
        Array.prototype.forEach.call(document.querySelectorAll('#contenu .choisi'), function (x) { x.classList.remove('choisi'); });
        cible.classList.add('choisi');
      }
      var s = Interface.selection;
      if (s.partie === partie && s.index === index && s.role === role) return;
      Interface.selection = { partie: partie, index: index, role: role };
      Interface.dessinerPlan();
    },

    panneauReplie: function (replie) {
      var panneau = Interface.$('parametres');
      panneau.classList.toggle('replie', replie);
      Interface.$('bouton-parametres').setAttribute('aria-expanded', replie ? 'false' : 'true');
    },

    ouvrirFenetre: function (html) {
      Interface.$('contenu-fenetre').innerHTML = html;
      Interface.$('fenetre').hidden = false;
      Interface.$('fermer-fenetre').focus();
    },

    fermerFenetre: function () {
      Interface.$('fenetre').hidden = true;
    },

    brancherEvenements: function () {
      ['choix-type', 'choix-eveque', 'choix-servants', 'choix-role'].forEach(function (id) {
        Interface.$(id).addEventListener('change', Interface.surChangement);
      });
      // Le curseur met à jour la valeur affichée pendant le glissement
      Interface.$('choix-servants').addEventListener('input', function () {
        Interface.$('valeur-servants').textContent = this.value;
      });
      Interface.$('zone-facultatives').addEventListener('change', Interface.surChangement);

      Interface.$('bouton-parametres').addEventListener('click', function () {
        Interface.panneauReplie(!Interface.$('parametres').classList.contains('replie'));
      });
      Interface.$('bouton-glossaire').addEventListener('click', function () {
        Interface.ouvrirFenetre(Rendu.glossaire());
      });
      Interface.$('fermer-fenetre').addEventListener('click', Interface.fermerFenetre);
      Interface.$('fenetre').addEventListener('click', function (ev) {
        if (ev.target === this) Interface.fermerFenetre();
        var b = ev.target.closest('[data-action="glossaire-complet"]');
        if (b) Interface.ouvrirFenetre(Rendu.glossaire());
      });
      document.addEventListener('keydown', function (ev) {
        if (ev.key === 'Escape' && !Interface.$('fenetre').hidden) Interface.fermerFenetre();
      });

      var contenu = Interface.$('contenu');
      // Termes du glossaire
      document.addEventListener('click', function (ev) {
        var lien = ev.target.closest('a.terme');
        if (lien) {
          ev.preventDefault();
          Interface.ouvrirFenetre(Rendu.terme(lien.getAttribute('data-terme')));
        }
      });
      // Survol (ordinateur) et clic : l'étape suit sur le plan
      contenu.addEventListener('mouseover', function (ev) {
        if (!Interface.estOrdinateur()) return;
        var el = ev.target.closest('.action, .cellule, details.partie');
        if (el) Interface.montrerEtape(el, false);
      });
      contenu.addEventListener('click', function (ev) {
        if (ev.target.closest('a.terme')) return;
        // Ligne de fermeture : referme la partie et ramène son titre à l'écran
        var fermer = ev.target.closest('.fermer-partie');
        if (fermer) {
          var d = fermer.closest('details.partie');
          d.open = false;
          if (d.getBoundingClientRect().top < 0) d.scrollIntoView({ block: 'start' });
          return;
        }
        // Intertitre : ouvre ou referme la partie, puis place l'intertitre en
        // haut de l'écran. Tout se fait ici, dans l'ordre : le plan quitte la
        // partie ouverte plus haut, ce qui raccourcit la page ; défiler avant
        // ce déplacement ferait sortir l'intertitre de l'écran.
        var intertitre = ev.target.closest('details.partie > summary');
        if (intertitre) {
          ev.preventDefault();
          var partie = intertitre.parentNode;
          partie.open = !partie.open;
          Interface.suivrePartieOuverte(partie);
          intertitre.scrollIntoView({ block: 'start' });
          return;
        }
        var el = ev.target.closest('.action, .cellule');
        if (el) Interface.montrerEtape(el, true);
      });
      contenu.addEventListener('focusin', function (ev) {
        var el = ev.target.closest('.action, .cellule');
        if (el) Interface.montrerEtape(el, true);
      });
      // Partie ouverte autrement que par un clic (recherche du navigateur dans
      // la page) : sur téléphone, le plan vient sous elle. Après un clic, il y
      // est déjà et rien ne bouge.
      contenu.addEventListener('toggle', function (ev) {
        var d = ev.target;
        if (!d.matches || !d.matches('details.partie')) return;
        if (d.contains(Interface.$('plan'))) return;
        Interface.suivrePartieOuverte(d);
      }, true);
      // Plan rétractable
      Interface.replierPlan(Interface.planRepliePrecedemment());
      Interface.$('replier-plan').addEventListener('click', function () { Interface.replierPlan(true); });
      Interface.$('onglet-plan').addEventListener('click', function () { Interface.replierPlan(false); });
      // Liens du sommaire : ouvrent la partie visée et referment toutes les
      // autres. Le lien (ancre) fait ensuite défiler jusqu'à elle : comme les
      // autres parties sont déjà refermées et le plan déjà déplacé, la position
      // atteinte est la bonne.
      Interface.$('sommaire').addEventListener('click', function (ev) {
        var lien = ev.target.closest('[data-ouvrir]');
        if (!lien) return;
        var d = document.getElementById('partie-' + lien.getAttribute('data-ouvrir'));
        if (!d) return;
        Array.prototype.forEach.call(document.querySelectorAll('#contenu details.partie'), function (autre) {
          if (autre !== d) autre.open = false;
        });
        d.open = true;
        Interface.suivrePartieOuverte(d);
      });
      // Passage téléphone ↔ ordinateur
      window.matchMedia('(min-width: ' + LARGEUR_ORDINATEUR + 'px)').addEventListener('change', function () {
        Interface.panneauReplie(false);
        Interface.afficherContenu(Interface.etat);
        Interface.placerPlan();
        Interface.dessinerPlan();
      });
      // Impression : tout déplier
      window.addEventListener('beforeprint', function () {
        Array.prototype.forEach.call(document.querySelectorAll('#contenu details'), function (d) { d.open = true; });
      });
    }
  };

  // Exposition des objets (le vérificateur utilise Moteur et Rendu).
  global.Moteur = Moteur;
  global.Rendu = Rendu;
  global.Interface = Interface;

  if (typeof document !== 'undefined' && document.getElementById('contenu')) {
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', Interface.demarrer);
    } else {
      Interface.demarrer();
    }
  }
})(this);
