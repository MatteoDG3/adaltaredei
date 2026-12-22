/* =========================================================================
   penitence.js — Sacrement de pénitence
   -------------------------------------------------------------------------
   Définit PRIERES_PENITENCE, une rubrique de la page des Prières.
   Le format des données est décrit dans js/prieres/prieres.js.

   L'examen de conscience est en français seulement (éléments « intertitre »
   et « questions ») : rédigé pour le site, brouillon approuvé par
   l'utilisateur le 21/12 (sources/prieres/brouillon-B-examen-de-conscience.md).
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
  function intertitre(fr) { return { type: 'intertitre', fr: fr }; }
  function questions(titre, lignes) {
    var q = { type: 'questions', lignes: lignes };
    if (titre) q.titre = titre;
    return q;
  }

  var RITUEL = 'Rituel romain (1925), Ordo ministrandi sacramentum Pænitentiæ ; recoupé avec l’édition de Weller (1950-1952), dont les accents sont repris';

  return {
    id: 'penitence',
    fr: 'Sacrement de pénitence',
    prieres: [
      {
        id: 'examen-de-conscience',
        la: 'Exámen consciéntiæ',
        fr: 'Examen de conscience',
        origine: {
          la: 'sans latin : examen en français seulement',
          fr: 'rédigé pour le site (plan et doctrine : Catechismus catholicus de Gasparri, 1930, et Catéchisme de saint Pie X) ; brouillon approuvé par l’utilisateur le 21/12'
        },
        elements: [
          rubrique('Examen en français seulement, pour un adulte.'),
          intertitre('Avant de commencer'),
          rubrique('On se met en présence de Dieu et on lui demande de voir clair en soi. On cherche ses péchés par pensée, par parole, par action et par omission, depuis la dernière bonne confession.'),
          rubrique('Les péchés mortels s’accusent tous, avec leur espèce, leur nombre et les circonstances qui en changent l’espèce. Un péché est mortel quand la matière est grave et qu’on l’a commis en pleine connaissance et de plein consentement. Il est utile d’accuser aussi les péchés véniels.'),
          rubrique('Cette liste est une aide. On passe ce qui ne nous concerne pas, sans s’attarder ni s’inquiéter.'),
          questions(null, [
            'Ma dernière confession a-t-elle été bonne ? Ai-je caché un péché grave ?',
            'Ai-je fait ma pénitence ?'
          ]),
          intertitre('Les commandements de Dieu'),
          questions('1. Adorer Dieu seul et l’aimer', [
            'Ai-je prié chaque jour ? Avec attention ?',
            'Ai-je nié une vérité de foi, ou douté volontairement ?',
            'Ai-je négligé de m’instruire de ma religion ?',
            'Ai-je désespéré de la miséricorde de Dieu, ou compté sur elle pour pécher ?',
            'Ai-je eu honte de ma foi ?',
            'Ai-je murmuré contre Dieu ?',
            'Ai-je eu recours à la divination, à l’horoscope, à la magie ou au spiritisme ?',
            'Ai-je reçu un sacrement indignement ?',
            'Ai-je manqué de respect à une personne, à un lieu ou à un objet consacré ?'
          ]),
          questions('2. Respecter le nom de Dieu', [
            'Ai-je prononcé le nom de Dieu, de la Vierge ou des saints sans respect ?',
            'Ai-je blasphémé ?',
            'Ai-je juré à faux, ou sans nécessité ?',
            'Ai-je tenu mes vœux ?'
          ]),
          questions('3. Sanctifier le dimanche', [
            'Ai-je travaillé, ou fait travailler, le dimanche sans nécessité ?',
            'Ai-je donné à Dieu une vraie place ce jour-là ?'
          ]),
          questions('4. Honorer son père et sa mère', [
            'Ai-je manqué de respect ou d’affection à mes parents ?',
            'Les ai-je délaissés dans la vieillesse, la maladie ou le besoin ?',
            'Ai-je obéi à l’autorité légitime en ce qui est juste ?'
          ]),
          questions('5. Ne pas tuer', [
            'Ai-je porté atteinte à la vie d’autrui, même avant la naissance ? Y ai-je aidé ou poussé ?',
            'Ai-je frappé, blessé ou insulté quelqu’un ?',
            'Ai-je gardé de la haine ? Ai-je refusé de pardonner ? Ai-je cherché à me venger ?',
            'Ai-je mis en danger ma vie ou celle des autres, par imprudence, ivresse ou drogue ?',
            'Ai-je pensé à m’ôter la vie, ou essayé ?',
            'Ai-je entraîné quelqu’un au péché par mes paroles ou mon exemple ?'
          ]),
          questions('6 et 9. Être pur dans ses actes et dans ses désirs', [
            'Ai-je consenti à des pensées ou à des désirs impurs ?',
            'Ai-je regardé, lu ou dit des choses impures ?',
            'Ai-je commis des actes contraires à la pureté, seul ou avec une autre personne ?',
            'Ai-je été fidèle à mon conjoint, dans mon cœur et dans mes actes ?',
            'Ai-je respecté la sainteté du mariage et accepté les enfants que Dieu donne ?',
            'Ai-je évité les occasions de pécher ?'
          ]),
          rubrique('Il suffit de nommer le péché, le nombre de fois et si l’autre personne ou soi-même est lié par le mariage ou par un vœu. On ne donne aucun autre détail.'),
          questions('7 et 10. Ne pas voler ni convoiter le bien d’autrui', [
            'Ai-je volé, trompé, ou causé un dommage ? L’ai-je réparé ?',
            'Ai-je rendu ce que je devais ou ce que j’avais emprunté ?',
            'Ai-je payé un juste salaire ? Ai-je fait honnêtement mon travail ?',
            'Ai-je gaspillé mes biens, ou joué au-delà du raisonnable ?',
            'Ai-je envié le bien des autres ?',
            'Ai-je aidé les pauvres selon mes moyens ?'
          ]),
          questions('8. Ne pas mentir', [
            'Ai-je menti ? Mon mensonge a-t-il nui à quelqu’un ?',
            'Ai-je dit du mal d’autrui : du faux (calomnie), ou du vrai sans raison (médisance) ? L’ai-je réparé ?',
            'Ai-je jugé témérairement ?',
            'Ai-je trahi un secret ?'
          ]),
          intertitre('Les commandements de l’Église'),
          questions(null, [
            'Ai-je manqué la messe un dimanche ou une fête d’obligation, par ma faute ? Suis-je arrivé en retard par négligence ?',
            'Ai-je observé le jeûne et l’abstinence aux jours prescrits ?',
            'Me suis-je confessé au moins une fois l’an ?',
            'Ai-je communié au temps de Pâques ?',
            'Ai-je communié en état de péché mortel, ou sans observer le jeûne eucharistique ?',
            'Ai-je contribué, selon mes moyens, aux besoins de l’Église et du clergé ?'
          ]),
          intertitre('Les péchés capitaux'),
          questions(null, [
            ['Orgueil', 'ai-je méprisé les autres, cherché les louanges, refusé de reconnaître mes torts ?'],
            ['Avarice', 'me suis-je attaché à l’argent au point d’oublier Dieu ou le prochain ?'],
            ['Luxure', 'voir les sixième et neuvième commandements.'],
            ['Envie', 'ai-je été triste du bien des autres, ou content de leur malheur ?'],
            ['Gourmandise', 'ai-je mangé ou bu avec excès ?'],
            ['Colère', 'me suis-je emporté ? Ai-je nourri ma rancune ?'],
            ['Paresse', 'ai-je négligé mes devoirs envers Dieu ou mon travail ?']
          ]),
          intertitre('Les devoirs d’état'),
          questions(null, [
            ['Époux', 'ai-je aimé, respecté et soutenu mon conjoint ? L’ai-je blessé par mes paroles ou mon silence ?'],
            ['Parents', 'ai-je fait baptiser et instruire mes enfants dans la foi ? Ai-je prié avec eux ? Leur ai-je donné du temps, de bons exemples, une correction juste ?'],
            ['Responsables', 'ai-je été juste envers ceux qui dépendent de moi ?'],
            ['Employés, étudiants', 'ai-je accompli mon travail avec conscience ?'],
            ['Clercs, religieux, servants d’autel', 'ai-je été fidèle à mes engagements, à la prière et au respect des choses saintes ?']
          ]),
          intertitre('Pour finir'),
          questions(null, [
            'Quel est mon défaut dominant ? Quelle occasion de péché dois-je quitter ?'
          ]),
          rubrique('On demande pardon à Dieu et on prend la résolution de ne plus l’offenser :'),
          { type: 'renvoi', cible: 'acte-de-contrition', la: 'Actus contritiónis.', fr: 'Acte de contrition.' }
        ]
      },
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
          usage('En France, il commence d’ordinaire par :'),
          /* Latin donné par l'utilisateur (22/12, point Q01 résolu) */
          { type: 'texte',
            la: 'Bénedic, mihi pater, quia peccávi.',
            fr: 'Bénissez-moi, mon Père, parce que j’ai péché.' },
          /* Réponse du prêtre : demande de l'utilisateur (22/12) ; forme des
             livrets de confession français, choisie par l'utilisateur parmi
             celles des sources (« ut rite confiteáris ómnia peccáta tua ») ;
             usage, non prescrit par le Rituel */
          usage('Le confesseur le bénit :'),
          texte('Dóminus sit in corde tuo et in lábiis tuis, ut rite confiteáris ómnia peccáta tua. In nómine Patris, et Fílii, + et Spíritus Sancti. Amen.',
            'Que le Seigneur soit dans votre cœur et sur vos lèvres, afin que vous confessiez comme il faut tous vos péchés. Au nom du Père, et du Fils, + et du Saint-Esprit. Ainsi soit-il.'),
          rubrique('Il dit le *Confíteor*, en latin ou en français, ou au moins ses premiers mots :'),
          { type: 'renvoi', cible: 'confiteor', la: 'Confíteor Deo omnipoténti, et tibi, pater.', fr: 'Je confesse à Dieu tout-puissant, et à vous, mon Père.' },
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
