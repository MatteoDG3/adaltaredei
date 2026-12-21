/* =========================================================================
   propre-saints-decembre.js — Propre de la messe : fêtes des saints de décembre
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_SAINTS_DECEMBRE = [
  {
    code: '12-21-saint-thomas',
    titre_la: 'S. Thomæ Apóstoli',
    titre_fr: 'Saint Thomas, apôtre',
    preface: 'apotres',
    introit: {
      reference: 'Psaume 138, 17 ; Psaume 138, 1-2',
      la: 'Mihi autem nimis honoráti sunt amíci tui, Deus : nimis confortátus est principátus eórum.\nPs. Dómine, probásti me, et cognovísti me : tu cognovísti sessiónem meam, et resurrectiónem meam.\n℣. Glória Patri.',
      fr: 'À mes yeux, ô Dieu, vos amis sont honorés au plus haut point ; leur puissance s’est affermie au plus haut point.\nPs. Seigneur, vous m’avez éprouvé, et vous m’avez connu ; vous avez connu mon repos et mon lever.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Da nobis, quǽsumus, Dómine, beáti Apóstoli tui Thomæ solemnitátibus gloriári : ut eius semper et patrocíniis sublevémur ; et fidem cóngrua devotióne sectémur.',
      fr: 'Donnez-nous, nous vous en prions, Seigneur, de nous glorifier dans les solennités de votre bienheureux Apôtre Thomas, afin que nous soyons toujours soutenus par sa protection, et que nous suivions sa foi avec la dévotion qui convient.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Éphésiens 2, 19-22',
      titre_la: 'Léctio Epístolæ beáti Pauli Apóstoli ad Ephésios.',
      titre_fr: 'Lecture de l’épître du bienheureux apôtre Paul aux Éphésiens.',
      la: 'Fratres : Iam non estis hóspites, et ádvenæ : sed estis cives sanctórum, et doméstici Dei : superædificáti super fundaméntum Apostolórum, et Prophetárum, ipso summo angulári lápide Christo Iesu : in quo omnis ædificátio constrúcta crescit in templum sanctum in Dómino, in quo et vos coædificámini in habitáculum Dei in Spíritu.',
      fr: 'Mes frères, vous n’êtes plus des étrangers et des gens du dehors ; mais vous êtes concitoyens des saints, et membres de la famille de Dieu, puisque vous avez été édifiés sur le fondement des apôtres et des prophètes, le Christ Jésus étant lui-même la pierre angulaire. En lui, tout l’édifice, bien coordonné, grandit pour être un temple saint dans le Seigneur. En lui, vous aussi, vous entrez dans sa structure, pour être une habitation de Dieu par le Saint-Esprit.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      revise: true,
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 138, 17-18',
      la: 'Nimis honoráti sunt amíci tui, Deus : nimis confortátus est principátus eórum.\n℣. Dinumerábo eos, et super arénam multiplicabúntur.',
      fr: 'Vos amis, ô Dieu, sont honorés au plus haut point ; leur puissance s’est affermie au plus haut point.\n℣. Je les compterai, et ils seront plus nombreux que le sable.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Psaume 32, 1',
      la: 'Allelúia, allelúia.\n℣. Gaudéte, iusti, in Dómino : rectos decet collaudátio. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Réjouissez-vous, justes, dans le Seigneur ; aux cœurs droits convient la louange. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    evangile: {
      reference: 'Jean 20, 24-29',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Thomas, unus ex duódecim, qui dícitur Dídymus, non erat cum eis, quando venit Iesus. Dixérunt ergo ei álii discípuli : Vídimus Dóminum. Ille autem dixit eis : Nisi vídero in mánibus eius fixúram clavórum, et mittam dígitum meum in locum clavórum, et mittam manum meam in latus eius, non credam. Et post dies octo, íterum erant discípuli eius intus, et Thomas cum eis. Venit Iesus iánuis clausis, et stetit in médio, et dixit : Pax vobis. Deínde dicit Thomæ : Infer dígitum tuum huc, et vide manus meas, et affer manum tuam, et mitte in latus meum : et noli esse incrédulus, sed fidélis. Respóndit Thomas, et dixit ei : Dóminus meus, et Deus meus. Dixit ei Iesus : Quia vidísti me, Thoma, credidísti : beáti qui non vidérunt, et credidérunt.',
      fr: 'En ce temps-là, Thomas, l’un des douze, appelé Didyme, n’était pas avec eux lorsque Jésus vint. Les autres disciples lui dirent donc : Nous avons vu le Seigneur. Mais il leur dit : Si je ne vois dans ses mains le trou des clous, et si je ne mets mon doigt à la place des clous, et si je ne mets ma main dans son côté, je ne croirai point. Huit jours après, les disciples étaient enfermés de nouveau, et Thomas avec eux. Jésus vint, les portes étant fermées ; et il se tint au milieu d’eux, et dit : La paix soit avec vous ! Ensuite il dit à Thomas : Introduis ton doigt ici, et vois mes mains ; approche aussi ta main, et mets-la dans mon côté ; et ne sois pas incrédule, mais fidèle. Thomas répondit, et lui dit : Mon Seigneur et mon Dieu ! Jésus lui dit : Parce que tu m’as vu, Thomas, tu as cru ; heureux ceux qui n’ont pas vu, et qui ont cru !',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Psaume 18, 5',
      la: 'In omnem terram exívit sonus eórum : et in fines orbis terræ verba eórum.',
      fr: 'Leur voix s’est répandue dans toute la terre, et leurs paroles jusqu’aux extrémités du monde.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Débitum tibi, Dómine, nostræ réddimus servitútis, supplíciter exorántes : ut, suffrágiis beáti Thomæ Apóstoli, in nobis tua múnera tueáris, cuius honoránda confessióne laudis tibi hóstias immolámus.',
      fr: 'Nous vous rendons, Seigneur, l’hommage que vous doit notre servitude, vous suppliant humblement de protéger en nous vos dons, par les suffrages du bienheureux Thomas, Apôtre, en l’honneur de la confession duquel nous vous immolons des hosties de louange.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Jean 20, 27',
      la: 'Mitte manum tuam, et cognósce loca clavórum : et noli esse incrédulus, sed fidélis.',
      fr: 'Avance ta main, et reconnais la place des clous ; et ne sois pas incrédule, mais fidèle.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Adésto nobis, miséricors Deus : et intercedénte pro nobis beáto Thoma Apóstolo, tua circa nos propitiátus dona custódi.',
      fr: 'Assistez-nous, Dieu de miséricorde ; et, le bienheureux Thomas, Apôtre, intercédant pour nous, conservez, dans votre bonté, les dons que vous nous avez faits.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
