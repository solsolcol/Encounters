/* e5c4end.mjs (v32.0, 15 Dec 2026: the tracker's M7, CP7.6 to CP7.8) ENDINGS B, C AND D PHOTOGRAPHED AS THEY PLAY. From a
   fresh ?ch=e5c4 (no save read or written): play; the chapter's own setPhase('turn') to the question (THE TURN's film waited
   through); the answer (END=B|C|D) clicked as a player clicks it; each beat photographed when the film's clock reaches its
   mark (the clocks are the chapter's own: stage.dbg.clocks.end()), then the card. A desktop's 1280 x 800, or PHONE=1 a
   phone's 390 x 844 at two pixels a point. Every page error counted. (Ending A, whose walk is played, is e5c4endA.mjs.)
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium END=B OUT=<dir> [PHONE=1] sh tools/bslot.sh node tools/probes/e5c4end.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const K = process.env.END || 'B', OUT = process.env.OUT || '/tmp/e5c4end' + K; fs.mkdirSync(OUT, { recursive: true });
const PHONE = !!process.env.PHONE;
/* (16 Dec 2026, R65: BEATS='[["name", "mark", secs], ...]' photographs those moments instead of the ending's own list: the
   morning's walk through the door, the balcony, the Brother's look) */
const BEATS_ENV = process.env.BEATS ? JSON.parse(process.env.BEATS) : null;
/* each ending's beats: [picture, the clock's mark, seconds after it] */
const BEATS = {
  B: [['01-under-the-tree', 0, 1.2], ['02-round-him', 'go', 2.3], ['03-his-face-chant', 'chant', 1.2], ['04-the-breath', 'blow', 0.45], ['05-brother', 'ry54B1', 0.8],
      ['06-past-him', 'ring', 0.9], ['07-rose', 'rs54B1', 0.6], ['08-the-ring', 'zv54B3', 1.2], ['09-eyes-down', 'zv54B4', 0.8], ['10-walk', 'walk', 1.5], ['11-village', 'village', 1.0],
      ['12-morning', 'morning', 2.0], ['13-balcony', 'balcony', 2.0], ['14-pour', 'balcony', 4.2]],
  C: [['01-under-the-tree', 0, 1.2], ['02-up-to-him', 'go', 2.0], ['03-what-he-sees', 'ry54C1', 0.8], ['04-jason', 'js54C1', 0.9], ['05-his-head', 'ry54C2', 2.6],
      ['06-the-branches', 'up', 0.75], ['07-pulled-down', 'up', 1.6], ['08-looking-at-me', 'ry54C3', 0.6], ['09-eyes-down', 'zv54C3', 0.9], ['10-walk', 'walk', 1.5], ['11-village', 'village', 1.0],
      ['12-morning', 'morning', 2.0], ['13-balcony', 'balcony', 2.0], ['14-pour', 'balcony', 4.2]],
  D: [['01-under-the-tree', 0, 1.2], ['02-the-group', 'zv54D1', 0.8], ['03-beams', 'beams', 1.0], ['04-beams-up', 'beams', 1.8], ['05-jason', 'js54D1', 0.5], ['06-ryan', 'ry54D1', 0.6],
      ['07-not-sitting', 'ry54D2', 0.9], ['08-scream', 'rs54D1', 0.5], ['09-run', 'zv54D2', 1.2], ['10-benny', 'js54D2', 0.6], ['11-village', 'village', 1.0], ['12-morning', 'morning', 2.0]]
};
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(PHONE ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1280, height: 800 } });
const p = await ctx.newPage(); const errs = [];
/* (17 Dec 2026) SWAPJS=key=file.js: the chapter's script served from disk in place of the build's (filmshots.mjs's own) */
for (const [key, file] of (process.env.SWAPJS || '').split(',').filter(Boolean).map(q => q.split('=')))
  await p.route(new RegExp('/assets/' + key + '\\.[0-9a-f]+\\.js$'), (r) => r.fulfill({ status: 200, contentType: 'text/javascript', body: fs.readFileSync(file) }));
p.on('pageerror', e => errs.push('PAGEERROR ' + e.message));
p.on('console', m => { if (m.type() === 'error' || /e5c4/.test(m.text())) errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); });
const T0 = Date.now(), log = (...a) => console.log(((Date.now() - T0) / 1000).toFixed(0) + 's', ...a);
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
const shot = async (n) => { await p.screenshot({ path: OUT + '/' + n + '.png' }); log('shot', n, JSON.stringify(await p.evaluate(() => { const E = window.__enc; return { st: E.getState(), t: E.cine && E.cine.active() ? +E.cine.t().toFixed(2) : null }; }).catch(() => ({})))); };
const done = async (why) => { log(why); console.log('ERRORS', errs.length, JSON.stringify(errs.slice(0, 30))); await b.close(); process.exit(errs.length ? 1 : 0); };
const untilT = (t) => p.waitForFunction((t) => { const E = window.__enc; return E.getState() !== 'cine' || (E.cine.active() && E.cine.t() >= t); }, t, { timeout: 600000, polling: 200 });

await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 900000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
const CK = await p.evaluate((K) => window.__enc.stage.dbg.clocks.end()[K], K);
log('clock', K, JSON.stringify(Object.fromEntries(Object.entries(CK).filter(([k]) => !/^(zv|ry|js|ly|ds|bn|rs|ml)54/.test(k)))));
await p.evaluate(() => window.__enc.stage.setPhase('turn'));
await p.waitForFunction(() => window.__enc.getState() === 'decide', null, { timeout: 900000, polling: 300 });
await sleep(1200);
/* (M9: the question itself, as the player sees it: the boy it is about must stand above its window) */
await shot('00-the-question');
const bt = await p.evaluate((i) => { const B = [...document.querySelectorAll('#choices button.choice')], r = B[i] && B[i].getBoundingClientRect(); return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2 } : null; }, 'ABCD'.indexOf(K));
if (PHONE) await p.touchscreen.tap(bt.x, bt.y); else await p.mouse.click(bt.x, bt.y);
await p.waitForFunction(() => window.__enc.getState() === 'cine' && window.__enc.cine.active(), null, { timeout: 120000, polling: 300 });
/* (15 Dec 2026: on this box a film's clock outruns the pictures: waiting for a beat by its clock took build 67's every
   picture five seconds late, the next morning's set taken for the walk. EACH BEAT IS NOW SOUGHT: the film held at its
   moment (every passed track laid, a film here a pure function of its clock, v6.4), four drawn frames, then the picture;
   the next beat sought from there; let go after the last so the film plays on to its card) */
const frames = async (n) => { await p.evaluate((n) => { window.__fc = 0; const f = () => { window.__fc++; if (window.__fc < n) requestAnimationFrame(f); }; requestAnimationFrame(f); }, n); await p.waitForFunction((n) => window.__fc >= n, n, { timeout: 300000, polling: 100 }); };
/* (16 Dec 2026, R86's pictures: a body judged from beside it and from in front of it as well as through the film's lens, v25.3.
   SIDE=<who> adds, at every beat, two pictures from a REVIEW CAMERA standing in that one's own frame (2.6 m to the left, and 2.8 m in
   front), aimed at the hips where they really are (a fall carries them away from the body's spot); the film's own lens is untouched) */
const SIDE = process.env.SIDE || '';
if (SIDE) await p.evaluate(() => { const E = window.__enc, R = E.renderer, orig = R.render.bind(R), cam = new E.camera.constructor(40, innerWidth / innerHeight, 0.05, 160), V3 = E.camera.position.constructor, h = new V3();
  R.render = (sc, cm) => { const rv = window.__rev; if (!rv) return orig(sc, cm); if (sc !== E.scene) return; const P = E.stage.dbg.cast[rv.who]; if (!P || !P.group) return orig(sc, cm);
    P.group.updateWorldMatrix(true, true); const g = P.group.position, ry = P.group.rotation.y, fx = Math.sin(ry), fz = Math.cos(ry), lx = Math.cos(ry), lz = -Math.sin(ry);
    if (P.hips) P.hips.getWorldPosition(h); else h.set(g.x, g.y + 0.9, g.z);
    cam.position.set(h.x + lx * rv.off[0] + fx * rv.off[2], g.y + rv.off[1], h.z + lz * rv.off[0] + fz * rv.off[2]); cam.aspect = innerWidth / innerHeight; cam.updateProjectionMatrix();
    cam.lookAt(h.x, Math.max(g.y + 0.35, h.y), h.z); cam.updateMatrixWorld(true); return orig(sc, cam); }; });
for (const [name, mark, off] of (BEATS_ENV || BEATS[K])) { const t = (mark === 0 ? 0 : CK[mark]) + off; if (!(t >= 0)) { log('no mark', mark); continue; }
  if (await p.evaluate(() => window.__enc.getState()) !== 'cine') break;
  await p.evaluate((t) => window.__enc.cine.seek(t), t); await frames(4); await sleep(400); await shot(name);
  if (SIDE) for (const [vn, o] of [['side', [2.6, 1.0, 0.3]], ['front', [0.3, 1.0, 2.8]]].concat(process.env.SIDETOP ? [['top', [0.3, 4.2, 0.9]]] : [])) { await p.evaluate(([w, o]) => { window.__rev = { who: w, off: o }; }, [SIDE, o]); await frames(3); await shot(name + '-' + vn); await p.evaluate(() => { window.__rev = null; }); } }
await p.evaluate(() => window.__enc.cine.resume()).catch(() => {});
await p.waitForFunction(() => window.__enc.getState() !== 'cine', null, { timeout: 900000, polling: 500 }).catch(() => {});
await sleep(2500); await shot('99-card');
await done('end');
