# cutK.py <tree> : THE ENGINE RESTS UNDER THE BLACK (25 Dec 2026, MAIN's word: for the finale alone, opt-in)
from cutlib import *
s=get('src/main.js')
s=rep(s,"  const gap = pre.on && OPT.preSkip ? 240 : state === 'title' ? IDLE_MIN_MS : FRAME_MIN_MS;","  /* (seam 117, `curtainRest`: the whole frame, every body's bones and every place in the world, was worked out thirty times a second under the loading screen, where nobody sees it. A frame that is wanted there, `forceDraw`, comes when it is asked for) */\n  const gap = (pre.on && OPT.preSkip) || (curtainsUp > 0 && !(forceDraw > 0) && CH.render && CH.render.curtainRest === true && worldCovered()) ? 240 : state === 'title' ? IDLE_MIN_MS : FRAME_MIN_MS;")
if 'function restFrame()' in s:      # (set F, laid before this: whether hidden things rest is asked as a frame begins, and under the black a frame may be a quarter of a second away)
    s=rep(s,"  const t0 = performance.now(); curtainsUp++;","  const t0 = performance.now(); curtainsUp++; restFrame();      // (whether what is hidden rests: asked here too, the next frame may be a quarter of a second away)")
    s=rep(s,"  const R = warm.run = { stage, hurry,","  restFrame(); const R = warm.run = { stage, hurry,")
put('src/main.js',s)
for f in ('masters/v33.0/parts/a_head.js','src/chapters/e5/e5c5.js'):
    t=get(f); t=rep(t,"noLight: true, ownLamps: true },   // (R33: the film's look,","noLight: true, ownLamps: true, curtainRest: true },   // (R33: the film's look,"); put(f,t)
if os.path.exists(R+'docs/SEAMS.md'):
    d=get('docs/SEAMS.md'); a="| `render.ownLamps` |"; i=d.index(a); j=d.index('\n',i)+1
    d=d[:j]+"| `render.curtainRest` | v35.0 (25 Dec 2026; the wait measured; the 117th seam): THE ENGINE RESTS UNDER THE BLACK. While a loading screen stands over the world, the engine's frame is worked out four times a second instead of as often as the screen can, and the time goes to what is being waited for. Nothing is drawn there either way; the forced frames at its end are drawn as ever; the loading word, its line, the clock and the sounds do not hang on it. For a chapter whose readiness is not counted in its own frames. Proven by fixturetest (curtainRestAbsent, curtainRest) | the frames run on under the black; e5c5 |\n"+d[j:]
    put('docs/SEAMS.md',d)
if os.path.exists(R+'fixturetest.mjs'):
    t=get('fixturetest.mjs')
    t=rep(t,"    await open('&opt=titleWarm:0'); await q.waitForTimeout(2500); K.titleWarmAbsent =","""    /* (seam 117: how often the engine's frame runs under a loading screen held two seconds by a stage that is not ready) */
    { const under = async (rest) => { await open('&opt=titleWarm:0'); return q.evaluate((rest) => new Promise((res) => { const E = window.__enc, S = E.stage, r0 = S.ready, u0 = S.updateFire, t0 = performance.now(); let n = 0, on = false; if (rest) E.chapter.render = { ...E.chapter.render, curtainRest: true };
        S.updateFire = function (...a) { if (on && E.worldCovered()) n++; return u0.apply(this, a); }; S.ready = () => performance.now() - t0 > 3000 && r0(); document.getElementById('startBtn').click(); setTimeout(() => { on = true; }, 800); setTimeout(() => { on = false; res(n); }, 2800); }), rest); };
      const a = await under(false), c = await under(true); K.curtainRestAbsent = a > 14; K.curtainRest = c >= 3 && c <= 10; if (!K.curtainRestAbsent || !K.curtainRest) console.log('frames under the black in two seconds:', a, c); await q.waitForFunction(() => window.__enc.getState() === 'play'); }
    await open('&opt=titleWarm:0'); await q.waitForTimeout(2500); K.titleWarmAbsent =""")
    put('fixturetest.mjs',t)
print('K laid')
