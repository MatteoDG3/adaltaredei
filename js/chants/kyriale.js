/* =========================================================================
   kyriale.js — Rubrique « Kyriale » de la page des Chants
   -------------------------------------------------------------------------
   Chants de l'Ordinaire de la messe, dans l'ordre du Liber Usualis de 1961 :
   aspersion de l'eau bénite, puis les messes (Kyrie, Gloria, Sanctus et
   Benedictus, Agnus Dei, Ite missa est, et Benedicamus Domino là où le
   livre le note).
   Format : js/chants/chants.js. Les textes chantés ne sont pas recopiés :
   le champ missel nomme les éléments de l'Ordinaire du Missel
   (js/donnees-missel/ordinaire.js) dont js/chants/chants.js reprend le
   latin et le français. Les rubriques sont rédigées pour le site, d'après
   les rubriques de 1962 et celles du Liber Usualis de 1961.
   Les partitions sont dans js/gregorien/chants.js.
   ========================================================================= */

var CHANTS_KYRIALE = {
  id: 'kyriale',
  fr: 'Kyriale',
  description: 'L’aspersion, les dix-huit messes, les Credo, les chants ad libitum, la messe des défunts et la Messe royale de Du Mont.',
  chants: [

    /* ========================== ASPERSION ========================== */

    {
      id: 'asperges-me',
      groupe: 'Aspersion',
      la: 'Aspérges me',
      fr: 'Asperges me',
      usage: 'Dimanches hors du temps pascal',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Le dimanche, avant la messe principale, hors du temps pascal. À genoux au bas de l’autel, le célébrant entonne l’antienne ; le chœur la poursuit.',
          lien: { href: 'missel.html#ordinaire-aspersion', texte: 'aspersion dans le Missel' } },
        { type: 'texte', missel: ['asperges-me'] },
        { type: 'texte', missel: ['miserere-asperges'] },
        { type: 'texte', missel: ['gloria-patri-asperges'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'On reprend l’antienne *Aspérges me*. Au temps de la Passion, le *Glória Patri* est omis : l’antienne est reprise aussitôt après le psaume. Le dimanche des Rameaux, l’aspersion n’a pas lieu.' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Revenu au bas de l’autel, le célébrant chante les versets et l’oraison :' },
        { type: 'texte', missel: ['ostende-nobis-aspersion'] },
        { type: 'texte', missel: ['et-salutare-aspersion'] },
        { type: 'texte', missel: ['domine-exaudi-aspersion'] },
        { type: 'texte', missel: ['et-clamor-aspersion'] },
        { type: 'texte', missel: ['dominus-vobiscum-aspersion'] },
        { type: 'texte', missel: ['et-cum-spiritu-aspersion'] },
        { type: 'texte', missel: ['exaudi-nos'] },
        { type: 'texte', missel: ['amen-aspersion'] }
      ]
    },

    {
      id: 'asperges-me-ad-libitum-1',
      groupe: 'Aspersion',
      la: 'Aspérges me',
      fr: 'Asperges me, ad libitum I',
      usage: 'Dimanches hors du temps pascal, au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Autre chant de l’antienne, au choix, pour l’aspersion du dimanche hors du temps pascal.' },
        { type: 'texte', missel: ['asperges-me'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Puis le psaume *Miserére* et le *Glória Patri*, sur le chant de l’Aspérges me usuel, et l’on reprend l’antienne ; versets et oraison comme à l’Aspérges me usuel.',
          lien: { href: '#asperges-me', texte: 'Asperges me' } }
      ]
    },

    {
      id: 'asperges-me-ad-libitum-2',
      groupe: 'Aspersion',
      la: 'Aspérges me',
      fr: 'Asperges me, ad libitum II',
      usage: 'Dimanches hors du temps pascal, au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Autre chant de l’antienne, au choix, pour l’aspersion du dimanche hors du temps pascal.' },
        { type: 'texte', missel: ['asperges-me'] },
        { type: 'texte', missel: ['miserere-asperges'] },
        { type: 'texte', missel: ['gloria-patri-asperges'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'On reprend l’antienne ; versets et oraison comme à l’Aspérges me usuel.',
          lien: { href: '#asperges-me', texte: 'Asperges me' } }
      ]
    },

    {
      id: 'vidi-aquam',
      groupe: 'Aspersion',
      la: 'Vidi aquam',
      fr: 'Vidi aquam',
      usage: 'Dimanches du temps pascal',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Au temps pascal, du dimanche de Pâques à la Pentecôte inclusivement, à la place de l’Aspérges me. Le célébrant entonne l’antienne ; le chœur la poursuit.',
          lien: { href: 'missel.html#ordinaire-aspersion', texte: 'aspersion dans le Missel' } },
        { type: 'texte', missel: ['vidi-aquam'] },
        { type: 'texte', missel: ['confitemini-vidi'] },
        { type: 'texte', missel: ['gloria-patri-asperges'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'On reprend l’antienne *Vidi aquam*.' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Revenu au bas de l’autel, le célébrant chante les versets et l’oraison ; au temps pascal, il ajoute *allelúia* au premier verset et à sa réponse :' },
        { type: 'texte', missel: ['ostende-nobis-aspersion'] },
        { type: 'texte', missel: ['et-salutare-aspersion'] },
        { type: 'texte', missel: ['domine-exaudi-aspersion'] },
        { type: 'texte', missel: ['et-clamor-aspersion'] },
        { type: 'texte', missel: ['dominus-vobiscum-aspersion'] },
        { type: 'texte', missel: ['et-cum-spiritu-aspersion'] },
        { type: 'texte', missel: ['exaudi-nos'] },
        { type: 'texte', missel: ['amen-aspersion'] }
      ]
    },

    /* =========================== MESSES =========================== */

    {
      id: 'messe-1',
      groupe: 'Messes',
      la: 'Lux et órigo',
      fr: 'Messe I',
      usage: 'Temps pascal',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'De la Vigile pascale au samedi de Pâques inclusivement :' },
        { type: 'texte', missel: ['ite-missa-est-pascal'] },
        { type: 'texte', missel: ['deo-gratias-pascal'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Du dimanche in albis au samedi après la Pentecôte inclusivement :' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] }
      ]
    },

    {
      id: 'messe-2',
      groupe: 'Messes',
      la: 'Kýrie fons bonitátis',
      fr: 'Messe II',
      usage: 'Fêtes de Ire classe',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Ou, plus habituellement :' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Quand une procession suit la messe, on chante à la place :' },
        { type: 'texte', missel: ['benedicamus-domino'] },
        { type: 'texte', missel: ['deo-gratias-benedicamus'] }
      ]
    },

    {
      id: 'messe-3',
      groupe: 'Messes',
      la: 'Kýrie Deus sempitérne',
      fr: 'Messe III',
      usage: 'Fêtes de Ire classe',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Ou, plus habituellement :' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Quand une procession suit la messe, on chante à la place :' },
        { type: 'texte', missel: ['benedicamus-domino'] },
        { type: 'texte', missel: ['deo-gratias-benedicamus'] }
      ]
    },

    {
      id: 'messe-4',
      groupe: 'Messes',
      la: 'Cunctípotens Génitor Deus',
      fr: 'Messe IV',
      usage: 'Fêtes de IIe classe',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Quand une procession suit la messe, on chante à la place :' },
        { type: 'texte', missel: ['benedicamus-domino'] },
        { type: 'texte', missel: ['deo-gratias-benedicamus'] }
      ]
    },

    {
      id: 'messe-5',
      groupe: 'Messes',
      la: 'Kýrie magnæ Deus poténtiæ',
      fr: 'Messe V',
      usage: 'Fêtes de IIe classe',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] }
      ]
    },

    {
      id: 'messe-6',
      groupe: 'Messes',
      la: 'Kýrie Rex Génitor',
      fr: 'Messe VI',
      usage: 'Fêtes de IIe classe',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] }
      ]
    },

    {
      id: 'messe-7',
      groupe: 'Messes',
      la: 'Kýrie Rex splendens',
      fr: 'Messe VII',
      usage: 'Fêtes de IIe classe',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] }
      ]
    },

    {
      id: 'messe-8',
      groupe: 'Messes',
      la: 'De Ángelis',
      fr: 'Messe VIII',
      usage: 'Fêtes de IIe classe',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Quand une procession suit la messe, on chante à la place :' },
        { type: 'texte', missel: ['benedicamus-domino'] },
        { type: 'texte', missel: ['deo-gratias-benedicamus'] }
      ]
    },

    {
      id: 'messe-9',
      groupe: 'Messes',
      la: 'Cum iúbilo',
      fr: 'Messe IX',
      usage: 'Fêtes de la Sainte Vierge',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Quand une procession suit la messe, on chante à la place :' },
        { type: 'texte', missel: ['benedicamus-domino'] },
        { type: 'texte', missel: ['deo-gratias-benedicamus'] }
      ]
    },

    {
      id: 'messe-10',
      groupe: 'Messes',
      la: 'Alme Pater',
      fr: 'Messe X',
      usage: 'Fêtes de la Sainte Vierge',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Quand une procession suit la messe, on chante à la place :' },
        { type: 'texte', missel: ['benedicamus-domino'] },
        { type: 'texte', missel: ['deo-gratias-benedicamus'] }
      ]
    },

    {
      id: 'messe-11',
      groupe: 'Messes',
      la: 'Orbis factor',
      fr: 'Messe XI',
      usage: 'Dimanches de l’année',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Autre chant, au choix :',
          lien: { href: '#kyrie-ad-libitum-10', texte: 'Kyrie ad libitum X, Orbis factor' } },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Quand une procession suit la messe, on chante à la place :' },
        { type: 'texte', missel: ['benedicamus-domino'] },
        { type: 'texte', missel: ['deo-gratias-benedicamus'] }
      ]
    },

    {
      id: 'messe-12',
      groupe: 'Messes',
      la: 'Pater cuncta',
      fr: 'Messe XII',
      usage: 'Fêtes de IIIe classe',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] }
      ]
    },

    {
      id: 'messe-13',
      groupe: 'Messes',
      la: 'Stellíferi Cónditor orbis',
      fr: 'Messe XIII',
      usage: 'Fêtes de IIIe classe',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Quand une procession suit la messe, on chante à la place :' },
        { type: 'texte', missel: ['benedicamus-domino'] },
        { type: 'texte', missel: ['deo-gratias-benedicamus'] }
      ]
    },

    {
      id: 'messe-14',
      groupe: 'Messes',
      la: 'Iesu Redémptor',
      fr: 'Messe XIV',
      usage: 'Fêtes de IIIe classe',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] }
      ]
    },

    {
      id: 'messe-15',
      groupe: 'Messes',
      la: 'Dominátor Deus',
      fr: 'Messe XV',
      usage: 'Commémoraisons',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Ce ton peut se chanter, au choix, à toutes les messes où l’*Ite, missa est* se chante sans *allelúia*.' }
      ]
    },

    {
      id: 'messe-16',
      groupe: 'Messes',
      la: 'Missa XVI',
      fr: 'Messe XVI',
      usage: 'Féries de l’année',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] }
      ]
    },

    {
      id: 'messe-17',
      groupe: 'Messes',
      la: 'Missa XVII',
      fr: 'Messe XVII',
      usage: 'Dimanches de l’Avent et du Carême',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Ou :' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Autre chant, au choix :',
          lien: { href: '#kyrie-ad-libitum-11', texte: 'Kyrie ad libitum XI, Kýrie Salve' } },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] }
      ]
    },

    {
      id: 'messe-18',
      groupe: 'Messes',
      la: 'Deus Génitor alme',
      fr: 'Messe XVIII',
      usage: 'Féries de l’Avent et du Carême, vigiles, Quatre-Temps et Rogations',
      elements: [
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Quand une procession suit la messe, on chante à la place :' },
        { type: 'texte', missel: ['benedicamus-domino'] },
        { type: 'texte', missel: ['deo-gratias-benedicamus'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Ou :' },
        { type: 'texte', missel: ['benedicamus-domino'] },
        { type: 'texte', missel: ['deo-gratias-benedicamus'] }
      ]
    },

    /* ============================ CREDO ============================ */

    {
      id: 'credo-1',
      groupe: 'Credo',
      la: 'Credo I',
      fr: 'Credo I',
      usage: 'Ton authentique',
      elements: [
        { type: 'rubrique', niveau: 'rubrique', fr: 'Le célébrant entonne *Credo in unum Deum* ; le chœur poursuit.' },
        { type: 'texte', missel: ['credo-1'] },
        { type: 'texte', missel: ['credo-2', 'credo-3', 'credo-4'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'On fléchit le genou à ces paroles. Quand le chœur les chante, le célébrant, s’il est assis, se découvre et s’incline ; les assistants debout s’agenouillent.' },
        { type: 'texte', missel: ['credo-5'] },
        { type: 'texte', missel: ['credo-6', 'credo-7', 'credo-8'] }
      ]
    },

    {
      id: 'credo-2',
      groupe: 'Credo',
      la: 'Credo II',
      fr: 'Credo II',
      usage: 'Là où c’est la coutume',
      elements: [
        { type: 'rubrique', niveau: 'rubrique', fr: 'Le célébrant entonne *Credo in unum Deum* ; le chœur poursuit.' },
        { type: 'texte', missel: ['credo-1'] },
        { type: 'texte', missel: ['credo-2', 'credo-3', 'credo-4'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'On fléchit le genou à ces paroles. Quand le chœur les chante, le célébrant, s’il est assis, se découvre et s’incline ; les assistants debout s’agenouillent.' },
        { type: 'texte', missel: ['credo-5'] },
        { type: 'texte', missel: ['credo-6', 'credo-7', 'credo-8'] }
      ]
    },

    {
      id: 'credo-3',
      groupe: 'Credo',
      la: 'Credo III',
      fr: 'Credo III',
      usage: 'Là où c’est la coutume',
      elements: [
        { type: 'rubrique', niveau: 'rubrique', fr: 'Le célébrant entonne *Credo in unum Deum* ; le chœur poursuit.' },
        { type: 'texte', missel: ['credo-1'] },
        { type: 'texte', missel: ['credo-2', 'credo-3', 'credo-4'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'On fléchit le genou à ces paroles. Quand le chœur les chante, le célébrant, s’il est assis, se découvre et s’incline ; les assistants debout s’agenouillent.' },
        { type: 'texte', missel: ['credo-5'] },
        { type: 'texte', missel: ['credo-6', 'credo-7', 'credo-8'] }
      ]
    },

    {
      id: 'credo-4',
      groupe: 'Credo',
      la: 'Credo IV',
      fr: 'Credo IV',
      usage: 'Là où c’est la coutume',
      elements: [
        { type: 'rubrique', niveau: 'rubrique', fr: 'Le célébrant entonne *Credo in unum Deum* ; le chœur poursuit.' },
        { type: 'texte', missel: ['credo-1'] },
        { type: 'texte', missel: ['credo-2', 'credo-3', 'credo-4'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'On fléchit le genou à ces paroles. Quand le chœur les chante, le célébrant, s’il est assis, se découvre et s’incline ; les assistants debout s’agenouillent.' },
        { type: 'texte', missel: ['credo-5'] },
        { type: 'texte', missel: ['credo-6', 'credo-7', 'credo-8'] }
      ]
    },

    {
      id: 'credo-5',
      groupe: 'Credo',
      la: 'Credo V',
      fr: 'Credo V',
      usage: 'Là où c’est la coutume',
      elements: [
        { type: 'rubrique', niveau: 'rubrique', fr: 'Le célébrant entonne *Credo in unum Deum* ; le chœur poursuit.' },
        { type: 'texte', missel: ['credo-1'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Ou :' },
        { type: 'texte', missel: ['credo-1'] },
        { type: 'texte', missel: ['credo-2', 'credo-3', 'credo-4'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'On fléchit le genou à ces paroles. Quand le chœur les chante, le célébrant, s’il est assis, se découvre et s’incline ; les assistants debout s’agenouillent.' },
        { type: 'texte', missel: ['credo-5'] },
        { type: 'texte', missel: ['credo-6', 'credo-7', 'credo-8'] }
      ]
    },

    {
      id: 'credo-6',
      groupe: 'Credo',
      la: 'Credo VI',
      fr: 'Credo VI',
      usage: 'Là où c’est la coutume',
      elements: [
        { type: 'rubrique', niveau: 'rubrique', fr: 'Le célébrant entonne *Credo in unum Deum* ; le chœur poursuit.' },
        { type: 'texte', missel: ['credo-1'] },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Ou :' },
        { type: 'texte', missel: ['credo-1'] },
        { type: 'texte', missel: ['credo-2', 'credo-3', 'credo-4'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'On fléchit le genou à ces paroles. Quand le chœur les chante, le célébrant, s’il est assis, se découvre et s’incline ; les assistants debout s’agenouillent.' },
        { type: 'texte', missel: ['credo-5'] },
        { type: 'texte', missel: ['credo-6', 'credo-7', 'credo-8'] }
      ]
    },

    /* ======================= CHANTS AD LIBITUM ======================= */

    {
      id: 'kyrie-ad-libitum-1',
      groupe: 'Chants ad libitum',
      la: 'Clemens Rector',
      fr: 'Kyrie ad libitum I',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'kyrie-ad-libitum-2',
      groupe: 'Chants ad libitum',
      la: 'Summe Deus',
      fr: 'Kyrie ad libitum II',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'kyrie-ad-libitum-3',
      groupe: 'Chants ad libitum',
      la: 'Rector cosmi pie',
      fr: 'Kyrie ad libitum III',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'kyrie-ad-libitum-4',
      groupe: 'Chants ad libitum',
      la: 'Kýrie altíssime',
      fr: 'Kyrie ad libitum IV',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'kyrie-ad-libitum-5',
      groupe: 'Chants ad libitum',
      la: 'Cónditor Kýrie ómnium',
      fr: 'Kyrie ad libitum V',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'kyrie-ad-libitum-6',
      groupe: 'Chants ad libitum',
      la: 'Te Christe Rex súpplices',
      fr: 'Kyrie ad libitum VI',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'kyrie-ad-libitum-7',
      groupe: 'Chants ad libitum',
      la: 'Splendor ætérne',
      fr: 'Kyrie ad libitum VII',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'kyrie-ad-libitum-8',
      groupe: 'Chants ad libitum',
      la: 'Firmátor sancte',
      fr: 'Kyrie ad libitum VIII',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'kyrie-ad-libitum-9',
      groupe: 'Chants ad libitum',
      la: 'O Pater excélse',
      fr: 'Kyrie ad libitum IX',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'kyrie-ad-libitum-10',
      groupe: 'Chants ad libitum',
      la: 'Orbis factor',
      fr: 'Kyrie ad libitum X',
      usage: 'Dimanches de l’année, au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'kyrie-ad-libitum-11',
      groupe: 'Chants ad libitum',
      la: 'Kýrie Salve',
      fr: 'Kyrie ad libitum XI',
      usage: 'Dimanches de l’Avent et du Carême, au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] }
      ]
    },

    {
      id: 'gloria-ad-libitum-1',
      groupe: 'Chants ad libitum',
      la: 'Glória ad líbitum I',
      fr: 'Gloria ad libitum I',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] }
      ]
    },

    {
      id: 'gloria-ad-libitum-2',
      groupe: 'Chants ad libitum',
      la: 'Glória ad líbitum II',
      fr: 'Gloria ad libitum II',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] }
      ]
    },

    {
      id: 'gloria-ad-libitum-3',
      groupe: 'Chants ad libitum',
      la: 'Glória ad líbitum III',
      fr: 'Gloria ad libitum III',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] }
      ]
    },

    {
      id: 'gloria-ad-libitum-4',
      groupe: 'Chants ad libitum',
      la: 'Glória ad líbitum IV',
      fr: 'Gloria ad libitum IV',
      usage: 'Chant ambrosien, au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] }
      ]
    },

    {
      id: 'sanctus-ad-libitum-1',
      groupe: 'Chants ad libitum',
      la: 'Sanctus ad líbitum I',
      fr: 'Sanctus ad libitum I',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] }
      ]
    },

    {
      id: 'sanctus-ad-libitum-2',
      groupe: 'Chants ad libitum',
      la: 'Sanctus ad líbitum II',
      fr: 'Sanctus ad libitum II',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] }
      ]
    },

    {
      id: 'sanctus-ad-libitum-3',
      groupe: 'Chants ad libitum',
      la: 'Sanctus ad líbitum III',
      fr: 'Sanctus ad libitum III',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] }
      ]
    },

    {
      id: 'agnus-ad-libitum-1',
      groupe: 'Chants ad libitum',
      la: 'Agnus Dei ad líbitum I',
      fr: 'Agnus Dei ad libitum I',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['agnus-dei'] }
      ]
    },

    {
      id: 'agnus-ad-libitum-2',
      groupe: 'Chants ad libitum',
      la: 'Agnus Dei ad líbitum II',
      fr: 'Agnus Dei ad libitum II',
      usage: 'Au choix',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Les chants d’une messe peuvent se prendre avec ceux d’une autre, sauf aux messes fériales ; pour une plus grande solennité, on peut aussi employer un ou plusieurs des chants *ad libitum*.' },
        { type: 'texte', missel: ['agnus-dei'] }
      ]
    },

    /* ======================= MESSE DES DÉFUNTS ======================= */

    {
      id: 'messe-defunts',
      groupe: 'Messe des défunts',
      la: 'Missa pro defúnctis',
      fr: 'Messe des défunts',
      usage: 'Messes des morts',
      elements: [
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Ni *Glória* ni *Credo*. À l’*Agnus Dei*, on dit *dona eis réquiem*, et la troisième fois *dona eis réquiem sempitérnam*. *Requiéscant in pace* remplace *Ite, missa est*.' },
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei-defunts'] },
        { type: 'intertitre', fr: 'Requiéscant in pace' },
        { type: 'texte', missel: ['requiescant'] },
        { type: 'texte', missel: ['amen-requiescant'] }
      ]
    },

    /* ========================= MESSE ROYALE ========================= */

    {
      id: 'messe-royale',
      groupe: 'Messe royale',
      la: 'Missa régia',
      fr: 'Messe royale',
      usage: 'Henry Du Mont, premier ton ; au choix',
      elements: [
        { type: 'rubrique', niveau: 'usage_courant',
          fr: 'Plain-chant composé par Henry Du Mont au XVIIe siècle, chanté en France ; il peut remplacer les chants d’une messe du Kyriale.' },
        { type: 'intertitre', fr: 'Kyrie' },
        { type: 'texte', missel: ['kyrie-1', 'kyrie-2', 'kyrie-3', 'kyrie-4', 'kyrie-5', 'kyrie-6', 'kyrie-7', 'kyrie-8', 'kyrie-9'] },
        { type: 'intertitre', fr: 'Gloria' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Aux messes où le Gloria est prescrit, le célébrant entonne *Glória in excélsis Deo* ; le chœur poursuit.' },
        { type: 'texte', missel: ['gloria-1', 'gloria-2', 'gloria-3', 'gloria-4', 'gloria-5', 'gloria-6'] },
        { type: 'intertitre', fr: 'Credo' },
        { type: 'rubrique', niveau: 'rubrique', fr: 'Aux messes où le Credo est prescrit, le célébrant entonne *Credo in unum Deum* ; le chœur poursuit.' },
        { type: 'texte', missel: ['credo-1'] },
        { type: 'texte', missel: ['credo-2', 'credo-3', 'credo-4'] },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'On fléchit le genou à ces paroles. Quand le chœur les chante, le célébrant, s’il est assis, se découvre et s’incline ; les assistants debout s’agenouillent.' },
        { type: 'texte', missel: ['credo-5'] },
        { type: 'texte', missel: ['credo-6', 'credo-7', 'credo-8'] },
        { type: 'intertitre', fr: 'Sanctus et Benedictus' },
        { type: 'rubrique', niveau: 'rubrique',
          fr: 'Chantés en grégorien, le Sanctus et le Benedictus se chantent à la suite, sans interruption (instruction *De musica sacra*, 1958).' },
        { type: 'texte', missel: ['sanctus'] },
        { type: 'intertitre', fr: 'Agnus Dei' },
        { type: 'texte', missel: ['agnus-dei'] },
        { type: 'intertitre', fr: 'Ite, missa est' },
        { type: 'texte', missel: ['ite-missa-est'] },
        { type: 'texte', missel: ['deo-gratias-renvoi'] }
      ]
    }
  ]
};
