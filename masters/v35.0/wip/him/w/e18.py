import sys,re
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:150]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 ("  function asked(t, e0, m) { const e = eyesAt(e0, m), p =","  /* (from where his own eyes are as he stands, a step aside of his spot too: at half a metre from somebody that step is thirty degrees) */\n  const _o = [0, 0, 0], own = (e) => { _o[0] = S.x + Math.sin(S.B) * N.before; _o[1] = e[1]; _o[2] = S.z + Math.cos(S.B) * N.before; return _o; };\n  function asked(t, e0, m, here = false) { const e1 = eyesAt(e0, m), e = here && S ? own(e1) : e1, p ="),
 ("turned(asked(t, e, m), dt);","turned(asked(t, e, m, true), dt);"),
 # a cut of the lens is none of his while a mark says where he stands
 ("    if (d > N.cut[0] + N.cut[1] * Math.min(dt, 0.12)) { whole(t, e, m); return; }","    if (d > N.cut[0] + N.cut[1] * Math.min(dt, 0.12) && !(m && m.x != null && m === S.m)) { whole(t, e, m); return; }      // (while a mark says where he stands, a cut of the film's own lens is none of his)"),
 ("y1 = floor(e[0], e[2], e[1]), h = e[1] - y1, feet =","y1 = m && m.x != null ? (m.y != null ? m.y : floor(m.x, m.z, 0)) : floor(e[0], e[2], e[1]), h = m && m.x != null ? N.eye : e[1] - y1, feet ="),
])
ed('src/faces/mix.mjs',[
 ("  const from = (a, cut, fright) => shot === null || a >= cut + 0.25 ? a :","  const from = (a, cut, fright) => P.fresh > 0 && shot !== null && !fright && a > cut - 0.22 && a < cut + P.fresh ? -9 : shot === null || a >= cut + 0.25 ? a :"),
])
p=R+'src/faces/mix.mjs'; s=open(p,encoding='utf-8').read()
i=s.index('export function person({'); j=s.index('} = {})',i) if '} = {})' in s[i:i+900] else -1; print(s[i:i+700].replace('\n',' '))
