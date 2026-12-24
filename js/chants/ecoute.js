/* =========================================================================
   ecoute.js — Liens « Écouter » de la page des Chants
   -------------------------------------------------------------------------
   Seul fichier du site qui écrit l'adresse d'un autre site (exception de
   CLAUDE.md, accord de l'utilisateur du 24/12/2026, contrôlée par
   outils/verifier.js et outils/verifier-chants.js) : sous chaque chant, un
   lien vers YouTube, Spotify, Deezer et Apple Music. Ce sont de simples
   liens : le site ne contacte aucune de ces plateformes ; le navigateur
   n'ouvre la plateforme que si le visiteur touche le lien.

   Chaque lien mène à l'enregistrement choisi pour ce chant (PRECIS) s'il y
   en a un, sinon à la recherche de la plateforme sur le titre du chant.

   PLATEFORMES  dans l'ordre affiché :
     id         clé de PRECIS
     nom        nom affiché
     recherche  début de l'adresse de recherche ; la requête est ajoutée
                à la fin, encodée (encodeURIComponent)

   COMPLEMENTS  mots ajoutés à la requête d'un chant (par id), quand son
                titre seul ne suffit pas à le trouver (compositeur, le plus
                souvent)

   PRECIS       enregistrements choisis, par id de chant, puis par
                plateforme : { 'salve-regina': { youtube: 'https://www.youtube.com/watch?v=…' } } ;
                forme des adresses permises : outils/verifier-chants.js

   requete(chant, rubrique)  texte cherché sur les plateformes : titre latin
                sans accents toniques, æ et œ en ae et oe (sinon titre
                français, accents gardés), sans virgules, puis le complément ;
                « Missa » devant le nom d'une messe du Kyriale ; « gregorian »
                après un chant du Kyriale ou des Chants grégoriens (mot des
                fiches des plateformes)
   ========================================================================= */

var ECOUTE_CHANTS = (function () {
  'use strict';

  var PLATEFORMES = [
    { id: 'youtube', nom: 'YouTube', recherche: 'https://www.youtube.com/results?search_query=' },
    { id: 'spotify', nom: 'Spotify', recherche: 'https://open.spotify.com/search/' },
    { id: 'deezer', nom: 'Deezer', recherche: 'https://www.deezer.com/search/' },
    { id: 'apple-music', nom: 'Apple Music', recherche: 'https://music.apple.com/fr/search?term=' }
  ];

  var COMPLEMENTS = {
    'messe-royale': 'Du Mont',
    'gaudete': 'Piae Cantiones',
    'minuit-chretiens': 'Adam',
    'iesu-salvator-mundi': 'Menegali',
    'iesu-rex-admirabilis': 'Palestrina',
    'viens-remplir-de-ton-feu': 'Binachon',
    'le-royaume-est-proche': 'Binachon',
    'anima-christi': 'Frisina',
    'je-n-ai-d-autre-desir': 'Chemin Neuf',
    'la-sagesse-a-dresse-une-table': 'Gouzes',
    'transformation': 'du Jonchay',
    'o-clemens-maria': 'Binachon',
    'chercher-avec-toi-marie': 'Gianadda',
    'dieu-eternel-et-bon': 'Bebenek',
    'mon-chant-d-aujourd-hui': 'Fromant',
    'j-espere-en-silence': 'Scernovicz'
  };

  var PRECIS = {};

  /* Latin : accents toniques ôtés, ligatures écrites en deux lettres */
  function latinSimple(s) {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/æ/g, 'ae').replace(/Æ/g, 'Ae').replace(/œ/g, 'oe').replace(/Œ/g, 'Oe');
  }

  function requete(chant, rubrique) {
    var titre = (chant.la ? latinSimple(chant.la) : chant.fr).replace(/’/g, "'").replace(/,/g, '');
    var gregorien = rubrique === 'kyriale' || rubrique === 'chants-gregoriens';
    if (/^messe-\d+$/.test(chant.id) && !/^Missa\b/.test(titre)) titre = 'Missa ' + titre;
    return [titre, COMPLEMENTS[chant.id], gregorien ? 'gregorian' : ''].filter(Boolean).join(' ');
  }

  /* Liens d'un chant : [{ nom, href, precis }], dans l'ordre des plateformes */
  function liens(chant, rubrique) {
    var choisis = PRECIS[chant.id] || {};
    var q = encodeURIComponent(requete(chant, rubrique));
    return PLATEFORMES.map(function (p) {
      return { nom: p.nom, href: choisis[p.id] || p.recherche + q, precis: !!choisis[p.id] };
    });
  }

  return { PLATEFORMES: PLATEFORMES, COMPLEMENTS: COMPLEMENTS, PRECIS: PRECIS, requete: requete, liens: liens };
})();
