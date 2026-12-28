/* Can the engine play a chapter it has never seen?

   Everything else in the suite drives chapter 1, which the engine grew up
   around — so "the engine is chapter-agnostic" is a claim no other harness
   can test. This one boots `?ch=chtest`: a chapter with a different world, a
   different stage, no location model and no assets of its own, built from a
   file main.js contains no reference to.

   It plays the loop end to end — spawn, reach the thing, open the decision,
   pick, watch the cutscene, land on the outcome card — and then swaps back
   to chapter 1 in place via rebuildStage(), which is exactly the path a real
   chapter advance will take. If the engine ever grows a hidden dependency on
   chapter 1 specifically, this is the harness that goes red.

   It is also cheap on purpose: primitives, no GLB, so under SwiftShader it
   costs a fraction of what the same walk costs in the void deck.          */
import { chromium } from '/home/user/Encounters/node_modules/playwright/index.mjs';
import { LAUNCH, PAGE } from '/home/user/Encounters/testlib.mjs';
import sharp from '/home/user/deps/node_modules/sharp/dist/index.cjs';

const errs = [];
const sep = PAGE.includes('?') ? '&' : '?';

const b = await chromium.launch(LAUNCH);
const p = await b.newPage({ viewport: { width: 900, height: 600 } });
p.on('pageerror', e => errs.push('pageerror: ' + e.message));

/* v5.31: the same navigation budget every other harness gives the page —
   Playwright's default 30 s is not enough for the boot preloads on a box that
   is running two browsers, and this harness failed twice on nothing else */
p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(120000);
/* (24 Dec 2026, DESK B) THE PAGE'S CLOCK IN THE TEST'S HAND. Eight checks were red on one machine and green on the next, on
   the LIVE build too: each asked for "the picture now", or "the lens in the middle of it", of a page whose frames cost 15 ms
   on one machine and 400 on another. `hold`: performance.now stands still, so frames are drawn and nothing in them moves (two
   pictures of one thing are one picture). `step(ms)`: every drawn frame is that many milliseconds long, whatever it cost.
   `go`: the true clock again, once it has caught up (it never runs backwards: the engine's clocks are differences of it).
   Between them a wait counts drawn FRAMES (`frames`), never milliseconds: a stopwatch would never end */
const CLOCK_SRC = () => { const P = performance, real = Performance.prototype.now.bind(P); let my = 0, last = 0;
  const frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  window.__clk = { frames,
    hold() { my++; last = P.now(); P.now = () => last; },
    step(ms) { const me = ++my; last = P.now(); P.now = () => last; const f = () => { if (me !== my) return; last += ms; requestAnimationFrame(f); }; requestAnimationFrame(f); },
    async go() { my++; P.now = () => Math.max(last, real()); while (real() < last) await frames(1); delete P.now; } }; };
await p.addInitScript(CLOCK_SRC);
import fs from 'node:fs'; if (process.env.GAME) await p.route(/\/assets\/game\.[0-9a-f]+\.js$/, r => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(process.env.GAME, 'utf8') }));
p.on('console', m => { if (/error|warn/i.test(m.type())) console.log('page:', m.text().slice(0, 300)); });
await p.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'load' });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });

const out = {};
out.bootedFixture = await p.evaluate(() => window.__enc.chapter.id === 99);
out.noChapterAssets = await p.evaluate(() => window.__enc.chapter.assets.length === 0);
// the fixture has walls, so the engine got blockers out of a world it did not build
out.blockersFromChapter = await p.evaluate(() => window.__enc.blockers.length >= 4);
out.cardShowsFixture = await p.evaluate(() =>
  (document.getElementById('chapTitle')?.textContent || '').includes('Empty Room'));

await p.click('#startBtn');
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 120000 });
out.reachesPlay = true;

const K = {}; const until = (fn, ms = 30000) => p.waitForFunction(fn, null, { timeout: ms }); await p.waitForTimeout(700); await p.evaluate(() => { const E = window.__enc; window.__fxKit = { F: E.stage.faces, T: E.stage.three }; });
K.gradeSeam = await (async () => {
  const vp = p.viewportSize();
  const grab = async () => sharp(await p.screenshot({ clip: { x: Math.round(vp.width / 2 - 160), y: Math.round(vp.height / 2 - 100), width: 320, height: 200 } })).removeAlpha().raw().toBuffer();
  const hf = (b) => { let t = 0, n = 0; for (let i = 3; i < b.length; i++) { if (i % 960 < 3) continue; t += Math.abs(b[i] - b[i - 3]); n++; } return t / n; };
  const spread = (b) => { let t = 0, n = 0; for (let i = 0; i + 2 < b.length; i += 3) { t += Math.abs(b[i] - b[i + 1]) + Math.abs(b[i + 1] - b[i + 2]); n++; } return t / n; };
  const fr = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
  const gs = () => p.evaluate(() => window.__enc.grade());
  const R = {};
  R.play = await p.evaluate(() => window.__enc.getState() === 'play');
  const g0 = await gs();
  R.absent = g0.decl === false && g0.built === false && g0.drawn === 0 && g0.copied === 0 && g0.tex === false;
  await fr(4);
  const g0b = await gs();
  R.absentNothing = g0b.drawn === 0 && g0b.copied === 0;
  await p.evaluate(() => { const el = document.createElement('style'); el.id = '__gradeBare';
    el.textContent = 'body *{visibility:hidden!important}#scene{visibility:visible!important}'; document.head.appendChild(el); });
  await fr(3);
  const A = await grab();
  await p.evaluate(() => { const E = window.__enc, C = window.__CHAPTERS__.chtest; window.__gradeHad = C.render;
    C.render = Object.assign({}, C.render || {}, { grade: { grain: 0.3, sat: 1 } }); E.kitReset(); });
  R.drawsWhenDeclared = await p.waitForFunction(() => window.__enc.grade().drawn >= 3, null, { timeout: 120000, polling: 50 }).then(() => true, () => false);
  await fr(2);
  const g1 = await gs();
  R.drawn = g1.decl === true && g1.live === true && g1.ok === true && g1.err === 0 && g1.built === true && g1.tex === true && g1.copied >= 3;
  const B = await grab();
  R.grainSeen = hf(B) > 3 * hf(A) + 6;
  await p.evaluate(() => window.__enc.kit.grade({ grain: 0, sat: 0 }, { secs: 0 })); await fr(3);
  const C0 = await grab();
  R.atOnce = hf(C0) < hf(A) + 4 && (spread(A) < 3 || spread(C0) < 0.35 * spread(A) + 1);
  await p.evaluate(() => window.__enc.kit.grade({ sat: 1 }, { secs: 2 }));
  await p.waitForFunction(() => { const g = window.__enc.grade(); return g.cur && g.cur.sat > 0; }, null, { timeout: 60000, polling: 20 });
  const gm = await gs();
  R.eases = gm.easing === true && gm.cur.sat > 0 && gm.cur.sat < 1;
  R.arrives = await p.waitForFunction(() => { const g = window.__enc.grade(); return g.easing === false && g.cur.sat === 1; }, null, { timeout: 60000, polling: 50 }).then(() => true, () => false);
  await p.evaluate(() => window.__enc.kitReset());
  const gr = await gs();
  R.reset = gr.decl === true && gr.easing === false && gr.cur.grain === 0.3 && gr.cur.sat === 1;
  /* (seam 95) THE FILM'S FOCUS, riding the look: refused nothing in play (asked there, nothing drawn); in a film, its depth
     drawn every frame and the picture softened (its neighbouring pixels' difference well under the same film's unfocused);
     let go with the film's end */
  await p.evaluate(() => window.__enc.kit.grade({ grain: 0 }, { secs: 0 })); await fr(2);
  const f0 = await p.evaluate(() => { const E = window.__enc; const ok = E.kit.focus({ dist: 0.3, range: 0.05, blur: 5 }, { secs: 0 }); return { ok, f: E.focus() }; });
  await fr(4);
  const f1 = await p.evaluate(() => window.__enc.focus());
  R.focusNotInPlay = f0.ok === true && f1.live === false && f1.drawn === f0.f.drawn;
  await p.evaluate(() => window.__enc.kit.focus(null, { secs: 0 })); await fr(2);
  const fr0 = await p.evaluate(() => window.__enc.focus().drawn);
  const filmOn = await p.evaluate(() => window.__enc.kit.film('phone', {}) === true);
  await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 60000, polling: 50 });
  /* (held at 0.05 s: the phone covers the world from 0.2 s, and on a slow box three frames ran past it, so the picture to be
     softened was flat (hf 0) and focusInFilm read nothing, build 129's run alone) */
  await p.evaluate(() => window.__enc.cine.seek(0.05));
  await fr(3);
  const S0 = await grab();
  await p.evaluate(() => window.__enc.kit.focus({ dist: 0.3, range: 0.05, blur: 5 }, { secs: 0 }));
  await p.waitForFunction((d) => window.__enc.focus().drawn >= d + 2, fr0, { timeout: 60000, polling: 30 }).catch(() => {});
  await fr(2);
  const S1 = await grab();
  const f2 = await p.evaluate(() => window.__enc.focus());
  R.focusInFilm = filmOn && f2.live === true && f2.rt === true && f2.drawn >= fr0 + 2 && hf(S1) < 0.7 * hf(S0);
  /* (25 Dec 2026) AN OUTLINE KEPT (kit.focus's `edge`): not asked, its small pass is never drawn (none in this film so far). Then a white card a metre and a half before the lens, its side leaning, a fine check of grey and black four metres behind it, the focus on the card: along the card's side, how far the picture of it goes
     from the one drawn with no focus at all. As it was, the soft room was cut into the side two points at a time; asked, the side is the side the game drew, the check beside it as soft as before, one small pass a frame; not asked again, no pass more, and the picture is the one before to the byte */
  const ed = await p.evaluate(async () => { const E = window.__enc, { T } = window.__fxKit, K = E.kit, cam = E.camera, sc = E.scene, frs = (n) => window.__clk.frames(n), n0 = E.focus().edges, own = [], put = (m, x, y, z, r) => { m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(x, y, z).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); if (r) m.rotateZ(r); m.frustumCulled = false; sc.add(m); own.push(m); };
    const cv = document.createElement('canvas'); cv.width = cv.height = 1024; const c = cv.getContext('2d'); for (let y = 0; y < 1024; y += 4) for (let x = 0; x < 1024; x += 4) { c.fillStyle = (x + y) & 4 ? '#3a3a3a' : '#060606'; c.fillRect(x, y, 4, 4); } const tx = new T.CanvasTexture(cv);
    put(new T.Mesh(new T.PlaneGeometry(9, 9), new T.MeshBasicMaterial({ map: tx, fog: false })), 0, 0, -4); put(new T.Mesh(new T.PlaneGeometry(1.2, 6), new T.MeshBasicMaterial({ color: 0xffffff, fog: false })), 0.62, 0, -1.5, 0.12);
    const gl = E.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, shot = () => new Promise(r => { const R0 = E.renderer.render; let b = null; E.renderer.render = function () { const x = R0.apply(this, arguments); if (!this.getRenderTarget()) { b = new Uint8Array(W * 240 * 4); gl.readPixels(0, (H >> 1) - 120, W, 240, gl.RGBA, gl.UNSIGNED_BYTE, b); } return x; }; frs(1).then(() => { E.renderer.render = R0; r(b); }); });
    const at = (b, y) => { for (let x = W >> 2; x < W - 8; x++) { const v = (k) => b[(y * W + x + k) * 4 + 1]; if (v(0) >= 200 && v(3) >= 200) return x - (v(0) - 200) / Math.max(1, v(0) - v(-1)); } return null; }, off = (a, b) => { let s = 0, n = 0; for (let y = 4; y < 236; y++) { const p = at(a, y), q = at(b, y); if (p != null && q != null) { s += Math.abs(p - q); n++; } } return n > 150 ? s / n : 99; };
    const rough = (b) => { let s = 0, n = 0; for (let y = 4; y < 236; y++) { const e = at(b, y); if (e == null) continue; for (let k = 6; k < 40; k++) { const i = (y * W + Math.round(e) - k) * 4; if (i > 8) { s += Math.abs(b[i + 1] - b[i - 3]); n++; } } } return n ? s / n : -1; };
    window.__clk.hold(); K.grade({ grain: 0, vignette: 0, split: 0, glow: 0 }, { secs: 0 }); const ask = async (o) => { K.focus(o, { secs: 0 }); await frs(2); return shot(); }, F = { dist: 1.5, range: 0.3, blur: 4.5 };
    try { const none = await ask(null), was = await ask(F), n1 = E.focus().edges, now = await ask({ ...F, edge: true }), f = E.focus(), n2 = f.edges, again = await ask(F), n3 = E.focus().edges; let same = 0; for (let i = 0; i < was.length; i++) if (was[i] !== again[i]) same++;
      return { never: n0, notAsked: n1 - n0, asked: n2 - n1, on: f.edge, after: n3 - n2, side: [off(none, was), off(none, now)], room: [rough(none), rough(was), rough(now)], same, err: gl.getError() }; }
    finally { K.focus(null, { secs: 0 }); window.__clk.go(); for (const m of own) { sc.remove(m); m.geometry.dispose(); m.material.dispose(); } tx.dispose(); } }).catch((e) => ({ bad: String((e && e.message) || e).slice(0, 400) }));
  R.focusEdge = !ed.bad && ed.never === 0 && ed.notAsked === 0 && ed.asked >= 3 && ed.on === true && ed.after === 0 && ed.side[1] < 0.12 && ed.side[1] < 0.6 * ed.side[0] && ed.room[1] < 0.5 * ed.room[0] && ed.room[2] < 1.15 * ed.room[1] + 0.5 && ed.same === 0 && ed.err === 0;
  if (!R.focusEdge) console.log('focusEdge', JSON.stringify(ed));
  await p.evaluate(() => window.__enc.kit.focus({ dist: 0.3, range: 0.05, blur: 5 }, { secs: 0 })); await fr(2);
  /* (25 Dec 2026) A FACE KEEPS ITS OWN COLOUR UNDER A LOOK (the grade's `skin`): a card of a tan skin's colour under the older films' look. Not named, the look turns it (or this proves nothing); named, its hue and its strength are what the game drew, and its light goes with the look, half the way; a blue card is the same to the byte named or not */
  const sk = await p.evaluate(async () => { const E = window.__enc, { T } = window.__fxKit, K = E.kit, cam = E.camera, frs = (n) => window.__clk.frames(n), m = new T.Mesh(new T.PlaneGeometry(6, 6), new T.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: false })); m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(0, 0, -1.5).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); m.frustumCulled = false; E.scene.add(m);
    const gl = E.renderer.getContext(), W = gl.drawingBufferWidth, H = gl.drawingBufferHeight, shot = () => new Promise(r => { const R0 = E.renderer.render; let b = null; E.renderer.render = function () { const x = R0.apply(this, arguments); if (!this.getRenderTarget()) { b = new Uint8Array(64); gl.readPixels((W >> 1) - 2, (H >> 1) - 2, 4, 4, gl.RGBA, gl.UNSIGNED_BYTE, b); } return x; }; frs(1).then(() => { E.renderer.render = R0; r(Array.from(b)); }); });
    const plain = { black: 0, contrast: 0, sat: 1, glow: 0, grain: 0, vignette: 0, split: 0, foot: 0, skin: 0, shadow: [1, 1, 1], high: [1, 1, 1] }, look = { ...plain, black: 0.02, contrast: 0.32, shadow: [0.93, 0.97, 1.07], high: [1.06, 1, 0.92] }, on = async (c, g) => { m.material.color.setHex(c); K.grade(g, { secs: 0 }); await frs(2); return shot(); };
    const read = ([r, g, b]) => { const hi = Math.max(r, g, b), lo = Math.min(r, g, b); return [60 * (g - lo) / Math.max(1, hi - lo), (hi - lo) / hi, 0.2126 * r + 0.7152 * g + 0.0722 * b]; };
    window.__clk.hold(); K.focus(null, { secs: 0 }); try { const a = read(await on(0xc89673, plain)), b = read(await on(0xc89673, look)), c = read(await on(0xc89673, { ...look, skin: 1 })), u = await on(0x2850b0, look), v = await on(0x2850b0, { ...look, skin: 1 }); return { a, b, c, blue: u.every((x, i) => x === v[i]) }; }
    finally { window.__clk.go(); E.scene.remove(m); m.geometry.dispose(); m.material.dispose(); } }).catch((e) => ({ bad: String((e && e.message) || e).slice(0, 400) }));
  R.gradeSkin = !sk.bad && Math.hypot(sk.b[0] - sk.a[0], 60 * (sk.b[1] - sk.a[1])) > 0.6 && Math.abs(sk.c[0] - sk.a[0]) < 0.5 && Math.abs(sk.c[1] - sk.a[1]) < 0.012 && Math.abs(sk.c[2] - (sk.a[2] + sk.b[2]) / 2) < 3 && sk.blue === true;
  if (!R.gradeSkin) console.log('gradeSkin', JSON.stringify(sk));
  await p.evaluate(() => { window.__enc.kit.grade({ black: 0, contrast: 0, sat: 1, glow: 0, grain: 0, vignette: 0, split: 0, foot: 0, skin: 0, shadow: [1, 1, 1], high: [1, 1, 1] }, { secs: 0 }); window.__enc.kit.focus({ dist: 0.3, range: 0.05, blur: 5 }, { secs: 0 }); }); await fr(2);
  /* (seam 108, R109) THE DEPTH PASS'S LIGHTER BODIES: a stage with a depthLod(on) is told on before every depth pass draws and off after it; with it taken away the pass
     draws on and tells nobody */
  const dl = await p.evaluate(async () => { const E = window.__enc, S = E.stage, own = !S.dlodCount, frs = (n) => new Promise(r => { let k = 0; const t = performance.now(), f = () => (++k >= n && performance.now() - t > 320 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
    /* (24 Dec 2026, read at last on build 175's run alone: by here the world is chapter 1's, swapped in on purpose a while above, and it has no counter of the fixture's. The seam is ANY stage's: one that has none is given its own for this step, and gives it back) */
    const c = S.dlodCount || { on: 0, off: 0 }, n0 = own ? E.depthLod() : 0; if (own) { S.depthLod = (on) => { if (on) c.on++; else c.off++; }; await frs(4); }
    const a = { n: E.depthLod() - n0, on: c.on, off: c.off, drawn: E.focus().drawn };
    const keep = S.depthLod; delete S.depthLod;
    await frs(3); const b = { n: E.depthLod() - n0, on: c.on, off: c.off, drawn: E.focus().drawn }; if (!own) S.depthLod = keep; return { a, b, own }; })
    /* (22 Dec 2026, build 157's run alone: this step came back unread, a bare null, and the two checks failed with nothing to say why; the same block run by itself on the same
       build read 14 passes, 14 told on, 14 off, and 3 more passes with nobody told. What the step threw is kept and printed from now on) */
    .catch((e) => ({ err: String((e && e.message) || e).slice(0, 400) }));
  R.depthLodOn = !!dl && !dl.err && dl.a.n >= 2 && dl.a.on === dl.a.n && dl.a.off === dl.a.on;
  R.depthLodAbsent = !!dl && !dl.err && dl.b.drawn > dl.a.drawn && dl.b.n === dl.a.n && dl.b.on === dl.a.on && dl.b.off === dl.a.off;
  if (!(R.depthLodOn && R.depthLodAbsent)) console.log('depthLod', JSON.stringify(dl));
  /* (25 Dec 2026) A FACE THAT MOVES BY ITS OWN LIST (seam 110) STANDS IN THE FOCUS'S DEPTH WHERE THE PICTURE HAS IT: a small card before the lens, six metres under its sight at rest, that a shape of its own list lifts into the middle of the picture; the depth's own drawing is read there. Lifted, it stands
     at its metre and a half; let down, what is behind it does; its own paint is given back each time, and no such face is counted once it is gone. (Without the mend it reads what is behind, lifted or not: every talking mouth stood shut in the depth, and the city showed sharp between the lips) */
  const fd = await p.evaluate(async () => { const E = window.__enc, { F, T } = window.__fxKit, r = E.renderer, R0 = r.render, cam = E.camera, sc = E.scene, frs = (n) => window.__clk.frames(n); let got = null;
    const g = new T.PlaneGeometry(0.5, 0.5, 2, 2); g.morphAttributes = { position: [new T.BufferAttribute(Float32Array.from({ length: 27 }, (_, i) => i % 3 === 1 ? 6 : 0), 3)] }; g.morphTargetsRelative = true;
    const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: 0xffffff })); m.updateMorphTargets(); m.morphTargetDictionary = { lift: 0 }; const X = F.fxLay(T, m, { still: 1e-5, blink: ['none', 'none2'] }), own = m.material;
    own.onBeforeCompile = (sh) => F.fxHook(sh, X, { lids: false }); own.customProgramCacheKey = () => 'focus-face'; m.morphTargetInfluences = undefined; m.frustumCulled = false;
    m.quaternion.copy(cam.getWorldQuaternion(new T.Quaternion())); m.position.set(0, -6, -1.5).applyQuaternion(m.quaternion).add(cam.getWorldPosition(new T.Vector3())); sc.add(m);
    r.render = function (s) { const t = this.getRenderTarget(), ov = s.overrideMaterial, x = R0.apply(this, arguments); if (t && ov && ov.isMeshDepthMaterial) { got = new Uint8Array(4); this.readRenderTargetPixels(t, t.width >> 1, t.height >> 1, 1, 1, got); } return x; };
    const z = () => got ? cam.near * cam.far / (cam.far - (got[0] + got[1] / 256 + got[2] / 65536) / 256 * (cam.far - cam.near)) : null;
    try { F.fxSet(X, [1]); await frs(3); const on = z(), faces = E.focus().faces, back = m.material === own; F.fxSet(X, [0]); await frs(3); const off = z(); sc.remove(m); await frs(3); return { on, off, faces, back, left: E.focus().faces }; }
    finally { r.render = R0; sc.remove(m); g.dispose(); own.dispose(); X.dispose(); } }).catch((e) => ({ err: String((e && e.message) || e).slice(0, 400) }));
  R.focusFace = !fd.err && Math.abs(fd.on - 1.5) < 0.03 && (fd.off > 2 || fd.off < 0) && fd.faces === 1 && fd.back === true && fd.left === 0;
  if (!R.focusFace) console.log('focusFace', JSON.stringify(fd));
  /* (R109) THE LOOK'S PASS WITHOUT THE WRITE-OUT AND THE LOAD (main.js gradePass, `gradeLean`): the same picture with the switch on, off and on again, counted byte by byte;
     the two pictures taken with it on are what one moment's pictures differ by on their own (nothing, where the film stands still), and the one taken with it off may differ
     from the first by no more */
  /* (the same block run by itself, 22 Dec 2026: the film was not standing still there, 53,909 bytes of 192,000 differed between two pictures with nothing changed, and the
     switch's own difference, 53,955, lost to it by 46 bytes: a strict comparison of two noisy counts is a coin toss. The noise is now taken twice, before and after, and the
     switch may differ by the larger of them and a twentieth more; where the picture stands still that is still nothing at all) */
  const dif = (a, b) => { let n = 0; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) n++; return n; };
  /* (24 Dec 2026: and the page's clock is held for the five, so what is left between two pictures of one switch is what a frame draws at random) */
  const hfr = (n) => p.evaluate((n) => window.__clk.frames(n), n); await p.evaluate(() => window.__clk.hold()); await hfr(3);
  const L1 = await grab(); await hfr(3); const L1b = await grab(); await p.evaluate(() => { window.__enc.opt.gradeLean = false; }); await hfr(3);
  const L0 = await grab(); await p.evaluate(() => { window.__enc.opt.gradeLean = true; }); await hfr(3);
  const L2 = await grab(); await hfr(3); const L2b = await grab(); await p.evaluate(() => window.__clk.go());
  const lean = { off: dif(L1b, L0), noise: Math.max(dif(L1, L1b), dif(L2, L2b)), back: dif(L0, L2), dead: await p.evaluate(() => window.__enc.grade().dead) };
  R.gradeLeanSame = L1.length === L0.length && lean.off <= lean.noise * 1.05 + 64 && lean.back <= lean.noise * 1.05 + 64;
  console.log('gradeLean', JSON.stringify(lean));
  await p.evaluate(() => { const E = window.__enc; if (E.cine && E.cine.skip) E.cine.skip(); });
  await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 120000, polling: 50 }).catch(() => {});
  await fr(3);
  const f3 = await p.evaluate(() => window.__enc.focus());
  R.focusGoneWithFilm = f3.on === false && f3.live === false;      // (its small picture may stand: since build 190 it is kept between two shots and let go with the look itself: focusFreed below)
  console.log('focusSeam', JSON.stringify({ hf: [hf(S0), hf(S1)].map(v => +v.toFixed(2)), f2, f3 }));
  await p.evaluate(() => { const E = window.__enc, C = window.__CHAPTERS__.chtest; if (window.__gradeHad === undefined) delete C.render; else C.render = window.__gradeHad; E.kitReset(); });
  await fr(3);
  const g2 = await gs(); R.focusFreed = await p.evaluate(() => window.__enc.focus().rt === false); await fr(4); const g3 = await gs();
  R.gone = g2.decl === false && g2.tex === false && g3.drawn === g2.drawn && g3.copied === g2.copied;
  if (!R.gone) console.log('gradeSeam gone parts', JSON.stringify({ g2, g3 }));
  const D = await grab();
  R.pictureBack = hf(D) < hf(A) + 4;
  await p.evaluate(() => { const el = document.getElementById('__gradeBare'); if (el) el.remove(); });
  console.log('gradeSeam', JSON.stringify({ R, hf: [hf(A), hf(B), hf(C0), hf(D)].map(v => +v.toFixed(2)), spread: [spread(A), spread(C0)].map(v => +v.toFixed(2)) }));
  return Object.values(R).every(v => v === true);
})().catch(e => { console.log('gradeSeam threw', e.message); return false; });
/* v35.0 · A FILM'S OWN LOOK, AND ITS FOCUS (the hundred-and-eleventh seam's other half, riding the ninety-fourth and ninety-fifth) — a chapter with no look of its own whose film `phone` asks for one: play is not graded before it, the film is, with the soft focus on what it named; a second after the film nothing of either is left;
   and a film that is not named is drawn as it always was */
K.lifeLook = await p.evaluate(async () => {
  const E = window.__enc, C = window.__CHAPTERS__.chtest, had = C.render, R = {}, frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), until = async (f, ms = 60000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await frames(1); return !!f(); };
  if (had) { C.render = Object.assign({}, had); delete C.render.grade; } E.kitReset(); if (E.cine.active()) E.cine.skip(); await until(() => E.getState() === 'play'); await frames(3);
  C.filmLife = { phone: { look: { name: 'lamps', k: 0.5 }, focus: [[0, { on: 0.3, k: 1, blur: 4 }]] } };
  try { await frames(3); R.playPlain = E.grade().decl === false; R.on = E.kit.film('phone') === true; await until(() => E.getState() === 'cine'); E.cine.seek(1.2); await until(() => { const g = E.grade(); return g.decl && !g.easing; }); await frames(3); const g = E.grade(), f = E.focus();
    R.look = g.decl === true && g.live === true && Math.abs(g.cur.contrast - 0.3265 / 2) < 1e-6 && Math.abs(g.cur.sat - 1) < 1e-9 && g.cur.skin === 1; R.focus = f.live === true && Math.abs(f.dist - 0.3) < 1e-3 && f.edge === true && f.edges > 0; E.cine.skip(); await until(() => E.getState() === 'play'); R.gone = await until(() => E.grade().decl === false, 8000); await frames(2); R.focusGone = E.focus().live === false;
    const n = E.grade().drawn; R.other = E.kit.film('titles') === true; await until(() => E.getState() === 'cine'); E.cine.seek(0.5); await frames(4); R.otherPlain = E.grade().decl === false && E.grade().drawn === n; E.cine.skip(); await until(() => E.getState() === 'play');
  } finally { delete C.filmLife; C.render = had; E.kitReset(); }
  const ok = Object.values(R).every(v => v === true); if (!ok) console.warn('life look parts ' + JSON.stringify(R)); window.__lifeLook = R; return ok; }).catch(e => { console.log('lifeLook threw', e.message); return false; });
if (K.lifeLook !== true) console.log('life look parts:', JSON.stringify(await p.evaluate(() => window.__lifeLook || null).catch(() => null)));

console.log(JSON.stringify(K), JSON.stringify(errs)); await b.close(); process.exit(K.gradeSeam ? 0 : 1);
