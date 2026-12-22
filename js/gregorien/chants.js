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
  }
];
