---
paths:
  - "js/imprimer.js"
  - "css/imprimer.css"
  - "js/fiche-messe.js"
  - "outils/verifier-impression.js"
---

# Règles propres à l'outil « Imprimer »

Demande de l'utilisateur (24/12) : « En allant sur une page, on peut imprimer ce qu'on veut. Ça doit être lisible. Sur le Cérémonial, n'imprime pas tout : une fiche d'avance pour la messe, sur une A4 recto verso. » Ces règles complètent `CLAUDE.md` et celles de la section touchée.

## Principe

- Un bouton « Imprimer » sur l'accueil (sous le calendrier de l'Ordo), le Cérémonial, le Missel, les Prières, les Chants et les Réponses. Il ouvre une fenêtre : ce qu'on coche, la présentation (affichage, taille du texte, nouvelle page à chaque élément), puis l'impression par le navigateur (papier ou PDF).
- La liste s'ouvre sur ce que la page montre : la prière, le chant, la messe ou le jour affichés sont déjà cochés.
- `js/imprimer.js` (`Impression`) ne contient ni donnée ni texte liturgique : chaque page lui donne sa liste et compose elle-même (`Impression.installer`, en-tête du fichier). Il est le seul à appeler `window.print()`.
- Le choix est composé dans une zone à part (`.zone-impression`, enfant direct de `<body>`, hors de l'écran) ; la page n'est jamais modifiée. Les règles d'écran s'y appliquent, puis `css/imprimer.css`, dernière feuille de chaque page.
- Rien de ce qui est imprimé n'est rédigé pour le papier, sauf les champs `fiche` et `signauxCourts` du Cérémonial et `imprime` d'une rubrique des Prières : ces textes viennent toujours de la donnée affichée, sans rien y ajouter.
- Ctrl+P sans la fenêtre : au Cérémonial, la fiche pour la messe de la fonction affichée ; ailleurs, la page telle qu'elle est, par les règles d'impression de sa section.
- Sans `<dialog>` ou sans `window.print`, pas de bouton. Aucun choix n'est gardé sur l'appareil.

## Mise en page

- A4, papier blanc, encre noire, accent rouge ; le thème sombre s'imprime en clair. Tailles : normale, grande, très grande.
- Un titre ne reste pas seul en bas de page ; une portée n'est pas coupée.
- Partitions : dessinées à la largeur du papier avant l'impression (`Gregorien.dessinerDans`, `Polyphonie.dessinerDans`) ; tous les textes et partitions attendus avant d'ouvrir l'impression.
- Prières : une prière appelée (*Glória Patri*…) est imprimée en entier la première fois, puis par son début ; le rosaire donne tous les mystères par série et une seule fois la dizaine. Chants : sans les liens « Écouter ».

## Fiche pour la messe (Cérémonial, `js/fiche-messe.js`)

Demande de l'utilisateur (24/12) : « Enlève la surcharge d'information. Au lieu de “le célébrant salue la croix en sacristie”, privilégie “salut de la croix”. Au lieu de “Le célébrant dit”, marque distinctement (gris, noir) les différentes parties qui parlent. »

- Une feuille A4 recto verso au plus par fonction, pour la configuration choisie sur la page ; recto seul si tout y tient. Deux colonnes par face, corps de 13 points réduit par quarts de point jusqu'à ce que tout tienne, jamais au-dessous de 11.
- Une ligne par geste : le signal, une flèche, le geste. Ni vêtements ni objets. L'attitude (debout, à genoux, assis) est déduite de la posture et suit le titre de la partie, seulement quand elle change.
- Style bref : des noms, pas de phrase, jamais « Il… » ni « Le célébrant dit… ». Le signal est un nom (« Fin de l'épître ») ou les seuls mots entendus (« *Orate, fratres* »). Une autre personne que le célébrant est nommée si l'on peut s'y tromper.
- Deux voix. En gris (`--gris-fiche`, 5,3 pour 1 sur blanc) : les autres, signal et mots entendus. En noir : celui qui tient la fiche ; ses paroles en gras droit. Le gris n'est jamais seul à le dire : le signal est avant la flèche, les mots entendus sont en italique. Une ligne en bas de la feuille l'explique.
- Ce qu'on en retire (`fiche: false`) : ce qui va de soi, ce que l'attitude dit déjà, les prières d'habillement, les détails qu'on apprend avant.
- Données : `fiche` d'une action (`false`, ou le geste abrégé, avec `**mots dits**` et `*mots entendus*` ; absent : repris en entier) et `DONNEES_COMMUN.signauxCourts` (signal complet → signal court, ou `false` : la ligne commence au geste). Les paroles du célébrant ne sont jamais un signal sur sa propre fiche : elles vont dans le geste.
- Un geste abrégé garde le sens, le côté, le nombre et la forme (génuflexion, inclination, coups d'encensoir) ; il n'ajoute rien. La feuille réunit rubriques et usages courants, sans les marquer ligne par ligne : la ligne du bas le dit et renvoie au Cérémonial, qui les distingue.
- Une action corrigée : corriger aussi son champ `fiche`.
- Autres choix de la fenêtre : la fiche détaillée (parties au choix) et la vue d'ensemble, qui gardent tout le texte.

## Contrôles (`outils/verifier-impression.js`, appelé par `verifier.js`)

- Pages : `css/imprimer.css` en dernier, `js/imprimer.js` avant le script de la page, bouton installé ; `window.print()` dans `js/imprimer.js` seul.
- `fiche` et `signauxCourts` : valeurs permises, aucun signal abrégé inutile ; `fiche` sans « Il… » en tête, `**` refermés.
- Place : chaque fiche de chaque configuration (359 différentes) est estimée d'après le nombre de signes, à 11 points. Mesure dans le navigateur (24/12) : toutes tiennent, la plus pleine à 11,5 points (cérémoniaire seul, messe solennelle avec évêque et aspersion), presque toutes à 13. Une fiche au-dessus du plafond se mesure dans la page (`FicheMesse.remplir` donne `tient`) ; si elle déborde, on abrège, on ne réduit pas le corps.
- Après une modification de la mise en page : imprimer en PDF une fiche pleine (messe solennelle avec évêque et aspersion, cérémoniaire) et une page à partitions, et les regarder.
