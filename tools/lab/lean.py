# lean.py <lab> <name> <film expr {T, X}> [step]: how far each person's back leans from upright, and how far their head is from over their feet, at every step of a film played IN ORDER
# from its first frame, as the game plays it (a bend laid on again each frame adds up only when frames follow one another): the worst, and every stretch past 14 degrees
import sys, json; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from hot import *
lab, name, expr = sys.argv[1:4]; st = float(sys.argv[4]) if len(sys.argv) > 4 else 0.1
for i in range(40):
    if '2' in put(lab,'1+1',60): break
r = put(lab, "(()=>{ yaw.position.set(WORLD_AT.spawn.x, EYE, WORLD_AT.spawn.z); yaw.rotation.y = WORLD_AT.spawn.ry; pitch.rotation.x = 0; yaw.updateMatrixWorld(true); const R=(%s); window.LX=R; R.X.begin(F1.api,F1.s); return String(R.T.end); })()" % expr, 120)
end = float(re.search(r'"(?:\\")?([\d.]+)', r).group(1)); t = 0.0; rows = []
while t < end:
    e = min(end, t + 12)
    r = put(lab, """(()=>{ const {X}=window.LX, out=[], v=new THREE.Vector3(), w=new THREE.Vector3(); const B=(P,n)=>slBone(P,n);
      for (let t=%f; t<%f; t+=%f) { X.frame(t); const row=[+t.toFixed(2)]; for (const n of ['cheryl','zavier']) { const P=cast[n]; if (!P||!P.ready||P.hidden||!P.group.visible) { row.push(null); continue; }
        P.group.updateWorldMatrix(true,true); const h=B(P,'Hips'), k=B(P,'neck')||B(P,'Neck'); h.getWorldPosition(v); k.getWorldPosition(w); w.sub(v); const ry=P.group.rotation.y; const up=w.y/w.length(); const fwd=w.x*Math.sin(ry)+w.z*Math.cos(ry);
        row.push([+(Math.acos(Math.max(-1,Math.min(1,up)))*57.3).toFixed(1), +(Math.atan2(fwd,w.y)*57.3).toFixed(1)]); } out.push(row); } return JSON.stringify(out); })()""" % (t, e, st), 180)
    m = re.search(r's "(.*)"\s*$', r, flags=re.S); rows += json.loads(m.group(1).replace('\\"', '"')) if m else []; t = e
for k, n in ((1, 'Cheryl'), (2, 'Zavier')):
    q = [(r[0], r[k][0], r[k][1]) for r in rows if r[k]]
    if not q: continue
    w = max(q, key=lambda a: a[1]); bad = [a for a in q if a[1] > 14]; runs = []
    for a in bad:
        if runs and a[0] - runs[-1][1] < 0.35: runs[-1][1] = a[0]; runs[-1][2] = max(runs[-1][2], a[1])
        else: runs.append([a[0], a[0], a[1]])
    print('%-10s %-7s %4d frames, worst %.1f deg (%.1f %s) at %.1f s; past 14: %s' % (name, n, len(q), w[1], abs(w[2]), 'forward' if w[2] > 0 else 'back', w[0], ', '.join('%.1f-%.1f s (%.0f)' % tuple(x) for x in runs) or 'none'), flush=True)
