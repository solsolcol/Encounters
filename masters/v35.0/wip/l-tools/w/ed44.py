import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/play.js',[
 ("const n = now0(); C.base = date0() - n; C.vt = n; C.on = true; for (const e of T.values()) ct0(e.real);","const n = now0(); C.vt = Math.max(n, 6e5); C.base = date0() - C.vt; for (const e of T.values()) { ct0(e.real); e.due += C.vt - n; } C.on = true;"),
 ("(whatever a page took to open: chances fall, and every body's take begins, from the same place each time,","(whatever a page took to open: the clock stands at ten minutes, chances fall, and every body's take begins, from the same place each time,"),
])
