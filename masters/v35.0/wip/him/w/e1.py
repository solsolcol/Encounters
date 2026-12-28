import sys
R=sys.argv[1]+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:140]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 ("const Q = K.others ? K.others() : null, G = K.solids ? K.solids() : null, go = S.v > 0.35 && S.w > 0;",
  "const Q = K.others ? K.others() : null, G0 = K.solids ? K.solids() : null, G = G0 && G0.filter(b => Math.min(x - b[0], b[1] - x, z - b[2], b[3] - z) < 0.45), go = S.v > 0.35 && S.w > 0;      /* (a thing he is deep inside is none he bumps into: a roof, a floor, a whole house's box) */"),
])
