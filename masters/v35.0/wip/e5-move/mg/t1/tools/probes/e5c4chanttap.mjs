/* e5c4chanttap.mjs (v32.0, build 112) · CHANT ALOUD PRESSED BY A FINGER, AS A PHONE PLAYER PRESSES IT. The way-back bot's taps on
   the button were never taken (26 presses at a full meter, the chant never came), and its earlier key press on a phone's frame
   neither: is it the bot's tap or the game? The way back begun (no instructions window), the meter filled (rgDbg.fill), then:
   what is drawn at the button's middle (elementFromPoint), every pointerdown the page hears and on what, and whether the chant
   came (the meter back to 0), for a finger alone and for a finger while another holds EYES DOWN.
     ENC_DIST=<snapshot> CHROMIUM_PATH=... OUT=<dir> sh tools/bslot.sh node tools/probes/e5c4chanttap.mjs */
import { chromium } from 'playwright';
import fs from 'node:fs';
import { LAUNCH, PAGE, toPlay } from '../../testlib.mjs';
const OUT = process.env.OUT || '/tmp/e5c4chanttap'; fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(LAUNCH);
const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
const p = await ctx.newPage(); const errs = [];
p.on('pageerror', e => { errs.push('PAGEERROR ' + e.message); console.log('PAGEERROR', e.message); });
const say = (o) => console.log(JSON.stringify(o));
const sleep = (ms) => new Promise(r => setTimeout(r, ms));
await p.goto(PAGE + '?ch=e5c4', { waitUntil: 'load', timeout: 300000 });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
await p.evaluate(() => document.getElementById('startBtn').click());
await toPlay(p, 900000);
await p.waitForFunction(() => { try { return window.__enc.stage.ready() && window.__enc.stage.info().applied; } catch { return false; } }, null, { timeout: 600000, polling: 300 });
await p.evaluate(() => { const D = window.__enc.stage.dbg.rails; D.brief(false); window.__enc.stage.setPhase('back'); });
await p.waitForFunction(() => { try { const r = window.__enc.rails(); return r.on && r.live; } catch { return false; } }, null, { timeout: 300000, polling: 200 });
await p.evaluate(() => { window.__pd = []; window.addEventListener('pointerdown', e => { const t = e.target; window.__pd.push({ type: e.pointerType, id: e.pointerId, tag: t && t.tagName, el: t && (t.id || String(t.className && t.className.baseVal != null ? t.className.baseVal : t.className)).slice(0, 60), x: Math.round(e.clientX), y: Math.round(e.clientY), stopped: false }); }, { capture: true }); });
const cdp = await ctx.newCDPSession(p);
const pts = new Map();
const down = async (id, x, y) => { pts.set(id, { x: Math.round(x), y: Math.round(y), id, radiusX: 8, radiusY: 8, force: 1 }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [...pts.values()] }); };
const up = async (id) => { const pt = pts.get(id); pts.delete(id); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: pt ? [pt] : [] }); };
const state = () => p.evaluate(() => { const g = window.__enc.stage.info().story.rails, e = [...document.querySelectorAll('.cBtn')].find(b => { const q = b.getBoundingClientRect(), cs = getComputedStyle(b); return /CHANT/i.test(b.textContent || '') && q.width > 0 && q.height > 0 && cs.display !== 'none' && cs.visibility !== 'hidden'; });
  const q = e && e.getBoundingClientRect(), cx = q ? q.left + q.width / 2 : 0, cy = q ? q.top + q.height / 2 : 0, top = q ? document.elementFromPoint(cx, cy) : null;
  const H = document.getElementById('railsHold'), hq = H && H.getBoundingClientRect();
  return { chant: g.chant, st: window.__enc.getState(), btn: q ? [Math.round(q.left), Math.round(q.top), Math.round(q.width), Math.round(q.height)] : null, text: e ? e.textContent.trim().slice(0, 30) : null,
           cls: e ? String(e.className) : null, top: top ? (top.tagName + '#' + (top.id || '') + '.' + String(top.className && top.className.baseVal != null ? top.className.baseVal : top.className).slice(0, 50)) : null,
           inBtn: !!(top && e && (top === e || e.contains(top))), hold: hq ? [Math.round(hq.left), Math.round(hq.top), Math.round(hq.width), Math.round(hq.height)] : null, pd: window.__pd.splice(0) }; });
for (const [name, withHold] of [['alone', false], ['eyes down held', true]]) {
  await p.evaluate(() => window.__enc.stage.dbg.rails.fill());
  await sleep(2500);
  let S = await state(); say({ case: name, before: S });
  if (!S.btn) { say({ case: name, verdict: 'no CHANT button drawn' }); continue; }
  if (withHold && S.hold) await down(1, S.hold[0] + S.hold[2] / 2, S.hold[1] + S.hold[3] / 2);
  await sleep(400);
  await down(5, S.btn[0] + S.btn[2] / 2, S.btn[1] + S.btn[3] / 2); await sleep(120); await up(5);
  await sleep(1500);
  if (withHold && S.hold) await up(1);
  const A = await state(); say({ case: name, after: { chant: A.chant, st: A.st, pd: A.pd }, verdict: A.chant < 0.5 ? 'the chant came' : 'NOT TAKEN' });
  await p.screenshot({ path: `${OUT}/${name.replace(/ /g, '-')}.png` });
}
say({ errors: errs.length }); await b.close(); process.exit(errs.length ? 1 : 0);
