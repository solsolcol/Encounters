/* Opening the decision, leaving it, and opening it again.

   Nothing opens by itself: the heap is the only way in. So the first check is
   that standing right next to it, doing nothing, leaves the panel shut.      */
import { chromium, devices } from 'playwright';
import { LAUNCH, PAGE, toPlay } from './testlib.mjs';
const b = await chromium.launch(LAUNCH);
for (const [label, opts] of [['desktop',{viewport:{width:520,height:360}}],
                             ['phone', devices['iPhone 13']]]) {
const ctx = await b.newContext(opts); const p = await ctx.newPage();
const errs=[]; p.on('pageerror',e=>errs.push(e.message));
// the page is 4.5 MB and two of these run at once on a two-core box;
// the default 30 s navigation timeout is not enough for that
p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(60000);
await p.goto(PAGE); await p.waitForTimeout(3500);
await (label==='phone' ? p.tap('#startBtn') : p.click('#startBtn')); await p.waitForTimeout(3000);
// the chapter card holds the screen for about four seconds after Start;
// wait for the game to actually be playable rather than for a stopwatch
await toPlay(p);                 // v6.4: through the film, the card, into play

const open = () => p.$eval('#decide', e=>!e.classList.contains('hide'));
const st   = () => p.evaluate(()=>window.__enc.getState());
/* (24 Dec 2026, DESK B: NO FIXED WAITS. On a machine that draws a frame a second two and a half seconds after a tap was too soon for the panel, the next press went to a panel still coming, and the run ended on "#choices .choice is not visible": on GitHub's
   machines every time, whatever the build. What must HAPPEN is waited for, up to forty seconds; what must NOT happen is given the same time as before and at least eight drawn frames) */
const opened = (want) => p.waitForFunction((w) => { const h = document.querySelector('#decide').classList.contains('hide'); return h !== w && (w ? window.__enc.getState() === 'decide' || !h : window.__enc.getState() === 'play'); }, want, { timeout: 40000, polling: 60 }).catch(() => {});
const quiet = async (ms) => { await p.waitForTimeout(ms); await p.evaluate(() => new Promise(r => { let k = 0; const f = () => (++k >= 8 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); })); };
// Face the heap as well as stand near it. A portrait phone sees about 37
// degrees across, so a target a step off the centre line is simply not on
// screen — and then there is nothing to tap.
const put  = (x,z) => p.evaluate(([x,z])=>{ const e=window.__enc;
  e.yaw.position.set(x,1.62,z);
  e.yaw.rotation.y = Math.atan2(-(e.PILE_POS.x - x), -(e.PILE_POS.z - z));
  e.yaw.updateMatrixWorld(true); }, [x,z]);
// act on the heap the way a player would, not through the debug hook
const act = async () => {
  if (label === 'phone') {
    const h = await p.evaluate(()=>{ const n=window.__enc.pileScreen();
      return { x:(n.x*.5+.5)*innerWidth, y:(-n.y*.5+.5)*innerHeight }; });
    await p.touchscreen.tap(Math.round(h.x), Math.round(h.y));
  } else {
    await p.keyboard.press('KeyE');
  }
  await opened(true);
};
const out = {};

// standing right on top of it, doing nothing at all
await put(-1, -3.6); await quiet(3500);
out.stayShutUntilYouAct = !(await open());

await act();
out.opensWhenYouAct = await open();

await (label==='phone' ? p.tap('#stepBack') : p.click('#stepBack')); await opened(false);
out.closesOnStepBack = !(await open());
out.stateAfterClose = await st();

await quiet(3000);                                          // still standing there
out.staysClosedWhileNear = !(await open());

await put(-1, 3.0); await quiet(3000);                      // walk right away
out.staysClosedAwayFromIt = !(await open());

await put(-1, -3.6); await quiet(3000);                     // and back in
out.stillShutOnReturn = !(await open());
await act();
out.reopensWhenYouActAgain = await open();

// Escape closes it too (desktop only — no key on a phone)
if (label === 'desktop') {
  await p.keyboard.press('Escape'); await opened(false);
  out.escapeCloses = !(await open());
  await act();
}
// and the choices still work afterwards
/* (1 Jan 2027: on GitHub's machines, a frame a second, it ended here with "#choices .choice is not visible", on the live build as on the new one: the press after Escape fell while the window was still going away. The window is asked for again until it stands, as a player would; that it does open is asked above) */
for (let i = 0; i < 6 && !(await p.$eval('#choices .choice', e => !!e.offsetParent && !document.querySelector('#decide').classList.contains('hide')).catch(() => false)); i++) { await quiet(1500); if (!(await open())) await act().catch(() => {}); }
await p.waitForSelector('#choices .choice', { state: 'visible', timeout: 120000 });
await (label==='phone' ? p.tap('#choices .choice') : p.click('#choices .choice'));
// the choice now plays a cutscene first — skip it, we are testing the flow
await p.waitForFunction(()=>window.__enc.getState()==='cine', null, {timeout:60000, polling:100});
await quiet(1200);
await p.evaluate(()=>window.__enc.cine.skip());
await p.waitForFunction(() => !document.querySelector('#result').classList.contains('hide'), null, { timeout: 40000, polling: 60 }).catch(() => {});
out.choiceStillWorks = await p.$eval('#result', e=>!e.classList.contains('hide'));

console.log(label.padEnd(8), JSON.stringify(out), '| errors:', errs.length?errs:'none');
await ctx.close();
}
await b.close();
