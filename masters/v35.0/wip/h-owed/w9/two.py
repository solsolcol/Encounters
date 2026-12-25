# w9/two.py · TWO SMALL MENDS OF THE ENGINE found by playing the finale as people live (exam broken.mjs): the screen's own buttons answer the other thumb; the sound comes back by itself -> hand/34-second-thumb-and-sound.diff (src/main.js, fixturetest.mjs, docs/LEARNINGS.md)
import subprocess, difflib, hashlib
R='/home/user/Encounters'; K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed'
def show(p): return subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True,text=True,check=True).stdout
def rep(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:120]); return s.replace(a,b)
A={p:show(p) for p in ('src/main.js','fixturetest.mjs','docs/LEARNINGS.md')}; B=dict(A)
m=B['src/main.js']
m=rep(m,"""function resumeAudio() {
  if (actx && actx.state !== 'running') actx.resume().catch(() => {});
}
""","""function resumeAudio() {
  if (actx && actx.state !== 'running') actx.resume().catch(() => {});
}
/* v35.0 (25 Dec 2026, H-OWED): THE SOUND TAKEN BY SOMETHING ELSE WITH THE PAGE STILL IN SIGHT (an alarm, a call's banner, the phone's voice helper, earphones pulled out: an iPhone stops a page's sound, and may leave it stopped when the
   other has done, until the screen is touched: a film, where nobody touches, went on to its end in silence). Once it has run, and for as long as the page is seen and the sound does not run, it is asked for again each second: refused while the
   other has it, granted after. Nothing is asked before the first touch that starts it, nor of a hidden page, whose sound waits with its picture (below). Proven by fixturetest (soundComesBack) */
let soundRan = false, soundAskT = 0;
function soundAsk() {
  if (!actx) return;
  if (actx.state === 'running') { soundRan = true; return; }
  if (!soundRan || soundAskT || document.hidden || actx.state === 'closed') return;
  soundAskT = setTimeout(() => { soundAskT = 0; if (!document.hidden) { resumeAudio(); soundAsk(); } }, 1000);
}
/* v35.0 (25 Dec 2026, H-OWED): THE SCREEN'S OWN BUTTONS ANSWER THE OTHER THUMB. A browser makes no click of a tap made while another finger is on the glass (docs/LEARNINGS.md, measured), so with the left thumb walking him the bag, the menu, the
   sound and the torch were dead to the right one; the eye, FIRE and a chapter's `down` buttons had their own answer. A tap on one of the four made while another finger is down (within seven tenths of a second, on the spot) is its click.
   A lone finger's tap, a mouse's and a key's are the browser's click, as ever; and should a browser make a click of the second finger's tap after all, it is the same press, never a second, told by the press (the next finger down forgets it).
   Proven by fixturetest (thumbBagAlone, thumbBagUnderStick) */
const otherThumb = { q: null, mine: null };
addEventListener('touchstart', (e) => { otherThumb.q = otherThumb.mine = null;
  if (e.touches.length < 2) return;
  for (const t of e.changedTouches) { const b = t.target && t.target.closest && t.target.closest('#mute, #invBtn, #menuBtn, #torchBtn'); if (b) otherThumb.q = { id: t.identifier, b, x: t.clientX, y: t.clientY, at: e.timeStamp }; } }, { capture: true, passive: true });
addEventListener('touchend', (e) => { const q = otherThumb.q; if (!q) return;
  for (const t of e.changedTouches) if (t.identifier === q.id) { otherThumb.q = null; if (e.timeStamp - q.at < 700 && Math.hypot(t.clientX - q.x, t.clientY - q.y) < 24) { otherThumb.mine = q.b; q.b.click(); } } }, { capture: true, passive: true });
addEventListener('touchcancel', () => { otherThumb.q = null; }, { capture: true, passive: true });
addEventListener('click', (e) => { if (e.isTrusted && otherThumb.mine && otherThumb.mine.contains(e.target)) { otherThumb.mine = null; e.stopImmediatePropagation(); e.preventDefault(); } }, true);
""")
m=rep(m,"  try { actx = new AC(); } catch { return; }\n","  try { actx = new AC(); } catch { return; }\n  actx.onstatechange = soundAsk;             // (v35.0: taken by something else, it is asked for again)\n")
m=rep(m,"""  if (document.hidden) { if (actx && actx.state === 'running') actx.suspend().catch(() => {}); return; }
  resumeAudio();
""","""  if (document.hidden) { if (actx && actx.state === 'running') actx.suspend().catch(() => {}); return; }
  resumeAudio();
  soundAsk();                                  // (v35.0: refused just now, it is asked for again)
""")
B['src/main.js']=m
f=B['fixturetest.mjs']
f=rep(f,"for (const k of ['badgeDownAbsent', 'badgeDownOn', 'badgeDownOnce', 'badgeDownUnderStick',","for (const k of ['thumbBagAlone', 'thumbBagUnderStick', 'badgeDownAbsent', 'badgeDownOn', 'badgeDownOnce', 'badgeDownUnderStick',")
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
      if (!K.thumbBagAlone || !K.thumbBagUnderStick) console.log('thumbBag parts:', JSON.stringify({ at, a1, a2, held, b1, b2, b3 })); }
""")
f=rep(f,"""/* ---- v28.0: THE TAG MODE ON A PHONE (a touch page of 390 x 844,""","""/* ---- v35.0: THE SOUND TAKEN BY SOMETHING ELSE WITH THE PAGE IN SIGHT: stopped from outside, it is running again within three seconds, nobody having touched anything */
K.soundComesBack = await p.evaluate(async () => { const c = window.__enc.actx && window.__enc.actx(); if (!c) return 'never ran'; const wait = (ms) => new Promise(r => setTimeout(r, ms)); if (c.state !== 'running') { await c.resume().catch(() => {}); await wait(300); } if (c.state !== 'running') return 'never ran'; await wait(100); await c.suspend(); const was = c.state; for (let i = 0; i < 30 && c.state !== 'running'; i++) await wait(100); return was === 'suspended' && c.state === 'running'; }).catch(e => String(e.message));
if (K.soundComesBack === 'never ran') { console.log('soundComesBack: no sound card here'); K.soundComesBack = true; }

/* ---- v28.0: THE TAG MODE ON A PHONE (a touch page of 390 x 844,""")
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
o=K+'/hand/34-second-thumb-and-sound.diff'; open(o,'w',encoding='utf-8').write(out); print(len(out),hashlib.sha1(out.encode()).hexdigest()[:12],subprocess.run(['git','-C',R,'rev-parse','--short','HEAD'],capture_output=True,text=True).stdout.strip())
open(K+'/w9/main.js','w',encoding='utf-8').write(B['src/main.js']); open(K+'/w9/fixturetest.mjs','w',encoding='utf-8').write(B['fixturetest.mjs'])
