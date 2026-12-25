# the engine's test and the step test on a machine of any speed: what each check asks is asked of drawn frames and of the page's own clock, never of a stopwatch
import re
D='/tmp/claude-0/-home-user-Encounters/<id>/scratchpad/ag/desk-b/fx/'
p=D+'fixturetest.mjs'; s=open('/home/user/Encounters/fixturetest.mjs',encoding='utf-8').read()
def rep(a,b,n=1):
    global s
    assert s.count(a)==n,(s.count(a),a[:120]); s=s.replace(a,b)
# 1 the page's clock in the test's hand
rep("""p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(120000);
await p.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'load' });
""","""p.setDefaultNavigationTimeout(180000); p.setDefaultTimeout(120000);
/* (24 Dec 2026, DESK B) THE PAGE'S CLOCK IN THE TEST'S HAND. Eight checks were red on one machine and green on the next, on
   the LIVE build too: each asked for "the picture now", or "the lens in the middle of it", of a page whose frames cost 15 ms
   on one machine and 400 on another. `hold`: performance.now stands still, so frames are drawn and nothing in them moves (two
   pictures of one thing are one picture). `step(ms)`: every drawn frame is that many milliseconds long, whatever it cost.
   `go`: the true clock again, once it has caught up (it never runs backwards: the engine's clocks are differences of it).
   Between them a wait counts drawn FRAMES (`frames`), never milliseconds: a stopwatch would never end */
const CLOCK_SRC = () => { const P = performance, real = Performance.prototype.now.bind(P); let my = 0, last = 0;
  const frames = (n) => new Promise(r => { let k = 0; const f = () => (++k >= n ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); });
  window.__clk = { frames,
    hold() { my++; last = P.now(); P.now = () => last; },
    step(ms) { const me = ++my; last = P.now(); P.now = () => last; const f = () => { if (me !== my) return; last += ms; requestAnimationFrame(f); }; requestAnimationFrame(f); },
    async go() { my++; P.now = () => Math.max(last, real()); while (real() < last) await frames(1); delete P.now; } }; };
await p.addInitScript(CLOCK_SRC);
await p.goto(PAGE + sep + 'ch=chtest', { waitUntil: 'load' });
""")
# 2 a flick of the hand seen whole
rep("""  R.flicks = await poll(() => { maxP = Math.max(maxP, E.ownState().p); return E.ownState().anim === null; }, 60000) && maxP > 0.5;
""","""  /* (24 Dec 2026: looked at on every drawn frame of a clock that goes 33 ms a frame: it is up and back in a third of a second, and was read every third of one) */
  window.__clk.step(33); for (let i = 0; i < 120 && E.ownState().anim !== null; i++) { await window.__clk.frames(1); maxP = Math.max(maxP, E.ownState().p); } await window.__clk.go();
  R.flicks = E.ownState().anim === null && maxP > 0.5;
""")
# 3 the hands under the vision: pictures of a world that stands still
rep("""    return (await sharp(b).removeAlpha().raw().toBuffer({ resolveWithObject: true })).data; };
  const corner = async () => { let m = null; for (let k = 0; k < 6; k++) { const d = await one(); if (!m) m = new Float32Array(d.length); for (let i = 0; i < d.length; i++) m[i] += d[i] / 6; await fr(3); } return m; };
""","""    return (await sharp(b).removeAlpha().raw().toBuffer({ resolveWithObject: true })).data; };
  /* (24 Dec 2026, later: AND THE WORLD STANDS STILL WHILE THEY ARE TAKEN. On a graphics card the mean of six still read 14 to 35 with nothing changed, on the live build, three tries running. The page's clock is held from the first shown picture to the last:
     what is left between two pictures of one thing is what a frame draws at random, and what the hands' going changes is the hands) */
  const corner = async () => { let m = null; for (let k = 0; k < 6; k++) { const d = await one(); if (!m) m = new Float32Array(d.length); for (let i = 0; i < d.length; i++) m[i] += d[i] / 6; await held(1); } return m; };
  const held = (n) => p.evaluate((n) => window.__clk.frames(n), n);
""")
a=s.index("  for (let tryN = 0; tryN < 3 && !K.visionHandsHidden; tryN++) {"); z=s.index("  const dHidden = diff(shown, hidden)",a); B=s[a:z]
B2=B.replace("""  await p.evaluate(() => window.__enc.kit.vision({ r: 60, moving: false })); await fr(4); await drawn(2);
  const shown = await corner(); await fr(4); await drawn(2);
""","""  await p.evaluate(() => window.__enc.kit.vision({ r: 60, moving: false })); await fr(4); await drawn(2);
  await p.evaluate(() => window.__clk.hold()); await held(2); await drawn(2);
  const shown = await corner(); await held(2); await drawn(2);
""").replace("window.__enc.handsRoot.visible = false; }); await fr(4); await drawn(2);","window.__enc.handsRoot.visible = false; }); await held(4); await drawn(2);").replace("window.__enc.visionGate(false)); await fr(4); await drawn(2);","window.__enc.visionGate(false)); await held(4); await drawn(2);").replace("E.handsRoot.visible = true; }); await fr(4); await drawn(2);\n  const shownLate = await corner();","E.handsRoot.visible = true; }); await held(4); await drawn(2);\n  const shownLate = await corner(); await p.evaluate(() => window.__clk.go());")
assert B2.count('held(')==5 and B2.count('fr(4)')==2,(B2.count('held('),B2.count('fr(4)')); s=s[:a]+B2+s[z:]
# (and only the world in them: what the page lays over it, a banner fading, a button breathing, runs on the browser's own clock, which nobody here holds)
rep("""await lbl('vision-hands');
{
""","""await lbl('vision-hands');
{
  /* (24 Dec 2026: ONLY THE WORLD IS IN THEM: a banner fading out or a button breathing over the corner runs on the browser's clock, not the page's, and moved the picture by 18 where the hands move it by 6) */
  await p.evaluate(() => { const el = document.createElement('style'); el.id = '__handsBare'; el.textContent = 'body *{visibility:hidden!important}#scene{visibility:visible!important}'; document.head.appendChild(el); });
""")
rep("""K.visionHandsHidden ? 'passed' : 'failed');
  }
}
""","""K.visionHandsHidden ? 'passed' : 'failed');
  }
  await p.evaluate(() => { const el = document.getElementById('__handsBare'); if (el) el.remove(); });
}
""")
# 4 the showcase says which part failed
rep("""  console.log('stakesShowcaseOwn', JSON.stringify({ shown, look, flared, gone, told, hidden, swirl, swLook, swFlared, swGone }));
  return shown && look && flared && gone && hidden && swirl && swLook && swFlared && swGone;
}).catch(e => { console.log('stakesShowcaseOwn threw', e.message); return false; });
""","""  return { shown, look, flared, gone, told: told === 1, hidden, swirl, swLook, swFlared, swGone };
}).then(R => { const ok = Object.values(R).every(v => v === true); if (!ok) console.log('stakesShowcaseOwn parts:', JSON.stringify(R)); return ok; }, e => { console.log('stakesShowcaseOwn threw', e.message); return false; });      // (24 Dec 2026: what failed is said here, not in the page's own console, where nobody reads it)
""")
# 5 the shove, frame by frame
rep("""    E.yaw.position.set(0, 1.62, 2); E.yaw.rotation.y = 0; E.pitch.rotation.x = 0; await frames(2);
    const asked = k.shove({ x: 0, z: 1 }, { m: 1.5, secs: 0.4 });
    await frames(2); const mid = { z: E.yaw.position.z, pitch: E.pitch.rotation.x };
    await wait(900); await frames(3);
    return { asked, mid, z: E.yaw.position.z, x: E.yaw.position.x, pitch: E.pitch.rotation.x };
  });
""","""    /* (24 Dec 2026: on a clock that goes 33 ms a drawn frame, and looked at on every one. It was looked at once, a third of a second in: a machine a little slower found it over, the look already given back, and the live build failed two runs of three) */
    const C = window.__clk; E.yaw.position.set(0, 1.62, 2); E.yaw.rotation.y = 0; E.pitch.rotation.x = 0; C.step(33); await C.frames(2);
    const asked = k.shove({ x: 0, z: 1 }, { m: 1.5, secs: 0.4 });
    let tilt = 0; const way = []; for (let i = 0; i < 40; i++) { await C.frames(1); tilt = Math.max(tilt, E.pitch.rotation.x); if (i < 14) way.push(+E.yaw.position.z.toFixed(2)); } await C.go();
    return { asked, tilt, way, z: E.yaw.position.z, x: E.yaw.position.x, pitch: E.pitch.rotation.x };
  });
""")
rep("""  R.tilted = open.mid.pitch > 0.001;
""","""  R.tilted = open.tilt > 0.03;                                   // (a tip of the look anyone can see: it goes to 0.07)
  R.goes = open.way.every((z, i) => i === 0 || z >= open.way[i - 1]) && open.way[2] > 2.2 && open.way[2] < 3.45;   // (and it is a way he goes, not a jump: still going at its third frame)
""")
# 6 the payout after the event has run as long as its slowest
rep("""  K.guardMatchWrongHalf = (await aw()) === 48;
""","""  K.guardMatchWrongHalf = (await aw()) === 48;
  /* (24 Dec 2026: the payout goes by the event's own clock, and the whole of it is a tenth of a second long here: on a machine whose calls are quicker than its frames the pairs were down before that had passed, and it paid something between) */
  await p.waitForFunction(() => { const e = window.__enc.kitDebug().event; return !e || e.t > 0.15; }, null, { timeout: 60000, polling: 20 });
""")
# 7 a hidden tab's time
rep("""  delete document.hidden;
  await frames(1);
  const dt = E.tag().t - t0;
  return { atMostATenth: dt <= 0.2 + 1e-9, back: E.tag().live };`);      // (one capped frame after the tab is back, or two where a picture is slow to come: 24 Dec 2026, H-OWED. What it is there for stands: the second and a half hidden are not counted)
""","""  delete document.hidden; const w0 = performance.now();
  await frames(1);
  const dt = E.tag().t - t0, since = (performance.now() - w0) / 1000;
  return { atMostATenth: dt <= since + 0.2 + 1e-9, back: E.tag().live, _s: [+dt.toFixed(3), +since.toFixed(3)] };`);      // (what is asked: the second and a half hidden are not counted. The mode's clock may have gone as far as the wall's since the tab came back, and one capped frame, a tenth: 24 Dec 2026. Frames alone could not say it: five of them on a slow machine were over the old line, with nothing of the hidden time in them)
""")
# 8 the call: back in its slot once it has come to rest
rep("""      const R = {}, B = () => document.getElementById('tagA0'), others = () => ['tagA1', 'tagA2'].map(i => document.getElementById(i));
      await frames(2);
      const r0 = B().getBoundingClientRect();
      R.absentNoCall""","""      const R = {}, B = () => document.getElementById('tagA0'), others = () => ['tagA1', 'tagA2'].map(i => document.getElementById(i));
      /* (24 Dec 2026: each place is read once the button has come to rest there: it glides, and on a slow machine it was read three pixels short of its slot) */
      const rest = async () => { let a = B().getBoundingClientRect(); for (let i = 0; i < 40; i++) { await frames(4); const b = B().getBoundingClientRect(); if (Math.abs(b.left - a.left) < 0.3 && Math.abs(b.top - a.top) < 0.3 && Math.abs(b.width - a.width) < 0.3) return b; a = b; } return a; };
      const r0 = await rest();
      R.absentNoCall""")
rep("""      kit.tagAct('zap', { call: true }); await frames(4);
      const r1 = B().getBoundingClientRect(), cx""","""      kit.tagAct('zap', { call: true });
      const r1 = await rest(), cx""")
rep("""      kit.tagAct('zap', { call: false }); await frames(4);
      const r2 = B().getBoundingClientRect();
      R.back""","""      kit.tagAct('zap', { call: false });
      const r2 = await rest();
      R.back""")
# 9 the cut-in's own clock
rep("""      { const s0 = performance.now(); while (performance.now() - s0 < 1200) { /* the page stalled: no frame drawn */ } }
      await frames(2);
      const ct1 = an[0] ? +an[0].currentTime : NaN;
      R.frameFloor = Number.isFinite(ct0) && Number.isFinite(ct1) && ct1 - ct0 <= 201 && ct1 > ct0;
      R._ci = { anims: an.length, ct0, ct1 };
""","""      { const s0 = performance.now(); while (performance.now() - s0 < 1200) { /* the page stalled: no frame drawn */ } }
      const w1 = performance.now(); await frames(2);
      const ct1 = an[0] ? +an[0].currentTime : NaN, since = performance.now() - w1;
      /* (24 Dec 2026: held against the wall's time SINCE the stall and one frame's tenth, not against two frames': a third or a fourth frame in the same wait was over the line, with nothing of the stall in it) */
      R.frameFloor = Number.isFinite(ct0) && Number.isFinite(ct1) && ct1 - ct0 <= since + 201 && ct1 > ct0;
      R._ci = { anims: an.length, ct0, ct1, since };
""")
# 10 the look's lean pass: five pictures of a film that stands still
rep("""  const L1 = await grab(); await fr(3); const L1b = await grab(); await p.evaluate(() => { window.__enc.opt.gradeLean = false; }); await fr(3);
  const L0 = await grab(); await p.evaluate(() => { window.__enc.opt.gradeLean = true; }); await fr(3);
  const L2 = await grab(); await fr(3); const L2b = await grab();
""","""  /* (24 Dec 2026: and the page's clock is held for the five, so what is left between two pictures of one switch is what a frame draws at random) */
  const hfr = (n) => p.evaluate((n) => window.__clk.frames(n), n); await p.evaluate(() => window.__clk.hold()); await hfr(3);
  const L1 = await grab(); await hfr(3); const L1b = await grab(); await p.evaluate(() => { window.__enc.opt.gradeLean = false; }); await hfr(3);
  const L0 = await grab(); await p.evaluate(() => { window.__enc.opt.gradeLean = true; }); await hfr(3);
  const L2 = await grab(); await hfr(3); const L2b = await grab(); await p.evaluate(() => window.__clk.go());
""")
rep("""  if (!R.gradeLeanSame) console.log('gradeLean', JSON.stringify(lean));
""","""  console.log('gradeLean', JSON.stringify(lean));
""")
open(p,'w',encoding='utf-8').write(s)
# the step test: polls and drawn frames for its nine fixed waits
p=D+'steptest.mjs'; s=open('/home/user/Encounters/steptest.mjs',encoding='utf-8').read()
rep("""const st   = () => p.evaluate(()=>window.__enc.getState());
""","""const st   = () => p.evaluate(()=>window.__enc.getState());
/* (24 Dec 2026, DESK B: NO FIXED WAITS. On a machine that draws a frame a second two and a half seconds after a tap was too soon for the panel, the next press went to a panel still coming, and the run ended on "#choices .choice is not visible": on GitHub's
   machines every time, whatever the build. What must HAPPEN is waited for, up to forty seconds; what must NOT happen is given the same time as before and at least eight drawn frames) */
const opened = (want) => p.waitForFunction((w) => { const h = document.querySelector('#decide').classList.contains('hide'); return h !== w && (w ? window.__enc.getState() === 'decide' || !h : window.__enc.getState() === 'play'); }, want, { timeout: 40000, polling: 60 }).catch(() => {});
const quiet = async (ms) => { await p.waitForTimeout(ms); await p.evaluate(() => new Promise(r => { let k = 0; const f = () => (++k >= 8 ? r() : requestAnimationFrame(f)); requestAnimationFrame(f); })); };
""")
rep("""  } else {
    await p.keyboard.press('KeyE');
  }
  await p.waitForTimeout(2500);
};
""","""  } else {
    await p.keyboard.press('KeyE');
  }
  await opened(true);
};
""")
rep("await put(-1, -3.6); await p.waitForTimeout(3500);\n","await put(-1, -3.6); await quiet(3500);\n")
rep("p.click('#stepBack')); await p.waitForTimeout(2500);","p.click('#stepBack')); await opened(false);")
rep("await p.waitForTimeout(3000);                               // still standing there","await quiet(3000);                                          // still standing there")
rep("await put(-1, 3.0); await p.waitForTimeout(3000);           // walk right away","await put(-1, 3.0); await quiet(3000);                      // walk right away")
rep("await put(-1, -3.6); await p.waitForTimeout(3000);          // and back in","await put(-1, -3.6); await quiet(3000);                     // and back in")
rep("await p.keyboard.press('Escape'); await p.waitForTimeout(2000);","await p.keyboard.press('Escape'); await opened(false);")
rep("""await p.waitForFunction(()=>window.__enc.getState()==='cine', null, {timeout:30000, polling:100});
await p.waitForTimeout(1200);
await p.evaluate(()=>window.__enc.cine.skip());
await p.waitForTimeout(1500);
""","""await p.waitForFunction(()=>window.__enc.getState()==='cine', null, {timeout:60000, polling:100});
await quiet(1200);
await p.evaluate(()=>window.__enc.cine.skip());
await p.waitForFunction(() => !document.querySelector('#result').classList.contains('hide'), null, { timeout: 40000, polling: 60 }).catch(() => {});
""")
open(p,'w',encoding='utf-8').write(s); print('written')
