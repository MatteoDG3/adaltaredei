/* =========================================================================
   sanctoral.js — Fêtes fixes du calendrier général du Missel romain de 1962
   -------------------------------------------------------------------------
   Une entrée par jour (clé « MM-JJ »), ou une liste quand une fête et une
   vigile tombent le même jour. Seules figurent les fêtes de Ire, IIe et
   IIIe classe et les vigiles : les simples commémoraisons (IVe classe)
   ne changent ni la messe du jour ni sa couleur, et ne sont pas reprises.

   Les fêtes fixes du temps de Noël (25 décembre au 13 janvier) sont
   calculées avec le temps (ordo.js), sauf les fêtes de saints des 26, 27
   et 28 décembre.

   Champs :
     nom      nom de la fête, en français
     qualite  qualité du saint (évêque, martyr…), facultative
     classe   1, 2 ou 3
     couleur  blanc, rouge, vert, violet, rose ou noir
     genre    seigneur, vierge (la Sainte Vierge), joseph, apotre,
              evangeliste, saint, ange, dedicace, defunts, vigile ;
              il fixe la préface et le Credo par défaut (voir ordo.js)
     seigneur true : fête du Seigneur (passe avant un dimanche de IIe classe)
     preface  préface propre, quand le genre ne suffit pas
     credo, gloria  true ou false, quand la règle générale ne suffit pas
     verifier numéro du point « à vérifier » (A_VERIFIER.md)
     transfertPrioritaire  true : passe avant les autres fêtes transférées

   Années bissextiles : saint Matthias (24 février) se fête le 25 et saint
   Gabriel de l'Addolorata (27 février) le 28 ; ordo.js fait le décalage.
   ========================================================================= */

var DONNEES_SANCTORAL = {
  /* ---- Janvier ---- */
  '01-14': { nom: 'Saint Hilaire', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-15': { nom: 'Saint Paul, premier ermite', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-16': { nom: 'Saint Marcel Ier', qualite: 'Pape et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-17': { nom: 'Saint Antoine', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-20': { nom: 'Saints Fabien et Sébastien', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-21': { nom: 'Sainte Agnès', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-22': { nom: 'Saints Vincent et Anastase', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-23': { nom: 'Saint Raymond de Peñafort', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-24': { nom: 'Saint Timothée', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-25': { nom: 'Conversion de saint Paul', qualite: 'Apôtre', classe: 3, couleur: 'blanc', genre: 'apotre' },
  '01-26': { nom: 'Saint Polycarpe', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-27': { nom: 'Saint Jean Chrysostome', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-28': { nom: 'Saint Pierre Nolasque', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-29': { nom: 'Saint François de Sales', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-30': { nom: 'Sainte Martine', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-31': { nom: 'Saint Jean Bosco', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Février ---- */
  '02-01': { nom: 'Saint Ignace d’Antioche', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '02-02': { nom: 'Purification de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'seigneur', seigneur: true, preface: 'nativite' },
  '02-04': { nom: 'Saint André Corsini', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-05': { nom: 'Sainte Agathe', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '02-06': { nom: 'Saint Tite', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-07': { nom: 'Saint Romuald', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-08': { nom: 'Saint Jean de Matha', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-09': { nom: 'Saint Cyrille d’Alexandrie', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-10': { nom: 'Sainte Scholastique', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-11': { nom: 'Apparition de la Vierge Immaculée à Lourdes', classe: 3, couleur: 'blanc', genre: 'vierge' },
  '02-12': { nom: 'Les sept saints Fondateurs des Servites', qualite: 'Confesseurs', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-22': { nom: 'Chaire de saint Pierre', qualite: 'Apôtre', classe: 2, couleur: 'blanc', genre: 'apotre' },
  '02-23': { nom: 'Saint Pierre Damien', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-24': { nom: 'Saint Matthias', qualite: 'Apôtre', classe: 2, couleur: 'rouge', genre: 'apotre' },
  '02-27': { nom: 'Saint Gabriel de l’Addolorata', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Mars ---- */
  '03-04': { nom: 'Saint Casimir', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-06': { nom: 'Saintes Perpétue et Félicité', qualite: 'Martyres', classe: 3, couleur: 'rouge', genre: 'saint' },
  '03-07': { nom: 'Saint Thomas d’Aquin', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-08': { nom: 'Saint Jean de Dieu', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-09': { nom: 'Sainte Françoise Romaine', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-10': { nom: 'Les quarante Martyrs de Sébaste', classe: 3, couleur: 'rouge', genre: 'saint' },
  '03-12': { nom: 'Saint Grégoire le Grand', qualite: 'Pape, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-17': { nom: 'Saint Patrice', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-18': { nom: 'Saint Cyrille de Jérusalem', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-19': { nom: 'Saint Joseph', qualite: 'Époux de la Sainte Vierge, confesseur et patron de l’Église universelle', classe: 1, couleur: 'blanc', genre: 'joseph' },
  '03-21': { nom: 'Saint Benoît', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-24': { nom: 'Saint Gabriel', qualite: 'Archange', classe: 3, couleur: 'blanc', genre: 'ange' },
  /* Annonciation : si elle est transférée en même temps qu'une autre fête, elle passe la première */
  '03-25': { nom: 'Annonciation de la Sainte Vierge', classe: 1, couleur: 'blanc', genre: 'vierge', transfertPrioritaire: true },
  '03-27': { nom: 'Saint Jean Damascène', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-28': { nom: 'Saint Jean de Capistran', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Avril ---- */
  '04-02': { nom: 'Saint François de Paule', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-04': { nom: 'Saint Isidore', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-05': { nom: 'Saint Vincent Ferrier', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-11': { nom: 'Saint Léon le Grand', qualite: 'Pape, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-13': { nom: 'Saint Herménégilde', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-14': { nom: 'Saint Justin', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-21': { nom: 'Saint Anselme', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-22': { nom: 'Saints Soter et Caïus', qualite: 'Papes et martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-23': { nom: 'Saint Georges', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-24': { nom: 'Saint Fidèle de Sigmaringen', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-25': { nom: 'Saint Marc', qualite: 'Évangéliste', classe: 2, couleur: 'rouge', genre: 'evangeliste' },
  '04-26': { nom: 'Saints Clet et Marcellin', qualite: 'Papes et martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-27': { nom: 'Saint Pierre Canisius', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-28': { nom: 'Saint Paul de la Croix', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-29': { nom: 'Saint Pierre de Vérone', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-30': { nom: 'Sainte Catherine de Sienne', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Mai ---- */
  '05-01': { nom: 'Saint Joseph artisan', qualite: 'Époux de la Sainte Vierge, confesseur', classe: 1, couleur: 'blanc', genre: 'joseph' },
  '05-02': { nom: 'Saint Athanase', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-04': { nom: 'Sainte Monique', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-05': { nom: 'Saint Pie V', qualite: 'Pape et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-07': { nom: 'Saint Stanislas', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '05-09': { nom: 'Saint Grégoire de Nazianze', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-10': { nom: 'Saint Antonin', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-11': { nom: 'Saints Philippe et Jacques', qualite: 'Apôtres', classe: 2, couleur: 'rouge', genre: 'apotre' },
  '05-12': { nom: 'Saints Nérée, Achillée, Domitille et Pancrace', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '05-13': { nom: 'Saint Robert Bellarmin', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-15': { nom: 'Saint Jean-Baptiste de La Salle', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-16': { nom: 'Saint Ubald', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-17': { nom: 'Saint Pascal Baylon', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-18': { nom: 'Saint Venance', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '05-19': { nom: 'Saint Pierre Célestin', qualite: 'Pape et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-20': { nom: 'Saint Bernardin de Sienne', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-25': { nom: 'Saint Grégoire VII', qualite: 'Pape et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-26': { nom: 'Saint Philippe Néri', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-27': { nom: 'Saint Bède le Vénérable', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-28': { nom: 'Saint Augustin de Cantorbéry', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-29': { nom: 'Sainte Marie-Madeleine de Pazzi', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-31': { nom: 'Sainte Marie Reine', classe: 2, couleur: 'blanc', genre: 'vierge' },

  /* ---- Juin ---- */
  '06-01': { nom: 'Sainte Angèle Merici', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-04': { nom: 'Saint François Caracciolo', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-05': { nom: 'Saint Boniface', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '06-06': { nom: 'Saint Norbert', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-10': { nom: 'Sainte Marguerite d’Écosse', qualite: 'Reine et veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-11': { nom: 'Saint Barnabé', qualite: 'Apôtre', classe: 3, couleur: 'rouge', genre: 'apotre', credo: true },
  '06-12': { nom: 'Saint Jean de Saint-Facond', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-13': { nom: 'Saint Antoine de Padoue', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-14': { nom: 'Saint Basile le Grand', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-17': { nom: 'Saint Grégoire Barbarigo', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-18': { nom: 'Saint Éphrem', qualite: 'Diacre, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-19': { nom: 'Sainte Julienne Falconieri', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-21': { nom: 'Saint Louis de Gonzague', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-22': { nom: 'Saint Paulin de Nole', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-23': { nom: 'Vigile de saint Jean-Baptiste', classe: 3, couleur: 'violet', genre: 'vigile' },
  '06-24': { nom: 'Nativité de saint Jean-Baptiste', classe: 1, couleur: 'blanc', genre: 'saint' },
  '06-26': { nom: 'Saints Jean et Paul', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '06-28': { nom: 'Vigile des saints Pierre et Paul', classe: 3, couleur: 'violet', genre: 'vigile' },
  '06-29': { nom: 'Saints Pierre et Paul', qualite: 'Apôtres', classe: 1, couleur: 'rouge', genre: 'apotre' },
  '06-30': { nom: 'Commémoraison de saint Paul', qualite: 'Apôtre', classe: 3, couleur: 'rouge', genre: 'apotre', credo: false },

  /* ---- Juillet ---- */
  '07-01': { nom: 'Le Très Précieux Sang de Notre-Seigneur', classe: 1, couleur: 'rouge', genre: 'seigneur', seigneur: true, preface: 'croix' },
  '07-02': { nom: 'Visitation de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '07-03': { nom: 'Saint Irénée', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '07-05': { nom: 'Saint Antoine-Marie Zaccaria', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-07': { nom: 'Saints Cyrille et Méthode', qualite: 'Évêques et confesseurs', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-08': { nom: 'Sainte Élisabeth de Portugal', qualite: 'Reine et veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-10': { nom: 'Les sept Frères martyrs, saintes Rufine et Seconde', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '07-12': { nom: 'Saint Jean Gualbert', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-14': { nom: 'Saint Bonaventure', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-15': { nom: 'Saint Henri', qualite: 'Empereur et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-16': { nom: 'Notre-Dame du Mont-Carmel', classe: 3, couleur: 'blanc', genre: 'vierge' },
  '07-18': { nom: 'Saint Camille de Lellis', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-19': { nom: 'Saint Vincent de Paul', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-20': { nom: 'Saint Jérôme Émilien', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-21': { nom: 'Saint Laurent de Brindes', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-22': { nom: 'Sainte Marie-Madeleine', qualite: 'Pénitente', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-23': { nom: 'Saint Apollinaire', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '07-25': { nom: 'Saint Jacques', qualite: 'Apôtre', classe: 2, couleur: 'rouge', genre: 'apotre' },
  '07-26': { nom: 'Sainte Anne', qualite: 'Mère de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'saint' },
  '07-29': { nom: 'Sainte Marthe', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-31': { nom: 'Saint Ignace de Loyola', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Août ---- */
  '08-02': { nom: 'Saint Alphonse de Liguori', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-04': { nom: 'Saint Dominique', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-05': { nom: 'Dédicace de Sainte-Marie-aux-Neiges', classe: 3, couleur: 'blanc', genre: 'vierge' },
  '08-06': { nom: 'Transfiguration de Notre-Seigneur', classe: 2, couleur: 'blanc', genre: 'seigneur', seigneur: true, preface: 'commune' },
  '08-07': { nom: 'Saint Gaétan', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-08': { nom: 'Saints Cyriaque, Large et Smaragde', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '08-09': [
    { nom: 'Saint Jean-Marie Vianney', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
    { nom: 'Vigile de saint Laurent', classe: 3, couleur: 'violet', genre: 'vigile' }
  ],
  '08-10': { nom: 'Saint Laurent', qualite: 'Martyr', classe: 2, couleur: 'rouge', genre: 'saint' },
  '08-12': { nom: 'Sainte Claire', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-14': { nom: 'Vigile de l’Assomption', classe: 2, couleur: 'violet', genre: 'vigile' },
  '08-15': { nom: 'Assomption de la Sainte Vierge', classe: 1, couleur: 'blanc', genre: 'vierge' },
  '08-16': { nom: 'Saint Joachim', qualite: 'Père de la Sainte Vierge, confesseur', classe: 2, couleur: 'blanc', genre: 'saint' },
  '08-17': { nom: 'Saint Hyacinthe', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-19': { nom: 'Saint Jean Eudes', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-20': { nom: 'Saint Bernard', qualite: 'Abbé et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-21': { nom: 'Sainte Jeanne-Françoise de Chantal', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-22': { nom: 'Cœur Immaculé de Marie', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '08-23': { nom: 'Saint Philippe Benizi', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-24': { nom: 'Saint Barthélemy', qualite: 'Apôtre', classe: 2, couleur: 'rouge', genre: 'apotre' },
  '08-25': { nom: 'Saint Louis', qualite: 'Roi et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-27': { nom: 'Saint Joseph Calasanz', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-28': { nom: 'Saint Augustin', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-29': { nom: 'Décollation de saint Jean-Baptiste', classe: 3, couleur: 'rouge', genre: 'saint' },
  '08-30': { nom: 'Sainte Rose de Lima', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-31': { nom: 'Saint Raymond Nonnat', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Septembre ---- */
  '09-02': { nom: 'Saint Étienne de Hongrie', qualite: 'Roi et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-03': { nom: 'Saint Pie X', qualite: 'Pape et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-05': { nom: 'Saint Laurent Justinien', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-08': { nom: 'Nativité de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '09-10': { nom: 'Saint Nicolas de Tolentino', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-12': { nom: 'Très Saint Nom de Marie', classe: 3, couleur: 'blanc', genre: 'vierge' },
  '09-14': { nom: 'Exaltation de la Sainte Croix', classe: 2, couleur: 'rouge', genre: 'seigneur', seigneur: true, preface: 'croix' },
  '09-15': { nom: 'Les Sept Douleurs de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '09-16': { nom: 'Saints Corneille et Cyprien', qualite: 'Pape et évêque, martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '09-18': { nom: 'Saint Joseph de Cupertino', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-19': { nom: 'Saint Janvier et ses compagnons', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '09-21': { nom: 'Saint Matthieu', qualite: 'Apôtre et évangéliste', classe: 2, couleur: 'rouge', genre: 'apotre' },
  '09-22': { nom: 'Saint Thomas de Villeneuve', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-23': { nom: 'Saint Lin', qualite: 'Pape et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '09-27': { nom: 'Saints Côme et Damien', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '09-28': { nom: 'Saint Wenceslas', qualite: 'Duc et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '09-29': { nom: 'Dédicace de saint Michel Archange', classe: 1, couleur: 'blanc', genre: 'ange' },
  '09-30': { nom: 'Saint Jérôme', qualite: 'Prêtre, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Octobre ---- */
  '10-02': { nom: 'Les saints Anges gardiens', classe: 3, couleur: 'blanc', genre: 'ange' },
  '10-03': { nom: 'Sainte Thérèse de l’Enfant-Jésus', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-04': { nom: 'Saint François d’Assise', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-06': { nom: 'Saint Bruno', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-07': { nom: 'Notre-Dame du Rosaire', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '10-08': { nom: 'Sainte Brigitte', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-09': { nom: 'Saint Jean Léonardi', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-10': { nom: 'Saint François de Borgia', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-11': { nom: 'Maternité de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '10-13': { nom: 'Saint Édouard', qualite: 'Roi et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-14': { nom: 'Saint Calixte Ier', qualite: 'Pape et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '10-15': { nom: 'Sainte Thérèse d’Avila', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-16': { nom: 'Sainte Hedwige', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-17': { nom: 'Sainte Marguerite-Marie Alacoque', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-18': { nom: 'Saint Luc', qualite: 'Évangéliste', classe: 2, couleur: 'rouge', genre: 'evangeliste' },
  '10-19': { nom: 'Saint Pierre d’Alcantara', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-20': { nom: 'Saint Jean de Kenty', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-24': { nom: 'Saint Raphaël', qualite: 'Archange', classe: 3, couleur: 'blanc', genre: 'ange' },
  '10-28': { nom: 'Saints Simon et Jude', qualite: 'Apôtres', classe: 2, couleur: 'rouge', genre: 'apotre' },

  /* ---- Novembre ---- */
  '11-01': { nom: 'La Toussaint', classe: 1, couleur: 'blanc', genre: 'saint' },
  '11-02': { nom: 'Commémoraison de tous les fidèles défunts', classe: 1, couleur: 'noir', genre: 'defunts' },
  '11-04': { nom: 'Saint Charles Borromée', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-09': { nom: 'Dédicace de l’archibasilique du Très-Saint-Sauveur', classe: 2, couleur: 'blanc', genre: 'dedicace', seigneur: true },
  '11-10': { nom: 'Saint André Avellin', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-11': { nom: 'Saint Martin', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-12': { nom: 'Saint Martin Ier', qualite: 'Pape et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '11-13': { nom: 'Saint Didace', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-14': { nom: 'Saint Josaphat', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '11-15': { nom: 'Saint Albert le Grand', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-16': { nom: 'Sainte Gertrude', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-17': { nom: 'Saint Grégoire le Thaumaturge', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-18': { nom: 'Dédicace des basiliques des saints Pierre et Paul', classe: 3, couleur: 'blanc', genre: 'dedicace' },
  '11-19': { nom: 'Sainte Élisabeth de Hongrie', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-20': { nom: 'Saint Félix de Valois', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-21': { nom: 'Présentation de la Sainte Vierge', classe: 3, couleur: 'blanc', genre: 'vierge' },
  '11-22': { nom: 'Sainte Cécile', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '11-23': { nom: 'Saint Clément Ier', qualite: 'Pape et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '11-24': { nom: 'Saint Jean de la Croix', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-25': { nom: 'Sainte Catherine d’Alexandrie', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '11-26': { nom: 'Saint Silvestre', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-30': { nom: 'Saint André', qualite: 'Apôtre', classe: 2, couleur: 'rouge', genre: 'apotre' },

  /* ---- Décembre ---- */
  '12-02': { nom: 'Sainte Bibiane', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '12-03': { nom: 'Saint François Xavier', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '12-04': { nom: 'Saint Pierre Chrysologue', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '12-06': { nom: 'Saint Nicolas', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '12-07': { nom: 'Saint Ambroise', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '12-08': { nom: 'Immaculée Conception de la Sainte Vierge', classe: 1, couleur: 'blanc', genre: 'vierge', passeAvantAvent: true },
  '12-11': { nom: 'Saint Damase Ier', qualite: 'Pape et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '12-13': { nom: 'Sainte Lucie', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '12-16': { nom: 'Saint Eusèbe', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '12-21': { nom: 'Saint Thomas', qualite: 'Apôtre', classe: 2, couleur: 'rouge', genre: 'apotre' },
  /* Dans l'octave de Noël : préface de la Nativité et Credo, à cause de l'octave */
  '12-26': { nom: 'Saint Étienne', qualite: 'Premier martyr', classe: 2, couleur: 'rouge', genre: 'saint', preface: 'nativite', credo: true },
  '12-27': { nom: 'Saint Jean', qualite: 'Apôtre et évangéliste', classe: 2, couleur: 'blanc', genre: 'apotre', preface: 'nativite' },
  '12-28': { nom: 'Les saints Innocents', qualite: 'Martyrs', classe: 2, couleur: 'rouge', genre: 'saint', preface: 'nativite', credo: true }
};
