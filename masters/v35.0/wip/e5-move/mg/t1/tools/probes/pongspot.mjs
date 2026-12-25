/* v29.1 (R116's blind look, R115's ask): WHERE PONG CAN SIT ON THE FLOOR SO THAT NO CLOSE SHOT SHOWS HIM, measured for
   many floor spots in ONE boot. Chad, 3 Dec 2026, "Do all of it", of "On a wide desktop screen only, Pong's blurred hand
   shows at the edge of a few close-ups of Lersi Chin. Should I move him a hand's width further away?": build 3 moved him
   20 cm (x 1.0 to 1.2) and the clearing's first shot still showed his hand in its top right corner on a 1280 x 800 desktop
   (tools/probes/pongscan.mjs: 5.8 % of his drawn skin, 0 to 7.75 s; 3.4 %, 10.25 to 16 s, at the bottom right).
   Episode 4 chapter 2 booted at W x H (a desktop by default), the examined bookmark applied (he sits on the floor), then
   each film that has the master's close shots (the examination, the clearing) played from play and sought every STEP s;
   at each moment his drawn skin is read ONCE (every 25th point, posed) in his own group's frame, then carried to every
   candidate spot (CANDS: [x, z] in the shop's frame; each turned as the chapter turns him, halfway between the master
   and the kneeling place) and projected through the film's lens: the share of his points inside the picture between the
   letterbox bars at this screen's shape AND at wider ones (ASPECTS: the same lens, the picture wider; a film whose fit
   widens its lens on a wider screen would show more, so the chosen spot is run again at that real size). Then in play,
   kneeling and looking straight at the master (the play lens), the same. Then each candidate's nearest drawn thing (his
   seated skin against every other shown mesh of the shop within 0.3 m of his box). OUT/spot.json holds the table.
     ENC_DIST=<snap> CHROMIUM_PATH=... [W=1280 H=800] [STEP=0.25] [FILMS=exam,clear] [CANDS='[[1.2,-0.3],...]']
       [ASPECTS=1.6,1.7778,2,2.3333] [OUT=dir] [SWAPJS=e4c2=<file>] sh tools/bslot.sh node tools/probes/pongspot.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const W = +(process.env.W || 1280), H = +(process.env.H || 800), PHONE = W < H;
const OUT = process.env.OUT || '/tmp/pongspot'; fs.mkdirSync(OUT, { recursive: true });
const STEP = +(process.env.STEP || 0.25);
const FILMS = (process.env.FILMS || 'exam,clear').split(',').filter(Boolean);
const ASPECTS = (process.env.ASPECTS || '1.6,1.7778,2,2.3333').split(',').map(Number);
const CANDS = process.env.CANDS ? JSON.parse(process.env.CANDS)
  : [1.2, 1.35, 1.5, 1.65, 1.8].flatMap(x => [-0.6, -0.3, 0.0].map(z => [x, z]));
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: W, height: H }, deviceScaleFactor: 2, hasTouch: true, isMobile: true }
                                     : { viewport: { width: W, height: H }, deviceScaleFactor: 1 });
const p = await ctx.newPage(); const errs = [];
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 200)); });
const T0 = Date.now(), el = () => ((Date.now() - T0) / 1000).toFixed(0) + 's';
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const bookmark = async (ph) => {
  await p.evaluate((ph) => window.__enc.stage.applyPhase(ph), ph);
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 900000, polling: 300 });
  await p.waitForFunction(() => { const S = window.__enc.stage; return S.cast.pong && S.cast.pong.ready && S.cast.lersi && S.cast.lersi.ready; }, null, { timeout: 900000, polling: 500 });
};
await p.goto(PAGE + '?ch=e4c2', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 1500000);
await p.waitForTimeout(5000);
await bookmark('clearing:k,b,tA,x');
/* the reader, laid into the page once: his skin in his group's frame now; each candidate's share on this screen and wider */
await p.evaluate(({ CANDS, ASPECTS }) => {
  const E = window.__enc, S = E.stage, F = S.film, P = S.cast.pong;
  const V = E.camera.position.constructor, M4 = E.camera.matrixWorld.constructor;
  const ryOf = (x, z) => (Math.atan2(F.LC.x - x, F.LC.z - z) + Math.atan2(F.CL.x - x, F.CL.z - z)) / 2;
  const mats = CANDS.map(([x, z]) => { const m = new M4(); const g = P.group; const pos = new V(x, g.position.y, z);
    const q = g.quaternion.clone(); q.setFromAxisAngle(new V(0, 1, 0), ryOf(x, z)); m.compose(pos, q, g.scale.clone());
    return new M4().multiplyMatrices(F.worldS.matrixWorld, m); });
  window.__ps = {
    local() { P.group.updateWorldMatrix(true, true); const inv = new M4().copy(P.group.matrixWorld).invert(), v = new V(), pts = [];
      P.group.traverse(o => { if (!o.isMesh || !o.visible) return; const pos = o.geometry.attributes.position;
        for (let i = 0; i < pos.count; i += 25) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i);
          v.applyMatrix4(o.matrixWorld).applyMatrix4(inv); pts.push(v.x, v.y, v.z); } });
      return pts; },
    shares(pts) { const cam = E.camera; cam.updateMatrixWorld(true); F.worldS.updateWorldMatrix(true, false);
      for (let k = 0; k < CANDS.length; k++) mats[k] = (() => { const [x, z] = CANDS[k], g = P.group, m = new M4(), q = g.quaternion.clone();
        q.setFromAxisAngle(new V(0, 1, 0), ryOf(x, z)); m.compose(new V(x, g.position.y, z), q, g.scale.clone()); return new M4().multiplyMatrices(F.worldS.matrixWorld, m); })();
      const bars = ['barTop', 'barBot'].map(id => document.getElementById(id)).filter(Boolean);
      let y0 = 0, y1 = innerHeight;
      for (const bEl of bars) { const r = bEl.getBoundingClientRect(); if (r.height > 0 && getComputedStyle(bEl).display !== 'none') { if (r.top <= 1) y0 = Math.max(y0, r.bottom); else y1 = Math.min(y1, r.top); } }
      const ny0 = 1 - 2 * y1 / innerHeight, ny1 = 1 - 2 * y0 / innerHeight, a0 = innerWidth / innerHeight, v = new V(), n = pts.length / 3;
      return mats.map(m => { const inn = ASPECTS.map(() => 0); let ex = ASPECTS.map(() => [9, -9, 9, -9]);
        for (let i = 0; i < pts.length; i += 3) { v.set(pts[i], pts[i + 1], pts[i + 2]).applyMatrix4(m).project(cam);
          if (v.z < -1 || v.z > 1 || v.y < ny0 || v.y > ny1) continue;
          for (let a = 0; a < ASPECTS.length; a++) { const x = v.x * a0 / ASPECTS[a]; if (x < -1 || x > 1) continue; inn[a]++;
            const e = ex[a]; e[0] = Math.min(e[0], x); e[1] = Math.max(e[1], x); e[2] = Math.min(e[2], v.y); e[3] = Math.max(e[3], v.y); } }
        return inn.map((c, a) => c ? [+(c / n).toFixed(4), ex[a].map(q => +q.toFixed(2))] : [0]); }); },
    near(pts) { const W = F.worldS; W.updateWorldMatrix(true, true); const own = new Set(); P.group.traverse(o => own.add(o)); if (S.cast.lersi) S.cast.lersi.group.traverse(o => own.add(o));
      const shown = (o) => { let q = o; while (q) { if (!q.visible) return false; q = q.parent; } return true; };
      const v = new V(), things = [];
      W.traverse(o => { if (!o.isMesh || own.has(o) || !shown(o)) return; const pos = o.geometry.attributes.position; if (!pos) return;
        const ms = []; if (o.isInstancedMesh) { for (let k = 0; k < o.count; k++) { const m = new M4(); o.getMatrixAt(k, m); ms.push(new M4().multiplyMatrices(o.matrixWorld, m)); } } else ms.push(o.matrixWorld);
        const step = Math.max(1, Math.ceil(pos.count / 4000)), q = [];
        for (const mw of ms) for (let i = 0; i < pos.count; i += step) { if (o.isSkinnedMesh) o.getVertexPosition(i, v); else v.fromBufferAttribute(pos, i); v.applyMatrix4(mw); q.push(v.x, v.y, v.z); }
        let bl = [1e9, 1e9, 1e9], bh = [-1e9, -1e9, -1e9]; for (let i = 0; i < q.length; i += 3) for (let c = 0; c < 3; c++) { bl[c] = Math.min(bl[c], q[i + c]); bh[c] = Math.max(bh[c], q[i + c]); }
        if (bh[1] - bl[1] < 0.005 && bh[1] < 0.02) return;                      // the floor itself
        things.push({ name: o.name || (o.parent && o.parent.name) || '(unnamed)', q, bl, bh }); });
      return CANDS.map((c, k) => { const m = mats[k], wp = []; for (let i = 0; i < pts.length; i += 3) { v.set(pts[i], pts[i + 1], pts[i + 2]).applyMatrix4(m); wp.push(v.x, v.y, v.z); }
        let lo = [1e9, 1e9, 1e9], hi = [-1e9, -1e9, -1e9]; for (let i = 0; i < wp.length; i += 3) for (let d = 0; d < 3; d++) { lo[d] = Math.min(lo[d], wp[i + d]); hi[d] = Math.max(hi[d], wp[i + d]); }
        const res = [];
        for (const t of things) { if (t.bh[0] < lo[0] - 0.3 || t.bl[0] > hi[0] + 0.3 || t.bh[2] < lo[2] - 0.3 || t.bl[2] > hi[2] + 0.3 || t.bl[1] > hi[1] + 0.3) continue;
          let d2 = 1e9; for (let i = 0; i < wp.length; i += 3) for (let j = 0; j < t.q.length; j += 3) { const dx = wp[i] - t.q[j], dy = wp[i + 1] - t.q[j + 1], dz = wp[i + 2] - t.q[j + 2], d = dx * dx + dy * dy + dz * dz; if (d < d2) d2 = d; }
          res.push([t.name, +Math.sqrt(d2).toFixed(3)]); }
        res.sort((a, b) => a[1] - b[1]); return { at: c, box: [lo.map(x => +x.toFixed(2)), hi.map(x => +x.toFixed(2))], near: res.slice(0, 4) }; }); },
    layout() { const o = {}; for (const k of ['SHOP', 'COUNTER', 'PSTOOL', 'STOOL', 'MAT', 'LC', 'CL', 'PFLOOR', 'PSTAND', 'KNEEL']) o[k] = F[k]; return o; },
  };
}, { CANDS, ASPECTS });
const layout = await p.evaluate(() => window.__ps.layout());
console.log(el(), 'layout', JSON.stringify(layout));
const table = { W, H, ASPECTS, CANDS, layout, films: {}, play: null, near: null };
/* the films: the max share and its moment, per candidate and aspect */
for (const film of FILMS) {
  await bookmark('clearing:k,b,tA,x');
  const ok = await p.evaluate((k) => window.__enc.kit.film(k), film); console.log(el(), 'film', film, ok);
  if (ok !== true) { console.log('FAIL: the film', film, 'was refused'); process.exitCode = 1; break; }
  await p.waitForFunction(() => window.__enc.cine.active() && window.__enc.cine.t() > 0.2, null, { timeout: 900000, polling: 300 });
  const dur = await p.evaluate(() => window.__enc.cine.dur());
  const best = CANDS.map(() => ASPECTS.map(() => ({ share: 0, t: null, ext: null, n: 0 })));
  for (let t = 0; t < dur - 0.05; t += STEP) {
    await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(2);
    const r = await p.evaluate(() => { const ps = window.__ps; return ps.shares(ps.local()); });
    r.forEach((row, k) => row.forEach((cell, a) => { const B = best[k][a]; if (cell[0] > 0) B.n++; if (cell[0] > B.share) { B.share = cell[0]; B.t = +t.toFixed(2); B.ext = cell[1]; } }));
  }
  table.films[film] = { dur, best };
  console.log(el(), film, 'dur', dur.toFixed(1));
  CANDS.forEach((c, k) => console.log('  ', JSON.stringify(c), best[k].map((B, a) => `${ASPECTS[a]}:${B.share}${B.share ? '@' + B.t + ' x' + JSON.stringify(B.ext) + ' in ' + B.n : ''}`).join(' | ')));
  await p.evaluate(() => { const C = window.__enc.cine; C.seek(C.dur() - 0.05); C.resume(); });
  await p.waitForFunction(() => !window.__enc.cine.active(), null, { timeout: 900000, polling: 300 });
}
/* play: kneeling, his look straight at the master (the play lens) */
await bookmark('clearing:k,b,tA,x');
await p.evaluate(() => { const E = window.__enc, F = E.stage.film, W = F.worldS, V = E.camera.position.constructor;
  const e = W.localToWorld(new V(F.CL.x, F.KNEEL.y, F.CL.z)), t = W.localToWorld(new V(F.LC.x, 0.7, F.LC.z));
  E.yaw.position.copy(e); E.yaw.rotation.y = Math.atan2(-(t.x - e.x), -(t.z - e.z)); E.pitch.rotation.x = 0.02; });
await frames(4);
table.play = await p.evaluate(() => { const ps = window.__ps; return ps.shares(ps.local()); });
console.log(el(), 'play (kneeling, straight ahead)');
CANDS.forEach((c, k) => console.log('  ', JSON.stringify(c), table.play[k].map((cell, a) => `${ASPECTS[a]}:${cell[0]}`).join(' | ')));
/* each spot's nearest drawn things (seated) */
table.near = await p.evaluate(() => { const ps = window.__ps; return ps.near(ps.local()); });
for (const r of table.near) console.log(el(), 'near', JSON.stringify(r.at), 'box', JSON.stringify(r.box), JSON.stringify(r.near));
fs.writeFileSync(`${OUT}/spot.json`, JSON.stringify(table));
console.log('errors', errs.length ? errs.slice(0, 6).join('\n') : 'none');
await b.close();
