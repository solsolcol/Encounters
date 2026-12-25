# cutS2.py <tree> : THE TITLE GETS READY THE CHAPTER THAT CONTINUE OPENS, A PIECE AT A TIME (25 Dec 2026; in the place of cutS, which built it at the boot and kept the button waiting). After Y, before T
from cutlib import *
s=get('src/main.js')
s=opt(s,'saveAhead')
# ---- 1. nothing a file brings is handed over while a world is half built
s=rep(s,"function assetBytes(name, lowPriority) {       // -> Promise<ArrayBuffer>\n  if (_assetCache[name]) return _assetCache[name];\n","""/* v35.0 · THE HUNDRED-AND-EIGHTEENTH SEAM, A WORLD BUILT A PIECE AT A TIME (25 Dec 2026, H-LOAD; MAIN: "the button comes first and the work after it"). A chapter's build() is one breath of 1 to 6 seconds of a phone's time, and the page hears nothing meanwhile. For the
   chapters tools/pieces.mjs cuts (their list is there; the text in src/ is as it always was) `build.pieces` is the same build with a place to stop before each statement: on the title the engine builds with it the chapter CONTINUE will open, a hundredth of a second at a
   time, while he reads (saveSoon); a press finishes what is left in one breath, under goDark's black (halfEnd). `half` is that build under way. While it is: the engine's frame does nothing (what it would read is half there; the title covers the world, and its words and
   windows are the page's own), and NO FILE'S BYTES ARE HANDED OVER, landed or not (halfHeld): nothing of the chapter runs before its last line is laid, as nothing could when the build was one breath. A chapter that is not cut is built as ever */
const half = { gen: null, t0: 0, hurry: false, line: [], named: null, had: null, title: false, n: 0, most: 0, ms: 0, stress: false };
const halfHeld = (p) => { if (!half.gen) return p; const q = new Promise(r => { half.line.push(r); }).then(() => p); q.catch(() => {}); return q; };
/* (once the last piece is laid they are handed over ONE AFTER ANOTHER, the page given back between them: those that had landed meanwhile, a hundred and more, used to be read in one breath, a second and a quarter of a slow phone's title in which no finger was heard; all at once where somebody waits) */
const halfGo = () => { do { const r = half.line.shift(); if (!r) return; r(); } while (half.hurry || state !== 'title'); pageTurn(halfGo); };
const halfDue = () => half.gen !== null && !half.hurry && (half.stress || performance.now() - half.t0 > 9);
function assetBytes(name, lowPriority) {       // -> Promise<ArrayBuffer>
  if (_assetCache[name]) return halfHeld(_assetCache[name]);
""")
s=rep(s,"  return _assetCache[name] = p;\n}\n\n// A touchscreen laptop reports BOTH.","  _assetCache[name] = p; return halfHeld(p);\n}\n\n// A touchscreen laptop reports BOTH.")
s=rep(s,"  assetBytes, rescueTextures, redoShadows, loadImageTexture,\n","  assetBytes, rescueTextures, redoShadows, loadImageTexture,\n  due: halfDue,                    // v35.0 (seam 118): is it time to stop for a moment: asked by a build in pieces, true only while the title builds one\n")
# ---- 2. the world changed in two halves: the old one out, the new one in
s=rep(s,"""function rebuildStage(next) {
  const ch = next || CH;
""","""function rebuildStage(next) { const ch = next || CH; stageOut(ch); return stageIn((PEOPLE.clear(), ch.build(CHCTX))); }
function stageOut(ch) {
""")
s=rep(s,"""  stage = (PEOPLE.clear(), ch.build(CHCTX));
  stageDirty = false;                // v22.3: built, not yet played (freshStage reads it)
""","""}
function stageIn(made) {
  stage = made;
  stageDirty = false;                // v22.3: built, not yet played (freshStage reads it)
""")
s=rep(s,"""function setChapter(key) {
  if (!chapterExists(key)) return false;
""","""/* (seam 118) a piece laid, and the page given back. A finger or a mouse on the page: a rest first, so that what it asked for is drawn */
function halfTurn() {
  if (!half.gen) return; if (document.hidden) { setTimeout(halfTurn, 200); return; } if (!half.stress && performance.now() - halfTouch < 260) { setTimeout(halfTurn, 60); return; }
  const t = half.t0 = performance.now(); let q; try { q = half.gen.next(); } catch (err) { return halfBroke(err); }
  const ms = performance.now() - t; half.n++; half.ms += ms; if (ms > half.most) half.most = ms;
  if (q.done) halfDone(q.value); else if (half.stress) { const c = new MessageChannel(); c.port1.onmessage = halfTurn; c.port2.postMessage(0); } else setTimeout(halfTurn, 0);      // (a harness stops after every statement there is, tens of thousands: by the quickest turn a page has)
}
/* what is left, in one breath: somebody waits */
function halfEnd() { if (!half.gen) return; half.hurry = true; try { let q; do q = half.gen.next(); while (!q.done); halfDone(q.value); } catch (err) { halfBroke(err); } finally { half.hurry = false; } }
function halfDone(made) { const { named } = half; half.gen = half.named = half.had = null; stageIn(made); named(); halfGo(); }
/* a build that breaks half way is told, and begun again whole, as it always was */
function halfBroke(err) { console.error('a world built in pieces broke; built again whole', err); const { named, had } = half; half.gen = half.named = half.had = null;
  for (const o of scene.children.slice()) if (!had.has(o)) scene.remove(o); sphereCullAll(true); sphereCull.clear(); for (const im of instCull) if (!inScene(im)) instCull.delete(im);      // (nothing of the first left in the world)
  stageIn((PEOPLE.clear(), CH.build(CHCTX))); named(); halfGo(); }
let halfTouch = -1e9; for (const t of ['pointerdown', 'touchmove', 'wheel', 'keydown']) addEventListener(t, () => { halfTouch = performance.now(); }, { capture: true, passive: true });
/* THE CHAPTER CONTINUE OPENS IS GOT READY WHILE THE TITLE STANDS. The page boots in chapter 1, as ever, so its button comes as early as it ever did; then, once, and only where the saved chapter's build is cut, the title turns to that chapter. New game still begins at chapter 1.
   NEVER A WAY TO BE LOCKED OUT: a phone that cannot stand in that chapter at all would fall over at the title, before there was anything to press. So the chapter is written down as this begins and struck out once the title stands calm or a run is entered (bootStood);
   a title that finds the mark of one that never got that far leaves the chapter to CONTINUE, as before. `?opt=saveAhead:0` for the old way */
const BOOT_KEY = 'mz.encounters.booting'; const bootStood = () => { try { localStorage.removeItem(BOOT_KEY); } catch { /* storage blocked: nothing was written either */ } };
function saveSoon() {
  if (CH_ASKED || !OPT.saveAhead || state !== 'title' || half.gen || half.title || stageDirty) return; if (document.hidden) { setTimeout(saveSoon, 1000); return; }
  const s = loadCheckpoint(), c = s && s.ch !== CH_KEY && chapterExists(s.ch) ? window.__CHAPTERS__[s.ch] : null; if (!c || c.preview || !c.build.pieces) return;
  try { const fell = localStorage.getItem(BOOT_KEY); if (fell !== null) { localStorage.removeItem(BOOT_KEY); if (fell === s.ch) return; } localStorage.setItem(BOOT_KEY, s.ch); } catch { return; }
  half.title = true; setChapter(s.ch, true);
  let calm = 0; const look = () => { calm = document.hidden || half.gen || half.line.length || loadPending > 0 || !stage.ready() ? 0 : calm + 1; if (calm >= 3 || state !== 'title') bootStood(); else setTimeout(look, 1000); }; setTimeout(look, 2000);
}
function setChapter(key, pieces = false) {
  if (half.gen) halfEnd();           // (seam 118: whatever is half built is finished before anything else is asked)
  if (!chapterExists(key)) return false;
""")
s=rep(s,"""  rebuildStage(CH);
  applyChapterText();
  applyChapterWords();             // and the words that name what you act on
  warnIfScenesMissing();
  return true;
}
""","""  const named = () => {
    applyChapterText();
    applyChapterWords();           // and the words that name what you act on
    warnIfScenesMissing();
  };
  if (pieces) { stageOut(CH); PEOPLE.clear(); half.named = named; half.had = new Set(scene.children); half.n = half.most = half.ms = 0; half.gen = CH.build.pieces(CHCTX); setTimeout(halfTurn, 0); return true; }
  rebuildStage(CH); named();
  return true;
}
""")
# ---- 3. the title goes on sounding as it did
s=rep(s,"const musicParked = () => OPT.musicPark && Number.isFinite(CH.musicVol) && CH.musicVol <= 0;","const musicParked = () => OPT.musicPark && Number.isFinite(musicCh().musicVol) && musicCh().musicVol <= 0;")
s=rep(s,"""const musicVolNow = () =>
  muted ? 0 : MUSIC_VOL * (Number.isFinite(CH.musicVol) ? CH.musicVol : 1) * cineMusicK;
""","""const musicCh = () => half.title && state === 'title' ? window.__CHAPTERS__[BOOT_CH] : CH;      // (seam 118: a title that has turned to the saved chapter goes on sounding as the title did)
const musicVolNow = () =>
  muted ? 0 : MUSIC_VOL * (Number.isFinite(musicCh().musicVol) ? musicCh().musicVol : 1) * cineMusicK;
""")
# ---- 4. nothing of the engine's reads a world that is half there
s=rep(s,"  if (document.hidden) { stallLog.was = false; return; }   // (v33.0: a frame after the page was away is no long frame of a film)\n","  if (document.hidden) { stallLog.was = false; return; }   // (v33.0: a frame after the page was away is no long frame of a film)\n  if (half.gen) return;                    // (seam 118: a world half built, the title over it)\n")
s=rep(s,"  clearTimeout(ahead.timer); ahead.timer = 0; if (!OPT.askAhead || !stage ||","  clearTimeout(ahead.timer); ahead.timer = 0; if (half.gen) { ahead.timer = setTimeout(aheadRun, 120); return; } if (!OPT.askAhead || !stage ||")
# ---- 5. the presses
s=rep(s,"  if (s && s.ch !== CH_KEY) { resumeAudio(); packLoad(s.ch); return goDark(() => { if (!resumeRun()) newGame(); }); }\n","  if (s && (s.ch !== CH_KEY || half.gen)) { resumeAudio(); packLoad(s.ch); return goDark(() => { if (!resumeRun()) newGame(); }); }\n")
s=rep(s,"showNewConfirm(false); if (CH_KEY === BOOT_CH) return newGame();","showNewConfirm(false); if (CH_KEY === BOOT_CH && !half.gen) return newGame();")
s=rep(s,"""function resumeRun() {
  const s = loadCheckpoint();
  if (!s) return false;
""","""function resumeRun() {
  const s = loadCheckpoint();
  if (!s) return false;
  if (half.gen) halfEnd();
""")
s=rep(s,"""function newGame(wipe = true) {
""","""function newGame(wipe = true) {
  if (half.gen) halfEnd();
""")
s=rep(s,"""function enterWorld(place, opts = {}) {
""","""function enterWorld(place, opts = {}) {
  if (half.title) { half.title = false; bootStood(); }      // (a run is entered: the phone stood)
""")
s=rep(s,"setTimeout(aheadRun, 80);      // v34.0: and the title is up\n","setTimeout(aheadRun, 80);      // v34.0: and the title is up\nsetTimeout(saveSoon, 120);     // v35.0 (seam 118): and turns to the chapter CONTINUE will open\n")
s=rep(s,"decide: () => { if (state === 'play') startDecision(); },","half: () => ({ on: !!half.gen, title: half.title, n: half.n, ms: Math.round(half.ms), most: Math.round(half.most), mark: (() => { try { return localStorage.getItem(BOOT_KEY); } catch { return null; } })() }), halfStress: (v) => { half.stress = !!v; }, decide: () => { if (state === 'play') startDecision(); },")
put('src/main.js',s)
# ---- 6. the build cuts the chapters named in tools/pieces.mjs, for the site alone
b=get('build.py')
b=rep(b,"""for key in sorted(chapters, key=lambda k: (k != BOOT, k)):
    text = chapters[key]
""","""import subprocess as _sp
CUT = _sp.run(['node', 'tools/pieces.mjs', '--list'], capture_output=True, text=True, check=True).stdout.split()      # (seam 118: the chapters whose build the title may lay a piece at a time)
for key in sorted(chapters, key=lambda k: (k != BOOT, k)):
    text = chapters[key]
    if key in CUT:
        _p = next(p for p in chap_dir.rglob(key + '.js')); _r = _sp.run(['node', 'tools/pieces.mjs', str(_p)], capture_output=True, text=True)
        assert _r.returncode == 0 and _r.stdout, f'{key} could not be cut into pieces (tools/pieces.mjs): {_r.stderr[-1500:]}'
        text = _r.stdout; print('  pieces: ' + _r.stderr.strip())
""")
put('build.py',b)
if os.path.exists(R+'resumetest.mjs'):
    t=get('resumetest.mjs')
    t=rep(t,"""// --- 8. a save for a chapter this build no longer has ------------------------
""","""/* --- 7e. the title turns to the chapter CONTINUE opens, a piece at a time (seam 118) ----
   A save in the finale: the page boots in chapter 1 with its button as early as ever, then builds the finale while it
   stands, stopping after every statement here (halfStress) with every file already landed that can: any name read before
   it has its value is an error of the page's. Pressed half way, CONTINUE goes there; New game still begins at chapter 1;
   and a title that finds the mark of one that never stood leaves the chapter alone. */
{
  const away = () => p.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load' });
  const plant = (mark) => p.evaluate((mark) => { localStorage.setItem('mz.encounters.checkpoint', JSON.stringify({ v: 2, ch: 'e5c5', stats: { sanity: 71, awareness: 44, wisdom: 33 }, inv: { gear: {}, bag: [] }, at: null, done: false, t: 1 })); if (mark) localStorage.setItem('mz.encounters.booting', mark); else localStorage.removeItem('mz.encounters.booting'); }, mark);
  const at = () => p.evaluate(() => ({ ch: window.__enc.worldState().ch, ...window.__enc.half(), btn: document.getElementById('startBtn').textContent.trim() }));
  const has = await p.evaluate(() => !!(window.__CHAPTERS__.e5c5 && window.__CHAPTERS__.e5c5.build.pieces)); out.theFinaleIsCut = has;
  if (has) {
    const before = errs.length; await away(); await plant(''); await p.addInitScript(() => { const go = () => { const B = ((window.__CHAPTERS__ || {}).e5c5 || {}).build, n = +sessionStorage.getItem('__break'); if (!(window.__enc && window.__enc.halfStress)) return setTimeout(go, 1);
      if (n && B && B.pieces) { const f = B.pieces; B.pieces = function* (c) { const g = f(c); for (let i = 0; i < n; i++) { g.next(); yield; } throw new Error('broken on purpose'); }; } window.__enc.halfStress(true); }; go(); });
    await p.goto(PAGE, { waitUntil: 'load' }); await p.waitForFunction(() => window.__enc && window.__enc.half().on, null, { timeout: 120000, polling: 20 }); const a = await at();
    await p.waitForFunction(() => !window.__enc.half().on, null, { timeout: 300000 }); const b2 = await at();
    out.titleTurnsToTheSave = a.on && a.btn === 'Continue' && b2.ch === 'e5c5' && b2.title && b2.n > 1500 && errs.length === before; if (!out.titleTurnsToTheSave) console.log('the title and the save:', JSON.stringify({ a, b2 }));
    await p.waitForFunction(() => window.__enc.half().mark === null, null, { timeout: 300000 }).catch(() => {}); out.markStruckOut = (await at()).mark === null;
    await away(); await plant('e5c5'); await boot(); const f = await at(); out.aTitleThatFellLeavesIt = f.ch === 'ch1' && !f.title && f.mark === null && f.btn === 'Continue';
    await away(); await plant(''); await p.goto(PAGE, { waitUntil: 'load' }); await p.waitForFunction(() => window.__enc && window.__enc.half().on && window.__enc.half().n > 40, null, { timeout: 120000, polling: 10 });
    await p.click('#newGameBtn'); await p.waitForTimeout(200); await p.click('#newYes'); await toPlay(p); out.newGameHalfWayBeginsAtOne = await p.evaluate(() => window.__enc.worldState().ch === 'ch1' && window.__enc.half().mark === null) && errs.length === before;
    /* (and a build that breaks half way is told, and built again whole, with nothing of the first left in the world) */
    await away(); await plant(''); await p.evaluate(() => sessionStorage.setItem('__break', '700')); const told = [], ear = (m) => { if (m.type() === 'error') told.push(m.text()); }; p.on('console', ear);
    await p.goto(PAGE, { waitUntil: 'load' }); await p.waitForFunction(() => window.__enc && window.__enc.half().title && !window.__enc.half().on, null, { timeout: 300000, polling: 50 });
    const w = await p.evaluate(() => { let n = 0; window.__enc.scene.traverse(o => { if (o.name === 'e5c5') n++; }); return { n, ch: window.__enc.worldState().ch, laid: window.__enc.half().n }; }); p.off('console', ear);
    out.aBuildThatBreaksIsBuiltWhole = w.n === 1 && w.ch === 'e5c5' && w.laid < 1500 && told.some(t => /built again whole/.test(t)) && errs.length === before; if (!out.aBuildThatBreaksIsBuiltWhole) console.log('a build that breaks:', JSON.stringify({ w, told }));
    await p.evaluate(() => sessionStorage.removeItem('__break')); await away();
  }
}

// --- 8. a save for a chapter this build no longer has ------------------------
""")
    t=rep(t,"const MUST = ['startSeenOnlyOnceItHears',","const MUST = ['theFinaleIsCut', 'titleTurnsToTheSave', 'markStruckOut', 'aTitleThatFellLeavesIt', 'newGameHalfWayBeginsAtOne', 'aBuildThatBreaksIsBuiltWhole', 'startSeenOnlyOnceItHears',")
    put('resumetest.mjs',t)
if os.path.exists(R+'chaptertest.mjs'):
    c=get('chaptertest.mjs')
    c=rep(c,"""console.log('errors:', errs.length ? errs : 'none');
""","""/* v35.0 (seam 118): the tool that cuts a build into pieces still cuts what it should and refuses what it must, and every chapter it is told to cut can be cut: the same text but for its places to stop */
{ const { CUT, cut, prove } = await import('./tools/pieces.mjs'); for (const m of prove()) errs.push('pieces: ' + m); const N = [];
  for (const [k, deep] of Object.entries(CUT)) { const f = files.find(q => q.split(/[\\\\/]/).pop() === k + '.js'); if (!f) { errs.push(`pieces: no chapter ${k}`); continue; } try { const t = readFileSync(join(chapDir, f), 'utf8'), r = cut(t, deep); if (r.stops < 100) errs.push(`pieces: ${k} has only ${r.stops} places to stop`); N.push(`${k} ${r.stops}`); } catch (e) { errs.push(`pieces: ${k}: ${e.message}`); } }
  console.log('builds that can be laid in pieces:', N.join(', ')); }

console.log('errors:', errs.length ? errs : 'none');
""")
    put('chaptertest.mjs',c)
if os.path.exists(R+'waystest.mjs'):
    w=get('waystest.mjs')
    w=rep(w,"if (typeof f === 'function') v.build = function (c) { if (window.__seed) window.__seed(77); return f.call(this, c); }; t[k] = v;","if (typeof f === 'function') { v.build = function (c) { if (window.__seed) window.__seed(77); return f.call(this, c); }; if (f.pieces) v.build.pieces = function* (c) { if (window.__seed) window.__seed(77); return yield* f.pieces.call(this, c); }; } t[k] = v;")
    put('waystest.mjs',w)
if os.path.exists(R+'docs/SEAMS.md'):
    d=get('docs/SEAMS.md')
    a="| `render.ownLamps` |"; i=d.index(a); j=d.index('\n',i)+1
    d=d[:j]+"| `build.pieces` (tools/pieces.mjs `CUT`) / `ctx.due` | v35.0 (25 Dec 2026; the wait measured, MAIN's \"the button comes first and the work after it\"; the 118th seam): A WORLD BUILT A PIECE AT A TIME. A chapter named in tools/pieces.mjs is cut as the site is built (its text in src/ is never touched; no line added): the same build with a place to stop before each statement, and inside the few functions named there. On the title, once, the engine turns to the chapter CONTINUE opens and builds it so, a hundredth of a second at a time, a rest whenever the page is touched (`saveSoon`, `halfTurn`); a press finishes what is left in one breath under goDark's black (`halfEnd`). While it is half built the engine's frame does nothing and NO FILE'S BYTES ARE HANDED OVER (`assetBytes`), so nothing of the chapter runs before its last line; every other ctx verb that answers later must hold its answer the same way (`halfHeld`: the engine's trees do not yet, so a chapter that plants them is not cut until they do). The title goes on sounding as it did (`musicCh`). A phone that falls over at it is let off the next time (`mz.encounters.booting`). Absent (every chapter not named), `build` is the function it always was. Proven by resumetest (stopping after every statement; New game half way; the mark) and by `node tools/pieces.mjs --prove`, run by chaptertest. `?opt=saveAhead:0` | the build is one breath, and the saved chapter waits for CONTINUE; e5c5 |\n"+d[j:]
    put('docs/SEAMS.md',d)
print('S2 laid')
