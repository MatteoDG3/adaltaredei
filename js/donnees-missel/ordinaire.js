/* =========================================================================
   ordinaire.js — Ordinaire de la messe (Missel romain de 1962)
   -------------------------------------------------------------------------
   Définit la variable globale MISSEL_ORDINAIRE : la liste ordonnée des
   parties de la messe. Chaque partie :
     id        identifiant, qui sert d'ancre (missel.html#ordinaire-kyrie) ;
               il ne change plus une fois publié
     section   grande division, pour le sommaire (« Messe des catéchumènes »)
     la, fr    titre latin et titre français
     reference facultative (ex. « Ps 42 »)
     elements  liste ordonnée des éléments

   Chaque élément (champs décrits dans .claude/rules/missel.md) :
     id            repère de l'élément (obligatoire pour un texte)
     type          texte, rubrique, propre, renvoi
     qui           pretre, diacre, sous_diacre, servant, peuple, choeur, tous ;
                   ou une liste ; ou un objet par forme de messe
     signe         versicule (℣) ou repons (℟), dans un dialogue
     la, fr        texte latin et français ; une rubrique n'a que fr ;
                   un élément propre n'a que son étiquette (« Introït du jour »)
     formes        formes de messe où l'élément s'applique
     voix          haute, basse, secret, chante ; ou un objet par forme
     niveau        rubrique, usage_courant, a_verifier (avec ref : point M)
     origine_texte source (fichier de l'utilisateur) ou claude (rédigé)
     revise        true si la traduction de la source a été révisée
     note          facultative
     lien          facultatif, pour une rubrique : { href, texte }
     jour          facultatif, pour la vue « Messe du jour » seulement (aussi
                   sur une partie) : condition de js/messe-du-jour.js
                   (« gloria », « hors-defunts »…), ou liste de conditions
                   toutes exigées ; absent : l'élément se dit toujours
     fr_jour, fr_defunts   facultatifs, pour une rubrique : ce que cette vue
                   affiche à la place, tout choix étant fait, ou à une messe
                   des défunts

   Conventions d'écriture :
     « + » marque un signe de croix (la police n'a pas ✠) ;
     dans une rubrique, *mots* = mots latins, affichés en italique ;
     « \n » = retour à la ligne dans un même texte ;
     espaces ordinaires devant ; : ! ? (la page ajoute les espaces fines).

   Latin : fichier source, corrigé d'après le Missel de 1962 selon le tableau de
   SOURCES-MISSEL.md. Traduction : celle de l'utilisateur, révisée selon les
   critères de .claude/rules/missel.md (révisions dans SOURCES-MISSEL.md).
   ========================================================================= */

var MISSEL_ORDINAIRE = (function () {
  'use strict';

  /* Formes de messe */
  var TOUTES = ['basse', 'chantee', 'solennelle'];
  var CHANTEES = ['chantee', 'solennelle'];

  /* Qui répond au prêtre aux prières au bas de l'autel et au Kyrie */
  var REPONDANT = { basse: 'servant', chantee: 'servant', solennelle: ['diacre', 'sous_diacre'] };
  /* Qui répond aux saluts chantés (Dominus vobiscum) */
  var REPONSE_CHANTEE = { basse: 'servant', chantee: 'choeur', solennelle: 'choeur' };
  /* Prières que le prêtre dit avec les servants ou les ministres, ou pendant que le chœur chante */
  var VOIX_PRIERES = { basse: 'haute', chantee: 'basse', solennelle: 'basse' };
  /* Saluts et intonations : chantés, sauf à la messe basse */
  var VOIX_CHANT = { basse: 'haute', chantee: 'chante', solennelle: 'chante' };

  return [

    /* ===================== AVANT LA MESSE ===================== */

    {
      id: 'ordinaire-aspersion',
      jour: 'aspersion',
      section: 'Avant la messe',
      la: 'Aspérsio aquæ benedíctæ',
      fr: 'Aspersion',
      elements: [
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Le dimanche, avant la messe principale, le célébrant, revêtu de la chape de la couleur du jour, fait l’aspersion de l’eau bénite.',
          lien: { href: 'ceremonial.html', texte: 'aspersion décrite dans le Cérémonial' } },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'À genoux au bas de l’autel, il entonne l’antienne ; le chœur la continue. Il asperge l’autel, lui-même et ses ministres, puis le clergé et le peuple, pendant que le chœur chante l’antienne et le psaume.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Hors du temps pascal :' },
        { id: 'asperges-me', type: 'texte', jour: 'asperges-me', qui: 'choeur', formes: CHANTEES, voix: 'chante',
          la: 'Aspérges me, Dómine, hyssópo, et mundábor : lavábis me, et super nivem dealbábor.',
          fr: 'Vous m’aspergerez, Seigneur, avec l’hysope, et je serai purifié ; vous me laverez, et je deviendrai plus blanc que la neige.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'miserere-asperges', type: 'texte', jour: 'asperges-me', qui: 'choeur', formes: CHANTEES, voix: 'chante',
          la: 'Miserére mei, Deus, secúndum magnam misericórdiam tuam.',
          fr: 'Ayez pitié de moi, ô Dieu, selon votre grande miséricorde.',
          niveau: 'rubrique', origine_texte: 'claude', note: 'Ps 50, 3.' },
        { id: 'gloria-patri-asperges', type: 'texte', jour: ['asperges-me', 'hors-passion'], qui: 'choeur', formes: CHANTEES, voix: 'chante',
          la: 'Glória Patri, et Fílio, et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper : et in sǽcula sæculórum. Amen.',
          fr: 'Gloire au Père et au Fils, et au Saint-Esprit. Comme il était au commencement, maintenant et toujours, et dans les siècles des siècles. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique', jour: 'asperges-me',
          fr_jour: 'On reprend l’antienne *Aspérges me*.',
          fr: 'On reprend l’antienne *Aspérges me*. Au temps de la Passion, le *Glória Patri* est omis et l’antienne est reprise aussitôt après le psaume. Le dimanche des Rameaux, l’aspersion n’a pas lieu.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Au temps pascal, du dimanche de Pâques à la Pentecôte inclusivement, on chante à la place :' },
        { id: 'vidi-aquam', type: 'texte', jour: 'vidi-aquam', qui: 'choeur', formes: CHANTEES, voix: 'chante',
          la: 'Vidi aquam egrediéntem de templo, a látere dextro, allelúia : et omnes, ad quos pervénit aqua ista, salvi facti sunt, et dicent : allelúia, allelúia.',
          fr: 'J’ai vu l’eau sortir du temple, du côté droit, alléluia ; et tous ceux à qui cette eau est parvenue ont été sauvés, et ils diront : alléluia, alléluia.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'confitemini-vidi', type: 'texte', jour: 'vidi-aquam', qui: 'choeur', formes: CHANTEES, voix: 'chante',
          la: 'Confitémini Dómino, quóniam bonus : quóniam in sǽculum misericórdia eius.',
          fr: 'Louez le Seigneur, car il est bon, car sa miséricorde est éternelle.',
          niveau: 'rubrique', origine_texte: 'claude', note: 'Ps 117, 1.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique', jour: 'vidi-aquam',
          fr_jour: 'Puis *Glória Patri*, et l’on reprend l’antienne *Vidi aquam*.',
          fr: 'Puis *Glória Patri*, comme ci-dessus, et l’on reprend l’antienne *Vidi aquam*.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Revenu au bas de l’autel, le célébrant chante les versets suivants ; au temps pascal, il ajoute *allelúia* au premier verset et à sa réponse.' },
        { id: 'ostende-nobis-aspersion', type: 'texte', qui: 'pretre', signe: 'versicule', formes: CHANTEES, voix: 'chante',
          la: 'Osténde nobis, Dómine, misericórdiam tuam.',
          fr: 'Montrez-nous, Seigneur, votre miséricorde.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'et-salutare-aspersion', type: 'texte', qui: 'choeur', signe: 'repons', formes: CHANTEES, voix: 'chante',
          la: 'Et salutáre tuum da nobis.',
          fr: 'Et accordez-nous votre salut.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'domine-exaudi-aspersion', type: 'texte', qui: 'pretre', signe: 'versicule', formes: CHANTEES, voix: 'chante',
          la: 'Dómine, exáudi oratiónem meam.',
          fr: 'Seigneur, exaucez ma prière.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'et-clamor-aspersion', type: 'texte', qui: 'choeur', signe: 'repons', formes: CHANTEES, voix: 'chante',
          la: 'Et clamor meus ad te véniat.',
          fr: 'Et que mon cri parvienne jusqu’à vous.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'dominus-vobiscum-aspersion', type: 'texte', qui: 'pretre', signe: 'versicule', formes: CHANTEES, voix: 'chante',
          la: 'Dóminus vobíscum.',
          fr: 'Le Seigneur soit avec vous.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'et-cum-spiritu-aspersion', type: 'texte', qui: 'choeur', signe: 'repons', formes: CHANTEES, voix: 'chante',
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'exaudi-nos', type: 'texte', qui: 'pretre', formes: CHANTEES, voix: 'chante',
          la: 'Orémus.\nExáudi nos, Dómine, sancte Pater, omnípotens ætérne Deus : et míttere dignéris sanctum Ángelum tuum de cælis ; qui custódiat, fóveat, prótegat, vísitet atque deféndat omnes habitántes in hoc habitáculo. Per Christum Dóminum nostrum.',
          fr: 'Prions.\nExaucez-nous, Seigneur, Père saint, Dieu tout-puissant et éternel, et daignez envoyer du ciel votre saint Ange, pour qu’il garde, soutienne, protège, visite et défende tous ceux qui demeurent en cette maison. Par le Christ notre Seigneur.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'amen-aspersion', type: 'texte', qui: 'choeur', signe: 'repons', formes: CHANTEES, voix: 'chante',
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Le célébrant quitte la chape, prend le manipule et la chasuble, et commence la messe.' }
      ]
    },

    /* =================== MESSE DES CATÉCHUMÈNES =================== */

    {
      id: 'ordinaire-prieres-bas-autel',
      section: 'Messe des catéchumènes',
      la: 'Preces ad gradus altáris',
      fr: 'Prières au bas de l’autel',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Au bas des degrés, le prêtre fait la révérence à l’autel, puis se signe en disant :',
          lien: { href: 'ceremonial.html', texte: 'gestes détaillés dans le Cérémonial' } },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Pendant ces prières, le chœur chante l’introït.' },
        { id: 'in-nomine', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'In nómine Patris, et Fílii, + et Spíritus Sancti. Amen.',
          fr: 'Au nom du Père et du Fils, + et du Saint-Esprit. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'introibo-1', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Introíbo ad altáre Dei.',
          fr: 'J’irai vers l’autel de Dieu.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'ad-deum-1', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Ad Deum qui lætíficat iuventútem meam.',
          fr: 'Vers Dieu qui réjouit ma jeunesse.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-iudica-me',
      jour: 'psaume-42',
      section: 'Messe des catéchumènes',
      la: 'Iúdica me',
      fr: 'Psaume 42',
      reference: 'Ps 42',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Ce psaume est omis aux messes du temps, du dimanche de la Passion au Jeudi saint, et aux messes des défunts : on passe alors à *Adiutórium nostrum*.' },
        { id: 'iudica-1', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Iúdica me, Deus, et discérne causam meam de gente non sancta : ab hómine iníquo, et dolóso érue me.',
          fr: 'Jugez-moi, ô Dieu, et séparez ma cause de celle d’une nation impie : de l’homme injuste et trompeur délivrez-moi.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'iudica-2', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Quia tu es, Deus, fortitúdo mea : quare me repulísti, et quare tristis incédo, dum afflígit me inimícus ?',
          fr: 'Car vous êtes ma force, ô Dieu : pourquoi m’avez-vous rejeté et pourquoi m’en vais-je triste lorsque l’ennemi m’afflige ?',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'iudica-3', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Emítte lucem tuam, et veritátem tuam : ipsa me deduxérunt, et adduxérunt in montem sanctum tuum, et in tabernácula tua.',
          fr: 'Envoyez votre lumière et votre vérité : ce sont elles qui m’ont guidé et conduit jusqu’à votre montagne sainte et jusqu’à vos tabernacles.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'iudica-4', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Et introíbo ad altáre Dei : ad Deum qui lætíficat iuventútem meam.',
          fr: 'Et j’irai vers l’autel de Dieu, vers Dieu qui réjouit ma jeunesse.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'iudica-5', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Confitébor tibi in cíthara, Deus, Deus meus : quare tristis es, ánima mea, et quare contúrbas me ?',
          fr: 'Je vous louerai avec la cithare, ô Dieu, mon Dieu. Pourquoi es-tu triste, mon âme, et pourquoi me troubles-tu ?',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'iudica-6', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Spera in Deo, quóniam adhuc confitébor illi : salutáre vultus mei, et Deus meus.',
          fr: 'Espère en Dieu, car je le louerai encore, Lui, le Salut de ma face et mon Dieu.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'iudica-gloria-patri', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Glória Patri, et Fílio, et Spirítui Sancto.',
          fr: 'Gloire au Père et au Fils, et au Saint-Esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'iudica-sicut-erat', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Sicut erat in princípio, et nunc, et semper : et in sǽcula sæculórum. Amen.',
          fr: 'Comme il était au commencement, maintenant et toujours, et dans les siècles des siècles. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'introibo-2', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Introíbo ad altáre Dei.',
          fr: 'J’irai vers l’autel de Dieu.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'ad-deum-2', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Ad Deum qui lætíficat iuventútem meam.',
          fr: 'Vers Dieu qui réjouit ma jeunesse.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-confiteor',
      section: 'Messe des catéchumènes',
      la: 'Confíteor',
      fr: 'Confession',
      elements: [
        { id: 'adiutorium', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Adiutórium + nostrum in nómine Dómini.',
          fr: 'Notre secours + est dans le Nom du Seigneur.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'qui-fecit', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Qui fecit cælum et terram.',
          fr: 'Qui a fait le ciel et la terre.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Profondément incliné, le prêtre dit le *Confíteor* ; il se frappe trois fois la poitrine à *mea culpa*.' },
        { id: 'confiteor-pretre', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Confíteor Deo omnipoténti, beátæ Maríæ semper Vírgini, beáto Michaéli Archángelo, beáto Ioánni Baptístæ, sanctis Apóstolis Petro et Paulo, ómnibus Sanctis, et vobis, fratres : quia peccávi nimis cogitatióne, verbo et ópere :\nmea culpa, mea culpa, mea máxima culpa.\nÍdeo precor beátam Maríam semper Vírginem, beátum Michaélem Archángelum, beátum Ioánnem Baptístam, sanctos Apóstolos Petrum et Paulum, omnes Sanctos, et vos, fratres, oráre pro me ad Dóminum Deum nostrum.',
          fr: 'Je confesse à Dieu tout-puissant, à la bienheureuse Marie toujours Vierge, à saint Michel archange, à saint Jean-Baptiste, aux saints apôtres Pierre et Paul, à tous les saints, et à vous, mes frères, que j’ai beaucoup péché, par pensées, par paroles et par actions :\nC’est ma faute, c’est ma faute, c’est ma très grande faute.\nC’est pourquoi je supplie la bienheureuse Marie toujours Vierge, saint Michel archange, saint Jean-Baptiste, les saints apôtres Pierre et Paul, tous les saints et vous, mes frères, de prier pour moi le Seigneur notre Dieu.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'misereatur-tui', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Misereátur tui omnípotens Deus, et, dimíssis peccátis tuis, perdúcat te ad vitam ætérnam.',
          fr: 'Que le Dieu tout-puissant vous fasse miséricorde, qu’il vous pardonne vos péchés et vous conduise à la vie éternelle.',
          niveau: 'rubrique', origine_texte: 'source',
          note: 'Dit par le servant (à la messe solennelle, par le diacre et le sous-diacre).' },
        { id: 'amen-misereatur-tui', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: ['basse', 'chantee'], niveau: 'rubrique',
          fr: 'Le servant, incliné, dit à son tour le *Confíteor*, tourné vers le prêtre à *tibi, pater* et *te, pater*.' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr: 'Le diacre et le sous-diacre, inclinés, disent à leur tour le *Confíteor*, tournés vers le célébrant à *tibi, pater* et *te, pater*.' },
        { id: 'confiteor-servant', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Confíteor Deo omnipoténti, beátæ Maríæ semper Vírgini, beáto Michaéli Archángelo, beáto Ioánni Baptístæ, sanctis Apóstolis Petro et Paulo, ómnibus Sanctis, et tibi, pater : quia peccávi nimis cogitatióne, verbo et ópere :\nmea culpa, mea culpa, mea máxima culpa.\nÍdeo precor beátam Maríam semper Vírginem, beátum Michaélem Archángelum, beátum Ioánnem Baptístam, sanctos Apóstolos Petrum et Paulum, omnes Sanctos, et te, pater, oráre pro me ad Dóminum Deum nostrum.',
          fr: 'Je confesse à Dieu tout-puissant, à la bienheureuse Marie toujours Vierge, à saint Michel archange, à saint Jean-Baptiste, aux saints apôtres Pierre et Paul, à tous les saints, et à vous, mon Père, que j’ai beaucoup péché, par pensées, par paroles et par actions :\nC’est ma faute, c’est ma faute, c’est ma très grande faute.\nC’est pourquoi je supplie la bienheureuse Marie toujours Vierge, saint Michel archange, saint Jean-Baptiste, les saints apôtres Pierre et Paul, tous les saints et vous, mon Père, de prier pour moi le Seigneur notre Dieu.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'misereatur-vestri', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Misereátur vestri omnípotens Deus, et, dimíssis peccátis vestris, perdúcat vos ad vitam ætérnam.',
          fr: 'Que le Dieu tout-puissant vous fasse miséricorde, qu’il vous pardonne vos péchés et vous conduise à la vie éternelle.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'amen-misereatur-vestri', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'indulgentiam', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Indulgéntiam, + absolutiónem, et remissiónem peccatórum nostrórum tríbuat nobis omnípotens et miséricors Dóminus.',
          fr: 'Que le Seigneur tout-puissant et miséricordieux nous accorde + le pardon, l’absolution et la rémission de nos péchés.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'amen-indulgentiam', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-deus-tu-conversus',
      section: 'Messe des catéchumènes',
      la: 'Deus, tu convérsus',
      fr: 'Versets',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Légèrement incliné, le prêtre poursuit :' },
        { id: 'deus-tu-conversus', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Deus, tu convérsus vivificábis nos.',
          fr: 'Ô Dieu, vous vous tournerez vers nous et vous nous rendrez la vie.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'et-plebs-tua', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Et plebs tua lætábitur in te.',
          fr: 'Et votre peuple se réjouira en vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'ostende-nobis', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Osténde nobis, Dómine, misericórdiam tuam.',
          fr: 'Montrez-nous, Seigneur, votre miséricorde.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-salutare', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Et salutáre tuum da nobis.',
          fr: 'Et accordez-nous votre salut.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'domine-exaudi', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Dómine, exáudi oratiónem meam.',
          fr: 'Seigneur, exaucez ma prière.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-clamor', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Et clamor meus ad te véniat.',
          fr: 'Et que mon cri parvienne jusqu’à vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'dominus-vobiscum-1', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Dóminus vobíscum.',
          fr: 'Le Seigneur soit avec vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-cum-spiritu-1', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'oremus-1', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Orémus.',
          fr: 'Prions.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-aufer-a-nobis',
      section: 'Messe des catéchumènes',
      la: 'Aufer a nobis',
      fr: 'Montée à l’autel',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre monte à l’autel en disant en secret :' },
        { id: 'aufer-a-nobis', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Aufer a nobis, quǽsumus, Dómine, iniquitátes nostras : ut ad Sancta sanctórum puris mereámur méntibus introíre. Per Christum Dóminum nostrum. Amen.',
          fr: 'Ôtez de nous, Seigneur, nous vous en prions, nos iniquités, afin que nous méritions d’entrer avec des âmes pures dans le Saint des saints. Par le Christ notre Seigneur. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Incliné, les mains jointes posées sur l’autel, il dit la prière suivante et baise l’autel à *quorum relíquiæ hic sunt*.' },
        { id: 'oramus-te', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Orámus te, Dómine, per mérita Sanctórum tuórum, quorum relíquiæ hic sunt, et ómnium Sanctórum : ut indulgére dignéris ómnia peccáta mea. Amen.',
          fr: 'Nous vous prions, Seigneur, par les mérites de vos saints dont les reliques sont ici, et de tous les saints, de daigner me pardonner tous mes péchés. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique', jour: 'hors-defunts',
          fr: 'Le prêtre impose l’encens et le bénit, puis encense l’autel. L’encens est prescrit à la messe solennelle et permis à la messe chantée.',
          lien: { href: 'ceremonial.html', texte: 'encensement décrit dans le Cérémonial' } },
        { id: 'benedicite-pater', type: 'texte', jour: 'hors-defunts', qui: 'diacre', formes: ['solennelle'], voix: 'basse',
          la: 'Benedícite, pater reverénde.',
          fr: 'Bénissez, mon révérend père.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'ab-illo-introit', type: 'texte', jour: 'hors-defunts', qui: 'pretre', formes: CHANTEES, voix: 'basse',
          la: 'Ab illo bene+dicáris, in cuius honóre cremáberis. Amen.',
          fr: 'Soyez + béni par celui en l’honneur de qui vous allez être brûlé. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'claude' }
      ]
    },

    {
      id: 'ordinaire-introit',
      section: 'Messe des catéchumènes',
      la: 'Intróitus',
      fr: 'Introït',
      elements: [
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr_defunts: 'Au coin de l’Épître, le prêtre lit l’introït à voix haute ; au début, sans se signer, il trace un signe de croix au-dessus du missel.',
          fr: 'Au coin de l’Épître, le prêtre lit l’introït à voix haute en se signant au début.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr_defunts: 'Le prêtre lit l’introït au coin de l’Épître ; au début, sans se signer, il trace un signe de croix au-dessus du missel. Le chœur l’a chanté pendant les prières au bas de l’autel.',
          fr: 'Après l’encensement, le prêtre lit l’introït au coin de l’Épître, en se signant au début ; le chœur l’a chanté pendant les prières au bas de l’autel.' },
        { type: 'propre', qui: 'pretre', formes: TOUTES, fr: 'Introït du jour' }
      ]
    },

    {
      id: 'ordinaire-kyrie',
      section: 'Messe des catéchumènes',
      la: 'Kýrie',
      fr: 'Kyrie',
      elements: [
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Au milieu de l’autel, le prêtre dit le Kyrie en alternance avec le servant.' },
        { type: 'rubrique', formes: ['chantee'], niveau: 'rubrique',
          fr: 'Le chœur chante le Kyrie. Au coin de l’Épître, le prêtre le dit à voix basse avec les servants.' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr: 'Le chœur chante le Kyrie. Au coin de l’Épître, le célébrant le dit à voix basse avec le diacre et le sous-diacre.' },
        { id: 'kyrie-1', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Kýrie, eléison.', fr: 'Seigneur, ayez pitié.', niveau: 'rubrique', origine_texte: 'source' },
        { id: 'kyrie-2', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Kýrie, eléison.', fr: 'Seigneur, ayez pitié.', niveau: 'rubrique', origine_texte: 'source' },
        { id: 'kyrie-3', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Kýrie, eléison.', fr: 'Seigneur, ayez pitié.', niveau: 'rubrique', origine_texte: 'source' },
        { id: 'kyrie-4', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Christe, eléison.', fr: 'Christ, ayez pitié.', niveau: 'rubrique', origine_texte: 'source' },
        { id: 'kyrie-5', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Christe, eléison.', fr: 'Christ, ayez pitié.', niveau: 'rubrique', origine_texte: 'source' },
        { id: 'kyrie-6', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Christe, eléison.', fr: 'Christ, ayez pitié.', niveau: 'rubrique', origine_texte: 'source' },
        { id: 'kyrie-7', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Kýrie, eléison.', fr: 'Seigneur, ayez pitié.', niveau: 'rubrique', origine_texte: 'source' },
        { id: 'kyrie-8', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Kýrie, eléison.', fr: 'Seigneur, ayez pitié.', niveau: 'rubrique', origine_texte: 'source' },
        { id: 'kyrie-9', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Kýrie, eléison.', fr: 'Seigneur, ayez pitié.', niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-gloria',
      jour: 'gloria',
      section: 'Messe des catéchumènes',
      la: 'Glória in excélsis',
      fr: 'Gloria',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Le Gloria est dit aux messes que l’Ordo indique ; sinon, on passe à la collecte.' },
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Au milieu de l’autel, le prêtre étend, élève et joint les mains, et dit :' },
        { type: 'rubrique', formes: ['chantee'], niveau: 'rubrique',
          fr: 'Au milieu de l’autel, le prêtre entonne *Glória in excélsis Deo* ; le chœur continue. Le prêtre achève le Gloria à voix basse.' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr: 'Au milieu de l’autel, le prêtre entonne *Glória in excélsis Deo* ; le chœur continue. Le prêtre achève le Gloria à voix basse avec ses ministres.' },
        { id: 'gloria-1', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Glória in excélsis Deo.',
          fr: 'Gloire à Dieu au plus haut des Cieux.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'gloria-2', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Et in terra pax homínibus bonæ voluntátis. Laudámus te. Benedícimus te. Adorámus te. Glorificámus te.',
          fr: 'Et sur la terre paix aux hommes de bonne volonté. Nous vous louons, nous vous bénissons, nous vous adorons, nous vous glorifions.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'gloria-3', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Grátias ágimus tibi propter magnam glóriam tuam. Dómine Deus, Rex cæléstis, Deus Pater omnípotens.',
          fr: 'Nous vous rendons grâces à cause de votre grande gloire. Seigneur Dieu, Roi du ciel, Dieu le Père tout-puissant.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'gloria-4', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Dómine Fili unigénite, Iesu Christe. Dómine Deus, Agnus Dei, Fílius Patris.',
          fr: 'Seigneur Fils Unique, Jésus-Christ. Seigneur Dieu, Agneau de Dieu, Fils du Père.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'gloria-5', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Qui tollis peccáta mundi, miserére nobis. Qui tollis peccáta mundi, súscipe deprecatiónem nostram. Qui sedes ad déxteram Patris, miserére nobis.',
          fr: 'Vous qui effacez les péchés du monde, ayez pitié de nous. Vous qui effacez les péchés du monde, recevez notre prière. Vous qui êtes assis à la droite du Père, ayez pitié de nous.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'gloria-6', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Quóniam tu solus Sanctus. Tu solus Dóminus. Tu solus Altíssimus, Iesu Christe. Cum Sancto Spíritu, + in glória Dei Patris. Amen.',
          fr: 'Car vous seul êtes Saint, vous seul êtes Seigneur, vous seul êtes le Très-Haut, Jésus-Christ, avec le Saint-Esprit, + dans la gloire de Dieu le Père. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-collecte',
      section: 'Messe des catéchumènes',
      la: 'Collécta',
      fr: 'Collecte',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'sans-lecons',
          fr: 'Le prêtre baise l’autel et se tourne vers le peuple.' },
        { id: 'dominus-vobiscum-2', type: 'texte', jour: 'sans-lecons', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Dóminus vobíscum.',
          fr: 'Le Seigneur soit avec vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-cum-spiritu-2', type: 'texte', jour: 'sans-lecons', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'sans-lecons',
          fr: 'Au coin de l’Épître, le prêtre dit :' },
        { id: 'oremus-2', type: 'texte', jour: 'sans-lecons', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Orémus.',
          fr: 'Prions.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'propre', qui: 'pretre', formes: TOUTES, fr: 'Collecte du jour' },
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'À la fin de la collecte, le servant répond *Amen*.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'À la fin de la collecte, le chœur répond *Amen*.' }
      ]
    },

    {
      id: 'ordinaire-epitre',
      section: 'Messe des catéchumènes',
      la: 'Epístola',
      fr: 'Épître',
      elements: [
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Le prêtre lit l’épître au coin de l’Épître.' },
        { type: 'rubrique', formes: ['chantee'], niveau: 'rubrique',
          fr: 'Un lecteur peut chanter l’épître ; sinon le prêtre la chante, ou la lit sans chant. Le célébrant ne lit pas lui-même ce qu’un autre chante.' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr: 'Le sous-diacre chante l’épître ; le célébrant l’écoute, assis, et ne la lit pas.' },
        { type: 'propre', qui: { basse: 'pretre', chantee: 'pretre', solennelle: 'sous_diacre' }, formes: TOUTES, fr: 'Épître du jour' },
        { id: 'deo-gratias-epitre', type: 'texte', qui: 'servant', signe: 'repons', formes: ['basse'], voix: 'haute',
          la: 'Deo grátias.',
          fr: 'Nous rendons grâces à Dieu.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-graduel',
      section: 'Messe des catéchumènes',
      la: 'Graduále, Allelúia, Tractus',
      fr: 'Graduel, Alléluia ou Trait',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Selon le temps : graduel et alléluia ; graduel et trait, de la Septuagésime à Pâques ; deux alléluias au temps pascal. Quelques messes ajoutent une séquence.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Le chœur les chante ; le prêtre les lit au coin de l’Épître.' },
        { type: 'propre', qui: 'pretre', formes: TOUTES, fr: 'Graduel du jour' },
        { type: 'propre', qui: 'pretre', formes: TOUTES, fr: 'Alléluia du jour' },
        { type: 'propre', qui: 'pretre', formes: TOUTES, fr: 'Trait du jour' }
      ]
    },

    {
      id: 'ordinaire-munda-cor',
      section: 'Messe des catéchumènes',
      la: 'Munda cor meum',
      fr: 'Munda cor meum',
      elements: [
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Le servant porte le missel au côté de l’Évangile. Au milieu de l’autel, profondément incliné, le prêtre dit en secret :' },
        { type: 'rubrique', formes: ['chantee'], niveau: 'rubrique',
          fr_defunts: 'Le missel est porté au côté de l’Évangile. Au milieu de l’autel, profondément incliné, le prêtre dit en secret :',
          fr: 'Le missel est porté au côté de l’Évangile. S’il y a l’encens, le prêtre l’impose et le bénit. Puis, au milieu de l’autel, profondément incliné, il dit en secret :' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr_defunts: 'Le diacre pose le livre des évangiles sur l’autel puis, à genoux sur le bord du marchepied, dit en secret :',
          fr: 'Le célébrant impose et bénit l’encens. Le diacre pose le livre des évangiles sur l’autel puis, à genoux sur le bord du marchepied, dit en secret :' },
        { id: 'ab-illo-evangile', type: 'texte', jour: 'hors-defunts', qui: 'pretre', formes: CHANTEES, voix: 'basse',
          la: 'Ab illo bene+dicáris, in cuius honóre cremáberis. Amen.',
          fr: 'Soyez + béni par celui en l’honneur de qui vous allez être brûlé. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'munda-cor', type: 'texte', qui: { basse: 'pretre', chantee: 'pretre', solennelle: 'diacre' }, formes: TOUTES, voix: 'secret',
          la: 'Munda cor meum, ac lábia mea, omnípotens Deus, qui lábia Isaíæ Prophétæ cálculo mundásti igníto : ita me tua grata miseratióne dignáre mundáre, ut sanctum Evangélium tuum digne váleam nuntiáre. Per Christum Dóminum nostrum. Amen.',
          fr: 'Purifiez mon cœur et mes lèvres, Dieu tout-puissant, qui avez purifié les lèvres du prophète Isaïe avec un charbon ardent : daignez, par votre gracieuse miséricorde, me purifier de même, afin que je puisse annoncer dignement votre saint Évangile. Par le Christ notre Seigneur. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'iube-domine', type: 'texte', jour: 'hors-defunts', qui: 'pretre', formes: ['basse', 'chantee'], voix: 'secret',
          la: 'Iube, Dómine, benedícere. Dóminus sit in corde meo, et in lábiis meis : ut digne et competénter annúntiem Evangélium suum. Amen.',
          fr: 'Seigneur, veuillez me bénir. Que le Seigneur soit dans mon cœur et sur mes lèvres, afin que j’annonce dignement et convenablement son Évangile. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique', jour: 'hors-defunts',
          fr: 'Le diacre prend le livre, s’agenouille devant le célébrant et demande sa bénédiction :' },
        { id: 'iube-domne', type: 'texte', jour: 'hors-defunts', qui: 'diacre', formes: ['solennelle'], voix: 'basse',
          la: 'Iube, domne, benedícere.',
          fr: 'Veuillez, mon père, me bénir.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'dominus-sit-in-corde-tuo', type: 'texte', jour: 'hors-defunts', qui: 'pretre', formes: ['solennelle'], voix: 'basse',
          la: 'Dóminus sit in corde tuo, et in lábiis tuis : ut digne et competénter annúnties Evangélium suum : In nómine Patris, et Fílii, + et Spíritus Sancti. Amen.',
          fr: 'Que le Seigneur soit dans votre cœur et sur vos lèvres, afin que vous annonciez dignement et convenablement son Évangile : au nom du Père et du Fils, + et du Saint-Esprit. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'claude' }
      ]
    },

    {
      id: 'ordinaire-evangile',
      section: 'Messe des catéchumènes',
      la: 'Evangélium',
      fr: 'Évangile',
      elements: [
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Au côté de l’Évangile, les mains jointes, le prêtre dit :' },
        { type: 'rubrique', formes: ['chantee'], niveau: 'rubrique',
          fr_defunts: 'Au côté de l’Évangile, le prêtre chante l’évangile, sans encens.',
          fr: 'Au côté de l’Évangile, le prêtre chante l’évangile ; s’il y a l’encens, il encense d’abord le livre.' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr_defunts: 'Le diacre chante l’évangile au lieu prévu, sans flambeaux ni encens, le sous-diacre tenant le livre entre les acolytes. Le célébrant se tient au coin de l’Épître, tourné vers le diacre.',
          fr: 'Le diacre chante l’évangile au lieu prévu, le sous-diacre tenant le livre, entre les acolytes ; il encense d’abord le livre. Le célébrant se tient au coin de l’Épître, tourné vers le diacre.',
          lien: { href: 'ceremonial.html', texte: 'procession décrite dans le Cérémonial' } },
        { id: 'dominus-vobiscum-evangile', type: 'texte', jour: 'hors-recit-passion', qui: { basse: 'pretre', chantee: 'pretre', solennelle: 'diacre' }, signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Dóminus vobíscum.',
          fr: 'Le Seigneur soit avec vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-cum-spiritu-evangile', type: 'texte', jour: 'hors-recit-passion', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'hors-recit-passion',
          fr: 'Celui qui lit l’évangile trace du pouce une croix sur le livre, puis sur son front, sa bouche et sa poitrine ; les assistants se signent de même.' },
        { id: 'sequentia', type: 'texte', jour: 'hors-recit-passion', qui: { basse: 'pretre', chantee: 'pretre', solennelle: 'diacre' }, signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Sequéntia + sancti Evangélii secúndum N.',
          fr: 'Suite + du saint Évangile selon saint N.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'gloria-tibi', type: 'texte', jour: 'hors-recit-passion', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Glória tibi, Dómine.',
          fr: 'Gloire à vous, Seigneur.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'propre', qui: { basse: 'pretre', chantee: 'pretre', solennelle: 'diacre' }, formes: TOUTES, fr: 'Évangile du jour' },
        { id: 'laus-tibi', type: 'texte', jour: 'hors-recit-passion', qui: { basse: 'servant', chantee: 'servant', solennelle: 'sous_diacre' }, signe: 'repons', formes: TOUTES, voix: 'haute',
          la: 'Laus tibi, Christe.',
          fr: 'Louange à vous, ô Christ.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'hors-defunts',
          fr: 'Le prêtre baise le livre et dit en secret :' },
        { id: 'per-evangelica', type: 'texte', jour: 'hors-defunts', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: 'secret',
          la: 'Per evangélica dicta deleántur nostra delícta.',
          fr: 'Que par les paroles de l’Évangile nos péchés soient effacés.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le sermon, s’il y en a un, se fait après l’évangile.' }
      ]
    },

    {
      id: 'ordinaire-credo',
      jour: 'credo',
      section: 'Messe des catéchumènes',
      la: 'Credo',
      fr: 'Credo',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Le Credo est dit aux messes que l’Ordo indique ; sinon, on passe à l’offertoire.' },
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Au milieu de l’autel, le prêtre étend, élève et joint les mains, et dit :' },
        { type: 'rubrique', formes: ['chantee'], niveau: 'rubrique',
          fr: 'Au milieu de l’autel, le prêtre entonne *Credo in unum Deum* ; le chœur continue. Le prêtre achève le Credo à voix basse, puis peut s’asseoir.' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr: 'Au milieu de l’autel, le prêtre entonne *Credo in unum Deum* ; le chœur continue. Le prêtre achève le Credo à voix basse avec ses ministres, puis peut s’asseoir.' },
        { id: 'credo-1', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Credo in unum Deum.',
          fr: 'Je crois en un seul Dieu.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'credo-2', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Patrem omnipoténtem, factórem cæli et terræ, visibílium ómnium, et invisibílium.',
          fr: 'Le Père tout-puissant, qui a fait le ciel et la terre, toutes les choses visibles et invisibles.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'credo-3', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Et in unum Dóminum Iesum Christum, Fílium Dei unigénitum. Et ex Patre natum ante ómnia sǽcula. Deum de Deo, lumen de lúmine, Deum verum de Deo vero. Génitum, non factum, consubstantiálem Patri : per quem ómnia facta sunt.',
          fr: 'Et en un seul Seigneur, Jésus-Christ, Fils unique de Dieu, né du Père avant tous les siècles ; Dieu de Dieu, lumière de lumière, vrai Dieu du vrai Dieu ; engendré et non pas fait, consubstantiel au Père, par qui tout a été fait.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'credo-4', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Qui propter nos hómines, et propter nostram salútem descéndit de cælis.',
          fr: 'Qui, pour nous autres hommes et pour notre salut, est descendu des cieux.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Ici on fléchit le genou.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Quand le chœur chante ces paroles, le célébrant, s’il est assis, se découvre et s’incline ; les assistants debout s’agenouillent.' },
        { id: 'credo-5', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Et incarnátus est de Spíritu Sancto ex María Vírgine : Et homo factus est.',
          fr: 'Et il s’est incarné, par l’opération du Saint-Esprit, dans le sein de la Vierge Marie, et il s’est fait homme.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'credo-6', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Crucifíxus étiam pro nobis : sub Póntio Piláto passus, et sepúltus est. Et resurréxit tértia die, secúndum Scriptúras. Et ascéndit in cælum : sedet ad déxteram Patris. Et íterum ventúrus est cum glória iudicáre vivos, et mórtuos : cuius regni non erit finis.',
          fr: 'Il a été crucifié aussi pour nous, il a souffert sous Ponce Pilate et il a été mis au tombeau. Il est ressuscité le troisième jour, selon les Écritures. Il est monté au ciel, il est assis à la droite du Père. Il viendra de nouveau avec gloire juger les vivants et les morts, et son règne n’aura point de fin.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'credo-7', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Et in Spíritum Sanctum, Dóminum, et vivificántem : qui ex Patre, Filióque procédit. Qui cum Patre, et Fílio simul adorátur, et conglorificátur : qui locútus est per Prophétas.',
          fr: 'Je crois au Saint-Esprit, qui est aussi Seigneur et qui donne la vie, qui procède du Père et du Fils ; qui est adoré et glorifié conjointement avec le Père et le Fils ; qui a parlé par les prophètes.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'credo-8', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Et unam sanctam cathólicam et apostólicam Ecclésiam. Confíteor unum baptísma in remissiónem peccatórum. Et exspécto resurrectiónem mortuórum. + Et vitam ventúri sǽculi. Amen.',
          fr: 'Je crois l’Église, une, sainte, catholique et apostolique. Je confesse un seul baptême pour la rémission des péchés, et j’attends la résurrection des morts, + et la vie du siècle à venir. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    /* ===================== MESSE DES FIDÈLES ===================== */

    {
      id: 'ordinaire-offertoire',
      section: 'Messe des fidèles',
      la: 'Offertórium',
      fr: 'Offertoire',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre baise l’autel et se tourne vers le peuple.' },
        { id: 'dominus-vobiscum-offertoire', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Dóminus vobíscum.',
          fr: 'Le Seigneur soit avec vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-cum-spiritu-offertoire', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'oremus-offertoire', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Orémus.',
          fr: 'Prions.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Au milieu de l’autel, le prêtre lit l’antienne d’offertoire.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Le chœur chante l’antienne d’offertoire ; le prêtre la lit au milieu de l’autel.' },
        { type: 'propre', qui: 'pretre', formes: TOUTES, fr: 'Offertoire du jour' }
      ]
    },

    {
      id: 'ordinaire-suscipe-sancte-pater',
      section: 'Messe des fidèles',
      la: 'Súscipe, sancte Pater',
      fr: 'Offrande de l’hostie',
      elements: [
        { type: 'rubrique', formes: ['basse', 'chantee'], niveau: 'rubrique',
          fr: 'Le prêtre découvre le calice, prend la patène avec l’hostie et l’offre en disant en secret :' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr: 'Le diacre présente au célébrant la patène avec l’hostie ; le célébrant l’offre en disant en secret :',
          lien: { href: 'ceremonial.html', texte: 'offertoire décrit dans le Cérémonial' } },
        { id: 'suscipe-sancte-pater', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Súscipe, sancte Pater, omnípotens ætérne Deus, hanc immaculátam hóstiam, quam ego indígnus fámulus tuus óffero tibi Deo meo vivo, et vero, pro innumerabílibus peccátis, et offensiónibus, et neglegéntiis meis, et pro ómnibus circumstántibus, sed et pro ómnibus fidélibus christiánis vivis atque defúnctis : ut mihi, et illis profíciat ad salútem in vitam ætérnam. Amen.',
          fr: 'Recevez, Père saint, Dieu éternel et tout-puissant, cette hostie sans tache, que moi, votre indigne serviteur, je vous offre à vous, mon Dieu vivant et vrai, pour mes innombrables péchés, offenses et négligences, pour tous ceux qui m’entourent, ainsi que pour tous les fidèles chrétiens vivants et morts, afin qu’elle serve à mon salut et au leur pour la vie éternelle. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-deus-qui-humanae',
      section: 'Messe des fidèles',
      la: 'Deus, qui humánæ substántiæ',
      fr: 'Mélange de l’eau et du vin',
      elements: [
        { type: 'rubrique', formes: ['basse', 'chantee'], niveau: 'rubrique',
          fr_jour: 'Au coin de l’Épître, le prêtre verse le vin et un peu d’eau dans le calice. Il bénit l’eau avant de la verser.',
          fr_defunts: 'Au coin de l’Épître, le prêtre verse le vin et un peu d’eau dans le calice, sans bénir l’eau.',
          fr: 'Au coin de l’Épître, le prêtre verse le vin et un peu d’eau dans le calice. Il bénit l’eau avant de la verser, sauf aux messes des défunts, où il dit la prière sans bénir l’eau.' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr_jour: 'Le diacre verse le vin dans le calice. Le sous-diacre présente l’eau et demande au célébrant de la bénir ; le célébrant la bénit, et le sous-diacre en verse un peu dans le calice.',
          fr_defunts: 'Le diacre verse le vin dans le calice. Le sous-diacre y verse un peu d’eau, qui n’est pas bénite.',
          fr: 'Le diacre verse le vin dans le calice. Le sous-diacre présente l’eau et demande au célébrant de la bénir ; le célébrant la bénit, sauf aux messes des défunts, et le sous-diacre en verse un peu dans le calice.' },
        { id: 'benedicite-pater-eau', type: 'texte', jour: 'hors-defunts', qui: 'sous_diacre', formes: ['solennelle'], voix: 'basse',
          la: 'Benedícite, pater reverénde.',
          fr: 'Bénissez, mon révérend père.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'deus-qui-humanae', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Deus, + qui humánæ substántiæ dignitátem mirabíliter condidísti, et mirabílius reformásti : da nobis per huius aquæ et vini mystérium, eius divinitátis esse consórtes, qui humanitátis nostræ fíeri dignátus est párticeps, Iesus Christus Fílius tuus Dóminus noster : Qui tecum vivit et regnat in unitáte Spíritus Sancti Deus : per ómnia sǽcula sæculórum. Amen.',
          fr: 'Ô Dieu, + qui avez admirablement fondé la dignité de la nature humaine et l’avez restaurée plus admirablement encore : donnez-nous, par le mystère de cette eau et de ce vin, d’avoir part à la divinité de celui qui a daigné partager notre humanité, Jésus-Christ, votre Fils, notre Seigneur, qui, étant Dieu, vit et règne avec vous dans l’unité du Saint-Esprit, dans tous les siècles des siècles. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    {
      id: 'ordinaire-offerimus-tibi',
      section: 'Messe des fidèles',
      la: 'Offérimus tibi',
      fr: 'Offrande du calice',
      elements: [
        { type: 'rubrique', formes: ['basse', 'chantee'], niveau: 'rubrique',
          fr: 'Au milieu de l’autel, le prêtre offre le calice en disant en secret :' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr: 'Le diacre présente le calice au célébrant et le soutient avec lui ; ils disent ensemble en secret :' },
        { id: 'offerimus-tibi', type: 'texte', qui: { basse: 'pretre', chantee: 'pretre', solennelle: ['pretre', 'diacre'] }, formes: TOUTES, voix: 'secret',
          la: 'Offérimus tibi, Dómine, cálicem salutáris, tuam deprecántes cleméntiam : ut in conspéctu divínæ maiestátis tuæ, pro nostra, et totíus mundi salúte cum odóre suavitátis ascéndat. Amen.',
          fr: 'Nous vous offrons, Seigneur, le calice du salut, implorant votre clémence : qu’il s’élève en odeur de suavité devant votre divine majesté, pour notre salut et celui du monde entier. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-in-spiritu-humilitatis',
      section: 'Messe des fidèles',
      la: 'In spíritu humilitátis',
      fr: 'In spiritu humilitatis',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Incliné, les mains jointes posées sur l’autel, le prêtre dit en secret :' },
        { id: 'in-spiritu-humilitatis', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'In spíritu humilitátis, et in ánimo contríto suscipiámur a te, Dómine : et sic fiat sacrifícium nostrum in conspéctu tuo hódie, ut pláceat tibi, Dómine Deus.',
          fr: 'En esprit d’humilité et le cœur contrit, puissions-nous être accueillis par vous, Seigneur : et que notre sacrifice ait lieu aujourd’hui devant vous de telle manière qu’il vous soit agréable, Seigneur Dieu.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-veni-sanctificator',
      section: 'Messe des fidèles',
      la: 'Veni, sanctificátor',
      fr: 'Veni, sanctificator',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre se redresse, lève les yeux et les mains, puis bénit l’hostie et le calice en disant en secret :' },
        { id: 'veni-sanctificator', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Veni, sanctificátor omnípotens ætérne Deus : et béne+dic hoc sacrifícium, tuo sancto nómini præparátum.',
          fr: 'Venez, Sanctificateur, Dieu éternel et tout-puissant, et bénissez + ce sacrifice préparé pour la gloire de votre saint Nom.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-encensement',
      section: 'Messe des fidèles',
      la: 'Incensátio',
      fr: 'Encensement',
      elements: [
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'L’encens est prescrit à la messe solennelle et permis à la messe chantée ; sans encens, on passe au *Lavábo*. Le prêtre impose l’encens.',
          lien: { href: 'ceremonial.html', texte: 'encensement décrit dans le Cérémonial' } },
        { id: 'benedicite-pater-offertoire', type: 'texte', qui: 'diacre', formes: ['solennelle'], voix: 'basse',
          la: 'Benedícite, pater reverénde.',
          fr: 'Bénissez, mon révérend père.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Il bénit l’encens en disant :' },
        { id: 'per-intercessionem', type: 'texte', qui: 'pretre', formes: CHANTEES, voix: 'basse',
          la: 'Per intercessiónem beáti Michaélis Archángeli, stantis a dextris altáris incénsi, et ómnium electórum suórum, incénsum istud dignétur Dóminus bene+dícere, et in odórem suavitátis accípere. Per Christum Dóminum nostrum. Amen.',
          fr: 'Par l’intercession de l’archange saint Michel, qui se tient à la droite de l’autel de l’encens, et par l’intercession de tous ses élus, que le Seigneur daigne + bénir cet encens et le recevoir en odeur de suavité. Par le Christ notre Seigneur. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Il encense l’hostie et le calice en disant :' },
        { id: 'incensum-istud', type: 'texte', qui: 'pretre', formes: CHANTEES, voix: 'secret',
          la: 'Incénsum istud a te benedíctum, ascéndat ad te, Dómine : et descéndat super nos misericórdia tua.',
          fr: 'Que cet encens béni par vous, Seigneur, monte vers vous, et que descende sur nous votre miséricorde.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Il encense l’autel en disant :' },
        { id: 'dirigatur', type: 'texte', qui: 'pretre', formes: CHANTEES, voix: 'secret',
          la: 'Dirigátur, Dómine, orátio mea, sicut incénsum, in conspéctu tuo : elevátio mánuum meárum sacrifícium vespertínum. Pone, Dómine, custódiam ori meo, et óstium circumstántiæ lábiis meis : ut non declínet cor meum in verba malítiæ, ad excusándas excusatiónes in peccátis.',
          fr: 'Seigneur, que ma prière s’élève comme l’encens en votre présence ; que mes mains levées soient comme le sacrifice du soir. Placez, Seigneur, une garde à ma bouche et une barrière autour de mes lèvres ; afin que mon cœur ne se porte pas à des paroles mauvaises pour chercher des excuses au péché.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Il rend l’encensoir en disant :' },
        { id: 'accendat', type: 'texte', qui: 'pretre', formes: CHANTEES, voix: 'secret',
          la: 'Accéndat in nobis Dóminus ignem sui amóris, et flammam ætérnæ caritátis. Amen.',
          fr: 'Que le Seigneur allume en nous le feu de son amour et la flamme de l’éternelle charité. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr_defunts: 'Seul le célébrant est ensuite encensé.',
          fr: 'Le célébrant est ensuite encensé, puis le clergé, les ministres et le peuple.' }
      ]
    },

    {
      id: 'ordinaire-lavabo',
      section: 'Messe des fidèles',
      la: 'Lavábo',
      fr: 'Lavabo',
      reference: 'Ps 25, 6-12',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Au coin de l’Épître, le prêtre se lave l’extrémité des doigts en disant en secret :' },
        { id: 'lavabo', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Lavábo inter innocéntes manus meas : et circúmdabo altáre tuum, Dómine : Ut áudiam vocem laudis, et enárrem univérsa mirabília tua. Dómine, diléxi decórem domus tuæ, et locum habitatiónis glóriæ tuæ. Ne perdas cum ímpiis, Deus, ánimam meam, et cum viris sánguinum vitam meam : In quorum mánibus iniquitátes sunt : déxtera eórum repléta est munéribus. Ego autem in innocéntia mea ingréssus sum : rédime me, et miserére mei. Pes meus stetit in dirécto : in ecclésiis benedícam te, Dómine.',
          fr: 'Je laverai mes mains parmi les innocents, et j’entourerai votre autel, Seigneur, pour entendre la voix de la louange, et raconter toutes vos merveilles. Seigneur, j’aime la beauté de votre maison, et le lieu du séjour de votre gloire. Dieu, ne perdez pas mon âme avec les impies, ni ma vie avec les hommes de sang. Leurs mains commettent l’iniquité, et leur droite est comblée de présents. Pour moi, je marche dans l’innocence : rachetez-moi et ayez pitié de moi. Mon pied s’est tenu dans le droit chemin : je vous bénirai, Seigneur, dans les assemblées.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Le *Glória Patri* est omis aux messes des défunts et aux messes du temps, du dimanche de la Passion au Jeudi saint.' },
        { id: 'lavabo-gloria-patri', type: 'texte', jour: 'psaume-42', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Glória Patri, et Fílio, et Spirítui Sancto. Sicut erat in princípio, et nunc, et semper : et in sǽcula sæculórum. Amen.',
          fr: 'Gloire au Père et au Fils, et au Saint-Esprit. Comme il était au commencement, maintenant et toujours, et dans les siècles des siècles. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    {
      id: 'ordinaire-suscipe-sancta-trinitas',
      section: 'Messe des fidèles',
      la: 'Súscipe, sancta Trínitas',
      fr: 'Suscipe, sancta Trinitas',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Au milieu de l’autel, légèrement incliné, les mains jointes posées sur l’autel, le prêtre dit en secret :' },
        { id: 'suscipe-sancta-trinitas', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Súscipe, sancta Trínitas, hanc oblatiónem, quam tibi offérimus ob memóriam passiónis, resurrectiónis, et ascensiónis Iesu Christi Dómini nostri : et in honórem beátæ Maríæ semper Vírginis, et beáti Ioánnis Baptístæ, et sanctórum Apostolórum Petri et Páuli, et istórum, et ómnium Sanctórum : ut illis profíciat ad honórem, nobis autem ad salútem : et illi pro nobis intercédere dignéntur in cælis, quorum memóriam ágimus in terris. Per eúndem Christum Dóminum nostrum. Amen.',
          fr: 'Recevez, Trinité Sainte, cette offrande que nous vous présentons en mémoire de la Passion, de la Résurrection et de l’Ascension de Jésus-Christ notre Seigneur ; et en l’honneur de la bienheureuse Marie toujours Vierge, de saint Jean-Baptiste, des saints apôtres Pierre et Paul, de ceux-ci et de tous vos saints : qu’elle serve à leur honneur et à notre salut ; et qu’ils daignent intercéder au ciel pour nous qui faisons mémoire d’eux sur la terre. Par le même Christ notre Seigneur. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    {
      id: 'ordinaire-orate-fratres',
      section: 'Messe des fidèles',
      la: 'Oráte, fratres',
      fr: 'Orate, fratres',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre baise l’autel, se tourne vers le peuple et dit *Oráte, fratres* en élevant un peu la voix, puis achève la phrase en secret en se retournant vers l’autel.' },
        { id: 'orate-fratres', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'haute',
          la: 'Oráte, fratres : ut meum ac vestrum sacrifícium acceptábile fiat apud Deum Patrem omnipoténtem.',
          fr: 'Priez, mes frères, afin que mon sacrifice, qui est aussi le vôtre, soit agréé par Dieu le Père tout-puissant.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'suscipiat', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Suscípiat Dóminus sacrifícium de mánibus tuis ad láudem, et glóriam nóminis sui, ad utilitátem quoque nostram, totiúsque Ecclésiæ suæ sanctæ.',
          fr: 'Que le Seigneur reçoive de vos mains le sacrifice, à la louange et à la gloire de son nom, et aussi pour notre bien et celui de toute sa sainte Église.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'amen-suscipiat', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: 'basse',
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-secrete',
      section: 'Messe des fidèles',
      la: 'Secréta',
      fr: 'Secrète',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Au milieu de l’autel, les mains étendues, le prêtre dit en secret la secrète, et les autres s’il y en a. Il conclut la dernière à voix haute par *Per ómnia sǽcula sæculórum*, qui ouvre la préface.' },
        { type: 'propre', qui: 'pretre', formes: TOUTES, fr: 'Secrète du jour' }
      ]
    },

    {
      id: 'ordinaire-preface',
      section: 'Messe des fidèles',
      la: 'Præfátio',
      fr: 'Préface',
      elements: [
        { id: 'per-omnia-preface', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Per ómnia sǽcula sæculórum.',
          fr: 'Dans tous les siècles des siècles.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'amen-preface', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'dominus-vobiscum-preface', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Dóminus vobíscum.',
          fr: 'Le Seigneur soit avec vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-cum-spiritu-preface', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre élève les mains à *Sursum corda*.' },
        { id: 'sursum-corda', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Sursum corda.',
          fr: 'Élevons nos cœurs.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'habemus-ad-dominum', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Habémus ad Dóminum.',
          fr: 'Ils sont tournés vers le Seigneur.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il joint les mains et, à *Deo nostro*, lève les yeux puis incline la tête.' },
        { id: 'gratias-agamus', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Grátias agámus Dómino Deo nostro.',
          fr: 'Rendons grâces au Seigneur notre Dieu.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'dignum-et-iustum', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Dignum et iustum est.',
          fr: 'Cela est digne et juste.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Les mains élevées et étendues, le prêtre dit la préface que l’Ordo indique pour le jour.',
          fr_jour: 'Les mains élevées et étendues, le prêtre dit la préface.' }
        /* Le texte des préfaces vient de MISSEL_PREFACES (prefaces.js) :
           js/missel.js les affiche à la suite de cette partie. */
      ]
    },

    {
      id: 'ordinaire-sanctus',
      section: 'Messe des fidèles',
      la: 'Sanctus',
      fr: 'Sanctus',
      elements: [
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Les mains jointes, incliné, le prêtre dit le Sanctus ; il se redresse et se signe à *Benedíctus*.' },
        { type: 'rubrique', formes: ['chantee'], niveau: 'rubrique',
          fr: 'Le chœur chante le Sanctus. Le prêtre, incliné, le dit à voix basse ; il se redresse et se signe à *Benedíctus*.' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr: 'Le chœur chante le Sanctus. Le prêtre, incliné, le dit à voix basse avec ses ministres ; il se redresse et se signe à *Benedíctus*.' },
        { id: 'sanctus', type: 'texte', qui: { basse: 'pretre', chantee: 'pretre', solennelle: ['pretre', 'diacre', 'sous_diacre'] }, formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Sanctus, Sanctus, Sanctus Dóminus Deus Sábaoth. Pleni sunt cæli et terra glória tua. Hosánna in excélsis. Benedíctus + qui venit in nómine Dómini. Hosánna in excélsis.',
          fr: 'Saint, Saint, Saint est le Seigneur, Dieu des armées. Les cieux et la terre sont pleins de votre gloire. Hosanna au plus haut des cieux. Béni soit + celui qui vient au Nom du Seigneur. Hosanna au plus haut des cieux.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    /* =========================== CANON =========================== */

    {
      id: 'ordinaire-te-igitur',
      section: 'Canon',
      la: 'Te ígitur',
      fr: 'Te igitur',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le Canon se dit tout entier en secret. Le prêtre lève les yeux et les mains, puis, profondément incliné, les mains jointes posées sur l’autel, commence :' },
        { id: 'te-igitur', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Te ígitur, clementíssime Pater, per Iesum Christum Fílium tuum Dóminum nostrum, súpplices rogámus, ac pétimus, uti accépta hábeas, et benedícas hæc + dona, hæc + múnera, hæc + sancta sacrifícia illibáta,',
          fr: 'Nous vous prions donc avec une humble instance, Père très clément, et nous vous demandons, par Jésus-Christ, votre Fils, notre Seigneur, d’avoir pour agréables et de bénir ces + dons, ces + présents, ces + sacrifices saints et sans tache.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il baise l’autel avant *uti accépta hábeas* et trace trois croix sur l’hostie et le calice ; puis, les mains étendues, il poursuit.' },
        { id: 'in-primis', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'in primis, quæ tibi offérimus pro Ecclésia tua sancta cathólica : quam pacificáre, custodíre, adunáre, et régere dignéris toto orbe terrárum : una cum fámulo tuo Papa nostro N. et Antístite nostro N. et ómnibus orthodóxis, atque cathólicæ, et apostólicæ fídei cultóribus.',
          fr: 'Tout d’abord, nous vous les offrons pour votre sainte Église catholique : daignez lui donner la paix, la protéger, la réunir et la gouverner par toute la terre ; et en même temps pour votre serviteur notre Pape N., notre évêque N., et tous les orthodoxes, ainsi que ceux qui professent la foi catholique et apostolique.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    {
      id: 'ordinaire-memento-vivants',
      section: 'Canon',
      la: 'Meménto, Dómine',
      fr: 'Mémento des vivants',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Les mains jointes, le prêtre prie un moment pour ceux qu’il veut recommander, puis poursuit, les mains étendues.' },
        { id: 'memento-vivants', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Meménto, Dómine, famulórum, famularúmque tuárum N. et N. et ómnium circumstántium, quorum tibi fides cógnita est, et nota devótio, pro quibus tibi offérimus : vel qui tibi ófferunt hoc sacrifícium laudis, pro se, suísque ómnibus : pro redemptióne animárum suárum, pro spe salútis, et incolumitátis suæ : tibíque reddunt vota sua ætérno Deo, vivo et vero.',
          fr: 'Souvenez-vous, Seigneur, de vos serviteurs et de vos servantes N. et N., et de tous ceux qui nous entourent, dont vous connaissez la foi et la dévotion. Nous vous offrons pour eux, ou ils vous offrent eux-mêmes ce sacrifice de louange, pour eux et pour tous les leurs, pour la rédemption de leurs âmes, dans l’espérance de leur salut et de leur sauvegarde ; et ils vous rendent leurs vœux, à vous, Dieu éternel, vivant et vrai.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    {
      id: 'ordinaire-communicantes',
      section: 'Canon',
      la: 'Communicántes',
      fr: 'Communicantes',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Certains jours ont un *Communicántes* propre, donné dans le propre de la messe ; l’Ordo indique s’il y a lieu. Sinon, le prêtre dit :' },
        { id: 'communicantes', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Communicántes, et memóriam venerántes, in primis gloriósæ semper Vírginis Maríæ, Genetrícis Dei et Dómini nostri Iesu Christi : sed et beáti Ioseph eiúsdem Vírginis Sponsi, et beatórum Apostolórum ac Mártyrum tuórum, Petri et Páuli, Andréæ, Iacóbi, Ioánnis, Thómæ, Iacóbi, Philíppi, Bartholomǽi, Matthǽi, Simónis et Thaddǽi : Lini, Cleti, Cleméntis, Xysti, Cornélii, Cypriáni, Lauréntii, Chrysógoni, Ioánnis et Páuli, Cosmæ et Damiáni : et ómnium Sanctórum tuórum ; quorum méritis, precibúsque concédas, ut in ómnibus protectiónis tuæ muniámur auxílio. Per eúndem Christum Dóminum nostrum. Amen.',
          fr: 'Unis dans une même communion, nous vénérons d’abord la mémoire de la glorieuse Marie toujours Vierge, Mère de notre Dieu et Seigneur Jésus-Christ, puis celle du bienheureux Joseph, époux de la même Vierge, de vos bienheureux apôtres et martyrs, Pierre et Paul, André, Jacques, Jean, Thomas, Jacques, Philippe, Barthélemy, Matthieu, Simon et Jude, Lin, Clet, Clément, Sixte, Corneille, Cyprien, Laurent, Chrysogone, Jean et Paul, Côme et Damien, et de tous vos saints. À leurs prières et par leurs mérites, accordez-nous d’être fortifiés en toute occasion par le secours de votre protection. Par le même Christ notre Seigneur. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true,
          note: 'Saint Joseph figure au Canon depuis le décret du 13 novembre 1962.' }
      ]
    },

    {
      id: 'ordinaire-hanc-igitur',
      section: 'Canon',
      la: 'Hanc ígitur',
      fr: 'Hanc igitur',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr_jour: 'Le prêtre étend les mains au-dessus de l’hostie et du calice.',
          fr: 'Le prêtre étend les mains au-dessus de l’hostie et du calice. Quelques jours ont un *Hanc ígitur* propre, donné dans le propre de la messe.' },
        { id: 'hanc-igitur', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Hanc ígitur oblatiónem servitútis nostræ, sed et cunctæ famíliæ tuæ, quǽsumus, Dómine, ut placátus accípias : diésque nostros in tua pace dispónas, atque ab ætérna damnatióne nos éripi, et in electórum tuórum iúbeas grege numerári. Per Christum Dóminum nostrum. Amen.',
          fr: 'Cette oblation donc de notre ministère, mais aussi de votre famille entière, nous vous prions, Seigneur, de l’accepter avec bienveillance, de disposer nos jours dans votre paix, et d’ordonner que nous soyons arrachés à la damnation éternelle et comptés dans la troupe de vos élus. Par le Christ notre Seigneur. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-quam-oblationem',
      section: 'Canon',
      la: 'Quam oblatiónem',
      fr: 'Quam oblationem',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre trace trois croix sur l’hostie et le calice ensemble, puis une sur l’hostie et une sur le calice.' },
        { id: 'quam-oblationem', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Quam oblatiónem tu, Deus, in ómnibus, quǽsumus, bene+díctam, adscríp+tam, ra+tam, rationábilem, acceptabilémque fácere dignéris : ut nobis Cor+pus, et San+guis fiat dilectíssimi Fílii tui, Dómini nostri Iesu Christi.',
          fr: 'Cette oblation, ô Dieu, nous vous en prions, daignez la rendre en tout point + bénie, + approuvée, + ratifiée, digne et agréable : afin qu’elle devienne pour nous le + Corps et le + Sang de votre Fils bien-aimé, notre Seigneur Jésus-Christ.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-consecration-hostie',
      section: 'Canon',
      la: 'Qui prídie',
      fr: 'Consécration de l’hostie',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre prend l’hostie, lève les yeux, s’incline et bénit l’hostie aux mots indiqués.' },
        { id: 'qui-pridie', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Qui prídie, quam paterétur, accépit panem in sanctas, ac venerábiles manus suas, et elevátis óculis in cælum ad te Deum Patrem suum omnipoténtem, tibi grátias agens, bene+díxit, fregit, dedítque discípulis suis, dicens : Accípite, et manducáte ex hoc omnes.',
          fr: 'La veille du jour où il a souffert, il a pris du pain dans ses mains saintes et vénérables et, les yeux levés au ciel vers vous, Dieu son Père tout-puissant, vous rendant grâces, l’a + béni, rompu et donné à ses disciples, en disant : Prenez et mangez tous de ceci :',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Incliné, les coudes appuyés sur l’autel, le prêtre prononce distinctement, en secret, les paroles de la consécration :' },
        { id: 'consecration-hostie-paroles', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'HOC EST ENIM CORPUS MEUM.',
          fr: 'CAR CECI EST MON CORPS.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il adore par une génuflexion, élève l’hostie pour la montrer au peuple, la dépose sur le corporal et fait de nouveau la génuflexion.',
          lien: { href: 'ceremonial.html', texte: 'élévation décrite dans le Cérémonial' } }
      ]
    },

    {
      id: 'ordinaire-consecration-calice',
      section: 'Canon',
      la: 'Símili modo',
      fr: 'Consécration du calice',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre découvre le calice, le prend des deux mains, s’incline et le bénit au mot indiqué.' },
        { id: 'simili-modo', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Símili modo póstquam cenátum est, accípiens et hunc præclárum Cálicem in sanctas ac venerábiles manus suas : item tibi grátias agens, bene+díxit, dedítque discípulis suis, dicens : Accípite, et bíbite ex eo omnes.',
          fr: 'De même, après le repas, prenant aussi ce très glorieux calice dans ses mains saintes et vénérables, vous rendant grâces encore, il l’a + béni et donné à ses disciples, en disant : Prenez, et buvez-en tous :',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Tenant le calice un peu élevé, il prononce distinctement, en secret, les paroles de la consécration :' },
        { id: 'consecration-calice-paroles', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'HIC EST ENIM CALIX SÁNGUINIS MEI, NOVI ET ÆTÉRNI TESTAMÉNTI : MYSTÉRIUM FÍDEI : QUI PRO VOBIS ET PRO MULTIS EFFUNDÉTUR IN REMISSIÓNEM PECCATÓRUM.',
          fr: 'CAR CECI EST LE CALICE DE MON SANG, DU TESTAMENT NOUVEAU ET ÉTERNEL, MYSTÈRE DE LA FOI, LEQUEL SERA VERSÉ POUR VOUS ET POUR BEAUCOUP EN RÉMISSION DES PÉCHÉS.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'haec-quotiescumque', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Hæc quotiescúmque fecéritis, in mei memóriam faciétis.',
          fr: 'Toutes les fois que vous ferez ces choses, vous les ferez en mémoire de moi.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il adore par une génuflexion, élève le calice pour le montrer au peuple, le dépose, le couvre et fait de nouveau la génuflexion.',
          lien: { href: 'ceremonial.html', texte: 'élévation décrite dans le Cérémonial' } }
      ]
    },

    {
      id: 'ordinaire-unde-et-memores',
      section: 'Canon',
      la: 'Unde et mémores',
      fr: 'Unde et memores',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Les mains étendues, le prêtre poursuit ; il trace trois croix sur l’hostie et le calice ensemble, puis une sur l’hostie et une sur le calice.' },
        { id: 'unde-et-memores', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Unde et mémores, Dómine, nos servi tui, sed et plebs tua sancta, eiúsdem Christi Fílii tui Dómini nostri tam beátæ passiónis, nec non et ab ínferis resurrectiónis, sed et in cælos gloriósæ ascensiónis : offérimus præcláræ maiestáti tuæ de tuis donis, ac datis, hóstiam + puram, hóstiam + sanctam, hóstiam + immaculátam, Panem + sanctum vitæ ætérnæ, et Cálicem + salútis perpétuæ.',
          fr: 'C’est pourquoi, Seigneur, nous vos serviteurs, et aussi votre peuple saint, en mémoire de la bienheureuse Passion de votre Fils Jésus-Christ notre Seigneur, de sa Résurrection des enfers et aussi de sa glorieuse Ascension dans les cieux, nous présentons à votre sublime majesté cette offrande venant des biens que vous nous avez donnés : la victime + pure, la victime + sainte, la victime + immaculée, le Pain + sacré de la vie éternelle et le Calice + de l’éternel salut.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-supra-quae',
      section: 'Canon',
      la: 'Supra quæ',
      fr: 'Supra quæ',
      elements: [
        { id: 'supra-quae', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Supra quæ propítio ac seréno vultu respícere dignéris : et accépta habére, sícuti accépta habére dignátus es múnera púeri tui iusti Abel, et sacrifícium Patriárchæ nostri Ábrahæ : et quod tibi óbtulit summus sacérdos tuus Melchísedech, sanctum sacrifícium, immaculátam hóstiam.',
          fr: 'Sur ces offrandes daignez jeter un regard favorable et serein, et les avoir pour agréables, comme vous avez daigné avoir pour agréables les présents de votre serviteur Abel le Juste, le sacrifice de notre patriarche Abraham, et celui que vous offrit votre grand prêtre Melchisédech, sacrifice saint, victime immaculée.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    {
      id: 'ordinaire-supplices',
      section: 'Canon',
      la: 'Súpplices te rogámus',
      fr: 'Supplices',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Profondément incliné, les mains jointes posées sur l’autel, le prêtre dit cette prière ; il baise l’autel à *ex hac altáris participatióne*, se redresse, bénit l’hostie et le calice, puis se signe.' },
        { id: 'supplices', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Súpplices te rogámus, omnípotens Deus : iube hæc perférri per manus sancti Ángeli tui in sublíme altáre tuum, in conspéctu divínæ maiestátis tuæ : ut quotquot ex hac altáris participatióne sacrosánctum Fílii tui Cor+pus, et Sán+guinem sumpsérimus, omni benedictióne + cælésti et grátia repleámur. Per eúndem Christum Dóminum nostrum. Amen.',
          fr: 'Suppliants, nous vous en prions, Dieu tout-puissant : ordonnez que ces offrandes soient portées par les mains de votre saint Ange sur votre sublime autel, en présence de votre majesté divine ; afin que, nous tous qui recevrons par cette participation de l’autel le + Corps et le + Sang très saints de votre Fils, nous soyons comblés de toute bénédiction + céleste et de toute grâce. Par le même Christ notre Seigneur. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    {
      id: 'ordinaire-memento-defunts',
      section: 'Canon',
      la: 'Meménto étiam',
      fr: 'Mémento des défunts',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Les mains étendues, le prêtre dit :' },
        { id: 'memento-defunts', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Meménto étiam, Dómine, famulórum famularúmque tuárum N. et N., qui nos præcessérunt cum signo fídei, et dórmiunt in somno pacis.',
          fr: 'Souvenez-vous aussi, Seigneur, de vos serviteurs et de vos servantes N. et N., qui nous ont précédés avec le signe de la foi, et qui dorment du sommeil de la paix.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Les mains jointes, il prie un moment pour les défunts qu’il veut recommander, puis poursuit, les mains étendues.' },
        { id: 'ipsis-domine', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Ipsis, Dómine, et ómnibus in Christo quiescéntibus, locum refrigérii, lucis et pacis, ut indúlgeas deprecámur. Per eúndem Christum Dóminum nostrum. Amen.',
          fr: 'À eux, Seigneur, et à tous ceux qui reposent dans le Christ, nous vous supplions d’accorder le lieu du rafraîchissement, de la lumière et de la paix. Par le même Christ notre Seigneur. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-nobis-quoque',
      section: 'Canon',
      la: 'Nobis quoque peccatóribus',
      fr: 'Nobis quoque',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre se frappe la poitrine en disant à voix un peu élevée *Nobis quoque peccatóribus*, puis poursuit en secret, les mains étendues.' },
        { id: 'nobis-quoque', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Nobis quoque peccatóribus fámulis tuis, de multitúdine miseratiónum tuárum sperántibus, partem áliquam, et societátem donáre dignéris, cum tuis sanctis Apóstolis et Martýribus : cum Ioánne, Stéphano, Matthía, Bárnaba, Ignátio, Alexándro, Marcellíno, Petro, Felicitáte, Perpétua, Ágatha, Lúcia, Agnéte, Cæcília, Anastásia et ómnibus Sanctis tuis : intra quorum nos consórtium, non æstimátor mériti, sed véniæ, quǽsumus, largítor admítte. Per Christum Dóminum nostrum.',
          fr: 'À nous aussi, pécheurs, vos serviteurs, qui espérons en l’abondance de vos miséricordes, daignez accorder quelque participation à la société de vos saints apôtres et martyrs, avec Jean, Étienne, Mathias, Barnabé, Ignace, Alexandre, Marcellin, Pierre, Félicité, Perpétue, Agathe, Lucie, Agnès, Cécile, Anastasie, et avec tous vos saints ; vous qui donnez largement et ne regardez pas au mérite, mais au pardon, nous vous en prions, admettez-nous dans leur compagnie. Par le Christ notre Seigneur.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    {
      id: 'ordinaire-per-quem',
      section: 'Canon',
      la: 'Per quem hæc ómnia',
      fr: 'Per quem',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre trace trois croix sur l’hostie et le calice ensemble.' },
        { id: 'per-quem', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Per quem hæc ómnia, Dómine, semper bona creas, sanctí+ficas, viví+ficas, bene+dícis, et præstas nobis.',
          fr: 'Par lui, Seigneur, vous ne cessez de créer tous ces biens, de les + sanctifier, de les + vivifier, de les + bénir et de nous les donner.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-per-ipsum',
      section: 'Canon',
      la: 'Per ipsum',
      fr: 'Per ipsum',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre découvre le calice et fait la génuflexion. Tenant l’hostie, il trace trois croix sur le calice et deux entre le calice et lui-même, puis élève un peu l’hostie et le calice ensemble.',
          lien: { href: 'ceremonial.html', texte: 'petite élévation décrite dans le Cérémonial' } },
        { id: 'per-ipsum', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Per ip+sum, et cum ip+so, et in ip+so, est tibi Deo Patri + omnipoténti, in unitáte Spíritus + Sancti, omnis honor, et glória.',
          fr: 'Par + lui, et avec + lui, et en + lui, est à vous, Dieu le Père + tout-puissant, en l’unité du Saint + Esprit, tout honneur et toute gloire.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il dépose l’hostie et le calice, couvre le calice, fait la génuflexion et conclut le Canon à voix haute.' },
        { id: 'per-omnia-canon', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Per ómnia sǽcula sæculórum.',
          fr: 'Dans tous les siècles des siècles.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'amen-canon', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    /* ========================= COMMUNION ========================= */

    {
      id: 'ordinaire-pater',
      section: 'Communion',
      la: 'Pater noster',
      fr: 'Pater',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Les mains jointes, le prêtre dit à voix haute l’invitatoire ; il étend les mains au *Pater noster*.' },
        { id: 'praeceptis', type: 'texte', qui: 'pretre', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Orémus : Præcéptis salutáribus móniti, et divína institutióne formáti, audémus dícere :',
          fr: 'Prions. Instruits par des préceptes salutaires et formés par l’enseignement divin, nous osons dire :',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'pater-noster', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Pater noster, qui es in cælis : Sanctificétur nomen tuum : Advéniat regnum tuum : Fiat volúntas tua, sicut in cælo, et in terra. Panem nostrum quotidiánum da nobis hódie : Et dimítte nobis débita nostra, sicut et nos dimíttimus debitóribus nostris. Et ne nos indúcas in tentatiónem.',
          fr: 'Notre Père, qui êtes aux cieux, que votre Nom soit sanctifié, que votre règne arrive, que votre volonté soit faite, sur la terre comme au ciel. Donnez-nous aujourd’hui notre pain de chaque jour, pardonnez-nous nos offenses, comme nous pardonnons à ceux qui nous ont offensés, et ne nous laissez pas succomber à la tentation.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'sed-libera-nos', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Sed líbera nos a malo.',
          fr: 'Mais délivrez-nous du mal.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'amen-pater', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'claude',
          note: 'Dit en secret par le prêtre, avant le *Líbera nos*.' }
      ]
    },

    {
      id: 'ordinaire-libera-nos',
      section: 'Communion',
      la: 'Líbera nos',
      fr: 'Libera nos',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre prend la patène et poursuit en secret ; à *da propítius pacem*, il se signe avec la patène, la baise et la glisse sous l’hostie.' },
        { id: 'libera-nos', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Líbera nos, quǽsumus, Dómine, ab ómnibus malis, prætéritis, præséntibus, et futúris ; et intercedénte beáta, et gloriósa semper Vírgine Dei Genetríce María, cum beátis Apóstolis tuis Petro et Páulo, atque Andréa et ómnibus Sanctis, + da propítius pacem in diébus nostris : ut ope misericórdiæ tuæ adiúti, et a peccáto simus semper líberi, et ab omni perturbatióne secúri.',
          fr: 'Délivrez-nous, Seigneur, nous vous en prions, de tous les maux passés, présents et à venir ; et par l’intercession de la bienheureuse et glorieuse Marie toujours Vierge, Mère de Dieu, avec vos bienheureux apôtres Pierre et Paul, André, et tous les saints, + donnez-nous, dans votre bonté, la paix en nos jours, afin qu’aidés par le secours de votre miséricorde, nous soyons toujours libres du péché et à l’abri de tout trouble.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il découvre le calice, fait la génuflexion et rompt l’hostie au-dessus du calice en disant :' },
        { id: 'per-eundem-libera', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Per eúndem Dóminum nostrum Iesum Christum Fílium tuum. Qui tecum vivit et regnat in unitáte Spíritus Sancti Deus.',
          fr: 'Par le même Jésus-Christ, votre Fils, notre Seigneur, qui, étant Dieu, vit et règne avec vous dans l’unité du Saint-Esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'per-omnia-libera', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Per ómnia sǽcula sæculórum.',
          fr: 'Dans tous les siècles des siècles.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'amen-libera', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Avec la parcelle, il trace trois croix sur le calice en disant :' },
        { id: 'pax-domini', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Pax + Dómini sit + semper vobís + cum.',
          fr: 'Que la paix + du Seigneur soit + toujours avec + vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-cum-spiritu-pax', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-haec-commixtio',
      section: 'Communion',
      la: 'Hæc commíxtio',
      fr: 'Hæc commixtio',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre met la parcelle dans le calice en disant en secret :' },
        { id: 'haec-commixtio', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Hæc commíxtio, et consecrátio Córporis et Sánguinis Dómini nostri Iesu Christi, fiat accipiéntibus nobis in vitam ætérnam. Amen.',
          fr: 'Que ce mélange et cette consécration du Corps et du Sang de notre Seigneur Jésus-Christ, que nous allons recevoir, nous servent pour la vie éternelle. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true }
      ]
    },

    {
      id: 'ordinaire-agnus-dei',
      section: 'Communion',
      la: 'Agnus Dei',
      fr: 'Agnus Dei',
      elements: [
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr_defunts: 'Le prêtre couvre le calice, fait la génuflexion et, incliné, dit à voix haute l’Agnus Dei, sans se frapper la poitrine.',
          fr: 'Le prêtre couvre le calice, fait la génuflexion et, incliné, dit à voix haute l’Agnus Dei ; il se frappe la poitrine à *miserére nobis* et à *dona nobis pacem*.' },
        { type: 'rubrique', formes: ['chantee'], niveau: 'rubrique',
          fr_defunts: 'Le chœur chante l’Agnus Dei. Le prêtre, incliné, le dit à voix basse, sans se frapper la poitrine.',
          fr: 'Le chœur chante l’Agnus Dei. Le prêtre, incliné, le dit à voix basse, en se frappant la poitrine à *miserére nobis* et à *dona nobis pacem*.' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique',
          fr_defunts: 'Le chœur chante l’Agnus Dei. Le prêtre, incliné, le dit à voix basse avec ses ministres, sans se frapper la poitrine.',
          fr: 'Le chœur chante l’Agnus Dei. Le prêtre, incliné, le dit à voix basse avec ses ministres, en se frappant la poitrine à *miserére nobis* et à *dona nobis pacem*.' },
        { id: 'agnus-dei', type: 'texte', jour: 'hors-defunts', qui: { basse: 'pretre', chantee: 'pretre', solennelle: ['pretre', 'diacre', 'sous_diacre'] }, formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Agnus Dei, qui tollis peccáta mundi : miserére nobis.\nAgnus Dei, qui tollis peccáta mundi : miserére nobis.\nAgnus Dei, qui tollis peccáta mundi : dona nobis pacem.',
          fr: 'Agneau de Dieu, qui effacez les péchés du monde : ayez pitié de nous.\nAgneau de Dieu, qui effacez les péchés du monde : ayez pitié de nous.\nAgneau de Dieu, qui effacez les péchés du monde : donnez-nous la paix.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Aux messes des défunts, on dit à la place, sans se frapper la poitrine :' },
        { id: 'agnus-dei-defunts', type: 'texte', jour: 'defunts', qui: { basse: 'pretre', chantee: 'pretre', solennelle: ['pretre', 'diacre', 'sous_diacre'] }, formes: TOUTES, voix: VOIX_PRIERES,
          la: 'Agnus Dei, qui tollis peccáta mundi : dona eis réquiem.\nAgnus Dei, qui tollis peccáta mundi : dona eis réquiem.\nAgnus Dei, qui tollis peccáta mundi : dona eis réquiem sempitérnam.',
          fr: 'Agneau de Dieu, qui effacez les péchés du monde : donnez-leur le repos.\nAgneau de Dieu, qui effacez les péchés du monde : donnez-leur le repos.\nAgneau de Dieu, qui effacez les péchés du monde : donnez-leur le repos éternel.',
          niveau: 'rubrique', origine_texte: 'claude' }
      ]
    },

    {
      id: 'ordinaire-prieres-communion',
      section: 'Communion',
      la: 'Oratiónes ante Communiónem',
      fr: 'Prières avant la communion',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr_jour: 'Incliné, les mains jointes posées sur l’autel, les yeux fixés sur l’hostie, le prêtre dit en secret les trois prières suivantes.',
          fr_defunts: 'Incliné, les mains jointes posées sur l’autel, les yeux fixés sur l’hostie, le prêtre dit en secret les deux prières suivantes.',
          fr: 'Incliné, les mains jointes posées sur l’autel, les yeux fixés sur l’hostie, le prêtre dit en secret les trois prières suivantes. La première est omise aux messes des défunts.' },
        { id: 'domine-qui-dixisti', type: 'texte', jour: 'hors-defunts', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Dómine Iesu Christe, qui dixísti Apóstolis tuis : Pacem relínquo vobis, pacem meam do vobis : ne respícias peccáta mea, sed fidem Ecclésiæ tuæ : eámque secúndum voluntátem tuam pacificáre et coadunáre dignéris : Qui vivis et regnas Deus per ómnia sǽcula sæculórum. Amen.',
          fr: 'Seigneur Jésus-Christ, qui avez dit à vos apôtres : Je vous laisse la paix, je vous donne ma paix, ne regardez pas mes péchés, mais la foi de votre Église ; et daignez, conformément à votre volonté, lui donner la paix et l’unité. Vous qui, étant Dieu, vivez et régnez dans tous les siècles des siècles. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique', jour: 'hors-defunts',
          fr: 'Le célébrant baise l’autel et donne la paix au diacre, qui la transmet au sous-diacre ; celui-ci la porte au chœur.',
          lien: { href: 'ceremonial.html', texte: 'baiser de paix décrit dans le Cérémonial' } },
        { id: 'pax-tecum', type: 'texte', jour: 'hors-defunts', qui: 'pretre', signe: 'versicule', formes: ['solennelle'], voix: 'basse',
          la: 'Pax tecum.',
          fr: 'La paix soit avec vous.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'et-cum-spiritu-pax-tecum', type: 'texte', jour: 'hors-defunts', qui: 'diacre', signe: 'repons', formes: ['solennelle'], voix: 'basse',
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'domine-fili-dei', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Dómine Iesu Christe, Fili Dei vivi, qui ex voluntáte Patris, cooperánte Spíritu Sancto, per mortem tuam mundum vivificásti : líbera me per hoc sacrosánctum Corpus et Sánguinem tuum ab ómnibus iniquitátibus meis, et univérsis malis : et fac me tuis semper inhærére mandátis, et a te numquam separári permíttas : Qui cum eódem Deo Patre et Spíritu Sancto vivis et regnas Deus in sǽcula sæculórum. Amen.',
          fr: 'Seigneur Jésus-Christ, Fils du Dieu vivant, qui, selon la volonté du Père et avec la coopération du Saint-Esprit, avez donné la vie au monde par votre mort, délivrez-moi par ce Corps et ce Sang très saints de toutes mes iniquités et de tous les maux ; faites que je m’attache toujours à vos commandements, et ne permettez pas que je sois jamais séparé de vous. Vous qui, étant Dieu, vivez et régnez avec le même Dieu le Père et le Saint-Esprit, dans les siècles des siècles. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'perceptio', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Percéptio Córporis tui, Dómine Iesu Christe, quod ego indígnus súmere præsúmo, non mihi provéniat in iudícium et condemnatiónem : sed pro tua pietáte prosit mihi ad tutaméntum mentis et córporis, et ad medélam percipiéndam : Qui vivis et regnas cum Deo Patre in unitáte Spíritus Sancti Deus, per ómnia sǽcula sæculórum. Amen.',
          fr: 'Que la réception de votre corps, que j’ose prendre, tout indigne que je suis, Seigneur Jésus-Christ, n’entraîne pour moi ni jugement ni condamnation ; mais que, par votre bonté, elle serve de soutien et de remède à mon âme et à mon corps. Vous qui, étant Dieu, vivez et régnez avec Dieu le Père dans l’unité du Saint-Esprit, dans tous les siècles des siècles. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-communion-pretre',
      section: 'Communion',
      la: 'Commúnio sacerdótis',
      fr: 'Communion du prêtre',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre fait la génuflexion et prend l’hostie en disant :' },
        { id: 'panem-caelestem', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Panem cæléstem accípiam, et nomen Dómini invocábo.',
          fr: 'Je prendrai le Pain du ciel, et j’invoquerai le Nom du Seigneur.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Un peu incliné, il se frappe trois fois la poitrine en disant trois fois, en élevant un peu la voix aux quatre premiers mots et en achevant en secret :' },
        { id: 'domine-non-sum-dignus-pretre', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Dómine, non sum dignus, ut intres sub tectum meum : sed tantum dic verbo, et sanábitur ánima mea.',
          fr: 'Seigneur, je ne suis pas digne que vous entriez sous mon toit, mais dites seulement une parole et mon âme sera guérie.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il se signe avec l’hostie en disant :' },
        { id: 'corpus-domini-pretre', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Corpus + Dómini nostri Iesu Christi custódiat ánimam meam in vitam ætérnam. Amen.',
          fr: 'Que le corps + de notre Seigneur Jésus-Christ garde mon âme pour la vie éternelle. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il communie et se recueille un moment. Puis il découvre le calice, fait la génuflexion et recueille les fragments en disant :' },
        { id: 'quid-retribuam', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Quid retríbuam Dómino pro ómnibus quæ retríbuit mihi ? Cálicem salutáris accípiam, et nomen Dómini invocábo. Láudans invocábo Dóminum, et ab inimícis meis salvus ero.',
          fr: 'Que rendrai-je au Seigneur pour tous ses bienfaits à mon égard ? Je prendrai le calice du salut et j’invoquerai le Nom du Seigneur. J’invoquerai le Nom du Seigneur en le louant, et je serai sauvé de mes ennemis.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il se signe avec le calice en disant :' },
        { id: 'sanguis-domini', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Sanguis + Dómini nostri Iesu Christi custódiat ánimam meam in vitam ætérnam. Amen.',
          fr: 'Que le sang + de notre Seigneur Jésus-Christ garde mon âme pour la vie éternelle. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il communie au précieux Sang.' }
      ]
    },

    {
      id: 'ordinaire-communion-fideles',
      section: 'Communion',
      la: 'Commúnio fidélium',
      fr: 'Communion des fidèles',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'usage_courant',
          fr: 'Avant 1960, le servant disait ici le *Confíteor*, et le prêtre répondait par le *Misereátur* et l’*Indulgéntiam*. Les rubriques de 1962 l’ont supprimé ; il est souvent conservé.' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'S’il y a des communiants, le prêtre fait la génuflexion, se tourne vers eux et, tenant une hostie au-dessus du ciboire, dit :',
          lien: { href: 'ceremonial.html', texte: 'communion des fidèles décrite dans le Cérémonial' } },
        { id: 'ecce-agnus-dei', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'haute',
          la: 'Ecce Agnus Dei, ecce qui tollit peccáta mundi.',
          fr: 'Voici l’Agneau de Dieu, voici celui qui efface les péchés du monde.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Puis il dit trois fois :' },
        { id: 'domine-non-sum-dignus-fideles', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'haute',
          la: 'Dómine, non sum dignus, ut intres sub tectum meum : sed tantum dic verbo, et sanábitur ánima mea.',
          fr: 'Seigneur, je ne suis pas digne que vous entriez sous mon toit, mais dites seulement une parole et mon âme sera guérie.',
          niveau: 'rubrique', origine_texte: 'source',
          note: 'Les fidèles le disent souvent avec le prêtre (usage courant).' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il donne la communion à chacun en traçant une croix avec l’hostie et en disant :' },
        { id: 'corpus-domini-fideles', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'haute',
          la: 'Corpus + Dómini nostri Iesu Christi custódiat ánimam tuam in vitam ætérnam. Amen.',
          fr: 'Que le corps + de notre Seigneur Jésus-Christ garde votre âme pour la vie éternelle. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-ablutions',
      section: 'Communion',
      la: 'Ablutiónes',
      fr: 'Ablutions',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre présente le calice pour recevoir le vin de la purification, en disant en secret :' },
        { id: 'quod-ore', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Quod ore súmpsimus, Dómine, pura mente capiámus : et de múnere temporáli fiat nobis remédium sempitérnum.',
          fr: 'Ce que nous avons reçu par la bouche, Seigneur, que nous le recevions d’une âme pure, et que de ce don temporel nous vienne un remède éternel.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Au coin de l’Épître, il reçoit le vin et l’eau sur les doigts au-dessus du calice, en disant :' },
        { id: 'corpus-tuum', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Corpus tuum, Dómine, quod sumpsi, et Sanguis, quem potávi, adhǽreat viscéribus meis : et præsta ; ut in me non remáneat scélerum mácula, quem pura et sancta refecérunt Sacraménta : Qui vivis et regnas in sǽcula sæculórum. Amen.',
          fr: 'Que votre Corps que j’ai pris et votre Sang que j’ai bu, Seigneur, adhèrent à mes entrailles ; et faites qu’il ne reste en moi aucune tache de péché, à moi que de purs et saints sacrements ont nourri. Vous qui vivez et régnez dans les siècles des siècles. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il prend l’ablution, essuie le calice, le couvre et le place au milieu de l’autel.' }
      ]
    },

    {
      id: 'ordinaire-communion',
      section: 'Communion',
      la: 'Antíphona ad Communiónem',
      fr: 'Antienne de communion',
      elements: [
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Au coin de l’Épître, le prêtre lit l’antienne de communion.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'Le chœur chante l’antienne de communion ; le prêtre la lit au coin de l’Épître.' },
        { type: 'propre', qui: 'pretre', formes: TOUTES, fr: 'Communion du jour' }
      ]
    },

    {
      id: 'ordinaire-postcommunion',
      section: 'Communion',
      la: 'Postcommúnio',
      fr: 'Postcommunion',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Au milieu de l’autel, le prêtre baise l’autel et se tourne vers le peuple.' },
        { id: 'dominus-vobiscum-postcommunion', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Dóminus vobíscum.',
          fr: 'Le Seigneur soit avec vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-cum-spiritu-postcommunion', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Au coin de l’Épître, il dit :' },
        { id: 'oremus-postcommunion', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Orémus.',
          fr: 'Prions.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { type: 'propre', qui: 'pretre', formes: TOUTES, fr: 'Postcommunion du jour' },
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'À la fin de la postcommunion, le servant répond *Amen*.' },
        { type: 'rubrique', formes: CHANTEES, niveau: 'rubrique',
          fr: 'À la fin de la postcommunion, le chœur répond *Amen*.' }
      ]
    },

    /* ===================== FIN DE LA MESSE ===================== */

    {
      id: 'ordinaire-renvoi',
      section: 'Fin de la messe',
      la: 'Ite, missa est',
      fr: 'Renvoi',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre ferme le missel, revient au milieu de l’autel, le baise et se tourne vers le peuple.' },
        { id: 'dominus-vobiscum-renvoi', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Dóminus vobíscum.',
          fr: 'Le Seigneur soit avec vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-cum-spiritu-renvoi', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: ['solennelle'], niveau: 'rubrique', jour: 'hors-defunts',
          fr: 'Le diacre se tourne vers le peuple et chante le renvoi.' },
        { id: 'ite-missa-est', type: 'texte', jour: 'renvoi-ordinaire', qui: { basse: 'pretre', chantee: 'pretre', solennelle: 'diacre' }, signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Ite, Missa est.',
          fr: 'Allez : la Messe est dite.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'deo-gratias-renvoi', type: 'texte', jour: 'renvoi-ordinaire', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Deo grátias.',
          fr: 'Nous rendons grâces à Dieu.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Pendant l’octave de Pâques, Vigile pascale comprise, on ajoute deux *allelúia* :' },
        { id: 'ite-missa-est-pascal', type: 'texte', jour: 'octave-paques', qui: { basse: 'pretre', chantee: 'pretre', solennelle: 'diacre' }, signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Ite, Missa est, allelúia, allelúia.',
          fr: 'Allez, la messe est dite, alléluia, alléluia.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'deo-gratias-pascal', type: 'texte', jour: 'octave-paques', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Deo grátias, allelúia, allelúia.',
          fr: 'Nous rendons grâces à Dieu, alléluia, alléluia.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'jamais',
          fr: 'Quand une procession suit la messe, on dit à la place, tourné vers l’autel :' },
        { id: 'benedicamus-domino', type: 'texte', jour: 'jamais', qui: { basse: 'pretre', chantee: 'pretre', solennelle: 'diacre' }, signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Benedicámus Dómino.',
          fr: 'Bénissons le Seigneur.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'deo-gratias-benedicamus', type: 'texte', jour: 'jamais', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Deo grátias.',
          fr: 'Nous rendons grâces à Dieu.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'defunts',
          fr_defunts: 'Le renvoi se dit tourné vers l’autel :',
          fr: 'Aux messes des défunts, on dit à la place, tourné vers l’autel :' },
        { id: 'requiescant', type: 'texte', jour: 'defunts', qui: { basse: 'pretre', chantee: 'pretre', solennelle: 'diacre' }, signe: 'versicule', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Requiéscant in pace.',
          fr: 'Qu’ils reposent en paix.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'amen-requiescant', type: 'texte', jour: 'defunts', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: VOIX_CHANT,
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'claude' }
      ]
    },

    {
      id: 'ordinaire-placeat',
      section: 'Fin de la messe',
      la: 'Pláceat tibi',
      fr: 'Placeat',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Incliné, les mains jointes posées sur l’autel, le prêtre dit en secret :' },
        { id: 'placeat', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'secret',
          la: 'Pláceat tibi, sancta Trínitas, obséquium servitútis meæ : et præsta, ut sacrifícium quod óculis tuæ maiestátis indígnus óbtuli, tibi sit acceptábile ; mihíque et ómnibus pro quibus illud óbtuli, sit, te miseránte, propitiábile. Per Christum Dóminum nostrum. Amen.',
          fr: 'Agréez, Trinité Sainte, l’hommage de mon ministère : et faites que le sacrifice que, malgré mon indignité, j’ai présenté aux regards de votre Majesté, vous soit agréable, et que, par votre miséricorde, il puisse attirer votre faveur sur moi et sur tous ceux pour lesquels je vous l’ai offert. Par le Christ notre Seigneur. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-benediction',
      jour: 'hors-defunts',
      section: 'Fin de la messe',
      la: 'Benedíctio',
      fr: 'Bénédiction',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique', jour: 'jamais',
          fr: 'La bénédiction est omise après *Benedicámus Dómino* et après *Requiéscant in pace*.' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le prêtre baise l’autel, lève les yeux et les mains, les joint, s’incline vers la croix et dit à voix haute *Benedícat vos omnípotens Deus* ; puis il se tourne vers le peuple et le bénit.' },
        { id: 'benedicat', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'haute',
          la: 'Benedícat vos omnípotens Deus,\nPater, et Fílius, + et Spíritus Sanctus.',
          fr: 'Que le Dieu tout-puissant vous bénisse,\nle Père, le Fils, + et le Saint-Esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'amen-benediction', type: 'texte', qui: REPONSE_CHANTEE, signe: 'repons', formes: TOUTES, voix: 'haute',
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    {
      id: 'ordinaire-dernier-evangile',
      jour: 'dernier-evangile',
      section: 'Fin de la messe',
      la: 'Últimum Evangélium',
      fr: 'Dernier évangile',
      reference: 'Jn 1, 1-14',
      elements: [
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Le dernier évangile est omis dans quelques cas prévus par les rubriques, par exemple quand une procession ou l’absoute suit la messe. Sinon, au côté de l’Évangile, le prêtre dit :' },
        { id: 'dominus-vobiscum-dernier-evangile', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: 'haute',
          la: 'Dóminus vobíscum.',
          fr: 'Le Seigneur soit avec vous.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'et-cum-spiritu-dernier-evangile', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: 'haute',
          la: 'Et cum spíritu tuo.',
          fr: 'Et avec votre esprit.',
          niveau: 'rubrique', origine_texte: 'source' },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Il trace du pouce une croix sur l’autel, ou sur le livre, puis sur son front, sa bouche et sa poitrine.' },
        { id: 'initium', type: 'texte', qui: 'pretre', signe: 'versicule', formes: TOUTES, voix: 'haute',
          la: '+ Inítium sancti Evangélii secúndum Ioánnem.',
          fr: '+ Commencement du saint Évangile selon saint Jean.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { id: 'gloria-tibi-dernier-evangile', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: 'haute',
          la: 'Glória tibi, Dómine.',
          fr: 'Gloire à vous, Seigneur.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'in-principio', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'haute',
          la: 'In princípio erat Verbum, et Verbum erat apud Deum, et Deus erat Verbum. Hoc erat in princípio apud Deum. Ómnia per ipsum facta sunt : et sine ipso factum est nihil, quod factum est : in ipso vita erat, et vita erat lux hóminum : et lux in ténebris lucet, et ténebræ eam non comprehendérunt.\nFuit homo missus a Deo, cui nomen erat Ioánnes. Hic venit in testimónium, ut testimónium perhibéret de lúmine, ut omnes créderent per illum. Non erat ille lux, sed ut testimónium perhibéret de lúmine.\nErat lux vera, quæ illúminat omnem hóminem veniéntem in hunc mundum. In mundo erat, et mundus per ipsum factus est, et mundus eum non cognóvit. In própria venit, et sui eum non recepérunt.\nQuotquot autem recepérunt eum, dedit eis potestátem fílios Dei fíeri, his, qui crédunt in nómine eius : qui non ex sanguínibus, neque ex voluntáte carnis, neque ex voluntáte viri, sed ex Deo nati sunt.',
          fr: 'Au commencement était le Verbe, et le Verbe était auprès de Dieu et le Verbe était Dieu. Il était au commencement auprès de Dieu. Toutes choses ont été faites par lui, et rien de ce qui a été fait n’a été fait sans lui. En lui était la vie, et la vie était la lumière des hommes ; et la lumière luit dans les ténèbres, et les ténèbres ne l’ont point comprise.\nIl y eut un homme envoyé de Dieu, appelé Jean. Il vint en témoin pour rendre témoignage à la lumière, afin que tous crussent par lui. Il n’était pas lui-même la lumière, mais vint pour rendre témoignage à la lumière.\nCelui-là était la vraie lumière qui éclaire tout homme venant en ce monde. Il était dans le monde, et le monde a été fait par lui, et le monde ne l’a pas reconnu. Il est venu chez lui et les siens ne l’ont pas reçu.\nMais à tous ceux qui l’ont reçu il a donné le pouvoir de devenir enfants de Dieu, à ceux qui croient en son nom, qui ne sont point nés du sang, ni de la volonté de la chair, ni de la volonté de l’homme, mais de Dieu.',
          niveau: 'rubrique', origine_texte: 'source', revise: true },
        { type: 'rubrique', formes: TOUTES, niveau: 'rubrique',
          fr: 'Ici on fléchit le genou.' },
        { id: 'et-verbum-caro', type: 'texte', qui: 'pretre', formes: TOUTES, voix: 'haute',
          la: 'Et Verbum caro factum est, et habitávit in nobis : et vídimus glóriam eius, glóriam quasi Unigéniti a Patre, plenum grátiæ et veritátis.',
          fr: 'Et le Verbe s’est fait chair, et il a habité parmi nous, et nous avons vu sa gloire, qui est la gloire du Fils unique du Père, plein de grâce et de vérité.',
          niveau: 'rubrique', origine_texte: 'source' },
        { id: 'deo-gratias-dernier-evangile', type: 'texte', qui: REPONDANT, signe: 'repons', formes: TOUTES, voix: 'haute',
          la: 'Deo grátias.',
          fr: 'Nous rendons grâces à Dieu.',
          niveau: 'rubrique', origine_texte: 'source' }
      ]
    },

    /* ================== APRÈS LA MESSE BASSE ================== */

    {
      id: 'ordinaire-prieres-leonines',
      section: 'Après la messe basse',
      la: 'Preces post Missam',
      fr: 'Prières léonines',
      elements: [
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Après la messe basse, le prêtre s’agenouille au bas de l’autel et dit avec le peuple les prières prescrites par Léon XIII. Elles sont omises dans quelques cas, par exemple quand une autre cérémonie suit immédiatement la messe.' },
        { type: 'rubrique', formes: ['basse'], niveau: 'rubrique',
          fr: 'Trois fois :' },
        { id: 'ave-maria-1', type: 'texte', qui: 'pretre', signe: 'versicule', formes: ['basse'], voix: 'haute',
          la: 'Ave María, grátia plena, Dóminus tecum ; benedícta tu in muliéribus, et benedíctus fructus ventris tui, Iesus.',
          fr: 'Je vous salue, Marie, pleine de grâce, le Seigneur est avec vous ; vous êtes bénie entre les femmes, et Jésus, le fruit de vos entrailles, est béni.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'ave-maria-2', type: 'texte', qui: 'peuple', signe: 'repons', formes: ['basse'], voix: 'haute',
          la: 'Sancta María, Mater Dei, ora pro nobis peccatóribus, nunc et in hora mortis nostræ. Amen.',
          fr: 'Sainte Marie, Mère de Dieu, priez pour nous, pécheurs, maintenant et à l’heure de notre mort. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'salve-regina', type: 'texte', qui: 'tous', formes: ['basse'], voix: 'haute',
          la: 'Salve, Regína, Mater misericórdiæ, vita, dulcédo et spes nostra, salve. Ad te clamámus, éxsules fílii Hevæ. Ad te suspirámus geméntes et flentes in hac lacrimárum valle. Eia ergo, advocáta nostra, illos tuos misericórdes óculos ad nos convérte. Et Iesum, benedíctum fructum ventris tui, nobis post hoc exsílium osténde. O clemens, o pia, o dulcis Virgo María.',
          fr: 'Salut, ô Reine, Mère de miséricorde, notre vie, notre douceur et notre espérance, salut. Vers vous nous crions, enfants d’Ève exilés. Vers vous nous soupirons, gémissant et pleurant dans cette vallée de larmes. Ô vous, notre avocate, tournez vers nous vos regards miséricordieux. Et, après cet exil, montrez-nous Jésus, le fruit béni de vos entrailles. Ô clémente, ô miséricordieuse, ô douce Vierge Marie.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'ora-pro-nobis', type: 'texte', qui: 'pretre', signe: 'versicule', formes: ['basse'], voix: 'haute',
          la: 'Ora pro nobis, sancta Dei Génitrix.',
          fr: 'Priez pour nous, sainte Mère de Dieu.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'ut-digni', type: 'texte', qui: 'peuple', signe: 'repons', formes: ['basse'], voix: 'haute',
          la: 'Ut digni efficiámur promissiónibus Christi.',
          fr: 'Afin que nous devenions dignes des promesses du Christ.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'deus-refugium', type: 'texte', qui: 'pretre', formes: ['basse'], voix: 'haute',
          la: 'Orémus.\nDeus, refúgium nostrum et virtus, pópulum ad te clamántem propítius réspice ; et intercedénte gloriósa et immaculáta Vírgine Dei Genitríce María, cum beáto Ioseph, eius Sponso, ac beátis Apóstolis tuis Petro et Paulo, et ómnibus Sanctis, quas pro conversióne peccatórum, pro libertáte et exaltatióne sanctæ Matris Ecclésiæ, preces effúndimus, miséricors et benígnus exáudi. Per eúndem Christum Dóminum nostrum.',
          fr: 'Prions.\nÔ Dieu, notre refuge et notre force, regardez avec bonté le peuple qui crie vers vous ; et, par l’intercession de la glorieuse et immaculée Vierge Marie, Mère de Dieu, de saint Joseph, son époux, de vos bienheureux apôtres Pierre et Paul et de tous les saints, exaucez, dans votre miséricorde et votre bonté, les prières que nous répandons pour la conversion des pécheurs, pour la liberté et l’exaltation de notre sainte Mère l’Église. Par le même Christ notre Seigneur.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'amen-deus-refugium', type: 'texte', qui: 'peuple', signe: 'repons', formes: ['basse'], voix: 'haute',
          la: 'Amen.',
          fr: 'Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { id: 'sancte-michael', type: 'texte', qui: 'tous', formes: ['basse'], voix: 'haute',
          la: 'Sancte Míchaël Archángele, defénde nos in prǽlio ; contra nequítiam et insídias diáboli esto præsídium. Imperet illi Deus, súpplices deprecámur : tuque, Princeps milítiæ cæléstis, Sátanam aliósque spíritus malígnos, qui ad perditiónem animárum pervagántur in mundo, divína virtúte in inférnum detrúde. Amen.',
          fr: 'Saint Michel archange, défendez-nous dans le combat ; soyez notre secours contre la malice et les embûches du démon. Que Dieu lui commande, nous vous en supplions ; et vous, Prince de la milice céleste, par la puissance divine, repoussez en enfer Satan et les autres esprits mauvais qui rôdent dans le monde pour la perte des âmes. Ainsi soit-il.',
          niveau: 'rubrique', origine_texte: 'claude' },
        { type: 'rubrique', formes: ['basse'], niveau: 'usage_courant',
          fr: 'On ajoute souvent trois fois l’invocation suivante, ajoutée par saint Pie X :' },
        { id: 'cor-iesu', type: 'texte', qui: 'pretre', signe: 'versicule', formes: ['basse'], voix: 'haute',
          la: 'Cor Iesu sacratíssimum.',
          fr: 'Cœur sacré de Jésus.',
          niveau: 'usage_courant', origine_texte: 'claude' },
        { id: 'miserere-nobis-cor-iesu', type: 'texte', qui: 'peuple', signe: 'repons', formes: ['basse'], voix: 'haute',
          la: 'Miserére nobis.',
          fr: 'Ayez pitié de nous.',
          niveau: 'usage_courant', origine_texte: 'claude' }
      ]
    }
  ];
})();
