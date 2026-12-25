/* Save and resume, from the player's side.

   The promise is small and absolute: you never lose ground. Close the tab
   mid-chapter, come back, press the big button, and you are standing where
   you were with the stats you had. Starting over is possible but never
   accidental.

   What this drives, in order:
     1. a first-ever boot offers Start game and nothing else
     2. playing writes a save by itself — no button, no prompt
     3. a reload turns the big button into Continue and says what is waiting
     4. Continue puts you back at the same spot, facing the same way, with
        the same stats and the same inventory
     5. New game asks first, and Cancel really cancels
     6. New game confirmed wipes the save and starts from the beginning
     7. fainting rewrites the save to the START of the chapter, so Continue
        after a faint is a restart and not a rewind three seconds back
     8. a save naming a chapter this build no longer has never bricks the
        boot — same rule as ?ch=

   It reloads the page repeatedly on purpose: a save that only works without
   a reload is not a save.                                                 */
import { chromium } from 'playwright';
import { LAUNCH, PAGE, toPlay } from './testlib.mjs';

const errs = [];
const b = await chromium.launch(LAUNCH);
const p = await b.newPage({ viewport: { width: 900, height: 600 } });
p.on('pageerror', e => errs.push('ERR ' + e.message));
p.setDefaultNavigationTimeout(180000);
p.setDefaultTimeout(90000);

const out = {};
const boot = async () => {
  await p.goto(PAGE, { waitUntil: 'load' });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
  await p.waitForTimeout(1500);
};
const play = async () => {
  await p.click('#startBtn');
  await toPlay(p);                 // v6.4: through the film, the card, into play
};
const titleBits = () => p.evaluate(() => ({
  btn: document.getElementById('startBtn')?.textContent.trim(),
  newGame: !document.getElementById('newGameBtn')?.classList.contains('hide'),
  note: document.getElementById('resumeNote')?.classList.contains('hide')
    ? null : document.getElementById('resumeNote')?.textContent,
}));

/* --- 0. a button that can be seen can be pressed (25 Dec 2026) --------------
   The game's script is held back a second and a half, as a slow phone holds it back by its own speed: for all of that time
   there must be no button on the title, and the loading word in its place. Every frame of the page is asked. */
await p.addInitScript(() => {
  const W = window.__deaf = { seen: 0, deaf: 0, mute: 0, waited: 0 };
  const look = () => {
    const q = document.getElementById('startBtn'), w = document.getElementById('titleWait');
    if (q) {
      const there = q.getBoundingClientRect().width > 0 && getComputedStyle(q).visibility === 'visible' && !document.getElementById('title').classList.contains('hide');
      if (!q.onclick && getComputedStyle(document.getElementById('mute')).visibility === 'visible') W.mute++;
      if (there) { W.seen++; if (!q.onclick) W.deaf++; }
      else if (w && getComputedStyle(w).display !== 'none' && w.textContent.trim()) W.waited++;
    }
    if (W.seen < 30) requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
});
{
  const slow = async (r) => { await new Promise(q => setTimeout(q, 1500)); await r.continue(); }, at = /\/assets\/game\.[0-9a-f]+\.js/;
  await p.route(at, slow); await boot(); await p.waitForFunction(() => window.__deaf.seen > 0, null, { timeout: 90000 });
  const d = await p.evaluate(() => window.__deaf); await p.unroute(at, slow);
  out.startSeenOnlyOnceItHears = d.deaf === 0 && d.mute === 0 && d.seen > 0; out.loadingWordUntilThen = d.waited > 0;
  if (d.deaf || d.mute || !d.waited) console.log('the title before its script:', JSON.stringify(d));
}

// --- 1. a first-ever boot ---------------------------------------------------
await boot();
await p.evaluate(() => { window.__enc.clearCheckpoint(); });
await boot();
{
  const t = await titleBits();
  out.freshSaysStart = t.btn === 'Start game';
  out.freshHidesNewGame = t.newGame === false;
  out.freshHidesNote = t.note === null;
  out.freshHasNoSave = await p.evaluate(() => window.__enc.loadCheckpoint() === null);
}

// --- 2. playing writes a save on its own -----------------------------------
await play();
out.savedOnEnteringPlay = await p.evaluate(() => !!window.__enc.loadCheckpoint());
await p.evaluate(() => {
  window.__enc.yaw.position.set(3.5, 1.62, -4.25);
  window.__enc.yaw.rotation.y = 1.1;
  window.__enc.stats.awareness = 73;
  window.__enc.stats.wisdom = 61;
  /* v14.7: the TORCH, because v14.6 took the note out of the game and
     `invAdd('note')` has quietly added nothing since — which failed
     `resumedExactly` on a resume that was in fact exact. And the AMULET,
     worn and bitten into, so a real reload proves its charge comes back
     (statetest proves the JSON; only this proves the Continue). */
  window.__enc.invAdd('torch');
  window.__enc.kit.give('amulet');
  window.__enc.kit.equip('amulet');
  window.__enc.kitAward('sanity', -4);      // the amulet takes it: 15 -> 11
});
// force one rather than waiting out the throttle; the throttle itself is
// checked below by letting the loop write one unaided
await p.evaluate(() => window.__enc.saveCheckpoint());
out.saveHasPosition = await p.evaluate(() => {
  const s = window.__enc.loadCheckpoint();
  return !!s && s.v === 2 && Math.abs(s.at.x - 3.5) < 0.01
    && Math.abs(s.at.z + 4.25) < 0.01 && Math.abs(s.at.ry - 1.1) < 0.01;
});
// the throttled autosave in the frame loop must fire by itself
out.autosaveRunsUnaided = await p.evaluate(async () => {
  const e = window.__enc;
  const before = e.loadCheckpoint().t;
  e.yaw.position.set(1.0, 1.62, -2.0);
  /* v22.0: POLL, never a fixed wait (the v8.7 law). AUTOSAVE_MS is 8 s of wall time, but the save is written by the
     FRAME loop, and on a loaded box one software-rendered frame can take seconds: the fixed 11 s missed it twice in
     the v22.0 suite and again run on its own, with the autosave's code untouched by v22.0. Nothing else writes a
     save while this waits, so a save that lands is still the loop's own. */
  const t0 = performance.now();
  while (performance.now() - t0 < 60000) {
    const s = e.loadCheckpoint();
    if (s && s.at && s.t > before && Math.abs(s.at.x - 1.0) < 0.01) { window.__autosaveAfter = performance.now() - t0; return true; }
    await new Promise(r => setTimeout(r, 500));
  }
  return false;
});
console.log('autosave landed after', await p.evaluate(() => window.__autosaveAfter == null ? 'never' : (window.__autosaveAfter / 1000).toFixed(1) + ' s'));

// --- 3 + 4. reload, Continue, land where you were ---------------------------
await boot();
{
  const t = await titleBits();
  out.reloadSaysContinue = t.btn === 'Continue';
  out.reloadShowsNewGame = t.newGame === true;
  out.reloadNamesChapter = typeof t.note === 'string' && t.note.includes('Chapter 1');
}
/* Watch for the FIRST frame of the resumed run. The saved spot is inside the
   deck, well within her trigger radius, so she will quite properly appear a
   moment later — that is play, not a restore. What resume must never do is
   put her back mid-appearance, so the thing to measure is the instant the
   run begins, not a second and a half into it. */
/* v14.7: what the save holds for the amulet, read before Continue — the ghost
   is live in the deck, so the charge is compared on the FIRST play frame,
   before she can take a bite, against exactly what was written */
const savedWard = await p.evaluate(() => { const s = window.__enc.loadCheckpoint(); return s && s.ward; });
await p.evaluate(() => {
  window.__firstReveal = null; window.__playFrames = [];   // v6.4: the first frames, for the record
  window.__firstWard = null;
  const tick = () => {
    if (window.__firstReveal === null && window.__enc.getState() === 'play') {
      window.__firstReveal = window.__enc.getReveal();
      window.__firstWard = window.__enc.ward();
    }
    if (window.__enc.getState() === 'play' && window.__playFrames.length < 4)
      window.__playFrames.push([+performance.now().toFixed(0), +window.__enc.getReveal().toFixed(3)]);
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});
await play();
/* v6.4: wait for the observer's first play FRAME, not a stopwatch — under a
   loaded box a software-rendered frame can take longer than 1.2 s, and the
   check then read null before the tick had seen play once (it failed that
   way exactly once, beside restarttest, and passed alone). */
await p.waitForFunction(() => window.__firstReveal !== null, null, { timeout: 90000, polling: 100 }).catch(() => {});
await p.waitForTimeout(400);
out.resumedExactly = await p.evaluate(() => {
  const e = window.__enc, y = e.yaw;
  return Math.abs(y.position.x - 1.0) < 0.05 && Math.abs(y.position.z + 2.0) < 0.05
    && e.stats.awareness === 73 && e.stats.wisdom === 61
    && e.inv().bag.includes('torch');
});
out.amuletResumed = await p.evaluate(w => {
  const f = window.__firstWard;
  return !!w && !!f && f.worn === 'amulet' && window.__enc.inv().gear.neck === 'amulet'
    && Math.abs(f.charge - w.charge) < 0.0011 && w.charge < 15 && f.enter === w.enter;
}, savedWard);
if (!out.amuletResumed) console.log('amulet:', JSON.stringify({ saved: savedWard, first: await p.evaluate(() => window.__firstWard) }));
out.ghostRearmed = await p.evaluate(() => window.__firstReveal === 0);
if (!out.ghostRearmed) console.log('first reveal:', await p.evaluate(() => JSON.stringify({ first: window.__firstReveal, frames: window.__playFrames }))); // v6.4

// --- 5. New game asks first, and Cancel cancels -----------------------------
await boot();
await p.click('#newGameBtn');
await p.waitForTimeout(400);
out.confirmAppears = await p.evaluate(() =>
  !document.getElementById('newConfirm').classList.contains('hide'));
await p.click('#newNo');
await p.waitForTimeout(400);
out.cancelKeepsSave = await p.evaluate(() =>
  document.getElementById('newConfirm').classList.contains('hide')
  && !!window.__enc.loadCheckpoint()
  && window.__enc.getState() === 'title');

// --- 6. New game confirmed wipes and restarts -------------------------------
await p.click('#newGameBtn');
await p.waitForTimeout(400);
await p.click('#newYes');
await toPlay(p);                 // v6.4: through the film, the card, into play
await p.waitForTimeout(800);
out.newGameResets = await p.evaluate(() => {
  const e = window.__enc;
  return e.stats.awareness === 50 && e.stats.wisdom === 50 && e.stats.sanity === 100;
});
out.newGameBackAtSpawn = await p.evaluate(() => {
  const c = window.__enc.chapter;
  return Math.abs(window.__enc.yaw.position.z - c.spawn.z) < 0.5;
});

// --- 7. fainting is a restart, not a rewind ---------------------------------
await p.evaluate(() => {
  window.__enc.yaw.position.set(2.0, 1.62, -6.0);   // deep in the deck
  window.__enc.stats.awareness = 12;
});
await p.evaluate(() => window.__enc.saveCheckpoint());
await p.evaluate(() => window.__enc.lose());
await p.waitForFunction(() => window.__enc.getState() === 'lost', null, { timeout: 90000 });
out.faintSavesChapterStart = await p.evaluate(() => {
  const s = window.__enc.loadCheckpoint();
  return !!s && s.at === null && s.ch === 'ch1' && s.stats.sanity === 100;
});

/* --- 7b. an explicit ?ch= link outranks the save, and must not eat it -----
   Asking for a chapter by name and being resumed into a different one is
   wrong for a player and worse for a harness, which would otherwise inherit
   whatever run the browser profile happened to be holding. But the save is
   only HIDDEN, never cleared: opening a deep link must not delete a real
   run behind the player's back — no confirm appeared and nobody asked. */
{
  const sep = PAGE.includes('?') ? '&' : '?';
  await p.goto(PAGE, { waitUntil: 'load' });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
  await p.evaluate(() => window.__enc.saveCheckpoint());   // a run worth keeping
  const before = await p.evaluate(() => localStorage.getItem('mz.encounters.checkpoint'));

  await p.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'load' });
  await p.waitForFunction(() => !!window.__enc, null, { timeout: 120000 });
  await p.waitForTimeout(1200);
  out.deepLinkIgnoresSave = await p.evaluate(() =>
    document.getElementById('startBtn').textContent.trim() === 'Start game'
    && document.getElementById('newGameBtn').classList.contains('hide'));
  await play();
  out.deepLinkPlaysItsChapter = await p.evaluate(() => window.__enc.chapter.id === 99);
  out.deepLinkKeptTheSave = await p.evaluate(prev =>
    localStorage.getItem('mz.encounters.checkpoint') !== null
    && JSON.parse(localStorage.getItem('mz.encounters.checkpoint')).ch === 'ch1'
    && prev !== null, before);
}

/* --- 7d. a press is answered before anything is built (25 Dec 2026) --------
   Continue into another chapter, and a new game from a title that stands in one: the screen is black with the loading word
   on it before that chapter's world is begun, and the title is never seen again through the covers as they change over. */
{
  const away = () => p.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load' });
  const watch = (chs) => p.evaluate((chs) => {
    const W = window.__ans = { built: [], through: 0, frames: 0 }, op = (id) => { const e = document.getElementById(id); return e.classList.contains('hide') ? 0 : +getComputedStyle(e).opacity; };
    for (const k of chs) { const c = window.__CHAPTERS__[k], was = c.build; c.build = function (...a) { c.build = was; W.built.push([k, op('swapCover'), document.getElementById('swapLoad').textContent.trim().length > 0]); return was.apply(this, a); }; }
    const look = () => { if (W.built.length) { W.frames++; if (!document.getElementById('title').classList.contains('hide') && Math.max(op('swapCover'), op('chapter'), +getComputedStyle(document.getElementById('cineFade')).opacity) < 0.999) W.through++; } if (window.__enc.getState() !== 'play') requestAnimationFrame(look); };
    requestAnimationFrame(look);
  }, chs);
  const plant = (at) => p.evaluate((at) => { localStorage.removeItem('mz.encounters.booting'); localStorage.setItem('mz.encounters.checkpoint', JSON.stringify({ v: 2, ch: 'ch2', stats: { sanity: 71, awareness: 44, wisdom: 33 }, inv: { gear: {}, bag: [] }, at, done: false, t: 1 })); }, at);
  const spot = await p.evaluate(() => { const c = window.__CHAPTERS__.ch2.spawn; return { x: c.x, y: c.y, z: c.z, ry: 0 }; });
  await away(); await plant(spot); await boot(); await watch(['ch2']); await play();                     // (a run in progress: straight to its card, no film)
  const a = await p.evaluate(() => ({ ...window.__ans, ch: window.__enc.worldState().ch }));
  await away(); await plant(spot); await boot(); await watch(['ch1']); await p.click('#newGameBtn'); await p.waitForTimeout(300); await p.click('#newYes'); await toPlay(p);
  const c = await p.evaluate(() => ({ ...window.__ans, ch: window.__enc.worldState().ch }));
  const dark = (r) => r.built.every(q => q[1] === 1 && q[2]) && r.through === 0;
  out.continueGoesDarkBeforeTheBuild = a.ch === 'ch2' && dark(a); out.newGameGoesDarkBeforeTheBuild = c.ch === 'ch1' && dark(c); out.oneOfThemBuilt = a.built.length + c.built.length > 0;
  if (!dark(a) || !dark(c) || !out.oneOfThemBuilt) console.log('a press and the build:', JSON.stringify({ continue: a, newGame: c }));
  await away();
}

// --- 8. a save for a chapter this build no longer has ------------------------
await p.evaluate(() => {
  localStorage.setItem('mz.encounters.checkpoint', JSON.stringify({
    v: 2, ch: 'chapter-that-was-deleted',
    stats: { sanity: 40, awareness: 40, wisdom: 40 },
    inv: { gear: {}, bag: [] }, at: { x: 0, y: 1.62, z: 0, ry: 0 }, done: false, t: 1
  }));
});
await boot();
out.goneChapterFallsBack = await p.evaluate(() =>
  !!window.__enc && window.__enc.getState() === 'title'
  && document.getElementById('startBtn').textContent.trim() === 'Start game');
await play();
out.stillPlayableAfterGoneChapter = await p.evaluate(() =>
  window.__enc.getState() === 'play' && window.__enc.worldState().ch === 'ch1');

console.log(JSON.stringify(out, null, 1));
const MUST = ['startSeenOnlyOnceItHears', 'loadingWordUntilThen', 'continueGoesDarkBeforeTheBuild', 'newGameGoesDarkBeforeTheBuild', 'oneOfThemBuilt', 'freshSaysStart', 'freshHidesNewGame', 'freshHidesNote', 'freshHasNoSave',
  'savedOnEnteringPlay', 'saveHasPosition', 'autosaveRunsUnaided',
  'reloadSaysContinue', 'reloadShowsNewGame', 'reloadNamesChapter',
  'resumedExactly', 'amuletResumed', 'ghostRearmed', 'confirmAppears', 'cancelKeepsSave',
  'newGameResets', 'newGameBackAtSpawn', 'faintSavesChapterStart',
  'deepLinkIgnoresSave', 'deepLinkPlaysItsChapter', 'deepLinkKeptTheSave',
  'goneChapterFallsBack', 'stillPlayableAfterGoneChapter'];
for (const k of MUST) if (out[k] !== true) errs.push(`ERR resume promise broken: ${k}`);
console.log('errors:', errs.length ? errs : 'none');
await b.close();
if (errs.length) process.exit(1);
