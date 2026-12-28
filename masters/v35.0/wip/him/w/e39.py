import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/faces/cast.mjs',[
 ("if (n in F.hd.D) w[F.hd.D[n]] += v; if (P.self && P.self.without)", "if (n in F.hd.D) w[F.hd.D[n]] += v; if (P.self && P.self.whites > 0 && F.hd.D.eyeWideLeft !== undefined) { /* (lids that stand higher do not hang a little as well: the hair's breadth a look down lays on them would be a line of skin across the raised eye) */ const b = w[F.hd.J.blink], u = c01(w[F.hd.D.eyeWideLeft] / 0.3); if (b > 0 && u > 0) w[F.hd.J.blink] = b - Math.min(b, 0.08) * u * (1 - smo(c01((b - 0.10) / 0.25))); } if (P.self && P.self.without)"),
])
