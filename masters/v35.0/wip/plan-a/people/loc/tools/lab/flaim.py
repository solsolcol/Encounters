# flaim.py <lab> [film ...]: WHO THE FILM'S LIGHT IS AIMED BY, through every film: the stretches where the person it is aimed by is not in the picture while someone else's head is
import os,sys,json,re,time; from hot import *
sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'../filmcheck')); from pagefn import pagefn
lab=sys.argv[1]; src=pagefn('e5c5')
head=src[:src.index("if (!NAME) return JSON.stringify(Object.keys(FILMS));")]
body=r"""
  if (!NAME) return JSON.stringify(Object.keys(FILMS));
  let X, T, CL; camera.position.set(0, 0, 0); if (NAME !== 'open' && typeof WORLD !== 'undefined') { try { if (WORLD.cabAt) WORLD.cabAt(null); if (WORLD.taxiAt) WORLD.taxiAt(null); } catch (e) {} } [X, T, CL] = FILMS[NAME](); X.begin(F1.api, F1.s); const END = T.end != null ? T.end : T.stop;
  const M = new THREE.Matrix4(), q = V(), c = V(), sm = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  const inFrame = (P) => { if (!P || !P.ready || !P.group.visible) return 0; if (P.head) { P.head.updateWorldMatrix(true, false); P.head.getWorldPosition(q); } else { P.group.getWorldPosition(q); q.y += 1.5; }
    q.applyMatrix4(M); const zv = -q.z; if (zv < 0.1) return 0; q.applyMatrix4(camera.projectionMatrix); return (1 - sm(1.0, 1.3, Math.abs(q.x))) * (1 - sm(1.0, 1.3, Math.abs(q.y))) * sm(0.1, 0.4, zv); };
  const R = []; let cur = null;
  for (let t = 0; t < END - 0.02; t += 0.2) { X.frame(t); camera.updateMatrixWorld(true); camera.getWorldPosition(c); M.copy(camera.matrixWorld).invert();
    const C = cast.cheryl, A = C && C.ready && C.group.visible ? C : people.find(p => p.ready && p.group.visible); const wA = inFrame(A); let wo = 0, on = [];
    for (const n of Object.keys(cast)) { const P = cast[n]; if (!P || P === A) continue; const w = inFrame(P); if (w > 0.02) { wo += w; on.push(n + ':' + w.toFixed(2)); } }
    const b = (1 - wA) * Math.min(1, wo), key = F1.shot + '|' + on.map(s => s.split(':')[0]).join('+');
    let lit = null, bw = 0; for (const n of Object.keys(cast)) { const P = cast[n]; if (!P || P === A) continue; const w = inFrame(P); if (w > bw) { bw = w; lit = P; } }
    let wOld = 0, wNew = 0, ang = 0, fc = 0;
    if (lit && A) { const L = (typeof flShot !== 'undefined' && flShot) || FILMLIGHT[WORLD.lookName ? WORLD.lookName() : 'ROOM'] || FILMLIGHT.ROOM, sd = L.side || 1; fc = L.face ? L.face[0] : 0;
      const dirTo = (P) => { const p = V(); P.group.getWorldPosition(p); const v = V(p.x - c.x, 0, p.z - c.z); if (v.lengthSq() < 1e-6) v.set(0, 0, -1); return v.normalize(); };
      const fdOf = (v) => V(-v.x - sd * 0.55 * v.z, 0.12, -v.z + sd * 0.55 * v.x).normalize(), vo = dirTo(A), vn = dirTo(lit), fw = V(); lit.head ? lit.head.getWorldDirection(fw) : fw.set(Math.sin(lit.group.rotation.y), 0, Math.cos(lit.group.rotation.y));
      const g = V(Math.sin(lit.group.rotation.y), 0, Math.cos(lit.group.rotation.y)); const cl = (x) => Math.min(1, Math.max(0, x));
      wOld = cl((g.dot(fdOf(vo)) + 0.42) / 1.42); wNew = cl((g.dot(fdOf(vn)) + 0.42) / 1.42); ang = Math.acos(Math.max(-1, Math.min(1, vo.dot(vn)))) * 57.3; }
    if (b > 0.02) { if (cur && cur.key === key && t - cur.t1 < 0.45) { cur.t1 = +t.toFixed(2); cur.b = Math.max(cur.b, +b.toFixed(2)); cur.wOld = Math.min(cur.wOld, +wOld.toFixed(2)); cur.wNew = Math.min(cur.wNew, +wNew.toFixed(2)); cur.ang = Math.max(cur.ang, Math.round(ang)); } else { cur = { key, shot: F1.shot, t0: +t.toFixed(2), t1: +t.toFixed(2), b: +b.toFixed(2), on: on.join(' '), by: A ? A.key : 'none', wA: +wA.toFixed(2), wOld: +wOld.toFixed(2), wNew: +wNew.toFixed(2), ang: Math.round(ang), fc: +fc.toFixed(2) }; R.push(cur); } } }
  if (X.end) X.end(); return JSON.stringify({ film: NAME, secs: +END.toFixed(1), R }); }"""
def call(name):
    r=put(lab,"((%s%s)(%s,{}))"%(head,body,json.dumps(name)),900); m=re.search(r's "(.*)"\s*$',r,re.S)
    return json.loads(json.loads('"'+m.group(1)+'"')) if m else r[:900]
films=sys.argv[2:] or call('')
for f in films:
    d=call(f)
    if isinstance(d,str): print(f,'ERROR',d[:600]); continue
    print('%-10s %6.1f s  %d stretches'%(d['film'],d['secs'],len(d['R'])),flush=True)
    for q in d['R']: print('    %7.2f to %7.2f  %-18s her in frame %.2f  seen: %-24s share %.2f  light turned %3d deg  face light on him now %.2f, aimed by him %.2f  (face light %.2f)%s'%(q['t0'],q['t1'],q['shot'],q['wA'],q['on'],q['b'],q['ang'],q['wOld'],q['wNew'],q['fc'],'   <-- DARK FACE' if q['wOld']<0.35 and q['fc']>0.05 and q['b']>0.5 else ''))
