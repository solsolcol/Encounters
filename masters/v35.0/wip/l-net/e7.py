import sys
D=sys.argv[1]
p=D+'net.mjs'; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("const q = rd(P[i]); fs.rmSync(P[i]); return q; }); return K; };","const q = rd(P[i]); fs.rmSync(P[i]); return slim(q, l, K); }); return K; };")
rep("/* a chapter whole: the file, and the parts that stand alone */","/* (a part keeps its own segment, and the chapter's table of things only where it is another) */\nexport const slim = (q, l, K) => ({ ...q, order: q.order.filter(s => s === l), segs: q.segs[l] ? { [l]: q.segs[l] } : {}, base: JSON.stringify(q.base) === JSON.stringify(K.base) ? 'the same' : q.base });\n/* a chapter whole: the file, and the parts that stand alone */")
rep("l = a.alone[i], only = (f) => ({ ...f, order: f.order.filter(s => s === l), errs: f.errs.filter(e => e.startsWith(l)) });","l = a.alone[i], only = (f, K) => ({ ...f, base: f.base === 'the same' ? K.base : f.base, order: f.order.filter(s => s === l), errs: f.errs.filter(e => e.startsWith(l)) });")
rep("else D.push(...compare(only(p), only(q))); }); return D; }","else D.push(...compare(only(p, a), only(q, b))); }); return D; }")
rep("({ order: q.order.slice(1), segs: q.segs })","({ order: q.order, segs: q.segs })")
open(p,'w',encoding='utf-8').write(s); print('ok')
