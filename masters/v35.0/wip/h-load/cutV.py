# cutV.py <tree> : THE TITLE'S WORK BY MAIN'S CONDITIONS (25 Dec 2026, last of all): never while a finger is down, never on a page with little to give, nothing on the title that holds the page long (the equipment's figure and its studio, the items: a renderer of their own each)
from cutlib import *
s=get('src/main.js')
s=rep(s,"    if (document.hidden || performance.now() - warm.touch < 350) return setTimeout(go, 120);","    if (document.hidden || fingerBusy(350)) return setTimeout(go, 120);")
s=rep(s,"for (const t of ['pointerdown', 'touchmove', 'wheel', 'keydown']) addEventListener(t, () => { warm.touch = performance.now(); }, { capture: true, passive: true });\n","")
s=rep(s,"asked: null, touch: 0, runs: 0,","runs: 0,")
s=rep(s,"  if (!OPT.titleWarm || state !== 'title' || !stage || warm.run || stageDirty) return;","  if (!OPT.titleWarm || !titleMay() || state !== 'title' || !stage || warm.run || stageDirty) return;")
i=s.index("  if (warm.asked !== stage) { warm.asked = stage;"); j=s.index("\n",i)+1; k=s.index("  if (zav.loading || !items.every(id =>",j); assert k==j,(k,j); m=s.index("\n",k)+1
print('  out:',s[i:j].strip()[:200]); print('  out:',s[k:m].strip()[:260])
s=s[:i]+"  /* (the figure in the equipment panel and the items he carries have a renderer and a studio of their own: two seconds in one breath where the chip is slow. They are left to the curtain that needs them, as ever) */\n  if (zav.loading || !(handsReady && ghostReady && stageReady())) { warm.calm = 0; return again(stageMore() === true ? 8 : stageMore() ? 40 : 200); }\n"+s[m:]
s=rep(s,"if (OPT.titleWarm && (state === 'title' || curtainsUp > 0)) return; return warmWorld([]); })","if (curtainsUp > 0) return; return warmWorld([]); })")
s=rep(s,"const picTurnGo = () => { const t0 = performance.now(); do","const picTurnGo = () => { if (state === 'title' && fingerBusy(120)) return void setTimeout(picTurnGo, 40); const t0 = performance.now(); do")
s=rep(s,"  const more = aheadStep(state === 'title' ? 20 : 30); ahead.timer = setTimeout(aheadRun, more ? 8 : 250);\n","  if (state === 'title' && titleMay() && fingerBusy(120)) { ahead.timer = setTimeout(aheadRun, 60); return; }\n  const poor = state === 'title' && !titleMay(), more = aheadStep(poor ? 12 : state === 'title' ? 20 : 30); ahead.timer = setTimeout(aheadRun, more ? (poor ? 24 : 8) : 250);\n")
s=rep(s,"    if (state !== 'title' || !OPT.titleWarm || !(performance.now() - coveredAt < 250)) {","    if (state !== 'title' || !OPT.titleWarm || !titleMay() || !(performance.now() - coveredAt < 250)) {")
s=rep(s,"if (state === 'title') { assetsRelease(); again(1000); } });","if (state === 'title') { assetsRelease(); again(1000); if (!film) prefetchFirst(items); } });      // (and the files the curtain still wants, the figure's and the items', are brought down meanwhile)")
put('src/main.js',s); print('V laid')
