# doorclip.py <lab> <name> <film expr> [step] : a person's posed SKIN against each hotel door's leaf as it stands at that moment, all through a film played in order: how deep any of it is inside the leaf (R87: "the door clips through her body")
import sys, json, re; sys.path.insert(0,__import__('os').path.dirname(__import__('os').path.abspath(__file__)))
from hot import *
lab, name, expr = sys.argv[1:4]; st = float(sys.argv[4]) if len(sys.argv) > 4 else 0.1
for i in range(40):
    if '2' in put(lab,'1+1',60): break
r = put(lab, "(()=>{ yaw.position.set(WORLD_AT.spawn.x, EYE, WORLD_AT.spawn.z); yaw.updateMatrixWorld(true); const R=(%s); window.DX=R; R.X.begin(F1.api,F1.s); return String(R.T.end); })()" % expr, 120)
end = float(re.search(r'"(?:\\")?([\d.]+)', r).group(1)); t = 0.0; rows = []
while t < end:
    e = min(end, t + 8)
    r = put(lab, """(()=>{ const {X}=window.DX, out=[], v=new THREE.Vector3(), inv=new THREE.Matrix4(); const DS=[[9,'914'],[9,'916'],[12,'1203']].map(([F,n])=>[n,FLOORS[F]&&FLOORS[F].doors[n]]).filter(q=>q[1]&&q[1].piv);
      for (let t=%f; t<%f; t+=%f) { X.frame(t); for (const [n,D] of DS) { if (!(D.k>0.01)) continue; D.piv.updateWorldMatrix(true,true); inv.copy(D.piv.matrixWorld).invert(); const hx=D.piv.matrixWorld.elements[12], hz=D.piv.matrixWorld.elements[14];
        for (const w of ['cheryl','zavier']) { const P=cast[w]; if (!P||!P.ready||P.hidden||!P.group.visible) continue; const g=P.group.position; if (Math.hypot(g.x-hx,g.z-hz)>1.9) continue; P.group.updateWorldMatrix(true,true); let deep=0, cnt=0;
          P.group.traverse(o=>{ if (!o.isSkinnedMesh||!o.visible||!o.geometry.attributes.position) return; const N=o.geometry.attributes.position.count, s=Math.max(1,Math.floor(N/900)); for (let i=0;i<N;i+=s) { o.getVertexPosition(i,v); v.applyMatrix4(o.matrixWorld).applyMatrix4(inv); if (v.z>0.0&&v.z<0.93&&v.y>0.02&&v.y<2.05&&Math.abs(v.x)<0.022) { cnt++; deep=Math.max(deep,Math.min(0.93-v.z,0.022-Math.abs(v.x)+0.0)); } } });
          if (cnt) out.push([+t.toFixed(2),n,w,cnt,+D.k.toFixed(2)]); } } } return JSON.stringify(out); })()""" % (t, e, st), 240)
    m = re.search(r's "(.*)"\s*$', r, flags=re.S); rows += json.loads(m.group(1).replace('\\"', '"')) if m else [['?', r[:200]]]; t = e
if not rows: print('%-8s clear: nobody\'s skin in any door\'s leaf' % name, flush=True)
else:
    G = {}
    for r in rows:
        if r[0] == '?': print(name, 'ERROR', r[1]); continue
        G.setdefault((r[1], r[2]), []).append(r)
    for (n, w), q in G.items(): print('%-8s door %s through %s: %.1f to %.1f s, at most %d of 900 points (door %.2f open)' % (name, n, w, q[0][0], q[-1][0], max(a[3] for a in q), q[[a[3] for a in q].index(max(a[3] for a in q))][4]), flush=True)
