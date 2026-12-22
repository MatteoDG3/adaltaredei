/* =========================================================================
   js/gregorien/chants.js — Partitions grégoriennes de la page des Chants
   -------------------------------------------------------------------------
   Une ou plusieurs partitions par chant (ancre : <article data-chant="…">),
   une par fichier source, découpées en pièces : chaque pièce est la
   mélodie d'un élément du chant (numéro de l'élément dans sa liste
   « elements », compté à partir de 0) et prend la place de son texte dans
   l'affichage « Grégorien ». Les rubriques restent entre les pièces ; un
   élément sans pièce reste en latin (versets et oraison de l'aspersion).
   Kyriale : transcriptions GregoBase du Liber Usualis de 1961. Les messes
   se lisent pièce par pièce (lecture: 'separee') : Kyrie, Gloria, Sanctus
   et Agnus sont des chants distincts.
   Format et règles : .claude/rules/gregorien.md. Les notes sont celles du
   fichier nommé dans origine.fichier (sources/gregorien/, hors git) :
   en-tête, clé et pièces mises bout à bout le redonnent exactement
   (outils/verifier-gregorien.js le contrôle groupe par groupe). En-têtes :
   sans adresse, sans numéro de page et sans livre postérieur à 1962.
   ========================================================================= */

var GREGORIEN_CHANTS = [
  {
    ancre: 'asperges-me',
    titre: 'Aspérges me, mode VII',
    origine: { type: 'gregobase', numero: 497, livre: 'Liber Usualis, 1961', fichier: 'gregobase-497.gabc' },
    entete: String.raw`name: Asperges me;
office-part: Antiphona;
mode: 7;
annotation: Ant.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: Ps. 50, 9 et 3; XIII. s.;`,
    cle: 'c2',
    pieces: [
      { element: 1, gabc: String.raw`A(cd)SPER(fvED)GES(ef) me,(g.) (,) * Dó(h!iwj)mi(ji)ne,(hg) (,) hys(h)só(g_[oh:h]f)po,(ef) et(gvFD') mun(e)dá(cdc___)bor :(c.) (:) la(cd)vá(fvED)bis(ef) me,(g.) (;) et(g!hw!ivHG) su(fe)per(d') ni(f)vem(ef) de(gvFD')al(e)bá(cdc___)bor.(c.) (::)` },
      { element: 2, gabc: String.raw`<i>Ps.~50.</i> Mi(cfe)se(fg)ré(g')re(g) me(gi)i,(h) De(hg)us,(gh..) *(:) se(ge)cún(fg~)dum(g') ma(g)gnam(g') mi(g)se(g')ri(g)cór(g!hwi)di(g')am(f) tu(fff)am.(dc..) (::)` },
      { element: 3, gabc: String.raw`Gló(cfe)ri(fg)a(g) Pa(g)tri,(g') et(g) Fí(g)li(g)o,(g.) (,) et(g) Spi(g)rí(gi)tu(h')i(h) San(hg~)cto :(gh..) *(:) Sic(ge)ut(fg) e(g)rat(g') in(g) prin(g)cí(g')pi(g)o,(g.) (,) et(g) nunc,(gi) et(h) sem(hg~)per,(gh..) (:) et(ge) in(fg) saé(g)cu(g)la(g') sae(g)cu(g!hwi)ló(g')rum.(f) A(fff)men.(dc..) (::)` }
    ]
  },
  {
    ancre: 'asperges-me-ad-libitum-1',
    titre: 'Aspérges me, ad libitum I, mode VII',
    origine: { type: 'gregobase', numero: 905, livre: 'Liber Usualis, 1961', fichier: 'gregobase-905.gabc' },
    entete: String.raw`name: Asperges me (ad lib.) I;
office-part: Antiphona;
mode: 7;
annotation: Ant.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c2',
    pieces: [
      { element: 1, gabc: String.raw`A(cd)spér(fe~)ges(fg) me,(g.) *(,) Dó(hhi)mi(h)ne,(g') hys(h)só(g_[oh:h]f)po,(ef) et(gf) mun(d)dá(c.)bor :(c.) (:) la(cd)vá(fe)bis(fg) me,(g.) (,) et(gh) su(f)per(fd~) ni(f)vem(ef) de(gf)al(d)bá(c.)bor.(c.) (::)` }
    ]
  },
  {
    ancre: 'asperges-me-ad-libitum-2',
    titre: 'Aspérges me, ad libitum II, mode IV',
    origine: { type: 'gregobase', numero: 142, livre: 'Liber Usualis, 1961', fichier: 'gregobase-142.gabc' },
    entete: String.raw`name: Asperges me (ad lib.) II;
office-part: Antiphona;
mode: 4;
annotation: Ant.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`A(f)spér(fe)ges(de) me,(e.) (,) * Dó(e')mi(g)ne,(gh) hys(ixhi)só(h)po,(gf) et(gh) mun(gf)dá(ef)bor :(e[ll:1]d..) (:) la(cd)vá(fe)bis(fg) me,(g.) (,) et(g) su(ixhi)per(h') ni(g)vem(gf~) de(gh)al(gf~)bá(e.)bor.(e.) (::)` },
      { element: 2, gabc: String.raw`<i>Ps. 50.</i> Mi(h)se(gh)ré(h)re(h) me(g)i(h) De(i)us,(h.) *(:) se(h)cún(h)dum(h) ma(h)gnam(h) mi(h)se(h)ri(h)cór(g')di(h)am(ih) tu(gf)am.(e.) (::)` },
      { element: 3, gabc: String.raw`Gló(h)ri(gh)a(h) Pa(h)tri,(h') et(h) Fí(h')li(h)o,(h.) (,) et(h) Spi(h)rí(h)tu(g)i(h) San(i)cto.(h.) *(:) Sic(h)ut(gh) e(h)rat(h') in(h) prin(h)cí(h)pi(h)o,(h.) et(h) nunc,(g) et(h) sem(i)per,(h.) (:) et(h) in(h) saé(h)cu(h)la(h) sae(h)cu(g')ló(h)rum.(ih) A(gf)men.(e.) (::)` }
    ]
  },
  {
    ancre: 'vidi-aquam',
    titre: 'Vidi aquam, mode VIII',
    origine: { type: 'gregobase', numero: 958, livre: 'Liber Usualis, 1961', fichier: 'gregobase-958.gabc' },
    entete: String.raw`name: Vidi aquam;
office-part: Antiphona;
mode: 8;
annotation: Ant.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: Ezech 47, 1. 9; X. s.;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`VI(ef)di(fd/fe) a(efe___)quam(e.) *(,) e(e)gre(ef/hg)di(gf)én(hh)tem(fg) de(ef) tem(e!hh/if~)plo,(fe/fgf.) (;) a(ef) lá(e!hhi)te(f)re(fe) dex(f/hef)tro,(e[ll:1]d..) (;) al(e)le(efde)lú(ef/hfg){ia} :(fe..) (:) et(ef) o(e!fwg'!hv)mnes,(h') ad(h) quos(h) per(gf~)vé(gh)nit(g.) (,) a(hhhg)qua(fi) i(h_g)sta,(hiH'GhvG'FEfe..) (;) sal(e!hhhi)vi(h) fa(h!iwji)cti(hvGF) sunt,(f.) (,) et(fe~) di(f/hef)cent,(e[ll:1]d..) (;) al(ef)le(f)lú(fgf~){ia},(f.) (,) al(fvE~D~)le(ef/h.f!gwh)lú(efe___){ia}.(e.) (::)` },
      { element: 2, gabc: String.raw`<i>Ps. 117.</i> Con(e)fi(fe)té(eh)mi(h)ni(h') Dó(h)mi(h)no(h) quó(hg)ni(hi)am(i) bo(hi)nus :(h.) *(:) quó(hf)ni(fh)am(h) in(h) saé(h')cu(h)lum(h) mi(h)se(h)ri(h)cór(hhg)di(ef)a(hg) e(f)jus.(e.) (::)` },
      { element: 3, gabc: String.raw`Gló(e)ri(fe)a(eh) Pa(h)tri,(h') et(h) Fí(h)li(h)o,(h.) (,) et(h) Spi(h)rí(hg)tu(hi)i(i) San(hi)cto.(h.) *(:) Sic(hf)ut(fh) e(h)rat(h') in(h) prin(h)cí(h')pi(h)o,(h.) (,) et(hg) nunc,(hi) et(i) sem(hi)per,(h.) (:) et(hf) in(fh) saé(h)cu(h)la(h') sae(h)cu(hhg)ló(ef)rum.(hg) A(f)men.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-1',
    titre: 'Messe I (Lux et órigo) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1143, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1143.gabc' },
    entete: String.raw`name: Kyrie I;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`KY(ef!hv)ri(f)e(fhhvGE) ~~~~~*() e(fvED)lé(e')i(e)son.(c.) <i>iij.</i>(::)
Chri(h_[oh:h]i_[oh:h]h_[oh:h])ste(gfh.//fhgedf.) (,) e(fg!hvGF'E)lé(c')i(d)son.(e.) <i>iij.</i>(::)
Ký(e.g!hw!iv)ri(h)e(iji___ig.) (,) e(ivHG'FE)lé(fgf')i(f)son.(e.) <i>ij.</i>(::)
<nlba>Ký(g)ri(fe)e</nlba>(e.g!hw!iv//hi_/ji__ig.) <clear>*(,) e(ivHG'FE)lé(fgf')i(f)son.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-1',
    titre: 'Messe I : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2980, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2980.gabc' },
    entete: String.raw`name: Gloria I;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c3',
    pieces: [
      { element: 4, gabc: String.raw`GLó(g)ri(fe)a(e') in(e) ex(fg)cél(gf~)sis(f!gwhg) De(fe)o.(e.) (::) Et(e) in(ghi~) ter(ivHG)ra(fg) pax(g) ho(gf)mí(h')ni(f)bus(e.) (,) bo(h)nae(fe) vo(f)lun(fg)tá(ff)tis.(e.) (::) Lau(ef)dá(g')mus(f) te.(ef..) (::) Be(h)ne(gh)dí(i)ci(ivHG)mus(fg) te.(g.) (::) Ad(e)o(f)rá(fg)mus(f) te.(e.) (::) Glo(g)ri(e')fi(g)cá(ih)mus(ih) te.(giivHF'f) (::) Grá(e)ti(fg)as(g') á(g)gi(f)mus(fg) ti(ff)bi(e.) (,) pro(e)pter(fh~) ma(h)gnam(gh) gló(i_[oh:h]h)ri(ij)am(ih~) tu(g.)am.(g.) (::) Dó(fj'!kv)mi(j)ne(i') De(j)us,(i_[oh:h]h) (,) Rex(i) cae(ih)lé(g.)stis,(g.) (,) De(g!hwi)us(ivHG) Pa(ff)ter(e') o(i)mní(hg)pot(fg)ens.(g.) (::) Dó(e)mi(fg)ne(g') Fi(h)li(fe) u(f)ni(fg)gé(f')ni(f)te(e.) (,) Je(ih)su(ih) Chri(g.)ste.(g.) (::) Dó(jvIH')mi(i)ne(ih) De(g.)us,(g.) (,) A(g!hwi)gnus(ivHG) De(ff)i,(e.) (,) Fí(ivHG)li(fe)us(fg) Pa(g.)tris.(g.) (::) Qui(e) tol(fg)lis(g) pec(gf)cá(h)ta(fe) mun(ff)di,(e.) (,) mi(e)se(fg)ré(g)re(fe) no(ff)bis.(e.) (::) Qui(e) tol(fh)lis(h) pec(gh)cá(i)ta(ih) mun(g.)di,(g.) (,) sús(e)ci(fh)pe(h.) de(g)pre(h')ca(i)ti(ih)ó(i)nem(iji) no(g.)stram.(g.) (::) Qui(fji) se(jk)des(j') ad(j) déx(jvIH')te(i)ram(ih~) Pa(g.)tris,(g.) (,) mi(g)se(hi)ré(i)re(hg) no(ff)bis.(e.) (::) Quó(e)ni(fg)am(g) tu(gf) so(h')lus(f) san(ef~)ctus.(f.) (::) Tu(gh) so(i)lus(ij) Dó(ivHG)mi(fg)nus.(g.) (::) Tu(e) so(fg)lus(g) Al(gf~)tís(h')si(f)mus,(e.) (,) Je(ih)su(ih) Chri(g.)ste.(g.) (::) Cum(fj) San(j)cto(ih) Spí(i)ri(hg)tu,(g.) (,) in(e) gló(fh)ri(h')a(h) De(g!hwi)i(ivHG) Pa(ff)tris.(e.) (::) A(iih!iw!jvIHivHG)men.(fg..) (::)` }
    ]
  },
  {
    ancre: 'messe-1',
    titre: 'Messe I : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 300, livre: 'Liber Usualis, 1961', fichier: 'gregobase-300.gabc' },
    entete: String.raw`name: Sanctus I;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c3',
    pieces: [
      { element: 7, gabc: String.raw`SAn(g)ctus,(fgFE.) ~~~*(,) San(e!fwg)ctus,(fgFE.) (,) San(e')ctus(g) Dó(i)mi(hi)nus(i.) De(i)us(i_[oh:h]h) Sá(ij)ba(ivHG)oth.(g.) (:) Ple(fj'!kv)ni(j') sunt(j) cae(iih)li(i) et(iji) ter(g.)ra(g.) (,) gló(g!hw!ivHG')ri(f)a(fg) tu(f_e)a.(e.) (:) Ho(e)sán(ei~)na(iih) in(i) ex(iji)cél(g.)sis.(g.) (:) Be(fj)ne(ji)dí(jk)ctus(j) qui(j) ve(i_[oh:h]h)nit(i.) (,) in(i) nó(iih)mi(i)ne(iji) Dó(hg)mi(fg)ni.(g.) (:) Ho(g!hw!ivHG)sán(fg)na(f_e) in(ei) ex(ih)cél(ijii)sis.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-1',
    titre: 'Messe I : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2977, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2977.gabc' },
    entete: String.raw`name: Agnus Dei I;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c3',
    pieces: [
      { element: 9, gabc: String.raw`A(g)gnus(fgFE') De(e)i,(g_[uh:l]i) *(,) qui(i) tol(ij)lis(i') pec(i)cá(i_[oh:h]h)ta(ij) mun(ivH~G~)di :(g.) (;) mi(e)se(fh)ré(ghffeg.ijI'H)re(i) no(ivHG)bis.(g.) (::)
A(g)gnus(fgFE') De(e)i,(g_[uh:l]i) *(,) qui(i) tol(ij)lis(i') pec(i)cá(i_[oh:h]h)ta(ij) mun(ivH~G~)di :(g.) (;) mi(e)se(fh)ré(ghffeg.ijI'H)re(i) no(ivHG)bis.(g.) (::)
A(g)gnus(fgFE') De(e)i,(g_[uh:l]i) *(,) qui(i) tol(ij)lis(i') pec(i)cá(i_[oh:h]h)ta(ij) mun(ivH~G~)di :(g.) (;) do(e)na(fh) no(ghffeg.ijI'H)bis(i) pa(ivHG)cem.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-1',
    titre: 'Messe I : Ite, missa est, allelúia (octave de Pâques)',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2988, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2988.gabc' },
    entete: String.raw`name: Ite Ia;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 12, gabc: String.raw`I(g)te,(g) mis(g')sa(g) est,(h.) al(g)le(f)lú(gh~){ia},(h.) (,) al(h)le(gjIH'G)lú(fgh){ia}.(hg..) (::) (Z-)` },
      { element: 13, gabc: String.raw`~~~<sp>R/</sp>. De(g)o(g) grá(g')ti(g)as,(h.) ~~al(g)le(f)lú(gh~){ia},(h.) (,) al(h)le(gjIH'G)lú(fgh){ia}.(hg..) (::)` }
    ]
  },
  {
    ancre: 'messe-1',
    titre: 'Messe I : Ite, missa est (temps pascal)',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2987, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2987.gabc' },
    entete: String.raw`name: Ite Ib;
office-part: Kyriale;
mode: 7;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 15, gabc: String.raw`I(e.g!hw!iv)te,(hi_/ji__ig.ivHG'FE) mis(fgf')sa(f) est.(e.) (::) (Z-)` },
      { element: 16, gabc: String.raw`~~~<sp>R/</sp>. De(e.g!hw!iv)o(hi_/ji__ig.ivHG'FE) grá(fgf')ti(f)as.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-2',
    titre: 'Messe II (Kýrie fons bonitátis) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 309, livre: 'Liber Usualis, 1961', fichier: 'gregobase-309.gabc' },
    entete: String.raw`name: Kyrie II;
office-part: Kyriale;
mode: 3;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(g)ri(hi)e(iv.hjI'HG.hhvGF'ED.) <clear>*(,) (dhhg/hjI'HG') e(f)lé(ghg')i(g)son.(e.) <i>iij.</i>(::)
Chri(e[ll:1]d)ste(gh!jvjjvI'HG'hii) (,) (e!gh!jvjjvI'HG.hhvGF'ED.) (,) (dhhg/hjI'HG') e(f)lé(ghg')i(g)son.(e.) <i>iij.</i>(::)
Ký(ji)ri(jk)e(kv.ikJI'HG.hhvGF'ED.) (,) (dhhg/hjI'HG') e(f)lé(ghg')i(g)son.(e.) <i>ij.</i>(::)
Ký(ji)ri(jk)e(kv.ikJI'HG.) <clear>*(,) (ij!kv.ikJI'HG.hhvGF'ED.) <clear>**(,) (dhhg/hjI'HG') e(f)lé(ghg')i(g)son.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-2',
    titre: 'Messe II : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 862, livre: 'Liber Usualis, 1961', fichier: 'gregobase-862.gabc' },
    entete: String.raw`name: Gloria II;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(h)ri(gf)a(f') in(f) ex(g)cél(h')sis(g) De(ixih)o.(h.) (::) Et(h) in(j') ter(k)ra(jh) pax(g) ho(ixhij)mí(ivHG)ni(fvED)bus(d.) (,) bo(c)nae(df) vo(gf)lun(ef)tá(d.)tis.(d.) (::) Lau(h')dá(g)mus(ixhih) te.(gh..) (::) Be(h)ne(j')dí(k)ci(j')mus(k) te.(h.) (::) Ad(j')o(g)rá(ixhi)mus(j) te.(ixih..) (::) Glo(h)ri(j')fi(k)cá(mvLK)mus(jk) te.(h.) (::) Grá(j')ti(g)as(f') á(h)gi(g')mus(h) ti(d.)bi(c.) (,) pro(f')pter(g) ma(ixhiH'G)gnam(f.) gló(ghG'F)ri(e[ll:1]d)am(cd~) tu(d.)am.(d.) (::) Dó(d')mi(c)ne(f) De(gh)us,(h.) (,) Rex(j) cae(gf)lé(gh)stis,(h.) (,) De(k)us(jk) Pa(k)ter(g.) o(ixhij)mní(k)pot(jvIH)ens.(h.) (::) Dó(ixhi!jvvIH'i)mi(g)ne(f.) Fi(h)li(d') u(f)ni(gf)gé(e[ll:1]d)ni(c)te(d_f) (,) Je(gf)su(ef) Chri(d.)ste.(d.) (::) Dó(h')mi(g)ne(f) De(gh)us,(h.) (,) A(j)gnus(gf) De(gh)i,(h.) (,) Fí(kjk)li(g)us(ixhij) Pa(k)tris.(ixjvIH.) (::) Qui(ixhij) tol(ixjvIH'i)lis(g') pec(f)cá(h)ta(g') mun(ixi)di,(h.) (,) mi(f)se(gf)ré(e[ll:1]d)re(cd!ef) no(d.)bis.(d.) (::) Qui(ixhij) tol(ixjvIH'i)lis(g') pec(f)cá(h)ta(g') mun(ixi)di,(h.) (,) sús(k)ci(jk)pe(g.) de(h')pre(j)ca(k')ti(j)ó(ixih)nem(g) no(h.)stram.(h.) (::) Qui(h) se(gh)des(f.) ad(ixhij) déx(j)te(ixih)ram(g) Pa(hgh)tris,(d.) (,) mi(f)se(gf)ré(e[ll:1]d)re(cd!ef) no(d.)bis.(d.) (::) Quó(h')ni(g)am(f) tu(ixhij) so(ixjvIH)lus(g') san(ixi)ctus.(h.) (::) Tu(k) so(j')lus(k) Dó(ixih)mi(gh)nus.(h.) (::) Tu(h) so(j')lus(k) Al(mvLK')tís(k)si(jk)mus,(k.) (,) Je(kvJH)su(ixig) Chri(fef)ste.(d.) (::) Cum(f') San(g)cto(d') Spí(f)ri(e[ll:1]d)tu,(c.) (,) in(fgh) gló(ixjvIH'i)ri(g)a(f') De(g)i(h) Pa(fvED)tris.(c.) (::) A(fgc./df!gvFE'D)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'messe-2',
    titre: 'Messe II : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1279, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1279.gabc' },
    entete: String.raw`name: Sanctus II;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XII-XIII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(cedgvvFEfd)ctus,(d.) *(,) San(dh!jvIG'Fgh)ctus,(hvGF'ED.) (,) San(cedgvvFEfd)ctus(d.) (,) Dó(d')mi(d)nus(dh) De(hvGF)us(e[ll:1]d) Sá(g)ba(gh)oth.(h.) (:) Ple(c)ni(e[ll:1]d) sunt(dg) cae(gh)li(h.) et(hg~) ter(h!iwjh)ra(h.) (,) gló(kvJIH')ri(g)a(gh) tu(d)a.(d!ew!fvEDC.) (:) Ho(c)sán(e[ll:1]d~)na(dggvFED.) in(f) ex(efe)cél(d.)sis.(d.) (:) Be(c)ne(e[ll:1]d)dí(dg)ctus(gh) qui(hg) ve(h!iwjh)nit(h.) (,) in(k) nó(jvIH')mi(g)ne(gh) Dó(d')mi(d)ni.(d!ew!fvEDC.) (:) Ho(c)sán(e[ll:1]d~)na(dggvFED.) in(f) ex(efe)cél(d.)sis.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-2',
    titre: 'Messe II : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 555, livre: 'Liber Usualis, 1961', fichier: 'gregobase-555.gabc' },
    entete: String.raw`name: Agnus Dei II;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`A(de)gnus(c/efee[ll:1]d~) De(d_[oh:h]e_[oh:h]d_[oh:h])i,(d.) <clear>*(,) qui(eg) tol(gvFDede)lis(dc..) (` + '`' + String.raw`) pec(e!fwg)cá(g_[uh:l]h)ta(de!fvED'd) mun(c/efd~)di :(d.) (;) mi(d)se(de)ré(e/ghg)re(f_e) no(eggvFD'Cefd)bis.(d.) (::)
A(ff)gnus(de) De(ecd)i,(d.) <clear>*(,) qui(d) tol(fe)lis(fg) pec(gf)cá(de)ta(e[ll:1]d/ffe) mun(evDCefd~)di :(d.) (;) mi(d)se(de)ré(e/ghg)re(f_e) no(eggvFD'Cefd)bis.(d.) (::)
A(de)gnus(c/efee[ll:1]d~) De(d_[oh:h]e_[oh:h]d_[oh:h])i,(d.) <clear>*(,) qui(eg) tol(gvFDede)lis(dc..) (` + '`' + String.raw`) pec(e!fwg)cá(g_[uh:l]h)ta(de!fvED'd) mun(c/efd~)di :(d.) (;) do(d)na(de) no(e/ghg)bis(f_e) pa(eggvFD'Cefd)cem.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-2',
    titre: 'Messe II : Ite, missa est (IIa)',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1280, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1280.gabc' },
    entete: String.raw`name: Ite IIa;
office-part: Kyriale;
mode: 3;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`I(ghi)te,(iv.hjI'HG.hhvGF'ED.) (,) (dhhg/hjI'HG'F) mis(ghg')sa(g) est.(e.) (::) (Z-)` },
      { element: 12, gabc: String.raw`~~~<sp>R/</sp>. De(ghi)o(iv.hjI'HG.hhvGF'ED.) (,) (dhhg/hjI'HG'F) grá(ghg')ti(g)as.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-2',
    titre: 'Messe II : Ite, missa est (IIb)',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 804, livre: 'Liber Usualis, 1961', fichier: 'gregobase-804.gabc' },
    entete: String.raw`name: Ite IIb;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 14, gabc: String.raw`I(jvIG'h)te,(gv.//ef!gvv//deDC.) (,) (jvIG'hg.//ef!gvv//deDC.) (,) mis(cdefe)sa(dc) est.(c.) (::) (Z-)` },
      { element: 15, gabc: String.raw`<sp>R/</sp>. De(jvIG'h)o(gv.//ef!gvv//deDC.) (,) (jvIG'hg.//ef!gvv//deDC.) (,) grá(cdefe)ti(dc)as.(c.) (::)` }
    ]
  },
  {
    ancre: 'messe-2',
    titre: 'Messe II : Benedicámus Dómino',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 16096, livre: 'Liber Usualis, 1961', fichier: 'gregobase-16096.gabc' },
    entete: String.raw`name: Benedicamus II;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;`,
    cle: 'c4',
    pieces: [
      { element: 17, gabc: String.raw`BE(j')ne(i)di(g')cá(h)mus(g.) Dó(ef!gvv//deDC.)(,)(jvIG'hg.//ef!gvv//deDC.)(,)(cdefe)mi(dc)no.(c.) (::) (z-)` },
      { element: 18, gabc: String.raw`<sp>R/</sp>. De(jvIG'h)o(gv.//ef!gvv//deDC.) (,) (jvIG'hg.//ef!gvv//deDC.) (,) grá(cdefe)ti(dc)as.(c.) (::)` }
    ]
  },
  {
    ancre: 'messe-3',
    titre: 'Messe III (Kýrie Deus sempitérne) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 825, livre: 'Liber Usualis, 1961', fichier: 'gregobase-825.gabc' },
    entete: String.raw`name: Kyrie III;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(ef!gvFE)ri(de)e(e.) <clear>*(,) (eg!hvGFE.gefvED'C) e(d)lé(f')i(d)son.(e.) (::)
Ký(e)ri(gh)e(hvGF'De.) (,) (eg/!hd./egFD'C) e(d)lé(f')i(d)son.(e.) (::)
Ký(ef!gvFE)ri(de)e(e.) (,) (eg!hvGFE.gefvED'C) e(d)lé(f')i(d)son.(e.) (::)
Chri(evDCde)ste(effe.) (,) (ef!ghhhvGF'DevD'C) e(d)lé(f')i(d)son.(e.) (::)
Chri(ef)ste(ev.def!gvge.) (,) (eg/!hd./egFD'C) e(d)lé(f')i(d)son.(e.) (::)
Chri(evDCde)ste(effe.) (,) (ef!ghhhvGF'DevD'C) e(d)lé(f')i(d)son.(e.) (::)
Ký(ixdh'!iv)ri(h)e(hv.gfghvGFE.) (,) (ef/gefvED'C) e(d)lé(f')i(d)son.(e.) (::)
Ký(f)ri(e[ll:1]d)e(ev.dcdfde.) (,) (ef/gefvED'C) e(d)lé(f')i(d)son.(e.) (::)
Ký(ixdh'!iv)ri(h)e(hv.gfghvGFE.) (,) (ef!gvvFDe.) <clear>*(;) (ixdh'/ihh gfghvGFE.) (,) (ef!gvvFDe.) <clear>**(;) (ef/gfhvGFE.) (,) (ef!gvvFD'C)  e(d)lé(f')i(d)son.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-3',
    titre: 'Messe III : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 71, livre: 'Liber Usualis, 1961', fichier: 'gregobase-71.gabc' },
    entete: String.raw`name: Gloria III;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(gh)ri(gf)a(g') in(h) ex(g)cél(jj)sis(gh) De(ivHG)o.(g.) (::) Et(ghg) in(fd~) ter(e)ra(fgf) pax(g.) ho(gh)mí(h')ni(g)bus(f.) (,) bo(hjji)nae(hg) vo(hg)lun(fg~)tá(g.)tis.(g.) (::) Lau(gh'j~)dá(ji)mus(hg) te.(hig.) (::) Be(h')ne(g)dí(fe)ci(fgf')mus(g) te.(g.) (::) Ad(g)o(hj)rá(ji)mus(hg) te.(hig.) (::) Glo(h')ri(g)fi(fe)cá(fgf')mus(g) te.(g.) (::) Grá(d)ti(dg)as(g') á(h)gi(g')mus(f) ti(gh)bi(h.) (,) pro(f)pter(hj~) ma(jji)gnam(hg) gló(hi)ri(h')am(h) tu(g.)am.(g.) (::) Dó(j')mi(i)ne(h') De(j)us,(g.) (,) Rex(j) cae(ih)lé(j)stis,(h.) (,) De(h')us(g) Pa(f!gwh)ter(h') o(hjji)mní(hg)pot(fg)ens.(g.) (::) Dó(j')mi(i)ne(h') Fi(j)li(g.) (,) u(j)ni(ih)gé(j')ni(h)te(h.) (,) Je(gf)su(gh) Chri(g.)ste.(g.) (::) Dó(j')mi(i)ne(h') De(j)us,(g.) (,) A(j)gnus(ih) De(j)i,(h.) (,) Fí(h')li(g)us(f) Pa(gh)tris.(h.) (::) Qui(d) tol(fg~)lis(g') pec(hjji)cá(hg)ta(hi) mun(h)di,(g.) (,) mi(h')se(g)ré(fe)re(fgf) no(g.)bis.(g.) (::) Qui(d) tol(fg~)lis(g') pec(hjji)cá(hg)ta(hi) mun(h)di,(g.) (,) sús(h')ci(g)pe(h.) de(f')pre(h)ca(ji)ti(hg)ó(hi)nem(h) no(g.)stram.(g.) (::) Qui(g) se(gji)des(jk) ad(k) déx(l')te(k)ram(ji~) Pa(jkj)tris,(k.) (,) mi(ji)se(hji)ré(gh)re(ih) no(g.)bis.(g.) (::) Quó(f')ni(g)am(gj) tu(j') so(i)lus(h') san(j)ctus.(g.) (::) Tu(j) so(i')lus(h) Dó(j')mi(h)nus.(h.) (::) Tu(j) so(j')lus(i) Al(h')tís(j)si(jk)mus,(k.) (,) Je(klk)su(ji) Chri(jkJH'G)ste.(g.) (::) Cum(h') San(g)cto(f') Spí(g)ri(gh)tu,(h.) (,) in(f) gló(hj)ri(j)a(j') De(j)i(ih) Pa(jkJH'G)tris.(g.) (::) A(hjH'GF'g)men.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-3',
    titre: 'Messe III : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 566, livre: 'Liber Usualis, 1961', fichier: 'gregobase-566.gabc' },
    entete: String.raw`name: Sanctus III;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: (XI) XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(gh!jvvHG'Fgg)ctus,(e.) *(,) San(ggf~)ctus,(de..) (,) San(gh!jvvHG'Fgg)ctus(e.) (,) Dó(fe)mi(de)nus(e.) De(d)us(df!gh) Sá(gf)ba(de)oth.(e.) (:) Ple(c)ni(df) sunt(f) cae(ef)li(gf) et(de~) ter(e.)ra(e.) (,) gló(gh!jvvHG'F)ri(g)a(ghg) tu(e.)a.(e.) (:) Ho(gefvED)sán(df!gh)na(g_[oh:h]f) in(gh) ex(g_[oh:h]f)cél(e.)sis.(e.) (:) Be(g)ne(hj)dí(ji)ctus(h.) qui(hg) ve(hi)nit(h.) (,) in(h) nó(gf)mi(g)ne(ghg) Dó(fe)mi(de)ni.(e.) (:) Ho(gefvED)sán(df!gh)na(g_[oh:h]f) in(gh) ex(g_[oh:h]f)cél(e.)sis.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-3',
    titre: 'Messe III : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 578, livre: 'Liber Usualis, 1961', fichier: 'gregobase-578.gabc' },
    entete: String.raw`name: Agnus Dei III;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`A(fvED)gnus(de) De(efe___)i,(e.) *(,) qui(dc) tol(de!fgFD'de~)lis(e.) (,) pec(g)cá(hji/jk)ta(kvJIH'h) mun(g!hwi!jvH~G~)di :(hg..) (;) mi(gff)se(e[ll:1]d)ré(f)re(fgf) no(e.)bis.(e.) (::)
A(c)gnus(de) De(efe___)i,(e.) *(,) qui(dc) tol(de!fgFD'de~)lis(e.) (,) pec(g)cá(hji/jk)ta(kvJIH'h) mun(g!hwi!jvH~G~)di :(hg..) (;) mi(gff)se(e[ll:1]d)ré(f)re(fgf) no(e.)bis.(e.) (::)
A(fvED)gnus(de) De(efe___)i,(e.) *(,) qui(dc) tol(de!fgFD'de~)lis(e.) (,) pec(g)cá(hji/jk)ta(kvJIH'h) mun(g!hwi!jvH~G~)di :(hg..) (;) do(gff)na(e[ll:1]d) no(f)bis(fgf) pa(e.)cem.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-3',
    titre: 'Messe III : Ite, missa est (IIa)',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1280, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1280.gabc' },
    entete: String.raw`name: Ite IIa;
office-part: Kyriale;
mode: 3;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`I(ghi)te,(iv.hjI'HG.hhvGF'ED.) (,) (dhhg/hjI'HG'F) mis(ghg')sa(g) est.(e.) (::) (Z-)` },
      { element: 12, gabc: String.raw`~~~<sp>R/</sp>. De(ghi)o(iv.hjI'HG.hhvGF'ED.) (,) (dhhg/hjI'HG'F) grá(ghg')ti(g)as.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-3',
    titre: 'Messe III : Ite, missa est (IIb)',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 804, livre: 'Liber Usualis, 1961', fichier: 'gregobase-804.gabc' },
    entete: String.raw`name: Ite IIb;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 14, gabc: String.raw`I(jvIG'h)te,(gv.//ef!gvv//deDC.) (,) (jvIG'hg.//ef!gvv//deDC.) (,) mis(cdefe)sa(dc) est.(c.) (::) (Z-)` },
      { element: 15, gabc: String.raw`<sp>R/</sp>. De(jvIG'h)o(gv.//ef!gvv//deDC.) (,) (jvIG'hg.//ef!gvv//deDC.) (,) grá(cdefe)ti(dc)as.(c.) (::)` }
    ]
  },
  {
    ancre: 'messe-3',
    titre: 'Messe III : Benedicámus Dómino',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 16096, livre: 'Liber Usualis, 1961', fichier: 'gregobase-16096.gabc' },
    entete: String.raw`name: Benedicamus II;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;`,
    cle: 'c4',
    pieces: [
      { element: 17, gabc: String.raw`BE(j')ne(i)di(g')cá(h)mus(g.) Dó(ef!gvv//deDC.)(,)(jvIG'hg.//ef!gvv//deDC.)(,)(cdefe)mi(dc)no.(c.) (::) (z-)` },
      { element: 18, gabc: String.raw`<sp>R/</sp>. De(jvIG'h)o(gv.//ef!gvv//deDC.) (,) (jvIG'hg.//ef!gvv//deDC.) (,) grá(cdefe)ti(dc)as.(c.) (::)` }
    ]
  },
  {
    ancre: 'messe-4',
    titre: 'Messe IV (Cunctípotens Génitor Deus) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1061, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1061.gabc' },
    entete: String.raw`name: Kyrie IV;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(h)ri(hg)e(h'jvIH'Gh.) <clear>*(,) (hvGF'De.) (,) e(eg/hd./egF'E)lé(f')i(d)son.(d.) <i>iij.</i>(::)
Chri(h)ste(hv.ghGF.//gghf/ghED.) (,) e(egF'E)lé(f')i(d)son.(d.) <i>iij.</i>(::)
Ký(dh)ri(hg)e(hjIG'//ih/jjh.) (,) e(hihgvFE)lé(g')i(h)son.(h.) <i>ij.</i>(::)
Ký(dh)ri(hg)e(hjIG'//ih/jjh.) <clear>*(,) (dhhg/hjIG'//ih/jjh.) <clear>**(,) e(hihgvFE)lé(g')i(h)son.(h.) (::)` }
    ]
  },
  {
    ancre: 'messe-4',
    titre: 'Messe IV : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2978, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2978.gabc' },
    entete: String.raw`name: Gloria IV;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(cd!fv)ri(f)a(f') in(e) ex(f)cél(g_[oh:h])sis(e) De(gvFE)o.(e.) (::) Et(dg) in(gh~) ter(hj)ra(h.) pax(h) ho(g_[oh:h]f)mí(gh)ni(g_[oh:h]f)bus(e.) (,) bo(f)nae(d') vo(c)lun(de~)tá(e.)tis.(e.) (::) Lau(e[ll:1]d~)dá(f)mus(de) te.(e.) (::) Be(d)ne(d_c)dí(d')ci(d)mus(de) te.(e.) (::) Ad(g)o(gh)rá(hg/h_j)mus(gg) te.(e.) (::) Glo(f')ri(e)fi(fg)cá(gvFD')mus(d) te.(g.f!gw!hvGFgge.) (::) Grá(f)ti(de)as(e') á(f)gi(d)mus(d_c) ti(de)bi(e.) (,) pro(c)pter(df~) ma(f)gnam(ef) gló(g_[oh:h]f)ri(gh)am(gf~) tu(e.)am.(e.) (::) Dó(f')mi(d)ne(d_c) De(de)us,(e.) (,) Rex(g) cae(ge)lé(fg)stis,(e.) (,) De(gvFD')us(d) Pa(d.0f!gw!hvGF)ter(g') o(g)mní(f_e)pot(de)ens.(e.) (::) Dó(f)mi(d)ne(d_c) Fi(de)li(e.) (,) u(g)ni(ge)gé(fg)ni(f_e)te(e.) (,) Je(gvFD')su(d) Chri(d.0f!gw!hvGFgg)ste.(e.) (::) Dó(f')mi(d)ne(d_c) De(de)us,(e.) (,) A(g)gnus(gh) De(hj)i,(h.) (,) Fí(hvGF')li(g)us(gh) Pa(hvGFggh)tris.(gvFE.) (::) Qui(f) tol(de)lis(e') pec(e)cá(f)ta(d_c) mun(de)di,(e.) (,) mi(g)se(g_[oh:h]f)ré(gh)re(g_[oh:h]f) no(e.)bis.(e.) (::) Qui(f) tol(de)lis(e') pec(e)cá(f)ta(d_c) mun(de)di,(e.) (,) sús(c)ci(df)pe(f.) de(e')pre(f)ca(g')ti(f)ó(gh)nem(gf~) no(e.)stram.(e.) (::) Qui(g) se(ghj)des(h.) ad(g) déx(h')te(g)ram(f) Pa(gh)tris,(h.) (,) mi(h)se(g_[oh:h]f)ré(gh)re(g_[oh:h]f) no(e.)bis.(e.) (::) Quó(f)ni(e[ll:1]d)am(de) tu(d_c) so(d)lus(de) san(e.)ctus.(e.) (::) Tu(gf) so(gh)lus(g) Dó(fe)mi(de)nus.(e.) (::) Tu(e') so(f)lus(d') Al(c)tís(d)si(de)mus,(e.) (,) Je(gvFD')su(d) Chri(d.0f!gw!hvGFgg)ste.(e.) (::) Cum(g) San(gvFD')cto(d) Spí(d.0f!gw!hvGF)ri(gvFE)tu,(e.) (,) in(c) gló(df)ri(f)a(f') De(f)i(e[ll:1]d) Pa(evDCde)tris.(d.) (::) A(dggf!gw!hvGFgvFE)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'messe-4',
    titre: 'Messe IV : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2518, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2518.gabc' },
    entete: String.raw`name: Sanctus IV;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(gjHG'e/fg~)ctus,(g.) *(,) San(gi!jk)ctus,(jvIHG.) (,) San(gjHG'e/fg~)ctus(g.) (,) Dó(g')mi(e)nus(f') De(e)us(d.) Sá(fhg)ba(fg)oth.(g.) (:) Ple(g)ni(i') sunt(j) cae(k')li(j) et(i') ter(k)ra(j.) (,) gló(ivHG)ri(hj)a(ge) tu(fe)a.(d.) (:) Ho(fhg)sán(fg~)na(g.) (,) in(gi!jk) ex(jvIH'G)cél(hjG'Efg~)sis.(g.) (:) Be(g)ne(i')dí(j)ctus(k') qui(j) ve(ih)nit(g.) (,) in(h) nó(j')mi(g)ne(e) Dó(fvED.fhg)mi(fg)ni.(g.) (:) Ho(gefvED.fhg)sán(fg~)na(g.) (,) in(gi!jk) ex(jvIH'G)cél(hjG'EfvED.hg/hi~)sis.(hg..) (::)` }
    ]
  },
  {
    ancre: 'messe-4',
    titre: 'Messe IV : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 264, livre: 'Liber Usualis, 1961', fichier: 'gregobase-264.gabc' },
    entete: String.raw`name: Agnus Dei IV;
office-part: Kyriale;
mode: 6;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: (XII) XIII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`A(fg)gnus(gh) De(hvGF'E)i,(f.) *(,) qui(f) tol(gh~)lis(h') pec(j)cá(ixi)ta(hvGF) mun(gh~)di :(h.) (;) mi(h')se(f)ré(gvFE)re(g.) no(ghf)bis.(f.) (::)
A(f)gnus(h') De(ixi)i,(j.) *(,) qui(ixi) tol(k')lis(j) pec(ixi')cá(j)ta(hvGF) mun(gh~)di :(h.) (;) mi(h')se(f)ré(gvFE)re(g.) no(ghf)bis.(f.) (::)
A(fg)gnus(gh) De(hvGF'E)i,(f.) *(,) qui(f) tol(gh~)lis(h') pec(j)cá(ixi)ta(hvGF) mun(gh~)di :(h.) (;) do(h')na(f) no(gvFE)bis(g.) pa(ghf)cem.(f.) (::)` }
    ]
  },
  {
    ancre: 'messe-4',
    titre: 'Messe IV : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 353, livre: 'Liber Usualis, 1961', fichier: 'gregobase-353.gabc' },
    entete: String.raw`name: Ite IV;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`I(h)te,(hghjvIH'Gh.) (,) (hvGF'De.) (,) (eg/hd./egF'E) mis(f')sa(d) est.(d.) (::) (Z-)` },
      { element: 12, gabc: String.raw`~~~<sp>R/</sp>. De(h)o(hghjvIH'Gh.) (,) (hvGF'De.) (,) (eg/hd./egF'E) grá(f')ti(d)as.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-4',
    titre: 'Messe IV : Benedicámus Dómino',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2856, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2856.gabc' },
    entete: String.raw`name: Benedicamus IV;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Robert DeVet;`,
    cle: 'c4',
    pieces: [
      { element: 14, gabc: String.raw`BE(h)ne(h)di(h)cá(hgh)mus(h.) Dó(jvIH'Gh.)(,)(hvGF'De.)(,)(eg/hd./egF'Ef')mi(d)no.(d.) (::) (Z-)` },
      { element: 15, gabc: String.raw`~~~~~<sp>R/</sp>. De(h)o(hghjvIH'Gh.) (,) (hvGF'De.) (,) (eg/hd./egF'E) grá(f')ti(d)as.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-5',
    titre: 'Messe V (Kýrie magnæ Deus poténtiæ) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 474, livre: 'Liber Usualis, 1961', fichier: 'gregobase-474.gabc' },
    entete: String.raw`name: Kyrie V;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(g)ri(g)e(hi!jvIHG./[-0.5]hie'//fvE'DC.) <clear>*(,) e(ghi!jvIHG.hhvGF'E)lé(f')i(g)son.(g.) <i>iij.</i>(::)
Chri(g!ij/kjk)ste(g.jvIHG'gvFED.) (,) e(de!fg!hvvGF'E)lé(f')i(g)son.(g.) <i>iij.</i>(::) 
Ký(g)ri(g)e(hi!jvIHG./[-0.5]hie'//fvE'DC.) <clear>*(,) e(ghi!jvIHG.hhvGF'E)lé(f')i(g)son.(g.) <i>iij.</i>(::)` }
    ]
  },
  {
    ancre: 'messe-5',
    titre: 'Messe V : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 337, livre: 'Liber Usualis, 1961', fichier: 'gregobase-337.gabc' },
    entete: String.raw`name: Gloria V;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(g)ri(fvED)a(d') in(d) ex(efg)cél(gf~)sis(h) De(g.)o.(g.) (::) Et(g') in(i) ter(jk~)ra(k') pax(i) ho(kvJIH'G)mí(hi)ni(hg)bus(g.) (,) bo(j)nae(hg) vo(h)lun(edg)tá(hg)tis.(g.) (::) Lau(j')dá(g)mus(hg) te.(efED.) (::) Be(d)ne(efg)dí(g')ci(f)mus(hh) te.(g.) (::) Ad(g')o(i)rá(jk)mus(k) te.(ihi.) (::) Glo(k')ri(k)fi(ji)cá(hg)mus(hih) te.(g.) (::) Grá(jvHG)ti(hg)as(efED.) (,) á(de!fg)gi(g')mus(f) ti(h.)bi(g.) (,) pro(g)pter(ijk) ma(k)gnam(ihi.) gló(kvJIH'G)ri(h)am(hih) tu(g.)am.(g.) (::) Dó(jvHG)mi(hg)ne(efED.) De(d)us,(efg.) (,) Rex(g') cae(f)lé(hh)stis,(g.) (;) De(g)us(ijk) Pa(k)ter(ihi.) o(kvJIH'G)mní(hi)pot(hg)ens.(g.) (::) Dó(jvHG)mi(hg)ne(efED.) (,) Fi(d)li(efg) u(g)ni(g)gé(g')ni(g)te(g.) (,) Je(gf)su(h) Chri(g.)ste.(g.) (::) Dó(g')mi(i)ne(jk) De(k)us,(ihi.) (,) A(kvJIH'G)gnus(hih) De(g.)i,(g.) (,) Fí(j)li(hg)us(hg) Pa(efED)tris.(d.) (::) Qui(d) tol(efg)lis(g') pec(g)cá(g')ta(f) mun(hg~)di,(g.) (,) mi(g)se(ij/ki)ré(kvJIH'G)re(hih) no(g.)bis.(g.) (::) Qui(jvHG) tol(hg)lis(efED.) (,) pec(d)cá(efg)ta(f) mun(hg~)di,(g.) (,) sús(g)ci(i)pe(jk) de(k)pre(ihi)ca(k)ti(jvIH'G)ó(h)nem(hih) no(g.)stram.(g.) (::) Qui(jvHG) se(hg)des(efED.) (,) ad(d) déx(efg)te(g')ram(f) Pa(h.)tris,(g.) (,) mi(g)se(ij/ki)ré(kvJIH'G)re(hih) no(g.)bis.(g.) (::) Quó(jvHG)ni(hg)am(efED.) tu(d) so(efg)lus(f) san(hh)ctus.(g.) (::) Tu(d) so(efg)lus(f') Dó(h)mi(fg)nus.(g.) (::) Tu(g) so(ijk)lus(ihi.) Al(kvJIH'G)tís(hi)si(hg)mus,(g.) (,) Je(jvHG)su(hg) Chri(efED)ste.(d.) (::) Cum(d) San(efg)cto(f') Spí(h)ri(fg)tu,(g.) (,) in(g') gló(i)ri(j')a(k) De(k)i(ihi.) Pa(kvJIH'G)tris.(g.) (::) A(jvHGhv.efED.efghfg)men.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-5',
    titre: 'Messe V : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2984, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2984.gabc' },
    entete: String.raw`name: Sanctus V;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(dhhggd/gf~)ctus,(e.) *(,) San(d.e!fwgfg)ctus,(g.) (;) San(hhggd/gf~)ctus(e.) (,) Dó(f)mi(d')nus(e) De(g')us(h) Sá(jvHG)ba(ffe)oth.(e.) (:) Ple(d')ni(e) sunt(g') cae(h)li(h) et(gh~) ter(fe)ra(e.) (,) gló(fg)ri(efg)a(gf) tu(e[ll:1]d/ffe)a.(e.) (:) Ho(g!hwi!jvHG'h)sán(gg)na(d.) in(e) ex(fg)cél(gfhvGE)sis.(e.) (:) Be(d')ne(e)dí(f)ctus(g') qui(h) ve(hg)nit(efg.) (,) in(h) nó(hg)mi(fe)ne(e) Dó(fg)mi(efg)ni.(g.) (:) Ho(g!hwi!jvHG'h)sán(gg)na(d.) in(e) ex(fg)cél(gfhvGE)sis.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-5',
    titre: 'Messe V : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1241, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1241.gabc' },
    entete: String.raw`name: Agnus Dei V;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`A(c.d!ewffvED'Cd)gnus(d) De(efg)i,(fe..) *(,) qui(g) tol(gh!jvHG'h)lis(ffe) pec(ggf)cá(efE'D)ta(dc) mun(de!fg//de~)di :(e.) (;) mi(g)se(gh)ré(hjHG'hg)re(f_e) no(efE'Dghg)bis.(fe..) (::)
A(c.d!ewffvED'Cd)gnus(d) De(efg)i,(fe..) *(,) qui(g) tol(gh!jvHG'h)lis(ffe) pec(ggf)cá(efE'D)ta(dc) mun(de!fg//de~)di :(e.) (;) mi(g)se(gh)ré(hjHG'hg)re(f_e) no(efE'Dghg)bis.(fe..) (::)
A(c.d!ewffvED'Cd)gnus(d) De(efg)i,(fe..) *(,) qui(g) tol(gh!jvHG'h)lis(ffe) pec(ggf)cá(efE'D)ta(dc) mun(de!fg//de~)di :(e.) (;) do(g)na(gh) no(hjHG'hg)bis(f_e) pa(efE'Dghg)cem.(fe..) (::)` }
    ]
  },
  {
    ancre: 'messe-5',
    titre: 'Messe V : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1006, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1006.gabc' },
    entete: String.raw`name: Ite V;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`I(g)te,(ghi!jvIHG./[-0.5]hie'//fvE'DC.) (,) (ghi!jvIHG.hhvGF'E) mis(f')sa(g) est.(g.) (::) (Z-)` },
      { element: 12, gabc: String.raw`~~~<sp>R/</sp>. De(g)o(ghi!jvIHG./[-0.5]hie'//fvE'DC.) (,) (ghi!jvIHG.hhvGF'E) grá(f')ti(g)as.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-6',
    titre: 'Messe VI (Kýrie Rex Génitor) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2903, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2903.gabc' },
    entete: String.raw`name: Kyrie VI;
office-part: Kyriale;
mode: 7;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`KY(e)ri(fg)e(gv.//fhGE'fefd.) <clear>*(,) e(df!hvvGF'E)lé(f_g)i(e)son.(e.) (::)
Ký(e)ri(ef)e(fvED'e[ll:1]d.0) (,) e(df!hvvGF'E)lé(f_g)i(e)son.(e.) (::)
Ký(e)ri(fg)e(gv.//fhGE'fefd.) (,) e(df!hvvGF'E)lé(f_g)i(e)son.(e.) (::)
Chri(g.f!gwh)ste(gv.efED.) (,) e(df!hvvGF'E)lé(f_g)i(e)son.(e.) (::)
Chri(ecd)ste(c_[oh:h]b//efED.) (,) e(df!hvvGF'E)lé(f_g)i(e)son.(e.) (::)
Chri(g.f!gwh)ste(gv.efED.) (,) e(df!hvvGF'E)lé(f_g)i(e)son.(e.) (::)
Ký(i)ri(ih)e(i./kj/klK'JI.) (,) e(kvJI'H)lé(j_k)i(i)son.(i.) (::)
Ký(ih/ijIH'h)ri(f)e(g'//ivH'FE.) (,) e(df!hvvGF'E)lé(f_g)i(e)son.(e.) (::)
Ký(i)ri(ih)e(i./kj/klK'JI.) (,) (kvJI'Hjki.) <clear>*(;) (ihi./kj/klK'JI.) (,) (kvJI'Hjki.) <clear>**(;) (i_[oh:h]h/ijIH'hf/g'//ivH'FE.) (,) e(df!hvvGF'E)lé(f_g)i(e)son.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-6',
    titre: 'Messe VI : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 321, livre: 'Liber Usualis, 1961', fichier: 'gregobase-321.gabc' },
    entete: String.raw`name: Gloria VI;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(fgh)ri(fg)a(g') in(g) ex(gh)cél(hi)sis(h) De(g.)o.(g.) (::) Et(g) in(gh~) ter(hgg)ra(f.) pax(f) ho(fh)mí(hg)ni(fg)bus(g.) (,) bo(g)nae(gf) vo(e)lun(fg~)tá(g.)tis.(g.) (::) Lau(gh~)dá(hi)mus(hh) te.(g.) (::) Be(g)ne(gh)dí(hi)ci(h)mus(hh) te.(g.) (::) Ad(g)o(gh)rá(hi)mus(hh) te.(g.) (::) Glo(g')ri(g)fi(gji)cá(jk)mus(ji) te.(hjvvIGhfg.) (::) Grá(g)ti(gh)as(h) á(hi)gi(h)mus(h') ti(g)bi(g.) (,) pro(g)pter(gh~) ma(hgg)gnam(f) gló(h_g)ri(fe)am(fg~) tu(g.)am.(g.) (::) Dó(g)mi(fe)ne(d!ewf!gv.) De(g)us,(gh) Rex(h') cae(g)lé(gg)stis,(f.) (,) De(hg)us(g') Pa(gjji)ter(h) o(h_g)mní(fe)pot(fg)ens.(g.) (::) Dó(g)mi(fe)ne(d!ewf!gv.) Fi(g)li(gh) u(h')ni(g)gé(g')ni(f)te(f.) (,) Je(h_g)su(fe) Chri(fg)ste.(g.) (::) Dó(gh)mi(h)ne(hi) De(hh)us,(g.) (,) A(gh)gnus(hi) De(hh)i,(g.) (,) Fí(gh)li(h)us(hi) Pa(hh)tris.(g.) (::) Qui(h) tol(hgg)lis(f') pec(hjji)cá(h')ta(i) mun(hg~)di,(g.) (,) mi(h)se(h_g)ré(fe)re(fg) no(g.)bis.(g.) (::) Qui(g) tol(gh/jh)lis(h.) pec(h_g)cá(fe)ta(fg) mun(gvFE)di,(d!ewf!gv.) (,) sús(hjji)ci(h)pe(h.) de(h)pre(h')ca(h)ti(gf)ó(gh)nem(h) no(g.)stram.(g.) (::) Qui(g) se(gh/jh)des(h.) ad(h) déx(h_g)te(fe)ram(fg~) Pa(gvFE)tris,(d!ewf!gv.) (,) mi(h)se(h_g)ré(fe)re(fg) no(g.)bis.(g.) (::) Quó(g)ni(gh)am(h) tu(hi) so(h)lus(hi) san(hh)ctus.(g.) (::) Tu(gh) so(h)lus(hi) Dó(hh)mi(g)nus.(g.) (::) Tu(g) so(gh)lus(h) Al(hi)tís(h')si(g)mus,(ghg.) (,) Je(fe)su(fg) Chri(g.)ste.(g.) (::) Cum(g) San(gh/jh)cto(h) Spí(hi)ri(h)tu,(g.) (,) in(gh~) gló(h_g)ri(fe)a(fg) De(g)i(ghg) Pa(efg)tris.(g.) (::) A(fvED'ewf/ghhg)men.(fg..) (::)` }
    ]
  },
  {
    ancre: 'messe-6',
    titre: 'Messe VI : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 431, livre: 'Liber Usualis, 1961', fichier: 'gregobase-431.gabc' },
    entete: String.raw`name: Sanctus VI;
office-part: Kyriale;
mode: 3;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(j)ctus,(jvIH.) (,) * San(i!jwk)ctus,(i.) (,) San(j)ctus(hg) Dó(h)mi(hi)nus(i.) (,) De(j)us(hvGF) Sá(gh)ba(g_[oh:h]f)oth.(e.) (:) Ple(e')ni(e) sunt(e[ll:1]d~) cae(g!hwi)li(ji) et(hi) ter(hh)ra(g.) (,) gló(j)ri(hg)a(g) tu(hjh)a.(i.) (:) Ho(i!jwkkvJI')sán(i)na(g!hwi!jvHGF.) in(g) ex(ghg)cél(ede)sis.(e.) (:) Be(e)ne(e[ll:1]d)dí(g)ctus(hj) qui(j) ve(ji)nit(h.) (,) in(h) nó(i!jwkkvJI')mi(j)ne(hg) Dó(h)mi(hi)ni.(i.) (:) Ho(jvHG'hwi!jvHG')sán(g)na(e!fwggvFED.) (,) in(dh) ex(h_g)cél(hjghvGFD'e)sis.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-6',
    titre: 'Messe VI : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 387, livre: 'Liber Usualis, 1961', fichier: 'gregobase-387.gabc' },
    entete: String.raw`name: Agnus Dei VI;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c3',
    pieces: [
      { element: 9, gabc: String.raw`A(efee)gnus(de) De(efe___)i,(e.) *(,) qui(f) tol(hih/iki)lis(h_g) pec(fvED)cá(f_e)ta(ehhv) mun(e_[oh:h]c/de~)di :(e.) (;) mi(b)se(c!dwee[ll:1]d)ré(f_e)re(ehhg) no(e.)bis.(e.) (::)
A(efee)gnus(de) De(efe___)i,(e.) *(,) qui(f) tol(hih/iki)lis(h_g) pec(fvED)cá(f_e)ta(ehhv) mun(e_[oh:h]c/de~)di :(e.) (;) mi(b)se(c!dwee[ll:1]d)ré(f_e)re(ehhg) no(e.)bis.(e.) (::)
A(efee)gnus(de) De(efe___)i,(e.) *(,) qui(f) tol(hih/iki)lis(h_g) pec(fvED)cá(f_e)ta(ehhv) mun(e_[oh:h]c/de~)di :(e.) (;) do(b)na(c!dwee[ll:1]d) no(f_e)bis(ehhg) pa(e.)cem.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-6',
    titre: 'Messe VI : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1160, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1160.gabc' },
    entete: String.raw`name: Ite VI;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 11, gabc: String.raw`I(efg)te,(gv.fhGE'fefd.) (,) (df!hvvGF'E) mis(f_g)sa(e) est.(e.) (::) (Z-)` },
      { element: 12, gabc: String.raw`~~~<sp>R/</sp>. De(efg)o(gv.fhGE'fefd.) (,) (df!hvvGF'E) grá(f_g)ti(e)as.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-7',
    titre: 'Messe VII (Kýrie Rex splendens) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1262, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1262.gabc' },
    entete: String.raw`name: Kyrie VII;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(h)ri(gf)e(ghhd.) <clear>*(,) (de!f!gw!hvGF'ED.) (;) e(de!f!gwhhg/hf)lé(h')i(h)son.(g.) <i>iij.</i>(::)
Chri(j)ste(ivHG'gfh.) (,) (jvIG'hggfhhd.) (,) (de!f!gw!hvGF'ED.) (;) e(de!f!gwhhg/hf)lé(h')i(h)son.(g.) <i>iij.</i>(::)
Ký(gj)ri(ji)e(jkJI'HG'gfh.) (,) (jvIG'hggfhhd.) (,) (de!f!gw!hvGF'ED.) <clear>*(;) e(de!f!gwhhg/hf)lé(h')i(h)son.(g.) <i>iij.</i>(::)` }
    ]
  },
  {
    ancre: 'messe-7',
    titre: 'Messe VII : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 721, livre: 'Liber Usualis, 1961', fichier: 'gregobase-721.gabc' },
    entete: String.raw`name: Gloria VII;
office-part: Kyriale;
mode: 6;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(h)ri(ghg)a(f') in(f) ex(gh)cél(hg~)sis(gh) De(gf)o.(f.) (::) Et(f) in(gh) ter(hg)ra(fg) pax(d) ho(dc)mí(d)ni(cf)bus(f.) (,) bo(f)nae(gh) vo(h)lun(gf~)tá(gg)tis.(f.) (::) Lau(hg~)dá(h)mus(gh) te.(f.) (::) Be(h')ne(h)dí(hg)ci(f)mus(gf) te.(d.) (::) Ad(d)o(dc)rá(f)mus(gf) te.(d.) (::) Glo(h')ri(h)fi(hg)cá(f)mus(gf) te.(d.) (::) Grá(e)ti(dc)as(c) á(dc)gi(d)mus(f') ti(g)bi(f.) (,) pro(f)pter(fg) ma(h)gnam(g') gló(f)ri(fe)am(de) tu(dd)am.(c.) (::) Dó(f)mi(gh)ne(h') De(f)us,(g.) Rex(h) cae(gf)lé(gg)stis,(f.) (,) De(fe)us(gh) Pa(gf)ter(gh) o(hg~)mní(hg)pot(fe)ens.(f.) (::) Dó(ixhi)mi(h)ne(g') Fi(h)li(gf) u(d)ni(dc)gé(f)ni(gf)te(f.) (,) Je(h)su(gf) Chri(gf)ste.(d.) (::) Dó(f)mi(gh)ne(h) De(hvGF)us,(f.) (,) A(f)gnus(gh) De(hvGF)i,(f.) (,) Fí(d)li(dc)us(f) Pa(gg)tris.(f.) (::) Qui(f) tol(gh)lis(h') pec(f)cá(g')ta(f) mun(ee)di,(d.) (,) mi(f)se(gh)ré(h)re(gf) no(g)bis.(f.) (::) Qui(ghG'F) tol(g)lis(gh) pec(h)cá(g')ta(f) mun(ggh~)di,(h.) (,) sús(f)ci(gh)pe(h') de(h)pre(g')ca(h)ti(f)ó(g')nem(h) no(gg)stram.(f.) (::) Qui(fgf) se(gh)des(h') ad(g) déx(f')te(g)ram(h) Pa(gg)tris,(f.) (,) mi(e)se(d')ré(e)re(f) no(ee)bis.(d.) (::) Quó(f)ni(gh)am(h') tu(f) so(g')lus(f) san(ggh~)ctus.(h.) (::) Tu(f) so(g')lus(f) Dó(g')mi(g)nus.(h.) (::) Tu(f) so(g')lus(h) Al(gf~)tís(g')si(f)mus,(f.) (,) Je(g')su(h) Chri(ixhih)ste.(h.) (::) Cum(fgh) San(hvGF'g)cto(d) Spí(evDC)ri(df)tu,(f.) (,) in(f) gló(fg)ri(gf)a(gh) De(hg)i(fg) Pa(gf)tris.(e[ll:1]d..) (::) A(dggf/gh)men.(gf..) (::)` }
    ]
  },
  {
    ancre: 'messe-7',
    titre: 'Messe VII : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1089, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1089.gabc' },
    entete: String.raw`name: Sanctus VII;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(gh/jij)ctus,(hg..) *(,) San(klk//gh/jij)ctus,(hg..) (,) San(ghefvDC.ghe/fg~)ctus(g.) (;) Dó(g)mi(hi)nus(j) De(ivHG)us(g.) Sá(hjijvHG)ba(hf)oth.(g.) (:) Ple(k)ni(lk) sunt(jik.) (,) cae(k)li(lk) et(jijvHG) ter(fh/j_g/hf)ra(g.) (,) gló(k)ri(ji)a(hg) tu(fg!hvhe)a.(e.) (:) Ho(gh/j_g/hf)sán(hh)na(g.) (,) in(hvGF) ex(evDC)cél(c./[-0.5]efghg/h_e/fg~)sis.(g.) (:) Be(klk)ne(jk)dí(klkk)ctus(g.) (,) qui(ghi!jvHG'g) ve(fghj_g/hf)nit(g.) (,) in(h) nó(ij)mi(g')ne(f) Dó(g')mi(h)ni.(j.) (:) Ho(klJ'Ij)sán(hh)na(g.) (,) in(hvGF) ex(evDC)cél(c./[-0.5]efghg/h_e/fg~)sis.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-7',
    titre: 'Messe VII : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2985, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2985.gabc' },
    entete: String.raw`name: Agnus Dei VII;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XV. s.;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`A(hgj)gnus(jk) De(kj/kh)i,(h.) *(,) qui(hf/hg) tol(ghg___)lis(g.) pec(df)cá(fh)ta(hhg) mun(fg~)di :(g.) (;) mi(g)se(gh)ré(hgj./hjg)re(g.) no(gf/hg)bis.(g.) (::)
A(hgj)gnus(jk) De(kj/kh)i,(h.) *(,) qui(hf/hg) tol(ghg___)lis(g.) pec(df)cá(fh)ta(hhg) mun(fg~)di :(g.) (;) mi(g)se(gh)ré(hgj./hjg)re(g.) no(gf/hg)bis.(g.) (::)
A(ji)gnus(jk) De(kvJIH'jg)i,(g.) *(,) qui(f) tol(gh~)lis(h') pec(f)cá(gff)ta(dc) mun(gfh)di :(h.) (;) do(f)na(hj) no(jvIH'jg)bis(g.) pa(gf/hg)cem.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-7',
    titre: 'Messe VII : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 31, livre: 'Liber Usualis, 1961', fichier: 'gregobase-31.gabc' },
    entete: String.raw`name: Ite VII;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`I(j)te,(ivHG'gfh.) (,) (jvIG'hggfhhd.) (,) (de!f!gw!hvGF'ED.) (,) (de!f!gw!hvhg/hf) mis(h')sa(h) est.(g.) (::) (Z-)` },
      { element: 12, gabc: String.raw`~~~<sp>R/</sp>. De(j)o(ivHG'gfh.) (,) (jvIG'hggfhhd.) (,) (de!f!gw!hvGF'ED.) (,) (de!f!gw!hvhg/hf) grá(h')ti(h)as.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-8',
    titre: 'Messe VIII (De Ángelis) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1184, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1184.gabc' },
    entete: String.raw`name: Kyrie VIII;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XV-XVI. s.;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`KY(d)ri(gxfgh)e(h.ivHGh.) *~{~}(/[-2]kvIH'Ghih.) (,) e(gxhvFE'Dgf)lé(e')i(e)son.(d.) <i>iij.</i>(::)
Chri(f)ste(fvED'Cd.gxd!fg!hv.ivHGh.) (,) e(gxhvFE'Dgf)lé(e')i(e)son.(d.) <i>iij.</i>(::)
Ký(k')ri(j)e(kvJI'jkh.1gxkhiv./[-0.5]fg!hv.) (,) e(gxhvFE'Dgf)lé(e')i(e)son.(d.) <i>ij.</i>(::)
Ký(k')ri(j)e(kvJI'jkh.1) <clear>*(,) (kjkvJI'jkh.1gxkhiv./[-0.5]fg!hv.) <clear>**(,) e(gxhvFE'Dgf)lé(e')i(e)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-8',
    titre: 'Messe VIII : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 961, livre: 'Liber Usualis, 1961', fichier: 'gregobase-961.gabc' },
    entete: String.raw`name: Gloria VIII;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XVI. s.;`,
    cle: 'c3',
    pieces: [
      { element: 4, gabc: String.raw`GLó(h')ri(h)a(f') in(e) ex(d)cél(e')sis(f) De(e.)o.(d.) (::) Et(h') in(h) ter(f')ra(e) pax(d') ho(e)mí(f')ni(e)bus(d.) (;) bo(d')nae(e) vo(f')lun(h)tá(i.)tis.(h.) (::) Lau(k)dá(jvIH)mus(i.) te.(h.) (::) Be(k')ne(j)dí(i')ci(h)mus(ij) te.(ih..) (::) Ad(h')o(h)rá(fvED)mus(ef) te.(d.) (::) Glo(d')ri(e)fi(f)cá(h')mus(i) te.(h.) (::) Grá(h')ti(i)as(j) á(k')gi(j)mus(ij) ti(i.)bi(h.) (;) pro(h')pter(h) ma(f')gnam(e) gló(d')ri(e)am(f) tu(e.)am.(d.) (::) Dó(h')mi(h)ne(f') De(e)us,(d.) Rex(e') cae(f)lé(e.)stis,(d.) (;) De(d)us(ef) Pa(h)ter(ih) o(ij)mní(kj)pot(ih)ens.(h.) (::) Dó(h')mi(h)ne(f') Fi(e)li(d') u(e)ni(f)gé(h')ni(i)te(h.) (,) Je(ij)su(kj) Chri(i.)ste.(h.) (::) Dó(k')mi(j)ne(i') De(j)us,(ih) A(i')gnus(j) De(i.)i,(h.) (;) Fí(h')li(h)us(fvED) Pa(efe)tris.(d.) (::) Qui(d') tol(e)lis(f') pec(h)cá(i')ta(h) mun(ij/kj)di,(ih..) (;) mi(h')se(h)ré(fvED)re(ef) no(e.)bis.(d.) (::) Qui(k') tol(j)lis(i') pec(h)cá(i')ta(j) mun(i.)di,(h.) (;) sús(h')ci(h)pe(f.) de(e)pre(d')ca(e)ti(f')ó(h)nem(ih) no(ij/kj)stram.(ih..) (::) Qui(h') se(h)des(f') ad(e) déx(d')te(e)ram(f) Pa(e.)tris,(d.) (;) mi(d')se(e)ré(f')re(h) no(i.)bis.(h.) (::) Quó(k')ni(j)am(i') tu(h) so(i')lus(j) san(i.)ctus.(h.) (::) Tu(k') so(j)lus(ih) Dó(ij)mi(ih)nus.(h.) (::) Tu(h) so(h')lus(f) Al(e[ll:1]d)tís(ef)si(h)mus,(ih..) (,) Je(ij)su(kj) Chri(i.)ste.(h.) (::) Cum(h') San(h)cto(fvED) Spí(ef)ri(e)tu,(d.) (;) in(d') gló(e)ri(f')a(h) De(i')i(h) Pa(ij/kj)tris.(ih..) (::) A(gxhvFE'DgvFE)men.(e[ll:1]d..) (::)` }
    ]
  },
  {
    ancre: 'messe-8',
    titre: 'Messe VIII : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1384, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1384.gabc' },
    entete: String.raw`name: Sanctus VIII;
office-part: Kyriale;
mode: 6;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: (XI) XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(fg/hf/ggf~)ctus,(f.) *(,) San(fe~)ctus,(dc..) (,) San(fghjhhvG~F~)ctus(gf..) (;) Dó(ixfh/jij)mi(ih)nus(h.) <nlba>De(j)us</nlba>(ixih) Sá(gf/ghffvD'C fghjhhvGF)ba(gf)oth.(f.) (:) Ple(f)ni(hj) sunt(j.) cae(hgj)li(j.) et(jk~) <nlba>ter(ixkvJI'j)ra</nlba>(ih..) (,) gló(j)ri(ixih)a(gh) tu(hvGF)a.(f.) (:) Ho(f)sán(fe~)na(dc) in(f) ex(gh)cél(h/jhhvG~F~)sis.(gf..) (:) <nlba>Be(f)ne(hj)dí(jvHG'j)ctus</nlba>(j.) qui(jk) ve(ixkvJI'j)nit(ih..) (,) in(h') nó(h)mi(f')ne(h) Dó(jjk)mi(j)ni.(j.) (:) Ho(j)sán(ixjkkvJH'i)na(gf) (,) in(gh) ex(fe)cél(d_c fghjhhvG~F~)sis.(gf..) (::)` }
    ]
  },
  {
    ancre: 'messe-8',
    titre: 'Messe VIII : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2760, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2760.gabc' },
    entete: String.raw`name: Agnus Dei VIII;
office-part: Kyriale;
mode: 6;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XV. s.;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`A(fggf)gnus(gh) De(f_[oh:h]g_[oh:h]f_[oh:h])i,(f.) *(,) qui(f) tol(fd~)lis(dc) pec(d')cá(c)ta(df) mun(f_[oh:h]g_[oh:h]f_[oh:h])di :(f.) (;) mi(f)se(gh)ré(h)re(ixgiH'Gh) no(f_[oh:h]g_[oh:h]f_[oh:h])bis.(f.) (::)
A(f)gnus(hj) De(jvHG'j)i,(j.) *(,) qui(j) tol(hgh)lis(f') pec(g)cá(f)ta(gh) mun(f_[oh:h]g_[oh:h]f_[oh:h])di :(f.) (;) mi(f)se(gh)ré(h)re(ixgiH'Gh) no(f_[oh:h]g_[oh:h]f_[oh:h])bis.(f.) (::)
A(fggf)gnus(gh) De(f_[oh:h]g_[oh:h]f_[oh:h])i,(f.) *(,) qui(f) tol(fd~)lis(dc) pec(d')cá(c)ta(df) mun(f_[oh:h]g_[oh:h]f_[oh:h])di :(f.) (;) do(f)na(gh) no(h)bis(ixgiH'Gh) pa(f_[oh:h]g_[oh:h]f_[oh:h])cem.(f.) (::)` }
    ]
  },
  {
    ancre: 'messe-8',
    titre: 'Messe VIII : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 832, livre: 'Liber Usualis, 1961', fichier: 'gregobase-832.gabc' },
    entete: String.raw`name: Ite VIII;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 11, gabc: String.raw`I(gxd!fgh)te,(h.ivHGh.kvIH'Ghih.) (,) (gxhvFE'Dgf) mis(e')sa(e) est.(d.) (::) (Z-)` },
      { element: 12, gabc: String.raw`~~~<sp>R/</sp>. De(gxd!fgh)o(h.ivHGh.kvIH'Ghih.) (,) (gxhvFE'Dgf) grá(e')ti(e)as.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-8',
    titre: 'Messe VIII : Benedicámus Dómino',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2901, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2901.gabc' },
    entete: String.raw`name: Benedicamus VIII;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: The Liber Usualis, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;`,
    cle: 'c3',
    pieces: [
      { element: 14, gabc: String.raw`BE(gxd)ne(f')di(g)cá(h)mus(h.) Dó(gxivHGh.kvIH'Ghih.)(,)(gxhvFE'Dgf)mi(e[ll:1]d)no.(d.) (::) (Z-)` },
      { element: 15, gabc: String.raw`~~~~~<sp>R/</sp>. De(gxd!fgh)o(h.ivHGh.kvIH'Ghih.) (,) (gxhvFE'Dgf) grá(e')ti(e)as.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-9',
    titre: 'Messe IX (Cum iúbilo) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2976, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2976.gabc' },
    entete: String.raw`name: Kyrie IX;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(df!gh)ri(gf)e(e[ll:1]d..) *(fvDC'd) e(cd)lé(fg)i(f)son.(e[ll:1]d..) (::)
Ký(a)ri(cd)e(d.fvDC'd) e(cd)lé(fg)i(f)son.(e[ll:1]d..) (::)
Ký(df!gh)ri(gf)e(e[ll:1]d..fvDC'd) e(cd)lé(fg)i(f)son.(e[ll:1]d..) (::)
Chri(h)ste(ixhgivHG'g) e(f)lé(ixgi)i(g)son.(h.) (::)
Chri(hvGFgf)ste(e[ll:1]d..fvDC'd) e(cd)lé(fg)i(f)son.(e[ll:1]d..) (::)
Chri(h)ste(ixhgivHG'g) e(f)lé(ixgi)i(g)son.(h.) (::)
Ký(h)ri(jk)e(kv.jkh.1ixgh!ivHG'g) e(f)lé(ixgi)i(g)son.(h.) (::)
Ký(hvGF)ri(gf)e(e[ll:1]d..fvDC'd) e(cd)lé(fg)i(f)son.(e[ll:1]d..) (::)
Ký(h)ri(jk)e(kv.jkh.1ixgh!ivHG'Fghh) <clear>*(,) (hj!kv.jkh.1ixgh!ivHG'Fghh) <clear>**(,) (hvGFgvFED.fvDC'd) e(cd)lé(fg)i(f)son.(e[ll:1]d..) (::)` }
    ]
  },
  {
    ancre: 'messe-9',
    titre: 'Messe IX : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2771, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2771.gabc' },
    entete: String.raw`name: Gloria IX;
office-part: Kyriale;
mode: 7;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c3',
    pieces: [
      { element: 4, gabc: String.raw`GLó(efe)ri(de)a(e') in(e) ex(fg)cél(hg~)sis(fe) De(cde)o.(e.) (::) Et(i') in(j) ter(ghi)ra(i.) pax(e) ho(fg)mí(hg)ni(fe)bus(e.) (,) bo(h')nae(f) vo(e')lun(f)tá(cde)tis.(e.) (::) Lau(i)dá(hvGF)mus(h.) te.(i.) (::) Be(i)ne(ivHG'h)dí(f')ci(e)mus(h.) te.(i.) (::) Ad(i)o(ivHG'h)rá(fvED')mus(f) te.(e.) (::) Glo(i)ri(j')fi(i)cá(hvGF)mus(h.) te.(i.) (::) Grá(e')ti(f)as(g) á(h')gi(f)mus(e) ti(h.)bi(i.) (,) pro(i)pter(jk) ma(l)gnam(ji) gló(ji)ri(hg)am(fg) tu(gvFE)am.(e.) (::) Dó(i')mi(h)ne(gvFE) De(h.)us,(i.) (,) Rex(il) cae(kvJI'H)lé(jk)stis,(i.) (,) De(ef)us(hg) Pa(fe)ter(hi) o(ji)mní(gh)pot(fe)ens.(de..) (::) Dó(f')mi(e)ne(d.) Fi(e')li(f) u(h')ni(i)gé(ji)ni(h)te(i.) (,) Je(h')su(k) Chri(jvIH)ste.(i.) (::) Dó(ehg)mi(h)ne(i') De(j)us,(i.) (,) A(hg)gnus(fe) De(h.)i,(i.) (,) Fí(j')li(i)us(hg) Pa(fe)tris.(hi..) (::) Qui(k) tol(jk)lis(i') pec(i)cá(h')ta(i) mun(jk)di,(i.) (,) mi(j')se(i)ré(hg)re(fe) no(hi)bis.(i.) (::) Qui(l[oll:1{1]) tol(kl)lis(ji) pec(l')cá(l[oll:}])ta(kj) mun(kl)di,(ji..) (,) sús(ivHG'h)ci(f)pe(e.) de(i')pre(i)ca(h')ti(i)ó(jkl)nem(kvJI) no(hi)stram.(i.) (::) Qui(i') se(e)des(i.) ad(h) déx(k')te(j)ram(i') Pa(h)tris,(i.) (,) mi(i)se(jk)ré(lk)re(ji) no(hi)bis.(i.) (::) Quó(i')ni(h)am(gh) tu(fe) so(h')lus(i) san(jk)ctus.(i.) (::) Tu(l') so(k)lus(jij) Dó(h')mi(i)nus.(i.) (::) Tu(l'[oll:1{1]) so(m)lus(l.[oll:}]) Al(ij)tís(kl)si(k)mus,(ji__) (,) Je(h')su(k) Chri(jvIH)ste.(i.) (::) Cum(ij) San(hg~)cto(fe) Spí(h')ri(i)tu,(i.) (,) in(il~[oll:1{1]) gló(l)ri(k)a(l.[oll:}]) De(i')i(k) Pa(jvIHij)tris.(i.) (::) A(ighvGFE.df!hvGF)men.(fe..) (::)` }
    ]
  },
  {
    ancre: 'messe-9',
    titre: 'Messe IX : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 587, livre: 'Liber Usualis, 1961', fichier: 'gregobase-587.gabc' },
    entete: String.raw`name: Sanctus IX;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 7, gabc: String.raw`SAn(hhffd/efe)ctus,(d.) *(,) San(ffe)ctus,(d.) (,) San(df/hhkvJI'j)ctus(ih..) (,) Dó(k')mi(j)nus(ij) De(kvJI)us(h.) Sá(gxfdgvFE'f)ba(e[ll:1]d)oth.(d.) (:) Ple(f)ni(fe) sunt(d') cae(e)li(f') et(h) ter(ijiih~)ra(h.) (,) gló(k)ri(ji)a(hf) tu(gxgvFE)a.(e[ll:1]d..) (;) Ho(f)sán(hih)na(hh) in(f') ex(d)cél(efe)sis.(e[ll:1]d..) (:) Be(kvJI'j)ne(h)dí(ij)ctus(j.) qui(ij) ve(kvJI)nit(h.) (,) in(k) nó(jvIHij)mi(ih)ne(h.) Dó(gxfdgvFE'f)mi(e[ll:1]d)ni.(d.) (:) Ho(gxde/fd//ef!gvFEfv.df)sán(hhi)na(h.) (,) in(k) ex(jvIH)cél(fvED.fhf/ded)sis.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-9',
    titre: 'Messe IX : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 707, livre: 'Liber Usualis, 1961', fichier: 'gregobase-707.gabc' },
    entete: String.raw`name: Agnus Dei IX;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 9, gabc: String.raw`A(d)gnus(fh) De(fe/hh)i,(ih..) <clear>*(,) qui(hij) tol(kvJIH'i)lis(h.) (,) pec(k)cá(ij)ta(k) mun(jvIH'i)di :(h.) (;) mi(gxfgh)se(hvGF)ré(e[ll:1]d)re(ef) no(d_[oh:h]e_[oh:h]d_[oh:h])bis.(d.) (::)
A(d)gnus(fh) De(fe/hh)i,(ih..) <clear>*(,) qui(f) tol(gxgvFE)lis(d.) pec(h)cá(f')ta(gxg) mun(hi)di :(h.) (;) mi(gxfgh)se(hvGF)ré(e[ll:1]d)re(ef) no(d_[oh:h]e_[oh:h]d_[oh:h])bis.(d.) (::)
A(d)gnus(fh) De(fe/hh)i,(ih..) <clear>*(,) qui(hij) tol(kvJIH'i)lis(h.) (,) pec(k)cá(ij)ta(k) mun(jvIH'i)di :(h.) (;) do(gxfgh)na(hvGF) no(e[ll:1]d)bis(ef) pa(d_[oh:h]e_[oh:h]d_[oh:h])cem.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-9',
    titre: 'Messe IX : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2989, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2989.gabc' },
    entete: String.raw`name: Ite IX;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`I(df!ghG'F)te,(e[ll:1]d..fvDC'd//cd) mis(fg)sa(f) est.(e[ll:1]d..) (::) (Z-)` },
      { element: 12, gabc: String.raw`~~<sp>R/</sp>. De(df!ghG'F)o(e[ll:1]d..fvDC'd//cd) grá(fg)ti(f)as.(e[ll:1]d..) (::)` }
    ]
  },
  {
    ancre: 'messe-9',
    titre: 'Messe IX : Benedicámus Dómino',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2902, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2902.gabc' },
    entete: String.raw`name: Benedicamus IX;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Veronica Brandt;`,
    cle: 'c4',
    pieces: [
      { element: 14, gabc: String.raw`BE(df!gh)ne(g')di(f)cá(e.)mus(d.) Dó(fvDC'd//cd!fg)mi(f)no.(e[ll:1]d..) (::) (Z-)` },
      { element: 15, gabc: String.raw`~~~~~<sp>R/</sp>. De(df!ghG'F)o(e[ll:1]d..fvDC'd//cd) grá(fg)ti(f)as.(e[ll:1]d..) (::)` }
    ]
  }
];
