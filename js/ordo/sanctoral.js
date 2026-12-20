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
     code     code de la messe, « mois-jour-nom », sans accents ; unique ; il
              garde la date du calendrier si la fête est transférée et ne change
              plus une fois publié (adresse missel.html#propre-<code>)
     messes   liste des codes, quand la fête a plusieurs messes (2 novembre)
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
  '01-14': { code: '01-14-saint-hilaire', nom: 'Saint Hilaire', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-15': { code: '01-15-saint-paul-ermite', nom: 'Saint Paul, premier ermite', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-16': { code: '01-16-saint-marcel', nom: 'Saint Marcel Ier', qualite: 'Pape et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-17': { code: '01-17-saint-antoine-abbe', nom: 'Saint Antoine', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-20': { code: '01-20-saints-fabien-et-sebastien', nom: 'Saints Fabien et Sébastien', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-21': { code: '01-21-sainte-agnes', nom: 'Sainte Agnès', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-22': { code: '01-22-saints-vincent-et-anastase', nom: 'Saints Vincent et Anastase', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-23': { code: '01-23-saint-raymond-de-penafort', nom: 'Saint Raymond de Peñafort', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-24': { code: '01-24-saint-timothee', nom: 'Saint Timothée', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-25': { code: '01-25-conversion-saint-paul', nom: 'Conversion de saint Paul', qualite: 'Apôtre', classe: 3, couleur: 'blanc', genre: 'apotre' },
  '01-26': { code: '01-26-saint-polycarpe', nom: 'Saint Polycarpe', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-27': { code: '01-27-saint-jean-chrysostome', nom: 'Saint Jean Chrysostome', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-28': { code: '01-28-saint-pierre-nolasque', nom: 'Saint Pierre Nolasque', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-29': { code: '01-29-saint-francois-de-sales', nom: 'Saint François de Sales', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '01-30': { code: '01-30-sainte-martine', nom: 'Sainte Martine', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '01-31': { code: '01-31-saint-jean-bosco', nom: 'Saint Jean Bosco', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Février ---- */
  '02-01': { code: '02-01-saint-ignace-d-antioche', nom: 'Saint Ignace d’Antioche', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '02-02': { code: '02-02-purification', nom: 'Purification de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'seigneur', seigneur: true, preface: 'nativite' },
  '02-04': { code: '02-04-saint-andre-corsini', nom: 'Saint André Corsini', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-05': { code: '02-05-sainte-agathe', nom: 'Sainte Agathe', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '02-06': { code: '02-06-saint-tite', nom: 'Saint Tite', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-07': { code: '02-07-saint-romuald', nom: 'Saint Romuald', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-08': { code: '02-08-saint-jean-de-matha', nom: 'Saint Jean de Matha', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-09': { code: '02-09-saint-cyrille-d-alexandrie', nom: 'Saint Cyrille d’Alexandrie', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-10': { code: '02-10-sainte-scholastique', nom: 'Sainte Scholastique', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-11': { code: '02-11-notre-dame-de-lourdes', nom: 'Apparition de la Vierge Immaculée à Lourdes', classe: 3, couleur: 'blanc', genre: 'vierge' },
  '02-12': { code: '02-12-sept-fondateurs-des-servites', nom: 'Les sept saints Fondateurs des Servites', qualite: 'Confesseurs', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-22': { code: '02-22-chaire-de-saint-pierre', nom: 'Chaire de saint Pierre', qualite: 'Apôtre', classe: 2, couleur: 'blanc', genre: 'apotre' },
  '02-23': { code: '02-23-saint-pierre-damien', nom: 'Saint Pierre Damien', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '02-24': { code: '02-24-saint-matthias', nom: 'Saint Matthias', qualite: 'Apôtre', classe: 2, couleur: 'rouge', genre: 'apotre' },
  '02-27': { code: '02-27-saint-gabriel-de-l-addolorata', nom: 'Saint Gabriel de l’Addolorata', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Mars ---- */
  '03-04': { code: '03-04-saint-casimir', nom: 'Saint Casimir', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-06': { code: '03-06-saintes-perpetue-et-felicite', nom: 'Saintes Perpétue et Félicité', qualite: 'Martyres', classe: 3, couleur: 'rouge', genre: 'saint' },
  '03-07': { code: '03-07-saint-thomas-d-aquin', nom: 'Saint Thomas d’Aquin', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-08': { code: '03-08-saint-jean-de-dieu', nom: 'Saint Jean de Dieu', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-09': { code: '03-09-sainte-francoise-romaine', nom: 'Sainte Françoise Romaine', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-10': { code: '03-10-quarante-martyrs', nom: 'Les quarante Martyrs de Sébaste', classe: 3, couleur: 'rouge', genre: 'saint' },
  '03-12': { code: '03-12-saint-gregoire-le-grand', nom: 'Saint Grégoire le Grand', qualite: 'Pape, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-17': { code: '03-17-saint-patrice', nom: 'Saint Patrice', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-18': { code: '03-18-saint-cyrille-de-jerusalem', nom: 'Saint Cyrille de Jérusalem', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-19': { code: '03-19-saint-joseph', nom: 'Saint Joseph', qualite: 'Époux de la Sainte Vierge, confesseur et patron de l’Église universelle', classe: 1, couleur: 'blanc', genre: 'joseph' },
  '03-21': { code: '03-21-saint-benoit', nom: 'Saint Benoît', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-24': { code: '03-24-saint-gabriel-archange', nom: 'Saint Gabriel', qualite: 'Archange', classe: 3, couleur: 'blanc', genre: 'ange' },
  /* Annonciation : si elle est transférée en même temps qu'une autre fête, elle passe la première */
  '03-25': { code: '03-25-annonciation', nom: 'Annonciation de la Sainte Vierge', classe: 1, couleur: 'blanc', genre: 'vierge', transfertPrioritaire: true },
  '03-27': { code: '03-27-saint-jean-damascene', nom: 'Saint Jean Damascène', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '03-28': { code: '03-28-saint-jean-de-capistran', nom: 'Saint Jean de Capistran', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Avril ---- */
  '04-02': { code: '04-02-saint-francois-de-paule', nom: 'Saint François de Paule', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-04': { code: '04-04-saint-isidore', nom: 'Saint Isidore', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-05': { code: '04-05-saint-vincent-ferrier', nom: 'Saint Vincent Ferrier', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-11': { code: '04-11-saint-leon-le-grand', nom: 'Saint Léon le Grand', qualite: 'Pape, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-13': { code: '04-13-saint-hermenegilde', nom: 'Saint Herménégilde', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-14': { code: '04-14-saint-justin', nom: 'Saint Justin', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-21': { code: '04-21-saint-anselme', nom: 'Saint Anselme', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-22': { code: '04-22-saints-soter-et-caius', nom: 'Saints Soter et Caïus', qualite: 'Papes et martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-24': { code: '04-24-saint-fidele-de-sigmaringen', nom: 'Saint Fidèle de Sigmaringen', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-25': { code: '04-25-saint-marc', nom: 'Saint Marc', qualite: 'Évangéliste', classe: 2, couleur: 'rouge', genre: 'evangeliste' },
  '04-26': { code: '04-26-saints-clet-et-marcellin', nom: 'Saints Clet et Marcellin', qualite: 'Papes et martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-27': { code: '04-27-saint-pierre-canisius', nom: 'Saint Pierre Canisius', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-28': { code: '04-28-saint-paul-de-la-croix', nom: 'Saint Paul de la Croix', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '04-29': { code: '04-29-saint-pierre-de-verone', nom: 'Saint Pierre de Vérone', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '04-30': { code: '04-30-sainte-catherine-de-sienne', nom: 'Sainte Catherine de Sienne', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Mai ---- */
  '05-01': { code: '05-01-saint-joseph-artisan', nom: 'Saint Joseph artisan', qualite: 'Époux de la Sainte Vierge, confesseur', classe: 1, couleur: 'blanc', genre: 'joseph' },
  '05-02': { code: '05-02-saint-athanase', nom: 'Saint Athanase', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-04': { code: '05-04-sainte-monique', nom: 'Sainte Monique', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-05': { code: '05-05-saint-pie-v', nom: 'Saint Pie V', qualite: 'Pape et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-07': { code: '05-07-saint-stanislas', nom: 'Saint Stanislas', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '05-09': { code: '05-09-saint-gregoire-de-nazianze', nom: 'Saint Grégoire de Nazianze', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-10': { code: '05-10-saint-antonin', nom: 'Saint Antonin', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-11': { code: '05-11-saints-philippe-et-jacques', nom: 'Saints Philippe et Jacques', qualite: 'Apôtres', classe: 2, couleur: 'rouge', genre: 'apotre' },
  '05-12': { code: '05-12-saints-neree-et-achillee', nom: 'Saints Nérée, Achillée, Domitille et Pancrace', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '05-13': { code: '05-13-saint-robert-bellarmin', nom: 'Saint Robert Bellarmin', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-15': { code: '05-15-saint-jean-baptiste-de-la-salle', nom: 'Saint Jean-Baptiste de La Salle', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-16': { code: '05-16-saint-ubald', nom: 'Saint Ubald', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-17': { code: '05-17-saint-pascal-baylon', nom: 'Saint Pascal Baylon', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-18': { code: '05-18-saint-venance', nom: 'Saint Venance', qualite: 'Martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '05-19': { code: '05-19-saint-pierre-celestin', nom: 'Saint Pierre Célestin', qualite: 'Pape et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-20': { code: '05-20-saint-bernardin-de-sienne', nom: 'Saint Bernardin de Sienne', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-25': { code: '05-25-saint-gregoire-vii', nom: 'Saint Grégoire VII', qualite: 'Pape et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-26': { code: '05-26-saint-philippe-neri', nom: 'Saint Philippe Néri', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-27': { code: '05-27-saint-bede-le-venerable', nom: 'Saint Bède le Vénérable', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-28': { code: '05-28-saint-augustin-de-cantorbery', nom: 'Saint Augustin de Cantorbéry', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-29': { code: '05-29-sainte-marie-madeleine-de-pazzi', nom: 'Sainte Marie-Madeleine de Pazzi', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '05-31': { code: '05-31-sainte-marie-reine', nom: 'Sainte Marie Reine', classe: 2, couleur: 'blanc', genre: 'vierge' },

  /* ---- Juin ---- */
  '06-01': { code: '06-01-sainte-angele-merici', nom: 'Sainte Angèle Merici', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-04': { code: '06-04-saint-francois-caracciolo', nom: 'Saint François Caracciolo', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-05': { code: '06-05-saint-boniface', nom: 'Saint Boniface', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '06-06': { code: '06-06-saint-norbert', nom: 'Saint Norbert', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-10': { code: '06-10-sainte-marguerite-d-ecosse', nom: 'Sainte Marguerite d’Écosse', qualite: 'Reine et veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-11': { code: '06-11-saint-barnabe', nom: 'Saint Barnabé', qualite: 'Apôtre', classe: 3, couleur: 'rouge', genre: 'apotre', credo: true },
  '06-12': { code: '06-12-saint-jean-de-saint-facond', nom: 'Saint Jean de Saint-Facond', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-13': { code: '06-13-saint-antoine-de-padoue', nom: 'Saint Antoine de Padoue', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-14': { code: '06-14-saint-basile-le-grand', nom: 'Saint Basile le Grand', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-17': { code: '06-17-saint-gregoire-barbarigo', nom: 'Saint Grégoire Barbarigo', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-18': { code: '06-18-saint-ephrem', nom: 'Saint Éphrem', qualite: 'Diacre, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-19': { code: '06-19-sainte-julienne-falconieri', nom: 'Sainte Julienne Falconieri', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-21': { code: '06-21-saint-louis-de-gonzague', nom: 'Saint Louis de Gonzague', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-22': { code: '06-22-saint-paulin-de-nole', nom: 'Saint Paulin de Nole', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-23': { code: '06-23-vigile-saint-jean-baptiste', nom: 'Vigile de saint Jean-Baptiste', classe: 2, couleur: 'violet', genre: 'vigile' },
  '06-24': { code: '06-24-nativite-saint-jean-baptiste', nom: 'Nativité de saint Jean-Baptiste', classe: 1, couleur: 'blanc', genre: 'saint' },
  '06-25': { code: '06-25-saint-guillaume', nom: 'Saint Guillaume', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '06-26': { code: '06-26-saints-jean-et-paul', nom: 'Saints Jean et Paul', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '06-28': { code: '06-28-vigile-saints-pierre-et-paul', nom: 'Vigile des saints Pierre et Paul', classe: 2, couleur: 'violet', genre: 'vigile' },
  '06-29': { code: '06-29-saints-pierre-et-paul', nom: 'Saints Pierre et Paul', qualite: 'Apôtres', classe: 1, couleur: 'rouge', genre: 'apotre' },
  '06-30': { code: '06-30-commemoraison-saint-paul', nom: 'Commémoraison de saint Paul', qualite: 'Apôtre', classe: 3, couleur: 'rouge', genre: 'apotre', credo: false },

  /* ---- Juillet ---- */
  '07-01': { code: '07-01-precieux-sang', nom: 'Le Très Précieux Sang de Notre-Seigneur', classe: 1, couleur: 'rouge', genre: 'seigneur', seigneur: true, preface: 'croix' },
  '07-02': { code: '07-02-visitation', nom: 'Visitation de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '07-03': { code: '07-03-saint-irenee', nom: 'Saint Irénée', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '07-05': { code: '07-05-saint-antoine-marie-zaccaria', nom: 'Saint Antoine-Marie Zaccaria', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-07': { code: '07-07-saints-cyrille-et-methode', nom: 'Saints Cyrille et Méthode', qualite: 'Évêques et confesseurs', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-08': { code: '07-08-sainte-elisabeth-de-portugal', nom: 'Sainte Élisabeth de Portugal', qualite: 'Reine et veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-10': { code: '07-10-sept-freres-martyrs', nom: 'Les sept Frères martyrs, saintes Rufine et Seconde', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '07-12': { code: '07-12-saint-jean-gualbert', nom: 'Saint Jean Gualbert', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-14': { code: '07-14-saint-bonaventure', nom: 'Saint Bonaventure', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-15': { code: '07-15-saint-henri', nom: 'Saint Henri', qualite: 'Empereur et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-18': { code: '07-18-saint-camille-de-lellis', nom: 'Saint Camille de Lellis', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-19': { code: '07-19-saint-vincent-de-paul', nom: 'Saint Vincent de Paul', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-20': { code: '07-20-saint-jerome-emilien', nom: 'Saint Jérôme Émilien', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-21': { code: '07-21-saint-laurent-de-brindes', nom: 'Saint Laurent de Brindes', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-22': { code: '07-22-sainte-marie-madeleine', nom: 'Sainte Marie-Madeleine', qualite: 'Pénitente', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-23': { code: '07-23-saint-apollinaire', nom: 'Saint Apollinaire', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '07-25': { code: '07-25-saint-jacques', nom: 'Saint Jacques', qualite: 'Apôtre', classe: 2, couleur: 'rouge', genre: 'apotre' },
  '07-26': { code: '07-26-sainte-anne', nom: 'Sainte Anne', qualite: 'Mère de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'saint' },
  '07-28': { code: '07-28-saints-nazaire-et-celse', nom: 'Saints Nazaire et Celse, Victor Ier et Innocent Ier', qualite: 'Martyrs ; Innocent Ier, pape et confesseur', classe: 3, couleur: 'rouge', genre: 'saint' },
  '07-29': { code: '07-29-sainte-marthe', nom: 'Sainte Marthe', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '07-31': { code: '07-31-saint-ignace-de-loyola', nom: 'Saint Ignace de Loyola', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Août ---- */
  '08-02': { code: '08-02-saint-alphonse-de-liguori', nom: 'Saint Alphonse de Liguori', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-04': { code: '08-04-saint-dominique', nom: 'Saint Dominique', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-05': { code: '08-05-notre-dame-aux-neiges', nom: 'Dédicace de Sainte-Marie-aux-Neiges', classe: 3, couleur: 'blanc', genre: 'vierge' },
  '08-06': { code: '08-06-transfiguration', nom: 'Transfiguration de Notre-Seigneur', classe: 2, couleur: 'blanc', genre: 'seigneur', seigneur: true, preface: 'commune' },
  '08-07': { code: '08-07-saint-gaetan', nom: 'Saint Gaétan', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-08': { code: '08-08-saint-jean-marie-vianney', nom: 'Saint Jean-Marie Vianney', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-09': { code: '08-09-vigile-saint-laurent', nom: 'Vigile de saint Laurent', classe: 3, couleur: 'violet', genre: 'vigile' },
  '08-10': { code: '08-10-saint-laurent', nom: 'Saint Laurent', qualite: 'Martyr', classe: 2, couleur: 'rouge', genre: 'saint' },
  '08-12': { code: '08-12-sainte-claire', nom: 'Sainte Claire', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-14': { code: '08-14-vigile-assomption', nom: 'Vigile de l’Assomption', classe: 2, couleur: 'violet', genre: 'vigile' },
  '08-15': { code: '08-15-assomption', nom: 'Assomption de la Sainte Vierge', classe: 1, couleur: 'blanc', genre: 'vierge' },
  '08-16': { code: '08-16-saint-joachim', nom: 'Saint Joachim', qualite: 'Père de la Sainte Vierge, confesseur', classe: 2, couleur: 'blanc', genre: 'saint' },
  '08-17': { code: '08-17-saint-hyacinthe', nom: 'Saint Hyacinthe', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-19': { code: '08-19-saint-jean-eudes', nom: 'Saint Jean Eudes', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-20': { code: '08-20-saint-bernard', nom: 'Saint Bernard', qualite: 'Abbé et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-21': { code: '08-21-sainte-jeanne-francoise-de-chantal', nom: 'Sainte Jeanne-Françoise de Chantal', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-22': { code: '08-22-coeur-immacule-de-marie', nom: 'Cœur Immaculé de Marie', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '08-23': { code: '08-23-saint-philippe-benizi', nom: 'Saint Philippe Benizi', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-24': { code: '08-24-saint-barthelemy', nom: 'Saint Barthélemy', qualite: 'Apôtre', classe: 2, couleur: 'rouge', genre: 'apotre' },
  '08-25': { code: '08-25-saint-louis', nom: 'Saint Louis', qualite: 'Roi et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-27': { code: '08-27-saint-joseph-calasanz', nom: 'Saint Joseph Calasanz', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-28': { code: '08-28-saint-augustin', nom: 'Saint Augustin', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-29': { code: '08-29-decollation-saint-jean-baptiste', nom: 'Décollation de saint Jean-Baptiste', classe: 3, couleur: 'rouge', genre: 'saint' },
  '08-30': { code: '08-30-sainte-rose-de-lima', nom: 'Sainte Rose de Lima', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '08-31': { code: '08-31-saint-raymond-nonnat', nom: 'Saint Raymond Nonnat', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Septembre ---- */
  '09-02': { code: '09-02-saint-etienne-de-hongrie', nom: 'Saint Étienne de Hongrie', qualite: 'Roi et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-03': { code: '09-03-saint-pie-x', nom: 'Saint Pie X', qualite: 'Pape et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-05': { code: '09-05-saint-laurent-justinien', nom: 'Saint Laurent Justinien', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-08': { code: '09-08-nativite-de-la-sainte-vierge', nom: 'Nativité de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '09-10': { code: '09-10-saint-nicolas-de-tolentino', nom: 'Saint Nicolas de Tolentino', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-12': { code: '09-12-saint-nom-de-marie', nom: 'Très Saint Nom de Marie', classe: 3, couleur: 'blanc', genre: 'vierge' },
  '09-14': { code: '09-14-exaltation-de-la-sainte-croix', nom: 'Exaltation de la Sainte Croix', classe: 2, couleur: 'rouge', genre: 'seigneur', seigneur: true, preface: 'croix' },
  '09-15': { code: '09-15-sept-douleurs', nom: 'Les Sept Douleurs de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '09-16': { code: '09-16-saints-corneille-et-cyprien', nom: 'Saints Corneille et Cyprien', qualite: 'Pape et évêque, martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '09-18': { code: '09-18-saint-joseph-de-cupertino', nom: 'Saint Joseph de Cupertino', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-19': { code: '09-19-saint-janvier', nom: 'Saint Janvier et ses compagnons', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '09-21': { code: '09-21-saint-matthieu', nom: 'Saint Matthieu', qualite: 'Apôtre et évangéliste', classe: 2, couleur: 'rouge', genre: 'apotre' },
  '09-22': { code: '09-22-saint-thomas-de-villeneuve', nom: 'Saint Thomas de Villeneuve', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '09-23': { code: '09-23-saint-lin', nom: 'Saint Lin', qualite: 'Pape et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '09-27': { code: '09-27-saints-come-et-damien', nom: 'Saints Côme et Damien', qualite: 'Martyrs', classe: 3, couleur: 'rouge', genre: 'saint' },
  '09-28': { code: '09-28-saint-wenceslas', nom: 'Saint Wenceslas', qualite: 'Duc et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '09-29': { code: '09-29-saint-michel', nom: 'Dédicace de saint Michel Archange', classe: 1, couleur: 'blanc', genre: 'ange' },
  '09-30': { code: '09-30-saint-jerome', nom: 'Saint Jérôme', qualite: 'Prêtre, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },

  /* ---- Octobre ---- */
  '10-02': { code: '10-02-saints-anges-gardiens', nom: 'Les saints Anges gardiens', classe: 3, couleur: 'blanc', genre: 'ange' },
  '10-03': { code: '10-03-sainte-therese-de-l-enfant-jesus', nom: 'Sainte Thérèse de l’Enfant-Jésus', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-04': { code: '10-04-saint-francois-d-assise', nom: 'Saint François d’Assise', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-06': { code: '10-06-saint-bruno', nom: 'Saint Bruno', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-07': { code: '10-07-notre-dame-du-rosaire', nom: 'Notre-Dame du Rosaire', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '10-08': { code: '10-08-sainte-brigitte', nom: 'Sainte Brigitte', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-09': { code: '10-09-saint-jean-leonardi', nom: 'Saint Jean Léonardi', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-10': { code: '10-10-saint-francois-de-borgia', nom: 'Saint François de Borgia', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-11': { code: '10-11-maternite-de-la-sainte-vierge', nom: 'Maternité de la Sainte Vierge', classe: 2, couleur: 'blanc', genre: 'vierge' },
  '10-13': { code: '10-13-saint-edouard', nom: 'Saint Édouard', qualite: 'Roi et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-14': { code: '10-14-saint-calixte', nom: 'Saint Calixte Ier', qualite: 'Pape et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '10-15': { code: '10-15-sainte-therese-d-avila', nom: 'Sainte Thérèse d’Avila', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-16': { code: '10-16-sainte-hedwige', nom: 'Sainte Hedwige', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-17': { code: '10-17-sainte-marguerite-marie', nom: 'Sainte Marguerite-Marie Alacoque', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-18': { code: '10-18-saint-luc', nom: 'Saint Luc', qualite: 'Évangéliste', classe: 2, couleur: 'rouge', genre: 'evangeliste' },
  '10-19': { code: '10-19-saint-pierre-d-alcantara', nom: 'Saint Pierre d’Alcantara', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-20': { code: '10-20-saint-jean-de-kenty', nom: 'Saint Jean de Kenty', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-23': { code: '10-23-saint-antoine-marie-claret', nom: 'Saint Antoine-Marie Claret', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '10-24': { code: '10-24-saint-raphael', nom: 'Saint Raphaël', qualite: 'Archange', classe: 3, couleur: 'blanc', genre: 'ange' },
  '10-28': { code: '10-28-saints-simon-et-jude', nom: 'Saints Simon et Jude', qualite: 'Apôtres', classe: 2, couleur: 'rouge', genre: 'apotre' },

  /* ---- Novembre ---- */
  '11-01': { code: '11-01-toussaint', nom: 'La Toussaint', classe: 1, couleur: 'blanc', genre: 'saint' },
  '11-02': { code: '11-02-defunts', messes: ['11-02-defunts-1', '11-02-defunts-2', '11-02-defunts-3'], nom: 'Commémoraison de tous les fidèles défunts', classe: 1, couleur: 'noir', genre: 'defunts' },
  '11-04': { code: '11-04-saint-charles-borromee', nom: 'Saint Charles Borromée', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-09': { code: '11-09-dedicace-du-saint-sauveur', nom: 'Dédicace de l’archibasilique du Très-Saint-Sauveur', classe: 2, couleur: 'blanc', genre: 'dedicace', seigneur: true },
  '11-10': { code: '11-10-saint-andre-avellin', nom: 'Saint André Avellin', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-11': { code: '11-11-saint-martin', nom: 'Saint Martin', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-12': { code: '11-12-saint-martin-pape', nom: 'Saint Martin Ier', qualite: 'Pape et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '11-13': { code: '11-13-saint-didace', nom: 'Saint Didace', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-14': { code: '11-14-saint-josaphat', nom: 'Saint Josaphat', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '11-15': { code: '11-15-saint-albert-le-grand', nom: 'Saint Albert le Grand', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-16': { code: '11-16-sainte-gertrude', nom: 'Sainte Gertrude', qualite: 'Vierge', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-17': { code: '11-17-saint-gregoire-le-thaumaturge', nom: 'Saint Grégoire le Thaumaturge', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-18': { code: '11-18-dedicace-des-basiliques', nom: 'Dédicace des basiliques des saints Pierre et Paul', classe: 3, couleur: 'blanc', genre: 'dedicace' },
  '11-19': { code: '11-19-sainte-elisabeth-de-hongrie', nom: 'Sainte Élisabeth de Hongrie', qualite: 'Veuve', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-20': { code: '11-20-saint-felix-de-valois', nom: 'Saint Félix de Valois', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-21': { code: '11-21-presentation-de-la-sainte-vierge', nom: 'Présentation de la Sainte Vierge', classe: 3, couleur: 'blanc', genre: 'vierge' },
  '11-22': { code: '11-22-sainte-cecile', nom: 'Sainte Cécile', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '11-23': { code: '11-23-saint-clement', nom: 'Saint Clément Ier', qualite: 'Pape et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '11-24': { code: '11-24-saint-jean-de-la-croix', nom: 'Saint Jean de la Croix', qualite: 'Confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-25': { code: '11-25-sainte-catherine-d-alexandrie', nom: 'Sainte Catherine d’Alexandrie', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '11-26': { code: '11-26-saint-silvestre', nom: 'Saint Silvestre', qualite: 'Abbé', classe: 3, couleur: 'blanc', genre: 'saint' },
  '11-30': { code: '11-30-saint-andre', nom: 'Saint André', qualite: 'Apôtre', classe: 2, couleur: 'rouge', genre: 'apotre' },

  /* ---- Décembre ---- */
  '12-02': { code: '12-02-sainte-bibiane', nom: 'Sainte Bibiane', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '12-03': { code: '12-03-saint-francois-xavier', nom: 'Saint François Xavier', qualite: 'Confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '12-04': { code: '12-04-saint-pierre-chrysologue', nom: 'Saint Pierre Chrysologue', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '12-06': { code: '12-06-saint-nicolas', nom: 'Saint Nicolas', qualite: 'Évêque et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '12-07': { code: '12-07-saint-ambroise', nom: 'Saint Ambroise', qualite: 'Évêque, confesseur et docteur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '12-08': { code: '12-08-immaculee-conception', nom: 'Immaculée Conception de la Sainte Vierge', classe: 1, couleur: 'blanc', genre: 'vierge', passeAvantAvent: true },
  '12-11': { code: '12-11-saint-damase', nom: 'Saint Damase Ier', qualite: 'Pape et confesseur', classe: 3, couleur: 'blanc', genre: 'saint' },
  '12-13': { code: '12-13-sainte-lucie', nom: 'Sainte Lucie', qualite: 'Vierge et martyre', classe: 3, couleur: 'rouge', genre: 'saint' },
  '12-16': { code: '12-16-saint-eusebe', nom: 'Saint Eusèbe', qualite: 'Évêque et martyr', classe: 3, couleur: 'rouge', genre: 'saint' },
  '12-21': { code: '12-21-saint-thomas', nom: 'Saint Thomas', qualite: 'Apôtre', classe: 2, couleur: 'rouge', genre: 'apotre' },
  /* Dans l'octave de Noël : préface de la Nativité et Credo, à cause de l'octave */
  '12-26': { code: '12-26-saint-etienne', nom: 'Saint Étienne', qualite: 'Premier martyr', classe: 2, couleur: 'rouge', genre: 'saint', preface: 'nativite', credo: true },
  '12-27': { code: '12-27-saint-jean', nom: 'Saint Jean', qualite: 'Apôtre et évangéliste', classe: 2, couleur: 'blanc', genre: 'apotre', preface: 'nativite' },
  '12-28': { code: '12-28-saints-innocents', nom: 'Les saints Innocents', qualite: 'Martyrs', classe: 2, couleur: 'rouge', genre: 'saint', preface: 'nativite', credo: true }
};
