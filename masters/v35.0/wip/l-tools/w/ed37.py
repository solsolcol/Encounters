import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
edit('tools/filmcheck/plant.mjs',[
 ("had = new Set(none.map(f => key(f) + f.t0)), found = L.filter(f => f.kind === kind && (k !== 'rush' || f.who === 'his own eyes') && !had.has(key(f) + f.t0));",
  "had = new Map(none.map(f => [key(f) + f.t0, f.worst])), more = (f) => { const w = had.get(key(f) + f.t0); return w == null || (kind === 'apart' ? f.worst < w * 0.9 : f.worst > w * 1.1); }, found = L.filter(f => f.kind === kind && (k !== 'rush' || f.who === 'his own eyes') && more(f));      /* (a fault of today's that began at that very moment, made worse, is the one put in) */\n   "),
])
