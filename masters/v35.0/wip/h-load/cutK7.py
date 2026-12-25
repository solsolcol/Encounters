# cutK7.py <tree> : THE ENGINE RESTS UNDER THE BLACK, by itself (25 Dec 2026, MAIN's word: for the finale alone, opt-in; after set F)
from cutlib import *
s=get('src/main.js')
s=rep(s,"function whenWorldReady(then, capMs = WORLD_CAP, keepWord = false, silent = false) {\n  const t0 = performance.now();\n","let curtainsUp = 0;      // (how many loading screens stand over the world: seam 117)\nfunction whenWorldReady(then, capMs = WORLD_CAP, keepWord = false, silent = false) {\n  const t0 = performance.now(); curtainsUp++; restFrame();      // (whether what is hidden rests is asked as a frame begins: asked here too, the next one may be a quarter of a second away)\n")
s=rep(s,"  const lift = () => {\n    /* v15.3: the film path keeps the word up","  const lift = () => {\n    curtainsUp--;\n    /* v15.3: the film path keeps the word up")
s=rep(s,"  const gap = pre.on && OPT.preSkip ? 240 : state === 'title' ? IDLE_MIN_MS : FRAME_MIN_MS;","  /* (seam 117, `curtainRest`: the whole frame, every body's bones and every place in the world, was worked out thirty times a second under the loading screen, where nobody sees it. A frame that is wanted there, `forceDraw`, comes when it is asked for) */\n  const gap = (pre.on && OPT.preSkip) || (curtainsUp > 0 && !(forceDraw > 0) && CH.render && CH.render.curtainRest === true && worldCovered()) ? 240 : state === 'title' ? IDLE_MIN_MS : FRAME_MIN_MS;")
put('src/main.js',s)
for f in ('masters/v33.0/parts/a_head.js','src/chapters/e5/e5c5.js'):
    if os.path.exists(R+f):
        t=get(f); t=rep(t,"noLight: true, ownLamps: true },   // (R33: the film's look,","noLight: true, ownLamps: true, curtainRest: true },   // (R33: the film's look,"); put(f,t)
if os.path.exists(R+'docs/SEAMS.md'):
    d=get('docs/SEAMS.md'); a="| `render.restHidden` |"; i=d.index(a); j=d.index('\n',i)+1
    d=d[:j]+"| `render.curtainRest` | v35.0 (25 Dec 2026; the wait measured; the 117th seam): THE ENGINE RESTS UNDER THE BLACK. While a loading screen stands over the world, the engine's frame is worked out four times a second instead of as often as the screen can, and the time goes to what is being waited for. Nothing is drawn there either way; the forced frames at its end are drawn as ever; the loading word, the clock and the sounds do not hang on it. For a chapter whose readiness is not counted in its own frames. Proven by fixturetest (curtainRestAbsent, curtainRest) | the frames run on under the black; e5c5 |\n"+d[j:]
    put('docs/SEAMS.md',d)
if os.path.exists(R+'fixturetest.mjs'):
    t=get('fixturetest.mjs'); a="/* v35.0 (25 Dec 2026, H-SPEED; R157, R239)"; assert t.count(a)==1,t.count(a)
    t=t.replace(a,"""/* v35.0 (25 Dec 2026, H-LOAD) · THE ENGINE RESTS UNDER THE BLACK (the hundred-and-seventeenth seam, `render: { curtainRest: true }`): how often the engine's frame runs under a loading screen that a stage not ready holds for three seconds: as ever where nothing is declared, four times a second where it is, and play comes all the same */
{ const c = await b.newContext({ viewport: { width: 900, height: 600 } }), q = await c.newPage(); q.on('pageerror', e => errs.push('pageerror (curtain rest): ' + e.message)); try {
  const under = async (rest) => { await q.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load', timeout: 180000 }); await q.waitForFunction(() => !!window.__enc, null, { timeout: 180000 }); const n = await q.evaluate((rest) => new Promise((res) => { const E = window.__enc, S = E.stage, r0 = S.ready, u0 = S.updateFire; let n = 0, on = false, t0 = 0;
      if (rest) E.chapter.render = { ...E.chapter.render, curtainRest: true }; S.updateFire = function (...a) { if (on && E.worldCovered()) n++; return u0.apply(this, a); };
      S.ready = () => { if (!t0 && document.getElementById('title').classList.contains('hide')) { t0 = performance.now(); setTimeout(() => { on = true; }, 400); setTimeout(() => { on = false; res(n); }, 2400); } return t0 > 0 && performance.now() - t0 > 3000 && r0(); };      // (asked first as the loading screen goes up, once the chapter's card has stood)
      document.getElementById('startBtn').click(); }), rest);
    await q.waitForFunction(() => window.__enc.getState() === 'play', null, { timeout: 180000 }); return n; };
  const a = await under(false), r = await under(true); K.curtainRestAbsent = a > 14; K.curtainRest = r >= 3 && r <= 10; if (!K.curtainRestAbsent || !K.curtainRest) console.log('frames under the black in two seconds:', a, r); } finally { await c.close(); } }
"""+a)
    put('fixturetest.mjs',t)
print('K7 laid')
