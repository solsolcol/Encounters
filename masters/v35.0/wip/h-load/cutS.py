# cutS.py <tree> : THE BOOT STANDS IN THE CHAPTER CONTINUE WILL OPEN
from cutlib import *
s=get('src/main.js')
s=rep(s,"""const SAVE_KEY = 'mz.encounters.checkpoint';

const SAVE_V = 2;                  // v1 (v3.5) still loads: no `at`, no `done`
""","""/* (SAVE_KEY and SAVE_V stand at the top of this file since 24 Dec 2026: the boot reads the save to know which chapter to stand in) */
""")
s=rep(s,"""let CH_KEY = CH_ASKED || 'ch1';
""","""/* v34.0 · A SAVE'S OWN CHAPTER IS BUILT AT THE BOOT (24 Dec 2026, the wait before the first picture measured). The page always stood in chapter 1, whatever the save said: a player on his way into another chapter waited for chapter 1's world to be
   built, its models read and thrown away again, and only once he had pressed CONTINUE was his own begun. Now the title stands in the chapter Continue opens, as a ?ch= link's title always stood in the chapter it names: what is loaded, unpacked and asked for
   while he reads the title is his. New game still goes back to chapter 1 (BOOT_CH), and a finished run whose chapter has one after it now is moved there at the title as before (paintTitle's line above it).
   NEVER A WAY TO BE LOCKED OUT: a phone that cannot stand in that chapter at all would fall over at the title, before there was anything to press. So the chapter is written down as the boot begins and struck out once the title stands calm or a run is entered
   (bootStood, below); a boot that finds the last one never got that far stands in chapter 1, as every boot did before. `?opt=bootSaved:0` for the old way */
const SAVE_KEY = 'mz.encounters.checkpoint', BOOT_KEY = 'mz.encounters.booting';
const SAVE_V = 2;                  // v1 (v3.5) still loads: no `at`, no `done`
const BOOT_SAVED = (() => {
  if (CH_ASKED || /[?&]opt=[^&]*\\bbootSaved:0/.test(location.search)) return null;
  try {
    const fell = localStorage.getItem(BOOT_KEY); if (fell !== null) localStorage.removeItem(BOOT_KEY);
    const s = JSON.parse(localStorage.getItem(SAVE_KEY) || 'null');
    if (!s || typeof s !== 'object' || (s.v !== 1 && s.v !== SAVE_V) || !chapterExists(s.ch) || s.ch === 'ch1' || window.__CHAPTERS__[s.ch].preview || fell === s.ch) return null;
    localStorage.setItem(BOOT_KEY, s.ch); return s.ch;
  } catch { return null; }         // absent, unreadable, or half-written: chapter 1, as ever
})();
let CH_KEY = CH_ASKED || BOOT_SAVED || 'ch1';
""")
s=rep(s,"const BOOT_CH = CH_KEY;      // where New game goes back to, whatever a save said\n","const BOOT_CH = CH_ASKED || 'ch1';      // where New game goes back to, whatever a save said\n")
# New game from a title that stands in a later chapter rebuilds the world: dark first, as a chapter picked in the selector goes (v15.3)
if "resumeAudio(); packLoad(BOOT_CH); goDark(() => newGame()); };" not in s: s=rep(s,"$('newYes').onclick = () => { showNewConfirm(false); newGame(); };\n","$('newYes').onclick = () => { showNewConfirm(false); if (CH_KEY === BOOT_CH) return newGame(); packLoad(BOOT_CH); goDark(() => newGame()); };      // (v34.0: a title that stands in a later chapter has chapter 1 to build first: dark, then the change, as the selector does it)\n")
# struck out: when a run is entered, and once the title stands calm
s=rep(s,"""function enterWorld(place, opts = {}) {
""","""function bootStood() { try { localStorage.removeItem(BOOT_KEY); } catch { /* storage blocked: nothing was written either */ } }
if (BOOT_SAVED) { let calm = 0; const look = () => { calm = document.hidden || loadPending > 0 || !stage.ready() ? 0 : calm + 1; if (calm >= 3) bootStood(); else setTimeout(look, 1000); }; setTimeout(look, 2000); }
function enterWorld(place, opts = {}) {
  if (BOOT_SAVED) bootStood();
""")
s=rep(s,"decide: () => { if (state === 'play') startDecision(); },","bootSaved: () => ({ ch: BOOT_SAVED, open: (() => { try { return localStorage.getItem(BOOT_KEY); } catch { return null; } })() }), decide: () => { if (state === 'play') startDecision(); },")
put('src/main.js',s)
if os.path.exists(R+'resumetest.mjs'):
    s=get('resumetest.mjs')
    s=rep(s,"""// --- 8. a save for a chapter this build no longer has ------------------------
""","""/* --- 7c. the title stands in the chapter Continue opens (v34.0) ------------
   A save in another chapter: the page boots in it, Continue goes straight in, and New game still begins at chapter 1.
   And nobody is locked out by a chapter his phone cannot stand in: a boot that never got as far as a calm title leaves
   its mark, and the next one stands in chapter 1, from where Continue goes there the old way.
   (A page left while a run is on writes that run down as it goes, over whatever was planted: so it is left for a chapter
   opened by its own address first, which writes nothing.) */
{
  const plant = (mark) => p.evaluate((mark) => {
    localStorage.setItem('mz.encounters.checkpoint', JSON.stringify({ v: 2, ch: 'ch2', stats: { sanity: 71, awareness: 44, wisdom: 33 }, inv: { gear: {}, bag: [] }, at: null, done: false, t: 1 }));
    if (mark) localStorage.setItem('mz.encounters.booting', mark); else localStorage.removeItem('mz.encounters.booting');
  }, mark);
  const where = () => p.evaluate(() => ({ ch: window.__enc.worldState().ch, boot: window.__enc.bootSaved(), btn: document.getElementById('startBtn').textContent.trim() }));
  await plant(''); await boot(); const a = await where();
  out.bootsInTheSavesChapter = a.ch === 'ch2' && a.boot.ch === 'ch2' && a.btn === 'Continue';
  await p.click('#newGameBtn'); await p.waitForTimeout(300); await p.click('#newYes'); await toPlay(p);
  out.newGameStillBeginsAtOne = await p.evaluate(() => window.__enc.worldState().ch === 'ch1');
  const away = () => p.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load' });
  await away(); await plant('ch2'); await boot(); const b2 = await where();
  out.fallenBootStandsInOne = b2.ch === 'ch1' && b2.boot.ch === null && b2.btn === 'Continue' && await p.evaluate(() => localStorage.getItem('mz.encounters.booting') === null);
  await play(); out.andContinueStillGoesThere = await p.evaluate(() => window.__enc.worldState().ch === 'ch2'); await away();
}

// --- 8. a save for a chapter this build no longer has ------------------------
""")
    s=rep(s,"  'goneChapterFallsBack', 'stillPlayableAfterGoneChapter'];\n","  'bootsInTheSavesChapter', 'newGameStillBeginsAtOne', 'fallenBootStandsInOne', 'andContinueStillGoesThere',\n  'goneChapterFallsBack', 'stillPlayableAfterGoneChapter'];\n")
    put('resumetest.mjs',s)
print('S laid')
