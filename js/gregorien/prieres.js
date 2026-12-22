/* =========================================================================
   js/gregorien/prieres.js — Partitions grégoriennes de l’onglet Prières
   -------------------------------------------------------------------------
   Une partition par prière demandée (ancre : <article data-priere="…">),
   découpée en pièces : chaque pièce est la mélodie d'un élément de la prière
   (numéro de l'élément dans sa liste « elements », compté à partir de 0) et
   prend la place de son texte dans l'affichage « Grégorien ». Les rubriques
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
  }
];
