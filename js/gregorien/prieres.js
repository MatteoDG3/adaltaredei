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
    ancre: 'litanies-sacre-coeur',
    titre: 'Litániæ sacratíssimi Cordis Iesu : Kýrie, Christe, Pater de cælis, deux invocations',
    origine: { type: 'gregobase', numero: 9699, livre: 'Liber Usualis, 1961', fichier: 'gregobase-9699.gabc' },
    entete: String.raw`name: Litaniae SS. Cordis Jesu;
office-part: Supplicatio;
book: The Liber Usualis, 1961 & Antiphonale Monasticum, 1934 & Cantus selecti, 1957;
transcriber: Br Michael;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`Ky(e)ri(e)e(e) e(eg)lé(g)i(f)son.(e.) <i>ij</i>(::s) Chri(e)ste(e) e(eg)lé(g)i(f)son.(e.) <i>ij</i>(::) Ký(e)ri(e)e(e) e(eg)lé(g)i(f)son.(e.) <i>ij</i>(::)` },
      { element: 2, gabc: String.raw`Chri(eg)ste(gh) au(h)di(h) nos.(e.) <i>ij</i>(::) Chri(eg)ste(g) e(h)xáu(h)di(h) nos.(e.) <i>ij</i>(::)` },
      { element: 3, modele: true, gabc: String.raw`Pa(ef)ter(e) de(e) cæ(e)lis(g) De(gvFE)us,(e.) (;) mi(h)se(g)ré(i)re(h) no(e.)bis.(e.)` },
      { element: 4, modele: true, gabc: String.raw`1.(::) Cor(e) Je(ef)su,(e.) Fí(e)li(e)i(e) Pa(e)tris(e) æ(g)tér(gvFE)ni,(e.) (;)  mi(h)se(g)ré(i)re(h) no(e.)bis.(e.) (::) (Z)  2. Cor(e) Je(ef)su,(e.) in(e) si(e)nu(e) Vír(e)gi(e)nis(e) Má(e)tris(e) a(e) Spí(e)ri(e)tu(e) San(e)cto(e) (:) <i>for-</i>(g) (:)  (gr[ocba:1{]) <b>má-</b>(gv[ocba:0}]FE) (:?) tum,(e.) (;) mi(h)se(g)ré(i)re(h) no(e.)bis.(e.) (::)` }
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
    titre: 'Litániæ sancti Ioseph : Kýrie, Christe, Pater de cælis',
    origine: { type: 'gregobase', numero: 16565, livre: 'Liber Usualis, 1961', fichier: 'gregobase-16565.gabc' },
    entete: String.raw`name: Litaniae Sancti Joseph;
office-part: Supplicatio;
book: The Liber Usualis, 1961 & Cantus selecti, 1957;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(h')ri(h)e(h') e(g)lé(i')i(h)son.(h.) <i>ij.</i>(::) Chri(h)ste(h') e(g)lé(i')i(h)son.(h.) <i>ij.</i>(::) Ký(h')ri(h)e(h') e(g)lé(i')i(h)son.(h.) <i>ij.</i>(::)` },
      { element: 2, gabc: String.raw`Chri(i)ste(ji) au(k')di(j) nos.(h.) <i>ij.</i>(::) Chri(i)ste(j') ex(i)áu(k')di(j) nos.(h.) <i>ij.</i>(::)` },
      { element: 3, modele: true, gabc: String.raw`Pa(h)ter(h) de(h) cae(h)lis(hgh) De(ji)us,(h.) mi(h)se(h')ré(i)re(g') no(i)bis.(h.) (::)` }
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
    titre: 'Litániæ Sanctórum : Pater de cælis',
    origine: { type: 'gregobase', numero: 8757, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8757.gabc' },
    entete: String.raw`name: Litania 02 Pater de caelis;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & The Liber Usualis, 1961;`,
    cle: 'c3',
    pieces: [
      { element: 4, modele: true, gabc: String.raw`Pa(h)ter(h) de(h) caé(h)lis,(h) (h) (h) <b>De</b>(i)us,(g.) (,) mi(g)se(g)<i>ré</i>(f)<i>re</i>(g) no(h)bis.(h.) (::)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Sancta María',
    origine: { type: 'gregobase', numero: 8758, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8758.gabc' },
    entete: String.raw`name: Litania 03 Sancta Maria;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c3',
    pieces: [
      { element: 6, modele: true, gabc: String.raw`San(h)cta(h) Ma(h)rí(i)a,(g.) (,) o(g)<i>ra</i>(f) <i>pro</i>(g) <b>no</b>(h)bis.(h.) (::)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Sancta Dei Génitrix',
    origine: { type: 'gregobase', numero: 8759, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8759.gabc' },
    entete: String.raw`name: Litania 04 Sancta Dei Genitrix;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c3',
    pieces: [
      { element: 6, modele: true, gabc: String.raw`San(h)cta(h) De(h)i(h) Gé(i)ni(g)trix,(g.) (,) o(g)<i>ra</i>(f) <i>pro</i>(g) <b>no</b>(h)bis.(h.) (::)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Omnes sancti Ángeli',
    origine: { type: 'gregobase', numero: 8760, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8760.gabc' },
    entete: String.raw`name: Litania 05 Omnes sancti;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c3',
    pieces: [
      { element: 6, modele: true, gabc: String.raw`O(h)mnes(h) san(h)cti(h) An(h)ge(h)li(h) et(h) Ar(h)ch<b>án</b>(i)ge(g)li,(g.) (,) o(g)rá(g)<i>te</i>(f) <i>pro</i>(g) <b>no</b>(h)bis.(h.) (::) (z)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Sancte Ioánnes Baptísta',
    origine: { type: 'gregobase', numero: 8761, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8761.gabc' },
    entete: String.raw`name: Litania 06 Sancte Joannes;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c3',
    pieces: [
      { element: 6, modele: true, gabc: String.raw`San(h)cte(h) Jo(h)án(h)nes(h) Ba(h)p<b>tí</b>(i)<b>s</b>ta,(g.) (,) o(g)<i>ra</i>(f) <i>pro</i>(g) <b>no</b>(h)bis.(h.) (::)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Omnes sancti Patriárchæ',
    origine: { type: 'gregobase', numero: 8763, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8763.gabc' },
    entete: String.raw`name: Litania 07 Omnes Sancti Patriarchae;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c3',
    pieces: [
      { element: 6, modele: true, gabc: String.raw`O(h)mnes(h) san(h)cti(h) Pa(h)tri(h)ár(h)chae(h) et(h) Pro(h)<b>phé</b>(i)tae,(g.) (,) o(g)rá(g)<i>te</i>(f) <i>pro</i>(g) <b>no</b>(h)bis.(h.) (::) (z)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Sancte Petre',
    origine: { type: 'gregobase', numero: 8762, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8762.gabc' },
    entete: String.raw`name: Litania 08 Sancte Petre;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c3',
    pieces: [
      { element: 6, modele: true, gabc: String.raw`San(h)cte(h) <b>Pe</b>(i gr)tre,(g.) (,) o(g)<i>ra</i>(f) <i>pro</i>(g) <b>no</b>(h)bis.(h.) (::)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Propítius esto',
    origine: { type: 'gregobase', numero: 8764, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8764.gabc' },
    entete: String.raw`name: Litania 09 Propitius esto;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c3',
    pieces: [
      { element: 7, modele: true, gabc: String.raw`Pro(h)pí(h)<i>ti</i>(g)<i>us</i>(f) <b>es</b>(h ir)to,(i.) (,) par(g)ce(h) no(f)bis(e) Dó(f)mi(e)ne.(d.) (::)` }
    ]
  },
  {
    ancre: 'litanies-des-saints',
    titre: 'Litániæ Sanctórum : Peccatóres',
    origine: { type: 'gregobase', numero: 8765, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8765.gabc' },
    entete: String.raw`name: Litania 10 Peccatores;
office-part: Supplicatio;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c3',
    pieces: [
      { element: 9, modele: true, gabc: String.raw`Pec(h)<i>ca</i>(g)<b>tó</b>(i jr)res,(j.) (,) te(h) ro(g)gá(f)mus(e) au(f)di(g) nos.(h.) (::)` }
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
  }
];
