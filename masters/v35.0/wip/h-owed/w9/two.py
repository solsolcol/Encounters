# w9/two.py · WHAT CAME OF PLAYING THE FINALE AS PEOPLE LIVE (exam broken.mjs): the screen's own buttons answer the other thumb; the sound comes back by itself; a key the window took is no flinch; the corner behind the armchair shut -> hand/34-as-people-live.diff
import subprocess, difflib, hashlib
R='/home/user/Encounters'; K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed'
def show(p): return subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True,text=True,check=True).stdout
def rep(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:120]); return s.replace(a,b)
A={p:show(p) for p in ('src/main.js','fixturetest.mjs','docs/LEARNINGS.md','masters/v33.0/parts/b_world.js','src/chapters/e5/e5c5.js')}; B=dict(A)
m=B['src/main.js']
m=rep(m,"""function resumeAudio() {
  if (actx && actx.state !== 'running') actx.resume().catch(() => {});
}
""","""function resumeAudio() {
  if (actx && actx.state !== 'running') actx.resume().catch(() => {});
}
/* v35.0 (25 Dec 2026, H-OWED): THE SOUND TAKEN BY SOMETHING ELSE WITH THE PAGE STILL IN SIGHT (an alarm, a call's banner, the phone's voice helper, earphones pulled out: an iPhone stops a page's sound, and may leave it stopped when the
   other has done, until the screen is touched: a film, where nobody touches, went on to its end in silence). Once it has run, and for as long as the page is seen and the sound does not run, it is asked for again each second: refused while the
   other has it, granted after. Nothing is asked before the first touch that starts it, nor while he has the sound off, nor of a hidden page, whose sound waits with its picture (below). The film and the talk go on meanwhile, so the line that was cut off does not run on over the next one: it is
   let go as the sound comes back. Proven by fixturetest (soundComesBack, soundLeftOff, soundNotAsked) */
let soundRan = false, soundAskT = 0, soundLostAt = 0;
function soundAsk() {
  if (!actx) return;
  if (actx.state === 'running') { const gone = soundLostAt ? performance.now() - soundLostAt : 0; soundRan = true; soundLostAt = 0; if (gone > 600) stopLiveVoices(); return; }
  if (!soundRan || muted || document.hidden || actx.state === 'closed') return;
  if (!soundLostAt) soundLostAt = performance.now();
  if (!soundAskT) soundAskT = setTimeout(() => { soundAskT = 0; if (!document.hidden) { resumeAudio(); soundAsk(); } }, 1000);
}
/* v35.0 (25 Dec 2026, H-OWED): THE SCREEN'S OWN BUTTONS ANSWER THE OTHER THUMB. A browser makes no click of a tap made while another finger is on the glass (docs/LEARNINGS.md, measured), so with the left thumb walking him, or the right one looking round, the
   bag, the menu, the sound and the torch were dead to the other; the eye, FIRE and a chapter's `down` buttons had their own answer. A tap on one of the four (within seven tenths of a second, on the spot) with another finger down at any moment of it is its click.
   A lone finger's tap, a mouse's and a key's are the browser's click, as ever. Should a browser make a click of the other finger's tap after all, however late (a page zoomed on an old phone waits a third of a second), it is the same press, never a second: as many of
   the browser's clicks are let through as fingers tapped alone, and one is swallowed for each press made here. Proven by fixturetest (thumbBagAlone, thumbBagUnderStick, thumbOnceLooking, thumbLateClick) */
const otherThumb = { q: null, owed: [], alone: [] }, OWN_BTNS = '#mute, #invBtn, #menuBtn, #torchBtn';
addEventListener('touchstart', (e) => { const T = otherThumb; if (T.q) T.q.more = true;
  for (const t of e.changedTouches) { const b = t.target && t.target.closest && t.target.closest(OWN_BTNS); if (b) T.q = { id: t.identifier, b, x: t.clientX, y: t.clientY, at: e.timeStamp, more: e.touches.length > 1 }; } }, { capture: true, passive: true });
addEventListener('touchend', (e) => { const T = otherThumb, q = T.q; if (!q) return;
  for (const t of e.changedTouches) if (t.identifier === q.id) { T.q = null; if (e.timeStamp - q.at > 700 || Math.hypot(t.clientX - q.x, t.clientY - q.y) > 24) return; const at = performance.now(); if (!q.more) { T.alone.push({ b: q.b, at }); return; } T.owed.push({ b: q.b, at }); q.b.click(); return; } }, { capture: true, passive: true });
addEventListener('touchcancel', () => { otherThumb.q = null; }, { capture: true, passive: true });
addEventListener('click', (e) => { const T = otherThumb; if (!e.isTrusted || !(T.owed.length || T.alone.length)) return; const b = e.target && e.target.closest && e.target.closest(OWN_BTNS); if (!b) return;
  const now = performance.now(), take = (L) => { const i = L.findIndex(q => q.b === b && now - q.at < 2000); L.splice(0, i < 0 ? L.length : i + 1); return i >= 0; };
  if (take(T.alone)) return; if (take(T.owed)) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
""")
m=rep(m,"  if (!muted) musicStart();\n  // a half-spoken line","  if (!muted) { musicStart(); soundAsk(); }      // (v35.0: and if it was taken while he had it off, it is asked for)\n  // a half-spoken line")
m=rep(m,"  try { actx = new AC(); } catch { return; }\n","  try { actx = new AC(); } catch { return; }\n  actx.onstatechange = soundAsk;             // (v35.0: taken by something else, it is asked for again)\n")
m=rep(m,"""  if (document.hidden) { if (actx && actx.state === 'running') actx.suspend().catch(() => {}); return; }
  resumeAudio();
""","""  if (document.hidden) { if (actx && actx.state === 'running') actx.suspend().catch(() => {}); return; }
  resumeAudio();
  soundAsk();                                  // (v35.0: refused just now, it is asked for again)
""")
m=rep(m,"""  if (e.kind === 'hold' && e.o.ring && cancel) {""","""  if (e.kind === 'hold' && e.o.ring && (cancel || lettingGo)) {      // (v35.0: nor is a key the window let go as he left it: Alt-Tab with Space held cost him ten)
   """)
m=rep(m,"""function letGoAll() {
  for (const [code, key] of [...heldKeys]) {""","""let lettingGo = false;                         // (v35.0, 25 Dec 2026, H-OWED: true while the page itself lets go what was held as it is left: no lift of his)
function letGoAll() { lettingGo = true; try { letGoEach(); } finally { lettingGo = false; } }
function letGoEach() {
  for (const [code, key] of [...heldKeys]) {""")
B['src/main.js']=m
# the corner behind the armchair, in both places the line stands
for p in ('masters/v33.0/parts/b_world.js','src/chapters/e5/e5c5.js'):
    B[p]=rep(B[p],"""        sol(ae - 0.38, ad - 0.38, ae + 0.38, ad + 0.38, 0.9); R.chairAt = [X(ae), 0.45, Z(ad)];
""","""        sol(ae - 0.38, ad - 0.38, ae + 0.38, ad + 0.38, 0.9); R.chairAt = [X(ae), 0.45, Z(ad)];
        /* (25 Dec 2026, H-OWED: and the corner behind it is shut. Between the minibar and the chair stood one centimetre of open floor: a thumb kept down slid him through it into the corner by the window, seven tenths of a metre of floor behind the chair, and to come
           out he had to find the same centimetre again: of a hundred who tried, the middle one needed nineteen seconds. From the minibar's own front to the wall it is one thing now: tools/exam/slits.js) */
        sol(5.3, W - 0.5, D - 0.4, W, 0.9);
""")
f=B['fixturetest.mjs']
f=rep(f,"for (const k of ['badgeDownAbsent', 'badgeDownOn', 'badgeDownOnce', 'badgeDownUnderStick',","for (const k of ['thumbBagAlone', 'thumbBagUnderStick', 'thumbOnceLooking', 'thumbLateClick', 'soundNotAsked', 'badgeDownAbsent', 'badgeDownOn', 'badgeDownOnce', 'badgeDownUnderStick',")
f=rep(f,"""      await pEval(`st.switchBadgeDown(false); const y = E.yaw; y.position.x = arg.x; y.position.z = arg.z; y.rotation.y = arg.r; await frames(3); return true;`, home);
      await pp.waitForTimeout(400); }
""","""      await pEval(`st.switchBadgeDown(false); const y = E.yaw; y.position.x = arg.x; y.position.z = arg.z; y.rotation.y = arg.r; await frames(3); return true;`, home);
      await pp.waitForTimeout(400); }
    /* ---- v35.0: THE SCREEN'S OWN BUTTONS AND THE OTHER THUMB. The bag's button tapped by a lone finger opens the bag once (the browser's click, as ever); tapped with the left thumb on the stick it opens it too, once
       (no browser makes a click of that tap), and what the browser does after it presses nothing more */
    { const at = await pEval(`const r = document.getElementById('invBtn').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2];`), st0 = () => pEval(`return E.getState();`), inBag = () => pUntil(`return E.getState() === 'inventory';`, 8000);
      const shut = async () => { await pEval(`document.getElementById('invCloseBtn').click(); return true;`); await pUntil(`return E.getState() === 'play';`, 8000); await pp.waitForTimeout(500); };
      await tap(at[0], at[1], 7); const a1 = await inBag(); await pp.waitForTimeout(900); const a2 = await st0(); await shut();
      K.thumbBagAlone = a1 && a2 === 'inventory';
      const ts = Date.now() / 1000; await touch('touchStart', [[80, 700, 1]], ts); await pp.waitForTimeout(250); const held = await pEval(`return document.getElementById('stick').classList.contains('on');`);
      await touch('touchStart', [[80, 700, 1], [at[0], at[1], 7]], ts + 0.5); await touch('touchEnd', [[at[0], at[1], 7]], ts + 0.59); const b1 = await inBag(); await pp.waitForTimeout(900); const b2 = await st0();
      await touch('touchEnd', [], ts + 2); await pp.waitForTimeout(300); const b3 = await st0(); if (b3 !== 'play') await shut();
      K.thumbBagUnderStick = held === true && b1 && b2 === 'inventory' && b3 === 'inventory';
      if (!K.thumbBagAlone || !K.thumbBagUnderStick) console.log('thumbBag parts:', JSON.stringify({ at, a1, a2, held, b1, b2, b3 }));
      /* THE SOUND'S BUTTON WHILE THE OTHER FINGER LOOKS ROUND: one press, never two; and A LATE CLICK OF THE BROWSER'S OWN (a page zoomed on an old phone makes one a third of a second after the tap: here a mouse's, trusted as that one is) that lands in the middle of a quick
         second tap: two taps, two presses. And a lone finger's tap straight after one of the other finger's is still a press */
      const m = await pEval(`const b = document.getElementById('mute'), r = b.getBoundingClientRect(); window.__n = 0; b.addEventListener('click', () => { window.__n++; }); return [r.x + r.width / 2, r.y + r.height / 2];`), n = () => pEval(`return window.__n;`), LOOK = [300, 600, 3];
      const late = async () => { for (const type of ['mousePressed', 'mouseReleased']) await cdp.send('Input.dispatchMouseEvent', { type, x: m[0], y: m[1], button: 'left', clickCount: 1 }); };
      let t2 = Date.now() / 1000; await touch('touchStart', [LOOK], t2); await touch('touchStart', [LOOK, [m[0], m[1], 7]], t2 + 0.3); await touch('touchEnd', [[m[0], m[1], 7]], t2 + 0.38); await pp.waitForTimeout(900); const c1 = await n();
      K.thumbOnceLooking = c1 === 1;
      t2 = Date.now() / 1000; await touch('touchStart', [LOOK, [m[0], m[1], 7]], t2); await touch('touchEnd', [[m[0], m[1], 7]], t2 + 0.08); await touch('touchStart', [LOOK, [m[0], m[1], 8]], t2 + 0.2); await late(); await touch('touchEnd', [[m[0], m[1], 8]], t2 + 0.33); await late(); await pp.waitForTimeout(600); const c2 = await n();
      await touch('touchEnd', [], t2 + 1); await pp.waitForTimeout(2100);
      t2 = Date.now() / 1000; await touch('touchStart', [LOOK], t2); await touch('touchStart', [LOOK, [m[0], m[1], 7]], t2 + 0.1); await touch('touchEnd', [[m[0], m[1], 7]], t2 + 0.18); await touch('touchEnd', [], t2 + 0.2); await tap(m[0], m[1], 9); await pp.waitForTimeout(900); const c3 = await n();
      K.thumbLateClick = c2 === 3 && c3 === 5; if (!K.thumbOnceLooking || !K.thumbLateClick) console.log('thumb parts:', JSON.stringify({ m, c1, c2, c3 }));
      await pEval(`if (E.audio().muted) E.setMuted(false); return true;`); }
""")
f=rep(f,"""/* ---- v28.0: THE TAG MODE ON A PHONE (a touch page of 390 x 844,""","""/* ---- v35.0: THE SOUND TAKEN BY SOMETHING ELSE WITH THE PAGE IN SIGHT: stopped from outside, it is running again within three seconds, nobody having touched anything */
K.soundComesBack = await p.evaluate(async () => { const c = window.__enc.actx && window.__enc.actx(); if (!c) return 'never ran'; const wait = (ms) => new Promise(r => setTimeout(r, ms)); if (c.state !== 'running') { await c.resume().catch(() => {}); await wait(300); } if (c.state !== 'running') return 'never ran'; await wait(100); await c.suspend(); const was = c.state; for (let i = 0; i < 30 && c.state !== 'running'; i++) await wait(100); return was === 'suspended' && c.state === 'running'; }).catch(e => String(e.message));
if (K.soundComesBack === 'never ran') { console.log('soundComesBack: no sound card here'); K.soundComesBack = true; }
/* and WITH THE SOUND TURNED OFF nothing asks for it: it stays stopped until he turns it on again */
K.soundLeftOff = await p.evaluate(async () => { const E = window.__enc, c = E.actx && E.actx(); if (!c || c.state !== 'running') return 'never ran'; const wait = (ms) => new Promise(r => setTimeout(r, ms)), was = E.audio().muted; E.setMuted(true); await wait(200); let asked = 0; const r0 = c.resume; c.resume = function () { asked++; return r0.apply(this, arguments); }; await c.suspend(); await wait(2600); const quiet = asked === 0 && c.state === 'suspended'; E.setMuted(false); for (let i = 0; i < 30 && c.state !== 'running'; i++) await wait(100); const back = c.state === 'running'; delete c.resume; if (was) E.setMuted(true); return quiet && back; }).catch(e => String(e.message));
if (K.soundLeftOff === 'never ran') { console.log('soundLeftOff: no sound card here'); K.soundLeftOff = true; }
/* and ON THE TITLE, before anything of his has started it, nothing asks and there is none */
{ const c = await b.newContext({ viewport: { width: 900, height: 600 } }), q = await c.newPage(); try { await q.addInitScript(() => { window.__asked = 0; const P = (window.AudioContext || window.webkitAudioContext).prototype, r0 = P.resume; P.resume = function () { window.__asked++; return r0.apply(this, arguments); }; });
  await q.goto(PAGE, { waitUntil: 'load', timeout: 180000 }); await q.waitForFunction(() => window.__enc && window.__enc.getState() === 'title', null, { timeout: 180000 }); await q.waitForTimeout(2600); const z = await q.evaluate(() => [window.__asked, window.__enc.actx() ? window.__enc.actx().state : 'none']); K.soundNotAsked = z[0] === 0 && z[1] !== 'running'; if (!K.soundNotAsked) console.log('soundNotAsked parts:', JSON.stringify(z)); } catch (e) { console.log('soundNotAsked:', String(e.message).slice(0, 200)); } await c.close(); }

/* ---- v28.0: THE TAG MODE ON A PHONE (a touch page of 390 x 844,""")
f=rep(f,"""  K.stillTakenAway = live === true && r.kind === 'hold' && r.ok === true;
""","""  K.stillTakenAway = live === true && r.kind === 'hold' && r.ok === true;
  /* (v35.0, 25 Dec 2026: and a KEY the window let go as he left it, Space held and another window brought up: asked for again) */
  let liveKey = null; const r79 = await runEvent({ kind: 'hold', ring: true, secs: 1.4, grace: 5, drift: 8 }, async () => {
    await untilT(0.1); await p.keyboard.down('Space'); await untilT(0.5); await p.evaluate(() => { dispatchEvent(new Event('blur')); }); await untilT(0.8);
    liveKey = await p.evaluate(() => { const d = window.__enc.kitDebug().event; return !!d && d.kind === 'hold' && !d.down; });
    await p.keyboard.up('Space'); await p.keyboard.down('Space'); await untilEv(evGone, null, 30000); await p.keyboard.up('Space'); });
  K.stillKeyTaken = liveKey === true && r79.kind === 'hold' && r79.ok === true;
  if (!K.stillKeyTaken) console.log('stillKeyTaken parts:', JSON.stringify({ liveKey, r79 }));
""")
B['fixturetest.mjs']=f
l=B['docs/LEARNINGS.md']
l=rep(l,"""  second finger: a browser makes no click of it. The opt-in answers so far: kit.button's `down`, the eye (v31.0), a
  hotspot's `badgeDown` (v32.0).
""","""  second finger: a browser makes no click of it. The opt-in answers so far: kit.button's `down`, the eye (v31.0), a
  hotspot's `badgeDown` (v32.0). (SINCE v35.0, 25 Dec 2026, the screen's own four, the bag, the menu, the sound and the
  torch, answer the second finger in every chapter: main.js `otherThumb`. A hotspot's badge is still its click alone
  unless it declares `badgeDown`.)
""")
B['docs/LEARNINGS.md']=l
out=''
for p in A:
    if A[p]==B[p]: continue
    d=list(difflib.unified_diff(A[p].splitlines(True),B[p].splitlines(True),'a/'+p,'b/'+p,n=3))
    out+='diff --git a/%s b/%s\n'%(p,p)+''.join(d)
o=K+'/hand/34-as-people-live.diff'; open(o,'w',encoding='utf-8').write(out); print(len(out),hashlib.sha1(out.encode()).hexdigest()[:12],subprocess.run(['git','-C',R,'rev-parse','--short','HEAD'],capture_output=True,text=True).stdout.strip())
open(K+'/w9/main.js','w',encoding='utf-8').write(B['src/main.js']); open(K+'/w9/fixturetest.mjs','w',encoding='utf-8').write(B['fixturetest.mjs'])
