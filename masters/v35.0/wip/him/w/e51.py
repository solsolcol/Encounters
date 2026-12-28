import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/himself.mjs',[
 ("  function faced() { if (!P.head) return true; const E", "  /* (asked before the picture's own lens is laid, the lens still being the film's: a picture's first moment is always worked out, and after it what the picture's own lens saw of him decides. By the film's lens alone, which came down out of the sky for six seconds while a picture of the list already stood a hand from his face, that face was not laid at all: e5c3's opening, 5.9 to 6.4 s) */\n  const segNow = () => film ? film.name + (K.shot ? K.shot() : '') + ':' + pic() : null;\n  function faced() { if (!P.head || LV.seg !== segNow() || !LV.light) return true; const E"),
 ("seg = film ? film.name + (K.shot ? K.shot() : '') + ':' + pic() : null; if (seg !== LV.seg)", "seg = segNow(); if (seg !== LV.seg)"),
])
ed('src/faces/cast.mjs',[
 ("F.far = smo(c01((560 - F.hp) / 200));", "F.far = smo(c01((560 - F.hp) / 200)); if (U.s) U.s.value = Math.max(P.self.shut, F.far);"),
])
