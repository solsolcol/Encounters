import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/faces/cast.mjs',[
 # a shut eye seen from across a room needs its line: his lids near are Chad's own pick (0) and stay so
 ("if (P.faceU.s) P.faceU.s.value = P.self ? P.self.shut : 1; }", "if (P.faceU.s) P.faceU.s.value = P.self ? P.self.whites > 0 ? Math.max(P.self.shut, F.far || 0) : P.self.shut : 1; }"),
 ("U.w.value.set(P.self.whites * smo(c01((360 - F.hp) / 240)),", "F.far = smo(c01((420 - F.hp) / 160)); U.w.value.set(P.self.whites * smo(c01((360 - F.hp) / 240)),"),
 ("      /* (the whites of a small eye: lids.mjs WHITEGLSL; `F.hp`: how many points of the picture this head is high) */", "      /* (the whites of a small eye: lids.mjs WHITEGLSL; `F.hp`: how many points of the picture this head is high. `F.far`: and its line when it is shut, its fold and its hairs a point wide (lids.mjs SHUTGLSL), under 420 points of head, all of it under 260: \"the blink wipes his eyes off, bare skin; closed lids with no lash line\", two readers of e5c3's opening, 28 Dec 2026. From 420 up his shut lid is Chad's own pick of it, to the point) */"),
])
