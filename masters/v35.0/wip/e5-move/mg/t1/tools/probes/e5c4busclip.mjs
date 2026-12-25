/* e5c4busclip.mjs (v32.0, R85, 16 Dec 2026, Chad: "There are some issues with some of the ending cutscenes. Like devotees
   clipping through the bus stop."). EVERY PERSON AGAINST THE BUS STOP THROUGH EVERY ENDING, measured: each ending answered as a
   player answers it (from the question: the chapter's own setPhase('turn')), its film then SOUGHT every STEP seconds from its
   start to its end (a film here is a pure function of its clock, v6.4), and at each moment every person drawn is read as an
   upright body (a circle of R metres from the ground to 1.7 m) against every part of the bus stop's shelter and the bin behind
   it, each part's box in its own model's frame: a body whose circle reaches into a part is a CLIP, written with the moment,
   the person, the part and how deep. One line of JSON an ending (out.jsonl).
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium [ENDS=B,C,D] [STEP=0.2] [R=0.2] [OUT=dir] sh tools/bslot.sh node tools/probes/e5c4busclip.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4busclip'; fs.mkdirSync(OUT, { recursive: true });
const ENDS = (process.env.ENDS || 'B,C,D').split(','), STEP = +(process.env.STEP || 0.2), R = +(process.env.R || 0.2);
/* (16 Dec 2026, R88: PEOPLE=1 reads every pair of people drawn against EACH OTHER too, by their posed skins: every 60th vertex of each
   one's skinned meshes as the film poses them, and the two nearest points of each pair (a bounding box first, so pairs far apart cost
   nothing); a pair nearer than NEAR metres (0.04) is written, with the moment and where. T0 and T1 (a mark of the ending's clock or
   seconds) bound the window read) */
const PEOPLE = !!process.env.PEOPLE, NEAR = +(process.env.NEAR || 0.04), T0 = process.env.T0 || '', T1 = process.env.T1 || '';
/* (17 Dec 2026, R113: "they walk too fast in an awkward and jerky manner"): PACE=1 also writes where every person drawn stands at
   each moment and reads, a person at a time, how fast they go over the ground (m/s, from step to step), how fast that changes
   (m/s a second: a jolt is a spike), and how fast they turn (degrees a second); FAST (1.9 m/s) is a walk too quick for these
   people. SWAPJS=key=file.js serves the chapter's script from disk (filmshots.mjs's own) */
const PACE = !!process.env.PACE, FAST = +(process.env.FAST || 1.9);
const b = await chromium.launch(LAUNCH);
for (const K of ENDS) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
  p.on('console', m => { if (/^e5c4 ending/.test(m.text())) errs.push('WARN ' + m.text()); });
  for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
    await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
  await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 900000 });
  await p.evaluate(() => document.getElementById('startBtn').click());
  await toPlay(p, 900000);
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
  await p.evaluate(() => window.__enc.stage.setPhase('turn'));
  await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 900000, polling: 300 });
  const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
  /* (16 Dec 2026: on a fourth ending in one browser the answer's click landed while its buttons were still coming in, and the film never
     began: the click is made once they stand, and made again if no film has begun 30 s after it) */
  let began = false;
  for (let k = 0; k < 4 && !began; k++) { await new Promise(r => setTimeout(r, 1500));
    const bk = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
    if (bk && await p.evaluate(() => window.__enc.getState()) === 'decide') await p.mouse.click(bk.x, bk.y);
    began = await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 30000, polling: 300 }).then(() => true, () => false); }
  if (!began) { console.log(K, 'the film never began'); await ctx.close(); continue; }
  const end = await p.evaluate((K) => window.__enc.stage.dbg.clocks.end()[K].end || 120, K);
  const win = await p.evaluate(([K, a, b, end]) => { const C = window.__enc.stage.dbg.clocks.end()[K], at = (v, d) => v === '' ? d : Number.isFinite(+v) ? +v : (C[v] != null ? C[v] : d); return [at(a, 0), at(b, end)]; }, [K, T0, T1, end]);
  const row = await p.evaluate(async ({ end, STEP, R, PEOPLE, NEAR, win, PACE }) => {
    const E = window.__enc, sc = E.scene, THREE = E.stage.dbg.THREE, cast = E.stage.dbg.cast;
    const parts = [];
    for (const nm of ['busstop', 'bin']) { const o = sc.getObjectByName(nm); if (!o) continue; o.updateWorldMatrix(true, true);
      const inv = new THREE.Matrix4().copy(o.matrixWorld).invert();
      o.traverse(m => { if (!m.isMesh || !m.geometry || !m.visible) return; m.geometry.computeBoundingBox();
        const bb = m.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
        if (bb.max.y < 0.05 || bb.min.y > 1.7) return;
        parts.push({ o: nm, name: m.name || (m.material && m.material.name) || 'mesh', bb, inv }); }); }
    const clips = [], q = new THREE.Vector3(), pairs = [], v = new THREE.Vector3(), track = [];
    const skinPts = (P) => { const out = []; if (!P.model) return out; P.model.updateMatrixWorld(true);
      P.model.traverse(o => { if (!o.isSkinnedMesh || !o.visible) return; const pos = o.geometry.attributes.position; o.skeleton && o.skeleton.update();
        for (let j = 0; j < pos.count; j += 60) { o.getVertexPosition(j, v); v.applyMatrix4(o.matrixWorld); if (v.y > 0.06) out.push(v.x, v.y, v.z); } }); return out; };
    for (let t = win[0]; t <= win[1]; t += STEP) {
      E.cine.seek(t);
      if (PACE) for (const n in cast) { const P = cast[n]; if (!P || !P.group || !P.group.visible || P.hidden) continue; track.push([+t.toFixed(2), n, +P.group.position.x.toFixed(4), +P.group.position.z.toFixed(4), +P.group.rotation.y.toFixed(4)]); }
      if (PEOPLE) { const L = []; for (const n in cast) { const P = cast[n]; if (!P || !P.group || !P.group.visible || P.hidden || !P.ready) continue;
          const pts = skinPts(P); if (!pts.length) continue; let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
          for (let i = 0; i < pts.length; i += 3) { if (pts[i] < x0) x0 = pts[i]; if (pts[i] > x1) x1 = pts[i]; if (pts[i + 2] < z0) z0 = pts[i + 2]; if (pts[i + 2] > z1) z1 = pts[i + 2]; }
          L.push({ n, pts, x0, x1, z0, z1 }); }
        for (let a = 0; a < L.length; a++) for (let c = a + 1; c < L.length; c++) { const A = L[a], B = L[c];
          if (A.x1 + NEAR < B.x0 || B.x1 + NEAR < A.x0 || A.z1 + NEAR < B.z0 || B.z1 + NEAR < A.z0) continue;
          let best = Infinity, at = null;
          for (let i = 0; i < A.pts.length; i += 3) { const ax = A.pts[i], ay = A.pts[i + 1], az = A.pts[i + 2];
            if (ax < B.x0 - NEAR || ax > B.x1 + NEAR || az < B.z0 - NEAR || az > B.z1 + NEAR) continue;
            for (let k = 0; k < B.pts.length; k += 3) { const dx = ax - B.pts[k], dy = ay - B.pts[k + 1], dz = az - B.pts[k + 2], d2 = dx * dx + dy * dy + dz * dz;
              if (d2 < best) { best = d2; at = [ax, ay, az]; } } }
          if (Math.sqrt(best) < NEAR) pairs.push({ t: +t.toFixed(2), a: A.n, b: B.n, d: +Math.sqrt(best).toFixed(3), at: at.map(u => +u.toFixed(2)) }); } }
      for (const n in cast) { const P = cast[n]; if (!P || !P.group || !P.group.visible || P.hidden) continue;
        for (const pa of parts) { q.copy(P.group.position).applyMatrix4(pa.inv);
          const dx = Math.min(q.x - (pa.bb.min.x - R), (pa.bb.max.x + R) - q.x), dz = Math.min(q.z - (pa.bb.min.z - R), (pa.bb.max.z + R) - q.z);
          if (dx > 0 && dz > 0) clips.push({ t: +t.toFixed(2), who: n, part: pa.o + ':' + pa.name, deep: +Math.min(dx, dz).toFixed(3) }); } }
    }
    return { parts: parts.length, clips, pairs, track };
  }, { end, STEP, R, PEOPLE, NEAR, win, PACE });
  /* the moments grouped: a run of clips of one person on one part is one stretch */
  const runs = []; for (const c of row.clips) { const r = runs.find(x => x.who === c.who && x.part === c.part && c.t - x.t1 <= STEP * 1.5);
    if (r) { r.t1 = c.t; r.deep = Math.max(r.deep, c.deep); } else runs.push({ who: c.who, part: c.part, t0: c.t, t1: c.t, deep: c.deep }); }
  const pruns = []; for (const c of row.pairs || []) { const r = pruns.find(x => x.a === c.a && x.b === c.b && c.t - x.t1 <= STEP * 1.5);
    if (r) { r.t1 = c.t; if (c.d < r.d) { r.d = c.d; r.at = c.at; } } else pruns.push({ a: c.a, b: c.b, t0: c.t, t1: c.t, d: c.d, at: c.at }); }
  let pace;
  if (PACE) { pace = {}; const by = {}; for (const [t, n, x, z, ry] of row.track) (by[n] = by[n] || []).push({ t, x, z, ry });
    fs.writeFileSync(OUT + '/track-' + K + '.json', JSON.stringify(by));
    for (const n in by) { const L = by[n]; let vmax = 0, vt = 0, amax = 0, at = 0, wmax = 0, wt = 0, fast = 0, pv = null, walked = 0;
      for (let i = 1; i < L.length; i++) { const dt = L[i].t - L[i - 1].t; if (dt <= 0 || dt > STEP * 1.6) { pv = null; continue; }
        const d = Math.hypot(L[i].x - L[i - 1].x, L[i].z - L[i - 1].z), vv = d / dt; walked += d;
        if (vv > vmax) { vmax = vv; vt = L[i].t; } if (vv > FAST) fast += dt;
        const w = Math.abs(Math.atan2(Math.sin(L[i].ry - L[i - 1].ry), Math.cos(L[i].ry - L[i - 1].ry))) / dt * 180 / Math.PI; if (w > wmax) { wmax = w; wt = L[i].t; }
        if (pv != null) { const a = Math.abs(vv - pv) / dt; if (a > amax) { amax = a; at = L[i].t; } } pv = vv; }
      pace[n] = { walked: +walked.toFixed(2), vmax: +vmax.toFixed(2), at: vt, fastSecs: +fast.toFixed(2), accMax: +amax.toFixed(2), accAt: at, turnMax: +wmax.toFixed(0), turnAt: wt }; } }
  const out = { end: K, length: end, window: win, parts: row.parts, clips: row.clips.length, runs, people: PEOPLE ? pruns : undefined, pace, errs: errs.slice(0, 5) };
  fs.appendFileSync(OUT + '/out.jsonl', JSON.stringify(out) + '\n');
  console.log(K, 'parts', row.parts, 'clip samples', row.clips.length, JSON.stringify(runs)); if (PEOPLE) console.log(K, 'people nearer than', NEAR, JSON.stringify(pruns));
  if (PACE) for (const n in pace) console.log(K, n, JSON.stringify(pace[n]));
  await ctx.close();
}
await Promise.race([b.close(), new Promise(r => setTimeout(r, 10000))]);
process.exit(0);
