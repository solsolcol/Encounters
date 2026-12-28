import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
rep("await p.evaluate(() => window.__roll(12)); await p.waitForTimeout(8); }","await p.evaluate(() => window.__roll(6)); await p.waitForTimeout(120); await p.evaluate(() => window.__roll(2, 0)); }      // (a tenth of a second of its time, then real time for whatever lands on its own: the film begins after the same number of its frames however busy the machine is)")
rep("B = []; E.scene.traverse(o => { if (o.isBone) for (let i = 0; i < 16; i++) B.push(o.matrixWorld.elements[i]); });","B = [], M = []; E.scene.traverse(o => { if (o.isSkinnedMesh && o.skeleton && o.skeleton.bones[0]) { const e = o.skeleton.bones[0].matrixWorld.elements; M.push([o.geometry.attributes.position.count, e[12].toFixed(2), e[14].toFixed(2), o.skeleton]); } }); M.sort((a, b) => a[0] - b[0] || a[1] - b[1] || a[2] - b[2]); { const had = new Set(); for (const m of M) for (const o of m[3].bones) if (!had.has(o)) { had.add(o); for (let i = 0; i < 16; i++) B.push(o.matrixWorld.elements[i]); } }")
open(p,'w',encoding='utf-8').write(s); print('ok')
