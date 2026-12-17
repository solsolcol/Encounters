/* v32.0 (R112, 17 Dec 2026): THE OPENING FILM'S TURNS, MEASURED. Chad: "In the chapter intro cutscene, when the devotees talk
   one by one talking to each other, it will be better if the characters turn slightly to face the person that they are
   talking about, then slightly turn back to face the camera when they are done with their lines, but ease the speed so it
   looks more natural." The film's clock seeked every STEP s (a seek poses everyone: the turn is a function of the clock);
   for each of the nine in the ring: the body's turn from where it stood at the start (degrees), how fast it turns
   (degrees a second, from step to step: a jump shows as a spike), how far the hips moved (the turn is about the hips: it
   should read 0), and the face's direction against where it was. Writes OUT/ring.jsonl (a row a step) and OUT/report.json.
   ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> [STEP=0.1] [FROM=0] [TO=86] node tools/probes/e5c4ringturn.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4ringturn', STEP = +(process.env.STEP || 0.1), FROM = +(process.env.FROM || 0), TO = +(process.env.TO || 86);
fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, hasTouch: true, isMobile: true });
const p = await ctx.newPage();
/* SWAPJS=key=file.js: the chapter's script served from disk in place of the build's (filmshots.mjs's own: a chapter change
   measured without building again) */
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 240000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.getState() === 'cine', null, { timeout: 1500000, polling: 500 });
await p.waitForFunction(() => window.__enc.cine.t() > 0.2, null, { timeout: 600000, polling: 300 });
/* (every body landed before measuring: a person not yet ready is posed by nobody) */
await p.waitForFunction(() => { const D = window.__enc.stage.dbg; return ['benny', 'rose', 'lily', 'ryan', 'jason', 'meiling', 'desmond', 'ravi', 'mala'].every(n => D.cast[n] && D.cast[n].ready); }, null, { timeout: 600000, polling: 500 });
const NAMES = ['benny', 'rose', 'lily', 'ryan', 'jason', 'meiling', 'desmond', 'ravi', 'mala'];
const rows = [];
for (let t0 = FROM; t0 < TO; t0 += 10) {
  const part = await p.evaluate(([a, b2, step, names]) => {
    const E = window.__enc, C = E.cine, D = E.stage.dbg, TH = D.THREE, v = new TH.Vector3(), q = new TH.Quaternion(), f = new TH.Vector3(), out = [];
    for (let t = a; t < b2 - 1e-6; t += step) { C.seek(t); const row = { t: +t.toFixed(2) };
      for (const n of names) { const P = D.cast[n]; if (!P || !P.ready) continue; P.group.updateWorldMatrix(true, true);
        const r = { ry: P.group.rotation.y };
        if (P.hips) { P.hips.getWorldPosition(v); r.hx = v.x; r.hz = v.z; }
        if (P.head && P.headRest) { P.head.getWorldQuaternion(q); f.set(0, 0, 1).applyQuaternion(P.headRest).applyQuaternion(q); r.fy = Math.atan2(f.x, f.z); }
        row[n] = r; }
      out.push(row); }
    return out;
  }, [t0, Math.min(TO, t0 + 10), STEP, NAMES]);
  for (const r of part) { rows.push(r); fs.appendFileSync(OUT + '/ring.jsonl', JSON.stringify(r) + '\n'); }
  console.log('to', Math.min(TO, t0 + 10).toFixed(1), 's');
}
/* NEAR=<metres> (0.04): every PSTEP s (0.5) of the same window, the ring's people read against EACH OTHER by their posed skins
   (e5c4busclip.mjs PEOPLE's way: every 60th vertex of each one's skinned meshes as the film poses them, a box first): a turn
   brings a talking hand nearer a neighbour, and a pair nearer than NEAR is written with the moment and where (near.json) */
const NEAR = +(process.env.NEAR || 0), PSTEP = +(process.env.PSTEP || 0.5);
if (NEAR > 0) {
  const pairs = await p.evaluate(([a, b2, step, names, near]) => {
    const E = window.__enc, C = E.cine, D = E.stage.dbg, TH = D.THREE, v = new TH.Vector3(), out = [];
    const skin = (P) => { const pts = []; P.group.updateMatrixWorld(true); P.group.traverse(o => { if (!o.isSkinnedMesh || !o.visible) return; const pos = o.geometry.attributes.position; o.skeleton && o.skeleton.update();
      for (let j = 0; j < pos.count; j += 60) { o.getVertexPosition(j, v); v.applyMatrix4(o.matrixWorld); if (v.y > 0.06) pts.push(v.x, v.y, v.z); } }); return pts; };
    for (let t = a; t < b2; t += step) { C.seek(t); const L = [];
      for (const n of names) { const P = D.cast[n]; if (!P || !P.ready || !P.group.visible) continue; const pts = skin(P); let x0 = 1e9, x1 = -1e9, z0 = 1e9, z1 = -1e9;
        for (let i = 0; i < pts.length; i += 3) { x0 = Math.min(x0, pts[i]); x1 = Math.max(x1, pts[i]); z0 = Math.min(z0, pts[i + 2]); z1 = Math.max(z1, pts[i + 2]); } L.push({ n, pts, x0, x1, z0, z1 }); }
      for (let i = 0; i < L.length; i++) for (let k = i + 1; k < L.length; k++) { const A = L[i], B = L[k];
        if (A.x1 + near < B.x0 || B.x1 + near < A.x0 || A.z1 + near < B.z0 || B.z1 + near < A.z0) continue;
        let best = 1e9, at = null;
        for (let x = 0; x < A.pts.length; x += 3) { const ax = A.pts[x], ay = A.pts[x + 1], az = A.pts[x + 2]; if (ax < B.x0 - near || ax > B.x1 + near || az < B.z0 - near || az > B.z1 + near) continue;
          for (let y = 0; y < B.pts.length; y += 3) { const dx = ax - B.pts[y], dy = ay - B.pts[y + 1], dz = az - B.pts[y + 2], d2 = dx * dx + dy * dy + dz * dz; if (d2 < best) { best = d2; at = [ax, ay, az]; } } }
        if (Math.sqrt(best) < near) out.push({ t: +t.toFixed(2), a: A.n, b: B.n, d: +Math.sqrt(best).toFixed(3), at: at.map(u => +u.toFixed(2)) }); } }
    return out;
  }, [FROM, TO, PSTEP, NAMES, NEAR]);
  fs.writeFileSync(OUT + '/near.json', JSON.stringify(pairs, null, 1));
  console.log('pairs nearer than', NEAR, 'm:', pairs.length, JSON.stringify(pairs.slice(0, 20)));
}
const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a)), deg = (a) => a * 180 / Math.PI;
const base = rows[0], rep = { step: STEP, people: {}, errs };
for (const n of NAMES) { if (!base[n]) continue; let maxB = 0, maxV = 0, maxVt = 0, maxH = 0, maxF = 0, maxFV = 0, maxFVt = 0, turns = [];
  let prev = null, on = false;
  for (const r of rows) { const x = r[n]; if (!x) continue;
    const dB = deg(wrap(x.ry - base[n].ry)); if (Math.abs(dB) > Math.abs(maxB)) maxB = dB;
    if (x.hx != null && base[n].hx != null) maxH = Math.max(maxH, Math.hypot(x.hx - base[n].hx, x.hz - base[n].hz));
    const dF = x.fy != null && base[n].fy != null ? deg(wrap(x.fy - base[n].fy)) : 0; if (Math.abs(dF) > Math.abs(maxF)) maxF = dF;
    if (prev) { const v = Math.abs(deg(wrap(x.ry - prev.x.ry))) / (r.t - prev.t); if (v > maxV) { maxV = v; maxVt = r.t; }
      if (x.fy != null && prev.x.fy != null) { const fv = Math.abs(deg(wrap(x.fy - prev.x.fy))) / (r.t - prev.t); if (fv > maxFV) { maxFV = fv; maxFVt = r.t; } } }
    const now = Math.abs(dB) > 1; if (now !== on) { turns.push((now ? 'out ' : 'back ') + r.t); on = now; }
    prev = { t: r.t, x }; }
  rep.people[n] = { maxBodyDeg: +maxB.toFixed(1), maxBodyDegPerS: +maxV.toFixed(1), at: maxVt, hipsMovedM: +maxH.toFixed(3), maxFaceDeg: +maxF.toFixed(1), maxFaceDegPerS: +maxFV.toFixed(1), faceAt: maxFVt, turns }; }
fs.writeFileSync(OUT + '/report.json', JSON.stringify(rep, null, 1));
console.log(JSON.stringify(rep, null, 1));
await b.close();
