import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/plant.js',[
 (": kind === 'door' ? !!doorFor(p) : true;", ": kind === 'door' ? !!doorFor(p) : kind === 'glide' && C.from ? !/walk|run|jog|stride/i.test(p.cur || '') : true;      // (a glide is put on somebody who stands: who walks and is moved has steps)"),
 ("if (kind === 'lens') { if (t > 2 && !S) {", "if (kind === 'lens') { const Y = window.__play; if (C.from && !S) { if (!D || D.seg !== Y.seg) D = { seg: Y.seg, n: 0 }; D.n++; } if (t > 2 && !S && (!C.from || D.n > 20)) {      /* (inside a shot: the first picture out of the black has nothing before it) */\n         "),
])
