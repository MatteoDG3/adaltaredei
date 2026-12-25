/* =========================================================================
   js/gregorien/chants.js — Partitions grégoriennes de la page des Chants
   -------------------------------------------------------------------------
   Une ou plusieurs partitions par chant (ancre : <article data-chant="…">),
   une par fichier source, découpées en pièces : chaque pièce est la
   mélodie d'un élément du chant (numéro de l'élément dans sa liste
   « elements », compté à partir de 0) et prend la place de son texte dans
   l'affichage « Partition ». Les rubriques restent entre les pièces ; un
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
  },
  {
    ancre: 'messe-10',
    titre: 'Messe X (Alme Pater) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 795, livre: 'Liber Usualis, 1961', fichier: 'gregobase-795.gabc' },
    entete: String.raw`name: Kyrie X;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(df/hg)ri(fe)e(d.) *() e(evDC'd)lé(f_)i(d)son.(d.) (::)
Ký([ull:1{1]a)ri(cb[ull:}])e(cd) e(evDC'd)lé(f_)i(d)son.(d.) (::)
Ký(df/hg)ri(fe)e(d.) e(evDC'd)lé(f_)i(d)son.(d.) (::)
Chri(h)ste(hg) e(hvGF)lé(g_[oh:h])i(h)son.(h.) (::)
Chri(hhg)ste(fvED.) e(evDC'd)lé(f_)i(d)son.(d.) (::)
Chri(h)ste(hg) e(hvGF)lé(g_[oh:h])i(h)son.(h.) (::)
Ký(j')ri(k)e(jkhhg) e(hvGF)lé(g_[oh:h])i(h)son.(h.) (::)
Ký(hhg)ri(fe)e(d.) e(evDC'd)lé(f_)i(d)son.(d.) (::)
Ký(j')ri(k)e(jkhhg//hvGFghh) <clear>*(,) (jk/jkhhg//hvGFghh) <clear>**(,) (hvGF'ED.) e(evDC'd)lé(f_)i(d)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-10',
    titre: 'Messe X : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1204, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1204.gabc' },
    entete: String.raw`name: Gloria X;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XV. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(j)ri(hg)a(g') in(e) ex(f')cél(g)sis(hi) De(hg)o.(g.) (::) Et(e') in(f) ter(g)ra(hih') pax(g) ho(ge)mí(f')ni(e)bus(d.) (,) bo(g')nae(g) vo(f')lun(h)tá(h.)tis.(g.) (::) Lau(j)dá(h')mus(j) te.(g.) (::) Be(g)ne(f')dí(e)ci(f')mus(g) te.(g.) (::) Ad(g)o(f')rá(e)mus(fg) te.(g.) (::) Glo(g)ri(f')fi(e)cá(f')mus(g) te.(g.) (::) Grá(g)ti(fe)as(d') á(e)gi(d')mus(e) ti(c.)bi(c.) (,) pro(g)pter(hi) ma(ji)gnam(h) gló(ij)ri(hg)am(fg~) tu(g.)am.(g.) (::) Dó(g)mi(fe)ne(d') De(e)us,(dec.) (,) Rex(fe) cae(f)lé(h)stis,(g.) (;) De(g)us(hi) Pa(i)ter(ih) o(ji~)mní(hg)pot(fg)ens.(g.) (::) Dó(g)mi(hi)ne(i.) Fi(i')li(i) u(h')ni(j)gé(i')ni(h)te(g.) (,) Je(e')su(f) Chri(g.)ste.(g.) (::) Dó(g)mi(fe)ne(d') De(e)us,(d.) A(e)gnus(de) De(c.)i,(c.) (,) Fí(f')li(e)us(f') Pa(h)tris.(g.) (::) Qui(g) tol(dg~)lis(g') pec(g)cá(h')ta(g) mun(gfh)di,(h.) (,) mi(h)se(hg)ré(fe)re(fgf) no(g.)bis.(g.) (::) Qui(g) tol(dg~)lis(g') pec(g)cá(h')ta(g) mun(gfh)di,(h.) (,) sús(hi/ji)ci(h)pe(h.) de(h)pre(h)ca(h')ti(h)ó(h)nem(fg~) no(g.)stram.(g.) (::) Qui(gji) se(jk)des(k') ad(i) déx(k')te(j)ram(i') Pa(h)tris,(g.) (,) mi(g')se(h)ré(e')re(f) no(g.)bis.(g.) (::) Quó(gh)ni(gf)am(g.) tu(hj) so(ji)lus(h) san(jk~)ctus.(k.) (::) Tu(i) so(k')lus(j) Dó(ji)mi(hj)nus.(jg..) (::) Tu(g) so(hi)lus(i) Al(ih~)tís(j')si(h)mus,(ghg.) (,) Je(e')su(f) Chri(g.)ste.(g.) (::) Cum(g') San(h)cto(g') Spí(h)ri(gf)tu,(f.) (,) in(hj~) gló(jji)ri(hg)a(g') De(g)i(h) Pa(efg)tris.(g.) (::) A(gefvED.g/hihh)men.(hg..) (::)` }
    ]
  },
  {
    ancre: 'messe-10',
    titre: 'Messe X : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2770, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2770.gabc' },
    entete: String.raw`name: Sanctus X;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(eeg)ctus,(e.) *(,) San(fff)ctus,(dc) (,) San(dfd)ctus(e.) (;) Dó(g')mi(f)nus(g') De(g)us(gf) Sá(g)ba(fe)oth.(e.) (:) Ple(g')ni(f) sunt(dc) cae(d)li(f') et(d) ter(de)ra(e.) (,) gló(g')ri(f)a(g) tu(fe)a.(e.) (:) Ho(g)sán(gh~)na(h') in(g) ex(f)cél(gg)sis.(e.) (:) Be(g)ne(e')dí(f)ctus(dc) qui(d) ve(dfd)nit(e.) (,) in(g) nó(g')mi(g)ne(f') Dó(g)mi(fe)ni.(e.) (:) Ho(g)sán(gh~)na(h') in(g) ex(f)cél(gg)sis.(e.) (::)` }
    ]
  },
  {
    ancre: 'messe-10',
    titre: 'Messe X : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2981, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2981.gabc' },
    entete: String.raw`name: Agnus Dei X;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'f3',
    pieces: [
      { element: 9, gabc: String.raw`A(g)gnus(fe) De(fg)i,(g.) *(,) qui(g) tol(i')lis(j) pec(ih)cá(i)ta(ih) mun(g.)di :(g.) (;) mi(g)se(gf)ré(h)re(fg) no(g.)bis.(g.) (::)
A(i)gnus(i') De(j)i,(i.) *(,) qui(h) tol(i')lis(j) pec(ih)cá(i)ta(ih) mun(g.)di :(g.) (;) mi(hg)se(hi)ré(hhg)re(fe) no(fg)bis.(g.) (::)
A(g)gnus(fe) De(fg)i,(g.) *(,) qui(g) tol(i')lis(j) pec(ih)cá(i)ta(ih) mun(g.)di :(g.) (;) do(g)na(gf) no(h)bis(fg) pa(g.)cem.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-10',
    titre: 'Messe X : Ite, missa est',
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
    ancre: 'messe-10',
    titre: 'Messe X : Benedicámus Dómino',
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
  },
  {
    ancre: 'messe-11',
    titre: 'Messe XI (Orbis factor) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2982, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2982.gabc' },
    entete: String.raw`name: Kyrie XI;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(ixhi)ri(hg)e(hd..) *(,) e(ixfgh!ivHGfvED)lé(c')i(d)son.(d.) <i>iij.</i>(::)
Chri(hg)ste(kv.jkJH'Gh.) (,) e(ixfgh!ivHGfvED)lé(c')i(d)son.(d.) <i>iij.</i>(::)
Ký(ixhi)ri(hg)e(hd..) (,) e(ixfgh!ivHGfvED)lé(c')i(d)son.(d.) <i>ij.</i>(::)
Ký(dfd)ri(cd)e(d.gv.fgFD'Cd.) <clear>*(,) e(ixfgh!ivHGfvED)lé(c')i(d)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-11',
    titre: 'Messe XI : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 303, livre: 'Liber Usualis, 1961', fichier: 'gregobase-303.gabc' },
    entete: String.raw`name: Gloria XI;
office-part: Kyriale;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'f3',
    pieces: [
      { element: 5, gabc: String.raw`GLó(fi)ri(hg)a(hi) in(hg) ex(f')cél(g)sis(h) De(g.)o.(f.) (::) Et(e') in(f) ter(g)ra(hg) pax(f) ho(fi)mí(i)ni(hg)bus(hi) (,) bo(hg)nae(f') vo(g)lun(h)tá(g.)tis.(f.) (::) Lau(fe~)dá(g)mus(hg) te.(f.) (::) Be(f)ne(fg)dí(g_[oh:h]f)ci(e')mus(f) te.(e.) (::) Ad(e')o(f)rá(g)mus(hg) te.(f.) (::) Glo(f')ri(g)fi(h)cá(i')mus(h) te.(ghG'Fggf.0) (::) Grá(e')ti(f)as(g) á(h')gi(g)mus(f') ti(g)bi(f.) (,) pro(e)pter(ef~) ma(f')gnam(f) gló(fe)ri(g)am(hg) tu(f.)am.(f.) (::) Dó(fi)mi(hg)ne(hi) De(hg)us,(f.) (,) Rex(g') cae(h)lé(g.)stis,(f.) (,) De(e)us(fg) Pa(g')ter(g) o(fh)mní(hg)pot(ef)ens.(f.) (::) Dó(fi)mi(hg)ne(hi) Fi(hg)li(f.) (,) u(g')ni(h)gé(g')ni(f)te(e.) (,) Je(fe)su(ghg) Chri(f.)ste.(f.) (::) Dó(fi)mi(hg)ne(hi) De(hg)us,(f.) (,) A(g')gnus(h) De(g.)i,(f.) (,) Fí(fe)li(g)us(hg) Pa(f.)tris.(f.) (::) Qui(g) tol(ef)lis(f) pec(fe)cá(g)ta(h') mun(gff)di,(e.) (,) mi(f)se(fe)ré(g)re(hg) no(f.)bis.(f.) (::) Qui(g) tol(ef)lis(f) pec(fe)cá(g)ta(h') mun(gff)di,(e.) (,) sús(g)ci(ef)pe(f') de(f)pre(f)ca(f')ti(e)ó(g)nem(hg) no(f.)stram.(f.) (::) Qui(fi) se(hg)des(hi) ad(h) déx(hvGF')te(g)ram(h) Pa(g.)tris,(f.) (,) mi(f)se(fe)ré(g)re(hg) no(f.)bis.(f.) (::) Quó(fi)ni(hg)am(hi) tu(hvGF') so(g)lus(h) san(g.)ctus.(f.) (::) Tu(fe) so(g')lus(h) Dó(g')mi(f)nus.(e.) (::) Tu(f) so(fe)lus(g') Al(h)tís(g')si(f)mus,(e.) (,) Je(fe)su(ghg) Chri(f.)ste.(f.) (::) Cum(g) San(ef)cto(fg) Spí(e')ri(f)tu,(e.) (,) in(g) gló(i')ri(i)a(ij) De(ivHG)i(g.) Pa(giivHFE'fw!gh)tris.(gf..) (::) A(eg/hf)men.(ef..) (::)` }
    ]
  },
  {
    ancre: 'messe-11',
    titre: 'Messe XI : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1106, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1106.gabc' },
    entete: String.raw`name: Sanctus XI;
office-part: Kyriale;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'f3',
    pieces: [
      { element: 8, gabc: String.raw`SAn(fc/ef~)ctus,(f.) *(,) San(feggf~)ctus,(f.) (,) San(fg!hi)ctus(iji) Dó(hg)mi(fg)nus(g.) (,) De(gf)us(fgh) Sá(gf)ba(ef)oth.(f.) (:) Ple(ji)ni(hvGF) sunt(fi) cae(iji)li(hg) et(ef~) ter(fgff)ra(e.) (,) gló(ghi)ri(ih)a(ghg) tu(f.)a.(f.) (:) Ho(fj)sán(ij~)na(jvIH'GF.) in(e) ex(gfhhf)cél(ef~)sis.(f.) (:) Be(e)ne(ef)dí(fg)ctus(f.) qui(ghi) ve(i_[oh:h]h)nit(g.) (,) in(fjji) nó(kxjkj')mi(i)ne(iji) Dó(hg)mi(fg)ni.(ghiG'Fgef.) (:) Ho(fj)sán(ij~)na(jvIH'GF.) in(e) ex(gfhhf)cél(ef~)sis.(f.) (::)` }
    ]
  },
  {
    ancre: 'messe-11',
    titre: 'Messe XI : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1243, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1243.gabc' },
    entete: String.raw`name: Agnus Dei XI;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XIV. s.;`,
    cle: 'c4',
    pieces: [
      { element: 10, gabc: String.raw`A(de/fd)gnus(dc) De(cd)i,(d.) *(,) qui(e) tol(gh)lis(gvFE) pec(efg)cá(gvFE)ta(dc) mun(de~)di :(e.) (;) mi(e)se(gh)ré(g_[oh:h]d)re(fvED) no(cd)bis.(d.) (::)
A(de)gnus(gh) De(ixhi)i,(h.) *(,) qui(ghG'F) tol(ede)lis(e.) pec(f)cá(g')ta(d) mun(fvE~D~)di :(c.) (;) mi(e)se(gh)ré(gf)re(e[ll:1]d) no(cd)bis.(d.) (::)
A(de)gnus(gvFE') De(g)i,(h.) *(,) qui(hg) tol(j')lis(k) pec(jvIH)cá(ghf')ta(e) mun(de~)di :(evDC.) (;) do(e)na(gh) no(fg)bis(fvED) pa(cd)cem.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-11',
    titre: 'Messe XI : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 856, livre: 'Liber Usualis, 1961', fichier: 'gregobase-856.gabc' },
    entete: String.raw`name: Ite XI;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 12, gabc: String.raw`I(ixhi)te,(hg/hd..) (,) mis(ixfgh!ivHGfvED)sa(cd) est.(d.) (::) (Z-)` },
      { element: 13, gabc: String.raw`~~~~<sp>R/</sp>. De(ixhi)o(hg/hd..) (,) grá(ixfgh!ivHGfvED)ti(cd)as.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-11',
    titre: 'Messe XI : Benedicámus Dómino',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2920, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2920.gabc' },
    entete: String.raw`name: Benedicamus XI;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;`,
    cle: 'c4',
    pieces: [
      { element: 15, gabc: String.raw`BE(ixhi)ne(h')di(g)cá(h.)mus(d.) (,) Dó(ixfgh!ivHGfvED)mi(cd)no.(d.) (::) (Z-)` },
      { element: 16, gabc: String.raw`~~~~~<sp>R/</sp>. De(ixhi)o(hg/hd..) (,) grá(ixfgh!ivHGfvED)ti(cd)as.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-12',
    titre: 'Messe XII (Pater cuncta) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2068, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2068.gabc' },
    entete: String.raw`name: Kyrie XII;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(g')ri(h)e(igkvJI'HG.) <clear>*(,) e(hg)lé(hih')i(h)son.(g.) <i>iij.</i>(::)
Chri(g)ste(gegvFED.) e(f)lé(e')i(f)son.(g.) <i>iij.</i>(::)
Ký(g')ri(h)e(igkvJI'HG.) (,) e(hg)lé(hih')i(h)son.(g.) <i>ij.</i>(::)
Ký(g')ri(h)e(igkvJI'HG'gegvFED.) ~~~~~~~~~~~~~~~~~~*() e(f)lé(e')i(f)son.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-12',
    titre: 'Messe XII : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2114, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2114.gabc' },
    entete: String.raw`name: Gloria XII;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(dh)ri(h)a(gvFE) in(d') ex(e)cél(f')sis(g) De(hv_GF'E)o.(e.) (::) Et(d') in(e) ter(f')ra(g) pax(h') ho(h)mí(g')ni(f)bus(g.) (,) bo(h')nae(g) vo(ef)lun(g)tá(e.)tis.(e.) (::) Lau(d)dá(fe)mus(d) te.(e.) (::) Be(d)ne(ef)dí(g')ci(g)mus(fe) te.(e.) (::) Ad(g)o(f')rá(g)mus(fe) te.(e.) (::) Glo(h')ri(g)fi(f')cá(g)mus(fe) te.(e.) (::) Grá(e')ti(g)as(h') á(h)gi(g')mus(h) ti(ij)bi(h.) (,) pro(h')pter(h) ma(h')gnam(g) gló(f')ri(g)am(gh) tu(g.)am.(e.) (::) Dó(f')mi(e)ne(d') De(e)us,(f.) Rex(g) cae(f')lé(g)stis,(g.) (,) De(h')us(h) Pa(g')ter(f) o(h')mní(g)pot(fe)ens.(e.) (::) Dó(f')mi(e)ne(d') Fi(e)li(f.) u(g')ni(f)gé(g')ni(g)te(f.) (,) Je(h')su(g) Chri(fe)ste.(e.) (::) Dó(h)mi(g')ne(h) De(ij)us,(h.) (,) A(g')gnus(d) De(ef)i,(g.) (,) Fí(g)li(fe)us(d) Pa(e.)tris.(e.) (::) Qui(g) tol(f')lis(g) pec(h')cá(g)ta(f') mun(g)di,(h.) (,) mi(g')se(f)ré(gh)re(gf) no(e.)bis.(e.) (::) Qui(c) tol(d')lis(e) pec(f')cá(g)ta(f') mun(g)di,(g.) (,) sús(h')ci(g)pe(f') de(g)pre(f')ca(g)ti(h)ó(f')nem(g) no(e.)stram.(e.) (::) Qui(h') se(g)des(h') ad(h) déx(h)te(g')ram(h) Pa(ij)tris,(h.) (,) mi(g)se(fd)ré(e)re(fg) no(e.)bis.(e.) (::) Quó(c)ni(cd)am(d') tu(d) so(fe)lus(d') san(e)ctus.(f.) (::) Tu(g) so(g')lus(f) Dó(g')mi(g)nus.(g.) (::) Tu(h) so(g')lus(f) Al(h')tís(g)si(fe)mus,(e.) (,) Je(h)su(gh) Chri(ij)ste.(h.) (::) Cum(g) San(g')cto(d) Spí(efg)ri(fe)tu,(e.) (,) in(e) gló(f')ri(e)a(d') De(e)i(f') Pa(g)tris.(h.) (::) A(g.f!gwhGFgvFE)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'messe-12',
    titre: 'Messe XII : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1062, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1062.gabc' },
    entete: String.raw`name: Sanctus XII;
office-part: Kyriale;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'f3',
    pieces: [
      { element: 7, gabc: String.raw`SAn(fhGF'Ef)ctus,(f.) <clear>*(,) San(kxfh!jjk)ctus,(j.) (,) San(jh/i_[oh:h]fhvGF'Ef)ctus(f.) (;) Dó(c)mi(ef)nus(f) <nlba>De(hg)us</nlba>(f') Sá(e)ba(ef)oth.(f.) (:) Ple(f)ni(hj) sunt(j.) cae(j)li(i') et(g) ter(hg)ra(f.) (,) gló(e)ri(gf)a(ghg) tu(f.)a.(f.) (:) Ho(c)sán(ef~)na(f.) in(j) ex(ih)cél(i_[oh:h]fhvGF'Ef)sis.(f.) (:) Be(f)ne(hj)dí(j)ctus(i') qui(g) ve(hg)nit(f.) (,) in(e) nó(gf)mi(g)ne(hg) Dó(f)mi(ef)ni.(f.) (:) Ho(c)sán(ef~)na(f.) in(j) ex(ih)cél(i_[oh:h]fhvGF'Ef)sis.(f.) (::)` }
    ]
  },
  {
    ancre: 'messe-12',
    titre: 'Messe XII : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 759, livre: 'Liber Usualis, 1961', fichier: 'gregobase-759.gabc' },
    entete: String.raw`name: Agnus XII;
office-part: Kyriale;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'f3',
    pieces: [
      { element: 9, gabc: String.raw`A(ce)gnus(fh) De(ghG'F)i,(f.) *(,) qui(g) tol(ihi)lis(hg) pec(fj)cá(jji)ta(hg) mun(fg~)di :(g.) (;) mi(g)se(gfh)ré(hg)re(ef) no(f.)bis.(f.) (::)
A(c')gnus(e) De(fe)i,(f.) *(,) qui(f) tol(fg)lis(f) pec(fe)cá(eg)ta(g) mun(ff)di :(e.) (;) mi(f)se(fe)ré(fg)re(g) no(f.)bis.(f.) (::)
A(ce)gnus(fh) De(ghG'F)i,(f.) *(,) qui(g) tol(ihi)lis(hg) pec(fj)cá(jji)ta(hg) mun(fg~)di :(g.) (;) do(g)na(gfh) no(hg)bis(ef) pa(f.)cem.(f.) (::)` }
    ]
  },
  {
    ancre: 'messe-12',
    titre: 'Messe XII : Ite, missa est',
    lecture: 'separee',
    note: 'Le livre écrit Deo grátias sous les notes de l’Ite (texte entre crochets du GABC) : le répons reste en texte.',
    origine: { type: 'gregobase', numero: 37, livre: 'Liber Usualis, 1961', fichier: 'gregobase-37.gabc' },
    entete: String.raw`name: Ite XII;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`I-[De-](gh)te,[o](igkvJI'HG.hg) mis[grá-](hih')sa[ti-](h) est.[as.](g.) (::)` }
    ]
  },
  {
    ancre: 'messe-13',
    titre: 'Messe XIII (Stellíferi Cónditor orbis) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 137, livre: 'Liber Usualis, 1961', fichier: 'gregobase-137.gabc' },
    entete: String.raw`name: Kyrie XIII;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(d)ri(dc)e(dfEC.) ()*() e(e[ll:1]d/ffd)lé(c')i(d)son.(d.) <i>iij.</i>(::)
Chri(g)ste(gvFED.gvFEC.) e(e[ll:1]d/ffd)lé(c')i(d)son.(d.) <i>iij.</i>(::)
Ký(dh)ri(hg)e(hkJ'IG.) e(ih/jjh)lé(g')i(h)son.(h.) <i>ij.</i>(::)
Ký(dh)ri(hg)e(hkJ'IG.ih/!jjvH'Ghh) <clear>*(,) (dhg/hkJ'IG.ih/jjvH'Ghh) <clear>**(,) (hvGF'ED.) e(ecd)lé(ff)i(d)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-13',
    titre: 'Messe XIII : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2107, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2107.gabc' },
    entete: String.raw`name: Gloria XIII;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(h)ri(gf)a(gh) in(g) ex(e')cél(f)sis(de) De(fvED)o.(d.) (::) Et(d) in(dh~) ter(h)ra(gh) pax(h') ho(h)mí(jj)ni(gh)bus(h.) (,) bo(h)nae(g') vo(f)lun(gh~)tá(h.)tis.(h.) (::) Lau(hg~)dá(g)mus(fe) te.(d.) (::) Be(c)ne(df)dí(f')ci(d)mus(cd) te.(d.) (::) Ad(h)o(gf)rá(g)mus(gh) te.(h.) (::) Glo(h')ri(j)fi(jk)cá(k)mus(ji) te.(h.) (::) Grá(h')ti(g)as(f) á(gh)gi(f')mus(g) ti(f.)bi(d.) (,) pro(c)pter(df~) ma(fg~)gnam(f) gló(fe)ri(d)am(cd~) tu(d.)am.(d.) (::) Dó(h')mi(g)ne(f) De(gh)us,(h.) (,) Rex(h) cae(gf)lé(gg)stis,(d.) (,) De(c)us(df) Pa(fg)ter(f) o(fe)mní(d)pot(cd)ens.(d.) (::) Dó(h')mi(g)ne(f) Fi(gh)li(h.) (,) u(h)ni(gf)gé(g)ni(fe)te(d.) (,) Je(ffe)su(cd) Chri(d.)ste.(d.) (::) Dó(h')mi(g)ne(f) De(gh)us,(h.) (,) A(hg~)gnus(f) De(gh)i,(h.) (,) Fí(h')li(g)us(f) Pa(gh)tris.(h.) (::) Qui(dhg) tol(ixhi)lis(h') pec(h)cá(g')ta(f) mun(gh~)di,(h.) (,) mi(f)se(gh)ré(hvGF')re(g) no(gf)bis.(d.) (::) Qui(dhg) tol(ixhi)lis(h') pec(h)cá(g')ta(f) mun(gh~)di,(h.) (,) sús(f)ci(gh)pe(h.) de(h')pre(f)ca(g')ti(e)ó(fg)nem(fe) no(d.)stram.(d.) (::) Qui(c) se(cd)des(d') ad(d) déx(f)te(fe)ram(de) Pa(dd)tris,(c.) (,) mi(e)se(fg)ré(fe)re(df) no(e[ll:1]d)bis.(d.) (::) Quó(c)ni(cd)am(dh) tu(h') so(g)lus(f) san(gh~)ctus.(h.) (::) Tu(dh) so(g)lus(f') Dó(g)mi(gh)nus.(h.) (::) Tu(dh) so(h')lus(g) Al(gh)tís(g)si(fe)mus,(d.) (,) Je(ffe)su(cd) Chri(d.)ste.(d.) (::) Cum(dh) San(g)cto(f') Spí(g)ri(gh)tu,(h.) (,) in(f) gló(gh)ri(h')a(h) De(hvGF')i(g) Pa(gf)tris.(d.) (::) A(ffvEC'd)men.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-13',
    titre: 'Messe XIII : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1067, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1067.gabc' },
    entete: String.raw`name: Sanctus XIII;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(gh)ctus,(g.) *(,) San(ef)ctus,(d.) (,) San(e')ctus(g) (,) Dó(g')mi(h)nus(i') De(j)us(h') Sá(g)ba(fg)oth.(g.) (:) Ple(g')ni(i) sunt(j) cae(k')li(l) et(j') ter(k)ra(i.) (,) gló(j')ri(h)a(h) tu(g.)a.(g.) (:) Ho(h)sán(ge~)na(g) in(hi) ex(ivHG')cél(h)sis.(g.) (:) Be(g)ne(g')dí(h)ctus(g') qui(f) ve(fe)nit(d.) in(e) nó(eg)mi(e')ne(d) Dó(e')mi(g)ni.(g.) (:) Ho(g)sán(hj~)na(jvHGF') in(h) ex(hih)cél(g.)sis.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-13',
    titre: 'Messe XIII : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2886, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2886.gabc' },
    entete: String.raw`name: Agnus XIII;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`A(de)gnus(dc) De(f)i,(e[ll:1]d..) <clear>*(,) qui(e) tol(g')lis(h) pec(ixhih')cá(g)ta(fvED') mun(c!efED'C)di :(d.) (;) mi(e)se(g')ré(h)re(dfE'DC') no(f)bis.(e[ll:1]d..) (::) 
A(h)gnus(jk) De(jvIH'G)i,(h.) *(,) qui(ixhiH'G) tol(fvED'e)lis(d.) pec(e)cá(gh)ta(d) mun(ef)di :(evDC.) (;) mi(e')se(f)ré(evDC)re(d.) no(e/ghd'fvE'DC'f)bis.(e[ll:1]d..) (::) 
A(de)gnus(dc) De(f)i,(e[ll:1]d..) <clear>*(,) qui(e) tol(g')lis(h) pec(ixhih')cá(g)ta(fvED') mun(c!efED'C)di :(d.) (;) do(e)na(g') no(h)bis(dfE'DC') pa(f)cem.(e[ll:1]d..) (::)` }
    ]
  },
  {
    ancre: 'messe-13',
    titre: 'Messe XIII : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 878, livre: 'Liber Usualis, 1961', fichier: 'gregobase-878.gabc' },
    entete: String.raw`name: Ite XIII;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`I(d)te,(dc/dfEC.) () mis(e[ll:1]d/ffd)sa(cd) est.(d.) (::) (Z-)` },
      { element: 12, gabc: String.raw`<sp>R/</sp>.() De(d)o(dc/dfEC.) () grá(e[ll:1]d/ffd)ti(cd)as.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-13',
    titre: 'Messe XIII : Benedicámus Dómino',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2952, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2952.gabc' },
    entete: String.raw`name: Benedicamus XIII;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961;`,
    cle: 'c4',
    pieces: [
      { element: 14, gabc: String.raw`BE(d)ne(d)di(d)cá(dc)mus(dfEC.) Dó(e[ll:1]d/ffd)mi(cd)no.(d.) (::) (Z-)` },
      { element: 15, gabc: String.raw`<sp>R/</sp>.() De(d)o(dc/dfEC.) grá(e[ll:1]d/ffd)ti(cd)as.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-14',
    titre: 'Messe XIV (Iesu Redémptor) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 441, livre: 'Liber Usualis, 1961', fichier: 'gregobase-441.gabc' },
    entete: String.raw`name: Kyrie XIV;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(ghg/hgg)ri(d)e(dg../fgF'ED.) <clear>*(,) e(de!fg!hvhg)lé(f')i(g)son.(g.) <i>iij.</i>(::)
Chri(hjji)ste(h!jj/hji//ghGF'ED.) (,) e(de!fg!hvhg)lé(f')i(g)son.(g.) <i>iij.</i>(::)
Ký(g_[hl:1]k_[hl:1]j_[hl:1]/klKJ'j)ri(i)e(h/jkk//jkJH'hf.) (,) e(hjIH'Ghf)lé(h')i(h)son.(g.) <i>ij.</i>(::)
Ký(g_[hl:1]k_[hl:1]j_[hl:1]/klKJ'j)ri(i)e(h/jkk) (,) (jkJH'h/jkk//jkJH'hf.) <clear>*(,) e(hjIH'Ghf)lé(h')i(h)son.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-14',
    titre: 'Messe XIV : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 908, livre: 'Liber Usualis, 1961', fichier: 'gregobase-908.gabc' },
    entete: String.raw`name: Gloria XIV;
office-part: Kyriale;
mode: 3;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(jj)ri(h)a(h') in(g) ex(h)cél(ij)sis(h) De(hg)o.(gh..) (::) Et(g') in(h) ter(i!jwk)ra(j_i) pax(i) ho(ih)mí(j')ni(h)bus(g.) (,) bo(j)nae(hg) vo(h')lun(h)tá(gg)tis.(e.) (::) Lau(gh~)dá(hj)mus(hg) te.(gh..) (::) Be(g')ne(h)dí(ji)ci(jk)mus(j_i) te.(i.) (::) Ad(g')o(h)rá(hj)mus(hg) te.(gh..) (::) Glo(g')ri(h)fi(ji)cá(jk)mus(j_i) te.(i.) (::) Grá(i')ti(i)as(i_[oh:h]h) á(j)gi(h')mus(g) ti(hjh)bi(i.) (,) pro(e)pter(e[ll:1]d~) ma(g')gnam(h) gló(j')ri(h)am(g') tu(h)am.(g.) (::) Dó(j)mi(h')ne(g) De(hjh)us,(i.) (,) Rex(ei) cae(ivHG)lé(hjh)stis,(i.) (,) De(ik)us(i') Pa(i)ter(hi) o(ji)mní(hg)pot(h)ens.(g.) (::) Dó(e)mi(e[ll:1]d)ne(g) Fi(hi)li(i.) u(ik)ni(i')gé(i)ni(ih)te(h_i) (,) Je(gh)su(hj) Chri(hh)ste.(g.) (::) Dó(j)mi(h')ne(g) De(hjh)us,(i.) (,) A(ei)gnus(ivHG) De(hjh)i,(i.) (,) Fí(ei)li(i)us(ivHG) Pa(hjh)tris.(i.) (::) Qui(hih') tol(h)lis(h') pec(g)cá(hi)ta(i) mun(hh)di,(g.) (,) mi(i)se(ivHG)ré(i_[oh:h]h)re(jghvGF) no(de)bis.(e.) (::) Qui(hih') tol(h)lis(h') pec(g)cá(hi)ta(i) mun(hh)di,(g.) (,) sús(jj)ci(h)pe(h.) de(g')pre(h)ca(j')ti(h)ó(h')nem(g) no(hjh)stram.(i.) (::) Qui(i) se(ik)des(i') ad(h) déx(j)te(hg)ram(hi) Pa(hh)tris,(g.) (,) mi(i)se(ivHG)ré(i_[oh:h]h)re(jghvGF) no(de)bis.(e.) (::) Quó(j')ni(h)am(h') tu(i) so(h')lus(g) san(hjh)ctus.(i.) (::) Tu(ik) so(i)lus(h') Dó(j)mi(hg)nus.(i.) (::) Tu(i) so(ik)lus(i') Al(h)tís(j)si(hg)mus,(i.) (,) Je(g')su(h) Chri(gg)ste.(e.) (::) Cum(h) San(hi)cto(hg) Spí(hi)ri(h)tu,(h.) (,) in(e) gló(eh)ri(h)a(h') De(g)i(hi) Pa(gg)tris.(e.) (::) A(ehg/hjHG'gvFE)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'messe-14',
    titre: 'Messe XIV : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2979, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2979.gabc' },
    entete: String.raw`name: Sanctus XIV;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(d!ew!fvECff)ctus,(e[ll:1]d..) *(,) San(fg!hvGFgg)ctus,(fe..) (,) San(d!ew!fvECff)ctus(e[ll:1]d..) (,) Dó(e')mi(g)nus(h) De(hvGF)us(e_[oh:h][ll:1]d) Sá(ege/fd)ba(ec)oth.(d.) (:) Ple(h')ni(g) sunt(h) cae(kvJIjk)li(h.) et(ixhiH'G) ter(fe)ra(d.) (,) gló(c')ri(e)a(g) tu(hvGF)a.(e[ll:1]d..) (:) Ho(ege/fd)sán(ec~)na(d.) (,) in(ce) ex(gh)cél(d!ew!fvECff)sis.(e[ll:1]d..) (:) Be(kvJIjk)ne(h)dí(h!iw!jvIGjj)ctus(ih..) (,) qui(ixhiH'G) ve(fe)nit(d.) (` + '`' + String.raw`) in(c') nó(e)mi(g')ne(h) Dó(hvGF)mi(e[ll:1]d)ni.(d.) (:) Ho(ege/fd)sán(ec~)na(d.) (,) in(ce) ex(gh)cél(d!ew!fvECff)sis.(e[ll:1]d..) (::)` }
    ]
  },
  {
    ancre: 'messe-14',
    titre: 'Messe XIV : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2076, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2076.gabc' },
    entete: String.raw`name: Agnus XIV;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`A(ggh)gnus(g) De(fe)i,(df!gv.) *(,) qui(gh) tol(hgg)lis(f) pec(hj)cá(ihj)ta(hg) mun(fg~)di :(g.) (;) mi(g)se(fg)ré(hf)re(ef) no(g.)bis.(g.) (::)
A(h)gnus(gh) De(gf)i,(f.) *(,) qui(f) tol(hj)lis(j') pec(k)cá(ji)ta(h) mun(jj)di :(hg..) (;) mi(g)se(fg)ré(hf)re(ef) no(g.)bis.(g.) (::)
A(ggh)gnus(g) De(fe)i,(df!gv.) *(,) qui(gh) tol(hgg)lis(f) pec(hj)cá(ihj)ta(hg) mun(fg~)di :(g.) (;) do(g)na(fg) no(hf)bis(ef) pa(g.)cem.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-14',
    titre: 'Messe XIV : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2986, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2986.gabc' },
    entete: String.raw`name: Ite XIV;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`I(ghg/hgg)te,(dg../fgF'ED.) (,) mis(de!fg!hvhg)sa(fg) est.(g.) (::) (Z-)` },
      { element: 12, gabc: String.raw`~~~~~~~De(ghg/hgg)o(dg../fgF'ED.) (,) grá(de!fg!hvhg)ti(fg)as.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-15',
    titre: 'Messe XV (Dominátor Deus) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 393, livre: 'Liber Usualis, 1961', fichier: 'gregobase-393.gabc' },
    entete: String.raw`name: Kyrie XV;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI-XIII. s.;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`KY(gh)ri(g)e(gf) *() e(gvFE)lé(f_)i(g)son.(g.) (::)
Ký(ce)ri(ef)e(fggf) e(gvFE)lé(f_)i(g)son.(g.) (::)
Ký(gh)ri(g)e(gf) e(gvFE)lé(f_)i(g)son.(g.) (::)
Chri(i')ste(h/iig/hf) e(gvFE)lé(f_)i(g)son.(g.) (::)
Chri(f!gwhg)ste(g.) e(fge)lé(f_)i(g)son.(g.) (::)
Chri(i')ste(h/iig/hf) e(gvFE)lé(f_)i(g)son.(g.) (::)
Ký(i)ri(ij)e(jvIHiig/hf) e(gvFE)lé(f_)i(g)son.(g.) (::)
Ký(e)ri(fg)e(g_[oh:h]f) e(hvGF'Efh)lé(f_0)i(g)son.(g.) (::)
Ký(i)ri(hg)e(fe) *() e(i.h!iw!jvIH)lé(i')i(i)son.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-15',
    titre: 'Messe XV : Glória',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2975, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2975.gabc' },
    entete: String.raw`name: Gloria XV;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`GLó(e')ri(g)a(gh) in(h) ex(h')cél(g)sis(h') De(g)o.(e.) (::) Et(e') in(g) ter(h')ra(h) pax(g') ho(h)mí(i')ni(h)bus(h.) (,) bo(h)nae(h') vo(g)lun(h')tá(g)tis.(e.) (::) Lau(g)dá(h')mus(g) te.(e.) (::) Be(g)ne(gh)dí(h')ci(g)mus(g) te.(e.) (::) Ad(g)o(gh)rá(h')mus(g) te.(e.) (::) Glo(g)ri(h')fi(g)cá(h')mus(g) te.(e.) (::) Grá(e')ti(g)as(h') á(h)gi(g)mus(h') ti(i)bi(h.) (,) pro(h)pter(h') ma(h)gnam(h) gló(h')ri(g)am(h') tu(g)am.(e.) (::) Dó(e')mi(g)ne(h') De(h)us,(h') Rex(g) cae(h')lé(g)stis,(e.) (,) De(e)us(g') Pa(h)ter(g') o(h)mní(g')pot(e)ens.(e.) (::) Dó(e')mi(g)ne(h') Fi(h)li(h') u(g)ni(h)gé(i')ni(h)te(h.) (,) Je(g)su(h') Chri(g)ste.(e.) (::) Dó(e')mi(g)ne(h') De(g)us,(e.) (,) A(g)gnus(h') De(i)i,(h.) (,) Fí(h')li(g)us(h') Pa(g)tris.(e.) (::) Qui(e') tol(g)lis(h') pec(h)cá(g)ta(h') mun(i)di,(h.) (,) mi(h)se(h')ré(g)re(h') no(g)bis.(e.) (::) Qui(e') tol(g)lis(h') pec(h)cá(g)ta(h') mun(i)di,(h.) (,) sús(i')ci(h)pe(h') de(h)pre(h')ca(h)ti(h')ó(g)nem(h') no(g)stram.(e.) (::) Qui(e') se(g)des(h') ad(h) déx(h')te(g)ram(h') Pa(i)tris,(h.) (,) mi(h)se(h')ré(g)re(h') no(g)bis.(e.) (::) Quó(e')ni(g)am(h') tu(h) so(g)lus(h') san(g)ctus.(e.) (::) Tu(h) so(g')lus(h) Dó(g')mi(e)nus.(e.) (::) Tu(e') so(g)lus(h') Al(h)tís(g')si(e)mus,(e.) (,) Je(e')su(g) Chri(h_[oh:h]i_[oh:h]h_[oh:h])ste.(h.) (::) Cum(e) San(g')cto(h) Spí(i')ri(h)tu,(h.) (,) in(h) gló(h')ri(h)a(h) De(h')i(g) Pa(higge)tris.(e.) (::) A(e!fw!gvFE)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'messe-15',
    titre: 'Messe XV : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 386, livre: 'Liber Usualis, 1961', fichier: 'gregobase-386.gabc' },
    entete: String.raw`name: Sanctus XV;
office-part: Kyriale;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'f3',
    pieces: [
      { element: 7, gabc: String.raw`SAn(eef~)ctus,(f.) *(,) San(gh)ctus,(f.) (,) San(g')ctus(i) (,) Dó(i')mi(g)nus(h') De(g)us(f) Sá(gf)ba(ef)oth.(f.) (:) Ple(e)ni(ef) sunt(f) cae(fe)li(g) et(hg) ter(ff)ra(e.) (,) gló(gf)ri(fe)a(ef) tu(f.)a.(f.) (:) Ho(f.g!hw!ij)sán(ii)na(fg!hvGF.) in(f) ex(fe)cél(ghf~)sis.(f.) (:) Be(e)ne(ef)dí(fg)ctus(f.) qui(h) ve(gf)nit(e.) (,) in(g) nó(i')mi(g)ne(h) Dó(gf)mi(ef)ni.(f.) (:) Ho(f.g!hw!ij)sán(ii)na(fg!hvGF.) in(f) ex(fe)cél(ghf~)sis.(f.) (::)` }
    ]
  },
  {
    ancre: 'messe-15',
    titre: 'Messe XV : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 959, livre: 'Liber Usualis, 1961', fichier: 'gregobase-959.gabc' },
    entete: String.raw`name: Agnus XV;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: (XII) XIV. s.;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`A(d')gnus(f) De(dce)i,(e.) *(,) qui(e) tol(dg~)lis(g') pec(h)cá(g)ta(fvED) mun(ef)di :(e.) (;) mi(g')se(f)ré(fe)re(cd) no(d!ewfd)bis.(d.) (::) 
A(dh)gnus(hg) De(h)i,(d.) *(,) qui(f) tol(evD~C~)lis(d.) pec(eg)cá(gh)ta(dc) mun(efd~)di :(d.) (;) mi(h)se(gh)ré(hjI'Gijh)re(h.) no(def!hvGE'fd)bis.(d.) (::) 
A(d')gnus(f) De(dce)i,(e.) *(,) qui(e) tol(dg~)lis(g') pec(h)cá(g)ta(fvED) mun(ef)di :(e.) (;) do(g')na(f) no(fe)bis(cd) pa(d!ewfd)cem.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-15',
    titre: 'Messe XV : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 620, livre: 'Liber Usualis, 1961', fichier: 'gregobase-620.gabc' },
    entete: String.raw`name: Ite XV/XVI;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 11, gabc: String.raw`I(e)te,(fh) mis(hg)sa(f) est.(g.) (::)` },
      { element: 12, gabc: String.raw`<sp>R/</sp>. De(e)o(fh) grá(hg)ti(f)as.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-16',
    titre: 'Messe XVI : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 545, livre: 'Liber Usualis, 1961', fichier: 'gregobase-545.gabc' },
    entete: String.raw`name: Kyrie XVI;
office-part: Kyriale;
mode: 3;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI-XIII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(g)ri(hi)e(ii) *() e(g)lé(h_)i(i)son.(i.) <i>iij.</i>(::)
Chri(k)ste(ij) e(h)lé(h_)i(i)son.(i.) <i>iij.</i>(::)
Ký(g)ri(hi)e(ii) e(g)lé(h_)i(i)son.(i.) <i>ij.</i>(::)
Ký(g)ri(hi)e(ii) *() e(g)lé(hj)i(h)son.(ighvGFE.) (::)` }
    ]
  },
  {
    ancre: 'messe-16',
    titre: 'Messe XVI : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2990, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2990.gabc' },
    entete: String.raw`name: Sanctus XVI;
office-part: Kyriale;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'f3',
    pieces: [
      { element: 4, gabc: String.raw`SAn(h)ctus,(fe) *(,) San(f)ctus,(hg) (,) San(f')ctus(e) (,) Dó(fh)mi(h)nus(h.) De(hg)us(f') Sá(g)ba(hi)oth.(i.) (:) Ple(i')ni(i) sunt(j') cae(i)li(h') et(h) ter(hg)ra(f.)  gló(g')ri(f)a(e) tu(fg)a.(g.) (:) Ho(i')sán(i)na(iivHG') in(g) ex(gf)cél(ghi)sis.(hg..) (:) Be(g')ne(i)dí(ij)ctus(i') qui(h) ve(hg)nit(f.) (,) in(h) nó(ghi)mi(hg)ne(fe) Dó(fg)mi(g)ni.(g.) (:) Ho(i')sán(i)na(iivHG') in(g) ex(gf)cél(e.f!gwh)sis.(gf..) (::)` }
    ]
  },
  {
    ancre: 'messe-16',
    titre: 'Messe XVI : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1336, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1336.gabc' },
    entete: String.raw`name: Agnus XVI;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: X-XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 6, gabc: String.raw`A(eg)gnus(f) De(fe)i,(cd!eve[ll:1]d.0) (,) * qui(e') tol(g)lis(gh) pec(h')cá(h)ta(hg) mun(higg)di :(e.) (;) mi(g')se(f)ré(fe)re(dc) no(efd)bis.(d.) (::)
A(e')gnus(g) De(gh)i,(h.) (,) * qui(h) tol(h')lis(h) pec(hg)cá(gi)ta(i) mun(hi)di :(h.) (;) mi(h)se(hg)ré(h)re(hih) no(gf)bis.(e.) (::)
A(eg)gnus(f) De(fe)i,(cd!eve[ll:1]d.0) (,) * qui(e') tol(g)lis(gh) pec(h')cá(h)ta(hg) mun(higg)di :(e.) (;) do(g')na(f) no(fe)bis(dc) pa(efd)cem.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-16',
    titre: 'Messe XVI : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 620, livre: 'Liber Usualis, 1961', fichier: 'gregobase-620.gabc' },
    entete: String.raw`name: Ite XV/XVI;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 8, gabc: String.raw`I(e)te,(fh) mis(hg)sa(f) est.(g.) (::)` },
      { element: 9, gabc: String.raw`<sp>R/</sp>. De(e)o(fh) grá(hg)ti(f)as.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-17',
    titre: 'Messe XVII : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 272, livre: 'Liber Usualis, 1961', fichier: 'gregobase-272.gabc' },
    entete: String.raw`name: Kyrie XVII;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: (X) XV-XVII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(c)ri(df)e(evDCdfdev.) <clear>*(,) e(ef!gvFE'Dcde)lé(f')i(e)son.(d.) <i>iij.</i>(::)
Chri(fg!hvGF)ste(e[ll:1]d..) (,) e(ef!gvFE'Dcde)lé(f')i(e)son.(d.) <i>iij.</i>(::)
Ký(h)ri(gh)e(h.0/[-0.5]jkJ'IH.) e(jvIHghi)lé(j')i(i)son.(h.) <i>ij.</i>(::) 
Ký(h)ri(gh)e(h.0/[-0.5]jkJ'IH.jvIH'g/ijh.1) <clear>*(;) (hgh./jkJ'IH.jvIH'g/ijh.1) <clear>**(;) e(ixhg/hiHG'gv//efE'Dcde)lé(f')i(e)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-17',
    titre: 'Messe XVII : Kýrie (autre mélodie)',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 168, livre: 'Liber Usualis, 1961', fichier: 'gregobase-168.gabc' },
    entete: String.raw`name: Kyrie XVII C;
office-part: Kyriale;
mode: 6;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XIV. s.;`,
    cle: 'c4',
    pieces: [
      { element: 3, gabc: String.raw`KY(f)ri(gfg)e(h.) * e(ixjvIH'GhvF'E)lé(ghg')i(g)son.(f.) <i>iij.</i>(::)
Chri(ixj)ste(jv.hi!jv.) e(ixjvIH'GhvF'E)lé(ghg')i(g)son.(f.) <i>iij.</i>(::)
Ký(f)ri(hj)e(ixjjkij.) e(ixjvIH'GhvF'E)lé(ghg')i(g)son.(f.) <i>ij.</i>(::)
Ký(f)ri(hj)e(ixjjkij.) <clear>*(,) (ixf!hjjkij.) e(ixjvIH'GhvF'E)lé(ghg')i(g)son.(f.) (::)` }
    ]
  },
  {
    ancre: 'messe-17',
    titre: 'Messe XVII : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 871, livre: 'Liber Usualis, 1961', fichier: 'gregobase-871.gabc' },
    entete: String.raw`name: Sanctus XVII;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c3',
    pieces: [
      { element: 7, gabc: String.raw`SAn(hhffe~)ctus,(d.) <clear>*(,) San(df/hhi)ctus,(h.) (,) San(hhffe~)ctus(d.) (,) Dó(f)mi(d')nus(f) De(hhi)us(h.) Sá(h!iw!jkI'H)ba(ih)oth.(h.) (:) Ple(h')ni(gxg) sunt(gxfgh) cae(gxhvGE')li(f) et(ef) ter(d_[oh:h]e_[oh:h]d_[oh:h])ra(d.) (,) gló(d)ri(fe)a(eh) tu(h_[oh:h]i_[oh:h]h_[oh:h])a.(h.) (:) Ho(h!iw!jkI'H)sán(ih~)na(gxfg!hvvGE') in(f) ex(ef)cél(d_[oh:h]e_[oh:h]d_[oh:h])sis.(d.) (:) Be(d)ne(fe)dí(eh)ctus(h') qui(h) ve(hi)nit(h.) (,) in(d) nó(fe)mi(eh)ne(h) Dó(hi)mi(h)ni.(h.) (:) Ho(h!iw!jkI'H)sán(ih~)na(gxfg!hvvGE') in(f) ex(ef)cél(d_[oh:h]e_[oh:h]d_[oh:h])sis.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-17',
    titre: 'Messe XVII : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1137, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1137.gabc' },
    entete: String.raw`name: Agnus XVII;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'c3',
    pieces: [
      { element: 9, gabc: String.raw`A(hh)gnus(f) De(d_[oh:h]e_[oh:h]d_[oh:h])i,(d.) *(,) qui(df) tol(hhi)lis(h.) pec(ik)cá(kj)ta(ih) mun(i)di :(h.) (;) mi(h)se(f')ré(d)re(ef) no(d_[oh:h]e_[oh:h]d_[oh:h])bis.(d.) (::)
A(ab)gnus(d) De(d_[oh:h]e_[oh:h]d_[oh:h])i,(d.) *(,) qui(df) tol(hhi)lis(h.) pec(ik)cá(kj)ta(ih) mun(i)di :(h.) (;) mi(h)se(f')ré(d)re(ef) no(d_[oh:h]e_[oh:h]d_[oh:h])bis.(d.) (::)
A(hh)gnus(f) De(d_[oh:h]e_[oh:h]d_[oh:h])i,(d.) *(,) qui(df) tol(hhi)lis(h.) pec(ik)cá(kj)ta(ih) mun(i)di :(h.) (;) do(h)na(f') no(d)bis(ef) pa(d_[oh:h]e_[oh:h]d_[oh:h])cem.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-17',
    titre: 'Messe XVII : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 620, livre: 'Liber Usualis, 1961', fichier: 'gregobase-620.gabc' },
    entete: String.raw`name: Ite XV/XVI;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 11, gabc: String.raw`I(e)te,(fh) mis(hg)sa(f) est.(g.) (::)` },
      { element: 12, gabc: String.raw`<sp>R/</sp>. De(e)o(fh) grá(hg)ti(f)as.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-18',
    titre: 'Messe XVIII (Deus Génitor alme) : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2522, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2522.gabc' },
    entete: String.raw`name: Kyrie XVIII;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`KY(hhg)ri(fg)e(f') *() e(e)lé(f_)i(g)son.(g.) <i>iij.</i>(::)
Chri(i)ste(ij) e(ih)lé(i')i(i)son.(g.) <i>iij.</i>(::)
Ký(hhg)ri(fg)e(f') e(e)lé(f_)i(g)son.(g.) <i>ij.</i>(::)
Ký(g!hwi)ri(fg)e(fe) *() e(ih/ijIH)lé(i')i(i)son.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-18',
    titre: 'Messe XVIII : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 298, livre: 'Liber Usualis, 1961', fichier: 'gregobase-298.gabc' },
    entete: String.raw`name: Sanctus XVIII;
office-part: Kyriale;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'c3',
    pieces: [
      { element: 4, gabc: String.raw`SAn(g)ctus,(gf..) *(,) San(g)ctus,(gf..) (,) San(e')ctus(f) Dó(g')mi(g)nus(g') De(g)us(g') Sá(g)ba(f)oth.(g.) (:) Ple(e')ni(f) sunt(g') cae(g)li(g') et(g) ter(g)ra(f.) gló(h')ri(g)a(g') tu(f)a.(e.) (:) Ho(e')sán(f)na(g') in(g) ex(g')cél(f)sis.(g.) (:) Be(e')ne(f)dí(g)ctus(g.) qui(g) ve(g)nit(g') in(f) nó(h')mi(g)ne(f') Dó(g)mi(f)ni.(e.) (:) Ho(c)sán(ef~)na(f') in(f) ex(g)cél(fe~)sis.(ef..) (::)` }
    ]
  },
  {
    ancre: 'messe-18',
    titre: 'Messe XVIII : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2412, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2412.gabc' },
    entete: String.raw`name: Agnus XVIII;
office-part: Kyriale;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 6, gabc: String.raw`A(g')gnus(g) De(gh)i,(h.) *(,) qui(h') tol(h)lis(h') pec(g)cá(h)ta(f') mun(g)di :(h.) (,) mi(g')se(h)ré(i')re(g) no(hg)bis.(g.) (::)
A(g')gnus(g) De(gh)i,(h.) *(,) qui(h') tol(h)lis(h') pec(g)cá(h)ta(f') mun(g)di :(h.) (,) mi(g')se(h)ré(i')re(g) no(hg)bis.(g.) (::)
A(g')gnus(g) De(gh)i,(h.) *(,) qui(h') tol(h)lis(h') pec(g)cá(h)ta(f') mun(g)di :(h.) (,) do(g')na(h) no(i')bis(g) pa(hg)cem.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-18',
    titre: 'Messe XVIII : Ite, missa est',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 620, livre: 'Liber Usualis, 1961', fichier: 'gregobase-620.gabc' },
    entete: String.raw`name: Ite XV/XVI;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 8, gabc: String.raw`I(e)te,(fh) mis(hg)sa(f) est.(g.) (::)` },
      { element: 9, gabc: String.raw`<sp>R/</sp>. De(e)o(fh) grá(hg)ti(f)as.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-18',
    titre: 'Messe XVIII : Benedicámus Dómino',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 16096, livre: 'Liber Usualis, 1961', fichier: 'gregobase-16096.gabc' },
    entete: String.raw`name: Benedicamus II;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`BE(j')ne(i)di(g')cá(h)mus(g.) Dó(ef!gvv//deDC.)(,)(jvIG'hg.//ef!gvv//deDC.)(,)(cdefe)mi(dc)no.(c.) (::) (z-)` },
      { element: 12, gabc: String.raw`<sp>R/</sp>. De(jvIG'h)o(gv.//ef!gvv//deDC.) (,) (jvIG'hg.//ef!gvv//deDC.) (,) grá(cdefe)ti(dc)as.(c.) (::)` }
    ]
  },
  {
    ancre: 'messe-18',
    titre: 'Messe XVIII : Benedicámus Dómino (ad libitum)',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2227, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2227.gabc' },
    entete: String.raw`name: Benedicamus (ad lib.);
office-part: Kyriale;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 14, gabc: String.raw`BE(h')ne(h)di(h)cá(fh)mus(h.) Dó(gh)mi(g)no.(gvFE.) (::)` },
      { element: 15, gabc: String.raw`<sp>R/</sp>. De(h')o(h) grá(gh)ti(g)as.(gvFE.) (::)` }
    ]
  },
  {
    ancre: 'credo-1',
    titre: 'Credo I',
    origine: { type: 'gregobase', numero: 344, livre: 'Liber Usualis, 1961', fichier: 'gregobase-344.gabc' },
    entete: String.raw`name: Credo I;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`CRe(g)do(e') in(f) u(d)num(e') De(g)um,(h.) (::)` },
      { element: 2, gabc: String.raw`Pa(ixhi)trem(h') o(h)mni(g)pot(f')én(g)tem,(g.) (;) fa(ef)ctó(g)rem(g') cae(g)li(f') et(h) ter(g.)rae,(g.) (,) vi(e')si(f)bí(g')li(g)um(h') ó(g)mni(f)um,(e[ll:1]d..) (,) et(ixhi) in(h')vi(g)si(f')bí(h)li(gf)um.(g.) (::)

Et(e') in(f) u(g)num(g') Dó(g)mi(f)num(efee) (,) Je(d)sum(e') Chri(g)stum,(h.) (;) Fí(ixhi)li(h)um(h') De(h)i(h') u(g)ni(f')gé(h)ni(gf)tum.(g.) (::) Et(e') ex(f) Pa(g)tre(e') na(g)tum(h.) (,) an(ixhi)te(h') ó(h)mni(g)a(f') saé(h)cu(gf)la.(g.) (::) De(g)um(f') de(h) De(g.)o,(g.) (,) lu(g)men(f') de(h) lú(g')mi(f)ne,(efee) (,) De(d)um(e') ve(g)rum(h.) de(h') De(g)o(f') ve(g)ro.(g.) (::) Gé(e')ni(f)tum,(g.) non(h') fa(g)ctum,(e.) (,) con(f')sub(d)stan(e')ti(f)á(g)lem(e') Pa(g)tri :(h.) (;) per(ixhi) quem(h') ó(h)mni(g)a(f') fa(h)cta(gf) sunt.(g.) (::) Qui(e') pro(f)pter(g) nos(h') hó(g)mi(f)nes,(e.) (,) et(d) pro(e')pter(f) no(g)stram(e') sa(f)lú(g)tem(g.) (,) de(g')scén(g)dit(f') de(h) cae(g.)lis.(g.) (::)` },
      { element: 4, gabc: String.raw`Et(d) in(e')car(f)ná(g')tus(f) est(e.) de(e) Spí(f')ri(d)tu(e') San(g)cto(h.) (;) ex(ixhi) Ma(h')rí(g)a(f') Vír(h)gi(gf)ne :(g.) (;) Et(ixhi) ho(h)mo(f') fa(h)ctus(gf) est.(g.) (::)` },
      { element: 5, gabc: String.raw`Cru(e')ci(f)fí(g)xus(e') ét(f)i(e)am(d') pro(e) no(g)bis :(h.) (;) sub(ixhi) Pón(h')ti(h)o(g) Pi(f')lá(g)to(g.) (;) pas(ixhi)sus,(h') et(g) se(f')púl(h)tus(gf) est.(g.) (::) Et(d) re(e')sur(f)ré(g)xit(e') tér(f)ti(d)a(e') di(g)e,(h.) (;) se(ixhi)cún(h')dum(g) Scri(f')ptú(g)ras.(g.) (::) Et(e') a(f)scén(g)dit(f') in(e) cae(g)lum :(h.) (;) se(ixhi)det(h') ad(h) déx(h')te(g)ram(f') Pa(g)tris.(g.) (::) Et(ef) í(g')te(g)rum(g') ven(g)tú(g')rus(g) est(g') cum(h) gló(g')ri(f)a,(efee) (,) ju(d)di(e')cá(g)re(h.) vi(ixhi)vos(h) et(f') mór(h)tu(gf)os :(g.) (;) cu(e')jus(f) re(g)gni(g') non(g) e(f')rit(h) fi(g.)nis.(g.) (::)

Et(e') in(f) Spí(g')ri(g)tum(g') San(g)ctum,(h.) Dó(g')mi(f)num,(e[ll:1]d..) (,) et(ixhi) vi(h')vi(g)fi(f')cán(g)tem :(g.) (;) qui(e') ex(f) Pa(g)tre(g') Fi(g)li(g)ó(g)que(f') pro(h)cé(g.)dit.(g.) (::) Qui(e') cum(f) Pa(g)tre(g') et(h) Fí(g')li(f)o(e.) (,) si(f)mul(e') ad(d)o(e')rá(g)tur,(h.) (,) et(ixhi) con(h)glo(h')ri(g)fi(f')cá(g)tur :(g.) (;) qui(e') lo(f)cú(g')tus(g) est(g) per(f') Pro(h)phé(g.)tas.(g.) (::)

Et(ef) u(g)nam(g.) san(g)ctam(f.) ca(h)thó(g')li(f)cam(e[ll:1]d..) (,) et(ixhi) a(h')po(h)stó(h')li(h)cam(g) Ec(f')clé(h)si(gf)am.(g.) (::)

Con(ef)fí(g')te(g)or(g') u(g)num(f') ba(h)ptí(g)sma(e.) (,) in(f) re(e')mis(d)si(e')ó(g)nem(h) pec(f')ca(h)tó(g.)rum.(g.) (::) Et(e') ex(f)spé(g)cto(e.) re(f)sur(e')re(d)cti(e')ó(g)nem(h) mor(f')tu(h)ó(g.)rum.(g.) (::) Et(ef) vi(g)tam(g') ven(g)tú(gf)ri(e') saé(ixdh'!iv)cu(h)li.(h.) (::) A(hvGFghG'FE)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'credo-2',
    titre: 'Credo II',
    origine: { type: 'gregobase', numero: 2983, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2983.gabc' },
    entete: String.raw`name: Credo II;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`CRe(g)do(e') in(f) u(d)num(e') De(g)um,(h.) (::)` },
      { element: 2, gabc: String.raw`Pa(h')trem(h) o(h')mni(g)pot(f')én(g)tem,(f.) (,) fa(e')ctó(f)rem(g') cae(g)li(f') et(h) ter(g.)rae,(g.) (,) vi(e')si(f)bí(g')li(g)um(g') ó(g)mni(f)um,(e.) et(h) in(h')vi(g)si(f)bí(gh)li(g)um.(e.) (::)

Et(e') in(f) u(g)num(g') Dó(g)mi(f)num(e.) Je(d)sum(e') Chri(g)stum,(h.) (,) Fí(h')li(h)um(h') De(h)i(h') u(g)ni(f)gé(gh)ni(g)tum.(e.) (::) Et(e') ex(f) Pa(g)tre(e') na(g)tum(h.) an(h')te(h) ó(h')mni(g)a(f) saé(gh)cu(g)la.(e.) (::) De(e')um(f) de(g') De(g)o,(g.) (,) lu(g)men(f') de(h) lú(g')mi(f)ne,(e.) (,) De(d)um(e') ve(g)rum(h.) de(h') De(g)o(f') ve(g)ro.(f.) (::) Gé(e')ni(f)tum,(g.) non(g) fa(g)ctum,(e.) (,) con(f')sub(e)stan(d')ti(e)á(g)lem(e') Pa(g)tri :(h.) (;) per(h') quem(h) ó(h')mni(g)a(f) fa(gh)cta(g) sunt.(e.) (::) Qui(e') pro(f)pter(g) nos(g') hó(g)mi(f)nes,(e.) (,) et(d) pro(e')pter(f) no(g)stram(e') sa(f)lú(g)tem(g.) (,) de(g')scén(g)dit(f') de(h) cae(g.)lis.(g.) (::)` },
      { element: 4, gabc: String.raw`Et(d) in(e')car(f)ná(g')tus(f) est(e.) de(f) Spí(e')ri(d)tu(e') San(g)cto(h.) (,) ex(h) Ma(h')rí(g)a(f) Vír(gh)gi(g)ne :(e.) (;) Et(h') ho(g)mo(f) fa(gh)ctus(g) est.(e.) (::)` },
      { element: 5, gabc: String.raw`Cru(e')ci(f)fí(g)xus(e') ét(f)i(e)am(d') pro(e) no(g)bis :(h.) (,) sub(h) Pón(h')ti(h)o(g) Pi(f')lá(g)to(f.) (,) pas(h)sus,(h') et(g) se(f)púl(gh)tus(g) est.(e.) (::) Et(d) re(e')sur(f)ré(g)xit(e') tér(f)ti(d)a(e') di(g)e,(h.) (,) se(h)cún(h')dum(g) Scri(f')ptú(g)ras.(f.) (::) Et(e') a(f)scén(g)dit(f') in(e) cae(g)lum :(h.) (;) se(h)det(h') ad(h) déx(h')te(g)ram(f') Pa(g)tris.(f.) (::) Et(e') í(f)te(g)rum(g') ven(g)tú(g')rus(g) est(g') cum(g) gló(g')ri(f)a,(e.) (,) ju(d)di(e')cá(g)re(h.) vi(h')vos(g) et(f) mór(gh)tu(g)os :(e.) (;) cu(e')jus(f) re(g)gni(g') non(h) e(g)rit(f') fi(g)nis.(f.) (::)

Et(e') in(f) Spí(g')ri(g)tum(g') San(g)ctum,(g.) Dó(g')mi(f)num,(e.) (,) et(h) vi(h')vi(g)fi(f')cán(g)tem :(f.) (:) qui(e') ex(f) Pa(g)tre(g') Fi(g)li(g)ó(g)que(f') pro(h)cé(g.)dit.(g.) (::) Qui(e') cum(f) Pa(g)tre(g') et(g) Fí(g')li(f)o(e.) (,) si(f)mul(e') ad(d)o(e')rá(g)tur,(h.) (,) et(h) con(h)glo(h')ri(g)fi(f')cá(g)tur :(f.) (:) qui(e') lo(f)cú(g')tus(g) est(g) per(f') Pro(h)phé(g.)tas.(g.) (::)

Et(e') u(f)nam(g.) san(g)ctam(g.) ca(g)thó(g')li(f)cam(e.) (,) et(h) a(h')po(h)stó(h')li(h)cam(g) Ec(f)clé(gh)si(g)am.(e.) (::)

Con(e')fí(f)te(g)or(g') u(g)num(g') ba(g)ptí(g)sma(e.) (,) in(f) re(e')mis(d)si(e')ó(g)nem(h') pec(g)ca(f')tó(g)rum.(f.) (::) Et(e') ex(f)spé(g)cto(e.) re(f)sur(e')re(d)cti(e')ó(g)nem(h') mor(g)tu(f')ó(g)rum.(f.) (::) Et(ef) vi(g)tam(e') ven(f)tú(e')ri(d) saé(ixhi)cu(h)li.(h.) (::) A(hvGFghG'FE)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'credo-3',
    titre: 'Credo III',
    origine: { type: 'gregobase', numero: 749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-749.gabc' },
    entete: String.raw`name: Credo III;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XVII. s.;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`CRe(h)do(f) in(d) u(gxg)num(f) De(fvED)um,(d.) (::)` },
      { element: 2, gabc: String.raw`Pa(gxfg)trem(f') o(h)mni(f')pot(d)én(e)tem,(d.) (;) fa(d)ctó(f')rem(gxg) cae(h')li(h) et(h') ter(i)rae,(h.) (;) vi(h')si(h)bí(i')li(i)um(k) ó(jhi)mni(i)um,(h.) (;) et(h') in(f)vi(d')si(gxg)bí(fde)li(e)um.(d.) (::)

Et(h') in(h) u(f')num(f) Dó(d')mi(d)num(e.) Je(f)sum(gxg') Chri(e)stum,(d.) (,) Fí(f')li(f)um(f') De(gxg)i(e') u(h)ni(h)gé(i')ni(i)tum.(h.) (::) Et(f') ex(e) Pa(gxg')tre(g) na(fde)tum(d.) (,) an(f')te(f) ó(h')mni(i)a(h) saé(fde)cu(e)la.(d.) (::) De(h')um(h) de(h') De(f)o,(d.) (,) lu(d)men(e') de(e) lú(f')mi(e)ne,(d.) (,) De(h)um(h') ve(i)rum(h.) de(k') De(j)o(h') ve(i)ro.(h.) (::) Gé(f')ni(f)tum,(e.) non(gxg) fa(fde)ctum,(d.) (,) con(f)sub(f')stan(h)ti(h')á(i)lem(h') Pa(gxg)tri :(h.) (;) per(i) quem(k') ó(j)mni(h')a(h) fa(i')cta(gxg) sunt.(h.) (::) Qui(h) pro(h)pter(f') nos(f) hó(h')mi(i)nes,(h.) (,) et(d) pro(d')pter(d) no(d)stram(e') sa(f)lú(gxg)tem(h.) (,) de(i)scén(j')dit(k) de(jh) cae(i)lis.(h.) (::)` },
      { element: 4, gabc: String.raw`Et(h) in(f')car(f)ná(d')tus(e) est(d.) de(f) Spí(f')ri(e)tu(f) San(hi)cto(h.) (,) ex(i') Ma(k)rí(j')a(h) Vír(i')gi(i)ne :(h.) (;) Et(d) ho(f')mo(f) fa(gxg')ctus(g) est.(h.) (::)` },
      { element: 5, gabc: String.raw`Cru(f)ci(gxeg)fí(fde)xus(d') ét(d)i(e)am(f') pro(gxg) no(hi)bis :(h.) (,) sub(h) Pón(h')ti(h)o(i') Pi(gxg)lá(h)to(f.) (,) pas(h')sus,(f) et(d') se(gxg)púl(fde)tus(e) est.(d.) (::) Et(h) re(h)sur(h')ré(i)xit(h') tér(h)ti(f')a(gxg) di(h)e,(h.) (,) se(d')cún(e)dum(f') Scri(gxg)ptú(e.)ras.(d.) (::) Et(d') a(f)scén(hi)dit(j') in(k) cae(jhi)lum :(h.) (;) se(h)det(h') ad(h) déx(f')te(f)ram(gxg) Pa(fde)tris.(d.) (::) Et(h) í(h')te(h)rum(f') ven(f)tú(d')rus(d) est(e') cum(e) gló(f')ri(e)a,(d.) (,) ju(h)di(h')cá(i)re(h') vi(k)vos(j') et(h) mór(i')tu(i)os :(h.) (;) cu(h)jus(h') re(f)gni(d') non(gxg) e(f')rit(f) fi(e.)nis.(d.) (::)

Et(k') in(k) Spí(i')ri(i)tum(k') San(h)ctum,(h.) Dó(i')mi(i)num,(h.) (,) et(d) vi(f')vi(h)fi(h')cán(i)tem :(h.) (;) qui(h') ex(gxg) Pa(h')tre(f) Fi(gxg')li(e)ó(f')que(g) pro(fd)cé(e)dit.(d.) (::) Qui(d') cum(f) Pa(h)tre(h') et(f) Fí(gxg')li(f)o(h.) (,) si(i)mul(h') ad(k)o(j')rá(i)tur,(h.) (,) et(d) con(f')glo(f)ri(h')fi(h)cá(i)tur :(h.) (;) qui(h') lo(h)cú(f')tus(f) est(d') per(gxg) Pro(fd)phé(e)tas.(d.) (::)

Et(h') u(h)nam(h.) san(f)ctam(f.) ca(d)thó(e')li(e)cam(d.) (,) et(h) a(h')po(h)stó(h')li(h)cam(i') Ec(gxg)clé(h')si(h)am.(f.) (::)

Con(h)fí(i')te(j)or(k') u(i)num(k) ba(jh)ptí(i)sma(h.) (,) in(f') re(e)mis(f')si(h)ó(gxg')nem(f) pec(e')ca(f)tó(e.)rum.(d.) (::) Et(h) ex(h')spé(f)cto(d.) re(h)sur(h')re(h)cti(h')ó(i)nem(h') mor(gxg)tu(f')ó(g)rum.(f.) (::) Et(k) vi(ji)tam(h') ven(f)tú(i')ri(h) saé(f')cu(gxg)li.(h.) (::) A(hvFDee[ll:1]d.0gxkvJHiih//fg/hd/ee[ll:1]d)men.(d.) (::)` }
    ]
  },
  {
    ancre: 'credo-4',
    titre: 'Credo IV',
    origine: { type: 'gregobase', numero: 678, livre: 'Liber Usualis, 1961', fichier: 'gregobase-678.gabc' },
    entete: String.raw`name: Credo IV;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XV. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`CRe(g)do(e') in(f) u(d)num(e') De(g)um,(h.) (::)` },
      { element: 2, gabc: String.raw`Pa(h')trem(d) o(h')mni(g)pot(f)én(evDC)tem,(d.) (;) fa(e')ctó(g)rem(h') cae(i)li(j') et(i) ter(ivHG)rae,(h.) (,) vi(i')si(j)bí(k')li(j)um(i) ó(i')mni(h)um,(g.) et(i') in(j)vi(i')si(h)bí(ih)li(g)um.(h.) (::)

Et(h') in(d) u(h')num(h) Dó(g')mi(f)num(e.) Je(d')sum(c) Chri(def)stum,(e.) (;) Fí(e')li(g)um(h') De(i)i(j') u(i)ni(h)gé(ih)ni(g)tum.(h.) (::) Et(i') ex(j) Pa(k)tre(j') na(i)tum(h.) (,) an(h')te(d) ó(h')mni(g)a(h) saé(g')cu(f)la.(e.) (::) De(d')um(c) de(e') De(g)o,(h.) (,) lu(i)men(j') de(i) lú(h')mi(g)ne,(h.) (,) De(g)um(f') ve(e)rum(d.) de(e) De(f')o(e) ve(dc)ro.(d.) (::) Gé(h')ni(g)tum,(h.) non(i) fa(ji)ctum,(h.) (,) con(g')sub(h)stan(g')ti(f)á(e')lem(d) Pa(cde)tri :(e.) (;) per(e') quem(g) ó(h')mni(d)a(g) fa(fe)cta(e) sunt.(d.) (::) Qui(h') pro(g)pter(h') nos(i) hó(j')mi(i)nes,(h.) (,) et(h') pro(h)pter(g') no(h)stram(d') sa(e)lú(f)tem(g.) (,) de(g')scén(h)dit(g') de(f) cae(evDC)lis.(d.) (::)` },
      { element: 4, gabc: String.raw`Et(k) in(j')car(k)ná(j')tus(i) est(h.) de(g) Spí(j')ri(i)tu(h') San(g)cto(h.) (;) ex(h') Ma(h)rí(g')a(h) Vír(g')gi(f)ne :(e.) (;) Et(e) ho(g')mo(e) fa(fe)ctus(e) est.(d.) (::)` },
      { element: 5, gabc: String.raw`Cru(d')ci(c)fí(dfe)xus(d') ét(f)i(g)am(h') pro(j) no(ivHG)bis :(h.) (;) sub(h) Pón(d')ti(e)o(f') Pi(g)lá(fvED)to(c.) (,) pas(f')sus,(e) et(f) se(d)púl(e[ll:1]d)tus(c) est.(d.) (::) Et(k) re(j')sur(h)ré(j')xit(k) tér(j')ti(i)a(h') di(g)e,(h.) (,) se(g')cún(h)dum(g') Scri(f)ptú(evDC)ras.(d.) (::) Et(d') a(e)scén(f)dit(g') in(f) cae(gh)lum :(h.) (;) se(h)det(i') ad(j) déx(i')te(h)ram(i) Pa(gh)tris.(h.) (::) Et(k) í(j')te(i)rum(h') ven(g)tú(f')rus(g) est(h') cum(g) gló(j')ri(i)a,(h.) (,) ju(g')di(h)cá(gvFE)re(d.) vi(c)vos(d') et(e) mór(f')tu(d)os :(e.) (;) cu(h)jus(g') re(h)gni(i') non(j) e(i')rit(h) fi(g.)nis.(h.) (::)

Et(h') in(d) Spí(e')ri(f)tum(g') San(g)ctum,(h.) Dó(g')mi(f)num,(e.) et(d) vi(e')vi(f)fi(g')cán(e)tem :(d.) (;) qui(d') ex(e) Pa(f)tre(e') Fi(f)li(d)ó(e)que(f') pro(e)cé(dc)dit.(d.) (::) Qui(h) cum(f') Pa(g)tre(h') et(i) Fí(j')li(i)o(h.) (,) si(h)mul(g') ad(h)o(j')rá(i)tur,(h.) (,) et(k) con(j')glo(i)ri(h')fi(g)cá(fg)tur :(e.) (;) qui(d') lo(c)cú(d')tus(e) est(f') per(g) Pro(e)phé(fe)tas.(d.) (::)

Et(k') u(k)nam(j.) san(i)ctam(h.) ca(h)thó(i')li(j)cam(k.) (,) et(k) a(j')po(i)stó(h')li(g)cam(h') Ec(g)clé(f)si(g)am.(e.) (::)

Con(d)fí(h')te(g)or(h') u(j)num(i') ba(h)ptí(g)sma(f.) (,) in(d') re(c)mis(d')si(f)ó(g')nem(f) pec(e')ca(f)tó(evDC)rum.(d.) (::) Et(h) ex(i')spé(j)cto(k.) re(k')sur(l)re(k')cti(j)ó(i')nem(h) mor(j')tu(i)ó(ivHG)rum.(h.) (::) Et(h) vi(gf)tam(e') ven(f)tú(e')ri(d) saé(e[ll:1]d)cu(c)li.(d.) (::) A(fg/hd./fg!hvGFE.//gvFE'DevDC)men.(d.) (::)` }
    ]
  },
  {
    ancre: 'credo-5',
    titre: 'Credo V',
    origine: { type: 'gregobase', numero: 955, livre: 'Liber Usualis, 1961', fichier: 'gregobase-955.gabc' },
    entete: String.raw`name: Credo V;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`CRe(gf)do(e) in(efg) u(gf)num(e[ll:1]d) De(efED)um,(d.) *(::)` },
      { element: 3, gabc: String.raw`<i>vel</i>() Cre(g)do(e') in(f) u(d)num(e') De(g)um,(h.) *(,)` },
      { element: 4, gabc: String.raw`Pa(ixhi)trem(h') o(h)mni(g)pot(f')én(g)tem,(e.) (;) fa(f)ctó(g)rem(g') cae(g)li(g) et(gh) ter(g.)rae,(e.) (,) vi(e')si(f)bí(g')li(g)um(g) ó(ixhi)mni(h)um,(h.) (,) et(h) in(h')vi(g)si(f')bí(g)li(gf)um.(e[ll:1]d..) (::)

Et(e') in(f) u(g)num(gh) Dó(g')mi(f)num(e.) (,) Je(e')sum(f) Chri(g)stum,(h.) (,) Fí(ixhi)li(h)um(h') De(h)i(h') u(g)ni(f)gé(g')ni(f)tum.(e.) (::) Et(e') ex(f) Pa(g)tre(ef) na(g)tum(h.) (,) an(ixhi)te(h') ó(h)mni(g)a(f') saé(g)cu(gf)la.(e[ll:1]d..) (::) De(f)um(e') de(f) De(g)o,(g.) (,) lu(g)men(g) de(gh) lú(g')mi(f)ne,(e.) (,) De(e')um(f) ve(g)rum(h.) de(h') De(g)o(f) ve(gf)ro.(e[ll:1]d..) (::) Gé(e')ni(f)tum,(g.) non(gh) fa(g.)ctum,(e.) (,) con(f)sub(f)stan(e')ti(f)á(g)lem(ef) Pa(g)tri :(h.) (,) per(ixhi) quem(h) ó(h)mni(g)a(f') fa(g)cta(gf) sunt.(e[ll:1]d..) (::) Qui(f) pro(e')pter(f) nos(gh) hó(g')mi(f)nes,(e.) (,) et(f) pro(e')pter(f) no(g')stram(g) sa(gh)lú(g.)tem(e.) (,) de(f')scén(g)dit(g') de(h) cae(gf)lis.(e[ll:1]d..) (::)` },
      { element: 6, gabc: String.raw`Et(f) in(e')car(f)ná(g')tus(g) est(g'_[oh:h]) de(g) Spí(g)ri(e')tu(f) San(g)cto(h.) (,) ex(ixhi) Ma(h')rí(g)a(f') Vír(g)gi(gf)ne :(e[ll:1]d..) (;) Et(ixhi) ho(hg)mo(f') fa(g)ctus(gf) est.(e[ll:1]d..) (::)` },
      { element: 7, gabc: String.raw`Cru(e')ci(f)fí(g)xus(g') ét(g)i(g)am(e') pro(f) no(g)bis :(h.) (,) sub(ixhi) Pón(h')ti(h)o(g) Pi(f')lá(g)to(e.) (,) pas(ixhi)sus,(h') et(g) se(f')púl(g)tus(gf) est.(e[ll:1]d..) (::) Et(f) re(e')sur(f)ré(g)xit(g') tér(g)ti(e')a(f) di(g)e,(h.) (,) se(ixhi)cún(h')dum(g) Scri(f)ptú(gf)ras.(e[ll:1]d..) (::) Et(d) a(d')scén(f)dit(e') in(f) cae(g)lum :(h.) (;) se(ixhi)det(h') ad(h) déx(h')te(g)ram(f') Pa(g)tris.(e.) (::) Et(f) í(g')te(g)rum(g') ven(g)tú(g')rus(g) est(g) cum(gh) gló(g')ri(f)a,(e.) (,) ju(e')di(f)cá(g)re(h.) vi(h')vos(g) et(f') mór(g)tu(gf)os :(e[ll:1]d..) (;) cu(e')jus(f) re(g)gni(h.) non(h') e(g)rit(f) fi(gf)nis.(e[ll:1]d..) (::)

Et(e') in(f) Spí(g')ri(g)tum(g') San(g)ctum,(g.) Dó(ixhi)mi(h)num,(h.) et(h) vi(h')vi(g)fi(f)cán(gf~)tem :(e[ll:1]d..) (;) qui(e') ex(f) Pa(g)tre(g') Fi(g)li(g)ó(g)que(g') pro(h)cé(gf)dit.(e[ll:1]d..) (::) Qui(e') cum(f) Pa(g')tre(g) et(gh) Fí(g')li(f)o(e.) (,) si(f)mul(f) ad(e')o(f)rá(g)tur,(h.) (,) et(ixhi) con(h)glo(h')ri(g)fi(f)cá(gf)tur :(e[ll:1]d..) (;) qui(e') lo(f)cú(g')tus(g) est(g') per(g) Pro(h)phé(gf)tas.(e[ll:1]d..) (::)

Et(f) u(e')nam(f) san(g)ctam(g.) ca(gh)thó(g')li(f)cam(e.) (,) et(ixhi) a(h)po(h)stó(h')li(h)cam(g) Ec(f')clé(g)si(gf)am.(e[ll:1]d..) (::)

Con(f)fí(f)te(e')or(f) u(g')num(g) ba(gh)ptí(g.)sma(e.) (,) in(f) re(f)mis(e')si(f)ó(g)nem(h') pec(g)ca(f)tó(gf)rum.(e[ll:1]d..) (::) Et(e') ex(f)spé(g)cto(g') re(g)sur(g)re(g)cti(g)ó(g)nem(h') mor(g)tu(f')ó(g)rum.(e.) (::) Et(f) vi(g)tam(e') ven(f)tú(g)ri(h.) saé(ixhi)cu(h)li.(h.) (::) A(hvGFg.f!gw!hvG'FE)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'credo-6',
    titre: 'Credo VI',
    origine: { type: 'gregobase', numero: 2934, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2934.gabc' },
    entete: String.raw`name: Credo VI;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`CRe(gf)do(e) in(fg) u(gf)num(e[ll:1]d) De(ixdh!iv)um,(h.) *(::)` },
      { element: 3, gabc: String.raw`<i>ve{l}</i>() Cre(g)do(e') in(f) u(d)num(e') <nlba>De(g)um</nlba>(h.) (,)` },
      { element: 4, gabc: String.raw`* Pa(ixhi)trem(h') o(h)mni(h')pot(h)én(ghGF)tem,(efED.) (;) fa(ef)ctó(gf)rem(ef) cae(gf)li(e_[oh:h][ll:1]d_[oh:h]) et(dh) ter(ghGF)rae,(efED.) (,) vi(d)si(ef)bí(g')li(f)um(ef) ó(g')mni(f)um,(e_[uh:l]f) (,) et(dh) in(h')vi(h)si(h)bí(gh)li(gf)um.(efED.) (::) 
Et(d) in(ef) u(gf)num(ef) Dó(g')mi(f)num(e_[uh:l]f) Je(d)sum(ef) Chri(gf)stum,(e_[oh:h][ll:1]d_[oh:h]) (,) Fí(dh)li(h)um(h') De(h)i(h') u(h)ni(h)gé(gh)ni(gf)tum.(efED.) (::) Et(d) ex(ef) Pa(gf)tre(ef) na(gf)tum(e_[oh:h][ll:1]d_[oh:h]) (,) an(dh)te(h') ó(h)mni(h)a(h) saé(gh)cu(gf)la.(efED.) (::) De(fvED)um(e') de(f) De(gf)o,(ef) lu(gf)men(e') de(f) lú(g')mi(f)ne,(e_[uh:l]f) (,) De(d)um(ef) ve(gf)rum(e_[oh:h][ll:1]d_[oh:h]) de(dh) De(h)o(h) ve(ghGF)ro.(efED.) (::) Gé(f')ni(d)tum,(e') non(f) fa(gf)ctum,(e.) con(f)sub(d)stan(e')ti(f)á(gf)lem(ef) Pa(gf)tri :(e_[oh:h][ll:1]d) (,) per(dh) quem(h') ó(h)mni(h)a(h) fa(gh)cta(gf) sunt.(efED.) (::) Qui(fvED) pro(e')pter(f) nos(g') hó(g)mi(f)nes,(e.) (,) et(d) pro(e')pter(f) no(gf)stram(e') sa(f)lú(gf)tem(e_[oh:h][ll:1]d_[oh:h]) (,) de(dh)scén(h)dit(h') de(h) cae(ghGF)lis.(efED.) (::)` },
      { element: 6, gabc: String.raw`Et(fvED) in(e')car(f)ná(g')tus(f) est(e') de(f) Spí(g')ri(f)tu(ef) San(gf)cto(e_[oh:h][ll:1]d_[oh:h]) (,) ex(dh) Ma(h)rí(h')a(h) Vír(gh)gi(gf)ne :(efED.) (;) Et([oh:+2.8mm{]dh_) ho(h'_)mo(h_) fa(gh_)ctus(gf__) est.(efE__D._3[oh}]) (::)` },
      { element: 7, gabc: String.raw`Cru(d)ci(ef)fí(gf)xus(ef) ét(g')i(f)am(e') pro(f) no(gf)bis :(e.) (,) sub(f) Pón(g')ti(f)o(e') Pi(f)lá(gf)to(e_[oh:h][ll:1]d_[oh:h]) (,) pas(dh)sus,(h') et(h) se(h)púl(gh)tus(gf) est.(efED.) (::) Et(fvED) re(e')sur(f)ré(gf)xit(e_[oh:h][ll:1]d_[oh:h]) tér(dh)ti(h)a(h') di(h)e,(h.) (,) se(h')cún(h)dum(h') Scri(h)ptú(ghGF)ras.(efED.) (::) Et(d) a(ef)scén(gf)dit(e') in(f) cae(gf)lum :(e_[oh:h][ll:1]d_[oh:h]) (,) se(dh)det(h') ad(h) déx(h')te(h)ram(h) Pa(ghGF)tris.(efED.) (::) Et(ef) í(g')te(f)rum(e') ven(f)tú(g')rus(f) est(e') cum(f) gló(g')ri(f)a(e_[uh:l]f) (,) ju(d)di(ef)cá(gf)re(e_[uh:l]f) vi(dh)vos(h') et(h) mór(gh)tu(gf)os :(efED.) (;) cu(d)jus(ef) re(gf)gni(e_[oh:h][ll:1]d_[oh:h]) non(dh) e(h)rit(h) fi(ghGF)nis.(efED.) (::) 
Et(d) in(ef) Spí(g')ri(f)tum(ef) San(gf~)ctum,(ef) Dó(g')mi(f)num,(e_[uh:l]f) (,) et(dh) vi(h)vi(h')fi(h)cán(ghGF)tem :(efED.) (;) qui(d) ex(ef) Pa(gf)tre(e_[uh:l]f) Fi(d)li(ef)ó(gf)que(e_[uh:l]f) pro(dh)cé(ghGF)dit.(efED.) (::) Qui(d) cum(ef) Pa(gf)tre(e') et(f) Fí(g')li(f)o(e.) si(f)mul(d) ad(e')o(f)rá(gf)tur,(e_[oh:h][ll:1]d_[oh:h]) (,) et(dh) con(h)glo(h')ri(h)fi(h)cá(ghGF)tur :(efED.) (;) qui(d) lo(ef)cú(g')tus(f) est(e_[uh:l]f) per(dh) Pro(h)phé(ghGF)tas.(efED.) (::) 
Et(ef) u(gf)nam(ef) san(gf)ctam(e') ca(f)thó(g')li(f)cam(e_[oh:h][ll:1]d_[oh:h]) (,) et(dh) a(h)po(h)stó(h')li(h)cam(h') Ec(h)clé(gh)si(gf)am.(efED.) (::) 
Con(ef)fí(g')te(f)or(ef) u(gf)num(e') ba(f)ptí(gf)sma(e.) in(f) re(d)mis(e')si(f)ó(gf)nem(e_[oh:h][ll:1]d_[oh:h]) pec(dh)ca(h)tó(ghGF)rum.(efED.) (::) Et(d) ex(ef)spé(gf)cto(e.) re(f)sur(d)re(e')cti(f)ó(gf)nem(e_[oh:h][ll:1]d_[oh:h]) mor(dh)tu(h)ó(ghGF)rum.(efED.) (::) Et(ef) vi(gf)tam(e') ven(f)tú(g)ri(e') saé(f)cu(e)li.(d.) 
(::) A(dh)men.(hggf!gwhggvFE.) (::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-1',
    titre: 'Kyrie ad libitum I (Clemens Rector)',
    origine: { type: 'gregobase', numero: 2993, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2993.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) I. - Clemens Rector;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(ixfg!hi)ri(h)e(hv.//ghFD.1) <clear>*(,) (ixfg!hih.ghFD.1) e(fvED'd)lé(c')i(d)son.(d.) (::) 
Ký(dc)ri(dv[ll:1]/CA')e(cdd cf//egFE.) (,) e(de[ll:1]/C'A)lé(cc)i(d)son.(d.) (::) 
Ký(ixfg!hi)ri(h)e(hv.//ghFD.1) (,) (ixfg!hih.ghFD.1) e(fvED'd)lé(c')i(d)son.(d.) (::) 

Chri(hih)ste(hgkkkh.//ijh'/igh.) (,) e(gjI'GhhvGF'ED'd)lé(c')i(d)son.(d.) (::) 
Chri(dc)ste(dv[ll:1]/CA'cdd cf//egFE.) (,) e(de[ll:1]/C'A)lé(cc)i(d)son.(d.) (::) 
Chri(hih)ste(hgkkkh.//ijh'/igh.) (,) e(gjI'GhhvGF'ED'd)lé(c')i(d)son.(d.) (::) 

Ký(dc/[1]{/[-4]ix}fg!hi)ri(h)e(hv.//ghFD'cdd) (,) (dc/[1]{/[-4]ix}fg!hih.ghFD.1//hhg/hhf/ghFD.1) (,) (fvEDC.e[ll:1]d/fgFE.) e(de[ll:1]/C'A)lé(cc)i(d)son.(d.) (::) 
Ký(d!ew!fvED'd)ri(cd)e(dv.cf//egFE.) (,) e(de[ll:1]/C'A)lé(cc)i(d)son.(d.) (::) 
Ký(dc/[1]{/[-4]ix}fg!hi)ri(h)e(hv.//ghFD'cdd) <clear>*(,) (dc/[1]{/[-4]ix}fg!hih.//ghFD'cdd) <clear>*(,) (hhg/hhf/ghFD.1) <clear>*(,) (hhg/hhf/ghFD.1) <clear>**(,) (fvEDC.e[ll:1]d/fgFE.) e(de[ll:1]/C'A)lé(cc)i(d)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-2',
    titre: 'Kyrie ad libitum II (Summe Deus)',
    origine: { type: 'gregobase', numero: 2021, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2021.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) II. - Summe Deus;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(dh)ri(h)e(jvHGhv.//fgFDC.) <clear>*(,) e(fgf)lé(g')i(h)son.(h.) (::)
Ký(hj)ri(jk)e(kjk.ixhi/ghf.1) (,) e(hjIG'F)lé(g')i(h)son.(h.) (::)
Ký(dh)ri(h)e(jvHGhv.//fgFDC.) (,) e(fgf)lé(g')i(h)son.(h.) (::)
Chri(hj)ste(jkkjk.ixhiGF.) (,) e(hjIG'F)lé(g')i(h)son.(h.) (::)
Chri(h)ste(jk!mvmjjvIG.) e(kvJIG'F)lé(g')i(h)son.(h.) (::)
Chri(hj)ste(jkkjk.ixhiGF.) (,) e(hjIG'F)lé(g')i(h)son.(h.) (::)
Ký(hg)ri(f')e(gffvEDfg!hvhd.) e(fgf/gh!jvIG'F)lé(g')i(h)son.(h.) (::)
Ký(h')ri(j)e(kvJIkvJIGh.) (,) e(kvJIG'F)lé(g')i(h)son.(h.) (::)
Ký(hg)ri(f')e(gffvEDfg!hvhd.) <clear>*(,) (hvGF'gffvEDfg!hvhd.) <clear>**(,) e(fgf/gh!jvIG'F)lé(g')i(h)son.(h.) (::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-3',
    titre: 'Kyrie ad libitum III (Rector cosmi pie)',
    origine: { type: 'gregobase', numero: 2237, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2237.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) III / III A;
office-part: Kyriale;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'f3',
    pieces: [
      { element: 1, gabc: String.raw`KY(f)ri(fe)e(eef.) ~~*() (fhG'FE.) (,) e(giHF'E)lé(g')i(g)son.(f.) (::) 
Ký(f)ri(fe)e(effc.) e(bc!evec)lé(e')i(f)son.(f.) (::) 
Ký(f)ri(fe)e(eef. fhG'FE.) (,) e(giHF'E)lé(g')i(g)son.(f.) (::) 
Chri(f!gwh)ste(hg/hjihhe.) (,) e(giHF'E)lé(g')i(g)son.(f.) (::) 
Chri(f)ste(fvEC) e(efe/fhg)lé(e')i(f)son.(f.) (::) 
Chri(f!gwh)ste(hg/hjihhe.) (,) e(giHF'E)lé(g')i(g)son.(f.) (::) 
Ký(fj)ri(ji)e(ijjh.) (,) e(jjihhf)lé(ef)i(g)son.(f.) (::) 
Ký(f)ri(fe)e(i.) e(h!iw!jvIHiif)lé(ef)i(g)son.(f.) (::) 
Ký(fj)ri(ji)e(ijjh.) (,) (jjvIHiih//fhG'Ef.) <clear>*(;) (efg!hi!jvjh.) (,) e(jjihhf)lé(ef)i(g)son.(f.) (::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-4',
    titre: 'Kyrie ad libitum IV (Kýrie altíssime)',
    origine: { type: 'gregobase', numero: 2254, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2254.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) IV. - Kyrie altissime;
office-part: Kyriale;
mode: 5;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`KY(d)ri(fh)e(hf/hiih) *{ }(jvIH'if.) e(gxhvG'FE'fd)lé(efe')i(e)son.(d.) (::) 
Ký(d)ri(ef)e(gxfegvFD.1) e(gxd'!fh!ivvHF'E//gvFE'fd)lé(efe')i(e)son.(d.) (::) 
Ký(d)ri(fh)e(hf/hiih//jvIH'if.) e(gxhvG'FE'fd)lé(efe')i(e)son.(d.) (::) 
Chri(h)ste(gxhiH'GhvGFE'fgh.ivHGh.) (,) e(ijIH'h)lé(gxg')i(h)son.(h.) (::) 
Chri(h)ste(gxf.hvG'FE'fd.) (,) e(gxd'!fh!ivvHF'E//gvFE'fd)lé(efe')i(e)son.(d.) (::) 
Chri(h)ste(gxhiH'GhvGFE'fgh.ivHGh.) (,) e(ijIH'h)lé(gxg')i(h)son.(h.) (::) 
Ký(hih)ri(gxgh)e(h./kj/klKJ'IH.0ijh//fghih.) (,) e(gxfhG'FE'fd)lé(efe')i(e)son.(d.) (::) 
Ký(kj)ri(kl)e(lvKJ'IH.) (,) e(gxijhhg//ikJ'IH'h)lé(g')i(h)son.(h.) (::) 
Ký(hih)ri(gxgh)e(h./kj/klKJ'IH.ijh//fghih.0) <clear>*(;) (gxkj/klKJ'IH.ijh//fghih.0) <clear>**(,) e(gxfhG'FE'fd)lé(efe')i(e)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-5',
    titre: 'Kyrie ad libitum V (Cónditor Kýrie ómnium)',
    origine: { type: 'gregobase', numero: 2261, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2261.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) V / I B;
office-part: Kyriale;
mode: 7;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`KY(efe)ri(de)e(ev.df!hvGF.) <clear>*(,) (hiH'GE.) e(fvED)lé(f')i(f)son.(e.) (::) 
Ký(bc)ri(de)e(efEDf.) (,) e(fhhvGFE'e)lé(d')i(e)son.(e.) (::) 
Ký(efe)ri(de)e(ev.df!hvGF.) (,) (hiH'GE.) e(fvED)lé(f')i(f)son.(e.) (::) 
Chri(iji)ste(hvvGF.) (,) (fi!jvIH'hvGE.) e(fvED)lé(f')i(f)son.(e.) (::) 
Chri(bc!de)ste(efEDf.) (,) e(fhhvGFE'e)lé(d')i(e)son.(e.) (::) 
Chri(iji)ste(hvvGF.) (,) (fi!jvIH'hvGE.) e(fvED)lé(f')i(f)son.(e.) (::) 
Ký(iji)ri(hi)e(iv.hj!kvJI.) e(jvIH)lé(jk)i(i)son.(i.) (::) 
Ký(iji)ri(hhg)e(f.) (,) (fi!jvIH'hvGE.) e(fvED)lé(f')i(f)son.(e.) (::) 
Ký(iji)ri(hi)e(iv.hj!kvJI.jvIHjki.) <clear>*(,) (ijIHii//hj!kvJI.jvIHjki.) <clear>**(,) (ijIH'hvGF'f//ijIH'GE.) e(fvED)lé(f')i(f)son.(e.) (::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-6',
    titre: 'Kyrie ad libitum VI (Te Christe Rex súpplices)',
    origine: { type: 'gregobase', numero: 2269, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2269.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) VI;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(g!hw!ij)ri(ih)e(hi/jiig) *{ }(hvGEfvEDe.) (,) e(ghjH'GF)lé(g')i(g)son.(e.) (::) 
Ký(c!dw!ef)ri(e[ll:1]d)e(de/fe/!e[ll:1]d//evDCdee) (,) e(c!dw!efee[ll:1]d//evDC)lé(d')i(e)son.(e.) (::) 
Ký(g!hw!ij)ri(ih)e(hi/jiig//hvGEfvEDe.) (,) e(ghjH'GF)lé(g')i(g)son.(e.) (::) 
Chri(j_[hl:1]k_[hl:1]j_[hl:1])ste(ihj./hjigfh.) (,) e(hjI'HG'h)lé(e)i(f)son.(g.) (::) 
Chri(ghe)ste(fgg ghe/fgg) (,) e(dggvF'ED)lé(e')i(f)son.(g.) (::) 
Chri(j_[hl:1]k_[hl:1]j_[hl:1])ste(ihj./hjigfh.) (,) e(hjI'HG'h)lé(e')i(f)son.(g.) (z0::c3) 
Ký([oll:0{1]i.j!kwll)ri(j)e(lv[oll:}]/KJ.) e(ikJI'jh)lé(j')i(i)son.(i.) (::) 
Ký(iij)ri(ih)e(hv.fhG'E) e(fdf)lé(fg)i(e)son.(e.) (::) 
Ký([oll:0{1]i.j!kwll)ri(j)e(lv[oll:}]/KJ.ikJI'jh/jji.) <clear>*(,) ([oll:0{1]i.j!kwllvKJ//lv[oll:}]/KJI'kvJI'jh/jji.) <clear>**(,) (i_[oh:h]h/ijIH.fhG'E) e(fdf)lé(fg)i(e)son.(e.) (::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-7',
    titre: 'Kyrie ad libitum VII (Splendor ætérne)',
    origine: { type: 'gregobase', numero: 2363, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2363.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) VII. - Splendor aeterne;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(d')ri(d)e(dcca/cd.) <clear>*() e(dg/hffvED'C)lé(ef)i(d)son.(d.) <i>iij.</i>(::) 
Chri(h)ste(ghGF.gefED.) (,) e(ce!gvgefvED'e[ll:1]dd)lé(cd!ev)i(e)son.(d.) <i>iij.</i>(::) 
Ký(h')ri(h)e(hg/jkJ'IHjjh.) (,) e(ivHG'E)lé(gh!iv)i(i)son.(h.) <i>ij.</i>(::) 
Ký(h')ri(h)e(hg/jkJ'IHjjh.ivHG'Egh!ivih.0) <clear>*(;) (jkJ'IHjjh.ivHG'Eghh) (,) (hiHG'hvGEe[ll:1]d.0) <clear>**(,) e(ce!gvgefvED'e[ll:1]dd)lé(cd!ev)i(e)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-8',
    titre: 'Kyrie ad libitum VIII (Firmátor sancte)',
    origine: { type: 'gregobase', numero: 2468, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2468.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) VIII. - Firmator sancte;
office-part: Kyriale;
mode: 6;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(f)ri(df)e(ixf./gh!ivHGF') () * e(f)lé(d')i(e)son.(f.) <i>iij.</i>(::) 
Chri(fj)ste(ixjvIHij/kjjhivHGF') e(f)lé(d')i(e)son.(f.) <i>iij.</i>(::) 
Ký(fj)ri(j)e(kj//mvLKJ.ixij/kjjhivHGF') e(f)lé(d')i(e)son.(f.) <i>ij.</i>(::) 
Ký(fj)ri(j)e(kj//mvLKJ.ixij/kjjh.) <clear>*(,) (ixji/jkjjhivHGF') e(f)lé(d')i(e)son.(f.) (::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-9',
    titre: 'Kyrie ad libitum IX (O Pater excélse)',
    origine: { type: 'gregobase', numero: 2599, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2599.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) IX. - O Pater excelse;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`KY(e')ri(e)e(evDB'd/efe.) <clear>*(,) (ehhvGE) e(fe)lé(d')i(e)son.(e.) <i>iij.</i>(::) 
Chri(f)ste(ehGE'edf.) (,) (fhhvGF'E) e(fgeevDC)lé(d')i(e)son.(e.) <i>iij.</i>(::) 
Ký(ei)ri(hi)e(iv.kiihj.klJ'IkvJI.) <clear>*(,) e(ihhvGF'E)lé(fgf')i(f)son.(e.) <i>iij.</i>(::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-10',
    titre: 'Kyrie ad libitum X (Orbis factor)',
    origine: { type: 'gregobase', numero: 2604, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2604.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) X;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(ixhi)ri(hg)e(hd..) <clear>*(,) e(fhGE'D)lé(c')i(d)son.(d.) <i>iij.</i>(::) 
Chri(hg)ste(kv.jkJH'Gh.) (,) e(hgfvED)lé(c')i(d)son.(d.) <i>iij.</i>(::) 
Ký(h')ri(g)e(hghd.) (,) e(fhGE'D)lé(c')i(d)son.(d.) <i>ij.</i>(::) 
Ký(dfd)ri(cd)e(d.gvvF'ED.) <clear>*(,) e(ce!fvED)lé(c')i(d)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'kyrie-ad-libitum-11',
    titre: 'Kyrie ad libitum XI (Kýrie Salve)',
    origine: { type: 'gregobase', numero: 2614, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2614.gabc' },
    entete: String.raw`name: Kyrie (ad lib.) XI. - Kyrie Salve;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X. s.;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`KY(c)ri(df)e(evDCdfe.) <clear>*(,) e(fgF'ED)lé(ef)i(d)son.(d.) <i>iij.</i>(::) 
Chri(dhGFE'e)ste(d.) (,) e(fgF'EDevDC)lé(ef)i(d)son.(d.) <i>iij.</i>(::) 
Ký(h)ri(gh)e(h./jkJ'IHjjh.) (,) e(hvGF'ED)lé(ef)i(d)son.(d.) <i>ij.</i>(::) 
Ký(h)ri(gh)e(h./jkJ'IHjjh.) <clear>*(,) (hghh//jkJ'IHjjh.) <clear>**(,) e(hvGF'ED)lé(ef)i(d)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'gloria-ad-libitum-1',
    titre: 'Gloria ad libitum I',
    origine: { type: 'gregobase', numero: 2659, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2659.gabc' },
    entete: String.raw`name: Gloria (ad lib.) I.;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c3',
    pieces: [
      { element: 2, gabc: String.raw`GLó(e)ri(ce)a(e') in(e) ex(fg)cél(hvFE'ef~)sis(e) De(cde)o.(e.) (::)
Et(e') in(h) ter(ghi~)ra(i') pax(i) ho(hg)mí(hi)ni(hg)bus(g.) (,) bo(hi)nae(ivHG) vo(fe)lun(fh)tá(e.)tis.(e.) (::)
Lau(bce~)dá(f')mus(c) te.(bce.) (::)
Be(e')ne(g)dí(hiH'GF'E)ci(fhf')mus(f) te.(e.) (::)
Ad(f')o(b)rá(cde)mus(fe) te.(cde.) (::)
Glo(d)ri(fhG'F)fi(efb)cá(cde)mus(fe) te.(cde.) (::)
Grá(ehg)ti(hi)as(i) á(ji)gi(h')mus(g) ti(hi)bi(i.) (;) pro(i')pter(e) ma(fh)gnam(e[ll:1]d~) gló(bd)ri(c)am(de~) tu(e.)am.(e.) (::)
Dó(h')mi(g)ne(f) De(hi)us,(i.) (,) Rex(ji) cae(hg)lé(hi)stis,(e.) (;) De(f)us(h') Pa(i)ter(hvGE) o(fhee)mní(b)pot(de)ens.(e.) (::)
Dó(i')mi(h)ne(i') Fi(i)li(h') u(i)ni(k')gé(l)ni(kj)te(h.) (,) Je(hg)su(fh) Chri(e.)ste.(e.) (::)
Dó(i')mi(h)ne(i') De(i)us,(i.) (,) A(i')gnus(l[oll:1{1]) De(kl)i,(l.) (,0) Fí(m')li(l)us(kl) Pa([oll:}]l.)tris.(h.) (::)
Qui(i') tol(k)lis(l') pec(i)cá(hi)ta(f) mun(hi~)di,(i.) (;) mi(efg)se(fh)ré(e)re(dv[ll:1]/CB) no(de)bis.(e.) (::)
Qui(i') tol(k)lis(l') pec(i)cá(hi)ta(f) mun(hi~)di,(i.) (;) <nlba>sús(il[oll:1{1]!mv)ci(l)pe(l') de(l)pre(k')ca([oll:}]l)ti(hg)ó(f)nem</nlba>(hi~) no(i.)stram.(i.) (::)
Qui(ef) se(e)des(dv[ll:1]/CB') ad(e) déx(fhg)te(f')ram(e) Pa(hi)tris,(i.) (;) mi(efg)se(fh)ré(e)re(dv[ll:1]/CB) no(de)bis.(e.) (::)
Quó(h')ni(g)am(f) tu(hi) so(kj)lus(i) san(hi~)ctus.(i.) (::)
Tu(ei) so(h')lus(k) Dó(ji)mi(hi)nus.(i.) (::)
Tu(il[oll:1{1]) so(k')lus(l) Al([oll:}]ml)tís(k')si(j)mus,(i.) (,) Je(hg)su(fh) Chri(e.)ste.(e.) (::)
Cum(b) San(de~)cto(e) Spí(ehg)ri(hih)tu,(i.) (,) in(ij) gló(i)ri(hg)a(fe) De(fh)i(fe) Pa(cde)tris.(dv[ll:1]/CB.) (::)
A(ef!hvGF'he.cd/efe)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'gloria-ad-libitum-2',
    titre: 'Gloria ad libitum II',
    origine: { type: 'gregobase', numero: 2685, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2685.gabc' },
    entete: String.raw`name: Gloria (ad lib.) II.;
office-part: Kyriale;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'f3',
    pieces: [
      { element: 2, gabc: String.raw`GLó(c)ri(ef)a(f') in(g) ex(fe)cél(eg)sis(g) De(f_[oh:h]g_[oh:h]f_[oh:h])o.(f.) (::) Et(b) in(c') ter(d)ra(ef) pax(fe) ho(f')mí(g)ni(ef)bus(f.) (,) bo(f)nae(fe) vo(fg)lun(g)tá(f_[oh:h]g_[oh:h]f_[oh:h])tis.(f.) (::) Lau(fe~)dá(eg)mus(ghG'F) te.(f_[oh:h]g_[oh:h]f._[oh:h]) (::) Be(f')ne(f)dí(fe)ci(eg)mus(ghG'F) te.(f_[oh:h]g_[oh:h]f._[oh:h]) (::) Ad(f)o(fe)rá(eg)mus(ghG'F) te.(f_[oh:h]g_[oh:h]f._[oh:h]) (::) Glo(f')ri(g)fi(hi)cá(h)mus(hvGF'g) te.(efg!hvGFgfghhg.) (::) Grá(g)ti(gf)as(ef!gvgf) á(g)gi(fg)mus(fe) ti(efg!hvGF)bi(f./gfghhg.) (;) pro(g)pter(ij) ma(j)gnam(ivH~G~) gló(ghi)ri(hg)am(fg) tu(efg!hvGF)am.(fg!hvhg.) (::) Dó(g)mi(gi)ne(h) De(hg)us,(f_e) (,) Rex(f') cae(h)lé(fg)stis,(ghhg.) (;) De(g)us(fe) Pa(fgf)ter(f.) o(ghi)mní(h)pot(hg)ens.(fg!hvhg.) (::) Dó(g')mi(i)ne(j') Fi(j)li(i') u(h)ni(g')gé(f)ni(gh)te(g.) (,) Je(fe)su(fg) Chri(f)ste.(fg/hihhg.) (::) Dó(g)mi(gi)ne(h) De(hg)us,(f_e) (,) A(f')gnus(h) De(fg)i,(ghhg.) (;) Fí(fe)li(fg)us(g) Pa(f_[oh:h]g_[oh:h]f_[oh:h])tris.(f.) (::) Qui(f) tol(efg)lis(f.) pec(fe)cá(fg)ta(g) mun(fg)di,(fg/hihhg.) (;) mi(g)se(fe)ré(fg)re(g) no(f_[oh:h]g_[oh:h]f_[oh:h])bis.(f.) (::) Qui(f) tol(efg)lis(f.) pec(fe)cá(fg)ta(g) mun(fg)di,(fg/hihhg.) (;) sús(g')ci(i)pe(j') de(j)pre(i')ca(h)ti(g')ó(f)nem(gh) no(f.)stram.(f.) (::) Qui(efg!hvGFE'fggf.0) se(g)des(gi) ad(h) déx(hg)te(fg)ram(fe) Pa(fg)tris,(f.) (;) mi(f)se(fe)ré(fg)re(g) no(f_[oh:h]g_[oh:h]f_[oh:h])bis.(f.) (::) Quó(e)ni(fg)am(g) tu(fe) so(f')lus(h) san(fg~)ctus.(g.) (::) Tu(f) so(g')lus(f) Dó(gf)mi(ef)nus.(f.) (::) Tu(f) so(g')lus(h) Al(gf~)tís(gf)si(ef)mus,(fg/hihhg.) (;) Je(fe)su(fg) Chri(f)ste.(fg/hihhg.) (::) Cum(g) San(ef!gh)cto(g') Spí(h)ri(fg)tu,(fe..) (;) in(e) gló(fg)ri(g')a(g) De(hvGF'E)i(e) Pa(f_[oh:h]g_[oh:h]f_[oh:h])tris.(f.) (::) A(fi!jvIH'G)men.(giG'FE'fggf.0) (::)` }
    ]
  },
  {
    ancre: 'gloria-ad-libitum-3',
    titre: 'Gloria ad libitum III',
    origine: { type: 'gregobase', numero: 2707, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2707.gabc' },
    entete: String.raw`name: Gloria (ad lib.) III / III B;
office-part: Kyriale;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: X-XI. s.;`,
    cle: 'f3',
    pieces: [
      { element: 2, gabc: String.raw`GLó(fg)ri(gf)a(ef) in(hg) ex(hi)cél(ivH~'G~)sis(fg) De(e_[uh:l]f)o.(f.) (::) Et(f) in(f!gwh) ter(g_[oh:h]f~)ra(f.) pax(giH'G) ho(hi)mí(gh)ni(gf)bus(f.) (,) bo(f)nae(feec) vo(e[ll:1]d)lun(ef~)tá(fv.ef!hvGF'Ef)tis.(f.) (::) Lau(fi~)dá(i)mus(hg) te.(f./[-0.5]iihivHGF'ghffef.) (::) Be(f)ne(fi)dí(iji')ci(h)mus(hg) te.(f./[-0.5]iihivHGF'ghffef.) (::) Ad(e)o(fg)rá(gfh)mus(gf) te.(f./[-0.5]iihivHGF'ghffef.) (::) Glo(ef)ri(e)fi(fg)cá(gfh)mus(gf) te.(f./[-0.5]iihivHGF'ghffef.) (::) Grá(fg)ti(gf)as(ef) á(g_0[uh:l]hi)gi(hg)mus(fgF'E) ti(fg)bi(g.) (;) pro(gfh)pter(fgF'E) ma(fg~)gnam(g.) gló(gfh)ri(hg)am(gf~) tu(ef!gvgf)am.(f.) (::) Dó(fg)mi(gf)ne(fg!hi) De(gh)us,(gf..) (,) Rex(fh) cae(fe)lé(fg)stis,(g.) (;) De(gfhhg)us(g.) Pa(gvFEfg)ter(f.) (` + '`' + String.raw`) o(fe~)mní(ffvEC.ef/gf)pot(ef)ens.(f.) (::) Dó(kxfjji/jkJI'ivHG)mi(fg)ne(g.) (,) Fi(iji)li(hvGF) u(g')ni(i)gé(g')ni(f)te(giG'Fg.) (,) Je(gf)su(hg) Chri(ef!gvgf)ste.(f.) (::) Dó(kxfjji/jkJ'IivHG)mi(fg)ne(g) De(ef)us,(f.) (,) A(h)gnus(hg) De(fg)i,(g.) (,) Fí(iji)li(hvGF)us(giG'Fg) Pa(e_[uh:l]f)tris.(f.) (::) Qui(h) tol(g_[oh:h]f~)lis(f') pec(g)cá(ijI'H)ta(gf) mun(i_[oh:h]h)di,(fg..) (;) mi(e)se(ef)ré(f_e)re(ghg) no(f.)bis.(f.) (::) Qui(h) tol(g_[oh:h]f~)lis(f') pec(g)cá(ijI'H)ta(gf) mun(i_[oh:h]h)di,(fg..) (;) sús(e)ci(ef)pe(fgFE.) (,) de(g)pre(fe)ca(f)ti(hg)ó(hi!jvIG'F)nem(hg~) no(e_[uh:l]f)stram.(f.) (::) Qui(h) se(gvFEfg)des(f.) (` + '`' + String.raw`) ad(g') déx(i)te(ij)ram(kxj_i/jkJI'ivHG) Pa(fg)tris,(g.) (;) mi(e)se(ef)ré(f_e)re(ghg) no(f.)bis.(f.) (::) Quó(fg)ni(gf)am(ef) tu(g') so(h)lus(fe) san(fg)ctus.(f.) (::) Tu(h') so(i)lus(hvGF'g) Dó(e)mi(ef)nus.(f.) (::) Tu(g') so(i)lus(kxj_i/jkJ'Ij.) Al(fg!hi)tís(ivHG)si(fg)mus,(g.) (,) Je(gf)su(hg) Chri(ef!gvgf)ste.(f.) (::) Cum(h) San(gvFEfg)cto(f.) Spí(h_givGFh_f)ri(ef)tu,(f.) (;) in(fe~) gló(ffvEC./[-0.5]ef/gf)ri(ef)a(f.) (,) De(e')i(g) Pa(kxiv.jkJI'ivH'GEf.hvGFgvFEf.)(` + '`' + String.raw`)(eg!ijIG'h)tris.(gf..) (::) A(ffvEC./[-0.5]ef/gf)men.(ef..) (::)` }
    ]
  },
  {
    ancre: 'gloria-ad-libitum-4',
    titre: 'Gloria ad libitum IV',
    origine: { type: 'gregobase', numero: 2749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2749.gabc' },
    entete: String.raw`name: Gloria (Ambrosian);
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XII. s.;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`GLó(h)ri(h)a(h) in(h) ex(h)cél(h)sis(h) De(h.)o.(g.) (::) Et(g) in(g) ter(h)ra(h) pax(h) ho(h)mí(i')ni(h)bus(h.) bo(h)nae(h) vo(h)lun(h)tá(h.)tis.(g.) (::) Lau(h)dá(h')mus(h) te.(g.) (::) Be(h)ne(h)dí(h')ci(h)mus(h) te.(g.) (::) Ad(h)o(h)rá(h')mus(h) te.(g.) (::) Glo(h)ri(h)fi(h)cá(h')mus(h) te.(g.) (::) Grá(g)ti(g)as(g') á(g)gi(g)mus(g') ti(g)bi(ivHGjjkJI'j//hiHG.) (,) pro(h)pter(h) ma(h)gnam(h) gló(i)ri(h)am(h) tu(h.)am.(g.) (::) Dó(h)mi(h)ne(h) De(h)us,(g.) Rex(h) cae(h)lé(h)stis,(g.) (,) De(h)us(h) Pa(h)ter(h) o(h)mní(h')pot(h)ens.(g.) (::) Dó(h)mi(h)ne(h) Fi(h)li(h) u(h)ni(h)gé(h')ni(h)te(g.) Je(i)su(i') Chri(j)ste.(hiH'GjjkJI'j//hiHG.) (::) Dó(h)mi(h)ne(h) De(h)us,(g.) A(h)gnus(h) De(h)i,(g.) Fí(h)li(h)us(h) Pa(h.)tris.(g.) (::) Qui(h) tol(h)lis(h) pec(h)cá(i)ta(h') mun(g)di,(ivHGjjkJI'j//hiHG.) (,) mi(h)se(h)ré(h)re(h) no(h.)bis.(g.) (::) Qui(h) tol(h)lis(h) pec(h)cá(i)ta(h') mun(g)di,(ivHGjjkJI'j//hiHG.) (,) sús(h)ci(h)pe(h) de(h)pre(h)ca(h)ti(h)ó(h)nem(h) no(h.)stram.(g.) (::) Qui(g) se(h)des(h) ad(h) déx(h)te(h)ram(h) Pa(h)tris,(g.) mi(h)se(h)ré(h)re(h) no(h.)bis.(g.) (::) Quó(h)ni(h)am(h) tu(h) so(h)lus(h) san(h.)ctus.(g.) (::) Tu(h) so(h)lus(h) Dó(h')mi(h)nus.(g.) (::) Tu(h) so(h)lus(h) Al(h)tís(h')si(h)mus,(g.) Je(i)su(i) Chri(j)ste.(hiH'GjjkJI'j//hiHG.) (::) Cum(h) San(h)cto(h) Spí(h)ri(h)tu,(h.) in(h) gló([oh:m{]i_h_)ri(g_)a(h'_) De(i_)i(h'_) Pa(h_)tris.(h.) <clear>**(,) A(h)men.(ghg/hiHG'hvG'F_E'_fg_2//g'1_g_2//gv'1_F_E_e[oh}]) (::)` }
    ]
  },
  {
    ancre: 'sanctus-ad-libitum-1',
    titre: 'Sanctus ad libitum I',
    origine: { type: 'gregobase', numero: 2816, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2816.gabc' },
    entete: String.raw`name: Sanctus (ad lib.) I.;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`SAn(ccd~)ctus,(d.) *(,) San(ecd)ctus,(d.) (,) San(fg)ctus(d.) (,) Dó(e')mi(g)nus(g) De(g')us(e) Sá(g')ba(g)oth.(h.) (:) Ple(h')ni(h) sunt(hg~) cae(hj)li(g') et(h) ter(ef)ra(e.) (,) gló(evDC')ri(d)a(dfe) tu(d.)a.(d.) (:) Ho(d)sán(e')na(f) in(g') ex(f)cél(dccd~)sis.(d.) (:) Be(e')ne(e)dí(e[ll:1]d)ctus(c') qui(e) ve(gh)nit(h.) (,) in(g) nó(hj)mi(g)ne(eg) Dó(fe)mi(de)ni.(e.) (:) Ho(d)sán(de)na(ca) in(c) ex(dfe)cél(dccd~)sis.(d.) (::)` }
    ]
  },
  {
    ancre: 'sanctus-ad-libitum-2',
    titre: 'Sanctus ad libitum II',
    origine: { type: 'gregobase', numero: 2820, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2820.gabc' },
    entete: String.raw`name: Sanctus (ad lib.) II.;
office-part: Kyriale;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: XI. s.;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`SAn(cdf~)ctus,(ffvED.) <clear>*(,) San(gfg)ctus,(g.) (,) San(edf)ctus(ffvEDe.) (,) Dó(d')mi(e)nus(g) De(f')us(g) Sá(e[ll:1]d)ba(ffe)oth.(e.) (:) Ple(d')ni(e) sunt(ghj) cae(hvGF')li(g) et(gh) ter(gvFE)ra(e.) (,) gló(gf)ri(e)a(fg) tu(fvED)a.(d.) (:) Ho(e)sán(fg~)na(g') in(f) ex(g)cél(e[ll:1]d/ffe)sis.(e.) (:) Be(d')ne(e)dí(ghj)ctus(h.) qui(h) ve(hg)nit(h_j) (,) in(g) nó(gf)mi(e)ne(fg) Dó(f)mi(fvED)ni.(d.) (:) Ho(e)sán(fg~)na(g') in(f) ex(g)cél(e[ll:1]d/ffe)sis.(e.) (::)` }
    ]
  },
  {
    ancre: 'sanctus-ad-libitum-3',
    titre: 'Sanctus ad libitum III',
    origine: { type: 'gregobase', numero: 2849, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2849.gabc' },
    entete: String.raw`name: Sanctus (ad lib.) III.;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 2, gabc: String.raw`SAn(ee/fehvGF)ctus,(g.) *(,) San(efe)ctus,(e.) (,) San(e)ctus(gi) Dó(i)mi(hvGF)nus(g.) (,) De(e)us(fg) Sá(giGE.hvGF'Efg)ba(fe)oth.(e.) (:) Ple(ef)ni(e) sunt(fg) cae(efe)li(e.) (,) et(e!gi) ter(hvGF)ra(g.) gló(e')ri(f)a(fg) tu(fe)a.(e.) (:) Ho(e)sán(gi~)na(ivGE.) in(h) ex(fgf)cél(e.)sis.(e.) (:) Be(iji')ne(g)dí(hi)ctus(i.) (,) qui(ivHF'g) ve(efe)nit(e.) (;) in(ef) nó(e)mi(fg)ne(g') Dó(i)mi(jvIH)ni.(i.) (:) Ho(i')sán(g)na(e.) in(h) ex(fgf)cél(e.)sis.(e.) (::)` }
    ]
  },
  {
    ancre: 'agnus-ad-libitum-1',
    titre: 'Agnus Dei ad libitum I',
    origine: { type: 'gregobase', numero: 2850, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2850.gabc' },
    entete: String.raw`name: Agnus (ad lib.) I.;
office-part: Kyriale;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Robert DeVet;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`A(gg/ijhh)gnus(g) De(gihhg)i,(g.) *(,) qui(edghi) tol(ijhh)lis(g.) pec(g')cá(j)ta(kl) mun(l)di :(kvJI.) (;) mi(i')se(j)ré(ki)re(jiivHG) no(hihhg)bis.(g.) (::) 
A(gg/ijhh)gnus(g) De(gihhg)i,(g.) *(,) qui(edghi) tol(ijhh)lis(g.) pec(g')cá(j)ta(kl) mun(l)di :(kvJI.) (;) mi(i')se(j)ré(ki)re(jiivHG) no(hihhg)bis.(g.) (::) 
A(gg/ijhh)gnus(g) De(gihhg)i,(g.) *(,) qui(edghi) tol(ijhh)lis(g.) pec(g')cá(j)ta(kl) mun(l)di :(kvJI.) (;) do(i')na(j) no(ki)bis(jiivHG) pa(hihhg)cem.(g.) (::)` }
    ]
  },
  {
    ancre: 'agnus-ad-libitum-2',
    titre: 'Agnus Dei ad libitum II',
    origine: { type: 'gregobase', numero: 2851, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2851.gabc' },
    entete: String.raw`name: Agnus (ad lib.) II.;
office-part: Kyriale;
mode: 6;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Robert DeVet;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`A(ixi)gnus(hg) De(h)i,(f.) *(,) qui(e) tol(f')lis(g) pec(g')cá(f)ta(d') mun(e)di :(c.) (;) mi(f')se(d)ré(e')re(f) no(g.)bis.(f.) (::) 
A(ixi)gnus(hg) De(h)i,(f.) *(,) qui(e) tol(f')lis(g) pec(g')cá(f)ta(d') mun(e)di :(c.) (;) mi(f')se(d)ré(e')re(f) no(g.)bis.(f.) (::) 
A(ixi)gnus(hg) De(h)i,(f.) *(,) qui(e) tol(f')lis(g) pec(g')cá(f)ta(d') mun(e)di :(c.) (;) do(f')na(d) no(e')bis(f) pa(g.)cem.(f.) (::)` }
    ]
  },
  {
    ancre: 'messe-defunts',
    titre: 'Messe des défunts : Kýrie',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 541, livre: 'Liber Usualis, 1961', fichier: 'gregobase-541.gabc' },
    entete: String.raw`name: Kyrie eleison (in Miss. def.);
office-part: Kyriale;
mode: 6;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`KY(ixfg!hi)ri(h)e(hg..) <clear>*(,) e(hvGF'Ef)lé(g)i(f)son.(f.) <i>iij.</i>(::)
Chri(ixfg!hi)ste(hg..) (,) e(hvGF'Ef)lé(g)i(f)son.(f.) <i>iij.</i>(::)
Ký(ixfg!hi)ri(h)e(hg..) (,) e(hvGF'Ef)lé(g)i(f)son.(f.) <i>ij.</i>(::)
Ký(j)ri(f)e(ixf./ji/jkJ'IHG.) <clear>*(,) e(hvGF'Ef)lé(g)i(f)son.(f.) (::)` }
    ]
  },
  {
    ancre: 'messe-defunts',
    titre: 'Messe des défunts : Sanctus et Benedíctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 298, livre: 'Liber Usualis, 1961', fichier: 'gregobase-298.gabc' },
    entete: String.raw`name: Sanctus XVIII;
office-part: Kyriale;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'c3',
    pieces: [
      { element: 5, gabc: String.raw`SAn(g)ctus,(gf..) *(,) San(g)ctus,(gf..) (,) San(e')ctus(f) Dó(g')mi(g)nus(g') De(g)us(g') Sá(g)ba(f)oth.(g.) (:) Ple(e')ni(f) sunt(g') cae(g)li(g') et(g) ter(g)ra(f.) gló(h')ri(g)a(g') tu(f)a.(e.) (:) Ho(e')sán(f)na(g') in(g) ex(g')cél(f)sis.(g.) (:) Be(e')ne(f)dí(g)ctus(g.) qui(g) ve(g)nit(g') in(f) nó(h')mi(g)ne(f') Dó(g)mi(f)ni.(e.) (:) Ho(c)sán(ef~)na(f') in(f) ex(g)cél(fe~)sis.(ef..) (::)` }
    ]
  },
  {
    ancre: 'messe-defunts',
    titre: 'Messe des défunts : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2118, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2118.gabc' },
    entete: String.raw`name: Agnus Dei (in Miss. def.);
office-part: Kyriale;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Robert DeVet;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`A(g')gnus(g) De(gh)i,(h.) (,) * qui(h') tol(h)lis(h') pec(g)cá(h)ta(f') mun(g)di :(h.) (,) do(g')na(h) e(i')is(g) ré(h')qui(g)em.(g.) (::) 
A(g')gnus(g) De(gh)i,(h.) (,) * qui(h') tol(h)lis(h') pec(g)cá(h)ta(f') mun(g)di :(h.) (,) do(g')na(h) e(i')is(g) ré(h')qui(g)em.(g.) (::) 
A(g')gnus(g) De(gh)i,(h.) (,) * qui(h') tol(h)lis(h') pec(g)cá(h)ta(f') mun(g)di :(h.) (,) do(g')na(h) e(i')is(g) ré(h')qui(g)em(g') **() sem(f)pi(h)tér(hg~)nam.(g.) (::)` }
    ]
  },
  {
    ancre: 'messe-defunts',
    titre: 'Messe des défunts : Requiéscant in pace',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 823, livre: 'Liber Usualis, 1961', fichier: 'gregobase-823.gabc' },
    entete: String.raw`name: Requiescant;
office-part: Kyriale;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`RE(g)qui(h)é(h)scant(g') in(h) pa(hg)ce.(g.) (::)` },
      { element: 10, gabc: String.raw`<sp>R/</sp>. A(g)men.(gh..) (::)` }
    ]
  },
  {
    ancre: 'messe-royale',
    titre: 'Messe royale (Du Mont) : Kýrie',
    ref: 'G06',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 7921, livre: 'GregoBase, série de Joanna M. Kaczor, sans livre vérifié', fichier: 'gregobase-7921.gabc' },
    entete: String.raw`name: Kyrie Missa Regia;
office-part: Kyriale;
mode: 1;
annotation: 1.;
transcriber: Joanna M. Kaczor;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`KY(d.0f!gh)ri(h)e(h.) (;) (kv.jkh.jvIHGh.) <clear>*(,) e(hvGFEfd/gf)lé(e.)i(d)son.(d.) <i>iij.</i>(::)
Chri(h)ste(h.ghv.fg/hd..) (,) e(fe!fg/hg.jvIH)lé(g.)i(h)son.(h.) <i>iij.</i>(::)
Ký(k)ri(j)e(ixh.ivHGh./fgh.) (,) e(dc!fv.ghGF)lé(e.)i(d)son.(d.) <i>ij.</i>(::)
Ký(k)ri(j)e(ixh.ivHGh./fgh.) <clear>*(,) e(dcfv.de!fg.//ef!gh.GF)lé(e.)i(d)son.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-royale',
    titre: 'Messe royale : Glória',
    ref: 'G06',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 7936, livre: 'GregoBase, série de Joanna M. Kaczor, sans livre vérifié', fichier: 'gregobase-7936.gabc' },
    entete: String.raw`name: Gloria Missa Regia;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961;
transcriber: Joanna M. Kaczor;`,
    cle: 'c4',
    pieces: [
      { element: 5, gabc: String.raw`GLó(d.0f!gh)ri(h)a(h.) (,) in(h) ex(k)cél(j)sis(k) De(ixi.)o.(h.) (::) Et(h) in(h) ter(f)ra(d) pax(h.) ho(f)mí(ixi)ni(i)bus(h.) (,) bo(f)nae(g) vo(h)lun(g)tá(fe)tis.(d.) (::) Lau(dc)dá(f.)mus(e.) te.(d.) (::) Be(f)ne(g)dí(h)ci(f)mus(ixi.) te.(h.) (::) Ad(d)o(c)rá(f.)mus(g.) te.(h.) (::) Glo(d)ri(e)fi(f)cá(e[ll:1]d)mus(c) te.(d.) (::) Grá(k)ti(j)as(h.) á(ixi)gi(h)mus(f) ti(g.)bi(h.) (,) pro(d)pter(c) ma(f)gnam(g) gló(h)ri(g)am(j.) tu(i.)am.(h.) (::) Dó(h)mi(h)ne(h.) De(k.)us,(j.) Rex(h) cae(ixi)lé(g.)stis,(f.) (,) De(f)us(g) Pa(h)ter(g) o(f)mní(e.)pot(d)ens.(d.) (::) Dó(h)mi(h)ne(h.) Fi(k.)li(j.) u(h)ni(ixi)gé(g.)ni(f)te(f.) (,) Je(g.)su(h) Chri(ixi.)ste.(h.) (::) Dó(d)mi(d)ne(d.) De(f)us,(g.) (,) A(h)gnus(f) De(d)i,(h.) (,) Fí(d)li(e)us(f) Pa(e.)tris.(d.) (::) Qui(d) tol(h)lis(h.) pec(f)cá(j)ta(h) mun(k.)di,(j.) (,) mi(h)se(k)ré(j)re(k) no(ixi.)bis.(h.) (::) Qui(d) tol(h)lis(h.) pec(f)cá(j)ta(h) mun(k.)di,(j.) (,) sús(h)ci(h)pe(h.) de(g)pre(e)ca(f)ti(d)ó(g)nem(f) no(e.)stram.(d.) (::) Qui(d) se(c)des(f.) ad(g) déx(h)te(h)ram(g.) Pa(ji..)tris,(h.') (,) mi(h)se(g)ré(f)re(g) no(e.)bis.(d.) (::) Quó(h)ni(h)am(h.) tu(f) so(d)lus(e) san(fg)ctus.(h.) (::) Tu(h) so(f)lus(ixi.) Dó(g.)mi(f)nus.(f.) (::) Tu(d) so(fg)lus(h.) Al(h)tís(k)si(k)mus,(j.) (,) Je(h.)su(f) Chri(ixi.)ste.(h.) (::) Cum(d) San(c)cto(f) Spí(e[ll:1]d)ri(c)tu,(d.) (,) in(d) gló(h)ri(h)a(h.) De(g)i(e) Pa(fg)tris.(h.) (::) A(kvJH.ixivHGh./fgF.Ddc.)(,)(f.vghGFEe)men.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-royale',
    titre: 'Messe royale : Credo',
    ref: 'G06',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 7917, livre: 'GregoBase, série de Joanna M. Kaczor, sans livre vérifié', fichier: 'gregobase-7917.gabc' },
    entete: String.raw`name: Credo Missa Regia;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961;
transcriber: Joanna M. Kaczor;`,
    cle: 'c4',
    pieces: [
      { element: 8, gabc: String.raw`CRe(d.f!gh)do(h.) in(k) u(j)num(k) De(ixi.)um,(h.) (::)` },
      { element: 9, gabc: String.raw`Pa(d)trem(h.)  o(f)mni(g)pot(h)én(ixi.)tem,(h.) (;) fa(h)ctó(h)rem(k.) cae(j)li(h) et(ixi) ter(g.)rae,(f.) (;) vi(f)si(g)bí(h)li(h)um(h.) ó(g)mni(f)um,(e.) (,) et(f) in(d)vi(g)si(f)bí(e.)li(d)um.(d.) (::)
Et(d) in(e) u(f)num(d) Dó(f)mi(g)num(h.) Je(d)sum(e) Chri(f.)stum,(e.) (;) Fí(h)li(h)um(h.) De(g)i(j.) u(i)ni(h)gé(g)ni(h)tum.(h.) (::)
Et(h) ex(k) Pa(j)tre(h) na(k.)tum(j.) (,) an(h)te(f) ó(ixi)mni(i)a(h.) saé(k.)cu(j.)la.(k.) (::)
De(k)um(j) de(k) De(ixi.)o,(h.) (,) lu(j)men(h) de(f) lú(g)mi(f)ne,(f.) (;) De(h)um(h) ve(g)rum(g.) de(h) De(f)o(g) ve(e.)ro.(d.) (::)
Gé(d)ni(d)tum,(f.) non(f) fa(g.)ctum,(h.) (,) con(f)sub(e)stan(f)ti(d)á(c)lem(d) Pa(ef)tri :(e.) (;) per(e) quem(g) ó(h)mni(g)a(f) fa(e.)cta(d) sunt.(d.) (::)
Qui(d) pro(f)pter(e) nos(d) hó(e)mi(f)nes(g.) (,) et(e) pro(f)pter(g) no(h)stram(g) sa(j.)lú(i.)tem(h.) (;) de(k)scén(i)dit(g.) de(j) cae(hvGFixi.)lis.(h.) (::)` },
      { element: 11, gabc: String.raw`Et(h) in(h)car(h)ná(fe)tus(d) est(e.) de(e) Spí(f)ri(f)tu(f) San(g.)cto(h.) (,) ex(h) Ma(k)rí(j)a(h) Vír(g.)gi(f)ne :(f.) (;) Et(h.) ho(g.)mo(f.) fa(e.)ctus(d) est.(d.) (::)` },
      { element: 12, gabc: String.raw`Cru(d)ci(d)fí(h.)xus(h.) ét(g)i(e)am(f) pro(f) no(g.)bis :(h.) (,) sub(d) Pón(e)ti(f)o(g) Pi(h)lá(f.)to(e.) (;) pas(h)sus,(g) et(j.) se(i)púl(h)tus(g) est.(h.) (::)
Et(h) re(k)sur(k)ré(j)xit(f.) tér(g)ti(g)a(h) di(ixi)e,(h.) (,) se(k)cún(i)dum(j) Scri(h)ptú(k)ras.(jk..) (::)
Et(d) a(e)scén(f)dit(d) in(f) cae(g.)lum :(h.) (;) se(f)det(g) ad(h) déx(g)te(f)ram(e) Pa(h.g.)tris.(h.) (::)
Et(h) í(h)te(h)rum(h) ven(h)tú(f)rus(d) est(h.) cum(g) gló(j.)ri(j)a,(h.) (,) ju(k)di(k)cá(j)re(h.) vi(ixi)vos(h) et(f) mór(g.)tu(f)os :(f.) (;) cu(h)jus(h) re(g)gni(g.) non(h) e(f)rit(g) fi(e.)nis.(d.) (::)
Et(h) in(h) Spí(f)ri(d)tum(h.) San(g)ctum,(g.) Dó(h)mi(i)num,(j.) et(h) vi(h)vi(i)fi(k)cán(j.)tem :(k.) (;) qui(h) ex(h) Pa(k.)tre(j.) Fi(h)li(f)ó(ixi.)que(h.) pro(f)cé(g.)dit.(f.) (::)
Qui(f) cum(d) Pa(ixi.)tre(h.) et(k) Fí(j)li(k)o(l.) si(h)mul(h) ad(i)o(k)rá(j.)tur,(k.) (,) et(h) con(ixi)glo(h)ri(g)fi(f)cá(g.)tur :(f.) (;) qui(h) lo(h)cú(g)tus(f) est(e.) per(f) Pro(d)phé(fg)tas.(h.) (::)
Et(h) u(h)nam(h.) san(k.)ctam(j.) ca(f)thó(g)li(h)cam(h.) (,) et(d) a(e)po(f)stó(g)li(g)cam(h.) Ec(f)clé(e.)si(d)am.(d.) (::)
Con(d)fí(f)te(g)or(h.) u(k)num(j) ba(k)ptí(ixi.)sma(h.) (;) in(h) re(h)mis(k)si(k)ó(j)nem(h.) pec(ixi)ca(h)tó(g.)rum.(f.) (::)
Et(h) ex(f)spé(e)cto(d.) (,) re(h)sur(k)re(j)cti(k)ó(l)nem(h.) mor(i)tu(j)ó(i.)rum.(h.) (::)
Et(k) vi(j)tam(h.) ven(ixi)tú(h)ri(f) saé(g)cu(g)li.(h.) (::) A(dc/f./ghGFEe.)men.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-royale',
    titre: 'Messe royale : Sanctus et Benedíctus',
    ref: 'G06',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 7945, livre: 'GregoBase, série de Joanna M. Kaczor, sans livre vérifié', fichier: 'gregobase-7945.gabc' },
    entete: String.raw`name: Sanctus Missa Regia;
office-part: Kyriale;
mode: 1;
annotation: 1.;
transcriber: Joanna M. Kaczor;`,
    cle: 'c4',
    pieces: [
      { element: 15, gabc: String.raw`SAn(ixd.0f!gwh!iv)ctus,(h.) (;) San(kvJH.ixivHGhv.fg)ctus,(h.) (;) San(dcfv.ghGFEe)ctus(d.) (;) Dó(h)mi(h)nus(h.) De(g)us(f) Sá(ixi.)ba(h)oth.(h.) (:) Ple(k)ni(j) sunt(h.) cae(ixi)li(h) et(f) ter(g)ra(f.) (,) gló(j)ri(h)a(k) tu(j.)a.(k.) (;) Ho(h)sán(ixi)na(h) in(g) ex(f)cél(e.)sis.(d.) (:) Be(h)ne(h)dí(h)ctus(d.) (,) qui(e) ve(f)nit(e.) in(e) nó(f)mi(f)ne(f) Dó(g)mi(g)ni.(h.) (:) Ho(d)sán(e)na(f) in(g) ex(f)cél(e.)sis.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-royale',
    titre: 'Messe royale : Agnus Dei',
    ref: 'G06',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 7937, livre: 'GregoBase, série de Joanna M. Kaczor, sans livre vérifié', fichier: 'gregobase-7937.gabc' },
    entete: String.raw`name: Agnus Dei Missa Regia;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961, p.;
transcriber: Joanna M. Kaczor;`,
    cle: 'c4',
    pieces: [
      { element: 17, gabc: String.raw`A(dh)gnus(f) De(g)i,(h.) *(,) qui(h) tol(k)lis(j) pec(h)cá(ixi)ta(h) mun(k.)di :(j.) (;) mi(f)se(g)ré(h)re(g) no(fe)bis.(d.) (::) 
A(k)gnus(j) De(k)i,(h.) *(,) qui(k) tol(i)lis(j) pec(h)cá(g)ta(h) mun(ji)di :(h.) (;) mi(h)se(g)ré(f)re(g) no(e.)bis.(d.) (::)
A(dh)gnus(f) De(g)i,(h.) *(,) qui(h) tol(k)lis(j) pec(h)cá(ixi)ta(h) mun(k.)di :(j.) (;) do(f)na(g) no(h)bis(g) pa(fe)cem.(d.) (::)` }
    ]
  },
  {
    ancre: 'messe-royale',
    titre: 'Messe royale : Ite, missa est',
    ref: 'G06',
    lecture: 'separee',
    note: 'Le fichier écrit Deo grátias sous les notes de l’Ite (texte entre crochets du GABC) : le répons reste en texte.',
    origine: { type: 'gregobase', numero: 7916, livre: 'GregoBase, série de Joanna M. Kaczor, sans livre vérifié', fichier: 'gregobase-7916.gabc' },
    entete: String.raw`name: Ite Missa Regia;
office-part: Kyriale;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961;
transcriber: Joanna M. Kaczor;`,
    cle: 'c4',
    pieces: [
      { element: 19, gabc: String.raw`I-[De-](d.0f!gh)te,[o](h.) (,) (kv.jkh.jvIHGh.) (,) (hvGFEfd/gf) mis-[grá-](e)sa[ti-](d) est.[as.](d.) (::)` }
    ]
  },
  {
    ancre: 'alma-redemptoris-mater',
    titre: 'Alma Redemptóris Mater, ton solennel, mode V',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2238, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2238.gabc' },
    entete: String.raw`name: Alma Redemptoris;
office-part: Antiphona;
mode: 5;
annotation: Ant.;
annotation: 5.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'cb3',
    pieces: [
      { element: 2, gabc: String.raw`AL(d.0f!gwhhv//ikkvJ'IH'Ghih'h)ma(fef.) <clear>*(,) Red(h)em(h')ptó(d)ris(ef) Ma(gvED)ter,(d.) (;) quae(h) pér(jk)vi(ih)a(gh) cae(h)li(h.) (,) por(de!fg)ta(f) ma(h.d!ewf'!gv)nes,(f.) (::) Et(k) stel(jki'ih~)la(g) ma(hif)ris,(f.) (;) suc(d)cúr(eg)re(g') ca(g)dén(fge'e[ll:1]d~)ti(d.) (,) súr(h')ge(h)re(h') qui(g) cu(hih)rat(gf) pó(e')pu(f)lo :(f.) (::) Tu(kvIH) quae(k') ge(j)nu(kl)í(kj)sti,(i_[oh:h]h_[oh:h]) (,) na(gh)tú(hvGF)ra(f') mi(g)rán(fge'e[ll:1]d~)te,(d.) (;) tu(d)um(ef) san(f)ctum(fe~) Ge(gf)ni(e[ll:1]d)tó(e)rem :(d.) (::) Vir(kvIG'h)go(h.) pri(hfgvE'D)us(d.) (,) ac(h) po(jk)sté(ih)ri(gh)us,(h.) (;) Ga(h')bri(h)é(hg)lis(f) ab(gh) o(hg)re(e_[oh:h][ll:1]d_[oh:h]) (,) su(d)mens(ef) il(g)lud(e[ll:1]d) A(ef)ve,(f.) *(,) pec(h)ca(g')tó(h)rum(de) mi(f')se(e)ré(d.)re.(d.) (::)` }
    ]
  },
  {
    ancre: 'alma-redemptoris-mater',
    titre: 'Alma Redemptóris Mater, ton simple, mode V',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1851, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1851.gabc' },
    entete: String.raw`name: Alma Redemptoris (simple tone);
office-part: Antiphona;
mode: 5;
annotation: Ant.;
annotation: 5.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`A<sc>l</sc>(c_0!ef/gh)ma(g.) *() Red(g)em(g')ptó(h)ris(i') Ma(j)ter,(g.) (;) quae(e) pér(e')vi(e)a(f') cae(e)li(d') por(e)ta(f') ma(h)nes,(g.) (;) Et(h) stel(j)la(i') ma(h)ris,(g.) (;) suc(e)cúr(f')re(e) ca(d')dén(e)ti(g.) (;) súr(e)ge(f)re(g') qui(h) cu(j')rat(i) pó(k')pu(j)lo :(j.) (:) Tu(j) quae(i') ge(j)nu(j')í(k)sti,(g'_[oh:h]) (;) na(j)tú(i')ra(h) mi(g')rán(f)te,(e.) (;) tu(e)um(e) san(h')ctum(g) Ge(f')ni(e)tó(de)rem :(fe..) (:) Vir(j)go(i') pri(h)us(g'_[oh:h]) ac(h) po(g)sté(e')ri(f)us,(g.) (;) Ga(h)bri(h)é(j')lis(h) ab(g') o(f)re(e'_[oh:h]) (;) su(f)mens(e') il(g)lud(g') A(h)ve,(g.) (;) pec(j)ca(i')tó(j)rum(hg) mi(h)se(f)ré(e[ll:1]d)re.(c.) (::)` }
    ]
  },
  {
    ancre: 'ave-regina-caelorum',
    titre: 'Ave Regína cælórum, ton solennel, mode VI',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2602, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2602.gabc' },
    entete: String.raw`name: Ave Regina caelorum;
office-part: Antiphona;
mode: 6;
annotation: Ant.;
annotation: 6.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c2',
    pieces: [
      { element: 2, gabc: String.raw`A(exfvED'e)ve(cdf.) *(,) Re(f)gí(gh)na(hgi) cae(hvGF)ló(ghf)rum,(f.) (;) A(exfvED'e)ve(cdf.) (,) Dó(f)mi(gh)na(hgi) An(hg~)ge(f)ló(ghf)rum :(f.) (::) Sal(f!gwh'!iv)ve(h) ra(ji)dix,(hvGF) sal(g')ve(h) por(gf~)ta,(f.) (;) Ex(f) qua(eyef) mun(fvDC'f)do(f'_) (,) lux(f) est(gh) or(ivHG'g)ta :(f.) (::) Gau(f)de(hj) Vir(ji)go(hvGF) glo(g')ri(h)ó(gf)sa,(f.) (;) Su(f)per(eyef) o(fvDC'f)mnes(f'_) (,) spe(f)ci(gh)ó(ivHG'g)sa :(f.) (::) Va(fh/jijIH)le,(h.) (,) o(j) val(ih)de(hg) de(f)có(gh)ra,(h.) (;) Et(ih~) pro(g) no(ghf)bis(f.) (,) Chri(gvFD'C)stum(f'_) *() ex(f)ó(ghf/ggf)ra.(f.) (::)` }
    ]
  },
  {
    ancre: 'ave-regina-caelorum',
    titre: 'Ave Regína cælórum, ton simple, mode VI',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2153, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2153.gabc' },
    entete: String.raw`name: Ave Regina caelorum (simple tone);
office-part: Antiphona;
mode: 6;
annotation: Ant.;
annotation: 6.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`A(f)ve(e') Re(d)gí(c')na(d) cae(f')ló(g)rum,(f.) *(;) A(h')ve(j) Dó(ixi')mi(g)na(h') An(g)ge(f')ló(h)rum :(g.) (;) Sal(f)ve(e') ra(d)dix,(c') sal(d)ve(f') por(g)ta,(f'_) (;) Ex(h) qua(g') mun(ixi)do(h') lux(g) est(d') or(g)ta :(f.) (:) Gau(f)de(g') Vir(h)go(h') glo(g)ri(h')ó(ixi)sa,(h'_) (;) Su(j)per(ixi') o(h)mnes(g') spe(f)ci(d')ó(g)sa :(f.) (:) Va(ixi)le,(h') o(g) val(ixi)de(h') de(g)có(f!gwh)ra,(h.) (;) Et(j) pro(ixi) no(ixijk)bis(h'_) Chri(h)stum(g') ex(f)ó(gg)ra.(f.) (::)` }
    ]
  },
  {
    ancre: 'regina-caeli',
    titre: 'Regína cæli, ton solennel, mode VI',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1976, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1976.gabc' },
    entete: String.raw`name: Regina caeli;
office-part: Antiphona;
mode: 6;
annotation: Ant.;
annotation: 6.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'cb4',
    pieces: [
      { element: 2, gabc: String.raw`RE(f)gí(g')na(f) cae(gh)li(h.) *(,) lae(i)tá(hgivHF'gf.0/hg/hf/ggf)re,(f'_) (,) al(i)le(gf)lú(gh){ia} :(f.) (::) Qui(f)a(j'_) quem(jkkj) me(ih)ru(gf)í(gh)sti(h.) (,) por(iii'1g//ijf'/gf.0)(,)(iii'1g//ijf'/gf.0/ghgh)tá(f_[oh:h]g_[oh:h]f_[oh:h])re,(f.) (,) al(ih~)le(gf/gh//fhG'F)lú(ef){ia} :(f.) (::) Re(i)sur(j')ré(kj'ji)xit,(j'_) (,) sic(j)ut(f') di(g)xit,(f.) (,) al(ih~)le(gi!jvjf)lú(gf~){ia} :(f.) (::) O(jj)ra(f) pro(gh) no(ih)bis(gvFE) De(gf)um,(f.) (;) al(f)le(fh!jkj'jvIGh.jvIHF'gf.0)<clear>*(;)(fh!jkj'jvIGh.jvIHF'gf.0)<clear>**(,)(giH'Gh)lú(f_[oh:h]g_[oh:h]f_[oh:h]){ia}.(f.) (::)` }
    ]
  },
  {
    ancre: 'regina-caeli',
    titre: 'Regína cæli, ton simple, mode VI',
    lecture: 'separee',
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
      { element: 4, gabc: String.raw`RE(f)gí(g)na(f') cae(g)li(h.) *() lae(ixi)tá(h)re,(g'_[oh:h]) al(ixi)le(h')lú(g){ia} :(f.) (;) Qui(f)a(j'_) quem(j) me(k')ru(j)í(ixi')sti(h) por(f')tá(g)re,(h'_) al(ixi)le(h')lú(g){ia} :(f.) (:) Re(j)sur(j')ré(k)xit,(j'_) sic(j)ut(f') di(g)xit,(f'_) <nlba>al(g)le(h')lú(ixi){ia} :</nlba>(j.) (;) O(j)ra(f) pro(g') no(ixi)bis(h') De(g)um,(f.) al(e)le(g)lú(gg){ia}.(f.) (::)` }
    ]
  },
  {
    ancre: 'salve-regina',
    titre: 'Salve Regína, ton solennel, mode I',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2715, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2715.gabc' },
    entete: String.raw`name: Salve Regina;
office-part: Antiphona;
mode: 1;
annotation: Ant.;
annotation: 1.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`SAl(hhgh)ve,(d.) *(,) Re(hg)gí(fe/fgf)na,(e[ll:1]d..) (;) ma(c)ter(d) mi(dc)se(d)ri(ef)cór(g)di(dec)ae :(d.) (::) Vi(hhgh)ta,(d.) (,) dul(hg)cé(fe/fgf)do,(e[ll:1]d..) (;) et(c) spes(d) no(ef)stra,(g.) (,) sal(dec)ve.(d.) (::) Ad(df) te(h') cla(g)má(gfh)mus,(e.) (;) éx(g)su(f)les,(edg.) (,) fí(c)li(d)i(edg) He(fe)vae.(d.) (::) Ad(df) te(h') su(j)spi(g)rá(gfg)mus,(h.) (;) ge(d)mén(fg~)tes(g') et(d) flen(fvED)tes(c.) (;) in(d) hac(dcf) la(gh)cri(g)má(fe)rum(g) val(fe~)le.(dcd.) (::) E(ffg){ia}(f) er(gh~)go,(h'_) (,) Ad(j)vo(g)cá(hvGF)ta(d') no(g)stra,(h.) (;) il(k)los(k) tu(ji/jk)os(h'_) (,) mi(k)se(j')ri(h)cór(gfh')des(g) ó(de)cu(f)los(evDC.) (;) ad(cd) nos(f) con(gf~)vér(dcd)te.(d.) (::) Et(d) Je(a)sum,(c_[ll:1]d) (,) be(d)ne(de)dí(e[ll:1]dd)ctum(c') fru(g)ctum(f) ven(e[ll:1]d~)tris(g) tu(fe)i,(dcd.) (;) no(ixdh'!iv)bis(h.) (,) post(hvGF) hoc(g') ex(d)sí(f)li(fe)um(dc__) (,) os(efe)tén(d.)de.(d.) (::) O(hhg/h!iwj) cle(ivHG)mens :(h.) (::) O(g.h!iwjji) pi(hg)a :(gh..) (::) O(hd__fvEDC'd) (,) (de!fg) dul(gf~)cis(g_[uh:l]h) *() Vir(d)go(c') Ma(d)rí(dgff)a.(e[ll:1]d..) (::)` }
    ]
  },
  {
    ancre: 'salve-regina',
    titre: 'Salve Regína, ton simple, mode V',
    lecture: 'separee',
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
      { element: 4, gabc: String.raw`SAl(c)ve,(e) Re(g')gí(h)na,(g.) *() ma(h)ter(j') mi(i)se(h)ri(g)cór(h')di(g)ae :(g.) (;) Vi(j)ta,(g') dul(h)cé(ff)do,(d.) (;) et(e) spes(f) no(g')stra,(e) sal(e[ll:1]d)ve.(c.) (::) Ad(g) te(h) cla(i')má(j)mus,(g.) (;) éx(h)su(i)les,(j) fí(i')li(h)i(g') He(h)vae.(g.) (::) Ad(j) te(g') sus(h)pi(f')rá(d)mus,(e'_[oh:h]) (;) ge(e)mén(g')tes(h) et(j') flen(h)tes(g'_[oh:h]) (;) in(h) hac(g') la(f)cri(e')má(d)rum(e') val(d)le.(c.) (::) E(g){ia}(h') er(i)go,(j'_) Ad(g)vo(h')cá(j)ta(i') no(h)stra,(g.) (;) il(j)los(g') tu(h)os(f'_) mi(d)se(e')ri(f)cór(g')des(f) ó(h')cu(g)los(g'_[oh:h]) (` + '`' + String.raw`) ad(f) nos(e') con(d)vér(e[ll:1]d)te.(c.) (::) Et(g) Je(hi)sum,(jj) be(i)ne(g')dí(h)ctum(g') fru(g)ctum(h') ven(j)tris(i') tu(h)i,(g.) (;) no(c)bis(g'_[oh:h]) post(h) hoc(j') ex(i)sí(h')li(g)um(e'_[oh:h]) os(f)tén(e[ll:1]d)de.(c.) (::) O(e!fwg) cle(ee)mens :(c.) (::) O(g!hwi/ji) pi(hg)a :(g.) (::) O(jjj//ghf'fd) dul(ef)cis(g'_[oh:h]) *(;) Vir(c)go(f') Ma(e)rí(dc)a.(c.) (::)` }
    ]
  },
  {
    ancre: 'o-salutaris',
    titre: 'O salutáris Hóstia, mode VIII',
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
      { element: 0, gabc: String.raw`O(g) sa(gh!jvIH)lu(gf)tá(hg)ris(hih) Hó(g')sti(f)a,(g.) (;)
Quae(g) cae(i')li(j) pan(k)dis(ji) ó(hg)sti(h)um,(j.) (:)
Bel(j)la(h') pre(j)munt(g) ho(gh)stí(hg)li(f)a,(g.) (;)
Da(f) ro(hg)bur,(hj) fer(ji) au(hg)xí(e')li(f)um.(g.) (::)` },
      { element: 1, gabc: String.raw`2. U(g)ni(gh!jvIH) tri(gf)nó(hg)que(hih) Dó(g')mi(f)no(g.) (;)
Sit(g) sem(i')pi(j)tér(k)na(ji) gló(hg)ri(h)a :(j.) (:)
Qui(j) vi(h')tam(j) si(g)ne(gh) tér(hg)mi(f)no(g.) (;)
No(f)bis(hg) do(hj)net(ji) in(hg) pá(e')tri(f)a.(g.) (::) A(ghg)men.(fg..) (::)` }
    ]
  },
  {
    ancre: 'adoro-te',
    titre: 'Adóro te devóte, mode V',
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
      { element: 0, gabc: String.raw`AD(d)ó(f')ro(h) te(h') de(h)vó(hi)te,(h.) (,) la(g')tens(f) Dé(e')i(d)tas,(d.) (;)
Quae(d') sub(f) his(h') fi(h)gú(hi)ris(h.) (,) ve(g')re(f) lá(e')ti(d)tas :(d.) (:)
Ti(h)bi(h) se(ij) cor(k) me(kj)um(h.) (,) to(i')tum(h) súb(g')ji(f)cit,(e.) (;)
Qui(f')a(h) te(g') con(f)tém(e[ll:1]d)plans(e.) (,) to(f')tum(d) dé(e')fi(d)cit.(d.) (::)` },
      { element: 1, gabc: String.raw`2. Vi(d')sus,(f) ta(h')ctus,(h) gu(hi)stus(h.) (,) in(g') te(f) fál(e')li(d)tur,(d.) (;)
Sed(d') au(f)dí(h')tu(h) so(hi)lo(h.) (,) tu(g')to(f) cré(e')di(d)tur :(d.) (:)
Cre(h)do(h) quid(ij)quid(k) di(kj)xit(h.) (,) De(i')i(h) Fí(g')li(f)us :(e.) (;)
Nil(f') hoc(h) ver(g')bo(f) ve(e[ll:1]d)ri(e)tá(f')tis(d) vé(e')ri(d)us.(d.) (::)` },
      { element: 2, gabc: String.raw`3. In(d') cru(f)ce(h') la(h)té(hi)bat(h.) (,) so(g')la(f) Dé(e')i(d)tas,(d.) (;)
At(d') hic(f) la(h')tet(h) si(hi)mul(h.) (,) et(g') hu(f)má(e')ni(d)tas :(d.) (:) 
Am(h)bo(h) ta(ij)men(k) cre(kj)dens(h.) (,) at(i')que(h) cón(g')fi(f)tens,(e.) (;)
Pe(f')to(h) quod(g') pe(f)tí(e[ll:1]d)vit(e.) (,) la(f')tro(d) paé(e')ni(d)tens.(d.) (::)` },
      { element: 3, gabc: String.raw`4. Pla(d')gas,(f) sic(h')ut(h) Tho(hi)mas,(h.) (,) non(g') in(f)tú(e')e(d)or :(d.) (;)
De(d')um(f) ta(h')men(h) me(hi)um(h.) (,) te(g') con(f)fí(e')te(d)or :(d.) (:)
Fac(h) me(h) ti(ij)bi(k) sem(kj)per(h.) (,) ma(i')gis(h) cré(g')de(f)re,(e.) (;)
In(f') te(h) spem(g') ha(f)bé(e[ll:1]d)re,(e.) (,) te(f') di(d)lí(e')ge(d)re.(d.) (::)` },
      { element: 4, gabc: String.raw`5. O(d') me(f)mo(h')ri(h)á(hi)le(h.) (,) mor(g')tis(f) Dó(e')mi(d)ni,(d.) (;)
Pa(d')nis(f) vi(h')vus(h) vi(hi)tam(h.) (,) prae(g')stans(f) hó(e')mi(d)ni,(d.) (:)
Prae(h)sta(h) me(ij)ae(k) men(kj)ti(h.) (,) de(i') te(h) ví(g')ve(f)re,(e.) (;)
Et(f') te(h) il(g')li(f) sem(e[ll:1]d)per(e.) (,) dul(f')ce(d) sá(e')pe(d)re.(d.) (::)` },
      { element: 5, gabc: String.raw`6. Pi(d')e(f) pel(h')li(h)cá(hi)ne,(h.) (,) Je(g')su(f) Dó(e')mi(d)ne,(d.) (;)
Me(d') im(f)mún(h')dum(h) mun(hi)da(h.) (,) tu(g')o(f) sán(e')gui(d)ne,(d.) (:)
Cu(h)jus(h) u(ij)na(k) stil(kj)la(h.) (,) sal(i')vum(h) fá(g')ce(f)re(e.) (;)
To(f')tum(h) mun(g')dum(f) quit(e[ll:1]d) ab(e) o(f')mni(d) scé(e')le(d)re.(d.) (::)` },
      { element: 6, gabc: String.raw`7. Je(d')su,(f) quem(h') ve(h)lá(hi)tum(h.) (,) nunc(g') a(f)spí(e')ci(d)o,(d.) (;)
O(d')ro,(f) fi(h')at(h) il(hi)lud(h.) (,) quod(g') tam(f) sí(e')ti(d)o :(d.) (:)
Ut(h) te(h) re(ij)ve(k)lá(kj)ta(h.) (,) cer(i')nens(h) fá(g')ci(f)e,(e.) (;)
Vi(f')su(h) sim(g') be(f)á(e[ll:1]d)tus(e.) (,) tu(f')ae(d) gló(e')ri(d)ae.(d.) (::) A(ded)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'ave-verum',
    titre: 'Ave verum, mode VI',
    origine: { type: 'gregobase', numero: 2441, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2441.gabc' },
    entete: String.raw`name: Ave verum (c4 clef);
office-part: Prosa;
mode: 6;
annotation: 6.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`A(fgh)ve(f') ve(g)rum(f.) *() Cor(ixi)pus(h') na(g)tum(h.) (;) de(g') Ma(f)rí(e')a(f) Vír(gh)gi(g)ne :(gf..) (::) 
Ve(fgh)re(f') pas(g)sum,(f.) im(ixi)mo(h')lá(g)tum(h.) (;) in(g') cru(f)ce(e') pro(f) hó(gh)mi(g)ne :(gf..) (::) 
Cu(h)jus(j') la(k)tus(j.) per(ixi)fo(h)rá(gfg)tum(h.) (;) flu(ixi)xit(ivHG') a(h)qua(hg) et(fe) sán(gh)gui(g)ne :(gf..) (::) 
E(h)sto(j') no(k)bis(j.) prae(ixi)gu(h)stá(gfg)tum(h.) (;) mor(ixi)tis(ivHG) in(hg) ex(fe)á(gh)mi(g)ne.(gf..) (::) 
O(fg!hv) Je(f)su(ixi.) dul(ixivHG)cis!(h.) (::) 
O(fg!hv) Je(f)su(ixi.) pi(ixivHG)e!(h.) (::) 
O(h./jkj) Je(ixivHG)su(h.) fi(f)li(gh) Ma(ixi)rí(hg)ae.(gf..) (::)` }
    ]
  },
  {
    ancre: 'o-sacrum-convivium',
    titre: 'O sacrum convívium, mode V',
    origine: { type: 'gregobase', numero: 2299, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2299.gabc' },
    entete: String.raw`name: O sacrum convivium;
office-part: Antiphona;
mode: 5;
mode-differentia: a;
annotation: Ant.;
annotation: 5 a.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'cb3',
    pieces: [
      { element: 0, gabc: String.raw`O(f_ee) sa(d_f!hhi)crum(h) con(i_[uh:l]j)ví(k_[hl:1]j)vi(ih)um !(h.) *(;) in(hh) quo(fef) Chri(gh)stus(gvFE'f) sú(de!fgf)mi(e[ll:1]d)tur :(d.) (:) re(f)có(hij)li(ih)tur(h.) me(df!gh)mó(ivHGF')ri(g)a(h'_) (,) pas(h)si(jkl)ó(kvJI')nis(h) e(ijii)jus :(h.) (:) mens(i) im(ghi)plé(hvGF)tur(ef) grá(h)ti(gvFE)a :(def.) (;) et(ggf) fu(ehhi)tú(hf/gh)rae(gvFE') gló(d)ri(efe)ae(d.) (;) no(hi'k)bis(j) pi(kl)gnus(kvJI'H) da(ijii)tur,(h.) (;) al(k)le(kvJIH'ivH'GF'ghh//hf'/ge.def!gvFEf.)(,)(hihfef//def)lú(gvFE'e[ll:1]d~){ia}.(d.) (::) <eu>E(h) u(h) o(i) u(g) a(h) e.</eu>(f.) (::)` }
    ]
  },
  {
    ancre: 'panis-angelicus',
    titre: 'Panis angélicus, mode IV',
    origine: { type: 'gregobase', numero: 3334, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3334.gabc' },
    entete: String.raw`name: Panis angelicus I;
office-part: Hymnus;
mode: 4;
annotation: Hymn.;
annotation: 4.;
book: The Liber Usualis, 1961 & Cantus selecti, 1957;
transcriber: Quotidianus;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`PA(dh'!iv)nis(h) an(hg)gé(h!iwj)li(ivHG)cus(h.) (,) fit(h) pa(f')nis(g) hó(g')mi(f)num;(e.) (;) 
Dat(f') pa(g)nis(fgh) caé(f')li(e)cus(d.) (,) fi(f)gú(d')ris(c) tér(ef)mi(d)num :(d.) (:) 
O(h) res(i) mi(ji)rá(g')bi(h)lis!(g.) (,) man(ih)dú(i)cat(ji) Dó(h')mi(g)num(h.) (;) 
Pau(ixdh'!iv)per,(h') ser(g)vus,(fvED') et(e) hú(fg)mi(f)lis.(e.) (::)` },
      { element: 1, gabc: String.raw`2. Te(dh'!iv) tri(h)na(hg) Dé(h!iwj)i(ivHG)tas(h.) (,) ú(h)na(f')que(g) pó(g')sci(f)mus :(e.) (;) 
Sic(f') nos(g) tu(fgh) ví(f')si(e)ta,(d.) (,) sic(f)ut(d') te(c) có(ef)li(d)mus;(d.) (:) 
Per(h) tu(i)as(ji) sé(g')mi(h)tas(g.) (,) duc(ih) nos(i) quo(ji) tén(h')di(g)mus,(h.) (;) 
Ad(ixdh'!iv) lu(h')cem(g) quam(fvED') in(e)há(fg)bi(f)tas.(e.) (::) A(efe)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'ecce-panis',
    titre: 'Ecce panis Angelórum, mode VII',
    origine: { type: 'gregobase', numero: 3025, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3025.gabc' },
    entete: String.raw`name: Ecce panis Angelorum;
office-part: Sequentia;
mode: 7;
annotation: Seq.;
annotation: 7.;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`EC(i)ce(h') pa(i)nis(g') An(h)ge(f')ló(d)rum,(e.) (;)
Fa(e)ctus(g') ci(i)bus(i') vi(j)a(h')tó(i)rum :(i.) (;)
Ve(j')re(k) pa(l')nis(k) fi(ji)li(h')ó(i)rum,(i.) (;)
Non(i) mit(g')tén(h)dus(fe) cá(d')ni(e)bus.(e.) (::)` },
      { element: 1, gabc: String.raw`In(i) fi(h')gú(i)ris(g') prae(h)si(f')gná(d)tur,(e.) (;)
Cum(e) I(g')sa(i)ac(i') im(j)mo(h')lá(i)tur,(i.) (;)
A(j')gnus(k) Pa(l')schae(k) de(ji)pu(h')tá(i)tur,(i.) (;)
Da(i)tur(g') man(h)na(fe) pá(d')tri(e)bus.(e.) (::)` },
      { element: 2, gabc: String.raw`Bo(e')ne(e) Pa(f')stor,(e) pa(g')nis(h) ve(ij)re,(i.) (;)
Je(j)su,(k') no(j)stri(i') mi(j)se(gf)ré(h)re :(i.) (;)
Tu(e) nos(g') pa(i)sce,(i') nos(j) tu(h')é(i)re,(i.) (;)
Tu(i) nos(j') bo(h)na(f') fac(h) vi(g')dé(f)re(e.) (;)
In(d') ter(f)ra(hi) vi(e)vén(f')ti(e)um.(e.) (::)` },
      { element: 3, gabc: String.raw`Tu(e') qui(e) cun(f')cta(e) scis(g') et(h) va(ij)les,(i.) (;)
Qui(j) nos(k') pa(j)scis(i') hic(j) mor(gf)tá(h)les :(i.) (;)
Tu(e)os(g') i(i)bi(i') com(j)men(h')sá(i)les,(i.) (;)
Co(i)hae(j')ré(h)des(f') et(h) so(g')dá(f)les(e.) (;)
Fac(d') san(f)ctó(hi)rum(e) cí(f')vi(e)um.(e.) (::) A(efe)men.(de..) (::)` }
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
      { element: 0, gabc: String.raw`Tan(e)tum(e) er(f)go(ed) Sa(g)cra(g)mén(hj)tum(j.) (,) Ve(jk)ne(j)ré(j)mur(i) cér(h)nu(j)i :(ihg.) (;) Et(g) an(h)tí(j)quum(i) do(h)cu(g)mén(h)tum(g.) (,) No(h)vo(i) ce(g)dat(g) rí(e)tu(h)i :(h.d.) (:) Prae(e)stet(g) fi(g)des(e) sup(g)ple(h)mén(h)tum(g.) (,) Sén(h)su(i)um(g) de(hg)fé(fe)ctu(d)i.(e.) (::)` },
      { element: 1, gabc: String.raw`2. Ge(e)ni(e)tó(f)ri,(ed) Ge(g)ni(g)tó(hj)que(j.) (,) Laus(jk) et(j) iu(j)bi(i)lá(h)ti(j)o,(ihg.) (;) Sa(g)lus,(h) ho(j)nor,(i) vir(h)tus(g) quo(h)que(g.) (,) Sit(h) et(i) be(g)ne(g)dí(e)cti(h)o :(h.d.) (:) Pro(e)ce(g)dén(g)ti(e) ab(g) u(h)tró(h)que(g.) (,) Com(h)par(i) sit(g) lau(hg)dá(fe)ti(d)o.(e.) (::) A(efe)men.(d.e.) (::)` }
    ]
  },
  {
    ancre: 'adoremus-in-aeternum',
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
      { element: 0, gabc: String.raw`AD(f)o(e')ré(f)mus(e_[oh:h][ll:1]d) in(h) ae(i)tér(h_g)num(f.) (,) san(f)ctís(e')si(f)mum(e[ll:1]d) Sa(ef)cra(e)mén(d.)tum.(d.) (::)` },
      { element: 2, gabc: String.raw`<i>Ps.</i> Lau(d)dá(f)te(h) Dó(h)mi(h)num(h) o(h)mnes(h) gen(i)tes :(h.) *(:) lau(h)dá(h)te(h) e(h)um(h) o(i')mnes(g) pó(h')pu(f)li.(f.) (::)` },
      { element: 3, gabc: String.raw`Quó(d)ni(f)am(h) con(h)fir(h)má(h)ta(h) est(h) su(h)per(h) nos(h) mi(h)se(h)ri(h)cór(h)di(h)a(h) e(i)jus :(h.) *(:) et(h) vé(h)ri(h)tas(h) Dó(h)mi(h)ni(h) ma(h)net(h) in(i) ae(g')tér(h)num.(f.) (::)` },
      { element: 4, gabc: String.raw`Ad(f)o(e')ré(f)mus.(e_[oh:h][ll:1]d) (::)` },
      { element: 5, gabc: String.raw`Gló(d)ri(f)a(h) Pa(h)tri,(h) et(h) Fí(i')li(h)o,(h.) *(:) et(h) Spi(h)rí(i')tu(g)i(g') San(h)cto.(f.) (::)` },
      { element: 6, gabc: String.raw`Sic(d)ut(f) e(h)rat(h) in(h) prin(h)cí(h)pi(h)o,(h) et(h) nunc,(h) et(h) sem(i)per :(h.) *(:) et(h) in(h) saé(h)cu(h)la(h) sae(h)cu(h)ló(i)rum.(g') A(h)men.(f.) (::)` },
      { element: 7, gabc: String.raw`Ad(f)o(e')ré(f)mus.(e_[oh:h][ll:1]d) (::)` }
    ]
  },
  {
    ancre: 'pange-lingua',
    titre: 'Pange lingua, mode III',
    origine: { type: 'gregobase', numero: 1310, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1310.gabc' },
    entete: String.raw`name: Pange lingua... Corporis;
office-part: Hymnus;
mode: 3;
annotation: Hymn.;
annotation: 3.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`PAn(e)ge(e') lin(f)gua(e[ll:1]d) glo(g')ri(g)ó(hj)si(j.) (,) Cór(jk)po(j)ris(j') my(i)sté(h')ri(j)um,(ivHG.) (:) San(g)gui(h')nís(j)que(i') pre(h)ti(g')ó(h)si,(g.) (,) Quem(h') in(i) mun(g')di(g) pré(e')ti(h)um(hd..) (:) Fru(e)ctus(g') ven(g)tris(e') ge(g)ne(h')ró(h)si(g.) (,) Rex(h) ef(i')fú(g)dit(hg) gén(fe)ti(d)um.(e.) (::)` },
      { element: 1, gabc: String.raw`2. No(e)bis(e') da(f)tus,(e[ll:1]d) no(g')bis(g) na(hj)tus(j.) (,) Ex(jk) in(j)tá(j')cta(i) Vír(h')gi(j)ne,(ivHG.) (:) Et(g) in(h') mun(j)do(i') con(h)ver(g')sá(h)tus,(g.) (,) Spar(h')so(i) ver(g')bi(g) sé(e')mi(h)ne,(hd..) (:) Su(e)i(g') mo(g)ras(e') in(g)co(h')lá(h)tus(g.) (,) Mi(h)ro(i') clau(g)sit(hg) ór(fe)di(d)ne.(e.) (::)` },
      { element: 2, gabc: String.raw`3. In(e) su(e')pré(f)mae(e[ll:1]d) no(g')cte(g) coe(hj)nae(j.) (,) Re(jk)cúm(j)bens(j') cum(i) frá(h')tri(j)bus,(ivHG.) (:) Ob(g)ser(h')vá(j)ta(i') le(h)ge(g') ple(h)ne(g.) (,) Ci(h')bis(i) in(g') le(g)gá(e')li(h)bus,(hd..) (:) Ci(e)bum(g') tur(g)bae(e') du(g)o(h')dé(h)nae(g.) (,) Se(h) dat(i') su(g)is(hg) má(fe)ni(d)bus.(e.) (::)` },
      { element: 3, gabc: String.raw`4. Ver(e)bum(e') ca(f)ro,(e[ll:1]d) pa(g')nem(g) ve(hj)rum(j.) (,) Ver(jk)bo(j) car(j')nem(i) éf(h')fi(j)cit :(ivHG.) (:) Fit(g)que(h') san(j)guis(i') Chri(h)sti(g') me(h)rum,(g.) (,) Et(h') si(i) sen(g')sus(g) dé(e')fi(h)cit,(hd..) (:) Ad(e) fir(g')mán(g)dum(e') cor(g) sin(h')cé(h)rum(g.) (,) So(h)la(i') fi(g)des(hg) súf(fe)fi(d)cit.(e.) (::)` },
      { element: 4, gabc: String.raw`* 5. Tan(e)tum(e') er(f)go(e[ll:1]d) Sa(g')cra(g)mén(hj)tum(j.) (,) Ve(jk)ne(j)ré(j')mur(i) cér(h')nu(j)i :(ivHG.) (:) Et(g) an(h')tí(j)quum(i') do(h)cu(g')mén(h)tum(g.) (,) No(h')vo(i) ce(g')dat(g) rí(e')tu(h)i :(hd..) (:) Prae(e)stet(g') fi(g)des(e') sup(g)ple(h')mén(h)tum(g.) (,) Sén(h)su(i')um(g) de(hg)fé(fe)ctu(d)i.(e.) (::)` },
      { element: 5, gabc: String.raw`6. Ge(e)ni(e')tó(f)ri,(e[ll:1]d) Ge(g')ni(g)tó(hj)que(j.) (,) Laus(jk) et(j) ju(j')bi(i)lá(h')ti(j)o,(ivHG.) (:) Sa(g)lus,(h') ho(j)nor,(i') vir(h)tus(g') quo(h)que(g.) (,) Sit(h') et(i) be(g')ne(g)dí(e')cti(h)o :(hd..) (:) Pro(e)ce(g')dén(g)ti(e') ab(g) u(h')tró(h)que(g.) (,) Com(h)par(i') sit(g) lau(hg)dá(fe)ti(d)o.(e.) (::) A(efe)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'sacris-solemniis',
    titre: 'Sacris solémniis, mode IV',
    origine: { type: 'gregobase', numero: 2274, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2274.gabc' },
    entete: String.raw`name: Sacris solemniis;
office-part: Hymnus;
mode: 4;
annotation: Hymn.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`SA(dh'!iv)cris(h) sol(hg)é(h!iwj)mni(ivHG)is(h.) (,) jun(h)cta(f') sint(g) gáu(g')di(f)a,(e.) (;) Et(f') ex(g) prae(fgh)cór(f')di(e)is(d.) (,) so(f)nent(d') prae(c)có(ef)ni(d)a :(d.) (:) Re(h')cé(i)dant(ji) vé(g')te(h)ra,(g.) (,) no(ih)va(i) sint(ji) ó(h')mni(g)a,(h.) (;) Cor(ixdh'!iv)da,(h') vo(g)ces(fvED') et(e) ó(fg)pe(f)ra.(e.) (::)` },
      { element: 1, gabc: String.raw`2. No(dh'!iv)ctis(h) re(hg)có(h!iwj)li(ivHG)tur(h.) (,) coe(h)na(f') no(g)vís(g')si(f)ma,(e.) (;) Qua(f') Chri(g)stus(fgh) cré(f')di(e)tur(d.) (,) a(f)gnum(d') et(c) á(ef)zy(d)ma(d.) (:) De(h')dís(i)se(ji) frá(g')tri(h)bus,(g.) (,) jux(ih)ta(i) le(ji)gí(h')ti(g)ma(h.) (;) Pri(ixdh'!iv)scis(h') in(g)dúl(fvED')ta(e) pá(fg)tri(f)bus.(e.) (::)` },
      { element: 2, gabc: String.raw`3. Post(dh'!iv) a(h)gnum(hg) tý(h!iwj)pi(ivHG)cum,(h.) (,) ex(h)plé(f')tis(g) é(g')pu(f)lis,(e.) (;) Cor(f')pus(g) Do(fgh)mí(f')ni(e)cum(d.) (,) da(f)tum(d') di(c)scí(ef)pu(d)lis,(d.) (:) Sic(h') to(i)tum(ji) ó(g')mni(h)bus,(g.) (,) quod(ih) to(i)tum(ji) sín(h')gu(g)lis,(h.) (;) E(ixdh'!iv)jus(h') fa(g)té(fvED')mur(e) má(fg)ni(f)bus.(e.) (::)` },
      { element: 3, gabc: String.raw`4. De(dh'!iv)dit(h) fra(hg)gí(h!iwj)li(ivHG)bus(h.) (,) cór(h)po(f')ris(g) fér(g')cu(f)lum,(e.) (;) De(f')dit(g) et(fgh) trí(f')sti(e)bus(d.) (,) sán(f)gui(d')nis(c) pó(ef)cu(d)lum,(d.) (:) Di(h')cens :(i) Ac(ji)cí(g')pi(h)te(g.) (,) quod(ih) tra(i)do(ji) vá(h')scu(g)lum,(h.) (;) O(ixdh'!iv)mnes(h') ex(g) e(fvED')o(e) bí(fg)bi(f)te.(e.) (::)` },
      { element: 4, gabc: String.raw`5. Sic(dh'!iv) sa(h)cri(hg)fí(h!iwj)ci(ivHG)um(h.) (,) i(h)stud(f') in(g)stí(g')tu(f)it,(e.) (;) Cu(f')jus(g) of(fgh)fí(f')ci(e)um(d.) (,) com(f)mít(d')ti(c) vó(ef)lu(d)it(d.) (:) So(h')lis(i) pre(ji)sbý(g')te(h)ris,(g.) (,) qui(ih)bus(i) sic(ji) cón(h')gru(g)it.(h.) (;) Ut(ixdh'!iv) su(h')mant,(g) et(fvED') dent(e) cé(fg)te(f)ris.(e.) (::)` },
      { element: 5, gabc: String.raw`6. <sc>Pa</sc>(dh'!iv)<sc>nis</sc>(h) <sc>an</sc>(hg)<sc>gé</sc>(h!iwj)<sc>li</sc>(ivHG)<sc>cus</sc>(h.) (,) fit(h) pa(f')nis(g) hó(g')mi(f)num :(e.) (;) Dat(f') pa(g)nis(fgh) caé(f')li(e)cus(d.) (,) fi(f)gú(d')ris(c) tér(ef)mi(d)num :(d.) (:) O(h') res(i) mi(ji)rá(g')bi(h)lis!(g.) (,) man(ih)dú(i)cat(ji) Dó(h')mi(g)num(h.) (;) Pau(ixdh'!iv)per,(h') ser(g)vus,(fvED') et(e) hú(fg)mi(f)lis.(e.) (::)` },
      { element: 6, gabc: String.raw`7. Te(dh'!iv) tri(h)na(hg) Dé(h!iwj)i(ivHG)tas(h.) (,) ú(h)na(f')que(g) pó(g')sci(f)mus,(e.) (;) Sic(f') nos(g) tu(fgh) ví(f')si(e)ta,(d.) (,) sic(f)ut(d') te(c) có(ef)li(d)mus :(d.) (:) Per(h') tu(i)as(ji) sé(g')mi(h)tas(g.) (,) duc(ih) nos(i) quo(ji) tén(h')di(g)mus,(h.) (;) Ad(ixdh'!iv) lu(h')cem(g) quam(fvED') in(e)há(fg)bi(f)tas.(e.) (::) A(efe)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'verbum-supernum',
    titre: 'Verbum supérnum, mode VIII',
    origine: { type: 'gregobase', numero: 53, livre: 'Liber Usualis, 1961', fichier: 'gregobase-53.gabc' },
    entete: String.raw`name: Verbum supernum prodiens nec;
office-part: Hymnus;
mode: 8;
annotation: Hymn.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`VEr(g)bum(gh!jvIH) su(gf)pér(hg)num(hih) pró(g')di(f)ens,(g.) (;) Nec(g) Pa(i')tris(j) lin(k)quens(ji) déx(hg)te(h)ram,(j.) (:) Ad(j) o(h')pus(j) su(g)um(gh) éx(hg)i(f)ens,(g.) (;) Ve(f)nit(hg) ad(hj) vi(ji)tae(hg) vé(e')spe(f)ram.(g.) (::)` },
      { element: 1, gabc: String.raw`2. In(g) mor(gh!jvIH)tem(gf) a(hg) di(hih)scí(g')pu(f)lo(g.) (;) Su(g)is(i') tra(j)dén(k)dus(ji) aé(hg)mu(h)lis,(j.) (:) Pri(j)us(h') in(j) vi(g)tae(gh) fér(hg)cu(f)lo(g.) (;) Se(f) trá(hg)di(hj)dit(ji) di(hg)scí(e')pu(f)lis.(g.) (::)` },
      { element: 2, gabc: String.raw`3. Qui(g)bus(gh!jvIH) sub(gf) bi(hg)na(hih) spé(g')ci(f)e(g.) (;) Car(g)nem(i') de(j)dit(k) et(ji) sán(hg)gui(h)nem :(j.) (:) Ut(j) dú(h')pli(j)cis(g) sub(gh)stán(hg)ti(f)ae(g.) (;) To(f)tum(hg) ci(hj)bá(ji)ret(hg) hó(e')mi(f)nem.(g.) (::)` },
      { element: 3, gabc: String.raw`4. Se(g) na(gh!jvIH)scens(gf) de(hg)dit(hih) só(g')ci(f)um,(g.) (;) Con(g)vé(i')scens(j) in(k) e(ji)dú(hg)li(h)um,(j.) (:) Se(j) mó(h')ri(j)ens(g) in(gh) pré(hg)ti(f)um,(g.) (;) Se(f) re(hg)gnans(hj) dat(ji) in(hg) praé(e')mi(f)um.(g.) (::)` },
      { element: 4, gabc: String.raw`+ 5. O(g) <sc>Sa</sc>(gh!jvIH)<sc>lu</sc>(gf)<sc>tá</sc>(hg)<sc>ris</sc>(hih) <sc>hó</sc>(g')<sc>sti</sc>(f)<sc>a</sc>,(g.) (;) Quae(g) cae(i')li(j) pan(k)dis(ji) ó(hg)sti(h)um,(j.) (:) Bel(j)la(h') pre(j)munt(g) ho(gh)stí(hg)li(f)a,(g.) (;) Da(f) ro(hg)bur,(hj) fer(ji) au(hg)xí(e')li(f)um.(g.) (::)` },
      { element: 5, gabc: String.raw`6. U(g)ni(gh!jvIH) tri(gf)nó(hg)que(hih) Dó(g')mi(f)no(g.) (;) Sit(g) sem(i')pi(j)tér(k)na(ji) gló(hg)ri(h)a,(j.) (:) Qui(j) vi(h')tam(j) si(g)ne(gh) tér(hg)mi(f)no(g.) (;) No(f)bis(hg) do(hj)net(ji) in(hg) pá(e')tri(f)a.(g.) (::) A(ghg)men.(fg..) (::)` }
    ]
  },
  {
    ancre: 'lauda-sion',
    titre: 'Lauda Sion, mode VII',
    origine: { type: 'gregobase', numero: 308, livre: 'Liber Usualis, 1961', fichier: 'gregobase-308.gabc' },
    entete: String.raw`name: Lauda Sion;
office-part: Sequentia;
mode: 7;
annotation: Seq.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`LAu(c)da(e) Si(f)on(e) Sal(h)va(g)tó(f)rem,(e.) (;) Lau(f)da(g) du(e)cem(c) et(d) pa(c)stó(bc)rem,(e.) (;) In(f) hy(g)mnis(f) et(e) cán(d)ti(e)cis.(e.) (::)` },
      { element: 1, gabc: String.raw`2. Quan(c)tum(e) pot(f)es,(e) tan(h)tum(g) au(f)de :(e.) (;) Qui(f)a(g) ma(e)jor(c) o(d)mni(c) lau(bc)de,(e.) (;) Nec(f) lau(g)dá(f)re(e) súf(d)fi(e)cis.(e.) (::)` },
      { element: 2, gabc: String.raw`3. Lau(g)dis(e) the(f)ma(e) spe(i)ci(h)á(gvFE'f)lis,(g.) (;) Pa(g)nis(f) vi(h)vus(e) et(c) vi(d)tá(c)lis(b.) (;) Hó(f)di(g)e(f) pro(e)pó(d)ni(e)tur.(e.) (::)` },
      { element: 3, gabc: String.raw`4. Quem(g) in(e) sa(f)crae(e) men(i)sa(h) coe(gvFE'f)nae,(g.) (;) Tur(g)bae(f) fra(h)trum(e) du(c)o(d)dé(c)nae(b.) (;) Da(f)tum(g) non(f) am(e)bí(d)gi(e)tur.(e.) (::)` },
      { element: 4, gabc: String.raw`5. Sit(e) laus(i) ple(j)na,(h) sit(i) so(gf)nó(h)ra,(i.) (;) Sit(i) ju(h)cún(g)da,(f) sit(h) de(i)có(i)ra(e.) (;) Men(f)tis(g) ju(f)bi(e)lá(d)ti(e)o.(e.) (::)` },
      { element: 5, gabc: String.raw`6. Di(e)es(d) e(cb)nim(a) sol(e)é(f)mnis(e) á(d)gi(e)tur,(e.) (;) In(e) qua(d) men([ull:1{1]cb)sae(a[ull:}]) pri(e)ma(f) re(e)có(d)li(e)tur(e.) (;) Hu(h)jus(g) in(f)sti(e)tú(d)ti(e)o.(e.) (::)` },
      { element: 6, gabc: String.raw`7. In(e) hac(i) men(j)sa(h) no(i)vi(gf) Re(h)gis,(i.) (;) No(i)vum(h) Pa(g)scha(f) no(h)vae(i) le(i)gis,(e.) (;) Pha(f)se(g) ve(f)tus(e) tér(d)mi(e)nat.(e.) (::)` },
      { element: 7, gabc: String.raw`8. Ve(e)tu(d)stá(cb)tem(a) nó(ef)vi(d)tas,(e.) (;) Um(e)bram(d) fu([ull:1{1]cb)gat(a[ull:}]) vé(ef)ri(d)tas,(e.) (;) No(h)ctem(g) lux(f) e(e)lí(d)mi(e)nat.(e.) (::)` },
      { element: 8, gabc: String.raw`9. Quod(i) in(h) coe(i)na(ij) Chri(l)stus(k) ges(j)sit,(i.) (;) Fa(l)ci(k)én(j)dum(h) hoc(i) ex(j)prés(i)sit(e.) (;) In(f) su(g)i(f) me(e)mó(d)ri(e)am.(e.) (::)` },
      { element: 9, gabc: String.raw`10. Do(i)cti(h) sa(i)cris(ij) in(l)sti(k)tú(j)tis,(i.) (;) Pa(l)nem,(k) vi(j)num(h) in(i) sa(j)lú(i)tis(e.) (;) Con(f)se(g)crá(f)mus(e) hó(d)sti(e)am.(e.) (::)` },
      { element: 10, gabc: String.raw`11. Do(i)gma(h) da(i)tur(h) chri(k)sti(j)á(i)nis,(h.) (;) Quod(h) in(i) car(k)nem(j) trans(i)it(h) pa(i)nis,(i.) (;) Et(i) vi(g)num(h) in(fe) sán(d)gui(e)nem.(e.) (::)` },
      { element: 11, gabc: String.raw`12. Quod(i) non(h) ca(i)pis,(h) quod(k) non(j) vi(i)des,(h.) (;) A(h)ni(i)mó(k)sa(j) fir(i)mat(h) fi(i)des,(i.) (;) Prae(i)ter(g) re(h)rum(fe) ór(d)di(e)nem.(e.) (::)` },
      { element: 12, gabc: String.raw`13. Sub(i) di(h)vér(gh)sis(fe) spe(g)ci(h)é(ij)bus,(i.) (;) Si(h)gnis(i) tan(k)tum,(j) et(i) non(h) re(g)bus,(f.) (;) La(h)tent(i) res(e) ex(f)í(g)mi(f)ae.(e.) (::)` },
      { element: 13, gabc: String.raw`14. Ca(i)ro(h) ci(gh)bus,(fe) san(g)guis(h) po(ij)tus :(i.) (;) Ma(h)net(i) ta(k)men(j) Chri(i)stus(h) to(g)tus(f.) (;) Sub(h) u(i)trá(e)que(f) spé(g)ci(f)e.(e.) (::)` },
      { element: 14, gabc: String.raw`15. A(i) su(ij)mén(l)te(i) non(l) con(k)cí(j)sus,(i.) (;) Non(j) con(k)frá(l)ctus,(k) non(j) di(i)ví(i)sus :(g.) (;) In(i)te(g)ger(h) ac(fe)cí(d)pi(e)tur.(e.) (::)` },
      { element: 15, gabc: String.raw`16. Su(i)mit(ij) u(l)nus,(i) su(l)munt(k) mil(j)le :(i.) (;) Quan(j)tum(k) i(l)sti,(k) tan(j)tum(i) il(i)le :(g.) (;) Nec(i) sum(g)ptus(h) con(fe)sú(d)mi(e)tur.(e.) (::)` },
      { element: 16, gabc: String.raw`17. Su(e)munt(i) bo(i)ni,(h) su(i)munt(k) ma(jvIH)li :(i.) (;) Sor(i)te(j) ta(h)men(f) in(h)ae(i)quá(h)li,(g.) (;) Vi(e)tae(f) vel(e) in(f)té(d)ri(e)tus.(e.) (::)` },
      { element: 17, gabc: String.raw`18. Mors(e) est(i) ma(i)lis,(h) vi(i)ta(k) bo(jvIH)nis :(i.) (;) Vi(i)de(j) pa(h)ris(f) sum(h)pti(i)ó(h)nis(g.) (;) Quam(e) sit(f) dis(e)par(f) éx(d)i(e)tus.(e.) (::)` },
      { element: 18, gabc: String.raw`19. Fra(h)cto(g) de(f)mum(e) sa(f)cra(d)mén(e)to,(e.) (;) Ne(e) va(g)cíl(i)les,(i) sed(j) me(h)mén(i)to(i.) (;) Tan(i)tum(i) es(j)se(h) sub(i) frag(j)mén(i)to,(g.) (;) Quan(i)tum(g) to(h)to(fe) té(d)gi(e)tur.(e.) (::)` },
      { element: 19, gabc: String.raw`20. Nul(h)la(g) re(f)i(e) fit(f) scis(d)sú(e)ra :(e.) (;) Si(e)gni(g) tan(i)tum(i) fit(j) fra(h)ctú(i)ra,(i.) (;) Qua(i) nec(i) sta(j)tus,(h) nec(i) sta(j)tú(i)ra(g.) (;) Si(i)gná(g)ti(h) mi(fe)nú(d)i(e)tur.(e.) (::)` },
      { element: 20, gabc: String.raw`21. <sc>Ec</sc>(i)<sc>ce</sc>(h) <sc>Pa</sc>(i)<sc>nis</sc>(g) <sc>An</sc>(h)<sc>ge</sc>(f)<sc>ló</sc>(d)<sc>rum</sc>,(e.) (;) Fa(e)ctus(g) ci(i)bus(i) vi(j)a(h)tó(i)rum :(i.) (;) Ve(j)re(k) pa(l)nis(k) fi(ji)li(h)ó(i)rum,(i.) (;) Non(i) mit(g)tén(h)dus(fe) cá(d)ni(e)bus.(e.) (::)` },
      { element: 21, gabc: String.raw`22. In(i) fi(h)gú(i)ris(g) prae(h)si(f)gná(d)tur,(e.) (;) Cum(e) I(g)sa(i)ac(i) im(j)mo(h)lá(i)tur,(i.) (;) A(j)gnus(k) Pa(l)schae(k) de(ji)pu(h)tá(i)tur,(i.) (;) Da(i)tur(g) man(h)na(fe) pá(d)tri(e)bus.(e.) (::)` },
      { element: 22, gabc: String.raw`23. Bo(e)ne(e) pa(f)stor,(e) pa(g)nis(h) ve(ij)re,(i.) (;) Je(j)su,(k) no(j)stri(i) mi(j)se(gf)ré(h)re :(i.) (;) Tu(e) nos(g) pa(i)sce,(i) nos(j) tu(h)é(i)re,(i.) (;) Tu(i) nos(j) bo(h)na(f) fac(h) vi(g)dé(f)re(e.) (;) In(d) ter(f)ra(hi) vi(e)vén(f)ti(e)um.(e.) (::)` },
      { element: 23, gabc: String.raw`24. Tu(e) qui(e) cun(f)cta(e) scis(g) et(h) va(ij)les,(i.) (;) Qui(j) nos(k) pa(j)scis(i) hic(j) mor(gf)tá(h)les :(i.) (;) Tu(e)os(g) i(i)bi(i) com(j)men(h)sá(i)les,(i.) (;) Co(i)he(j)ré(h)des(f) et(h) so(g)dá(f)les(e.) (;) Fac(d) san(f)ctó(hi)rum(e) cí(f)vi(e)um.(e.) (::)` },
      { element: 25, gabc: String.raw`A(efe)men.(de..) (,) Al(f)le(d)lú(fe~){ia}.(e.) (::) ()` }
    ]
  },
  {
    ancre: 'ave-maris-stella',
    titre: 'Ave, maris stella, mode I',
    origine: { type: 'gregobase', numero: 2232, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2232.gabc' },
    entete: String.raw`name: Ave maris stella (in sollemnitatis);
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`A(d[alt:Hic genuflectitur.])ve(hi) ma(g)ris(hi) stel(k)la,(jvIH'Gh.) (,) De(h')i(h) Ma(de)ter(g) al(fe)ma,(d.) (;) At(f)que(e') sem(g)per(h') Vir(h)go,(d!ew!fvEDC'_) (,) Fe(e)lix(g') cae(e)li(f') por(e)ta.(d.) (::)` },
      { element: 1, gabc: String.raw`2. Su(d)mens(hi) il(g)lud(hi) <nlba>A(k)ve</nlba>(jvIH'Gh.) (,) Ga(h')bri(h)é(de)lis(g) o(fe)re,(d.) (;) Fun(f)da(e') nos(g) in(h') pa(h)ce,(d!ew!fvEDC'_) (,) Mu(e)tans(g') He(e)vae(f') no(e)men.(d.) (::)` },
      { element: 2, gabc: String.raw`3. Sol(d)ve(hi) vin(g)cla(hi) re(k)is,(jvIH'Gh.) (,) Pro(h')fer(h) lu(de)men(g) cae(fe)cis :(d.) (;) Ma(f)la(e') no(g)stra(h') pel(h)le,(d!ew!fvEDC'_) (,) Bo(e)na(g') cun(e)cta(f') po(e)sce.(d.) (::)` },
      { element: 3, gabc: String.raw`4. Mon(d)stra(hi) t{<e>e</e>}(g) es(g)se(hi) ma(k)trem :(jvIH'Gh.) (,) Su(h')mat(h) per(de) te(g) pre(fe)ces,(d.) (;) Qui(f) pro(e') no(g)bis(h') na(h)tus,(d!ew!fvEDC'_) (,) Tu(e)lit(g') es(e)se(f') tu(e)us.(d.) (::)` },
      { element: 4, gabc: String.raw`5. Vir(d)go(hi) sin(g)gu(hi)lá(k)ris,(jvIH'Gh.) (,) In(h')ter(h) o(de)mnes(g) mi(fe)tis,(d.) (;) Nos(f) cul(e')pis(g) so(h')lú(h)tos,(d!ew!fvEDC'_) (,) Mi(e)tes(g') fac(e) et(f') ca(e)stos.(d.) (::)` },
      { element: 5, gabc: String.raw`6. Vi(d)tam(hi) prae(g)sta(hi) pu(k)ram,(jvIH'Gh.) (,) I(h')ter(h) pa(de)ra(g) tu(fe)tum :(d.) (;) Ut(f) vi(e')dén(g)tes(h') Je(h)sum,(d!ew!fvEDC'_) (,) Sem(e)per(g') col(e)lae(f')té(e)mur.(d.) (::)` },
      { element: 6, gabc: String.raw`7. Sit(d) laus(hi) De(g)o(hi) Pa(k)tri,(jvIH'Gh.) (,) Sum(h')mo(h) Chri(de)sto(g) de(fe)cus,(d.) (;) Spi(f)rí(e')tu(g)i(h') San(h)cto,(d!ew!fvEDC'_) (,) Tri(e)bus(g') ho(e)nor(f') u(e)nus.(d.) (::) A(ded)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'inviolata',
    titre: 'Invioláta, mode VI',
    origine: { type: 'gregobase', numero: 3027, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3027.gabc' },
    entete: String.raw`name: Inviolata;
office-part: Sequentia;
mode: 6;
annotation: Seq.;
annotation: 6.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Benjamin George;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`IN(f')vi(g)o(f')lá(g)ta,(h.) () ín(ixi')te(h)gra,(g') et(h) ca(g)sta(f') es(g) Ma(f')rí(g)a :(h.) (::) Quae(f') es(h) ef(ixi')fé(h)cta(g') fúl(h)gi(g)da(f') cae(g)li(f') por(g)ta.(h.) (::)` },
      { element: 1, gabc: String.raw`O(h') Ma(g)ter(f') al(g)ma(f') Chri(g)sti(h') ca(j)rís(ixi')si(g)ma :(h.) (::) Sús(h')ci(g)pe(f') pi(g)a(f') lau(g)dum(h') prae(j)có(ixi')ni(g)a.(h.) (::)` },
      { element: 2, gabc: String.raw`Te(f') nunc(f) flá(h')gi(ixi)tant(h.) de(h')vó(g)ta(f') cor(g)da(g) et(h') o(g)ra :(f.) (::) No(f')stra(f) ut(h') pu(ixi)ra(h.) pé(h')cto(g)ra(f') sint(g) et(g) cór(h')po(g)ra.(f.) (::)` },
      { element: 3, gabc: String.raw`Tu(f)a(f') per(h) pre(ixi')cá(h)ta(g') dul(h)cí(j')so(ixi)na :(h.) (::) No(f')bis(f) con(h')cé(ixi)das(h.) vé(h')ni(g)am(f') per(h) saé(j')cu(ixi)la.(h.) (::)` },
      { element: 4, gabc: String.raw`O(hh) be(g)ní(g.)gna!(f.) (::) O(hh) Re(g)gí(g.)na!(f.) (::) O(hh) Ma(g)rí(g.)a!(f.) (::) Quae(f) so(g)la(f.) in(f)vi(f')o(f)lá(ixfh!ivHG)ta(ge) per(gh)man(ghg)sí(fg!hvGF'g)sti.(gf..) (::)` }
    ]
  },
  {
    ancre: 'maria-mater-gratiae',
    titre: 'María, Mater grátiæ, mode II',
    origine: { type: 'gregobase', numero: 3030, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3030.gabc' },
    entete: String.raw`name: Maria Mater gratiae;
office-part: Hymnus;
mode: 2;
annotation: Hymn.;
annotation: 2.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Cantus selecti, 1957;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`MA(h)rí(h_g)a(e[ll:1]d) Ma(g)ter(hj) grá(ji)ti(h)ae,(i.) (;)
Dul(hk)cis(k) Pa(i)rens(ji) cle(h)mén(ih)ti(g)ae,(h.) (:)
Tu(k) nos(k') ab(i) ho(k)ste(klk) pró(ji)te(hi)ge,(ivHG.) (;)
Et(ji) mor(jk)tis(i) ho(ji)ra(h) sús(ih)ci(g)pe.(h.) (::)` },
      { element: 1, gabc: String.raw`2. Je(h)su(h_g) ti(e[ll:1]d)bi(g) sit(hj) gló(ji)ri(h)a,(i.) (;)
Qui(hk) na(k)tus(i) es(ji) de(h) Vír(ih)gi(g)ne,(h.) (:)
Cum(k) Patr<e>e</e>(k') et(i) al(k)mo(klk) Spí(ji)ri(hi)tu,(ivHG.) (;)
In(ji) sem(jk)pi(i)tér(ji)na(h) saé(ih)cu(g)la.(h.) (::) A(hih)men.(gh..) (::)` }
    ]
  },
  {
    ancre: 'salve-mater-misericordiae',
    titre: 'Salve, Mater misericórdiæ, mode V',
    origine: { type: 'gregobase', numero: 12111, livre: 'Cantus Mariales, 1906', fichier: 'gregobase-12111.gabc' },
    entete: String.raw`name: Salve mater misericordiae;
office-part: Canticum;
mode: 5;
annotation: Cant.;
annotation: 5.;
book: Cantus Mariales, 1906;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`Sal(g)ve(g) Ma(j)ter(j) (;) mi(j)se(i)ri(h)cór(g)di(h)æ,(g) (:) Ma(e)ter(e) De(g)i(g) (;) et(f) Ma(e)ter(d) vé(c)ni(d)æ,(c) (:) Ma(c)ter(c) spe(d)i(e) (;) et(d) Ma(e)ter(f) grá(g)ti(g)æ,(g) (:) Ma(g)ter(g) ple(h)na(g) (;) san(g)ctæ(f) læ(f)tí(g)ti(f)æ,(e) (;) O(d) Ma(e)rí(dd)a.(c) <sp>R/</sp>.(::)` },
      { element: 1, gabc: String.raw`Sal(g)ve(g) Ma(j)ter.(j) 1.(::)` },
      { element: 2, gabc: String.raw`Sal(e)ve(g) de(fe)cus(d) (;) hu(f)má(e)ni(d) gé(c)ne(d)ris,(e) (:) Sal(c)ve(e) Vir(g)go(h) (;) dí(j)gni(i)or(g) cæ(h)te(f)ris,(g) (:) Quæ(j) vir(j)gi(g)nes(h) (;) o(g)mnes(g) trans(f)gré(e)de(d)ris,(e) (:) Et(e) ál(c)ti(e)us(g) (;) se(e)des(f) in(g) sú(h)pe(i)ris,(j) (;) O(j) Ma(h)rí(kk)a.(j) <sp>R/</sp>.(::)` },
      { element: 3, gabc: String.raw`Sal(g)ve.(g) 2.(::)` },
      { element: 4, gabc: String.raw`Sal(e)ve(g) fe(fe)lix(d) (;) Vir(f)go(e) pu(d)ér(c)pe(d)ra:(e) (:) Nam(c) qui(e) se(g)det(h) (;) in(j) Pa(i)tris(g) déx(h)te(f)ra,(g) (:) Cæ(j)lum(j) re(g)gens,(h) (;) ter(g)ram(g) et(f) æ(e)the(d)ra,(e) (:) In(e)tra(c) tu(e)a(g) (;) se(e) clau(f)sit(g) ví(h)sce(i)ra,(j) (;) O(j) Ma(h)rí(kk)a.(j) <sp>R/</sp>.(::)` },
      { element: 5, gabc: String.raw`Sal(g)ve.(g) 3.(::)` },
      { element: 6, gabc: String.raw`Te(e) cre(g)á(fe)vit(d) (;) Pa(f)ter(e) in(d)gé(c)ni(d)tus,(e) (:) O(c)bum(e)brá(g)vit(h) (;) te(j) U(i)ni(g)gé(h)ni(f)tus,(g) (:) Fe(j)cun(j)dá(g)vit(h) (;) te(g) San(g)ctus(f) Spí(e)ri(d)tus,(e) (:) Tu(e) es(c) fa(e)cta(g) (;) to(e)ta(f) di(g)ví(h)ni(i)tus,(j) (;) O(j) Ma(h)rí(kk)a.(j) <sp>R/</sp>.(::)` },
      { element: 7, gabc: String.raw`Sal(g)ve.(g) 4.(::)` },
      { element: 8, gabc: String.raw`Te(e) cre(g)á(fe)vit(d) (;) De(f)us(e) mi(d)rá(c)bi(d)lem,(e) (:) Te(c) re(e)spé(g)xit(h) (;) an(j)cíl(i)lam(g) hú(h)mi(f)lem,(g) (:) Te(j) quæ(j)sí(g)vit(h) (;) spon(g)sam(g) a(f)má(e)bi(d)lem,(e) (:) Ti(e)bi(c) nun(e)quam(g) (;) fe(e)cit(f) con(g)sí(h)mi(i)lem,(j) (;) O(j) Ma(h)rí(kk)a.(j) <sp>R/</sp>.(::)` },
      { element: 9, gabc: String.raw`Sal(g)ve.(g) 5.(::)` },
      { element: 10, gabc: String.raw`Te(e) be(g)á(fe)tam(d) (;) lau(f)dá(e)re(d) cú(c)pi(d)unt(e) (:) O(c)mnes(e) ju(g)sti,(h) (;) sed(j) non(i) suf(g)fí(h)ci(f)unt;(g) (:) Mul(j)tas(j) lau(g)des(h) (;) de(g) te(g) con(f)cí(e)pi(d)unt,(e) (:) Sed(e) in(c) il(e)lis(g) (;) pror(e)sus(f) de(g)fí(h)ci(i)unt,(j) (;) O(j) Ma(h)rí(kk)a.(j) <sp>R/</sp>.(::)` },
      { element: 11, gabc: String.raw`Sal(g)ve.(g) 6.(::)` },
      { element: 12, gabc: String.raw`E(e)sto,(g) Ma(fe)ter,(d) (;) no(f)strum(e) so(d)lá(c)ti(d)um;(e) (:) No(c)strum(e) e(g)sto,(h) (;) tu(j) Vir(i)go,(g) gáu(h)di(f)um;(g) (:) Et(j) nos(j) tan(g)dem(h) (;) post(g) hoc(g) ex(f)sí(e)li(d)um,(e) (:) Læ(e)tos(c) jun(e)ge(g) (;) cho(e)ris(f) cæ(g)lé(h)sti(i)um,(j) (;) O(j) Ma(h)rí(kk)a.(j) <sp>R/</sp>.(::)` },
      { element: 13, gabc: String.raw`Sal(g)ve.(g) (::)` }
    ]
  },
  {
    ancre: 'gaude-dei-genitrix',
    titre: 'Gaude, Dei Génitrix, mode IV',
    origine: { type: 'gregobase', numero: 7258, livre: 'Cantus selecti, 1957', fichier: 'gregobase-7258.gabc' },
    entete: String.raw`name: Gaude Dei Genitrix;
office-part: Antiphona;
mode: 4;
annotation: Ant.;
annotation: 4.;
book: Cantus selecti, 1957;
transcriber: PDLopes;
commentary: Introductio Mysteria Gaudiosa;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`GAu(c)de(df) De(f)i(fe) Gé(de)ni(dc)trix,(c.) *(,) Vir(df~)go(f) im(ef)ma(gf)cu(de)lá(e.)ta;(e.) (;) gau(efg~)de,(g_[oh:h]f) (,) quae(e[ll:1]d) gáu(f')di(e)um(d) ab(ef) An(g)ge(g)lo(gf) sus(g)ce(ghg)pí(e.)sti;(e.) (:) gau(ixdh'!iv)de,(h.) (,) quae(hg) ge(ixhi)nu(hg)í(h)sti(g'_[oh:h]) (,) ae(g)tér(g')ni(f) lú(fe)mi(de)nis(dc) cla(d)ri(de)tá(e.)tem;(e.) (;) gau(f)de(e[ll:1]d) Ma(f)ter,(e.) (,) gau(d)de(c) san(df~)cta(f) De(e')i(f) Gé(gf)ni(g)trix(ghg) Vir(e.)go :(e.) (:) tu(dhhg) so(ixhi)la(h) ma(h)ter(h) in(hg~)nú(h)pta;(g.) (;) te(g) lau(gh)dat(g) o(g)mnis(fe) fa(de)ctú(ef)ra(e_[oh:h][ll:1]d) (,) Ge(dg)ni(gf)trí(g)cem(ghg) lu(e.)cis :(e.) (:) sis(c) pro(df) no(f)bis,(fe) quaé(de)su(d)mus,(c.) (,) per(cd)pé(e)tu(f)a(gf) in(g)ter(ghg)vén(e.)trix.(e.) (::)` }
    ]
  },
  {
    ancre: 'stabat-mater',
    titre: 'Stabat Mater, séquence, mode II',
    origine: { type: 'gregobase', numero: 681, livre: 'Liber Usualis, 1961', fichier: 'gregobase-681.gabc' },
    entete: String.raw`name: Stabat Mater;
office-part: Sequentia;
mode: 2;
annotation: Seq.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`STa(f)bat(e) Ma(f)ter(fg) do(i)lo(h)ró(g)sa(f.) (;) Jux(h)ta(g) cru(f)cem(fe) la(f)cri(g)mó(f)sa,(e.) (;) Dum(g) pen(h)dé(g)bat(f) Fí(e)li(f)us.(f.) (::)` },
      { element: 1, gabc: String.raw`2. Cu(f)jus(e) á(f)ni(fg)mam(i) ge(h)mén(g)tem,(f.) (;) Con(h)tri(g)stá(f)tam(fe) et(f) do(g)lén(f)tem,(e.) (;) Per(g)trans(h)í(g)vit(f) glá(e)di(f)us.(f.) (::)` },
      { element: 2, gabc: String.raw`3. O(j) quam(h) tri(j)stis(ji) et(g) af(h)flí(g)cta(f.) (;) Fu(g)it(h) il(i)la(hg) be(h)ne(g)dí(i)cta(j.) (;) Ma(j)ter(i) U(h)ni(g)gé(f)ni(e)ti!(f.) (::)` },
      { element: 3, gabc: String.raw`4. Quæ(j) mæ(h)ré(j)bat(ji) et(g) do(h)lé(g)bat,(f.) (;) Pi(g)a(h) Ma(i)ter,(hg) dum(h) vi(g)dé(i)bat(j.) (;) Na(j)ti(i) pœ(h)nas(g) ín(f)cly(e)ti.(f.) (::)` },
      { element: 4, gabc: String.raw`5. Quis(f) est(h) ho(i)mo(hg) qui(f) non(e) fle(f)ret,(g.) (;) Ma(h)trem(g) Chri(f)sti(fe) si(f) vi(e)dé(dxd)ret(c.) (;) In(f) tan(e)to(g) sup(h)plí(g)ci(f)o?(f.) (::)` },
      { element: 5, gabc: String.raw`6. Quis(f) non(h) pos(i)set(hg) con(f)tri(e)stá(f)ri,(g.) (;) Chri(h)sti(g) Ma(f)trem(fe) con(f)tem(e)plá(dxd)ri(c.) (;) Do(f)lén(e)tem(g) cum(h) Fí(g)li(f)o?(f.) (::)` },
      { element: 6, gabc: String.raw`7. Pro(f) pec(e)cá(c)tis(fe) su(g)æ(h) gen(g)tis(f.) (;) Vi(h)dit(j) Je(i)sum(hg) in(h) tor(g)mén(f)tis,(e.) (;) Et(g) fla(i)gél(g)lis(h) súb(g)di(f)tum.(f.) (::)` },
      { element: 7, gabc: String.raw`8. Vi(f)dit(e) su(c)um(fe) dul(g)cem(h) na(g)tum(f.) (;) Mo(h)ri(j)én(i)do(hg) de(h)so(g)lá(f)tum,(e.) (;) Dum(g) e(i)mí(g)sit(h) spí(g)ri(f)tum.(f.) (::)` },
      { element: 8, gabc: String.raw`9. E(f){ia}(f) Ma(h)ter,(hg) fons(f) a(g)mó(f)ris,(e.) (;) Me(g) sen(g)tí(h)re(gf) vim(h) do(i)ló(j)ris(j.) (;) Fac,(h) ut(h) te(g)cum(f) lú(e)ge(f)am.(f.) (::)` },
      { element: 9, gabc: String.raw`10. Fac(f) ut(f) ár(h)de(hg)at(f) cor(g) me(f)um(e.) (;) In(g) a(g)mán(h)do(gf) Chri(h)stum(i) De(j)um,(j.) (;) Ut(h) si(h)bi(g) com(f)plá(e)ce(f)am.(f.) (::)` },
      { element: 10, gabc: String.raw`11. San(j)cta(i) Ma(h)ter,(hg) i(h)stud(g) a(f)gas,(e.) (;) Cru(g)ci(h)fí(i)xi(hg) fi(i)ge(j) pla(h)gas(g.) (;) Cor(h)di(g) me(f)o(g) vá(h)li(g)de.(f.) (::)` },
      { element: 11, gabc: String.raw`12. Tu(j)i(i) na(h)ti(hg) vul(h)ne(g)rá(f)ti,(e.) (;) Tam(g) di(h)gná(i)ti(hg) pro(i) me(j) pa(h)ti,(g.) (;) Pœ(h)nas(g) me(f)cum(g) dí(h)vi(g)de.(f.) (::)` },
      { element: 12, gabc: String.raw`13. Fac(f) me(j) te(j)cum(ih) pi(j)e(i) fle(h)re,(g.) (;) Cru(h)ci(g)fí(i)xo(ih) con(g)do(h)lé(g)re,(f.) (;) Do(e)nec(f) e(g)go(h) ví(g)xe(f)ro.(f.) (::)` },
      { element: 13, gabc: String.raw`14. Jux(f)ta(j) cru(j)cem(ih) te(j)cum(i) sta(h)re,(g.) (;) Et(h) me(g) ti(i)bi(ih) so(g)ci(h)á(g)re(f.) (;) In(e) plan(f)ctu(g) de(h)sí(g)de(f)ro.(f.) (::)` },
      { element: 14, gabc: String.raw`15. Vir(h)go(hi) vír(j)gi(ji)num(j) præ(i)clá(h)ra,(g.) (;) Mi(h)hi(i) jam(h) non(hg) sis(h) a(g)má(f)ra :(e.) (;) Fac(g) me(i) te(g)cum(h) plán(g)ge(f)re.(f.) (::)` },
      { element: 15, gabc: String.raw`16. Fac(h) ut(hi) por(j)tem(ji) Chri(j)sti(i) mor(h)tem,(g.) (;) Pas(h)si(i)ó(h)nis(hg) fac(h) con(g)sór(f)tem,(e.) (;) Et(g) pla(i)gas(g) re(h)có(g)le(f)re.(f.) (::)` },
      { element: 16, gabc: String.raw`17. Fac(f) me(h) pla(g)gis(gh) vul(i)ne(h)rá(g)ri,(f.) (;) Fac(e) me(h) cru(i)ce(i) in(h)e(g)bri(h)á(i)ri,(j.) (;) Et(h) cru(g)ó(f)re(e) Fí(g)li(f)i.(f.) (::)` },
      { element: 17, gabc: String.raw`18. Flam(f)mis(h) ne(g) u(gh)rar(i) suc(h)cén(g)sus,(f.) (;) Per(e) te(h) Vir(i)go,(ih) sim(g) de(h)fén(i)sus(j.) (;) In(h) di(g)e(f) ju(e)dí(g)ci(f)i.(f.) (::)` },
      { element: 18, gabc: String.raw`19. Chri(h)ste,(f) cum(f) sit(fe) hinc(f) ex(g)í(h)re,(g.) (;) Da(h) per(j) Ma(j)trem(ji) me(j) ve(h)ní(g)re(f.) (;) Ad(e) pal(f)mam(g) vi(i)ctó(h)ri(g)æ.(f.) (::)` },
      { element: 19, gabc: String.raw`20. Quan(h)do(f) cor(f)pus(fe) mo(f)ri(g)é(h)tur,(g.) (;) Fac(h) ut(j) á(j)ni(ji)mæ(j) do(h)né(g)tur(f.) (;) Pa(e)ra(f)dí(g)si(i) gló(h)ri(g)a.(f.) (::)` },
      { element: 21, gabc: String.raw`A(fgf)men.(ef..) (::) Al(e)le(h)lú(gf~){ia}.(f.) (::)` }
    ]
  },
  {
    ancre: 'o-panis-dulcissime',
    titre: 'O panis dulcíssime, mode I',
    origine: { type: 'gregobase', numero: 3350, livre: 'Cantus selecti, 1957', fichier: 'gregobase-3350.gabc' },
    entete: String.raw`name: O panis dulcissime;
office-part: Sequentia;
mode: 1;
annotation: Seq.;
annotation: 1.;
book: Cantus selecti, 1957;
transcriber: MarkM;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`O(d') pa(e)nis(f) dul(g)cís(f')si(e)me,(d.) (;) O(f') fi(g)dé(h)lis(h) á(g')ni(f)mae(e.) (;) Vi(h')tá(d)lis(e) re(g)fé(f')cti(e)o!(d.) (::)` },
      { element: 1, gabc: String.raw`2. O(d') Pa(e)schá(f)lis(g) ví(f')cti(e)mae(d.) (;) A(f')gne(g) man(h)su<e>e</e>(h)tís(g')si(f)me,(e.) (;) Le(h')gá(d)lis(e) ob(g)lá(f')ti(e)o!(d.) (::)` },
      { element: 2, gabc: String.raw`3. Je(f')su(f) di(g)le(g)ctís(ixi')si(h)me,(g.) (;) Quae(e') sub(f) pa(g)nis(h) spé(g')ci(f)e(h.) (;) Ve(e')lá(f)ris(g) di(d)ví(f')ni(e)tus!(d.) (::)` },
      { element: 3, gabc: String.raw`4. Vi(f')ctu(f) mul(g)ti(g)fá(ixi')ri(h)e(g.) (;) Ré(e')cre(f)a(g) nos(h) grá(g')ti(f)ae(h.) (;) Se(e')pti(f)fór(g)mis(d) Spí(f')ri(e)tus!(d.) (::)` },
      { element: 4, gabc: String.raw`5. Su(h')mén(j)tem,(k) cum(k) sú(j')me(i)ris,(h.) (;) Qui(j')a(g) non(g) con(f)sú(g')me(h)ris,(h.) (;) Ae(f')tér(e)ne(d) vi(e)ví(c')fi(d)cas.(d.) (::)` },
      { element: 5, gabc: String.raw`6. Nam(h') re(j)á(k)tum(k) scé(j')le(i)ris(h.) (;) Do(j')no(g) tan(g)ti(f) mú(g')ne(h)ris(h.) (;) Cle(f')mén(e)ter(d) pu(e)rí(c')fi(d)cas.(d.) (::)` },
      { element: 6, gabc: String.raw`7. In(h') te(h) nos(g) ut(j) ú(i')ni(g)as,(h.) (;) Et(i') vir(j)tú(k)te(h) mú(j')ni(i)as,(h.) (;) Da(i') te(j) di(h)gne(i) sú(g')me(h)re.(h.) (::)` },
      { element: 7, gabc: String.raw`8. Ut(h') car(h)ná(g)les(j) fú(i')ri(g)as(h.) (;) Pro(i')pél(j)lens,(k) nos(h) fá(j')ci(i)as(h.) (;) Te(i')cum(j) pi(h)e(i) ví(g')ve(h)re.(h.) (::)` },
      { element: 8, gabc: String.raw`9. Sic(h') re(g)fé(g)cti(d) pó(f')cu(e)lis(d.) (;) Sán(f')gui(g)nis,(h) et(ixi) é(g')pu(ixi)lis(h.) (;) Tu(h')ae(g) car(e)nis(f) ó(e')pti(d)mis.(d.) (::)` },
      { element: 9, gabc: String.raw`10. Sae(h')cu(g)ló(g)rum(d) saé(f')cu(e)lis,(d.) (;) E(f')pu(g)lé(h)mur(ixi) sé(g')du(ixi)lis(h.) (;) In(h')vi(g)tá(e)ti(f) á(e')zy(d)mis.(d.) (::) A(ded)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'rorate-caeli',
    titre: 'Roráte, cæli (refrain), mode I',
    origine: { type: 'gregobase', numero: 2719, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2719.gabc' },
    entete: String.raw`name: Rorate caeli desuper;
office-part: Varia;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`RO(f)rá(gh)te(h.) cae(k')li(j) dé(ixji)su(h)per,(hg..) (;) et(h) nu(ixi')bes(h) plu(gf)ant(e) ju(fe)stum.(d.) (::) (Z-)` }
    ]
  },
  {
    ancre: 'rorate-caeli',
    titre: 'Roráte, cæli, premier verset',
    origine: { type: 'gregobase', numero: 2719, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2719-2.gabc' },
    entete: String.raw`name: Rorate caeli desuper;
office-part: Varia;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 3, gabc: String.raw`1. Ne(f) i(g)ra(h)scá(hg)ris(h) Dó(ixhi)mi(h)ne,(h.) (,) ne(h) ul(h)tra(h) me(h)mí(h)ne(h)ris(h) in(g)i(ixi)qui(h)tá(hg)tis :(f.) (:) ec(h)ce(ixi) cí(j)vi(j)tas(j) San(j)cti(j'_) fa(j)cta(j) est(j) de(j)sér(j)ta :(j.) (,) Si(j)on(j) de(j)sér(jk)ta(j) fa(ixji)cta(h) est :(h.) (;) Je(f)rú(gh)sa(h)lem(h.) de(ixgi)so(h)lá(hg)ta(f) est :(f.) (:) do(h)mus(h) san(h)cti(h)fi(h)ca(h)ti(h)ó(h)nis(h) tu(h)ae(h'_) et(h) gló(h)ri(g)ae(j) tu(ixji)ae,(h.) (;) u(f)bi(gh) lau(h)da(h)vé(ixhi)runt(h) te(h.) pa(gf)tres(e) no(fe)stri.(d.) (::) (Z-)` }
    ]
  },
  {
    ancre: 'rorate-caeli',
    titre: 'Roráte, cæli, deuxième verset',
    origine: { type: 'gregobase', numero: 2719, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2719-3.gabc' },
    entete: String.raw`name: Rorate caeli desuper;
office-part: Varia;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 5, gabc: String.raw`2. Pec(f)cá(gh)vi(h)mus,(h.) et(h) fa(h)cti(h) su(h)mus(h) tam(h)quam(g') im(h)mún(ixhi)dus(h) nos,(h.) (,) et(h') ce(g)cí(f')di(e)mus(d.) (;) qua(h)si(h) fó(h)li(h)um(g) u(ixi)ni(h)vér(hg)si :(f.) (:) et(h) in(ixi)i(j)qui(j)tá(j)tes(j) no(j)strae(j'_) qua(j)si(j) ven(j)tus(j) ab(k)stu(j)lé(ixji)runt(h) nos :(h.) (;) abs(f)con(gh)dí(h)sti(h) fá(h)ci(h)em(h) tu(h)am(h.) a(f) no(g)bis,(fe..) (:) et(f) al(gh)li(h)sí(h)sti(h) nos(h'_) in(h) ma(h)nu(h) in(h)i(ixhi)qui(h)tá(hvGF')tis(e) no(fe)strae.(d.) (::) (Z-)` }
    ]
  },
  {
    ancre: 'rorate-caeli',
    titre: 'Roráte, cæli, troisième verset',
    origine: { type: 'gregobase', numero: 2719, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2719-4.gabc' },
    entete: String.raw`name: Rorate caeli desuper;
office-part: Varia;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`3. Vi(f)de(gh) Dó(h)mi(h)ne,(h'_) af(h)fli(h)cti(h)ó(h)nem(h) pó(h)pu(g)li(j) tu(ixji)i,(h.) (;) et(h) mit(hk)te(j.) quem(ixi) mis(h)sú(hg)rus(f) es :(f.) (:) e(h)mít(ixi)te(j) A(j)gnum(j'_) do(j)mi(j)na(j)tó(jk)rem(j) ter(ixji)rae,(h.) (;) de(h) Pe(h)tra(h) de(h)sér(h)ti(h'_) ad(h) mon(h')tem(h) fí(ixgi)li(h)ae(h) Si(hg)on :(f.) (:) ut(f) áu(gh)fe(h)rat(h') i(h)pse(h'_) ju(h)gum(h') ca(h)pti(ixhi)vi(h)tá(hvGF')tis(e) no(fe)strae.(d.) (::) 
(Z-)` }
    ]
  },
  {
    ancre: 'rorate-caeli',
    titre: 'Roráte, cæli, quatrième verset',
    origine: { type: 'gregobase', numero: 2719, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2719-5.gabc' },
    entete: String.raw`name: Rorate caeli desuper;
office-part: Varia;
mode: 1;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`4. Con(f)so(g)lá(h')mi(h)ni,(h.) con(f)so(g)lá(h')mi(h)ni,(h.) pó(h)pu(g)le(j) me(ixji)us :(h.) (;) ci(h')to(h) vé(k')ni(j)et(j.) sa(ixi)lus(h) tu(hg)a :(f.) (:) qua(h)re(ixi) moe(j)ró(j)re(jk) con(j)sú(ixji)me(h)ris,(h.) (;) qui(h)a(h) in(h)no(h)vá(h)vit(h) te(gf) do(ixfi)lor?(h.) (:) Sal(k)vá(ixji)bo(h) te,(h'_) (,) no(h)li(g') ti(h)mé(fg)re,(fe..) (:) e(f)go(gh) e(h)nim(h'_) sum(h) Dó(k')mi(j)nus(j') De(ixi)us(h) tu(hg)us,(f.) (;) San(h)ctus(h) Is(ixhi)ra(h)el,(h'_) Red(g)ém(gf)ptor(e) tu(fe)us.(d.) (::) (Z-)` }
    ]
  },
  {
    ancre: 'veni-veni-emmanuel',
    titre: 'Veni, veni, Emmánuel, mode I',
    ref: 'G07',
    origine: { type: 'gregobase', numero: 7426, livre: 'GregoBase, sans livre vérifié', fichier: 'gregobase-7426.gabc' },
    entete: String.raw`name: Veni veni Emmanuel;
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;`,
    cle: 'cb4',
    pieces: [
      { element: 1, gabc: String.raw`VE(d)ni,(f') ve(h)ni,(h) Em(h)má(gih)nu(g)el,(f_) (,)
Cap(g)tí(h')vum(f) sol(d)ve(f) Is(gvED)ra(c)el,(d.) (;)
Qui(g) ge(g')mit(d) in(d) ex(e)sí(f_e)li(d)o(c_) (,)
Pri(f)vá(g')tus(h) De(h)i(h) Fí(gih)li(g)o.(f.) (:)

<sp>R/</sp> Gau(j)de,(j_) gau(h)de,(h_) Em(h)má(gih)nu(g)el(f_) (,)
Na(g)scé(h')tur(f) pro(d) te,(f) Is(gvED)ra(c)el.(d.) (::)` },
      { element: 2, gabc: String.raw`2. Ve(d)ni,(f') ve(h)ni,(h) Rex(h) gén(gih)ti(g)um,(f_) (,)
Ve(g)ni,(h') Red(f)ém(d)ptor(f) óm(gvED)ni(c)um:(d.) (;)
Ut(g) sal(g')ves(d) tu(d)os(e) fá(f_e)mu(d)los(c_) (,)
Pec(f)cá(g')ti(h) si(h)bi(h) cón(gih)sci(g)os.(f.) (:)

<sp>R/</sp> Gau(j)de,(j_) gau(h)de,(h_) Em(h)má(gih)nu(g)el(f_) (,)
Na(g)scé(h')tur(f) pro(d) te,(f) Is(gvED)ra(c)el.(d.) (::)` },
      { element: 3, gabc: String.raw`3. Ve(d)ni,(f') ve(h)ni,(h) O(h) O(gih)ri(g)ens,(f_) (,) 
So(g)lá(h')re(f) nos(d) ad(f)vé(gvED)ni(c)ens:(d.) (;)
No(g)ctis(g') de(d)pél(d)le(e) né(f_e)bu(d)las,(c_) (,)
Di(f)rás(g')que(h) no(h)ctis(h) té(gih)ne(g)bras.(f.) (:)

<sp>R/</sp> Gau(j)de,(j_) gau(h)de,(h_) Em(h)má(gih)nu(g)el(f_) (,)
Na(g)scé(h')tur(f) pro(d) te,(f) Is(gvED)ra(c)el.(d.) (::)` },
      { element: 4, gabc: String.raw`4. Ve(d)ni,(f') Cla(h)vis(h) Da(h)ví(gih)di(g)ca,(f_) (,) 
Re(g)gna(h') re(f)clú(d)de(f) c<sp>'ae</sp>(gvED)li(c)ca;(d.) (;)
Fac(g) i(g')ter(d) tu(d)tum(e) sú(f_e)pe(d)rum,(c_) (,)
Et(f) clau(g')de(h) vi(h)as(h) ín(gih)fe(g)rum.(f.) (:)

<sp>R/</sp> Gau(j)de,(j_) gau(h)de,(h_) Em(h)má(gih)nu(g)el(f_) (,)
Na(g)scé(h')tur(f) pro(d) te,(f) Is(gvED)ra(c)el.(d.) (::)` },
      { element: 5, gabc: String.raw`5. Ve(d)ni,(f') O(h) Jes(h)se(h) Vír(gih)gu(g)la:(f_) (,)
Ex(g) ho(h')stis(f) tu(d)os(f) ún(gvED)gu(c)la,(d.) (;)
De(g) spe(g')cu(d) tu(d)os(e) tár(f_e)ta(d)ri(c_) (,)
E(f)duc,(g') et(h) an(h)tro(h) bá(gih)ra(g)thri.(f.) (:)

<sp>R/</sp> Gau(j)de,(j_) gau(h)de,(h_) Em(h)má(gih)nu(g)el(f_) (,)
Na(g)scé(h')tur(f) pro(d) te,(f) Is(gvED)ra(c)el.(d.) (::)` },
      { element: 6, gabc: String.raw`6. Ve(d)ni,(f') ve(h)ni,(h) Ad(h)o(gih)ná(g)i,(f_) (,)
Qui(g) pó(h')pu(f)lo(d) in(f) Sí(gvED)na(c)i,(d.) (;)
Le(g)gem(g') de(d)dí(d)sti(e) vér(f_e)ti(d)ce,(c_) (,)
In(f) ma(g')je(h)stá(h)te(h) gló(gih)ri(g)æ.(f.) (:)

<sp>R/</sp> Gau(j)de,(j_) gau(h)de,(h_) Em(h)má(gih)nu(g)el(f_) (,)
Na(g)scé(h')tur(f) pro(d) te,(f) Is(gvED)ra(c)el.(d.) (::)` },
      { element: 7, gabc: String.raw`7. Ve(d)ni,(f') O(h) Sa(h)pi(h)én(gih)ti(g)a,(f_) (,)
Quæ(g) hic(h') di(f)spó(d)nis(f) óm(gvED)ni(c)a:(d.) (;)
Ve(g)ni,(g') vi(d)am(d) pru(e)dén(f_e)ti(d)æ(c_) (,)
Ut(f) dó(g')ce(h)as(h) et(h) gló(gih)ri(g)æ.(f.) (:)

<sp>R/</sp> Gau(j)de,(j_) gau(h)de,(h_) Em(h)má(gih)nu(g)el(f_) (,)
Na(g)scé(h')tur(f) pro(d) te,(f) Is(gvED)ra(c)el.(d.) (::)` }
    ]
  },
  {
    ancre: 'attende-domine',
    titre: 'Atténde, Dómine, mode V',
    origine: { type: 'gregobase', numero: 3021, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3021.gabc' },
    entete: String.raw`name: Attende Domine;
office-part: Varia;
mode: 5;
annotation: 5.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AT(c)tén(e')de(g) Dó(g')mi(g)ne,(g.) et(j') mi(i)se(g')ré(h)re,(g.) (;) qui(j)a(g') pec(d)cá(f')vi(g)mus(e) ti(e[ll:1]d)bi.(c.) (::) 
()` },
      { element: 1, gabc: String.raw`<i>Chorus repetit</i>( ) Atténde.() (Z-)` },
      { element: 2, gabc: String.raw`1. Ad(e') te(e) Rex(c') sum(d)me,(d_e) ó(h')mni(h)um(g') Red(h)ém(fe)ptor,(e.) (;) 
ó(g')cu(g)los(g') no(g)stros(e.) sub(f')le(g)vá(h')mus(g) flen(fe)tes :(d.) (;) 
ex(g')áu(h)di,(i') Chri(j)ste,(g.) sup(g')pli(d)cán(f')tum(e) pre(e[ll:1]d)ces.(c.) (::)` },
      { element: 3, gabc: String.raw`<sp>R/</sp>. At(c)tén(e')de(g) Dó(g')mi(g)ne.(g.) (::) ( Z-)` },
      { element: 4, gabc: String.raw`2. Déx(e')te(e)ra(c') Pa(d)tris,(d_e) la(h')pis(h) an(g')gu(h)lá(fe)ris,(e.) (;)
vi(g')a(g) sa(g')lú(g)tis,(e.) já(f')nu(g)a(h') cae(g)lé(fe)stis,(d.) (;)
áb(g')lu(h)e(i') no(j)stri(g.) má(g')cu(d)las(f') de(e)lí(e[ll:1]d)cti.(c.) (::)` },
      { element: 5, gabc: String.raw`<sp>R/</sp>. Atténde.( Z-)` },
      { element: 6, gabc: String.raw`3. Ro(e')gá(e)mus,(c') De(d)us,(d_e) tu(h')am(h) ma(g')je(h)stá(fe)tem :(e.) (;)
áu(g')ri(g)bus(g') sa(g)cris(e.) gé(f')mi(g)tus(h') ex(g)áu(fe)di :(d.) (;)
crí(g')mi(h)na(i') no(j)stra(g.) plá(g')ci(d)dus(f') in(e)dúl(e[ll:1]d)ge.(c.) (::)` },
      { element: 7, gabc: String.raw`<sp>R/</sp>. Atténde.( Z-)` },
      { element: 8, gabc: String.raw`4. Ti(e')bi(e) fa(c')té(d)mur(d_e) crí(h')mi(h)na(g') ad(h)mís(fe)sa :(e.) (;)
con(g')trí(g)to(g') cor(g)de(e.) pán(f')di(g)mus(h') oc(g)cúl(fe)ta :(d.) (;)
tu(g')a,(h) Red(i')ém(j)ptor,(g.) pí(g')e(d)tas(f') i(e)gnó(e[ll:1]d)scat.(c.) (::)` },
      { element: 9, gabc: String.raw`<sp>R/</sp>. Atténde.( Z-)` },
      { element: 10, gabc: String.raw`5. In(e')no(e)cens(c') ca(d)ptus,(d_e) nec(h') re(h)pú(g')gnans(h) du(fe)ctus,(e.) (;)
té(g')sti(g)bus(g') fal(g)sis(e.) pro(f') ím(g)pi(g)is(h') da(g)mná(fe)tus :(d.) (;)
quos(g') red(h)e(i')mí(j)sti,(g.) tu(g') con(d)sér(f')va,(e) Chri(e[ll:1]d)ste.(c.) (::)` },
      { element: 11, gabc: String.raw`<sp>R/</sp>. Atténde.( )` }
    ]
  },
  {
    ancre: 'ubi-caritas',
    titre: 'Ubi cáritas, mode VI',
    origine: { type: 'gregobase', numero: 1013, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1013.gabc' },
    entete: String.raw`name: Ubi caritas;
office-part: Antiphona;
mode: 6;
annotation: Ant.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`U(f)bi(f) cá(gh)ri(hg)tas(h) et(ixi) a(hg)mor,(h_g) (,) De(f)us(f) i(f)bi(g) est.(g.) (::)` },
      { element: 1, gabc: String.raw`<sp>V/</sp>. Con(f)gre(f)gá(gh)vit(hg) nos(h) in(ixi) u(hg)num(h_g) (,) Chri(f)sti(f) a(g)mor.(g.) (::) <sp>V/</sp>. Ex(f)sul(f)té(gh)mus,(hg) et(h) in(ixi) i(hg)pso(h_g) (,) ju(f)cun(f)dé(g)mur.(g.) (::) <sp>V/</sp>. Ti(f)me(g)á(f)mus,(gh) et(h) a(f)mé(gf)mus(d_c) De(g)um(h) vi(g)vum.(f.) (::) <sp>V/</sp>. Et(f) ex(g) cor(f)de(gh) di(h)li(f)gá(gf)mus(d_c) nos(g) sin(ghg)cé(fdf)ro.(f.) (::)` },
      { element: 2, gabc: String.raw`(Z-) 

<i>Ant.</i>() U(f)bi(f) cá(gh)ri(hg)tas(h) et(ixi) a(hg)mor,(h_g) (,) De(f)us(f) i(f)bi(g) est.(g.) (::)` },
      { element: 3, gabc: String.raw`<sp>V/</sp>. Si(f)mul(f) er(gh)go(hg) cum(h) in(ixi) u(hg)num(h_g) (,) con(f)gre(f)gá(g)mur :(g.) (::) <sp>V/</sp>. Ne(f) nos(f) men(gh)te(hg) di(h)vi(ixi)dá(hg)mur,(h_g) (,) ca(f)ve(f)á(g)mus.(g.) (::) <sp>V/</sp>. Ces(f)sent(g) júr(f)gi(gh)a(h) ma(f)lí(gf)gna,(d_c) ces(g)sent(h) li(g)tes.(f.) (::) <sp>V/</sp>. Et(f) in(g) mé(f)di(gh)o(h) no(f)stri(gf) sit(d_c) Chri(g)stus(ghg) De(fdf)us.(f.) (::)` },
      { element: 4, gabc: String.raw`(Z-) 

<i>Ant.</i>() U(f)bi(f) cá(gh)ri(hg)tas(h) et(ixi) a(hg)mor,(h_g) (,) De(f)us(f) i(f)bi(g) est.(g.) (::)` },
      { element: 5, gabc: String.raw`<sp>V/</sp>. Si(f)mul(f) quo(gh)que(hg) cum(h) be(ixi)á(hg)tis(h_g) (,) vi(f)de(f)á(g)mus.(g.) (::) <sp>V/</sp>. Glo(f)ri(f)án(gh)ter(hg) vul(h)tum(ixi) tu(hg)um,(h_g) (,) Chri(f)ste(f) De(g)us :(g.) (::) <sp>V/</sp>. Gáu(f)di(g)um,(f) quod(gh) est(h) im(f)mén(gf)sum,(d_c) at(g)que(h) pro(g)bum.(f.) (::) <sp>V/</sp>. Saé(f)cu(g)la(f) per(gh) in(h)fi(f)ní(gf)ta(d_c) sae(g)cu(ghg)ló(fdf)rum.(f.) (::) A(fgf)men.(ef..) (::)` }
    ]
  },
  {
    ancre: 'vexilla-regis',
    titre: 'Vexílla Regis, mode I',
    origine: { type: 'gregobase', numero: 2120, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2120.gabc' },
    entete: String.raw`name: Vexilla Regis prodeunt (tempore passionis);
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`VE(f)xíl(gh)la(ixi) Ré(hvGF')gis(g) pró(ghg)de(f)unt :(e[ll:1]d..) (;) Fúl(g)get(g') Crú(h)cis(fd) my(f)sté(ef)ri(d)um,(cd..) (:) Qua(d) ví(d')ta(f) mór(dc)tem(f) pér(fgh)tu(g)lit,(gf..) (;) Et(f) mór(ixfh!ivHG')te(h) ví(fd)tam(f) pró(ef)tu(d)lit.(cd..) (::)` },
      { element: 1, gabc: String.raw`2. Quae(f) vul(gh)ne(ixi)rá(hvGF')ta(g) lán(ghg)ce(f)ae(e[ll:1]d..) (;) Mu(g)cró(g')ne(h) di(fd)ro,(f) crí(ef)mi(d)num(cd..) (:) Ut(d) nos(d') la(f)vá(dc)ret(f) sór(fgh)di(g)bus,(gf..) (;) Ma(f)ná(ixfh!ivHG')vit(h) un(fd)d{<e>a</e>}(f) et(f) sán(ef)gui(d)ne.(cd..) (::)` },
      { element: 2, gabc: String.raw`3. Im(f)plé(gh)ta(ixi) sunt(hvGF') quae(g) cón(ghg)ci(f)nit(e[ll:1]d..) (;) Da(g)vid(g') fi(h)dé(fd)li(f) cár(ef)mi(d)ne,(cd..) (:) Di(d)cén(d')do(f) na(dc)ti(f)ó(fgh)ni(g)bus :(gf..) (;) Re(f)gná(ixfh!ivHG')vit(h) a(fd) li(f)gno(ef) De(d)us.(cd..) (::)` },
      { element: 3, gabc: String.raw`4. Ar(f)bor(gh) de(ixi)có(hg)r{<e>a</e>}(f') et(g) fúl(ghg)gi(f)da,(e[ll:1]d..) (;) Or(g)ná(g')ta(h) Re(fd)gis(f) púr(ef)pu(d)ra,(cd..) (:) E(d)lé(d')cta(f) di(dc)gno(f) stí(fgh)pi(g)te(gf..) (;) Tam(f) san(ixfh!ivHG')cta(h) mem(fd)bra(f) tán(ef)ge(d)re.(cd..) (::)` },
      { element: 4, gabc: String.raw`5. Be(f)á(gh)ta,(ixi) cu(hvGF')jus(g) brá(ghg)chi(f)is(e[ll:1]d..) (;) Pré(g)t{<e>i</e>}(g)um(g') pe(h)pén(fd)dit(f) saé(ef)cu(d)li :(cd..) (:) Sta(d)té(d')ra(f) fa(dc)cta(f) cór(fgh)po(g)ris,(gf..) (;) Tu(f)lít(ixfh!ivHG')que(h) prae(fd)dam(f) tár(ef)ta(d)ri.(cd..) (::)` },
      { element: 5, gabc: String.raw`6. 
<sc>O</sc>(f) 
<sc>Crux</sc>(gh) 
<sc>a</sc>(ixi)<sc>ve,</sc>(hvGF') 
<sc>spes</sc>(g) 
<sc>ú</sc>(ghg)<sc>ni</sc>(f)<sc>ca,</sc>(e[ll:1]d..) (;) 
Hoc(g) Pas(g')si(h)ó(fd)nis(f) tém(ef)po(d)re(cd..) (:) Pi(d)is(d') ad(f)áu(dc)ge(f) grá(fgh)ti(g)am,(gf..) (;) Re(f)ís(ixfh!ivHG')que(h) de(fd)le(f) crí(ef)mi(d)na.(cd..) (::)` },
      { element: 6, gabc: String.raw`7. Te,(f) fons(gh) sa(ixi)lú(hvGF')tis(g) Trí(ghg)ni(f)tas,(e[ll:1]d..) (;) Col(g)láu(g')det(h) o(fd)mnis(f) spí(ef)ri(d)tus :(cd..) (:) Qui(d)bus(d') Cru(f)cis(dc) vi(f)ctó(fgh)ri(g)am(gf..) (;) Lar(f)gí(ixfh!ivHG')ris,(h) ad(fd)de(f) praé(ef)mi(d)um.(cd..) (::) A(ded)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'media-vita',
    titre: 'Média vita, répons, mode IV',
    origine: { type: 'gregobase', numero: 3973, livre: 'Cantus selecti, 1957', fichier: 'gregobase-3973.gabc' },
    entete: String.raw`name: Media vita;
office-part: Responsorium;
mode: 4;
annotation: Resp.;
annotation: 4.;
book: Cantus selecti, 1957;
transcriber: MarkM;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`ME(d)di(e)a(f') vi(g)ta(fe..) (,) * in(dh) mor(h)te(gf) su(ghg'ge)mus :(e.) (;) quem(dh) quaé(h')ri(g)mus(ghg) ad(fe)ju(fgf)tó(g.)rem,(g.) (;) ni(gvFD)si(fgh) te(gh) Dó(gf)mi(egff)ne?(eef.) (:) qui(d) pro(e') pec(f)cá(g')tis(f) no(ffvE'D)stris(e[ll:1]d..) (;) ju(d!f'h)ste(g.) i(g)rá(g_[oh:h]f/gh)sce(egff)ris :(fe..) (:) * San(h_)cte(ixg./hiHG'gvFD.1) De(efg)us,(fe..) (;) San(h_)cte(ixg./hiHG'gvFD.1) for(efg)tis,(fe..) (;) San(h_)cte(ixg./hiHG'g) mi(d)sé(e')ri(f)cors(g') Sal(f)vá(fvED)tor,(e[ll:1]d..) (;) a(f')má(h)rae(g') mor(g)ti(d'_) (,) ne(g) tra(g_[oh:h]f/gh)das(egff) nos.(fe..) (::)` },
      { element: 2, gabc: String.raw`<sp>V/</sp>. 1. In(dh) te(gh) spe(h)ra(h)vé(ixivHG.hi!jvIH)runt(h.) (,) pa(fh)tres(hgh) no(fv_ED'e)stri;(d.) (;) spe(fvED)ra(ef)vé(gh)runt,(g.) (,) et(h) li(hj)be(h)rá(hvGF'ED'g)sti(g_[oh:h]f/gh) e(egff)os.(fe..) (::)` },
      { element: 3, gabc: String.raw`* San(h_)cte.(ixg./hiHG'gvFD.1) (::)` },
      { element: 4, gabc: String.raw`<sp>V/</sp>. 2. Ad(dh) te(gh) cla(h)ma(h)vé(ixivHG.hi!jvIH)runt(h.) (,) pa(fh)tres(hgh) no(fv_ED'e)stri;(d.) (;) cla(fvED)ma(ef)vé(gh)runt,(g.) (,) et(hj) non(h) sunt(hvGF'ED'g) con(g_[oh:h]f/gh)fú(egff)si.(fe..) (::)` },
      { element: 5, gabc: String.raw`* San(h_)cte.(ixg./hiHG'gvFD.1) (::)` },
      { element: 6, gabc: String.raw`Gló(dh)ri(gh)a(h) Pa(ixivHG.hi!jvIH)tri,(h.) (,) et(fh) Fí(hgh)li(fv_ED'e)o,(d.) (;) et(fvED) Spi(ef)rí(gh)tu(g)i(g_[oh:h]f/gh) San(egff)cto.(fe..) (::)` },
      { element: 7, gabc: String.raw`* San(h_)cte.(ixg./hiHG'gvFD.1) (::)` }
    ]
  },
  {
    ancre: 'o-redemptor',
    titre: 'O Redémptor, hymne de la messe chrismale',
    origine: { type: 'gregobase', numero: 8754, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8754.gabc' },
    entete: String.raw`name: O Redemptor;
office-part: Responsorium;
annotation: Resp.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`O(f) Red(h)ém(fe~)ptor,(e) su(f)me(h) car(hi)men(h.) (,) Te(hg)met(e) con(f)ci(h)nén(f)ti(ef)um.(f.) (::) (z-)` },
      { element: 2, gabc: String.raw`Au(f)di(e) ju(f)dex(h) mor(i)tu(h)ó(ij)rum,(j.) (,) U(j)na(i) spes(j) mor(ih)tá(ij)li(ih)um,(h.) (;) Au(h)di(ij) vo(j)ces(ih) pro(ij)fe(hg)rén(fh~)tum(h.) (,) Do(hg)num(f) pa(ef)cis(hih') praé(f)vi(ef)um.(f.) (::) (Z-)` },
      { element: 4, gabc: String.raw`Ar(f)bor(e) foe(f)ta(h) al(i)ma(h) lu(ij)ce(j.) (,) Hoc(j) sa(i)crán(j)dum(ih) pró(ij)tu(ih)lit,(h.) (;) Fert(h) hoc(ij) pro(j)na(ih) prae(ij)sens(hg) tur(fh~)ba(h.) (,) Sal(hg)va(f)tó(ef)ri(hih') saé(f)cu(ef)li.(f.) (::) (Z-)` },
      { element: 6, gabc: String.raw`Stans(f) ad(e) a(f)ram(h) i(i)mo(h) sup(ij)plex(j.) (,) In(j)fu(i)lá(j)tus(ih) Pón(ij)ti(ih)fex(h.) (;) Dé(h)bi(ij)tum(j) per(ih)sól(ij)vit(hg) o(fh~)mne(h.) (,) Con(hg)se(f)crá(ef)to(hih') Chrí(f)sma(ef)te.(f.) (::) (Z-)` },
      { element: 8, gabc: String.raw`Con(f)se(e)crá(f)re(h) tu(i) di(h)gná(ij)re,(j.) (,) Rex(j) per(i)én(j)nis(ih) pá(ij)tri(ih)ae,(h.) (;) Hoc(h) o(ij)lí(j)vum,(ih) si(ij)gnum(hg) vi(fh)vum,(h.) (,) Ju(hg)ra(f) con(ef)tra(hih') daé(f)mo(ef)num.(f.) (::) (Z-)` },
      { element: 10, gabc: String.raw`Ut(f) no(e)vé(f)tur(h) se(i)xus(h) o(ij)mnis(j.) (,) Un(j)cti(i)ó(j)ne(ih) Chrí(ij)sma(ih)tis :(h.) (;) Ut(h) sa(ij)né(j)tur(ih) sau(ij)ci(hg)á(fh)ta(h.) (,) di(hg)gni(f)tá(ef)tis(hih') gló(f)ri(ef)a.(f.) (::) (Z-)` },
      { element: 12, gabc: String.raw`Lo(f)ta(e) men(f)te(h) sa(i)cro(h) fon(ij)te(j.) (,) Au(j)fu(i)gán(j)tur(ih) crí(ij)mi(ih)na,(h.) (;) Un(h)cta(ij) fron(j)te(ih) sa(ij)cro(hg)sán(fh~)cta(h.) (,) In(hg)flu(f)unt(ef) cha(hih')rí(f)sma(ef)ta.(f.) (::) (Z-)` },
      { element: 14, gabc: String.raw`Cor(f)de(e) na(f)tus(h) ex(i) Pa(h)rén(ij)tis(j.) (,) Al(j)vum(i) im(j)plens(ih) Vír(ij)gi(ih)nis,(h.) (;) Prae(h)sta(ij) lu(j)cem,(ih) clau(ij)de(hg) mor(fh~)tem(h.) (,) Chrí(hg)sma(f)tis(ef) con(hih')sór(f)ti(ef)bus.(f.) (::) (Z-)` },
      { element: 16, gabc: String.raw`Sit(f) haec(e) di(f)es(h) fe(i)sta(h) no(ij)bis,(j.) (,) Sae(j)cu(i)ló(j)rum(ih) saé(ij)cu(ih)lis(h.) (;) Sit(h) sa(ij)crá(j)ta(ih) di(ij)gna(hg) lau(fh~)de,(h.) (,) Nec(hg) se(f)né(ef)scat(hih') tém(f)po(ef)re.(f.) (::)` }
    ]
  },
  {
    ancre: 'o-vos-omnes',
    titre: 'O vos omnes, répons, mode VIII',
    origine: { type: 'gregobase', numero: 3325, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3325.gabc' },
    entete: String.raw`name: O vos omnes;
office-part: Responsorium;
mode: 8;
annotation: Resp.;
annotation: 8.;
book: The Liber Usualis, 1961;
transcriber: Albert Bloomfield;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`O(j_h) vos(i_[oh:h]h) o(g_[uh:l]h)mnes,(gg) *(,) qui(f) trans(h')í(j)tis(ji) per(h) vi(j_k)am,(ji/jkkj.0) (;) at(j)tén(j)di(ij)te,(h_g) et(hi) vi(i)dé(hgh)te(ghg'___ge.) (;) * Si(e) est(e) do(g_0[uh:l]hi)lor(h) sí(h!iwj!kv_[hl:1]J_[hl:1]I'_3[hl:1]H)mi(h.g!hwihi)lis(ih..) (,) sic(ji)ut(jk~) do(k)lor(g.h!iwj_I_H'_3iwjIH) me(gh!ivHG'h)us.(hg..) (::)` },
      { element: 1, gabc: String.raw`<sp>V/</sp>. At(j)tén(j)di(ji)te,(jkjijihhg.) u(hi)ni(ih)vér(ij)si(hi) pó(g)pu(g!hwi_[oh:h]h)li,(hg..) (;) et(g) vi(fg)dé(gh)te(g) do(hi_[oh:h]HGhih)ló(ghf)rem(g_[uh:l]h) me(h!iwji/jkJ'_IH)um.(h_iHGhg..) (::)` },
      { element: 2, gabc: String.raw`* Si(e) est.(e) (::)` }
    ]
  },
  {
    ancre: 'victimae-paschali',
    titre: 'Víctimæ pascháli laudes, mode I',
    origine: { type: 'gregobase', numero: 1086, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1086.gabc' },
    entete: String.raw`name: Victimae paschali;
office-part: Sequentia;
mode: 1;
annotation: Seq.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`VI(d)cti(c)mae(d) pa(f)schá(g)li(f) lau(e)des(d.) *(,) ím(h)mo(g)lent(e) Chri(g)sti(f)á(e)ni.(d.) (::)` },
      { element: 1, gabc: String.raw`A(h)gnus(j) red(k)é(h)mit(g) o(h)ves :(h.) (;) Chri(h)stus(g) ín(h)no(g)cens(f) Pa(e)tri(d.) (,) re(f)con(g)ci(d)li(e)á(d)vit(c.) pec(e)ca(f)tó(e)res.(d.) (::)` },
      { element: 2, gabc: String.raw`Mors(h) et(j) vi(k)ta(h) du(g)él(h)lo(h.) (,) con(h)fli(g)xé(h)re(g) mi(f)rán(e)do :(d.) (;) dux(f) vi(g)tae(d) mór(e)tu(d)us,(c.) re(e)gnat(f) vi(e)vus.(d.) (::)` },
      { element: 3, gabc: String.raw`Dic(a) no(c)bis(d) Ma(f)rí(g)a,(e_[oh:h][ll:1]d) (,) quid(c) vi(f)dí(e)sti(d) in(e) vi(c)a?(d.) (::)` },
      { element: 4, gabc: String.raw`Se(f)púl(h)crum(g) Chri(h)sti(f) vi(g)vén(fe~)tis,(d.) (;) et(d) gló(g)ri(f)am(g) vi(h)di(g) re(f)sur(g)gén(fe~)tis :(d.) (::)` },
      { element: 5, gabc: String.raw`An(a)gé(c)li(d)cos(f) te(g)stes,(e_[oh:h][ll:1]d) (,) su(c)dá(f)ri(e)um,(d) et(e) ve(c)stes.(d.) (::)` },
      { element: 6, gabc: String.raw`Sur(f)ré(h)xit(g) Chri(h)stus(f) spes(g) me(fe)a :(d.) (;) prae(d)cé(g)det(f) su(g)os(h) in(g) Ga(f)li(g)laé(fe)am.(d.) (::)` },
      { element: 7, gabc: String.raw`Sci(h)mus(j) Chri(k)stum(h) sur(h)re(g)xís(h)se(h.) (,) a(h) mór(j)tu(g)is(f) ve(e)re :(d.) (;) tu(c) no(f)bis,(e) vi(g)ctor(h) Rex,(h.) (,) mi(f)se(g)ré(fe)re.(d.) (::) A(ded)men.(cd..) (,) Al(c)le(f)lú(e[ll:1]d~){ia}.(d.) (::)` }
    ]
  },
  {
    ancre: 'veni-creator',
    titre: 'Veni, Creátor Spíritus, mode VIII',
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
    ancre: 'confirma-hoc',
    titre: 'Confírma hoc, Deus, mode VIII',
    origine: { type: 'gregobase', numero: 2456, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2456.gabc' },
    entete: String.raw`name: Confirma hoc Deus;
office-part: Antiphona;
mode: 8;
mode-differentia: c;
annotation: Ant.;
annotation: 8 c.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`COn(h)fír(h)ma(h) hoc(h) Dé(hih)us,(hgh.) *(,) quod(h) o(h')pe(h)rá(h')tus(h) es(f') in(h) nó(g_[oh:h]f)bis,(e.) (;) a(e) tém(e)plo(ef) sán(d)cto(f) tú(h_g)o,(e.) (,) quod(f) est(h) in(g') Je(h)rú(f')sa(e)lem.(e.) (::)` },
      { element: 1, gabc: String.raw`<sp>V/</sp>. Gló(e)ri(f)a(h) Pá(h)tri,(h) et(h) Fí(i)li(h)o,(h.) (:) et(h) Spi(h)rí(h)tu(f)i(h) Sán(i)cto.(h.) (::)` },
      { element: 2, gabc: String.raw`<sp>R/</sp>. Sic(e)ut(f) é(h)rat(h) in(h) prin(h)cí(h)pi(h)o,(h) et(h) nunc,(h) et(h) sem(i)per,(h.) (:) et(h) in(h) s<sp>'ae</sp>(h)cu(h)la(h) sae(h)cu(h)ló(f)rum.(h) A(i)men.(h.) (::)  ()` },
      { element: 3, gabc: String.raw`Confírma hoc.()` }
    ]
  },
  {
    ancre: 'magnificat',
    titre: 'Magníficat, huitième ton, terminaison G',
    origine: { type: 'gregobase', numero: 20196, livre: 'Liber Usualis, 1961', fichier: 'gregobase-20196.gabc' },
    entete: String.raw`name: Magnificat - 8G (simple);
office-part: Canticum;
mode: 8;
mode-differentia: G;
annotation: Cant.;
annotation: 8 G.;
book: The Liber Usualis, 1961;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`1. Ma(g)gní(hg)fi(gj)cat(j.) *(:) á(j)ni(j)ma(j) <i>mé</i>(i)<i>a</i>(j) <b>Dó</b>(h)mi(gr)num.<alt>G</alt>(g.) (::)` },
      { element: 2, gabc: String.raw`(Z)
2. Et(g) ex(h)sul(j)tá(j)vit(j) spí(j)ri(j)tus(j) <b>mé</b>(k jr)us(j.) *(:) in(j) Dé(j)o(j) sa(j)lu(j)<i>tá</i>(i)<i>ri</i>(j) <b>mé</b>(h gr)o.(g.) (::)` }
    ]
  },
  {
    ancre: 'lucis-creator',
    titre: 'Lucis Creátor óptime, mode VIII',
    origine: { type: 'gregobase', numero: 2014, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2014.gabc' },
    entete: String.raw`name: Lucis Creator optime;
office-part: Hymnus;
mode: 8;
annotation: Hymn.;
annotation: 8.;
book: The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`LU(e)cis(fh) Cre(h)á(hg)tor(fe) ó(h)pti(i)me,(gvFE.) (,) Lu(hi)cem(jh) di(i)é(hvGF')rum(g) pró(g')fe(f)rens,(e.) (;) Pri(e)mór(fh)di(h)is(hg) lu(fe)cis(h) no(i)vae(gvFE.) (,) Mun(hi)di(jh) pa(i)rans(hf) o(g)rí(fg)gi(f)nem :(e.) (::)` },
      { element: 1, gabc: String.raw`2. Qui(e) ma(fh)ne(h) jun(hg)ctum(fe) vé(h)spe(i)ri(gvFE.) (,) Di(hi)em(jh) vo(i)cá(hvGF')ri(g) praé(g')ci(f)pis :(e.) (;) Il(e)lá(fh)bi(h)tur(hg) te(fe)trum(h) cha(i)os,(gvFE.) (,) Au(hi)di(jh) pre(i)ces(hf) cum(g) flé(fg)ti(f)bus.(e.) (::)` },
      { element: 2, gabc: String.raw`3. Ne(e) mens(fh) gra(h)vá(hg)ta(fe) crí(h)mi(i)ne,(gvFE.) (,) Vi(hi)tae(jh) sit(i) ex(hvGF')sul(g) mú(g')ne(f)re,(e.) (;) Dum(e) nil(fh) per(h)én(hg)ne(fe) có(h)gi(i)tat,(gvFE.) (,) Se(hi)sé(jh)que(i) cul(hf)pis(g) íl(fg)li(f)gat.(e.) (::)` },
      { element: 3, gabc: String.raw`4. Cae(e)lé(fh)ste(h) pul(hg)set(fe) ó(h)sti(i)um,(gvFE.) (,) Vi(hi)tá(jh)le(i) tol(hvGF')lat(g) praé(g')mi(f)um :(e.) (;) Vi(e)té(fh)mus(h) o(hg)mne(fe) nó(h)xi(i)um,(gvFE.) (,) Pur(hi)gé(jh)mus(i) o(hf)mne(g) pés(fg)si(f)mum.(e.) (::)` },
      { element: 4, gabc: String.raw`5. Prae(e)sta,(fh) Pa(h)ter(hg) pi(fe)ís(h)si(i)me,(gvFE.) (,) Pa(hi)trí(jh)que(i) com(hvGF')par(g) U(g')ni(f)ce,(e.) (;) Cum(e) Spí(fh)ri(h)tu(hg) Pa(fe)rá(h)cli(i)to,(gvFE.) (,) Re(hi)gnans(jh) per(i) o(hf)mne(g) saé(fg)cu(f)lum.(e.) (::) A(efe)men.(de..) (::)` }
    ]
  },
  {
    ancre: 'iam-sol-recedit',
    titre: 'Iam sol recédit ígneus, mode VIII',
    origine: { type: 'gregobase', numero: 2077, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2077.gabc' },
    entete: String.raw`name: Jam sol recedit igneus;
office-part: Hymnus;
mode: 8;
annotation: Hymn.;
annotation: 8.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`JAM(h) sol(gf) re(d)cé(e')dit(f) í(gh)gne(h)us :(g.) (;) Tu(gh) lux(fe) per(d)én(e')nis(f) U(gh)ni(h)tas,(g.) (:) No(h)stris(j) be(ij)á(h)ta(gf) Trí(gh)ni(gf)tas(e'_[oh:h]) (;) In(g)fún(fef)de(d) lu(e')men(f) cór(gh)di(h)bus.(g.) (::)` },
      { element: 1, gabc: String.raw`2. Te(h) ma(gf)ne(d) lau(e')dum(f) cár(gh)mi(h)ne,(g.) (;) Te(gh) de(fe)pre(d)cá(e')mur(f) vé(gh)spe(h)re :(g.) (:) Di(h)gné(j)ris(ij) ut(h) te(gf) súp(gh)pli(gf)ces(e'_[oh:h]) (;) Lau(g)dé(fef)mus(d) in(e')ter(f) caé(gh)li(h)tes.(g.) (::)` },
      { element: 2, gabc: String.raw`3. Pa(h)tri(gf) si(d)múl(e')que(f) Fí(gh)li(h)o,(g.) (;) Ti(gh)bí(fe)que(d) San(e')cte(f) Spí(gh)ri(h)tus,(g.) (:) Sic(h)ut(j) fu(ij)it,(h) sit(gf) jú(gh)gi(gf)ter(e'_[oh:h]) (;) Sae(g)clum(fef) per(d) o(e')mne(f) gló(gh)ri(h)a.(g.) (::) A(ghg)men.(fg..) (::)` }
    ]
  },
  {
    ancre: 'iesu-decus-angelicum',
    titre: 'Iesu, decus angélicum, mode I',
    origine: { type: 'gregobase', numero: 11869, livre: 'Liber antiphonarius, 1960', fichier: 'gregobase-11869.gabc' },
    entete: String.raw`name: Jesu decus angelicum;
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;
book: Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`JE(h)su(h') de(h)cus(h) an(d)gé(f')li(e)cum,(d) (,) In(h) au(h')re(i) dul(g)ce(h) cán(j')ti(i)cum,(h.) (;) In(h) o(i')re(j) mel(k) mi(j)rí(h')fi(j)cum,(ivHG') (,) In(h) cor(h')de(i) ne(g)ctar(e) caé(g')li(h)cum.(h.) 2.(::)` },
      { element: 1, gabc: String.raw`Qui(h) te(h') gu(h)stant,(h) e(d)sú(f')ri(e)unt;(d) (,) Qui(h) bi(h')bunt,(i) ad(g)huc(h) sí(j')ti(i)unt;(h.) (;) De(h)si(i')de(j)rá(k)re(j) né(h')sci(j)unt,(ivHG') (,) Ni(h)si(h') Je(i)sum,(g) quem(e) dí(g')li(h)gunt.(h.) 3.(::)` },
      { element: 2, gabc: String.raw`O(h) Je(h')su(h) mi(h) dul(d)cís(f')si(e)me,(d) (,) Spes(h) su(h')spi(i)rán(g)tis(h) á(j')ni(i)mae:(h.) (;) Te(h) quae(i')runt(j) pi(k)ae(j) lá(h')cri(j)mae;(ivHG') (,) Te(h) cla(h')mor(i) men(g)tis(e) ín(g')ti(h)mae.(h.) 4.(::)` },
      { element: 3, gabc: String.raw`Ma(h)ne(h') no(h)bí(h)scum(d) Dó(f')mi(e)ne,(d) (,) Et(h) nos(h') il(i)lú(g)stra(h) lú(j')mi(i)ne:(h.) (;) Pul(h)sa(i') men(j)tis(k) ca(j)lí(h')gi(j)ne,(ivHG') (,) Mun(h)dum(h') re(i)ple(g) dul(e)cé(g')di(h)ne.(h.) 5.(::)` },
      { element: 4, gabc: String.raw`Je(h)su(h') flos(h) Ma(h)tris(d) Vír(f')gi(e)nis,(d) (,) A(h)mor(h') no(i)strae(g) dul(h)cé(j')di(i)nis,(h.) (;) Ti(h)bi(i') laus,(j) ho(k)nor(j) nó(h')mi(j)nis,(ivHG') (,) Re(h)gnum(h') be(i)a(g)ti(e)tú(g')di(h)nis.(h.) (::) A(hih)men.(gh..) (::)` }
    ]
  },
  {
    ancre: 'sancte-michael',
    titre: 'Sancte Míchael Archángele, mode IV',
    origine: { type: 'gregobase', numero: 7555, livre: 'Cantus varii romano-seraphici, 1902', fichier: 'gregobase-7555.gabc' },
    entete: String.raw`name: Sancte Michael archangele;
office-part: Varia;
mode: 4;
annotation: 4.;
book: Cantus varii romano-seraphici, 1902;
transcriber: Christopher Tatum;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`SAn(fe)cte(d) Mi(e)cha(eg)el(g) ar(gh)chán(hg)ge(ixhi)le,(h) (;) de(g)fén(e)de(fg) nos(gf) in(d) præ(c)li(de)o;(e) (:) con(ed)tra(c) ne(d)quí(ef)ti(e)am(e) (,) et(e) in(ed)sí(c)di(e)as(g) di(g)á(ggh)bo(g)li(g) (,) e(hhj)sto(g) præ(g)sí(ghgg)di(e)um.(e) (:) Im(e!fgFE)pe(d)ret(d) il(c)li(d) De(ef)us,(e) (,) súp(ixdh!i)pli(h)ces(h) de(g)pre(g)cá(gh)mur :(g) (:) tu(g)que(gf) prin(gh)ceps(g) mi(e)lí(ef)ti(gf)æ(e) cœ(d)lé(de)stis,(e) (;) Sá(e)ta(d)nam(c) a(c)li(d)ós(ef)que(d) spí(de)ri(d)tus(c) ma(g)lí(gh)gnos,(g) (;) qui(g) ad(g) per(g)di(f)ti(g)ó(ghhj)nem(hg!hih) a(h)ni(h)má(ixhi)rum(h) (,) per(g)va(gf)gán(gh)tur(gf) in(e) mun(ef)do,(ed) (;) di(c)ví(df)na(f) vir(f)tú(fe)te(d) (,) in(d) in(fe)fér(fg)num(gf) de(ghg)trú(e)de.(e) (::)` }
    ]
  },
  {
    ancre: 'da-pacem',
    titre: 'Da pacem, Dómine, mode II',
    origine: { type: 'gregobase', numero: 2089, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2089.gabc' },
    entete: String.raw`name: Da pacem Domine;
office-part: Varia;
mode: 2;
annotation: 2.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Cantus selecti, 1957;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`DA(ff) pa(e')cem(f) Dó(h')mi(i)ne(h.) (,) in(g') di(h)é(i)bus(hg) no(f.)stris :(f.) (;) qui(h')a(h) non(hg) est(f) á(g')li(h)us(kxiji/jkj.) (,) qui(j') pu(j)gnet(i') pro(h) no(hi)bis,(h.) (,) ni(h')si(h) tu(g_[uh:l]h) De(i)us(hg) no(f.)ster.(f.) (::)` }
    ]
  },
  {
    ancre: 'ave-maria-antienne',
    titre: 'Ave María, antienne, mode I',
    origine: { type: 'gregobase', numero: 2844, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2844.gabc' },
    entete: String.raw`name: Ave Maria;
office-part: Antiphona;
mode: 1;
mode-differentia: g;
annotation: Ant.;
annotation: 1 g.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`A(f)ve(c') Ma(d)rí(ixdh'!iv)a,(h.) *(,) grá(h)ti(g)a(f) ple(g_[uh:l]h)na :(h.) (,) Dó(h)mi(g)nus(f') te(g)cum :(d.) (;) be(g)ne(g)dí(h')cta(g) tu(f.) (,) in(ec~) mu(d)li(fe)é(d)ri(d)bus.(d.) (::) <eu>E(h) u(h) o(g) u(f) a(gh) e.</eu>(g.) (::)` }
    ]
  },
  {
    ancre: 'sub-tuum-praesidium',
    titre: 'Sub tuum præsídium, antienne, mode VII',
    origine: { type: 'gregobase', numero: 2064, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2064.gabc' },
    entete: String.raw`name: Sub tuum praesidium;
office-part: Antiphona;
mode: 7;
annotation: Ant.;
annotation: 7.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Cantus selecti, 1957;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`SUB(e') tu(e)um(g') prae(h)sí(i')di(i)um(g') con(h)fú(ij)gi(j)mus,(i.) *(,) san(i)cta(i) De(h')i(f) Gé(h')ni(h)trix :(g.) (;) no(e')stras(e) de(g')pre(h)ca(i')ti(h)ó(i_[uh:l]j)nes(i.) (,) ne(j) de(i)spí(h')ci(f)as(g_[uh:l]h) in(ih) ne(f)ces(g')si(f)tá(e')ti(e)bus :(e.) (:) sed(f) a(d') per(f)í(h')cu(g)lis(f) cun(hi)ctis(i.) (,) lí(i)be(i)ra(h') nos(h) sem(iji)per,(hg/hih.) (;) Vir(f')go(e) glo(f')ri(h)ó(hi)sa(h_g) (,) et(fe) be(f!gwh_f)ne(g_[oh:h]f)dí(e.)cta.(e.) (::)` }
    ]
  },
  {
    ancre: 'puer-natus-in-bethlehem',
    titre: 'Puer natus in Béthlehem, cantique, mode I',
    origine: { type: 'gregobase', numero: 3039, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3039.gabc' },
    ref: 'G14',
    entete: String.raw`name: Puer natus in Bethlehem;
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`PU(d)er(f') na(f)tus(e') in(f) Béth(g')le(f)hem,(e') al(d)le(f')lú(e){ia} :(d.) (;)
Un(d)de(f') gau(g)det(h') Je(g)rú(h')sa(g)lem,(f.) (;)
al(f)le(f')lú(f){ia},(f') al(h)le(g')lú(f){ia}.(e.) (::)` },
      { element: 1, gabc: String.raw`<sp>R/</sp>. In(d) cor(f')dis(g) jú(h')bi(ixi)lo(j.) (,)
Chri(j)stum(f') na(f)tum(f') ad(h)o(g')ré(f)mus,(e.) (;)
Cum(d) no(f')vo(f) cán(e')ti(e)co.(d.) (::)` }
    ]
  },
  {
    ancre: 'hodie-christus-natus-est',
    titre: 'Hódie Christus natus est, antienne, mode I',
    origine: { type: 'gregobase', numero: 2486, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2486.gabc' },
    entete: String.raw`name: Hodie Christus natus est;
office-part: Antiphona;
mode: 1;
mode-differentia: g2;
annotation: Ant.;
annotation: 1 g2.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`HO(f)di(gh)e(h.) *(,) Chri(ixh.g!hwi)stus(h') na(g)tus(fh) est :(h.) (;) hó(f)di(fg)e(g'_[oh:h]) (,) Sal(g)vá(g)tor(g) ap(gh)pá(h)ru(gf)it :(f.) (:) hó(f)di(gh)e(h'_) (,) in(h) ter(h)ra(hg) ca(ixi)nunt(h') An(g)ge(fh)li,(h'_) (;) lae(h)tán(hg)tur(ixi) Ar(h')chán(g)ge(fh)li :(h.) (:) hó(h)di(j)e(j_kJ'IH') (,) ex(h)súl(ixh.g!hwi)tant(h') ju(g)sti,(f_h) (,) dí(f)cen(h)tes :(g_[uh:l]h) (;) Gló(g_[uh:l]h)ri(fe)a(d) in(e') ex(f)cél(g_[uh:l]h)sis(g) De(fe)o,(dc) al(d)le(fe)lú(d.){ia}.(d.) (::) <eu>E(h) u(h) o(g) u(f) a(g) e.</eu>(ghg.) (::)` }
    ]
  },
  {
    ancre: 'adeste-fideles',
    titre: 'Adéste, fidéles, hymne, mode VI',
    origine: { type: 'gregobase', numero: 7660, livre: 'Liber Usualis, 1961', fichier: 'gregobase-7660.gabc' },
    ref: 'G10',
    entete: String.raw`name: Adeste fideles;
office-part: Hymnus;
mode: 6;
annotation: Hymn.;
annotation: 6.;
book: The Liber Usualis, 1961;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AD-(f)és(ff)te(c) fi(f)dé(ge)les,(c.) (;) laé(h)ti,(g) tri(h)um(ixi)phán(h)tes :(g.) (:) Ve(f)ní(f)te,(e) ve(d)ní(ef)te,(g) in(hf) Béth(ed)le-(c)em : (c.) * (:) Ná(j)tum(ixi) vi(h)dé(ixi)te(h.) (;) Ré(g)gem(h) An(f)ge(g)ló(fED)rum :(c.) (:) Ve(f)ní(f)te,(e) a(f)do(g)ré(ff)mus,(c.) (;) ve(h)ní(h)te(g) a(h)do(ixi)ré(hh)mus,(g.) (;) ve(h)ní(ixi)te(h) a(g)do(f)ré(e)mus(fgw!ixhi) Dó(hg)mi(f)num.(f.) * (::)` },
      { element: 1, gabc: String.raw`Ná(j)tum.(ixi) (::)` }
    ]
  },
  {
    ancre: 'lumen-ad-revelationem',
    titre: 'Lumen ad revelatiónem, antienne et cantique, mode VIII',
    origine: { type: 'gregobase', numero: 2897, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2897.gabc' },
    entete: String.raw`name: Lumen ad revelationem;
office-part: Antiphona;
mode: 8;
annotation: Ant.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`LU(h)MEN(g') *() ad(e) re(g')ve(h)la(f')ti(e)ó(f')nem(e) gén(f')ti(e)um :(d.) (;) et(d_f) gló(h')ri(h)am(ge) ple(g')bis(h) tu(f')ae(f) Is(g')ra(f)el.(e.) (::)` },
      { element: 1, gabc: String.raw`<i>Cant.</i> N{u}nc(e) di(f)mít(h)tis(h) ser(h)vum(h) tu(h)um,(h) Dó(i)mi(h)ne,(h.) *(:) se(h)cún(h)dum(h) ver(h)bum(h) tu(h)um(g) in(h) pa(f)ce.(e.) (::)` },
      { element: 2, gabc: String.raw`Lu(h)men.(g') *(::) (Z-)` },
      { element: 3, gabc: String.raw`Qui(e)a(f) vi(h)dé(h)runt(h) ó(h)cu(h)li(h) me(i)i(h.) (:) * sa(h)lu(h)tá(g)re(h) tu(f)um.(e.) (::)` },
      { element: 4, gabc: String.raw`Lumen.(h+Z-)` },
      { element: 5, gabc: String.raw`Quod(h) pa(h)rá(i)sti(h.) (:) * an(h)te(h) fá(h)ci(h)em(h) ó(h)mni(h)um(h) po(g)pu(h)ló(f)rum.(e.) (::)` },
      { element: 6, gabc: String.raw`Lumen.(h+Z-)` },
      { element: 7, gabc: String.raw`Gló(e)ri(f)a(h) Pa(h)tri,(h) et(h) Fí(i)li(h)o,(h.) (:) * et(h) Spi(h)rí(h)tu(g)i(h) San(f)cto.(e.) (::)` },
      { element: 8, gabc: String.raw`Lumen.(h+Z-)` },
      { element: 9, gabc: String.raw`Sic(e)ut(f) e(h)rat(h) in(h) prin(h)cí(h)pi(h)o,(h) et(h) nunc,(h) et(h) sem(i)per,(h.) (:) * et(h) in(h) saé(h)cu(h)la(h) sae(h)cu(h)ló(g)rum.(h) A(f)men.(e.) (::)` },
      { element: 10, gabc: String.raw`Lumen.(h+)` }
    ]
  },
  {
    ancre: 'parce-domine',
    titre: 'Parce, Dómine, antienne et strophes, mode I',
    origine: { type: 'gregobase', numero: 3038, livre: 'Liber Usualis, 1961', fichier: 'gregobase-3038.gabc' },
    entete: String.raw`name: Parce Domine;
office-part: Antiphona;
mode: 1;
annotation: Ant.;
annotation: 1.;
book: The Liber Usualis, 1961 & Chants of the Church, 1956 & Cantus selecti, 1957;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`PAr(h')ce(h) Dó(h')mi(g)ne,(gf..) (,)
par(h')ce(h) pó(h')pu(g)lo(gf) tu(gf)o :(e[ll:1]d..) (;)
ne(f') in(e) ae(f')tér(g)num(h.) i(e')ra(f)scá(gf)ris(e) no(fe)bis.(d.) (::)` },
      { element: 2, gabc: String.raw`<i>Repetitur :</i>( ) Parce Dómine.( Z-)` },
      { element: 3, gabc: String.raw`1. Fle(h')ctá(h)mus(g') i(h)ram(ixi') vín(h)di(gf)cem,(f'_) (,)
Plo(g)ré(ixi')mus(i) an(h')te(f) Jú(g')di(g)cem;(gh..) (;)
Cla(j)mé(k')mus(h) o(ixi')re(h) súp(g')pli(f)ci,(f.) (,)
Di(e')cá(f)mus(g') o(h)mnes(d') cér(f)nu(fe)i :(d.) (::)` },
      { element: 4, gabc: String.raw`<sp>R/</sp>. Parce.( Z-)` },
      { element: 5, gabc: String.raw`2. No(h')stris(h) ma(g')lis(h) of(ixi')fén(h)di(gf)mus(f'_) (,)
Tu(g)am(ixi') De(i)us(h') cle(f)mén(g')ti(g)am(gh..) (;)
Ef(j)fún(k')de(h) no(ixi')bis(h) dé(g')su(f)per(f.) (,)
Re(e')mís(f)sor(g') in(h)dul(d')gén(f)ti(fe)am.(d.) (::)` },
      { element: 6, gabc: String.raw`<sp>R/</sp>. Parce.( Z-)` },
      { element: 7, gabc: String.raw`3. Dans(h') tem(h)pus(g') ac(h)ce(ixi')ptá(h)bi(gf)le,(f'_) (,)
Da(g) la(ixi')cri(i)má(h')rum(f) rí(g')vu(g)lis(gh..) (;)
La(j)vá(k')re(h) cor(ixi')dis(h) ví(g')cti(f)mam,(f.) (,)
Quam(e') lae(f)t{<e>a</e>}(g') ad(g)ú(h)rat(d') cá(f)ri(fe)tas.(d.) (::)` },
      { element: 8, gabc: String.raw`<sp>R/</sp>. Parce.( Z-)` },
      { element: 9, gabc: String.raw`4. Au(h')di,(h) be(g')ní(h)gne(ixi') Cón(h)di(gf)tor,(f'_) (,)
No(g)stras(ixi') pre(i)ces(h') cum(f) flé(g')ti(g)bus(gh..) (;)
In(j) hoc(k') sa(h)cro(ixi') je(h)jú(g')ni(f)o(f.) (,)
Fu(e')sas(f) qua(g')dra(h)ge(d')ná(f)ri(fe)o.(d.) (::)` },
      { element: 10, gabc: String.raw`<sp>R/</sp>. Parce.( Z-)` },
      { element: 11, gabc: String.raw`5. Scru(h')tá(h)tor(g') al(h)me(ixi') cór(h)di(gf)um,(f'_) (,)
In(g)fír(ixi')ma(i) tu(h') scis(f) ví(g')ri(g)um;(gh..) (;)
Ad(j) te(k') re(h)vér(ixi')sis(h) éx(g')hi(f)be(f.) (,)
Re(e')mis(f)si(g')ó(h)nis(d') grá(f)ti(fe)am.(d.) (::)` },
      { element: 12, gabc: String.raw`<sp>R/</sp>. Parce.( )` }
    ]
  },
  {
    ancre: 'hosanna-filio-david',
    titre: 'Hosánna fílio David, antienne, mode VII',
    origine: { type: 'gregobase', numero: 2190, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2190.gabc' },
    entete: String.raw`name: Hosanna filio David;
office-part: Antiphona;
mode: 7;
annotation: Ant.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`HO(e)sán(ei~)na(i.) *() fí(i')li(h)o(g') Da(h)vid :(iji.) (;) be(g)ne(h)dí(iji)ctus(hih.) (,) qui(h) ve(fe)nit(e[ll:1]d) in(fh~) nó(h_f)mi(g)ne(fg) Dó(e)mi(e)ni.(e.) (:) Rex(h) Is(hhh)ra(fh!ivHG'h)ël :(hg..) (;) Ho(e)sán(ei~)na(ijHF') in(g) ex(fg~)cél(e.)sis.(e.) (::)` }
    ]
  },
  {
    ancre: 'gloria-laus',
    titre: 'Glória, laus, hymne, mode I',
    origine: { type: 'gregobase', numero: 8748, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8748.gabc' },
    entete: String.raw`name: Gloria Laus;
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`GLó(h)ri(g)a,(gh) laus(gg) et(f) ho(g)nor(gh) ti(f)bi(e) sit,(d.) (,) Rex(g) Chri(g_[oh:h])ste(e) Red(g)ém(gg)ptor :(f.) (:)
Cu(fh)i(h) pu(h)e(hvGF')rí(g)le(gh) de(fe)cus(d_f) (,) prom(f)psit(fe) Ho(d)sán(dc~)na(ef) pi(d.)um.(d.) (::) (h+z-)` },
      { element: 1, gabc: String.raw`1. Is(h)ra(g)ël(h) es(h!iwj) tu(ji) Rex,(h_g) (,) Da(gh)ví(j)dis(jk) et(j) ín(ji~)cli(h)ta(g) pro(h)les :(h.) (:)
Nó(h)mi(h)ne(g) qui(h') in(iwj) Dó(j)mi(ji)ni,(h_g) (,) Rex(gh) be(j)ne(jk)dí(ji)cte,(h) ve(gh)nis.(h.) (::)` },
      { element: 2, gabc: String.raw`Glória laus(h+z-)` },
      { element: 3, gabc: String.raw`2. Coe(h)tus(g) in(h) ex(h!iwj)cél(ji)sis(h_g) (,) te(gh) lau(j)dat(jk) caé(ji)li(h)cus(g) o(h)mnis,(h.) (:)
Et(h) mor(h)tá(g)lis(h!iwj) ho(ji)mo,(h_g) (,) et(gh) cun(j)cta(jk) cre(j)á(ji)ta(h) si(gh)mul.(h.) (::)` },
      { element: 4, gabc: String.raw`Glória laus(h+z-)` },
      { element: 5, gabc: String.raw`3. Plebs(h) He(g)braé(h)a(h!iwj) ti(ji)bi(h_g) (,) cum(gh) pal(j)mis(jk) ób(ji~)vi(h)a(g) ve(h)nit :(h.) (:)
Cum(h) pre(h)ce,(g) vo(h)to,(h!iwj) hy(ji)mnis,(h_g) (,) ád(gh)su(j)mus(jk) ec(ji)ce(h) ti(gh)bi.(h.) (::)` },
      { element: 6, gabc: String.raw`Glória laus(h+z-)` },
      { element: 7, gabc: String.raw`4. Hi(h) ti(g)bi(h) pas(h!iwj)sú(ji)ro(h_g) (,) sol(gh)vé(j)bant(jk) mú(ji)ni(h)a(g) lau(h)dis :(h.) (:)
Nos(h) ti(h)bi(g) re(h!iwj)gnán(ji)ti(h_g) (,) pán(gh)gi(j)mus(jk) ec(ji)ce(h) me(gh)los.(h.) (::)` },
      { element: 8, gabc: String.raw`Glória laus(h+z-)` },
      { element: 9, gabc: String.raw`5. Hi(h) pla(h)cu(g)é(h)re(h!iwj) ti(ji)bi,(h_g) (,) plá(gh)ce(j)at(jk) de(j)vó(ji)ti(h)o(g) no(h)stra :(h.) (:)
Rex(h) bo(h)ne,(g) Rex(h!iwj) cle(ji)mens,(h_g) (,) c{ui}(gh) bo(j)na(jk) cun(ji~)cta(h) pla(gh)cent.(h.) (::)` },
      { element: 10, gabc: String.raw`Glória laus(h+z-)` }
    ]
  },
  {
    ancre: 'christus-factus-est',
    titre: 'Christus factus est, graduel, mode V',
    origine: { type: 'gregobase', numero: 873, livre: 'Liber Usualis, 1961', fichier: 'gregobase-873.gabc' },
    entete: String.raw`name: Christus factus est;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`CHri(ffg)stus(f.) *(,) fa(fg)ctus(f) est(f') pro(f) no(ghF'ED.g_[oh:h]e/fg)bis(f.) (;) ob(f)é(hf/gh!jj/kjk)di(jij)ens(h_g) (,) us(h!jjh)que(f.) ad(ixfiH'Gh) mor(f_[oh:h]g_[oh:h]f_[oh:h])tem,(f.) (:) mor(ixf!hhi)tem(g) au(ixgjj)tem(j.h!iw!jvIG'hw!ivHG) cru(fv.ff)cis.(f_c) (,) (fg!hvGF.e!g'h//fhg/hggf.0) (z0::c3)` },
      { element: 1, gabc: String.raw`<sp>V/</sp>. Pro(d)pter(d) quod(d) et(fe~) De(eh)us(h.) (,) ex(h)al(h)tá(h)vit(h) il(h)lum,(ihhe./h_[oh:h]i_[oh:h]h_[oh:h]/ihhe.) (,) (hi!kv//lvKI'jvHF.1) (,) (h_g/ijh'___ jvIH'jvIH'//hvGF.) (:) et(f) de(f!h'i)dit(i) il(i)li(ih/jkihhf.) (,) no(hf/hhh)men,(h.f!gwh!iv.hi/jhh/iih.0) (;) quod(d) est(d) su(d)per(d) o(dfE'D)mne(ef) * no(fhG'Fhhh)men.(hhf.) (,) (gxg_[oh:h]fgvED.fgED.fehv.hhhff//dfe/fee[ll:1]d.0) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Pópule meus, impropères',
    origine: { type: 'gregobase', numero: 2847, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2847.gabc' },
    ref: 'G13',
    entete: String.raw`name: Popule meus;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 3, gabc: String.raw`PO(c)pu(de)le(efED'd) me(cd)us,(d.) (,) quid(e!fwg) fe(ggf)ci(e) ti(f_e)bi?(de..) (;) Aut(c) in(e) quo(ixgv.hihghg) con(fe~)tri(fg)stá(e)vi(fg) te?(efED'd) (;) Re(c)spón(efe)de(dc) mi(ef)hi.(d.) (::)` },
      { element: 4, gabc: String.raw`<sp>V/</sp>. Qui(deD'C)a(c) e(e!fwg)dú(ggf)xi(ef) te(dde.) (,) de(ce) ter(g)ra(ixgv.hihghg) Æ(fe)gý(fg)pti :(e.) (;) pa(ce)rá(ixgv.hihghg)sti(e) Cru(fg)cem(ef!gvFE.) (,) Sal(fe~)va(f)tó(ghg)ri(f) tu(gf)o.(efg..) (::) (g+)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Trisagion, Hágios o Theós',
    origine: { type: 'gregobase', numero: 4311, livre: 'Liber Usualis, 1961', fichier: 'gregobase-4311.gabc' },
    ref: 'G13',
    entete: String.raw`name: Hagios o Theos;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;`,
    cle: 'c4',
    pieces: [
      { element: 6, gabc: String.raw`HA(g)gi(fe)os(fgffe) o(c) The(d)ós.(fg!hvhg.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Trisagion, Sanctus Deus',
    origine: { type: 'gregobase', numero: 4311, livre: 'Liber Usualis, 1961', fichier: 'gregobase-4311-2.gabc' },
    ref: 'G13',
    entete: String.raw`name: Hagios o Theos;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`SAn(g)ctus(fgffe) De(cd)us.(fg!hvhg.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Trisagion, Hágios Ischyrós',
    origine: { type: 'gregobase', numero: 4311, livre: 'Liber Usualis, 1961', fichier: 'gregobase-4311-3.gabc' },
    ref: 'G13',
    entete: String.raw`name: Hagios o Theos;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;`,
    cle: 'c4',
    pieces: [
      { element: 8, gabc: String.raw`HA(g)gi(fe)os(fgffe) Is(c)chy(d)rós.(fg!hvhg.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Trisagion, Sanctus Fortis',
    origine: { type: 'gregobase', numero: 4311, livre: 'Liber Usualis, 1961', fichier: 'gregobase-4311-4.gabc' },
    ref: 'G13',
    entete: String.raw`name: Hagios o Theos;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;`,
    cle: 'c4',
    pieces: [
      { element: 9, gabc: String.raw`SAn(g)ctus(fgffe) For(cd)tis.(fg!hvhg.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Trisagion, Hágios Athánatos',
    origine: { type: 'gregobase', numero: 4311, livre: 'Liber Usualis, 1961', fichier: 'gregobase-4311-5.gabc' },
    ref: 'G13',
    entete: String.raw`name: Hagios o Theos;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;`,
    cle: 'c4',
    pieces: [
      { element: 10, gabc: String.raw`HA(gh)gi(g)os(ixhg/hiHG'g) A(f)thá(g)na(h)tos,(h!iw!jvIHiih.0) (;) e(g)lé(hjjvIH')i(g)son(hg/h_g) hy(fd)más.(fg!hvhg.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Trisagion, Sanctus Immortális',
    origine: { type: 'gregobase', numero: 4311, livre: 'Liber Usualis, 1961', fichier: 'gregobase-4311-6.gabc' },
    ref: 'G13',
    entete: String.raw`name: Hagios o Theos;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`SAn(gh)ctus(ixhg/hiHG'g) Im(f)mor(g)tá(h)lis,(h!iw!jvIHiih.0) (;) mi(g)se(hjjvIH')ré(g)re(hg/h_g) no(fd)bis.(fg!hvhg.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, Quia edúxi te per desértum',
    origine: { type: 'gregobase', numero: 7808, livre: 'Liber Usualis, 1961', fichier: 'gregobase-7808.gabc' },
    ref: 'G13',
    note: 'Texte du livre de chant : « introdúxi in terram satis óptimam » (Missel : « introdúxi te in terram satis bonam »).',
    entete: String.raw`name: Quia eduxi te;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Benjamin Bloomfield;`,
    cle: 'c4',
    pieces: [
      { element: 13, gabc: String.raw`QUi(deD'C)a(c) e(e!fwg)dú(ggf)xi(ef) te(dde.) (,) per(c) de(e)sér(ixgv.hihghg)tum(f_e) (,) qua(fe)dra(fg)gín(fe~)ta(fg) an(ffe~)nis,(e.) (;) et(f) man(de)na(d) ci(dc)bá(df)vi(de) te,(ffe.) (;) et(e) in(g)tro(gh)dú(hg)xi(e) in(g) ter(ffe)ram(e.) sa(fe)tis(dc) ó(df)pti(de)mam :(ffe.) (;) pa(ce)rá(ixgv.hihghg)sti(e) Cru(fg)cem(ef!gvFE.) (,) Sal(fe~)va(f)tó(ghg)ri(f) tu(gf)o.(efg..) (::) (g+)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, Quid ultra débui',
    origine: { type: 'gregobase', numero: 7809, livre: 'Liber Usualis, 1961', fichier: 'gregobase-7809.gabc' },
    ref: 'G13',
    note: 'Texte du livre de chant : « víneam meam speciosíssimam » (Missel : « víneam eléctam meam speciosíssimam »).',
    entete: String.raw`name: Quid ultra debui;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Benjamin Bloomfield;`,
    cle: 'c4',
    pieces: [
      { element: 16, gabc: String.raw`QUid(c) ul(de~)tra(d) dé(e!fwg)bu(fe)i(e) fá(f)ce(e[ll:1]d)re(de) ti(e)bi,(d_c) (,) et(d) non(de) fe(e[ll:1]d)ci?(ccd.) (:) E(deD'C)go(c) qui(ef)dem(e_[oh:h][ll:1]d) plan(e!fwg)tá(g_[oh:h]f)vi(ef) te(d.) (,) ví(e)ne(c)am(d) me(fg)am(g_[oh:h]f~) spe(gh)ci(hg)o(fe)sís(de)si(dc)mam :(c.) (;) et(cd) tu(fg) fa(gf)cta(gh) es(h) mi(h)hi(g.) ni(f_e)mis(d) a(e)má(dd)ra :(c.) (:) a(d)cé(c)to(df) nam(f_e)que(d.) (,) si(e)tim(f) me(d)am(e) po(fe)tá(de)sti :(dc..) (;) et(cd) lán(fg)ce(f)a(f) per(f)fo(gh)rá(h)sti(g) la(fe)tus(d_f) (,) Sal(fe~)va(f)tó(ghg)ri(f) tu(gf)o.(efg..) (::) (g+)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, reproche 1',
    origine: { type: 'gregobase', numero: 8749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8749.gabc' },
    ref: 'G13',
    entete: String.raw`name: Ego propter te;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c4',
    pieces: [
      { element: 20, gabc: String.raw`E(c)go(de) pro(e)pter(e) te(e) fla(e)gel(e)lá(e)vi(e) Æ(e)gý(d)ptum(e.) (,) cum(e) pri(e)mo(f)gé(g)ni(f)tis(f) su(evDC)is :(c.) (;) et(c) tu(d_e) me(e) fla(e)gel(e)lá(e)tum(e[ll:1]d) tra(f)di(d)dí(ef)sti.(edeDC.) (::) (c+)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, reproche 2',
    origine: { type: 'gregobase', numero: 8749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8749-2.gabc' },
    ref: 'G13',
    note: 'Texte du livre de chant : « Ego te edúxi » (Missel : « Ego edúxi te »).',
    entete: String.raw`name: Ego propter te;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c4',
    pieces: [
      { element: 22, gabc: String.raw`2. E(c)go(de) te(e) e(e)dú(e)xi(e) de(e) Æ(e)gý(d)pto,(e.) (,) de(c)mér(de)so(e) Pha(e)ra(e)ó(e)ne(e) in(f) ma(g)re(f) Ru(evDC)brum :(c.) (;) et(c) tu(d_e) me(e) tra(e)di(e)dí(e)sti(e.) (,) prin(e)cí(e)pi(e)bus(e[ll:1]d) sa(f)cer(d)dó(ef)tum.(edeDC.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, reproche 3',
    origine: { type: 'gregobase', numero: 8749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8749-3.gabc' },
    ref: 'G13',
    entete: String.raw`name: Ego propter te;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c4',
    pieces: [
      { element: 24, gabc: String.raw`3. E(c)go(de) an(e)te(e) te(e) a(f)pé(g)ru(f)i(f) ma(evDC)re :(c.) (;) et(c) tu(d_e) a(e)pe(e)ru(e)í(e)sti(e) lán(e)ce(e)a(e[ll:1]d) la(f)tus(d) me(ef)um.(edeDC.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, reproche 4',
    origine: { type: 'gregobase', numero: 8749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8749-4.gabc' },
    ref: 'G13',
    entete: String.raw`name: Ego propter te;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c4',
    pieces: [
      { element: 26, gabc: String.raw`4. E(c)go(de) an(e)te(e) te(e) prae(d)í(e)vi(e.) (,) in(e) co(f)lú(g)mna(f) nu(evDC)bis :(c.) (;) et(c) tu(d_e) me(e) du(e)xí(e)sti(e.) (,) ad(e) prae(e)tó(e)ri(e[ll:1]d)um(f) Pi(d)lá(ef)ti.(edeDC.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, reproche 5',
    origine: { type: 'gregobase', numero: 8749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8749-5.gabc' },
    ref: 'G13',
    entete: String.raw`name: Ego propter te;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c4',
    pieces: [
      { element: 28, gabc: String.raw`5. E(c)go(de) te(e) pa(e)vi(e) man(e)na(f) per(g) de(f)sér(evDC)tum :(c.) (;) et(c) tu(d_e) me(e) ce(e)ci(e)dí(e)sti(e.) (,) á(e)la(e)pis(e[ll:1]d) et(f) fla(d)gél(ef)lis.(edeDC.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, reproche 6',
    origine: { type: 'gregobase', numero: 8749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8749-6.gabc' },
    ref: 'G13',
    entete: String.raw`name: Ego propter te;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c4',
    pieces: [
      { element: 30, gabc: String.raw`6. E(c)go(de) te(e) po(e)tá(e)vi(e.) (,) a(e)qua(e) sa(f)lú(g)tis(f) de(f) pe(evDC)tra :(c.) (;) et(c) tu(d_e) me(e) po(e)tá(e)sti(e.) (,) fel(e)le(e[ll:1]d) et(f) a(d)cé(ef)to.(edeDC.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, reproche 7',
    origine: { type: 'gregobase', numero: 8749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8749-7.gabc' },
    ref: 'G13',
    entete: String.raw`name: Ego propter te;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c4',
    pieces: [
      { element: 32, gabc: String.raw`7. E(c)go(de) pro(e)pter(e) te(e.) (,) Cha(e)na(e)nae(e)ó(e)rum(f) re(g)ges(f) per(f)cús(evDC)si :(c.) (;) et(c) tu(d_e) per(e)cus(e)sí(e)sti(e.) (,) a(e)rún(e)di(e)ne(e[ll:1]d) ca(f)put(d) me(ef)um.(edeDC.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, reproche 8',
    origine: { type: 'gregobase', numero: 8749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8749-8.gabc' },
    ref: 'G13',
    entete: String.raw`name: Ego propter te;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c4',
    pieces: [
      { element: 34, gabc: String.raw`8. E(c)go(de) de(e)di(e) ti(e)bi(f) sce(g)ptrum(f) re(f)gá(evDC)le :(c.) (;) et(c) tu(d_e) de(e)dí(e)sti(e) cá(e)pi(e)ti(e) me(e)o(e.) (,) spí(e)ne(e[ll:1]d)am(f) co(d)ró(ef)nam.(edeDC.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Impropères, reproche 9',
    origine: { type: 'gregobase', numero: 8749, livre: 'Liber Usualis, 1961', fichier: 'gregobase-8749-9.gabc' },
    ref: 'G13',
    entete: String.raw`name: Ego propter te;
office-part: Improperia;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Sebastian Malton;`,
    cle: 'c4',
    pieces: [
      { element: 36, gabc: String.raw`9. E(c)go(de) te(e) ex(e)al(e)tá(e)vi(f) ma(g)gna(f) vir(f)tú(evDC)te :(c.) (;) et(c) tu(d_e) me(e) sus(e)pen(e)dí(e)sti(e.) (,) in(e) pa(e[ll:1]d)tí(f)bu(e)lo(d) Cru(ef)cis.(edeDC.) (::)` }
    ]
  },
  {
    ancre: 'popule-meus',
    titre: 'Crucem tuam, antienne, mode IV',
    origine: { type: 'gregobase', numero: 428, livre: 'Liber Usualis, 1961', fichier: 'gregobase-428.gabc' },
    ref: 'G13',
    entete: String.raw`name: Crucem tuam;
office-part: Antiphona;
mode: 4;
annotation: Ant.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 40, gabc: String.raw`CRu(e)cem(g) tu(gh)am(h) *() ad(h)o(h)rá(h)mus,(g) Dó(h!iwj)mi(h)ne :(h.) (;) et(e) san(gh)ctam(h) re(h)sur(h)re(h)cti(h)ó(i)nem(h) tu(gh)am(g.) (,) lau(g)dá(gh)mus(g) et(g) glo(g)ri(gf)fi(d)cá(f)mus :(ef..) (;) ec(g)ce(d') e(f)nim(ef) pro(g')pter(f) li(d.)gnum(d.) (,) ve(d!ew!fvED)nit(d!ewf.) gáu(d)di(dg)um(g) (,) in(g) u(g)ni(gf)vér(g)so(ghg) mun(e.)do.(e.) (::)` },
      { element: 42, gabc: String.raw`<i>Ps.</i> De(hg)us(gh) mi(h)se(h)re(h)á(h)tur(h) no(h)stri,(h.) (,) et(h) be(h)ne(hg)dí(gi)cat(i) no(hi)bis :(h.) *(:)` },
      { element: 43, gabc: String.raw`il(hg~)lú(gh)mi(h)net(h) vul(h)tum(h) su(h)um(h) su(h)per(h) nos,(h.) (,) et(h) mi(h)se(h)re(h)á(gf)tur(gh) no(g)stri.(e.) (::)` }
    ]
  },
  {
    ancre: 'ecce-lignum-crucis',
    titre: 'Ecce lignum Crucis, antienne, mode VI',
    origine: { type: 'gregobase', numero: 2087, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2087.gabc' },
    entete: String.raw`name: Ecce lignum Crucis;
office-part: Antiphona;
mode: 6;
annotation: Ant.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`EC(f)ce(ff) li(d!ewfe)gnum(dc) Cru(f!gwhgh)cis,(gf..) (;) in(fgf~) quo(f) sa(ixghi)lus(h) mun(ghG~'F~)di(ggf.0) (,) pe(f)pén(ixghGF'gwh!iv_[oh:h]H~G~)dit.(hg..) (::) (h+) (Z-)` },
      { element: 2, gabc: String.raw`<i>Omnes :</i> <sp>R/</sp>. V{e}(hvGF)ní(h!iwj)te,(gv.ff/ded.) (;) ad(ffe)o(g)ré(ghGF'g)mus.(gf..) (::)` }
    ]
  },
  {
    ancre: 'crux-fidelis',
    titre: 'Crux fidélis, mode I',
    origine: { type: 'gregobase', numero: 1128, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1128.gabc' },
    entete: String.raw`name: Crux fidelis;
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 1, gabc: String.raw`CRux(d) fi(e)dé(gh)lis,(hg) in(h)ter(j) o(ji)mnes(h_g) (,) Ar(i)bor(j) u(kl)na(hg) nó(j)bi(ih)lis :(h.) (:) Nul(h)la(hji) sil(g)va(ge) ta(f)lem(dc) pro(de)fert,(efe.) (,) Fron(d)de,(dh) flo(hg)re,(e[ll:1]d) gér(f)mi(e[ll:1]d)ne :(d.) (:) <nlba>* Dul(h)ce(hji) </nlba>li(g)gnum,(ge) dul(f)ces(dc) cla(de)vos,(efe.) (,) Dul(d)ce(dh) pon(hg)dus(e[ll:1]d) sús(f)ti(e[ll:1]d)net.(d.) (::)` }
    ]
  },
  {
    ancre: 'crux-fidelis',
    titre: 'Pange, lingua, gloriósi láuream, hymne, première strophe, mode I',
    origine: { type: 'gregobase', numero: 638, livre: 'Liber Usualis, 1961', fichier: 'gregobase-638.gabc' },
    ref: 'G09',
    entete: String.raw`name: Pange lingua... Lauream;
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`PAn(d)ge,(e) lin(gh)gua,(hg) glo(h)ri(j)ó(ji)si(h_g) (,) Láu(i)re(j)am(kl) cer(hg~)tá(j)mi(ih)nis,(h.) (:)
Et(h) su(hji)per(g) Cru(ge)cis(f) tro(dc)phaé(de)o(efe.) (,) Dic(d) tri(dh)úm(hg~)phum(e[ll:1]d) nó(f)bi(e[ll:1]d)lem :(d.) (:)
Quá(h)li(hji)ter(g) Red(ge)ém(f)ptor(dc) or(de)bis(efe.) (,) Im(d)mo(dh)lá(hg)tus(e[ll:1]d) ví(f)ce(e[ll:1]d)rit.(d.) (::) (d+)` }
    ]
  },
  {
    ancre: 'crux-fidelis',
    titre: 'Pange, lingua, gloriósi láuream, hymne, strophes 2 à 9, mode I',
    origine: { type: 'gregobase', numero: 638, livre: 'Liber Usualis, 1961', fichier: 'gregobase-638-2.gabc' },
    ref: 'G09',
    entete: String.raw`name: Pange lingua... Lauream;
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`<sp>V/</sp>. 2. De(d) pa(e)rén(gh)tis(hg) pro(h)to(j)plá(ji)sti(h_g) (,) Frau(i)de(j) Fa(kl)ctor(hg) cón(j)do(ih)lens,(h.) (:)
Quan(h)do(hji) po(g)mi(ge) no(f)xi(dc)á(de)lis(efe.) (,) In(d) ne(dh)cem(hg) mor(e[ll:1]d)su(f) ru(e[ll:1]d)it :(d.) (:)
I(h)pse(hji) li(g)gnum(ge) tunc(f) no(dc)tá(de)vit,(efe.) (,) Da(d)mna(dh) li(hg~)gn{<e>i</e>}(e) ut(d) sól(f)ve(e[ll:1]d)ret.(d.) (::)` },
      { element: 6, gabc: String.raw`<sp>V/</sp>. 3. Hoc(d) o(e)pus(gh) no(hg)strae(h) sa(j)lú(ji)tis(h_g) (,) Or(i)do(j) de(kl)po(hg)pó(j)sce(ih)rat :(h.) (:)
Mul(h)ti(hji)fór(g)mis(ge) pro(f)di(dc)tó(de)ris(efe.) (,) Ars(d) ut(dh) ar(hg~)tem(e[ll:1]d) fál(f)le(e[ll:1]d)ret :(d.) (:)
Et(h) me(hji)dé(g)lam(ge~) fer(f)ret(dc) in(de)de,(efe.) (,) Ho(d)stis(dh) un(hg~)de(e[ll:1]d) laé(f)se(e[ll:1]d)rat.(d.) (::)` },
      { element: 8, gabc: String.raw`<sp>V/</sp>. 4. Quan(d)do(e) ve(gh)nit(hg) er(h)go(j) sa(ji)cri(h_g) (,) Ple(i)ni(j)tú(kl)do(hg) tém(j)po(ih)ris,(h.) (:)
Mis(h)sus(hji) est(g) ab(ge) ar(f)ce(dc) Pa(de)tris(efe.) (,) Na(d)tus,(dh) or(hg~)bis(e[ll:1]d) Cón(f)di(e[ll:1]d)tor,(d.) (:)
At(h)que(hji) ven(g)tre(ge) vir(f)gi(dc)ná(de)li(efe.) (,) Car(d)n{<e>e</e>}(d) a(dh)mí(hg)ctus(e[ll:1]d) pród(f)i(e[ll:1]d)it.(d.) (::)` },
      { element: 10, gabc: String.raw`<sp>V/</sp>. 5. Va(d)git(e) in(gh)fans(hg) in(h)ter(j) ar(ji)cta(h_g) (,) Cón(i)di(j)tus(kl) prae(hg)sé(j)pi(ih)a :(h.) (:)
Mem(h)bra(hji) pan(g)nis(ge) in(f)vo(dc)lú(de)ta(efe.) (,) Vir(d)go(dh) Ma(hg)ter(e[ll:1]d) ál(f)li(e[ll:1]d)gat :(d.) (:)
Et(h) De(hji)i(g) ma(ge)nus(f) pe(dc)dés(de)que(efe.) (,) Stri(d)cta(dh) cin(hg~)git(e[ll:1]d) fá(f)sci(e[ll:1]d)a.(d.) (::)` },
      { element: 12, gabc: String.raw`<sp>V/</sp>. 6. Lu(d)stra(e) sex(gh) qui(hg) jam(h) per(j)é(ji)git,(h_g) (,) Tem(i)pus(j) im(kl)plens(hg) cór(j)po(ih)ris,(h.) (:)
Spon(h)te(hji) lí(g)be(ge)ra(f) Red(dc)ém(de)ptor(efe.) (,) Pas(d)si(dh)ó(hg)ni(e[ll:1]d) dé(f)di(e[ll:1]d)tus,(d.) (:)
A(h)gnus(hji) in(g) Cru(ge)cis(f) le(dc)vá(de)tur(efe.) (,) Im(d)mo(dh)lán(hg~)dus(e[ll:1]d) stí(f)pi(e[ll:1]d)te.(d.) (::)` },
      { element: 14, gabc: String.raw`<sp>V/</sp>. 7. Fel(d)le(e) po(gh)tus(hg) ec(h)ce(j) lan(ji)guet :(h_g) (,) Spi(i)na,(j) cla(kl)vi(hg) lán(j)ce(ih)a,(h.) (:)
Mi(h)te(hji) cor(g)pus(ge) per(f)fo(dc)rá(de)runt,(efe.) (,) Un(d)da(dh) ma(hg)nat(e[ll:1]d) et(f) cru(e[ll:1]d)or :(d.) (:)
Ter(h)ra,(hji) pon(g)tus,(ge) a(f)stra,(dc) mun(de)dus,(efe.) (,) Quo(d) la(dh)ván(hg~)tur(e[ll:1]d) flú(f)mi(e[ll:1]d)ne!(d.) (::)` },
      { element: 16, gabc: String.raw`<sp>V/</sp>. 8. Fle(d)cte(e) ra(gh)mos,(hg) ar(h)bor(j) al(ji)ta,(h_g) (,) Ten(i)sa(j) la(kl)xa(hg) ví(j)sce(ih)ra,(h.) (:)
Et(h) ri(hji)gor(g) len(ge~)té(f)scat(dc) il(de)le,(efe.) (,) Quem(d) de(dh)dit(hg~) na(e[ll:1]d)tí(f)vi(e[ll:1]d)tas :(d.) (:)
Et(h) su(hji)pér(g)ni(ge) mem(f)bra(dc) Re(de)gis(efe.) (,) Ten(d)de(dh) mi(hg)ti(e[ll:1]d) stí(f)pi(e[ll:1]d)te.(d.) (::)` },
      { element: 18, gabc: String.raw`<sp>V/</sp>. 9. So(d)la(e) di(gh)gna(hg) tu(h) fu(j)í(ji)sti(h_g) (,) Fer(i)re(j) mun(kl)di(hg) ví(j)cti(ih)mam :(h.) (:)
At(h)que(hji) por(g)tum(ge~) prae(f)pa(dc)rá(de)re(efe.) (,) Ar(d)ca(dh) mun(hg~)do(e[ll:1]d) náu(f)fra(e[ll:1]d)go :(d.) (:)
Quam(h) sa(hji)cer(g) cru(ge)or(f) per(dc)ún(de)xit,(efe.) (,) Fu(d)sus(dh) A(hg~)gni(e[ll:1]d) cór(f)po(e[ll:1]d)re.(d.) (::)` }
    ]
  },
  {
    ancre: 'crux-fidelis',
    titre: 'Pange, lingua, gloriósi láuream, hymne, conclusion, mode I',
    origine: { type: 'gregobase', numero: 638, livre: 'Liber Usualis, 1961', fichier: 'gregobase-638-3.gabc' },
    ref: 'G09',
    entete: String.raw`name: Pange lingua... Lauream;
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 21, gabc: String.raw`<sp>V/</sp>. 10. Sem(d)pi(e)tér(gh)na(hg) sit(h) be(j)á(ji)tae(h_g) (,) Tri(i)ni(j)tá(kl)ti(hg) gló(j)ri(ih)a :(h.) (:)
Æ(h)qua(hji) Pa(g)tri(ge) Fi(f)li(dc)ó(de)que;(efe.) (,) Par(d) de(dh)cus(hg) Pa(e[ll:1]d)rá(f)cli(e[ll:1]d)to :(d.) (:)
U(h)ní(hji)us(g) Tri(ge)ní(f)que(dc) no(de)men(efe.) (,) Lau(d)det(dh) u(hg)ni(e[ll:1]d)vér(f)si(e[ll:1]d)tas.(d.) (::)
A(ded)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'o-filii-et-filiae',
    titre: 'O fílii et fíliæ, Allelúia d’introduction, mode II',
    origine: { type: 'gregobase', numero: 3031, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3031.gabc' },
    entete: String.raw`name: O filii et filiae;
office-part: Hymnus;
mode: 2;
annotation: Hymn.;
annotation: 2.;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`AL(f)le(f)lú(g){ia},(fe) al(f)le(hg)lú(f){ia},(c.) (;) al(g)le(h)lú(g){ia}.(f.) (::) (Z-)` }
    ]
  },
  {
    ancre: 'o-filii-et-filiae',
    titre: 'O fílii et fíliæ, strophes, mode II',
    origine: { type: 'gregobase', numero: 3031, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3031-2.gabc' },
    entete: String.raw`name: O filii et filiae;
office-part: Hymnus;
mode: 2;
annotation: Hymn.;
annotation: 2.;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 2, gabc: String.raw`1.  O(f) fí(h)li(i)i(ji) et(h) fí(ih)li(g)ae,(f.) (;)
Rex(f) cae(h)lé(i)stis,(ji) Rex(h) gló(ih)ri(g)ae,(f.) (;)
Mor(f)te(f) sur(g)ré(fe)xit(f) hó(hg)di(f)e,(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 3, gabc: String.raw`<sp>R/</sp>. Al(f)le(f)lú(g){ia},(fe) al(f)le(hg)lú(f){ia},(c.) (;) al(g)le(h)lú(g){ia}.(f.) (::) (Z-)` },
      { element: 4, gabc: String.raw`2. Et(f) ma(h)ne(i) pri(ji)ma(h) sáb(ih)ba(g)ti,(f.) (;)
Ad(f) ós(h)ti(i)um(ji) mo(h)nu(ih)mén(g)ti(f.) (;)
Ac(f)ces(f)sé(g)runt(fe) di(f)scí(hg)pu(f)li,(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 5, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` },
      { element: 6, gabc: String.raw`3. Et(f) Ma(h)rí(i)a(ji) Ma(h)gda(ih)lé(g)ne,(f.) (;)
Et(f) Ja(h)có(i)bi,(ji) et(h) Sa(ih)ló(g)me,(f.) (;)
Ve(f)né(f)runt(g) cor(fe)pus(f) ún(hg)ge(f)re,(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 7, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` },
      { element: 8, gabc: String.raw`4. In(f) al(h)bis(i) se(ji)dens(h) An(ih)ge(g)lus(f.) (;)
Prae(f)dí(h)xit(i) mu(ji)li(h)é(ih)ri(g)bus :(f.) (;)
In(f) Ga(f)li(g)laé<e>a</e>(fe) est(f) Dó(hg)mi(f)nus,(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 9, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` },
      { element: 10, gabc: String.raw`5. Et(f) Jo(h)án(i)nes(ji) A(h)pó(ih)sto(g)lus(f.) (;)
Cu(f)cúr(h)rit(i) Pe(ji)tro(h) cí(ih)ti(g)us,(f.) (;)
Mo(f)nu(f)mén(g)to(fe) ve(f)nit(hg) pri(f)us,(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 11, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` },
      { element: 12, gabc: String.raw`6. Di(f)scí(h)pu(i)lis(ji) ad(h)stán(ih)ti(g)bus,(f.) (;)
In(f) mé(h)di(i)o(ji) ste(h)tit(ih) Chri(g)stus,(f.) (;)
Di(f)cens :(f) Pax(g) vo(fe)bis(f) ó(hg)mni(f)bus,(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 13, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` },
      { element: 14, gabc: String.raw`7. Ut(f) in(h)tel(i)lé(ji)xit(h) Dí(ih)dy(g)mus,(f.) (;)
Qui(f)a(h) sur(i)ré(ji)xe(h)rat(ih) Je(g)sus,(f.) (;)
Re(f)mán(f)sit(g) fe(fe)re(f) dú(hg)bi(f)us,(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 15, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` },
      { element: 16, gabc: String.raw`8. Vi(f)de,(h) Tho(i)ma,(ji) vi(h)de(ih) la(g)tus,(f.) (;)
Vi(f)de(h) pe(i)des,(ji) vi(h)de(ih) ma(g)nus,(f.) (;)
No(f)li(f) es(g)se(fe) in(f)cré(hg)du(f)lus,(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 17, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` },
      { element: 18, gabc: String.raw`9. Quan(f)do(h) Tho(i)mas(ji) Chri(h)sti(ih) la(g)tus,(f.) (;)
Pe(f)des(h) vi(i)dit(ji) at(h)que(ih) ma(g)nus,(f.) (;)
Di(f)xit :(f) Tu(g) es(fe) De(f)us(hg) me(f)us,(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 19, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` },
      { element: 20, gabc: String.raw`10. Be(f)á(h)ti(i) qui(ji) non(h) vi(ih)dé(g)runt,(f.) (;)
Et(f) fír(h)mi(i)ter(ji) cre(h)di(ih)dé(g)runt,(f.) (;)
Vi(f)tam(f) ae(g)tér(fe)nam(f) ha(hg)bé(f)bunt,(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 21, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` },
      { element: 22, gabc: String.raw`11. In(f) hoc(h) fe(i)sto(ji) san(h)ctís(ih)si(g)mo(f.) (;)
Sit(f) laus(h) et(i) ju(ji)bi(h)lá(ih)ti(g)o,(f.) (;)
<sc>Be(f)ne(f)di(g)cá(fe)mus(f) Dó(hg)mi(f)no,</sc>(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 23, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` },
      { element: 24, gabc: String.raw`12. Ex(f) quí(h)bus(i) nos(ji) hu(h)míl(ih)li(g)mas(f.) (;)
De(f)vó(h)tas(i) at(ji)que(h) dé(ih)bi(g)tas(f.) (;)
<sc>De(f)o</sc>(f) di(g)cá(fe)mus(f) <sc>Grá(hg)ti(f)as,</sc>(c.) (;)
al(g)le(h)lú(g){ia}.(f.) (::)` },
      { element: 25, gabc: String.raw`<sp>R/</sp>. Allelúia.( Z-)` }
    ]
  },
  {
    ancre: 'veni-sancte-spiritus',
    titre: 'Veni, Sancte Spíritus, séquence, mode I',
    origine: { type: 'gregobase', numero: 68, livre: 'Liber Usualis, 1961', fichier: 'gregobase-68.gabc' },
    entete: String.raw`name: Veni Sancte Spiritus et emitte;
office-part: Sequentia;
mode: 1;
annotation: Seq.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`VE(c)ni(d) San(e)cte(f) Spí(e[ll:1]d)ri(c)tus,(d.) (;) Et(f) e(g)mít(h)te(ixi) caé(hvGF')li(g)tus(h.) (;) Lu(c)cis(d) tu(f)ae(g) rá(fvED')di(c)um.(d.) (::)` },
      { element: 1, gabc: String.raw`Ve(c)ni(d) pa(e)ter(f) páu(e[ll:1]d)pe(c)rum,(d.) (;) Ve(f)ni(g) da(h)tor(ixi) mú(hvGF')ne(g)rum,(h.) (;) Ve(c)ni(d) lu(f)men(g) cór(fvED')di(c)um.(d.) (::)` },
      { element: 2, gabc: String.raw`Con(h)so(j)lá(k)tor(k) ó(ji)pti(j)me,(k.) (;) Dul(j)cis(h) ho(ji)spes(g) á(fe)ni(d)mae,(c.) (;) Dul(g)ce(f) re(gh)fri(g)gé(fvED')ri(c)um.(d.) (::)` },
      { element: 3, gabc: String.raw`In(h) la(j)bó(k)re(k) ré(ji)qui(j)es,(k.) (;) In(j) ae(h)stu(ji) tem(g)pé(fe)ri(d)es,(c.) (;) In(g) fle(f)tu(gh) so(g)lá(fvED')ti(c)um.(d.) (::)` },
      { element: 4, gabc: String.raw`O(k) lux(k) be(ji)a(j)tís(kj)si(i)ma,(h.) (;) Re(f)ple(d) cor(c)dis(d) ín(f)ti(g)ma(f.) (;) Tu(gh)ó(ixi)rum(h) fi(g)dé(fvED')li(c)um.(d.) (::)` },
      { element: 5, gabc: String.raw`Si(k)ne(k) tu(ji)o(j) nú(kj)mi(i)ne,(h.) (;) Ni(f)hil(d) est(c) in(d) hó(f)mi(g)ne,(f.) (;) Ni(gh)hil(ixi) est(h) in(g)nó(fvED')xi(c)um.(d.) (::)` },
      { element: 6, gabc: String.raw`La(h)va(j) quod(ih) est(i) sór(ji)di(h)dum,(g.) (;) Ri(h)ga(h) quod(fe) est(f) á(gf)ri(e)dum,(d.) (;) Sa(e)na(g) quod(h) est(g) sáu(j)ci(i)um.(h.) (::)` },
      { element: 7, gabc: String.raw`Fle(h)cte(j) quod(ih) est(i) rí(ji)gi(h)dum,(g.) (;) Fo(h)ve(h) quod(fe) est(f) frí(gf)gi(e)dum,(d.) (;) Re(e)ge(g) quod(h) est(g) dé(j)vi(i)um.(h.) (::)` },
      { element: 8, gabc: String.raw`Da(k) tu(k)is(g) fi(h)dé(j)li(i)bus,(h.) (;) In(h) te(ixi) con(hg)fi(h)dén(f)ti(g)bus,(f.) (;) Sa(e)crum(g) se(h)pte(d)ná(f)ri(e)um.(d.) (::)` },
      { element: 9, gabc: String.raw`Da(k) vir(k)tú(g)tis(h) mé(j)ri(i)tum,(h.) (;) Da(h) sa(ixi)lú(hg)tis(h) éx(f)i(g)tum,(f.) (;) Da(e) per(g)én(h)ne(d) gáu(f)di(e)um.(d.) (::) 

A(ded)men.(cd..) (,) Al(c)le(f)lú(e[ll:1]d~){ia}.(d.) (::)` }
    ]
  },
  {
    ancre: 'iesu-dulcis-memoria',
    titre: 'Iesu, dulcis memória, hymne, mode I',
    origine: { type: 'gregobase', numero: 1911, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1911.gabc' },
    entete: String.raw`name: Jesu dulcis memoria;
office-part: Hymnus;
mode: 1;
annotation: Hymn.;
annotation: 1.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`JE(h)su(h') dul(h)cis(h) me(d)mó(f')ri(e)a,(d) (,) Dans(h) ve(h')ra(i) cor(g)dis(h) gáu(j')di(i)a :(h.) (;) Sed(h) su(i')per(j) mel(k) et(j) ó(h')mni(j)a,(ivHG') (,) E(h)jus(h') dul(i)cis(g) prae(e)sén(g')ti(h)a.(h.) (::)` },
      { element: 1, gabc: String.raw`2. Nil(h) cá(h')ni(h)tur(h) su(d)á(f')vi(e)us,(d) (,) Nil(h) au(h')dí(i)tur(g) ju(h)cún(j')di(i)us,(h.) (;) Nil(h) co(i')gi(j)tá(k)tur(j) dúl(h')ci(j)us,(ivHG') (,) Quam(h) Je(h')sus(i) De(g)i(e) Fí(g')li(h)us.(h.) (::)` },
      { element: 2, gabc: String.raw`3. Je(h)su(h') spes(h) pae(h)ni(d)tén(f')ti(e)bus,(d) (,) Quam(h) pi(h')us(i) es(g) pe(h)tén(j')ti(i)bus!(h.) (;) Quam(h) bo(i')nus(j) te(k) quae(j)rén(h')ti(j)bus!(ivHG') (,) Sed(h) quid(h') in(i)ve(g)ni(e)én(g')ti(h)bus?(h.) (::)` },
      { element: 3, gabc: String.raw`4. Nec(h) lin(h')gua(h) va(h)let(d) dí(f')ce(e)re,(d) (,) Nec(h) lít(h')te(i)ra(g) ex(h)prí(j')me(i)re :(h.) (;) Ex(h)pér(i')tus(j) pot(k)est(j) cré(h')de(j)re,(ivHG') (,) Quid(h) sit(h') Je(i)sum(g) di(e)lí(g')ge(h)re.(h.) (::)` },
      { element: 4, gabc: String.raw`5. Sis(h) Je(h')su(h) no(h)strum(d) gáu(f')di(e)um,(d) (,) Qui(h) es(h') fu(i)tú(g)rus(h) praé(j')mi(i)um :(h.) (;) Sit(h) no(i')stra(j) in(k) te(j) gló(h')ri(j)a,(ivHG') (,) Per(h) cun(h')cta(i) sem(g)per(e) saé(g')cu(h)la.(h.) (::)
A(hih)men.(gh..) (::)` }
    ]
  },
  {
    ancre: 'te-lucis-ante-terminum',
    titre: 'Te lucis ante términum, hymne, mode VIII',
    origine: { type: 'gregobase', numero: 1843, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1843.gabc' },
    entete: String.raw`name: Te lucis ante terminum (in dominicis per annum);
office-part: Hymnus;
mode: 8;
annotation: Hymn.;
annotation: 8.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`TE(g) lu(i')cis(h) an(j)te(j) tér(j')mi(i)num,(h) (,) Re(h)rum(j') Cre(j)á(j)tor,(g) pó(h')sci(g)mus,(f.) (;) Ut(h) pro(h') tu(g)a(j) cle(i)mén(h')ti(g)a,(hih') (,) Sis(h) prae(h')sul(g) et(f) cu(g)stó(h')di(g)a.(g.) (::)` },
      { element: 1, gabc: String.raw`2. Pro(g)cul(i') re(h)cé(j)dant(j) só(j')mni(i)a,(h) (,) Et(h) nó(j')cti(j)um(j) phan(g)tás(h')ma(g)ta :(f.) (;) Ho(h)stém(h')que(g) no(j)strum(i) cóm(h')pri(g)me,(hih') (,) Ne(h) pol(h')lu(g)án(f)tur(g) cór(h')po(g)ra.(g.) (::)` },
      { element: 2, gabc: String.raw`3. Prae(g)sta,(i') Pa(h)ter(j) pi(j)ís(j')si(i)me,(h) (,) Pa(h)trí(j')que(j) com(j)par(g) U(h')ni(g)ce,(f.) (;) Cum(h) Spí(h')ri(g)tu(j) Pa(i)rá(h')cli(g)to,(hih') (,) Re(h)gnans(h') per(g) o(f)mne(g) saé(h')cu(g)lum.(g.) (::) 
A(ghg)men.(fg..) (::)` }
    ]
  },
  {
    ancre: 'missa-pro-defunctis',
    titre: 'Messe des morts : introït, mode VI',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 766, livre: 'Liber Usualis, 1961', fichier: 'gregobase-766.gabc' },
    entete: String.raw`name: Requiem (Intr.);
office-part: Introitus;
mode: 6;
annotation: Intr.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`RE(ffg)qui(f)em(f) *() ae(fg'h)tér(hggfg)nam(gf..) (;) do(fg'h)na(hg) e(h)is(ixhjHG'hw!ivHG') Dó(f)mi(fg!hvGF'g)ne :(gf..) (:) et(hg~) lux(hvGF') per(h)pé(gh)tu(gf)a(f.) (;) lú(hg)ce(h)at(ixhjHG'hw!ivHG) e(fg!hvGF'g)is.(gf..) (::)` },
      { element: 3, gabc: String.raw`<i>Ps.</i> Te(fg) de(gf)cet(gh) hy(h)mnus(h) De(h)us(h) in(h) Si(g)on,(h.) (;) et(f) ti(g)bi(h) red(h)dé(h)tur(h) vo(h)tum(h) in(h) Je(g)rú(ixi)sa(g)lem :(h.) *(:) ex(f)áu(gh~)di(h) o(h)ra(h)ti(h)ó(h)nem(h) me(h)am,(h.) (;) ad(h) te(h) o(h)mnis(h) ca(f)ro(gh) vé(g)ni(f)et.(f.) (::)` },
      { element: 4, gabc: String.raw`Ré(ffg)qui(f)em.(f) (::)` }
    ]
  },
  {
    ancre: 'missa-pro-defunctis',
    titre: 'Messe des morts : Kýrie, mode VI',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 541, livre: 'Liber Usualis, 1961', fichier: 'gregobase-541.gabc' },
    entete: String.raw`name: Kyrie eleison (in Miss. def.);
office-part: Kyriale;
mode: 6;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 6, gabc: String.raw`KY(ixfg!hi)ri(h)e(hg..) <clear>*(,) e(hvGF'Ef)lé(g)i(f)son.(f.) <i>iij.</i>(::)
Chri(ixfg!hi)ste(hg..) (,) e(hvGF'Ef)lé(g)i(f)son.(f.) <i>iij.</i>(::)
Ký(ixfg!hi)ri(h)e(hg..) (,) e(hvGF'Ef)lé(g)i(f)son.(f.) <i>ij.</i>(::)
Ký(j)ri(f)e(ixf./ji/jkJ'IHG.) <clear>*(,) e(hvGF'Ef)lé(g)i(f)son.(f.) (::)` }
    ]
  },
  {
    ancre: 'missa-pro-defunctis',
    titre: 'Messe des morts : graduel, mode II',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1261, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1261.gabc' },
    entete: String.raw`name: Requiem (Grad.);
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 8, gabc: String.raw`RE(egf)qui(f)em(f.) *() ae(f)tér(hfghvF'Ege/fg)nam(f.) (;) do(hf/hi'j)na(hvGF') e(f)is(gxfegvFE.) (,) Dó(e[ll:1]d/fef)mi(fef)ne :(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) et(hh) lux(h) per(h)pé(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF')tu(f)a(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) lú(de'fhvGF'g)ce(e)at(f) e(hf/h_i)is.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::)` },
      { element: 9, gabc: String.raw`<sp>V/</sp>. In(f) me(h)mó(hi)ri(i)a(i) ae(ij)tér(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)na(ji..) (:) e(i!jw!kvJI'jw!kvJI)rit(ij) ju(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)stus :(f.) (:) ab(hh) au(h)di(h)ti(h)ó(h)ne(hi) ma(ivH'GE//fhGEfh..)(,)(gi!jvHF)la(fhF'Efhhf//hvvGF'/!hee[ll:1]d.0) <clear>*(:) non(de'fhvGF'g) ti(ef)mé(hf/h_i)bit.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'missa-pro-defunctis',
    titre: 'Messe des morts : trait, mode VIII',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 338, livre: 'Liber Usualis, 1961', fichier: 'gregobase-338.gabc' },
    entete: String.raw`name: Absolve;
office-part: Tractus;
mode: 8;
annotation: Tract.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`AB(g)sól(g/hih)ve,(g/hhg.) (,) ~~~* Dó(gjjk)mi(h)ne,(gf/ghhg.) (;) á(gj)ni(j)mas(j) ó(j)mni(j)um(j) fi(j)dé(hj)li(j)um(j.) (,) de(j)fun(j)ctó(ik/ljjh)rum(jhhg/hg/jjh/jggf.0) (:) ab(f) o(hj)mni(igh) vín(gf/gh)cu(g)lo(g.) (,) de(g)li(gh/jij)ctó(j.h!iwj)rum.(jjjvIHivHGhg..) (::)` },
      { element: 12, gabc: String.raw`<sp>V/</sp>. Et(g) grá(gj)ti(j)a(j) tu(j)a(j.) (,) il(j)lis(j) suc(j)cur(j)rén(ik/ljjh)te,(jhhg/hg/jjh/jggf.0) (:) me(f)re(f)án(hj)tur(igh) e(gf)vá(gh)de(g)re(g.) (,) ju(g)dí(gh)ci(g)um(g) ul(g)ti(gh/jij)ó(j.h!iwj)nis.(jjjvIHivHGhg..) (::)` },
      { element: 13, gabc: String.raw`<sp>V/</sp>. Et(g) lu(gj)cis(j) ae(j)tér(ik/ljjh)nae(jhhg/!hg/!jjh/!jggf.0) (:) be(g)a(g)ti(g)tú(h_g/h!iwj)di(ghG'F)ne(f.) *(,) pér(f.0h!iwj'!kv)fru(j)i.(jijHGg'g/hggfg.) (,) (jjjkvJ'IH'/!hg/hjI'HG'ghf.1) (,) (h!iw!jvIH'ihhg.) (::)` }
    ]
  },
  {
    ancre: 'missa-pro-defunctis',
    titre: 'Messe des morts : séquence, mode I',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1198, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1198.gabc' },
    ref: 'G11',
    entete: String.raw`name: Dies irae;
office-part: Sequentia;
mode: 1;
annotation: Seq.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 15, gabc: String.raw`DI(f)es(e) i(f)rae,(d) di(e)es(c) il(d)la,(d.) (;) Sol(f)vet(fg) sae(fe)clum(dc) in(e) fa(f)víl(e)la :(d.) (;) Te(a)ste(cd) Da(d)vid(dc) cum(e) Si(f)býl(e)la.(d.) (::)` },
      { element: 16, gabc: String.raw`Quan(f)tus(e) tre(f)mor(d) est(e) fu(c)tú(d)rus,(d.) (;) Quan(f)do(fg) ju(fe)dex(dc) est(e) ven(f)tú(e)rus,(d.) (;) Cun(a)cta(cd) stri(d)cte(dc) dis(e)cus(f)sú(e)rus!(d.) (::)` },
      { element: 17, gabc: String.raw`Tu(h)ba(j) mi(j)rum(igh) spar(hvGF)gens(g) so(h)num(hd..) (;) Per(f) se(e)púl(f)cra(d) re(e)gi(c)ó(d)num,(d.) (;) Co(f)get(gh) o(hvGF)mnes(evDC) an(e)te(f) thro(e)num.(d.) (::)` },
      { element: 18, gabc: String.raw`Mors(h) stu(j)pé(j)bit(igh) et(hvGF) na(g)tú(h)ra,(hd..) (;) Cum(f) re(e)súr(f)get(d) cre(e)a(c)tú(d)ra,(d.) (;) Ju(f)di(gh)cán(hvGF)ti(evDC) re(e)spon(f)sú(e)ra.(d.) (::)` },
      { element: 19, gabc: String.raw`Li(h)ber(gf) scri(g)ptus(h_d) pro(dc)fe(a)ré(cd)tur,(d.) (;) In(fe) quo(d) to(c)tum(a) con(c)ti(d)né(f)tur,(ecd.) (;) Un(h)de(f) mun(g)dus(d) ju(c)di(d)cé(f)tur.(ecd.) (::)` },
      { element: 20, gabc: String.raw`Ju(h)dex(gf) er(g)go(h_d) cum(dc) se(a)dé(cd)bit,(d.) (;) Quid(fe)quid(d) la(c)tet(a) ap(c)pa(d)ré(f)bit :(ecd.) (;) Nil(h) in(f)úl(g)tum(d) re(c)ma(d)né(f)bit.(ecd.) (::)` },
      { element: 21, gabc: String.raw`Quid(f) sum(e) mi(f)ser(d) tunc(e) di(c)ctú(d)rus?(d.) (;) Quem(f) pa(fg)tró(fe)num(dc) ro(e)ga(f)tú(e)rus?(d.) (;) Cum(a) vix(cd) ju(d)stus(dc) sit(e) se(f)cú(e)rus.(d.) (::)` },
      { element: 22, gabc: String.raw`Rex(f) tre(e)mén(f)dae(d) ma(e)je(c)stá(d)tis,(d.) (;) Qui(f) sal(fg)ván(fe)dos(dc) sal(e)vas(f) gra(e)tis,(d.) (;) Sal(a)va(cd) me,(d) fons(dc) pi(e)e(f)tá(e)tis.(d.) (::)` },
      { element: 23, gabc: String.raw`Re(h)cor(j)dá(j)re(igh) Je(hvGF)su(g) pi(h)e,(hd..) (;) Quod(f) sum(e) cau(f)sa(d) tu(e)ae(c) vi(d)ae :(d.) (;) Ne(f) me(gh) per(hvGF)das(evDC) il(e)la(f) di(e)e.(d.) (::)` },
      { element: 24, gabc: String.raw`Quae(h)rens(j) me,(j) se(igh)dí(hvGF)sti(g) las(h)sus :(hd..) (;) Red(f)e(e)mí(f)sti(d) cru(e)cem(c) pas(d)sus :(d.) (;) Tan(f)tus(gh) la(hvGF)bor(evDC) non(e) sit(f) cas(e)sus.(d.) (::)` },
      { element: 25, gabc: String.raw`Ju(h)ste(gf) ju(g)dex(h_d) ul(dc)ti(a)ó(cd)nis,(d.) (;) Do(fe)num(d) fac(c) re(a)mis(c)si(d)ó(f)nis,(ecd.) (;) An(h)te(f) di(g)em(d) ra(c)ti(d)ó(f)nis.(ecd.) (::)` },
      { element: 26, gabc: String.raw`In(h)ge(gf)mí(g)sco,(h_d) tam(dc)quam(a) re(cd)us :(d.) (;) Cul(fe)pa(d) ru(c)bet(a) vul(c)tus(d) me(f)us :(ecd.) (;) Sup(h)pli(f)cán(g)ti(d) par(c)ce(d) De(f)us.(ecd.) (::)` },
      { element: 27, gabc: String.raw`Qui(f) Ma(e)rí(f)am(d) ab(e)sol(c)ví(d)sti,(d.) (;) Et(f) la(fg)tró(fe)nem(dc) ex(e)au(f)dí(e)sti,(d.) (;) Mi(a)hi(cd) quo(d)que(dc) spem(e) de(f)dí(e)sti.(d.) (::)` },
      { element: 28, gabc: String.raw`Pre(f)ces(e) me(f)ae(d) non(e) sunt(c) di(d)gnae :(d.) (;) Sed(f) tu(fg) bo(fe)nus(dc) fac(e) be(f)ní(e)gne,(d.) (;) Ne(a) per(cd)én(d)ni(dc) cre(e)mer(f) i(e)gne.(d.) (::)` },
      { element: 29, gabc: String.raw`In(h)ter(j) o(j)ves(igh) lo(hvGF)cum(g) prae(h)sta,(hd..) (;) Et(f) ab(e) hae(f)dis(d) me(e) se(c)qué(d)stra,(d.) (;) Stá(f)tu(gh)ens(hvGF) in(evDC) par(e)te(f) dex(e)tra.(d.) (::)` },
      { element: 30, gabc: String.raw`Con(h)fu(j)tá(j)tis(igh) ma(hvGF)le(g)dí(h)ctis,(hd..) (;) Flam(f)mis(e) á(f)cri(d)bus(e) ad(c)dí(d)ctis :(d.) (;) Vo(f)ca(gh) me(hvGF) cum(evDC) be(e)ne(f)dí(e)ctis.(d.) (::)` },
      { element: 31, gabc: String.raw`O(h)ro(gf) sup(g)plex(h_d) et(dc) ac(a)clí(cd)nis,(d.) (;) Cor(fe) con(d)trí(c)tum(a) qua(c)si(d) ci(f)nis :(ecd.) (;) Ge(h)re(f) cu(g)ram(d) me(c)i(d) fi(f)nis.(ecd.) (::)` },
      { element: 32, gabc: String.raw`La(d)cri(h)mó(ixhi)sa(h) di(g)es(fe) il(g)la,(h.) (;) Qua(f) re(e)súr(g)get(h.) ex(dfED'C) fa(f)víl(e)la,(d.) (::) 
Ju(h)di(j)cán(k)dus(jvIH) ho(hvGF)mo(g) re(h)us :(hd..) (;) Hu(f)ic(e) er(g)go(h.) par(dfED'C)ce(f) De(e)us.(d.) (::)` },
      { element: 33, gabc: String.raw`Pi(h)e(g) Je(f)su(e) Dó(g)mi(g)ne,(h.) (;) do(f)na(e) e(g)is(ede) ré(f)qui(e)em.(d.) (::) 
A(ce!fvED)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'missa-pro-defunctis',
    titre: 'Messe des morts : offertoire, mode II',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 1199, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1199.gabc' },
    entete: String.raw`name: Domine Jesu Christe (Off.);
office-part: Offertorium;
mode: 2;
annotation: Offert.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 35, gabc: String.raw`DO(f)mi(ef)ne(f) Je(f)su(fe) Chri(f)ste,(fhffe.) (,) * Rex(hv.ghi) gló(gfh./ghf/gf)ri(ef)ae,(fhffe.) (;) lí(g)be(ef)ra(f) á(fg)ni(f)mas(f.) (,) ó(fg~)mni(f)um(f) fi(g)dé(gfh)li(fge)um(e) de(efh)fun(gh)ctó(f_[oh:h]g_[oh:h]f_[oh:h])rum(f.) (;) de(f) poe(ef)nis(f) in(f)fér(f!gwh_f)ni,(f.) (,) et(g) de(e) pro(f)fún(h)do(g) la(f_[oh:h]g_[oh:h]f_[oh:h])cu :(f.) (:) lí(g)be(e)ra(f) e(h)as(hg) de(f) o(g)re(f) le(i)ó(ivvHF'E)nis,(f!gwhg.) (;) ne(e) ab(f)sór(h)be(g)at(f) e(g)as(f.) tár(ghf)ta(ef)rus,(f.) (;) ne(f) ca(f)dant(ec~) in(e) ob(fg)scú(g.f!gwh_f)rum :(f.) (:) sed(f.g!hwi) sí(hg~)gni(fg)fer(g.) san(gf~)ctus(f!gwhg) Mí(fgf)cha(ef)el(f.) (;) re(f)prae(f)sén(hg~)tet(hi) e(ivvHF'E)as(fg..) (,) in(eg~) lu(g.f!gwh)cem(gf~) san(eg/hf~)ctam :(f.) (:) *~Quam(f) o(f)lim(ec~) A(e)bra(fg)hae(gf) pro(h)mi(hg)sí(fg)sti,(ffe.) (;) et(hi) sé(gf//hiHF'fe.//fhg/hig)(,)(fhg)mi(fge)ni(e_[oh:h]c) e(e!fwg/hf~)jus.(f.) (::)` },
      { element: 36, gabc: String.raw`<sp>V/</sp>.~Hó(e)sti(fh)as(hhg) et(fe~) pre(fh)ces(hhg.) (,) ti(e)bi(fh) Dó(h)mi(fgF'E)ne(e.) (,) lau(gf~)dis(gh) of(gf)fé(e)ri(ef)mus :(f.) (:) tu(f.g!hwi) sús(hg)ci(fg)pe(g.) (,) pro(f) a(f)ni(e)má(fh)bus(ghg) il(f.)lis,(f.) (;) qua(ih)rum(iji') hó(h)di(gh)e(f.) (,) me(f)mó(fe)ri(f)am(hg) fá(fg)ci(fe)mus :(e.) (:) fac(fg) e(e)as,(ec) Dó(e)mi(ef)ne,(f.) (,) de(h) mor(gff)te(e) trans(ghi~)í(iih)re(gf) ad(ghg) vi(f.)tam.(f.) (::)` },
      { element: 37, gabc: String.raw`*~Quam(f) o(f)lim.(ec~) (::)` }
    ]
  },
  {
    ancre: 'missa-pro-defunctis',
    titre: 'Messe des morts : Sanctus',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 298, livre: 'Liber Usualis, 1961', fichier: 'gregobase-298.gabc' },
    entete: String.raw`name: Sanctus XVIII;
office-part: Kyriale;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;
commentary: XIII. s.;`,
    cle: 'c3',
    pieces: [
      { element: 39, gabc: String.raw`SAn(g)ctus,(gf..) *(,) San(g)ctus,(gf..) (,) San(e')ctus(f) Dó(g')mi(g)nus(g') De(g)us(g') Sá(g)ba(f)oth.(g.) (:) Ple(e')ni(f) sunt(g') cae(g)li(g') et(g) ter(g)ra(f.) gló(h')ri(g)a(g') tu(f)a.(e.) (:) Ho(e')sán(f)na(g') in(g) ex(g')cél(f)sis.(g.) (:) Be(e')ne(f)dí(g)ctus(g.) qui(g) ve(g)nit(g') in(f) nó(h')mi(g)ne(f') Dó(g)mi(f)ni.(e.) (:) Ho(c)sán(ef~)na(f') in(f) ex(g)cél(fe~)sis.(ef..) (::)` }
    ]
  },
  {
    ancre: 'missa-pro-defunctis',
    titre: 'Messe des morts : Agnus Dei',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 2118, livre: 'Liber Usualis, 1961', fichier: 'gregobase-2118.gabc' },
    entete: String.raw`name: Agnus Dei (in Miss. def.);
office-part: Kyriale;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Robert DeVet;`,
    cle: 'c4',
    pieces: [
      { element: 41, gabc: String.raw`A(g')gnus(g) De(gh)i,(h.) (,) * qui(h') tol(h)lis(h') pec(g)cá(h)ta(f') mun(g)di :(h.) (,) do(g')na(h) e(i')is(g) ré(h')qui(g)em.(g.) (::) 
A(g')gnus(g) De(gh)i,(h.) (,) * qui(h') tol(h)lis(h') pec(g)cá(h)ta(f') mun(g)di :(h.) (,) do(g')na(h) e(i')is(g) ré(h')qui(g)em.(g.) (::) 
A(g')gnus(g) De(gh)i,(h.) (,) * qui(h') tol(h)lis(h') pec(g)cá(h)ta(f') mun(g)di :(h.) (,) do(g')na(h) e(i')is(g) ré(h')qui(g)em(g') **() sem(f)pi(h)tér(hg~)nam.(g.) (::)` }
    ]
  },
  {
    ancre: 'missa-pro-defunctis',
    titre: 'Messe des morts : communion, mode VIII',
    lecture: 'separee',
    origine: { type: 'gregobase', numero: 241, livre: 'Liber Usualis, 1961', fichier: 'gregobase-241.gabc' },
    entete: String.raw`name: Lux aeterna;
office-part: Communio;
mode: 8;
annotation: Comm.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 43, gabc: String.raw`LUX(h) ae(gf)tér(gh)na(g.) (,) * lú(h)ce(j)at(i) e(j)is,(h) Dó(g)mi(fg)ne :(g.) (:) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::)` },
      { element: 44, gabc: String.raw`<sp>V/</sp>. Ré(g)qui(h)em(j) ae(j)tér(j)nam(j) do(j)na(j) e(j)is(k) Dó(k)mi(j)ne,(j.) (;) et(h) lux(j) per(j)pé(j)tu(j)a(j) lú(j)ce(i)at(j) e(h)is.(g.) (::)` },
      { element: 45, gabc: String.raw`* Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::)` }
    ]
  },
  {
    ancre: 'libera-me',
    titre: 'Líbera me, répons, mode I',
    origine: { type: 'gregobase', numero: 376, livre: 'Liber Usualis, 1961', fichier: 'gregobase-376.gabc' },
    entete: String.raw`name: Libera me Domine de morte;
office-part: Responsorium;
mode: 1;
annotation: Resp.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`LI(d)be(dc)ra(d) me,(f.) Dó(e[ll:1]d/efd)mi(cd)ne,(d.) *(,) de(ef'g) mor(gf~)te(d') ae(f)tér(e[ll:1]d/ffd)na,(d.) (;) in(dec~) di(d)e(dg) il(g)la(gf'fe) tre(dc)mén(de!fvE~C~)da :(dc..) (:) * Quan(cd~)do(d) cae(ef'g)li(gvFE.) mo(ixeg/hig')vén(f)di(ef) sunt(d.) (,) et(deD'C) ter(d!ewf)ra :(e[ll:1]d..) (:) 
+ Dum(h) vé(ixhghf.0/g/higfvED)ne(e[ll:1]d)ris(d.) (,) ju(h)di(hg)cá(hjI'G)re(ghGF'ED.) saé(ef/gefe)cu(cd)lum(d.) (,) per(cfe/fg) i(g_[oh:h]c/d!ewf)gnem.(e[ll:1]d..) (::)` },
      { element: 1, gabc: String.raw`<sp>V/</sp>. Tre(f)mens(e) fa(f')ctus(e) sum(d') e(e)go,(d.) (,) et(dc) tí(d!ewfe)me(dc)o,(c.) (;) dum(e) dis(f)cús(g')si(f)o(e') vé(f)ne(e[ll:1]d)rit,(d.) (,) at(dedd)que(c) ven(eg~)tú(ge)ra(fe) i(cd)ra.(d.) (::)` },
      { element: 2, gabc: String.raw`* Quan(cd~)do(d) cae(ef'g)li(gvFE.) mo(ixeg/hig')vén(f)di(ef) sunt(d.) (,) et(deD'C) ter(d!ewf)ra.(e[ll:1]d..) (::)` },
      { element: 3, gabc: String.raw`<sp>V/</sp>. Di(f)es(e') il(f)la,(d'_) di(e)es(dc) i(de)rae,(d.) (,) ca(d)la(e')mi(f)tá(g)tis(gh) et(gf~) mi(d')sé(f)ri(gf)ae,(f.) (;) di(e')es(f) ma(g)gna(f.) (,) et(fe) a(dc)má(d')ra(f) val(evD~C~)de.(d.) (::)` },
      { element: 4, gabc: String.raw`+ Dum(h) vé(ixhghf.0/g/higfvED)ne(e[ll:1]d)ris(d.) (,) ju(h)di(hg)cá(hjI'G)re(ghGF'ED.) saé(ef/gefe)cu(cd)lum(d.) (,) per(cfe/fg) i(g_[oh:h]c/d!ewf)gnem.(e[ll:1]d..) (::)` },
      { element: 5, gabc: String.raw`<sp>V/</sp>. Ré(f)qui(e)em(f) ae(d')tér(e)nam(d.) (,) do(d)na(e) e(f)is(g) Dó(gf)mi(dc)ne :(c.) (;) et(fh) lux(hg) per(f)pé(g)tu(fe)a(d.) (,) lú(dc)ce(e)at(fe) e(d.)is.(d.) (::)` }
    ]
  },
  {
    ancre: 'in-paradisum',
    titre: 'In paradísum, antienne, mode VII',
    origine: { type: 'gregobase', numero: 517, livre: 'Liber Usualis, 1961', fichier: 'gregobase-517.gabc' },
    entete: String.raw`name: In paradisum;
office-part: Antiphona;
mode: 7;
annotation: Ant.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`IN(e) pa(g')ra(h)dí(i'_[oh:h])sum(i_[oh:h]) *(,) de(i)dú(j')cant(i) te(h') An(g)ge(hi)li :(i.) (;) in(f') tu(h)o(h') ad(h)vén(h_i)tu(h.) (,) sus(g_[uh:l]h)cí(i')pi(h)ant(g) te(f') Már(e)ty(fh)res,(hg..) (;) et(g) per(h)dú(i')cant(i) te(i'_[oh:h]) (,) in(i) ci(i')vi(i)tá(j')tem(i) san(hhi~)ctam(i_[oh:h]f) Je(g_[oh:h]f)rú(g')sa(e)lem.(e.) (::) Cho(e_[uh:l]h)rus(f) An(fe)ge(d)ló(e_[uh:l]f)rum(e.) (,) te(g_[uh:l]h) sus(iv_[oh:h]HF)cí(h')pi(h)at,(g.) (;) et(g) cum(h) Lá(i_[uh:l]j)za(h)ro(f'_) quon(h)dam(ge~) páu(f')pe(e)re(d.) (;) ae(d)tér(fe~)nam(e.f!gw!hv_GF) há(e)be(f)as(fg) ré(e')qui(e)em.(e.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, acclamation',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 2, gabc: String.raw`CHri(h)stus(hg) vin(h)cit,(h'_) (,) Chri(h)stus(hg) re(h)gnat,(h.) (,) Chri(h')stus(g) ím(h')pe(e)rat.(e.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, Exáudi, Christe',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-2.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 3, gabc: String.raw`EX(g)áu(hj)di,(i') Chri(j)ste.(g.) (::) Ex(g)áu(hj)di,(i') Chri(j)ste.(g.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, pour l’Église',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-3.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 4, gabc: String.raw`EC(e)clé(gh)si(h)ae(h') san(i)ctae(hg) De(h)i,(h'_) (,) sa(h)lus(h') per(g)pé(h')tu(e)a!(e.) (::) (Z-)
Red(h')ém(h)ptor(hg) mun(h)di.(e.) (::) Tu(h) il(h')lam(g) ád(h')ju(e)va.(e.) (::) (Z-)
San(h)cta(h) Ma(g)rí(hg)a.(fe..) (::) Tu(h) il(h')lam(g) ád(h')ju(e)va.(e.) (::) (Z-)
San(h)cte(g) Jo(hg)seph.(fe..) (::) Tu(h) il(h')lam(g) ád(h')ju(e)va.(e.) (::) (Z-)
San(h')cte(g) Mí(h')cha(g)ël.(fe..) (::) Tu(h) il(h')lam(g) ád(h')ju(e)va.(e.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, Rex regum',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-4.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 6, gabc: String.raw`REx(gh) re(h)gum.(h.) (::)
Rex(gh) no(h)ster.(h.) (::)
Spes(gh) no(i)stra.(h.) (::)
Gló(i')ri(h)a(g') no(h)stra.(h.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, Exáudi, Christe',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-5.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 7, gabc: String.raw`EX(g)áu(hj)di,(i') Chri(j)ste.(g.) (::) Ex(g)áu(hj)di,(i') Chri(j)ste.(g.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, pour le pape',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-6.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 8, gabc: String.raw`LE(e)ó(gh)ni(h) Sum(i)mo(h') Pon(g)tí(h')fi(h)ci(h'_) (,) et(h) u(h)ni(h)ver(h)sá(g)li(h') Pa(i)pae(h.) (;) vi(i)ta(h'_) (,) et(h) sa(h)lus(h) per(g)pé(h')tu(e)a.(e.) (::) (Z-) Sal(h)vá(h)tor(hg) mun(h)di.(e.) (::) Tu(h) il(h')lum(g) ád(h')ju(e)va.(e.) (::) (Z-)
San(h')cte(g) Pe(hg)tre.(fe..) (::) Tu(h) il(h')lum(g) ád(h')ju(e)va.(e.) (::) (Z-)
San(h)cte(g) Pau(hg)le.(fe..) (::) Tu(h) il(h)lum(g) ád(h')ju(e)va.(e.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, Auxílium nostrum',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-7.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 10, gabc: String.raw`AU(h)xí(i')li(h)um(g') no(h)strum.(h.) (::) For(g)ti(h)tú(ih)do(g') no(h)stra.(h.) (::) Ar(g')ma(h) no(g')stra(h) in(i')vi(g)ctís(h')si(h)ma.(h.) (::) Mu(g)rus(h') no(h)ster(g') in(h)ex(i')pu(g)gná(h')bi(h)lis.(h.) (::z) Lux,(h'_) vi(i)a(h'_) (,) et(h) vi(h')ta(g) no(hg)stra.(fe..) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, Exáudi, Christe',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-8.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 11, gabc: String.raw`EX(g)áu(hj)di,(i') Chri(j)ste.(g.) (::) Ex(g)áu(hj)di,(i') Chri(j)ste.(g.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, pour l’évêque',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-9.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 13, gabc: String.raw`N<i>...</i>(e) (gh) ar(h)chi-(g)e(h)pí(i')sco(h)po(h.) (,) et(h) o(i)mni(hg) cle(h)ro(h'_) si(h)bi(h) com(g')mís(h)so(e.) (;) pax(g'_[oh:h]) et(h) vir(i)tus,(h.) (,) plú(h)ri(h)ma(g') mer(h)ces.(e.) (::) (Z-)
San(h)cte(h) <i>N...</i>.() (::) Tu(h) il(h')lum(g) ád(h')ju(e)va.(e.) (::) (Z-)
San(h)cte(h) <i>N...</i>.() (::) Tu(h) il(h')lum(g) ád(h')ju(e)va.(e.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, Ipsi soli',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-10.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 15, gabc: String.raw`IP(g)si(h') so(i)li(h') im(g)pé(h')ri(h)um,(h'_) (,) laus(g) et(h') ju(i)bi(hg)lá(h')ti(h)o(h'_) (,) per(g) in(h')fi(i)ní(ji)ta(h') saé(i')cu(h)la(h) sae(g)cu(h)ló(ih)rum.(h.) (::) A(gh)men.(h.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, Témpora bona',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-11.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 16, gabc: String.raw`TEm(g)po(f)ra(g) bo(h')na(i) vé(j')ni(h)ant.(h.) (::) Tém(g)po(f)ra(g) bo(h')na(i) vé(j')ni(h)ant(h'_) (,) red(g)ém(h')ptis(h) sán(i')gui(h)ne(g') Chri(h)sti!(h.) (::) (Z-) Fe(g)lí(hi)ci(i)ter!(i.) (::) Fe(g)lí(hi)ci(i)ter!(i.) (::) Fe(g)lí(hi)ci(i)ter!(i.) (::)` }
    ]
  },
  {
    ancre: 'christus-vincit',
    titre: 'Christus vincit, conclusion',
    origine: { type: 'gregobase', numero: 3012, livre: 'Chants of the Church, 1956', fichier: 'gregobase-3012-12.gabc' },
    ref: 'G12',
    entete: String.raw`name: Christus vincit;
office-part: Varia;
book: Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 17, gabc: String.raw`PAX(h) Chri(g')sti(h) vé(ij)ni(h)at!(h.) (::) Re(h')gnum(h) Chri(g')sti(h) vé(ij)ni(h)at!(h.) (::z) De(h')o(g) grá(h')ti(i)as.(ji__) (,) A(hgh___)men.(h.) (::)` }
    ]
  },
  {
    ancre: 'ecce-sacerdos-magnus',
    titre: 'Ecce sacérdos magnus, antienne, mode VII',
    origine: { type: 'gregobase', numero: 1914, livre: 'Liber Usualis, 1961', fichier: 'gregobase-1914.gabc' },
    entete: String.raw`name: Ecce sacerdos magnus;
office-part: Antiphona;
mode: 7;
mode-differentia: c;
annotation: Ant.;
annotation: 7 c.;
book: The Liber Usualis, 1961 & Liber antiphonarius, 1960;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 1, gabc: String.raw`EC(i)ce(i') sa(g)cér(i')dos(j) ma(i)gnus,(i'_[oh:h]) *(,) qui(i) in(i') di(g)é(h')bus(g) su(e)is(e.) (;) plá(h)cu(h)it(hf~) De(hh)o,(g'_[oh:h]) (,) et(f) in(e)vén(f'_)tus(h) est(g) ju(e.)stus.(e.) (::)` },
      { element: 3, gabc: String.raw`<i>T. P.</i> Al(fg)le(f)lú(e.){ia}.(e.) (::) <eu>E(i) u(i) o(j) u(i) a(h) e.</eu>(gh..) (::)` }
    ]
  }
];
