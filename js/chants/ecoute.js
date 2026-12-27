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
   Les chants du Kyriale et des Chants grégoriens qui ont des intertitres
   (pièces d'une messe, tons d'une antienne…) ont aussi une ligne par pièce,
   sous son intertitre (PIECES, même règle).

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

   PIECES       enregistrements choisis pour une pièce, par « <id du chant>#<texte
                de l'intertitre> », puis par plateforme (même forme que PRECIS)

   NOMS_PIECES  nom cherché pour un intertitre, quand il diffère de son texte ;
                « = » devant : le nom remplace le titre du chant (pièce propre
                de la messe des morts, partie des impropères)

   requete(chant, rubrique)  texte cherché sur les plateformes : titre latin
                sans accents toniques, æ et œ en ae et oe (sinon titre
                français, accents gardés), sans virgules, puis le complément ;
                « Missa » devant le nom d'une messe du Kyriale ; « gregorian »
                après un chant du Kyriale ou des Chants grégoriens (mot des
                fiches des plateformes)

   requetePiece(chant, rubrique, intertitre)  texte cherché pour une pièce :
                messe numérotée du Kyriale, « <pièce> <numéro romain> » (Gloria
                VIII) ; sinon le titre du chant, puis le nom de la pièce

   liens(chant, rubrique)  liens du chant : [{ nom, href, precis }]
   liensPiece(chant, rubrique, intertitre)  liens d'une pièce, ou null hors du
                Kyriale et des Chants grégoriens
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
    'j-espere-en-silence': 'Scernovicz',
    'chanson-joyeuse-de-noel': 'Gevaert'
  };

  /* Enregistrements vérifiés : même chant, même mélodie que la partition du
     site (comparaison des notes). Une plateforme absente garde la recherche.
     Messes du Kyriale : le disque de la messe entière quand il existe. */
  var PRECIS = {
    // Alma Redemptoris Mater (tonus solemnis) — Verbum Gloriae
    'alma-redemptoris-mater': {
      youtube: 'https://www.youtube.com/watch?v=aGXJvoLibzw',
      spotify: 'https://open.spotify.com/track/5Yw1ow08OV9yJQZOu4zL2E',
      deezer: 'https://www.deezer.com/fr/track/1565672812',
      'apple-music': 'https://music.apple.com/fr/album/alma-redemptoris-mater-tonus-solemnis/1597169279?i=1597169280'
    },
    // Ave Regina caelorum - Antiphona — Benedictine Monks of L'Abbaye St. Maurice de Clervaux
    'ave-regina-caelorum': {
      youtube: 'https://www.youtube.com/watch?v=Mue2RDEsTA0',
      spotify: 'https://open.spotify.com/track/4JiLPRXeIPCIkfVKyBxhJO',
      deezer: 'https://www.deezer.com/fr/track/2396101615'
    },
    // Quatre Antiennes mariales (ton simple): Regina caeli — Choeur Des Moines De L'Abbaye De Saint-Pierre De Solesmes
    'regina-caeli': {
      youtube: 'https://www.youtube.com/watch?v=8-I2ZCS7rZ0',
      spotify: 'https://open.spotify.com/track/09Ryglk5RkYepUfw4rL0U3',
      deezer: 'https://www.deezer.com/fr/track/90818615',
      'apple-music': 'https://music.apple.com/fr/album/quatre-antiennes-mariales-ton-simple-regina-caeli/944332950?i=944335009'
    },
    // Quatre Antiennes mariales (ton solennel): Salve Regina — Choeur Des Moines De L'Abbaye De Saint-Pierre De Solesmes
    'salve-regina': {
      youtube: 'https://www.youtube.com/watch?v=S64VgZT5BV0',
      spotify: 'https://open.spotify.com/track/52CvGCQrdJz9OIzfyTBDgi',
      deezer: 'https://www.deezer.com/fr/track/90818593',
      'apple-music': 'https://music.apple.com/fr/album/quatre-antiennes-mariales-ton-solennel-salve-regina/944332950?i=944332979'
    },
    // Gregorian Chant: Hymn, IV. Ave Maris Stella (Solemn, Mode I) — Choir Of The Monks Of The Abbey Of Saint Pierre De Solesmes
    'ave-maris-stella': {
      deezer: 'https://www.deezer.com/fr/track/1342250052'
    },
    // Inviolata — Verbum Gloriae
    'inviolata': {
      youtube: 'https://www.youtube.com/watch?v=SXKlK_B8qhI',
      spotify: 'https://open.spotify.com/track/0rlRluJ3ueB4rJrMAQJDHz',
      deezer: 'https://www.deezer.com/fr/track/3644456862',
      'apple-music': 'https://music.apple.com/fr/album/inviolata/1852475014?i=1852475016'
    },
    // Maria Mater gratiæ — Verbum Gloriae
    'maria-mater-gratiae': {
      youtube: 'https://www.youtube.com/watch?v=MCJR1-LCG9Y',
      spotify: 'https://open.spotify.com/track/2Act3HjAC8F8JnR6mrp6Jq',
      deezer: 'https://www.deezer.com/fr/track/3656888702',
      'apple-music': 'https://music.apple.com/fr/album/mar%C3%ADa-mater-grati%C3%A6/1854303590?i=1854303591'
    },
    // Salve mater — Verbum Gloriae
    'salve-mater-misericordiae': {
      youtube: 'https://www.youtube.com/watch?v=ZNSWZV_Hlcg',
      spotify: 'https://open.spotify.com/track/3LwnEWq7UmmnO7tz81JsKc',
      deezer: 'https://www.deezer.com/fr/track/3519183411',
      'apple-music': 'https://music.apple.com/fr/album/salve-mater/1834952329?i=1834952330'
    },
    // Gaude Dei Genitrix — Verbum Gloriae
    'gaude-dei-genitrix': {
      youtube: 'https://www.youtube.com/watch?v=bU1U4DAMquY',
      spotify: 'https://open.spotify.com/track/3Yy4fZrFJECufwOo0YIWqT',
      deezer: 'https://www.deezer.com/fr/track/2995982821',
      'apple-music': 'https://music.apple.com/fr/album/gaude-dei-genitrix/1768660114?i=1768660115'
    },
    // Stabat Mater (sequentia) — Verbum Gloriae
    'stabat-mater': {
      youtube: 'https://www.youtube.com/watch?v=ISll19tjwag',
      spotify: 'https://open.spotify.com/track/3MeqkMeFCYVqhScZIx6d66',
      deezer: 'https://www.deezer.com/fr/track/1904675227',
      'apple-music': 'https://music.apple.com/fr/album/stabat-mater-sequentia/1643962922?i=1643962923'
    },
    // Sub tuum praesidium — Coro de la Abadía Benedictina de Santo Domingo de Silos
    'sub-tuum-praesidium': {
      youtube: 'https://www.youtube.com/watch?v=r7TjhMXkEfo',
      spotify: 'https://open.spotify.com/track/7m6rWKqGtlXZrgLUmWgRkv',
      deezer: 'https://www.deezer.com/fr/track/66584540',
      'apple-music': 'https://music.apple.com/fr/album/sub-tuum-praesidium/636506643?i=636507300'
    },
    // O salutaris Hostia — Verbum Gloriae
    'o-salutaris': {
      youtube: 'https://www.youtube.com/watch?v=Lpb4_kryYdM',
      spotify: 'https://open.spotify.com/track/02f16r8LV5nn5RmLYUZV6H',
      deezer: 'https://www.deezer.com/fr/track/1565783092',
      'apple-music': 'https://music.apple.com/fr/album/o-salutaris-hostia/1597185024?i=1597185025'
    },
    // Adoro te devote — Verbum Gloriae
    'adoro-te': {
      youtube: 'https://www.youtube.com/watch?v=8JW_NSTld9M',
      spotify: 'https://open.spotify.com/track/1RP5pueVjCykNguJVamnYJ',
      deezer: 'https://www.deezer.com/fr/track/1565247152',
      'apple-music': 'https://music.apple.com/fr/album/adoro-te-devote/1597134679?i=1597134681'
    },
    // Ave verum Corpus — Verbum Gloriae
    'ave-verum': {
      youtube: 'https://www.youtube.com/watch?v=a-NIZM9DxLA',
      spotify: 'https://open.spotify.com/track/0QZhfKR59AIHwffhJGoY3S',
      deezer: 'https://www.deezer.com/fr/track/1709385407',
      'apple-music': 'https://music.apple.com/fr/album/ave-verum-corpus/1617827145?i=1617827146'
    },
    // O sacrum convivium — Verbum Gloriae
    'o-sacrum-convivium': {
      spotify: 'https://open.spotify.com/track/1r605gWAmxC0gHR2mtnC9Z',
      deezer: 'https://www.deezer.com/fr/track/3630253932',
      'apple-music': 'https://music.apple.com/fr/album/o-sacrum-convivium/1850479362?i=1850479363'
    },
    // Panis angelicus I — Verbum Gloriae
    'panis-angelicus': {
      youtube: 'https://www.youtube.com/watch?v=5oDoyiR1zbI',
      spotify: 'https://open.spotify.com/track/4rdLrM4F5VM8GssKsBzzXM',
      deezer: 'https://www.deezer.com/fr/track/1827967447',
      'apple-music': 'https://music.apple.com/fr/album/panis-angelicus-i/1634963490?i=1634963491'
    },
    // Ecce panis Angelorum — Verbum Gloriae
    'ecce-panis': {
      youtube: 'https://www.youtube.com/watch?v=Deh6LL7S7qc',
      spotify: 'https://open.spotify.com/track/27SjTvtvzM9bblBdQF9zHL',
      deezer: 'https://www.deezer.com/fr/track/3687375142',
      'apple-music': 'https://music.apple.com/fr/album/ecce-panis-angelorum/1857292542?i=1857292543'
    },
    // Tantum ergo — Verbum Gloriae
    'tantum-ergo': {
      spotify: 'https://open.spotify.com/track/6VVQzVi6vwAdQ3SiZ3gSlr',
      deezer: 'https://www.deezer.com/fr/track/1565862012',
      'apple-music': 'https://music.apple.com/fr/album/tantum-ergo/1597197803?i=1597197804'
    },
    // Adoremus in æternum I — Verbum Gloriae
    'adoremus-in-aeternum': {
      youtube: 'https://www.youtube.com/watch?v=k5zHWagLh6o',
      spotify: 'https://open.spotify.com/track/5iRpq50qVLDlpTUVxcpfDH',
      deezer: 'https://www.deezer.com/fr/track/3521367871',
      'apple-music': 'https://music.apple.com/fr/album/adoremus-in-%C3%A6ternum-i/1835166368?i=1835166369'
    },
    // O Panis Dulcissime - Gregoriano — Arautos do Evangelho
    'o-panis-dulcissime': {
      youtube: 'https://www.youtube.com/watch?v=YWhKuS4K0E8',
      spotify: 'https://open.spotify.com/track/7DFgKIuPVGnyt698tAPF8u',
      deezer: 'https://www.deezer.com/fr/track/1288672802',
      'apple-music': 'https://music.apple.com/fr/album/o-panis-dulcissime-gregoriano/1559829915?i=1559829923'
    },
    // Salut du saint-Sacrement: Hymne " Pange lingua gloriosi" — Choeur Des Moines De L'Abbaye De Saint-Pierre De Solesmes
    'pange-lingua': {
      youtube: 'https://www.youtube.com/watch?v=sWA_vGWu2tg',
      spotify: 'https://open.spotify.com/track/0Rh0tLXFd5R57MkZxWNsqr',
      deezer: 'https://www.deezer.com/fr/track/90818263',
      'apple-music': 'https://music.apple.com/fr/album/salut-du-saint-sacrement-hymne-pange-lingua-gloriosi/944343139?i=944343471'
    },
    // Lauda Sion Salvatorem — Verbum Gloriae
    'lauda-sion': {
      youtube: 'https://www.youtube.com/watch?v=WvsI4aQDqtM',
      spotify: 'https://open.spotify.com/track/5rqpWJxTcXNofnn3HBR9aJ',
      deezer: 'https://www.deezer.com/fr/track/1796305817',
      'apple-music': 'https://music.apple.com/fr/album/lauda-si%C3%B3n-salvatorem/1630555746?i=1630555747'
    },
    // Rorate caeli — Verbum Gloriae
    'rorate-caeli': {
      youtube: 'https://www.youtube.com/watch?v=bELjqq2QyvI',
      spotify: 'https://open.spotify.com/track/2senrPJ2JvfsdV3l2uJKPf',
      deezer: 'https://www.deezer.com/fr/track/1565829852',
      'apple-music': 'https://music.apple.com/fr/album/rorate-caeli/1597192088?i=1597192089'
    },
    // Adeste fideles — Verbum Gloriae
    'adeste-fideles': {
      youtube: 'https://www.youtube.com/watch?v=CkTpiVZXAeI',
      spotify: 'https://open.spotify.com/track/26jtMByDIXrHhLGoWdCoyt',
      deezer: 'https://www.deezer.com/fr/track/1597687952',
      'apple-music': 'https://music.apple.com/fr/album/adeste-fideles/1601481304?i=1601481305'
    },
    // Lumen ad revelationem - Nunc dimittis (Antiphon & Canticum Simeonis; Lukas/Luke II, 29 - 31, for Candlemass) — Konrad Ruhland
    'lumen-ad-revelationem': {
      youtube: 'https://www.youtube.com/watch?v=bKBbasnsMTE',
      spotify: 'https://open.spotify.com/track/6zSGSDff0ya6fWfmI1Ij9R',
      deezer: 'https://www.deezer.com/fr/track/96533408'
    },
    // Attende Domine — Verbum Gloriae
    'attende-domine': {
      youtube: 'https://www.youtube.com/watch?v=5nlYMKI6KXs',
      spotify: 'https://open.spotify.com/track/0klQOGKBAv6S2vrYx0SWMp',
      deezer: 'https://www.deezer.com/fr/track/1684237237',
      'apple-music': 'https://music.apple.com/fr/album/attende-domine/1614144821?i=1614144822'
    },
    // Media vita — Verbum Gloriae
    'media-vita': {
      youtube: 'https://www.youtube.com/watch?v=erFxWjnbsb4',
      spotify: 'https://open.spotify.com/track/2lMWGJTpI8sPK3eyn4CdPc',
      deezer: 'https://www.deezer.com/fr/track/1653975362',
      'apple-music': 'https://music.apple.com/fr/album/media-vita/1609775680?i=1609775681'
    },
    // Ubi caritas — Verbum Gloriae
    'ubi-caritas': {
      youtube: 'https://www.youtube.com/watch?v=bzaMsW-tDlc',
      spotify: 'https://open.spotify.com/track/5p53I2jBp9WeQOIjDq8MW1',
      deezer: 'https://www.deezer.com/fr/track/3526133111',
      'apple-music': 'https://music.apple.com/fr/album/ubi-caritas/1835950046?i=1835950047'
    },
    // Vexilla Regis prodeunt — Verbum Gloriae
    'vexilla-regis': {
      youtube: 'https://www.youtube.com/watch?v=OsaxHlXmfWE',
      spotify: 'https://open.spotify.com/track/4ONFWkKCsTwG3lHdT7Xpeq',
      deezer: 'https://www.deezer.com/fr/track/1707144267',
      'apple-music': 'https://music.apple.com/fr/album/vexilla-regis-prodeunt/1617463360?i=1617463361'
    },
    // O vos omnes — Verbum Gloriae
    'o-vos-omnes': {
      youtube: 'https://www.youtube.com/watch?v=M7c4hwAyIlE',
      spotify: 'https://open.spotify.com/track/2I2xWeUe8o28Y6KkD84gWB',
      deezer: 'https://www.deezer.com/fr/track/3083985181',
      'apple-music': 'https://music.apple.com/fr/album/o-vos-omnes/1778744621?i=1778744622'
    },
    // Parce Domine — Coro dei Giovani della Cappella Musicale della Basilica di S. Francesco - Assisii
    'parce-domine': {
      deezer: 'https://www.deezer.com/fr/track/2715649042'
    },
    // Tempus Quadragesimae: Antiphona Hosanna filio David (Psaume 117 Confitemini) — Schola Gregoriana Pragensis
    'hosanna-filio-david': {
      spotify: 'https://open.spotify.com/track/08JyX5xJfyeAfIGnOmFgON',
      deezer: 'https://www.deezer.com/fr/track/504926942',
      'apple-music': 'https://music.apple.com/fr/album/tempus-quadragesimae-antiphona-hosanna-filio-david/1390087702?i=1390089303'
    },
    // Gloria laus - Himno (Modo I) (Remasterizado) — Coro De Monjes Del Monasterio De Silos
    'gloria-laus': {
      youtube: 'https://www.youtube.com/watch?v=LVjg8TwmnVM',
      spotify: 'https://open.spotify.com/track/16lyT48yWd6eX6MDNqOXkl',
      deezer: 'https://www.deezer.com/fr/track/90355341'
    },
    // Grad: Christus factus est, 5, LU 655 — Monastic Choir Of The Abbey Of Saint Pierre De Solesmes
    'christus-factus-est': {
      youtube: 'https://www.youtube.com/watch?v=x0otQbYJ4tU',
      deezer: 'https://www.deezer.com/fr/track/28825611',
      'apple-music': 'https://music.apple.com/fr/album/grad-christus-factus-est-5-lu-655/1032512439?i=1032514158'
    },
    // Popule meus — Chœur des moines de l'abbaye d'En Calcat
    'popule-meus': {
      youtube: 'https://www.youtube.com/watch?v=bzaXEevwRXY',
      spotify: 'https://open.spotify.com/track/2FtCVqEleQR8te4IwVTeFN',
      deezer: 'https://www.deezer.com/fr/track/2671846002',
      'apple-music': 'https://music.apple.com/fr/album/popule-meus/1732390096?i=1732390570'
    },
    // Ecce lignum crucis — Chœur des moines de l'abbaye d'En Calcat
    'ecce-lignum-crucis': {
      youtube: 'https://www.youtube.com/watch?v=kHS9U0zy1d0',
      spotify: 'https://open.spotify.com/track/3TWNmmG5PSuhBkHxmzKsnd',
      deezer: 'https://www.deezer.com/fr/track/2671845992',
      'apple-music': 'https://music.apple.com/fr/album/ecce-lignum-crucis/1732390096?i=1732390566'
    },
    // Crux fidelis — Nova Schola Gregoriana
    'crux-fidelis': {
      youtube: 'https://www.youtube.com/watch?v=ilBEZNKjPtM',
      spotify: 'https://open.spotify.com/track/1wkiPbzBK4LnQYjCPUojki',
      deezer: 'https://www.deezer.com/fr/track/2775735021'
    },
    // Victimae paschali laudes — Verbum Gloriae
    'victimae-paschali': {
      youtube: 'https://www.youtube.com/watch?v=jYnewm8Nq98',
      spotify: 'https://open.spotify.com/track/2zC1cI17400CI7vsu4noyQ',
      deezer: 'https://www.deezer.com/fr/track/1720281977',
      'apple-music': 'https://music.apple.com/fr/album/victimae-paschali-laudes/1619248887?i=1619248889'
    },
    // Veni Creator Spiritus — Verbum Gloriae
    'veni-creator': {
      spotify: 'https://open.spotify.com/track/5b6LerjY7FfglGcPcMfS2d',
      deezer: 'https://www.deezer.com/fr/track/1565862762',
      'apple-music': 'https://music.apple.com/fr/album/veni-creator-spiritus/1597197957?i=1597197958'
    },
    // Confirma hoc Deus — Verbum Gloriae
    'confirma-hoc': {
      youtube: 'https://www.youtube.com/watch?v=TPQa3IGj5oQ',
      spotify: 'https://open.spotify.com/track/7je4iM9o0NdJ6PZvaLkHoq',
      deezer: 'https://www.deezer.com/fr/track/3537330971',
      'apple-music': 'https://music.apple.com/fr/album/confirma-hoc-deus/1837509514?i=1837509726'
    },
    // O filii et filiae — Verbum Gloriae
    'o-filii-et-filiae': {
      youtube: 'https://www.youtube.com/watch?v=pKJjFvgxlgg',
      spotify: 'https://open.spotify.com/track/0uPBeweaE0rrCiHc80UhON',
      deezer: 'https://www.deezer.com/fr/track/1565815872',
      'apple-music': 'https://music.apple.com/fr/album/o-filii-et-filiae/1597185285?i=1597185286'
    },
    // Veni Sancte Spiritus — Verbum Gloriae
    'veni-sancte-spiritus': {
      youtube: 'https://www.youtube.com/watch?v=pWJ8Luk9bPg',
      spotify: 'https://open.spotify.com/track/0xhjbXKGprmhWDTU7aLSEU',
      deezer: 'https://www.deezer.com/fr/track/1781127927',
      'apple-music': 'https://music.apple.com/fr/album/veni-sancte-spiritus/1628138217?i=1628138220'
    },
    // Lucis Creator optime — Verbum Gloriae
    'lucis-creator': {
      youtube: 'https://www.youtube.com/watch?v=XgbzlRYbUtw',
      spotify: 'https://open.spotify.com/track/1nlxPE7VQ9lbcrmDH0tEm5',
      deezer: 'https://www.deezer.com/fr/track/3607806012',
      'apple-music': 'https://music.apple.com/fr/album/lucis-creator-optime/1847212256?i=1847212257'
    },
    // Jesu decus angelicum — Verbum Gloriae
    'iesu-decus-angelicum': {
      spotify: 'https://open.spotify.com/track/4PV1knsTqPSLEgtx2aCBvK',
      deezer: 'https://www.deezer.com/fr/track/3691710642',
      'apple-music': 'https://music.apple.com/fr/album/jesu-decus-angelicum/1857950894?i=1857950896'
    },
    // Jesu dulcis memoria — Verbum Gloriae
    'iesu-dulcis-memoria': {
      youtube: 'https://www.youtube.com/watch?v=5qP24B9dhro',
      spotify: 'https://open.spotify.com/track/1CCXt8nZ7qQnjbQzVMatzX',
      deezer: 'https://www.deezer.com/fr/track/2107340447',
      'apple-music': 'https://music.apple.com/fr/album/jesu-dulcis-memoria/1665167136?i=1665167137'
    },
    // Hymn: Te Lucis Ante, (8), Lu 266C — Gregorian Chant
    'te-lucis-ante-terminum': {
      youtube: 'https://www.youtube.com/watch?v=XGVNRP5HESM',
      spotify: 'https://open.spotify.com/track/73YshS1SoK7fJbBJEMUKHr',
      deezer: 'https://www.deezer.com/fr/track/3621128',
      'apple-music': 'https://music.apple.com/fr/album/hymn-te-lucis-ante-8-lu-266c/834426893?i=834427415'
    },
    // Sancte Michael archangele — Verbum Gloriae
    'sancte-michael': {
      youtube: 'https://www.youtube.com/watch?v=lltADdEFWdo',
      spotify: 'https://open.spotify.com/track/5BZpqOfsZ5M8xLltxy3qyo',
      deezer: 'https://www.deezer.com/fr/track/1565861872',
      'apple-music': 'https://music.apple.com/fr/album/sancte-michael-archangele/1597192055?i=1597192238'
    },
    // Da pacem Domine — Verbum Gloriae
    'da-pacem': {
      youtube: 'https://www.youtube.com/watch?v=uORPhKHhzj4',
      spotify: 'https://open.spotify.com/track/37zGpFC0rUDPz6qnJKWY55',
      deezer: 'https://www.deezer.com/fr/track/3559794081',
      'apple-music': 'https://music.apple.com/fr/album/da-pacem-domine/1840693643?i=1840693644'
    },
    // Requiem Chants: Missa pro defunctis — Nicholas Lemme (messe entière)
    'missa-pro-defunctis': {
      spotify: 'https://open.spotify.com/album/6Owx7FZsFM6GPtrankg5RL',
      deezer: 'https://www.deezer.com/fr/album/1007044291',
      'apple-music': 'https://music.apple.com/fr/album/requiem-chants-missa-pro-defunctis/6781548340'
    },
    // Les Funérailles : Traditionnel: Les Funérailles - Répons: Libera me — Dom Joseph Gajard
    'libera-me': {
      youtube: 'https://www.youtube.com/watch?v=YHpxeIP2QgM',
      spotify: 'https://open.spotify.com/track/0QnqWAnyqzAIgnjqYoB6K1',
      deezer: 'https://www.deezer.com/fr/track/594689282'
    },
    // Antiphon: In Paradisum (Mode 7) — Monks of l'Abbaye Saint Pierre de Solesmes
    'in-paradisum': {
      youtube: 'https://www.youtube.com/watch?v=VsDMXq4c9WY',
      spotify: 'https://open.spotify.com/track/3oCEnUmjdUUEMQMxu1Kz2k',
      deezer: 'https://www.deezer.com/fr/track/25768921',
      'apple-music': 'https://music.apple.com/fr/album/antiphon-in-paradisum-mode-7/522587993?i=522588624'
    },
    // Asperges me — Verbum Gloriae
    'asperges-me': {
      youtube: 'https://www.youtube.com/watch?v=1FSwhY_CaBI',
      spotify: 'https://open.spotify.com/track/3Xb1N9rl9wktnXgLkC9Urj',
      deezer: 'https://www.deezer.com/fr/track/1833384177',
      'apple-music': 'https://music.apple.com/fr/album/asperges-me/1635750949?i=1635750950'
    },
    // Asperges me ad lib II — Nicholas Lemme
    'asperges-me-ad-libitum-2': {
      youtube: 'https://www.youtube.com/watch?v=_f_6X48NBNM',
      spotify: 'https://open.spotify.com/track/4HDwU6D9DBk2qAhziwniVc',
      deezer: 'https://www.deezer.com/fr/track/3813876302',
      'apple-music': 'https://music.apple.com/fr/album/asperges-me-ad-lib-ii/1873985482?i=1873985485'
    },
    // Vidi aquam — Verbum Gloriae
    'vidi-aquam': {
      youtube: 'https://www.youtube.com/watch?v=k6SrVv-2LHs',
      spotify: 'https://open.spotify.com/track/2t0ZZFD2ECXTgnf4Zchn0k',
      deezer: 'https://www.deezer.com/fr/track/1751044767',
      'apple-music': 'https://music.apple.com/fr/album/vidi-aquam/1624076436?i=1624076437'
    },
    // Lux et Origo: Mass I for Paschal Time — Nicholas Lemme (messe entière)
    'messe-1': {
      spotify: 'https://open.spotify.com/album/3oZiXTwsZxcjyvcQlNOrAL',
      deezer: 'https://www.deezer.com/fr/album/898904402',
      'apple-music': 'https://music.apple.com/fr/album/lux-et-origo-mass-i-for-paschal-time-ep/1870170891'
    },
    // Kyrie Fons Bonitatis: Mass II for Solemn Feasts — Nicholas Lemme (messe entière)
    'messe-2': {
      spotify: 'https://open.spotify.com/album/3bS6HZdFFzVcSfBIE5r9eF',
      deezer: 'https://www.deezer.com/fr/album/903559452',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-fons-bonitatis-mass-ii-for-solemn-feasts-ep/1872006070'
    },
    // Kyrie Deus Sempiterne: Mass III for Feasts — Nicholas Lemme (messe entière)
    'messe-3': {
      spotify: 'https://open.spotify.com/album/05lz4JML5S3BM4LmRNhDAK',
      deezer: 'https://www.deezer.com/fr/album/903568402',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-deus-sempiterne-mass-iii-for-feasts-ep/1872005907'
    },
    // Missa Cunctipotens Genitor Deus: Mass IV for Apostles — Nicholas Lemme (messe entière)
    'messe-4': {
      spotify: 'https://open.spotify.com/album/565wSaSI4V8jfKggTMELZv',
      deezer: 'https://www.deezer.com/fr/album/908508792',
      'apple-music': 'https://music.apple.com/fr/album/missa-cunctipotens-genitor-deus-mass-iv-for-apostles-ep/1873975287'
    },
    // Kyrie Magnæ Deus Potentiæ: Mass V for Feasts — Nicholas Lemme (messe entière)
    'messe-5': {
      spotify: 'https://open.spotify.com/album/5zARzA5rbYDAcG4jEKKt4u',
      deezer: 'https://www.deezer.com/fr/album/908521442',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-magn%C3%A6-deus-potenti%C3%A6-mass-v-for-feasts-ep/1873975185'
    },
    // Kyrie Rex Genitor: Mass VI for Feasts — Nicholas Lemme (messe entière)
    'messe-6': {
      spotify: 'https://open.spotify.com/album/6wIEJBjDbLqjDUVgZfm3hq',
      deezer: 'https://www.deezer.com/fr/album/908571812',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-rex-genitor-mass-vi-for-feasts-ep/1873974852'
    },
    // Kyrie Rex Splendens: Mass VII for Feasts — Nicholas Lemme (messe entière)
    'messe-7': {
      spotify: 'https://open.spotify.com/album/1rzw65IqVN5KHpQcVnytTJ',
      deezer: 'https://www.deezer.com/fr/album/908589512',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-rex-splendens-mass-vii-for-feasts-ep/1873974355'
    },
    // Kyrie VIII — Verbum Gloriae
    'messe-8': {
      youtube: 'https://www.youtube.com/watch?v=lFaUataDv-k',
      spotify: 'https://open.spotify.com/track/3xliHj89hiMlXrqXl4uRcL',
      deezer: 'https://www.deezer.com/fr/track/1887867247',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-viii/1642070526?i=1642070527'
    },
    // Missa Cum jubilo: Mass IX — Nicholas Lemme (messe entière)
    'messe-9': {
      spotify: 'https://open.spotify.com/album/6GD9UDkMBmO79DkWOwJ5Y5',
      deezer: 'https://www.deezer.com/fr/album/873702442',
      'apple-music': 'https://music.apple.com/fr/album/missa-cum-jubilo-mass-ix-ep/1865961459'
    },
    // Alme Pater: Mass X for Feasts of the Blessed Virgin Mary — Nicholas Lemme (messe entière)
    'messe-10': {
      spotify: 'https://open.spotify.com/album/6sLRUSTdQSbk3A8vRkeMCa',
      deezer: 'https://www.deezer.com/fr/album/903565772',
      'apple-music': 'https://music.apple.com/fr/album/alme-pater-mass-x-for-feasts-of-the-blessed-virgin-mary-ep/1872005844'
    },
    // Missa Orbis factor: Mass XI — Nicholas Lemme (messe entière)
    'messe-11': {
      spotify: 'https://open.spotify.com/album/6sQyXC39K2OZSVlPmj6xjY',
      deezer: 'https://www.deezer.com/fr/album/876085032',
      'apple-music': 'https://music.apple.com/fr/album/missa-orbis-factor-mass-xi-ep/1868683189'
    },
    // Missa Pater Cuncta: Mass XII for General Feasts — Nicholas Lemme (messe entière)
    'messe-12': {
      spotify: 'https://open.spotify.com/album/02uYbliDtA425k5eaOwcRO',
      deezer: 'https://www.deezer.com/fr/album/1006962691',
      'apple-music': 'https://music.apple.com/fr/album/missa-pater-cuncta-mass-xii-for-general-feasts-ep/6781553785'
    },
    // Missa Stelliferi Conditor Orbis: Mass XIII for General Feasts — Nicholas Lemme (messe entière)
    'messe-13': {
      spotify: 'https://open.spotify.com/album/4Y2cwBca8YVYbmqKJ7Z0Ks',
      deezer: 'https://www.deezer.com/fr/album/1007001321',
      'apple-music': 'https://music.apple.com/fr/album/missa-stelliferi-conditor-orbis-mass-xiii-for-general/6781553542'
    },
    // Jesu Redemptor: Mass XIV — Nicholas Lemme (messe entière)
    'messe-14': {
      spotify: 'https://open.spotify.com/album/499PqOG5WhKDTza0kfu5Us',
      deezer: 'https://www.deezer.com/fr/album/898227322',
      'apple-music': 'https://music.apple.com/fr/album/jesu-redemptor-mass-xiv-ep/1870171477'
    },
    // Missa Dominator Deus: Mass XV — Nicholas Lemme (messe entière)
    'messe-15': {
      spotify: 'https://open.spotify.com/album/1rhEBJTjnuMNRJcSuSbZse',
      deezer: 'https://www.deezer.com/fr/album/889491352',
      'apple-music': 'https://music.apple.com/fr/album/missa-dominator-deus-mass-xv-ep/1866555104'
    },
    // Kyrie Feria: Mass XVI — Nicholas Lemme (messe entière)
    'messe-16': {
      spotify: 'https://open.spotify.com/album/1Df9TbbfVb2w9P5Zenqzv1',
      deezer: 'https://www.deezer.com/fr/album/888289282',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-feria-mass-xvi-ep/1868681780'
    },
    // Kyriale Paenitentiae: Mass XVII — Nicholas Lemme (messe entière)
    'messe-17': {
      spotify: 'https://open.spotify.com/album/1r05n1HYZ9I6x3HaWyV1jv',
      deezer: 'https://www.deezer.com/fr/album/898838592',
      'apple-music': 'https://music.apple.com/fr/album/kyriale-paenitentiae-mass-xvii-ep/1870737527'
    },
    // Messe XVIII, aux fériés de l'Avent et du Carême, et aux messes des défunts: Kyrie eléison II — Chœur de l'abbaye Saint-Martin de Ligugé
    'messe-18': {
      youtube: 'https://www.youtube.com/watch?v=OpyU87rM4cw',
      deezer: 'https://www.deezer.com/fr/track/108962514',
      'apple-music': 'https://music.apple.com/fr/album/messe-xviii-aux-f%C3%A9ri%C3%A9s-de-lavent-et-du-car%C3%AAme-et-aux/1046635970?i=1046638814'
    },
    // Credo I (Mode IV) — Choir Of The Monks Of The Abbey of Saint Pierre De Solesmes
    'credo-1': {
      youtube: 'https://www.youtube.com/watch?v=3bnLZqa0SzY',
      deezer: 'https://www.deezer.com/fr/track/135428140'
    },
    // Miss Cum Jubilo: III. Credo II — Karel Frana
    'credo-2': {
      youtube: 'https://www.youtube.com/watch?v=tLwyZkmvMSU',
      spotify: 'https://open.spotify.com/track/7JORnJGQBDu0G6arUatKca',
      deezer: 'https://www.deezer.com/fr/track/7684390'
    },
    // Credo III — Verbum Gloriae
    'credo-3': {
      youtube: 'https://www.youtube.com/watch?v=pEsS6EZDJfI',
      spotify: 'https://open.spotify.com/track/47a27SOcWZuyLRzrXDHyqM',
      deezer: 'https://www.deezer.com/fr/track/1917795087',
      'apple-music': 'https://music.apple.com/fr/album/credo-iii/1645464980?i=1645464981'
    },
    // Credo IV — Nicholas Lemme
    'credo-4': {
      youtube: 'https://www.youtube.com/watch?v=9qyyPZE4DGU',
      spotify: 'https://open.spotify.com/track/3NQQWmNs9WZrZaljcgkZnN',
      deezer: 'https://www.deezer.com/fr/track/4090767471',
      'apple-music': 'https://music.apple.com/fr/album/credo-iv/6781553514?i=6781553730'
    },
    // Credo V — Nicholas Lemme
    'credo-5': {
      youtube: 'https://www.youtube.com/watch?v=9W4ktuwaZDc',
      spotify: 'https://open.spotify.com/track/6YWmNIgutdIj8clsvyFHRk',
      deezer: 'https://www.deezer.com/fr/track/4090767481',
      'apple-music': 'https://music.apple.com/fr/album/credo-v/6781553514?i=6781553731'
    },
    // Mass XII: Credo VI (Mode 4) — Monks of l'Abbaye Saint Pierre de Solesmes
    'credo-6': {
      youtube: 'https://www.youtube.com/watch?v=X2q38TVpc2o',
      spotify: 'https://open.spotify.com/track/5eqM9Br0YZ1WBxrPxDLzrk',
      deezer: 'https://www.deezer.com/fr/track/25768751',
      'apple-music': 'https://music.apple.com/fr/album/mass-xii-credo-vi-mode-4/522587993?i=522588145'
    },
    // Kyrie I: Clemens Rector — Nicholas Lemme
    'kyrie-ad-libitum-1': {
      youtube: 'https://www.youtube.com/watch?v=3Zi_VZO2xVU',
      spotify: 'https://open.spotify.com/track/0wmddts4WyrqClxzL5x1u5',
      deezer: 'https://www.deezer.com/fr/track/4088360711',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-i-clemens-rector/6781554511?i=6781554513'
    },
    // Kyrie II: Summe Deus — Nicholas Lemme
    'kyrie-ad-libitum-2': {
      youtube: 'https://www.youtube.com/watch?v=ot1yyjsxMmQ',
      spotify: 'https://open.spotify.com/track/7x3vGKh6hVNaeshKqimgkZ',
      deezer: 'https://www.deezer.com/fr/track/4088360721',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-ii-summe-deus/6781554511?i=6781554514'
    },
    // Kyrie III: Rector cosmi pie — Nicholas Lemme
    'kyrie-ad-libitum-3': {
      youtube: 'https://www.youtube.com/watch?v=F5H6pF6RhT0',
      spotify: 'https://open.spotify.com/track/3bFW6HP64EUcu9JBVbnp2j',
      deezer: 'https://www.deezer.com/fr/track/4088360731',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-iii-rector-cosmi-pie/6781554511?i=6781554515'
    },
    // Kyrie IV: Kyrie altissime — Nicholas Lemme
    'kyrie-ad-libitum-4': {
      youtube: 'https://www.youtube.com/watch?v=Tnv-3FOAPzQ',
      spotify: 'https://open.spotify.com/track/750WmVSyhMRBysfOXIsmv7',
      deezer: 'https://www.deezer.com/fr/track/4088360741',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-iv-kyrie-altissime/6781554511?i=6781554516'
    },
    // Cantus Ad Libitum I - Kyrie Conditor Kyrie Omnium — Schola Gregoriana Monacensis
    'kyrie-ad-libitum-5': {
      youtube: 'https://www.youtube.com/watch?v=1n5LYLyE4R8',
      spotify: 'https://open.spotify.com/track/3cKYipyfZYDyLdYNocmiFw',
      deezer: 'https://www.deezer.com/fr/track/2169656997',
      'apple-music': 'https://music.apple.com/fr/album/cantus-ad-libitum-i-kyrie-conditor-kyrie-omnium/1674734184?i=1674734780'
    },
    // Kyrie VI: Te Christe Rex supplices — Nicholas Lemme
    'kyrie-ad-libitum-6': {
      spotify: 'https://open.spotify.com/track/5kA0L9AijFwhWkCw2oI1nl',
      deezer: 'https://www.deezer.com/fr/track/4088360761',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-vi-te-christe-rex-supplices/6781554511?i=6781554518'
    },
    // Kyriale - Cantus ad libitum - Kyrie 8 (Firmator sancte) — Marek Klein
    'kyrie-ad-libitum-8': {
      spotify: 'https://open.spotify.com/track/02R1PrINgIETzowFLtvs6w',
      deezer: 'https://www.deezer.com/fr/track/3696772492',
      'apple-music': 'https://music.apple.com/fr/album/kyriale-cantus-ad-libitum-kyrie-8-firmator-sancte/1846880029?i=1846880037'
    },
    // Kyrie IX: O Pater excelse — Nicholas Lemme
    'kyrie-ad-libitum-9': {
      youtube: 'https://www.youtube.com/watch?v=5HWmxlW7bns',
      spotify: 'https://open.spotify.com/track/5RAYplHcz36KojzdwAdm85',
      deezer: 'https://www.deezer.com/fr/track/4088360791',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-ix-o-pater-excelse/6781554511?i=6781554521'
    },
    // Gloria II ad libitum — Nicholas Lemme
    'gloria-ad-libitum-2': {
      youtube: 'https://www.youtube.com/watch?v=hUFediP9fVY',
      spotify: 'https://open.spotify.com/track/10Hdx5UIF9hqRW9OCM6iag',
      deezer: 'https://www.deezer.com/fr/track/4088360831',
      'apple-music': 'https://music.apple.com/fr/album/gloria-ii-ad-libitum/6781554511?i=6781554525'
    },
    // Cantus Ad Libitum I - Gloria III — Schola Gregoriana Monacensis
    'gloria-ad-libitum-3': {
      youtube: 'https://www.youtube.com/watch?v=a9BgJSaZAXE',
      spotify: 'https://open.spotify.com/track/3JL9YZFe8A7LPWBD8nb6Mw',
      deezer: 'https://www.deezer.com/fr/track/2169657017',
      'apple-music': 'https://music.apple.com/fr/album/cantus-ad-libitum-i-gloria-iii/1674734184?i=1674734782'
    },
    // Ambrosian Gloria — Nicholas Lemme
    'gloria-ad-libitum-4': {
      youtube: 'https://www.youtube.com/watch?v=QCd0pJKoI0w',
      spotify: 'https://open.spotify.com/track/5gQxBjoedddAT7QbBpt7FD',
      deezer: 'https://www.deezer.com/fr/track/4088360701',
      'apple-music': 'https://music.apple.com/fr/album/ambrosian-gloria/6781554511?i=6781554512'
    },
    // Sanctus I ad libitum — Nicholas Lemme
    'sanctus-ad-libitum-1': {
      youtube: 'https://www.youtube.com/watch?v=2mY3fwGBzZo',
      spotify: 'https://open.spotify.com/track/3UJoQtZ2ivlsu2FXRP6uaw',
      deezer: 'https://www.deezer.com/fr/track/4088360851',
      'apple-music': 'https://music.apple.com/fr/album/sanctus-i-ad-libitum/6781554511?i=6781554527'
    },
    // Cantus Ad Libitum II - Sanctus Ad Libitum II — Schola Gregoriana Monacensis
    'sanctus-ad-libitum-2': {
      youtube: 'https://www.youtube.com/watch?v=q76Ps4zYE9E',
      spotify: 'https://open.spotify.com/track/39d0X2xVnPwt2dfmWME0XL',
      deezer: 'https://www.deezer.com/fr/track/2169657127',
      'apple-music': 'https://music.apple.com/fr/album/cantus-ad-libitum-ii-sanctus-ad-libitum-ii/1674734184?i=1674734793'
    },
    // Agnus Dei I ad libitum — Nicholas Lemme
    'agnus-ad-libitum-1': {
      youtube: 'https://www.youtube.com/watch?v=YVMAEUlAh_0',
      spotify: 'https://open.spotify.com/track/7eqbqZBoDO8cOkOM2KnuJ8',
      deezer: 'https://www.deezer.com/fr/track/4088360881',
      'apple-music': 'https://music.apple.com/fr/album/agnus-dei-i-ad-libitum/6781554511?i=6781554530'
    },
    // Agnus Dei II ad libitum — Nicholas Lemme
    'agnus-ad-libitum-2': {
      youtube: 'https://www.youtube.com/watch?v=7_8WIveDiUw',
      spotify: 'https://open.spotify.com/track/4GZAOg5u7fxdXnQ4Ah232t',
      deezer: 'https://www.deezer.com/fr/track/4088360891',
      'apple-music': 'https://music.apple.com/fr/album/agnus-dei-ii-ad-libitum/6781554511?i=6781554531'
    },
    // Requiem Chants: Missa pro defunctis — Nicholas Lemme (messe entière)
    'messe-defunts': {
      spotify: 'https://open.spotify.com/album/6Owx7FZsFM6GPtrankg5RL',
      deezer: 'https://www.deezer.com/fr/album/1007044291',
      'apple-music': 'https://music.apple.com/fr/album/requiem-chants-missa-pro-defunctis/6781548340'
    }
  };
  /* Enregistrements vérifiés d'une pièce, même règle que PRECIS */
  var PIECES = {
    // Missa I for Paschal Time: Kyrie — Nicholas Lemme
    'messe-1#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=4lSRv9cN20w',
      spotify: 'https://open.spotify.com/track/2VLUTZdZUY4MmVUm6czcQO',
      deezer: 'https://www.deezer.com/fr/track/3778515912',
      'apple-music': 'https://music.apple.com/fr/album/missa-i-for-paschal-time-kyrie/1870170891?i=1870170892'
    },
    // Ordi : Gloria I (4), Lu 16 C — The Monks Of Solesmes (Dir. Dom Joseph Gajard)
    'messe-1#Gloria': {
      spotify: 'https://open.spotify.com/track/64wrkBKeObBRPEEO9XGJLe',
      deezer: 'https://www.deezer.com/fr/track/1649756802'
    },
    // Missa I for Paschal Time: Sanctus — Nicholas Lemme
    'messe-1#Sanctus et Benedictus': {
      youtube: 'https://www.youtube.com/watch?v=Rb8K8ROZ-D0',
      spotify: 'https://open.spotify.com/track/0bISPtzckmKHqUAlcngQIF',
      deezer: 'https://www.deezer.com/fr/track/3778515932',
      'apple-music': 'https://music.apple.com/fr/album/missa-i-for-paschal-time-sanctus/1870170891?i=1870170894'
    },
    // Missa I for Paschal Time: Agnus Dei — Nicholas Lemme
    'messe-1#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=z4iHUullzss',
      spotify: 'https://open.spotify.com/track/1LBnw4bSsQNIqpd5zbjX2F',
      deezer: 'https://www.deezer.com/fr/track/3778515942',
      'apple-music': 'https://music.apple.com/fr/album/missa-i-for-paschal-time-agnus-dei/1870170891?i=1870170895'
    },
    // Ordinarium Missae I – Ite Missa Est — Schola Gregoriana Monacensis
    'messe-1#Ite, missa est': {
      youtube: 'https://www.youtube.com/watch?v=TI5Ts_u1n6Q',
      deezer: 'https://www.deezer.com/fr/track/1151188162',
      'apple-music': 'https://music.apple.com/fr/album/ordinarium-missae-i-ite-missa-est/1541666943?i=1541667311'
    },
    // Missa II "Kyrie Fons Bonitatis": Sanctus — Nicholas Lemme
    'messe-2#Sanctus et Benedictus': {
      youtube: 'https://www.youtube.com/watch?v=Qs-bKqbW3Ow',
      spotify: 'https://open.spotify.com/track/60Xl7tBE6tPbbjRTJCgG7I',
      deezer: 'https://www.deezer.com/fr/track/3793207512',
      'apple-music': 'https://music.apple.com/fr/album/missa-ii-kyrie-fons-bonitatis-sanctus/1872006070?i=1872006077'
    },
    // Missa II "Kyrie Fons Bonitatis": Agnus Dei — Nicholas Lemme
    'messe-2#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=mld9T5T_-WQ',
      spotify: 'https://open.spotify.com/track/68y9T551JImMtdyVKSsM1M',
      deezer: 'https://www.deezer.com/fr/track/3793207522',
      'apple-music': 'https://music.apple.com/fr/album/missa-ii-kyrie-fons-bonitatis-agnus-dei/1872006070?i=1872006078'
    },
    // Missa II "Kyrie Fons Bonitatis": Ite Missa est (Alternate) — Nicholas Lemme
    'messe-2#Ite, missa est': {
      youtube: 'https://www.youtube.com/watch?v=Ip-Gt80cFVw',
      spotify: 'https://open.spotify.com/track/6v4DsOMACBZMvEy0vB1mu4',
      deezer: 'https://www.deezer.com/fr/track/3793207542',
      'apple-music': 'https://music.apple.com/fr/album/missa-ii-kyrie-fons-bonitatis-ite-missa-est-alternate/1872006070?i=1872006080'
    },
    // Kyrie III — Choeur des moines de l'abbaye Notre Dame de Fontgombault
    'messe-3#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=JM6yqlGmMJ8',
      spotify: 'https://open.spotify.com/track/6e9lDOZBUtnsmHzgYVbMdA',
      deezer: 'https://www.deezer.com/fr/track/1813237277',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-iii/1633304881?i=1633304887'
    },
    // Gregorian Chant: Sanctus (Mode IV) from Mass III — Choir Of The Monks Of The Abbey Of Saint Pierre De Solesmes
    'messe-3#Sanctus et Benedictus': {
      spotify: 'https://open.spotify.com/track/0kmgCAH5H5I8ICoKWAHwDs',
      deezer: 'https://www.deezer.com/fr/track/1342260052'
    },
    // Missa III " Kyrie Deus Sempiterne": Agnus Dei — Nicholas Lemme
    'messe-3#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=pqFhNreAUBI',
      spotify: 'https://open.spotify.com/track/0RyYDPDzYUMC8a41OteWfe',
      deezer: 'https://www.deezer.com/fr/track/3793235962',
      'apple-music': 'https://music.apple.com/fr/album/missa-iii-kyrie-deus-sempiterne-agnus-dei/1872005907?i=1872006121'
    },
    // Missa III " Kyrie Deus Sempiterne": Ite Missa est — Nicholas Lemme
    'messe-3#Ite, missa est': {
      youtube: 'https://www.youtube.com/watch?v=SYnkOgOGvEs',
      spotify: 'https://open.spotify.com/track/218GOitMoyLmBZOQGbtXvt',
      deezer: 'https://www.deezer.com/fr/track/3793235972',
      'apple-music': 'https://music.apple.com/fr/album/missa-iii-kyrie-deus-sempiterne-ite-missa-est/1872005907?i=1872006122'
    },
    // Kyrie IV — Edmundite Novices
    'messe-4#Kyrie': {
      spotify: 'https://open.spotify.com/track/0cFkwn2HQZweWcYrjitlmu',
      deezer: 'https://www.deezer.com/fr/track/4423526',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-iv/279185716?i=279185736'
    },
    // Dédicace: Gloria IV in Mode IV — Choeur Des Moines De L'Abbaye Saint-Pierre De Solesmes
    'messe-4#Gloria': {
      spotify: 'https://open.spotify.com/track/78fpzAe2zwDotDsmwMUX1a',
      deezer: 'https://www.deezer.com/fr/track/348780941',
      'apple-music': 'https://music.apple.com/fr/album/d%C3%A9dicace-gloria-iv-in-mode-iv/775419940?i=775420230'
    },
    // Dédicace: Sanctus IV in Mode VIII — Choeur Des Moines De L'Abbaye Saint-Pierre De Solesmes
    'messe-4#Sanctus et Benedictus': {
      spotify: 'https://open.spotify.com/track/5xrlXXcu3qPn9vLX7fzj5E',
      deezer: 'https://www.deezer.com/fr/track/348780981',
      'apple-music': 'https://music.apple.com/fr/album/d%C3%A9dicace-sanctus-iv-in-mode-viii/775419940?i=775420457'
    },
    // Missa IV "Cunctipotens Genitor Deus": Agnus Dei — Nicholas Lemme
    'messe-4#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=BqPL5xCNjt4',
      spotify: 'https://open.spotify.com/track/61poiRuulaYbDIc6JMl0Yy',
      deezer: 'https://www.deezer.com/fr/track/3813584662',
      'apple-music': 'https://music.apple.com/fr/album/missa-iv-cunctipotens-genitor-deus-agnus-dei/1873975287?i=1873975293'
    },
    // Anonymous: Kyrie V - Kyrie magnae Deus potentiae, Vat. V/In Nativitate Domini ad Missam in die — Choralschola der Wiener Hofburgkapelle
    'messe-5#Kyrie': {
      spotify: 'https://open.spotify.com/track/1E18kjyw5o9uaqiYZi2LCP',
      deezer: 'https://www.deezer.com/fr/track/66660118'
    },
    // Missa V "Kyrie Magnæ Deus Potentiæ": Sanctus — Nicholas Lemme
    'messe-5#Sanctus et Benedictus': {
      youtube: 'https://www.youtube.com/watch?v=-KNz7uBDEq8',
      spotify: 'https://open.spotify.com/track/2dRY9iY6gSLWU4e0KUGfRS',
      deezer: 'https://www.deezer.com/fr/track/3813630612',
      'apple-music': 'https://music.apple.com/fr/album/missa-v-kyrie-magn%C3%A6-deus-potenti%C3%A6-sanctus/1873975185?i=1873975278'
    },
    // Missa V "Kyrie Magnæ Deus Potentiæ": Agnus Dei — Nicholas Lemme
    'messe-5#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=7eWPXvjpwnw',
      spotify: 'https://open.spotify.com/track/78akXPcZDUONVUxrT5shQr',
      deezer: 'https://www.deezer.com/fr/track/3813630622',
      'apple-music': 'https://music.apple.com/fr/album/missa-v-kyrie-magn%C3%A6-deus-potenti%C3%A6-agnus-dei/1873975185?i=1873975280'
    },
    // Ordinarium Missae V – Ite Missa Est — Schola Gregoriana Monacensis
    'messe-5#Ite, missa est': {
      deezer: 'https://www.deezer.com/fr/track/1151188392',
      'apple-music': 'https://music.apple.com/fr/album/ordinarium-missae-v-ite-missa-est/1541666943?i=1541667397'
    },
    // Epiphanie: Gloria VI in Mode VIII — Choeur Des Moines De L'Abbaye Saint-Pierre De Solesmes
    'messe-6#Gloria': {
      spotify: 'https://open.spotify.com/track/79unbuJYWZLfSf3HxI0XnT',
      deezer: 'https://www.deezer.com/fr/track/348780851',
      'apple-music': 'https://music.apple.com/fr/album/epiphanie-gloria-vi-in-mode-viii/775419940?i=775419954'
    },
    // Missa VI "Kyrie Rex Genitor": Agnus Dei — Nicholas Lemme
    'messe-6#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=IGR0vZd8ogo',
      spotify: 'https://open.spotify.com/track/3onPomlSLT73ed39vNxY5C',
      deezer: 'https://www.deezer.com/fr/track/3813849552',
      'apple-music': 'https://music.apple.com/fr/album/missa-vi-kyrie-rex-genitor-agnus-dei/1873974852?i=1873974856'
    },
    // Missa VII "Kyrie Rex Splendens": Kyrie — Nicholas Lemme
    'messe-7#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=QB8UyX6EqoQ',
      spotify: 'https://open.spotify.com/track/20EzVbSRMdJuaBDiiIbPnE',
      deezer: 'https://www.deezer.com/fr/track/3813928402',
      'apple-music': 'https://music.apple.com/fr/album/missa-vii-kyrie-rex-splendens-kyrie/1873974355?i=1873974359'
    },
    // Epiphanie: Sanctus VII in Mode VIII — Choeur Des Moines De L'Abbaye Saint-Pierre De Solesmes
    'messe-7#Sanctus et Benedictus': {
      spotify: 'https://open.spotify.com/track/7v0r442RZoU7qSNVIvnJmV',
      deezer: 'https://www.deezer.com/fr/track/348780891',
      'apple-music': 'https://music.apple.com/fr/album/epiphanie-sanctus-vii-in-mode-viii/775419940?i=775419967'
    },
    // Missa VII "Kyrie Rex Splendens": Agnus Dei — Nicholas Lemme
    'messe-7#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=sQTBKy7ngp4',
      spotify: 'https://open.spotify.com/track/4o5V2VPSMGDVEIJHn5NinO',
      deezer: 'https://www.deezer.com/fr/track/3813928432',
      'apple-music': 'https://music.apple.com/fr/album/missa-vii-kyrie-rex-splendens-agnus-dei/1873974355?i=1873974366'
    },
    // Kyrie VIII — Verbum Gloriae
    'messe-8#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=lFaUataDv-k',
      spotify: 'https://open.spotify.com/track/3xliHj89hiMlXrqXl4uRcL',
      deezer: 'https://www.deezer.com/fr/track/1887867247',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-viii/1642070526?i=1642070527'
    },
    // Gloria VIII — Verbum Gloriae
    'messe-8#Gloria': {
      youtube: 'https://www.youtube.com/watch?v=Old2AMA6L7w',
      spotify: 'https://open.spotify.com/track/4CKJWEep1xeaPyDqSuOLz2',
      deezer: 'https://www.deezer.com/fr/track/1899179467',
      'apple-music': 'https://music.apple.com/fr/album/gloria-viii/1643309601?i=1643309602'
    },
    // Mass VIII from the Kyriale "De angelis": Sanctus in Mode VI — Choeur Des Moines De L'Abbaye Saint-Pierre De Solesmes
    'messe-8#Sanctus et Benedictus': {
      spotify: 'https://open.spotify.com/track/4j3LwkxaCaKcEOcmfTc1tl',
      deezer: 'https://www.deezer.com/fr/track/348781731',
      'apple-music': 'https://music.apple.com/fr/album/mass-viii-from-the-kyriale-de-angelis-sanctus-in-mode-vi/1058935642?i=1058936344'
    },
    // Agnus Dei VIII — Verbum Gloriae
    'messe-8#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=mUo3T2oLozc',
      spotify: 'https://open.spotify.com/track/3XV4DEwl4VkxhYwxGRjEgP',
      deezer: 'https://www.deezer.com/fr/track/1940326797',
      'apple-music': 'https://music.apple.com/fr/album/agnus-dei-viii/1647734142?i=1647734143'
    },
    // Ite & Benedicamus VIII — Verbum Gloriae
    'messe-8#Ite, missa est': {
      youtube: 'https://www.youtube.com/watch?v=_v5xKUvtBHs',
      spotify: 'https://open.spotify.com/track/7CJjWagwcAJO1EwFHeSG44',
      deezer: 'https://www.deezer.com/fr/track/1942370397',
      'apple-music': 'https://music.apple.com/fr/album/ite-benedicamus-viii/1647946737?i=1647946738'
    },
    // Messe 1 "Lux et Origo": Kyrie IX, Mode 1 — Chœur de Moines Bénedictins de l'Abbaye Santo Domingo de Silos
    'messe-9#Kyrie': {
      deezer: 'https://www.deezer.com/fr/track/1532697522',
      'apple-music': 'https://music.apple.com/fr/album/messe-1-lux-et-origo-kyrie-ix-mode-1/1712723732?i=1712724020'
    },
    // Kyriale: Mass IX - Gloria (Mode VII) — Choir Of The Monks Of The Abbey Of Saint Pierre De Solesmes
    'messe-9#Gloria': {
      spotify: 'https://open.spotify.com/track/1cQMEZPhMB18IH6XbaumEd',
      deezer: 'https://www.deezer.com/fr/track/456154132'
    },
    // Missa IX "Cum jubilo": Sanctus — Nicholas Lemme
    'messe-9#Sanctus et Benedictus': {
      youtube: 'https://www.youtube.com/watch?v=J2HPdbCuuC4',
      spotify: 'https://open.spotify.com/track/1JpLXgaoxYqJaJmNliU49O',
      deezer: 'https://www.deezer.com/fr/track/3704947782',
      'apple-music': 'https://music.apple.com/fr/album/missa-ix-cum-jubilo-sanctus/1865961459?i=1865961462'
    },
    // Missa IX "Cum jubilo": Agnus Dei — Nicholas Lemme
    'messe-9#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=9c4OH5Aq7hU',
      spotify: 'https://open.spotify.com/track/5MMbtRS7HVYg8ScjpGILEj',
      deezer: 'https://www.deezer.com/fr/track/3704947792',
      'apple-music': 'https://music.apple.com/fr/album/missa-ix-cum-jubilo-agnus-dei/1865961459?i=1865961463'
    },
    // Missa X "Alme Pater": Kyrie — Nicholas Lemme
    'messe-10#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=Wy8Fa3u2tbc',
      spotify: 'https://open.spotify.com/track/6kaes4kYXsNtTzfgSAH0sD',
      deezer: 'https://www.deezer.com/fr/track/3793226322',
      'apple-music': 'https://music.apple.com/fr/album/missa-x-alme-pater-kyrie/1872005844?i=1872005845'
    },
    // Missa X "Alme Pater": Sanctus — Nicholas Lemme
    'messe-10#Sanctus et Benedictus': {
      youtube: 'https://www.youtube.com/watch?v=Nak_SYoStV8',
      spotify: 'https://open.spotify.com/track/6sbOR2QMaJz4TZiGburIJq',
      deezer: 'https://www.deezer.com/fr/track/3793226342',
      'apple-music': 'https://music.apple.com/fr/album/missa-x-alme-pater-sanctus/1872005844?i=1872005847'
    },
    // Celebrations of the Holy Virgin: VIII. Agnus X — Choir of Monks of the Abbey of Saint-Pierre de Solesmes
    'messe-10#Agnus Dei': {
      spotify: 'https://open.spotify.com/track/4fBsHqRncj1jE13JXGpwzM',
      deezer: 'https://www.deezer.com/fr/track/74375686',
      'apple-music': 'https://music.apple.com/fr/album/celebrations-of-the-holy-virgin-viii-agnus-x/299958225?i=299958256'
    },
    // Kyrie XI — Verbum Gloriae
    'messe-11#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=x8DpPStONr4',
      spotify: 'https://open.spotify.com/track/5VCAu4EK3c77rHKt4vYALD',
      deezer: 'https://www.deezer.com/fr/track/3576021451',
      'apple-music': 'https://music.apple.com/fr/album/kyrie-xi/1842860661?i=1842860662'
    },
    // Gloria XI — Verbum Gloriae
    'messe-11#Gloria': {
      youtube: 'https://www.youtube.com/watch?v=Y4JtUHaCx5g',
      spotify: 'https://open.spotify.com/track/50cg8KuhYhHqAf47NCIF2q',
      deezer: 'https://www.deezer.com/fr/track/3579759551',
      'apple-music': 'https://music.apple.com/fr/album/gloria-xi/1843538913?i=1843538914'
    },
    // Sanctus XI — Verbum Gloriae
    'messe-11#Sanctus et Benedictus': {
      youtube: 'https://www.youtube.com/watch?v=vvTMEnAxO3M',
      spotify: 'https://open.spotify.com/track/3oaXxjY3rOPHoBAO9mEDwD',
      deezer: 'https://www.deezer.com/fr/track/3594128342',
      'apple-music': 'https://music.apple.com/fr/album/sanctus-xi/1845566201?i=1845566202'
    },
    // Agnus Dei XI — Verbum Gloriae
    'messe-11#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=E5IXhRFKDHk',
      spotify: 'https://open.spotify.com/track/0GgFdeN9OcBhQqMaqsNATk',
      deezer: 'https://www.deezer.com/fr/track/3596048702',
      'apple-music': 'https://music.apple.com/fr/album/agnus-dei-xi/1845739204?i=1845739205'
    },
    // Missa XI "Orbis factor": Ite Missa Est — Nicholas Lemme
    'messe-11#Ite, missa est': {
      youtube: 'https://www.youtube.com/watch?v=4HiFZyuGOjg',
      spotify: 'https://open.spotify.com/track/72l5fUJuFcAbg8tv28JSfd',
      deezer: 'https://www.deezer.com/fr/track/3713042472',
      'apple-music': 'https://music.apple.com/fr/album/missa-xi-orbis-factor-ite-missa-est/1868683189?i=1868683194'
    },
    // Kyrie XII — Chœur Des Moines De L'abbaye De Fontgombault
    'messe-12#Kyrie': {
      spotify: 'https://open.spotify.com/track/21ay01lcCjp07Z4ZiUrFZF',
      deezer: 'https://www.deezer.com/fr/track/1441842382'
    },
    // Mass XII: Gloria (Mode 4) — Monks of l'Abbaye Saint Pierre de Solesmes
    'messe-12#Gloria': {
      spotify: 'https://open.spotify.com/track/5mESQhl3pRBhYt6o9rmLJ5',
      deezer: 'https://www.deezer.com/fr/track/25768741',
      'apple-music': 'https://music.apple.com/fr/album/mass-xii-gloria-mode-4/522587993?i=522588138'
    },
    // Missa XII "Missa Pater Cuncta": III. Sanctus — Nicholas Lemme
    'messe-12#Sanctus et Benedictus': {
      youtube: 'https://www.youtube.com/watch?v=vOwnw4Fbxr8',
      spotify: 'https://open.spotify.com/track/4CREMQCdLtuvBxsi20oTlU',
      deezer: 'https://www.deezer.com/fr/track/4090669211',
      'apple-music': 'https://music.apple.com/fr/album/missa-xii-missa-pater-cuncta-iii-sanctus/6781553785?i=6781553788'
    },
    // Missa XII "Missa Pater Cuncta": IV. Agnus Dei — Nicholas Lemme
    'messe-12#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=pdE-WLV8f0o',
      spotify: 'https://open.spotify.com/track/4B8ffDMWSWJLD1eyDZA4hY',
      deezer: 'https://www.deezer.com/fr/track/4090669221',
      'apple-music': 'https://music.apple.com/fr/album/missa-xii-missa-pater-cuncta-iv-agnus-dei/6781553785?i=6781553789'
    },
    // Missa XIII "Stelliferi Conditor Orbis": I. Kyrie — Nicholas Lemme
    'messe-13#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=GpXTwSoZR8Q',
      spotify: 'https://open.spotify.com/track/6e19ZN8Uf0ZaXKEaKhGlGZ',
      deezer: 'https://www.deezer.com/fr/track/4090775731',
      'apple-music': 'https://music.apple.com/fr/album/missa-xiii-stelliferi-conditor-orbis-i-kyrie/6781553542?i=6781553543'
    },
    // Missa XIII "Stelliferi Conditor Orbis": II. Gloria — Nicholas Lemme
    'messe-13#Gloria': {
      youtube: 'https://www.youtube.com/watch?v=N2vmQDSX5TA',
      spotify: 'https://open.spotify.com/track/5nmHmHEh8hc2eTlfMJydv7',
      deezer: 'https://www.deezer.com/fr/track/4090775741',
      'apple-music': 'https://music.apple.com/fr/album/missa-xiii-stelliferi-conditor-orbis-ii-gloria/6781553542?i=6781553544'
    },
    // Missa XIII "Stelliferi Conditor Orbis": III. Sanctus — Nicholas Lemme
    'messe-13#Sanctus et Benedictus': {
      youtube: 'https://www.youtube.com/watch?v=4I46T11gIm0',
      spotify: 'https://open.spotify.com/track/2Dz4GYeJ3JgeLYXL2kPVoh',
      deezer: 'https://www.deezer.com/fr/track/4090775751',
      'apple-music': 'https://music.apple.com/fr/album/missa-xiii-stelliferi-conditor-orbis-iii-sanctus/6781553542?i=6781553545'
    },
    // Missa XIII "Stelliferi Conditor Orbis": IV. Agnus Dei — Nicholas Lemme
    'messe-13#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=_UKGQ-NvHX4',
      spotify: 'https://open.spotify.com/track/1TyUlFzR994a5Gz8CzZeOs',
      deezer: 'https://www.deezer.com/fr/track/4090775761',
      'apple-music': 'https://music.apple.com/fr/album/missa-xiii-stelliferi-conditor-orbis-iv-agnus-dei/6781553542?i=6781553546'
    },
    // Missa XIV "Jesu Redemptor": Kyrie — Nicholas Lemme
    'messe-14#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=03PEc4La92Y',
      spotify: 'https://open.spotify.com/track/3ztGwz90IkpDBqp3Z2H2Pa',
      deezer: 'https://www.deezer.com/fr/track/3776355302',
      'apple-music': 'https://music.apple.com/fr/album/missa-xiv-jesu-redemptor-kyrie/1870171477?i=1870171479'
    },
    // Missa XIV "Jesu Redemptor": Agnus Dei — Nicholas Lemme
    'messe-14#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=oFkbNcWG5bQ',
      spotify: 'https://open.spotify.com/track/37EH3e3oOrj4RGdhIHCPTX',
      deezer: 'https://www.deezer.com/fr/track/3776355332',
      'apple-music': 'https://music.apple.com/fr/album/missa-xiv-jesu-redemptor-agnus-dei/1870171477?i=1870171483'
    },
    // Missa XIV "Jesu Redemptor": Ite Missa Est — Nicholas Lemme
    'messe-14#Ite, missa est': {
      youtube: 'https://www.youtube.com/watch?v=Pz60tvWLWWA',
      spotify: 'https://open.spotify.com/track/69lZeVNp3a6mX1EvPoDqzO',
      deezer: 'https://www.deezer.com/fr/track/3776355342',
      'apple-music': 'https://music.apple.com/fr/album/missa-xiv-jesu-redemptor-ite-missa-est/1870171477?i=1870171484'
    },
    // Missa XV "Dominator Deus": Kyrie — Nicholas Lemme
    'messe-15#Kyrie': {
      spotify: 'https://open.spotify.com/track/1C0k4TYx2gr1JztHqau5Nr',
      deezer: 'https://www.deezer.com/fr/track/3752298602',
      'apple-music': 'https://music.apple.com/fr/album/missa-xv-dominator-deus-kyrie/1866555104?i=1866555106'
    },
    // Gloria XV — Gregorian
    'messe-15#Gloria': {
      spotify: 'https://open.spotify.com/track/48ePNAeaq3Lpop79RV1Gqs',
      deezer: 'https://www.deezer.com/fr/track/3241229501',
      'apple-music': 'https://music.apple.com/fr/album/gloria-xv/1797325619?i=1797325978'
    },
    // Missa XV "Dominator Deus": Sanctus — Nicholas Lemme
    'messe-15#Sanctus et Benedictus': {
      spotify: 'https://open.spotify.com/track/5s8RwHbkL8a5jRTuLQzFac',
      deezer: 'https://www.deezer.com/fr/track/3752298612',
      'apple-music': 'https://music.apple.com/fr/album/missa-xv-dominator-deus-sanctus/1866555104?i=1866555107'
    },
    // Missa XV "Dominator Deus": Agnus Dei — Nicholas Lemme
    'messe-15#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=RCW00x4E0Dc',
      spotify: 'https://open.spotify.com/track/2OQhM1vGEgG6T42X1IFJF4',
      deezer: 'https://www.deezer.com/fr/track/3752298622',
      'apple-music': 'https://music.apple.com/fr/album/missa-xv-dominator-deus-agnus-dei/1866555104?i=1866555108'
    },
    // Messe: Kyrie XVI — Choeur Des Moines De L'Abbaye De Saint-Pierre De Solesmes
    'messe-16#Kyrie': {
      spotify: 'https://open.spotify.com/track/7EHBT1mjKAW58r9HrNgeQj',
      deezer: 'https://www.deezer.com/fr/track/90818175',
      'apple-music': 'https://music.apple.com/fr/album/messe-kyrie-xvi/944343139?i=944343169'
    },
    // Missa XVI "Kyrie Feria": Sanctus — Nicholas Lemme
    'messe-16#Sanctus et Benedictus': {
      youtube: 'https://www.youtube.com/watch?v=NFebJVoBqg8',
      spotify: 'https://open.spotify.com/track/5USWNmd4yk0SdgFly0McY7',
      deezer: 'https://www.deezer.com/fr/track/3748692362',
      'apple-music': 'https://music.apple.com/fr/album/missa-xvi-kyrie-feria-sanctus/1868681780?i=1868681782'
    },
    // Missa XVI "Kyrie Feria": Agnus Dei — Nicholas Lemme
    'messe-16#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=Cv0Rjm0NniY',
      spotify: 'https://open.spotify.com/track/6U5acxGiMVKmdUzZFvyhZP',
      deezer: 'https://www.deezer.com/fr/track/3748692372',
      'apple-music': 'https://music.apple.com/fr/album/missa-xvi-kyrie-feria-agnus-dei/1868681780?i=1868681783'
    },
    // Kyriale: Kyrie XVII C. — Choeur Des Moines De L'Abbaye De Saint-Pierre De Solesmes
    'messe-17#Kyrie': {
      spotify: 'https://open.spotify.com/track/165rawdOukOrLu6ADJIol4',
      deezer: 'https://www.deezer.com/fr/track/90818227',
      'apple-music': 'https://music.apple.com/fr/album/kyriale-kyrie-xvii-c/944343139?i=944343319'
    },
    // Mass XVII, Sundays of Advent and Lent: Sanctus — Nicholas Lemme
    'messe-17#Sanctus et Benedictus': {
      youtube: 'https://www.youtube.com/watch?v=beDXeAujuRY',
      spotify: 'https://open.spotify.com/track/1A9JmoiakINwgWWWyUdFPu',
      deezer: 'https://www.deezer.com/fr/track/3778254282',
      'apple-music': 'https://music.apple.com/fr/album/mass-xvii-sundays-of-advent-and-lent-sanctus/1858537119?i=1858537126'
    },
    // Mass XVII, Sundays of Advent and Lent: Agnus Dei — Nicholas Lemme
    'messe-17#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=sDr1L8l7VBI',
      spotify: 'https://open.spotify.com/track/7neZ6vNO1PKsvUJENRuyHJ',
      deezer: 'https://www.deezer.com/fr/track/3778254292',
      'apple-music': 'https://music.apple.com/fr/album/mass-xvii-sundays-of-advent-and-lent-agnus-dei/1858537119?i=1858537127'
    },
    // Messe XVIII, aux fériés de l'Avent et du Carême, et aux messes des défunts: Kyrie eléison II — Chœur de l'abbaye Saint-Martin de Ligugé
    'messe-18#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=OpyU87rM4cw',
      deezer: 'https://www.deezer.com/fr/track/108962514',
      'apple-music': 'https://music.apple.com/fr/album/messe-xviii-aux-f%C3%A9ri%C3%A9s-de-lavent-et-du-car%C3%AAme-et-aux/1046635970?i=1046638814'
    },
    // Gregorian Chant: Sanctus (Mode VIII) from Mass XVIII — Choir Of The Monks Of The Abbey Of Saint Pierre De Solesmes
    'messe-18#Sanctus et Benedictus': {
      spotify: 'https://open.spotify.com/track/21cgvbMZLozO1rHs0SscuE',
      deezer: 'https://www.deezer.com/fr/track/1342259942'
    },
    // Missa XVIII "Deus Genitor": Agnus Dei — Nicholas Lemme
    'messe-18#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=ek1nr5Um9Og',
      spotify: 'https://open.spotify.com/track/4LUlI5Jnv0OaeUagOjQa7M',
      deezer: 'https://www.deezer.com/fr/track/3760484642',
      'apple-music': 'https://music.apple.com/fr/album/missa-xviii-deus-genitor-agnus-dei/1868590648?i=1868590651'
    },
    // Missa pro defunctis: III. Kyrie — Nicholas Lemme
    'messe-defunts#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=TlFO6QO33Hc',
      spotify: 'https://open.spotify.com/track/4xP1GvZ3rPzi9dBfGIiCWd',
      deezer: 'https://www.deezer.com/fr/track/4090910111',
      'apple-music': 'https://music.apple.com/fr/album/missa-pro-defunctis-iii-kyrie/6781548340?i=6781548344'
    },
    // Anonymous: Sanctus (VI) - from: Cantus in Ordine Missae Occurrentes. Kyriale, Ordinarium XVIII, Ad Missam pro defunctis — Choralschola der Wiener Hofburgkapelle
    'messe-defunts#Sanctus et Benedictus': {
      spotify: 'https://open.spotify.com/track/1lUrdcrzCZ5dQhbBYIygTR',
      deezer: 'https://www.deezer.com/fr/track/68287287'
    },
    // Missa pro defunctis: VIII. Agnus Dei — Nicholas Lemme
    'messe-defunts#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=lbBqlulRISA',
      spotify: 'https://open.spotify.com/track/25hGF1PnbiWZoIrrDR7vwU',
      deezer: 'https://www.deezer.com/fr/track/4090910161',
      'apple-music': 'https://music.apple.com/fr/album/missa-pro-defunctis-viii-agnus-dei/6781548340?i=6781548350'
    },
    // Alma Redemptoris Mater (tonus solemnis) — Verbum Gloriae
    'alma-redemptoris-mater#Ton solennel': {
      youtube: 'https://www.youtube.com/watch?v=aGXJvoLibzw',
      spotify: 'https://open.spotify.com/track/5Yw1ow08OV9yJQZOu4zL2E',
      deezer: 'https://www.deezer.com/fr/track/1565672812',
      'apple-music': 'https://music.apple.com/fr/album/alma-redemptoris-mater-tonus-solemnis/1597169279?i=1597169280'
    },
    // Alma Redemptoris Mater (Simple tone) — Nicholas Lemme
    'alma-redemptoris-mater#Ton simple': {
      youtube: 'https://www.youtube.com/watch?v=aT2b9iF6f08',
      spotify: 'https://open.spotify.com/track/6FtwP8P2CfysRSRkCEdhhO',
      deezer: 'https://www.deezer.com/fr/track/4090824631',
      'apple-music': 'https://music.apple.com/fr/album/alma-redemptoris-mater-simple-tone/6822559685?i=6822559687'
    },
    // Ave Regina Caelorum (Tonus sollemnis) — Gregorian Chant Academy
    'ave-regina-caelorum#Ton solennel': {
      spotify: 'https://open.spotify.com/track/5Jdc2BdAxBhhMrUDSGRp6w',
      deezer: 'https://www.deezer.com/fr/track/3777990842',
      'apple-music': 'https://music.apple.com/fr/album/ave-regina-caelorum-tonus-sollemnis/1870335810?i=1870335811'
    },
    // Ave Regina cælorum (Simple Tone) — Nicholas Lemme
    'ave-regina-caelorum#Ton simple': {
      youtube: 'https://www.youtube.com/watch?v=jIoJuzA67uc',
      spotify: 'https://open.spotify.com/track/5fWHJWqDsrRolobO7OHPqz',
      deezer: 'https://www.deezer.com/fr/track/4090824651',
      'apple-music': 'https://music.apple.com/fr/album/ave-regina-c%C3%A6lorum-simple-tone/6822559685?i=6822559689'
    },
    // Quatre Antiennes mariales (ton simple): Regina caeli — Choeur Des Moines De L'Abbaye De Saint-Pierre De Solesmes
    'regina-caeli#Ton simple': {
      youtube: 'https://www.youtube.com/watch?v=8-I2ZCS7rZ0',
      spotify: 'https://open.spotify.com/track/09Ryglk5RkYepUfw4rL0U3',
      deezer: 'https://www.deezer.com/fr/track/90818615',
      'apple-music': 'https://music.apple.com/fr/album/quatre-antiennes-mariales-ton-simple-regina-caeli/944332950?i=944335009'
    },
    // Quatre Antiennes mariales (ton solennel): Salve Regina — Choeur Des Moines De L'Abbaye De Saint-Pierre De Solesmes
    'salve-regina#Ton solennel': {
      youtube: 'https://www.youtube.com/watch?v=S64VgZT5BV0',
      spotify: 'https://open.spotify.com/track/52CvGCQrdJz9OIzfyTBDgi',
      deezer: 'https://www.deezer.com/fr/track/90818593',
      'apple-music': 'https://music.apple.com/fr/album/quatre-antiennes-mariales-ton-solennel-salve-regina/944332950?i=944332979'
    },
    // Salve Regina (Simple tone) — Nicholas Lemme
    'salve-regina#Ton simple': {
      youtube: 'https://www.youtube.com/watch?v=PqrHjME22Nw',
      spotify: 'https://open.spotify.com/track/2DRhYzhGGRz3ARypqKqj0a',
      deezer: 'https://www.deezer.com/fr/track/4090824701',
      'apple-music': 'https://music.apple.com/fr/album/salve-regina-simple-tone/1858536380?i=1858536384'
    },
    // Passion: Antiphon. Crucem tuam adoramus — Godehard Joppich
    'popule-meus#Antienne Crucem tuam': {
      spotify: 'https://open.spotify.com/track/6XQXKU6sCzzDcAhv7Eq33O',
      deezer: 'https://www.deezer.com/fr/track/2788587392',
      'apple-music': 'https://music.apple.com/fr/album/passion-antiphon-crucem-tuam-adoramus/1521877257?i=1521877480'
    },
    // Misa de Difuntos: Introito: Requiem aeternam — Coro de la Abadía Benedictina de Santo Domingo de Silos
    'missa-pro-defunctis#Introït': {
      spotify: 'https://open.spotify.com/track/6zdIVWITxo9MYqMx4tWbE0',
      deezer: 'https://www.deezer.com/fr/track/66585559'
    },
    // Missa pro defunctis: III. Kyrie — Nicholas Lemme
    'missa-pro-defunctis#Kyrie': {
      youtube: 'https://www.youtube.com/watch?v=TlFO6QO33Hc',
      spotify: 'https://open.spotify.com/track/4xP1GvZ3rPzi9dBfGIiCWd',
      deezer: 'https://www.deezer.com/fr/track/4090910111',
      'apple-music': 'https://music.apple.com/fr/album/missa-pro-defunctis-iii-kyrie/6781548340?i=6781548344'
    },
    // Misa de Difuntos: Requiem aeternam (Gradual) — Coro de la Abadía Benedictina de Santo Domingo de Silos
    'missa-pro-defunctis#Graduel': {
      spotify: 'https://open.spotify.com/track/2Ulzmv8dPqyrwRBdR1SjGJ',
      deezer: 'https://www.deezer.com/fr/track/66585571'
    },
    // Dies irae — Verbum Gloriae
    'missa-pro-defunctis#Séquence': {
      youtube: 'https://www.youtube.com/watch?v=OX1OsNlgS48',
      spotify: 'https://open.spotify.com/track/0nQ3pMd55C6Emew7G9eDGC',
      deezer: 'https://www.deezer.com/fr/track/1565477072',
      'apple-music': 'https://music.apple.com/fr/album/dies-irae/1597157573?i=1597157574'
    },
    // Anonymous: Sanctus (VI) - from: Cantus in Ordine Missae Occurrentes. Kyriale, Ordinarium XVIII, Ad Missam pro defunctis — Choralschola der Wiener Hofburgkapelle
    'missa-pro-defunctis#Sanctus': {
      spotify: 'https://open.spotify.com/track/1lUrdcrzCZ5dQhbBYIygTR',
      deezer: 'https://www.deezer.com/fr/track/68287287'
    },
    // Missa pro defunctis: VIII. Agnus Dei — Nicholas Lemme
    'missa-pro-defunctis#Agnus Dei': {
      youtube: 'https://www.youtube.com/watch?v=lbBqlulRISA',
      spotify: 'https://open.spotify.com/track/25hGF1PnbiWZoIrrDR7vwU',
      deezer: 'https://www.deezer.com/fr/track/4090910161',
      'apple-music': 'https://music.apple.com/fr/album/missa-pro-defunctis-viii-agnus-dei/6781548340?i=6781548350'
    },
    // Communio: Lux Aeterna (Mode 8) — Monks of l'Abbaye Saint Pierre de Solesmes
    'missa-pro-defunctis#Communion': {
      spotify: 'https://open.spotify.com/track/6jLbEiqog4hVXIlaoAynPT',
      deezer: 'https://www.deezer.com/fr/track/25768911',
      'apple-music': 'https://music.apple.com/fr/album/communio-lux-aeterna-mode-8/522587993?i=522588533'
    }
  };


  /* Latin : accents toniques ôtés, ligatures écrites en deux lettres */
  function latinSimple(s) {
    return s.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/æ/g, 'ae').replace(/Æ/g, 'Ae').replace(/œ/g, 'oe').replace(/Œ/g, 'Oe');
  }

  var NOMS_PIECES = {
    'Sanctus et Benedictus': 'Sanctus',
    'Ite, missa est': 'Ite missa est',
    'Ton solennel': 'tonus solemnis',
    'Ton simple': 'tonus simplex',
    'Introït': '=Requiem aeternam introitus',
    'Graduel': '=Requiem aeternam graduale',
    'Trait': '=Absolve Domine tractus',
    'Séquence': '=Dies irae',
    'Offertoire': '=Domine Iesu Christe offertorium',
    'Communion': '=Lux aeterna communio',
    'Pópule meus et Trisagion': '=Popule meus',
    'Les neuf reproches': '=Improperia',
    'Antienne Crucem tuam': '=Crucem tuam adoramus'
  };

  function requete(chant, rubrique) {
    var titre = (chant.la ? latinSimple(chant.la) : chant.fr).replace(/’/g, "'").replace(/,/g, '');
    var gregorien = rubrique === 'kyriale' || rubrique === 'chants-gregoriens';
    if (/^messe-\d+$/.test(chant.id) && !/^Missa\b/.test(titre)) titre = 'Missa ' + titre;
    return [titre, COMPLEMENTS[chant.id], gregorien ? 'gregorian' : ''].filter(Boolean).join(' ');
  }

  function requetePiece(chant, rubrique, intertitre) {
    var nom = NOMS_PIECES[intertitre] || latinSimple(intertitre).replace(/,/g, '');
    var numero = /^messe-\d+$/.test(chant.id) && (chant.fr.match(/^Messe ([IVXL]+)$/) || [])[1];
    if (numero) return nom + ' ' + numero + ' gregorian';
    if (nom.charAt(0) === '=') return nom.slice(1) + ' gregorian';
    var q = requete(chant, rubrique).replace(/ gregorian$/, '');
    return q + ' ' + nom + ' gregorian';
  }

  /* Liens : [{ nom, href, precis }], dans l'ordre des plateformes */
  function construire(choisis, texte) {
    var q = encodeURIComponent(texte);
    return PLATEFORMES.map(function (p) {
      return { nom: p.nom, href: choisis[p.id] || p.recherche + q, precis: !!choisis[p.id] };
    });
  }

  function liens(chant, rubrique) {
    return construire(PRECIS[chant.id] || {}, requete(chant, rubrique));
  }

  function liensPiece(chant, rubrique, intertitre) {
    if (rubrique !== 'kyriale' && rubrique !== 'chants-gregoriens') return null;
    return construire(PIECES[chant.id + '#' + intertitre] || {}, requetePiece(chant, rubrique, intertitre));
  }

  return {
    PLATEFORMES: PLATEFORMES, COMPLEMENTS: COMPLEMENTS, PRECIS: PRECIS, PIECES: PIECES, NOMS_PIECES: NOMS_PIECES,
    requete: requete, requetePiece: requetePiece, liens: liens, liensPiece: liensPiece
  };
})();
