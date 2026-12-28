import sys
R=sys.argv[1]
def edit(f, pairs):
    s=open(R+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,s.count(a),a[:80]); s=s.replace(a,b)
    open(R+f,'w',encoding='utf-8').write(s); print(f,'ok')
p=R+'tools/filmcheck/play.js'; s=open(p,encoding='utf-8').read(); i=s.index("    table(Q) { const from = Q.films;"); j=s.index("  });\n}",i)
s=s[:i]+"""    /* what a table says nothing of, as twenty chapters have it: everybody of `cast` and `people` and every body nobody named; the walls of `walls` and `solids` with something drawn in them; the ground where each stands; every shot his own eyes */
    table(Q, K1, H) { const from = Q.films; Q.from = from; Q.films = {}; for (const n of Object.keys(from)) Q.films[n] = () => [{ begin() {}, frame() {}, end() {}, step: () => Y.step() }, { end: Y.dur }];
      const some = Q.people || (() => K1.everyone(H.cast, H.people)); Q.people = () => { const o = { ...some() }, n = {}; for (const b of Y.bodies(Object.values(o))) { const k = b.key in o || n[b.key] ? b.key + ' ' + (n[b.key] = (n[b.key] || 1) + 1) : b.key; n[b.key] = n[b.key] || 1; o[k] = b; } for (const k in o) o[k] = Y.whole(o[k]); return o; };
      const set = { solids: () => Y.real([...H.walls, ...H.solids]), floor: (P) => P.group.position.y, seen: true, crowd: 0.4, seated: 'posture', near: 15, pace: () => ({ all: 1.7 }), own: () => true }; for (const k in set) if (Q[k] === undefined) Q[k] = set[k]; return Q; }
"""+s[j:]
open(p,'w',encoding='utf-8').write(s); print('play.js ok')
edit('tools/filmcheck/chapter.mjs',[
 ("if (game) t = `(K) => window.__play.table((${t})(K), K)`;", "if (game) t = `(K) => window.__play.table((${t})(K), K, { cast: typeof cast === 'object' && cast ? cast : {}, people: typeof people !== 'undefined' && Array.isArray(people) ? people : [], walls: typeof walls !== 'undefined' && Array.isArray(walls) ? walls : [], solids: typeof solids !== 'undefined' && Array.isArray(solids) ? solids : [] })`;"),
 ("its people are found by it where the table does not say)", "its people and its walls are found by the names the chapters give them, where the table does not say)"),
])
