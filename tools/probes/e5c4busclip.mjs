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
const b = await chromium.launch(LAUNCH);
for (const K of ENDS) {
  const ctx = await b.newContext({ viewport: { width: 1280, height: 800 } });
  const p = await ctx.newPage(); const errs = []; p.on('pageerror', e => errs.push(e.message));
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
  const row = await p.evaluate(async ({ end, STEP, R }) => {
    const E = window.__enc, sc = E.scene, THREE = E.stage.dbg.THREE, cast = E.stage.dbg.cast;
    const parts = [];
    for (const nm of ['busstop', 'bin']) { const o = sc.getObjectByName(nm); if (!o) continue; o.updateWorldMatrix(true, true);
      const inv = new THREE.Matrix4().copy(o.matrixWorld).invert();
      o.traverse(m => { if (!m.isMesh || !m.geometry || !m.visible) return; m.geometry.computeBoundingBox();
        const bb = m.geometry.boundingBox.clone().applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, m.matrixWorld));
        if (bb.max.y < 0.05 || bb.min.y > 1.7) return;
        parts.push({ o: nm, name: m.name || (m.material && m.material.name) || 'mesh', bb, inv }); }); }
    const clips = [], q = new THREE.Vector3();
    for (let t = 0; t <= end; t += STEP) {
      E.cine.seek(t);
      for (const n in cast) { const P = cast[n]; if (!P || !P.group || !P.group.visible || P.hidden) continue;
        for (const pa of parts) { q.copy(P.group.position).applyMatrix4(pa.inv);
          const dx = Math.min(q.x - (pa.bb.min.x - R), (pa.bb.max.x + R) - q.x), dz = Math.min(q.z - (pa.bb.min.z - R), (pa.bb.max.z + R) - q.z);
          if (dx > 0 && dz > 0) clips.push({ t: +t.toFixed(2), who: n, part: pa.o + ':' + pa.name, deep: +Math.min(dx, dz).toFixed(3) }); } }
    }
    return { parts: parts.length, clips };
  }, { end, STEP, R });
  /* the moments grouped: a run of clips of one person on one part is one stretch */
  const runs = []; for (const c of row.clips) { const r = runs.find(x => x.who === c.who && x.part === c.part && c.t - x.t1 <= STEP * 1.5);
    if (r) { r.t1 = c.t; r.deep = Math.max(r.deep, c.deep); } else runs.push({ who: c.who, part: c.part, t0: c.t, t1: c.t, deep: c.deep }); }
  const out = { end: K, length: end, parts: row.parts, clips: row.clips.length, runs, errs: errs.slice(0, 5) };
  fs.appendFileSync(OUT + '/out.jsonl', JSON.stringify(out) + '\n');
  console.log(K, 'parts', row.parts, 'clip samples', row.clips.length, JSON.stringify(runs));
  await ctx.close();
}
await Promise.race([b.close(), new Promise(r => setTimeout(r, 10000))]);
process.exit(0);
