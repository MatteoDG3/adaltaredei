# Réponses V120–V132 (ordo, forme extraordinaire, livres de 1962)

Date : 14 décembre 2026. Forme : forme extraordinaire ; édition : Missale Romanum 1962 et Code des rubriques de 1960 (Rubricae generales Missalis, nn. 269–530).

## Corrections de la colonne « Retenu en attendant »

| N° | Retenu en attendant | Correction | Fondement |
|---|---|---|---|
| V120 | préface de la Nativité | **préface commune** à la Fête-Dieu et à la Transfiguration | [Rubrique] n. 484 : la préface de la Nativité est limitée à Noël, à son octave, à la Purification et aux 2–5 janvier ; ces deux fêtes n'y figurent pas, et n. 498 renvoie alors à la préface commune. Ordos 1962 publiés : « Common Preface (1962) » pour le 6 août. |
| V123 | IIIe classe (saint Léon II, 3 juillet) | **saint Léon II ne figure plus au calendrier de 1962** ; le 3 juillet est saint Irénée, IIIe classe | [Acte officiel] calendrier de 1960 : saint Léon II retiré, saint Irénée déplacé du 28 juin au 3 juillet. |
| V124 | préface des Saints | **préface commune** aux fêtes des anges | [Norme particulière] la rubrique de la préface des Saints du propre de France l'exclut lorsque la fête a une préface propre « vel fuerit Angelus » (paraphrase de la rubrique reproduite sur introibo.fr). |
| V126 | transféré après le dimanche *in albis* | exact sur le principe ; **en 2035, l'Annonciation (25 mars = Pâques) est aussi empêchée et passe avant saint Joseph** : Annonciation le lundi 2 avril, saint Joseph le mardi 3 avril | [Rubrique] transfert au premier jour libre ; une rubrique particulière donne la préséance à l'Annonciation. Pâques 2035 = 25 mars (calcul du comput) ; dimanche *in albis* = 1er avril. |
| V127 | IIIe classe, blanc, sans Gloria, préface de Pâques | **IIe classe**, blanc, **Gloria**, sans Credo, préface de Pâques | Ordo latin 1962 : « MISSA pr. de vig., Gloria, … sine Credo, praef. pasch. » ; CMAA : « White 2 Cl. ». |
| V130 | dit du 6 au 13 janvier | **dit le 6 janvier seulement** | Ordo latin 1962 : 7, 8, 9, 12 janvier, Sainte Famille et 13 janvier portent « sine Communic. pr. ». |
| V131 | dit jusqu'au vendredi avant la vigile | **dit le jour de l'Ascension seulement** ; la préface de l'Ascension reste dite jusqu'au vendredi avant la vigile de la Pentecôte | Ordo latin 1962 : du vendredi après l'Ascension au vendredi suivant, féries, dimanche et fêtes de saints : « praef. Ascens., sine Communic. pr. » ; [Rubrique] n. 490 pour la préface. |

## Points résolus

| N° | Réponse retenue | Appliqué dans |
|---|---|---|
| V120 | Fête-Dieu et Transfiguration : préface commune [Rubrique, nn. 484, 498]. | `js/ordo/ordo.js` (Fête-Dieu), `js/ordo/sanctoral.js` (6 août) |
| V121 | Chaire de saint Pierre (22 février) : Credo dit [Rubrique, n. 475]. | `js/ordo/sanctoral.js` |
| V122 | Saint Barnabé (11 juin) : Credo dit [Rubrique, n. 475] ; 30 juin : Credo omis [Rubrique, n. 476], préface des Apôtres [Rubrique, n. 497]. | `js/ordo/sanctoral.js` |
| V123 | 3 juillet : saint Irénée, évêque et martyr, IIIe classe ; saint Léon II supprimé [Acte officiel, calendrier 1960]. | `js/ordo/sanctoral.js` |
| V124 | Fêtes des anges en France : préface commune (exclusion des anges par la rubrique de la préface des Saints) [Norme particulière]. | `js/ordo/ordo.js` (genre « ange ») |
| V125 | 2–5 janvier : IVe classe, messe du 1er janvier, Gloria, sans Credo, préface de la Nativité, sans Communicantes propre. 7–12 janvier : IVe classe, messe de l'Épiphanie (ou du 1er dimanche après l'Épiphanie après celui-ci), Gloria, sans Credo, préface de l'Épiphanie, sans Communicantes propre. Féries du temps pascal : IVe classe, messe du dimanche précédent, Gloria, sans Credo, préface pascale ; après l'Ascension, préface de l'Ascension [Rubrique, nn. 431, 476, 484–485, 489–490 ; ordo latin 1962]. | `js/ordo/ordo.js` |
| V126 | Saint Joseph empêché par la Semaine sainte : transfert au premier jour libre après le dimanche *in albis*, l'Annonciation, si elle est aussi transférée, passant en premier. Cas 2035 : Annonciation lundi 2 avril, saint Joseph mardi 3 avril. | `js/ordo/ordo.js` |
| V127 | Vigile de l'Ascension : IIe classe, blanc, Gloria, sans Credo, préface de Pâques. | `js/ordo/ordo.js` |
| V128 | Dédicace des basiliques Saint-Pierre et Saint-Paul (18 novembre) : préface commune. | `js/ordo/sanctoral.js` |
| V129 | 13 janvier un dimanche : Sainte Famille célébrée, Baptême de Notre-Seigneur omis. | `js/ordo/ordo.js` |
| V130 | Communicantes propre de l'Épiphanie : 6 janvier seulement. | `js/ordo/ordo.js` |
| V131 | Communicantes propre de l'Ascension : jour de la fête seulement ; préface de l'Ascension jusqu'au vendredi avant la vigile de la Pentecôte. | `js/ordo/ordo.js` |
| V132 | Vigile de la Pentecôte : Gloria, sans Credo, préface du Saint-Esprit (avec *hodierna die*), Communicantes et *Hanc igitur* propres de la Pentecôte. | `js/ordo/ordo.js` |

## Sources

- [Rubrique] Rubricae generales Missalis 1960, nn. 431, 475–476, 484–485, 489–490, 497–498, 501 ; trad. anglaise P. Murphy : archive.ccwatershed.org/media/pdfs/20/11/19/23-29-59_0.pdf
- Ordo latin 1962, mois de janvier et de mai (documents Google Docs, année non indiquée ; jours de semaine concordant avec 2026) : docs.google.com/document/d/1s2tg8U6GTrnZGpXZ3MHI8A2baucwJOtP et docs.google.com/document/d/15eEgpTEpbmeCiESEZYB4sD2FCwIV6wcO
- 1962ordo.today (13 janvier ; vigile de la Pentecôte, p=3927)
- mcitl.blogspot.com (Transfiguration, 13 janvier 2026 : mentions « 1954 only » / « 1962 »)
- A Catholic Life ; ordorecitandi.blogspot.com (Corpus Christi, Sainte Famille, dimanche après l'Ascension)
- media.churchmusicassociation.org, Easter-Ascension-Vigil.pdf (« White 2 Cl. »)
- extraordinaryform.org, propres du 18 novembre
- Wikipedia, « General Roman Calendar of 1960 » (saint Léon II, saint Irénée)
- introibo.fr, préface des Saints (propre de France), rubrique d'emploi (paraphrase)
- J. Zuhlsdorf (WDTPRS), 2008, sur le transfert de saint Joseph et de l'Annonciation en 1962

Hypothèse : ces réponses supposent le Missel de 1962 sans les ajouts postérieurs (préfaces de 2020) et, pour V124, l'usage du propre de France.
