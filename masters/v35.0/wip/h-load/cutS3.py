# cutS3.py <tree> : THE TITLE GETS READY THE CHAPTER THAT CONTINUE OPENS, A PIECE AT A TIME (25 Dec 2026; in the place of S2: by MAIN's conditions: every road that is not CONTINUE as it was, nothing begun while a finger is down, never on a page with little to give). After Y, before T
from cutlib import *
s=get('src/main.js')
s=opt(s,'saveAhead')
# ---- 1. nothing a file brings is handed over while a world is half built
s=rep(s,"function assetBytes(name, lowPriority) {       // -> Promise<ArrayBuffer>\n","""/* v35.0 · THE HUNDRED-AND-EIGHTEENTH SEAM, A WORLD BUILT A PIECE AT A TIME (25 Dec 2026, H-LOAD; MAIN: "the button comes first and the work after it"). A chapter's build() is one breath of 1 to 6 seconds of a phone's time, and the page hears nothing meanwhile. For the
   chapters tools/pieces.mjs cuts (their list is there; the text in src/ is as it always was) `build.pieces` is the same build with a place to stop before each statement: on the title the engine builds with it the chapter CONTINUE will open, a hundredth of a second at a
   time, while he reads (saveSoon); CONTINUE finishes what is left in one breath, under goDark's black (halfEnd); any other road lets it go where it stands (titleBack). `half` is that build under way. While it is, the engine's frame does nothing (what it would read is half there; the title covers the world, and its words and
   windows are the page's own). THE CHAPTER'S FILES (its own three doors to them, CHCTX's: chapterBytes, loadImageTexture, faces.load; the engine's own requests are nobody's but the engine's) wait in `half.line` from the first of its pieces until a run is entered: nothing of the chapter runs before its last line is laid, as nothing could when
   the build was one breath; then they are handed over ONE AFTER ANOTHER, the page given back between them and no two read at a time (a hundred and more that had landed used to be read in one breath, a second and a quarter of a slow phone's title in which no finger was heard); all at once where somebody waits. A chapter that is not cut is built as ever */
/* (the finger, for whatever is done on the title: held down, or how long since it left. Nothing is begun there while one is down, nor for a moment after) */
const finger = { held: new Set(), at: -1e9 }, fingerBusy = (ms) => finger.held.size > 0 || performance.now() - finger.at < ms;
for (const t of ['pointerdown', 'pointerup', 'pointercancel', 'touchmove', 'wheel', 'keydown']) addEventListener(t, (e) => { finger.at = performance.now(); if (t === 'pointerdown' && e.pointerType !== 'mouse') finger.held.add(e.pointerId); else if (t === 'pointerup' || t === 'pointercancel') finger.held.delete(e.pointerId); }, { capture: true, passive: true });
addEventListener('blur', () => finger.held.clear());
/* NEVER ON A PAGE WITH LITTLE TO GIVE: a device that says it has under four gigabytes; a connection that asks for data to be spared; graphics that have been taken away once this visit; a battery at a fifth or less and not charging (no browser tells a page that its phone is saving power: this is the nearest a page can ask). The title is then exactly what it was */
const thrift = { low: navigator.deviceMemory < 4 || !!(navigator.connection && navigator.connection.saveData) || matchMedia('(prefers-reduced-data: reduce)').matches, lost: false, battery: false };
try { if (navigator.getBattery) navigator.getBattery().then(b => { const look = () => { thrift.battery = !b.charging && b.level <= 0.2; }; look(); b.addEventListener('levelchange', look); b.addEventListener('chargingchange', look); }, () => {}); } catch { /* not asked here */ }
const titleMay = () => !(thrift.low || thrift.lost || thrift.battery);
const half = { gen: null, t0: 0, hurry: false, line: [], pump: 0, run: 0, stop: null, named: null, had: null, again: 0, title: false, n: 0, most: 0, ms: 0, stress: false };
function chapterBytes(name, low) { const p = assetBytes(name, low, half.title ? half.stop.signal : undefined); return halfHeld(p); }
function halfHeld(p) {
  if (!half.title) return p;
  const run = half.run, on = (f) => (v) => half.run === run ? f(v) : new Promise(() => {});      // (let go: never told, so nothing of a world that is gone runs)
  const e = { go: null, there: false }, q = new Promise(r => { e.go = r; }).then(() => p).then(on(v => v), on(err => Promise.reject(err))); q.catch(() => {});
  half.line.push(e); const there = () => { e.there = true; halfGo(); }; p.then(there, there); return q;
}
/* (hands over the next that has landed; the one after it once what this one began is in the world) */
function halfGo() {
  if (half.gen || !half.line.length) return;
  if (half.hurry || state !== 'title') { for (const e of half.line.splice(0)) e.go(); return; }
  if (!half.pump) half.pump = setTimeout(halfPump, 0);
}
function halfPump() {
  half.pump = 0; if (half.gen || !half.line.length) return; if (half.hurry || state !== 'title') return halfGo();
  if (document.hidden || fingerBusy(260) || loadReading > 0) { half.pump = setTimeout(halfPump, document.hidden ? 400 : loadReading > 0 ? 12 : 60); return; }
  const i = half.line.findIndex(e => e.there); if (i < 0) return;      // (the next to land asks again)
  half.line.splice(i, 1)[0].go(); half.pump = setTimeout(halfPump, 0);
}
const halfDue = () => half.gen !== null && !half.hurry && (half.stress || performance.now() - half.t0 > 9);
function assetBytes(name, lowPriority, signal) {       // -> Promise<ArrayBuffer>
""")
s=rep(s,"      ? fetch(url, lowPriority ? { priority: 'low' } : {}).then(r => {\n","      ? fetch(url, signal ? { signal, ...(lowPriority ? { priority: 'low' } : {}) } : lowPriority ? { priority: 'low' } : {}).then(r => {\n")
s=rep(s,"  p.catch(() => { delete _assetCache[name]; });   // a failed fetch may retry\n","  p.catch(() => { if (_assetCache[name] === p) delete _assetCache[name]; });   // a failed fetch may retry\n")
s=rep(s,"           e => { r.err = String((e && e.message) || e); console.warn('[load] ' + name + ':', r.err); loadEnd(r); });","           e => { if (e && e.name === 'AbortError') { _assetSeen.delete(name); return loadEnd(r); }      // (let go on the title: no failure)\n                  r.err = String((e && e.message) || e); console.warn('[load] ' + name + ':', r.err); loadEnd(r); });")
s=rep(s,"let loadPending = 0, revealAt = 0, loadSeq = 0;","let loadPending = 0, loadReading = 0, revealAt = 0, loadSeq = 0;")
s=rep(s,"  loadPending++; loadSeq++;\n","  loadPending++; loadSeq++; if (kind !== 'fetch') loadReading++;\n")
s=rep(s,"  if (r.t1) return;\n  loadPending = Math.max(0, loadPending - 1);\n","  if (r.t1) return;\n  loadPending = Math.max(0, loadPending - 1); if (r.kind !== 'fetch') loadReading = Math.max(0, loadReading - 1);\n")
s=rep(s,"function loadImageTexture(name, mime = 'image/webp') {\n  return assetBytes(name, true)\n","function loadImageTexture(name, mime = 'image/webp', from = assetBytes) {\n  return from(name, true)\n")
s=rep(s,"  assetBytes, rescueTextures, redoShadows, loadImageTexture,\n","  assetBytes: chapterBytes, rescueTextures, redoShadows, loadImageTexture: (name, mime) => loadImageTexture(name, mime, chapterBytes),      // (seam 118: a chapter's files go through the title's line)\n  due: halfDue,                    // v35.0 (seam 118): is it time to stop for a moment: asked by a build in pieces, true only while the title builds one\n")
s=rep(s,"    load: (key) => { const go = (n) => assetBytes(key).then(","    load: (key) => { const go = (n) => chapterBytes(key).then(")
# ---- 2. the world changed in two halves: the old one out, the new one in
s=rep(s,"""function rebuildStage(next) {
  const ch = next || CH;
""","""function rebuildStage(next) { const ch = next || CH; stageOut(ch); return stageIn((PEOPLE.clear(), ch.build(CHCTX))); }
function stageOut(ch) {
""")
s=rep(s,"""  stage = (PEOPLE.clear(), ch.build(CHCTX));
  stageDirty = false;                // v22.3: built, not yet played (freshStage reads it)
""","""  if (ahead.stage === stage) { aheadDrop(); ahead.stage = null; } if (ahead.warm === stage) ahead.warm = null; if (pre.stage === stage) pre.stage = null;      // (held by nobody: 250 MB of a finale's shapes stayed in the page's memory by these three names)
}
function stageIn(made) {
  stage = made;
  stageDirty = false;                // v22.3: built, not yet played (freshStage reads it)
""")
s=rep(s,"""function setChapter(key) {
  if (!chapterExists(key)) return false;
""","""/* (seam 118) a piece laid, and the page given back. A finger or a mouse on the page: a rest first, so that what it asked for is drawn */
function halfTurn() {
  if (!half.gen) return; if (document.hidden) { setTimeout(halfTurn, 200); return; } if (!half.stress && fingerBusy(260)) { setTimeout(halfTurn, 60); return; }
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
/* THE CHAPTER CONTINUE OPENS IS GOT READY WHILE THE TITLE STANDS. The page boots in chapter 1, as ever; once everything of that title has landed and stands, and only where the saved chapter's build is cut, the title turns to that chapter.
   EVERY OTHER ROAD IS WHAT IT WAS. Chapter 1's world is not taken down meanwhile: it is set aside whole, out of the scene (worldAside). The question before a new game and the list of chapters, as they open, let the other chapter go where it stands, half built or on the chip, and lay chapter 1 back as it was (titleBack): what is pressed
   there starts from the very page it always started from. As a run is entered by CONTINUE chapter 1 is let go of (asideGo), as it would have been.
   NEVER A WAY TO BE LOCKED OUT: a phone that cannot stand in that chapter at all would fall over at the title, before there was anything to press. So the chapter is written down as this begins and struck out once the title stands calm, turns back or a run is entered (bootStood);
   a title that finds the mark of one that never got that far leaves the chapter to CONTINUE, as before. `?opt=saveAhead:0` for the old way */
const BOOT_KEY = 'mz.encounters.booting'; const bootStood = () => { try { localStorage.removeItem(BOOT_KEY); } catch { /* storage blocked: nothing was written either */ } };
const aside = { key: '', stage: null, top: null, culls: null, inst: null, ward: null, ahead: null }, shown = (id) => { const o = $(id); return !!o && !o.classList.contains('hide'); };
function worldAside() {
  if (ghost.parent) ghost.parent.remove(ghost); sphereCullAll(true);
  aside.stage = stage; aside.top = BOOT_TOP.filter(o => o.parent === scene); aside.culls = [...sphereCull]; aside.inst = [...instCull];
  aside.ahead = { ...ahead }; Object.assign(ahead, { stage: null, made: new Map(), list: [], i: 0, rt: null, landed: -1, bodies: false, warm: null });      // (and the programs already asked for its sake stay asked for)
  for (const o of aside.top) scene.remove(o); sphereCull.clear(); instCull.clear();
}
/* (in again, as it stood) */
function worldBack() { const A = { ...aside }; aside.stage = null; aheadDrop(); clearTimeout(ahead.timer); Object.assign(ahead, A.ahead, { timer: setTimeout(aheadRun, 80) }); for (const o of A.top) scene.add(o); for (const r of A.culls) sphereCull.add(r); for (const m of A.inst) instCull.add(m); return A.stage; }
/* (a run has been entered in the other chapter: chapter 1 goes as it goes whenever it is left) */
function asideGo() { if (!aside.stage) return; const now = { ...ahead }; Object.assign(ahead, { made: new Map(), rt: null }); const s = worldBack(); aheadDrop(); clearTimeout(ahead.timer); Object.assign(ahead, now, { timer: setTimeout(aheadRun, 80) }); sphereCullAll(true); s.dispose(); for (const im of instCull) if (!inScene(im)) instCull.delete(im); for (const r of sphereCull) if (!inScene(r)) sphereCull.delete(r); ownLamps(CH); }
function titleBack() {
  if (!aside.stage || state !== 'title') return; const w = aside.ward, key = aside.key; bootStood(); half.title = false; half.run++; half.line.length = 0; half.stop.abort(); setChapter(key, 'back'); Object.assign(ward, w); clearTimeout(half.again); half.again = setTimeout(saveSoon, 4000);
}
let saveCalm = 0;
function saveSoon() {
  clearTimeout(half.again); if (CH_ASKED || !OPT.saveAhead || state !== 'title' || half.gen || half.title || stageDirty || !titleMay()) return; const again = (ms) => { saveCalm = 0; half.again = setTimeout(saveSoon, ms); };
  const s = loadCheckpoint(), c = s && s.ch !== CH_KEY && chapterExists(s.ch) ? window.__CHAPTERS__[s.ch] : null; if (!c || c.preview || !c.build.pieces) return;
  if (document.hidden || shown('newConfirm') || shown('chapters')) return again(1500);
  if (loadPending > 0 || fingerBusy(600) || !(handsReady && ghostReady && stage.ready())) return again(250); if (++saveCalm < 3) { half.again = setTimeout(saveSoon, 150); return; }      // (what the title itself waits for comes first, all of it)
  try { const fell = localStorage.getItem(BOOT_KEY); if (fell !== null) { localStorage.removeItem(BOOT_KEY); if (fell === s.ch) return; } localStorage.setItem(BOOT_KEY, s.ch); } catch { return; }
  aside.key = CH_KEY; aside.ward = { ...ward }; half.title = true; half.stop = new AbortController(); setChapter(s.ch, 'pieces');
  let calm = 0; const look = () => { if (!half.title) return; calm = document.hidden || half.gen || half.line.length || loadPending > 0 || !stage.ready() ? 0 : calm + 1; if (calm >= 3 || state !== 'title') bootStood(); else setTimeout(look, 1000); }; setTimeout(look, 2000);
}
function setChapter(key, how = '') {      // (seam 118: `how`: 'pieces', built a piece at a time with the world that stands set aside; 'back', the one set aside laid in again)
  if (aside.stage && how !== 'back' && key !== CH_KEY) titleBack(); if (half.gen && how !== 'back') halfEnd();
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
  if (how === 'pieces') { warmDrop(); picsLeave(); worldAside(); ownLamps(CH); PEOPLE.clear(); half.named = named; half.had = new Set(scene.children); half.n = half.most = half.ms = 0; half.gen = CH.build.pieces(CHCTX); setTimeout(halfTurn, 0); return true; }
  if (how === 'back') {
    if (half.gen) { const had = half.had; half.gen = half.named = half.had = null; for (const o of scene.children.slice()) if (!had.has(o)) scene.remove(o); sphereCullAll(true); sphereCull.clear(); instCull.clear(); warmDrop(); picsLeave(); ownLamps(CH); }      // (let go where it stands: nothing of it was ever drawn or sent to the chip, and no file of it is read any more)
    else stageOut(CH);                                       // (what it holds on the chip given back)
    PEOPLE.clear(); stageIn(worldBack()); named(); return true;
  }
  rebuildStage(CH); named();
  return true;
}
""")
s=rep(s,"  zavPrefetched = false;\n  zavPrefetch();\n","  if (!how) { zavPrefetched = false; zavPrefetch(); }      // (not on a title that turns: a renderer of its own, four tenths of a second of a slow phone's; its curtain does it)\n")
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
s=rep(s,"showNewConfirm(false); if (CH_KEY === BOOT_CH) return newGame();","showNewConfirm(false); titleBack(); if (CH_KEY === BOOT_CH) return newGame();")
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
  titleBack();
""")
s=rep(s,"""function enterWorld(place, opts = {}) {
""","""function enterWorld(place, opts = {}) {
  clearTimeout(half.again); if (half.title) { half.title = false; bootStood(); half.hurry = true; halfGo(); half.hurry = false; } asideGo();      // (a run is entered: the phone stood, and chapter 1, set aside, is let go of)
""")
s=rep(s,"function showNewConfirm(on) { ui.newConfirm?.classList.toggle('hide', !on); }","function showNewConfirm(on) { ui.newConfirm?.classList.toggle('hide', !on); if (on && aside.stage) painted().then(titleBack); }      // (seam 118: the question drawn, then the title turned back to chapter 1: the answer starts from there)")
s=rep(s,"function openChapters() {\n","function openChapters() {\n  if (aside.stage && state === 'title') painted().then(titleBack);      // (seam 118: the list drawn, then the title turned back to chapter 1: every chapter is entered from there, as ever)\n")
s=rep(s,"let stage = (PEOPLE.clear(), CH.build(CHCTX));         // reassigned by rebuildStage(), below\n","const BOOT_TOP = scene.children.slice();      // (the engine's own at the scene's top; made what the first world lays there, just below: worldAside)\nlet stage = (PEOPLE.clear(), CH.build(CHCTX));         // reassigned by rebuildStage(), below\n{ const own = new Set(BOOT_TOP.splice(0)); BOOT_TOP.push(...scene.children.filter(o => !own.has(o))); }\n")
s=rep(s,"canvas.addEventListener('webglcontextlost', () => { CANV.lost = true; ctxGuard(); }, false);","canvas.addEventListener('webglcontextlost', () => { CANV.lost = true; thrift.lost = true; ctxGuard(); }, false);")
s=rep(s,"setTimeout(aheadRun, 80);      // v34.0: and the title is up\n","setTimeout(aheadRun, 80);      // v34.0: and the title is up\nhalf.again = setTimeout(saveSoon, 400);     // v35.0 (seam 118): and turns to the chapter CONTINUE will open, once all of this one has landed\n")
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
    /* (the question before a new game lets it go, laid whole, and chapter 1 stands again as it booted: the same things at the scene's top, the same meshes in it, the same count of lamps) */
    const top = () => p.evaluate(() => { const S = window.__enc.scene, L = []; let n = 0, l = 0; S.traverse(o => { if (o.isMesh) n++; if (o.isLight) l++; }); for (const o of S.children) L.push(o.type + ':' + (o.name || '') + ':' + o.children.length); return JSON.stringify([L.sort(), n, l]); });
    await p.click('#newGameBtn'); await p.waitForFunction(() => window.__enc.worldState().ch === 'ch1', null, { timeout: 60000 }); const back = await top(); out.theQuestionTurnsItBack = (await at()).title === false && (await at()).mark === null && errs.length === before;
    out.whatIsLetGoIsNoLoad = await p.waitForFunction(() => window.__enc.loads().pending === 0, null, { timeout: 4000 }).then(() => true, () => false);
    /* (let go again half way, with its files on their way; and then CONTINUE after all: all of it is asked for again, and he stands there) */
    await away(); await plant(''); await p.goto(PAGE, { waitUntil: 'load' }); await p.waitForFunction(() => window.__enc && window.__enc.half().on && window.__enc.half().n > 300, null, { timeout: 120000, polling: 10 });
    await p.click('#newGameBtn'); await p.waitForFunction(() => window.__enc.worldState().ch === 'ch1' && !window.__enc.half().on, null, { timeout: 60000 }); await p.click('#newNo'); await p.click('#startBtn'); await toPlay(p); out.aNoThenContinueStillEnters = await p.evaluate(() => { const E = window.__enc, L = E.loads(); return E.worldState().ch === 'e5c5' && E.stage.ready() && L.log.every(r => !r.err) && !!L.log.length; }) && errs.length === before;
    await away(); await plant('e5c5'); await boot(); await p.waitForFunction(() => { const L = window.__enc.loads(); return L.pending === 0 && window.__enc.stage.ready(); }, null, { timeout: 120000 }); await p.waitForTimeout(1500); const f = await at(); out.aTitleThatFellLeavesIt = f.ch === 'ch1' && !f.title && f.mark === null && f.btn === 'Continue';
    out.chapterOneLaidBackWhole = await top() === back; if (!out.chapterOneLaidBackWhole) console.log('chapter 1 as it boots:', await top(), 'laid back:', back);
    /* (never on a page with little to give; and nothing goes on while a finger is held down) */
    { const c = await b.newContext(), q = await c.newPage(); await q.addInitScript(() => { Object.defineProperty(navigator, 'deviceMemory', { configurable: true, get: () => 2 }); localStorage.setItem('mz.encounters.checkpoint', JSON.stringify({ v: 2, ch: 'e5c5', stats: { sanity: 71, awareness: 44, wisdom: 33 }, inv: { gear: {}, bag: [] }, at: null, done: false, t: 1 })); }); await q.goto(PAGE, { waitUntil: 'load' });
      await q.waitForFunction(() => window.__enc && window.__enc.loads().pending === 0 && window.__enc.stage.ready(), null, { timeout: 120000 }); await q.waitForTimeout(4000); out.aPoorPageIsLeftAlone = await q.evaluate(() => { const E = window.__enc, H = E.half(); return !H.title && H.n === 0 && H.mark === null && (!E.warm || E.warm().runs === 0); }); await c.close(); }
    { const c = await b.newContext(), q = await c.newPage(); await q.addInitScript(() => localStorage.setItem('mz.encounters.checkpoint', JSON.stringify({ v: 2, ch: 'e5c5', stats: { sanity: 71, awareness: 44, wisdom: 33 }, inv: { gear: {}, bag: [] }, at: null, done: false, t: 1 }))); await q.goto(PAGE, { waitUntil: 'load' });
      await q.waitForFunction(() => window.__enc && window.__enc.half().on && window.__enc.half().n > 3, null, { timeout: 120000, polling: 5 }); const held = await q.evaluate(async () => { const E = window.__enc, w = (ms) => new Promise(r => setTimeout(r, ms)), say = (t) => window.dispatchEvent(new PointerEvent(t, { pointerType: 'touch', pointerId: 7, bubbles: true })); say('pointerdown'); await w(60); const a = E.half().n; await w(1500); const z = E.half().n; say('pointerup'); await w(1500); return [a, z, E.half().n, E.half().on]; });
      out.nothingUnderAFinger = held[0] === held[1] && (held[2] > held[1] || !held[3]); if (!out.nothingUnderAFinger) console.log('a finger held down:', JSON.stringify(held)); await c.close(); }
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
    t=rep(t,"const MUST = ['startSeenOnlyOnceItHears',","const MUST = ['theFinaleIsCut', 'titleTurnsToTheSave', 'markStruckOut', 'aTitleThatFellLeavesIt', 'theQuestionTurnsItBack', 'whatIsLetGoIsNoLoad', 'aNoThenContinueStillEnters', 'chapterOneLaidBackWhole', 'aPoorPageIsLeftAlone', 'nothingUnderAFinger', 'newGameHalfWayBeginsAtOne', 'aBuildThatBreaksIsBuiltWhole', 'startSeenOnlyOnceItHears',")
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
    d=d[:j]+"| `build.pieces` (tools/pieces.mjs `CUT`) / `ctx.due` | v35.0 (25 Dec 2026; the wait measured, MAIN's \"the button comes first and the work after it\"; the 118th seam): A WORLD BUILT A PIECE AT A TIME, ON THE TITLE, FOR CONTINUE ALONE. A chapter named in tools/pieces.mjs is cut as the site is built (its text in src/ is never touched; no line added): the same build with a place to stop before each statement, and inside the few functions named there. Once everything of the title has landed and stands, the engine sets chapter 1's world aside whole and builds the chapter CONTINUE opens, a hundredth of a second at a time, nothing begun while a finger is down (`saveSoon`, `halfTurn`); CONTINUE finishes what is left in one breath under goDark's black (`halfEnd`). The chapter's files (`ctx.assetBytes`, `ctx.loadImageTexture`, `ctx.faces.load`) are handed over after its last line, one read at a time (`halfHeld`, `halfPump`); every other ctx verb that answers later must hold its answer the same way (`ctx.plantTrees` does not yet, so a chapter that plants trees is not cut until it does). THE QUESTION BEFORE A NEW GAME AND THE LIST OF CHAPTERS TURN THE TITLE BACK as they open (`titleBack`): what was begun is let go, its downloads stopped, what it holds on the chip given back, chapter 1's world laid in again as it stood. The title goes on sounding as it did (`musicCh`). Never on a page with little to give (`titleMay`: under 4 GB, data to be spared, a battery at a fifth, the graphics lost once); a phone that falls over at it is let off the next time (`mz.encounters.booting`). Absent (every chapter not named), `build` is the function it always was. Proven by resumetest (stopping after every statement; the question, the list, a new game half way; a finger held down; a poor page; the mark) and by `node tools/pieces.mjs --prove`, run by chaptertest. `?opt=saveAhead:0` | the build is one breath, and the saved chapter waits for CONTINUE; e5c5 |\n"+d[j:]
    put('docs/SEAMS.md',d)
print('S3 laid')
