/* v30.0 (E5C2, R28: "his talking animations seem to loop in a very abrupt jerky manner, whats up with that?"): A TAKE'S LOOP,
   MEASURED. Darren's seated talk (Meshy's Sitting_Answering_Questions on his own rig) sampled every 1/30 s over its whole
   length, every bone's turn written down; then (1) the jump at each loop the game makes today: the opening film's slice
   (0.4 s to 3.6 s, jumped back to its start) and the play's whole take repeated (its end straight back to its start), and
   (2) the windows of 2.5 s and more whose end meets their start best, pose and speed both (a loop that matches in pose but
   not in speed still bounces), with the head's widest turn inside each (build 5 kept to its quieter stretch). Distances are
   the summed turn of every bone in degrees (the upper body's weighed double); speeds the same per second.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... [TAKE=Sitting_Answering_Questions] sh tools/bslot.sh node tools/probes/e5c2loop.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const TAKE = process.env.TAKE || 'Sitting_Answering_Questions';
const OUT = process.env.OUT || '/tmp/e5c2loop.json';
const b = await chromium.launch(LAUNCH);
const p = await (await b.newContext({ viewport: { width: 640, height: 480 } })).newPage();
const errs = []; p.on('pageerror', e => errs.push(e.message));
await p.goto(PAGE + '?ch=e5c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForFunction(() => { try { const S = window.__enc.stage; const P = S.films.people().find(q => q.key === 'p52darren'); return S.ready() && P && P.ready; } catch { return false; } }, null, { timeout: 900000, polling: 500 });
const res = await p.evaluate((TAKE) => {
  const S = window.__enc.stage, P = S.films.people().find(q => q.key === 'p52darren');
  const A = P.acts[TAKE]; if (!A) return { err: 'no take ' + TAKE, takes: Object.keys(P.acts) };
  const d = A.getClip().duration, step = 1 / 30, n = Math.floor(d / step) + 1;
  let sk = null; P.group.traverse(o => { if (!sk && o.isSkinnedMesh && o.skeleton) sk = o.skeleton; });
  const bones = sk.bones, upper = bones.map(bn => /spine|neck|head|shoulder|arm|hand|chest/i.test(bn.name) ? 2 : 1);
  const headI = bones.findIndex(bn => /^(mixamorig:?)?head$/i.test(bn.name));
  for (const k in P.acts) P.acts[k].setEffectiveWeight(k === TAKE ? 1 : 0);
  A.play(); A.enabled = true;
  const Q = [], headYaw = [];
  const rest = headI >= 0 ? null : null;
  for (let i = 0; i < n; i++) {
    A.time = Math.min(d - 1e-3, i * step); P.mixer.update(0);
    Q.push(bones.map(bn => [bn.quaternion.x, bn.quaternion.y, bn.quaternion.z, bn.quaternion.w]));
    if (headI >= 0) { const q = bones[headI].quaternion; headYaw.push(2 * Math.atan2(q.y, q.w) * 180 / Math.PI); }
  }
  const ang = (a, c) => { let dot = Math.abs(a[0] * c[0] + a[1] * c[1] + a[2] * c[2] + a[3] * c[3]); dot = Math.min(1, dot); return 2 * Math.acos(dot) * 180 / Math.PI; };
  const dist = (i, j) => { let s = 0; for (let k = 0; k < bones.length; k++) s += upper[k] * ang(Q[i][k], Q[j][k]); return s; };
  const vel = (i) => { const j = Math.min(n - 1, i + 1), h = Math.max(0, i - 1); return Q[j].map((q, k) => [q, Q[h][k]]); };
  /* the speed mismatch at a seam: the step leaving b against the step leaving a, bone by bone */
  const speedGap = (a, bb) => { if (a + 1 >= n || bb + 1 >= n) return 999; let s = 0;
    for (let k = 0; k < bones.length; k++) { const da = ang(Q[a][k], Q[a + 1][k]), db = ang(Q[bb][k], Q[bb + 1][k]); s += upper[k] * Math.abs(da - db); }
    return s / step; };
  const at = (t) => Math.min(n - 1, Math.round(t / step));
  const today = {
    filmSlice: { from: 0.4, to: 3.6, jump: +dist(at(0.4), at(3.6)).toFixed(1), speedGap: +speedGap(at(0.4), at(3.6)).toFixed(1) },
    wholeTake: { from: 0, to: +d.toFixed(3), jump: +dist(0, n - 1).toFixed(1) },
    oneFrameStep: +(Q.slice(1).reduce((s, _, i) => s + dist(i, i + 1), 0) / (n - 1)).toFixed(2),
  };
  const cands = [];
  for (let i = 0; i < n; i++) for (let j = i + Math.round(2.5 / step); j < n - 1; j++) {
    const D = dist(i, j); if (D > today.oneFrameStep * 6) continue;
    let hmax = 0, hmin = 0; for (let k = i; k <= j; k++) { const y = headYaw[k] - headYaw[i]; hmax = Math.max(hmax, y); hmin = Math.min(hmin, y); }
    cands.push({ from: +(i * step).toFixed(3), to: +(j * step).toFixed(3), len: +((j - i) * step).toFixed(2), jump: +D.toFixed(1), speedGap: +speedGap(i, j).toFixed(1), headSpan: +(hmax - hmin).toFixed(1) });
  }
  cands.sort((x, y) => (x.jump + x.speedGap * step * 3) - (y.jump + y.speedGap * step * 3));
  return { take: TAKE, dur: +d.toFixed(3), bones: bones.length, today, best: cands.slice(0, 25), headYaw: headYaw.map(v => +v.toFixed(1)) };
}, TAKE);
fs.writeFileSync(OUT, JSON.stringify(res));
console.log(JSON.stringify({ take: res.take, dur: res.dur, bones: res.bones, today: res.today, err: res.err }, null, 1));
console.log('best loops:'); for (const c of (res.best || []).slice(0, 15)) console.log(JSON.stringify(c));
console.log('errors', errs.length, errs.slice(0, 2).join(' | '));
await b.close();
