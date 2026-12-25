# cutL.py <tree> : A LOADING LINE THAT MOVES (after T, N and M)
from cutlib import *
s=get('src/main.js')
s=rep(s,"""  const gate = () => {
    const now = performance.now();
    if (now - t0 > capMs) return lift();
""","""  /* v34.0 · THE LINE UNDER THE LOADING WORD MOVES (24 Dec 2026: the number counted files alone, so it stood at 99 % for as long as everything after the last of them took: half the wait, on a slow phone). It counts all of it now: the files that land, six tenths of
     the way, and then the warm's own steps (warm.run.k); never backwards. The light that runs along the line is moved by the browser itself, beside the page, so it goes on where the page is too busy to draw (shell.html loadGlint) */
  let kMost = 0;
  const show = () => {
    if (!load) return;
    const done = [...seen].filter(r => r.t1).length, W = warm.run, f = seen.size ? 0.6 : 0;
    kMost = Math.max(kMost, (f ? f * done / seen.size : 0) + (0.99 - f) * (W ? W.k : 0));
    load.textContent = seen.size || W ? `${T('chapter.loading', 'Loading…')} ${Math.min(99, Math.round(100 * kMost))}%` : T('chapter.loading', 'Loading…');
    load.style.setProperty('--k', kMost.toFixed(3)); load.classList.remove('hide');
  };
  const gate = () => {
    const now = performance.now();
    if (now - t0 > capMs) return lift();
""")
s=rep(s,"""      (held ? warmExtras(items).then(warmFrames) : warmBegin(items, true)).then((ok) => { if (ok === false""","""      const tick = load ? setInterval(show, 120) : 0; show();
      (held ? warmExtras(items).then(warmFrames) : warmBegin(items, true)).then((ok) => { clearInterval(tick); if (ok === false""")
s=rep(s,"""    if (load) {
      const done = [...seen].filter(r => r.t1).length;
      load.textContent = seen.size
        ? `${T('chapter.loading', 'Loading…')} ${Math.min(99, Math.round(100 * done / seen.size))}%`
        : T('chapter.loading', 'Loading…');
      load.classList.remove('hide');
    }
    if (more) pageTurn(gate); else setTimeout(gate, 180);
  };
  gate();
}
""","""    show();
    if (more) pageTurn(gate); else setTimeout(gate, 180);
  };
  /* (v34.0: the word on the screen first, then the work: the first look at the world may dress every body in it, seconds of a slow phone's time in one breath, and the word used to be drawn only after it) */
  if (load) { show(); painted().then(gate); } else gate();
}
const painted = () => new Promise(r => { let done = false; const go = () => { if (!done) { done = true; r(); } }; requestAnimationFrame(() => setTimeout(go, 0)); setTimeout(go, 80); });
""")
if "  packWait.then(painted).then(() => {" not in s: s=rep(s,"  packWait.then(() => {\n    warmIntroSet();\n","  packWait.then(painted).then(() => {      // (v34.0: the word drawn before anything heavy)\n    warmIntroSet();\n")
if s.count("const painted = ")==2:      # (the press's own mend, cutY, stands there already with the same line)
    i=s.index("const painted = "); j=s.index("const painted = ",i+5); k=s.index("\n",j)+1; assert s[i:s.index("\n",i)]==s[j:k-1]; s=s[:j]+s[k:]
put('src/main.js',s)
h=get('shell.html')
a="#swapLoad{position:absolute;left:0;right:0;bottom:max(12vh,calc(env(safe-area-inset-bottom) + 64px));text-align:center;opacity:.6}\n"
h=rep(h,a,a+"""/* v34.0 (24 Dec 2026): THE LINE UNDER THE LOADING WORD, wherever it stands. It fills as the work is done (--k, main.js whenWorldReady), and a small light runs along it all the while: its place and its strength alone are animated, so the browser moves it by itself
   and it goes on through the moments the page is too busy to draw anything */
#worldLoad::before,#swapLoad::before,#chapLoad::before,#titleWait::before{content:"";position:absolute;left:50%;top:calc(100% + 11px);width:132px;height:2px;margin-left:-66px;border-radius:1px;
  background:linear-gradient(90deg,currentColor 0,currentColor calc(var(--k,0)*100%),rgba(190,198,212,.22) calc(var(--k,0)*100%),rgba(190,198,212,.22) 100%)}
#worldLoad::after,#swapLoad::after,#chapLoad::after,#titleWait::after{content:"";position:absolute;left:50%;top:calc(100% + 10px);width:44px;height:4px;margin-left:-22px;border-radius:2px;
  background:radial-gradient(ellipse 50% 50% at 50% 50%,rgba(255,240,214,.95),rgba(255,240,214,0));animation:loadGlint 1.7s cubic-bezier(.45,.05,.55,.95) infinite}
#chapLoad{position:relative}
@keyframes loadGlint{0%{transform:translateX(-62px);opacity:0}22%{opacity:1}78%{opacity:1}100%{transform:translateX(62px);opacity:0}}
@media (prefers-reduced-motion:reduce){#worldLoad::after,#swapLoad::after,#chapLoad::after,#titleWait::after{animation:none;opacity:0}}
""")
put('shell.html',h); print('L laid')
