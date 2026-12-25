import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(a[:90],s.count(a)); s=s.replace(a,b)
rep("sizeless = (f) => JSON.parse(JSON.stringify(f).replace(/pic \\d+x\\d+/g, 'pic'));","""sizeless = (f) => { const F = JSON.parse(JSON.stringify(f).replace(/pic \\d+x\\d+/g, 'pic')), had = new Set(), add = (k) => { if (typeof k !== 'string') return; const q = k.replace(/\\|x\\d+$/, '').split('|'); had.add(bare(q[0]) + '\\t' + q.slice(6).join('|')); };
  /* (a repaint that was no more than its picture's size becoming known is none) */
  for (const k of Array.isArray(F.base) ? F.base : []) add(k); for (const l of F.order) for (const k of F.segs[l].more || []) add(k); for (const l of F.order) { const S = F.segs[l]; if (S.paint) S.paint = S.paint.filter(([, k, p]) => !had.has(bare(F.ids[k]) + '\\t' + F.ids[p])); } return F; };""")
open(p,'w',encoding='utf-8').write(s); print('ok')
