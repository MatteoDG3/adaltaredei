/* =========================================================================
   polyphonie/essais.js — Pièces d'essai du lecteur polyphonique
   -------------------------------------------------------------------------
   Exercices rédigés pour l'essai de js/polyphonie.js et du lecteur
   (maquettes/polyphonie.html) ; ce ne sont pas des pièces du répertoire et
   ils ne paraissent sur aucune page publique. Format : voir
   .claude/rules/polyphonie.md (une pièce : id, titre, compositeur, source,
   abc ; l'ABC suit l'écriture contrôlée par outils/verifier-polyphonie.js).
   ========================================================================= */

var POLYPHONIE_ESSAIS = [
  {
    id: 'essai-deux-voix',
    titre: 'Gamme à deux voix',
    compositeur: 'exercice rédigé pour l’essai du lecteur',
    source: 'rédigé pour le site',
    abc: [
      'X:1',
      'T:Gamme à deux voix',
      'C:exercice rédigé pour l’essai du lecteur',
      'M:4/4',
      'L:1/4',
      'Q:1/4=90',
      '%%score [1 2]',
      'K:C',
      'V:1 clef=treble name="Voix I"',
      'C D E F | G A B c | c B A G | F E D C |]',
      'w: do ré mi fa sol la si do do si la sol fa mi ré do',
      'V:2 clef=bass name="Voix II"',
      'A,, B,, C, D, | E, F, G, A, | A, G, F, E, | D, C, B,, C, |]',
      'w: la si do ré mi fa sol la la sol fa mi ré do si do'
    ].join('\n')
  },
  {
    id: 'essai-quatre-voix',
    titre: 'Cadence à quatre voix',
    compositeur: 'exercice rédigé pour l’essai du lecteur',
    source: 'rédigé pour le site',
    abc: [
      'X:1',
      'T:Cadence à quatre voix',
      'C:exercice rédigé pour l’essai du lecteur',
      'M:4/4',
      'L:1/4',
      'Q:1/4=72',
      '%%score [S A T B]',
      'K:F',
      'V:S clef=treble name="Soprano"',
      'A B G A | A A B G | A2 B2 | A4 |]',
      'w: la la la la la la la la A-men.',
      'V:A clef=treble name="Alto"',
      'F F E F | F F G E | F2 F2 | F4 |]',
      'w: la la la la la la la la A-men.',
      'V:T clef=treble-8 name="Ténor"',
      'c d c c | c d d c | c2 d2 | c4 |]',
      'w: la la la la la la la la A-men.',
      'V:B clef=bass name="Basse"',
      'F, B,, C, F, | F, D, G,, C, | F,2 B,,2 | F,4 |]',
      'w: la la la la la la la la A-men.'
    ].join('\n')
  }
];
