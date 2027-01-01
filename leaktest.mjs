/* Does a chapter give the GPU back what it took?

   Advancing a chapter is dispose() then build(), never a page reload — a
   reload re-pays the GLB parse, the shader compile and the audio decode, and
   at ten chapters that is the whole feel of the game. The price of not
   reloading is that a chapter which forgets to free something leaks it for
   the rest of the session, and ten chapters of leaked geometry is a phone
   that runs out of memory somewhere in the middle.

   Removing an object from the scene frees NOTHING in three.js: geometries,
   materials and textures live on the GPU until .dispose() is called on each
   one. That is easy to get wrong and impossible to see by reading, so this
   harness measures it: build and dispose the chapter's world many times over
   and watch renderer.info, which counts what the GPU is actually holding.

   The pass condition is not "zero growth" — the engine itself allocates
   during a frame, and the first cycle warms caches — but "flat": the counts
   after many cycles must be close to the counts after the first, not
   climbing with every cycle.

   Since v4.1 it also builds EVERY registered chapter once before it starts
   measuring. That is not about leaks: it is the only place in the suite
   where a chapter's build() runs at all other than chapter 1's, and a
   chapter that throws in build() was otherwise green everywhere. It stays
   here rather than becoming a harness of its own, because a new chapter
   must never add one.                                                     */
import { chromium } from 'playwright';
import { LAUNCH, PAGE } from './testlib.mjs';

// enough cycles for a per-cycle leak to be unmissable, but each one now waits
// for two real frames and SwiftShader gives about one a second
const CYCLES = 8;
const WARM = 3;          // rebuilds before the baseline is taken (see below)
const errs = [];

const b = await chromium.launch(LAUNCH);
/* (1 Jan 2027: THE TWENTY-FIVE WORLDS IN FIVE SITTINGS, not one. Built one after another with no curtain between them, every file of every chapter stays in the page: the game lets go of a chapter's files when its curtain lifts (assetsRelease), which no rebuild here ever does. With the places modelled whole that came to 220 MB a chapter and past
   the four thousand a page may hold: it ended as `Target crashed` on the free machines and on the rented one, the build that was live as well as the new one. Each sitting is a page of its own; the slope is measured in one that has built nothing else) */
const failedReq = [], SITTING = 5, sitting = async () => {
const p = await b.newPage({ viewport: { width: 800, height: 520 } });
p.on('pageerror', e => errs.push('pageerror: ' + e.message));
/* 25 Dec 2026: a shader that does not compile throws nothing: it says so on the console, the thing it paints is simply not there, and of the twenty-five harnesses not one listened. This is the one that builds and DRAWS every chapter, on the card, on every build */
p.on('console', m => { const t = m.text(); if (m.type() === 'error' && /Shader Error|WebGLProgram|VALIDATE_STATUS|could not compile/i.test(t)) errs.push('a shader that does not compile: ' + t.replace(/\s+/g, ' ').slice(0, 300)); });
/* v27.0: a 'Failed to fetch' page error names no address: the requests that failed are kept beside it and listed
   when anything failed (an abort of a disposed chapter's download is listed too, but is no error by itself) */
p.on('requestfailed', r => failedReq.push((r.failure() && r.failure().errorText || '?') + ' ' + r.url().replace(/^https?:\/\/[^/]+/, '')));

/* v5.31: the same navigation budget every other harness gives the page —
   Playwright's default 30 s is not enough for the boot preloads on a box that
   is running two browsers, and this harness failed twice on nothing else */
p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(120000);
/* (1 Jan 2027) WHICH PICTURES STAY. Every one that is given graphics memory is written down as it is made (its size, its kind, what was being built); what was made in an early cycle of the slope and still stands at its end is named, and with KEPT=<folder> each is saved as a picture one can look at */
await p.addInitScript(() => { const P = WebGL2RenderingContext.prototype, live = new Map(), on = {}; window.__kept = { live, n: 0, gl: null }; const wrap = (k, f) => { const o = P[k]; P[k] = function (...a) { return f.call(this, o, a); }; };
  wrap('createTexture', function (o, a) { const t = o.apply(this, a); window.__kept.gl = this; live.set(t, { n: window.__kept.n++, size: '', at: (new Error().stack || '').split('\n').slice(3, 12).map(l => l.trim().replace(/^at /, '').replace(/https?:\/\/[^/]+\/assets\//, '').slice(0, 60)).join(' < ') }); return t; });
  wrap('deleteTexture', function (o, a) { live.delete(a[0]); return o.apply(this, a); });
  wrap('bindTexture', function (o, a) { on[a[0]] = a[1]; return o.apply(this, a); });
  const note = (target, w, h, kind) => { const t = on[target >= 34069 && target <= 34074 ? 34067 : target], q = t && live.get(t); if (q && !q.size) { q.size = w + 'x' + h; q.kind = kind; q.target = target; q.w = w; q.h = h; } };
  wrap('texStorage2D', function (o, a) { note(a[0], a[3], a[4], a[2]); return o.apply(this, a); });
  wrap('texStorage3D', function (o, a) { note(a[0], a[3], a[4], a[2]); return o.apply(this, a); });
  wrap('texImage2D', function (o, a) { const s9 = a[a.length - 1]; a.length >= 9 ? note(a[0], a[3], a[4], a[2]) : note(a[0], s9 && (s9.width || s9.videoWidth) || 0, s9 && (s9.height || s9.videoHeight) || 0, a[2]); return o.apply(this, a); }); });
await p.goto(PAGE, { waitUntil: 'load' });
await p.waitForFunction(() => !!window.__enc && window.__enc.ready().hdb, null,
  { timeout: 120000 });
return p; };

const measure = async ({ CYCLES, WARM, FROM, TO, SLOPE }) => {
  const e = window.__enc;
  const log = {};
  const count = () => {
    const m = e.renderer.info.memory;
    return { geometries: m.geometries, textures: m.textures };
  };

  log.hasRebuild = typeof e.rebuildStage === 'function';
  if (!log.hasRebuild) return log;

  /* A rebuild alone proves little: renderer.info counts what has been
     UPLOADED to the GPU, and a freshly built world has uploaded nothing
     until it is drawn. So every cycle draws — two animation frames, which
     is the engine's own tick doing a real render — and only then is
     counted. Without this the numbers sit at whatever the last dispose
     left behind and a leak walks straight past. */
  const drawn = () => new Promise(r =>
    requestAnimationFrame(() => requestAnimationFrame(r)));
  /* v15: the world is NOT drawn under an opaque cover any more (COVERED
     FRAMES — the title is one), so a world rebuilt under the title would
     never be uploaded and every count here would read an empty GPU. This
     harness measures what drawing puts on the GPU and what a rebuild gives
     back, so the title is taken off the canvas first and the engine's own
     tick draws exactly as it does in play. */
  document.getElementById('title').classList.add('hide');

  /* The BASELINE has to be warm too, and one cycle is not enough to make it
     so. renderer.info counts uploads, and an upload only happens when the
     object is actually drawn — so on a loaded box (two harnesses at once on
     two cores, and since v3.7 a title video decoding behind all of it) the
     two frames after the first rebuild can miss part of the world. That
     undercounts `first`, and an undercounted baseline manufactures a
     positive slope out of nothing: a run that failed at 1.88 geometries per
     cycle had simply sampled 55 where every other cycle reads 70.

     Three warm cycles instead of one, so both ends of the measurement are
     taken from a fully uploaded world and the slope between them is the
     steady-state slope, which is the thing this harness is actually about. */
  await drawn();

  /* FIRST: EVERY REGISTERED CHAPTER, BUILT ONCE.

     The slope below is measured on ONE chapter, which is the right way to
     measure a leak — and it left the suite with a hole big enough to ship a
     crash through. Nothing else calls a chapter's build() either:
     chaptertest never runs one (it is plain Node, no WebGL), fixturetest
     builds the fixture, and every remaining harness plays chapter 1. So a
     chapter whose build() THROWS is green everywhere.

     Chapter 3 did exactly that at v4.1 — one stale name in the object it
     returns — and the whole suite passed while `?ch=ch3` was a black screen.
     Two rebuilds per chapter is a few seconds, it needs no per-chapter code,
     and it means the next chapter cannot ship broken the same way.       */
  log.chapters = {};
  const ALL = Object.keys(window.__CHAPTERS__ || {})
    .filter(k => (window.__CHAPTERS__[k].id || 0) < 90)
    .sort((a, b) => (window.__CHAPTERS__[a].id || 0) - (window.__CHAPTERS__[b].id || 0));
  const KEYS = ALL.slice(FROM, TO);
  for (const k of KEYS) {
    try {
      e.rebuildStage(window.__CHAPTERS__[k]);
      await drawn();
      /* (v27.0) each chapter's downloads are let land before the next is built, as a player's world lands before he can
         leave it. Built back to back, nineteen chapters' models were all in flight at once, and with episode 4 chapter 4
         in the list the browser refused the excess: 399 requests failed net::ERR_INSUFFICIENT_RESOURCES (episode 4's
         yard cars, shelf pieces and trees), 56 'Failed to fetch' page errors, every leak measure still true. Polled on
         the engine's own load tracker (__enc.loads), never a fixed wait; a chapter still loading after three minutes is
         left as it is and the run goes on */
      for (const t0 = performance.now(); e.loads && e.loads().pending > 0 && performance.now() - t0 < 180000; ) await new Promise(r => setTimeout(r, 250));
      const w = e.chapterWorld();
      /* (v25.5) "the world has things in it" counts what is DRAWN, never the world's direct children. Episode 4
         chapter 2 keeps its shop, its corridor and its cast in three groups (three children, hundreds of meshes),
         and `children.length > 3` failed it the day a fourth group, a thing held in his hand, left the chapter: a
         healthy world reported as one that had not built. A world that built nothing has no mesh at all, so this
         still catches what the check was written for (proven on an empty world of three empty groups: false). */
      let meshes = 0;
      if (w) w.traverse(o => { if (o.isMesh) meshes++; });
      log.chapters[k] = !!w && meshes > 3
                        && isFinite(e.pileDist()) && e.blockers.length > 0;
    } catch (err) {
      log.chapters[k] = 'threw: ' + (err && err.message);
    }
  }
  log.everyChapterBuilds = KEYS.every(k => log.chapters[k] === true); log.total = ALL.length;
  if (!SLOPE) return log;
  // back to the booted chapter, so everything below measures one world
  try { e.rebuildStage(window.__CHAPTERS__[ALL[0]]); await drawn(); } catch (err) {}

  log.before = count();
  for (let i = 0; i < WARM; i++) { await e.rebuildStage(); await drawn(); }
  /* Warm cycles were supposed to make the baseline honest and were not
     enough twice: under load the two frames after a rebuild still upload
     only part of the world, the baseline reads 55 where steady state is 70,
     and the missing fifteen come back as a fictitious 1.88-per-cycle slope.
     So the baseline is now taken only once the count has actually stopped
     moving: draw, count, and accept the number when two reads in a row
     agree (a few extra frames also give the chapters' async props time to
     land, which v4.7's five bought models made a real factor). */
  /* v6.6: and the chapter's own actors must have LANDED before either end
     is read — the film's boy is fifteen geometries that arrive by promise,
     and two agreeing frames can both precede him. The engine's ready() is
     the chapter's ready() (hdb + boy for chapter 1); wait on it, bounded. */
  /* v29.1 (R124: tools/probes/leakdiag.mjs): and the chapter's DOWNLOADS must have landed (the engine's own tracker,
     e.loads, as the chapters' loop above already waits). Run after all twenty-one chapters were built, the boot chapter's
     models arrived during the measured cycles: the first count read 23, the last 46, a "slope" of 2.88 on a world that,
     measured once everything had landed, stays at 46 through every rebuild. Bounded at three minutes, polled */
  const landed = async () => { for (let i = 0; i < 300; i++) { const r = e.ready && e.ready(); if (!r || r.hdb) break; await drawn(); }
    for (const t0 = performance.now(); e.loads && e.loads().pending > 0 && performance.now() - t0 < 180000; ) await new Promise(r => setTimeout(r, 250));
    await drawn(); };
  await landed();
  let first = count();
  for (let tries = 0; tries < 10; tries++) {
    await drawn();
    const again = count();
    if (again.geometries === first.geometries && again.textures === first.textures) break;
    first = again;
  }
  /* (24 Dec 2026, DESK B) AND ONCE MORE HALF WAY. The race above still came through twice in one evening, on GitHub's machines (build 197) and on the rented card (198), both times with the same numbers: 23 things at the first count,
     46 at the last, "2.88 a cycle". Whatever arrives late arrives ONCE; a leak grows in EVERY cycle. So the eight cycles are counted in two halves, each end settled as the first is, and it is a leak only where both halves grow */
  const settled = async () => { await landed(); let c = count(); for (let tries = 0; tries < 10; tries++) { await drawn(); const again = count(); if (again.geometries === c.geometries && again.textures === c.textures) break; c = again; } return c; };
  const HALF = CYCLES >> 1; let mid = null;
  const K9 = window.__kept, marks = [K9.n]; for (let i = 0; i < CYCLES; i++) { if (i === HALF) mid = await settled(); await e.rebuildStage(); await drawn(); marks.push(K9.n); }
  /* and the FINAL count is settled exactly as the baseline is, for exactly
     the same reason. The steady state of this world is fifteen geometries
     above what two frames after a rebuild have uploaded, so whichever end
     of the measurement is read too early decides the verdict: read the
     baseline early and the slope is a fictitious +1.88, read the end early
     and it is a harmless -1.88. Settling only one end made the harness a
     coin toss that happened to land green — measured on both the v5.16 and
     v5.17 builds, three runs each, it flipped either way with no change to
     the game. A real per-cycle leak survives this: it grows with every one
     of the eight cycles and a few extra frames cannot give it back.     */
  await landed();
  let after = count();
  for (let tries = 0; tries < 10; tries++) {
    await drawn();
    const again = count();
    if (again.geometries === after.geometries && again.textures === after.textures) break;
    after = again;
  }
  /* what an early cycle made and the end still holds: made after the first count and before the last three rebuilds */
  /* (1 Jan 2027) A LEAK LEAVES SOMETHING BEHIND IN EVERY CYCLE; a model that lands late leaves its pictures in one. On the live build as on the new one a potted plant and the block across the road came in at the fourth or the fifth cycle, twelve pictures at once, and read as "1.75 a cycle" in both halves. So what is kept is counted cycle by cycle, and it is a leak where more than half of the cycles left something */
  { const gl = K9.gl, lo = marks[0], hi = marks[CYCLES - 3], kept = [...K9.live].filter(([t, q]) => q.n >= lo && q.n < hi); log.kept = kept.length; log.keptBy = marks.slice(1, CYCLES - 2).map((m, i) => kept.filter(([t, q]) => q.n >= marks[i] && q.n < m).length); log.keptList = kept.slice(0, 40).map(([t, q]) => ({ cycle: marks.findIndex(m => q.n < m), size: q.size, kind: q.kind, at: q.at, pic: null, t }));
    for (const k of log.keptList) { const q = K9.live.get(k.t); try { if (q.target === 3553 && q.w && q.w <= 4096) { const fb = gl.createFramebuffer(), was = gl.getParameter(gl.FRAMEBUFFER_BINDING); gl.bindFramebuffer(gl.FRAMEBUFFER, fb); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, k.t, 0);
      if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE) { const d = new Uint8Array(q.w * q.h * 4); gl.readPixels(0, 0, q.w, q.h, gl.RGBA, gl.UNSIGNED_BYTE, d); const c = document.createElement('canvas'); c.width = q.w; c.height = q.h; c.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d), q.w, q.h), 0, 0); const s2 = document.createElement('canvas'), z = Math.min(1, 256 / Math.max(q.w, q.h)); s2.width = Math.max(1, q.w * z); s2.height = Math.max(1, q.h * z); s2.getContext('2d').drawImage(c, 0, 0, s2.width, s2.height); k.pic = s2.toDataURL('image/png'); }
      gl.bindFramebuffer(gl.FRAMEBUFFER, was); gl.deleteFramebuffer(fb); } } catch (err) { k.pic = null; } delete k.t; } }
  // and the world really is back on the GPU, not an empty scene reading zero
  log.uploadedAgain = after.geometries > 10 && after.textures > 3;

  log.first = first;
  log.after = after;
  log.cycles = CYCLES;
  log.warmCycles = WARM;
  // per-cycle growth after the first build; a real leak shows up as a
  // constant positive slope
  const grown = (k) => [(mid[k] - first[k]) / HALF, (after[k] - mid[k]) / (CYCLES - HALF)].map(v => +v.toFixed(2));
  log.mid = mid; log.geoHalves = grown('geometries'); log.texHalves = grown('textures');
  log.geoPerCycle = Math.min(...log.geoHalves);
  log.texPerCycle = Math.min(...log.texHalves);
  log.geoFlat = log.geoPerCycle <= 0.5;
  log.texFlat = log.texPerCycle <= 0.5 || log.keptBy.filter(n => n > 0).length * 2 <= log.keptBy.length;

  // and the world still works after all that churn
  log.worldRebuilt = !!e.chapterWorld() && e.chapterWorld().children.length > 5;
  log.pileAlive = typeof e.pileDist() === 'number' && isFinite(e.pileDist());
  log.blockersAlive = e.blockers.length > 0;
  log.stillPlayable = e.getState() !== 'error';
  return log;
};
const built = {}; let total = 1; if (!process.env.SLOPEONLY) for (let at = 0; at < total; at += SITTING) { const p = await sitting(), q = await p.evaluate(measure, { CYCLES, WARM, FROM: at, TO: at + SITTING, SLOPE: false }); total = q.total || 0; Object.assign(built, q.chapters); await p.close(); if (!q.hasRebuild) break; }
const last = await sitting(), out = await last.evaluate(measure, { CYCLES, WARM, FROM: 0, TO: 0, SLOPE: true }); out.chapters = built; if (out.keptList) { const fs = await import('node:fs'), K = process.env.KEPT; if (K) fs.mkdirSync(K, { recursive: true }); out.keptList.forEach((k, i) => { if (K && k.pic) fs.writeFileSync(`${K}/${i}-c${k.cycle}-${k.size}.png`, Buffer.from(k.pic.split(',')[1], 'base64')); delete k.pic; }); } out.everyChapterBuilds = !!process.env.SLOPEONLY || total > 0 && Object.keys(built).length === total && Object.values(built).every(v => v === true);

console.log(JSON.stringify(out, null, 1));

const MUST = ['hasRebuild', 'everyChapterBuilds', 'geoFlat', 'texFlat', 'uploadedAgain',
              'worldRebuilt', 'pileAlive', 'blockersAlive', 'stillPlayable'];
for (const k of MUST) if (out[k] !== true) errs.push(`ERR leak promise broken: ${k}`);
console.log('errors:', errs.length ? errs : 'none');
if (errs.length && failedReq.length) console.log('requests failed (' + failedReq.length + '):', [...new Set(failedReq)].slice(0, 40));
await b.close();
if (errs.length) process.exit(1);
