/* =========================================================================
   propre-saints-aout.js — Propre de la messe : fêtes des saints d’août
   -------------------------------------------------------------------------
   Format des données et règles : .claude/rules/missel.md. Origine des
   textes et corrections du latin : SOURCES-MISSEL.md. Chaque messe porte
   le code que lui donne l'Ordo. Dans un texte, { } entoure une rubrique.
   ========================================================================= */

var MISSEL_PROPRE_SAINTS_AOUT = [
  {
    code: '08-22-coeur-immacule-de-marie',
    titre_la: 'Immaculáti Cordis Beátæ Maríæ Vírginis',
    titre_fr: 'Cœur Immaculé de la Bienheureuse Vierge Marie',
    preface: 'vierge',
    introit: {
      reference: 'Hébreux 4, 16 ; Psaume 44, 2',
      la: 'Adeámus cum fidúcia ad thronum grátiæ, ut misericórdiam consequámur, et grátiam inveniámus in auxílio opportúno.\nPs. Eructávit cor meum verbum bonum : dico ego ópera mea Regi.\n℣. Glória Patri.',
      fr: 'Approchons-nous avec confiance du trône de la grâce, afin d’obtenir miséricorde, et de trouver grâce, pour être secourus au temps favorable.\nPs. De mon cœur a jailli une bonne parole ; je dis mes œuvres au Roi.\n℣. Gloire au Père.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    collecte: {
      la: 'Omnípotens sempitérne Deus, qui in corde beátæ Maríæ Vírginis dignum Spíritus Sancti habitáculum præparásti : concéde propítius ; ut eiúsdem immaculáti Cordis festivitátem devóta mente recoléntes, secúndum Cor tuum vívere valeámus.',
      fr: 'Dieu tout-puissant et éternel, qui, dans le cœur de la bienheureuse Vierge Marie, avez préparé une digne demeure du Saint-Esprit, accordez-nous, dans votre bonté, que, célébrant avec dévotion la fête de ce même Cœur immaculé, nous puissions vivre selon votre Cœur.',
      conclusion: 'per-dominum-eiusdem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    epitre: {
      reference: 'Ecclésiastique 24, 23-31',
      titre_la: 'Léctio libri Sapiéntiæ.',
      titre_fr: 'Lecture du livre de la Sagesse.',
      la: 'Ego quasi vitis fructificávi suavitátem odóris : et flores mei, fructus honóris et honestátis. Ego mater pulchræ dilectiónis, et timóris, et agnitiónis, et sanctæ spei. In me grátia omnis viæ et veritátis : in me omnis spes vitæ et virtútis. Transíte ad me, omnes, qui concupíscitis me, et a generatiónibus meis implémini. Spíritus enim meus super mel dulcis, et heréditas mea super mel et favum. Memória mea in generatiónes sæculórum. Qui edunt me, adhuc esúrient : et qui bibunt me, adhuc sítient. Qui audit me, non confundétur : et qui operántur in me, non peccábunt. Qui elúcidant me, vitam ætérnam habébunt.',
      fr: 'Comme la vigne j’ai poussé des fleurs d’une agréable odeur, et mes fleurs donnent des fruits de gloire et d’abondance. Je suis la mère du bel amour, de la crainte, de la science et de la sainte espérance. En moi est toute la grâce de la voie et de la vérité ; en moi est toute l’espérance de la vie et de la vertu. Venez à moi, vous tous qui me désirez, et rassasiez-vous de mes fruits ; car mon esprit est plus doux que le miel, et mon héritage plus suave que le rayon de miel. Ma mémoire passera dans la suite des siècles. Ceux qui me mangent auront encore faim, et ceux qui me boivent auront encore soif. Celui qui m’écoute ne sera pas confondu, et ceux qui agissent par moi ne pécheront point. Ceux qui me mettent en lumière auront la vie éternelle.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    graduel: {
      reference: 'Psaume 12, 6 ; Psaume 44, 18',
      la: 'Exsultábit cor meum in salutári tuo : cantábo Dómino, qui bona tríbuit mihi : et psallam nómini Dómini altíssimi.\n℣. Mémores erunt nóminis tui in omni generatióne et generatiónem : proptérea pópuli confitebúntur tibi in ætérnum.',
      fr: 'Mon cœur tressaillira d’allégresse à cause de votre salut ; je chanterai le Seigneur qui m’a comblé de biens, et je dirai des psaumes au nom du Seigneur Très-Haut.\n℣. Ils se souviendront de votre nom de génération en génération ; c’est pourquoi les peuples vous rendront gloire éternellement.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    alleluia: {
      reference: 'Luc 1, 46-47',
      la: 'Allelúia, allelúia.\n℣. Magníficat ánima mea Dóminum : et exsultávit spíritus meus in Deo salutári meo. Allelúia.',
      fr: 'Alléluia, alléluia.\n℣. Mon âme glorifie le Seigneur, et mon esprit a tressailli d’allégresse en Dieu mon Sauveur. Alléluia.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    trait: {
      rubrique: 'Aux messes votives, après la Septuagésime, on omet l’*Allelúia* et son verset, et l’on dit le trait.',
      reference: 'Proverbes 8, 32-35',
      la: 'Nunc ergo, fílii, audíte me : Beáti, qui custódiunt vias meas. Audíte disciplínam et estóte sapiéntes, et nolíte abícere eam.\n℣. Beátus homo qui audit me, et qui vígilat ad fores meas quotídie, et obsérvat ad postes óstii mei.\n℣. Qui me invénerit, invéniet vitam, et háuriet salútem a Dómino.',
      fr: 'Maintenant donc, mes fils, écoutez-moi : Heureux ceux qui gardent mes voies. Écoutez l’instruction, et soyez sages, et ne la rejetez pas.\n℣. Heureux l’homme qui m’écoute, et qui veille chaque jour à mes portes, et qui se tient aux montants de ma demeure.\n℣. Celui qui m’aura trouvée trouvera la vie, et il puisera le salut dans le Seigneur.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    temps_pascal: {
      alleluia: {
        rubrique: 'Au temps pascal, on omet le graduel, et l’on dit à sa place :',
        reference: 'Luc 1, 46-48',
        la: 'Allelúia, allelúia.\n℣. Magníficat ánima mea Dóminum : et exsultávit spíritus meus in Deo salutári meo. Allelúia.\n℣. Beátam me dicent omnes generatiónes, quia ancíllam húmilem respéxit Deus. Allelúia.',
        fr: 'Alléluia, alléluia.\n℣. Mon âme glorifie le Seigneur, et mon esprit a tressailli d’allégresse en Dieu mon Sauveur. Alléluia.\n℣. Toutes les générations me diront bienheureuse, parce que Dieu a regardé son humble servante. Alléluia.',
        origine_texte: 'source',
        origine_fr: 'claude',
        niveau: 'rubrique'
      }
    },
    evangile: {
      reference: 'Jean 19, 25-27',
      titre_la: 'Sequéntia sancti Evangélii secúndum Ioánnem.',
      titre_fr: 'Suite du saint Évangile selon saint Jean.',
      la: 'In illo témpore : Stabant iuxta crucem Iesu mater eius, et soror matris eius, María Cléophæ, et María Magdaléne. Cum vidísset ergo Iesus matrem, et discípulum stantem, quem diligébat, dicit matri suæ : Múlier, ecce fílius tuus. Deínde dicit discípulo : Ecce mater tua. Et ex illa hora accépit eam discípulus in sua.',
      fr: 'En ce temps-là, près de la croix de Jésus se tenaient sa mère, et la sœur de sa mère, Marie, femme de Cléophas, et Marie-Madeleine. Ayant donc vu sa mère, et, auprès d’elle, le disciple qu’il aimait, Jésus dit à sa mère : Femme, voilà votre fils. Puis il dit au disciple : Voilà ta mère. Et, à partir de cette heure, le disciple la prit chez lui.',
      origine_texte: 'source',
      origine_fr: 'fillion',
      niveau: 'rubrique'
    },
    offertoire: {
      reference: 'Luc 1, 47 et 49',
      la: 'Exsultávit spíritus meus in Deo salutári meo ; quia fecit mihi magna qui potens est, et sanctum nomen eius.',
      fr: 'Mon esprit a tressailli d’allégresse en Dieu mon Sauveur ; car celui qui est puissant a fait pour moi de grandes choses, et son nom est saint.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    secrete: {
      la: 'Maiestáti tuæ, Dómine, Agnum immaculátum offeréntes, quǽsumus : ut corda nostra ignis ille divínus accéndat, qui Cor beátæ Maríæ Vírginis ineffabíliter inflammávit.',
      fr: 'En offrant à votre majesté, Seigneur, l’Agneau sans tache, nous vous prions que nos cœurs soient embrasés par ce feu divin qui a ineffablement enflammé le Cœur de la bienheureuse Vierge Marie.',
      conclusion: 'per-eundem',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    communion: {
      reference: 'Jean 19, 27',
      la: 'Dixit Iesus matri suæ : Múlier, ecce fílius tuus : deínde dixit discípulo : Ecce mater tua. Et ex illa hora accépit eam discípulus in sua.',
      fr: 'Jésus dit à sa mère : Femme, voilà votre fils ; puis il dit au disciple : Voilà ta mère. Et, à partir de cette heure, le disciple la prit chez lui.',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    },
    postcommunion: {
      la: 'Divínis refécti munéribus te, Dómine, supplíciter exorámus : ut beátæ Maríæ Vírginis intercessióne, cuius immaculáti Cordis solémnia venerándo égimus, a præséntibus perículis liberáti, ætérnæ vitæ gáudia consequámur.',
      fr: 'Refaits par les dons divins, nous vous supplions humblement, Seigneur, que, par l’intercession de la bienheureuse Vierge Marie, dont nous avons célébré avec vénération la solennité du Cœur immaculé, nous soyons délivrés des périls présents, et que nous obtenions les joies de la vie éternelle.',
      conclusion: 'per-dominum',
      origine_texte: 'source',
      origine_fr: 'claude',
      niveau: 'rubrique'
    }
  }
];
