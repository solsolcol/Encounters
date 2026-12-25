# w8/seam.py · THE HUNDRED-AND-EIGHTEENTH SEAM, `playUnder: true`: play begins under Continue's card -> hand/30-play-under-the-card.diff (src/main.js, shell.html, fixturetest.mjs, docs/SEAMS.md)
import subprocess, difflib, hashlib
R='/home/user/Encounters'; K='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/h-owed'
def show(p): return subprocess.run(['git','-C',R,'show','HEAD:'+p],capture_output=True,text=True,check=True).stdout
def rep(s,a,b):
    assert s.count(a)==1,(s.count(a),a[:120]); return s.replace(a,b)
A={p:show(p) for p in ('src/main.js','shell.html','fixturetest.mjs','docs/SEAMS.md')}; B=dict(A)
m=B['src/main.js']
m=rep(m,"function playChapterCard(then, afterFilm = false, over = false) {\n","""/* v35.0 · THE HUNDRED-AND-EIGHTEENTH SEAM, a chapter's `playUnder: true`: PLAY BEGINS UNDER ITS CARD (25 Dec 2026, H-OWED, watching the card of every save go: "Black over everything while the scene is already running behind it" is
   what the card was written for, and nothing ran). A chapter lays a saved phase on play's own first frame (v9.3), and play began once the card had GONE: for the nine tenths of a second of its going the player saw the place as its build left
   it, from the spot he had saved at, in another phase's light, a bare hand of his in the corner, and was then thrown to where the phase puts him; twenty of the twenty-four older chapters did it. Declared, play begins while the card is
   still black: its first frames (the heaviest: the phase laid, what it shows first drawn) pass under it, and the card goes over the game as it is played. What play puts over everything waits behind the card until it has gone. Only where
   no opening film has just been: play goes on from that one's last picture. Absent, as ever. Proven by fixturetest (playUnderAbsent, playUnder) and, for a chapter that declares it, by `node waystest.mjs <key> --card` */
const underDrawn = (go) => { let n = 0, done = false; const t0 = performance.now(), end = () => { if (!done) { done = true; go(); } }, f = () => { if (++n >= 4 && performance.now() - t0 > 140) end(); else requestAnimationFrame(f); }; requestAnimationFrame(f); setTimeout(end, 2500); };      // (four of the page's frames, and time for three of the engine's own)
function playChapterCard(then, afterFilm = false, over = false, under = false) {
  if (under) packLoad(CH_KEY).then(() => { if (stage && stage.warmPhase) stage.warmPhase(kitPhase); }).catch(e => console.error('warmPhase', e));      // (what the saved phase says first is unpacked while the card stands: it is asked for on play's first frame, and what is not unpacked by then is not heard)
""")
m=rep(m,"""      whenWorldReady(() => {
        el.style.transition = '';            // hand it back to the stylesheet
        void el.offsetWidth;
        el.style.opacity = '';
        el.classList.remove('in');
        setTimeout(() => { el.classList.add('hide'); el.classList.remove('over'); then(); }, CARD_FADE);
      }, WORLD_CAP, false, afterFilm);
""","""      const go = () => {
        el.style.transition = '';            // hand it back to the stylesheet
        void el.offsetWidth;
        el.style.opacity = '';
        el.classList.remove('in');
        setTimeout(() => { el.classList.add('hide'); el.classList.remove('over', 'under'); if (!under) then(); }, CARD_FADE);
      };
      whenWorldReady(under ? () => { el.classList.add('under'); then(); forceDraw = Math.max(forceDraw, 3); underDrawn(go); } : go, WORLD_CAP, false, afterFilm);
""")
m=rep(m,"  }, !!intro, !!(intro && CH.cardOver));   // v19.0: after a film, the card says no \"Loading…\"; v33.0 (seam 103): over the picture\n","  }, !!intro, !!(intro && CH.cardOver), !intro && CH.playUnder === true);   // v19.0: after a film, the card says no \"Loading…\"; v33.0 (seam 103): over the picture; v35.0 (seam 118): play begins under it\n")
B['src/main.js']=m
s=B['shell.html']
s=rep(s,"#chapter.over .chapCard{text-shadow:0 2px 18px rgba(0,0,0,.85),0 0 4px rgba(0,0,0,.7)}\n","""#chapter.over .chapCard{text-shadow:0 2px 18px rgba(0,0,0,.85),0 0 4px rgba(0,0,0,.7)}
/* v35.0 (seam 118, a chapter's playUnder): play has begun behind the black, and what it lays over everything (a brief's window, a button) stays
   behind it until it has gone; the sound's own button is seen through it all, as ever */
#chapter.under{z-index:14}
body:has(#chapter.under) #mute{z-index:15}
"""); B['shell.html']=s
t=B['fixturetest.mjs']
t=rep(t,"/* v35.0 (25 Dec 2026, H-LOAD) · THE ENGINE RESTS UNDER THE BLACK","""/* v35.0 (25 Dec 2026, H-OWED) · PLAY BEGINS UNDER ITS CARD (the hundred-and-eighteenth seam, `playUnder: true`): the fixture declares none, and its play begins when the card has gone, as ever. Declared, play is there while the card is still black, more than one of its
   frames has passed before the card begins to go, the card lies over what play lays over everything, and it is the same play when it has gone (begun once); and the stage has been asked, once and before play, to unpack what the phase says first */
{ const c = await b.newContext({ viewport: { width: 900, height: 600 } }), q = await c.newPage(); q.on('pageerror', e => errs.push('pageerror (play under the card): ' + e.message)); try {
  const go = async (on) => { await q.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load', timeout: 180000 }); await q.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); return q.evaluate((on) => new Promise(done => { const E = window.__enc, S = E.stage, el = document.getElementById('chapter'), u0 = S.updateNotes, o = { declared: E.chapter.playUnder === true, black: 0, going: 0, after: 0, z: 0, seen: [], warm: [] }; S.warmPhase = (p) => o.warm.push(E.getState());
      if (on) E.chapter.playUnder = true; S.updateNotes = function (...a) { if (E.getState() === 'play') { const k = el.classList; if (k.contains('hide')) { if (++o.after === 3) { S.updateNotes = u0; delete S.warmPhase; done(o); } } else { if (k.contains('in')) o.black++; else o.going++; o.z = +getComputedStyle(el).zIndex; } } return u0.apply(this, a); };
      const w = setInterval(() => { const s = E.getState() + ' ' + (el.classList.contains('hide') ? 'gone' : el.classList.contains('in') ? 'black' : 'going'); if (o.seen[o.seen.length - 1] !== s) o.seen.push(s); if (o.after > 2) clearInterval(w); }, 15); document.getElementById('startBtn').click(); }), on); };
  const a = await go(false), r = await go(true); K.playUnderAbsent = !a.declared && a.black === 0 && a.going === 0 && a.after === 3 && !a.warm.length; K.playUnder = r.black >= 2 && r.after === 3 && r.z === 14 && r.warm.join() === 'chapter' && r.seen.filter(s => s.startsWith('play')).join() === 'play black,play going,play gone'; if (!K.playUnderAbsent || !K.playUnder) console.log('play under the card:', JSON.stringify([a, r])); } finally { await c.close(); } }
/* v35.0 (25 Dec 2026, H-LOAD) · THE ENGINE RESTS UNDER THE BLACK""")
B['fixturetest.mjs']=t
d=B['docs/SEAMS.md']; row="| `render.curtainRest` | v35.0"; assert d.count(row)==1
d=d.replace(row,"""| `playUnder` | v35.0 (25 Dec 2026; the card of every save watched as it goes; the 118th seam): PLAY BEGINS UNDER ITS CARD. A chapter lays a saved phase on play's own first frame, and play began only when the card had gone: through its going the player saw the place as its build left it, from where he had saved, and was then thrown to where the phase puts him. `true`: play begins while the card is still black, its first frames pass under it, and the card goes over the game as it is played; only where no opening film has just been. A stage that has `warmPhase(phase)` is asked, as that card begins, to unpack the sounds the saved phase says first. Proven by fixturetest (playUnderAbsent, playUnder); a chapter that declares it by `node waystest.mjs <key> --card`, every save it can write | — (play begins when the card has gone); the finale lays its phase under the card itself |
"""+row); B['docs/SEAMS.md']=d
out=''
for p in ('docs/SEAMS.md','fixturetest.mjs','shell.html','src/main.js'): out+=f'diff --git a/{p} b/{p}\n'+''.join(difflib.unified_diff(A[p].splitlines(True),B[p].splitlines(True),'a/'+p,'b/'+p))
q=K+'/hand/30-play-under-the-card.diff'; open(q,'w').write(out); print(len(out),hashlib.sha1(out.encode()).hexdigest()[:12],subprocess.run(['git','-C',R,'apply','--check',q],capture_output=True,text=True).stderr.strip() or 'applies')
import os
for p in ('src/main.js','fixturetest.mjs'):
    f=K+'/w8/'+os.path.basename(p).replace('.js','.mjs') if p.endswith('.js') else K+'/w8/'+p; open(f,'w').write(B[p])
