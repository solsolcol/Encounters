/* v29.0 · A BODY INSIDE A THING, THROUGH A FILM, MEASURED (Chad, 2 Dec 2026, R85 of docs/V29.0-E5C1-PLAN.md: "Grace still
   clips into the sofa before trying to sit down, seriously how many times do i have to say that"). clipscan reads one
   moment of play; legScan reads the legs of one moment. This reads a person's WHOLE posed skin against one placed thing at
   every moment of a film window: the thing's surfaces seen from above are laid onto a 1 cm grid of heights (each cell the
   highest surface over it, so a seat's top, a back's top, an arm's top), and every vertex of the person over the thing's
   outline lower than that height by more than TOL is INSIDE it. Each moment prints the count inside by part (legs, trunk,
   arms, head), the deepest (how far under the top, and how far behind the thing's front, in its own frame), where, and the
   person's place, facing and take; the spans of moments with any vertex inside are joined at the end.
     ENC_DIST=<snap> CHROMIUM_PATH=... CH=e5c1 JOB=open WHO=grace THING=gsofa FROM=49 UNTIL=61 STEP=0.05 [TOL=0.01] [RENDER=1|LIVE=1]
   LIVE=1 is the measure to believe (R85: two seek-based sweeps disagreed at her sit's first frames): the film played, not
   sought, its clock slowed to STEP a drawn frame from FROM. CHECK needs a seek and is skipped with LIVE.
       [OUT=dir] sh tools/bslot.sh node tools/probes/bodyin.mjs
   JOB is lensclip's film job ('open', 'key@phase', 'end:X'). CHECK=1 (the proof, before the sweep, on the page's own
   copy): the person put down standing in the middle of the thing must read inside; put 1.5 m in front of it, outside. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH } from '../../testlib.mjs';
import { VIEWS, boot, reachFilm, sweepFilm } from './lensclip.mjs';

const CH = process.env.CH || 'e5c1', JOB = process.env.JOB || 'open', WHO = process.env.WHO || 'grace', THING = process.env.THING || 'gsofa';
const FROM = +(process.env.FROM || 0), UNTIL = +(process.env.UNTIL || 1e9), STEP = +(process.env.STEP || 0.05), TOL = +(process.env.TOL || 0.01);
const OUT = process.env.OUT || '/tmp/bodyin', CHECK = process.env.CHECK === '1';
fs.mkdirSync(OUT, { recursive: true });

const SETUP = ({ WHO, THING, TOL }) => {
  window.__clip = window.__clip || {};
  const E = window.__enc, S = E.stage, scene = E.scene, V3 = E.camera.position.constructor;
  const T0 = scene.getObjectByName(THING); if (!T0) return { err: 'no thing ' + THING };
  const M = (T0.userData && T0.userData.model) || T0;
  scene.updateMatrixWorld(true);
  /* the thing's height map, 1 cm cells, from its own triangles seen from above (the highest over each cell) */
  let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
  const tris = [];
  M.traverse(o => { if (!o.isMesh || !o.geometry || !o.geometry.attributes.position) return;
    const g = o.geometry, p = g.attributes.position, ix = g.index, m = o.matrixWorld, n = ix ? ix.count : p.count, v = new V3();
    const W = (i) => { v.set(p.getX(i), p.getY(i), p.getZ(i)).applyMatrix4(m); return [v.x, v.y, v.z]; };
    for (let t = 0; t < n; t += 3) { const a = W(ix ? ix.getX(t) : t), b = W(ix ? ix.getX(t + 1) : t + 1), c = W(ix ? ix.getX(t + 2) : t + 2);
      tris.push([a, b, c]); for (const q of [a, b, c]) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); z0 = Math.min(z0, q[2]); z1 = Math.max(z1, q[2]); } } });
  const C = 0.01, nx = Math.ceil((x1 - x0) / C) + 1, nz = Math.ceil((z1 - z0) / C) + 1, H = new Float32Array(nx * nz).fill(-Infinity);
  for (const [A, B, Cc] of tris) {
    const d = (B[0] - A[0]) * (Cc[2] - A[2]) - (Cc[0] - A[0]) * (B[2] - A[2]); if (Math.abs(d) < 1e-12) continue;
    const i0 = Math.max(0, Math.floor((Math.min(A[0], B[0], Cc[0]) - x0) / C)), i1 = Math.min(nx - 1, Math.ceil((Math.max(A[0], B[0], Cc[0]) - x0) / C));
    const k0 = Math.max(0, Math.floor((Math.min(A[2], B[2], Cc[2]) - z0) / C)), k1 = Math.min(nz - 1, Math.ceil((Math.max(A[2], B[2], Cc[2]) - z0) / C));
    for (let i = i0; i <= i1; i++) { const px = x0 + (i + 0.5) * C;
      for (let k = k0; k <= k1; k++) { const pz = z0 + (k + 0.5) * C;
        const u = ((px - A[0]) * (Cc[2] - A[2]) - (Cc[0] - A[0]) * (pz - A[2])) / d, w = ((B[0] - A[0]) * (pz - A[2]) - (px - A[0]) * (B[2] - A[2])) / d;
        if (u < -1e-6 || w < -1e-6 || u + w > 1 + 1e-6) continue;
        const y = A[1] + u * (B[1] - A[1]) + w * (Cc[1] - A[1]); const q = i * nz + k; if (y > H[q]) H[q] = y; } } }
  /* the thing's own frame: its facing (+z of its placed group) and its front (the farthest of its points along it) */
  const ry = T0.getWorldQuaternion(new (E.camera.quaternion.constructor)()), fwd = new V3(0, 0, 1).applyQuaternion(ry); fwd.y = 0; fwd.normalize();
  const ctr = new V3(); T0.getWorldPosition(ctr);
  let front = -Infinity; for (const [A, B, Cc] of tris) for (const q of [A, B, Cc]) front = Math.max(front, (q[0] - ctr.x) * fwd.x + (q[2] - ctr.z) * fwd.z);
  const part = (name) => /(UpLeg|Leg|Foot|Toe)/i.test(name) ? 'legs' : /(Hand|Thumb|Index|Middle|Ring|Pinky|ForeArm|Arm|Shoulder)/i.test(name) ? 'arms' : /(Head|Neck)/i.test(name) ? 'head' : 'trunk';
  window.__clip.bodyIn = ({ t }) => {
    const P = S.dbg.cast[WHO]; if (!P || !P.ready) return { none: true };
    /* (a film's frame sets each take's time; the bones follow only when the mixer next runs, on the next drawn frame: a sweep
       of several moments in one go read each body as the LAST drawn frame posed it, R85's first run. Posed here at the
       moment itself, the takes' own times applied. RENDER=1 (the sure way, slower): each moment sought, then two frames
       drawn by the game itself, every take and every pose laid after it as play lays them, and only then read: a walk
       laid by its own sampler is not re-posed by a bare mixer update) */
    if (P.mixer && !window.__bodyInDrawn) P.mixer.update(0);
    P.group.updateWorldMatrix(true, true);
    const out = { t, at: [+P.group.position.x.toFixed(3), +P.group.position.z.toFixed(3)], ry: +(P.group.rotation.y * 180 / Math.PI).toFixed(1), take: P.cur || null, n: 0, by: {}, deep: 0, behind: 0, where: null };
    /* (where the body really is: its hips, and each foot's nearest point to the thing's front, in the thing's frame) */
    if (P.hips) { const h = P.hips.getWorldPosition(new V3()); out.hips = [+h.x.toFixed(3), +h.y.toFixed(3), +h.z.toFixed(3)]; }
    /* (DIAG=1: the takes' weights, each take's root offset the body is set back by, and the model's place in its group) */
    if (window.__bodyDiag) { const r3 = (a) => a ? a.map(x => +(+x).toFixed(3)) : a;
      out.w = Object.fromEntries(Object.entries(P.w || {}).filter(([k, v]) => v > 0.001).map(([k, v]) => [k, +v.toFixed(3)]));
      out.off = Object.fromEntries(Object.keys(out.w).map(k => [k, r3(P.off && P.off[k])]));
      out.model = P.model ? r3([P.model.position.x, P.model.position.y, P.model.position.z]) : null;
      out.times = Object.fromEntries(Object.keys(out.w).map(k => [k, +(P.acts[k] ? P.acts[k].time : 0).toFixed(3)])); }
    const v = new V3();
    for (const lv of P.lv || []) { if (!lv) continue;
      for (const q of [].concat(lv)) { if (!q || !q.isSkinnedMesh || !q.visible) continue;
        let vis = true; for (let a = q.parent; a; a = a.parent) if (!a.visible) { vis = false; break; } if (!vis) continue;
        const pos = q.geometry.attributes.position, si = q.geometry.attributes.skinIndex, sw = q.geometry.attributes.skinWeight; if (!pos) continue;
        const roles = q.skeleton.bones.map(b => part(b.name));
        for (let i = 0; i < pos.count; i++) {
          q.getVertexPosition(i, v); v.applyMatrix4(q.matrixWorld);
          if (v.x < x0 || v.x > x1 || v.z < z0 || v.z > z1) continue;
          const h = H[Math.floor((v.x - x0) / C) * nz + Math.floor((v.z - z0) / C)]; if (!(h > -Infinity)) continue;
          const dd = h - v.y; if (dd <= TOL) continue;
          let r = 'trunk', w = 0; if (si && sw) for (let c = 0; c < 4; c++) { const ww = sw.getComponent(i, c); if (ww > w) { w = ww; r = roles[si.getComponent(i, c)] || 'trunk'; } }
          out.n++; out.by[r] = (out.by[r] || 0) + 1;
          const bh = front - ((v.x - ctr.x) * fwd.x + (v.z - ctr.z) * fwd.z);
          if (bh > out.behind) { out.behind = +bh.toFixed(3); out.where = [+v.x.toFixed(3), +v.y.toFixed(3), +v.z.toFixed(3), r]; }
          if (dd > out.deep) out.deep = +dd.toFixed(3); } } }
    return out;
  };
  return { ok: true, cells: nx * nz, tris: tris.length, front: +front.toFixed(3), fwd: [+fwd.x.toFixed(3), +fwd.z.toFixed(3)], box: [+x0.toFixed(2), +x1.toFixed(2), +z0.toFixed(2), +z1.toFixed(2)] };
};

(async () => {
  const b = await chromium.launch(LAUNCH), p = await b.newPage(VIEWS.desktop), errs = [], log = (...a) => console.log(...a);
  await boot(p, CH, log, errs);
  await reachFilm(p, JOB, { PHONE: false });
  await p.evaluate((w) => { window.__bodyWho = w; }, WHO);
  const su = await p.evaluate(SETUP, { WHO, THING, TOL });
  console.log('setup', JSON.stringify(su));
  if (!su.ok) { await b.close(); process.exit(2); }
  let ok = true;
  if (CHECK && process.env.LIVE !== '1') {
    /* the proof: seek to the window's start, then the person set down standing at the thing's middle (inside) and 1.5 m in
       front of it (outside), read, and the film sought back */
    const r = await p.evaluate(({ FROM, WHO, THING }) => { const E = window.__enc, P = E.stage.dbg.cast[WHO], T0 = E.scene.getObjectByName(THING), c = new (E.camera.position.constructor)();
      E.cine.seek(FROM); T0.getWorldPosition(c); const g = P.group, keep = [g.position.x, g.position.z];
      g.position.x = c.x; g.position.z = c.z; const a = window.__clip.bodyIn({ t: FROM });
      const f = new (E.camera.position.constructor)(0, 0, 1).applyQuaternion(T0.getWorldQuaternion(new (E.camera.quaternion.constructor)()));
      g.position.x = c.x + f.x * 1.5; g.position.z = c.z + f.z * 1.5; const o = window.__clip.bodyIn({ t: FROM });
      g.position.x = keep[0]; g.position.z = keep[1]; return { inside: a.n, outside: o.n }; }, { FROM, WHO, THING });
    const pass = r.inside > 50 && r.outside === 0;
    console.log('CHECK', JSON.stringify({ ...r, pass })); ok = pass;
  }
  let R;
  if (process.env.LIVE === '1') {
    /* LIVE=1 (the surest: what a player sees): the film PLAYS from where it stands (never sought), and from half a second
       before FROM the page's clock advances exactly STEP seconds a drawn frame (filmlive.mjs's slowed clock), each drawn
       frame between FROM and UNTIL read in the page as it is drawn */
    await p.evaluate(({ FROM, UNTIL, STEP, DIAG }) => {
      window.__bodyInDrawn = true; window.__bodyDiag = DIAG === 1;
      const E = window.__enc, rows = window.__bodyLive = [];
      /* (DIAG=2: every write of the person's place that moves it 10 cm or more at once, with the code that made it) */
      if (DIAG === 2) { const P = E.stage.dbg.cast[window.__bodyWho], pos = P && P.group.position; window.__bodyJumps = [];
        if (pos) { const set0 = pos.set.bind(pos); pos.set = function (x, y, z) { const d = Math.hypot(x - this.x, z - this.z);
          if (d > 0.1 && E.cine.active() && E.cine.t() > FROM - 1) window.__bodyJumps.push({ t: +E.cine.t().toFixed(3), from: [+this.x.toFixed(3), +this.z.toFixed(3)], to: [+x.toFixed(3), +z.toFixed(3)], stack: String(new Error().stack).split('\n').slice(2, 9).map(l => l.trim().slice(0, 160)) });
          return set0(x, y, z); }; } } window.__bodyLiveDone = false;
      const realNow = performance.now.bind(performance), realRaf = window.requestAnimationFrame.bind(window);
      let virt = 0, slow = false;
      const slowDown = () => { slow = true; virt = realNow(); performance.now = () => virt;
        window.requestAnimationFrame = (cb) => realRaf(() => cb(virt + 5000));
        const tick = () => { virt += STEP * 1000; realRaf(tick); }; realRaf(tick); };
      const f = () => {
        if (!E.cine.active()) { window.__bodyLiveDone = true; return; }
        const t = E.cine.t(); if (t > UNTIL) { window.__bodyLiveDone = true; return; }
        if (!slow && t >= FROM - 0.5) slowDown();
        if (t >= FROM) rows.push(window.__clip.bodyIn({ t: +t.toFixed(3) }));
        realRaf(f);
      };
      realRaf(f);
    }, { FROM, UNTIL, STEP, DIAG: +(process.env.DIAG || 0) });
    await p.waitForFunction(() => window.__bodyLiveDone, null, { timeout: 2400000, polling: 1000 });
    R = await p.evaluate(() => window.__bodyLive);
    if (process.env.DIAG === '2') for (const j of await p.evaluate(() => window.__bodyJumps || [])) console.log('JUMP', JSON.stringify(j));
  } else if (process.env.RENDER === '1') {
    await p.evaluate(() => { window.__bodyInDrawn = true; });
    const dur = await p.evaluate(() => window.__enc.cine.dur()); R = [];
    for (let k = Math.ceil(FROM / STEP - 1e-6); k * STEP <= Math.min(dur - 0.05, UNTIL) + 1e-6; k++) {
      const t = +(k * STEP).toFixed(3);
      await p.evaluate((t) => window.__enc.cine.seek(t), t);
      await p.evaluate(() => new Promise(r => { let n = 0; const f = () => (++n >= 2 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }));
      R.push(await p.evaluate((t) => window.__clip.bodyIn({ t }), t));
      if (k % 20 === 0) log(JOB, 't', t);
    }
  } else {
    const { rows } = await sweepFilm(p, { fn: 'bodyIn', STEP, FROM, UNTIL, BOTH: false, args: {}, log, job: JOB });
    R = rows.map(r => r.r);
  }
  fs.writeFileSync(OUT + '/bodyin-' + CH + '-' + JOB.replace(/[^a-z0-9]+/gi, '_') + '-' + WHO + '.json', JSON.stringify(R, null, 0));
  let span = null; const spans = [];
  for (const r of R) { if (!r || r.none) continue;
    if (r.n > 0) { if (!span) span = { from: r.t, to: r.t, n: 0, deep: 0, behind: 0, by: {}, where: null }; span.to = r.t; span.n = Math.max(span.n, r.n);
      span.deep = Math.max(span.deep, r.deep); if (r.behind > span.behind) { span.behind = r.behind; span.where = r.where; span.worstT = r.t; span.at = r.at; span.ry = r.ry; span.take = r.take; }
      for (const k in r.by) span.by[k] = Math.max(span.by[k] || 0, r.by[k]); }
    else if (span) { spans.push(span); span = null; } }
  if (span) spans.push(span);
  if (process.env.DIAG === '1') for (const r of R) if (r && !r.none) console.log('DIAG', r.t, JSON.stringify({ at: r.at, hips: r.hips, w: r.w, off: r.off, model: r.model, times: r.times }));
  for (const r of R) if (r && !r.none) console.log(r.t.toFixed(2), 'n', r.n, JSON.stringify(r.by), 'deep', r.deep, 'behind', r.behind, 'at', JSON.stringify(r.at), 'hips', JSON.stringify(r.hips || null), 'ry', r.ry, r.take || '', r.where ? 'where ' + JSON.stringify(r.where) : '');
  console.log('SPANS', spans.length); for (const s of spans) console.log(JSON.stringify(s));
  if (errs.length) console.log('ERRORS', errs.slice(0, 8));
  await b.close(); process.exit(ok ? 0 : 1);
})().catch(e => { console.error(e); process.exit(1); });
