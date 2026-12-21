/* =========================================================================
   penitence.js — Sacrement de pénitence
   -------------------------------------------------------------------------
   Définit PRIERES_PENITENCE, une rubrique de la page des Prières.
   Le format des données est décrit dans js/prieres/prieres.js.

   L'examen de conscience viendra à la phase 6 (brouillon approuvé, à relire).
   ========================================================================= */

var PRIERES_PENITENCE = (function () {
  'use strict';

  /* ---- Écriture abrégée des éléments ---- */
  function rubrique(fr, lien) {
    var r = { type: 'rubrique', niveau: 'rubrique', fr: fr };
    if (lien) r.lien = lien;
    return r;
  }
  function usage(fr) { return { type: 'rubrique', niveau: 'usage_courant', fr: fr }; }
  function texte(la, fr) { return { type: 'texte', la: la, fr: fr }; }

  var RITUEL = 'Rituel romain (1925), Ordo ministrandi sacramentum Pænitentiæ ; recoupé avec l’édition de Weller (1950-1952), dont les accents sont repris';

  return {
    id: 'penitence',
    fr: 'Sacrement de pénitence',
    prieres: [
      {
        id: 'avant-la-confession',
        la: 'Súscipe confessiónem meam',
        fr: 'Avant la confession',
        origine: {
          la: 'Raccolta (1886), forme sans « sacerdóti tuo » ; recoupée avec l’Enchiridion indulgentiarum (1952)',
          fr: 'rédigé pour le site'
        },
        elements: [
          rubrique('Avant de se confesser, on examine sa conscience, puis on peut dire cette prière.'),
          texte('Súscipe confessiónem meam, piíssime ac clementíssime Dómine Iesu Christe, única spes salútis ánimæ meæ ; et da mihi, óbsecro, contritiónem cordis et lácrimas óculis meis, ut défleam diébus ac nóctibus omnes negligéntias meas cum humilitáte et puritáte cordis. Dómine Deus meus, súscipe preces meas.',
            'Recevez ma confession, ô très bon et très clément Seigneur Jésus-Christ, unique espérance du salut de mon âme ; et donnez-moi, je vous en supplie, la contrition du cœur et des larmes à mes yeux, afin que je pleure jour et nuit toutes mes négligences, avec humilité et pureté de cœur. Seigneur mon Dieu, recevez mes prières.'),
          texte('Salvátor mundi, Iesu bone, qui te crucis morti dedísti, ut peccatóres salvos fáceres, réspice me míserum peccatórem invocántem nomen tuum, et noli sic atténdere malum meum, ut obliviscáris bonum tuum ; et si commísi unde me damnáre potes, tu non amisísti unde salváre soles. Parce ergo mihi, qui es salvátor meus, et miserére peccatríci ánimæ meæ. Solve víncula eius, sana vúlnera.',
            'Sauveur du monde, bon Jésus, qui vous êtes livré à la mort de la croix pour sauver les pécheurs, regardez-moi, misérable pécheur qui invoque votre nom ; ne regardez pas mon mal au point d’oublier votre bonté ; et si j’ai commis de quoi vous permettre de me condamner, vous n’avez pas perdu ce par quoi vous avez coutume de sauver. Pardonnez-moi donc, vous qui êtes mon Sauveur, et ayez pitié de mon âme pécheresse. Déliez ses liens, guérissez ses blessures.'),
          texte('Emítte ígitur, piíssime Dómine, méritis puríssimæ et immaculátæ semper Vírginis Genitrícis tuæ Maríæ et Sanctórum tuórum, lucem tuam, veritátem tuam in ánimam meam, quæ omnes deféctus meos in veritáte mihi osténdat, de quibus confitéri me opórtet, atque iuvet et dóceat ipsos plene et contríto corde explicáre. Qui vivis et regnas Deus per ómnia sǽcula sæculórum. Amen.',
            'Envoyez donc, ô très bon Seigneur, par les mérites de la très pure et immaculée Marie toujours Vierge, votre Mère, et de vos saints, votre lumière et votre vérité dans mon âme : qu’elles me montrent en vérité tous les manquements dont je dois me confesser, et qu’elles m’aident et m’apprennent à les déclarer pleinement, d’un cœur contrit. Vous qui vivez et régnez, Dieu, dans tous les siècles des siècles. Ainsi soit-il.')
        ]
      },
      {
        id: 'maniere-de-se-confesser',
        la: 'Confíteor Deo omnipoténti',
        fr: 'Manière de se confesser',
        origine: {
          la: RITUEL,
          fr: 'rédigé pour le site ; le Confíteor entier est celui du Missel du site'
        },
        elements: [
          rubrique('Le pénitent s’agenouille et fait le signe de la croix.'),
          { type: 'renvoi', cible: 'signe-de-croix', la: 'In nómine Patris.', fr: 'Au nom du Père.' },
          usage('En France, il commence d’ordinaire par : « Bénissez-moi, mon Père, parce que j’ai péché. »'),
          rubrique('Il dit le *Confíteor*, en latin ou en français, ou au moins ces mots :',
            { href: 'missel.html#ordinaire-confiteor', texte: 'voir le Confíteor dans le Missel' }),
          texte('Confíteor Deo omnipoténti, et tibi, pater.',
            'Je confesse à Dieu tout-puissant, et à vous, mon Père.'),
          rubrique('Le confesseur lui demande au besoin son état, depuis quand il ne s’est pas confessé et s’il a accompli la pénitence reçue.'),
          rubrique('Le pénitent accuse tous ses péchés mortels, avec leur nombre, leur espèce et les circonstances qu’il est nécessaire de dire ; le prêtre l’interroge s’il les omet.'),
          usage('Il termine en demandant pardon à Dieu de ces péchés et de ceux dont il ne se souvient pas.'),
          rubrique('Il écoute les avis du confesseur et accepte la pénitence que celui-ci lui donne.'),
          usage('Pendant que le prêtre donne l’absolution, il récite l’acte de contrition.'),
          { type: 'renvoi', cible: 'acte-de-contrition', la: 'Actus contritiónis.', fr: 'Acte de contrition.' }
        ]
      },
      {
        id: 'absolution',
        la: 'Absolutiónis forma commúnis',
        fr: 'Absolution',
        origine: {
          la: RITUEL,
          fr: 'rédigé pour le site'
        },
        elements: [
          rubrique('Seul un prêtre qui a reçu la faculté d’entendre les confessions donne l’absolution. Ces paroles sont les siennes ; le pénitent ne les dit pas.'),
          rubrique('Quand le pénitent a reçu et accepté sa pénitence, le prêtre dit d’abord :'),
          texte('Misereátur tui omnípotens Deus, et dimíssis peccátis tuis, perdúcat te ad vitam ætérnam. Amen.',
            'Que Dieu tout-puissant ait pitié de vous, qu’il vous pardonne vos péchés et vous conduise à la vie éternelle. Ainsi soit-il.'),
          rubrique('Puis, la main droite élevée vers le pénitent :'),
          texte('Indulgéntiam, absolutiónem, et remissiónem peccatórum tuórum tríbuat tibi omnípotens, et miséricors Dóminus. Amen.',
            'Que le Seigneur tout-puissant et miséricordieux vous accorde le pardon, l’absolution et la rémission de vos péchés. Ainsi soit-il.'),
          texte('Dóminus noster Iesus Christus te absólvat : et ego auctoritáte ipsíus te absólvo ab omni vínculo excommunicatiónis, suspensiónis, et interdícti, in quantum possum, et tu índiges. Deínde ego te absólvo a peccátis tuis, in nómine Patris, et Fílii, + et Spíritus Sancti. Amen.',
            'Que notre Seigneur Jésus-Christ vous absolve ; et moi, par son autorité, je vous absous de tout lien d’excommunication, de suspense et d’interdit, autant que je le puis et que vous en avez besoin. Ensuite, je vous absous de vos péchés, au nom du Père, et du Fils, + et du Saint-Esprit. Ainsi soit-il.'),
          rubrique('Si le pénitent est laïc, on omet le mot *suspensiónis*.'),
          texte('Pássio Dómini nostri Iesu Christi, mérita beátæ Maríæ Vírginis, et ómnium Sanctórum, quidquid boni féceris, et mali sustinúeris, sint tibi in remissiónem peccatórum, augméntum grátiæ, et prǽmium vitæ ætérnæ. Amen.',
            'Que la passion de notre Seigneur Jésus-Christ, les mérites de la bienheureuse Vierge Marie et de tous les saints, tout le bien que vous ferez et tout le mal que vous supporterez vous servent pour la rémission des péchés, l’accroissement de la grâce et la récompense de la vie éternelle. Ainsi soit-il.'),
          rubrique('Pour une juste cause, le prêtre peut omettre le *Misereátur* et dire seulement *Dóminus noster Iesus Christus te absólvat*, jusqu’à *Pássio* exclusivement.'),
          rubrique('En danger de mort, quand une grave nécessité presse, il peut dire brièvement :'),
          texte('Ego te absólvo ab ómnibus censúris, et peccátis, in nómine Patris, et Fílii, et Spíritus Sancti. Amen.',
            'Je vous absous de toutes les censures et de tous les péchés, au nom du Père, et du Fils, et du Saint-Esprit. Ainsi soit-il.')
        ]
      },
      {
        id: 'apres-la-confession',
        la: 'Sit tibi, Dómine',
        fr: 'Après la confession',
        origine: {
          la: 'Raccolta (1886) ; recoupée avec l’Enchiridion indulgentiarum (1952)',
          fr: 'rédigé pour le site'
        },
        elements: [
          rubrique('Après la confession, le pénitent accomplit sans tarder la pénitence reçue ; il peut dire cette prière.'),
          texte('Sit tibi, Dómine, óbsecro, méritis beátæ semper Vírginis Genitrícis tuæ Maríæ et ómnium Sanctórum, grata et accépta ista conféssio mea ; et quidquid mihi défuit nunc et álias de sufficiéntia contritiónis, de puritáte et integritáte confessiónis, súppleat píetas et misericórdia tua, et secúndum illam dignéris me habére plénius et perféctius absolútum in cælo. Qui vivis et regnas Deus per ómnia sǽcula sæculórum. Amen.',
            'Que cette confession, Seigneur, je vous en supplie, vous soit agréable et bien reçue, par les mérites de la bienheureuse Marie toujours Vierge, votre Mère, et de tous les saints ; et que tout ce qui m’a manqué, maintenant et d’autres fois, dans la contrition, ou dans la pureté et l’intégrité de la confession, votre bonté et votre miséricorde le suppléent ; et daignez, selon cette miséricorde, me tenir dans le ciel pour plus pleinement et plus parfaitement absous. Vous qui vivez et régnez, Dieu, dans tous les siècles des siècles. Ainsi soit-il.')
        ]
      }
    ]
  };
})();
