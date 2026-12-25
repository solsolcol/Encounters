import sys
p=sys.argv[1]; s=open(p,encoding='utf-8').read()
def rep(a,b):
    global s
    assert s.count(a)==1,(a[:80],s.count(a)); s=s.replace(a,b)
rep("async function fresh(l) {","""/* (and as the opening begins: how long it took from Start to its first picture is not the chapter's, and the clouds, the fans and whoever stands about had run on by as much) */
const allBack = () => { for (const [o, t0] of RUNS) { o.position.set(t0[0], t0[1], t0[2]); o.quaternion.set(t0[3], t0[4], t0[5], t0[6]); o.scale.set(t0[7], t0[8], t0[9]); } slides(t => { const z = SLIDE.get(t) || [0, 0]; t.offset.set(z[0], z[1]); }); for (const m of MIX) { m.time = 0; for (const a of running(m)) if (!a.paused && a.loop !== 2200) a.time = 0; } };
async function fresh(l) {""")
rep("let OP = null; if (E.cine.active()) { if (wanted('opening')) OP = await watch();","let OP = null; if (E.cine.active()) { allBack(); if (wanted('opening')) OP = await watch();")
open(p,'w',encoding='utf-8').write(s); print('ok')
