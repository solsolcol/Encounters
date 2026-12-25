/* e5c4spirit.mjs (v32.0; his R41: "The ghosts dont look ghostly or scary enough") · EACH GHOST'S LOOK, BRACKETED.
   A look is a number set from pictures at several strengths, never written blind (v24.29). The game is held; one ghost
   of a kind is laid at a place (near, and far under a lamp); for each VARIANT (a name and the numbers it changes in the
   chapter's SPIRIT table, through dbg.rails.spirit) a picture is taken. Nothing is rebuilt between pictures.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4spirit.mjs
       VARS=<file.json>   { "<variant>": { "<kind>": { "world": 0.3, ... }, ... }, ... }   (none: the build's own numbers, "base")
       ONLY=pocong        one kind;   CASES=near,far,face   which places (all three when not given)
       DESK=1             a desktop's frame (1280 x 720 at 1.5) instead of a phone's (390 x 844 at 2)
   One JSON line a picture. Exit 1 on a page error. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4spirit'; fs.mkdirSync(OUT, { recursive: true });
const DESK = !!process.env.DESK, ONLY = process.env.ONLY || '', WANT = (process.env.CASES || 'near,far,face').split(',');
const VARS = process.env.VARS ? JSON.parse(fs.readFileSync(process.env.VARS, 'utf8')) : { base: {} };
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error' || /e5c4|kit\.rails|has no take|spirit/.test(m.text())) { errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); console.log('CONSOLE', m.type(), m.text().slice(0, 240)); } });
const say = (o) => console.log(JSON.stringify(o));
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.waitForFunction(() => { const R = window.__enc.stage.dbg.rails.people(); return R.SOLDIERS.every(g => g.P.ready) && R.PONTI.P.ready && R.LADY.P.ready; }, null, { timeout: 600000, polling: 300 });
/* (the stretch whose lamp is lit ahead of him: its first; the plan's own encounters off) */
await p.evaluate(() => { const D = window.__enc.stage.dbg.rails; D.brief(false); D.seed(4242); D.only('none of them'); D.at(1, 0); window.__enc.stage.setPhase('back'); });
const live = await p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live; } catch { return false; } }, null, { timeout: 120000, polling: 100 }).then(() => true, () => false);
if (!live) { console.log('the rails never opened'); await b.close(); process.exit(1); }
const fr = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const D = (fn, ...a) => p.evaluate(([fn, a]) => window.__enc.stage.dbg.rails[fn](...a), [fn, a]);
await D('freeze', true); await D('clear');
const base = {}; for (const k of ['pocong', 'soldier', 'pontianak', 'redlady']) base[k] = await D('spirit', k);
say({ step: 'base', base });
/* [case, kind, state, share, where, the lens (yaw off, pitch, zoom) or null for the game's own] */
const LIST = [
  ['near', 'pocong', 'come', 0.3, { gap: 4.5 }, null],
  ['far', 'pocong', 'come', 0.3, { gap: 16 }, null],
  ['face', 'pocong', 'tell', 0.5, { gap: 2.4 }, null],
  ['near', 'soldier', 'rank', 0.2, { gap: 5 }, null],
  ['far', 'soldier', 'rank', 0.2, { gap: 15 }, null],
  ['near', 'pontianak', 'reel', 0.15, { gap: 5, d: 0.8, y: 1.2 }, null],          // (a hanging one is drawn at its own home, wherever it is laid)
  ['far', 'pontianak', 'hang', 0.3, { gap: 15, d: 3.4, y: 3.1 }, null],
  ['face', 'pontianak', 'reel', 0.5, { gap: 2.6, d: 0.4, y: 0.7 }, null],
  ['near', 'redlady', 'stand', 0, { gap: 4.5, d: 0.25 }, null],
  ['far', 'redlady', 'stand', 0, { gap: 14, d: 0.25 }, null],
  ['face', 'redlady', 'stand', 0, { gap: 1.9, d: 0.25 }, null],
].filter(r => (!ONLY || r[1] === ONLY) && WANT.includes(r[0]));
for (const [cs, kind, st, u, o] of LIST) {
  await D('clear'); await D('eyes', false);
  const laid = await D('lay', kind, st, u, o);
  await fr(DESK ? 8 : 7);
  for (const [vn, V] of Object.entries(VARS)) {
    for (const k of Object.keys(base)) await D('spirit', k, Object.assign({}, base[k], V[k] || {}));
    await D('step', 0); await fr(3);
    await p.screenshot({ path: `${OUT}/${kind}-${cs}-${vn}.png` });
    say({ shot: `${kind}-${cs}-${vn}`, laid, v: V[kind] || {} });
  }
}
await D('clear'); await D('freeze', false);
console.log('ERRORS', errs.length, errs.slice(0, 8));
await b.close(); process.exit(errs.length ? 1 : 0);
