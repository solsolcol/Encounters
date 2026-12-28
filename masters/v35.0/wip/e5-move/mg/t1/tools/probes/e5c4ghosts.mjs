/* e5c4ghosts.mjs (v32.0, the tracker's M6b.2 and M6b.3) · EVERY GHOST OF THE WAY BACK'S GAME, AT ITS OWN MOMENTS, HELD AND
   PHOTOGRAPHED. A strike is a fifth of a second long and this box draws a frame a second: a screenshot taken "as it
   strikes" lands after it. So the game is HELD (the chapter's dbg.rails.freeze), a ghost of one kind LAID in one state at
   a share of that state's length (dbg.rails.lay), and the picture taken once the body has landed and frames have been
   drawn; a sequence is STEPPED on by exact amounts (dbg.rails.step). Nothing here plays the game: e5c4rails.mjs does.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4ghosts.mjs
       DESK=1        a desktop's frame (1280 x 720) instead of a phone's (390 x 844 at two pixels a point)
       ONLY=pocong   one kind (pocong, soldier, pontianak, redlady)
       SEQ=1         also each kind's strike stepped through, a twentieth of a second a picture
   One JSON line a picture: what was laid, where its ring stands, how far its ring has closed. Exit 1 on a page error or a
   body that never landed. */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4ghosts'; fs.mkdirSync(OUT, { recursive: true });
const DESK = !!process.env.DESK, ONLY = process.env.ONLY || '', SEQ = !!process.env.SEQ;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1.5 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error' || /e5c4|kit\.rails|has no take/.test(m.text())) { errs.push('CONSOLE ' + m.type() + ' ' + m.text().slice(0, 240)); console.log('CONSOLE', m.type(), m.text().slice(0, 240)); } });
const say = (o) => console.log(JSON.stringify(o));
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
/* (the game's instructions window would stand in front of the rails: a probe begins it without, as e5c4beat does; and
   no encounter of the plan's own fires while a ghost is laid) */
await p.evaluate(() => { const D = window.__enc.stage.dbg.rails; D.brief(false); D.seed(4242); D.only('none of them'); window.__enc.stage.setPhase('back'); });
const live = await p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live; } catch { return false; } }, null, { timeout: 120000, polling: 100 }).then(() => true, () => false);
if (!live) { console.log('the rails never opened'); await b.close(); process.exit(1); }
const fr = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
const D = (fn, ...a) => p.evaluate(([fn, a]) => window.__enc.stage.dbg.rails[fn](...a), [fn, a]);
await D('freeze', true); await D('clear');
/* every body the game can lay must be IN before a picture means anything: laid once, waited for, cleared */
const KINDS = (ONLY ? [ONLY] : ['pocong', 'soldier', 'pontianak', 'redlady']);
let bad = 0;
for (const k of KINDS) { await D('lay', k, k === 'pontianak' ? 'hang' : k === 'pocong' ? 'come' : k === 'soldier' ? 'rank' : 'stand', 0, { gap: 6 }); }
const landed = await p.waitForFunction(() => window.__enc.stage.info().story.rails.ghosts.every(g => g[8] === true), null, { timeout: 600000, polling: 300 }).then(() => true, () => false);
say({ step: 'bodies', landed, ghosts: (await p.evaluate(() => window.__enc.stage.info().story.rails.ghosts.map(g => [g[0], g[8]]))) });
if (!landed) bad++;
await D('clear');

/* [name, kind, state, share of the state, { gap: metres ahead, d: across the footway, ... }] */
const LIST = [
  ['pocong-1-coming',     'pocong', 'come', 0.3, { gap: 8 }],
  ['pocong-2-near',       'pocong', 'come', 0.3, { gap: 4 }],
  ['pocong-3-tell-start', 'pocong', 'tell', 0.1, { gap: 2.4 }],
  ['pocong-4-tell-end',   'pocong', 'tell', 0.92, { gap: 2.4 }],
  ['pocong-5-strike-mid', 'pocong', 'strike', 0.5, { gap: 2.4, from: 2.4 }],
  ['pocong-6-strike-end', 'pocong', 'strike', 0.96, { gap: 2.4, from: 2.4 }],
  ['pocong-7-back',       'pocong', 'back', 0.3, { gap: 3 }],
  ['pocong-8-back-gold',  'pocong', 'back', 0.55, { gap: 3 }],
  ['soldier-1-rank-far',  'soldier', 'rank', 0.2, { gap: 14 }],
  ['soldier-2-rank',      'soldier', 'rank', 0.2, { gap: 7 }],
  ['soldier-3-march',     'soldier', 'march', 0, { gap: 11, walked: 0.6 }],
  ['soldier-4-charge',    'soldier', 'charge', 0, { gap: 5.5, g0: 9, walked: 1.1 }],
  ['soldier-5-charge-near', 'soldier', 'charge', 0, { gap: 2.6, g0: 9, walked: 2.3 }],
  ['soldier-6-grab-mid',  'soldier', 'grab', 0.5, { gap: 2.0 }],
  ['soldier-7-grab-end',  'soldier', 'grab', 0.97, { gap: 2.0 }],
  ['soldier-8-back',      'soldier', 'back', 0.3, { gap: 3 }],
  ['soldier-9-back-fall', 'soldier', 'back', 0.6, { gap: 3 }],
  ['pontianak-1-hang',    'pontianak', 'hang', 0.3, { gap: 15, d: 3.4, y: 3.1 }],
  ['pontianak-2-dive-early', 'pontianak', 'dive', 0.35, { gap: 15, from: 15, d: 3.4, y: 3.1 }],
  ['pontianak-3-dive-mid', 'pontianak', 'dive', 0.7, { gap: 15, from: 15, d: 3.4, y: 3.1 }],
  ['pontianak-4-dive-late', 'pontianak', 'dive', 0.9, { gap: 15, from: 15, d: 3.4, y: 3.1 }],
  ['pontianak-5-dive-end', 'pontianak', 'dive', 0.985, { gap: 15, from: 15, d: 3.4, y: 3.1 }],
  ['pontianak-6-reel',    'pontianak', 'reel', 0.5, { gap: 6, d: 1.5, y: 2.2 }],
  ['pontianak-7-back',    'pontianak', 'back', 0.45, { gap: 4, d: 0.5, y: 1.2 }],
  ['redlady-1-stand-far', 'redlady', 'stand', 0, { gap: 11, d: 0.25 }],
  ['redlady-2-stand-near', 'redlady', 'stand', 0, { gap: 4, d: 0.25 }],
  ['redlady-3-stand-on-him', 'redlady', 'stand', 0, { gap: 1.9, d: 0.25 }],
  ['redlady-4-tell-mid',  'redlady', 'tell', 0.5, { gap: 1.8, d: 0.25 }],
  ['redlady-5-tell-end',  'redlady', 'tell', 0.95, { gap: 1.8, d: 0.25 }],
  ['redlady-6-strike-mid', 'redlady', 'strike', 0.6, { gap: 1.8, from: 1.8, d: 0.25 }],
  ['redlady-6-strike-end', 'redlady', 'strike', 0.97, { gap: 1.8, from: 1.8, d: 0.25 }],
  ['redlady-7-pushed',    'redlady', 'pushed', 0.4, { gap: 3, d: 0.25 }],
  ['redlady-8-back',      'redlady', 'back', 0.5, { gap: 4, d: 0.25 }],
].filter(r => !ONLY || r[1] === ONLY);
for (const [name, kind, st, u, o] of LIST) {
  await D('clear'); await D('eyes', false);
  const laid = await D('lay', kind, st, u, o);
  await fr(DESK ? 8 : 7);                       // the lens eases onto it; the body's skin is drawn
  const g = await p.evaluate(() => window.__enc.stage.info().story.rails.ghosts[0] || null);
  await p.screenshot({ path: `${OUT}/${name}.png` });
  say({ name, laid, st: g && g[1], gap: g && g[2], y: g && g[4], fade: g && g[5], ring: g && g[7] });
  if (!laid) bad++;
}
/* a strike, stepped: each kind from its tell to its landing, a twentieth of a second a picture (the scare's own frame) */
if (SEQ) for (const [kind, st, o, steps] of [['pocong', 'tell', { gap: 2.4 }, 24], ['soldier', 'charge', { gap: 4.5, g0: 9 }, 22], ['pontianak', 'dive', { gap: 15, from: 15, d: 3.4, y: 3.1 }, 30], ['redlady', 'tell', { gap: 1.8, d: 0.25 }, 26]]) {
  if (ONLY && kind !== ONLY) continue;
  await D('clear'); await D('eyes', false); await D('lay', kind, st, 0, o); await fr(6);
  for (let i = 0; i < steps; i++) { const s = await D('step', 0.05); await fr(2);
    const g = s.ghosts[0] || null; await p.screenshot({ path: `${OUT}/seq-${kind}-${String(i).padStart(2, '0')}.png` });
    say({ seq: kind, i, st: g && g[1], gap: g && g[2], ring: g && g[7], hits: s.hits, through: s.through });
    if (!g) break; }
}
await D('clear'); await D('freeze', false);
console.log('ERRORS', errs.length, errs.slice(0, 8)); console.log('BAD', bad);
await b.close(); process.exit(errs.length || bad ? 1 : 0);
