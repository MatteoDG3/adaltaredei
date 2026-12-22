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
  },
  {
    ancre: 'adoro-te',
    titre: 'Adóro te devóte',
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
    titre: 'Tantum ergo, chant moderne',
    origine: { type: 'gregobase', numero: 3043, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3043.gabc' },
    entete: String.raw`name: Tantum ergo (modern chant);
office-part: Hymnus;
mode: 5;
annotation: Hymn.;
annotation: 5.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`TAn(c)tum(d) er(de)go(dc) Sa(d)cra(eg)mén(gf)tum(e.) (,) Ve(h')ne(g)ré(gf)mur(e) cér(e[ll:1]d)nu(c)i :(c.) (;) Et(j) an(i')tí(j)quum(g.) do(h)cu(g)mén(gf)tum(e.) (,) No(h)vo(i) ce(j')dat(i) rí(ih)tu(g)i :(g.) (:) Prae(g)stet(g') fi(e)des(dc) sup(d)plé(eg)men(gf)tum(e.) (,) Sén(h)su(g)um(gf) de(e)fé(e[ll:1]d)ctu(c)i.(c.) (::) (Z-)` },
      { element: 2, gabc: String.raw`2. Ge(c)ni(d)tó(de)ri,(dc) Ge(d)ni(eg)tó(gf)que(e.) (,) Laus(h) et(g) ju(gf)bi(e)lá(e[ll:1]d)ti(c)o,(c.) (;) Sa(j)lus,(i') ho(j)nor,(g.) vir(h)tus(g) quo(gf)que(e.) (,) Sit(h) et(i) be(j')ne(i)dí(ih)cti(g)o :(g.) (:) Pro(g)ce(g')dén(e)ti(dc) ab(d) u(eg)tró(gf)que(e.) (,) Com(h)par(g) sit(gf) lau(e)dá(e[ll:1]d)ti(c)o.(c.) (::) A(cdc)men.(bc..) (::)` }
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
  }
];
