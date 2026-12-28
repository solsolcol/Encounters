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
import { chromium } from 'playwright';
import { LAUNCH, PAGE } from '../testlib.mjs';
import sharp from 'sharp';                                 // v27.0: the vision's hands read off the picture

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
const K = {}; let bad = 0;
for (let z = 0; z < 3; z++) { const peopleProof = await p.evaluate(async () => {
    const E = window.__enc, C = window.__CHAPTERS__.chtest, T = E.stage.three, lib = E.stage.lib, R = { absent: {}, laid: {} }, raw = E.renderer.render, frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), until = async (f, ms = 60000) => { const t = performance.now(); while (!f() && performance.now() - t < ms) await frames(1); return !!f(); };
    const none = E.people(); R.absent.handed = !!lib && typeof lib.people === 'function'; R.absent.nothing = none.sets === 0 && none.frames === 0 && none.laid === false && Object.keys(none.who).length === 0;
    /* the body: bones by the names Meshy gives them, a skin of two points a bone; its walk is worked out from where the feet go */
    const B = {}, bone = (n, up, x, y, z) => { const b = new T.Bone(); b.name = n; b.position.set(x, y, z); if (up) B[up].add(b); B[n] = b; return b; }; bone('Hips', null, 0, 0.96, 0); bone('Spine02', 'Hips', 0, 0.12, 0); bone('Spine01', 'Spine02', 0, 0.12, 0); bone('Spine', 'Spine01', 0, 0.12, 0); bone('neck', 'Spine', 0, 0.14, 0); bone('Head', 'neck', 0, 0.09, 0.01);
    for (const [s, k] of [['Left', 1], ['Right', -1]]) { bone(s + 'Shoulder', 'Spine', 0.05 * k, 0.1, 0); bone(s + 'Arm', s + 'Shoulder', 0.12 * k, 0, 0); bone(s + 'ForeArm', s + 'Arm', 0.02 * k, -0.26, 0); bone(s + 'Hand', s + 'ForeArm', 0, -0.24, 0); bone(s + 'UpLeg', 'Hips', 0.09 * k, -0.04, 0); bone(s + 'Leg', s + 'UpLeg', 0, -0.42, 0); bone(s + 'Foot', s + 'Leg', 0, -0.42, 0); bone(s + 'ToeBase', s + 'Foot', 0, -0.06, 0.13); }
    const L = Object.values(B), g = new T.BufferGeometry(), pt = [], si = [], sw = [], half = (n) => /Hand/.test(n) ? [0.014, 0.16, 0.04] : /Arm/.test(n) ? [0.035, 0.24, 0.035] : /UpLeg/.test(n) ? [0.075, 0.4, 0.075] : /Leg/.test(n) ? [0.05, 0.4, 0.05] : /Foot|Toe/.test(n) ? [0.04, 0.05, 0.07] : /Head|neck/.test(n) ? [0.07, -0.16, 0.09] : [0.15, 0.12, 0.09]; B.Hips.updateMatrixWorld(true);
    L.forEach((b, i) => { const [hx, hy, hz] = half(b.name), e = b.matrixWorld.elements; for (const u of [0, 0.35, 0.65, 1]) for (const [x, z] of [[-1, -1], [1, -1], [1, 1], [-1, 1], [0, 1], [0, -1]]) { pt.push(e[12] + x * hx, e[13] - u * hy, e[14] + z * hz); si.push(i, 0, 0, 0); sw.push(1, 0, 0, 0); } }); g.setAttribute('position', new T.Float32BufferAttribute(pt, 3)); g.setAttribute('skinIndex', new T.Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new T.Float32BufferAttribute(sw, 4));
    const mat = new T.MeshBasicMaterial({ color: 0x8899aa }), body = new T.SkinnedMesh(g, mat), model = new T.Group(), who = new T.Group(); body.frustumCulled = false; body.add(B.Hips); model.add(body); who.add(model); who.updateMatrixWorld(true); body.bind(new T.Skeleton(L)); const mixer = new T.AnimationMixer(model), Q = new T.Quaternion(), X = new T.Vector3(1, 0, 0), KEY = 24, tm = [], tr = {};
    for (let i = 0; i <= KEY; i++) { tm.push(i / KEY); for (const [s, off] of [['Left', 0], ['Right', 0.5]]) { const u = (i / KEY + off) % 1, z = u < 0.6 ? 0.3 - u : -0.3 + 0.6 * (u - 0.6) / 0.4, y = u < 0.6 ? 0 : 0.09 * Math.sin(Math.PI * (u - 0.6) / 0.4), hy = 0.84 * 0.97 - y, d = Math.min(0.839, Math.hypot(z, hy)), a = Math.acos(d / 0.84), up = -Math.atan2(z, hy) - a; for (const [b, v] of [['UpLeg', up], ['Leg', 2 * a], ['Foot', -up - 2 * a]]) (tr[s + b] = tr[s + b] || []).push(...Q.setFromAxisAngle(X, v).toArray()); } }
    const hips = (y) => new T.VectorKeyframeTrack('Hips.position', [0, 1], [0, y, 0, 0, y, 0]), walk = new T.AnimationClip('Walking', 1, [hips(0.945), ...Object.entries(tr).map(([b, v]) => new T.QuaternionKeyframeTrack(b + '.quaternion', tm, v))]), stand = new T.AnimationClip('Idle_1', 1, [hips(0.96), ...Object.keys(tr).map(b => new T.QuaternionKeyframeTrack(b + '.quaternion', [0, 1], [0, 0, 0, 1, 0, 0, 0, 1]))]), rock = new T.AnimationClip('Idle_2', 1, [new T.VectorKeyframeTrack('Hips.position', [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => i / 8), [0, 0.03, 0, -0.03, 0, 0.03, 0, -0.03, 0].flatMap(x => [x, 0.12 + 0.84 * Math.cos(0.14), 0])), ...['Left', 'Right'].flatMap(s => [['UpLeg', -0.14], ['Leg', 0.28], ['Foot', -0.14]].map(([b, v]) => new T.QuaternionKeyframeTrack(s + b + '.quaternion', [0, 1], [...Q.setFromAxisAngle(X, v).toArray(), ...Q.toArray()])))]), out = new T.AnimationClip('Idle_3', 1, [hips(0.96), ...['Left', 'Right'].map((s, i) => new T.QuaternionKeyframeTrack(s + 'Arm.quaternion', [0, 1], [...Q.setFromAxisAngle(new T.Vector3(0, 0, 1), i ? -0.3 : 0.3).toArray(), ...Q.toArray()]))]), turn1 = new T.AnimationClip('Turn_1', 1, [hips(0.96), new T.QuaternionKeyframeTrack('Hips.quaternion', [0, 0.25, 0.5, 0.75, 1], [0, 0.25, 0.5, 0.75, 1].flatMap(k => Q.setFromAxisAngle(new T.Vector3(0, 1, 0), -Math.PI * k).toArray()))]), apart = new T.AnimationClip('Idle_4', 1, [new T.VectorKeyframeTrack('Hips.position', [0, 1], [0.3, 0.96, 0, 0.3, 0.96, 0])]), bow = new T.AnimationClip('Bow_1', 1, [new T.QuaternionKeyframeTrack('Spine02.quaternion', [0, 1], [...Q.setFromAxisAngle(X, 0.9).toArray(), ...Q.toArray()])]);
    const acts = { Walking: mixer.clipAction(walk), Idle_1: mixer.clipAction(stand), Bow_1: mixer.clipAction(bow), Idle_2: mixer.clipAction(rock), Idle_3: mixer.clipAction(out), Turn_1: mixer.clipAction(turn1), Idle_4: mixer.clipAction(apart) }, P = { group: who, model, mixer, acts, head: B.Head, hips: B.Hips, cur: 'Idle_1' }; for (const k in acts) { acts[k].play(); acts[k].setEffectiveWeight(0); }
    const at = new T.Vector3(), feet = () => ['Left', 'Right'].map(s => { B[s + 'ToeBase'].getWorldPosition(at); return [at.x, at.y, at.z]; }), all = () => { const o = []; for (const b of [who, model, ...L]) { o.push(...b.position.toArray(), ...b.quaternion.toArray(), b.rotation.x, b.rotation.y, b.rotation.z); } return o; }, same = (a, b) => !!a && !!b && a.length === b.length && a.every((v, i) => v === b[i]); let drawn = null, made = null, bent = 0, pics = 0, aside = 0, arm = 0, wrist = 0, stood = 'Idle_1', holds = false, rounds = false, crosses = false, face = 0;
    E.renderer.render = function (s, c) { if (s === E.scene && c === E.camera && !this.getRenderTarget()) { pics++; drawn = feet(); aside = B.Hips.getWorldPosition(at).x; arm = B.LeftHand.getWorldPosition(at).x - aside; wrist = Math.abs(B.LeftHand.quaternion.w); B.Spine02.getWorldQuaternion(Q); bent = 2 * Math.acos(Math.min(1, Math.abs(Q.w))); at.set(0, 0, 1).applyQuaternion(B.Hips.getWorldQuaternion(Q)); face = Math.atan2(at.x, at.z); } return raw.apply(this, arguments); };
    const had = C.films.peopleProof; C.films.peopleProof = (c, s, api) => { const { camTo, yawTo, pitchTo, step } = api, A = { x: 2.6, y: 1.4, z: 0.4 }, D = { x: 2.4, y: 1.2, z: -0.6 }; camTo(0, 0.02, A, A); yawTo(0, 0.02, 1.5, 1.5); pitchTo(0, 0.02, -0.12, -0.12); camTo(4.5, 4.51, D, D); yawTo(4.5, 4.51, 1.9, 1.9);
      c.tracks.push({ t0: 0, t1: 6, ease: k => k, fn: (k, t) => { const w = t >= 0.5 && t < 2.5 && !rounds && !crosses; const hl = holds ? 0.6 * Math.max(0, Math.min(1, (t - 2.8) / 0.25)) : 0; who.position.set(-0.4 - hl, 0, -1.2 + (rounds || crosses ? 0 : 0.75 * Math.max(0, Math.min(2, t - 0.5)))); const tn = rounds && t >= 0.5 && t < 1.5, x4 = crosses ? Math.max(0, Math.min(1, (t - 1) / 0.5)) : 0; who.rotation.y = rounds && t >= 1.5 ? -Math.PI : 0; model.position.x = -0.3 * x4; acts.Walking.setEffectiveWeight(w ? 1 : 0); for (const n of ['Idle_1', 'Idle_2', 'Idle_3']) acts[n].setEffectiveWeight(!w && !tn && n === stood ? 1 - x4 : 0); acts.Turn_1.setEffectiveWeight(tn ? 1 : 0); acts.Idle_4.setEffectiveWeight(x4); acts.Bow_1.setEffectiveWeight(t >= 3.5 && t < 4.5 ? 1 : 0); P.cur = w ? 'Walking' : tn ? 'Turn_1' : t >= 3.5 && t < 4.5 ? 'Bow_1' : x4 > 0 ? 'Idle_4' : stood; for (const n in acts) acts[n].time = t % 1; if (tn) acts.Turn_1.time = t - 0.5; mixer.update(0); if (holds) B.Hips.position.x = hl; made = all(); } }); step(6.2, () => {}); };
    E.scene.add(who);
    const run = async (o, T1 = 5) => { const H = o ? lib.people(T, { who: { walker: { P: () => P, ...o } } }) : null; await until(() => E.getState() === 'play'); await frames(2); if (!E.kit.film('peopleProof')) return null; await until(() => E.getState() === 'cine'); const S = []; for (let i = 0; i * 0.0667 < T1; i++) { const n0 = pics; E.cine.seek(i * 0.0667); await until(() => pics > n0); S.push({ t: i * 0.0667, drawn, bent, aside, arm, wrist, face, exact: same(all(), made), who: E.people().who.walker }); } E.cine.skip(); await until(() => E.getState() === 'play'); await frames(2); const left = E.people(); if (H) H.drop(); return { S, left }; };
    /* how far the foot it stands on (of the two that are low, the one that goes least) goes while it walks */
    const slid = (S) => { let a = 0; for (let i = 1; i < S.length; i++) { if (S[i].t < 0.6 || S[i].t > 2.45) continue; const d = [0, 1].filter(k => S[i].drawn[k][1] < 0.055 && S[i - 1].drawn[k][1] < 0.055).map(k => Math.hypot(S[i].drawn[k][0] - S[i - 1].drawn[k][0], S[i].drawn[k][2] - S[i - 1].drawn[k][2])); if (d.length) a += Math.min(...d); } return a; };
    try { const a = await run(null), b = await run({}), c = await run({ carried: () => true }), d = await run({ in: ['another'] }); const f0 = E.people().frames;
      R.absent.asDrawn = !!a && a.S.every(x => x.exact) && f0 > 0 && a.left.frames === 0; R.absent.notItsFilm = !!d && d.S.every((x, i) => x.exact && same(x.drawn.flat(), a.S[i].drawn.flat()));
      R.laid._slid = [slid(a.S), slid(b.S), slid(c.S)].map(v => +v.toFixed(3)); R.laid.footHeld = slid(a.S) > 0.2 && slid(b.S) < 0.09;      // (a foot that lands is braked in a frame or two, never stopped dead)
      R.laid.carriedLetBe = slid(c.S) > 0.2; R.laid.takenOff = b.S.every(x => x.exact) && c.S.every(x => x.exact) && b.left.laid === false;
      const bow1 = b.S.findIndex(x => x.t >= 3.5), un = b.S.findIndex(x => x.t >= 4.5); R.laid._bent = [a.S[bow1].bent, b.S[bow1].bent, b.S[bow1 + 8].bent, a.S[un].bent, b.S[un].bent].map(v => +v.toFixed(2)); R.laid.eased = a.S[bow1].bent > 0.8 && b.S[bow1].bent < 0.3 && b.S[bow1 + 8].bent > 0.8; R.laid.neverAcrossACut = Math.abs(b.S[un].bent - a.S[un].bent) < 0.02;
      const way = (x) => { const v = x.S.map(q => q.aside); return Math.max(...v) - Math.min(...v); }, foot = (x) => Math.max(...x.S.map(q => Math.hypot(q.drawn[0][0] - x.S[0].drawn[0][0], q.drawn[0][2] - x.S[0].drawn[0][2]))); stood = 'Idle_2'; const st = await run({}, 0.5), qu = await run({ rock: true }, 0.5); stood = 'Idle_3'; const a0 = await run({}, 0.5), a1 = await run({ arms: true }, 0.5); stood = 'Idle_1'; holds = true; const he = await run({}, 3.4); holds = false; rounds = true; const ro = await run({}, 3.4); rounds = false; crosses = true; const cr = await run({}, 2.4); crosses = false; model.position.x = 0; who.rotation.y = 0;
      R.laid._rocks = [way(st), way(qu), foot(st), foot(qu)].map(v => +v.toFixed(4)); R.laid.standsStill = way(st) > 0.05 && way(qu) < 0.02 && foot(qu) < 0.004 && qu.S.every(x => x.exact);      // (`rock`: a stand that sways six centimetres sways about one, its feet where they are; unasked, it sways as it did)
      R.laid._arms = [a0.S[0].arm, a1.S[0].arm, a1.S[6].arm, a1.S[6].wrist].map(v => +v.toFixed(3)); R.laid.armHangs = a0.S.every(x => x.arm > 0.32) && a1.S[6].arm < a0.S[6].arm - 0.06 && a1.S[6].arm > 0.14 && a1.S.every(x => x.exact && x.wrist > 1 - 1e-6);      // (`arms`: a hand that stood 34 cm aside hangs nearer the thigh; its wrist as its take has it; unasked, as it was)
      R.laid._held = +way(he).toFixed(4); R.laid.heldIsNotThrown = way(he) < 0.02 && he.S.every(x => x.exact);      // (its group goes sixty centimetres in a quarter of a second under a body that stands)
      const turnedBy = (x) => { let a = 0; for (let i = 1; i < x.S.length; i++) { const v = x.S[i].face - x.S[i - 1].face; a += Math.abs(v - Math.round(v / (2 * Math.PI)) * 2 * Math.PI); } return a; }; R.laid._round = +turnedBy(ro).toFixed(3); R.laid.roundOnce = turnedBy(ro) > 2.9 && turnedBy(ro) < 4.2 && ro.S.every(x => x.exact);      // (half a turn made by a take's own hips, the group put round under it in the picture it ends: one body going one way, never the whole way round again)
      R.laid._crosses = +way(cr).toFixed(4); R.laid.crossesInPlace = way(cr) < 0.012 && cr.S.every(x => x.exact);      // (two takes 30 cm apart that cross in half a second, the root moved back under them by as much: nobody goes anywhere)
      const said = [], err0 = console.error; console.error = (...m) => said.push(m.join(' ')); try { const f1 = E.people().frames, bad = { ...P, acts: { get Idle_1() { throw new Error('planted'); } } }, x = await run({ P: () => bad }, 1), y = await run({ open: { back: Infinity, up: 0 } }, 1); R.laid._said = said.slice(0, 3).map(m => m.slice(0, 160)); R.laid.neverStops = said.length === 2 && /walker/.test(said[0]) && /planted/.test(said[0]) && /no number/.test(said[1]) && !!x && !!y && [...x.S, ...y.S].every((q, i, A) => q.exact && q.drawn.flat().every(Number.isFinite)) && E.people().sets === 0 && E.people().frames - f1 < 6 && E.getState() === 'play'; } finally { console.error = err0; }
      const n = E.people(); await frames(3); R.laid.letGo = n.sets === 0 && E.people().frames === n.frames;
    } finally { E.renderer.render = raw; E.scene.remove(who); g.dispose(); mat.dispose(); if (had) C.films.peopleProof = had; else delete C.films.peopleProof; if (E.cine.active()) E.cine.skip(); await until(() => E.getState() === 'play'); }
    return R; }).catch(e => ({ threw: String(e && e.message || e) }));
  const good = (q) => !!q && Object.entries(q).every(([k, v]) => k[0] === '_' || v === true); K.peopleAbsent = good(peopleProof.absent); K.peopleLaid = good(peopleProof.laid); console.log('people proof parts:', JSON.stringify(peopleProof));  console.log('round ' + (z + 1) + ': absent ' + K.peopleAbsent + ', laid ' + K.peopleLaid); if (!(K.peopleAbsent && K.peopleLaid)) bad++; }
console.log(errs.length ? 'errors: ' + errs.slice(0, 3).join(' | ') : 'errors: none'); await b.close(); console.log(bad ? bad + ' ROUNDS NOT WHOLE' : 'PASSED: the people proof whole, three times'); process.exit(bad ? 1 : 0);
