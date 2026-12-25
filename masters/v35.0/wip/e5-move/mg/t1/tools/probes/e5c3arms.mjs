/* e5c3arms.mjs (v31.0, R7) · EVERY ARM AND HAND IN EVERY FILM OF EPISODE 5 CHAPTER 3, MEASURED (tools/probes/armclip.js):
   the chapter booted (?ch=e5c3); RUN=open measures the opening (sought through its length), then from play the door's
   film and the lift's (each started as play starts it, kit.film, and sought through); RUN=A..D presses that answer as a
   finger or a click presses it and measures its ending. Every film is sought at STEP seconds through its length on a
   phone's shape (390 x 844) and then on a desktop's (1280 x 800), three frames drawn at each, and every shown arm read
   against the skin it must not go into, its findings written as a row the moment they are read (OUT/arms-<RUN>.jsonl):
   { film, screen, t, shot, f: [armclip findings] }. tools/probes/armread.py joins the rows into stretches to look at.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... RUN=open|A|B|C|D [STEP=0.25] OUT=<dir> sh tools/bslot.sh node tools/probes/e5c3arms.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c3arms'; fs.mkdirSync(OUT, { recursive: true });
const RUN = process.env.RUN || 'open', STEP = +(process.env.STEP || 0.25);
const CH = process.env.CH || 'e5c3', CASTKEY = process.env.CAST || 'cast';   // (CAST=ghosts: the map of people the lab reads, where a chapter's dbg gives another: e5c4's game)
/* (v32.0: RUN=lab reads any chapter whose stage gives dbg.cast and dbg.fn.pose: CH=e5c4) */
const ARMJS = fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), 'armclip.js'), 'utf8');
const rows = fs.createWriteStream(`${OUT}/arms-${RUN}.jsonl`, { flags: 'w' });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error') errs.push('CONSOLE ' + m.text().slice(0, 240)); });
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
await p.goto(PAGE + '?ch=' + CH, { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(ARMJS);
const SCREENS = [['phone', 390, 844], ['desk', 1280, 800]];
/* one film, already playing: sought through its length on each screen, every arm read at each step */
async function sweep(film) {
  const dur = await p.evaluate(() => window.__enc.cine.dur());
  console.log(film, 'film', dur.toFixed(2), 's');
  let bad = 0;
  for (const [scr, W, H] of SCREENS) {
    await p.setViewportSize({ width: W, height: H }); await frames(3);
    for (let t = 0; t < dur - 0.05; t += STEP) {
      await p.evaluate((t) => window.__enc.cine.seek(t), t);
      await frames(3);
      const r = await p.evaluate(() => { const S = window.__enc.stage, F = S.films.state(), E = window.__enc, cam = E.camera, heads = [];
        /* (each shown head against the frame: its middle 9 cm over its bone, 11 cm round; CUT where part of it is in the picture
           and part out, the film's bars at 0.78: a close single that loses a face as its take sways) */
        const V = cam.position.constructor; cam.updateMatrixWorld(true);
        for (const [n, P] of Object.entries((S.dbg && S.dbg.cast) || {})) {
          if (!P || !P.group || !P.group.visible || P.hidden) continue;
          let hb = null; P.group.traverse(o => { if (!hb && o.isBone && /head$/i.test(o.name)) hb = o; }); if (!hb) continue;
          hb.updateWorldMatrix(true, false); const w = new V().setFromMatrixPosition(hb.matrixWorld); w.y += 0.09;
          const d = w.distanceTo(new V().setFromMatrixPosition(cam.matrixWorld)), q = w.clone().project(cam);
          if (!(q.z > -1 && q.z < 1)) continue;
          const ry = 0.11 / (d * Math.tan(cam.fov * Math.PI / 360)), rx = ry / cam.aspect;
          const inX = Math.abs(q.x) - rx < 1, inY = Math.abs(q.y) - ry < 0.78, allX = Math.abs(q.x) + rx <= 1, allY = Math.abs(q.y) + ry <= 0.78;
          if (inX && inY) heads.push([n, +q.x.toFixed(2), +q.y.toFixed(2), +(rx * 2).toFixed(2), allX && allY ? 0 : 1]);
        }
        return { shot: F.shot, f: window.__armclip(), heads }; });
      const row = { film, screen: scr, t: +t.toFixed(2), shot: r.shot, f: r.f, heads: r.heads };
      rows.write(JSON.stringify(row) + '\n');
      if (r.f.some(x => x.seen >= 3)) bad++;
    }
  }
  console.log(film, 'rows with an arm seen inside skin:', bad);
}
if (RUN === 'open') {
  await p.evaluate(() => document.getElementById('startBtn').click());
  await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 900000, polling: 300 });
  await p.waitForFunction(() => window.__enc.cine.t() > 0.2, null, { timeout: 300000, polling: 300 });
  await sweep('open');
  await p.evaluate(() => window.__enc.cine.seek(window.__enc.cine.dur() - 0.05));
  await p.setViewportSize({ width: 390, height: 844 });
  await toPlay(p, 900000);
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
  for (const key of ['door', 'lift']) {
    await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 300000, polling: 300 });
    await sleep(800);
    const ok = await p.evaluate((k) => !!window.__enc.kit.film(k, {}), key);
    if (!ok) { console.log(key, 'REFUSED by kit.film'); continue; }
    await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 300000, polling: 300 });
    await sweep(key);
    await p.setViewportSize({ width: 390, height: 844 });
    await p.evaluate(() => window.__enc.cine.seek(window.__enc.cine.dur() - 0.02));
    await frames(4);
    if (key === 'lift') break;
  }
} else if (RUN === 'door' || RUN === 'lift') {
  /* one film from play on its own (after the door's film the play is in its BACK AWAY, never back in plain play: the lift's
     film is started from a fresh play) */
  await p.evaluate(() => document.getElementById('startBtn').click());
  await toPlay(p, 900000);
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
  await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 300000, polling: 300 });
  await sleep(800);
  const ok = await p.evaluate((k) => !!window.__enc.kit.film(k, {}), RUN);
  if (!ok) console.log(RUN, 'REFUSED by kit.film');
  else { await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 300000, polling: 300 }); await sweep(RUN); }
} else if (RUN === 'lab') {
  /* THE TAKE LAB: every take of every person, at N moments across its length, on each of the person's skins alone (the near
     body, then the full one), every arm read against the rest of that skin; no lens (a take is judged before any shot) */
  const N = +(process.env.N || 24);
  await p.evaluate(() => document.getElementById('startBtn').click());
  await toPlay(p, 900000);
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
  await sleep(1500);
  const who = await p.evaluate((ck) => Object.keys(window.__enc.stage.dbg[ck]).filter(k => { const P = window.__enc.stage.dbg[ck][k]; return P && P.ready && P.acts; }), CASTKEY);
  for (const w of who) {
    const plan = await p.evaluate(([w, ck]) => { const P = window.__enc.stage.dbg[ck][w], M = []; P.group.traverse(o => { if (o.isSkinnedMesh) M.push(o.name || o.uuid.slice(0, 8)); });
      return { takes: Object.keys(P.acts).map(k => [k, P.acts[k].getClip().duration]), meshes: M }; }, [w, CASTKEY]);
    for (const [tk, dur] of plan.takes) for (let mi = 0; mi < plan.meshes.length; mi++) {
      const res = await p.evaluate(({ w, tk, dur, mi, N, ck }) => {
        const S = window.__enc.stage, P = S.dbg[ck][w], fn = S.dbg.fn, M = []; P.group.traverse(o => { if (o.isSkinnedMesh) M.push(o); });
        const vis = M.map(o => o.visible), gv = []; for (let q = P.group; q; q = q.parent) gv.push([q, q.visible]);
        for (const [q] of gv) q.visible = true; M.forEach((o, i) => { o.visible = i === mi; });
        const out = [];
        for (let k = 0; k < N; k++) { const t = dur * k / N; fn.pose(P, tk, t, true); P.group.updateMatrixWorld(true);
          out.push({ t: +t.toFixed(2), f: window.__armclip({ only: w, cast: ck }) }); }
        M.forEach((o, i) => { o.visible = vis[i]; }); for (const [q, v] of gv) q.visible = v;
        return { mesh: (M[mi].name || '') + ' ' + M[mi].geometry.attributes.position.count + ' points', out };
      }, { w, tk, dur, mi, N, ck: CASTKEY });
      let worst = null;
      for (const r of res.out) { rows.write(JSON.stringify({ film: 'lab', screen: w + ':' + mi, t: r.t, shot: tk, f: r.f }) + '\n');
        for (const x of r.f) if (!worst || x.depth > worst.depth) worst = Object.assign({ t: r.t }, x); }
      console.log(`${w.padEnd(8)} ${tk.padEnd(28)} ${res.mesh.padEnd(22)} ` + (worst ? `WORST at ${worst.t}s: arm ${worst.arm} into ${worst.into}, ${worst.n} points, ${(worst.depth * 100).toFixed(1)} cm` : 'no arm inside skin'));
    }
  }
} else {
  await p.evaluate(() => document.getElementById('startBtn').click());
  await toPlay(p, 900000);
  await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
  await p.evaluate(() => window.__enc.stage.applyPhase('lift'));
  await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 300000, polling: 300 });
  await sleep(1200);
  const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(RUN));
  await p.touchscreen.tap(bt.x, bt.y);
  await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 120000, polling: 300 });
  await p.waitForFunction(() => window.__enc.cine.t() > 0.2, null, { timeout: 300000, polling: 300 });
  await sweep('end' + RUN);
}
rows.end();
console.log(errs.length ? errs.slice(0, 12).join('\n') : 'ERRORS 0');
await b.close();
