/* =========================================================================
   js/gregorien/missel.js — Partitions grégoriennes du propre du Missel
   -------------------------------------------------------------------------
   Une partition par pièce chantée du propre d'une messe (introït, graduel,
   alléluia, trait, offertoire, communion), sous l'ancre de la pièce dans la
   vue Propre de missel.html (propre-<code>-<pièce>). La pièce entière est
   l'élément 0 : le texte de la pièce (data-element="0", js/missel.js), qu'elle
   remplace dans l'affichage « Partition ». Pièce reprise d'une autre messe
   (renvoi) : même partition, sous l'ancre de chaque messe.
   Format et règles : .claude/rules/gregorien.md. Les notes sont celles du
   fichier nommé dans origine.fichier (sources/gregorien/, hors git) :
   en-tête, clé et pièce mises bout à bout le redonnent exactement
   (outils/verifier-gregorien.js le contrôle groupe par groupe).
   Fichier produit d'après GregoBase, puis relu ; une pièce dont le texte
   chanté diffère du Missel garde le texte du Graduel, l'écart est dit dans
   le champ note (choix de l'utilisateur, 23/12 ; G16, G17).
   ========================================================================= */

var GREGORIEN_MISSEL = [
  /* ---------------- Quatrième dimanche de l’Avent ---------------- */
  {
    ancre: 'propre-dimanche-4-avent-introit',
    titre: 'Quatrième dimanche de l’Avent, introït, mode I',
    origine: { type: 'gregobase', numero: 79, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-79.gabc' },
    entete: String.raw`name: Rorate... Ps. Caeli enarrant;
office-part: Introitus;
mode: 1;
annotation: Intr.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: Isai. 45, 8. V. Ps. 18, 2;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`RO(cd)rá(ixdh'!iv)te(h') (,) * cae(hjjh)li(h_g) dé(h!iwj)su(j.i!jwkjk)per,(kj..) (;) et(f) nu(ixhih)bes(g) plu(jjh)ant(h.) ju(g_[oh:h]fhvGFgf)stum :(f.) (:) a(f)pe(g)ri(h)á(h!iwj)tur(g) ter(fgF'D)ra,(d.) (;) et(dfe) gér(fg)mi(g)net(fgFD.1) Sal(d!ewf)va(ced)tó(d_[oh:h]e_[oh:h]d_[oh:h])rem.(d.) (::) <i>Ps.</i> Cae(f)li(gh) e(h)nár(h)rant(h) gló(hj)ri(h)am(h) De(hg)i :(gh..) <clear>*(:) et(gf) ó(gh)pe(h)ra(h) má(h)nu(h)um(h) e(h)jus(h.) (,) an(h)nún(h)ti(h)at(hjh) fir(g')ma(f)mén(fff)tum.(d.) (::) Gló(f)ri(gh)a(h) Pa(h)tri.(h) (::) <eu>E(h) u(hjh) o(g') u(f) a(fff) e.</eu>(dc/df..) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-4-avent-graduel',
    titre: 'Quatrième dimanche de l’Avent, graduel, mode V',
    origine: { type: 'gregobase', numero: 284, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-284.gabc' },
    entete: String.raw`name: Prope est Dominus;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`PRo(f)pe(f) est(f) Dó(f_)mi(d)nus(d//ffg/fffd) (,) (ff/ge'fvDC'//fd'/e[ll:1]ddc.) (;) * ó(f)mni(gh)bus(h) in(h)vo(g)cán(fhg)ti(g)bus(g) (` + '`' + String.raw`) e(hg/h!jjjh)(,)(jjjvIH'jggfg)um :(gf..) (:) ó(hj)mni(gf)bus(f) qui(f) ín(f)vo(e)cant(dgf~) e(fge'/fddcd)um(dc..) (;) in(e_[oh:h]) ve(c)ri(d!ewf)tá(fgF//C'd!fff)te.(f.) (,) (ixhhg/hh//gh!ivGF/!hh//iyfh!jkijh.) (,) (fg/h!jj/klijh.ixgiHF.1) (z0::c3) <sp>V/</sp>. Lau(hh)dem(h) Dó(h)mi(h)ni(ihh'hh_f) (,) (hhf/hhe//gxfgED./[-3]gy/[0.5]hhjvIH//hvGF.) (:) lo(f!h'i)qué(i)tur(ih/jkIH'hf.) (,) os(hf/hhh) me(h)um :(h.f!gwh!iv.hi/!jh/!h/iih.0) (:) et(d) be(d)ne(fe)dí(eh)cat(h.) (,) o(ihhg~)mnis(i'/jk) ca(i_[oh:h]h)ro(hg/i_[oh:h]h//jvIH'Ghf..) (;) no(f_e)men(gxegf'gvE'D) san(fe~)ctum(h.) *(,) e(hiH'F)jus.(f./de/f!hh/ijghf.0gxegFD.1) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-4-avent-alleluia',
    titre: 'Quatrième dimanche de l’Avent, alléluia, mode III',
    origine: { type: 'gregobase', numero: 1454, livre: 'Graduale Romanum, 1908', fichier: 'gregobase-1454.gabc' },
    ref: 'G16',
    note: 'Texte du Graduel : sans « Israël » après « plebis tuæ » (Missel : « plebis tuæ Israël »).',
    entete: String.raw`name: Veni Domine et noli;
office-part: Alleluia;
mode: 3;
annotation: 3.;
book: Graduale Romanum, 1908;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AL(eef)LE(dg)LÚ(gig/h!iwjjk){IA}.(i) *(,) <i>i{j.}</i>(gh!iwjh//jh/ig) (,) (gh!iwjh//jh/igge) (,) (efg/hghFEfgffe) (::)<sp>V/</sp>. Ve(cd!ewff)ni,(fg) Dó(gf)mi(ixf!gwh!iv)ne,(hiHGgf) (;) et(fh!iwjj) no(j)li(ixjjvIG) tar(g!jj)dá(ixkjjh/ih)re:(h) (:) re(fg)lá(h/jhhfg)xa(gv//ff/ded) (;) fa(d)cí(ixff/h/ig/hh//gg/hfg)(,)(ixgjjh/ig/hh//gg/hfg)(;)(ixjjjh/ig/hh//gg/hfg)(,)(ef/ghgfv//efd)(,)(de!fvghg)no(fefvED)ra(ed) (;)* ple(ff)bis(fg) tu(gf/hgh)ae.(hhf,hghvFDgfffvEC//ggf/ghdd[ull:1]c/da,cd!fvvDCd!ff/gff/ded) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-4-avent-offertoire',
    titre: 'Quatrième dimanche de l’Avent, offertoire, mode VIII',
    origine: { type: 'gregobase', numero: 843, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-843.gabc' },
    entete: String.raw`name: Ave Maria... et benedictus;
office-part: Offertorium;
mode: 8;
annotation: Offert.;
annotation: 8.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: Luc. 1, 28 et 42;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`A(fg/hgh//fhfgvFE.//def!g'h//fhf/gh)ve(g.) *(;) Ma(h)rí(jj//jjjvH'GFgh!jvHF'g)a,(g.) (:) grá(g_[oh:h]dfv.efd de!f'g)ti(fg)a(g) ple(ghhg)na,(g.) (:) Dó(jvIHk_[hl:1]j//ijh/ig./hi/jg.)(,)(jvIHk_[hl:1]j//ijh/ig./hi/jg)mi(fg)nus(g.) (,) te(ggghvGFg_[oh:h]d//g!jhi)cum :(hg..) (:) be(h)ne(jj)dí(jk!lvlk)cta(jkkj) tu(ji/jkhhg.) (;) in(g) mu(gjjvI'H)li(hkj)é(jjvI'H)ri(jvIHij)bus,(i.) (:) et(g) be(i)ne(jkj)dí(hjgh)ctus(fg!hvhg.) (;) fru(g_[oh:h]f/ghffe)ctus(d.) ven(de!f'ghvF'ED)(,)(de!f'g)tris(f!hfg) tu(ghhg)i.(g.) (::) <i>T. P.</i> Al(h!iwji~)le(jkJH'//gi.//hjIH'//g!jj//h_[oh:h]i_[oh:h]g_[oh:h])lú(ghg___){ia}.(g.) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-4-avent-communion',
    titre: 'Quatrième dimanche de l’Avent, communion, mode I',
    origine: { type: 'gregobase', numero: 1144, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1144.gabc' },
    entete: String.raw`name: Ecce virgo;
office-part: Communio;
mode: 1;
annotation: Comm.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;
commentary: Isai. 7, 14;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`EC(d)ce(dfe) vir(fg)go(d.) *(,) con(ce)cí(gh)pi(g_[oh:h]f)et,(fv.efd.1) (;) et(de) pá(gh!jj/kh)ri(gh)et(h) fí(h)li(h!iwjh)um :(h.) (:) et(h_g) vo(jj)cá(h_g)bi(ixihi)tur(gh/i_[oh:h]h) (,) no(fe)men(f) e(ixg!hw!ivH~G~)jus(hg..) (,) <nlba>Em(f_[oh:h]g_[oh:h]e_[oh:h]e[ll:1]d)má(d!ewf!g'h)nu(fvED)el.</nlba>(d.) (::) <i>T. P.</i> Al(fg~)le(e_[oh:h][ll:1]d/fh//ghgefghfgvFE)lú(d!ewfef){ia}.(e[ll:1]d..) (::)` }
    ]
  },

  /* ---------------- Noël, messe de la nuit ---------------- */
  {
    ancre: 'propre-noel-nuit-introit',
    titre: 'Noël, messe de la nuit, introït, mode II',
    origine: { type: 'gregobase', numero: 1175, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1175.gabc' },
    entete: String.raw`name: Dominus dixit;
office-part: Introitus;
mode: 2;
annotation: Intr.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`DO(fh/ih)MI(hhh)NUS(f.) *(,) di(f!hh)xit(f!hh) ad(eg~) me :(f.) (;) Fí(fgf)li(fe)us(f) me(h_g)us(h_i) es(fgF'E) tu,(e.) (:) e(fh/ih)go(hhh) hó(f/hhh)di(fe)e(e.) (,) gé(fge)nu(hh)i(ivH'Gh) te.(f.) (::) <i>Ps.</i> Qua(e)re(fe) fre(eh)mu(hg)é(hi)runt(i) gen(hi)tes :(h.) *(:) et(hf~) pó(fh)pu(h)li(h) me(h)di(h)tá(h)ti(h') sunt(i) in(hf)á(h)ni(ge)a?(fgf.) (::) Gló(e)ri(fe)a(eh) Pa(h)tri.(h) (::) <eu>E(h') u(i) o(hf) u(h) a(ge) e.</eu>(fgf.) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-nuit-graduel',
    titre: 'Noël, messe de la nuit, graduel, mode II',
    origine: { type: 'gregobase', numero: 518, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-518.gabc' },
    entete: String.raw`name: Tecum principium;
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`TE(f)cum(c) prin(f)cí(f)pi(fgF'Efef)um(f.) <clear>*(,) in(hh/ijIH') di(ig'hvF'Ef/hh/if)e(f.) (;) vir(f!gwh)tú(hv.gihghf)tis(gxfegvFE.) (` + '`' + String.raw`) tu(e[ll:1]d/fef)ae :(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) in(f) splen(e)dó(hh)ri(hji)bus(ihhf.) (,) san(f)ctó(h.f!gwh/i_[oh:h]f/ij)rum,(h_fhv.ghF'Ef.) (;) ex(f) ú(hfh)te(hhh)ro(h.f!gwh!iv.hi/jhh/iih.0) (:) an(hhi~)te(h) lu(h)cí(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF')fe(f)rum(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) gé(de'fhvGF'g)nu(ef)i(hf/h_i) te.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::) <sp>V/</sp>. Di(f)xit(h) Dó(hi)mi(i)nus(i) (` + '`' + String.raw`) Dó(i)mi(i)no(ij) me(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)o :(ji..) (:) Se(i!jw!kvJI'jw!kvJI)de(i.) (,) a(i) dex(i)tris(ij) me(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)is :(f.) (:) do(hh)nec(h) po(hji)nam(ihhf.) (,) in(f)i(fi)mí(i_[oh:h]f/ij)cos(h_fhv.ghF'Ef.) (,) tu(hf/hhh)os(h.f!gwh!iv.hi/jhh/iih.0) (:) sca(hh)bél(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF)lum(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) pe(de'fhvGF'g)dum(e) *() tu(f)ó(hf/h_i)rum.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-nuit-alleluia',
    titre: 'Noël, messe de la nuit, alléluia, mode VIII',
    origine: { type: 'gregobase', numero: 890, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-890.gabc' },
    entete: String.raw`name: Dominus dixit;
office-part: Alleluia;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`AL(def)le(f_e/f!gwhg)lú(fhh'1h){ia}.(hiHF'fe.) <clear>*(;) <i>ij.</i>(gh//efED.f!gwhhg ehf/gffe.) (::) <sp>V/</sp>. Dó(hv.gih)mi(h)nus(h) di(hg)xit(g) ad(gh!ivvHFhf/gh) me :(g.) (;) Fí(g)li(gf)us(hji) me(h)us(gh) es(f_ehvvGE.gxfgFD.1gxegF'Efe) tu,(e.) (:) e(efeh)go(h) (,) hó(hfh'GE//fhF'D//gxgvFEf.0/[-0.5]hhh/ijHF.1)(,)(g_[oh:h]i_[oh:h]g_[oh:h]ivHG'he.gxf_e/!g_[oh:h]e/!/!gvFEfd)di(e[ll:1]d)e(d.) *(;) gé(fde)nu(ef)i(hg/hfh) te.(ghFE.) (,) (df!hvF'E//d.0f!gwhghvGFg.//egf'/!gvE'Defe.) (;) (gxhhvF'E/!fgED.gyhhvF'Ef_gffe.) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-nuit-offertoire',
    titre: 'Noël, messe de la nuit, offertoire, mode IV',
    origine: { type: 'gregobase', numero: 811, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-811.gabc' },
    entete: String.raw`name: Laetentur caeli;
office-part: Offertorium;
mode: 4;
annotation: Offert.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`LAe(cd'f)tén(f)tur(ef'g) *() cae(dgF'E//ghG'FgvFE)li,(f.) (;) et(f) ex(f)súl(fgf/gff'fd~)tet(dgF'E) (,) ter(hgh_fhggd~)ra(dgF'EfgFD.1) (:) an(df/gef)te(f.) fá(f/[1]{/[-3]ix}f/hih/ih)ci(hg)em(gh/igh.) Dó(e.f!gwhhg)mi(gf)ni :(fg!hvhg.) (;) quó(g_[oh:h]d)ni(dgF'E)am(e.) ve(eg!hvGFghg)nit.(egf/gffe.) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-nuit-communion',
    titre: 'Noël, messe de la nuit, communion, mode VI',
    origine: { type: 'gregobase', numero: 117, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-117.gabc' },
    entete: String.raw`name: In splendoribus;
office-part: Communio;
mode: 6;
annotation: Comm.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`IN(f) splen(d)dó(ff)ri(d)bus(ff) * san(g_[oh:h]f)ctó(f_[oh:h]g_[oh:h]f_[oh:h])rum,(f.) (;) ex(f) ú(fg'h)te(h_g)ro(gv.fgFD.1) (;) an(ffg~)te(f) lu(hg)cí(hv.f!h'j)fe(g)rum(fgFD.1) (,) gé(df/gh)nu(ff)i(f_[oh:h]g_[oh:h]f_[oh:h]) te.(f.) (::)` }
    ]
  },

  /* ---------------- Noël, messe de l’aurore ---------------- */
  {
    ancre: 'propre-noel-aurore-introit',
    titre: 'Noël, messe de l’aurore, introït, mode VIII',
    origine: { type: 'gregobase', numero: 917, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-917.gabc' },
    entete: String.raw`name: Lux fulgebit;
office-part: Introitus;
mode: 8;
annotation: Intr.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`LUX(d!f'g) ful(gh~)gé(fh/ji)bit(ih) *(,) hó(jjj)di(hg)e(ghG'F) su(ixhiH'G)per(ghg___) nos :(g.) (:) qui(j)a(h) na(j)tus(jjj) est(gh) no(h)bis(hfh) Dó(ixhiH'G)mi(ghg___)nus :(g.) (:) et(g) vo(gfh)cá(h_g)bi(ghg___)tur(g.) (,) Ad(g)mi(g)rá(gh/ji)bi(jjj)lis,(gh) (,) De(ixhiH'F)us,(f.) (;) Prin(f)ceps(g) pa(h)cis,(g.) (,) Pa(h)ter(g) fu(f)tú(fg'h)ri(h) saé(hf)cu(ixgih)li :(h.) (:) cu(jh~)jus(hkj) re(jjjhh)gni(f.) (,) non(g_[oh:h]f) e(fh/ji)rit(jvvIH'iw!jvIH) fi(gh!ivHG'h)nis.(hg..) (::) <i>Ps.</i> Dó(g)mi(hg)nus(gj) re(j)gná(j)vit,(j) de(j)có(ji)rem(jk) in(k)dú(jk)tus(j) est :(j.) *(:) in(jh~)dú(hj)tus(j) est(j) Dó(j)mi(j)nus(j) for(j)ti(j)tú(j)di(j)nem,(jji) et(gh) prae(ji)cín(h)xit(h) se.(g.) (::) Gló(g)ri(hg)a(gj) Pa(j)tri.(j) (::) <eu>E(j) u(jji) o(gh) u(ji) a(h) e.</eu>(ghd___/ffg.) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-aurore-graduel',
    titre: 'Noël, messe de l’aurore, graduel, mode V',
    origine: { type: 'gregobase', numero: 217, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-217.gabc' },
    ref: 'G16',
    note: 'Texte du Graduel : « factum est » (Missel : « factum est istud »).',
    entete: String.raw`name: Benedictus qui venit;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`BE(d)ne(fh)dí(h)ctus(f.) *(,) qui(h_g) ve(hiH'GF)nit(fhE'Deffe.) (;) in(d) nó(gxefe/fg)mi(f)ne(hffe.) (,) Dó(f!gwh_g)mi(hiH'GF)ni :(fighvGF.) (:) De(hvGF')us(h) Dó(hg/hi'j)mi(hvGF)nus,(fhE'Deffe.) (;) et(f) il(h)lú(h)xit(gh~) no(f)bis.(gxfe/fgED'ewfef.) (,) (hiHF'ghf./ghFE'gvFE.) (,) (d!ew!f!e/fhff/ded.) (::) <sp>V/</sp>. A(df) Dó(h)mi(h)no(ihh'hfhv.ijh.1) (,) (hv.ijIH.ijHF.ghFD.1) (;) (fdfED//fd/ef!hh/ig/hf/hi!kkkh..) (;) fa(hhihhf)ctum(hfhhe/fd) est :(d.) (:) et(hh) est(hi/j_h) mi(h)rá(hiH'GhvGF.ihhf'/ghf'/ghf.1)(,)(de/f!hh/ijhhg)bi(hg)le(h.) *(;) in(hh) ó(h)cu(h)lis(h) no(ihhf)stris.(hhhf/hhhf/hhf.) (,) (de/f!hh/ijghf.0gxegFD.1) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-aurore-alleluia',
    titre: 'Noël, messe de l’aurore, alléluia, mode II',
    origine: { type: 'gregobase', numero: 1596, livre: 'Graduale Romanum, 1908', fichier: 'gregobase-1596.gabc' },
    entete: String.raw`name: Dominus regnavit decorem;
office-part: Alleluia;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1908;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`AL(ef)LE(f)LU(hhivHGhi){IA}.(ijIHh//fihhe/f!gwhf) (,) * <i>{ij}.</i>(hhf/hghvFE//ivHGhf!gwhf) (::) 
<sp>V/</sp>. Dó(fi!jvIH fihi)mi(ighf)nus(f) (,) re(feg)gná(gv//fig/hf!gwhgh)vit,(hg) (;) de(gh)có(ijij)rem(hf/hjIGh) (,) ín(eg/ihi/ghf//hiHGh)du(fgf)it :(f) (:) ín(f)du(f!hi)it(ijIHhh) Dó(gh!ivHF//ghi)mi(i)nus(i) (,) for(kxji/jki)ti(h)tú(hjihhf)di(f)nem,(fh//fhhegvFE) (;) et(e) prae(f)cín(hhi)xit(f) se(fhg) (,) * vir(hi~)tú(ivihi)te.(i//jijIG//hiHEf!gwhf) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-aurore-offertoire',
    titre: 'Noël, messe de l’aurore, offertoire, mode VIII',
    origine: { type: 'gregobase', numero: 979, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-979.gabc' },
    ref: 'G17',
    note: 'Texte du Graduel : « Deus enim firmávit » (Missel : « Deus firmávit »).',
    entete: String.raw`name: Deus enim;
office-part: Offertorium;
mode: 8;
annotation: Offert.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DE(h)us(fhg) e(g)nim(g.) *() fir(hg~)má(hjh___!iwj)vit(g.) (,) or(fgh!jjj_h/jjjh~)bem(hv.f!hfg) ter(g)rae,(g/jjh giHG'gf.0) (;) qui(fg) non(gh!jjjvHGjjjvHG'g/fg~) com(g)mo(ghfg)vé(g)bi(ghg___)tur :(g.) (:) pa(j)rá(ikjj'j)ta(h_g) (,) se(j_i//jjj_g/j)des(j.jjj) tu(h_g)a,(g_[oh:h]f) De(giH'G)us,(g.) (,) ex(f) tunc,(g_h_g_2/h_[oh:h]i_[oh:h]h._[oh:h]) (:) a(g) saé(g!jjj)cu(h.g!hwi_[oh:h]h)lo(hggf.0) (,) tu(fg'h//fg!hih/ig/hhg) es.(g.) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-aurore-communion',
    titre: 'Noël, messe de l’aurore, communion, mode IV',
    origine: { type: 'gregobase', numero: 1125, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1125.gabc' },
    entete: String.raw`name: Exsulta filia;
office-part: Communio;
mode: 4;
annotation: Comm.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`EX(d!ewf)súl(cd~)ta(d) *(,) fí(d!f'g)li(gh)a(h) Si(ghe)on,(e.) (;) lau(e_[uh:l]g!hi)da(h) (,) fí(hjj)li(hg)a(g) Je(fg'h)rú(ghf)sa(egff)lem :(fe..) (:) ec(e)ce(g) Rex(h) tu(i_[oh:h]h)us(ij) ve(hiHG'h)nit(hg..) (,) san(h_g~)ctus,(g_[oh:h]f) et(gh) Sal(f)vá(e.f!gwh)tor(hg~) mun(egff)di.(fe..) (::)` }
    ]
  },

  /* ---------------- Noël, messe du jour ---------------- */
  {
    ancre: 'propre-noel-jour-introit',
    titre: 'Noël, messe du jour, introït, mode VII',
    origine: { type: 'gregobase', numero: 72, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-72.gabc' },
    entete: String.raw`name: Puer natus est;
office-part: Introitus;
mode: 7;
annotation: Intr.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`PU(ei)ER(i.) *() na(iji)tus(h) est(hhh) no(ih/ji)bis,(i.) (;) et(ei~) fí(iji)li(hg)us(f) da(hhi)tus(h) est(h) no(hihh)bis :(efe.) (:) cu(e)jus(f) im(h)pé(gi!jk)ri(ih)um(h.) (,) su(h)per(h) hú(ih/ji)me(h_g)rum(hhh) e(h_f//hghvG~F~)jus :(gf..) (:) et(hg) vo(h)cá(hji)bi(h)tur(hhh) no(h)men(hhh) e(highvG~F~)jus,(gf..) (;) ma(hj)gni(i) con(eh~)sí(h)li(hhh_f)i(f) An(fhf___!gwh)ge(efe___)lus.(e.) (::) <i>Ps.</i> Can(ehg)tá(hi)te(i) Dó(i)mi(i)no(i) cán(ik)ti(j)cum(j) no(ji)vum :(ij..) *(:) qui(ig)a(hi) mi(i)ra(i)bí(i!jwk)li(i')a(h) fe(hhh)cit.(fe..) (::) Gló(ehg)ri(hi)a(i) Pa(i)tri.(i) (::) <eu>E(i) u(i!jwk) o(i') u(h) a(hhh) e.</eu>(fe..) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-jour-graduel',
    titre: 'Noël, messe du jour, graduel, mode V',
    origine: { type: 'gregobase', numero: 1163, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1163.gabc' },
    entete: String.raw`name: Viderunt omnes;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`VI(d)dé(d)runt(fh~) o(hiH'F//hhhjvIH)mnes(h.) *(,) fi(hi)nes(h_f) ter(hfhhf)rae(f/hhf/hg/hf..) (;) sa(f)lu(hg)tá(h_gi)re(ivHGh_f) (,) De(f_e/f!gwh/i_[oh:h]h)i(hg/ijk) no(i_[oh:h]h)stri :(hg/hf..) (:) ju(f)bi(hg)lá(h)te(hhh) De(fhee[ll:1]d)o(de!fhFD.1) (;) o(d!f'h/ijh)mnis(gxh.f!gw!hvGE'fw!gvFE) ter(ded)ra.(d!f'h//d!f'hhv'1GE//dfe/fee[ll:1]d.0) (::) 
<sp>V/</sp>. No(d)tum(fe~) fe(eh)cit(hi~) Dó(ihhf/hiHG.hiFD.1)(,)(f/hhi/hhf/hiHG.hiFD.1)(,)(gxfg//e!g'h/ghghvFD.1)(,)(fdfED//fd/ef!hh/i!jwk)mi(ih)nus(hiHF.1) (;) sa(f)lu(hg)tá(hhf/hhf)re(f) su(fhf/hhf)um :(f.) (:) an(f)te(f) con(fi~)spé(i)ctum(hiH'F) gén(h.i!jwk)ti(ih)um(hiHF.1) (;) re(f!h'i/hhf)ve(f)lá(hfhhe/fd)vit(d.) *(,) ju(f)stí(f/hhfg)ti(ef)am(gxhf/ge) su(d)am.(cd/efe.) (,) (de!fhFE.gxde'f!hhe'gvFD.1) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-jour-alleluia',
    titre: 'Noël, messe du jour, alléluia, mode II',
    origine: { type: 'gregobase', numero: 1489, livre: 'Graduale Romanum, 1908', fichier: 'gregobase-1489.gabc' },
    entete: String.raw`name: Dies sanctificatus;
office-part: Alleluia;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1908;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`AL(e)LE(f)LÚ(hi~)IA(ih/iggf) *(,) <i>ij.</i>(hv/iji/ef/hfhv//ghe/hhhf!gwhf) <sp>V/</sp>.(::) Di(fe/f!gwh!iv//ji/ihi)es(iv//hh/fgf) sanc(fg~)ti(f)fi(f)cá(fg)tus(f) (,) il(f)lú(fg)xit(f) no(f!hh/ijHFivHGEf//hfh/hf/ge)bis:(e) (:) ve(ffe/ffe/fc,ef!hvhvFEhhh)ní(hi)te(h) gen(hi~)tes,(h) (,) et(h) a(h)do(h)rá(h)te(ivHGh) Dó(f)mi(fgf)num:(f) (:) qui(f)a(f) hó(f!hi)di(ji/ihi)e(iv//hh/fgf) (,) de(f)scén(fg~)dit(f) lux(f) ma(f!hh/ijHFivHGEf//hfh/hf/ge)gna(e) *(;) su(hh)per(hi~) ter(ih/jij)ram.(jvjvIHGE//f!gwhf) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-jour-offertoire',
    titre: 'Noël, messe du jour, offertoire, mode IV',
    origine: { type: 'gregobase', numero: 1274, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1274.gabc' },
    entete: String.raw`name: Tui sunt caeli;
office-part: Offertorium;
mode: 4;
annotation: Offert.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`TU(f)I(ded) sunt(f) *() cae(e/fgF'EfvED)li,(fd/efe.) (;) et(fd~) tu(dfe)a(f) est(g_[oh:h]efvEDgvFE) ter(hvGFgvFE)ra :(e.) (:) or(d!g'h)bem(g) ter(fgffe)rá(egffe)rum,(fff) (;) et(dec) ple(dfe)ni(e)tú(e!gfg)di(d)nem(d.) (,) e(ff/gd/fffd/fffv_E~D~)jus(e[ll:1]d..) (,) tu(f!h'j) fun(gh)dá(egff)sti :(fe..) (:) ju(hg)stí(h_ghvGE//f!gwhgh//f!gwhgh)ti(f)a(eef.) (,) et(f.d!ewf) ju(f)dí(fffhvGF'D//gvFE'D)ci(d!ewf_d)um(d.) (;) prae(d)pa(ef)rá(gh)ti(g)o(ghGF.efED.) (,) se(fv.fffdgvFE)dis(g_[oh:h]f/hggf/ghg) tu(egff)ae.(fe..) (::)` }
    ]
  },
  {
    ancre: 'propre-noel-jour-communion',
    titre: 'Noël, messe du jour, communion, mode I',
    origine: { type: 'gregobase', numero: 1139, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1139.gabc' },
    entete: String.raw`name: Viderunt omnes;
office-part: Communio;
mode: 1;
annotation: Comm.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`VI(fg)dé(gff)runt(de~) o(cd~)mnes(d.) *(,) fi(d!f'g)nes(gh) ter(hjjg)rae(g_[oh:h]fhvGE.) (;) sa(f)lu(ghg)tá(hv.fh!jvvH'GE'f)re(f.) (,) De(f_dfvECfhg___)i(ghF'Ef) no(d_[oh:h]e_[oh:h]d_[oh:h])stri.(d.) (::)` }
    ]
  },

  /* ---------------- Saint Étienne, premier martyr ---------------- */
  {
    ancre: 'propre-12-26-saint-etienne-introit',
    titre: 'Saint Étienne, premier martyr, introït, mode I',
    origine: { type: 'gregobase', numero: 1321, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1321.gabc' },
    ref: 'G16',
    note: 'Texte du Graduel : « Étenim sedérunt » (Missel : « Sedérunt »).',
    entete: String.raw`name: Etenim sederunt;
office-part: Introitus;
mode: 1;
annotation: Intr.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`ET(ff)E(d_c)NIM(fdf) *() se(gfg)dé(hgh)runt(h) prín(h)ci(g)pes,(f_h) (;) et(ixhih) ad(g)vér(fe~)sum(g) me(ixgih) lo(g)que(f)bán(ff//ff)tur :(d.) (;) et(fe) in(f)í(ghg)qui(d) per(d!fff)se(d)cú(df/gf/g_[uh:l]h)ti(fe) sunt(cd~) me :(d.) (:) ád(d)ju(d)va(fe) me,(fg) (,) Dó(g)mi(ghg)ne(fgf.) De(hg)us(g) me(gjjh)us,(h.) (;) qui(f)a(f) ser(h)vus(g) tu(ixgiH'G)us(g.) ex(f)er(f)ce(g)bá(ixhg/hiG'F)tur(g.) (;) in(hgh) tu(ixhiH'F)is(f.) ju(f)sti(f)fi(gvFD')ca(d!f'g)ti(gf)ó(fgFE')ni(feede)bus.(e[ll:1]d..) (::) <i>Ps.</i> Be(f)á(gh)ti(h) im(h)ma(h)cu(h)lá(hj)ti(h) in(h) vi(hg)a :(gh..) *(:) qui(gf) ám(gh)bu(h)lant(h) in(h) le(hjh)ge(g') Dó(f)mi(fff)ni.(d.) (::) Gló(f)ri(gh)a(h) Pa(h)tri.(h) (::) <eu>E(h) u(hjh) o(g') u(f) a(fff) e.</eu>(d.) (::)` }
    ]
  },
  {
    ancre: 'propre-12-26-saint-etienne-graduel',
    titre: 'Saint Étienne, premier martyr, graduel, mode V',
    origine: { type: 'gregobase', numero: 906, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-906.gabc' },
    entete: String.raw`name: Sederunt principes;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`SE(b)dé(dd/f_ef)runt(ded.) *(,) prín(de'f)ci(f)pes,(fefED'dfvEDe[ll:1]d..) (;) et(d) ad(d)vér(e)sum(f) me(h_[oh:h]i_[oh:h]h_[oh:h]/ihh/fgf.) (,) lo(f)que(hh)bán(hh//hh)tur :(f.) (:) et(f) in(h)í(i!jwk)qui(i.) per(h)se(h)cú(h)ti(gh) sunt(fe~) me.(dfe___//highf.dfe/fee[ll:1]d.0) (::) <sp>V/</sp>. Ad(d)ju(d)va(f) me,(gxg) Dó(h)mi(h)ne(ihh'hfhv.ijh.1) (,) (hv.ijIH.ijHF.ghFD.1) (,) (fdfED//fd/ef!hh/ig/hf/hi!kkkh..) (;) De(f!h'i)us(ih/jkihhf.) (` + '`' + String.raw`) me(hf/hhh)us :(h.f!gwh!iv.hi/jhh/iih.0) (:) sal(d)vum(d) me(d) fac(d.) (,) pro(d)pter(d) mi(d)se(d)ri(d)cór(dfE'D)di(ef)am(f.) () * tu(fhG'Fhhh)am.(hhf.) (,) (gxg_[oh:h]fgvED.fgED.fehv.hhhff//dfe/fee[ll:1]d.0) (::)` }
    ]
  },
  {
    ancre: 'propre-12-26-saint-etienne-alleluia',
    titre: 'Saint Étienne, premier martyr, alléluia, mode II',
    origine: { type: 'gregobase', numero: 561, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-561.gabc' },
    entete: String.raw`name: Video caelos;
office-part: Alleluia;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`AL(e)le(f)lú(hi~){ia}.(i_[oh:h]h/iggf.0) <clear>*(,) <i>ij.</i>(hv.iji./[-0.5]ef/h_f//hv.ghe/hhh.f!gwhf.1) (::) <sp>V/</sp>. Ví(f_e/f!gwh'!iv)de(jiihi)o(iv.hh/fgf.) (,) cae(fg)los(f) a(f)pér(f!hh/ijHF'ivH'GEf./hfhhf/ge)tos,(e.) (:) et(f) Je(ef)sum(f) stan(ffe/ffe/fc..)(,)(ef!hvvF'Ehhh)tem(ivH'Ghf..) (:) a(f) dex(f!h'i/jiihi)tris(iv.hh/fgf.) (,) vir(f)tú(f!hh/ijHF'ivH'GEf./hfhhf/ge)tis(e.) <clear>*(:) De(hh/i_[oh:h]h/jij)i.(jvvIH'GE//f!gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-12-26-saint-etienne-offertoire',
    titre: 'Saint Étienne, premier martyr, offertoire, mode VIII',
    origine: { type: 'gregobase', numero: 462, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-462.gabc' },
    entete: String.raw`name: Elegerunt Apostoli;
office-part: Offertorium;
mode: 8;
annotation: Offert.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`E(c)le(df)gé(fv.ef!ghE'Cd./egg//gg)runt(hg..) (,) * A(g)pó(g_[oh:h]i_[oh:h]h_[oh:h]!iwjjg)sto(fg)li(gffvED.) (;) Sté(f)pha(fhg)num(hffe) le(d!ewf!gvEDe_[oh:h][ll:1]d)ví(cddc)tam,(c.) (:) ple(gh/ig/h_fgv.h!jj//jj)num(khhg~) <nlba>fi(gg/hf/gge)de</nlba>(e.) (;) et(e) Spí(h_g)ri(h_g)tu(high) San(f.)cto :(f.) (:) quem(fhG'Fgfdgff'ffc..) (;) la(cd)pi(df)da(fg)vé(gh/ig/h_fgv.h!jj//jj)runt(khhf~) Ju(hi)daé(g/hhg)i(g.) (;) o(d)rán(dg~)tem,(gffe) et(f) di(f!gwhg)cén(fg~)tem :(g.) (:) Dó(gji___)mi(jkj)ne(khhfh) Je(hv.fh/jhi/ghg)su,(g.) (;) ác(g!igh)ci(f.e!fwg)pe(gfgvFD'dc.) (;) spí(cd)ri(efg//hiH'G//hj/!jvjv'1IH'G)tum(hih) me(ghhg)um,(g.) (:) al(fh)le(high//egff'fddc.)(,)(defghg___)lú(fg~){ia}.(g.) (::)` }
    ]
  },
  {
    ancre: 'propre-12-26-saint-etienne-communion',
    titre: 'Saint Étienne, premier martyr, communion, mode VIII',
    origine: { type: 'gregobase', numero: 920, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-920.gabc' },
    ref: 'G16',
    note: 'Texte du Graduel : ajoute « quia nésciunt quid fáciunt » (absent du Missel).',
    entete: String.raw`name: Video caelos (Com.);
office-part: Communio;
mode: 8;
annotation: Comm.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`VI(fg'h)de(g)o(g) *() cae(h)los(ghg) a(f)pér(ixhi~)tos,(g.) (;) et(gjI~H~) Je(jk)sum(k) stan(kj~)tem(k_[hl:1]j_[hl:1]) (,) a(j) dex(k)tris(jji) vir(h)tú(ij'k)tis(j) De(jjh/ig)i :(g.) (:) Dó(gk)mi(klk)ne(jkJ'I) Je(h)su,(jj) (,) ác(k)ci(j)pe(ji) spí(j)ri(jh)tum(i) me(ihhgh)um,(hg..) (:) et(g) ne(ge) stá(gh)tu(g)as(f) il(g)lis(e.) hoc(eg) pec(f)cá(efED'e)tum,(e[ll:1]d..) (;) qui(fe)a(f) né(gh)sci(fe)unt(d') quid(ef'g~) fá(g)ci(ghg___)unt.(g.) (::)` }
    ]
  },

  /* ---------------- Saints Innocents, martyrs ---------------- */
  {
    ancre: 'propre-12-28-saints-innocents-introit',
    titre: 'Saints Innocents, martyrs, introït, mode II',
    origine: { type: 'gregobase', numero: 350, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-350.gabc' },
    entete: String.raw`name: Ex ore infantium;
office-part: Introitus;
mode: 2;
annotation: Intr.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`EX(f!gwh) o(egf)re(f.) *() in(fhg)fán(hi~)ti(i)um,(hi~) De(i_[oh:h]f)us,(f.) (,) et(fi) la(i)ctén(ij)ti(ih)um(hv.gih.) (;) per(fg)fe(f_e)cí(fhg)sti(hi) lau(fgF~'E~)dem(e.) (:) pro(h)pter(hhh) in(f)i(fi)mí(iv.hji)cos(ihhf) tu(fg/eh//ghf/ggf)os.(f.) (::) <i>Ps.</i> Dó(e)mi(fe)ne(eh) Dó(hg)mi(hi)nus(i) no(hi)ster :(h.) *(:) quam(hf~) ad(fh)mi(h)rá(h)bi(h)le(h) est(h) no(h)men(h) tu(h)um(h.) (,) in(h) u(h')ni(i)vér(hf)sa(h) ter(ge)ra!(fgf.) (::) Gló(e)ri(fe)a(eh) Pa(h)tri.(h) (::) <eu>E(h') u(i) o(hf) u(h) a(ge) e.</eu>(fgf.) (::)` }
    ]
  },
  {
    ancre: 'propre-12-28-saints-innocents-graduel',
    titre: 'Saints Innocents, martyrs, graduel, mode V',
    origine: { type: 'gregobase', numero: 432, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-432.gabc' },
    entete: String.raw`name: Anima... sicut passer;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & Graduale Romanum, 1961* & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`A(dd)ni(d)ma(d) no(ded//d'd)stra,(d_b/dec'/de[ull:0]b'/cbba.) <clear>*(;) sic(d)ut(f) pas(hf/hhh)ser,(h.) (,) e(h_g/i!jwk)ré(i_[oh:h]h)pta(h) est(hihh/fgf.) (;) de(h_f) lá(h)que(hi)o(i) ve(ihhf)nán(gxhfgED')ti(d!f'h)um.(gyhighf.) (,) (de/f!hh/ijghf.gxegFD.1) (::) <sp>V/</sp>. Lá(d)que(gxf)us(fh/ih/i_[oh:h]hivFD'//fh.ivFD'f!hfg.) (,) (fh/ih/i_[oh:h]h//ivFD'e_[oh:h][ll:1]d.0ddd!f_h/ijh.1) (,) con(hi'j)trí(i_[oh:h]h)tus(h) est,(hg/i_[oh:h]hjvIH'Ghf..) (:) et(hh) nos(h) li(h)be(h)rá(ih/ij_h ih/ij_ij//hi/jij)ti(jh/jkihhf.) (,) su(hf/hhh)mus :(h.f!gwh!iv.hi/jhh/iih.0) (:) ad(hhi)ju(h)tó(hi)ri(h)um(hf~) no(hi)strum(h.) (,) in(hf~) nó(hi)mi(h)ne(hh) Dó(hih/ihjvIG'hvF'Ef!hhivHG)mi(hg)ni,(h.) (;) qui(hh) fe(h)cit(h) cae(ivHF)lum(f.) *(,) et(f!h'i) ter(hgiHF)ram.(f.//de/f!hh/ijghf.gxegFD.1) (::)` }
    ]
  },
  {
    ancre: 'propre-12-28-saints-innocents-alleluia',
    titre: 'Saints Innocents, martyrs, alléluia, mode IV',
    origine: { type: 'gregobase', numero: 661, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-661.gabc' },
    entete: String.raw`name: Laudate pueri;
office-part: Alleluia;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AL(d!ff)le(ef)lú(ghG'Fg_[uh:l]h){ia}.(hjH'G) <clear>*(,) <i>ij.</i>(h_dev.fg/h_g h_dev.fg!hvGF'hgge.) (::) <sp>V/</sp>. Lau(h)dá(h)te(ixg'ivHG'hffe.) (,) pú(fd/ef!ghhg)e(fg)ri(g.) (,) Dó(gh)mi(g)num,(ghghf.) (:) lau(e[ll:1]d~)dá(e/gefhvGFhvGFgf)te(e.) (,) no(ef'g)men(gdf.) *() Dó(ef'g)mi(f!hgh)ni.(hjH'G) (,) (h_dev.fg/h_g h_dev.fg!hvGF'hgge.) (::)` }
    ]
  },
  {
    ancre: 'propre-12-28-saints-innocents-offertoire',
    titre: 'Saints Innocents, martyrs, offertoire, mode II',
    origine: { type: 'gregobase', numero: 1031, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1031.gabc' },
    entete: String.raw`name: Anima nostra (Off.);
office-part: Offertorium;
mode: 2;
annotation: Offert.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`A(ce)ni(ef)ma(f) *() no(f/hhh_f/hjIH'ihh'hhvF'Ef!gwhf)stra,(f.) (;) sic(f!hfh)ut(ef) pas(f!gwh/ih)ser,(f!hfh.) (,) e(ef)ré(hi)pta(ij) est(kxhj/kjji.) (;) de(kxh.i!jwk_[hl:1]j) lá(jji)que(ih)o(h!iwjihh/fgf.) (,) ve(hhi)nán(kxjkij)ti(h_f)um :(fhF'Ef.) (:) lá(fh)que(hhh//hv.hhh)us(fh) con(hih)trí(hi)tus(kxi./jki) est,(h.) (:) et(iv.hhhi) nos(ijhh/fgf.) (,) li(h_g)be(gihh)rá(iv.hjIH'hf/hih)ti(hv.hhh//hv.hhh) (,) su(f)mus.(f!hhh_f/hhh/f_[oh:h]g_[oh:h]f._[oh:h]) (::)` }
    ]
  },
  {
    ancre: 'propre-12-28-saints-innocents-communion',
    titre: 'Saints Innocents, martyrs, communion, mode VII',
    origine: { type: 'gregobase', numero: 136, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-136.gabc' },
    ref: 'G16',
    note: 'Texte du Graduel : « nóluit » (Missel : « et nóluit »).',
    entete: String.raw`name: Vox in Rama (Com.);
office-part: Communio;
mode: 7;
annotation: Comm.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`VOX(ii) in(h) Ra(hi)ma(i) *() au(ih~)dí(ij)ta(j) est,(i.) (;) plo(i)rá(iih)tus(g) et(h) u(i)lu(gh)lá(gh)tus :(g.) (:) Ra(i)chel(i.h!iwj_i) plo(g!igh)rans(h_g) fí(i)li(h)os(gh) su(f_[oh:h]g_[oh:h]e_[oh:h])os,(e.) (:) nó(ggh)lu(f!gwh)it(he) con(hhhf~)so(h)lá(hi)ri,(g.) (;) qui(iihivHGh.f!gwh'!iv)a(g) non(efe~___) sunt.(e.) (::)` }
    ]
  },

  /* ---------------- Dimanche dans l’octave de Noël ---------------- */
  {
    ancre: 'propre-dimanche-octave-noel-introit',
    titre: 'Dimanche dans l’octave de Noël, introït, mode VIII',
    origine: { type: 'gregobase', numero: 564, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-564.gabc' },
    entete: String.raw`name: Dum medium silentium;
office-part: Introitus;
mode: 8;
annotation: Intr.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DUM(cd) mé(dgf/gh)di(g)um(g) *() si(g)lén(ixgih)ti(hggfg)um(gf..) (;) te(fg)né(g/hji)rent(ih) ó(jjj)mni(hg)a,(ghgh.) (:) et(fg) nox(gj) in(j) su(j)o(h) cur(jj)su(g.) (,) mé(h)di(hfhg)um(g) i(jj)ter(j_[hl:1]k_[hl:1]j_[hl:1]) ha(h)bé(h!jjvH'G)ret,(gf..) (:) o(f)mní(fg'h)pot(h)ens(h) ser(h)mo(f) tu(fg'h)us,(h) (,) Dó(ixhiHG')mi(hggfg)ne,(fg..) (:) de(cd) cae(fg)lis(ixgiggf.0) (,) a(g) re(hj)gá(iij)li(g)bus(h_g) sé(jj)di(hji)bus(jjvIH'iw!jvIH) ve(gh!ivHG'h)nit.(hg..) (::) <i>Ps.</i> Dó(g)mi(hg)nus(gj) re(j)gná(j)vit,(j) de(j)có(ji)rem(jk) in(k)dú(jk)tus(j) est :(j.) (:) * in(jh~)dú(hj)tus(j) est(j) Dó(j)mi(j)nus(j) for(j)ti(j)tú(j)di(j)nem,(jji) et(gh) prae(ji)cín(h)xit(h) se.(g.) (::) Gló(g)ri(hg)a(gj) Pa(j)tri.(j) (::) <eu>E(j) u(jji) o(gh) u(ji) a(h) e.</eu>(ghd___/ffg.) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-octave-noel-graduel',
    titre: 'Dimanche dans l’octave de Noël, graduel, mode III',
    origine: { type: 'gregobase', numero: 1308, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1308.gabc' },
    entete: String.raw`name: Speciosus... Eructavit;
office-part: Graduale;
mode: 3;
annotation: Grad.;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`SPe(e)ci(fhg)ó(h)sus(h.) *(,) for(hh//hhh.f!gwh/i_[oh:h]h//j_ijvIG)ma(ig/hi/jh) (,) (hhh'ih/ihhg.) (;) prae(fhg) fí(hihhf)li(hig)is(hiffe.) (,) hó(fhg/h_fi)mi(hg)num :(gv.eg/ihh/fgf.) (:) dif(f)fú(hf/ghg)sa(ge/f!hhhvFE'ec) est(d_e) (,) grá(eg)ti(g)a(fgF'Ef!hh/f!hhhvGF'hee[ll:1]d.0) (;) in(f) lá(hf/gh!ivFE')bi(feec)is(efe/f!hh) tu(gxfe/fgE'DefD'C)(,)(ef!hvvF'Eff//ef/ge)is.(c./eec//e[ll:1]d/ec..) (::) 
<sp>V/</sp>. E(e)ru(e)ctá(e.f!gwhgh)vit(h_g) cor(g.h!iwjij) me(jihhf/ig/h_[oh:h]i_[oh:h]h_[oh:h])(,)(hhhvFEhg/h_i)um(ih/ihhg.) (;) ver(gh/iji/jhhg)bum(g) bo(h.f!gwh_g)num :(gv.eg/ihh/fgf.) (:) di(f)co(fi) e(ivvH'Fijhhgh)go(hg..) (;) ó(hv.fhg)pe(g)ra(g) me(gh/iji/jhhg)a(g.) (,) Re(h.f!gwh_g)gi :(gv.eg/ihh/fgf.) (:) lin(f)gua(f) me(f)a(f) cá(fgfg)la(ge/f!hhhvFE'ec)mus(d_e) (,) scri(eg)bae(fgF'Ef!hh/f!hhhvGF'hee[ll:1]d.0) (;) ve(f)ló(hf/gh!ivFE')ci(feec)ter(efef) (,) * scri(hh)bén(gxfe/fgE'DefD'C)(,)(ef!hvvF'Eff//ef/ge)tis.(c./eec//e[ll:1]d/ec..) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-octave-noel-alleluia',
    titre: 'Dimanche dans l’octave de Noël, alléluia, mode II',
    origine: { type: 'gregobase', numero: 1596, livre: 'Graduale Romanum, 1908', fichier: 'gregobase-1596.gabc' },
    entete: String.raw`name: Dominus regnavit decorem;
office-part: Alleluia;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1908;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`AL(ef)LE(f)LU(hhivHGhi){IA}.(ijIHh//fihhe/f!gwhf) (,) * <i>{ij}.</i>(hhf/hghvFE//ivHGhf!gwhf) (::) 
<sp>V/</sp>. Dó(fi!jvIH fihi)mi(ighf)nus(f) (,) re(feg)gná(gv//fig/hf!gwhgh)vit,(hg) (;) de(gh)có(ijij)rem(hf/hjIGh) (,) ín(eg/ihi/ghf//hiHGh)du(fgf)it :(f) (:) ín(f)du(f!hi)it(ijIHhh) Dó(gh!ivHF//ghi)mi(i)nus(i) (,) for(kxji/jki)ti(h)tú(hjihhf)di(f)nem,(fh//fhhegvFE) (;) et(e) prae(f)cín(hhi)xit(f) se(fhg) (,) * vir(hi~)tú(ivihi)te.(i//jijIG//hiHEf!gwhf) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-octave-noel-offertoire',
    titre: 'Dimanche dans l’octave de Noël, offertoire, mode VIII',
    origine: { type: 'gregobase', numero: 979, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-979.gabc' },
    ref: 'G17',
    note: 'Texte du Graduel : « Deus enim firmávit » (Missel : « Deus firmávit »).',
    entete: String.raw`name: Deus enim;
office-part: Offertorium;
mode: 8;
annotation: Offert.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DE(h)us(fhg) e(g)nim(g.) *() fir(hg~)má(hjh___!iwj)vit(g.) (,) or(fgh!jjj_h/jjjh~)bem(hv.f!hfg) ter(g)rae,(g/jjh giHG'gf.0) (;) qui(fg) non(gh!jjjvHGjjjvHG'g/fg~) com(g)mo(ghfg)vé(g)bi(ghg___)tur :(g.) (:) pa(j)rá(ikjj'j)ta(h_g) (,) se(j_i//jjj_g/j)des(j.jjj) tu(h_g)a,(g_[oh:h]f) De(giH'G)us,(g.) (,) ex(f) tunc,(g_h_g_2/h_[oh:h]i_[oh:h]h._[oh:h]) (:) a(g) saé(g!jjj)cu(h.g!hwi_[oh:h]h)lo(hggf.0) (,) tu(fg'h//fg!hih/ig/hhg) es.(g.) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-octave-noel-communion',
    titre: 'Dimanche dans l’octave de Noël, communion, mode VII',
    origine: { type: 'gregobase', numero: 1282, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1282.gabc' },
    entete: String.raw`name: Tolle puerum;
office-part: Communio;
mode: 7;
annotation: Comm.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`TOl(ef)le(e) *() pú(fh)e(h_g)rum(hi) (,) et(i) ma(ivvHG')trem(f) e(gh)jus,(g.) (;) et(i) va(hhg)de(e) in(f!gwh) ter(h)ram(fh!ivG'Fg') Is(e)ra(efe___)el :(e.) (:) de(e)fún(fh)cti(g) sunt(h) e(ijij)nim,(hi/ji..) (;) qui(h) quae(h)ré(hj!kvJI)bant(ji__) (,) á(i)ni(h)mam(g_[oh:h]fhvG'Fg') pú(e)e(efe___)ri.(e.) (::)` }
    ]
  },

  /* ---------------- Octave de Noël (1er janvier) ---------------- */
  {
    ancre: 'propre-octave-noel-introit',
    titre: 'Octave de Noël (1er janvier), introït, mode VII',
    origine: { type: 'gregobase', numero: 72, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-72.gabc' },
    entete: String.raw`name: Puer natus est;
office-part: Introitus;
mode: 7;
annotation: Intr.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`PU(ei)ER(i.) *() na(iji)tus(h) est(hhh) no(ih/ji)bis,(i.) (;) et(ei~) fí(iji)li(hg)us(f) da(hhi)tus(h) est(h) no(hihh)bis :(efe.) (:) cu(e)jus(f) im(h)pé(gi!jk)ri(ih)um(h.) (,) su(h)per(h) hú(ih/ji)me(h_g)rum(hhh) e(h_f//hghvG~F~)jus :(gf..) (:) et(hg) vo(h)cá(hji)bi(h)tur(hhh) no(h)men(hhh) e(highvG~F~)jus,(gf..) (;) ma(hj)gni(i) con(eh~)sí(h)li(hhh_f)i(f) An(fhf___!gwh)ge(efe___)lus.(e.) (::) <i>Ps.</i> Can(ehg)tá(hi)te(i) Dó(i)mi(i)no(i) cán(ik)ti(j)cum(j) no(ji)vum :(ij..) *(:) qui(ig)a(hi) mi(i)ra(i)bí(i!jwk)li(i')a(h) fe(hhh)cit.(fe..) (::) Gló(ehg)ri(hi)a(i) Pa(i)tri.(i) (::) <eu>E(i) u(i!jwk) o(i') u(h) a(hhh) e.</eu>(fe..) (::)` }
    ]
  },
  {
    ancre: 'propre-octave-noel-graduel',
    titre: 'Octave de Noël (1er janvier), graduel, mode V',
    origine: { type: 'gregobase', numero: 1163, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1163.gabc' },
    entete: String.raw`name: Viderunt omnes;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`VI(d)dé(d)runt(fh~) o(hiH'F//hhhjvIH)mnes(h.) *(,) fi(hi)nes(h_f) ter(hfhhf)rae(f/hhf/hg/hf..) (;) sa(f)lu(hg)tá(h_gi)re(ivHGh_f) (,) De(f_e/f!gwh/i_[oh:h]h)i(hg/ijk) no(i_[oh:h]h)stri :(hg/hf..) (:) ju(f)bi(hg)lá(h)te(hhh) De(fhee[ll:1]d)o(de!fhFD.1) (;) o(d!f'h/ijh)mnis(gxh.f!gw!hvGE'fw!gvFE) ter(ded)ra.(d!f'h//d!f'hhv'1GE//dfe/fee[ll:1]d.0) (::) 
<sp>V/</sp>. No(d)tum(fe~) fe(eh)cit(hi~) Dó(ihhf/hiHG.hiFD.1)(,)(f/hhi/hhf/hiHG.hiFD.1)(,)(gxfg//e!g'h/ghghvFD.1)(,)(fdfED//fd/ef!hh/i!jwk)mi(ih)nus(hiHF.1) (;) sa(f)lu(hg)tá(hhf/hhf)re(f) su(fhf/hhf)um :(f.) (:) an(f)te(f) con(fi~)spé(i)ctum(hiH'F) gén(h.i!jwk)ti(ih)um(hiHF.1) (;) re(f!h'i/hhf)ve(f)lá(hfhhe/fd)vit(d.) *(,) ju(f)stí(f/hhfg)ti(ef)am(gxhf/ge) su(d)am.(cd/efe.) (,) (de!fhFE.gxde'f!hhe'gvFD.1) (::)` }
    ]
  },
  {
    ancre: 'propre-octave-noel-alleluia',
    titre: 'Octave de Noël (1er janvier), alléluia, mode VII',
    origine: { type: 'gregobase', numero: 1645, livre: 'Graduale Romanum, 1908', fichier: 'gregobase-1645.gabc' },
    ref: 'G16',
    note: 'Texte du Graduel : sans « pátribus » (Missel : « loquens pátribus in prophétis »).',
    entete: String.raw`name: Multifarie olim;
office-part: Alleluia;
mode: 7;
annotation: 7.;
book: Graduale Romanum, 1908;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`A<sc>l</sc>(ef)<sc>le</sc>(ev//df/he/fe)<sc>lu</sc>(df!hvGFij)<sc>ia</sc>.(i) *(,) <i>i{j.}</i>(ivHGEfde) (;) (ei/ji/jijvIHije//fvEDef//hvGFgvFEec) (,) (ef!hv//jvIHG//ehf/gffe) (::)
<sp>V/</sp>. Mul(ef)ti(ev//df/he/fe)fá(df!hvGFi)ri(ji)e(i) (,) o(ivHGEfde)lim(e) (;) De(ij/klKJIj)us(i) (,) lo(ij)quens(i) in(ij) pro(hi)phé(ik[oll:1]!lvKIkvJI//lmK[oll:0]JI)tis,(ijhi) (:) no(ih)vís(j)si(kj)me(i) (,) di(i)é(ih/k[oll:1]klvKIj)bus(i) i(hi!kvJIkki)stis(i) (:) lo(ef)cú(fi!jv)tus(i) est(i) no(ji/jjji/jjjh)(,)(ij!klJI//hkJIj)bis(ji) (;) in(ed~) Fí(efe)li(de)o(ev//df/he/fe) () * su(df!hvGFij)o.(i) (,) (ivHGEfde) (;) (ei/ji/jijvIHije//fvEDef//hvGFgvFEec,ef!hv//jvIHG//ehf/gffe) (::)` }
    ]
  },
  {
    ancre: 'propre-octave-noel-offertoire',
    titre: 'Octave de Noël (1er janvier), offertoire, mode IV',
    origine: { type: 'gregobase', numero: 1274, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1274.gabc' },
    entete: String.raw`name: Tui sunt caeli;
office-part: Offertorium;
mode: 4;
annotation: Offert.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`TU(f)I(ded) sunt(f) *() cae(e/fgF'EfvED)li,(fd/efe.) (;) et(fd~) tu(dfe)a(f) est(g_[oh:h]efvEDgvFE) ter(hvGFgvFE)ra :(e.) (:) or(d!g'h)bem(g) ter(fgffe)rá(egffe)rum,(fff) (;) et(dec) ple(dfe)ni(e)tú(e!gfg)di(d)nem(d.) (,) e(ff/gd/fffd/fffv_E~D~)jus(e[ll:1]d..) (,) tu(f!h'j) fun(gh)dá(egff)sti :(fe..) (:) ju(hg)stí(h_ghvGE//f!gwhgh//f!gwhgh)ti(f)a(eef.) (,) et(f.d!ewf) ju(f)dí(fffhvGF'D//gvFE'D)ci(d!ewf_d)um(d.) (;) prae(d)pa(ef)rá(gh)ti(g)o(ghGF.efED.) (,) se(fv.fffdgvFE)dis(g_[oh:h]f/hggf/ghg) tu(egff)ae.(fe..) (::)` }
    ]
  },
  {
    ancre: 'propre-octave-noel-communion',
    titre: 'Octave de Noël (1er janvier), communion, mode I',
    origine: { type: 'gregobase', numero: 1139, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1139.gabc' },
    entete: String.raw`name: Viderunt omnes;
office-part: Communio;
mode: 1;
annotation: Comm.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`VI(fg)dé(gff)runt(de~) o(cd~)mnes(d.) *(,) fi(d!f'g)nes(gh) ter(hjjg)rae(g_[oh:h]fhvGE.) (;) sa(f)lu(ghg)tá(hv.fh!jvvH'GE'f)re(f.) (,) De(f_dfvECfhg___)i(ghF'Ef) no(d_[oh:h]e_[oh:h]d_[oh:h])stri.(d.) (::)` }
    ]
  },

  /* ---------------- Saint Thomas, apôtre ---------------- */
  {
    ancre: 'propre-12-21-saint-thomas-introit',
    titre: 'Saint Thomas, apôtre, introït, mode II',
    origine: { type: 'gregobase', numero: 475, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-475.gabc' },
    entete: String.raw`name: Mihi autem nimis (Intr.);
office-part: Introitus;
mode: 2;
annotation: Intr.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`MI(e)HI(f) au(f)tem(hh) * ni(ihi)mis(ihi_[oh:h]f) (,) ho(fi)no(i)rá(ij)ti(ih) sunt(hv.gih.) (,) a(f)mí(ege)ci(f) tu(f)i,(hhi) De(fgF'E)us :(e.) (:) ni(h)mis(hhh) con(f)for(fi~)tá(i)tus(h) est(hji.) (,) prin(hihh)ci(ef)pá(hhi)tus(h) e(h)ó(hjI'H)rum.(hhh/f_[oh:h]g_[oh:h]f._[oh:h]) (::) <i>Ps.</i> Dó(e)mi(fe)ne(eh) pro(h)bá(h)sti(h) me,(h) et(hg~) co(hi)gno(i)ví(hi)sti(h) me :(h.) *(:) tu(hf) co(fh)gno(h)ví(h)sti(h) ses(h)si(h)ó(h)nem(h) me(h)am,(h.) (,) et(h) re(h)sur(h)re(h')cti(i)ó(hf)nem(h) me(ge)am.(fgf.) (::) Gló(e)ri(fe)a(eh) Pa(h)tri.(h) (::) <eu>E(h') u(i) o(hf) u(h) a(ge) e.</eu>(fgf.) (::)` }
    ]
  },
  {
    ancre: 'propre-12-21-saint-thomas-graduel',
    titre: 'Saint Thomas, apôtre, graduel, mode II',
    origine: { type: 'gregobase', numero: 148, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-148.gabc' },
    entete: String.raw`name: Nimis honorati sunt (Grad.);
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`NI(egf)mis(f.) *(,) ho(f)no(f)rá(hfghvF'Egef)ti(g) sunt(f.) (;) a(f)mí(hf/hi'j)ci(h_f) tu(f_e)i,(gxegFE.) (,) De(e[ll:1]d/fef)us :(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) ni(hh)mis(h) con(h)for(h)tá(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF')tus(f) est(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) prin(d)ci(ef)pá(f.0/[-0.5]hvGF'g)tus(e) e(f)ó(hf/h_i)rum.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::) <sp>V/</sp>. Di(f)nu(h)me(hi)rá(i)bo(ij) e(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)os :(ji..) (:) et(i) su(k.i!jw!kvJI')per(i) a(ij)ré(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)nam(f.) *(:) mul(d)ti(ef)pli(f.0/[-0.5]hvGF'g)ca(ef)bún(hf/h_i~)tur.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-12-21-saint-thomas-alleluia',
    titre: 'Saint Thomas, apôtre, alléluia, mode IV',
    origine: { type: 'gregobase', numero: 216, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-216.gabc' },
    entete: String.raw`name: Gaudete justi;
office-part: Alleluia;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AL(d!ff)le(ef)lú(ghG'Fggh){ia}.(hjHG'gf.0) (;) * <i>ij.</i>(ghg'hvGF'fd./ghG'F//g_[oh:h]f/gffe.) (::) <sp>V/</sp>. Gau(fffg~)dé(ixdg/hg/hi)te(h) ju(hhgh)sti(e.) (,) in(f!gwhg~) Dó(hhg)mi(hgh)no :(fgf'gvd_[oh:h]e_[oh:h]d._[oh:h]) (:) re(d!ffd/ffd d!ef!gh)ctos(ghg.) (,) de(h_f/gffv//ce'!gv//hgg'g//ggge//fefvED//fgfg)cet(fe..) (;) * col(e!fwg'!hv)lau(gh~)dá(hvGF)ti(ghg)o.(hjHG'gf.0) (;) (ghg'hvGF'fd./ghG'F//g_[oh:h]f/gffe.) (::)` }
    ]
  },
  {
    ancre: 'propre-12-21-saint-thomas-offertoire',
    titre: 'Saint Thomas, apôtre, offertoire, mode II',
    origine: { type: 'gregobase', numero: 570, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-570.gabc' },
    entete: String.raw`name: In omnem terram (Off.);
office-part: Offertorium;
mode: 2;
annotation: Offert.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`IN(e!g'h) o(hiH'G)mnem(g.ggg//hihi) ter(ghE'D)(,)(de/ghg___//hi/k_[hl:1]i/j_kh)ram(h.) *(;) ex(jj)í(j_i)vit(jjj_h) so(hjjh)nus(h.) e(gh)ó(hjj'1jjh//kjjh/ig)rum :(g.) (:) et(jj) in(j) fi(kjjh)nes(h) or(g!jjj)bis(j) ter(hig)rae(e!geg.) (;) ver(deg)ba(e/ghg___//ikj'kvJ'IH) e(h)ó(h)rum.(h!iwjjvIHiih.0) (::)` }
    ]
  },
  {
    ancre: 'propre-12-21-saint-thomas-communion',
    titre: 'Saint Thomas, apôtre, communion, mode VI',
    origine: { type: 'gregobase', numero: 589, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-589.gabc' },
    entete: String.raw`name: Mitte manum;
office-part: Communio;
mode: 6;
annotation: Comm.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`MIt(ffg)te(f) * ma(gh)num(g) tu(f)am,(ghg.) (,) et(fvE~D~) co(f)gnó(g)sce(f) lo(f)ca(g) cla(e)vó(ixg!hwih)rum :(hg..) (:) et(fd~) no(f)li(g) es(h)se(g) in(f)cré(g)du(fe)lus(d.) (;) sed(fg) fi(f)dé(fg!hvGF'g)lis.(gf..) (::)` }
    ]
  },

  /* ---------------- Très Saint Nom de Jésus ---------------- */
  {
    ancre: 'propre-nom-de-jesus-introit',
    titre: 'Très Saint Nom de Jésus, introït, mode III',
    origine: { type: 'gregobase', numero: 1033, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1033.gabc' },
    entete: String.raw`name: In nomine Jesu... Ps. Domine;
office-part: Introitus;
mode: 3;
annotation: Intr.;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`IN(e[ll:1]d~) nó(g)mi(hj)ne(j) Je(ij)su(j.) *(,) o(ij~)mne(j) ge(j)nu(jjj) fle(hig)ctá(h!iwjkjj)tur,(ji..) (;) cae(hg)lé(hi)sti(h)um,(h.) (,) ter(hji)ré(jijh)stri(h.g!hwihi)um(ih..) (,) et(g) in(hj)fer(jjj)nó(ikjj)rum :(ji..) (:) et(i) o(k)mnis(l) lin(k)gua(j) con(hg)fi(h)te(j)á(ikjj)tur,(ji..) (;) qui(gh)a(h) Dó(j)mi(h)nus(g) Je(g)sus(g) Chri(h.g!hwihi)stus(ih..) (;) in(hg~) gló(h!iwj)ri(g)a(h) est(g.) (,) De(ef'h)i(h) Pa(g_[oh:h]fhvGFgvFE)tris.(e.) (::) <i>Ps.</i> Dó(g)mi(hj)ne(j) Dó(k)mi(j)nus(j) no(ih)ster :(jjj) *(:) quam(ig) ad(hj)mi(j)rá(j)bi(j)le(j) est(j) no(j)men(j) tu(j)um(j.) (,) in(j) u(j)ni(jji)vér(hg)sa(h') ter(i)ra!(gh..) (::) Gló(g)ri(hj)a(j) Pa(j)tri.(j) (::) <eu>E(j) u(jji) o(hg) u(h') a(i) e.</eu>(gh..) (::)` }
    ]
  },
  {
    ancre: 'propre-nom-de-jesus-graduel',
    titre: 'Très Saint Nom de Jésus, graduel, mode III',
    origine: { type: 'gregobase', numero: 670, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-670.gabc' },
    entete: String.raw`name: Salvos fac nos;
office-part: Graduale;
mode: 3;
annotation: Grad.;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`SAl(fv.ffff_c~)vos(d!ewf_e) fac(ege/ghGF'fd) nos,(fff) <clear>*(,) Dó(e.f!gwh)mi(g)ne(g) De(g)us(gh) no(hg)ster,(ixg_[uh:l]h//e.f!gw!higff/ded.) (:) et(g) cón(hjh)gre(j)ga(jh/jj) nos(jj/khhg.) (,) de(g) na(gh)ti(h)ó(h!jij)ni(hgh)bus :(h.0/i_j_i_2/j_[hl:1]k_[hl:1]i'_[hl:1]//kvJ'IHjvIH) (,) (jj/ki'jvHG'jh'/ihhg.) (:) ut(gj) con(j)fi(ji)te(j)á(jk)mur(jkjji) (;) nó(jjj_h)mi(h!jj)ni(jjjvH'G) (,) san(h_g/h!iwj)cto(h_g/h!iwj) tu(hvGF'//gh_g)o,(ixg_[uh:l]h//e.f!gw!higff/ded.) (:) et(g) <nlba>glo(gji)ri(hji/j_k)é(jkJ'Hg!ihi)mur</nlba>(i.) (,) in(ij'k) gló(jki/jh)ri(hvGF')a(g) tu(f.0h!iwj'!kv)a.(i_[oh:h]g//ivHGhhf/hh) (,) (g!jj//jj//jjjvH'GF'/[-0.5]{ix}E0f_h//ivGFghg/hgge.) (::) <sp>V/</sp>. Tu,(e) Dó(e)mi(e)ne,(ege/ghgff/ded.) (;) pa(g)ter(hj) no(j)ster,(i./jkh/jijHG.) (,) (ji/j_k//li/jkJ'IH.) (,) (k[oll:1{1]/li[oll:}]/jkJ'IH.jijHGjg/i_[uh:l]j//gh!jjjvH'GF'fd.) (;) et(d) red(d)ém(fd/ffd/ef/gh/j_[hl:1]k_[hl:1]j_[hl:1]//j'jjvHGjjj_i)ptor(i.) (` + '`' + String.raw`) no(ij/kljjij)ster :(ji..) (:) a(hj) saé(h_g/h!iwj'!kv)cu(j)lo(jv.iji//hihghFE.) (;) no(ege/g_[uh:l]h//g.h!iwj)men(jjjvG'Fg) () * tu(f.0h!iwj'!kv)um.(i_[oh:h]g//ivHGhhf/hh) (,) (g!jj//jj//<nlba>jjjvH'GF'/[-0.5]{ix}E0f_h//ivGFghg/hgge.</nlba>) (::)` }
    ]
  },
  {
    ancre: 'propre-nom-de-jesus-alleluia',
    titre: 'Très Saint Nom de Jésus, alléluia, mode I',
    origine: { type: 'gregobase', numero: 1, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1.gabc' },
    entete: String.raw`name: Laudem Domini;
office-part: Alleluia;
mode: 1;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AL(dc~)le(c/e'gF'EC'd)lú(dc/fg!hvGF'g){ia}.(g.) (;) * <i>ij.</i>~{~}(hghvGF//g_[oh:h]fgvFDffdev.dec.) (,) (e/ggh'GFgvFEffd//evDCd!ewfd.1) (::) 
<sp>V/</sp>. Lau(h)dem(ghG'E) Dó(fe)mi(fg)ni(gvF'EC'dw!evDCd.) (;) lo(d)qué(d/ffe/ggh)tur(fvED) os(cd) me(d!ewfd)um,(d.) (:) et(de) be(gh)ne(gh)dí(h!iwjki'jvH'G//h!iwjh)cat(h.) (,) o(h_ghvG~F~)mnis(fvED) ca(c.d!ewfd)ro(d.) (;) no(de)men(gh) san(ghgh)ctum(h.) <clear>*(,) e(h!iwjki'jvH'G//h!iwjh)jus.(h.) (,) (hghvGF//g_[oh:h]fgvFDffdev.dec.) (,) (e/ggh'GFgvFEffd//evDCd!ewfd.1) (::)` }
    ]
  },
  {
    ancre: 'propre-nom-de-jesus-offertoire',
    titre: 'Très Saint Nom de Jésus, offertoire, mode I',
    origine: { type: 'gregobase', numero: 980, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-980.gabc' },
    entete: String.raw`name: Confitebor tibi... Deus;
office-part: Offertorium;
mode: 1;
annotation: Offert.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`COn(c)fi(d)té(ixdh'!iv)bor(h) *() ti(hjh)bi,(ghg.) (,) Dó(hf)mi(ghg)ne(hg) De(hv.g!jjj)us(fg) me(ixfh!jvHGig/hi)us,(h.) (;) in(h) to(jh//jvGF'fvD'Cd)to(d.) (,) cor(fg/h_f/ghg___/jkjj'jjvI~H~)de(hg) (,) me(gv.fhhghv.gh!jjjh)o,(hhgh.) (:) et(jk) glo(klkl)ri(j_h)fi(hg)cá(hj/kjk)bo(k_[hl:1]h_[hl:1]) (,) no(jk[oll:1{1]/lkl[oll:}])men(j_h) tu(hj)um(jjj) (;) in(hhg) ae(g_[oh:h]fg)tér(fg/h_f/ghg___//jkj//j'j)num :(hjG'Fg.) (:) quó(f)ni(gh)am(hgh) tu,(gfg) Dó(ixivHG'gf)mi(gh)ne,(h.) (;) su(h)á(gji)vis(h) et(h) mi(gji)tis(hg) es :(ghggf.0) (:) et(h) mul(fg/hg)tae(gd) mi(d)se(e)ri(f)cór(gv.fhg)di(fe)ae(f.) (;) ó(hj)mni(h)bus(ghg) in(fh)vo(g)cán(ef!gh)ti(fe)bus(cd) te,(d!ewfgff/ded.) (:) al(fff_d/f/[1]{ix}f//hiH'GF'fe~)le(ghGF'/!ge/!f_d)(,)(fge/fhGF'fd//gf'/gff)lú(dc~){ia}.(d/fff_d/fff/d_[oh:h]e_[oh:h]d._[oh:h]) (::)` }
    ]
  },
  {
    ancre: 'propre-nom-de-jesus-communion',
    titre: 'Très Saint Nom de Jésus, communion, mode VIII',
    origine: { type: 'gregobase', numero: 8, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-8.gabc' },
    entete: String.raw`name: Omnes gentes (Comm.);
office-part: Communio;
mode: 8;
annotation: Comm.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`O(fg'h)mnes(g) gen(gh)tes(g.) (,) * quas(g)cúm(fg~)que(g) fe(g)cí(ggfg)sti,(d.) (,) vé(d/gfg)ni(ge/fd)ent,(d.) (;) et(gfg) ad(f)o(fghjij)rá(jh/ig)bunt(g.) (,) co(j)ram(jjj) te(ih) Dó(ij'k)mi(ji)ne,(g.) (:) et(g) glo(g)ri(gh)fi(g)cá(gh/ji)bunt(ih/jkj) no(h)men(h) tu(ixh_givHF)um :(f.) (:) quó(gh)ni(g)am(g) ma(g.h!iwjjk)gnus(j) es(hg) tu,(g.) (;) et(gf~) fá(fg'1fg)ci(d)ens(d.) mi(f)ra(ef'g)bí(ge/fd)li(cd)a :(d.) (:) tu(gfg) es(ghggf.0) De(fh/jg)us(gf) so(fh/jh/ig)lus,(g.) (;) al(g)le(g)lú(g.f!gwh_g){ia}.(g.) (::)` }
    ]
  },

  /* ---------------- Épiphanie de Notre-Seigneur ---------------- */
  {
    ancre: 'propre-epiphanie-introit',
    titre: 'Épiphanie de Notre-Seigneur, introït, mode II',
    origine: { type: 'gregobase', numero: 403, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-403.gabc' },
    entete: String.raw`name: Ecce advenit;
office-part: Introitus;
mode: 2;
annotation: Intr.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`EC(ce!fg)CE(f.) *(,) ad(fe~)vé(f!gwh_f)nit(f.) (,) do(e)mi(hh)ná(h)tor(h) Dó(hiHG')mi(hggfg)nus :(gf..) (:) et(eh~) re(h)gnum(hhh) (,) in(fe~) ma(f!hhf/gf)nu(ef) e(fhhfgv_[oh:h]F~E~)jus,(fe..) (:) et(f) pot(hh)é(hi)stas,(f.) (,) et(fh'!iv) im(i)pé(hiHG')ri(hggfg)um.(gf..) (::) <i>Ps.</i> De(e)us,(fe) ju(eh)dí(h)ci(h)um(hg) tu(hi)um(i) Re(hi)gi(h) da :(h.) *(:) et(hf~) ju(fh)stí(h)ti(h)am(h) tu(h)am(h') Fí(i)li(hf)o(h) Re(ge)gis.(fgf.) (::) Gló(e)ri(fe)a(eh) Pa(h)tri.(h) (::) <eu>E(h') u(i) o(hf) u(h) a(ge) e.</eu>(fgf.) (::)` }
    ]
  },
  {
    ancre: 'propre-epiphanie-graduel',
    titre: 'Épiphanie de Notre-Seigneur, graduel, mode V',
    origine: { type: 'gregobase', numero: 205, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-205.gabc' },
    entete: String.raw`name: Omnes de Saba;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`O(d!ewfef//hig'hvFE'ede)mnes(e.) *(;) de(d) Sa(efe)ba(fv.hhh/ijhhvF'Egihhf) vé(f)ni(f_[oh:h]g_[oh:h]f_[oh:h])ent,(f.) (:) au(ijI~H~)rum(ih) et(fh~) thus(h_) de(f)fe(df)rén(eh~)tes,(hig'/hf.) (;) et(f) lau(h)dem(g) Dó(h)mi(f)no(d.) (,) an(df)nun(e!hgh)ti(f)án(de~)tes.(d!ewfef//highf.dfe/fee[ll:1]d.0) (::) 
<sp>V/</sp>. Sur(hi~)ge,(ihhf/hiHG.hiFD.1) (,) (f!hhi/hhf/hiHG.hiFD.1) (;) et(d) il(d)lu(d)mi(d)ná(fdfED//fd/ef!hh/ig/hf/hi!kkk_[hl:1]h)re(h.) (;) Je(fh)rú(hih)sa(ffe)lem :(gxef__d_2//f_e/fgF'ED'dfvEDe[ll:1]d..) (:) qui(d)a(d) gló(fdfED')ri(d)a(d.) Dó(fd/ef!hh/i!jwk)mi(ih)ni(hiHF.1) (;) su(gxgg//gg)per(d) te(efe/ffe.) () * or(fhGF')ta(i) est.(hhf.) (,) (gxg_[oh:h]fgvED.fgED.fehv.hhhff//dfe/fee[ll:1]d.0) (::)` }
    ]
  },
  {
    ancre: 'propre-epiphanie-alleluia',
    titre: 'Épiphanie de Notre-Seigneur, alléluia, mode II',
    origine: { type: 'gregobase', numero: 524, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-524.gabc' },
    entete: String.raw`name: Vidimus stellam;
office-part: Alleluia;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`AL(e)le(f)lú(hi~){ia}.(i_[oh:h]h/iggf.0) <clear>*(,) <i>ij.</i>(hv.iji./[-0.5]ef/h_f//hv.ghe/hhh.f!gwhf.1) (::) 
<sp>V/</sp>. Ví(f_e/f!gwh'!iv)di(jiihi)mus(iv.hh/fgf.) (,) stel(fg~)lam(f) e(f!hh/ijHF'ivH'GEf./hfhhf/ge)jus(e.) (:) in(f) O(e)ri(f)én(ffe/ffe/fc..)(,)(ef!hvvF'Ehhh)te,(ivH'Ghf..) (:) et(f) vé(f!h'i)ni(jiihi)mus(iv.hh/fgf.) (,) cum(fg~) mu(f)né(f!hh/ijHF'ivH'GEf./hfhhf/ge)ri(f)bus(e.) (;) ad(hh)o(h)rá(h)re(hi) * Dó(i_[oh:h]h/jij)mi(j)num.(jvvIH'GE//f!gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-epiphanie-offertoire',
    titre: 'Épiphanie de Notre-Seigneur, offertoire, mode V',
    origine: { type: 'gregobase', numero: 1147, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1147.gabc' },
    entete: String.raw`name: Reges Tharsis;
office-part: Offertorium;
mode: 5;
annotation: Offert.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`RE(h)ges(fh) Thar(h)sis(hhh//hv.hhh) *(,) et(fh) ín(hhhjvIH)su(hvGF)lae(fhG'Fh.) (;) mú(defivHG')ne(hggfg)ra(g_[oh:h]f) óf(gxdf!gvFE')fe(feede)rent :(e[ll:1]d..) (:) re(f)ges(e) A(ef!gvgf)ra(ef!hhvFE')bum(fee[ll:1]d.0) (,) et(de) Sa(f)ba(hig'hvFE.//hig'hvFE'e[ll:1]d.0) (;) do(fhh'1hhi)na(i) ad(hhh)dú(hi!jvIH'GhvGF'g)cent :(gf..) (:) et(hf) ad(h)o(hi)rá(iv.hihhe)bunt(fhg) e(h_g)um(hig'hvFD.1) (;) o(df)mnes(f_e) re(f!hhh)ges(f_e) ter(egF'Efe)rae,(e.) (:) o(f!hihh'h)mnes(ef/g_[oh:h]f) gen(f!hihh'h)tes(ef/g_[oh:h]f) (;) sér(fh/i_[oh:h]h)vi(gxf!hhf/ge)ent(de/fhf) e(gxegF'Efd)i.(d.) (::)` }
    ]
  },
  {
    ancre: 'propre-epiphanie-communion',
    titre: 'Épiphanie de Notre-Seigneur, communion, mode IV',
    origine: { type: 'gregobase', numero: 918, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-918.gabc' },
    entete: String.raw`name: Vidimus stellam;
office-part: Communio;
mode: 4;
annotation: Comm.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`VI(ef'g)di(hgh)mus(gfg//efd.1) *(,) stel(gi~)lam(i) e(j)jus(g) in(g) O(fg'h)ri(i)én(gh~)te,(e.) (:) et(ef'h) vé(h!iwj)ni(g)mus(g) cum(g) mu(g)né(fg)ri(efED'e)bus(e[ll:1]d..) (;) ad(f)o(gh)rá(g)re(ghG'Fghg') Dó(e)mi(egff)num.(fe..) (::)` }
    ]
  },

  /* ---------------- Sainte Famille de Jésus, Marie, Joseph ---------------- */
  {
    ancre: 'propre-sainte-famille-introit',
    titre: 'Sainte Famille de Jésus, Marie, Joseph, introït, mode VII',
    origine: { type: 'gregobase', numero: 336, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-336.gabc' },
    ref: 'G17',
    note: 'Texte du Graduel : « Exsúltet » (Missel : « Exsúltat »).',
    entete: String.raw`name: Exsultet gaudio;
office-part: Introitus;
mode: 7;
annotation: Intr.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`EX(e)SUL(ehg)TET(h) gáu(hji)di(i)o(i.) (,) * pa(k_[hl:1]j/kl)ter(kj) Ju(k.i!jwkjk)sti,(ji..) (;) gáu(iji)de(h)at(hf) Pa(h)ter(ij) tu(j_h/jiigh)us(hg..) (,) et(hi) Ma(i)ter(ef~) tu(fv.efd)a,(d.) (:) et(fi) ex(ijI'H)súl(hhhi)tet(h.) (,) quae(hf) gé(hi!jvji)nu(ihh)it(f!gw!hv_G~E~) te.(fe..) (::) <i>Ps.</i> Quam(ehg) di(hi)lé(i)cta(i) ta(i)ber(i)ná(i)cu(i)la(i) tu(i)a,(i) (,) Dó(i)mi(i)ne(ik) vir(j)tú(ji)tum!(ij..) (:) * con(ig~)cu(hi)pí(i)scit(i) et(i) dé(i)fi(i)cit(i) á(i)ni(i)ma(i) me(i)a(i.) (,) in(i) á(i!jwk)tri(i')a(h) Dó(h)mi(hhh)ni.(fe..) (::) Gló(ehg)ri(hi)a(i) Pa(i)tri.(i) (::) <eu>E(i) u(i!jwk) o(i') u(h) a(hhh) e.</eu>(fe..) (::)` }
    ]
  },
  {
    ancre: 'propre-sainte-famille-graduel',
    titre: 'Sainte Famille de Jésus, Marie, Joseph, graduel, mode V',
    origine: { type: 'gregobase', numero: 260, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-260.gabc' },
    entete: String.raw`name: Unam petii... Beati;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`U(ffg)nam(f) pé(ghgh)ti(g)i(fgFD.1) (,) * a(d) Dó(dgf/gh)mi(g)no,(ixg./hiGF'fd/f_[oh:h]g_[oh:h]f._[oh:h]) (;) hanc(hj~) re(j_h)quí(jhjjh)ram :(h.) (:) ut(h) in(hj)há(j)bi(ixij!kvJ'IH'i)tem(ih..) (,) in(ixi) do(hhg)mo(gh) Dó(hg/hf/g_[oh:h]f)mi(ef)ni(f.) (;) ó(h)mni(g)bus(h) di(ixi)é(gf)bus(g.) (,) vi(gh)tae(f) me(fgf)ae.(ixf./hiHF.1hg/hjhh/fgf.) (z0::c3) 
<sp>V/</sp>. Be(d)á(df!hh/ijh)ti(h.) (,) qui(h) há(hi)bi(h)tant(h) in(h) do(h)mo(h) tu(h)a,(h_g) (,) Dó(i!jwk)mi(ih)ne :(hg/i_[oh:h]h//jvIH'Ghf..) (:) in(hh) saé(h)cu(h)la(h) sae(h)cu(h)ló(ih/ij_h)(,)(ih/ij_ij//hi/jij)rum(jh/jkihh/fgf.) (:) * lau(de'f)dá(fhGF')bunt(i) te.(hhf.) (,) (gxg_[oh:h]fgvED.fgED.fehv.hhhff//dfe/fee[ll:1]d.0) (::)` }
    ]
  },
  {
    ancre: 'propre-sainte-famille-alleluia',
    titre: 'Sainte Famille de Jésus, Marie, Joseph, alléluia, mode VIII',
    origine: { type: 'gregobase', numero: 816, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-816.gabc' },
    entete: String.raw`name: Vere tu es;
office-part: Alleluia;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AL(gh)le(fvEDef/gf/hg)lú(fg~){ia}.(g.) *~(;) <i>ij.</i>(hgjvvIH'kvJH'hg.) (,) (hvGF'EDgv.fg!hvhgjvIH'hg.) (::) <sp>V/</sp>. Ve(gh)re(fvED) tu(ef/gfhvGF'g) es(g.) (;) Rex(hji) abs(j)cón(h!iwj'!kvJH'hg//hjghvGFhv.g.h!iwji)di(hg)tus,(g.) (:) De(gj)us(jvIH) Is(hkkj)ra(hg)el(g.) <clear>*(,) ~Sal(gh)vá(fvEDef/gfhvGF'g)tor.(g.) (;) (hgjvvIH'kvJH'hg.) (,) (hvGF'EDgv.fg!hvhgjvIH'hg.) (::)` }
    ]
  },
  {
    ancre: 'propre-sainte-famille-offertoire',
    titre: 'Sainte Famille de Jésus, Marie, Joseph, offertoire, mode IV',
    origine: { type: 'gregobase', numero: 93, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-93.gabc' },
    entete: String.raw`name: Tulerunt Jesum;
office-part: Offertorium;
mode: 4;
annotation: Offert.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`TU(cd'f)lé(f)runt(ef'g) *() Je(dgF'EghG'FgvFE)sum(f.) (;) pa(f)rén(fgf/gff'fd~)tes(dgF'E) e(hgh_fhggd~)jus(dgF'EfgFD.1) (;) in(df/gef) Je(f)rú(f/[1]{/[-1]ix}f/hih/ih)sa(hg)lem,(gh/igh.) (:) ut(ef) sí(ghhg)ste(gf)rent(fg!hvhg) e(dgF'E)um(e.) (,) Dó(eg!hvGFghg)mi(e)no.(egf/gffe.) (::)` }
    ]
  },
  {
    ancre: 'propre-sainte-famille-communion',
    titre: 'Sainte Famille de Jésus, Marie, Joseph, communion, mode I',
    origine: { type: 'gregobase', numero: 626, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-626.gabc' },
    entete: String.raw`name: Descendit Jesus (Comm.);
office-part: Communio;
mode: 1;
annotation: Comm.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DE(fg)scén(gff)dit(de) Je(cd)sus(d.) (,) * cum(f) e(ghgh)is,(gv.fgFD.1) (;) et(d) ve(f_eg)nit(gh) Ná(hj)za(hg)reth,(gv.fhGE.) (:) et(ghg) e(hv.fh!jvvH'GE'f)rat(f.) (,) súb(f_dfvECfhg___)di(h)tus(ghF'Ef) il(d_[oh:h]e_[oh:h]d_[oh:h])lis.(d.) (::)` }
    ]
  },

  /* ---------------- Premier dimanche après l’Épiphanie (messe des féries) ---------------- */
  {
    ancre: 'propre-dimanche-1-epiphanie-introit',
    titre: 'Premier dimanche après l’Épiphanie (messe des féries), introït, mode VIII',
    origine: { type: 'gregobase', numero: 20, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-20.gabc' },
    entete: String.raw`name: In excelso throno;
office-part: Introitus;
mode: 8;
annotation: Intr.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`IN(g) ex(gh)cél(h)so(f) thro(hfh)no(h.) *(,) vi(jj)di(g) se(gh/i.h!iwj)dé(hjg)re(g.f!gwh_g) vi(ghg___)rum,(g.) (:) quem(fg) ad(gh)ó(h!jjg//h!jjh)rat(ghg.) (,) mul(f)ti(gh)tú(jjk)do(j) An(j)ge(j_i)ló(jkjijh)rum,(h.) (;) psal(g)lén(gh!jjjvH'~G~)tes(h_g) in(hfg) u(ixhg/hig)num :(fgFD.1) (:) ec(df!gh)ce(g.) (,) cu(gh~)jus(hgh) im(fg)pé(gjj)ri(h.g!hwi_[oh:h]h)i(h_f) no(g)men(hj) est(ii/j_g.) (,) in(jj) ae(hfh_g)tér(ghg___)num.(g.) (::) <i>Ps.</i> Ju(g)bi(hg)lá(gj)te(j) De(j)o(ji) o(jk)mnis(k) ter(jk)ra :(j.) *(:) ser(jh~)ví(hj)te(j) Dó(j)mi(j)no(jji) in(gh) lae(ji)tí(h)ti(h)a.(g.) (::) Gló(g)ri(hg)a(gj) Pa(j)tri.(j) (::) <eu>E(j) u(jji) o(gh) u(ji) a(h) e.</eu>(g.) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-1-epiphanie-graduel',
    titre: 'Premier dimanche après l’Épiphanie (messe des féries), graduel, mode VII',
    origine: { type: 'gregobase', numero: 553, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-553.gabc' },
    entete: String.raw`name: Benedictus Dominus;
office-part: Graduale;
mode: 7;
annotation: Grad.;
annotation: 7.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`BE(e)ne(e)dí(e/fgf)ctus(e/ffe.) (,) * Dó(ehhi)mi(f)nus(e[ll:1]d/effe.) (;) De(gghf)us(hi) Is(igh)ra(fhG'E)el,(ev.df/hg/hiffe/fe!hhf/hee[ll:1]d.0) (:) qui(ef) fa(de)cit(effefvfe/fhhfh.) (,) mi(ef)ra(e)bí(d!f'h)li(hi)a(igh) ma(fg~)gna(e.) (,) so(de/f_e/fhg___)lus(hig'hvF'E) (,) (ffe/ff//ef!hhhfhvvGF'hee[ll:1]d.0) (:) a(df) saé(f'!hi/kki)cu(ihhvG'E)lo.(f/hhh/ijhhe) (,) (hhjvIH'GE//f!gwh_g/ihh'hvF'Ef_gffe.) (::) <sp>V/</sp>. Sus(eh)cí(hi)pi(ijIH')ant(ihhg~) mon(hi/hihi)tes(i_[hl:1]k_[hl:1]i_[hl:1]!jwk_[hl:1]jkvJIji..) (;) pa(i/jg/h_i//ji/jg/h_i)(,)(kkh/jijvHF'gwh!iv.giH'GE)(,)(f!hgh./fh//ghF'De.)(;)(i_[uh:l]jI'//Ef_e//f!gwh!iv.h!kki)(,)([oh:{]k_j/l_[oh:}]klvKI.//kjkvIH'iwj)cem(ijhivHGhg..) (:) pó(iji/kki/jil)pu(kj)lo(jlkk/iji.) (,) tu(ij//hk/jki/jji)o,(i.) (:) et(gh'i~) col(i/jg/h_i//ji/jg/h_i)(,)(kvvI'H)les(ig'hvF'E) (,) (f_egvF'ED'db.) <clear>*(;) ju(e)stí(e.f!gwh!ivH//E.fhe/fe)ti(de)am.(e.) (;) (ei/k.i!jwk_[hl:1]i/kkihhf//egFE.) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-1-epiphanie-alleluia',
    titre: 'Premier dimanche après l’Épiphanie (messe des féries), alléluia, mode III',
    origine: { type: 'gregobase', numero: 802, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-802.gabc' },
    entete: String.raw`name: Jubilate Deo;
office-part: Alleluia;
mode: 3;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AL(eef)le(dg)lú(g_[oh:h]i_[oh:h]h_[oh:h]!iwj){ia}.(ijh___/igge.) <clear>*(,) <i>ij.</i>(gvgfgjvIG'FEf_gffe.) (::) <sp>V/</sp>. Ju(g)bi(g)lá(gi)te(i) De(i.h!iwji)o(iv.hihhg.) (;) o(jv.jjj/gh~)mnis(h') ter(i/jkH'Gi!kjk)ra :(ji..) (:) ser(g)ví(g!jj)te(h!jj) Dó(ghf___/gf/!f'fd)(,)(fhG'Fghg)mi(egff)no(fe..) *(;) in(eef) lae(dg)tí(gj)ti(i/jkH'Gj)a.(i.) (,) (g.h!iwjij//ijihihghGE.) (,) (gvgfgjvIG'FEf_gffe.) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-1-epiphanie-offertoire',
    titre: 'Premier dimanche après l’Épiphanie (messe des féries), offertoire, mode V',
    origine: { type: 'gregobase', numero: 718, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-718.gabc' },
    ref: 'G16',
    note: 'Texte du Graduel : première phrase redite (« Iubiláte Deo, omnis terra »), une seule fois dans le Missel.',
    entete: String.raw`name: Jubilate Deo omnis;
office-part: Offertorium;
mode: 5;
annotation: Offert.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`JU(d)bi(d)lá(gxfhF'Efge)te(d) De(ev.dedde)o(e.) <clear>*(;) o(gxgf~)mnis(ghggvE'De.) (,) ter(df'!hvjvIHgxfhg/!ge)(,)(gxgf/ghE'De_[oh:h][ll:1]d)ra :(d) (:) ju(d)bi(d)lá(fhh'1hhf//hihhvF'ED)(,)(fhF'EfhF'Efhhf//hjIH.)(,)(f!hhjvIH'ihh'hf)(,)(gxgvFEfvEDffe/ff//ef!hhf/hjIH'hf.)(,)(f/hhf/he)te(d) De(ev.dedde)o(e.) (;) o(gxf.g!hwi_[oh:h]h)mnis(gxghggvE'De.) (` + '`' + String.raw`) ter(gxdf'!hvjvIHfhgge/ggge)(,)(gxgf/ghE'De_[oh:h][ll:1]d)ra,(d.) (:) ser(d)ví(f!hfg)te(ef) Dó(hh/fig/hjI'HivHF)mi(f_[oh:h]g_[oh:h]f_[oh:h])no(f.) (;) in(f) lae(ehf//hjI'HivHF')tí(f)ti(f!gwh_f)a :(f.) (:) in(d)trá(f!hhhi)te(h.) (,) in(f) con(hhi)spé(hi)ctu(h) e(hjI'GhvGF'g)jus(gf..) (;) in(f) ex(f!gwh)sul(fe~)ta(f_e)ti(edf)ó(fhef)ne,(ef..) (;) qui(h_fivH'GE)a(ef) Dó(f!h'i)mi(ihhf)nus(fhE'De.) (;) i(de'f//e.f!gwh)pse(h_g./hg/hf) est(hghF'E) De(efE'D)us.(d.) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-1-epiphanie-communion',
    titre: 'Premier dimanche après l’Épiphanie (messe des féries), communion, mode I',
    origine: { type: 'gregobase', numero: 705, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-705.gabc' },
    entete: String.raw`name: Fili quid fecisti (Com.);
office-part: Communio;
mode: 1;
annotation: Comm.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`FI(fdf)li,(f.) *(,) quid(f) fe(fe)cí(gh)sti(h) no(hfg)bis(g) sic?(efd.1) (;) e(d!ff)go(d!ff) et(fd~) pa(fh)ter(g) tu(ixhihhg)us(g.) (,) do(g)lén(fefv_E~D~)tes(e_[oh:h][ll:1]d) quae(f)re(gh)bá(hgh)mus(f_[oh:h]g_[oh:h]f_[oh:h]) te.(f.) (:) Et(f) quid(ixhih) est(h) quod(g) me(ixhih) quae(g)re(f)bá(ff/g_[oh:h]f)tis?(f.) (;) ne(f)sci(h)e(g)bá(g!jj)tis(ixh_[oh:h]i_[oh:h]h._[oh:h]) (,) qui(f)a(f) in(gh) his(h) quae(g) Pa(gj)tris(jjj) me(g)i(g.h!iw!jvIH) sunt,(hgh.) (,) o(gh)pór(dg~)tet(g_[uh:l]h) me(fvED) es(d_[oh:h]e_[oh:h]d_[oh:h])se?(d.) (::)` }
    ]
  },

  /* ---------------- Commémoraison du Baptême de Notre-Seigneur Jésus-Christ ---------------- */
  {
    ancre: 'propre-bapteme-de-notre-seigneur-introit',
    titre: 'Commémoraison du Baptême de Notre-Seigneur Jésus-Christ, introït, mode II',
    origine: { type: 'gregobase', numero: 403, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-403.gabc' },
    entete: String.raw`name: Ecce advenit;
office-part: Introitus;
mode: 2;
annotation: Intr.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`EC(ce!fg)CE(f.) *(,) ad(fe~)vé(f!gwh_f)nit(f.) (,) do(e)mi(hh)ná(h)tor(h) Dó(hiHG')mi(hggfg)nus :(gf..) (:) et(eh~) re(h)gnum(hhh) (,) in(fe~) ma(f!hhf/gf)nu(ef) e(fhhfgv_[oh:h]F~E~)jus,(fe..) (:) et(f) pot(hh)é(hi)stas,(f.) (,) et(fh'!iv) im(i)pé(hiHG')ri(hggfg)um.(gf..) (::) <i>Ps.</i> De(e)us,(fe) ju(eh)dí(h)ci(h)um(hg) tu(hi)um(i) Re(hi)gi(h) da :(h.) *(:) et(hf~) ju(fh)stí(h)ti(h)am(h) tu(h)am(h') Fí(i)li(hf)o(h) Re(ge)gis.(fgf.) (::) Gló(e)ri(fe)a(eh) Pa(h)tri.(h) (::) <eu>E(h') u(i) o(hf) u(h) a(ge) e.</eu>(fgf.) (::)` }
    ]
  },
  {
    ancre: 'propre-bapteme-de-notre-seigneur-graduel',
    titre: 'Commémoraison du Baptême de Notre-Seigneur Jésus-Christ, graduel, mode V',
    origine: { type: 'gregobase', numero: 205, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-205.gabc' },
    entete: String.raw`name: Omnes de Saba;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`O(d!ewfef//hig'hvFE'ede)mnes(e.) *(;) de(d) Sa(efe)ba(fv.hhh/ijhhvF'Egihhf) vé(f)ni(f_[oh:h]g_[oh:h]f_[oh:h])ent,(f.) (:) au(ijI~H~)rum(ih) et(fh~) thus(h_) de(f)fe(df)rén(eh~)tes,(hig'/hf.) (;) et(f) lau(h)dem(g) Dó(h)mi(f)no(d.) (,) an(df)nun(e!hgh)ti(f)án(de~)tes.(d!ewfef//highf.dfe/fee[ll:1]d.0) (::) 
<sp>V/</sp>. Sur(hi~)ge,(ihhf/hiHG.hiFD.1) (,) (f!hhi/hhf/hiHG.hiFD.1) (;) et(d) il(d)lu(d)mi(d)ná(fdfED//fd/ef!hh/ig/hf/hi!kkk_[hl:1]h)re(h.) (;) Je(fh)rú(hih)sa(ffe)lem :(gxef__d_2//f_e/fgF'ED'dfvEDe[ll:1]d..) (:) qui(d)a(d) gló(fdfED')ri(d)a(d.) Dó(fd/ef!hh/i!jwk)mi(ih)ni(hiHF.1) (;) su(gxgg//gg)per(d) te(efe/ffe.) () * or(fhGF')ta(i) est.(hhf.) (,) (gxg_[oh:h]fgvED.fgED.fehv.hhhff//dfe/fee[ll:1]d.0) (::)` }
    ]
  },
  {
    ancre: 'propre-bapteme-de-notre-seigneur-alleluia',
    titre: 'Commémoraison du Baptême de Notre-Seigneur Jésus-Christ, alléluia, mode II',
    origine: { type: 'gregobase', numero: 524, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-524.gabc' },
    entete: String.raw`name: Vidimus stellam;
office-part: Alleluia;
mode: 2;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`AL(e)le(f)lú(hi~){ia}.(i_[oh:h]h/iggf.0) <clear>*(,) <i>ij.</i>(hv.iji./[-0.5]ef/h_f//hv.ghe/hhh.f!gwhf.1) (::) 
<sp>V/</sp>. Ví(f_e/f!gwh'!iv)di(jiihi)mus(iv.hh/fgf.) (,) stel(fg~)lam(f) e(f!hh/ijHF'ivH'GEf./hfhhf/ge)jus(e.) (:) in(f) O(e)ri(f)én(ffe/ffe/fc..)(,)(ef!hvvF'Ehhh)te,(ivH'Ghf..) (:) et(f) vé(f!h'i)ni(jiihi)mus(iv.hh/fgf.) (,) cum(fg~) mu(f)né(f!hh/ijHF'ivH'GEf./hfhhf/ge)ri(f)bus(e.) (;) ad(hh)o(h)rá(h)re(hi) * Dó(i_[oh:h]h/jij)mi(j)num.(jvvIH'GE//f!gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-bapteme-de-notre-seigneur-offertoire',
    titre: 'Commémoraison du Baptême de Notre-Seigneur Jésus-Christ, offertoire, mode V',
    origine: { type: 'gregobase', numero: 1147, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1147.gabc' },
    entete: String.raw`name: Reges Tharsis;
office-part: Offertorium;
mode: 5;
annotation: Offert.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`RE(h)ges(fh) Thar(h)sis(hhh//hv.hhh) *(,) et(fh) ín(hhhjvIH)su(hvGF)lae(fhG'Fh.) (;) mú(defivHG')ne(hggfg)ra(g_[oh:h]f) óf(gxdf!gvFE')fe(feede)rent :(e[ll:1]d..) (:) re(f)ges(e) A(ef!gvgf)ra(ef!hhvFE')bum(fee[ll:1]d.0) (,) et(de) Sa(f)ba(hig'hvFE.//hig'hvFE'e[ll:1]d.0) (;) do(fhh'1hhi)na(i) ad(hhh)dú(hi!jvIH'GhvGF'g)cent :(gf..) (:) et(hf) ad(h)o(hi)rá(iv.hihhe)bunt(fhg) e(h_g)um(hig'hvFD.1) (;) o(df)mnes(f_e) re(f!hhh)ges(f_e) ter(egF'Efe)rae,(e.) (:) o(f!hihh'h)mnes(ef/g_[oh:h]f) gen(f!hihh'h)tes(ef/g_[oh:h]f) (;) sér(fh/i_[oh:h]h)vi(gxf!hhf/ge)ent(de/fhf) e(gxegF'Efd)i.(d.) (::)` }
    ]
  },
  {
    ancre: 'propre-bapteme-de-notre-seigneur-communion',
    titre: 'Commémoraison du Baptême de Notre-Seigneur Jésus-Christ, communion, mode IV',
    origine: { type: 'gregobase', numero: 918, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-918.gabc' },
    entete: String.raw`name: Vidimus stellam;
office-part: Communio;
mode: 4;
annotation: Comm.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`VI(ef'g)di(hgh)mus(gfg//efd.1) *(,) stel(gi~)lam(i) e(j)jus(g) in(g) O(fg'h)ri(i)én(gh~)te,(e.) (:) et(ef'h) vé(h!iwj)ni(g)mus(g) cum(g) mu(g)né(fg)ri(efED'e)bus(e[ll:1]d..) (;) ad(f)o(gh)rá(g)re(ghG'Fghg') Dó(e)mi(egff)num.(fe..) (::)` }
    ]
  },

  /* ---------------- Deuxième dimanche après l’Épiphanie ---------------- */
  {
    ancre: 'propre-dimanche-2-epiphanie-introit',
    titre: 'Deuxième dimanche après l’Épiphanie, introït, mode IV',
    origine: { type: 'gregobase', numero: 13, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-13.gabc' },
    entete: String.raw`name: Omnis terra;
office-part: Introitus;
mode: 4;
annotation: Intr.;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`O(fff)mnis(dfe') ter(e!g'h~)ra(h.) *(,) ad(gh)ó(hjjg)ret(hgff/ded.) te,(e.f!gwh) De(ghffef)us,(fe..) (;) et(fff) psal(e.f!gwh)lat(h_g) ti(gef)bi :(e[ll:1]d..) (:) psal(fv.fff)mum(dfe') di(ef'h)cat(h.) (,) nó(hg/h!jj)mi(hjg)ni(h_g) tu(ixef!hig)o,(g.) (,) Al(fff)tís(ef'g)si(fhG'FgvFE)me.(e.) (::) <i>Ps.</i> Ju(hg)bi(gh)lá(h)te(h) De(h)o(hg) o(gi)mnis(i) ter(hi)ra,(h.) (:) * psal(hg~)mum(gh) dí(h)ci(h)te(h) nó(h)mi(h)ni(h) e(h)jus :(h.) (,) da(h)te(h) gló(h)ri(h)am(h) lau(gf~)di(gh) e(g)jus.(e.) (::) Gló(hg)ri(gh)a(h) Pa(h)tri.(h) (::) <eu>E(h) u(h) o(gf) u(gh) a(g) e.</eu>(e.) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-2-epiphanie-graduel',
    titre: 'Deuxième dimanche après l’Épiphanie, graduel, mode V',
    origine: { type: 'gregobase', numero: 932, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-932.gabc' },
    entete: String.raw`name: Misit Dominus;
office-part: Graduale;
mode: 5;
annotation: Grad.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`MI(dd)sit(ef~) Dó(f_devDC[ull:0]B.e_[oh:h]c/de)mi(d)nus(d.) *(;) ver(fd/ef!hh/ihi)bum(hgh) su(f_e/f!hhvFD.1fvEDe[ll:1]d)um,(d.) (:) et(fe~) sa(eh)ná(h)vit(gxhfgED.) (` + '`' + String.raw`) e(fdfED//fd/ef!hh/ig/hf/hi!kkk_[hl:1]h)os :(h.) (:) et(f) e(h)rí(hi)pu(h)it(hh) e(hh//hhjvIG'hvF'Ef!hhivHG)os(h.) (;) de(h) in(h)tér(h)i(h_g)tu(e) e(f)ó(hiH'F)rum.(de//fiH'GE.) (,) (gxfhF'E//fgED.) (::) 
<sp>V/</sp>. Con(d)fi(d)te(f)án(hf/hhf/hhf/hhh)(,)(f!hhf/hhf/hhh//ih/!hf/hhf/hhh)tur(h.) (,) Dó(h)mi(h)no(ih//h'hh_f//hhf/hhe//gxfgED./[-0.5]hhjvIH.) (:) mi(d)se(d)ri(fe)cór(eh)di(h)ae(ih) (,) (hhh'/ihhg./[-0.5]i/jiih.0/[-0.5]j/kjjh.0/[-0.5]i/jiig./h/ihh//fh//ghFE'e[ll:1]d.0) (;) e(fdfED//f_d/ef!gwh'!iv)jus :(hg/ijIH.ghGF.) (:) et(f) mi(hfh)ra(h)bí(i)li(hi)a(hh) (,) e(hh//hhjvIG'hvF'Ef!hhivHG)jus(h.) (;) fí(hh)li(hih)is(h_f) *() hó(fh!ij)mi(hg)num.(hhhf/hhhf/hhf.) (,) (de/f!hh/ijghf.0gxegFD.1) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-2-epiphanie-alleluia',
    titre: 'Deuxième dimanche après l’Épiphanie, alléluia, mode IV',
    origine: { type: 'gregobase', numero: 538, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-538.gabc' },
    ref: 'G16',
    note: 'Texte du Graduel : « Laudáte Deum » (Missel : « Laudáte Dóminum »).',
    entete: String.raw`name: Laudate Deum;
office-part: Alleluia;
mode: 4;
annotation: 4.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AL(fd~)le(ef'g)lú(hgh){ia}.(ixhiHG'gf.0) <clear>*(,) <i>ij.</i>(ixhiHG'ge./ghGF'Ef_gffe.) (::)
<sp>V/</sp>. Lau(h)dá(h)te(g) De(ghG'E)um(fgfg.) (;) o(g)mnes(gh) An(h_g~)ge(ghg'/hf)li(e[ll:1]d) e(egF'~D~)jus :(d.) (:) lau(dc~)dá(f)te(ghg) e(ixhiG'Eg./hiF'D//fffdgvFE.)(,)(df/h_f/g_[oh:h]efv.df!gvFE'f)um(fe..) (;) o(fd~)mnes(f) vir(f)tú(ef/g_[oh:h]efv.df!gvFE'f)tes(fe..) *(;) e(fd/ef!g'h)jus.(ixhiHG'gf.0) (,) (ixhiHG'ge./ghGF'Ef_gffe.) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-2-epiphanie-offertoire',
    titre: 'Deuxième dimanche après l’Épiphanie, offertoire, mode I',
    origine: { type: 'gregobase', numero: 937, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-937.gabc' },
    ref: 'G16',
    note: 'Texte du Graduel : première phrase redite (« Iubiláte Deo, univérsa terra »), une seule fois dans le Missel.',
    entete: String.raw`name: Jubilate Deo universa;
office-part: Offertorium;
mode: 1;
annotation: Offert.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`JU(c)bi(d)lá(ixdh'!iv)te(h) *() De(hjh)o(ghggf.0) (;) u(ghg)ni(hg)vér(hv.g!jjj)sa(fg) ter(ixfh!jvHGig/hi)ra :(h.) (:) ju(h)bi(h)lá(jhjGF'fvD'C)(,)(ddc/dd//cd!ff//g/hhg/hh)(,)(fg/hhh//gh!jjj//ij/kkj)(,)([oll:1;7.4mm]lk/lmK[oll:0]J'jvIH'k)te(kjjvIH) De(hjh)o(ghggf.0) (;) u(ghg)ni(hg)vér(hv.g!jjj)sa(fg) ter(fh!jvHGig/h!jjh)(,)(jjvH'Gh!iwj_i)ra :(jjjvIH'jggf.0) (:) psal(fh)mum(hg~) dí(h_g/jjj)ci(h_g)te(ghGF.) (,) nó(fg/h_f/ghg___//jkj)mi(jjji)ni(hg) e(gv.fhhghv.gh!jjjh~)jus :(hhgh.) (:) ve(jk)ní(klkl)te,(j_h) (,) et(h_g) au(gh)dí(hj/kjk)te,(k_[hl:1]h_[hl:1]) (,) et(jk[oll:1{1]/lkl[oll:}]) nar(j_h)rá(hj)bo(jjj) vo(hhg)bis,(g_[oh:h]fg.) (;) o(fg/h_f//ghg___//jkj//j'j)mnes(hjG'Fg.) (,) qui(f) ti(ghg)mé(h_fg)tis(fgd) De(fhg___)um,(g.) (:) quan(hj)ta(jji) fe(jvIH)cit(h_g) Dó(g_[oh:h]e)mi(fgffg)nus(gd..) (;) á(df/gfgf//f'ffd/g_[oh:h]ef.)(,)(hjg)ni(fdf)mae(f) me(fffgvFD)ae,(d.) (:) al(fg~)le(e_[oh:h][ll:1]d/fh//ghgefghfgvFE)lú(d!ewfef){ia}.(e[ll:1]d..) (::)` }
    ]
  },
  {
    ancre: 'propre-dimanche-2-epiphanie-communion',
    titre: 'Deuxième dimanche après l’Épiphanie, communion, mode VI',
    origine: { type: 'gregobase', numero: 230, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-230.gabc' },
    ref: 'G16',
    note: 'Texte du Graduel : « vinum bonum » (Missel : « bonum vinum »).',
    entete: String.raw`name: Dicit Dominus;
office-part: Communio;
mode: 6;
annotation: Comm.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DI(fh)cit(h) Dó(ixhiHG')mi(hggfg)nus :(fg..) *(;) ~Im(df~)plé(f)te(df) hý(f)dri(fff)as(df) a(ff/g_[oh:h]f)qua(f.) (;) et(f) fer(gh~)te(h) ar(hg~)chi(h)tri(h!iwj)clí(ghGF'g)no.(gf..) (:) Cum(f) gu(ghg)stás(h!jij)set(ixhhi) ar(gh~)chi(f)tri(ghgh)clí(ghGF'g)nus(gf..) (;) a(h)quam(ghg) vi(hg)num(fg) fa(ghg___)ctam,(g.) (;) di(ixii//g!i'j)cit(ih~) spon(fgf~)so :(f.) (:) Ser(hg~)vá(jlk)sti(j) vi(jlk)num(j) bo(i.h!iwj)num(h_g) (,) us(gh!jlk)que(j) ad(hj)huc.(jg..) (:) Hoc(j) si(j)gnum(i) fe(h)cit(g) Je(g)sus(fh) pri(fg)mum(g.) (,) co(h)ram(i) di(j)scí(i_[oh:h]h)pu(gf)lis(gh) su(f.)is.(f.) (::)` }
    ]
  },

  /* ---------------- Dimanche de la Septuagésime ---------------- */
  {
    ancre: 'propre-septuagesime-introit',
    titre: 'Dimanche de la Septuagésime, introït, mode V',
    origine: { type: 'gregobase', numero: 1168, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1168.gabc' },
    entete: String.raw`name: Circumdederunt me;
office-part: Introitus;
mode: 5;
annotation: Intr.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`CIR(df~)CUM(f)DE(f)DÉ(f)RUNT(f_eef) me(d.) *(,) gé(fh)mi(f)tus(hh) mor(hi~)tis,(h.) (;) do(h)ló(hih)res(h_g) in(fe~)fér(fg~)ni(g.) (,) cir(gf~)cum(h_iH'//E)de(f!hgh)dé(fhee[ll:1]d)runt(d) me :(gxdf//egFD.1) (:) et(df) in(f) tri(fef)bu(f)la(f)ti(ef)ó(de'f)ne(f) me(fefd)a(d.) (;) in(d)vo(efe)cá(f!h'i)vi(hie'!f) Dó(fe)mi(h)num,(h_[oh:h]i_[oh:h]f.1_[oh:h]) (:) et(f) ex(hh)au(h)dí(hih)vit(h_g) (,) de(e) tem(fh~)plo(h) san(h)cto(gh) su(fheede)o(e[ll:1]d..) (;) vo(d!ewfefhhe'/f)cem(efe) me(de!fvED'e)am.(e[ll:1]d..) (::) <i>Ps.</i> Dí(d)li(f)gam(h) te(h) Dó(h)mi(h)ne,(h) for(h)ti(h)tú(h)do(i) me(i)a :(h.) *(:) Dó(f)mi(h)nus(h) fir(h)ma(h)mén(h)tum(h) me(h)um,(h) et(h) re(h)fú(h)gi(h)um(h) me(h)um,(h.) (,) et(h) li(h)be(h)rá(i)tor(g) me(h)us.(f.) (::) Gló(d)ri(f)a(h) Pa(h)tri.(h) (::) <eu>E(h) u(h) o(i) u(g) a(h) e.</eu>(fefvEDe.) (::)` }
    ]
  },
  {
    ancre: 'propre-septuagesime-graduel',
    titre: 'Dimanche de la Septuagésime, graduel, mode III',
    origine: { type: 'gregobase', numero: 222, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-222.gabc' },
    entete: String.raw`name: Adjutor in opportunitatibus;
office-part: Graduale;
mode: 3;
annotation: Grad.;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AD(gj~)jú(jjg/hjH'Ghjh/ij)tor(j.) *(,) in(j) op(ij'k)por(kl~)tu(j_i)ni(jjjhk)tá(kjjh)ti(jhig)bus,(g.) (;) in(gd~) tri(ghg)bu(gd)la(g)ti(hj)ó(iijI'Gh'/jhhfg//jjhig)ne :(g.) (:) spe(jjk)rent(j) in(jjj) te,(hv.ghGE.) (;) qui(ef) no(e)vé(d!f'h)runt(h) te :(jhjGF'gffd.) (:) quó(dc)ni(g)am(hi~) non(ijjvH'Gh!jj//h!jjjh/i_[oh:h]g/hffe.) de(ef)re(e)lín(ef'h)quis(hg__) (,) quae(hggf)rén(hj~)tes(j_i) te,(jjjgivHGh.) (;) Dó(ef!gh/ijgh./fg/!ih'ivH'Gh)mi(f_/fef___)ne.(fefgfg.) (,) (gv//jjhghgge.) (::) <sp>V/</sp>. Quó(e[ll:1]d)ni(g)am(hi~) non(ij'k/ijij//h!jij/hiH'Gi.) (,) ([oll:1{1]il!mvKI.kl[oll:}]/JH.1jijHGjg/i_[uh:l]j//gh!jjjvH'GF'fd.) in(d) fi(d!f'h)nem(hg__) (,) ob(g_[oh:h]f)lí(f!h'j)vi(j_i)o(jjj_g) (,) e(g_[oh:h]f)rit(gffd) páu(f/gh~)pe(e!gfg)ris :(fe..) (:) pa(d)ti(e)én(g)ti(h)a(g) páu(h_j_i_3!jwk/lj~)pe(jjij)rum(ji..) (;) non(ij~) per(j)í(jj)bit(jij) in(hi) ae(gjh)tér(iv.g.h!iwjjhi g.h!iwjjhi)num :(g.) (:) ex(g)súr(jj)ge,(kjjg) Dó(jj)mi(jlk)ne,(kjjg.) (,) non(j) prae(j_i)vá(j_i)le(jjjh)at(hv.ghGE.) <clear>*(;) ho(fd/ffd/ef/gh/jjj_i)(,)(hjIH.giH'GhvF'Ef)mo.(d!ewf/gfg.) (,) (gv//jjhghgge.) (::)` }
    ]
  },
  {
    ancre: 'propre-septuagesime-trait',
    titre: 'Dimanche de la Septuagésime, trait, mode VIII',
    origine: { type: 'gregobase', numero: 926, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-926.gabc' },
    entete: String.raw`name: De profundis;
office-part: Tractus;
mode: 8;
annotation: Tract.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DE(g) pro(g)fún(g/hih)dis(g/hhg.) (,) * cla(fg)má(gjjk)vi(h) ad(hg/hfg) te,(g.) (,) Dó(i_[uh:l]j)mi(hg)ne :(ggiH'Ghg/hg/hg/jjh/jggf.0) (:) Dó(g)mi(hfg)ne,(g/hji) ex(j)áu(j.h!iwj)di(jjjvIHivHGhg..) (;) vo(ixfh/ih/ig)cem(j.) me(jv.ijg.ixjjvH'GhiGF.)(,)(iyh./jh/ig)am.(g/hhg.) (::) 
<sp>V/</sp>. Fi(g!hwi'!jv)ant(ih~) au(jk~)res(g) tu(h_g/h!iw!jvIHijh)ae(hg..) (;) in(hggf~)ten(ghg~)dén(hv.g!jij)tes(hg) (,) (dg/jijvHG.ixi_[oh:h]hivGF.jvHG//hg/hg/hg/jjh/jggf.0) (:) in(f!h'j) o(igh)ra(gfg)ti(gh/jij)ó(j.h!iwj)nem(jjjvIHivHGhg..) (;) ser(ixfh/ih/ig~)vi(j.) tu(jv.ijg.ixjjvH'G/!hiGF.)(,)(iyh./jh/ig)i.(g/hhg.) (::) 
<sp>V/</sp>. Si(g) in(gd)i(g)qui(hj)tá(j)tes(jijh) (,) ob(jhhg)ser(gh~)vá(h.0/[-0.5]ijh)ve(gf)ris,(g_[uh:l]h) (,) Dó(h.0/[-0.5]ijh)mi(gf)ne :(g_0[uh:l]/hfg.) (,) (ixi_[oh:h]hivGF.g/hg/hg/hg/jjh/jggf.0) (:) Dó(g)mi(hfg)ne,(gh/ji) (,) quis(j) sus(h!iwji)ti(j)né(jv.ijg.ixjjvH'GhiGF.)(,)(iyh./jh/ig)bit?(g/hhg.) (::) 
<sp>V/</sp>. Qui(g)a(gd) a(g)pud(hi~) te(iij) (,) pro(gf)pi(g)ti(h!iwj)á(jk)ti(kijh)o(hjI'G) est,(gv.fh/ji/jkhhg/hg/jjh/jggf.0) (:) et(f) pro(hj)pter(igh) le(gfg)gem(gh/jij) tu(j.h!iwj)am(jjjvIHivHGhg..) (;) sus(g)tí(h_g/h!iwj)nu(ghG'F)i(f!h'j) te,(j.) (,) * Dó(jijHGg'g/hg/!gfg.)(,)(jjjkvJ'IH'hg)mi(g)ne.(ghGF.) (,) (h!iwjijjh/ihhg.) (::)` }
    ]
  },
  {
    ancre: 'propre-septuagesime-offertoire',
    titre: 'Dimanche de la Septuagésime, offertoire, mode VIII',
    origine: { type: 'gregobase', numero: 1194, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1194.gabc' },
    entete: String.raw`name: Bonum est confiteri;
office-part: Offertorium;
mode: 8;
annotation: Offert.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`BO(ff)num(fhg) est(g_[oh:h]d) *(,) con(dg)fi(h)té(h!jjjvH'G)ri(g.f!gw!hvGF'g) Dó(g)mi(gh/jhi)no,(hg..) (:) et(fg) psál(gjj'1jj/kl)le(j_i)re(jjjhhg.) (,) nó(g!jjj)mi(jk_[hl:1]J'_[hl:1]IH'i)ni(h) tu(gh!jvIH'i)o,(ih..) (;) Al(f!h'j~)tís(j)si(j)me.(jijvHF'gwhghj/kjjh//jjh/jjvH'Gh_ihhg.) (::)` }
    ]
  },
  {
    ancre: 'propre-septuagesime-communion',
    titre: 'Dimanche de la Septuagésime, communion, mode I',
    origine: { type: 'gregobase', numero: 640, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-640.gabc' },
    entete: String.raw`name: Illumina faciem;
office-part: Communio;
mode: 1;
annotation: Comm.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`IL(df~)lú(fef)mi(dc)na(c.) (,) * fá(fg)ci(f)em(df~) tu(f)am(f.) (;) su(d)per(d) ser(d)vum(c) tu(dfE'D)um,(d.) (:) et(d) sal(fg)vum(gh) me(efd) fac(d.) (,) in(fh~) tu(h_g/jjh)a(h) mi(ixhih)se(g)ri(g_[oh:h]e)cór(gh~)di(fg!hvGF'g)a :(gf..) (:) Dó(ixhih)mi(g)ne,(ge) non(g) con(g)fún(fef)dar,(dfEC.) (;) quó(ffg)ni(f)am(f) in(fg)vo(efE'C)cá(de!fvED)vi(d_[oh:h]e_[oh:h]d_[oh:h]) te.(d.) (::)` }
    ]
  },

  /* ---------------- Cœur Immaculé de la Bienheureuse Vierge Marie ---------------- */
  {
    ancre: 'propre-08-22-coeur-immacule-de-marie-introit',
    titre: 'Cœur Immaculé de la Bienheureuse Vierge Marie, introït, mode V',
    origine: { type: 'gregobase', numero: 1110, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1110.gabc' },
    entete: String.raw`name: Adeamus. Ps. Eructavit;
office-part: Introitus;
mode: 5;
annotation: Intr.;
annotation: 5.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`AD(d)E(f)Á(hhi)MUS(h) *() cum(hihh) fi(f_e)dú(f!gwh)ci(e[ll:1]d)a(d.) (,) ad(f) thro(fef)num(fef) grá(hf/hhh)ti(ivHF)æ,(f.) (:) ut(f) mi(h)se(hi)ri(i)cór(ij)di(i)am(h) con(h)se(hi)quá(hihh)mur,(gf..) (:) et(f) grá(hhi)ti(f)am(f') in(f)ve(f)ni(hh)á(hv.gihghf)mus(f.) (,) in(gxfg~) au(fe)xí(gxfgF'D)li(dfE'De[ll:1]d)o(d.) (,) op(gxde/gf/g_[uh:l]h)por(hgge!fwg)tú(d_[oh:h]e_[oh:h]d_[oh:h])no.(d.) (::) <i>T. P.</i> Al(df~)le(fef)lú(hf/hhh){ia},(hiHF.1) (,) al(ef)le(gxfhe___!fw!gvFE)lú(de!fvED'e){ia}.(e[ll:1]d..) (::) <i>Ps.</i> E(d)ru(f)ctá(h)vit(h) cor(h) me(h)um(h) ver(h)bum(i) bo(i)num :(h.) *(:) di(f)co(h) e(h)go(h) ó(h)pe(h)ra(h) me(i)a(g) re(h)gi.(f.) (::) Gló(d)ri(f)a(h) Pa(h)tri.(h) (::) <eu>E(h) u(h) o(i) u(g) a(h) e.</eu>(f.) (::)` }
    ]
  },
  {
    ancre: 'propre-08-22-coeur-immacule-de-marie-graduel',
    titre: 'Cœur Immaculé de la Bienheureuse Vierge Marie, graduel, mode II',
    origine: { type: 'gregobase', numero: 778, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-778.gabc' },
    entete: String.raw`name: Exsultabit;
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`EX(c)sul(e)tá(egf)bit(f.) *(,) cor(hfghvF'Egef) me(gf)um(f.) (;) in(f) sa(hf/hi'j)lu(h_f)tá(f_e)ri(gxegFE.) (` + '`' + String.raw`) tu(e[ll:1]d/fef)o :(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) can(hh)tá(h)bo(hi) Dó(ihhvGF')mi(g)no,(f.) (,) qui(f) bo(f)na(fi) trí(i_[oh:h]f/ij)bu(h')it(fh./ghF'Ef.) (,) mi(hf/hhh)hi :(h.f!gwh!iv.hi/jhh/iih.0) (:) et(hh) psal(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF)lam(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) nó(d)mi(ef)ni(f) Dó(f)mi(f)ni(f.0/[-0.5]hvGF'g) al(ef)tís(hf)si(hi)mi.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::) <sp>V/</sp>. Mé(f)mo(h)res(hi) e(i)runt(i.) nó(i)mi(i)nis(ij) tu(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)i(ji..) (:) in(i) o(k.i!jw!kvJI)mni(i') ge(i)ne(i)ra(i)ti(i)ó(i)ne(i.) (,) et(i) ge(i)ne(i)ra(i)ti(ij)ó(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)nem :(f.) (:) pro(fge)ptér(hh)e(ih)a(h) pó(ihhvGF')pu(g)li(f.) (,) con(f)fi(f)te(fi)bún(i_[oh:h]f/ij)tur(h_fhv.ghF'Ef.) (,) ti(hf/hhh)bi(h.f!gwh!iv.hi/jhh/iih.0) <clear>*(:) in(de'fhvGF'g) ae(ef)tér(hf/h_i)num.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-08-22-coeur-immacule-de-marie-alleluia',
    titre: 'Cœur Immaculé de la Bienheureuse Vierge Marie, alléluia, mode VI',
    origine: { type: 'gregobase', numero: 881, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-881.gabc' },
    entete: String.raw`name: Magnificat;
office-part: Alleluia;
mode: 6;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AL(d)le(ff)lú(ixfgfivHG'h){ia}.(hv.fgf//ivGFhhf.) <clear>*(,) <i>ij.</i>(dfe___gvFD'dc//ffc.) (,) (f_0!h_0g_0j._0/!jjj'//kjjh./fhg/hggf.0) (::) <sp>V/</sp>. Ma(ff)gní(f)fi(ixfgfivHG'h)cat(hv.fgf//ivGFhhf.) (;) á(f!h'j)ni(j)ma(ixjjvIG') me(ixg/jjj'//kjjhi)a(i_[oh:h]h) (;) Dó(fghjhhgh//fgFD.1cd/fd//cd!ff)(,)(ixg.h!iw!jvIH)mi(ghf)num :(f!gwh!ivHGh_[oh:h]i_[oh:h]h._[oh:h]) (:) et(f) ex(fg)sul(f)tá(ixf!gwhghjjjvIH'G//jjjvIG'Fhv.)(,)(ixf!gwhghjjjvIH'G//jjjvIG'Fhv.fgf/ih)vit(ghf.1) (;) spí(df)ri(f)tus(fgf) me(fv.efd)us(c_[ll:1]f) (;) in(ff) De(ixfgfivHG'h)o(hv.fgf//ivGFhhf.) <clear>*(,) sa(dfe)lu(gf)tá(ddc)ri(ffc.) me(ixf_0!h_0g_0j._0/!jjj'//kjjhi)o.(hv.fhg/hggf.0) (::)` }
    ]
  },
  {
    ancre: 'propre-08-22-coeur-immacule-de-marie-trait',
    titre: 'Cœur Immaculé de la Bienheureuse Vierge Marie, trait, mode VIII',
    origine: { type: 'gregobase', numero: 793, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-793.gabc' },
    entete: String.raw`name: Nunc ergo;
office-part: Tractus;
mode: 8;
annotation: Tract.;
annotation: 8.;
book: Graduale Romanum, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`NUnc(g) er(g/hih)go,(g/hhg.) <clear>*(,) fí(gjjk)li(h)i,(gf/ghhg.) (;) au(h)dí(h!jij)te(hj) me :(jjjkh/!hg/hg/jjh/jggf.0) (:) Be(f)á(hj)ti,(igh) qui(gf/gh) cu(g)stó(gh)di(g)unt(g'_[oh:h]) vi(g)as(gh/jij) me(j.h!iwj)as.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Au(g)dí(g!hwi'!jv)te(j) di(j)sci(j)plí(ij)nam,(j.) (,) et(j) e(j)stó(j)te(j) sa(jji)pi(g)én(h_g/h!iw!jvIHijh)tes,(hg..) (;) et(f) no(f)lí(hj)te(igh) ab(gfg)jí(gh)ce(g)re(gh/jij) e(jh!iwj)am.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Be(g)á(gh'j)tus(jjjvIH') ho(jhhg)mo(g_[uh:l]h) (,) qui(h) au(h/jjh)dit(gf) me,(g_0[uh:l]/hfg.) (,) (ixi_[oh:h]hivGF.g/hg/hg/hg/jjh/jggf.0) (:) et(f) qui(f) ví(hj)gi(igh)lat(gf/gh) ad(g) fo(gh)res(g) me(gh)as(g.) quo(gh/ji)tí(j)di(h!iwj)e,(jjjvIHivHGhg..) (:) et(gh~) ob(g)sér(h_g/h!iwj)vat(ghf.1) ad(g) po(gh)stes(g) ó(hg/jjghvG'F)sti(f!h'j)i(j') me(j)i.(jijHG.ixjjvH'GhiGF.) (,) (iyh./jh/ig/hhg.) (::) 
<sp>V/</sp>. Qui(g) me(g!hwi'!jv) in(j)vé(ij)ne(j)rit,(j.) (,) in(j)vé(j)ni(j)et(j) vi(j_kJ'//Gh_g/h!iw!jvIHijh)tam,(hg..) (;) et(g) háu(h_g/h!iwj)ri(ghG'F)et(f.) (,) sa(f)lú(f.0h!iwj'!kv)tem(j') *() a(j) Dó(j')mi(j)no.(jijHGg'g/hggfg.) (,) (jjjkvJ'IH'hg/hjI'HG'ghf.1) (,) (h!iw!jvIH'ihhg.) (::)` }
    ]
  },
  {
    ancre: 'propre-08-22-coeur-immacule-de-marie-offertoire',
    titre: 'Cœur Immaculé de la Bienheureuse Vierge Marie, offertoire, mode VIII',
    origine: { type: 'gregobase', numero: 1045, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1045.gabc' },
    entete: String.raw`name: Exsultavit spiritus meus;
office-part: Offertorium;
mode: 8;
annotation: Offert.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`EX(f)sul(gh~)tá(h/jjh!iwj)vit(g.) (,) * spí(fgh!jjj_h/jj)ri(jh)tus(hv.f!hfg) me(g)us(g/jjh//giHG'gf.0) (;) in(fg~) De(gh!jjjvH'G)o(g!jj) sa(jhhg)lu(fg)tá(g)ri(ghfg) me(ghg___)o :(g.) (:) qui(ikjj'j)a(h_g) fe(j_i//jjj_g/j)cit(j.jjj) mi(h_g)hi(g_[oh:h]f) ma(giH'G)gna(g.) (,) qui(f) pot(gh)ens(g) est,(h_[oh:h]i_[oh:h]h._[oh:h]) (:) et(g) san(g!jjjh/!hg!hwi_[oh:h]h)ctum(hggf.0) (,) no(fg'h//fg/hih/ig)men(g) e(ghg___)jus.(g.) (::) <i>T. P.</i> Al(hg~)le(gjg/hggf/g.h!iwj/k_[hl:1]ijvIH'iwj_ihiH'G)lú(gh/jhi){ia}.(hg..) (::)` }
    ]
  },
  {
    ancre: 'propre-08-22-coeur-immacule-de-marie-communion',
    titre: 'Cœur Immaculé de la Bienheureuse Vierge Marie, communion, mode VIII',
    origine: { type: 'gregobase', numero: 982, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-982.gabc' },
    entete: String.raw`name: Dixit Jesus matri suae;
office-part: Communio;
mode: 8;
annotation: Comm.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DI(gg)xit(gh) Je(h)sus(hvGF') ma(h)tri(hi) su(g.)æ :(g.) *(,) Mú(g)li(hi)er,(i.) ec(i.h!iwj)ce(hg) fí(hi)li(h)us(h) tu(g.)us;(g.) (:) de(g)ín(gh~)de(g') di(g)xit(ge) di(fg)scí(f)pu(e_[uh:l]fED'e)lo :(e[ll:1]d..) (,) Ec(ffd)ce(e_[uh:l]f) ma(gh)ter(h) tu(g.)a.(g.) (:) Et(g) ex(g) il(h')la(g) ho(f!gwh)ra(h'_) ac(h)cé(h')pit(g) e(hj)am(jv_IH') di(h)scí(h)pu(hg)lus(h) in(hi) su(g.)a.(g.) (::) <i>T. P.</i> Al(g)le(ghfg)lú(gh/jhi){ia}.(hg..) (::)` }
    ]
  },

  /* ---------------- Dédicace de saint Michel Archange ---------------- */
  {
    ancre: 'propre-09-29-saint-michel-introit',
    titre: 'Dédicace de saint Michel Archange, introït, mode III',
    origine: { type: 'gregobase', numero: 985, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-985.gabc' },
    entete: String.raw`name: Benedicite Dominum;
office-part: Introitus;
mode: 3;
annotation: Intr.;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`BE(g)NE(g)DÍ(hj)CI(j)TE(j) Dó(ij)mi(j)num(j.) *(,) o(j)mnes(j) An(j)ge(jjj_h)li(hk) e(kj~)jus :(jkjji.) (;) pot(g)én(gh~)tes(h) vir(h)tú(jj)te,(i_[oh:h]h) (;) qui(gfg) fá(hg/ji)ci(j)tis(j) ver(hj~)bum(jj) e(gh~)jus,(h_[oh:h]i_[oh:h]h._[oh:h]) (:) ad(g) au(h)di(hkj)én(i)dam(jj//jj) vo(h_g)cem(g_[oh:h]f) (,) ser(fh~)mó(h_g/jjvH'G)num(g_[oh:h]e) e(fgF~'E~)jus.(e.) (::) <nlba><i>T. P.</i> Al(gj~)le(jjj_g)lú(ikj){ia},</nlba>(j_i) (,) al(j)le(jjghvGE)lú(fgF~'E~){ia}.(e.) (::) <i>Ps.</i> Bé(g)ne(hj)dic(j) á(j)ni(j)ma(j) me(k)a(j) Dó(j)mi(ih)no :(jjj) *(:) et(ig) ó(hj)mni(j)a(j) quæ(j) in(j)tra(j) me(j) sunt,(j.) (,) nó(j)mi(j)ni(jji) san(hg)cto(h') e(i)jus.(gh..) (::) Gló(g)ri(hj)a(j) Pa(j)tri.(j) (::) <eu>E(j) u(jji) o(hg) u(h') a(i) e.</eu>(gh..) (::)` }
    ]
  },
  {
    ancre: 'propre-09-29-saint-michel-graduel',
    titre: 'Dédicace de saint Michel Archange, graduel, mode III',
    origine: { type: 'gregobase', numero: 609, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-609.gabc' },
    entete: String.raw`name: Benedicite Dominum omnes Angeli;
office-part: Graduale;
mode: 3;
annotation: Grad.;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`BE(f)ne(ffff_c)dí(d!ewf_e)ci(f)te(fffd/fff) (,) * Dó(e.f!gwh_g)mi(hg)num(ixg_[uh:l]h//e.f!gw!higff/ded.) (;) o(g)mnes(hj) An(j)ge(j)li(j) e(jj//jjjvHGigh)jus :(h.) (,) (i_j_i_2/j_[hl:1]k_[hl:1]i'_[hl:1]//kvJ'IHjvIH) (,) (jj/ki'jvHG'jh'/ihhg.) (:) pot(g)én(hjI~H~)tes(jkJ'H) vir(jjh~)tú(jjj_g)te,(ixg_[uh:l]h//e.f!gw!higff/ded.) (;) qui(gji) fá(jji/j_k)ci(jkJ'Hg!ihi)tis(ij'k) ver(jk~)bum(g_[oh:h]f) (,) e(f!h'j~)jus.(i_[oh:h]g//ivHGhhf/hh) (,) (g!jj//jj//jjjvH'GF'Ef_h//ixivGFghg/hgge.) (::) <sp>V/</sp>. Bé(e)ne(e)dic(ege/ghgff/ded.) (,) á(dc)ni(g)ma(hj) me(ijh)a(h.) Dó(h!jij)mi(hgh)num,(h.) (,) (i_j_i_2/j_[hl:1]k_[hl:1]i'_[hl:1]//kvJ'IHjvIH) (,) (jj/ki'jvHG'jh'/ihhg.) (:) et(ijg) ó(h_j)mni(j)a(jj) (,) in(ijg)ter(h_i)i(i)ó(ki/jk_[hl:1]j//ki/jk_[hl:1]jk//ij/kjkkj)ra(j_i) (,) me(jh/jjjvHG'h!jjjvHG'h)a(hv.gjh/ihhg.) (:) no(hji)men(jj//jjjh/ijHG.) (,) (jj//jjjh/ijHG.) (,) (jj/kh/jjk/jk/ljjj'1h/ijHG.) (,) (jg/i_[uh:l]j//gh!jjjvH'GF'fd.) (;) san(fd/ffd/ef!gh/jjj)ctum(g_[oh:h]f) *() e(f!h'j~)jus.(i_[oh:h]g//ivHGhhf/hh) (,) (g!jj//jj//jjjvH'GF'/[-0.5]{ix}E0f_h//ivGFghg/hgge.) (::)` }
    ]
  },
  {
    ancre: 'propre-09-29-saint-michel-alleluia',
    titre: 'Dédicace de saint Michel Archange, alléluia, mode VIII',
    origine: { type: 'gregobase', numero: 1103, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1103.gabc' },
    entete: String.raw`name: Sancte Michael;
office-part: Alleluia;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AL(d)le(ggf)lú(hg~){ia}.(gv.efd.1) <clear>*(;) <i>ij.</i>(df!ghhgjvIHG.) (,) (giihkvJIH'GivHG'Fgh//fefd.) (,) (df!ghhgjvIH'hg.) (::) 
<sp>V/</sp>. San(dg~)cte(gh) Mí(gf)cha(de)el(ev.dec.) (,) Arch(ghi)án(ih~)ge(h/jkJH'GF'g)le,(g.) (;) de(g)fén(e)de(fe) nos(d) in(d) proé(ef)li(g)o :(g/iihkvJIH'hg.) (:) ut(gk) non(k_[hl:1]g) per(hf)e(ghi)á(i.h!iw!jvI'HG)mus(g'/hfg.) (;) in(d) tre(ggf)mén(hg~)do(g.) *() ju(f)dí(de)ci(ev.dec)o.(c.) (;) (df!ghhgjvIHG.) (,) (giihkvJIH'GivHG'Fgh//fefd.) (,) (df!ghhgjvIH'hg.) (::)` }
    ]
  },
  {
    ancre: 'propre-09-29-saint-michel-trait',
    titre: 'Dédicace de saint Michel Archange, trait, mode II',
    origine: { type: 'gregobase', numero: 949, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-949.gabc' },
    entete: String.raw`name: Benedicite Dominum;
office-part: Tractus;
mode: 2;
annotation: Tract.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`BE(f)ne(f)dí(f)ci(efE'C)te(efe/fgf./efe/fgf.) (,) * Dó(ef/hgh)mi(ghG'F)num,(e!fwgf//ghghvGFgf..) (;) o(ef'h~)mnes(hg) An(hi)ge(hvGE')li(f) e(g_[oh:h]fg)jus;(fe/ggf/gh/iffe.) (:) pot(e)én(gh)tes(f) vir(f)tú(f_e/f!gwh'!iv)te,(hg/hiih.0) (;) qui(i) fá(i)ci(e)tis(f) ver(h)bum(gh/ihi) e(f)jus.(f/ggf.0) (::) 
<sp>V/</sp>. Be(e)ne(f)dí(h)ci(hi)te(f) Dó(hi)mi(ivH'GhvGF'g)no,(gf..) (;) o(fe~)mnes(f) Vir(hg~)tú(h)tes(f) e(f!hh//hhh)jus :(fe/ggf/gh/iffe.) (:) mi(e)ní(gh)stri(f) e(f_e/f!gwh'!iv)jus,(hg/hiih.0) (;) qui(ef) fá(eh)ci(h)tis(gh/ih) (,) vo(h)lun(h)tá(gh!ijh)tem(f!gwhg~) e(hvGF')jus.(f/ggf.0) (::) 
<sp>V/</sp>. Be(e)ne(f)dí(hi)ci(hiH'F)te(f!gwh) Dó(hi'j)mi(jvIH'GhvGF'g)no,(gf..) (;) ó(hi)mni(hvGF')a(f) ó(hg)pe(hi)ra(ihhg) e(fe~)jus :(ef/gf/ggf/gh/iffe.) (:) in(e) o(gh)mni(f) lo(fg)co(f.) (,) do(f)mi(f)na(f)ti(f)ó(fg)nis(f) e(f_e/f!gwh'!iv)jus,(kxhgi.jkiih.0) (;) bé(hhi)ne(h)dic(h) á(h)ni(h)ma(h) me(hihhe)a(f!gwhg) <clear>*(,) Dó(hv.gh/ihi)mi(f)no.(fe/f!hh/ijI'Gh.) (,) (gh!jvIH'hvGFggf.0) (::)` }
    ]
  },
  {
    ancre: 'propre-09-29-saint-michel-offertoire',
    titre: 'Dédicace de saint Michel Archange, offertoire, mode I',
    origine: { type: 'gregobase', numero: 302, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-302.gabc' },
    entete: String.raw`name: Stetit Angelus (Off);
office-part: Offertorium;
mode: 1;
annotation: Offert.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`STe(fffvDC'dff/hgh)tit(fgf.) <clear>*(,) An(fg'h)ge(h)lus(ixhf/higff/ded.) (;) jux(d)ta(d!gfg) a(dgfefd/e[ll:1]d)ram(dV!cd~) tem(dv.cd'f/ef!hvGE'fd)pli,(d.) (:) ha(ixdf'!hv//j_hivGEf_g)bens(f.) (,) thu(de)rí(gh)bu(hggvE'DC'd)lum(d.) (,) áu(cd'f/ef'!gvE'Dfv.efd/e[ll:1]d)re(cd)um(dfddc.) (,) in(da~) ma(cd)nu(d) su(dfd___)a :(d.) (:) et(cd~) da(d)ta(fde) sunt(dec) e(cd'f/efd)i(d.) (,) in(da~)cén(cd~)sa(d) mul(dfd___)ta :(d.) (:) et(c) a(d)scén(ixdh./jjh//gih/ig.fg'hjjg)(,)(f!h_gh//fh!jvGF'fdf.//eg/hjh/jhhV!gh~)dit(f.) (;) fu(ef'!gvE'Dfv.efd)mus(dfddc.) a(cd'f/ef'g)ró(e[ll:1]d/fe)ma(d_[oh:h]e_[oh:h]d_[oh:h])tum(d.) (,) in(da~) con(cd~)spé(d)ctu(d) De(d_[oh:h]e_[oh:h]d_[oh:h])i,(d.) (:) al(cd)le(f_[oh:h]g_[oh:h]f_[oh:h]hv.ghFD.1//cd/fefg_[oh:h]e)(,)(h_gefd//fvEDe[ll:1]d)lú(cd~){ia}.(d.) (::)` }
    ]
  },
  {
    ancre: 'propre-09-29-saint-michel-communion',
    titre: 'Dédicace de saint Michel Archange, communion, mode III',
    origine: { type: 'gregobase', numero: 1127, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1127.gabc' },
    entete: String.raw`name: Benedicite omnes Angeli;
office-part: Communio;
mode: 3;
annotation: Comm.;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`BE(eef)ne(de)dí(gh)ci(g_[oh:h]f)te(fff/d_[oh:h]e_[oh:h]d._[oh:h]) (,) * o(g)mnes(g) An(iij)ge(h)li(g) Dó(h)mi(g)ni(f) <nlba>Dó(hih)mi(ghg___)num :</nlba>(g.) (:) hy(g)mnum(g) dí(i_[uh:l]j)ci(h)te,(g.h!iwjiih.0) (;) et(h) su(iji)per(g)ex(h)al(g)tá(fg'h)te(g) e(efED'e)um(e[ll:1]d..) (,) in(fv.fffdeg_[uh:l]h) sǽ(gv.fg/hhg)cu(egff)la.(fe..) (::) <i>T. P.</i> Al(ff)le(d!ewf!gvFE)lú(egff){ia}.(fe..) (::)` }
    ]
  },

  /* ---------------- Messe votive pour les époux ---------------- */
  {
    ancre: 'propre-votive-epoux-introit',
    titre: 'Messe votive pour les époux, introït, mode III',
    origine: { type: 'gregobase', numero: 551, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-551.gabc' },
    entete: String.raw`name: Deus Israel;
office-part: Introitus;
mode: 3;
annotation: Intr.;
annotation: 3.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DE(gj)us(jjj) Is(h)ra(h!iwj/kjj)el(ji..) *(,) con(gh~)jún(h!jij)gat(ih~) vos,(h.) (;) et(g) i(h)pse(g) sit(gfh) vo(h)bís(h!iw!jvI'HG'h)cum,(hg..) (;) qui(gh//ji) mi(j)sér(j)tus(jjj) est(h.) (,) du(h)ó(h)bus(hfh) ú(hiH'G)ni(hg)cis :(g.) (:) et(g) nunc,(hj) Dó(i/jjg//h!jjh)mi(h.f!gwhgh)ne,(hg..) (;) fac(g) e(gh)os(h) plé(h!iwj)ni(g)us(g_[uh:l]h) (,) be(f)ne(f)dí(ef'h)ce(h)re(g_[oh:h]fhvGF'g) te.(e.) (::) <i>T. P.</i> Al(e)le(f)lú(gf~){ia},(g.) (,) al(gf~)le(g_[oh:h]e/f!gwh_g)lú(ghghFD'ewf/ge~){ia}.(e.) (::) <i>Ps.</i> Be(g)á(hj)ti(j) o(j)mnes(j) qui(j) ti(k)ment(j) Dó(j)mi(ih)num :(jjj) *(:) qui(ig) ám(hj)bu(j)lant(j) in(jji) vi(hg)is(h') e(i)jus.(gh..) (::) Gló(g)ri(hj)a(j) Pa(j)tri.(j) (::) <eu>E(j) u(jji) o(hg) u(h') a(i) e.</eu>(gh..) (::)` }
    ]
  },
  {
    ancre: 'propre-votive-epoux-graduel',
    titre: 'Messe votive pour les époux, graduel, mode II',
    origine: { type: 'gregobase', numero: 311, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-311.gabc' },
    entete: String.raw`name: Uxor tua;
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`U(egf)xor(f.) *() tu(hfghvF'Ege/fg)a(f.) (;) sic(f)ut(f) vi(hf/hi'j)tis(gxhffegvFE.) (,) ab(e)ún(e[ll:1]d/fef)dans(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) in(f) la(f)té(h.f!gwh/i_[oh:h]f/ij)ri(h)bus(fh./ghF'Ef.) (,) do(de'fhvGF'g)mus(ef) tu(hf/h_i)ae.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::) <sp>V/</sp>. Fí(f)li(h)i(ij) tu(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)i(ji..) (:) sic(i!jw!kvJI'jw!kvJI)ut(i) no(i)vél(i)lae(i.) (,) o(i)li(ij)vá(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)rum(f.) (:) in(hh) cir(hi~)cú(ivH'GE//fhGEfh..)(,)(gi!jvHF')i(f)tu(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (;) men(de'f)sae(f.0/[-0.5]hvGFgef) ()* tu(hf/h_i)ae.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-votive-epoux-alleluia',
    titre: 'Messe votive pour les époux, alléluia, mode VIII',
    origine: { type: 'gregobase', numero: 191, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-191.gabc' },
    entete: String.raw`name: Mittat vobis;
office-part: Alleluia;
mode: 8;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`AL(def)le(f_e/f!gwhg)lú(fhh'1h){ia}.(hiHF'fe.) <clear>*(;) <i>ij.</i>(gh//efED.f!gwhhg ehf/gffe.) (::) <sp>V/</sp>. Mit(hv.gih)tat(h) vo(hg)bis(g) Dó(gh!ivvHFhfg)mi(hg)nus(g.) (;) au(gf~)xí(hji)li(h)um(gh) de(f) san(ehvvGE.gxfgFD.gxegF'Efe~)cto :(e.) (:) et(e) de(e) Si(feh)on(hfh'GE//fhF'D//gxgvFEf.0/[-0.5]hhh/ijHF.1) (,) (g_[oh:h]i_[oh:h]g_[oh:h]ivHG'/!he.gxf_e/!g_[oh:h]e//gxgvFEfd..) <clear>*(;) tu(fd)e(e)á(fh)tur(hg/hfh) vos.(ghFE.) (,) (df!hvF'E//d.0f!gwhghvGFg.//egfgvE'Defe.) (,) (gxhhvF'E/!fgED.gyhhvF'Ef_gffe.) (::)` }
    ]
  },
  {
    ancre: 'propre-votive-epoux-trait',
    titre: 'Messe votive pour les époux, trait, mode VIII',
    origine: { type: 'gregobase', numero: 144, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-144.gabc' },
    entete: String.raw`name: Ecce sic benedicetur;
office-part: Tractus;
mode: 8;
annotation: Tract.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`EC(g)ce(gv.fff_d/e_[oh:h]c cd!fvv//g./hjhhg.) (,) * sic(gh) be(f)ne(ixg!hwi)di(i)cé(iiivHG)tur(g.) (;) o(g)mnis(g) ho(gh)mo(g.) (,) qui(g) ti(h_g/h!iwj)met(ghf) Dó(f!h'j)mi(j)num.(jijHG.ixjjvH'GhiGF.) (,) (iyh./jh/ig/hhg.) (::) 
<sp>V/</sp>. Be(d)ne(d)dí(d!ff//fffd//f_!h_f_g_)cat(f) ti(fghhg)bi(g.) (,) Dó(gh)mi(g)nus(g) ex(gh) Si(fg)on :(gv.fh/ji/jkhhg/hg/jjh/jggf.0) (:) et(fh) ví(hgh)de(fg)as(g) bo(gh)na(g.) (,) Je(g)rú(gh/jij)sa(j.h!iwj)lem(jjjvIHivHGhg..) (;) ó(gh)mni(g)bus(g) di(g)é(h_g/h!iwj)bus(ghf) (,) vi(f!h'j)tae(j) tu(j)ae.(jijHG.ixjjvH'GhiGF.) (,) (iyh./jh/ig/hhg.) (::) 
<sp>V/</sp>. Et(fg) ví(g!jj)de(j)as(jj/kljj'jg) (,) (jj/kljj'jh//ijH'GF.g.h!iwjjv) (;) fí(jk'l)li(j_h)os(h_g) fi(hj)li(j)ó(ij'k)rum(ki) tu(kj)ó(j_kJ'//G)rum :(g_[uh:l]h) (,) (fh/ji/jkhhg/hg/jjh/jggf.0) <clear>*(:) pax(h_g/h!iwj) su(gh)per(g_[oh:h]f) Is(f!h'j)ra(j)el.(jijHGg'g/hggfg.) (,) (jjjkvJ'IH'hg/hjI'HG'ghf.1) (,) (h!iw!jvIH'ihhg.) (::)` }
    ]
  },
  {
    ancre: 'propre-votive-epoux-offertoire',
    titre: 'Messe votive pour les époux, offertoire, mode II',
    origine: { type: 'gregobase', numero: 967, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-967.gabc' },
    entete: String.raw`name: In te speravi;
office-part: Offertorium;
mode: 2;
annotation: Offert.;
annotation: 2.;
book: Graduale Romanum, 1961 & Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`IN(c) te(ef'g) spe(f)rá(h.f!gwh/i_[oh:h]h)vi,(hhhvGEf!gw!hvGF') (,) * Dó(f)mi(f!gwhgh)ne :(gf..) (:) di(fh)xi :(hhh/i_[uh:l]j) (,) Tu(hiH'F) es(f.) De(f!gw!hvGF)us(ef) me(f!gwh/ihhgh)us,(hg..) (:) in(hh) má(hi/jij)ni(h)bus(hhvGF) tu(hh/i_[oh:h]h)is(h.) (;) tém(h_f/hhvF'E//f!hhh)po(f_e)ra(egf) me(f_[oh:h]g_[oh:h]f_[oh:h])a.(f.) (::) <i>T. P.</i> Al(fg)le(e/hhhhiH//E'//f/hhh_f/hihi)lú(f_[oh:h]g_[oh:h]f_[oh:h]){ia}.(f.) (::)` }
    ]
  },
  {
    ancre: 'propre-votive-epoux-communion',
    titre: 'Messe votive pour les époux, communion, mode VI',
    origine: { type: 'gregobase', numero: 490, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-490.gabc' },
    entete: String.raw`name: Ecce sic benedicetur;
office-part: Communio;
mode: 6;
annotation: Comm.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`EC(f)ce(ef) sic(de) be(dc)ne(fg)di(f)cé(gh)tur(h.) (,) * o(hj)mnis(hg) ho(f!gwhg)mo(h.) (;) qui(h) ti(h!iwj)met(hg/h_g) Dó(f)mi(fg!hvGF'g)num :(gf..) (:) et(f) ví(f.0h!iwjjk)de(j)as(j.) (,) fí(jk)li(j)os(j) fi(ji)li(h)ó(ij'k)rum(j) tu(h)ó(fg!hvGF'g)rum :(gf..) (:) pax(ffeg) su(g)per(ixgh!jvHG'hw!ivHG') Is(f)ra(fg!hvGF'g)el.(gf..) (::) <i>T. P.</i> Al(fg)le(f)lú(fg!hvGF'g){ia}.(gf..) (::)` }
    ]
  },

  /* ---------------- Commémoraison de tous les fidèles défunts, première messe ---------------- */
  {
    ancre: 'propre-11-02-defunts-1-introit',
    titre: 'Commémoraison de tous les fidèles défunts, première messe, introït, mode VI',
    origine: { type: 'gregobase', numero: 766, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-766.gabc' },
    entete: String.raw`name: Requiem (Intr.);
office-part: Introitus;
mode: 6;
annotation: Intr.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`RE(ffg)qui(f)em(f) *() ae(fg'h)tér(hggfg)nam(gf..) (;) do(fg'h)na(hg) e(h)is(ixhjHG'hw!ivHG') Dó(f)mi(fg!hvGF'g)ne :(gf..) (:) et(hg~) lux(hvGF') per(h)pé(gh)tu(gf)a(f.) (;) lú(hg)ce(h)at(ixhjHG'hw!ivHG) e(fg!hvGF'g)is.(gf..) (::) <i>Ps.</i> Te(fg) de(gf)cet(gh) hy(h)mnus(h) De(h)us(h) in(h) Si(g)on,(h.) (;) et(f) ti(g)bi(h) red(h)dé(h)tur(h) vo(h)tum(h) in(h) Je(g)rú(ixi)sa(g)lem :(h.) *(:) ex(f)áu(gh~)di(h) o(h)ra(h)ti(h)ó(h)nem(h) me(h)am,(h.) (;) ad(h) te(h) o(h)mnis(h) ca(f)ro(gh) vé(g)ni(f)et.(f.) (::) Ré(ffg)qui(f)em.(f) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-1-graduel',
    titre: 'Commémoraison de tous les fidèles défunts, première messe, graduel, mode II',
    origine: { type: 'gregobase', numero: 1261, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1261.gabc' },
    entete: String.raw`name: Requiem (Grad.);
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`RE(egf)qui(f)em(f.) *() ae(f)tér(hfghvF'Ege/fg)nam(f.) (;) do(hf/hi'j)na(hvGF') e(f)is(gxfegvFE.) (,) Dó(e[ll:1]d/fef)mi(fef)ne :(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) et(hh) lux(h) per(h)pé(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF')tu(f)a(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) lú(de'fhvGF'g)ce(e)at(f) e(hf/h_i)is.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::) <sp>V/</sp>. In(f) me(h)mó(hi)ri(i)a(i) ae(ij)tér(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)na(ji..) (:) e(i!jw!kvJI'jw!kvJI)rit(ij) ju(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)stus :(f.) (:) ab(hh) au(h)di(h)ti(h)ó(h)ne(hi) ma(ivH'GE//fhGEfh..)(,)(gi!jvHF)la(fhF'Efhhf//hvvGF'/!hee[ll:1]d.0) <clear>*(:) non(de'fhvGF'g) ti(ef)mé(hf/h_i)bit.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-1-trait',
    titre: 'Commémoraison de tous les fidèles défunts, première messe, trait, mode VIII',
    origine: { type: 'gregobase', numero: 338, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-338.gabc' },
    entete: String.raw`name: Absolve;
office-part: Tractus;
mode: 8;
annotation: Tract.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AB(g)sól(g/hih)ve,(g/hhg.) (,) ~~~* Dó(gjjk)mi(h)ne,(gf/ghhg.) (;) á(gj)ni(j)mas(j) ó(j)mni(j)um(j) fi(j)dé(hj)li(j)um(j.) (,) de(j)fun(j)ctó(ik/ljjh)rum(jhhg/hg/jjh/jggf.0) (:) ab(f) o(hj)mni(igh) vín(gf/gh)cu(g)lo(g.) (,) de(g)li(gh/jij)ctó(j.h!iwj)rum.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) grá(gj)ti(j)a(j) tu(j)a(j.) (,) il(j)lis(j) suc(j)cur(j)rén(ik/ljjh)te,(jhhg/hg/jjh/jggf.0) (:) me(f)re(f)án(hj)tur(igh) e(gf)vá(gh)de(g)re(g.) (,) ju(g)dí(gh)ci(g)um(g) ul(g)ti(gh/jij)ó(j.h!iwj)nis.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) lu(gj)cis(j) ae(j)tér(ik/ljjh)nae(jhhg/!hg/!jjh/!jggf.0) (:) be(g)a(g)ti(g)tú(h_g/h!iwj)di(ghG'F)ne(f.) *(,) pér(f.0h!iwj'!kv)fru(j)i.(jijHGg'g/hggfg.) (,) (jjjkvJ'IH'/!hg/hjI'HG'ghf.1) (,) (h!iw!jvIH'ihhg.) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-1-sequence',
    titre: 'Commémoraison de tous les fidèles défunts, première messe, séquence, mode I',
    origine: { type: 'gregobase', numero: 1198, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1198.gabc' },
    entete: String.raw`name: Dies irae;
office-part: Sequentia;
mode: 1;
annotation: Seq.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DI(f)es(e) i(f)rae,(d) di(e)es(c) il(d)la,(d.) (;) Sol(f)vet(fg) sae(fe)clum(dc) in(e) fa(f)víl(e)la :(d.) (;) Te(a)ste(cd) Da(d)vid(dc) cum(e) Si(f)býl(e)la.(d.) (::) 
Quan(f)tus(e) tre(f)mor(d) est(e) fu(c)tú(d)rus,(d.) (;) Quan(f)do(fg) ju(fe)dex(dc) est(e) ven(f)tú(e)rus,(d.) (;) Cun(a)cta(cd) stri(d)cte(dc) dis(e)cus(f)sú(e)rus!(d.) (::) 
Tu(h)ba(j) mi(j)rum(igh) spar(hvGF)gens(g) so(h)num(hd..) (;) Per(f) se(e)púl(f)cra(d) re(e)gi(c)ó(d)num,(d.) (;) Co(f)get(gh) o(hvGF)mnes(evDC) an(e)te(f) thro(e)num.(d.) (::) 
Mors(h) stu(j)pé(j)bit(igh) et(hvGF) na(g)tú(h)ra,(hd..) (;) Cum(f) re(e)súr(f)get(d) cre(e)a(c)tú(d)ra,(d.) (;) Ju(f)di(gh)cán(hvGF)ti(evDC) re(e)spon(f)sú(e)ra.(d.) (::) 
Li(h)ber(gf) scri(g)ptus(h_d) pro(dc)fe(a)ré(cd)tur,(d.) (;) In(fe) quo(d) to(c)tum(a) con(c)ti(d)né(f)tur,(ecd.) (;) Un(h)de(f) mun(g)dus(d) ju(c)di(d)cé(f)tur.(ecd.) (::) 
Ju(h)dex(gf) er(g)go(h_d) cum(dc) se(a)dé(cd)bit,(d.) (;) Quid(fe)quid(d) la(c)tet(a) ap(c)pa(d)ré(f)bit :(ecd.) (;) Nil(h) in(f)úl(g)tum(d) re(c)ma(d)né(f)bit.(ecd.) (::) 
Quid(f) sum(e) mi(f)ser(d) tunc(e) di(c)ctú(d)rus?(d.) (;) Quem(f) pa(fg)tró(fe)num(dc) ro(e)ga(f)tú(e)rus?(d.) (;) Cum(a) vix(cd) ju(d)stus(dc) sit(e) se(f)cú(e)rus.(d.) (::) 
Rex(f) tre(e)mén(f)dae(d) ma(e)je(c)stá(d)tis,(d.) (;) Qui(f) sal(fg)ván(fe)dos(dc) sal(e)vas(f) gra(e)tis,(d.) (;) Sal(a)va(cd) me,(d) fons(dc) pi(e)e(f)tá(e)tis.(d.) (::) 
Re(h)cor(j)dá(j)re(igh) Je(hvGF)su(g) pi(h)e,(hd..) (;) Quod(f) sum(e) cau(f)sa(d) tu(e)ae(c) vi(d)ae :(d.) (;) Ne(f) me(gh) per(hvGF)das(evDC) il(e)la(f) di(e)e.(d.) (::) 
Quae(h)rens(j) me,(j) se(igh)dí(hvGF)sti(g) las(h)sus :(hd..) (;) Red(f)e(e)mí(f)sti(d) cru(e)cem(c) pas(d)sus :(d.) (;) Tan(f)tus(gh) la(hvGF)bor(evDC) non(e) sit(f) cas(e)sus.(d.) (::) 
Ju(h)ste(gf) ju(g)dex(h_d) ul(dc)ti(a)ó(cd)nis,(d.) (;) Do(fe)num(d) fac(c) re(a)mis(c)si(d)ó(f)nis,(ecd.) (;) An(h)te(f) di(g)em(d) ra(c)ti(d)ó(f)nis.(ecd.) (::) 
In(h)ge(gf)mí(g)sco,(h_d) tam(dc)quam(a) re(cd)us :(d.) (;) Cul(fe)pa(d) ru(c)bet(a) vul(c)tus(d) me(f)us :(ecd.) (;) Sup(h)pli(f)cán(g)ti(d) par(c)ce(d) De(f)us.(ecd.) (::) 
Qui(f) Ma(e)rí(f)am(d) ab(e)sol(c)ví(d)sti,(d.) (;) Et(f) la(fg)tró(fe)nem(dc) ex(e)au(f)dí(e)sti,(d.) (;) Mi(a)hi(cd) quo(d)que(dc) spem(e) de(f)dí(e)sti.(d.) (::) 
Pre(f)ces(e) me(f)ae(d) non(e) sunt(c) di(d)gnae :(d.) (;) Sed(f) tu(fg) bo(fe)nus(dc) fac(e) be(f)ní(e)gne,(d.) (;) Ne(a) per(cd)én(d)ni(dc) cre(e)mer(f) i(e)gne.(d.) (::) 
In(h)ter(j) o(j)ves(igh) lo(hvGF)cum(g) prae(h)sta,(hd..) (;) Et(f) ab(e) hae(f)dis(d) me(e) se(c)qué(d)stra,(d.) (;) Stá(f)tu(gh)ens(hvGF) in(evDC) par(e)te(f) dex(e)tra.(d.) (::) 
Con(h)fu(j)tá(j)tis(igh) ma(hvGF)le(g)dí(h)ctis,(hd..) (;) Flam(f)mis(e) á(f)cri(d)bus(e) ad(c)dí(d)ctis :(d.) (;) Vo(f)ca(gh) me(hvGF) cum(evDC) be(e)ne(f)dí(e)ctis.(d.) (::) 
O(h)ro(gf) sup(g)plex(h_d) et(dc) ac(a)clí(cd)nis,(d.) (;) Cor(fe) con(d)trí(c)tum(a) qua(c)si(d) ci(f)nis :(ecd.) (;) Ge(h)re(f) cu(g)ram(d) me(c)i(d) fi(f)nis.(ecd.) (::) 
La(d)cri(h)mó(ixhi)sa(h) di(g)es(fe) il(g)la,(h.) (;) Qua(f) re(e)súr(g)get(h.) ex(dfED'C) fa(f)víl(e)la,(d.) (::) 
Ju(h)di(j)cán(k)dus(jvIH) ho(hvGF)mo(g) re(h)us :(hd..) (;) Hu(f)ic(e) er(g)go(h.) par(dfED'C)ce(f) De(e)us.(d.) (::) 
Pi(h)e(g) Je(f)su(e) Dó(g)mi(g)ne,(h.) (;) do(f)na(e) e(g)is(ede) ré(f)qui(e)em.(d.) (::) 
A(ce!fvED)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-1-offertoire',
    titre: 'Commémoraison de tous les fidèles défunts, première messe, offertoire, mode II',
    origine: { type: 'gregobase', numero: 1199, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1199.gabc' },
    entete: String.raw`name: Domine Jesu Christe (Off.);
office-part: Offertorium;
mode: 2;
annotation: Offert.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`DO(f)mi(ef)ne(f) Je(f)su(fe) Chri(f)ste,(fhffe.) (,) * Rex(hv.ghi) gló(gfh./ghf/gf)ri(ef)ae,(fhffe.) (;) lí(g)be(ef)ra(f) á(fg)ni(f)mas(f.) (,) ó(fg~)mni(f)um(f) fi(g)dé(gfh)li(fge)um(e) de(efh)fun(gh)ctó(f_[oh:h]g_[oh:h]f_[oh:h])rum(f.) (;) de(f) poe(ef)nis(f) in(f)fér(f!gwh_f)ni,(f.) (,) et(g) de(e) pro(f)fún(h)do(g) la(f_[oh:h]g_[oh:h]f_[oh:h])cu :(f.) (:) lí(g)be(e)ra(f) e(h)as(hg) de(f) o(g)re(f) le(i)ó(ivvHF'E)nis,(f!gwhg.) (;) ne(e) ab(f)sór(h)be(g)at(f) e(g)as(f.) tár(ghf)ta(ef)rus,(f.) (;) ne(f) ca(f)dant(ec~) in(e) ob(fg)scú(g.f!gwh_f)rum :(f.) (:) sed(f.g!hwi) sí(hg~)gni(fg)fer(g.) san(gf~)ctus(f!gwhg) Mí(fgf)cha(ef)el(f.) (;) re(f)prae(f)sén(hg~)tet(hi) e(ivvHF'E)as(fg..) (,) in(eg~) lu(g.f!gwh)cem(gf~) san(eg/hf~)ctam :(f.) (:) *~Quam(f) o(f)lim(ec~) A(e)bra(fg)hae(gf) pro(h)mi(hg)sí(fg)sti,(ffe.) (;) et(hi) sé(gf//hiHF'fe.//fhg/hig)(,)(fhg)mi(fge)ni(e_[oh:h]c) e(e!fwg/hf~)jus.(f.) (::) 

<sp>V/</sp>.~Hó(e)sti(fh)as(hhg) et(fe~) pre(fh)ces(hhg.) (,) ti(e)bi(fh) Dó(h)mi(fgF'E)ne(e.) (,) lau(gf~)dis(gh) of(gf)fé(e)ri(ef)mus :(f.) (:) tu(f.g!hwi) sús(hg)ci(fg)pe(g.) (,) pro(f) a(f)ni(e)má(fh)bus(ghg) il(f.)lis,(f.) (;) qua(ih)rum(iji') hó(h)di(gh)e(f.) (,) me(f)mó(fe)ri(f)am(hg) fá(fg)ci(fe)mus :(e.) (:) fac(fg) e(e)as,(ec) Dó(e)mi(ef)ne,(f.) (,) de(h) mor(gff)te(e) trans(ghi~)í(iih)re(gf) ad(ghg) vi(f.)tam.(f.) (::)

*~Quam(f) o(f)lim.(ec~) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-1-communion',
    titre: 'Commémoraison de tous les fidèles défunts, première messe, communion, mode VIII',
    origine: { type: 'gregobase', numero: 241, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-241.gabc' },
    entete: String.raw`name: Lux aeterna;
office-part: Communio;
mode: 8;
annotation: Comm.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`LUX(h) ae(gf)tér(gh)na(g.) (,) * lú(h)ce(j)at(i) e(j)is,(h) Dó(g)mi(fg)ne :(g.) (:) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::) <sp>V/</sp>. Ré(g)qui(h)em(j) ae(j)tér(j)nam(j) do(j)na(j) e(j)is(k) Dó(k)mi(j)ne,(j.) (;) et(h) lux(j) per(j)pé(j)tu(j)a(j) lú(j)ce(i)at(j) e(h)is.(g.) (::) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::)` }
    ]
  },

  /* ---------------- Commémoraison de tous les fidèles défunts, deuxième messe ---------------- */
  {
    ancre: 'propre-11-02-defunts-2-introit',
    titre: 'Commémoraison de tous les fidèles défunts, deuxième messe, introït, mode VI',
    origine: { type: 'gregobase', numero: 766, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-766.gabc' },
    entete: String.raw`name: Requiem (Intr.);
office-part: Introitus;
mode: 6;
annotation: Intr.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`RE(ffg)qui(f)em(f) *() ae(fg'h)tér(hggfg)nam(gf..) (;) do(fg'h)na(hg) e(h)is(ixhjHG'hw!ivHG') Dó(f)mi(fg!hvGF'g)ne :(gf..) (:) et(hg~) lux(hvGF') per(h)pé(gh)tu(gf)a(f.) (;) lú(hg)ce(h)at(ixhjHG'hw!ivHG) e(fg!hvGF'g)is.(gf..) (::) <i>Ps.</i> Te(fg) de(gf)cet(gh) hy(h)mnus(h) De(h)us(h) in(h) Si(g)on,(h.) (;) et(f) ti(g)bi(h) red(h)dé(h)tur(h) vo(h)tum(h) in(h) Je(g)rú(ixi)sa(g)lem :(h.) *(:) ex(f)áu(gh~)di(h) o(h)ra(h)ti(h)ó(h)nem(h) me(h)am,(h.) (;) ad(h) te(h) o(h)mnis(h) ca(f)ro(gh) vé(g)ni(f)et.(f.) (::) Ré(ffg)qui(f)em.(f) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-2-graduel',
    titre: 'Commémoraison de tous les fidèles défunts, deuxième messe, graduel, mode II',
    origine: { type: 'gregobase', numero: 1261, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1261.gabc' },
    entete: String.raw`name: Requiem (Grad.);
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`RE(egf)qui(f)em(f.) *() ae(f)tér(hfghvF'Ege/fg)nam(f.) (;) do(hf/hi'j)na(hvGF') e(f)is(gxfegvFE.) (,) Dó(e[ll:1]d/fef)mi(fef)ne :(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) et(hh) lux(h) per(h)pé(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF')tu(f)a(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) lú(de'fhvGF'g)ce(e)at(f) e(hf/h_i)is.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::) <sp>V/</sp>. In(f) me(h)mó(hi)ri(i)a(i) ae(ij)tér(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)na(ji..) (:) e(i!jw!kvJI'jw!kvJI)rit(ij) ju(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)stus :(f.) (:) ab(hh) au(h)di(h)ti(h)ó(h)ne(hi) ma(ivH'GE//fhGEfh..)(,)(gi!jvHF)la(fhF'Efhhf//hvvGF'/!hee[ll:1]d.0) <clear>*(:) non(de'fhvGF'g) ti(ef)mé(hf/h_i)bit.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-2-trait',
    titre: 'Commémoraison de tous les fidèles défunts, deuxième messe, trait, mode VIII',
    origine: { type: 'gregobase', numero: 338, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-338.gabc' },
    entete: String.raw`name: Absolve;
office-part: Tractus;
mode: 8;
annotation: Tract.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AB(g)sól(g/hih)ve,(g/hhg.) (,) ~~~* Dó(gjjk)mi(h)ne,(gf/ghhg.) (;) á(gj)ni(j)mas(j) ó(j)mni(j)um(j) fi(j)dé(hj)li(j)um(j.) (,) de(j)fun(j)ctó(ik/ljjh)rum(jhhg/hg/jjh/jggf.0) (:) ab(f) o(hj)mni(igh) vín(gf/gh)cu(g)lo(g.) (,) de(g)li(gh/jij)ctó(j.h!iwj)rum.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) grá(gj)ti(j)a(j) tu(j)a(j.) (,) il(j)lis(j) suc(j)cur(j)rén(ik/ljjh)te,(jhhg/hg/jjh/jggf.0) (:) me(f)re(f)án(hj)tur(igh) e(gf)vá(gh)de(g)re(g.) (,) ju(g)dí(gh)ci(g)um(g) ul(g)ti(gh/jij)ó(j.h!iwj)nis.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) lu(gj)cis(j) ae(j)tér(ik/ljjh)nae(jhhg/!hg/!jjh/!jggf.0) (:) be(g)a(g)ti(g)tú(h_g/h!iwj)di(ghG'F)ne(f.) *(,) pér(f.0h!iwj'!kv)fru(j)i.(jijHGg'g/hggfg.) (,) (jjjkvJ'IH'/!hg/hjI'HG'ghf.1) (,) (h!iw!jvIH'ihhg.) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-2-sequence',
    titre: 'Commémoraison de tous les fidèles défunts, deuxième messe, séquence, mode I',
    origine: { type: 'gregobase', numero: 1198, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1198.gabc' },
    entete: String.raw`name: Dies irae;
office-part: Sequentia;
mode: 1;
annotation: Seq.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DI(f)es(e) i(f)rae,(d) di(e)es(c) il(d)la,(d.) (;) Sol(f)vet(fg) sae(fe)clum(dc) in(e) fa(f)víl(e)la :(d.) (;) Te(a)ste(cd) Da(d)vid(dc) cum(e) Si(f)býl(e)la.(d.) (::) 
Quan(f)tus(e) tre(f)mor(d) est(e) fu(c)tú(d)rus,(d.) (;) Quan(f)do(fg) ju(fe)dex(dc) est(e) ven(f)tú(e)rus,(d.) (;) Cun(a)cta(cd) stri(d)cte(dc) dis(e)cus(f)sú(e)rus!(d.) (::) 
Tu(h)ba(j) mi(j)rum(igh) spar(hvGF)gens(g) so(h)num(hd..) (;) Per(f) se(e)púl(f)cra(d) re(e)gi(c)ó(d)num,(d.) (;) Co(f)get(gh) o(hvGF)mnes(evDC) an(e)te(f) thro(e)num.(d.) (::) 
Mors(h) stu(j)pé(j)bit(igh) et(hvGF) na(g)tú(h)ra,(hd..) (;) Cum(f) re(e)súr(f)get(d) cre(e)a(c)tú(d)ra,(d.) (;) Ju(f)di(gh)cán(hvGF)ti(evDC) re(e)spon(f)sú(e)ra.(d.) (::) 
Li(h)ber(gf) scri(g)ptus(h_d) pro(dc)fe(a)ré(cd)tur,(d.) (;) In(fe) quo(d) to(c)tum(a) con(c)ti(d)né(f)tur,(ecd.) (;) Un(h)de(f) mun(g)dus(d) ju(c)di(d)cé(f)tur.(ecd.) (::) 
Ju(h)dex(gf) er(g)go(h_d) cum(dc) se(a)dé(cd)bit,(d.) (;) Quid(fe)quid(d) la(c)tet(a) ap(c)pa(d)ré(f)bit :(ecd.) (;) Nil(h) in(f)úl(g)tum(d) re(c)ma(d)né(f)bit.(ecd.) (::) 
Quid(f) sum(e) mi(f)ser(d) tunc(e) di(c)ctú(d)rus?(d.) (;) Quem(f) pa(fg)tró(fe)num(dc) ro(e)ga(f)tú(e)rus?(d.) (;) Cum(a) vix(cd) ju(d)stus(dc) sit(e) se(f)cú(e)rus.(d.) (::) 
Rex(f) tre(e)mén(f)dae(d) ma(e)je(c)stá(d)tis,(d.) (;) Qui(f) sal(fg)ván(fe)dos(dc) sal(e)vas(f) gra(e)tis,(d.) (;) Sal(a)va(cd) me,(d) fons(dc) pi(e)e(f)tá(e)tis.(d.) (::) 
Re(h)cor(j)dá(j)re(igh) Je(hvGF)su(g) pi(h)e,(hd..) (;) Quod(f) sum(e) cau(f)sa(d) tu(e)ae(c) vi(d)ae :(d.) (;) Ne(f) me(gh) per(hvGF)das(evDC) il(e)la(f) di(e)e.(d.) (::) 
Quae(h)rens(j) me,(j) se(igh)dí(hvGF)sti(g) las(h)sus :(hd..) (;) Red(f)e(e)mí(f)sti(d) cru(e)cem(c) pas(d)sus :(d.) (;) Tan(f)tus(gh) la(hvGF)bor(evDC) non(e) sit(f) cas(e)sus.(d.) (::) 
Ju(h)ste(gf) ju(g)dex(h_d) ul(dc)ti(a)ó(cd)nis,(d.) (;) Do(fe)num(d) fac(c) re(a)mis(c)si(d)ó(f)nis,(ecd.) (;) An(h)te(f) di(g)em(d) ra(c)ti(d)ó(f)nis.(ecd.) (::) 
In(h)ge(gf)mí(g)sco,(h_d) tam(dc)quam(a) re(cd)us :(d.) (;) Cul(fe)pa(d) ru(c)bet(a) vul(c)tus(d) me(f)us :(ecd.) (;) Sup(h)pli(f)cán(g)ti(d) par(c)ce(d) De(f)us.(ecd.) (::) 
Qui(f) Ma(e)rí(f)am(d) ab(e)sol(c)ví(d)sti,(d.) (;) Et(f) la(fg)tró(fe)nem(dc) ex(e)au(f)dí(e)sti,(d.) (;) Mi(a)hi(cd) quo(d)que(dc) spem(e) de(f)dí(e)sti.(d.) (::) 
Pre(f)ces(e) me(f)ae(d) non(e) sunt(c) di(d)gnae :(d.) (;) Sed(f) tu(fg) bo(fe)nus(dc) fac(e) be(f)ní(e)gne,(d.) (;) Ne(a) per(cd)én(d)ni(dc) cre(e)mer(f) i(e)gne.(d.) (::) 
In(h)ter(j) o(j)ves(igh) lo(hvGF)cum(g) prae(h)sta,(hd..) (;) Et(f) ab(e) hae(f)dis(d) me(e) se(c)qué(d)stra,(d.) (;) Stá(f)tu(gh)ens(hvGF) in(evDC) par(e)te(f) dex(e)tra.(d.) (::) 
Con(h)fu(j)tá(j)tis(igh) ma(hvGF)le(g)dí(h)ctis,(hd..) (;) Flam(f)mis(e) á(f)cri(d)bus(e) ad(c)dí(d)ctis :(d.) (;) Vo(f)ca(gh) me(hvGF) cum(evDC) be(e)ne(f)dí(e)ctis.(d.) (::) 
O(h)ro(gf) sup(g)plex(h_d) et(dc) ac(a)clí(cd)nis,(d.) (;) Cor(fe) con(d)trí(c)tum(a) qua(c)si(d) ci(f)nis :(ecd.) (;) Ge(h)re(f) cu(g)ram(d) me(c)i(d) fi(f)nis.(ecd.) (::) 
La(d)cri(h)mó(ixhi)sa(h) di(g)es(fe) il(g)la,(h.) (;) Qua(f) re(e)súr(g)get(h.) ex(dfED'C) fa(f)víl(e)la,(d.) (::) 
Ju(h)di(j)cán(k)dus(jvIH) ho(hvGF)mo(g) re(h)us :(hd..) (;) Hu(f)ic(e) er(g)go(h.) par(dfED'C)ce(f) De(e)us.(d.) (::) 
Pi(h)e(g) Je(f)su(e) Dó(g)mi(g)ne,(h.) (;) do(f)na(e) e(g)is(ede) ré(f)qui(e)em.(d.) (::) 
A(ce!fvED)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-2-offertoire',
    titre: 'Commémoraison de tous les fidèles défunts, deuxième messe, offertoire, mode II',
    origine: { type: 'gregobase', numero: 1199, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1199.gabc' },
    entete: String.raw`name: Domine Jesu Christe (Off.);
office-part: Offertorium;
mode: 2;
annotation: Offert.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`DO(f)mi(ef)ne(f) Je(f)su(fe) Chri(f)ste,(fhffe.) (,) * Rex(hv.ghi) gló(gfh./ghf/gf)ri(ef)ae,(fhffe.) (;) lí(g)be(ef)ra(f) á(fg)ni(f)mas(f.) (,) ó(fg~)mni(f)um(f) fi(g)dé(gfh)li(fge)um(e) de(efh)fun(gh)ctó(f_[oh:h]g_[oh:h]f_[oh:h])rum(f.) (;) de(f) poe(ef)nis(f) in(f)fér(f!gwh_f)ni,(f.) (,) et(g) de(e) pro(f)fún(h)do(g) la(f_[oh:h]g_[oh:h]f_[oh:h])cu :(f.) (:) lí(g)be(e)ra(f) e(h)as(hg) de(f) o(g)re(f) le(i)ó(ivvHF'E)nis,(f!gwhg.) (;) ne(e) ab(f)sór(h)be(g)at(f) e(g)as(f.) tár(ghf)ta(ef)rus,(f.) (;) ne(f) ca(f)dant(ec~) in(e) ob(fg)scú(g.f!gwh_f)rum :(f.) (:) sed(f.g!hwi) sí(hg~)gni(fg)fer(g.) san(gf~)ctus(f!gwhg) Mí(fgf)cha(ef)el(f.) (;) re(f)prae(f)sén(hg~)tet(hi) e(ivvHF'E)as(fg..) (,) in(eg~) lu(g.f!gwh)cem(gf~) san(eg/hf~)ctam :(f.) (:) *~Quam(f) o(f)lim(ec~) A(e)bra(fg)hae(gf) pro(h)mi(hg)sí(fg)sti,(ffe.) (;) et(hi) sé(gf//hiHF'fe.//fhg/hig)(,)(fhg)mi(fge)ni(e_[oh:h]c) e(e!fwg/hf~)jus.(f.) (::) 

<sp>V/</sp>.~Hó(e)sti(fh)as(hhg) et(fe~) pre(fh)ces(hhg.) (,) ti(e)bi(fh) Dó(h)mi(fgF'E)ne(e.) (,) lau(gf~)dis(gh) of(gf)fé(e)ri(ef)mus :(f.) (:) tu(f.g!hwi) sús(hg)ci(fg)pe(g.) (,) pro(f) a(f)ni(e)má(fh)bus(ghg) il(f.)lis,(f.) (;) qua(ih)rum(iji') hó(h)di(gh)e(f.) (,) me(f)mó(fe)ri(f)am(hg) fá(fg)ci(fe)mus :(e.) (:) fac(fg) e(e)as,(ec) Dó(e)mi(ef)ne,(f.) (,) de(h) mor(gff)te(e) trans(ghi~)í(iih)re(gf) ad(ghg) vi(f.)tam.(f.) (::)

*~Quam(f) o(f)lim.(ec~) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-2-communion',
    titre: 'Commémoraison de tous les fidèles défunts, deuxième messe, communion, mode VIII',
    origine: { type: 'gregobase', numero: 241, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-241.gabc' },
    entete: String.raw`name: Lux aeterna;
office-part: Communio;
mode: 8;
annotation: Comm.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`LUX(h) ae(gf)tér(gh)na(g.) (,) * lú(h)ce(j)at(i) e(j)is,(h) Dó(g)mi(fg)ne :(g.) (:) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::) <sp>V/</sp>. Ré(g)qui(h)em(j) ae(j)tér(j)nam(j) do(j)na(j) e(j)is(k) Dó(k)mi(j)ne,(j.) (;) et(h) lux(j) per(j)pé(j)tu(j)a(j) lú(j)ce(i)at(j) e(h)is.(g.) (::) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::)` }
    ]
  },

  /* ---------------- Commémoraison de tous les fidèles défunts, troisième messe ---------------- */
  {
    ancre: 'propre-11-02-defunts-3-introit',
    titre: 'Commémoraison de tous les fidèles défunts, troisième messe, introït, mode VI',
    origine: { type: 'gregobase', numero: 766, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-766.gabc' },
    entete: String.raw`name: Requiem (Intr.);
office-part: Introitus;
mode: 6;
annotation: Intr.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`RE(ffg)qui(f)em(f) *() ae(fg'h)tér(hggfg)nam(gf..) (;) do(fg'h)na(hg) e(h)is(ixhjHG'hw!ivHG') Dó(f)mi(fg!hvGF'g)ne :(gf..) (:) et(hg~) lux(hvGF') per(h)pé(gh)tu(gf)a(f.) (;) lú(hg)ce(h)at(ixhjHG'hw!ivHG) e(fg!hvGF'g)is.(gf..) (::) <i>Ps.</i> Te(fg) de(gf)cet(gh) hy(h)mnus(h) De(h)us(h) in(h) Si(g)on,(h.) (;) et(f) ti(g)bi(h) red(h)dé(h)tur(h) vo(h)tum(h) in(h) Je(g)rú(ixi)sa(g)lem :(h.) *(:) ex(f)áu(gh~)di(h) o(h)ra(h)ti(h)ó(h)nem(h) me(h)am,(h.) (;) ad(h) te(h) o(h)mnis(h) ca(f)ro(gh) vé(g)ni(f)et.(f.) (::) Ré(ffg)qui(f)em.(f) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-3-graduel',
    titre: 'Commémoraison de tous les fidèles défunts, troisième messe, graduel, mode II',
    origine: { type: 'gregobase', numero: 1261, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1261.gabc' },
    entete: String.raw`name: Requiem (Grad.);
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`RE(egf)qui(f)em(f.) *() ae(f)tér(hfghvF'Ege/fg)nam(f.) (;) do(hf/hi'j)na(hvGF') e(f)is(gxfegvFE.) (,) Dó(e[ll:1]d/fef)mi(fef)ne :(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) et(hh) lux(h) per(h)pé(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF')tu(f)a(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) lú(de'fhvGF'g)ce(e)at(f) e(hf/h_i)is.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::) <sp>V/</sp>. In(f) me(h)mó(hi)ri(i)a(i) ae(ij)tér(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)na(ji..) (:) e(i!jw!kvJI'jw!kvJI)rit(ij) ju(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)stus :(f.) (:) ab(hh) au(h)di(h)ti(h)ó(h)ne(hi) ma(ivH'GE//fhGEfh..)(,)(gi!jvHF)la(fhF'Efhhf//hvvGF'/!hee[ll:1]d.0) <clear>*(:) non(de'fhvGF'g) ti(ef)mé(hf/h_i)bit.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-3-trait',
    titre: 'Commémoraison de tous les fidèles défunts, troisième messe, trait, mode VIII',
    origine: { type: 'gregobase', numero: 338, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-338.gabc' },
    entete: String.raw`name: Absolve;
office-part: Tractus;
mode: 8;
annotation: Tract.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AB(g)sól(g/hih)ve,(g/hhg.) (,) ~~~* Dó(gjjk)mi(h)ne,(gf/ghhg.) (;) á(gj)ni(j)mas(j) ó(j)mni(j)um(j) fi(j)dé(hj)li(j)um(j.) (,) de(j)fun(j)ctó(ik/ljjh)rum(jhhg/hg/jjh/jggf.0) (:) ab(f) o(hj)mni(igh) vín(gf/gh)cu(g)lo(g.) (,) de(g)li(gh/jij)ctó(j.h!iwj)rum.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) grá(gj)ti(j)a(j) tu(j)a(j.) (,) il(j)lis(j) suc(j)cur(j)rén(ik/ljjh)te,(jhhg/hg/jjh/jggf.0) (:) me(f)re(f)án(hj)tur(igh) e(gf)vá(gh)de(g)re(g.) (,) ju(g)dí(gh)ci(g)um(g) ul(g)ti(gh/jij)ó(j.h!iwj)nis.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) lu(gj)cis(j) ae(j)tér(ik/ljjh)nae(jhhg/!hg/!jjh/!jggf.0) (:) be(g)a(g)ti(g)tú(h_g/h!iwj)di(ghG'F)ne(f.) *(,) pér(f.0h!iwj'!kv)fru(j)i.(jijHGg'g/hggfg.) (,) (jjjkvJ'IH'/!hg/hjI'HG'ghf.1) (,) (h!iw!jvIH'ihhg.) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-3-sequence',
    titre: 'Commémoraison de tous les fidèles défunts, troisième messe, séquence, mode I',
    origine: { type: 'gregobase', numero: 1198, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1198.gabc' },
    entete: String.raw`name: Dies irae;
office-part: Sequentia;
mode: 1;
annotation: Seq.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DI(f)es(e) i(f)rae,(d) di(e)es(c) il(d)la,(d.) (;) Sol(f)vet(fg) sae(fe)clum(dc) in(e) fa(f)víl(e)la :(d.) (;) Te(a)ste(cd) Da(d)vid(dc) cum(e) Si(f)býl(e)la.(d.) (::) 
Quan(f)tus(e) tre(f)mor(d) est(e) fu(c)tú(d)rus,(d.) (;) Quan(f)do(fg) ju(fe)dex(dc) est(e) ven(f)tú(e)rus,(d.) (;) Cun(a)cta(cd) stri(d)cte(dc) dis(e)cus(f)sú(e)rus!(d.) (::) 
Tu(h)ba(j) mi(j)rum(igh) spar(hvGF)gens(g) so(h)num(hd..) (;) Per(f) se(e)púl(f)cra(d) re(e)gi(c)ó(d)num,(d.) (;) Co(f)get(gh) o(hvGF)mnes(evDC) an(e)te(f) thro(e)num.(d.) (::) 
Mors(h) stu(j)pé(j)bit(igh) et(hvGF) na(g)tú(h)ra,(hd..) (;) Cum(f) re(e)súr(f)get(d) cre(e)a(c)tú(d)ra,(d.) (;) Ju(f)di(gh)cán(hvGF)ti(evDC) re(e)spon(f)sú(e)ra.(d.) (::) 
Li(h)ber(gf) scri(g)ptus(h_d) pro(dc)fe(a)ré(cd)tur,(d.) (;) In(fe) quo(d) to(c)tum(a) con(c)ti(d)né(f)tur,(ecd.) (;) Un(h)de(f) mun(g)dus(d) ju(c)di(d)cé(f)tur.(ecd.) (::) 
Ju(h)dex(gf) er(g)go(h_d) cum(dc) se(a)dé(cd)bit,(d.) (;) Quid(fe)quid(d) la(c)tet(a) ap(c)pa(d)ré(f)bit :(ecd.) (;) Nil(h) in(f)úl(g)tum(d) re(c)ma(d)né(f)bit.(ecd.) (::) 
Quid(f) sum(e) mi(f)ser(d) tunc(e) di(c)ctú(d)rus?(d.) (;) Quem(f) pa(fg)tró(fe)num(dc) ro(e)ga(f)tú(e)rus?(d.) (;) Cum(a) vix(cd) ju(d)stus(dc) sit(e) se(f)cú(e)rus.(d.) (::) 
Rex(f) tre(e)mén(f)dae(d) ma(e)je(c)stá(d)tis,(d.) (;) Qui(f) sal(fg)ván(fe)dos(dc) sal(e)vas(f) gra(e)tis,(d.) (;) Sal(a)va(cd) me,(d) fons(dc) pi(e)e(f)tá(e)tis.(d.) (::) 
Re(h)cor(j)dá(j)re(igh) Je(hvGF)su(g) pi(h)e,(hd..) (;) Quod(f) sum(e) cau(f)sa(d) tu(e)ae(c) vi(d)ae :(d.) (;) Ne(f) me(gh) per(hvGF)das(evDC) il(e)la(f) di(e)e.(d.) (::) 
Quae(h)rens(j) me,(j) se(igh)dí(hvGF)sti(g) las(h)sus :(hd..) (;) Red(f)e(e)mí(f)sti(d) cru(e)cem(c) pas(d)sus :(d.) (;) Tan(f)tus(gh) la(hvGF)bor(evDC) non(e) sit(f) cas(e)sus.(d.) (::) 
Ju(h)ste(gf) ju(g)dex(h_d) ul(dc)ti(a)ó(cd)nis,(d.) (;) Do(fe)num(d) fac(c) re(a)mis(c)si(d)ó(f)nis,(ecd.) (;) An(h)te(f) di(g)em(d) ra(c)ti(d)ó(f)nis.(ecd.) (::) 
In(h)ge(gf)mí(g)sco,(h_d) tam(dc)quam(a) re(cd)us :(d.) (;) Cul(fe)pa(d) ru(c)bet(a) vul(c)tus(d) me(f)us :(ecd.) (;) Sup(h)pli(f)cán(g)ti(d) par(c)ce(d) De(f)us.(ecd.) (::) 
Qui(f) Ma(e)rí(f)am(d) ab(e)sol(c)ví(d)sti,(d.) (;) Et(f) la(fg)tró(fe)nem(dc) ex(e)au(f)dí(e)sti,(d.) (;) Mi(a)hi(cd) quo(d)que(dc) spem(e) de(f)dí(e)sti.(d.) (::) 
Pre(f)ces(e) me(f)ae(d) non(e) sunt(c) di(d)gnae :(d.) (;) Sed(f) tu(fg) bo(fe)nus(dc) fac(e) be(f)ní(e)gne,(d.) (;) Ne(a) per(cd)én(d)ni(dc) cre(e)mer(f) i(e)gne.(d.) (::) 
In(h)ter(j) o(j)ves(igh) lo(hvGF)cum(g) prae(h)sta,(hd..) (;) Et(f) ab(e) hae(f)dis(d) me(e) se(c)qué(d)stra,(d.) (;) Stá(f)tu(gh)ens(hvGF) in(evDC) par(e)te(f) dex(e)tra.(d.) (::) 
Con(h)fu(j)tá(j)tis(igh) ma(hvGF)le(g)dí(h)ctis,(hd..) (;) Flam(f)mis(e) á(f)cri(d)bus(e) ad(c)dí(d)ctis :(d.) (;) Vo(f)ca(gh) me(hvGF) cum(evDC) be(e)ne(f)dí(e)ctis.(d.) (::) 
O(h)ro(gf) sup(g)plex(h_d) et(dc) ac(a)clí(cd)nis,(d.) (;) Cor(fe) con(d)trí(c)tum(a) qua(c)si(d) ci(f)nis :(ecd.) (;) Ge(h)re(f) cu(g)ram(d) me(c)i(d) fi(f)nis.(ecd.) (::) 
La(d)cri(h)mó(ixhi)sa(h) di(g)es(fe) il(g)la,(h.) (;) Qua(f) re(e)súr(g)get(h.) ex(dfED'C) fa(f)víl(e)la,(d.) (::) 
Ju(h)di(j)cán(k)dus(jvIH) ho(hvGF)mo(g) re(h)us :(hd..) (;) Hu(f)ic(e) er(g)go(h.) par(dfED'C)ce(f) De(e)us.(d.) (::) 
Pi(h)e(g) Je(f)su(e) Dó(g)mi(g)ne,(h.) (;) do(f)na(e) e(g)is(ede) ré(f)qui(e)em.(d.) (::) 
A(ce!fvED)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-3-offertoire',
    titre: 'Commémoraison de tous les fidèles défunts, troisième messe, offertoire, mode II',
    origine: { type: 'gregobase', numero: 1199, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1199.gabc' },
    entete: String.raw`name: Domine Jesu Christe (Off.);
office-part: Offertorium;
mode: 2;
annotation: Offert.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`DO(f)mi(ef)ne(f) Je(f)su(fe) Chri(f)ste,(fhffe.) (,) * Rex(hv.ghi) gló(gfh./ghf/gf)ri(ef)ae,(fhffe.) (;) lí(g)be(ef)ra(f) á(fg)ni(f)mas(f.) (,) ó(fg~)mni(f)um(f) fi(g)dé(gfh)li(fge)um(e) de(efh)fun(gh)ctó(f_[oh:h]g_[oh:h]f_[oh:h])rum(f.) (;) de(f) poe(ef)nis(f) in(f)fér(f!gwh_f)ni,(f.) (,) et(g) de(e) pro(f)fún(h)do(g) la(f_[oh:h]g_[oh:h]f_[oh:h])cu :(f.) (:) lí(g)be(e)ra(f) e(h)as(hg) de(f) o(g)re(f) le(i)ó(ivvHF'E)nis,(f!gwhg.) (;) ne(e) ab(f)sór(h)be(g)at(f) e(g)as(f.) tár(ghf)ta(ef)rus,(f.) (;) ne(f) ca(f)dant(ec~) in(e) ob(fg)scú(g.f!gwh_f)rum :(f.) (:) sed(f.g!hwi) sí(hg~)gni(fg)fer(g.) san(gf~)ctus(f!gwhg) Mí(fgf)cha(ef)el(f.) (;) re(f)prae(f)sén(hg~)tet(hi) e(ivvHF'E)as(fg..) (,) in(eg~) lu(g.f!gwh)cem(gf~) san(eg/hf~)ctam :(f.) (:) *~Quam(f) o(f)lim(ec~) A(e)bra(fg)hae(gf) pro(h)mi(hg)sí(fg)sti,(ffe.) (;) et(hi) sé(gf//hiHF'fe.//fhg/hig)(,)(fhg)mi(fge)ni(e_[oh:h]c) e(e!fwg/hf~)jus.(f.) (::) 

<sp>V/</sp>.~Hó(e)sti(fh)as(hhg) et(fe~) pre(fh)ces(hhg.) (,) ti(e)bi(fh) Dó(h)mi(fgF'E)ne(e.) (,) lau(gf~)dis(gh) of(gf)fé(e)ri(ef)mus :(f.) (:) tu(f.g!hwi) sús(hg)ci(fg)pe(g.) (,) pro(f) a(f)ni(e)má(fh)bus(ghg) il(f.)lis,(f.) (;) qua(ih)rum(iji') hó(h)di(gh)e(f.) (,) me(f)mó(fe)ri(f)am(hg) fá(fg)ci(fe)mus :(e.) (:) fac(fg) e(e)as,(ec) Dó(e)mi(ef)ne,(f.) (,) de(h) mor(gff)te(e) trans(ghi~)í(iih)re(gf) ad(ghg) vi(f.)tam.(f.) (::)

*~Quam(f) o(f)lim.(ec~) (::)` }
    ]
  },
  {
    ancre: 'propre-11-02-defunts-3-communion',
    titre: 'Commémoraison de tous les fidèles défunts, troisième messe, communion, mode VIII',
    origine: { type: 'gregobase', numero: 241, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-241.gabc' },
    entete: String.raw`name: Lux aeterna;
office-part: Communio;
mode: 8;
annotation: Comm.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`LUX(h) ae(gf)tér(gh)na(g.) (,) * lú(h)ce(j)at(i) e(j)is,(h) Dó(g)mi(fg)ne :(g.) (:) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::) <sp>V/</sp>. Ré(g)qui(h)em(j) ae(j)tér(j)nam(j) do(j)na(j) e(j)is(k) Dó(k)mi(j)ne,(j.) (;) et(h) lux(j) per(j)pé(j)tu(j)a(j) lú(j)ce(i)at(j) e(h)is.(g.) (::) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::)` }
    ]
  },

  /* ---------------- Messe des obsèques, ou du jour de la mort ---------------- */
  {
    ancre: 'propre-defunts-obseques-introit',
    titre: 'Messe des obsèques, ou du jour de la mort, introït, mode VI',
    origine: { type: 'gregobase', numero: 766, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-766.gabc' },
    entete: String.raw`name: Requiem (Intr.);
office-part: Introitus;
mode: 6;
annotation: Intr.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`RE(ffg)qui(f)em(f) *() ae(fg'h)tér(hggfg)nam(gf..) (;) do(fg'h)na(hg) e(h)is(ixhjHG'hw!ivHG') Dó(f)mi(fg!hvGF'g)ne :(gf..) (:) et(hg~) lux(hvGF') per(h)pé(gh)tu(gf)a(f.) (;) lú(hg)ce(h)at(ixhjHG'hw!ivHG) e(fg!hvGF'g)is.(gf..) (::) <i>Ps.</i> Te(fg) de(gf)cet(gh) hy(h)mnus(h) De(h)us(h) in(h) Si(g)on,(h.) (;) et(f) ti(g)bi(h) red(h)dé(h)tur(h) vo(h)tum(h) in(h) Je(g)rú(ixi)sa(g)lem :(h.) *(:) ex(f)áu(gh~)di(h) o(h)ra(h)ti(h)ó(h)nem(h) me(h)am,(h.) (;) ad(h) te(h) o(h)mnis(h) ca(f)ro(gh) vé(g)ni(f)et.(f.) (::) Ré(ffg)qui(f)em.(f) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-obseques-graduel',
    titre: 'Messe des obsèques, ou du jour de la mort, graduel, mode II',
    origine: { type: 'gregobase', numero: 1261, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1261.gabc' },
    entete: String.raw`name: Requiem (Grad.);
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`RE(egf)qui(f)em(f.) *() ae(f)tér(hfghvF'Ege/fg)nam(f.) (;) do(hf/hi'j)na(hvGF') e(f)is(gxfegvFE.) (,) Dó(e[ll:1]d/fef)mi(fef)ne :(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) et(hh) lux(h) per(h)pé(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF')tu(f)a(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) lú(de'fhvGF'g)ce(e)at(f) e(hf/h_i)is.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::) <sp>V/</sp>. In(f) me(h)mó(hi)ri(i)a(i) ae(ij)tér(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)na(ji..) (:) e(i!jw!kvJI'jw!kvJI)rit(ij) ju(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)stus :(f.) (:) ab(hh) au(h)di(h)ti(h)ó(h)ne(hi) ma(ivH'GE//fhGEfh..)(,)(gi!jvHF)la(fhF'Efhhf//hvvGF'/!hee[ll:1]d.0) <clear>*(:) non(de'fhvGF'g) ti(ef)mé(hf/h_i)bit.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-obseques-trait',
    titre: 'Messe des obsèques, ou du jour de la mort, trait, mode VIII',
    origine: { type: 'gregobase', numero: 338, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-338.gabc' },
    entete: String.raw`name: Absolve;
office-part: Tractus;
mode: 8;
annotation: Tract.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AB(g)sól(g/hih)ve,(g/hhg.) (,) ~~~* Dó(gjjk)mi(h)ne,(gf/ghhg.) (;) á(gj)ni(j)mas(j) ó(j)mni(j)um(j) fi(j)dé(hj)li(j)um(j.) (,) de(j)fun(j)ctó(ik/ljjh)rum(jhhg/hg/jjh/jggf.0) (:) ab(f) o(hj)mni(igh) vín(gf/gh)cu(g)lo(g.) (,) de(g)li(gh/jij)ctó(j.h!iwj)rum.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) grá(gj)ti(j)a(j) tu(j)a(j.) (,) il(j)lis(j) suc(j)cur(j)rén(ik/ljjh)te,(jhhg/hg/jjh/jggf.0) (:) me(f)re(f)án(hj)tur(igh) e(gf)vá(gh)de(g)re(g.) (,) ju(g)dí(gh)ci(g)um(g) ul(g)ti(gh/jij)ó(j.h!iwj)nis.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) lu(gj)cis(j) ae(j)tér(ik/ljjh)nae(jhhg/!hg/!jjh/!jggf.0) (:) be(g)a(g)ti(g)tú(h_g/h!iwj)di(ghG'F)ne(f.) *(,) pér(f.0h!iwj'!kv)fru(j)i.(jijHGg'g/hggfg.) (,) (jjjkvJ'IH'/!hg/hjI'HG'ghf.1) (,) (h!iw!jvIH'ihhg.) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-obseques-sequence',
    titre: 'Messe des obsèques, ou du jour de la mort, séquence, mode I',
    origine: { type: 'gregobase', numero: 1198, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1198.gabc' },
    entete: String.raw`name: Dies irae;
office-part: Sequentia;
mode: 1;
annotation: Seq.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DI(f)es(e) i(f)rae,(d) di(e)es(c) il(d)la,(d.) (;) Sol(f)vet(fg) sae(fe)clum(dc) in(e) fa(f)víl(e)la :(d.) (;) Te(a)ste(cd) Da(d)vid(dc) cum(e) Si(f)býl(e)la.(d.) (::) 
Quan(f)tus(e) tre(f)mor(d) est(e) fu(c)tú(d)rus,(d.) (;) Quan(f)do(fg) ju(fe)dex(dc) est(e) ven(f)tú(e)rus,(d.) (;) Cun(a)cta(cd) stri(d)cte(dc) dis(e)cus(f)sú(e)rus!(d.) (::) 
Tu(h)ba(j) mi(j)rum(igh) spar(hvGF)gens(g) so(h)num(hd..) (;) Per(f) se(e)púl(f)cra(d) re(e)gi(c)ó(d)num,(d.) (;) Co(f)get(gh) o(hvGF)mnes(evDC) an(e)te(f) thro(e)num.(d.) (::) 
Mors(h) stu(j)pé(j)bit(igh) et(hvGF) na(g)tú(h)ra,(hd..) (;) Cum(f) re(e)súr(f)get(d) cre(e)a(c)tú(d)ra,(d.) (;) Ju(f)di(gh)cán(hvGF)ti(evDC) re(e)spon(f)sú(e)ra.(d.) (::) 
Li(h)ber(gf) scri(g)ptus(h_d) pro(dc)fe(a)ré(cd)tur,(d.) (;) In(fe) quo(d) to(c)tum(a) con(c)ti(d)né(f)tur,(ecd.) (;) Un(h)de(f) mun(g)dus(d) ju(c)di(d)cé(f)tur.(ecd.) (::) 
Ju(h)dex(gf) er(g)go(h_d) cum(dc) se(a)dé(cd)bit,(d.) (;) Quid(fe)quid(d) la(c)tet(a) ap(c)pa(d)ré(f)bit :(ecd.) (;) Nil(h) in(f)úl(g)tum(d) re(c)ma(d)né(f)bit.(ecd.) (::) 
Quid(f) sum(e) mi(f)ser(d) tunc(e) di(c)ctú(d)rus?(d.) (;) Quem(f) pa(fg)tró(fe)num(dc) ro(e)ga(f)tú(e)rus?(d.) (;) Cum(a) vix(cd) ju(d)stus(dc) sit(e) se(f)cú(e)rus.(d.) (::) 
Rex(f) tre(e)mén(f)dae(d) ma(e)je(c)stá(d)tis,(d.) (;) Qui(f) sal(fg)ván(fe)dos(dc) sal(e)vas(f) gra(e)tis,(d.) (;) Sal(a)va(cd) me,(d) fons(dc) pi(e)e(f)tá(e)tis.(d.) (::) 
Re(h)cor(j)dá(j)re(igh) Je(hvGF)su(g) pi(h)e,(hd..) (;) Quod(f) sum(e) cau(f)sa(d) tu(e)ae(c) vi(d)ae :(d.) (;) Ne(f) me(gh) per(hvGF)das(evDC) il(e)la(f) di(e)e.(d.) (::) 
Quae(h)rens(j) me,(j) se(igh)dí(hvGF)sti(g) las(h)sus :(hd..) (;) Red(f)e(e)mí(f)sti(d) cru(e)cem(c) pas(d)sus :(d.) (;) Tan(f)tus(gh) la(hvGF)bor(evDC) non(e) sit(f) cas(e)sus.(d.) (::) 
Ju(h)ste(gf) ju(g)dex(h_d) ul(dc)ti(a)ó(cd)nis,(d.) (;) Do(fe)num(d) fac(c) re(a)mis(c)si(d)ó(f)nis,(ecd.) (;) An(h)te(f) di(g)em(d) ra(c)ti(d)ó(f)nis.(ecd.) (::) 
In(h)ge(gf)mí(g)sco,(h_d) tam(dc)quam(a) re(cd)us :(d.) (;) Cul(fe)pa(d) ru(c)bet(a) vul(c)tus(d) me(f)us :(ecd.) (;) Sup(h)pli(f)cán(g)ti(d) par(c)ce(d) De(f)us.(ecd.) (::) 
Qui(f) Ma(e)rí(f)am(d) ab(e)sol(c)ví(d)sti,(d.) (;) Et(f) la(fg)tró(fe)nem(dc) ex(e)au(f)dí(e)sti,(d.) (;) Mi(a)hi(cd) quo(d)que(dc) spem(e) de(f)dí(e)sti.(d.) (::) 
Pre(f)ces(e) me(f)ae(d) non(e) sunt(c) di(d)gnae :(d.) (;) Sed(f) tu(fg) bo(fe)nus(dc) fac(e) be(f)ní(e)gne,(d.) (;) Ne(a) per(cd)én(d)ni(dc) cre(e)mer(f) i(e)gne.(d.) (::) 
In(h)ter(j) o(j)ves(igh) lo(hvGF)cum(g) prae(h)sta,(hd..) (;) Et(f) ab(e) hae(f)dis(d) me(e) se(c)qué(d)stra,(d.) (;) Stá(f)tu(gh)ens(hvGF) in(evDC) par(e)te(f) dex(e)tra.(d.) (::) 
Con(h)fu(j)tá(j)tis(igh) ma(hvGF)le(g)dí(h)ctis,(hd..) (;) Flam(f)mis(e) á(f)cri(d)bus(e) ad(c)dí(d)ctis :(d.) (;) Vo(f)ca(gh) me(hvGF) cum(evDC) be(e)ne(f)dí(e)ctis.(d.) (::) 
O(h)ro(gf) sup(g)plex(h_d) et(dc) ac(a)clí(cd)nis,(d.) (;) Cor(fe) con(d)trí(c)tum(a) qua(c)si(d) ci(f)nis :(ecd.) (;) Ge(h)re(f) cu(g)ram(d) me(c)i(d) fi(f)nis.(ecd.) (::) 
La(d)cri(h)mó(ixhi)sa(h) di(g)es(fe) il(g)la,(h.) (;) Qua(f) re(e)súr(g)get(h.) ex(dfED'C) fa(f)víl(e)la,(d.) (::) 
Ju(h)di(j)cán(k)dus(jvIH) ho(hvGF)mo(g) re(h)us :(hd..) (;) Hu(f)ic(e) er(g)go(h.) par(dfED'C)ce(f) De(e)us.(d.) (::) 
Pi(h)e(g) Je(f)su(e) Dó(g)mi(g)ne,(h.) (;) do(f)na(e) e(g)is(ede) ré(f)qui(e)em.(d.) (::) 
A(ce!fvED)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-obseques-offertoire',
    titre: 'Messe des obsèques, ou du jour de la mort, offertoire, mode II',
    origine: { type: 'gregobase', numero: 1199, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1199.gabc' },
    entete: String.raw`name: Domine Jesu Christe (Off.);
office-part: Offertorium;
mode: 2;
annotation: Offert.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`DO(f)mi(ef)ne(f) Je(f)su(fe) Chri(f)ste,(fhffe.) (,) * Rex(hv.ghi) gló(gfh./ghf/gf)ri(ef)ae,(fhffe.) (;) lí(g)be(ef)ra(f) á(fg)ni(f)mas(f.) (,) ó(fg~)mni(f)um(f) fi(g)dé(gfh)li(fge)um(e) de(efh)fun(gh)ctó(f_[oh:h]g_[oh:h]f_[oh:h])rum(f.) (;) de(f) poe(ef)nis(f) in(f)fér(f!gwh_f)ni,(f.) (,) et(g) de(e) pro(f)fún(h)do(g) la(f_[oh:h]g_[oh:h]f_[oh:h])cu :(f.) (:) lí(g)be(e)ra(f) e(h)as(hg) de(f) o(g)re(f) le(i)ó(ivvHF'E)nis,(f!gwhg.) (;) ne(e) ab(f)sór(h)be(g)at(f) e(g)as(f.) tár(ghf)ta(ef)rus,(f.) (;) ne(f) ca(f)dant(ec~) in(e) ob(fg)scú(g.f!gwh_f)rum :(f.) (:) sed(f.g!hwi) sí(hg~)gni(fg)fer(g.) san(gf~)ctus(f!gwhg) Mí(fgf)cha(ef)el(f.) (;) re(f)prae(f)sén(hg~)tet(hi) e(ivvHF'E)as(fg..) (,) in(eg~) lu(g.f!gwh)cem(gf~) san(eg/hf~)ctam :(f.) (:) *~Quam(f) o(f)lim(ec~) A(e)bra(fg)hae(gf) pro(h)mi(hg)sí(fg)sti,(ffe.) (;) et(hi) sé(gf//hiHF'fe.//fhg/hig)(,)(fhg)mi(fge)ni(e_[oh:h]c) e(e!fwg/hf~)jus.(f.) (::) 

<sp>V/</sp>.~Hó(e)sti(fh)as(hhg) et(fe~) pre(fh)ces(hhg.) (,) ti(e)bi(fh) Dó(h)mi(fgF'E)ne(e.) (,) lau(gf~)dis(gh) of(gf)fé(e)ri(ef)mus :(f.) (:) tu(f.g!hwi) sús(hg)ci(fg)pe(g.) (,) pro(f) a(f)ni(e)má(fh)bus(ghg) il(f.)lis,(f.) (;) qua(ih)rum(iji') hó(h)di(gh)e(f.) (,) me(f)mó(fe)ri(f)am(hg) fá(fg)ci(fe)mus :(e.) (:) fac(fg) e(e)as,(ec) Dó(e)mi(ef)ne,(f.) (,) de(h) mor(gff)te(e) trans(ghi~)í(iih)re(gf) ad(ghg) vi(f.)tam.(f.) (::)

*~Quam(f) o(f)lim.(ec~) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-obseques-communion',
    titre: 'Messe des obsèques, ou du jour de la mort, communion, mode VIII',
    origine: { type: 'gregobase', numero: 241, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-241.gabc' },
    entete: String.raw`name: Lux aeterna;
office-part: Communio;
mode: 8;
annotation: Comm.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`LUX(h) ae(gf)tér(gh)na(g.) (,) * lú(h)ce(j)at(i) e(j)is,(h) Dó(g)mi(fg)ne :(g.) (:) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::) <sp>V/</sp>. Ré(g)qui(h)em(j) ae(j)tér(j)nam(j) do(j)na(j) e(j)is(k) Dó(k)mi(j)ne,(j.) (;) et(h) lux(j) per(j)pé(j)tu(j)a(j) lú(j)ce(i)at(j) e(h)is.(g.) (::) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::)` }
    ]
  },

  /* ---------------- Messe d’anniversaire des défunts ---------------- */
  {
    ancre: 'propre-defunts-anniversaire-introit',
    titre: 'Messe d’anniversaire des défunts, introït, mode VI',
    origine: { type: 'gregobase', numero: 766, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-766.gabc' },
    entete: String.raw`name: Requiem (Intr.);
office-part: Introitus;
mode: 6;
annotation: Intr.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`RE(ffg)qui(f)em(f) *() ae(fg'h)tér(hggfg)nam(gf..) (;) do(fg'h)na(hg) e(h)is(ixhjHG'hw!ivHG') Dó(f)mi(fg!hvGF'g)ne :(gf..) (:) et(hg~) lux(hvGF') per(h)pé(gh)tu(gf)a(f.) (;) lú(hg)ce(h)at(ixhjHG'hw!ivHG) e(fg!hvGF'g)is.(gf..) (::) <i>Ps.</i> Te(fg) de(gf)cet(gh) hy(h)mnus(h) De(h)us(h) in(h) Si(g)on,(h.) (;) et(f) ti(g)bi(h) red(h)dé(h)tur(h) vo(h)tum(h) in(h) Je(g)rú(ixi)sa(g)lem :(h.) *(:) ex(f)áu(gh~)di(h) o(h)ra(h)ti(h)ó(h)nem(h) me(h)am,(h.) (;) ad(h) te(h) o(h)mnis(h) ca(f)ro(gh) vé(g)ni(f)et.(f.) (::) Ré(ffg)qui(f)em.(f) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-anniversaire-graduel',
    titre: 'Messe d’anniversaire des défunts, graduel, mode II',
    origine: { type: 'gregobase', numero: 1261, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1261.gabc' },
    entete: String.raw`name: Requiem (Grad.);
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`RE(egf)qui(f)em(f.) *() ae(f)tér(hfghvF'Ege/fg)nam(f.) (;) do(hf/hi'j)na(hvGF') e(f)is(gxfegvFE.) (,) Dó(e[ll:1]d/fef)mi(fef)ne :(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) et(hh) lux(h) per(h)pé(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF')tu(f)a(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) lú(de'fhvGF'g)ce(e)at(f) e(hf/h_i)is.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::) <sp>V/</sp>. In(f) me(h)mó(hi)ri(i)a(i) ae(ij)tér(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)na(ji..) (:) e(i!jw!kvJI'jw!kvJI)rit(ij) ju(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)stus :(f.) (:) ab(hh) au(h)di(h)ti(h)ó(h)ne(hi) ma(ivH'GE//fhGEfh..)(,)(gi!jvHF)la(fhF'Efhhf//hvvGF'/!hee[ll:1]d.0) <clear>*(:) non(de'fhvGF'g) ti(ef)mé(hf/h_i)bit.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-anniversaire-trait',
    titre: 'Messe d’anniversaire des défunts, trait, mode VIII',
    origine: { type: 'gregobase', numero: 338, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-338.gabc' },
    entete: String.raw`name: Absolve;
office-part: Tractus;
mode: 8;
annotation: Tract.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AB(g)sól(g/hih)ve,(g/hhg.) (,) ~~~* Dó(gjjk)mi(h)ne,(gf/ghhg.) (;) á(gj)ni(j)mas(j) ó(j)mni(j)um(j) fi(j)dé(hj)li(j)um(j.) (,) de(j)fun(j)ctó(ik/ljjh)rum(jhhg/hg/jjh/jggf.0) (:) ab(f) o(hj)mni(igh) vín(gf/gh)cu(g)lo(g.) (,) de(g)li(gh/jij)ctó(j.h!iwj)rum.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) grá(gj)ti(j)a(j) tu(j)a(j.) (,) il(j)lis(j) suc(j)cur(j)rén(ik/ljjh)te,(jhhg/hg/jjh/jggf.0) (:) me(f)re(f)án(hj)tur(igh) e(gf)vá(gh)de(g)re(g.) (,) ju(g)dí(gh)ci(g)um(g) ul(g)ti(gh/jij)ó(j.h!iwj)nis.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) lu(gj)cis(j) ae(j)tér(ik/ljjh)nae(jhhg/!hg/!jjh/!jggf.0) (:) be(g)a(g)ti(g)tú(h_g/h!iwj)di(ghG'F)ne(f.) *(,) pér(f.0h!iwj'!kv)fru(j)i.(jijHGg'g/hggfg.) (,) (jjjkvJ'IH'/!hg/hjI'HG'ghf.1) (,) (h!iw!jvIH'ihhg.) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-anniversaire-sequence',
    titre: 'Messe d’anniversaire des défunts, séquence, mode I',
    origine: { type: 'gregobase', numero: 1198, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1198.gabc' },
    entete: String.raw`name: Dies irae;
office-part: Sequentia;
mode: 1;
annotation: Seq.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DI(f)es(e) i(f)rae,(d) di(e)es(c) il(d)la,(d.) (;) Sol(f)vet(fg) sae(fe)clum(dc) in(e) fa(f)víl(e)la :(d.) (;) Te(a)ste(cd) Da(d)vid(dc) cum(e) Si(f)býl(e)la.(d.) (::) 
Quan(f)tus(e) tre(f)mor(d) est(e) fu(c)tú(d)rus,(d.) (;) Quan(f)do(fg) ju(fe)dex(dc) est(e) ven(f)tú(e)rus,(d.) (;) Cun(a)cta(cd) stri(d)cte(dc) dis(e)cus(f)sú(e)rus!(d.) (::) 
Tu(h)ba(j) mi(j)rum(igh) spar(hvGF)gens(g) so(h)num(hd..) (;) Per(f) se(e)púl(f)cra(d) re(e)gi(c)ó(d)num,(d.) (;) Co(f)get(gh) o(hvGF)mnes(evDC) an(e)te(f) thro(e)num.(d.) (::) 
Mors(h) stu(j)pé(j)bit(igh) et(hvGF) na(g)tú(h)ra,(hd..) (;) Cum(f) re(e)súr(f)get(d) cre(e)a(c)tú(d)ra,(d.) (;) Ju(f)di(gh)cán(hvGF)ti(evDC) re(e)spon(f)sú(e)ra.(d.) (::) 
Li(h)ber(gf) scri(g)ptus(h_d) pro(dc)fe(a)ré(cd)tur,(d.) (;) In(fe) quo(d) to(c)tum(a) con(c)ti(d)né(f)tur,(ecd.) (;) Un(h)de(f) mun(g)dus(d) ju(c)di(d)cé(f)tur.(ecd.) (::) 
Ju(h)dex(gf) er(g)go(h_d) cum(dc) se(a)dé(cd)bit,(d.) (;) Quid(fe)quid(d) la(c)tet(a) ap(c)pa(d)ré(f)bit :(ecd.) (;) Nil(h) in(f)úl(g)tum(d) re(c)ma(d)né(f)bit.(ecd.) (::) 
Quid(f) sum(e) mi(f)ser(d) tunc(e) di(c)ctú(d)rus?(d.) (;) Quem(f) pa(fg)tró(fe)num(dc) ro(e)ga(f)tú(e)rus?(d.) (;) Cum(a) vix(cd) ju(d)stus(dc) sit(e) se(f)cú(e)rus.(d.) (::) 
Rex(f) tre(e)mén(f)dae(d) ma(e)je(c)stá(d)tis,(d.) (;) Qui(f) sal(fg)ván(fe)dos(dc) sal(e)vas(f) gra(e)tis,(d.) (;) Sal(a)va(cd) me,(d) fons(dc) pi(e)e(f)tá(e)tis.(d.) (::) 
Re(h)cor(j)dá(j)re(igh) Je(hvGF)su(g) pi(h)e,(hd..) (;) Quod(f) sum(e) cau(f)sa(d) tu(e)ae(c) vi(d)ae :(d.) (;) Ne(f) me(gh) per(hvGF)das(evDC) il(e)la(f) di(e)e.(d.) (::) 
Quae(h)rens(j) me,(j) se(igh)dí(hvGF)sti(g) las(h)sus :(hd..) (;) Red(f)e(e)mí(f)sti(d) cru(e)cem(c) pas(d)sus :(d.) (;) Tan(f)tus(gh) la(hvGF)bor(evDC) non(e) sit(f) cas(e)sus.(d.) (::) 
Ju(h)ste(gf) ju(g)dex(h_d) ul(dc)ti(a)ó(cd)nis,(d.) (;) Do(fe)num(d) fac(c) re(a)mis(c)si(d)ó(f)nis,(ecd.) (;) An(h)te(f) di(g)em(d) ra(c)ti(d)ó(f)nis.(ecd.) (::) 
In(h)ge(gf)mí(g)sco,(h_d) tam(dc)quam(a) re(cd)us :(d.) (;) Cul(fe)pa(d) ru(c)bet(a) vul(c)tus(d) me(f)us :(ecd.) (;) Sup(h)pli(f)cán(g)ti(d) par(c)ce(d) De(f)us.(ecd.) (::) 
Qui(f) Ma(e)rí(f)am(d) ab(e)sol(c)ví(d)sti,(d.) (;) Et(f) la(fg)tró(fe)nem(dc) ex(e)au(f)dí(e)sti,(d.) (;) Mi(a)hi(cd) quo(d)que(dc) spem(e) de(f)dí(e)sti.(d.) (::) 
Pre(f)ces(e) me(f)ae(d) non(e) sunt(c) di(d)gnae :(d.) (;) Sed(f) tu(fg) bo(fe)nus(dc) fac(e) be(f)ní(e)gne,(d.) (;) Ne(a) per(cd)én(d)ni(dc) cre(e)mer(f) i(e)gne.(d.) (::) 
In(h)ter(j) o(j)ves(igh) lo(hvGF)cum(g) prae(h)sta,(hd..) (;) Et(f) ab(e) hae(f)dis(d) me(e) se(c)qué(d)stra,(d.) (;) Stá(f)tu(gh)ens(hvGF) in(evDC) par(e)te(f) dex(e)tra.(d.) (::) 
Con(h)fu(j)tá(j)tis(igh) ma(hvGF)le(g)dí(h)ctis,(hd..) (;) Flam(f)mis(e) á(f)cri(d)bus(e) ad(c)dí(d)ctis :(d.) (;) Vo(f)ca(gh) me(hvGF) cum(evDC) be(e)ne(f)dí(e)ctis.(d.) (::) 
O(h)ro(gf) sup(g)plex(h_d) et(dc) ac(a)clí(cd)nis,(d.) (;) Cor(fe) con(d)trí(c)tum(a) qua(c)si(d) ci(f)nis :(ecd.) (;) Ge(h)re(f) cu(g)ram(d) me(c)i(d) fi(f)nis.(ecd.) (::) 
La(d)cri(h)mó(ixhi)sa(h) di(g)es(fe) il(g)la,(h.) (;) Qua(f) re(e)súr(g)get(h.) ex(dfED'C) fa(f)víl(e)la,(d.) (::) 
Ju(h)di(j)cán(k)dus(jvIH) ho(hvGF)mo(g) re(h)us :(hd..) (;) Hu(f)ic(e) er(g)go(h.) par(dfED'C)ce(f) De(e)us.(d.) (::) 
Pi(h)e(g) Je(f)su(e) Dó(g)mi(g)ne,(h.) (;) do(f)na(e) e(g)is(ede) ré(f)qui(e)em.(d.) (::) 
A(ce!fvED)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-anniversaire-offertoire',
    titre: 'Messe d’anniversaire des défunts, offertoire, mode II',
    origine: { type: 'gregobase', numero: 1199, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1199.gabc' },
    entete: String.raw`name: Domine Jesu Christe (Off.);
office-part: Offertorium;
mode: 2;
annotation: Offert.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`DO(f)mi(ef)ne(f) Je(f)su(fe) Chri(f)ste,(fhffe.) (,) * Rex(hv.ghi) gló(gfh./ghf/gf)ri(ef)ae,(fhffe.) (;) lí(g)be(ef)ra(f) á(fg)ni(f)mas(f.) (,) ó(fg~)mni(f)um(f) fi(g)dé(gfh)li(fge)um(e) de(efh)fun(gh)ctó(f_[oh:h]g_[oh:h]f_[oh:h])rum(f.) (;) de(f) poe(ef)nis(f) in(f)fér(f!gwh_f)ni,(f.) (,) et(g) de(e) pro(f)fún(h)do(g) la(f_[oh:h]g_[oh:h]f_[oh:h])cu :(f.) (:) lí(g)be(e)ra(f) e(h)as(hg) de(f) o(g)re(f) le(i)ó(ivvHF'E)nis,(f!gwhg.) (;) ne(e) ab(f)sór(h)be(g)at(f) e(g)as(f.) tár(ghf)ta(ef)rus,(f.) (;) ne(f) ca(f)dant(ec~) in(e) ob(fg)scú(g.f!gwh_f)rum :(f.) (:) sed(f.g!hwi) sí(hg~)gni(fg)fer(g.) san(gf~)ctus(f!gwhg) Mí(fgf)cha(ef)el(f.) (;) re(f)prae(f)sén(hg~)tet(hi) e(ivvHF'E)as(fg..) (,) in(eg~) lu(g.f!gwh)cem(gf~) san(eg/hf~)ctam :(f.) (:) *~Quam(f) o(f)lim(ec~) A(e)bra(fg)hae(gf) pro(h)mi(hg)sí(fg)sti,(ffe.) (;) et(hi) sé(gf//hiHF'fe.//fhg/hig)(,)(fhg)mi(fge)ni(e_[oh:h]c) e(e!fwg/hf~)jus.(f.) (::) 

<sp>V/</sp>.~Hó(e)sti(fh)as(hhg) et(fe~) pre(fh)ces(hhg.) (,) ti(e)bi(fh) Dó(h)mi(fgF'E)ne(e.) (,) lau(gf~)dis(gh) of(gf)fé(e)ri(ef)mus :(f.) (:) tu(f.g!hwi) sús(hg)ci(fg)pe(g.) (,) pro(f) a(f)ni(e)má(fh)bus(ghg) il(f.)lis,(f.) (;) qua(ih)rum(iji') hó(h)di(gh)e(f.) (,) me(f)mó(fe)ri(f)am(hg) fá(fg)ci(fe)mus :(e.) (:) fac(fg) e(e)as,(ec) Dó(e)mi(ef)ne,(f.) (,) de(h) mor(gff)te(e) trans(ghi~)í(iih)re(gf) ad(ghg) vi(f.)tam.(f.) (::)

*~Quam(f) o(f)lim.(ec~) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-anniversaire-communion',
    titre: 'Messe d’anniversaire des défunts, communion, mode VIII',
    origine: { type: 'gregobase', numero: 241, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-241.gabc' },
    entete: String.raw`name: Lux aeterna;
office-part: Communio;
mode: 8;
annotation: Comm.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`LUX(h) ae(gf)tér(gh)na(g.) (,) * lú(h)ce(j)at(i) e(j)is,(h) Dó(g)mi(fg)ne :(g.) (:) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::) <sp>V/</sp>. Ré(g)qui(h)em(j) ae(j)tér(j)nam(j) do(j)na(j) e(j)is(k) Dó(k)mi(j)ne,(j.) (;) et(h) lux(j) per(j)pé(j)tu(j)a(j) lú(j)ce(i)at(j) e(h)is.(g.) (::) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::)` }
    ]
  },

  /* ---------------- Messe quotidienne des défunts ---------------- */
  {
    ancre: 'propre-defunts-quotidienne-introit',
    titre: 'Messe quotidienne des défunts, introït, mode VI',
    origine: { type: 'gregobase', numero: 766, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-766.gabc' },
    entete: String.raw`name: Requiem (Intr.);
office-part: Introitus;
mode: 6;
annotation: Intr.;
annotation: 6.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`RE(ffg)qui(f)em(f) *() ae(fg'h)tér(hggfg)nam(gf..) (;) do(fg'h)na(hg) e(h)is(ixhjHG'hw!ivHG') Dó(f)mi(fg!hvGF'g)ne :(gf..) (:) et(hg~) lux(hvGF') per(h)pé(gh)tu(gf)a(f.) (;) lú(hg)ce(h)at(ixhjHG'hw!ivHG) e(fg!hvGF'g)is.(gf..) (::) <i>Ps.</i> Te(fg) de(gf)cet(gh) hy(h)mnus(h) De(h)us(h) in(h) Si(g)on,(h.) (;) et(f) ti(g)bi(h) red(h)dé(h)tur(h) vo(h)tum(h) in(h) Je(g)rú(ixi)sa(g)lem :(h.) *(:) ex(f)áu(gh~)di(h) o(h)ra(h)ti(h)ó(h)nem(h) me(h)am,(h.) (;) ad(h) te(h) o(h)mnis(h) ca(f)ro(gh) vé(g)ni(f)et.(f.) (::) Ré(ffg)qui(f)em.(f) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-quotidienne-graduel',
    titre: 'Messe quotidienne des défunts, graduel, mode II',
    origine: { type: 'gregobase', numero: 1261, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1261.gabc' },
    entete: String.raw`name: Requiem (Grad.);
office-part: Graduale;
mode: 2;
annotation: Grad.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c3',
    pieces: [
      { element: 0, gabc: String.raw`RE(egf)qui(f)em(f.) *() ae(f)tér(hfghvF'Ege/fg)nam(f.) (;) do(hf/hi'j)na(hvGF') e(f)is(gxfegvFE.) (,) Dó(e[ll:1]d/fef)mi(fef)ne :(fd/ef!hvvF'E//f!gwh/ihh/fgf.) (:) et(hh) lux(h) per(h)pé(hg/hi!jvHGhhg)(,)(i_[oh:h]hivHF')tu(f)a(fhF'Efhhf//hvvGF'hee[ll:1]d.0) (:) lú(de'fhvGF'g)ce(e)at(f) e(hf/h_i)is.(ih/ijI'H) (,) (jh/jkIG'hvF'E//f!gwh!iv.hi'j) (,) (ijijHF'gwhf.1) (::) <sp>V/</sp>. In(f) me(h)mó(hi)ri(i)a(i) ae(ij)tér(jvI'HG'hvF'E)(,)(ge/f!hh/ijij.)(,)(hj!kvIG'hvF'E//fgF'Ef.)(,)(i!jwk_[hl:1]jkvJI'j)na(ji..) (:) e(i!jw!kvJI'jw!kvJI)rit(ij) ju(j_hjvIH'hf//hhfhv.hhh_f)(,)(hi!jvIHjvIHif)stus :(f.) (:) ab(hh) au(h)di(h)ti(h)ó(h)ne(hi) ma(ivH'GE//fhGEfh..)(,)(gi!jvHF)la(fhF'Efhhf//hvvGF'/!hee[ll:1]d.0) <clear>*(:) non(de'fhvGF'g) ti(ef)mé(hf/h_i)bit.(i_[uh:l]jH'Ghi..) (,) (ef'hh'jIH'GF'gwhf.1) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-quotidienne-trait',
    titre: 'Messe quotidienne des défunts, trait, mode VIII',
    origine: { type: 'gregobase', numero: 338, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-338.gabc' },
    entete: String.raw`name: Absolve;
office-part: Tractus;
mode: 8;
annotation: Tract.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`AB(g)sól(g/hih)ve,(g/hhg.) (,) ~~~* Dó(gjjk)mi(h)ne,(gf/ghhg.) (;) á(gj)ni(j)mas(j) ó(j)mni(j)um(j) fi(j)dé(hj)li(j)um(j.) (,) de(j)fun(j)ctó(ik/ljjh)rum(jhhg/hg/jjh/jggf.0) (:) ab(f) o(hj)mni(igh) vín(gf/gh)cu(g)lo(g.) (,) de(g)li(gh/jij)ctó(j.h!iwj)rum.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) grá(gj)ti(j)a(j) tu(j)a(j.) (,) il(j)lis(j) suc(j)cur(j)rén(ik/ljjh)te,(jhhg/hg/jjh/jggf.0) (:) me(f)re(f)án(hj)tur(igh) e(gf)vá(gh)de(g)re(g.) (,) ju(g)dí(gh)ci(g)um(g) ul(g)ti(gh/jij)ó(j.h!iwj)nis.(jjjvIHivHGhg..) (::) 
<sp>V/</sp>. Et(g) lu(gj)cis(j) ae(j)tér(ik/ljjh)nae(jhhg/!hg/!jjh/!jggf.0) (:) be(g)a(g)ti(g)tú(h_g/h!iwj)di(ghG'F)ne(f.) *(,) pér(f.0h!iwj'!kv)fru(j)i.(jijHGg'g/hggfg.) (,) (jjjkvJ'IH'/!hg/hjI'HG'ghf.1) (,) (h!iw!jvIH'ihhg.) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-quotidienne-sequence',
    titre: 'Messe quotidienne des défunts, séquence, mode I',
    origine: { type: 'gregobase', numero: 1198, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1198.gabc' },
    entete: String.raw`name: Dies irae;
office-part: Sequentia;
mode: 1;
annotation: Seq.;
annotation: 1.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`DI(f)es(e) i(f)rae,(d) di(e)es(c) il(d)la,(d.) (;) Sol(f)vet(fg) sae(fe)clum(dc) in(e) fa(f)víl(e)la :(d.) (;) Te(a)ste(cd) Da(d)vid(dc) cum(e) Si(f)býl(e)la.(d.) (::) 
Quan(f)tus(e) tre(f)mor(d) est(e) fu(c)tú(d)rus,(d.) (;) Quan(f)do(fg) ju(fe)dex(dc) est(e) ven(f)tú(e)rus,(d.) (;) Cun(a)cta(cd) stri(d)cte(dc) dis(e)cus(f)sú(e)rus!(d.) (::) 
Tu(h)ba(j) mi(j)rum(igh) spar(hvGF)gens(g) so(h)num(hd..) (;) Per(f) se(e)púl(f)cra(d) re(e)gi(c)ó(d)num,(d.) (;) Co(f)get(gh) o(hvGF)mnes(evDC) an(e)te(f) thro(e)num.(d.) (::) 
Mors(h) stu(j)pé(j)bit(igh) et(hvGF) na(g)tú(h)ra,(hd..) (;) Cum(f) re(e)súr(f)get(d) cre(e)a(c)tú(d)ra,(d.) (;) Ju(f)di(gh)cán(hvGF)ti(evDC) re(e)spon(f)sú(e)ra.(d.) (::) 
Li(h)ber(gf) scri(g)ptus(h_d) pro(dc)fe(a)ré(cd)tur,(d.) (;) In(fe) quo(d) to(c)tum(a) con(c)ti(d)né(f)tur,(ecd.) (;) Un(h)de(f) mun(g)dus(d) ju(c)di(d)cé(f)tur.(ecd.) (::) 
Ju(h)dex(gf) er(g)go(h_d) cum(dc) se(a)dé(cd)bit,(d.) (;) Quid(fe)quid(d) la(c)tet(a) ap(c)pa(d)ré(f)bit :(ecd.) (;) Nil(h) in(f)úl(g)tum(d) re(c)ma(d)né(f)bit.(ecd.) (::) 
Quid(f) sum(e) mi(f)ser(d) tunc(e) di(c)ctú(d)rus?(d.) (;) Quem(f) pa(fg)tró(fe)num(dc) ro(e)ga(f)tú(e)rus?(d.) (;) Cum(a) vix(cd) ju(d)stus(dc) sit(e) se(f)cú(e)rus.(d.) (::) 
Rex(f) tre(e)mén(f)dae(d) ma(e)je(c)stá(d)tis,(d.) (;) Qui(f) sal(fg)ván(fe)dos(dc) sal(e)vas(f) gra(e)tis,(d.) (;) Sal(a)va(cd) me,(d) fons(dc) pi(e)e(f)tá(e)tis.(d.) (::) 
Re(h)cor(j)dá(j)re(igh) Je(hvGF)su(g) pi(h)e,(hd..) (;) Quod(f) sum(e) cau(f)sa(d) tu(e)ae(c) vi(d)ae :(d.) (;) Ne(f) me(gh) per(hvGF)das(evDC) il(e)la(f) di(e)e.(d.) (::) 
Quae(h)rens(j) me,(j) se(igh)dí(hvGF)sti(g) las(h)sus :(hd..) (;) Red(f)e(e)mí(f)sti(d) cru(e)cem(c) pas(d)sus :(d.) (;) Tan(f)tus(gh) la(hvGF)bor(evDC) non(e) sit(f) cas(e)sus.(d.) (::) 
Ju(h)ste(gf) ju(g)dex(h_d) ul(dc)ti(a)ó(cd)nis,(d.) (;) Do(fe)num(d) fac(c) re(a)mis(c)si(d)ó(f)nis,(ecd.) (;) An(h)te(f) di(g)em(d) ra(c)ti(d)ó(f)nis.(ecd.) (::) 
In(h)ge(gf)mí(g)sco,(h_d) tam(dc)quam(a) re(cd)us :(d.) (;) Cul(fe)pa(d) ru(c)bet(a) vul(c)tus(d) me(f)us :(ecd.) (;) Sup(h)pli(f)cán(g)ti(d) par(c)ce(d) De(f)us.(ecd.) (::) 
Qui(f) Ma(e)rí(f)am(d) ab(e)sol(c)ví(d)sti,(d.) (;) Et(f) la(fg)tró(fe)nem(dc) ex(e)au(f)dí(e)sti,(d.) (;) Mi(a)hi(cd) quo(d)que(dc) spem(e) de(f)dí(e)sti.(d.) (::) 
Pre(f)ces(e) me(f)ae(d) non(e) sunt(c) di(d)gnae :(d.) (;) Sed(f) tu(fg) bo(fe)nus(dc) fac(e) be(f)ní(e)gne,(d.) (;) Ne(a) per(cd)én(d)ni(dc) cre(e)mer(f) i(e)gne.(d.) (::) 
In(h)ter(j) o(j)ves(igh) lo(hvGF)cum(g) prae(h)sta,(hd..) (;) Et(f) ab(e) hae(f)dis(d) me(e) se(c)qué(d)stra,(d.) (;) Stá(f)tu(gh)ens(hvGF) in(evDC) par(e)te(f) dex(e)tra.(d.) (::) 
Con(h)fu(j)tá(j)tis(igh) ma(hvGF)le(g)dí(h)ctis,(hd..) (;) Flam(f)mis(e) á(f)cri(d)bus(e) ad(c)dí(d)ctis :(d.) (;) Vo(f)ca(gh) me(hvGF) cum(evDC) be(e)ne(f)dí(e)ctis.(d.) (::) 
O(h)ro(gf) sup(g)plex(h_d) et(dc) ac(a)clí(cd)nis,(d.) (;) Cor(fe) con(d)trí(c)tum(a) qua(c)si(d) ci(f)nis :(ecd.) (;) Ge(h)re(f) cu(g)ram(d) me(c)i(d) fi(f)nis.(ecd.) (::) 
La(d)cri(h)mó(ixhi)sa(h) di(g)es(fe) il(g)la,(h.) (;) Qua(f) re(e)súr(g)get(h.) ex(dfED'C) fa(f)víl(e)la,(d.) (::) 
Ju(h)di(j)cán(k)dus(jvIH) ho(hvGF)mo(g) re(h)us :(hd..) (;) Hu(f)ic(e) er(g)go(h.) par(dfED'C)ce(f) De(e)us.(d.) (::) 
Pi(h)e(g) Je(f)su(e) Dó(g)mi(g)ne,(h.) (;) do(f)na(e) e(g)is(ede) ré(f)qui(e)em.(d.) (::) 
A(ce!fvED)men.(cd..) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-quotidienne-offertoire',
    titre: 'Messe quotidienne des défunts, offertoire, mode II',
    origine: { type: 'gregobase', numero: 1199, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-1199.gabc' },
    entete: String.raw`name: Domine Jesu Christe (Off.);
office-part: Offertorium;
mode: 2;
annotation: Offert.;
annotation: 2.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'f3',
    pieces: [
      { element: 0, gabc: String.raw`DO(f)mi(ef)ne(f) Je(f)su(fe) Chri(f)ste,(fhffe.) (,) * Rex(hv.ghi) gló(gfh./ghf/gf)ri(ef)ae,(fhffe.) (;) lí(g)be(ef)ra(f) á(fg)ni(f)mas(f.) (,) ó(fg~)mni(f)um(f) fi(g)dé(gfh)li(fge)um(e) de(efh)fun(gh)ctó(f_[oh:h]g_[oh:h]f_[oh:h])rum(f.) (;) de(f) poe(ef)nis(f) in(f)fér(f!gwh_f)ni,(f.) (,) et(g) de(e) pro(f)fún(h)do(g) la(f_[oh:h]g_[oh:h]f_[oh:h])cu :(f.) (:) lí(g)be(e)ra(f) e(h)as(hg) de(f) o(g)re(f) le(i)ó(ivvHF'E)nis,(f!gwhg.) (;) ne(e) ab(f)sór(h)be(g)at(f) e(g)as(f.) tár(ghf)ta(ef)rus,(f.) (;) ne(f) ca(f)dant(ec~) in(e) ob(fg)scú(g.f!gwh_f)rum :(f.) (:) sed(f.g!hwi) sí(hg~)gni(fg)fer(g.) san(gf~)ctus(f!gwhg) Mí(fgf)cha(ef)el(f.) (;) re(f)prae(f)sén(hg~)tet(hi) e(ivvHF'E)as(fg..) (,) in(eg~) lu(g.f!gwh)cem(gf~) san(eg/hf~)ctam :(f.) (:) *~Quam(f) o(f)lim(ec~) A(e)bra(fg)hae(gf) pro(h)mi(hg)sí(fg)sti,(ffe.) (;) et(hi) sé(gf//hiHF'fe.//fhg/hig)(,)(fhg)mi(fge)ni(e_[oh:h]c) e(e!fwg/hf~)jus.(f.) (::) 

<sp>V/</sp>.~Hó(e)sti(fh)as(hhg) et(fe~) pre(fh)ces(hhg.) (,) ti(e)bi(fh) Dó(h)mi(fgF'E)ne(e.) (,) lau(gf~)dis(gh) of(gf)fé(e)ri(ef)mus :(f.) (:) tu(f.g!hwi) sús(hg)ci(fg)pe(g.) (,) pro(f) a(f)ni(e)má(fh)bus(ghg) il(f.)lis,(f.) (;) qua(ih)rum(iji') hó(h)di(gh)e(f.) (,) me(f)mó(fe)ri(f)am(hg) fá(fg)ci(fe)mus :(e.) (:) fac(fg) e(e)as,(ec) Dó(e)mi(ef)ne,(f.) (,) de(h) mor(gff)te(e) trans(ghi~)í(iih)re(gf) ad(ghg) vi(f.)tam.(f.) (::)

*~Quam(f) o(f)lim.(ec~) (::)` }
    ]
  },
  {
    ancre: 'propre-defunts-quotidienne-communion',
    titre: 'Messe quotidienne des défunts, communion, mode VIII',
    origine: { type: 'gregobase', numero: 241, livre: 'Graduale Romanum, 1961', fichier: 'gregobase-241.gabc' },
    entete: String.raw`name: Lux aeterna;
office-part: Communio;
mode: 8;
annotation: Comm.;
annotation: 8.;
book: Graduale Romanum, 1961 & The Liber Usualis, 1961 & Chants of the Church, 1956;
transcriber: Andrew Hinkley;`,
    cle: 'c4',
    pieces: [
      { element: 0, gabc: String.raw`LUX(h) ae(gf)tér(gh)na(g.) (,) * lú(h)ce(j)at(i) e(j)is,(h) Dó(g)mi(fg)ne :(g.) (:) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::) <sp>V/</sp>. Ré(g)qui(h)em(j) ae(j)tér(j)nam(j) do(j)na(j) e(j)is(k) Dó(k)mi(j)ne,(j.) (;) et(h) lux(j) per(j)pé(j)tu(j)a(j) lú(j)ce(i)at(j) e(h)is.(g.) (::) * Cum(h) san(j)ctis(i) tu(j)is(h) in(i) ae(j)tér(h)num,(ghg.) (,) qui(e)a(f) pi(gh)us(h) es.(g.) (::)` }
    ]
  }
];
