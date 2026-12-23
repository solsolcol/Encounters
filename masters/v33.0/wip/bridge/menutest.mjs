/* The pause menu and the chapter selector (v5.12).

   What this drives, in order:
     1. the title screen has a Chapters button; on a fresh profile only
        chapter 1 is open, every later chapter is shown locked
     2. in play the gear button sits under the mute button and the
        inventory button under that, one column, same size
     3. M opens the menu; the walk is frozen while it is up; the round
        buttons step aside; Escape closes it
     4. the gear toggles it too; Return to the game returns
     5. Back to the title screen saves where you stood, brings the title
        up and the HUD down, and Continue then lands you on that spot
     6. reaching chapter 2 opens it in the selector; picking it from the
        menu asks first, then plays its opening film, then the chapter
     7. and that film has its SOUND: every cue it fires finds a decoded
        sample — the v5.13 fix for the silent replayed film
     8. (v6.2) with chapter 3 reached and results on record for 1 and 2,
        the rail shows 1 and 2 SEALED (class `done`) with their ranks on the stops, 3 in
        progress, 4 and 5 locked; the case's card is the lit one, centred
        in the strip, with the same five dots; the heading counts 2 of 5  */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from './testlib.mjs';

const errs = [];
const b = await chromium.launch(LAUNCH);
const p = await b.newPage({ viewport: { width: 900, height: 600 } });
p.on('pageerror', e => errs.push('ERR ' + e.message));
p.setDefaultNavigationTimeout(180000);
p.setDefaultTimeout(120000);
const out = {};
const st = () => p.evaluate(() => window.__enc.getState());
const at = () => p.evaluate(() => ({ x: window.__enc.yaw.position.x, z: window.__enc.yaw.position.z }));
const tiles = () => p.evaluate(() => [...document.querySelectorAll('#chList .chTile')]
  .map(el => ({ ch: el.dataset.ch, locked: el.classList.contains('locked') })));
const hidden = id => p.evaluate(i => document.getElementById(i).classList.contains('hide'), id);

await p.goto(PAGE, { waitUntil: 'load' });
await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
await p.evaluate(() => { window.__enc.clearCheckpoint(); try { localStorage.removeItem('mz.encounters.progress'); } catch {} });
await p.waitForTimeout(600);

// --- 1. the title's selector, fresh profile --------------------------------
await p.click('#chaptersBtn'); await p.waitForTimeout(300);
out.titleOpensChapters = !(await hidden('chapters'));
{ const t = await tiles(); out.freshOnlyFirstOpen = t.length >= 2 && !t[0].locked && t.slice(1).every(x => x.locked); }
// --- 1b. v6.0: ten episode tabs; an unwritten episode lists five empty rows;
//         back on episode 1 the rows are the real ones; the card names the episode
out.tenTabs = await p.evaluate(() => document.querySelectorAll('#chTabs .chTab').length === 10
  && document.querySelector('#chTabs .chTab.on')?.dataset.ep === '1'
  && document.getElementById('chEpName').textContent.includes('Episode 1'));
/* v7.1: episode 2 has a real chapter now (The Worst Bed), so the unwritten
   episode is 3, and episode 2's row is one real, locked chapter over four
   unwritten ones — a written chapter in a later case must never open on a
   fresh game (progress is by PLACE in the run, v6.0). */
/* v16.0: episode 3 has a chapter now, so the unwritten case is episode 4 */
/* v23.6: episode 4 has a chapter now (as a preview until v24.0), so the unwritten case is episode 5; episode 4's first
   row is a real chapter row, locked on a fresh profile (a preview is locked and says so; a released one is locked until
   reached), and the other four are unwritten */
/* v29.1 (R124): THE EPISODES ARE READ FROM THE REGISTRY, never written here. These checks named episode 4's four chapters
   and an empty episode 5, and failed from v28.0 (episode 4's fifth) and v29.0 (episode 5's first) on a menu that was right:
   now the last episode with a chapter is the written case (its n real rows locked on a fresh profile, the rest unwritten)
   and the first episode with none is the empty one, so a chapter added never breaks the menu's test again */
const EPN = await p.evaluate(() => { const by = {}; for (const c of Object.values(window.__CHAPTERS__)) if ((c.id || 0) < 90) by[c.episode || 1] = (by[c.episode || 1] || 0) + 1; return by; });
const EP_W = Math.max(...Object.keys(EPN).map(Number)), EP_E = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].find(e => !EPN[e]);
console.log('episodes read from the registry:', JSON.stringify({ written: EPN, lastWritten: EP_W, firstEmpty: EP_E }));   // (said, never a check: every key of `out` is one)
await p.click(`#chTabs .chTab[data-ep="${EP_W}"]`); await p.waitForTimeout(200);
out.writtenRowLocked = await p.evaluate(([ep, n]) => {
  const r = [...document.querySelectorAll('#chList .chTile')];
  return r.length === 5 && n >= 1 && r.slice(0, n).every((x, i) => x.dataset.ch === (ep === 1 ? 'ch' : 'e' + ep + 'c') + (i + 1))
    && r.slice(0, n).every(x => x.disabled && x.classList.contains('locked') && !x.classList.contains('unwritten'))
    && r.slice(n).every(x => x.classList.contains('unwritten') && x.disabled)
    && document.getElementById('chEpName').textContent.includes('Episode ' + ep);
}, [EP_W, EPN[EP_W]]);
await p.click(`#chTabs .chTab[data-ep="${EP_E}"]`); await p.waitForTimeout(200);
out.emptyEpisodeRows = await p.evaluate((ep) => {
  const r = [...document.querySelectorAll('#chList .chTile')];
  return r.length === 5 && r.every(x => x.classList.contains('unwritten') && x.disabled)
    && document.querySelector('#chTabs .chTab.on')?.dataset.ep === String(ep)
    && document.getElementById('chEpName').textContent.includes('Episode ' + ep);
}, EP_E);
await p.click('#chTabs .chTab[data-ep="2"]'); await p.waitForTimeout(200);
out.laterEpisodeLocked = await p.evaluate(() => {
  const r = [...document.querySelectorAll('#chList .chTile')];
  /* v10.0: however many of episode 2's chapters are WRITTEN (two now), every
     one of them is a real, locked row and the rest are unwritten */
  const n = Object.values(window.__CHAPTERS__).filter(c => c.episode === 2 && (c.id || 0) < 90).length;
  return r.length === 5 && n >= 1
    && r.slice(0, n).every(x => x.classList.contains('locked') && x.disabled && !x.classList.contains('unwritten'))
    && r.slice(n).every(x => x.classList.contains('unwritten') && x.disabled)
    && document.getElementById('chEpName').textContent.includes('Episode 2');
});
await p.click('#chTabs .chTab[data-ep="1"]'); await p.waitForTimeout(200);
{ const t = await tiles(); out.backToEpisodeOne = t.length === 5 && t[0].ch === 'ch1' && !t[0].locked && t[4].ch === 'ch5'; }
out.cardNamesEpisode = await p.evaluate(() => document.getElementById('chapEp').textContent.trim() === 'Episode 1');
await p.click('#chClose'); await p.waitForTimeout(200);
out.closeCloses = await hidden('chapters');
// --- 1c. v6.2: the stops, the ranks, the dots, the count, the centred case
await p.evaluate(() => { window.__enc.markReached('ch3'); window.__enc.markSealed('ch1', 91, 'S'); window.__enc.markSealed('ch2', 62, 'B'); });
await p.click('#chaptersBtn'); await p.waitForTimeout(400);
out.railStates = await p.evaluate(() => {
  const r = [...document.querySelectorAll('#chList .chTile')];
  const st = r.map(x => ['done', 'now', 'open', 'locked', 'unwritten'].find(c => x.classList.contains(c)));
  const node = i => r[i].querySelector('.node').textContent.trim();
  return st.join(',') === 'done,done,open,locked,locked' && node(0) === 'S' && node(1) === 'B'
    && !r[0].disabled && !r[2].disabled && r[3].disabled;
});
out.caseCardLit = await p.evaluate(([EPN, EP_E]) => {
  const on = document.querySelector('#chTabs .chTab.on'), strip = document.getElementById('chTabs');
  const dots = [...on.querySelectorAll('.epDots i')].map(i => i.className).join(',');
  const a = on.getBoundingClientRect(), s = strip.getBoundingClientRect();
  /* (v29.1: every episode with a chapter is a written case, the first without one an empty case: read, never listed) */
  return on.dataset.ep === '1' && dots === 'done,done,open,locked,locked'
    && a.left >= s.left - 1 && a.right <= s.right + 1      // the open case is in view
    && document.querySelector(`#chTabs .chTab[data-ep="${EP_E}"]`).classList.contains('empty')
    && Object.keys(EPN).every(ep => !document.querySelector(`#chTabs .chTab[data-ep="${ep}"]`).classList.contains('empty'));
}, [EPN, EP_E]);
out.headingCounts = await p.evaluate(() => /2 of 5/.test(document.getElementById('chEpName').textContent));
await p.click('#chClose'); await p.waitForTimeout(200);
await p.evaluate(() => { try { localStorage.removeItem('mz.encounters.progress'); } catch {} });   // back to a fresh profile for the rest

// --- 2. play: the column of round buttons ----------------------------------
await p.click('#startBtn');
await toPlay(p);                 // v6.4: through the film, the card, into play
await p.waitForTimeout(800);
out.buttonsStacked = await p.evaluate(() => {
  const r = id => document.getElementById(id).getBoundingClientRect();
  const m = r('mute'), g = r('menuBtn'), i = r('invBtn');
  return g.height > 30 && g.top >= m.bottom - 1 && i.top >= g.bottom - 1
    && Math.abs(g.left - m.left) < 2 && Math.abs(i.left - m.left) < 2;
});

// --- 3. M opens, freezes, Escape closes -------------------------------------
await p.keyboard.press('KeyM'); await p.waitForTimeout(300);
out.mOpens = (await st()) === 'menu' && !(await hidden('menu'));
out.roundButtonsHidden = await p.evaluate(() => getComputedStyle(document.getElementById('mute')).display === 'none');
const p0 = await at();
await p.keyboard.down('KeyW'); await p.waitForTimeout(900); await p.keyboard.up('KeyW');
const p1 = await at();
out.frozenWhileOpen = Math.hypot(p1.x - p0.x, p1.z - p0.z) < 1e-4;
await p.keyboard.press('Escape'); await p.waitForTimeout(300);
out.escapeCloses = (await st()) === 'play' && (await hidden('menu'));

// --- 4. the gear toggles it; Return to the game returns ----------------------
await p.evaluate(() => document.exitPointerLock());   // the game took the mouse back for looking; a click needs a cursor
await p.waitForTimeout(400);
await p.click('#menuBtn'); await p.waitForTimeout(300);
out.tapOpens = (await st()) === 'menu';
await p.click('#menuResume'); await p.waitForTimeout(300);
out.resumeReturns = (await st()) === 'play';

// --- 5. back to the title, and Continue comes back to the same spot ----------
await p.keyboard.down('KeyW'); await p.waitForTimeout(1200); await p.keyboard.up('KeyW');
await p.waitForTimeout(400);
const before = await at();
await p.keyboard.press('KeyM'); await p.waitForTimeout(250);
await p.click('#menuTitle'); await p.waitForTimeout(600);
out.backToTitle = (await st()) === 'title' && !(await hidden('title')) && (await hidden('hud'))
  && await p.evaluate(() => getComputedStyle(document.getElementById('menuBtn')).display === 'none');
out.savedOnLeaving = await p.evaluate(() => { const s = window.__enc.loadCheckpoint(); return !!(s && s.at && Number.isFinite(s.at.x)); });
out.titleSaysContinue = (await p.$eval('#startBtn', e => e.textContent.trim())) === 'Continue';
await p.click('#startBtn');
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 150000 });
await p.waitForTimeout(500);
const after = await at();
out.continueLandsThere = Math.hypot(after.x - before.x, after.z - before.z) < 0.05;

// --- 6. the selector from the menu: reached opens, ask, film, chapter --------
await p.evaluate(() => { window.__enc.markReached('ch2'); window.__enc.setMuted(false); });
await p.keyboard.press('KeyM'); await p.waitForTimeout(250);
await p.click('#menuChapters'); await p.waitForTimeout(300);
{ const t = await tiles(); out.reachedOpensIt = t.length >= 3 && !t[0].locked && !t[1].locked && t[2].locked; }
await p.click('#chList .chTile[data-ch="ch2"]'); await p.waitForTimeout(300);
out.asksFirst = !(await hidden('chAsk'));
/* v6.4: the cue log holds every cue since the page loaded — chapter 1's
   prologue fired its first under the boot's mute before toPlay skipped it —
   so only the cues from here on are this film's. */
const st0 = await p.evaluate(() => window.__enc.stings().length);
await p.click('#chYes');
await p.waitForFunction(() => window.__enc.getState() === 'cine', null, { timeout: 150000 });
out.opensOnItsFilm = await p.evaluate(() => window.__enc.chapterKey() === 'ch2');
// --- 7. the film is heard: wait for its first cues, none may have missed its sample
await p.waitForFunction(n => window.__enc.stings().length >= n + 2, st0, { timeout: 120000 }).catch(() => {});
{
  const st6 = (await p.evaluate(() => window.__enc.stings())).slice(st0);
  out.filmHasItsSound = st6.length >= 2 && st6.every(s => s.how === 'sample' || s.how === 'step' || s.how === 'synth');
  if (!out.filmHasItsSound) console.log('cues:', JSON.stringify(st6));
}
await p.evaluate(() => window.__enc.cine.skip());
await p.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 150000 });
out.thenPlaysIt = await p.evaluate(() => window.__enc.chapterKey() === 'ch2')
  && (await hidden('menu')) && (await hidden('chapters'));

console.log(JSON.stringify(out, null, 1));
console.log('errors:', errs.length ? errs : 'none');
const bad = Object.entries(out).filter(([, v]) => v !== true).map(([k]) => k);
console.log(bad.length ? 'FAILED: ' + bad.join(', ') : 'all menu checks passed');
await b.close();
process.exit(bad.length || errs.length ? 1 : 0);
