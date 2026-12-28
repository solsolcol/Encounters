import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/play.js',[
 ("for (let o = m; o; o = o.parent) if (!o.visible) return; if ([].concat(m.material).every(", "for (let o = m; o; o = o.parent) if (!o.visible || ROOTS.has(o)) return;      /* (what somebody wears or holds is no wall) */\n        if ([].concat(m.material).every("),
 ("WHO = new WeakMap(), TRI = new Map();", "WHO = new WeakMap(), TRI = new Map(), ROOTS = new Set();"),
 ("for (const k in o) o[k] = Y.whole(o[k]); return o; };", "for (const k in o) { ROOTS.add(o[k].group.real || o[k].group); o[k] = Y.whole(o[k]); } return o; };"),
])
