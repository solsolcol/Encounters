import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
i=s.index("  /* ---- a body that comes round no faster than people do:"); j=s.index("  /* the spine, the neck and the head, one under the other from the hips up")
new=r"""  /* ---- a body that comes round no faster than people do, and gathers that and spends it as people do: the hips are a fifth of a second behind the way the chapter turns them and never past `most`, so the head is there first, the chest after it, the hips last (lead, below); what is left of a quick turn is made as the walk begins */
  function turned(X, d, cut) {
    const G = X.group.rotation, S = X.trn || (X.trn = { e: 0, w: 0, was: null }), y = G.y, most = (X.o.turns || 165) * D2R; X.aim = y; if (cut || S.was == null || X.carried) { S.was = y; S.e = S.w = 0; return; } if (d < 1e-4) { G.y = y - S.e; return; }
    const r = L.angDiff(S.was, y); S.was = y; X.aim = y; if (Math.abs(r) > (4 + 900 * d) * D2R) { S.e = S.w = 0; return; }      // (a jump is the easing's to mend, not this)
    if (Math.abs(r) / d > (X.o.pace === false ? most * 0.8 : 30 * D2R) || Math.abs(S.e) > 1e-3) { S.e += r; if (X.o.pace === false) { const want = Math.max(-most, Math.min(most, S.e / 0.13)); S.w += (want - S.w) * (1 - Math.exp(-d / 0.05)); } else { const want = Math.max(-most, Math.min(most, S.e / 0.2)); S.w += Math.max(-13 * d, Math.min(13 * d, want - S.w)); }
      let g = S.w * d; if (Math.abs(g) > Math.abs(S.e) && g * S.e > 0) { g = S.e; S.w = g / d; } S.e -= g; if (Math.abs(S.e) < 2e-3 && Math.abs(r) / d < 0.2) { S.e = S.w = 0; } G.y = y - S.e; } else S.w = r / d;
  }
  /* ---- A WALK ON THE BODY. The chapter's own take, on the chapter's own clock: steps as long and as many a second as the chapter has them (25 Dec 2026, a fresh judge on the first man who wore this library: a walk timed to the ground went in short quick steps, and a turn made on the standing take was a man swung round in a half-crouch, his arms in one pose; both lost to the chapter's own). What is laid:
     how much of the walk is on the body, by the body's own speed as it sets off and stops; coming round on the spot, half of the walk's own legs, two steps a second, whatever the chapter has under them (E5C4-MOVE's way of turning the nine of episode 5 chapter 4, its journey); the walk goes on under somebody still going when the chapter has let it go; and only where a chapter goes over
     the ground a third faster or slower than its steps do, and goes on so, a clock of its own: the steps a little quicker or slower, the rest of it in their length */
  const isDown = (g, i, ph) => { const [a, b] = g.down[i]; return a < b ? ph >= a && ph < b : ph >= a || ph < b; }, near = (a, b, most) => a + Math.max(-most, Math.min(most, b - a));
  const LEGS = /run|jog|flee|hurr|sprint|start|stop|turn|_to_|sit|stair|limp|wounded|carry|push|back/i, RESTS = /idle|breath|wait|pocket|stand(?!_and)/i, ACTS = /talk|chat|gest|listen|expl|point|look|wave|phone|sing|pray|wai|bow|cry|laugh|tremb|scare/i;
  function walkOf(X) { if (X.legs1 === undefined || X.legs0 !== X.acts) { X.legs0 = X.acts; X.legs1 = null; for (const n in X.acts) if (kindOf(n) === 'walk' && !LEGS.test(n)) { const g = gaitOf(THREE, X, n); if (g && g.pace > 0.3 && g.pace < 2.4 && (!X.legs1 || n === 'Walking')) X.legs1 = n; } } return X.legs1; }
  /* what a walk is lessened toward: how they stand at rest (a take that only stands, theirs), else the middle of the walk itself with the trunk of the take they stood in */
  function restOf(X) { if (X.rest1 === undefined || X.rest0 !== X.acts) { X.rest0 = X.acts; X.rest1 = null; for (const n in X.acts) if (kindOf(n) === 'stand' && RESTS.test(n) && !ACTS.test(n) && clipOf(THREE, X, n)) { X.rest1 = n; break; } } return X.stood && RESTS.test(X.stood) && !ACTS.test(X.stood) && X.acts[X.stood] ? X.stood : X.rest1; }
  const byBone = (C) => C.by || (C.by = new Map(C.Q.map(u => [u.b, u])));
  function paced(X, d, cut) {
    X.con = null; if (X.o.pace === false || !X.leg) return; let n = null, ww = 0; for (const k in X.w) { const kd = X.w[k] > 0 ? kindOf(k) : null; if (kd === 'walk' && X.w[k] > ww) { ww = X.w[k]; n = k; } else if (kd === 'stand' && X.w[k] > 0.6) X.stood = k; }
    const S = X.pc || (X.pc = { n: null, fn: null, ft: 0, ph: 0, rate: 1, r: 1, r0: 1, m: 0, mw: 0, own: 0, off: 0, on: 0, mine: false, fits: true, long: 1, mid: 0 }), w = (X.trn && X.trn.w) || 0, v = X.speed, sf = X.soft || {}, vr = sf.v || 0, round = v > 0.25 ? 0 : c01(Math.abs(w) / (95 * D2R)); if (cut) { S.n = null; S.m = S.mw = S.off = S.on = 0; S.mine = false; S.fn = null; }
    if (!n || ww < 0.04) { n = S.n && S.m > 0.01 ? S.n : round > 0.25 && X.how.stand > 0.9 && !X.carried ? walkOf(X) : null; if (!n) { S.n = null; S.m = S.mw = S.own = 0; S.mine = false; S.fits = true; S.fn = null; return; } ww = X.w[n] || 0; }
    const C = clipOf(THREE, X, n), g = gaitOf(THREE, X, n), pc = (X.o.paces && X.o.paces[n]) || (g && g.pace), act = X.acts[n]; if (!C || !pc || !act) return; const D = C.len, t = act.time, back = act.timeScale < 0 ? -1 : 1, going = ww > 0.02;
    /* the chapter's clock, as it goes: how much of the take a second */
    if (going) { if (S.fn === n && d > 1e-4) { let s = t - S.ft; const T = act.getClip().duration; if (s < -T / 2) s += T; else if (s > T / 2) s -= T; const r = Math.min(3, Math.abs(s) / d); S.r = S.on > 0.05 ? S.r + (r - S.r) * (1 - Math.exp(-d / 0.12)) : r; S.on += d; } else { S.on = 0; S.r = 1; } S.fn = n; S.ft = t; }
    if (S.n !== n) { S.n = n; S.off = 0; S.mine = !going; S.m = cut ? S.m : ww; S.mw = 0; if (going) S.ph = Math.max(0, Math.min(D - 1e-3, t - C.t0)); else { S.r0 = 1; S.rate = 1; const first = w > 0 ? 0 : 1, at = g.go && g.go[first] && g.go[first][0]; S.ph = Math.max(0, (at || 0) - 0.04 * D); } }
    if (!S.mine) { S.off = going && ww > 0.9 && vr > 0.3 && Math.abs(vr / Math.max(0.05, S.r * pc) - 1) > 0.33 ? S.off + d : 0; if (S.off > 0.6 || !going) { S.mine = true; S.r0 = S.r > 0.2 ? S.r : 1; S.rate = S.r; } }
    if (!S.mine) { S.rate = S.r; S.ph = Math.max(0, Math.min(D - 1e-3, t - C.t0)); }
    else { const want = v > 0.25 ? S.r0 * Math.max(0.8, Math.min(1.25, Math.sqrt(v / (S.r0 * pc)))) : Math.max(round * 1.9 * g.half, going && !(round > 0) ? S.r0 * 0.8 : 0); S.rate += (want - S.rate) * (1 - Math.exp(-d / 0.12)); S.ph = (((S.ph + back * S.rate * d) % D) + D) % D; }
    /* how much of it: the whole at the pace the chapter goes, less while the body is still gathering it, half for a turn on the spot; somebody a chapter has walk where they are, facing one way, goes on doing it */
    const ref = Math.max(0.25, Math.min(Math.max(0.3, S.rate) * pc, Math.max(sf.top || 0, vr))), meant = going && ww > 0.9 && vr < 0.05 && v < 0.05 && Math.abs(w) < 0.2, short = Math.max(0.55, Math.min(1, v / (0.88 * ref))), to = meant ? 1 : v > 0.25 ? short : Math.max(0.5 * round, v / 0.25 * 0.55);
    if (cut) { S.m = ww > 0.9 && vr < 0.05 ? 1 : to || ww; S.mw = 0; } else { S.mw = near(S.mw, Math.max(-3.4, Math.min(3.4, (to - S.m) / 0.1)), 40 * d); S.m = c01(S.m + S.mw * d); } const M = S.m; S.own = M; S.fits = !S.mine;
    { const pose = Math.max(0.3, S.rate) * pc * Math.max(0.35, M), q = v / pose; S.mid = g.mid; S.long = v > 0.25 ? (q > 0.8 && q < 1.25 && !S.mine ? 1 : Math.min(1.35, q)) : Math.max(0.6 * round, meant ? 1 : c01(v / pose)); } if (g.down && M > 0.2 && (v > 0.05 || round > 0.05)) X.con = [isDown(g, 0, S.ph / D), isDown(g, 1, S.ph / D)];
    if (!S.mine && Math.abs(M - ww) < 0.004) return; X.did = true;
    const more = M > ww && ww < 0.999 ? (M - ww) / (1 - ww) : 0, less1 = M < ww ? 1 - M / ww : 0, rn = less1 > 1e-3 ? restOf(X) : null, T = rn ? clipOf(THREE, X, rn) : null, st = !T && less1 > 1e-3 && X.stood && X.acts[X.stood] ? clipOf(THREE, X, X.stood) : null, tb = T || st;
    for (const q of C.Q) { C.turn(q, S.ph, _r); if (S.mine && ww > 1e-3) { _q.fromArray(q.at.evaluate(t)); _q.invert().premultiply(_r); if (_q.w < 0) _q.set(-_q.x, -_q.y, -_q.z, -_q.w); q.b.quaternion.premultiply(_s.identity().slerp(_q, ww)); } if (more > 1e-3) q.b.quaternion.slerp(_r, more);
      else if (less1 > 1e-3) { if (q.trunk === undefined) q.trunk = q.b === X.hips || X.spine.includes(q.b); const o = (T || q.trunk) && tb ? byBone(tb).get(q.b) : null; q.b.quaternion.slerp(o ? tb.still(o, _w) : C.still(q, _w), less1); } }
    if (C.H) { const h = X.hips.position; let { x, y, z } = C.hipsAt(S.ph, _e); if (S.mine) { const b = C.H.evaluate(t); h.x += (x - b[0]) * ww; h.y += (y - b[1]) * ww; h.z += (z - b[2]) * ww; } let k1 = more; if (less1 > 1e-3) { const m = tb && tb.hipsMid(); k1 = m ? less1 : 0; if (m) { x = m.x; y = m.y; z = m.z; } }
      if (k1 > 1e-3) { const hl = X.hl; let ax = x - h.x, ay = y - h.y, az = z - h.z;
        if (hl && (hl.px || hl.pz)) { _p.set(0, 1, 0).transformDirection(_m4.copy(X.hips.parent.matrixWorld).invert()); const o = more > 0 ? 1 - ww : 0, k = (ax - o * x) * _p.x + (ay - o * y) * _p.y + (az - o * z) * _p.z; ax = o * x + k * _p.x; ay = o * y + k * _p.y; az = o * z + k * _p.z; }      // (one held by the hips: the chapter's group makes up for what its other take stands aside; only the walk's own way and its height are added)
        h.x += ax * k1; h.y += ay * k1; h.z += az * k1; } }
  }
"""
s=s[:i]+new+s[j:]
# somebody still turned away from where they are to go gets there as they come round, not sideways
s=ed(s,"      else { const k = 1 - Math.exp(-d / T); S.ux += (rx - S.ux) * k; S.uz += (rz - S.uz) * k; S.ex += (rx - S.ux) * d; S.ez += (rz - S.uz) * d; const e = Math.hypot(S.ex, S.ez); if (e > 0.4) { S.ex *= 0.4 / e; S.ez *= 0.4 / e; } }",
"      else { const off = X.o.pace !== false && X.trn && Math.abs(X.trn.e) > 0.3 && X.goes != null ? Math.abs(L.angDiff(X.group.rotation.y - X.trn.e, X.goes)) : 0, f = off > 0.8 ? smo(c01((1.75 - off) / 0.95)) : 1, far = f < 1 || S.late ? 0.7 : 0.4, e0 = Math.hypot(S.ex, S.ez), up = S.late && f === 1 && e0 > 0.3 && rv > 0.4 ? 1.1 : 1; if (f < 1) S.late = true; else if (e0 < 0.3) S.late = false;      // (what they are behind by for having turned first is walked in again, a tenth quicker)\n        const k = 1 - Math.exp(-d / T); S.ux += (rx * f * up - S.ux) * k; S.uz += (rz * f * up - S.uz) * k; S.ex += (rx - S.ux) * d; S.ez += (rz - S.uz) * d; const e = Math.hypot(S.ex, S.ez); if (e > far) { S.ex *= far / e; S.ez *= far / e; } }")
save('index.mjs',s)
f=load('feet.mjs')
f=ed(f,"else { lead(F.sh, F.shv, to, 11, d); F.sh = c01(O[0]); F.shv = O[1]; } if (F.sh < 5e-3 && !to) F.sh = F.shv = 0; }","else { lead(F.sh, F.shv, to, 11, d); F.sh = Math.max(-0.35, Math.min(1, O[0])); F.shv = O[1]; } if (Math.abs(F.sh) < 5e-3 && !to) F.sh = F.shv = 0; }")
f=ed(f,"m.cut = sh > 0 ? (hl + X.pc.mid - m.lz) * sh : 0;","m.cut = sh ? (hl + X.pc.mid - m.lz) * sh : 0;")
f=ed(f,"to = X.con ? -Math.max(0, m.hi) * 0.75 * sh : 0;","to = X.con && sh > 0 ? -Math.max(0, m.hi) * 0.5 * sh : 0;")
f=ed(f,"if (X.con && !F.f[1 - i].down && (w.x - h.x) * vx + (w.z - h.z) * vz < 0) F.hurry = c01((r / most - 0.78) / 0.22);","if (X.con && X.pc.mine && !F.f[1 - i].down && (w.x - h.x) * vx + (w.z - h.z) * vz < 0) F.hurry = c01((r / most - 0.9) / 0.1);")
save('feet.mjs',f); print('twentytwo')
=====ED23
import os,sys
D=sys.argv[1]+'/'
def load(f): return open(D+f,encoding='utf-8').read()
def save(f,s): open(D+f+'.new','w',encoding='utf-8').write(s); os.replace(D+f+'.new',D+f)
def ed(s,a,b,n=1):
    assert s.count(a)==n,(a[:110],s.count(a)); return s.replace(a,b)
s=load('index.mjs')
s=ed(s,"stop = rv <= 0.08; S.top = Math.max(rv, (S.top || 0) * Math.exp(-d / 3));","stop = rv <= 0.08;")
s=ed(s,"    const walking = X.how.walk > 0.02 || X.o.soft === 2; S.n++;","    const walking = X.how.walk > 0.02 || X.o.soft === 2; S.n++; S.top = Math.max(rv, (S.top || 0) * Math.exp(-d / 3));")
s=ed(s,"meant = going && ww > 0.9 && vr < 0.05 && v < 0.05 && Math.abs(w) < 0.2,","meant = ((S.there = going && ww > 0.9 && S.r > 0.2 && vr < 0.05 && v < 0.05 && Math.abs(w) < 0.2 ? (S.there || 0) + d : 0) > 0.35 || (cut && S.there > 0)),")
save('index.mjs',s); print('twentythree')
