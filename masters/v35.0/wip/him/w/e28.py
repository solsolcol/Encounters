import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("  function put(X, name, T) { if (!X || !X.frame) return X;", """  /* which picture of the list stands at a second: a new one is a cut for everybody's eyes too (they rest on what they look at from its first frame) */
  let CUTS = []; const pic = (t) => { let i = 0; if (film) while (i < CUTS.length && CUTS[i] <= (t == null ? film.t : t) + 1e-6) i++; return i; };
  function put(X, name, T) { if (!X || !X.frame) return X;"""),
 ("(M && M(film.T)) || null, shotsOf(n).map(c => c.t)); };", "(M && M(film.T)) || null, CUTS = shotsOf(n).map(c => c.t)); };"),
 ("seg: film ? film.name + ':' + (K.shot ? K.shot() : 0) : null, shot: null,", "seg: film ? film.name + ':' + (K.shot ? K.shot() : 0) + ':' + pic() : null, shot: null,"),
 ("seg = film ? film.name + (K.shot ? K.shot() : '') : null; if (seg !== LV.seg)", "seg = film ? film.name + (K.shot ? K.shot() : '') + ':' + pic() : null; if (seg !== LV.seg)"),
 ("awake: awakeIn, at: (name, T, t)", "awake: awakeIn, pic, at: (name, T, t)"),
])
ed('masters/v32.0/parts/c_zzface.js',[
 ("seg: F1.film + ':' + (F1.seg || 0), shot:", "seg: F1.film + ':' + (F1.seg || 0) + (HIM54 ? ':' + HIM54.pic(film54 ? film54.t : 0) : ''), shot:"),
])
