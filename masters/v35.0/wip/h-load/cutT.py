# cutT.py <tree> : THE TITLE DOES THE CURTAIN'S WORK WHILE HE READS IT (after D, P and S)
from cutlib import *
s=get('src/main.js')

# ---- 1. the pre-roll can be cut short and gone on with, and its time limit counts only while somebody waits
s=rep(s,"const pre = { on: false, n: 0, all: 0, same: 0, ms: 0, capped: false, runs: 0, intro: false };\n","const pre = { on: false, n: 0, all: 0, same: 0, ms: 0, capped: false, runs: 0, intro: false, it: null, cut: false, stage: null, wait: 0, of: 0 };\n")
a=s.index("async function prerollRun() {\n"); b=s.index("const grade = { src: null, decl: null,",a); old=s[a:b]
assert old.count("prerollSettle()")==1 and old.count("PREROLL_CAP")==1 and old.count("prSeen.clear()")==2
new="""/* (v34.0: `R`, whose run this is, warmWorld's. On the title nobody waits: every shot is drawn, a rest between two of them, and no limit; under a curtain the limit is of the time he has waited. Cut short because he pressed START, or picked another chapter
   (prerollHold: the world put back that instant, before anything else is laid on it), it goes on under the curtain from the shot it stood at: the stage is told how many are drawn (`from`), and may write how many there are (`of`) for the loading line) */
function prerollHold() { const it = pre.it; if (!it) return; pre.it = null; pre.cut = true; try { it.return(); } catch (err) { console.warn('preroll', err); } pre.on = false; }
async function prerollRun(R = null) {
  if (!pre.cut || pre.stage !== stage) { pre.n = 0; pre.all = 0; pre.same = 0; pre.ms = 0; pre.wait = 0; pre.of = 0; pre.capped = false; pre.cut = false; prSeen.clear(); }
  const mine = pre.stage = stage; if (!OPT.preroll || !stage || typeof stage.preroll !== 'function') return;
  do {
    const info = { intro: pre.intro, from: pre.cut ? pre.n : 0, of: 0 }; pre.cut = false;
    let it = null; try { it = mine.preroll(info); } catch (err) { console.warn('preroll', err); return; }
    if (!it || typeof it.next !== 'function') return;
    let tB = performance.now(), tS = tB;      // (tB: the last time the page was given back: left out one after another, the steps would hold it)
    pre.it = it; pre.on = true; pre.runs++;
    try {
      for (;;) {
        let r = null; try { r = it.next(); } catch (err) { console.warn('preroll', err); break; }
        if (!r || r.done) break; pre.of = info.of | 0;
        let drawn = true; try { drawn = prerollDraw(r.value === 'all'); } catch (err) { console.warn('preroll: a shot could not be drawn', err); }
        pre.n++; if (r.value === 'all') { pre.all++; if (!drawn) pre.same++; }
        if (drawn) { await prerollSettle(); tB = performance.now(); }
        else if (performance.now() - tB > 50) { await new Promise(res => setTimeout(res, 0)); tB = performance.now(); }
        if (R && !R.hurry) { warmAt(R, 0.5 + 0.5 * prerollK()); await warmRest(R, true); }
        const now = performance.now(); pre.ms += now - tS; if (!R || R.hurry) pre.wait += now - tS; tS = now; if (R) warmAt(R, 0.5 + 0.5 * prerollK());
        if (pre.it !== it) break;                       // (held, while the page had its turn: its world is back already)
        if (pre.wait > PREROLL_CAP) { pre.capped = true; break; }
      }
    } finally {
      if (pre.it === it) { pre.it = null; try { if (typeof it.return === 'function') it.return(); } catch (err) { console.warn('preroll', err); } pre.on = false; }
    }
  } while (pre.cut && stage === mine && !(R && R.dead));
  if (!pre.cut) prSeen.clear();
}
const prerollK = () => pre.capped ? 1 : Math.max(Math.min(1, pre.wait / PREROLL_CAP), pre.of > 0 ? Math.min(1, pre.n / pre.of) : 1 - Math.exp(-pre.n / 24));
"""
s=s[:a]+new+s[b:]

# ---- 2. a warm draw of some things only
s=rep(s,"function warmGeometry(r, root, cam, tiny = false, shadows = false) {\n","function warmGeometry(r, root, cam, tiny = false, shadows = false, only = null) {      // (v34.0: `only`, a Set: nothing else is drawn, by its layers, as the engine's own culling does it)\n")
s=rep(s,"""  const sm = r.shadowMap, smAuto = sm.autoUpdate, smNeed = sm.needsUpdate, clr = r.autoClear;
  try {
    walk(root, false);
""","""  const sm = r.shadowMap, smAuto = sm.autoUpdate, smNeed = sm.needsUpdate, clr = r.autoClear, masks = [];
  try {
    walk(root, false);
    if (only) root.traverse(o => { if ((o.isMesh || o.isPoints || o.isLine || o.isSprite) && !only.has(o) && o.layers.mask) { masks.push(o, o.layers.mask); o.layers.mask = 0; } });
""")
s=rep(s,"""    if (tiny) r.setScissorTest(false);
    for (const o of flips) o.visible = !o.visible;
""","""    if (tiny) r.setScissorTest(false);
    for (let i = 0; i < masks.length; i += 2) masks[i].layers.mask = masks[i + 1];
    for (const o of flips) o.visible = !o.visible;
""")

# ---- 3. the light states, a rest between two of them
s=rep(s,"function warmLightStates() {\n  if (!OPT.lightWarm) return;\n","async function warmLightStates(R) {\n  R.sigs.add(lightSig());\n  if (!OPT.lightWarm) return;\n")
s=rep(s,"""  const sig = () => lightCounts().join(',') + (ghostMats.length && ghostMats[0].transparent ? 't' : 'o');
  const done = new Set([sig()]);             // the state the main compile just covered
""","""  const sig = lightSig;
  const done = R.sigs;                       // the state the main compile just covered (v34.0: and every one after it, kept with the warm: warmHolds)
""")
s=rep(s,"""      for (const m of ghostMats) m.needsUpdate = true;   // re-picks the variant for her real transparency
    }
  }
}
""","""      for (const m of ghostMats) m.needsUpdate = true;   // re-picks the variant for her real transparency
    }
    await warmRest(R); if (R.dead) return;
  }
}
/* (the light a frame is drawn in, as the programs know it: how many lights of each kind, and whether she is see-through) */
function lightSig() { return lightCounts().join(',') + (ghostMats.length && ghostMats[0].transparent ? 't' : 'o'); }
""")

# ---- 4. everything new for ahead: all that is left asked for at once, whether or not the bodies were listed
s=rep(s,"function aheadAll() { if (!OPT.askAhead || ahead.warm === stage || ahead.stage !== stage || ahead.bodies) return; ahead.bodies = true; aheadLook(); aheadStep(1e9); }\n","function aheadAll(ms = 1e9) { if (!OPT.askAhead || ahead.warm === stage || ahead.stage !== stage) return false; if (!ahead.bodies) { ahead.bodies = true; aheadLook(); } if (ms > 0) aheadStep(ms); return ahead.i < ahead.list.length; }\n")

# ---- 5. the warm itself
s=rep(s,"async function warmWorld(items) {\n  const cap = ","""/* v34.0 · THE TITLE DOES THE CURTAIN'S WORK (24 Dec 2026; the wait between START and the finale's first picture measured part by part). All of it, every picture sent to the graphics chip, every program made, every thing drawn once, every shot of the opening film,
   was begun when START was pressed, however long the title had stood there with nothing to do. It is begun on the title now, once everything that stands there has landed and is dressed: the very same steps, in the same order, a few milliseconds at a time with
   the page given back between them, and none at all for a moment after a finger or a mouse has touched the page, so the title still answers. What the curtain draws in one breath is drawn here a few things at a time first. START takes the work up where it
   stands and does what is left at full speed; if nothing is left, the world is only looked over (warmHolds), two frames are drawn under the cover as ever, and the film begins. The same looking over spares the card after a film its second warm where nothing
   is new. One warm at a time: `warm.run` is the one under way (`hurry`: somebody waits), `warm.done` what the last whole one made ready. Picking another chapter lets it go at once (warmDrop). `?opt=titleWarm:0` leaves it all to the curtain */
const warm = { run: null, done: null, timer: 0, calm: 0, asked: null, touch: 0, runs: 0, held: 0 };
const _wch = typeof MessageChannel === 'function' ? new MessageChannel() : null, _wq = []; if (_wch) _wch.port1.onmessage = () => { const f = _wq.shift(); if (f) f(); };
const pageTurn = (f) => { if (_wch) { _wq.push(f); _wch.port2.postMessage(0); } else setTimeout(f, 0); };
/* (gives the page back once a slice is spent; `now`: whatever is spent) */
function warmRest(R, now = false) {
  if (!now && performance.now() - R.t < (R.hurry ? 90 : 28)) return null;
  return new Promise(res => { const go = () => { if (R.hurry || R.dead) { R.t = performance.now(); return res(); }
    if (document.hidden || performance.now() - warm.touch < 350) return setTimeout(go, 120); R.t = performance.now(); res(); };
    if (R.hurry) pageTurn(go); else setTimeout(go, 8); });
}
const warmAt = (R, k) => { if (k > R.k) R.k = k; };
const warmDrawn = (o) => (o.isMesh || o.isPoints || o.isLine || o.isSprite) && !!o.material;
function warmLookOf(o) { let h = 11; const a = o.material; if (Array.isArray(a)) { for (const m of a) if (m) h = Math.imul(h, 31) + prerollLook(o, m) | 0; } else h = prerollLook(o, a); return h; }
const warmKey = (items) => items.join(',') + '|' + lightMemRead().join(' ');
/* is all that stands now what the last whole warm made ready: the same world, nothing landed since, the light one it was warmed in, and not a thing in it that is new or looks otherwise */
function warmHolds(items) {
  const D = warm.done; if (!OPT.titleWarm || !D || D.stage !== stage || D.seq !== loadSeq || D.key !== warmKey(items) || !D.sigs.has(lightSig()) || (pre.intro && !D.film)) return false;      // (`film`: its shots drawn too; one made for a Continue has not drawn them)
  let n = 0; for (const root of [scene, vmScene]) root.traverse(o => { if (warmDrawn(o) && D.seen.get(o) !== warmLookOf(o)) n++; });
  D.fresh = n; return n === 0;
}
function warmBegin(items, hurry) {
  const W = warm.run; if (W && !W.dead && W.stage === stage) { if (hurry) W.hurry = true; return W.promise; }
  const R = warm.run = { stage, hurry, dead: false, seq: loadSeq, key: warmKey(items), t: performance.now(), k: 0, sigs: new Set(), promise: null }; warm.runs++;
  R.promise = warmWorld(items, R).catch(err => { console.warn('warm', err); return !R.dead; }).then(ok => { if (warm.run === R) warm.run = null; if (ok === false || R.dead) return false;
    const seen = new WeakMap(); for (const root of [scene, vmScene]) root.traverse(o => { if (warmDrawn(o)) seen.set(o, warmLookOf(o)); });
    warm.done = { stage, seq: R.seq, key: R.key, sigs: R.sigs, film: !!R.film, seen, fresh: 0 }; return true; });
  return R.promise;
}
/* (another world is coming: the one under way lets go, with nothing left as it had staged it) */
function warmDrop() { prerollHold(); if (warm.run) { warm.run.dead = true; warm.run = null; } warm.done = null; warm.calm = 0; sndPre.buf = Object.create(null); sndPre.want = null; }
/* two frames drawn under the cover: the first draw of everything (shadow maps, the render lists) happens here and not in the first visible frame */
function warmFrames() { forceDraw = 3; return Promise.race([new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))), new Promise(r => setTimeout(r, 3000))]); }      // (v15: forced: drawn although covered, that is what they are for)
/* does START on the title as it stands lead to the opening film: resumeRun's own rule */
function titleFilm() { if (typeof CH.intro !== 'function') return false; const s = loadCheckpoint(); return !s || (s.ch === CH_KEY && !(s.at && ['x', 'y', 'z'].every(k => Number.isFinite(s.at[k])))); }
for (const t of ['pointerdown', 'touchmove', 'wheel', 'keydown']) addEventListener(t, () => { warm.touch = performance.now(); }, { capture: true, passive: true });
function titleWork() {
  clearTimeout(warm.timer); warm.timer = 0;
  if (!OPT.titleWarm || state !== 'title' || !stage || warm.run || stageDirty) return;      // (a world that has been played is warm)
  const again = (ms) => { warm.timer = setTimeout(titleWork, ms); };
  if (document.hidden) return again(1000);
  if (loadPending > 0) { warm.calm = 0; return again(200); }
  const items = curtainItems();
  if (titleFilm()) sndAhead();
  if (warm.asked !== stage) { warm.asked = stage; try { zavInit(); zavLoad(); } catch {} for (const id of items) { try { ivModel(id); itemArtGet(id); } catch {} } return again(150); }      // (what the curtain asks for besides the world's own, once that has landed)
  if (zav.loading || !items.every(id => iv.state[id] === 'ready' || iv.state[id] === 'none') || !(handsReady && ghostReady && stage.ready())) { warm.calm = 0; return again(200); }
  if (aheadAll(0)) return again(60);                    // (the programs, the bodies' too, asked for a few at a time: aheadRun)
  if (++warm.calm < 2) return again(180);
  if (warmHolds(items)) return;
  const film = titleFilm(); if (film) pre.intro = true; try { shadowCasterSync(); } catch {}
  const mine = warmBegin(items, false); mine.then(ok => { if (state === 'title') pre.intro = false; if (!ok) return titleWork(); try { picsFree(); } catch {} if (OPT.askAhead) { ahead.warm = stage; aheadDrop(); progSeen = -1; } if (state === 'title') { assetsRelease(); again(1000); } });
}
/* (whoever asks for a warm with nobody's run to join, a scene's change or a graphics context given back: at full speed) */
async function warmWorld(items, R = { stage, hurry: true, dead: false, t: performance.now(), k: 0, sigs: new Set() }) {
  const cap = """)
s=rep(s,"""  try { up(renderer, scene); up(renderer, vmScene); } catch {}
  /* v14.16: compileAsync only where""","""  /* the pictures, one at a time; and, on the title, what the draws below do in one breath a little at a time first: a few things' programs, then a few things drawn once. Left out: a thing that draws a picture of its own as it is drawn (a mirror) */
  { const tex = new Set(); for (const root of [scene, vmScene]) root.traverse(o => { for (const m of o.material ? [].concat(o.material) : []) for (const k in m) { const v = m[k]; if (v && v.isTexture) tex.add(v); } });
    let i = 0; for (const t of tex) { try { renderer.initTexture(t); } catch { /* one bad texture must not stop the rest */ } warmAt(R, 0.2 * ++i / tex.size); await warmRest(R); if (R.dead) return false; } }
  if (!R.hurry) {
    const L = []; scene.traverse(o => { if (warmDrawn(o) && !hasOwn(o, 'onBeforeRender')) L.push(o); });
    for (let i = 0; i < L.length && !R.hurry; i += 40) { const some = L.slice(i, i + 40); try { renderer.compile({ traverse(f) { for (const o of some) f(o); }, traverseVisible() {} }, camera, scene); } catch {} warmAt(R, 0.2 + 0.05 * i / L.length); await warmRest(R); if (R.dead) return false; }
    for (let q = 0; q < 200 && !R.hurry && !renderer.info.programs.every(P => P.isReady()); q++) { await warmRest(R, true); if (R.dead) return false; }
    for (let i = 0; i < L.length && !R.hurry; i += 40) { warmGeometry(renderer, scene, camera, OPT.warmTiny, true, new Set(L.slice(i, i + 40))); warmAt(R, 0.25 + 0.1 * i / L.length); await warmRest(R); if (R.dead) return false; }
  }
  /* v14.16: compileAsync only where""")
s=rep(s,"""    else { renderer.compile(scene, camera); renderer.compile(vmScene, vmCam); }
  } catch {}
  /* v27.0 (R51, Chad, 18 Nov 2026:""","""    else { renderer.compile(scene, camera); renderer.compile(vmScene, vmCam); }
  } catch {}
  warmAt(R, 0.26); await warmRest(R); if (R.dead) return false;
  /* v27.0 (R51, Chad, 18 Nov 2026:""")
s=rep(s,"""    if (pend) await cap(pend, 15000);
    tgt.dispose();
  } catch {}
""","""    if (pend) await cap(pend, 15000);
    tgt.dispose();
  } catch {}
  warmAt(R, 0.32); await warmRest(R); if (R.dead) return false;
""")
s=rep(s,"""  try { focusWarm(); } catch {}
  try { smearWarm(); } catch {}                 // (and the films' motion blur, for the same chapters)
  try { warmLightStates(); } catch {}           // v15: the light counts play will reach, compiled now
""","""  warmAt(R, 0.34); await warmRest(R); if (R.dead) return false;
  try { focusWarm(); } catch {}
  try { smearWarm(); } catch {}                 // (and the films' motion blur, for the same chapters)
  warmAt(R, 0.4); await warmRest(R); if (R.dead) return false;
  try { await warmLightStates(R); } catch {}    // v15: the light counts play will reach, compiled now
  if (R.dead) return false;
""")
s=rep(s,"""  warmGeometry(renderer, scene, camera, OPT.warmTiny, true);
  warmGeometry(renderer, vmScene, vmCam, OPT.warmTiny);
  redoShadows();                             // v15: and true again on the covered frames below
  try { zavWarm(); } catch {}
""","""  warmGeometry(renderer, scene, camera, OPT.warmTiny, true);
  warmGeometry(renderer, vmScene, vmCam, OPT.warmTiny);
  redoShadows();                             // v15: and true again on the covered frames below
  warmAt(R, 0.47); await warmRest(R); if (R.dead) return false;
  try { zavWarm(); } catch {}
""")
s=rep(s,"""    try { up(iv.r, iv.models[id]); ivRender(id, 64, 64, 0.6, 0.3, 1); } catch {}
  }
""","""    try { up(iv.r, iv.models[id]); ivRender(id, 64, 64, 0.6, 0.3, 1); } catch {}
    await warmRest(R); if (R.dead) return false;
  }
  warmAt(R, 0.5);
""")
s=rep(s,"  try { await prerollRun(); } catch (err) { console.warn('preroll', err); }\n","  try { await prerollRun(R); } catch (err) { console.warn('preroll', err); }\n  if (R.dead) return false; R.film = pre.intro;\n")
s=rep(s,"""  // two frames drawn under the cover: the first draw of everything (shadow
  // maps, the render lists) happens here and not in the first visible frame
  forceDraw = 3;                             // v15: drawn although covered — that is what they are for
  await cap(new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r))), 3000);
}
""","""  warmAt(R, 1); if (R.hurry) await warmFrames();
  return true;
}
""")

# ---- 6. the curtain takes it up
s=rep(s,"""  let packsIn = false;
  aheadRun();                                           //""","""  let packsIn = false;
  if (warm.run) warm.run.hurry = true;                  // (v34.0: the title's work, under way: somebody waits for it now)
  aheadRun();                                           //""")
s=rep(s,"""      if (warmedAt >= 0 && loadSeq === warmedAt) return lift();   // warmed, and nothing new since
      warming = true;
      try { shadowCasterSync(); } catch {}          // v15: before the programs are compiled
      warmWorld(items).then(() => { try { picsFree(); } catch {} warming = false;""","""      if (warmedAt >= 0 && loadSeq === warmedAt) return lift();   // warmed, and nothing new since
      warming = true;
      try { shadowCasterSync(); } catch {}          // v15: before the programs are compiled
      const held = !warm.run && warmHolds(items), stale = !!warm.run && warm.run.seq !== loadSeq, seq = loadSeq; if (held) warm.held++;      // (stale: one begun on the title before the last file landed is no answer for that file)
      (held ? warmFrames() : warmBegin(items, true)).then((ok) => { if (ok === false || stale) { warming = false; calm = 1; setTimeout(gate, 30); return; }
        try { picsFree(); } catch {} if (held && loadPending === 0 && loadSeq === seq) return lift();
        warming = false;""")
s=rep(s,"""    calm = quiet ? calm + 1 : 0;
    if (calm >= 2 && !warming) {
""","""    calm = quiet ? calm + 1 : 0;
    if (calm === 1 && (warm.run || (warm.done && warm.done.stage === stage && warm.done.seq === loadSeq))) calm = 2;      // (v34.0: the title has seen it calm already)
    if (calm >= 2 && !warming) {
""")
s=rep(s,"""  weaponAdsOff(); weaponRecoilReset(); camLens(CAM_FOV);
  revealAt = 0;                    // v14.15: covered until the curtain lifts (THE LOAD TRACKER)
""","""  prerollHold(); if (warm.run) warm.run.hurry = true;      // v34.0: the title's shots put away before anything of the run is laid, and what is left of its work at full speed from here
  weaponAdsOff(); weaponRecoilReset(); camLens(CAM_FOV);
  revealAt = 0;                    // v14.15: covered until the curtain lifts (THE LOAD TRACKER)
""")
s=rep(s,"""  const intro = opts.intro && typeof CH.intro === 'function' ? CH.intro : null;
""","""  const intro = opts.intro && typeof CH.intro === 'function' ? CH.intro : null;
  pre.intro = !!intro;             // (v34.0: the title may have taken it for the other)
""")
s=rep(s,"loadPending > 0 || !stage.ready() ? 0 : calm + 1;","loadPending > 0 || warm.run || (OPT.titleWarm && !warm.done) || !stage.ready() ? 0 : calm + 1;")
s=rep(s,"  const more = aheadStep(state === 'title' ? 12 : 30); ahead.timer = setTimeout(aheadRun, more ? (state === 'title' ? 24 : 8) : 250);\n","  const more = aheadStep(state === 'title' ? 20 : 30); ahead.timer = setTimeout(aheadRun, more ? 8 : 250);\n")
s=rep(s,"""  picsLeave();                       // v26.11: the old chapter's freed pictures let go with it, nothing decoded again
  stage.dispose();
""","""  picsLeave();                       // v26.11: the old chapter's freed pictures let go with it, nothing decoded again
  warmDrop();                        // v34.0: and the title's work on it
  stage.dispose();
""")
s=rep(s,"""function freshStage() {
  kitReset();
""","""function freshStage() {
  prerollHold();
  kitReset();
""")
s=rep(s,"""function restart() {
  // every screen that could be up, down
""","""function restart() {
  prerollHold();                   // v34.0: picked at the title while its shots were being drawn
  // every screen that could be up, down
""")
s=rep(s,"canvas.addEventListener('webglcontextlost', () => { CANV.lost = true; thrift.lost = true; ctxGuard(); }, false);\n","canvas.addEventListener('webglcontextlost', () => { CANV.lost = true; thrift.lost = true; ctxGuard(); warmDrop(); }, false);\ncanvas.addEventListener('webglcontextrestored', () => { clearTimeout(warm.timer); warm.timer = setTimeout(titleWork, 900); }, false);      // (v34.0: the title's work done for the chip that was: again, from the first)\n")
s=rep(s,"setTimeout(aheadRun, 80);      // v34.0: and the title is up\n","setTimeout(aheadRun, 80);      // v34.0: and the title is up\nsetTimeout(titleWork, 600);\n")
s=opt(s,'titleWarm')
s=rep(s,"                 ahead: () => (","                 warm: () => ({ run: warm.run ? { k: +warm.run.k.toFixed(3), hurry: warm.run.hurry } : null, done: !!warm.done && warm.done.stage === stage, fresh: warm.done ? warm.done.fresh : -1, runs: warm.runs, held: warm.held, sounds: sndPre.n }),\n                 ahead: () => (")
# ---- 6b. the opening film's sounds, unpacked on the title
s=rep(s,"""  packSetup();
  if (!actx) return null;
  /* v14.16: the pending mark is a TOKEN""","""  packSetup();
  if (!actx) return null;
  { const q = sndPre.buf[name]; if (q) { delete sndPre.buf[name]; if (q.sampleRate === actx.sampleRate) return (packBufs[name] = q); } }      // (v34.0: unpacked on the title, sndAhead)
  /* v14.16: the pending mark is a TOKEN""")
s=rep(s,"function packWarm(names) { for (const n of names) if (warmable(n)) sndBuf(n); }\n","function packWarm(names) { for (const n of names) if (warmable(n)) sndBuf(n); }\n"+"""/* v34.0 · THE OPENING FILM'S SOUNDS UNPACKED ON THE TITLE (24 Dec 2026, the wait measured: up to four seconds of it were these, asked for only at the press of START). One after another, off the page, only what the film cues (introSamples). A chapter that asked
   for sounds as it was built has the game's own sound context already, silent until the press. Any other has none before one, as no browser lets a context begin without it; one that plays nothing may unpack at any time, and is asked at 48,000 a second, the
   files' own rate and nearly every phone's. Where the device's sound turns out to run at another, what it unpacked is let go and unpacked again after the press, as it always was: what is heard is the same sound, sample for sample */
const sndPre = { oc: null, buf: Object.create(null), want: null, n: 0 };
function sndAhead() {
  if (sndPre.want || !HOSTED) return;
  const W = sndPre.want = introSamples(), mine = stage, keep = sndPre.buf;
  const go = () => {
    while (state === 'title' && stage === mine && sndPre.want === W && W.length) {
      const n = W.shift(), src = packJson && packJson[n]; if (!src || packBufs[n] || packPending[n] || keep[n] || !warmable(n)) continue;
      if (actx) { sndBuf(n); sndPre.n++; setTimeout(go, 25); return; }
      const OAC = window.OfflineAudioContext || window.webkitOfflineAudioContext; if (!OAC) return;
      try { if (!sndPre.oc) sndPre.oc = new OAC(2, 1, 48000); } catch { return; }
      sndPre.oc.decodeAudioData(typeof src === 'string' ? b64ToBuffer(src) : src.slice().buffer).then(b => { keep[n] = b; sndPre.n++; }, () => {}).then(() => setTimeout(go, 0));
      return;
    }
  };
  Promise.all([packLoad(), packLoad(CH_KEY)]).then(go, go);
}
""")

put('src/main.js',s)

# ---- 7. the finale's shots, gone on with from where they were cut short
for p in ('masters/v33.0/parts/d_play.js','src/chapters/e5/e5c5.js'):
    if not os.path.exists(R+p): continue
    t=get(p)
    t=rep(t,"""        if (!info || !info.intro || PRE55.done || !worldReady() || !FILMSAPI || !FILMSAPI.films) return;
        PRE55.done = true;
""","""        if (!info || !info.intro || PRE55.done || !worldReady() || !FILMSAPI || !FILMSAPI.films) return;
""")
    t=rep(t,"""          const span = (i) => [cuts[i], i + 1 < cuts.length ? cuts[i + 1] : OP55.end];
          for (let i = 0; i < cuts.length; i++) { X.frame(span(i)[0] + 0.04); PRE55.n++; yield; yield 'all'; }
          for (let i = 0; i < cuts.length; i++) { const [t0, t1] = span(i);
            for (let t = t0 + 1.5; t < t1 - 0.05; t += 1.5) { X.frame(t); PRE55.n++; yield 'all'; } }
""","""          const span = (i) => [cuts[i], i + 1 < cuts.length ? cuts[i + 1] : OP55.end], steps = [];
          for (let i = 0; i < cuts.length; i++) { const t = span(i)[0] + 0.04; steps.push([t], [t, 'all']); }
          for (let i = 0; i < cuts.length; i++) { const [t0, t1] = span(i); for (let t = t0 + 1.5; t < t1 - 0.05; t += 1.5) steps.push([t, 'all']); }
          /* (v34.0: they are drawn on the title now, while it is read; cut short there because he pressed START, they go on under the curtain from the step they stood at) */
          info.of = steps.length; let at = null;
          for (let j = info.from | 0; j < steps.length; j++) { const [t, all] = steps[j]; if (t !== at) { X.frame(t); at = t; PRE55.n++; } yield all; }
          PRE55.done = true;
""")
    put(p,t)
# ---- 8. proved by the fixture
if os.path.exists(R+'fixturetest.mjs'):
    t=get('fixturetest.mjs')
    t=rep(t,"""await p.evaluate((parts) => { window.__tag = parts; }, tagParts).catch(() => {});
out.kit = K;
""","""await p.evaluate((parts) => { window.__tag = parts; }, tagParts).catch(() => {});
/* v34.0 (24 Dec 2026) · THE TITLE DOES THE CURTAIN'S WORK (main.js titleWork, warmWorld) — left standing, the title makes the whole world ready behind itself, the stage's coming shots too: still the title, still covered, the drum back where it rests, and START
   finds nothing left to do (one warm, looked over once). Pressed in the middle of the stage's shots, they are put away that instant and gone on with under the curtain: he stands at the chapter's own spawn, the drum at rest, every one of them closed. And with
   `?opt=titleWarm:0` nothing is begun on the title at all */
{
  const q = await b.newPage({ viewport: { width: 900, height: 600 } }); q.on('pageerror', e => errs.push('pageerror (title): ' + e.message)); q.setDefaultNavigationTimeout(180000); q.setDefaultTimeout(180000);
  const open = async (opt = '') => { await q.goto(PAGE + sep + 'ch=chtest' + opt, { waitUntil: 'load' }); await q.waitForFunction(() => !!window.__enc); };
  const rest = () => q.evaluate(() => { const S = window.__enc.stage; return Math.abs(S.drum.position.y - S.drumRestY) < 1e-9 && S.preCount.back === S.preCount.runs; });
  const started = async () => { await q.click('#startBtn'); await q.waitForFunction(() => window.__enc.getState() === 'play'); };
  try {
    await open(); await q.waitForFunction(() => window.__enc.warm().done);
    K.titleWarms = await rest() && await q.evaluate(() => { const E = window.__enc, w = E.warm(); return E.getState() === 'title' && !document.getElementById('title').classList.contains('hide') && E.worldCovered() && w.runs === 1 && w.run === null && E.preroll().n === 3 && !E.preroll().on; });
    await started(); K.startFindsItDone = await rest() && await q.evaluate(() => { const w = window.__enc.warm(); return w.runs === 1 && w.held >= 1; });
    await open(); await q.evaluate(() => new Promise(r => { const E = window.__enc, t0 = performance.now(), look = () => { if (E.preroll().on || performance.now() - t0 > 170000) { document.getElementById('startBtn').click(); r(); } else setTimeout(look, 0); }; look(); }));
    await q.waitForFunction(() => window.__enc.getState() === 'play');
    K.startCutsItShort = await rest() && await q.evaluate(() => { const E = window.__enc, c = E.chapter, y = E.yaw.position; return !E.preroll().on && E.preroll().n >= 3 && Math.abs(y.x - c.spawn.x) < 0.5 && Math.abs(y.z - c.spawn.z) < 0.5; });
    await open('&opt=titleWarm:0'); await q.waitForTimeout(2500); K.titleWarmAbsent = await q.evaluate(() => window.__enc.warm().runs === 0 && window.__enc.preroll().runs === 0);
    await started(); K.titleWarmAbsentPlays = await rest();
  } catch (e) { console.log('title threw', e && e.message); K.titleRan = false; }
  await q.close().catch(() => {});
}
out.kit = K;
""")
    put('fixturetest.mjs',t)
print('T laid')
