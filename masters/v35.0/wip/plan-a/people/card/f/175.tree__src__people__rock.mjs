/* rock.mjs · SOMEBODY WHO STANDS, STANDS (25 Dec 2026; the first thing a fresh judge held against two versions of one chapter alike: "everybody rocks from foot to foot without stopping, by up to a third of the picture, while the lens stays where it is"). It is the library takes' own idle: measured on episode 5 chapter 3, Idle_3 carries the hips
   6.6 cm and the head 11.8 cm from side to side and back every four or five seconds, for as long as it plays: 14 to 25 parts in a hundred of a phone's picture.
   WHAT PEOPLE DO. Standing quietly they sway by millimetres: the point their weight stands on wanders at about 9 mm a second round one place (100 young adults: pmc.ncbi.nlm.nih.gov/articles/PMC10170532). Left to stand as they like for half an hour they keep to one place and now and then go over to another, side to side once in 199 seconds, give or take 148
   (Duarte and Zatsiorsky, Patterns of center of pressure migration during prolonged unconstrained standing, Motor Control 1999, 3: 12 to 27; ten young adults). So: rest, and now and then a change of leg. A film shows somebody for ten seconds, not for half an hour, and people who wait or talk change oftener than people on a force plate: the half minute between
   two changes here, and the 6 cm the hips go in one, are MAIN's numbers and not the study's.
   WHAT IS LAID (`rock: true`, or how much of the take's own rocking is let through, 0.3): of every standing take the slow going from side to side, of the hips and of the trunk over them, is taken down to that share; what else the take does (the breath, a turn of the chest, the arms) is as it was. The weight stands on one leg and goes over to the other in a
   second and a half every 26 to 40 seconds, never two people at once, by the film's own clock. The feet are where they were, the legs laid to them again; the head looks where it looked */
export function rockKit(THREE, L) {
  const { smo, c01, clipOf, kindOf, lineOf, feet } = L, D2R = Math.PI / 180, SHARE = 0.3, WAY = 0.032, TIP = 2.4 * D2R, V = () => new THREE.Vector3(), Q = () => new THREE.Quaternion(), M = new THREE.Matrix4(), fwd = V(), side = V(), v = V(), a = Q(), b = Q(), w = Q(), w0 = Q(), hd = Q(), r1 = Q();
  const chance = (n) => { const x = Math.sin(n * 12.9898 + 4.1414) * 43758.5453; return x - Math.floor(x); }, seedOf = (s) => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) % 9973; return h; };
  /* which leg they stand on at `t`, -1 to 1: one change in every stretch of `P` seconds, somewhere in the middle of it, never as far twice */
  function legAt(seed, t) { const P = 26 + 14 * chance(seed), u = t / P + chance(seed + 1), k = Math.floor(u), at = (k + 0.2 + 0.6 * chance(seed + 7 * k)) * P, z = (u * P - at) / (1.4 + 0.5 * chance(seed + 3 * k)), s = ((k + seed) % 2 + 2) % 2 < 1 ? 1 : -1, big = (n) => 0.65 + 0.35 * chance(seed + 11 * n); return s * (big(k) - (big(k) + big(k + 1)) * smo(c01(z))); }
  /* how far a take's joint is tipped about the body's own forward line, from the middle of the take */
  const tipped = (C, q, t, ax) => { C.still(q, a); b.fromArray(q.at.evaluate(t)); a.invert().multiply(b); if (a.w < 0) a.set(-a.x, -a.y, -a.z, -a.w); return 2 * Math.atan2(a.x * ax.x + a.y * ax.y + a.z * ax.z, a.w); };
  return { legAt, lay(X, d, cut, F) {
    if (!X.leg) return false; const S = X.rk || (X.rk = { q: 0, B: null }), still = X.stepping > 0.02 || X.speed > 0.12 ? 0 : 1; S.q = cut ? still : c01(S.q + (still ? d / 1.2 : -d / 0.4)); const K = smo(c01((X.how.stand - 0.05) / 0.95)) * smo(S.q); if (!(K > 1e-3)) return false;
    const line = X.line || (X.line = lineOf(X)); if (!line) return false; const share = X.o.rock === true ? SHARE : +X.o.rock, seed = X.o.seed ?? (S.seed || (S.seed = seedOf(X.name))), leg = legAt(seed, F.t + (S.film === F.id ? S.off : ((S.film = F.id), (S.off = seedOf(F.id) % 97))));
    X.group.updateWorldMatrix(false, false); for (const o of X.over) o.updateWorldMatrix(false, false); X.hips.updateWorldMatrix(false, false); for (const l of X.leg) l.up.updateWorldMatrix(false, true); feet.keep(X); const ry = X.facing(); fwd.set(Math.sin(ry), 0, Math.cos(ry)); side.set(Math.cos(ry), 0, -Math.sin(ry));
    /* every joint of the trunk as it stands in the world, its own forward line, and how far the takes tip it */
    if (!S.B || S.B[0].b !== X.hips) S.B = [{ b: X.hips, mid: [] }, ...line].map((e, i, A) => ({ ...e, ax: V(), tip: 0, trunk: i <= X.spine.length }));
    w.setFromRotationMatrix(M.extractRotation(X.hips.matrixWorld)); w0.copy(w); S.B.forEach((e, i) => { if (i) { for (const o of e.mid) w.multiply(o.quaternion); w.multiply(e.b.quaternion); } if (e.trunk) { e.ax.copy(fwd).applyQuaternion(r1.copy(w).invert()); e.tip = 0; } }); hd.copy(w);
    let off = 0; const par = X.hips.parent, sc = par.matrixWorld.getMaxScaleOnAxis() || 1; v.copy(side).applyQuaternion(r1.setFromRotationMatrix(M.extractRotation(par.matrixWorld)).invert());
    for (const n in X.w) { const ww = X.w[n]; if (!(ww > 0.01) || kindOf(n) !== 'stand') continue; const C = clipOf(THREE, X, n), t = X.acts[n].time; if (!C) continue; const by = C.by || (C.by = new Map(C.Q.map(q => [q.b, q]))); for (const e of S.B) { const q = e.trunk && by.get(e.b); if (q) e.tip += ww * tipped(C, q, t, e.ax); } if (C.H) { const m = C.hipsMid(), p = C.H.evaluate(t); off += ww * ((p[0] - m.x) * v.x + (p[1] - m.y) * v.y + (p[2] - m.z) * v.z); } }
    /* the hips aside, then the trunk over them: what is let through of the takes' own, and the leg they stand on; the side that carries nothing hangs a little, the shoulders tip the other way over it */
    X.hips.position.addScaledVector(v, K * (-(1 - share) * off + leg * WAY / sc)); const n = X.spine.length, tip = leg * TIP; w.copy(w0); S.B.forEach((e, i) => { if (i) for (const o of e.mid) w.multiply(o.quaternion);
      if (i === S.B.length - 1) { e.b.quaternion.copy(r1.copy(w).invert().multiply(hd)); return; }
      if (e.trunk) { r1.setFromAxisAngle(e.ax, K * (-(1 - share) * e.tip + (i ? -1.2 * tip / n : tip))); e.b.quaternion.multiply(r1); } if (i) w.multiply(e.b.quaternion); else w.multiply(r1); });
    X.hips.updateWorldMatrix(false, false); for (const l of X.leg) l.up.updateWorldMatrix(false, true); feet.back(X); return true;
  } };
}
=====ED9
import os,sys
D=sys.argv[1]+'/'
def ed(f,pairs):
    s=open(D+f,encoding='utf-8').read()
    for a,b in pairs:
        assert s.count(a)==1,(f,a[:110],s.count(a)); s=s.replace(a,b)
    open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
ed('index.mjs',[
 ("import { stepsKit } from './steps.mjs';","import { stepsKit } from './steps.mjs'; import { rockKit } from './rock.mjs';"),
 ("STEPS = stepsKit(THREE, ENG);","STEPS = stepsKit(THREE, ENG), ROCK = rockKit(THREE, { smo, c01, clipOf, kindOf, lineOf, feet: FEET });"),
 ("SEAT.lay(X); shoulders(X); } if (X.carried","SEAT.lay(X); shoulders(X); } if (X.o.rock && !X.carried && ROCK.lay(X, d, c, F)) X.did = true; if (X.carried"),
 ("     open  [none]    {","     rock  [none]    true, or a share: who stands, stands: a standing take's rocking from side to side let through to that share (0.3), and now and then a change of leg (rock.mjs). For who is seen near and still\n     open  [none]    {"),
])
ed('feet.mjs',[
 ("  }, forget(X) {","  },\n  /* both feet as they stand now, and the legs laid to them again after something above them has moved (rock.mjs) */\n  keep(X) { const K = X.kept || (X.kept = [0, 1].map(() => ({ p: V(), q: new THREE.Quaternion() }))); for (const i of T2) { at(X.leg[i].foot, K[i].p); turnOf(X.leg[i].foot, K[i].q); } },\n  back(X) { const ry = X.facing(), sy = Math.sin(ry), cy = Math.cos(ry); for (const i of T2) { const l = X.leg[i]; legTo(l, X.kept[i].p, sy, cy); setTurn(l.foot, X.kept[i].q); } },\n  forget(X) {"),
])
print('nine')
