# cutU.py <tree> : THE SOUND KEEPS UP WITH A FILM THAT IS THERE AT ONCE (after M): the film waits for the sound to wake; the chapter's own music is not cut in for a tenth of a second
from cutlib import *
s=get('src/main.js')
s=rep(s,"  musicRamp(musicVolNow());        // back up if a trip to the title ramped it out (v5.12)\n","""  if (opts.intro && typeof CH.intro === 'function' && warm.done && warm.done.film && !warm.run && warmHolds(curtainItems())) musicHush();      // (v34.0: the film is a moment away)
  else musicRamp(musicVolNow());        // back up if a trip to the title ramped it out (v5.12)
""")
s=rep(s,"""      whenDecoded(introSamples(), () => {
        worldWord(false);          // v15.3: the word stays until the film is actually starting
        playCineFn(intro, card, 1);
        cine.film = true;          // v6.4: a skip by gesture may re-lock the mouse (skipFilmOrScene)
        cine.name = 'intro';       // (seam 111)
      });
""","""      whenDecoded(introSamples(), () => soundAwake(() => {
        worldWord(false);          // v15.3: the word stays until the film is actually starting
        musicUp();
        playCineFn(intro, card, 1);
        cine.film = true;          // v6.4: a skip by gesture may re-lock the mouse (skipFilmOrScene)
        cine.name = 'intro';       // (seam 111)
      }));
""")
s=rep(s,"/* v15.3: the loading word over the black a film waits on — plain until the\n","""/* v34.0 · A FILM THAT IS THERE AT ONCE, AND ITS SOUND (24 Dec 2026, the title doing the curtain's work: START to the film a tenth of a second, where it had been ten seconds and more, and two things nobody could hear before).
   A BROWSER WAKES ITS SOUND ONLY AFTER THE PRESS: a hundredth of a second on a desktop, up to half of one on a phone. A cue fired while it sleeps is dropped by design (snd), and the music under a whole opening is its very first cue: so the film waits for the
   sound, a second and a half at the most, under the same black; muted, or awake already, not at all.
   AND THE CHAPTER'S OWN MUSIC, begun by that same press, was cut in at its full loudness only to be taken away by the film's first moment: with the film a moment away it begins at nothing, and comes up as the film begins (which then does with it what it always
   did), or by itself in a second and a half if no film has come */
function soundAwake(then, capMs = 1500) {
  if (muted || !actx || actx.state === 'running' || actx.state === 'closed') return then();
  let done = false; const go = () => { if (done) return; done = true; actx.removeEventListener('statechange', look); then(); }, look = () => { if (actx.state === 'running') go(); };
  actx.addEventListener('statechange', look); actx.resume().then(look, () => {}); setTimeout(go, capMs);
}
let musicHushed = 0;
function musicHush() { if (!musicGain || !actx) return; const g = musicGain.gain, now = actx.currentTime; g.cancelScheduledValues(now); g.setValueAtTime(0, now); clearTimeout(musicHushed); musicHushed = setTimeout(musicUp, 1500); }
function musicUp() { if (!musicHushed) return; clearTimeout(musicHushed); musicHushed = 0; musicRamp(musicVolNow(), 1.2); }
/* v15.3: the loading word over the black a film waits on — plain until the
""")
put('src/main.js',s)
if os.path.exists(R+'fixturetest.mjs'):
    t=get('fixturetest.mjs')
    t=rep(t,"    await open('&opt=titleWarm:0'); await q.waitForTimeout(2500);","""    /* (the sound sleeps until the press, and wakes 1.2 s after it, as a phone's does: the film's first cue, two tenths of a second into it, must still be heard. The fixture has no opening film of its own: it is given one here, before the title begins its work) */
    { const c2 = await b.newContext({ viewport: { width: 1280, height: 720 } }), z = await c2.newPage(); try {
      await z.addInitScript(() => { try { localStorage.setItem('mzse3d_muted', '0'); } catch { /* none */ } const P = (window.AudioContext || window.webkitAudioContext).prototype, st = Object.getOwnPropertyDescriptor(BaseAudioContext.prototype, 'state').get, res = P.resume; let at = Infinity; window.__woke = 0;
        window.addEventListener('pointerdown', () => { if (at === Infinity) at = performance.now() + 1200; }, true); const woken = () => performance.now() >= at;
        Object.defineProperty(P, 'state', { configurable: true, get() { const v = st.call(this); return v === 'running' && !woken() ? 'suspended' : v; } });
        P.resume = function () { const c = this; return res.call(c).then(() => new Promise(r => { const look = () => { if (!woken()) return void setTimeout(look, 20); window.__woke = performance.now(); c.dispatchEvent(new Event('statechange')); r(); }; look(); })); }; });
      await z.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'load', timeout: 120000 }); await z.waitForFunction(() => !!window.__enc, null, { timeout: 180000 });
      await z.evaluate(() => { window.__enc.chapter.intro = (c, s, api) => { api.fade(0, 0.4, 1, 0); api.sfx(0.2, 'boom'); api.fade(2.4, 3, 0, 1); c.keepFade = true; c.endFade = 1; }; }); await z.waitForFunction(() => window.__enc.warm && window.__enc.warm().done, null, { timeout: 180000 }); await z.waitForTimeout(400);
      await z.click('#startBtn'); await z.waitForFunction(() => window.__enc.stings().some(q => q.kind === 'boom'), null, { timeout: 150000, polling: 50 }).catch(() => {});
      const S = await z.evaluate(() => ({ st: window.__enc.stings().filter(q => q.kind === 'boom').slice(0, 1).map(q => q.how), woke: window.__woke > 0 })); K.filmWaitsForSound = S.woke && S.st.length === 1 && !/ctx-/.test(S.st[0]); if (!K.filmWaitsForSound) console.log('the sound and the film', JSON.stringify(S));
    } finally { await c2.close(); } }
    await open('&opt=titleWarm:0'); await q.waitForTimeout(2500);""")
    put('fixturetest.mjs',t)
print('U laid')
