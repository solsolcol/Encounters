# the second mend of the tests, on the tree as it stands (the first is in since f4dca198): the light noticed "at once", and the walk's way into the finale
import sys
T=sys.argv[1]
def ed(f,P):
    s=open(T+f,encoding='utf-8').read()
    for a,b in P:
        assert s.count(a)==1,(f,s.count(a),a[:90]); s=s.replace(a,b)
    open(T+f,'w',encoding='utf-8').write(s)
ed('fixturetest.mjs',[
("""r = await runEvent({ kind: 'focus', graded: true, targets: [{ sx: 0.5, sy: 0.5, label: 'here' }, { sx: 0.5, sy: 0.5 }], each: 3,
                     missCost: 3,""","""/* (24 Dec 2026: red on the live build three runs of four on a crowded machine, for one reason in two shapes. The tap on nothing was sent before a frame had put the second light in its place, and the event lets such a press go by (it says why, main.js 'focus'): two drawn frames are waited for now. And "at once" was half a second to a
   second and a half of the event's clock, less than four words between this file and a slow page take: it has times of its own here, ten times the game's) */
r = await runEvent({ kind: 'focus', graded: true, targets: [{ sx: 0.5, sy: 0.5, label: 'here' }, { sx: 0.5, sy: 0.5 }], each: 30, react: [5.5, 8.5, 12, 16],
                     missCost: 3,"""),
("""K.focusMissCosts = await p.evaluate((a0) => Math.abs(window.__enc.stats.awareness - (a0 - 3)) < 1e-9, awG);
""","""K.focusMissCosts = await p.evaluate((a0) => Math.abs(window.__enc.stats.awareness - (a0 - 3)) < 1e-9, awG);
if (!K.focusGraded || !K.focusMissCosts) console.log('focus graded parts:', JSON.stringify(r), 'awareness', await p.evaluate(() => window.__enc.stats.awareness), 'from', awG);
"""),
("""  await untilIdx(1); await untilDot();
  await p.evaluate(() => { window.__enc.evPress(5, 5); window.__enc.evRelease(); });   // the corner: nothing there
""","""  await untilIdx(1); await untilDot(); await p.evaluate(() => window.__clk.frames(2));
  await p.evaluate(() => { window.__enc.evPress(5, 5); window.__enc.evRelease(); });   // the corner: nothing there
"""),
("""      const r = document.querySelector('#tagParty .tpTile[data-id="b"]').getBoundingClientRect();
      R.atEdge = Math.abs(r.right - innerWidth) < 1 && r.top > innerHeight * 0.3 && r.bottom < innerHeight * 0.55;
""","""      /* (24 Dec 2026: once it has come to rest: what the page puts up as a fight opens moves it aside for a moment, and on a crowded machine it was read in that moment, on the live build too) */
      const tb = () => document.querySelector('#tagParty .tpTile[data-id="b"]').getBoundingClientRect(), t0 = performance.now(), at = () => { const r = tb(); return Math.abs(r.right - innerWidth) < 1 && r.top > innerHeight * 0.3 && r.bottom < innerHeight * 0.55; };
      { const r = tb(); R._first = [r.left, r.top, r.right, r.bottom].map(Math.round); } R.atEdge = await poll(at, 15000); { const r = tb(); R._b = [r.left, r.top, r.right, r.bottom].map(Math.round); R._ms = Math.round(performance.now() - t0); }
"""),
])
exec(open('/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/fx/walk.py',encoding='utf-8').read())
