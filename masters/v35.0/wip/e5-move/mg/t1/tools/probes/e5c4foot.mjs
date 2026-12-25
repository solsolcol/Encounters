/* e5c4foot.mjs (v32.0, 16 Dec 2026, R84: "the look down button needs to have very obvious visual cues like growing and shrinking
   in size with glow effects to prompt the player to use it when its needed ... The chant button also needs to be moved down to be
   beside the look down button, properly done to look nice, with its visual cues too ... Instead of being on the top right.")
   THE WAY BACK'S TWO FOOT BUTTONS, PHOTOGRAPHED AND MEASURED. From a fresh ?ch=e5c4 (no save read or written): play; the game
   opened with no instructions window and no ghost (the chapter's own test handle, stage.dbg.rails); then
     1. '01-open':        neither asks (EYES DOWN at rest, no CHANT ALOUD yet: its meter is empty);
     2. '02-chant-ready': the chant's meter filled (D.fill()): CHANT ALOUD appears beside EYES DOWN and beats;
     3. '03-look-a/-b':   the tree's look begun (D.treeLook()): EYES DOWN beats and glows; two pictures half a beat apart
                          (its beat is 0.9 s), the game's clock held so the ask stands while they are taken;
     4. '04-held':        EYES DOWN held (a finger resting on it, or Space on a desktop): it rests while held.
   At each: both buttons' boxes, classes and running animations, and EVERY other drawn thing on the page that lies over
   either button (a full-screen layer, the 3D picture and the buttons' own parts left out), written as one JSON line.
   A phone's 390 x 844 at two pixels a point (a touch device), or DESK=1 a desktop's 1280 x 800. Every page error counted.
     ENC_DIST=<snapshot> CHROMIUM_PATH=/opt/pw-browsers/chromium OUT=<dir> [DESK=1] sh tools/bslot.sh node tools/probes/e5c4foot.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4foot'; fs.mkdirSync(OUT, { recursive: true });
const DESK = !!process.env.DESK;
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext(DESK ? { viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 } : { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
p.on('console', m => { if (m.type() === 'error') { errs.push('CONSOLE ' + m.text().slice(0, 240)); console.log('CONSOLE', m.text().slice(0, 240)); } });
const say = (o) => console.log(JSON.stringify(o));
const frames = (n) => p.evaluate((n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); }), n);
/* what is drawn over either button: every element with a box that meets it, drawn (visible, some opacity), not the buttons
   themselves or anything inside or around them, not a layer as large as half the page, not the 3D picture */
const read = (name) => p.evaluate((name) => {
  const hold = document.getElementById('railsHold'), foot = document.querySelector('.cBtn.cFoot');
  const box = (el) => { if (!el) return null; const r = el.getBoundingClientRect(); return { x: +r.left.toFixed(1), y: +r.top.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1) }; };
  const anim = (el) => el ? el.getAnimations({ subtree: false }).map(a => a.animationName || a.constructor.name).join(',') : '';
  const W = innerWidth, H = innerHeight, over = [];
  const mine = (el) => [hold, foot].some(x => x && (x === el || x.contains(el) || el.contains(x)));
  for (const el of document.querySelectorAll('body *')) {
    if (mine(el) || el.tagName === 'CANVAS' || el.tagName === 'SCRIPT' || el.tagName === 'STYLE') continue;
    const cs = getComputedStyle(el); if (cs.display === 'none' || cs.visibility === 'hidden' || +cs.opacity === 0) continue;
    const r = el.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || r.width * r.height > W * H * 0.5) continue;
    let o = 1; for (let q = el; q && q !== document.body; q = q.parentElement) { const c = getComputedStyle(q); if (c.display === 'none' || c.visibility === 'hidden') { o = 0; break; } o *= +c.opacity; } if (o < 0.05) continue;
    for (const [nm, x] of [['hold', hold], ['foot', foot]]) { if (!x) continue; const a = x.getBoundingClientRect();
      const ix = Math.min(a.right, r.right) - Math.max(a.left, r.left), iy = Math.min(a.bottom, r.bottom) - Math.max(a.top, r.top);
      if (ix > 0.5 && iy > 0.5) over.push({ on: nm, el: (el.id ? '#' + el.id : el.tagName.toLowerCase()) + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : ''), ix: +ix.toFixed(1), iy: +iy.toFixed(1) }); } }
  const R = window.__enc.stage.info().story.rails || {};
  return { name, hold: box(hold), holdCls: hold ? hold.className : null, holdAnim: anim(hold), foot: box(foot), footCls: foot ? foot.className : null, footAnim: anim(foot),
           footWord: foot ? foot.innerText.replace(/\s+/g, ' ').trim() : null, gap: hold && foot ? +(foot.getBoundingClientRect().left - hold.getBoundingClientRect().right).toFixed(1) : null,
           mids: hold && foot ? +(((foot.getBoundingClientRect().top + foot.getBoundingClientRect().bottom) - (hold.getBoundingClientRect().top + hold.getBoundingClientRect().bottom)) / 2).toFixed(1) : null,
           onPage: [hold, foot].every(x => !x || (x.getBoundingClientRect().left >= 0 && x.getBoundingClientRect().right <= W && x.getBoundingClientRect().top >= 0 && x.getBoundingClientRect().bottom <= H)),
           over, chant: R.chant, look: R.look, breath: R.breath, held: R.held };
}, name);
const shot = async (n) => { await frames(3); await p.screenshot({ path: `${OUT}/${n}.png` }); say(await read(n)); };
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.evaluate(() => { const D = window.__enc.stage.dbg.rails; D.brief(false); D.seed(4242); D.only('none of them'); window.__enc.stage.setPhase('back'); });
const live = await p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live; } catch { return false; } }, null, { timeout: 180000, polling: 100 }).then(() => true, () => false);
if (!live) { console.log('NOT LIVE', errs.slice(0, 6)); await b.close(); process.exit(1); }
await frames(20);
await shot('01-open');
await p.evaluate(() => window.__enc.stage.dbg.rails.fill());
await p.waitForFunction(() => !!document.querySelector('.cBtn.cFoot'), null, { timeout: 60000, polling: 100 }).catch(() => {});
await frames(12);
await shot('02-chant-ready');
await p.evaluate(() => window.__enc.stage.dbg.rails.treeLook(false));
await p.waitForFunction(() => { const h = document.getElementById('railsHold'); return h && h.classList.contains('urge'); }, null, { timeout: 60000, polling: 50 }).catch(() => {});
await p.evaluate(() => window.__enc.stage.dbg.rails.freeze(true));
await frames(4); await shot('03-look-a');
await p.waitForTimeout(450); await shot('03-look-b');
/* held: a finger resting on EYES DOWN (or Space), the clock let go so the hold is read by the game */
await p.evaluate(() => window.__enc.stage.dbg.rails.freeze(false));
if (DESK) await p.keyboard.down('Space');
else { const r = await p.evaluate(() => { const a = document.getElementById('railsHold').getBoundingClientRect(); return [a.left + a.width / 2, a.top + a.height / 2]; });
  const cdp = await ctx.newCDPSession(p); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r[0], y: r[1], id: 1 }] }); }
await p.waitForFunction(() => { const R = window.__enc.stage.info().story.rails; return R && R.held; }, null, { timeout: 30000, polling: 50 }).catch(() => {});
await frames(8); await shot('04-held');
console.log('ERRORS', errs.length, errs.slice(0, 6));
await b.close(); process.exit(errs.length ? 1 : 0);
