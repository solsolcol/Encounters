# cutY.py <tree> : A PRESS ON THE TITLE IS HEARD, AND ANSWERED BEFORE ANYTHING IS BUILT (25 Dec 2026). Lays on the tip as it is, and on the tip with the title's work (cutL, cutS)
from cutlib import *
s=get('src/main.js')
# 1. the card is shown when its buttons are wired
a="""$('newNo').onclick = () => showNewConfirm(false);
"""
s=rep(s,a,a+"""ui.title.classList.add('hears');     // (25 Dec 2026: and only now is the title's card shown: a button that can be seen can be pressed. shell.html, "THE TITLE COMES UP WHEN IT CAN HEAR")
""")
# 2. Continue into another chapter: dark and the word first, then the build, as the selector does it
s=rep(s,"""  if (CH_ASKED) return newGame(false);   // a deep link plays what it names
  if (!resumeRun()) newGame();
};
""","""  if (CH_ASKED) return newGame(false);   // a deep link plays what it names
  /* (25 Dec 2026, every press on the title timed) CONTINUE INTO ANOTHER CHAPTER IS ANSWERED BEFORE THAT CHAPTER IS BUILT. The whole of its world was built inside the press, with the title standing still on the screen: 4.5 to 7.8 s from the
     finger to the first change on a phone a quarter of this machine's speed, into episode 5 chapter 5. Dark first, with the loading word, then the change, as a chapter picked in the selector has gone since v15.3 */
  const s = loadCheckpoint();
  if (s && s.ch !== CH_KEY) { resumeAudio(); packLoad(s.ch); return goDark(() => { if (!resumeRun()) newGame(); }); }
  if (!resumeRun()) newGame();
};
""")
if "$('newYes').onclick = () => { showNewConfirm(false); newGame(); };\n" in s:
    s=rep(s,"$('newYes').onclick = () => { showNewConfirm(false); newGame(); };\n","$('newYes').onclick = () => { showNewConfirm(false); if (CH_KEY === BOOT_CH) return newGame(); resumeAudio(); packLoad(BOOT_CH); goDark(() => newGame()); };      // (and a new game from a title that stands in a later chapter, which has the first one to build)\n")
else: assert "packLoad(BOOT_CH); goDark(() => newGame()); };" in s
# 3. under goDark's black the chapter's card has nothing to fade to: it stands at once, and the title is never seen through the two of them
s=rep(s,"""  el.addEventListener('transitionend', cover, { once: true });
  setTimeout(cover, CARD_FADE + 1200);
}
""","""  if (goingDark) return cover();     // (25 Dec 2026: the screen is black already, under goDark's cover: nothing to fade to, and the title must not be seen through a card half up as that cover goes)
  el.addEventListener('transitionend', cover, { once: true });
  setTimeout(cover, CARD_FADE + 1200);
}
""")
# 4. the film's black and its word are drawn before the heavy part of the wait begins
if "const painted = " not in s:
    s=rep(s,"  packWait.then(() => {\n    warmIntroSet();\n","  packWait.then(painted).then(() => {      // (25 Dec 2026: the black and its word drawn first, then the heavy part: the press used to wait 0.6 to 1.4 s for its first picture on a phone a quarter of this machine's speed)\n    warmIntroSet();\n")
    s=rep(s,"/* v33.0 · THE HUNDRED-AND-THIRD SEAM, a chapter's `cardOver: true`:","const painted = () => new Promise(r => { let done = false; const go = () => { if (!done) { done = true; r(); } }; requestAnimationFrame(() => setTimeout(go, 0)); setTimeout(go, 80); });\n\n/* v33.0 · THE HUNDRED-AND-THIRD SEAM, a chapter's `cardOver: true`:")
put('src/main.js',s)
h=get('shell.html')
a="""#title h1{font-family:"Cormorant Garamond",Georgia,serif;font-weight:600;
"""
h=rep(h,a,"""/* THE TITLE COMES UP WHEN IT CAN HEAR (25 Dec 2026, every press on it timed). Its buttons stood on the screen from the page's first frame, while the script was still building the world behind them: 1.4 s on a phone a quarter of this machine's
   speed, 2.2 s on one a sixth of it, longer in a late chapter. A press in that time was not late but LOST: by the time the page could look, the logo and the words had come and the button had moved 48 px from under the finger. So the card is kept back
   until its buttons are wired (main.js puts `hears` on the title in the same breath), and the loading word stands where every other wait has it */
#title:not(.hears)>.card{visibility:hidden}
#titleWait{position:absolute;left:0;right:0;z-index:2;bottom:max(12vh,calc(env(safe-area-inset-bottom) + 64px));text-align:center;opacity:.6}
#title.hears>#titleWait{display:none}
body:has(#title:not(.hears)) #mute{visibility:hidden}     /* (the sound's own button in the corner is wired by the same script; a browser too old for :has shows it as before) */
"""+a)
a="""  <div class="titleScrim" aria-hidden="true"></div>
  <div class="card">
"""
h=rep(h,a,"""  <div class="titleScrim" aria-hidden="true"></div>
  <span class="stencil" id="titleWait" data-t="chapter.loading">Loading&hellip;</span>
  <div class="card">
""")
put('shell.html',h)
if os.path.exists(R+'resumetest.mjs'):
    t=get('resumetest.mjs')
    t=rep(t,"""// --- 1. a first-ever boot ---------------------------------------------------
await boot();
""","""/* --- 0. a button that can be seen can be pressed (25 Dec 2026) --------------
   The game's script is held back a second and a half, as a slow phone holds it back by its own speed: for all of that time
   there must be no button on the title, and the loading word in its place. Every frame of the page is asked. */
await p.addInitScript(() => {
  const W = window.__deaf = { seen: 0, deaf: 0, mute: 0, waited: 0 };
  const look = () => {
    const q = document.getElementById('startBtn'), w = document.getElementById('titleWait');
    if (q) {
      const there = q.getBoundingClientRect().width > 0 && getComputedStyle(q).visibility === 'visible' && !document.getElementById('title').classList.contains('hide');
      if (!q.onclick && getComputedStyle(document.getElementById('mute')).visibility === 'visible') W.mute++;
      if (there) { W.seen++; if (!q.onclick) W.deaf++; }
      else if (w && getComputedStyle(w).display !== 'none' && w.textContent.trim()) W.waited++;
    }
    if (W.seen < 30) requestAnimationFrame(look);
  };
  requestAnimationFrame(look);
});
{
  const slow = async (r) => { await new Promise(q => setTimeout(q, 1500)); await r.continue(); }, at = /\\/assets\\/game\\.[0-9a-f]+\\.js/;
  await p.route(at, slow); await boot(); await p.waitForFunction(() => window.__deaf.seen > 0, null, { timeout: 90000 });
  const d = await p.evaluate(() => window.__deaf); await p.unroute(at, slow);
  out.startSeenOnlyOnceItHears = d.deaf === 0 && d.mute === 0 && d.seen > 0; out.loadingWordUntilThen = d.waited > 0;
  if (d.deaf || d.mute || !d.waited) console.log('the title before its script:', JSON.stringify(d));
}

// --- 1. a first-ever boot ---------------------------------------------------
await boot();
""")
    t=rep(t,"""// --- 8. a save for a chapter this build no longer has ------------------------
""","""/* --- 7d. a press is answered before anything is built (25 Dec 2026) --------
   Continue into another chapter, and a new game from a title that stands in one: the screen is black with the loading word
   on it before that chapter's world is begun, and the title is never seen again through the covers as they change over. */
{
  const away = () => p.goto(PAGE + (PAGE.includes('?') ? '&' : '?') + 'ch=chtest', { waitUntil: 'load' });
  const watch = (chs) => p.evaluate((chs) => {
    const W = window.__ans = { built: [], through: 0, frames: 0 }, op = (id) => { const e = document.getElementById(id); return e.classList.contains('hide') ? 0 : +getComputedStyle(e).opacity; };
    for (const k of chs) { const c = window.__CHAPTERS__[k], was = c.build; c.build = function (...a) { c.build = was; W.built.push([k, op('swapCover'), document.getElementById('swapLoad').textContent.trim().length > 0]); return was.apply(this, a); }; }
    const look = () => { if (W.built.length) { W.frames++; if (!document.getElementById('title').classList.contains('hide') && Math.max(op('swapCover'), op('chapter'), +getComputedStyle(document.getElementById('cineFade')).opacity) < 0.999) W.through++; } if (window.__enc.getState() !== 'play') requestAnimationFrame(look); };
    requestAnimationFrame(look);
  }, chs);
  const plant = (at) => p.evaluate((at) => { localStorage.removeItem('mz.encounters.booting'); localStorage.setItem('mz.encounters.checkpoint', JSON.stringify({ v: 2, ch: 'ch2', stats: { sanity: 71, awareness: 44, wisdom: 33 }, inv: { gear: {}, bag: [] }, at, done: false, t: 1 })); }, at);
  const spot = await p.evaluate(() => { const c = window.__CHAPTERS__.ch2.spawn; return { x: c.x, y: c.y, z: c.z, ry: 0 }; });
  await away(); await plant(spot); await boot(); await watch(['ch2']); await play();                     // (a run in progress: straight to its card, no film)
  const a = await p.evaluate(() => ({ ...window.__ans, ch: window.__enc.worldState().ch }));
  await away(); await plant(spot); await boot(); await watch(['ch1']); await p.click('#newGameBtn'); await p.waitForTimeout(300); await p.click('#newYes'); await toPlay(p);
  const c = await p.evaluate(() => ({ ...window.__ans, ch: window.__enc.worldState().ch }));
  const dark = (r) => r.built.every(q => q[1] === 1 && q[2]) && r.through === 0;
  out.continueGoesDarkBeforeTheBuild = a.ch === 'ch2' && dark(a); out.newGameGoesDarkBeforeTheBuild = c.ch === 'ch1' && dark(c); out.oneOfThemBuilt = a.built.length + c.built.length > 0;
  if (!dark(a) || !dark(c) || !out.oneOfThemBuilt) console.log('a press and the build:', JSON.stringify({ continue: a, newGame: c }));
  await away();
}

// --- 8. a save for a chapter this build no longer has ------------------------
""")
    t=rep(t,"const MUST = ['freshSaysStart',","const MUST = ['startSeenOnlyOnceItHears', 'loadingWordUntilThen', 'continueGoesDarkBeforeTheBuild', 'newGameGoesDarkBeforeTheBuild', 'oneOfThemBuilt', 'freshSaysStart',")
    put('resumetest.mjs',t)
print('Y laid')
