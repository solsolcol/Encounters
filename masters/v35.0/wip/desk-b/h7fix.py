# hand7's own new check held against the page's own frames, not a stopwatch: python3 -I h7fix.py <patch in> <patch out>
import sys, re
t = open(sys.argv[1], encoding='utf-8').read()
i = t.index("+/* v35.0 (25 Dec 2026, H-LOAD) · THE ENGINE RESTS UNDER THE BLACK"); j = t.index("\n /* v35.0 (25 Dec 2026, H-SPEED; R157, R239) · WHAT IS HIDDEN", i)
old = t[i:j]; assert old.count('\n') == 7, old.count('\n')
new = """/* v35.0 (25 Dec 2026, H-LOAD) · THE ENGINE RESTS UNDER THE BLACK (the hundred-and-seventeenth seam, `render: { curtainRest: true }`): which of the page's own frames the engine works out under a loading screen that a stage not ready holds: as ever where nothing is declared (eight a second behind the title's own state, else every one), four times a second where it is, and play comes all the same.
   Held against the page's own frames and never against a clock (a machine with sixteen browsers on it gives a page four frames in two seconds): the stage is held until the two ways would differ by eight frames */
{ const c = await b.newContext({ viewport: { width: 900, height: 600 } }), q = await c.newPage(); q.on('pageerror', e => errs.push('pageerror (curtain rest): ' + e.message)); try {
  const under = async (rest) => { await q.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load', timeout: 180000 }); await q.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); const n = await q.evaluate((rest) => new Promise((res) => { const E = window.__enc, S = E.stage, r0 = S.ready, u0 = S.updateFire, T = [], W = [], would = (g) => { let n = 0, last = -1e9; for (const t of T) if (t - last >= g) { n++; last = t; } return n; }; let on = false, t0 = 0, done = false, idle = 0;
      const now = () => document.timeline.currentTime, own = () => { if (done) return; if (on && E.worldCovered()) { T.push(now()); idle = E.getState() === 'title' ? 125 : 0; } requestAnimationFrame(own); }; requestAnimationFrame(own);
      if (rest) E.chapter.render = { ...E.chapter.render, curtainRest: true }; S.updateFire = function (...a) { if (on && !done && E.worldCovered()) W.push(now()); return u0.apply(this, a); };
      S.ready = () => { const t = performance.now(); if (!t0 && document.getElementById('title').classList.contains('hide')) t0 = t; if (t0 && t - t0 > 400) on = true; if (!done && t0 && (would(idle) - would(240) >= 8 || t - t0 > 90000)) { done = true; res({ worked: W.length, asEver: would(idle), resting: would(240), frames: T.length, idle }); } return done && r0(); };      // (asked first as the loading screen goes up, once the chapter's card has stood)
      document.getElementById('startBtn').click(); }), rest);
    await q.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 180000 }); return n; };
  const a = await under(false), r = await under(true), near = (x, y) => Math.abs(x - y) <= 3; K.curtainRestAbsent = near(a.worked, a.asEver) && a.asEver - a.resting >= 8; K.curtainRest = near(r.worked, r.resting) && r.asEver - r.resting >= 8; if (!K.curtainRestAbsent || !K.curtainRest) console.log('frames under the black:', JSON.stringify({ absent: a, asked: r })); } finally { await c.close(); } }"""
t = t[:i] + '\n'.join('+' + l for l in new.split('\n')) + t[j:]
# the hunk's head: how many lines it holds now
k = t.rindex('@@ -', 0, i); e = t.index('@@', k + 3) + 2; m = re.match(r'@@ -(\d+),(\d+) \+(\d+),(\d+) @@', t[k:e]); t = t[:k] + '@@ -%s,%s +%s,%d @@' % (m[1], m[2], m[3], int(m[4]) - 8 + len(new.split('\n'))) + t[e:]
open(sys.argv[2], 'w', encoding='utf-8').write(t); print('step written again:', len(new.split('\n')), 'lines for 8')
