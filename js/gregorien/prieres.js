/* =========================================================================
   js/gregorien/prieres.js — Partitions grégoriennes de l’onglet Prières
   -------------------------------------------------------------------------
   Une partition par prière demandée (ancre : <article data-priere="…">),
   découpée en pièces : chaque pièce est la mélodie d'un élément de la prière
   (numéro de l'élément dans sa liste « elements », compté à partir de 0) et
   prend la place de son texte dans l'affichage « Partition ». Les rubriques
   restent entre les pièces ; un élément sans pièce reste en latin.
   Format et règles : .claude/rules/gregorien.md. Les notes sont celles du
   fichier nommé dans origine.fichier (sources/gregorien/, hors git) :
   en-tête, clé et pièces mises bout à bout le redonnent exactement
   (outils/verifier-gregorien.js le contrôle groupe par groupe).
   ========================================================================= */

var GREGORIEN_PRIERES = [
  {
    ancre: 'benediction-de-la-table',
    titre: 'Benedíctio mensæ, repas de midi et repas du soir',
    lecture: 'separee',               // pièces distinctes : chacune se lit seule
    origine: {
      type: 'document',
      livre: 'Benedictiones mensæ, monastère Saint-Benoît de Nursie, 2008',
      document: 'benedictiones-mensae.pdf',
      pages: '3 à 10 et 15 à 23',
      fichier: 'benedictio-mensae.gabc',
      validation: '2026-12-22'
    },
    ref: 'G01',
    note: 'Pièces du texte du site seulement (sans Iube domne, Tu autem ni psaume) ; réponse Benedícite non notée dans le document, donc absente ; Benedicámus et Deo grátias en cadence principale. Graphies du document gardées : Aperis, benefi-ci-is, Sancti, princípio en trois syllabes au second Gloria. Intonation Pater noster chantée comme dans le document : G01. Repas du soir (validé le 22/12) : Memóriam imprimé en une seule pièce, coupée à l’astérisque entre le ℣ et le ℟ du site ; Glória Patri après Memóriam : intonation seule, comme imprimée ; Retribúere à Fidélium : le document renvoie à la forme de midi, pièces reprises telles quelles.',
    entete: String.raw`name: Benedictio mensae (ante et post prandium, ante cœnam et in fine cœnæ);
book: Benedictiones mensae, Monasterium Sancti Benedicti, Nursia, 2008;
transcriber: Ad altare Dei, d'après le document, pièces du texte du site seulement, reprises du repas du soir recopiées de la forme de midi;
initial-style: 1;`,
    cle: 'c3',
    pieces: [
      { element: 4, gabc: String.raw`Be(h)ne(h)dí(h')ci(f)te.(f.) (::)` },
      { element: 7, gabc: String.raw`<sp>V/</sp> O(h)cu(h)li(h) óm(h)ni(h)um(h_') †() in(h) te(h) spe(h)rant,(h) Dó(h)mi(f)ne,(f) †(,) et(h) tu(h) das(h) es(h)cam(h) il(h)ló(h)rum(h) in(h) tém(h)po(h)re(h) op(g)por(f)tú(h)no.(h) *(;) A(h)pe(h)ris(h) tu(h) ma(h)num(h) tu(h)am,(h) et(h) im(h)ples(h) om(h)ne(h) á(h)ni(h)mal(h) be(h)ne(h)di(h)cti(h)ó(h)ne.(f.) (:)` },
      { element: 8, gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri(g') et(f) Fí(h')li(h)o:(h.) *(;) et(h) Spi(h)rí(h)tu(h)i(h) San(h)cto.(f.) Si(h)cut(h) e(h)rat(h) in(h) prin(h)cí(h)pi(h)o,(h) et(h) nunc,(g) et(f) sem(h)per :(h.) *(;) et(h) in(h) sǽ(h)cu(h)la(h) sæ(h)cu(h)ló(h)rum.(h) A(h)men.(f.) (::)` },
      { element: 9, gabc: String.raw`Ký(h)ri(h)e(h) e(h)lé(h')i(h)son.(h.) (::) Chri(h)ste(h) e(h)lé(h')i(h)son.(h.) (;) Ký(h)ri(h)e(h) e(h)lé(h')i(f)son.(f.) (::)` },
      { element: 11, gabc: String.raw`Pa(h)ter(h) no(h)ster.(h.) (::) <i>secreto.</i>()` },
      { element: 12, gabc: String.raw`<sp>V/</sp> Et(h) ne(h) nos(h) in(h)dú(h)cas(h) in(h) ten(h)ta(h)ti(h)ó(h)nem.(f.) (::)` },
      { element: 13, gabc: String.raw`<sp>R/</sp> Sed(h) lí(h)be(h)ra(h) nos(h) a(h) ma(h)lo.(f.) (::)` },
      { element: 14, gabc: String.raw`O(h)ré(h)mus.(f.) Bé(h)ne(h)dic,(h) Dó(h)mi(h)ne,(h) nos(h) et(h) hæc(h) tu(g)a(f') do(h)na,(h.) *(;) quæ(h) de(h) tu(h)a(h) lar(h)gi(h)tá(h)te(h) su(h)mus(h) sum(h)ptú(h.)ri.(d.) (:) Per(h) Chri(h)stum(h) Dó(h)mi(h)num(h) no(h)strum.(f.) (::)` },
      { element: 15, gabc: String.raw`<sp>R/</sp> A(h)men.(h.) (::)` },
      { element: 17, gabc: String.raw`Men(h)sæ(h) cæ(h)lé(h)stis(g') par(f)tí(h')ci(h)pes(h) *(;) fá(h)ci(h)at(h) nos(h) Rex(h) æ(h)tér(h)næ(h) gló(h')ri(h)æ.(h.) (::)` },
      { element: 18, gabc: String.raw`<sp>R/</sp> A(h)men.(h.) (::)` },
      { element: 20, gabc: String.raw`<sp>V/</sp> Con(h)fi(h)te(h)án(h)tur(h) ti(h)bi(h) Dó(h)mi(h)ne(h) óm(h)ni(h)a(h) ó(h)pe(h)ra(h) tu(h)a.(f.) (::)` },
      { element: 21, gabc: String.raw`<sp>R/</sp> Et(h) San(h)cti(h) tu(h)i(h) be(h)ne(h)dí(h)cant(h) ti(h)bi.(f.) (::)` },
      { element: 22, gabc: String.raw`<sp>V/</sp> Gló(h)ri(h)a(h) Pa(h)tri,(g') et(f) Fí(h)li(h)o :(h.) *(;) et(h) Spi(h)rí(h)tu(h)i(h) San(h)cto.(f.) (::) <sp>R/</sp> Si(h)cut(h) e(h)rat(h) in(h) prin(h)cí(h)pio,(h) et(h) nunc,(g) et(f) sem(h)per ;(h.) *(;) et(h) in(h) sǽ(h)cu(h)la(h) sæ(h)cu(h)ló(h)rum.(h) (:) A(h)men.(f.) (::)` },
      { element: 23, gabc: String.raw`A(h)gi(h)mus(h) ti(h)bi(h) grá(h)ti(h)as(h) om(h)ní(h)po(h)tens(h) De(h)us(f.) †(,) pro(h) u(h)ni(h)vér(h)sis(h) be(h)ne(h)fi(h)ci(g)is(f') tu(h)is :(h.) *(;) Qui(h) vi(h)vis(h) et(h) re(h)gnas(h) in(h) sǽ(h)cu(h)la(h) sæ(h)cu(h)ló(h)rum.(f.) (::)` },
      { element: 24, gabc: String.raw`<sp>R/</sp> A(h)men.(h.) (::)` },
      { element: 26, gabc: String.raw`Re(h)tri(h)bú(h)e(h)re(h) di(h)gná(h)re(h) Dó(h')mi(f)ne,(f.) †(,) óm(h)ni(h)bus(h) no(h)bis(h) bo(h)na(h) fa(h)ci(h)én(h)ti(h)bus(h) prop(h)ter(h) no(g)men(f') tu(h)um(h.) *(;) vi(h)tam(h) æ(h)tér(h)nam.(f.) (::)` },
      { element: 27, gabc: String.raw`<sp>R/</sp> A(h)men.(h.) (::)` },
      { element: 28, gabc: String.raw`<sp>V/</sp> Be(h)ne(h)di(h)cá(h)mus(h) Dó(f')mi(f)no.(f.) (::)` },
      { element: 29, gabc: String.raw`<sp>R/</sp> De(h)o(h) grá(f')ti(f)as.(f.) (::)` },
      { element: 30, gabc: String.raw`<sp>V/</sp> Fi(d)dé(d)li(d)um(d) á(d)ni(d)mæ(d) per(d) mi(d)se(d)ri(d)cór(d)di(d)am(d) De(d)i(d) re(d)qui(d)és(d)cant(d) in(d) pa(d)ce.(d.) (::)` },
      { element: 31, gabc: String.raw`<sp>R/</sp> A(d)men.(d.) (::)` },
      { element: 39, gabc: String.raw`Be(h)ne(h)dí(h')ci(f)te.(f.) (::)` },
      { element: 42, gabc: String.raw`<sp>V/</sp> E(h)dent(h) páu(h)pe(h)res(h) †() et(h) sa(h)tu(h)ra(h)bún(h)tur,(f) †(,) et(h) lau(h)da(h)bunt(h) Dó(h)mi(h)num(h) qui(h) re(h)quí(g)runt(f') e(h)um :(h.) *(;) vi(h)vent(h) cor(h)da(h) e(h)ó(h)rum(h) in(h) sǽ(h)cu(h)lum(h) sǽ(h')cu(f)li.(f.) (:)` },
      { element: 43, gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri,(g') et(f) Fí(h)li(h)o :(h.) *(;) et(h) Spi(h)rí(h)tu(h)i(h) San(h)cto.(f.) (::) <sp>R/</sp> Si(h)cut(h) e(h)rat(h) in(h) prin(h)cí(h)pio,(h) et(h) nunc,(g) et(f) sem(h)per ;(h.) *(;) et(h) in(h) sǽ(h)cu(h)la(h) sæ(h)cu(h)ló(h)rum.(h) (:) A(h)men.(f.) (::)` },
      { element: 44, gabc: String.raw`Ký(h)ri(h)e(h) e(h)lé(h')i(h)son.(h.) (::) Chri(h)ste(h) e(h)lé(h')i(h)son.(h.) (;) Ký(h)ri(h)e(h) e(h)lé(h')i(f)son.(f.) (::)` },
      { element: 46, gabc: String.raw`Pa(h)ter(h) no(h)ster.(h.) (::) <i>secreto.</i>()` },
      { element: 47, gabc: String.raw`<sp>V/</sp> Et(h) ne(h) nos(h) in(h)dú(h)cas(h) in(h) ten(h)ta(h)ti(h)ó(h)nem.(f.) (::)` },
      { element: 48, gabc: String.raw`<sp>R/</sp> Sed(h) lí(h)be(h)ra(h) nos(h) a(h) ma(h)lo.(f.) (::)` },
      { element: 49, gabc: String.raw`O(h)ré(h)mus.(f.) (,) Bé(h)ne(h)dic,(h) Dó(h)mi(h)ne,(h) nos(h) et(h) hæc(h) tu(g)a(f') do(h)na,(h.) *(;) quæ(h) de(h) tu(h)a(h) lar(h)gi(h)tá(h)te(h) su(h)mus(h) sum(h)ptú(h.)ri.(d.) (:) Per(h) Chri(h)stum(h) Dó(h)mi(h)num(h) no(h)strum.(f.) (::)` },
      { element: 50, gabc: String.raw`<sp>R/</sp> A(h)men.(h.) (::)` },
      { element: 52, gabc: String.raw`Ad(h) cœ(h)nam(h) vi(h)tæ(g) æ(f)tér(h)næ(h.) *(;) per(h)dú(h)cat(h) nos(h) Rex(h) æ(h)tér(h)næ(h) gló(h')ri(d)æ.(d.) (::)` },
      { element: 53, gabc: String.raw`<sp>R/</sp> A(h)men.(h.) (::)` },
      { element: 55, gabc: String.raw`<sp>V/</sp> Me(h)mó(h)ri(h)am(h_') †() fe(h)cit(h) mi(h)ra(h)bí(h)li(h)um(h) su(h)ó(h)rum(f.) †(,) mi(h)sé(h)ri(h)cors(h) et(h) mi(h)se(h)rá(g)tor(f) Dó(h')mi(h)nus(h.) *(;)` },
      { element: 56, gabc: String.raw`es(h)cam(h) de(h)dit(h) ti(h)mén(h)ti(h)bus(h) se.(f.) (:)` },
      { element: 57, gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri(g') (::)` },
      { element: 58, gabc: String.raw`Be(h)ne(h)díc(h)tus(h) De(h)us(h) in(h) do(h)nis(h) su(h)is(f.) †(,) et(h) sanc(h)tus(h) in(h) óm(h)ni(h)bus(h) o(h)pé(h)ri(g)bus(f') su(h)is :(h.) *(;) Qui(h) vi(h)vit(h) et(h) re(h)gnat(h) in(h) sǽ(h)cu(h)la(h) sæ(h)cu(h)ló(h)rum.(f.) (::)` },
      { element: 59, gabc: String.raw`<sp>R/</sp> A(h)men.(h.) (::)` },
      { element: 61, gabc: String.raw`Re(h)tri(h)bú(h)e(h)re(h) di(h)gná(h)re(h) Dó(h')mi(f)ne,(f.) †(,) óm(h)ni(h)bus(h) no(h)bis(h) bo(h)na(h) fa(h)ci(h)én(h)ti(h)bus(h) prop(h)ter(h) no(g)men(f') tu(h)um(h.) *(;) vi(h)tam(h) æ(h)tér(h)nam.(f.) (::)` },
      { element: 62, gabc: String.raw`<sp>R/</sp> A(h)men.(h.) (::)` },
      { element: 63, gabc: String.raw`<sp>V/</sp> Be(h)ne(h)di(h)cá(h)mus(h) Dó(f')mi(f)no.(f.) (::)` },
      { element: 64, gabc: String.raw`<sp>R/</sp> De(h)o(h) grá(f')ti(f)as.(f.) (::)` },
      { element: 65, gabc: String.raw`<sp>V/</sp> Fi(d)dé(d)li(d)um(d) á(d)ni(d)mæ(d) per(d) mi(d)se(d)ri(d)cór(d)di(d)am(d) De(d)i(d) re(d)qui(d)és(d)cant(d) in(d) pa(d)ce.(d.) (::)` },
      { element: 66, gabc: String.raw`<sp>R/</sp> A(d)men.(d.) (::)` }
    ]
  },
  {
    /* Versets propres des temps (Noël, Épiphanie, octave de Pâques,
       Ascension, Pentecôte) : dans la bénédiction de la table, ils
       remplacent sur place ceux des autres jours (variantes de
       js/prieres/usuelles.js) ; chaque pièce est placée par le repère de son
       élément, « <repas>-<temps>-<élément> », le même verset au repas de
       midi et au repas du soir */
    ancre: 'benediction-de-la-table',
    titre: 'Benedíctio mensæ, versets propres des temps',
    lecture: 'separee',
    origine: {
      type: 'document',
      livre: 'Benedictiones mensæ, monastère Saint-Benoît de Nursie, 2008',
      document: 'benedictiones-mensae.pdf',
      pages: '25, 26, 29, 30, 39, 44, 45, 47 et 48',
      fichier: 'benedictio-mensae-temps.gabc',
      validation: '2026-12-25'
    },
    note: 'Chaque verset imprimé en une seule pièce (℣, astérisque, fin du ℟), coupée à l’astérisque entre le ℣ et le ℟ du site, comme Memóriam ; Glória Patri tel qu’imprimé : en entier à Noël avant le repas, en intonation ailleurs. Pâques : le document fait redire Hæc dies avec son Glória Patri à la fin du repas, pièces reprises telles quelles ; une note sur l’astérisque, sans barre, comme imprimée. Imprimé tel quel : Glória Patri finissant sur la récitation après Omnes de Saba ; allelúia du ℟ finissant sur la récitation à Spíritus Dómini ; óm-nia et scién-tiam en deux syllabes, prin-cí-pio en trois. Jeudi, Vendredi et Samedi saints : versets sans chant dans le document, sans pièce.',
    entete: String.raw`name: Benedictio mensae, versus proprii temporum;
book: Benedictiones mensae, Monasterium Sancti Benedicti, Nursia, 2008;
transcriber: Ad altare Dei, d'après le document, versets du temps seulement, chacun recopié pour le repas de midi et pour le repas du soir;
initial-style: 1;`,
    cle: 'c3',
    pieces: [
      { element: 'midi-noel-verset-avant', gabc: String.raw`<sp>V/</sp> Ver(h)bum(h_') †() ca(h)ro(h) fac(h)tum(h) est,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'midi-noel-repons-avant', gabc: String.raw`et(h) ha(h)bi(h)tá(h)vit(h) in(h) no(h)bis,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'midi-noel-gloria-avant', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri,(g') et(f) Fí(h)li(h)o :(h.) *(;) et(h) Spi(h)rí(h)tu(h)i(h) San(h)cto.(f.) (::) <sp>R/</sp> Si(h)cut(h) e(h)rat(h) in(h) prin(h)cí(h)pio,(h) et(h) nunc,(g) et(f) sem(h)per ;(h.) *(;) et(h) in(h) sǽ(h)cu(h)la(h) sæ(h)cu(h)ló(h)rum.(h) A(h)men.(f.) (::)` },
      { element: 'midi-noel-verset-apres', gabc: String.raw`<sp>V/</sp> No(h)tum(h) fe(h)cit(h_') †() Dó(h)mi(h)nus,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'midi-noel-repons-apres', gabc: String.raw`sa(h)lu(h)tá(h)re(h) su(h)um,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'midi-noel-gloria-apres', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri,(g') (::)` },
      { element: 'soir-noel-verset-avant', gabc: String.raw`<sp>V/</sp> Ver(h)bum(h_') †() ca(h)ro(h) fac(h)tum(h) est,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'soir-noel-repons-avant', gabc: String.raw`et(h) ha(h)bi(h)tá(h)vit(h) in(h) no(h)bis,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'soir-noel-gloria-avant', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri,(g') et(f) Fí(h)li(h)o :(h.) *(;) et(h) Spi(h)rí(h)tu(h)i(h) San(h)cto.(f.) (::) <sp>R/</sp> Si(h)cut(h) e(h)rat(h) in(h) prin(h)cí(h)pio,(h) et(h) nunc,(g) et(f) sem(h)per ;(h.) *(;) et(h) in(h) sǽ(h)cu(h)la(h) sæ(h)cu(h)ló(h)rum.(h) A(h)men.(f.) (::)` },
      { element: 'soir-noel-verset-apres', gabc: String.raw`<sp>V/</sp> No(h)tum(h) fe(h)cit(h_') †() Dó(h)mi(h)nus,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'soir-noel-repons-apres', gabc: String.raw`sa(h)lu(h)tá(h)re(h) su(h)um,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'soir-noel-gloria-apres', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri,(g') (::)` },
      { element: 'midi-epiphanie-verset-avant', gabc: String.raw`<sp>V/</sp> Re(h)ges(h) Thar(h)sis(h_') †() et(h) ín(h)su(h)læ(h) mú(h)ne(h)ra(h) óf(h)fe(h)rent,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'midi-epiphanie-repons-avant', gabc: String.raw`re(h)ges(h) A(h)ra(h)bum(h) et(h) Sa(h)ba(h) do(h)na(h) ad(h)dú(h)cent,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'midi-epiphanie-gloria-avant', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'midi-epiphanie-verset-apres', gabc: String.raw`<sp>V/</sp> O(h)mnes(h_') †() de(h) Sa(h)ba(h) vé(h)ni(h)ent,(h) al(g)le(f)lú(h)ia :(h.) *(;)` },
      { element: 'midi-epiphanie-repons-apres', gabc: String.raw`au(h)rum(h) et(h) thus(h) de(h)fe(h)rén(h)tes,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'midi-epiphanie-gloria-apres', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(h) (::)` },
      { element: 'soir-epiphanie-verset-avant', gabc: String.raw`<sp>V/</sp> Re(h)ges(h) Thar(h)sis(h_') †() et(h) ín(h)su(h)læ(h) mú(h)ne(h)ra(h) óf(h)fe(h)rent,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'soir-epiphanie-repons-avant', gabc: String.raw`re(h)ges(h) A(h)ra(h)bum(h) et(h) Sa(h)ba(h) do(h)na(h) ad(h)dú(h)cent,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'soir-epiphanie-gloria-avant', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'soir-epiphanie-verset-apres', gabc: String.raw`<sp>V/</sp> O(h)mnes(h_') †() de(h) Sa(h)ba(h) vé(h)ni(h)ent,(h) al(g)le(f)lú(h)ia :(h.) *(;)` },
      { element: 'soir-epiphanie-repons-apres', gabc: String.raw`au(h)rum(h) et(h) thus(h) de(h)fe(h)rén(h)tes,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'soir-epiphanie-gloria-apres', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(h) (::)` },
      { element: 'midi-paques-verset-avant', gabc: String.raw`<sp>V/</sp> Hæc(h) di(h)es,(h_') †() quam(h) fe(h)cit(h) Dó(h)mi(h)nus,(h) al(g)le(f')lú(h)ia :(h.) *(h)` },
      { element: 'midi-paques-repons-avant', gabc: String.raw`ex(h)sul(h)te(h)mus(h) et(h) læ(h)té(h)mur(h) in(h) e(h)a,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'midi-paques-gloria-avant', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'midi-paques-verset-apres', gabc: String.raw`<sp>V/</sp> Hæc(h) di(h)es,(h_') †() quam(h) fe(h)cit(h) Dó(h)mi(h)nus,(h) al(g)le(f')lú(h)ia :(h.) *(h)` },
      { element: 'midi-paques-repons-apres', gabc: String.raw`ex(h)sul(h)te(h)mus(h) et(h) læ(h)té(h)mur(h) in(h) e(h)a,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'midi-paques-gloria-apres', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'soir-paques-verset-avant', gabc: String.raw`<sp>V/</sp> Hæc(h) di(h)es,(h_') †() quam(h) fe(h)cit(h) Dó(h)mi(h)nus,(h) al(g)le(f')lú(h)ia :(h.) *(h)` },
      { element: 'soir-paques-repons-avant', gabc: String.raw`ex(h)sul(h)te(h)mus(h) et(h) læ(h)té(h)mur(h) in(h) e(h)a,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'soir-paques-gloria-avant', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'soir-paques-verset-apres', gabc: String.raw`<sp>V/</sp> Hæc(h) di(h)es,(h_') †() quam(h) fe(h)cit(h) Dó(h)mi(h)nus,(h) al(g)le(f')lú(h)ia :(h.) *(h)` },
      { element: 'soir-paques-repons-apres', gabc: String.raw`ex(h)sul(h)te(h)mus(h) et(h) læ(h)té(h)mur(h) in(h) e(h)a,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'soir-paques-gloria-apres', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'midi-ascension-verset-avant', gabc: String.raw`<sp>V/</sp> A(h)scén(h)dit(h) De(h)us(h_') †() in(h) iu(h)bi(h)la(h)ti(h)ó(h)ne,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'midi-ascension-repons-avant', gabc: String.raw`et(h) Dó(h)mi(h)nus(h) in(h) vo(h)ce(h) tu(h)bæ,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'midi-ascension-gloria-avant', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'midi-ascension-verset-apres', gabc: String.raw`<sp>V/</sp> A(h)scén(h)dens(h) Chri(h)stus(h_') †() in(h) al(h)tum,(h) al(g)le(f)lú(h)ia :(h.) *(;)` },
      { element: 'midi-ascension-repons-apres', gabc: String.raw`cap(h)tí(h)vam(h) du(h)xit(h) cap(h)ti(h)vi(h)tá(h)tem,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'midi-ascension-gloria-apres', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'soir-ascension-verset-avant', gabc: String.raw`<sp>V/</sp> A(h)scén(h)dit(h) De(h)us(h_') †() in(h) iu(h)bi(h)la(h)ti(h)ó(h)ne,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'soir-ascension-repons-avant', gabc: String.raw`et(h) Dó(h)mi(h)nus(h) in(h) vo(h)ce(h) tu(h)bæ,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'soir-ascension-gloria-avant', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'soir-ascension-verset-apres', gabc: String.raw`<sp>V/</sp> A(h)scén(h)dens(h) Chri(h)stus(h_') †() in(h) al(h)tum,(h) al(g)le(f)lú(h)ia :(h.) *(;)` },
      { element: 'soir-ascension-repons-apres', gabc: String.raw`cap(h)tí(h)vam(h) du(h)xit(h) cap(h)ti(h)vi(h)tá(h)tem,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'soir-ascension-gloria-apres', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'midi-pentecote-verset-avant', gabc: String.raw`<sp>V/</sp> Spí(h)ri(h)tus(h) Dó(h)mi(h)ni(h_') †() re(h)plé(h)vit(h) or(h)bem(h) ter(h)rá(h)rum,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'midi-pentecote-repons-avant', gabc: String.raw`et(h) hoc(h) quod(h) cón(h)ti(h)net(h) óm(h)nia,(h) scién(h)tiam(h) ha(h)bet(h) vo(h)cis,(h) al(h)le(h)lú(h)ia.(h.) (:)` },
      { element: 'midi-pentecote-gloria-avant', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'midi-pentecote-verset-apres', gabc: String.raw`<sp>V/</sp> Re(h)plé(h)ti(h) sunt(h) om(h)nes(h_') †() Spí(h)ri(h)tu(h) San(h)cto,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'midi-pentecote-repons-apres', gabc: String.raw`et(h) cœ(h)pé(h)runt(h) lo(h)qui,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'midi-pentecote-gloria-apres', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'soir-pentecote-verset-avant', gabc: String.raw`<sp>V/</sp> Spí(h)ri(h)tus(h) Dó(h)mi(h)ni(h_') †() re(h)plé(h)vit(h) or(h)bem(h) ter(h)rá(h)rum,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'soir-pentecote-repons-avant', gabc: String.raw`et(h) hoc(h) quod(h) cón(h)ti(h)net(h) óm(h)nia,(h) scién(h)tiam(h) ha(h)bet(h) vo(h)cis,(h) al(h)le(h)lú(h)ia.(h.) (:)` },
      { element: 'soir-pentecote-gloria-avant', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` },
      { element: 'soir-pentecote-verset-apres', gabc: String.raw`<sp>V/</sp> Re(h)plé(h)ti(h) sunt(h) om(h)nes(h_') †() Spí(h)ri(h)tu(h) San(h)cto,(h) al(g)le(f')lú(h)ia :(h.) *(;)` },
      { element: 'soir-pentecote-repons-apres', gabc: String.raw`et(h) cœ(h)pé(h)runt(h) lo(h)qui,(h) al(h)le(h)lú(h)ia.(f.) (:)` },
      { element: 'soir-pentecote-gloria-apres', gabc: String.raw`Gló(h)ri(h)a(h) Pa(h)tri.(g') (::)` }
    ]
  },
  {
    ancre: 'litanies-sainte-vierge',
    titre: 'Litániæ Lauretánæ : Kýrie, Christe audi nos',
    origine: { type: 'gregobase', numero: 15538, livre: 'Liber Usualis, 1961', fichier: 'gregobase-15538.gabc' },
    entete: String.raw`name: Litaniae Lauretanae;
office-part: Supplicatio;
book: The Liber Usualis, 1961;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`KY(ixhi)ri(g)e(g') e(f)lé(g')i(h)son.(h.) <i>ij.</i>(::) Chri(ixhi)ste(g') e(f)lé(g')i(h)son.(h.) <i>ij.</i>(::) Ký(ixhi)ri(g)e(g') e(f)lé(g')i(h)son.(h.) <i>ij.</i>(::)` },
      { element: 3, gabc: String.raw`Chri(f)ste(gh) au(f')di(g) nos.(f.) <i>ij.</i>(::) Chri(f)ste(g') ex(h)áu(f')di(g) nos.(f.) <i>ij.</i>(::) (h+)` }
    ]
  },
  {
    ancre: 'litanies-sainte-vierge',
    titre: 'Litániæ Lauretánæ : Trinité, invocations, Agnus Dei',
    origine: {
      type: 'document',
      livre: 'Liber Usualis, 1961',
      document: 'livres/liberusualis-1961.pdf',
      pages: '1857 et 1858',
      fichier: 'lu1961-litanies-lorette.gabc',
      validation: '2026-12-22'
    },
    note: 'Relevé du livre : la formule du tableau est appliquée à chaque invocation selon la colonne où le livre place chaque syllabe ; note creuse pour une syllabe de plus ; répons noté à la première invocation de la série seulement, comme dans le livre (il se répète après chacune).',
    entete: String.raw`name: Litaniae Lauretanae (Pater de caelis, invocationes, Agnus Dei);
book: Liber Usualis, 1961;
transcriber: Ad altare Dei, relevé sur le livre ; formule du tableau appliquée à chaque invocation, colonne par colonne, comme le livre l’imprime ; répons écrit à la première invocation de la série seulement, comme dans le livre;
initial-style: 0;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`Pa(h)ter(h) de(h) cæ(g)lis,(h) De(ixi)us,(g.) (:) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Fi(h)li,(h) Re(h)démp(h)tor(h) mun(g)di,(h) De(ixi)us,(g.) (:) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Spí(h)ri(h)tus(h) Sanc(g)te,(h) De(ixi)us,(g.) (:) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Sanc(h)ta(h) Trí(h)ni(h)tas,(h) u(g)nus(h) De(ixi)us,(g.) (:) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::)` },
      { element: 5, gabc: String.raw`San(h)cta(g) Ma(h)rí(ixir1)a,(g.) (:) o(g)ra(f) pro(g) no(hr1)bis.(h.) (::) San(h)cta(h) De(g)i(h) Gé(ixir1)ni(gr)trix,(g.) (::) San(h)cta(h) Vir(g)go(h) vír(ixir1)gi(gr)num,(g.) (::) Ma(hg)ter(h) Chri(ixir1)sti,(g.) (::) Ma(h)ter(h) di(h)ví(g)næ(h) grá(ixir1)ti(gr)æ,(g.) (::) Ma(h)ter(g) pu(h)rís(ixir1)si(gr)ma,(g.) (::) Ma(h)ter(g) ca(h)stís(ixir1)si(gr)ma,(g.) (::) Ma(h)ter(h) in(h)vi(g)o(h)lá(ixir1)ta,(g.) (::) Ma(h)ter(h) in(h)te(g)me(h)rá(ixir1)ta,(g.) (::) Ma(h)ter(g) a(h)má(ixir1)bi(gr)lis,(g.) (::) Ma(h)ter(h) ad(g)mi(h)rá(ixir1)bi(gr)lis,(g.) (::) Ma(h)ter(h) bo(h)ni(g) con(h)sí(ixir1)li(gr)i,(g.) (::) Ma(h)ter(h) Cre(g)a(h)tó(ixir1)ris,(g.) (::) Ma(h)ter(h) Sal(g)va(h)tó(ixir1)ris,(g.) (::) Vir(h)go(h) pru(g)den(h)tís(ixir1)si(gr)ma,(g.) (::) Vir(h)go(h) ve(g)ne(h)rán(ixir1)da,(g.) (::) Vir(h)go(h) præ(g)di(h)cán(ixir1)da,(g.) (::) Vir(hg)go(h) po(ixir1)tens,(g.) (::) Vir(hg)go(h) cle(ixir1)mens,(g.) (::) Vir(h)go(g) fi(h)dé(ixir1)lis,(g.) (::) Spé(h)cu(h)lum(g) iu(h)stí(ixir1)ti(gr)æ,(g.) (::) Se(h)des(h) sa(g)pi(h)én(ixir1)ti(gr)æ,(g.) (::) Cau(h)sa(h) no(h)stræ(g) læ(h)tí(ixir1)ti(gr)æ,(g.) (::) Vas(h) spi(h)ri(g)tu(h)á(ixir1)le,(g.) (::) Vas(h) ho(g)no(h)rá(ixir1)bi(gr)le,(g.) (::) Vas(h) in(h)sí(h)gne(h) de(h)vo(g)ti(h)ó(ixir1)nis,(g.) (::) Ro(hg)sa(h) mý(ixir1)sti(gr)ca,(g.) (::) Tur(h)ris(g) Da(h)ví(ixir1)di(gr)ca,(g.) (::) Tur(h)ris(g) e(h)búr(ixir1)ne(gr)a,(g.) (::) Do(hg)mus(h) áu(ixir1)re(gr)a,(g.) (::) Fœ́(h)de(g)ris(h) ar(ixir1)ca,(g.) (::) Iá(h)nu(g)a(h) cæ(ixir1)li,(g.) (::) Stel(h)la(h) ma(g)tu(h)tí(ixir1)na,(g.) (::) Sa(h)lus(h) in(g)fir(h)mó(ixir1)rum,(g.) (::) Re(h)fú(h)gi(h)um(h) pec(g)ca(h)tó(ixir1)rum,(g.) (::) Con(h)so(h)lá(h)trix(h) af(g)flic(h)tó(ixir1)rum,(g.) (::) Au(h)xí(h)li(h)um(h) Chri(h)sti(g)a(h)nó(ixir1)rum,(g.) (::) Re(h)gí(h)na(h) An(g)ge(h)ló(ixir1)rum,(g.) (::) Re(h)gí(h)na(h) Pa(h)tri(g)ar(h)chá(ixir1)rum,(g.) (::) Re(h)gí(h)na(h) Pro(g)phe(h)tá(ixir1)rum,(g.) (::) Re(h)gí(h)na(h) A(h)po(g)sto(h)ló(ixir1)rum,(g.) (::) Re(h)gí(g)na(h) Már(ixir1)ty(gr)rum,(g.) (::) Re(h)gí(h)na(h) Con(g)fes(h)só(ixir1)rum,(g.) (::) Re(h)gí(g)na(h) Vír(ixir1)gi(gr)num,(g.) (::) Re(h)gí(h)na(h) Sanc(h)tó(g)rum(h) óm(ixir1)ni(gr)um,(g.) (::) Re(h)gí(h)na(h) si(h)ne(h) la(h)be(h) o(h)ri(h)gi(h)ná(h)li(g) con(h)cép(ixir1)ta,(g.) (::) Re(h)gí(h)na(h) in(h) cæ(h)lum(g) as(h)súmp(ixir1)ta,(g.) (::) Re(h)gí(h)na(h) sa(h)cra(h)tís(h)si(h)mi(g) Ro(h)sá(ixir1)ri(gr)i,(g.) (::) Re(h)gí(g)na(h) pa(ixir1)cis.(g.) (::)` },
      { element: 6, gabc: String.raw`A(f)gnus(g) De(ixhi)i,(h.) (,) qui(j) tol(ixi)lis(h) pec(h)cá(h)ta(f) mun(g)di,(h.) (:) par(h)ce(h) no(g)bis,(f) Dó(g)mi(f)ne.(f.) (::) A(f)gnus(g) De(ixhi)i,(h.) (,) qui(j) tol(ixi)lis(h) pec(h)cá(h)ta(f) mun(g)di,(h.) (:) ex(h)áu(h)di(g) nos,(f) Dó(g)mi(f)ne.(f.) (::) A(f)gnus(g) De(ixhi)i,(h.) (,) qui(j) tol(ixi)lis(h) pec(h)cá(h)ta(f) mun(g)di,(h.) (:) mi(h)se(h)ré(g)re(f) no(g.)bis.(f.) (::)` }
    ]
  },
  {
    ancre: 'litanies-sacre-coeur',
    titre: 'Litániæ sacratíssimi Cordis Iesu : Kyrie, Trinité, invocations',
    origine: {
      type: 'document',
      livre: 'Liber Usualis, 1961',
      document: 'livres/liberusualis-1961.pdf',
      pages: '1877 et 1878',
      fichier: 'lu1961-litanies-sacre-coeur.gabc',
      validation: '2026-12-22'
    },
    note: 'Relevé du livre : la formule du tableau est appliquée à chaque invocation selon la colonne où le livre place chaque syllabe ; note creuse pour une syllabe de plus ; répons noté à la première invocation de la série seulement, comme dans le livre (il se répète après chacune).',
    entete: String.raw`name: Litaniae Sacratissimi Cordis Jesu (Kyrie, Pater de caelis, invocationes);
book: Liber Usualis, 1961;
transcriber: Ad altare Dei, relevé sur le livre ; formule du tableau appliquée à chaque invocation, colonne par colonne, comme le livre l’imprime ; répons écrit à la première invocation de la série seulement, comme dans le livre;
initial-style: 0;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`Ky(e)ri(e)e(e) e(eg)lé(g)i(f)son.(e.) <i>ij</i>(::s) Chri(e)ste(e) e(eg)lé(g)i(f)son.(e.) <i>ij</i>(::) Ký(e)ri(e)e(e) e(eg)lé(g)i(f)son.(e.) <i>ij</i>(::)` },
      { element: 2, gabc: String.raw`Chri(eg)ste(gh) au(h)di(h) nos.(e.) <i>ij</i>(::) Chri(eg)ste(g) e(h)xáu(h)di(h) nos.(e.) <i>ij</i>(::)` },
      { element: 3, gabc: String.raw`Pa(ef)ter(e) de(e) cæ(e)lis,(g) De(gvFE)us,(e.) (;) mi(h)se(g)ré(i)re(h) no(e.)bis.(e.) (::) Fi(ef)li,(e) Re(e)démp(e)tor(e) mun(e)di,(g) De(gvFE)us,(e.) (;) mi(h)se(g)ré(i)re(h) no(e.)bis.(e.) (::) Spí(ef)ri(e)tus(e) Sanc(e)te,(g) De(gvFE)us,(e.) (;) mi(h)se(g)ré(i)re(h) no(e.)bis.(e.) (::) Sanc(ef)ta(e) Trí(e)ni(e)tas,(e) u(e)nus(g) De(gvFE)us,(e.) (;) mi(h)se(g)ré(i)re(h) no(e.)bis.(e.) (::)` },
      { element: 4, gabc: String.raw`Cor(e) Ie(ef)su,(e.) Fí(e)li(e)i(e) Pa(e)tris(e) æ(g)tér(gvFE)ni,(e.) (;) mi(h)se(g)ré(i)re(h) no(e.)bis.(e.) (::) Cor(e) Ie(ef)su,(e.) in(e) si(e)nu(e) Vír(e)gi(e)nis(e) Ma(e)tris(e) a(e) Spí(e)ri(e)tu(e) Sanc(e)to(e) for(g)má(gvFE)tum,(e.) (::) Cor(e) Ie(ef)su,(e.) Ver(e)bo(e) De(e)i(e) sub(e)stan(e)ti(e)á(e)li(e)ter(e) u(g)ní(gvFE)tum,(e.) (::) Cor(e) Ie(ef)su,(e.) ma(e)ie(e)stá(e)tis(e) in(e)fi(g)ní(gvFE)tæ,(e.) (::) Cor(e) Ie(ef)su,(e.) tem(e)plum(e) De(e)i(g) sanc(gvFE)tum,(e.) (::) Cor(e) Ie(ef)su,(e.) ta(e)ber(e)ná(e)cu(e)lum(e) Al(g)tís(gr)si(gvFE)mi,(e.) (::) Cor(e) Ie(ef)su,(e.) do(e)mus(e) De(e)i(e) et(e) por(e)ta(g) cæ(gvFE)li,(e.) (::) Cor(e) Ie(ef)su,(e.) for(e)nax(e) ar(e)dens(e) ca(e)ri(g)tá(gvFE)tis,(e.) (::) Cor(e) Ie(ef)su,(e.) iu(e)stí(e)ti(e)æ(e) et(e) a(e)mó(e)ris(e) re(e)cep(g)tá(gr)cu(gvFE)lum,(e.) (::) Cor(e) Ie(ef)su,(e.) bo(e)ni(e)tá(e)te(e) et(e) a(e)mó(e)re(g) ple(gvFE)num,(e.) (::) Cor(e) Ie(ef)su,(e.) vir(e)tú(e)tum(e) óm(e)ni(e)um(e) a(g)býs(gvFE)sus,(e.) (::) Cor(e) Ie(ef)su,(e.) om(e)ni(e) lau(e)de(e) di(g)gnís(gr)si(gvFE)mum,(e.) (::) Cor(e) Ie(ef)su,(e.) rex(e) et(e) cen(e)trum(e) óm(e)ni(e)um(g) cór(gr)di(gvFE)um,(e.) (::) Cor(e) Ie(ef)su,(e.) in(e) quo(e) sunt(e) om(e)nes(e) the(e)sáu(e)ri(e) sa(e)pi(e)én(e)ti(e)æ(e) et(e) sci(g)én(gr)ti(gvFE)æ,(e.) (::) Cor(e) Ie(ef)su,(e.) in(e) quo(e) há(e)bi(e)tat(e) om(e)nis(e) ple(e)ni(e)tú(e)do(e) di(e)vi(e)ni(g)tá(gvFE)tis,(e.) (::) Cor(e) Ie(ef)su,(e.) in(e) quo(e) Pa(e)ter(e) si(e)bi(e) be(e)ne(e) com(g)plá(gr)cu(gvFE)it,(e.) (::) Cor(e) Ie(ef)su,(e.) de(e) cu(e)ius(e) ple(e)ni(e)tú(e)di(e)ne(e) om(e)nes(e) nos(e) ac(g)cé(gr)pi(gvFE)mus,(e.) (::) Cor(e) Ie(ef)su,(e.) de(e)si(e)dé(e)ri(e)um(e) cól(e)li(e)um(e) æ(e)ter(g)nó(gvFE)rum,(e.) (::) Cor(e) Ie(ef)su,(e.) pá(e)ti(e)ens(e) et(e) mul(e)tæ(e) mi(e)se(e)ri(g)cór(gr)di(gvFE)æ,(e.) (::) Cor(e) Ie(ef)su,(e.) di(e)ves(e) in(e) om(e)nes(e) qui(e) ín(e)vo(g)cant(gvFE) te,(e.) (::) Cor(e) Ie(ef)su,(e.) fons(e) vi(e)tæ(e) et(e) sanc(e)ti(g)tá(gvFE)tis,(e.) (::) Cor(e) Ie(ef)su,(e.) pro(e)pi(e)ti(e)á(e)ti(e)o(e) pro(e) pec(e)cá(e)tis(g) no(gvFE)stris,(e.) (::) Cor(e) Ie(ef)su,(e.) sa(e)tu(e)rá(e)tum(e) op(g)pró(gr)bri(gvFE)is,(e.) (::) Cor(e) Ie(ef)su,(e.) at(e)trí(e)tum(e) prop(e)ter(e) scé(e)le(e)ra(g) no(gvFE)stra,(e.) (::) Cor(e) Ie(ef)su,(e.) us(e)que(e) ad(e) mor(e)tem(e) o(e)bé(e)di(e)ens(g) fac(gvFE)tum,(e.) (::) Cor(e) Ie(ef)su,(e.) lán(e)ce(e)a(e) per(e)fo(g)rá(gvFE)tum,(e.) (::) Cor(e) Ie(ef)su,(e.) fons(e) to(e)tí(e)us(e) con(e)so(e)la(e)ti(g)ó(gvFE)nis,(e.) (::) Cor(e) Ie(ef)su,(e.) vi(e)ta(e) et(e) re(e)sur(e)réc(e)ti(e)o(g) no(gvFE)stra,(e.) (::) Cor(e) Ie(ef)su,(e.) pax(e) et(e) re(e)con(e)ci(e)li(e)á(e)ti(e)o(g) no(gvFE)stra,(e.) (::) Cor(e) Ie(ef)su,(e.) víc(e)ti(e)ma(e) pec(e)ca(g)tó(gvFE)rum,(e.) (::) Cor(e) Ie(ef)su,(e.) sa(e)lus(e) in(e) te(e) spe(g)rán(gr)ti(gvFE)um,(e.) (::) Cor(e) Ie(ef)su,(e.) spes(e) in(e) te(e) mo(e)ri(g)én(gr)ti(gvFE)um,(e.) (::) Cor(e) Ie(ef)su,(e.) de(e)lí(e)ci(e)æ(e) Sanc(e)tó(e)rum(g) óm(gr)ni(gvFE)um.(e.) (::)` }
    ]
  },
  {
    ancre: 'litanies-sacre-coeur',
    titre: 'Litániæ sacratíssimi Cordis Iesu : Agnus Dei',
    origine: { type: 'gregobase', numero: 19726, livre: 'Liber Usualis, 1961', fichier: 'gregobase-19726.gabc' },
    entete: String.raw`name: Litaniae SS. Cordis Jesu Agnus Dei;
office-part: Supplicatio;
book: The Liber Usualis, 1961 & Antiphonale Monasticum, 1934 & Cantus selecti, 1957;
transcriber: Nguyễn Thiện Tuấn Hoàng;;`,
    cle: 'c4',
    pieces: [
      { element: 5, gabc: String.raw`A(e)gnus(g) De(gvFE)i,(e.) (,) qui(e) tol(f)lis(d) pec(e)cá(f)ta(g) mun(gvFE)di,(e.) (;) par(eh)ce(hg) no(i)bis,(h) Dó(e)mi(e)ne.(e.) (::)  A(e)gnus(g) De(gvFE)i,(e.) (,) qui(e) tol(f)lis(d) pec(e)cá(f)ta(g) mun(gvFE)di,(e.) (;) e(eh)xáu(hg)di(i) nos,(h) Dó(e)mi(e)ne.(e.) (::)  A(e)gnus(g) De(gvFE)i,(e.) (,) qui(e) tol(f)lis(d) pec(e)cá(f)ta(g) mun(gvFE)di,(e.) (;) mi(eh)se(hg)ré(i)re(h) no(e.)bis.(e.) (::)` }
    ]
  },
  {
    ancre: 'litanies-saint-joseph',
    titre: 'Litániæ sancti Ioseph : Kyrie, Trinité, invocations',
    origine: {
      type: 'document',
      livre: 'Liber Usualis, 1961',
      document: 'livres/liberusualis-1961.pdf',
      pages: '1880 et 1881',
      fichier: 'lu1961-litanies-saint-joseph.gabc',
      validation: '2026-12-22'
    },
    note: 'Relevé du livre : la formule du tableau est appliquée à chaque invocation selon la colonne où le livre place chaque syllabe ; note creuse pour une syllabe de plus ; répons noté à la première invocation de la série seulement, comme dans le livre (il se répète après chacune).',
    entete: String.raw`name: Litaniae Sancti Joseph (Kyrie, Pater de caelis, invocationes);
book: Liber Usualis, 1961;
transcriber: Ad altare Dei, relevé sur le livre ; formule du tableau appliquée à chaque invocation, colonne par colonne, comme le livre l’imprime ; répons écrit à la première invocation de la série seulement, comme dans le livre;
initial-style: 0;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(h')ri(h)e(h') e(g)lé(i')i(h)son.(h.) <i>ij.</i>(::) Chri(h)ste(h') e(g)lé(i')i(h)son.(h.) <i>ij.</i>(::) Ký(h')ri(h)e(h') e(g)lé(i')i(h)son.(h.) <i>ij.</i>(::)` },
      { element: 2, gabc: String.raw`Chri(i)ste(ji) au(k')di(j) nos.(h.) <i>ij.</i>(::) Chri(i)ste(j') ex(i)áu(k')di(j) nos.(h.) <i>ij.</i>(::)` },
      { element: 3, gabc: String.raw`Pa(h)ter(h) de(h) cæ(h)lis,(hgh) De(ji)us,(h.) (;) mi(h)se(h')ré(i)re(g') no(i)bis.(h.) (::) Fi(h)li,(h) Re(h)démp(h)tor(h) mun(h)di,(hgh) De(ji)us,(h.) (;) mi(h)se(h')ré(i)re(g') no(i)bis.(h.) (::) Spí(h)ri(h)tus(h) Sanc(h)te,(hgh) De(ji)us,(h.) (;) mi(h)se(h')ré(i)re(g') no(i)bis.(h.) (::) Sanc(h)ta(h) Trí(h)ni(h)tas,(h) u(h)nus(hgh) De(ji)us,(h.) (;) mi(h)se(h')ré(i)re(g') no(i)bis.(h.) (::)` },
      { element: 4, gabc: String.raw`Sanc(h)ta(h) Ma(hgh)rí(ji)a,(h.) (;) o(h')ra(i) pro(g') no(i)bis.(h.) (::) Sanc(h)te(hgh) Io(ji)seph,(h.) (::) Pro(h)les(h) Da(h)vid(hgh) ín(jr)cly(ji)ta,(h.) (::) Lu(h)men(h) Pa(h)tri(h)ar(hgh)chá(ji)rum,(h.) (::) De(h)i(h) Ge(h)ni(h)trí(h)cis(hgh) Spon(ji)se,(h.) (::) Cu(h)stos(h) pu(h)dí(h)ce(hgh) Vír(jr)gi(ji)nis,(h.) (::) Fí(h)li(h)i(h) De(h)i(h) nu(hgh)trí(jr)ci(ji)e,(h.) (::) Chri(h)sti(h) de(h)fén(h)sor(hgh) sé(jr)du(ji)le,(h.) (::) Al(h)mæ(h) Fa(h)mí(h)li(h)æ(hgh) præ(ji)ses,(h.) (::) Io(h)seph(h) iu(hgh)stís(jr)si(ji)me,(h.) (::) Io(h)seph(h) ca(hgh)stís(jr)si(ji)me,(h.) (::) Io(h)seph(h) pru(h)den(hgh)tís(jr)si(ji)me,(h.) (::) Io(h)seph(h) for(hgh)tís(jr)si(ji)me,(h.) (::) Io(h)seph(h) o(h)be(h)di(h)en(hgh)tís(jr)si(ji)me,(h.) (::) Io(h)seph(h) fi(h)de(hgh)lís(jr)si(ji)me,(h.) (::) Spé(h)cu(h)lum(h) pa(h)ti(hgh)én(jr)ti(ji)æ,(h.) (::) A(h)má(h)tor(h) pau(h)per(hgh)tá(ji)tis,(h.) (::) Ex(h)ém(h)plar(h) o(hgh)pí(jr)fi(ji)cum,(h.) (::) Do(h)mé(h)sti(h)cæ(h) vi(h)tæ(hgh) de(ji)cus,(h.) (::) Cu(h)stos(hgh) vír(jr)gi(ji)num,(h.) (::) Fa(h)mi(h)li(h)á(h)rum(hgh) có(jr)lu(ji)men,(h.) (::) So(h)lá(h)ti(h)um(h) mi(h)se(hgh)ró(ji)rum,(h.) (::) Spes(h) æ(h)gro(hgh)tán(jr)ti(ji)um,(h.) (::) Pa(h)tró(h)ne(h) mo(h)ri(hgh)én(jr)ti(ji)um,(h.) (::) Ter(h)ror(hgh) dǽ(jr)mo(ji)num,(h.) (::) Pro(h)téc(h)tor(h) sanc(h)tæ(h) Ec(hgh)clé(jr)si(ji)æ.(h.) (::)` }
    ]
  },
  {
    ancre: 'litanies-saint-joseph',
    titre: 'Litániæ sancti Ioseph : Agnus Dei',
    origine: { type: 'gregobase', numero: 19745, livre: 'Liber Usualis, 1961', fichier: 'gregobase-19745.gabc' },
    entete: String.raw`name: Litaniae Sancti Joseph Agnus Dei;
office-part: Supplicatio;
book: The Liber Usualis, 1961 & Cantus selecti, 1957;
transcriber: Matthew Roth;`,
    cle: 'c4',
    pieces: [
      { element: 5, gabc: String.raw`A(h)gnus(g') De(i)i,(h.) (,) qui(h') tol(h)lis(h') pec(i)cá(j')ta(i) mun(kj)di,(h.) (;) par(h)ce(h') no(h)bis(hgh) Dó(j)mi(ji)ne.(h.) (::) A(h)gnus(g') De(i)i,(h.) (,) qui(h') tol(h)lis(h') pec(i)cá(j')ta(i) mun(kj)di,(h.) (;) ex(h)áu(h')di(h) nos(hgh) Dó(j)mi(ji)ne.(h.) (::) A(h)gnus(g') De(i)i,(h.) (,) qui(h') tol(h)lis(h') pec(i)cá(j')ta(i) mun(kj)di,(h.) (;) mi(h)se(h')ré(h)re(hgh) no(ji)bis.(h.) (::)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Kýrie, Christe audi nos',
    origine: { type: 'gregobase', numero: 8756, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8756.gabc' },
    entete: String.raw`name: Litania 01 Kyrie Eleison;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c3',
    pieces: [
      { element: 2, gabc: String.raw`KY(h)ri(f)e,(f) e(f)lé(f)i(e)son.(f.) (::)  Chri(h)ste,(f) e(f)lé(f)i(e)son.(f.) (::)  Ký(h)ri(f)e,(f) e(f)lé(f)i(e)son.(f.) (::)` },
      { element: 3, gabc: String.raw`Chri(h)ste,(gh) aud(f)i(g) nos.(h.) (::)  Chri(h)ste,(g) ex(h)áu(f)di(g) nos.(h.) (::) (h+)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Pater de cælis à Christe exáudi nos',
    origine: {
      type: 'document',
      livre: 'Liber Usualis, 1961',
      document: 'livres/liberusualis-1961.pdf',
      pages: '835 à 838',
      fichier: 'lu1961-litanies-saints.gabc',
      validation: '2026-12-22'
    },
    note: 'Relevé du livre : chaque série a sa formule imprimée (Trinité, Sancta María, Sancte Petre, Propítius esto, Ab omni malo, Peccatóres) ; le livre en indique l’application par colonnes, italiques (notes basses avant l’accent) et gras (accent) ; note creuse pour une syllabe de plus ; respiration (’) gardée dans les longues invocations ; répons écrit où la page l’écrit (première invocation, oráte, intercédite).',
    entete: String.raw`name: Litaniae Sanctorum (Pater de caelis ad Christe exaudi nos);
book: Liber Usualis, 1961;
transcriber: Ad altare Dei, relevé sur le livre ; formules imprimées appliquées à chaque invocation selon son accent, comme le livre l’indique (colonnes, italiques, gras) ; répons écrit où le livre et la page l’écrivent;
initial-style: 0;`,
    cle: 'c3',
    pieces: [
      { element: 4, gabc: String.raw`Pa(h)ter(h) de(h) cæ(h)lis,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Fi(h)li,(h) Re(h)démp(h)tor(h) mun(h)di,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Spí(h)ri(h)tus(h) Sanc(h)te,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Sanc(h)ta(h) Trí(h)ni(h)tas,(h) u(h)nus(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::)` },
      { element: 6, gabc: String.raw`Sanc(h)ta(h) Ma(h)rí(i)a,(g.) (,) o(g)ra(f) pro(g) no(h)bis.(h.) (::) Sanc(h)ta(h) De(h)i(h) Gé(i)ni(g)trix,(g.) (::) Sanc(h)ta(h) Vir(h)go(h) vír(i)gi(g)num,(g.) (::) Sanc(h)te(h) Mí(i)cha(g)ël,(g.) (::) Sanc(h)te(h) Gá(i)bri(g)el,(g.) (::) Sanc(h)te(h) Rá(i)pha(g)ël,(g.) (::) Om(h)nes(h) sanc(h)ti(h) Án(h)ge(h)li(h) et(h) Ar(h)chán(i)ge(g)li,(g.) (,) o(g)rá(g)te(f) pro(g) no(h)bis.(h.) (::) Om(h)nes(h) sanc(h)ti(h) be(h)a(h)tó(h)rum(h) Spi(h)rí(h)tu(h)um(h) ór(i)di(g)nes,(g.) (::) Sanc(h)te(h) Io(h)án(h)nes(h) Bap(h)tís(i)ta,(g.) (::) Sanc(h)te(h) Io(i)seph,(g.) (::) Om(h)nes(h) sanc(h)ti(h) Pa(h)tri(h)ár(h)chæ(h) et(h) Pro(h)phé(i)tæ,(g.) (::) Sanc(h)te(h) Pe(i gr)tre,(g.) (::) Sanc(h)te(h) Pau(i)le,(g.) (::) Sanc(h)te(h) An(h)dré(i)a,(g.) (::) Sanc(h)te(h) Ia(h)có(i)be,(g.) (::) Sanc(h)te(h) Io(h)án(i)nes,(g.) (::) Sanc(h)te(h) Tho(i)ma,(g.) (::) Sanc(h)te(h) Ia(h)có(i)be,(g.) (::) Sanc(h)te(h) Phi(h)líp(i)pe,(g.) (::) Sanc(h)te(h) Bar(h)tho(h)lo(h)mǽ(i)e,(g.) (::) Sanc(h)te(h) Mat(h)thǽ(i)e,(g.) (::) Sanc(h)te(h) Si(i)mon,(g.) (::) Sanc(h)te(h) Thad(h)dǽ(i)e,(g.) (::) Sanc(h)te(h) Mat(h)thí(i)a,(g.) (::) Sanc(h)te(h) Bár(i)na(gr)ba,(g.) (::) Sanc(h)te(h) Lu(i)ca,(g.) (::) Sanc(h)te(h) Mar(i)ce,(g.) (::) Om(h)nes(h) sanc(h)ti(h) A(h)pós(h)to(h)li(h) et(h) E(h)van(h)ge(h)lís(i)tæ,(g.) (::) Om(h)nes(h) sanc(h)ti(h) Dis(h)cí(h)pu(h)li(h) Dó(i)mi(gr)ni,(g.) (::) Om(h)nes(h) sanc(h)ti(h) In(h)no(h)cén(i)tes,(g.) (::) Sanc(h)te(h) Sté(i)pha(gr)ne,(g.) (::) Sanc(h)te(h) Lau(h)rén(i)ti,(g.) (::) Sanc(h)te(h) Vin(h)cén(i)ti,(g.) (::) Sanc(h)ti(h) Fa(h)bi(h)á(h)ne(h) et(h) Se(h)bas(h)ti(h)á(i)ne,(g.) (::) Sanc(h)ti(h) Io(h)án(h)nes(h) et(h) Pau(i)le,(g.) (::) Sanc(h)ti(h) Cos(h)ma(h) et(h) Da(h)mi(h)á(i)ne,(g.) (::) Sanc(h)ti(h) Ger(h)vá(h)si(h) et(h) Pro(h)tá(i)si,(g.) (::) Om(h)nes(h) sanc(h)ti(h) Már(i)ty(gr)res,(g.) (::) Sanc(h)te(h) Sil(h)vés(i)ter,(g.) (::) Sanc(h)te(h) Gre(h)gó(i)ri,(g.) (::) Sanc(h)te(h) Am(h)bró(i)si,(g.) (::) Sanc(h)te(h) Au(h)gus(h)tí(i)ne,(g.) (::) Sanc(h)te(h) Hi(h)e(h)ró(i)ny(gr)me,(g.) (::) Sanc(h)te(h) Mar(h)tí(i)ne,(g.) (::) Sanc(h)te(h) Ni(h)co(h)lá(i)e,(g.) (::) Om(h)nes(h) sanc(h)ti(h) Pon(h)tí(h)fi(h)ces(h) et(h) Con(h)fes(h)só(i)res,(g.) (::) Om(h)nes(h) sanc(h)ti(h) Doc(h)tó(i)res,(g.) (::) Sanc(h)te(h) An(h)tó(i)ni,(g.) (::) Sanc(h)te(h) Be(h)ne(h)díc(i)te,(g.) (::) Sanc(h)te(h) Ber(h)nár(i)de,(g.) (::) Sanc(h)te(h) Do(h)mí(i)ni(gr)ce,(g.) (::) Sanc(h)te(h) Fran(h)cís(i)ce,(g.) (::) Om(h)nes(h) sanc(h)ti(h) Sa(h)cer(h)dó(h)tes(h) et(h) Le(h)ví(i)tæ,(g.) (::) Om(h)nes(h) sanc(h)ti(h) Mó(h)na(h)chi(h) et(h) E(h)re(h)mí(i)tæ,(g.) (::) Sanc(h)ta(h) Ma(h)rí(h)a(h) Mag(h)da(h)lé(i)na,(g.) (::) Sanc(h)ta(h) Á(i)ga(gr)tha,(g.) (::) Sanc(h)ta(h) Lú(i)ci(gr)a,(g.) (::) Sanc(h)ta(h) Ag(i)nes,(g.) (::) Sanc(h)ta(h) Cæ(h)cí(i)li(gr)a,(g.) (::) Sanc(h)ta(h) Ca(h)tha(h)rí(i)na,(g.) (::) Sanc(h)ta(h) A(h)nas(h)tá(i)si(gr)a,(g.) (::) Om(h)nes(h) sanc(h)tæ(h) Vír(h)gi(h)nes(h) et(h) Ví(i)du(gr)æ,(g.) (::) Om(h)nes(h) Sanc(h)ti(h) et(h) Sanc(h)tæ(h) De(i)i,(g.) (,) in(g)ter(g)cé(g)di(g)te(f) pro(g) no(h)bis.(h.) (::)` },
      { element: 7, gabc: String.raw`Pro(h)pí(h)ti(g)us(f) es(h ir)to,(i.) (,) par(g)ce(h) no(f)bis,(e) Dó(f)mi(e)ne.(d.) (::) Pro(h)pí(h)ti(g)us(f) es(h ir)to,(i.) (,) ex(g)áu(h)di(f) nos,(e) Dó(f)mi(e)ne.(d.) (::)` },
      { element: 8, gabc: String.raw`Ab(h) om(g)ni(f) ma(h ir)lo,(i.) (,) lí(g)be(h)ra(f) nos,(e) Dó(f)mi(e)ne.(d.) (::) Ab(h) om(h)ni(g) pec(f)cá(h)to,(i.) (::) Ab(h) i(g)ra(f) tu(h)a,(i.) (::) A(h) su(h)bi(h)tá(h)ne(h)a(h) et(h) im(h)pro(h)ví(g)sa(f) mor(h)te,(i.) (::) Ab(h) in(h)sí(h)di(h)is(g) di(f)á(h)bo(ir)li,(i.) (::) Ab(h) i(h)ra,(h) et(h) ó(h)di(h)o,(h) et(h) om(h)ni(h) ma(h)la(h) vo(g)lun(f)tá(h)te,(i.) (::) A(h) spí(h)ri(h)tu(h) for(h)ni(h)ca(g)ti(f)ó(h)nis,(i.) (::) A(h) fúl(h)gu(h)re(h) et(h) tem(g)pes(f)tá(h)te,(i.) (::) A(h) fla(h)gél(h)lo(h) ter(g)ræ(f)mó(h)tus,(i.) (::) A(h) pes(h)te,(h) fa(h)me(g) et(f) bel(h)lo,(i.) (::) A(h) mor(h)te(g) per(f)pé(h)tu(ir)a,(i.) (::) Per(h) mys(h)té(h)ri(h)um(h) sanc(h)tæ(h) In(h)car(h)na(h)ti(h)ó(g)nis(f) tu(h)æ,(i.) (::) Per(h) ad(h)vén(g)tum(f) tu(h)um,(i.) (::) Per(h) na(h)ti(h)vi(h)tá(g)tem(f) tu(h)am,(i.) (::) Per(h) bap(h)tís(h)mum(h) et(h) sanc(h)tum(h) ie(h)iú(h)ni(g)um(f) tu(h)um,(i.) (::) Per(h) cru(h)cem(h) et(h) pas(h)si(h)ó(g)nem(f) tu(h)am,(i.) (::) Per(h) mor(h)tem(h) et(h) se(h)pul(h)tú(g)ram(f) tu(h)am,(i.) (::) Per(h) sanc(h)tam(h) re(h)sur(h)rec(h)ti(h)ó(g)nem(f) tu(h)am,(i.) (::) Per(h) ad(h)mi(h)rá(h)bi(h)lem(h) as(h)cen(h)si(h)ó(g)nem(f) tu(h)am,(i.) (::) Per(h) ad(h)vén(h)tum(h) Spí(h)ri(h)tus(h) Sanc(h)ti(g) Pa(f)rá(h)cli(ir)ti,(i.) (::) In(h) di(h)e(g) iu(f)dí(h)ci(ir)i,(i.) (::)` },
      { element: 9, gabc: String.raw`Pec(h)ca(g)tó(i jr)res,(j.) (,) te(h) ro(g)gá(f)mus,(e) au(f)di(g) nos.(h.) (::) Ut(h) no(h)bis(g) par(i)cas,(j.) (::) Ut(h) no(h)bis(h) in(g)dúl(i)ge(jr)as,(j.) (::) Ut(h) ad(h) ve(h)ram(h) pœ(h)ni(h)tén(h)ti(h)am(h) nos(h) per(h)dú(h)ce(h)re(h) dig(g)né(i)ris,(j.) (::) Ut(h) Ec(h)clé(h)si(h)am(h) tu(h)am(h) sanc(h)tam(h) (` + '`' + String.raw`) ré(h)ge(h)re(h) et(h) con(h)ser(h)vá(h)re(h) dig(g)né(i)ris,(j.) (::) Ut(h) dom(h)num(h) A(h)pos(h)tó(h)li(h)cum(h) et(h) om(h)nes(h) ec(h)cle(h)si(h)ás(h)ti(h)cos(h) ór(h)di(h)nes(h) (` + '`' + String.raw`) in(h) sanc(h)ta(h) re(h)li(h)gi(h)ó(h)ne(h) con(h)ser(h)vá(h)re(h) dig(g)né(i)ris,(j.) (::) Ut(h) i(h)ni(h)mí(h)cos(h) sanc(h)tæ(h) Ec(h)clé(h)si(h)æ(h) (` + '`' + String.raw`) hu(h)mi(h)li(h)á(h)re(h) dig(g)né(i)ris,(j.) (::) Ut(h) ré(h)gi(h)bus(h) et(h) prin(h)cí(h)pi(h)bus(h) chris(h)ti(h)á(h)nis(h) (` + '`' + String.raw`) pa(h)cem(h) et(h) ve(h)ram(h) con(h)cór(h)di(h)am(h) do(h)ná(h)re(h) dig(g)né(i)ris,(j.) (::) Ut(h) cunc(h)to(h) pó(h)pu(h)lo(h) chris(h)ti(h)á(h)no(h) (` + '`' + String.raw`) pa(h)cem(h) et(h) u(h)ni(h)tá(h)tem(h) lar(h)gí(h)ri(h) dig(g)né(i)ris,(j.) (::) Ut(h) om(h)nes(h) er(h)rán(h)tes(h) ad(h) u(h)ni(h)tá(h)tem(h) Ec(h)clé(h)si(h)æ(h) re(h)vo(h)cá(h)re,(h) (` + '`' + String.raw`) et(h) in(h)fi(h)dé(h)les(h) u(h)ni(h)vér(h)sos(h) ad(h) E(h)van(h)gé(h)li(h)i(h) lu(h)men(h) per(h)dú(h)ce(h)re(h) dig(g)né(i)ris,(j.) (::) Ut(h) nos(h)me(h)típ(h)sos(h) in(h) tu(h)o(h) sanc(h)to(h) ser(h)ví(h)ti(h)o(h) (` + '`' + String.raw`) con(h)for(h)tá(h)re(h) et(h) con(h)ser(h)vá(h)re(h) dig(g)né(i)ris,(j.) (::) Ut(h) men(h)tes(h) nos(h)tras(h) (` + '`' + String.raw`) ad(h) cæ(h)lés(h)ti(h)a(h) de(h)si(h)dé(h)ri(h)a(g) é(i)ri(jr)gas,(j.) (::) Ut(h) óm(h)ni(h)bus(h) be(h)ne(h)fac(h)tó(h)ri(h)bus(h) nos(h)tris(h) (` + '`' + String.raw`) sem(h)pi(h)tér(h)na(h) bo(h)na(h) re(g)trí(i)bu(jr)as,(j.) (::) Ut(h) á(h)ni(h)mas(h) nos(h)tras,(h) (` + '`' + String.raw`) fra(h)trum,(h) pro(h)pin(h)quó(h)rum(h) et(h) be(h)ne(h)fac(h)tó(h)rum(h) nos(h)tró(h)rum(h) (` + '`' + String.raw`) ab(h) æ(h)tér(h)na(h) dam(h)na(h)ti(h)ó(h)ne(h) e(g)rí(i)pi(jr)as,(j.) (::) Ut(h) fruc(h)tus(h) ter(h)ræ(h) (` + '`' + String.raw`) da(h)re(h) et(h) con(h)ser(h)vá(h)re(h) dig(g)né(i)ris,(j.) (::) Ut(h) óm(h)ni(h)bus(h) fi(h)dé(h)li(h)bus(h) de(h)fúnc(h)tis(h) (` + '`' + String.raw`) ré(h)qui(h)em(h) æ(h)tér(h)nam(h) do(h)ná(h)re(h) dig(g)né(i)ris,(j.) (::) Ut(h) nos(h) ex(h)au(h)dí(h)re(h) dig(g)né(i)ris,(j.) (::) Fi(h)li(g) De(i)i,(j.) (::)` },
      { element: 11, gabc: String.raw`A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) par(h)ce(i) no(j)bis,(h) Dó(i)mi(h)ne.(h.) (::) A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) ex(h)áu(i)di(j) nos,(h) Dó(i)mi(h)ne.(h.) (::) A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) mi(h)se(i)ré(j)re(h) no(i)bis.(h.) (::)` },
      { element: 12, gabc: String.raw`Chri(i)ste,(hi) au(gyg)di(h) nos.(i.) (::) Chri(i)ste,(h) ex(i)áu(gyg)di(h) nos.(i.) (::)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Kýrie final, Pater noster, Et ne nos',
    origine: { type: 'gregobase', numero: 8766, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8766.gabc' },
    entete: String.raw`name: Litania 12 Kyrie Eleison;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c3',
    pieces: [
      { element: 13, gabc: String.raw`Ký(h)ri(f)e,(f) e(f)lé(f)i(e)son.(f.) (::)  Chri(h)ste,(f) e(f)lé(f)i(e)son.(f.) (::)  Ký(f)ri(e)e,(df) e(gxge)lé(f)i(e)son.(evDC.) (::)` },
      { element: 15, gabc: String.raw`Pa(h)ter(h) no(h)ster.(f.) <i>secreto.</i>(::)` },
      { element: 16, gabc: String.raw`<sp>V/</sp>. Et(h) ne(h) nos(h) in(h)dú(h)cas(h) in(h) ten(h)ta(h)ti(h)ó(h)nem.(f.) (::)` },
      { element: 17, gabc: String.raw`<sp>R/</sp>. Sed(h) lí(h)be(h)ra(h) nos(h) a(h) ma(h)lo.(f.) (::)` }
    ]
  },
  {
    ancre: 'litanies-saint-nom-de-jesus',
    titre: 'Litániæ sanctíssimi Nóminis Iesu : mélodie des litanies des Saints adaptée',
    origine: {
      type: 'adaptation',
      livre: 'Liber Usualis, 1961',
      melodie: 'lu1961-litanies-saints.gabc',
      fichier: 'adaptation-litanies-saint-nom.gabc',
      validation: '2026-12-22'
    },
    ref: 'G03',
    note: 'Aucune mélodie de 1962 ou d’avant trouvée (GregoBase, Liber Usualis 1961, Chants of the Church 1956, Cantus ad processiones 1927) ; formules des litanies des Saints appliquées selon l’accent (demande de l’utilisateur, 22/12). Cadence de « Iesu » : celle de « Dómine » sans la note de la syllabe de plus ; « salva nos » sur la cadence de « audi nos ».',
    entete: String.raw`name: Litaniae SS. Nominis Jesu;
book: Liber Usualis, 1961 (Litaniae Sanctorum, melodia aptata);
transcriber: Ad altare Dei, formules des litanies des Saints relevées sur le livre, appliquées à ce texte selon l’accent;
initial-style: 0;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`Ký(h)ri(f)e,(f) e(f)lé(f)i(e)son.(f.) (::) Chri(h)ste,(f) e(f)lé(f)i(e)son.(f.) (::) Ký(h)ri(f)e,(f) e(f)lé(f)i(e)son.(f.) (::)` },
      { element: 2, gabc: String.raw`Ie(h)su,(gh) au(f)di(g) nos.(h.) (::) Ie(h)su,(g) ex(h)áu(f)di(g) nos.(h.) (::)` },
      { element: 3, gabc: String.raw`Pa(h)ter(h) de(h) cæ(h)lis,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Fi(h)li,(h) Re(h)démp(h)tor(h) mun(h)di,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Spí(h)ri(h)tus(h) Sanc(h)te,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Sanc(h)ta(h) Trí(h)ni(h)tas,(h) u(h)nus(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::)` },
      { element: 4, gabc: String.raw`Ie(h)su,(h) Fi(h)li(h) De(h)i(h) vi(i)vi,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Ie(h)su,(h) splen(h)dor(h) Pa(i)tris,(g.) (::) Ie(h)su,(h) can(h)dor(h) lu(h)cis(h) æ(h)tér(i)næ,(g.) (::) Ie(h)su,(h) rex(h) gló(i)ri(g)æ,(g.) (::) Ie(h)su,(h) sol(h) ius(h)tí(i)ti(g)æ,(g.) (::) Ie(h)su,(h) Fi(h)li(h) Ma(h)rí(h)æ(h) Vír(i)gi(g)nis,(g.) (::) Ie(h)su,(h) a(h)má(i)bi(g)lis,(g.) (::) Ie(h)su,(h) ad(h)mi(h)rá(i)bi(g)lis,(g.) (::) Ie(h)su,(h) De(h)us(h) for(i)tis,(g.) (::) Ie(h)su,(h) pa(h)ter(h) fu(h)tú(h)ri(h) sǽ(i)cu(g)li,(g.) (::) Ie(h)su,(h) mag(h)ni(h) con(h)sí(h)li(h)i(h) Án(i)ge(g)le,(g.) (::) Ie(h)su,(h) po(h)ten(h)tís(i)si(g)me,(g.) (::) Ie(h)su,(h) pa(h)ti(h)en(h)tís(i)si(g)me,(g.) (::) Ie(h)su,(h) o(h)be(h)di(h)en(h)tís(i)si(g)me,(g.) (::) Ie(h)su,(h) mi(h)tis(h) et(h) hú(h)mi(h)lis(h) cor(i)de,(g.) (::) Ie(h)su,(h) a(h)má(h)tor(h) cas(h)ti(h)tá(i)tis,(g.) (::) Ie(h)su,(h) a(h)má(h)tor(h) nos(i)ter,(g.) (::) Ie(h)su,(h) De(h)us(h) pa(i)cis,(g.) (::) Ie(h)su,(h) auc(h)tor(h) vi(i)tæ,(g.) (::) Ie(h)su,(h) ex(h)ém(h)plar(h) vir(h)tú(i)tum,(g.) (::) Ie(h)su,(h) ze(h)lá(h)tor(h) a(h)ni(h)má(i)rum,(g.) (::) Ie(h)su,(h) De(h)us(h) nos(i)ter,(g.) (::) Ie(h)su,(h) re(h)fú(h)gi(h)um(h) nos(i)trum,(g.) (::) Ie(h)su,(h) pa(h)ter(h) páu(i)pe(g)rum,(g.) (::) Ie(h)su,(h) the(h)sáu(h)re(h) fi(h)dé(i)li(g)um,(g.) (::) Ie(h)su,(h) bo(h)ne(h) pas(i)tor,(g.) (::) Ie(h)su,(h) lux(h) ve(i)ra,(g.) (::) Ie(h)su,(h) sa(h)pi(h)én(h)ti(h)a(h) æ(h)tér(i)na,(g.) (::) Ie(h)su,(h) bó(h)ni(h)tas(h) in(h)fi(h)ní(i)ta,(g.) (::) Ie(h)su,(h) vi(h)a(h) et(h) vi(h)ta(h) nos(i)tra,(g.) (::) Ie(h)su,(h) gáu(h)di(h)um(h) An(h)ge(h)ló(i)rum,(g.) (::) Ie(h)su,(h) rex(h) Pa(h)tri(h)ar(h)chá(i)rum,(g.) (::) Ie(h)su,(h) ma(h)gís(h)ter(h) A(h)pos(h)to(h)ló(i)rum,(g.) (::) Ie(h)su,(h) doc(h)tor(h) E(h)van(h)ge(h)lis(h)tá(i)rum,(g.) (::) Ie(h)su,(h) for(h)ti(h)tú(h)do(h) Már(i)ty(g)rum,(g.) (::) Ie(h)su,(h) lu(h)men(h) Con(h)fes(h)só(i)rum,(g.) (::) Ie(h)su,(h) pú(h)ri(h)tas(h) Vír(i)gi(g)num,(g.) (::) Ie(h)su,(h) co(h)ró(h)na(h) Sanc(h)tó(h)rum(h) óm(i)ni(g)um,(g.) (::)` },
      { element: 5, gabc: String.raw`Pro(h)pí(h)ti(g)us(f) es(h ir)to,(i.) (,) par(g)ce(h) no(f)bis,(e) Ie(f)su.(d.) (::) Pro(h)pí(h)ti(g)us(f) es(h ir)to,(i.) (,) ex(g)áu(h)di(f) nos,(e) Ie(f)su.(d.) (::)` },
      { element: 6, gabc: String.raw`Ab(h) om(g)ni(f) ma(h ir)lo,(i.) (,) lí(g)be(h)ra(f) nos,(e) Ie(f)su.(d.) (::) Ab(h) om(h)ni(g) pec(f)cá(h)to,(i.) (::) Ab(h) i(g)ra(f) tu(h)a,(i.) (::) Ab(h) in(h)sí(h)di(h)is(g) di(f)á(h)bo(ir)li,(i.) (::) A(h) spí(h)ri(h)tu(h) for(h)ni(h)ca(g)ti(f)ó(h)nis,(i.) (::) A(h) mor(h)te(g) per(f)pé(h)tu(ir)a,(i.) (::) A(h) ne(h)gléc(h)tu(h) ins(h)pi(h)ra(h)ti(h)ó(h)num(g) tu(f)á(h)rum,(i.) (::) Per(h) mys(h)té(h)ri(h)um(h) sanc(h)tæ(h) In(h)car(h)na(h)ti(h)ó(g)nis(f) tu(h)æ,(i.) (::) Per(h) na(h)ti(h)vi(h)tá(g)tem(f) tu(h)am,(i.) (::) Per(h) in(h)fán(h)ti(g)am(f) tu(h)am,(i.) (::) Per(h) di(h)vi(h)nís(h)si(h)mam(h) vi(g)tam(f) tu(h)am,(i.) (::) Per(h) la(h)bó(g)res(f) tu(h)os,(i.) (::) Per(h) a(h)go(h)ní(h)am(h) et(h) pas(h)si(h)ó(g)nem(f) tu(h)am,(i.) (::) Per(h) cru(h)cem(h) et(h) de(h)re(h)lic(h)ti(h)ó(g)nem(f) tu(h)am,(i.) (::) Per(h) lan(h)guó(g)res(f) tu(h)os,(i.) (::) Per(h) mor(h)tem(h) et(h) se(h)pul(h)tú(g)ram(f) tu(h)am,(i.) (::) Per(h) re(h)sur(h)rec(h)ti(h)ó(g)nem(f) tu(h)am,(i.) (::) Per(h) as(h)cen(h)si(h)ó(g)nem(f) tu(h)am,(i.) (::) Per(h) sanc(h)tís(h)si(h)mæ(h) Eu(h)cha(h)rís(h)ti(h)æ(h) ins(h)ti(h)tu(h)ti(h)ó(g)nem(f) tu(h)am,(i.) (::) Per(h) gáu(h)di(g)a(f) tu(h)a,(i.) (::) Per(h) gló(h)ri(g)am(f) tu(h)am,(i.) (::)` },
      { element: 7, gabc: String.raw`A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) par(h)ce(i) no(j)bis,(h) Ie(i)su.(h.) (::) A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) ex(h)áu(i)di(j) nos,(h) Ie(i)su.(h.) (::) A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) mi(h)se(i)ré(j)re(h) no(i)bis,(h) Ie(i)su.(h.) (::)` },
      { element: 8, gabc: String.raw`Ie(i)su,(hi) au(gyg)di(h) nos.(i.) (::) Ie(i)su,(h) ex(i)áu(gyg)di(h) nos.(i.) (::)` }
    ]
  },
  {
    ancre: 'litanies-precieux-sang',
    titre: 'Litániæ pretiosíssimi Sánguinis : mélodie des litanies des Saints adaptée',
    origine: {
      type: 'adaptation',
      livre: 'Liber Usualis, 1961',
      melodie: 'lu1961-litanies-saints.gabc',
      fichier: 'adaptation-litanies-precieux-sang.gabc',
      validation: '2026-12-22'
    },
    ref: 'G03',
    note: 'Aucune mélodie de 1962 ou d’avant trouvée (GregoBase, Liber Usualis 1961, Chants of the Church 1956, Cantus ad processiones 1927) ; formules des litanies des Saints appliquées selon l’accent (demande de l’utilisateur, 22/12). Cadence de « Iesu » : celle de « Dómine » sans la note de la syllabe de plus ; « salva nos » sur la cadence de « audi nos ».',
    entete: String.raw`name: Litaniae Pretiosissimi Sanguinis;
book: Liber Usualis, 1961 (Litaniae Sanctorum, melodia aptata);
transcriber: Ad altare Dei, formules des litanies des Saints relevées sur le livre, appliquées à ce texte selon l’accent;
initial-style: 0;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`Ký(h)ri(f)e,(f) e(f)lé(f)i(e)son.(f.) (::) Chri(h)ste,(f) e(f)lé(f)i(e)son.(f.) (::) Ký(h)ri(f)e,(f) e(f)lé(f)i(e)son.(f.) (::)` },
      { element: 2, gabc: String.raw`Chri(h)ste,(gh) au(f)di(g) nos.(h.) (::) Chri(h)ste,(g) ex(h)áu(f)di(g) nos.(h.) (::)` },
      { element: 3, gabc: String.raw`Pa(h)ter(h) de(h) cæ(h)lis,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Fi(h)li,(h) Re(h)démp(h)tor(h) mun(h)di,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Spí(h)ri(h)tus(h) Sanc(h)te,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Sanc(h)ta(h) Trí(h)ni(h)tas,(h) u(h)nus(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::)` },
      { element: 4, gabc: String.raw`San(h)guis(h) Chris(h)ti,(h) U(h)ni(h)gé(h)ni(h)ti(h) Pa(h)tris(h) æ(h)tér(i)ni,(g.) (,) sal(f)va(g) nos.(h.) (::) San(h)guis(h) Chris(h)ti,(h) Ver(h)bi(h) De(h)i(h) in(h)car(h)ná(i)ti,(g.) (::) San(h)guis(h) Chris(h)ti,(h) No(h)vi(h) et(h) æ(h)tér(h)ni(h) Tes(h)ta(h)mén(i)ti,(g.) (::) San(h)guis(h) Chris(h)ti,(h) in(h) a(h)go(h)ní(h)a(h) de(h)cúr(h)rens(h) in(h) ter(i)ram,(g.) (::) San(h)guis(h) Chris(h)ti,(h) in(h) fla(h)gel(h)la(h)ti(h)ó(h)ne(h) próf(i)lu(g)ens,(g.) (::) San(h)guis(h) Chris(h)ti,(h) in(h) co(h)ro(h)na(h)ti(h)ó(h)ne(h) spi(h)ná(h)rum(h) e(h)má(i)nans,(g.) (::) San(h)guis(h) Chris(h)ti,(h) in(h) Cru(h)ce(h) ef(h)fú(i)sus,(g.) (::) San(h)guis(h) Chris(h)ti,(h) pré(h)ti(h)um(h) nos(h)træ(h) sa(h)lú(i)tis,(g.) (::) San(h)guis(h) Chris(h)ti,(h) si(h)ne(h) quo(h) non(h) fit(h) re(h)mís(i)si(g)o,(g.) (::) San(h)guis(h) Chris(h)ti,(h) in(h) Eu(h)cha(h)rís(h)ti(h)a(h) po(h)tus(h) et(h) la(h)vá(h)crum(h) a(h)ni(h)má(i)rum,(g.) (::) San(h)guis(h) Chris(h)ti,(h) flu(h)men(h) mi(h)se(h)ri(h)cór(i)di(g)æ,(g.) (::) San(h)guis(h) Chris(h)ti,(h) vic(h)tor(h) dǽ(i)mo(g)num,(g.) (::) San(h)guis(h) Chris(h)ti,(h) for(h)ti(h)tú(h)do(h) már(i)ty(g)rum,(g.) (::) San(h)guis(h) Chris(h)ti,(h) vir(h)tus(h) con(h)fes(h)só(i)rum,(g.) (::) San(h)guis(h) Chris(h)ti,(h) gér(h)mi(h)nans(h) vír(i)gi(g)nes,(g.) (::) San(h)guis(h) Chris(h)ti,(h) ro(h)bur(h) pe(h)ri(h)cli(h)tán(i)ti(g)um,(g.) (::) San(h)guis(h) Chris(h)ti,(h) le(h)vá(h)men(h) la(h)bo(h)rán(i)ti(g)um,(g.) (::) San(h)guis(h) Chris(h)ti,(h) in(h) fle(h)tu(h) so(h)lá(i)ti(g)um,(g.) (::) San(h)guis(h) Chris(h)ti,(h) spes(h) pœ(h)ni(h)tén(i)ti(g)um,(g.) (::) San(h)guis(h) Chris(h)ti,(h) so(h)lá(h)men(h) mo(h)ri(h)én(i)ti(g)um,(g.) (::) San(h)guis(h) Chris(h)ti,(h) pax(h) et(h) dul(h)cé(h)do(h) cór(i)di(g)um,(g.) (::) San(h)guis(h) Chris(h)ti,(h) pig(h)nus(h) vi(h)tæ(h) æ(h)tér(i)næ,(g.) (::) San(h)guis(h) Chris(h)ti,(h) á(h)ni(h)mas(h) lí(h)be(h)rans(h) de(h) la(h)cu(h) Pur(h)ga(h)tó(i)ri(g)i,(g.) (::) San(h)guis(h) Chris(h)ti,(h) om(h)ni(h) gló(h)ri(h)a(h) et(h) ho(h)nó(h)re(h) dig(h)nís(i)si(g)mus,(g.) (::)` },
      { element: 5, gabc: String.raw`A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) par(h)ce(i) no(j)bis,(h) Dó(i)mi(h)ne.(h.) (::) A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) ex(h)áu(i)di(j) nos,(h) Dó(i)mi(h)ne.(h.) (::) A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) mi(h)se(i)ré(j)re(h) no(i)bis.(h.) (::)` }
    ]
  },
  {
    ancre: 'litanies-saint-michel',
    titre: 'Litániæ sancti Michaélis Archángeli : mélodie des litanies des Saints adaptée',
    origine: {
      type: 'adaptation',
      livre: 'Liber Usualis, 1961',
      melodie: 'lu1961-litanies-saints.gabc',
      fichier: 'adaptation-litanies-saint-michel.gabc',
      validation: '2026-12-22'
    },
    ref: 'G03',
    note: 'Aucune mélodie de 1962 ou d’avant trouvée (GregoBase, Liber Usualis 1961, Chants of the Church 1956, Cantus ad processiones 1927) ; formules des litanies des Saints appliquées selon l’accent (demande de l’utilisateur, 22/12). Cadence de « Iesu » : celle de « Dómine » sans la note de la syllabe de plus ; « salva nos » sur la cadence de « audi nos ».',
    entete: String.raw`name: Litaniae S. Michaelis Archangeli;
book: Liber Usualis, 1961 (Litaniae Sanctorum, melodia aptata);
transcriber: Ad altare Dei, formules des litanies des Saints relevées sur le livre, appliquées à ce texte selon l’accent;
initial-style: 0;`,
    cle: 'c3',
    pieces: [
      { element: 2, gabc: String.raw`Ký(h)ri(f)e,(f) e(f)lé(f)i(e)son.(f.) (::) Chri(h)ste,(f) e(f)lé(f)i(e)son.(f.) (::) Ký(h)ri(f)e,(f) e(f)lé(f)i(e)son.(f.) (::)` },
      { element: 3, gabc: String.raw`Chri(h)ste,(gh) au(f)di(g) nos.(h.) (::) Chri(h)ste,(g) ex(h)áu(f)di(g) nos.(h.) (::)` },
      { element: 4, gabc: String.raw`Pa(h)ter(h) de(h) cæ(h)lis,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Fi(h)li,(h) Re(h)démp(h)tor(h) mun(h)di,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Spí(h)ri(h)tus(h) Sanc(h)te,(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::) Sanc(h)ta(h) Trí(h)ni(h)tas,(h) u(h)nus(h) De(i)us,(g.) (,) mi(g)se(g)ré(f)re(g) no(h)bis.(h.) (::)` },
      { element: 5, gabc: String.raw`Sanc(h)ta(h) Ma(h)rí(h)a,(h) Re(h)gí(h)na(h) An(h)ge(h)ló(i)rum,(g.) (,) o(g)ra(f) pro(g) no(h)bis.(h.) (::) Sanc(h)te(h) Mí(h)cha(h)ël(h) Ar(h)chán(i)ge(g)le,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) prin(h)ceps(h) glo(h)ri(h)o(h)sís(i)si(g)me,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) for(h)tis(h) in(h) prǽ(i)li(g)o,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) vic(h)tor(h) Sá(i)ta(g)næ,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) ter(h)ror(h) dǽ(i)mo(g)num,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) prin(h)ceps(h) mi(h)lí(h)ti(h)æ(h) cæ(h)lés(i)tis,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) præ(h)co(h) di(h)ví(h)næ(h) gló(i)ri(g)æ,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) gáu(h)di(h)um(h) An(h)ge(h)ló(i)rum,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) quem(h) ho(h)no(h)rí(h)fi(h)cant(h) cæ(h)li(h) ci(i)ves,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) qui(h) o(h)ra(h)ti(h)ó(h)nes(h) nos(h)tras(h) Al(h)tís(h)si(h)mo(h) of(i)fers,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) de(h)fén(h)sor(h) a(h)ni(h)má(h)rum(h) ius(h)tá(i)rum,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) nún(h)ti(h)e(h) De(i)i,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) cu(h)ius(h) o(h)rá(h)ti(h)o(h) per(h)dú(h)cit(h) ad(h) reg(h)na(h) cæ(h)ló(i)rum,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) a(h)di(h)ú(h)tor(h) pó(h)pu(h)li(h) De(i)i,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) cus(h)tos(h) et(h) pa(h)tró(h)ne(h) Ec(h)clé(i)si(g)æ,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) cu(h)ius(h) ho(h)nor(h) præs(h)tat(h) be(h)ne(h)fí(h)ci(h)a(h) po(h)pu(h)ló(i)rum,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) sa(h)lú(h)tis(h) síg(i)ni(g)fer,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) de(h)fén(h)sor(h) nos(h)ter(h) in(h) prǽ(i)li(g)o,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) Án(h)ge(h)le(h) pa(i)cis,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) qui(h) á(h)ni(h)mas(h) in(h) lu(h)cem(h) sanc(h)tam(h) re(h)præ(h)sén(i)tas,(g.) (::) Sanc(h)te(h) Mí(h)cha(h)ël,(h) præ(h)pó(h)si(h)te(h) pa(h)ra(h)dí(i)si,(g.) (::)` },
      { element: 6, gabc: String.raw`A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) par(h)ce(i) no(j)bis,(h) Dó(i)mi(h)ne.(h.) (::) A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) ex(h)áu(i)di(j) nos,(h) Dó(i)mi(h)ne.(h.) (::) A(h)gnus(h) De(hi)i,(i.) (,) qui(i) tol(i)lis(i) pec(h)cá(i)ta(gyg) mun(h)di,(i.) (,) mi(h)se(i)ré(j)re(h) no(i)bis.(h.) (::)` }
    ]
  },
  {
    ancre: 'ave-maria',
    titre: 'Ave María (Salutátio angélica)',
    origine: { type: 'gregobase', numero: 1860, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1860.gabc' },
    entete: String.raw`name: Ave Maria (Salutatio Angelica);
office-part: Varia;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`A(f)ve(c') Ma(d)rí(ixdh'!iv)a,(h.) (,) grá(h')ti(g)a(f) ple(g_[uh:l]h)na,(h.) (,) Dó(h')mi(g)nus(f') te(g)cum,(d.) (;) be(g)ne(g)dí(h')cta(g) tu(f.) (,) in(ef) mu(g)li(fe)é(d)ri(cd)bus,(d.) (;) et(e) be(c)ne(d')dí(f)ctus(f') fru(e)ctus(f') ven(g)tris(e') tu(g)i,(fe) Je(cd)sus.(df..) (::)` },
      { element: 1, gabc: String.raw`San(h)cta(g') Ma(h)rí(ji)a,(g.) Ma(g)ter(f) De(gh)i,(h.) (;) o(h)ra(g') pro(f) no(gf)bis(d) pec(f)ca(fe)tó(de)ri(d)bus,(c.) (;) nunc(d) et(c) in(df) ho(ffg)ra(f) mor(e')tis(f) no(gh)strae.(fe) A(d.)men.(d.) (::)` }
    ]
  },
  {
    ancre: 'salve-regina',
    titre: 'Salve, Regína, ton simple',
    origine: { type: 'gregobase', numero: 2435, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2435.gabc' },
    entete: String.raw`name: Salve Regina (simple tone);
office-part: Antiphona;
mode: 5;
annotation: Ant.;
annotation: 5.;
book: The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`SAl(c)ve,(e) Re(g')gí(h)na,(g.) *() ma(h)ter(j') mi(i)se(h)ri(g)cór(h')di(g)ae :(g.) (;) Vi(j)ta,(g') dul(h)cé(ff)do,(d.) (;) et(e) spes(f) no(g')stra,(e) sal(e[ll:1]d)ve.(c.) (::)` },
      { element: 1, gabc: String.raw`Ad(g) te(h) cla(i')má(j)mus,(g.) (;) éx(h)su(i)les,(j) fí(i')li(h)i(g') He(h)vae.(g.) (::) Ad(j) te(g') sus(h)pi(f')rá(d)mus,(e'_[oh:h]) (;) ge(e)mén(g')tes(h) et(j') flen(h)tes(g'_[oh:h]) (;) in(h) hac(g') la(f)cri(e')má(d)rum(e') val(d)le.(c.) (::)` },
      { element: 2, gabc: String.raw`E(g){ia}(h') er(i)go,(j'_) Ad(g)vo(h')cá(j)ta(i') no(h)stra,(g.) (;) il(j)los(g') tu(h)os(f'_) mi(d)se(e')ri(f)cór(g')des(f) ó(h')cu(g)los(g'_[oh:h]) (` + '`' + String.raw`) ad(f) nos(e') con(d)vér(e[ll:1]d)te.(c.) (::) Et(g) Je(hi)sum,(jj) be(i)ne(g')dí(h)ctum(g') fru(g)ctum(h') ven(j)tris(i') tu(h)i,(g.) (;) no(c)bis(g'_[oh:h]) post(h) hoc(j') ex(i)sí(h')li(g)um(e'_[oh:h]) os(f)tén(e[ll:1]d)de.(c.) (::)` },
      { element: 3, gabc: String.raw`O(e!fwg) cle(ee)mens :(c.) (::) O(g!hwi/ji) pi(hg)a :(g.) (::) O(jjj//ghf'fd) dul(ef)cis(g'_[oh:h]) *(;) Vir(c)go(f') Ma(e)rí(dc)a.(c.) (::)` }
    ]
  },
  {
    ancre: 'regina-caeli',
    titre: 'Regína cæli, ton simple',
    origine: { type: 'gregobase', numero: 2290, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2290.gabc' },
    entete: String.raw`name: Regina caeli (simple tone);
office-part: Antiphona;
mode: 6;
annotation: Ant.;
annotation: 6.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`RE(f)gí(g)na(f') cae(g)li(h.) *() lae(ixi)tá(h)re,(g'_[oh:h]) al(ixi)le(h')lú(g){ia} :(f.) (;)` },
      { element: 3, gabc: String.raw`Qui(f)a(j'_) quem(j) me(k')ru(j)í(ixi')sti(h) por(f')tá(g)re,(h'_) al(ixi)le(h')lú(g){ia} :(f.) (:)` },
      { element: 4, gabc: String.raw`Re(j)sur(j')ré(k)xit,(j'_) sic(j)ut(f') di(g)xit,(f'_) <nlba>al(g)le(h')lú(ixi){ia} :</nlba>(j.) (;)` },
      { element: 5, gabc: String.raw`O(j)ra(f) pro(g') no(ixi)bis(h') De(g)um,(f.) al(e)le(g)lú(gg){ia}.(f.) (::)` }
    ]
  },
  {
    ancre: 'adoro-te',
    titre: 'Adóro te devóte',
    hauteurDo: 'la',                  // hauteur d'usage : do = la
    origine: { type: 'gregobase', numero: 3020, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3020.gabc' },
    entete: String.raw`name: Adoro te devote;
office-part: Hymnus;
mode: 5;
annotation: Hymn.;
annotation: 5.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'cb3',
    pieces: [
      { element: 1, gabc: String.raw`AD(d)ó(f')ro(h) te(h') de(h)vó(hi)te,(h.) (,) la(g')tens(f) Dé(e')i(d)tas,(d.) (;) Quae(d') sub(f) his(h') fi(h)gú(hi)ris(h.) (,) ve(g')re(f) lá(e')ti(d)tas :(d.) (:) Ti(h)bi(h) se(ij) cor(k) me(kj)um(h.) (,) to(i')tum(h) súb(g')ji(f)cit,(e.) (;) Qui(f')a(h) te(g') con(f)tém(e[ll:1]d)plans(e.) (,) to(f')tum(d) dé(e')fi(d)cit.(d.) (::)` },
      { element: 2, gabc: String.raw`2. Vi(d')sus,(f) ta(h')ctus,(h) gu(hi)stus(h.) (,) in(g') te(f) fál(e')li(d)tur,(d.) (;) Sed(d') au(f)dí(h')tu(h) so(hi)lo(h.) (,) tu(g')to(f) cré(e')di(d)tur :(d.) (:) Cre(h)do(h) quid(ij)quid(k) di(kj)xit(h.) (,) De(i')i(h) Fí(g')li(f)us :(e.) (;) Nil(f') hoc(h) ver(g')bo(f) ve(e[ll:1]d)ri(e)tá(f')tis(d) vé(e')ri(d)us.(d.) (::)` },
      { element: 3, gabc: String.raw`3. In(d') cru(f)ce(h') la(h)té(hi)bat(h.) (,) so(g')la(f) Dé(e')i(d)tas,(d.) (;) At(d') hic(f) la(h')tet(h) si(hi)mul(h.) (,) et(g') hu(f)má(e')ni(d)tas :(d.) (:) Am(h)bo(h) ta(ij)men(k) cre(kj)dens(h.) (,) at(i')que(h) cón(g')fi(f)tens,(e.) (;) Pe(f')to(h) quod(g') pe(f)tí(e[ll:1]d)vit(e.) (,) la(f')tro(d) paé(e')ni(d)tens.(d.) (::)` },
      { element: 4, gabc: String.raw`4. Pla(d')gas,(f) sic(h')ut(h) Tho(hi)mas,(h.) (,) non(g') in(f)tú(e')e(d)or :(d.) (;) De(d')um(f) ta(h')men(h) me(hi)um(h.) (,) te(g') con(f)fí(e')te(d)or :(d.) (:) Fac(h) me(h) ti(ij)bi(k) sem(kj)per(h.) (,) ma(i')gis(h) cré(g')de(f)re,(e.) (;) In(f') te(h) spem(g') ha(f)bé(e[ll:1]d)re,(e.) (,) te(f') di(d)lí(e')ge(d)re.(d.) (::)` },
      { element: 5, gabc: String.raw`5. O(d') me(f)mo(h')ri(h)á(hi)le(h.) (,) mor(g')tis(f) Dó(e')mi(d)ni,(d.) (;) Pa(d')nis(f) vi(h')vus(h) vi(hi)tam(h.) (,) prae(g')stans(f) hó(e')mi(d)ni,(d.) (:) Prae(h)sta(h) me(ij)ae(k) men(kj)ti(h.) (,) de(i') te(h) ví(g')ve(f)re,(e.) (;) Et(f') te(h) il(g')li(f) sem(e[ll:1]d)per(e.) (,) dul(f')ce(d) sá(e')pe(d)re.(d.) (::)` },
      { element: 6, gabc: String.raw`6. Pi(d')e(f) pel(h')li(h)cá(hi)ne,(h.) (,) Je(g')su(f) Dó(e')mi(d)ne,(d.) (;) Me(d') im(f)mún(h')dum(h) mun(hi)da(h.) (,) tu(g')o(f) sán(e')gui(d)ne,(d.) (:) Cu(h)jus(h) u(ij)na(k) stil(kj)la(h.) (,) sal(i')vum(h) fá(g')ce(f)re(e.) (;) To(f')tum(h) mun(g')dum(f) quit(e[ll:1]d) ab(e) o(f')mni(d) scé(e')le(d)re.(d.) (::)` },
      { element: 7, gabc: String.raw`7. Je(d')su,(f) quem(h') ve(h)lá(hi)tum(h.) (,) nunc(g') a(f)spí(e')ci(d)o,(d.) (;) O(d')ro,(f) fi(h')at(h) il(hi)lud(h.) (,) quod(g') tam(f) sí(e')ti(d)o :(d.) (:) Ut(h) te(h) re(ij)ve(k)lá(kj)ta(h.) (,) cer(i')nens(h) fá(g')ci(f)e,(e.) (;) Vi(f')su(h) sim(g') be(f)á(e[ll:1]d)tus(e.) (,) tu(f')ae(d) gló(e')ri(d)ae.(d.) (::) A(ded)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'o-salutaris',
    titre: 'O salutáris Hóstia, I',
    origine: { type: 'gregobase', numero: 3034, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3034.gabc' },
    entete: String.raw`name: O salutaris Hostia I;
office-part: Hymnus;
mode: 8;
annotation: Hymn.;
annotation: 8.;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`O(g) sa(gh!jvIH)lu(gf)tá(hg)ris(hih) Hó(g')sti(f)a,(g.) (;) Quae(g) cae(i')li(j) pan(k)dis(ji) ó(hg)sti(h)um,(j.) (:) Bel(j)la(h') pre(j)munt(g) ho(gh)stí(hg)li(f)a,(g.) (;) Da(f) ro(hg)bur,(hj) fer(ji) au(hg)xí(e')li(f)um.(g.) (::)` },
      { element: 2, gabc: String.raw`2. U(g)ni(gh!jvIH) tri(gf)nó(hg)que(hih) Dó(g')mi(f)no(g.) (;) Sit(g) sem(i')pi(j)tér(k)na(ji) gló(hg)ri(h)a :(j.) (:) Qui(j) vi(h')tam(j) si(g)ne(gh) tér(hg)mi(f)no(g.) (;) No(f)bis(hg) do(hj)net(ji) in(hg) pá(e')tri(f)a.(g.) (::) A(ghg)men.(fg..) (::)` }
    ]
  },
  {
    ancre: 'tantum-ergo',
    titre: 'Tantum ergo, DMV 776',
    origine: {
      type: 'document',
      livre: 'Tantum ergo, DMV 776, feuille transmise par l’utilisateur, 2026',
      document: 'tantum-ergo-dmv-776.pdf',
      pages: '1',
      fichier: 'dmv776-tantum-ergo.gabc',
      validation: '2026-12-24'
    },
    note: 'Mélodie demandée par l’utilisateur pour tous les Tantum ergo du site (24/12) ; relevée sur une feuille en notation moderne : croche = punctum, noire = punctum pointé, notes liées = neume ; barres d’après les respirations et les fins de vers imprimées.',
    entete: String.raw`name: Tantum ergo (DMV 776);
book: Tantum ergo, DMV 776, feuille transmise par l’utilisateur, 2026;
transcriber: Ad altare Dei, relevé sur la feuille en notation moderne (clé de sol) : do5 = do (clé d’ut 4e ligne), croche = punctum, noire = punctum pointé, notes liées = neume sur la syllabe, respirations imprimées = quart de barre, fins de vers = demi-barre et barre, reprise = double barre;
initial-style: 0;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`Tan(e)tum(e) er(f)go(ed) Sa(g)cra(g)mén(hj)tum(j.) (,) Ve(jk)ne(j)ré(j)mur(i) cér(h)nu(j)i :(ihg.) (;) Et(g) an(h)tí(j)quum(i) do(h)cu(g)mén(h)tum(g.) (,) No(h)vo(i) ce(g)dat(g) rí(e)tu(h)i :(h.d.) (:) Prae(e)stet(g) fi(g)des(e) sup(g)ple(h)mén(h)tum(g.) (,) Sén(h)su(i)um(g) de(hg)fé(fe)ctu(d)i.(e.) (::)` },
      { element: 2, gabc: String.raw`2. Ge(e)ni(e)tó(f)ri,(ed) Ge(g)ni(g)tó(hj)que(j.) (,) Laus(jk) et(j) iu(j)bi(i)lá(h)ti(j)o,(ihg.) (;) Sa(g)lus,(h) ho(j)nor,(i) vir(h)tus(g) quo(h)que(g.) (,) Sit(h) et(i) be(g)ne(g)dí(e)cti(h)o :(h.d.) (:) Pro(e)ce(g)dén(g)ti(e) ab(g) u(h)tró(h)que(g.) (,) Com(h)par(i) sit(g) lau(hg)dá(fe)ti(d)o.(e.) (::) A(efe)men.(d.e.) (::)` }
    ]
  },,
  {
    ancre: 'priere-pour-le-pape',
    titre: 'Orémus pro Pontífice',
    origine: { type: 'gregobase', numero: 3033, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3033.gabc' },
    note: 'Le Liber Usualis écrit « Leóne » (nom du pape) où le site écrit « N. » ; partition gardée telle quelle (accord de l’utilisateur, 24/12).',
    entete: String.raw`name: Oremus pro Pontifice;
office-part: Varia;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Cantus selecti, 1957;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`O(g)ré(hg)mus(gj..) pro(i') Pon(j)tí(k')fi(j)ce(ij) no(hg)stro(gh) Le(g)ó(g)ne.(ef/gee/d.) (::)` },
      { element: 1, gabc: String.raw`<sp>R/</sp>. Dó(h)mi(g)nus(h') con(j)sér(ji)vet(hg) e(ij)um,(h.) (;)
et(i) vi(j)ví(k')fi(j)cet(ij) e(hg)um,(gh..) (;)
et(h) be(h')á(h)tum(hg) fá(hj)ci(g')at(g) e(gf)um(gh) in(g) ter(e.)ra,(e.) (:)
et(f') non(e) tra(dg)dat(g') e(g)um(gf..) (;)
in(g) á(gh)ni(g)mam(g') in(g)i(g')mi(g)có(gvFE)rum(dc) e(ef)jus.(d.) (::)` }
    ]
  },
  {
    ancre: 'depose-du-saint-sacrement',
    titre: 'Orémus pro Pontífice',
    origine: { type: 'gregobase', numero: 3033, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3033.gabc' },
    note: 'Le Liber Usualis écrit « Leóne » (nom du pape) où le site écrit « N. » ; partition gardée telle quelle (accord de l’utilisateur, 24/12).',
    entete: String.raw`name: Oremus pro Pontifice;
office-part: Varia;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Cantus selecti, 1957;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`O(g)ré(hg)mus(gj..) pro(i') Pon(j)tí(k')fi(j)ce(ij) no(hg)stro(gh) Le(g)ó(g)ne.(ef/gee/d.) (::)
<sp>R/</sp>. Dó(h)mi(g)nus(h') con(j)sér(ji)vet(hg) e(ij)um,(h.) (;)
et(i) vi(j)ví(k')fi(j)cet(ij) e(hg)um,(gh..) (;)
et(h) be(h')á(h)tum(hg) fá(hj)ci(g')at(g) e(gf)um(gh) in(g) ter(e.)ra,(e.) (:)
et(f') non(e) tra(dg)dat(g') e(g)um(gf..) (;)
in(g) á(gh)ni(g)mam(g') in(g)i(g')mi(g)có(gvFE)rum(dc) e(ef)jus.(d.) (::)` }
    ]
  },
  {
    ancre: 'depose-du-saint-sacrement',
    titre: 'Tantum ergo, DMV 776',
    origine: {
      type: 'document',
      livre: 'Tantum ergo, DMV 776, feuille transmise par l’utilisateur, 2026',
      document: 'tantum-ergo-dmv-776.pdf',
      pages: '1',
      fichier: 'dmv776-tantum-ergo.gabc',
      validation: '2026-12-24'
    },
    note: 'Mélodie demandée par l’utilisateur pour tous les Tantum ergo du site (24/12) ; relevée sur une feuille en notation moderne : croche = punctum, noire = punctum pointé, notes liées = neume ; barres d’après les respirations et les fins de vers imprimées.',
    entete: String.raw`name: Tantum ergo (DMV 776);
book: Tantum ergo, DMV 776, feuille transmise par l’utilisateur, 2026;
transcriber: Ad altare Dei, relevé sur la feuille en notation moderne (clé de sol) : do5 = do (clé d’ut 4e ligne), croche = punctum, noire = punctum pointé, notes liées = neume sur la syllabe, respirations imprimées = quart de barre, fins de vers = demi-barre et barre, reprise = double barre;
initial-style: 0;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`Tan(e)tum(e) er(f)go(ed) Sa(g)cra(g)mén(hj)tum(j.) (,) Ve(jk)ne(j)ré(j)mur(i) cér(h)nu(j)i :(ihg.) (;) Et(g) an(h)tí(j)quum(i) do(h)cu(g)mén(h)tum(g.) (,) No(h)vo(i) ce(g)dat(g) rí(e)tu(h)i :(h.d.) (:) Prae(e)stet(g) fi(g)des(e) sup(g)ple(h)mén(h)tum(g.) (,) Sén(h)su(i)um(g) de(hg)fé(fe)ctu(d)i.(e.) (::)` },
      { element: 5, gabc: String.raw`2. Ge(e)ni(e)tó(f)ri,(ed) Ge(g)ni(g)tó(hj)que(j.) (,) Laus(jk) et(j) iu(j)bi(i)lá(h)ti(j)o,(ihg.) (;) Sa(g)lus,(h) ho(j)nor,(i) vir(h)tus(g) quo(h)que(g.) (,) Sit(h) et(i) be(g)ne(g)dí(e)cti(h)o :(h.d.) (:) Pro(e)ce(g)dén(g)ti(e) ab(g) u(h)tró(h)que(g.) (,) Com(h)par(i) sit(g) lau(hg)dá(fe)ti(d)o.(e.) (::) A(efe)men.(d.e.) (::)` }
    ]
  },,
  {
    ancre: 'depose-du-saint-sacrement',
    titre: 'Adorémus in ætérnum, mode V',
    origine: { type: 'gregobase', numero: 3017, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3017.gabc' },
    entete: String.raw`name: Adoremus in aeternum;
office-part: Antiphona;
mode: 5;
annotation: Ant.;
annotation: 5.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 17, gabc: String.raw`AD(f)o(e')ré(f)mus(e_[oh:h][ll:1]d) in(h) ae(i)tér(h_g)num(f.) (,) san(f)ctís(e')si(f)mum(e[ll:1]d) Sa(ef)cra(e)mén(d.)tum.(d.) (::)` },
      { element: 18, gabc: String.raw`<i>Ps.</i> Lau(d)dá(f)te(h) Dó(h)mi(h)num(h) o(h)mnes(h) gen(i)tes :(h.) *(:) lau(h)dá(h)te(h) e(h)um(h) o(i')mnes(g) pó(h')pu(f)li.(f.) (::)` },
      { element: 19, gabc: String.raw`Quó(d)ni(f)am(h) con(h)fir(h)má(h)ta(h) est(h) su(h)per(h) nos(h) mi(h)se(h)ri(h)cór(h)di(h)a(h) e(i)jus :(h.) *(:) et(h) vé(h)ri(h)tas(h) Dó(h)mi(h)ni(h) ma(h)net(h) in(i) ae(g')tér(h)num.(f.) (::)` },
      { element: 20, gabc: String.raw`Ad(f)o(e')ré(f)mus.(e_[oh:h][ll:1]d) (::)` },
      { element: 21, gabc: String.raw`Gló(d)ri(f)a(h) Pa(h)tri,(h) et(h) Fí(i')li(h)o,(h.) *(:) et(h) Spi(h)rí(i')tu(g)i(g') San(h)cto.(f.) (::)` + '\n' + String.raw`Sic(d)ut(f) e(h)rat(h) in(h) prin(h)cí(h)pi(h)o,(h) et(h) nunc,(h) et(h) sem(i)per :(h.) *(:) et(h) in(h) saé(h)cu(h)la(h) sae(h)cu(h)ló(i)rum.(g') A(h)men.(f.) (::)` },
      { element: 22, gabc: String.raw`Ad(f)o(e')ré(f)mus.(e_[oh:h][ll:1]d) (::)` }
    ]
  },
  {
    ancre: 'veni-creator',
    titre: 'Veni, Creátor Spíritus',
    origine: { type: 'gregobase', numero: 2923, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2923.gabc' },
    entete: String.raw`name: Veni Creator Spiritus;
office-part: Hymnus;
mode: 8;
annotation: Hymn.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`VE(e[alt:Hic genuflectitur.])ni(f) Cre(e[ll:1]d)á(e)tor(fe) Spí(h')ri(i)tus,(h.) (;) Men(h)tes(e') tu(f)ó(h)rum(ih) ví(i')si(j)ta :(i.) (:) Im(h)ple(ij) su(hg)pér(fe)na(hi) grá(e')ti(f)a(h.) (;) Quae(gh) tu(f) cre(e[ll:1]d)á(f)sti(fgf) pé(e')cto(d)ra.(e.) (::)` },
      { element: 2, gabc: String.raw`2. Qui(e) dí(f)ce(e[ll:1]d)ris(e) Pa(fe)rá(h')cli(i)tus,(h.) (;) Al(h)tís(e')si(f)mi(h) do(ih)num(i') De(j)i,(i.) (:) Fons(h) vi(ij)vus,(hg) i(fe)gnis,(hi) cá(e')ri(f)tas,(h.) (;) Et(gh) spi(f)ri(e[ll:1]d)tá(f)lis(fgf) ún(e')cti(d)o.(e.) (::)` },
      { element: 3, gabc: String.raw`3. Tu(e) se(f)pti(e[ll:1]d)fór(e)mis(fe) mú(h')ne(i)re,(h.) (;) Dí(h)g{<e>i</e>}(h)tus(e') pa(f)tér(h)nae(ih) déx(i')te(j)rae,(i.) (:) Tu(h) ri(ij)te(hg) pro(fe)mís(hi)sum(e') Pa(f)tris,(h.) (;) Ser(gh)mó(f)ne(e[ll:1]d) di(f)tans(fgf) gút(e')tu(d)ra.(e.) (::)` },
      { element: 4, gabc: String.raw`4. Ac(e)cén(f)de(e[ll:1]d) lu(e)men(fe) sén(h')si(i)bus,(h.) (;) In(h)fún(e')d{<e>e</e>}(f) a(f')mó(h)rem(ih) cór(i')di(j)bus,(i.) (:) In(h)fír(ij)ma(hg) no(fe)stri(hi) cór(e')po(f)ris(h.) (;) Vir(gh)tú(f)te(e[ll:1]d) fir(f)mans(fgf) pér(e')pe(d)ti.(e.) (::)` },
      { element: 5, gabc: String.raw`5. Ho(e)stem(f) re(e[ll:1]d)pél(e)las(fe) lón(h')gi(i)us,(h.) (;) Pa(h)cém(e')que(f) do(h)nes(ih) pró(i')ti(j)nus :(i.) (:) Du(h)ctó(ij)re(hg) sic(fe) te(hi) praé(e')vi(f)o,(h.) (;) Vi(gh)té(f)mus(e[ll:1]d) o(f)mne(fgf) nó(e')xi(d)um.(e.) (::)` },
      { element: 6, gabc: String.raw`6. Per(e) te(f) sci(e[ll:1]d)á(e)mus(fe) da(h') Pa(i)trem,(h.) (;) No(h)scá(e')mus(f) at(h)que(ih) Fí(i')li(j)um,(i.) (:) Te(h)qu{<e>e</e>}(i') u(j)tri(hg)ús(fe)que(hi) Spí(e')ri(f)tum(h.) (;) Cre(gh)dá(f)mus(e[ll:1]d) o(f)mni(fgf) tém(e')po(d)re.(e.) (::)` },
      { element: 7, gabc: String.raw`7. De(e)o(f) Pa(e[ll:1]d)tri(e) sit(fe) gló(h')ri(i)a,(h.) (;) Et(h) Fí(e')li(f)o,(h) qu{<e>i</e>}(i) a(h) mór(i')tu(j)is(i.) (:) Sur(h)ré(ij)xit,(hg) ac(fe) Pa(hi)rá(e')cli(f)to,(h.) (;) In(gh) sae(f)cu(e[ll:1]d)ló(f)rum(fgf) saé(e')cu(d)la.(e.) (::) A(efe)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'te-deum',
    titre: 'Te Deum, ton simple',
    origine: { type: 'gregobase', numero: 2305, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2305.gabc' },
    entete: String.raw`name: Te Deum (Simple tone);
office-part: Hymnus;
mode: 3;
annotation: Hymn.;
annotation: 3.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956 & Cantus selecti, 1957;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`TE(e) De(gh)um(h) lau(hg)dá(h!iwj)mus :(ih..) *(;) te(h) Dó(h)mi(h)num(g) con(h')fi(i)té(h.)mur.(g.) (::)` },
      { element: 2, gabc: String.raw`Te(j) ae(j)tér(j')num(i) Pa(hi)trem(h.) (;) o(h)mnis(h) ter(h)ra(g) ve(h')ne(i)rá(h.)tur.(g.) (::)` },
      { element: 3, gabc: String.raw`Ti(j)bi(j) o(j')mnes(i) An(hi)ge(h)li,(h.) (;) ti(h)bi(h) Cae(h)li(h) et(h) u(h)ni(h)vér(h)sae(g) Pot(h')e(i)stá(h.)tes :(g.) (::)` },
      { element: 4, gabc: String.raw`Ti(j)bi(j) Ché(j)ru(j)bim(j') et(i) Sé(hi)ra(h)phim(h.) (;) in(h)ces(h)sá(h)bi(h)li(h) vo(g)ce(h') pro(i)clá(h.)mant :(g.) (::)` },
      { element: 5, gabc: String.raw`San(g.h!iwj)ctus :(ih..) (::) San(g.h!iwj)ctus :(ih..) (::) San(he/gh)ctus(h.) (,) Dó(h)mi(h)nus(g) De(h')us(i) Sá(h')ba(h)oth.(g.) (::)` },
      { element: 6, gabc: String.raw`<nlba>Ple(j)ni</nlba>(j) sunt(j) cae(j)li(j') et(i) ter(hi)ra(h.) (;) ma(h)je(h)stá(h)tis(h) gló(g)ri(h')ae(i) tu(h.)ae.(g.) (::)` },
      { element: 7, gabc: String.raw`Te(j) glo(j')ri(i)ó(hi)sus(h.) (;) A(h)po(h)sto(g)ló(h')rum(i) cho(h.)rus :(g.) (::)` },
      { element: 8, gabc: String.raw`Te(j) Pro(j')phe(i)tá(hi)rum(h.) (;) lau(h)dá(g)bi(h')lis(i) nú(h')me(h)rus :(g.) (::)` },
      { element: 9, gabc: String.raw`Te(j) Már(j)ty(j)rum(j) can(j')di(i)dá(hi)tus(h.) (;) lau(g)dat(h') ex(i)ér(h')ci(h)tus.(g.) (::)` },
      { element: 10, gabc: String.raw`Te(j) per(j) or(j)bem(j') ter(i)rá(hi)rum(h.) (;) san(h)cta(h) con(h)fi(h)té(g)tur(h') Ec(i)clé(h')si(h)a :(g.) (::)` },
      { element: 11, gabc: String.raw`Pa(g.h!iwj)trem(ih..) (;) im(h)mén(h)sae(g) ma(h')je(i)stá(h.)tis :(g.) (::)` },
      { element: 12, gabc: String.raw`Ve(j)ne(j)rán(j)dum(j) tu(j')um(i) ve(hi)rum,(h.) (;) et(h) ú(g)ni(h')cum(i) Fí(h')li(h)um :(g.) (::)` },
      { element: 13, gabc: String.raw`San(g)ctum(h') quo(i)que(h.) (;) Pa(h)rá(g)cli(h')tum(i) Spí(h')ri(h)tum.(g.) (::)` },
      { element: 14, gabc: String.raw`Tu(gh) Rex(h) gló(g)ri(h')ae,(i) Chri(g.)ste.(e.) (::)` },
      { element: 15, gabc: String.raw`Tu(h) Pa(i)tris(h.) (,) sem(h)pi(h)tér(g)nus(h') es(i) Fí(g')li(g)us.(e.) (::)` },
      { element: 16, gabc: String.raw`Tu(gj) ad(j) li(j)be(j)rán(j)dum(j) sus(j)ce(j)ptú(i')rus(h) hó(ij)mi(i)nem,(h.) (;) non(h) hor(h)ru(h)í(h)sti(h) Vír(g)gi(h')nis(i) ú(g')te(g)rum.(e.) (::)` },
      { element: 17, gabc: String.raw`Tu(gj) de(j)ví(j)cto(j) mor(j)tis(i') a(h)cú(ij)le(i)o,(h.) (;) a(h)pe(h)ru(h)í(h)sti(h) cre(h)dén(i)ti(h)bus(h) re(g)gna(h') cae(i)ló(g.)rum.(e.) (::)` },
      { element: 18, gabc: String.raw`Tu(gj) ad(j) déx(j)te(j)ram(j) De(i')i(h) se(ij)des,(ih..) (;) in(h) gló(g)ri(h')a(i) Pa(g.)tris.(e.) (::)` },
      { element: 19, gabc: String.raw`Ju(h)dex(h) cré(i)de(h)ris(h.) (;) es(g)se(h') ven(i)tú(g.)rus.(e.) (::)` },
      { element: 20, gabc: String.raw`Te(gj) er(j)go(j) quaé(j)su(j)mus,(j.) tu(j)is(j) fá(j)mu(i')lis(h) súb(ij)ve(i)ni,(h.) (;) quos(h) pre(h)ti(h)ó(h)so(h) sán(i)gui(h)ne(g) red(h')e(i)mí(g.)sti.(e.) (::)` },
      { element: 21, gabc: String.raw`Æ(f)tér(fe)na(df) fac(evDC.) (;) cum(c) San(e)ctis(f) tu(g)is(g) in(g) gló(g)ri(g)a(g) nu(h)me(f)rá(gvFE)ri.(e.) (::)` },
      { element: 22, gabc: String.raw`Sal(c)vum(df) fac(f) pó(f)pu(f)lum(f) tu(f)um(f) Dó(d)mi(f)ne,(evDC.) (;) et(c) bé(df)ne(f)dic(f) he(f)re(fe)di(d)tá(f)ti(gh) tu(gvFE)ae.(e.) (::)` },
      { element: 23, gabc: String.raw`Et(f) re(fe)ge(d) e(f)os,(evDC.) (;) et(c) ex(df)tól(fe)le(d) il(g)los(g.) (,) us(g)que(g) in(h) ae(f)tér(gvFE)num.(e.) (::)` },
      { element: 24, gabc: String.raw`Per(h) sín(h)gu(h')los(g) di(ij)es,(ih..) (;) be(h)ne(g)dí(h')ci(i)mus(g.) te.(e.) (::)` },
      { element: 25, gabc: String.raw`Et(h) lau(h)dá(h)mus(h) no(h)men(h) tu(h)um(h') in(g) saé(ij)cu(i)lum,(h.) (;) et(h) in(h) saé(g)cu(h')lum(i) saé(g')cu(g)li.(e.) (::)` },
      { element: 26, gabc: String.raw`Di(h)gná(h)re(h) Dó(h)mi(h)ne(h) di(h')e(g) i(ij)sto(ih..) (;) si(h)ne(h) pec(h)cá(h)to(h) nos(g) cu(h')sto(i)dí(g.)re.(e.) (::)` },
      { element: 27, gabc: String.raw`Mi(h)se(h)ré(h)re(h) no(h')stri(g) Dó(ij)mi(i)ne,(h.) (;) mi(h)se(g)ré(h')re(i) no(g.)stri.(e.) (::)` },
      { element: 28, gabc: String.raw`Fi(h)at(h) mi(h)se(h)ri(h)cór(h)di(h)a(h) tu(h)a(h.) Dó(h)mi(h')ne(g) su(ij)per(i) nos,(h.) (;) quem(h)ád(h)mo(h)dum(h) spe(h)rá(g)vi(h')mus(i) in(g.) te.(e.) (::)` },
      { element: 29, gabc: String.raw`In(c) te(df) Dó(fe)mi(d)ne(f) spe(gh)rá(gf/gf)vi :(e[ll:1]d..) (;) non(c) con(df)fún(fe)dar(dc) in(f) ae(gh)tér(gfgvF~E~)num.(e.) (::)` }
    ]
  },
  {
    ancre: 'anima-christi',
    titre: 'Ánima Christi',
    origine: { type: 'gregobase', numero: 3022, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3022.gabc' },
    entete: String.raw`name: Anima Christi;
office-part: Varia;
mode: 8;
annotation: 8.;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`A(g)ni(g)ma(g') Chri(g)sti,(g.) san(e)ctí(f)fi(g)ca(e) me :(d.) (;) Cor(g)pus(g') Chri(g)sti,(e') sal(f)va(gvFEf) me.(g.) (::) 2. San(g)guis(g') Chri(g)sti,(g.) in(e)é(f)bri(g)a(e) me :(d.) (;) a(g)qua(g) lá(g)te(g)ris(g') Chri(g)sti,(e') la(f)va(gvFEf) me.(g.) (::) 3. Pás(g)si(g)o(g) Chri(g)sti,(e') con(f)fór(g')ta(e) me :(d.) (;) O(g) bo(g)ne(g) Je(g)su,(g.) ex(e')áu(f)di(gvFEf) me.(g.) (::) 4. In(g)tra(g) tu(g)a(g) vúl(g)ne(g)ra(e') abs(f)cón(g')de(e) me :(d.) (;) ne(g) per(g)mít(g)tas(g) me(g) se(g)pa(g)rá(e')ri(f) a(gvFEf) te.(g.) (::) 5. Ab(g) ho(g)ste(g) ma(g)lí(g)gno(e') de(f)fén(g')de(e) me :(d.) (;) in(g) ho(g)ra(g) mor(g)tis(g) me(g)ae(e') vo(f)ca(gvFEf) me.(g.) (::) 6. Et(g) ju(g)be(g) me(g.) ve(e)ní(f)re(g') ad(e) te :(d.) (;) ut(g) cum(g) San(g)ctis(g) tu(e')is(f) lau(g')dem(e) te(d.) (;) in(g) saé(g)cu(g)la(g) sae(g)cu(g)ló(e')rum.(f) A(gvFEf)men.(g.) (::)` }
    ]
  },
  {
    ancre: 'de-profundis',
    titre: 'De profúndis, premier verset, ton IV A*',
    origine: { type: 'gregobase', numero: 8134, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8134.gabc' },
    ref: 'G02',
    note: 'GregoBase ne note que le premier verset ; les autres restent en texte (choix de l’utilisateur, 23/12).',
    entete: String.raw`name: De profundis (Ps. 129, 4A*);
office-part: Psalmus;
mode: 4;
mode-differentia: A*;
annotation: 4 A*.;
book: The Liber Usualis, 1961;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`1. De(i) pro(hi)fún(i)dis(i) cla(i)má(i)vi(i) <i>ad</i>(h) <i>te</i>(i) <b>Dó</b>(j)mi(ir)ne :(i.) *(:) Dó(i)mi(i)ne(i) ex(i)áu(i)<i>di</i>(h) <i>vo</i>(i)<i>cem</i>(j) <b>me</b>(h fr)am.(fg..) (::)` }
    ]
  },
  {
    ancre: 'pater-noster',
    titre: 'Pater noster, ton solennel du Missel',
    origine: { type: 'gregobase', numero: 18383, livre: 'Missale Romanum, 1962', fichier: 'gregobase-18383.gabc' },
    entete: String.raw`name: Pater Noster;
office-part: Toni Communes;
book: Missale Romanum, 1962;
transcriber: Leonardo Kimura;`,
    cle: 'c3',
    // Début du fichier non affiché : Per ómnia… audémus dícere (demande de l’utilisateur, 22/12)
    omis: String.raw`Per(c) óm(e)ni(f)a(f) sǽ(g)cu(f)la(f) sæ(e)cu(f)ló(fe)rum.(e)   R/.(::)

A(e)men.(ef) (::)

O(f)ré(ef)mus:(f) (:) Præ(f)cép(f)tis(f) sa(f)lu(f)tá(f)ri(f)bus(f) mó(f)ni(e)ti,(e) (;) et(e) di(f)ví(g)na(g) in(g)sti(g)tu(g)ti(g)ó(g)ne(f) for(g)má(f)ti,(e) (;) au(f)dé(ef)mus(g) dí(fg)ce(f)re:(f) (::z)`,
    pieces: [
      { element: 3, gabc: String.raw`Pa(e)ter(f) no(g)ster,(g) (,) qui(f) es(h) in(g) cæ(f)lis:(e) (;) San(f)cti(e)fi(f)cé(g)tur(fe) no(ef)men(g) tu(fg)um:(f) (:) Ad(g)vé(h)ni(g)at(g) re(f)gnum(g) tu(f)um:(e) (:) Fi(g)at(g) vo(f)lún(g)tas(f) tu(f)a,(e) (;) si(f)cut(e) in(f) cæ(g)lo,(fe) (,) et(ef) in(g) ter(fg)ra.(f) (:) Pa(e)nem(f) no(g)strum(g) quo(g)ti(f)di(g)á(h)num(g) (,) da(g) no(f)bis(g) hó(f)di(e)e:(e) (:) Et(f) di(e)mít(f)te(g) no(h)bis(g) dé(g)bi(f)ta(g) no(f)stra,(e) (;) si(f)cut(e) et(f) nos(g) di(f)mít(g)ti(f)mus(f) de(e)bi(f)tó(g)ri(f)bus(e) no(f)stris.(f) (:) Et(e) ne(f) nos(g) in(g)dú(h)cas(g) in(g) ten(g)ta(f)ti(g)ó(gf)nem.(f)   R/.(::)` },
      { element: 4, gabc: String.raw`Sed(e) lí(f)be(f)ra(f) nos(f) a(g) ma(fe)lo.(e) (::)` }
    ]
  }
];
