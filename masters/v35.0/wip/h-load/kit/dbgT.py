import sys,os
p=sys.argv[1]+'/src/main.js'; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(s.count(a),a); s=s.replace(a,b)
rep("      let r = null; try { r = it.next(); }","      const q0 = performance.now(); let r = null; try { r = it.next(); }")
rep("      let drawn = true; try { drawn = prerollDraw(r.value === 'all'); }","      const q1 = performance.now(), PT = window.__pt = window.__pt || { frame: 0, whole: 0, nw: 0, all: 0, na: 0, none: 0, ns: 0, settle: 0, row: [] }; PT.frame += q1 - q0;\n      let drawn = true; try { drawn = prerollDraw(r.value === 'all'); }")
rep("      if (drawn) { await prerollSettle(); tB = performance.now(); }","      const q3 = performance.now(); if (r.value !== 'all') { PT.whole += q3 - q1; PT.nw++; } else if (drawn) { PT.all += q3 - q1; PT.na++; } else { PT.none += q3 - q1; PT.ns++; PT.row.push(['-', Math.round(q1 - q0), Math.round(q3 - q1), 0]); }\n      if (drawn) { await prerollSettle(); tB = performance.now(); PT.settle += tB - q3; PT.row.push([r.value === 'all' ? 'a' : 'W', Math.round(q1 - q0), Math.round(q3 - q1), Math.round(tB - q3)]); }")
open(p+'.t','w',encoding='utf-8').write(s); os.replace(p+'.t',p); print('timing laid')
