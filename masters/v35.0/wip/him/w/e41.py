import sys
R=sys.argv[1].rstrip('/')+'/'
def ed(f, L):
    p=R+f; s=open(p,encoding='utf-8').read()
    for a,b in L:
        assert s.count(a)==1,(f,s.count(a),a[:170]); s=s.replace(a,b)
    open(p,'w',encoding='utf-8').write(s); print('ok',f)
ed('src/people/him.mjs',[
 ("marks = Array.isArray(mk) ? mk : null; S = null; }", "marks = Array.isArray(mk) ? mk.filter(q => Number.isFinite(q[0]) && !(q[1] && q[1].go && !q[1].go.every(g => Number.isFinite(g[0])))) : null; S = null; }"),      # a second a film has not
])
ed('src/people/himself.mjs',[
 ("if (own) for (const [a, b, w] of own(T)) {", "if (own) for (const [a, b, w] of own(T)) { if (!Number.isFinite(a) || !Number.isFinite(b)) continue;"),
 ("const own = K.deeds && K.deeds[name]; return own ? L.concat(own(T)) : L; };", "const own = K.deeds && K.deeds[name]; return own ? L.concat(own(T).filter(q => Number.isFinite(q.t) && (q.name || Number.isFinite(q.to)))) : L; };"),
])
